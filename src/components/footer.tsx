import Link from "next/link";
import { FacebookLogo, InstagramLogo, LinkedinLogo } from "./icons";

export function Footer() {
  return (
    <footer className="flex flex-col gap-[76px] pt-[70px] pb-9 text-white">
      <section className="flex gap-[120px]">
        <div className="flex gap-5">
          <span className="text-base font-semibold">Links Úteis</span>
          <ul className="flex flex-col gap-4 text-xs">
            <li>
              <Link href="/">Sobre Nós</Link>
            </li>
            <li>
              <Link href="/">FAQs</Link>
            </li>
            <li>
              <Link href="/">Termos de Serviço</Link>
            </li>
            <li>
              <Link href="/">Política de Privacidade</Link>
            </li>
          </ul>
        </div>
        <div className="flex gap-5">
          <span className="text-base font-semibold">Contatos</span>
          <ul className="flex flex-col gap-4 text-xs">
            <li>
              <Link href="/">X (Twitter)</Link>
            </li>
            <li>
              <Link href="/">Instagram</Link>
            </li>
            <li>
              <Link href="/">LinkedIn</Link>
            </li>
          </ul>
        </div>
        <div className="flex gap-5">
          <span className="text-base font-semibold">Recursos</span>
          <ul className="flex flex-col gap-4 text-xs">
            <li>
              <Link href="/">Newsletter</Link>
            </li>
            <li>
              <Link href="/">Vantagens</Link>
            </li>
          </ul>
        </div>
      </section>

      <div className="flex items-center justify-between border-t border-b border-t-white/50 border-b-white/50 py-[30px]">
        <span className="font-zendots xs:text-[2rem] text-sm">Fusa</span>
        <ul className="flex items-center gap-[10px]">
          <li>
            <Link href="/">
              <InstagramLogo />
            </Link>
          </li>
          <li>
            <Link href="/">
              <FacebookLogo />
            </Link>
          </li>
          <li>
            <Link href="/">
              <LinkedinLogo />
            </Link>
          </li>
        </ul>
      </div>

      <div className="flex items-center justify-between">
        <ul className="flex items-center gap-3 text-xs">
          <li>
            <Link href="/">Termos de Serviço</Link>
          </li>
          <li>
            <Link href="/">Política de Privacidade</Link>
          </li>
          <li>
            <Link href="/">Política de Privacidade</Link>
          </li>
        </ul>

        <span className="text-xs">
          &copy;2025 Fusa. Todos os direitos reservados
        </span>
      </div>
    </footer>
  );
}
