import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/Container";

export default function NotFound() {
  return (
    <main className="flex flex-1 items-center py-32">
      <Container>
        <p className="label text-[11px] text-ink-faint">404</p>
        <h1 className="font-display mt-4 max-w-lg text-4xl italic tracking-tight text-ink sm:text-5xl">
          This page didn&apos;t ship.
        </h1>
        <p className="mt-4 max-w-md text-ink-muted">
          The page you&apos;re looking for doesn&apos;t exist, or moved.
        </p>
        <Link
          href="/"
          className="label mt-8 inline-flex items-center gap-2 text-[11px] text-rust hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Back home
        </Link>
      </Container>
    </main>
  );
}
