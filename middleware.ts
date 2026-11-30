import { createServerClient } from "@supabase/ssr";
import { isAuthRetryableFetchError } from "@supabase/supabase-js";
import { NextResponse, type NextRequest } from "next/server";

const TEMPO_LIMITE_MS = 8_000;

/**
 * Protege as rotas da área logada (/calculadora e /conta) e renova a sessão
 * Supabase. As demais rotas (públicas) nem executam o middleware — ver
 * config.matcher no fim do arquivo.
 */
export async function middleware(request: NextRequest) {
  // Rota chamada pelo Apps Script da planilha, autenticada com um segredo
  // próprio (header Authorization) em vez de sessão Supabase — ver
  // app/api/crm/sheets-sync/route.ts.
  if (request.nextUrl.pathname === "/api/crm/sheets-sync") {
    return NextResponse.next();
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  // Fail-closed: sem configuração do Supabase não há como validar sessão,
  // então a área logada fica inacessível (redirect para /login).
  if (!url || !anonKey) {
    return redirectParaLogin(request);
  }

  // O prazo cobre a validação, a renovação e a consulta ao perfil, inclusive
  // o tempo gasto em novas tentativas internas do SDK.
  const controller = new AbortController();
  let timer: ReturnType<typeof setTimeout> | undefined;
  const prazo = new Promise<NextResponse>((resolve) => {
    timer = setTimeout(() => {
      console.warn("middleware: prazo do Supabase excedido", request.nextUrl.pathname);
      resolve(respostaTemporariamenteIndisponivel());
      controller.abort();
    }, TEMPO_LIMITE_MS);
  });

  try {
    return await Promise.race([validarAcesso(request, url, anonKey, controller.signal), prazo]);
  } finally {
    clearTimeout(timer);
  }
}

async function validarAcesso(request: NextRequest, url: string, anonKey: string, signal: AbortSignal) {
  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, anonKey, {
    global: {
      fetch: (input, init) => fetch(input, { ...init, signal }),
    },
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        // Propaga cookies renovados tanto para a requisição (server
        // components desta mesma navegação) quanto para a resposta (browser).
        cookiesToSet.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  // getUser() valida o JWT junto ao Supabase e dispara o refresh da sessão
  // quando necessário (por isso não usar getSession() aqui).
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (isAuthRetryableFetchError(error)) {
    return respostaTemporariamenteIndisponivel();
  }

  if (!user) {
    return redirectParaLogin(request);
  }

  const ehRotaCrm = request.nextUrl.pathname.startsWith("/CRM");
  if (ehRotaCrm) {
    const emailsPermitidos = `${process.env.CRM_ALLOWED_EMAIL || ""},susanesamt@gmail.com`
      .replace(/["']/g, "")
      .split(",")
      .map((email) => email.trim().toLowerCase())
      .filter(Boolean);
    const emailPermitido = Boolean(user.email && emailsPermitidos.includes(user.email.trim().toLowerCase()));
    const { data: perfilCrm } = emailPermitido ? { data: null } : await supabase
      .from("profiles")
      .select("is_super_admin, crm_access")
      .eq("id", user.id)
      .retry(false)
      .maybeSingle();
    if (!emailPermitido && !perfilCrm?.is_super_admin && !perfilCrm?.crm_access) {
      const destino = request.nextUrl.clone();
      destino.pathname = "/login-crm";
      destino.search = "";
      return NextResponse.redirect(destino);
    }
    return response;
  }

  const { data: profile, error: erroProfile } = await supabase
    .from("profiles")
    .select("is_super_admin, license_expiry_at")
    .eq("id", user.id)
    .retry(false)
    .single();

  const ehRotaAdmin = request.nextUrl.pathname.startsWith("/admin");

  if (ehRotaAdmin) {
    // /admin é sensível: sem certeza de que o usuário é super admin, nega.
    if (erroProfile || !profile?.is_super_admin) {
      const destino = request.nextUrl.clone();
      destino.pathname = "/calculadora";
      destino.search = "";
      return NextResponse.redirect(destino);
    }
    return response;
  }

  // Licença vencida bloqueia /calculadora e /conta. Falha ao buscar o
  // profile não bloqueia (regra de negócio, não de segurança — os dados
  // continuam protegidos pelo RLS) para não derrubar a área logada por um
  // erro transitório de leitura.
  if (!erroProfile && profile?.license_expiry_at) {
    const venceu = new Date(profile.license_expiry_at).getTime() < Date.now();
    if (venceu) {
      const destino = request.nextUrl.clone();
      destino.pathname = "/licenca-expirada";
      destino.search = "";
      return NextResponse.redirect(destino);
    }
  }

  return response;
}

function respostaTemporariamenteIndisponivel() {
  return new NextResponse("Serviço temporariamente indisponível. Tente novamente em instantes.", {
    status: 503,
    headers: {
      "Cache-Control": "no-store",
      "Content-Type": "text/plain; charset=utf-8",
      "Retry-After": "10",
    },
  });
}

function redirectParaLogin(request: NextRequest) {
  const loginUrl = request.nextUrl.clone();
  loginUrl.pathname = request.nextUrl.pathname.startsWith("/CRM") ? "/login-crm" : "/login";
  loginUrl.search = "";
  return NextResponse.redirect(loginUrl);
}

export const config = {
  // Somente a área logada passa pelo middleware; todas as rotas públicas
  // (/, /quiz, /cadastro, /bio, /v1, /obrigado, /api/lead, /licenca-expirada, ...)
  // são ignoradas.
  matcher: ["/calculadora/:path*", "/conta/:path*", "/admin/:path*", "/CRM/:path*", "/api/crm/:path*"],
};
