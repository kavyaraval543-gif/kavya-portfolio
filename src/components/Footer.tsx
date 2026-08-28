import Link from "next/link";
import { Container } from "./Container";
import { contact } from "@/data/contact";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div>
          <Link href="/" className="font-display italic text-ink">
            Kavya Raval
          </Link>
          <p className="label mt-1 text-[10px] text-ink-faint">Product · Tech · Data · AI</p>
        </div>
        <div className="label flex items-center gap-5 text-[10px] text-ink-muted">
          {contact.linkedin ? (
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              LinkedIn
            </a>
          ) : null}
          {contact.github ? (
            <a href={contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              GitHub
            </a>
          ) : null}
          {contact.email ? (
            <a href={`mailto:${contact.email}`} className="hover:text-ink">
              Email
            </a>
          ) : null}
          <span className="text-ink-faint">© {year}</span>
        </div>
      </Container>
    </footer>
  );
}
