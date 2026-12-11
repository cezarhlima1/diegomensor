import { Logo } from "./icons";

export default function Footer({ compact = false, instagram }: { compact?: boolean; instagram?: string } = {}) {
  return (
    <footer className="border-t border-line py-12 relative z-[1]">
      <div className="wrap flex flex-wrap items-start justify-between gap-7">
        {!compact && <><a href="#" className="brand flex items-center gap-[11px] font-display font-extrabold text-[18px] tracking-[-.01em]">
          <span className="brand-mark">
            <Logo className="w-[18px] h-[18px]" />
          </span>
          <span>
            Mensor Treinamentos
            <small className="block font-mono font-medium text-[10px] tracking-[.14em] text-muted uppercase">
              by Diego Mensor
            </small>
          </span>
        </a>

        <div className="font-mono text-[12.5px] text-muted leading-[1.8] text-left sm:text-right">
          <b className="text-offwhite font-bold">Produtor:</b> MENSOR TREINAMENTOS LTDA
          <br />
          CNPJ: 66.021.375/0001-46
          <br />
          mensortreinamentos@gmail.com
        </div></>}

        <div className={`${compact ? "" : "border-t border-line mt-[34px] pt-[22px] "}w-full font-mono text-xs text-muted-dim flex flex-wrap justify-between gap-3.5`}>
          <span>© MENSOR TREINAMENTOS LTDA - Todos os direitos reservados</span>
          {instagram ? (
            <a className="text-blue" href={`https://www.instagram.com/${instagram}/`}>@{instagram}</a>
          ) : (
            <span className="text-blue">@diegomensor</span>
          )}
        </div>
      </div>
    </footer>
  );
}
