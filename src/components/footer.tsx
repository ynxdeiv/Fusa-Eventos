import Link from "next/link";
import { FacebookLogo, InstagramLogo, LinkedinLogo } from "./icons";

export function Footer() {
  return (
    <footer className="mx-auto w-full max-w-[1208px] px-5 pb-9">
      <div className="flex flex-col gap-5 pt-[70px] pb-9 text-white sm:gap-[76px]">
        <section className="flex flex-wrap gap-[120px]">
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

        <div className="flex flex-col items-center justify-between gap-5 border-0 border-t-white/50 border-b-white/50 py-[30px] sm:flex-row sm:gap-0 sm:border-t sm:border-b">
          <span className="font-zendots text-[2rem]">Fusa</span>
          <ul className="flex items-center gap-10 sm:gap-[10px]">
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

        <div className="flex flex-col items-center justify-between gap-y-5 sm:flex-row">
          <ul className="flex items-center gap-3 text-center text-xs sm:text-left">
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
      </div>
    </footer>
  );
}
