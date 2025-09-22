import Link from 'next/link';

const Page: React.FC = () => {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-[32px] row-start-2 items-center sm:items-start">
        <h1 className="text-3xl font-bold">Bienvenido a nuestra Book Store</h1>
        <p className="text-center sm:text-left">Selecciona una opción para continuar:</p>
        <ul className="space-y-4">
          <li>
            <Link href="/authors" className="text-lg text-blue-500 hover:underline">
              Ver Autores
            </Link>
          </li>
          <li>
            <Link href="/create" className="text-lg text-blue-500 hover:underline">
              Crear Autor
            </Link>
          </li>
        </ul>
      </main>
      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn more
        </a>
      </footer>
    </div>
  );
};

export default Page;


