import Link from "next/link";

export default function CommunityHome() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-20">
      <p className="text-sm font-black uppercase tracking-[.24em] text-teal-300">Prévia para revisão · ambiente local</p>
      <h1 className="mt-5 text-4xl font-black md:text-6xl">FORGED Community Edition</h1>
      <p className="mt-5 max-w-2xl text-lg text-slate-300">Convide uma pessoa para testar o duelo. Escolha Emberhold Blitz ou Tidecall Control, crie uma sala e compartilhe o código. Nesta prévia, use dois perfis do navegador no mesmo computador.</p>
      <div className="mt-9 flex flex-wrap gap-4">
        <Link href="/pvp" className="rounded-lg bg-teal-300 px-5 py-3 font-bold text-slate-950">Abrir sala 1v1</Link>
        <Link href="/play" className="rounded-lg border border-slate-500 px-5 py-3 font-bold">Treinar contra a IA</Link>
      </div>
      <p className="mt-8 text-sm text-slate-400">Sem conexão com o servidor oficial, OAuth, Ranked ou pagamentos.</p>
    </main>
  );
}
