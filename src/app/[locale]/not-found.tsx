import Link from "@/components/localized-link";
import { Icon } from "@/components/icon";

export default function NotFound() {
  return <main id="conteudo" className="not-found"><span className="error-code">404</span><h1>Esse caminho ainda não existe.</h1><p>Mas tem muita coisa para explorar por aqui.</p><Link className="button" href="/">Voltar ao início <Icon name="arrow" size={18} /></Link></main>;
}
