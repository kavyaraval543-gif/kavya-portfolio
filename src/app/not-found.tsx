import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center py-32">
      <Container>
        <p className="mono-label text-[11px] text-white/35">404</p>
        <h1 className="mt-4 max-w-lg text-4xl font-medium tracking-tight text-white sm:text-5xl">
          This page didn&apos;t ship.
        </h1>
        <p className="mt-4 max-w-md text-white/50">
          The page you&apos;re looking for doesn&apos;t exist, or moved.
        </p>
        <Link
          href="/"
          className="mono-label mt-8 inline-flex items-center gap-2 text-[11px] text-lime-300 hover:text-lime-200"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back home
        </Link>
      </Container>
    </main>
  );
}
