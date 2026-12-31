import type { SharedProps } from "@typing";
import Link from "next/link";
import Head from "next/head";

export type LayoutProps = SharedProps<unknown>;

export const Layout = ({ children, className }: LayoutProps) => {
  return (
    <>
      <Head>
        <title>Paints</title>
        <meta name="description" content="Help choose your paint colours" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <main className="main-content-container flex flex-col bg-gradient-to-b from-[#2e026d] to-[#15162c]">
        <div className="mx-auto flex min-h-screen w-full max-w-6xl flex-col items-start gap-3 px-5 py-8 text-white">
          <nav aria-label="Main navigation" className="mb-5 flex gap-6">
            <Link className="underline underline-offset-2" href="/">
              Paint catalogue
            </Link>
            <Link
              className="underline underline-offset-2"
              href="/paint-collection"
            >
              Paint collection
            </Link>
          </nav>
          {children}
        </div>
      </main>
    </>
  );
};
