import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-content-center gap-4 p-5 text-center">
      <h1 className="text-4xl font-extrabold">Este tênis não existe</h1>
      <Link
        href="/"
        className="press bg-ink rounded-full grid min-h-14 place-items-center px-6 font-bold text-white"
      >
        Voltar para a loja
      </Link>
    </main>
  );
}
