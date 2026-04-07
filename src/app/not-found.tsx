import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4">
      <div className="max-w-md text-center">
        <p className="mb-2 text-7xl font-extrabold text-primary-600">404</p>
        <h1 className="mb-2 text-2xl font-bold text-gray-900">
          Pagina nao encontrada
        </h1>
        <p className="mb-6 text-gray-600">
          A pagina que voce esta procurando nao existe ou foi movida.
        </p>
        <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700"
          >
            <Home className="h-4 w-4" />
            Pagina Inicial
          </Link>
          <Link
            href="/loja"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-gray-200 px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50"
          >
            <Search className="h-4 w-4" />
            Explorar Loja
          </Link>
        </div>
      </div>
    </div>
  );
}
