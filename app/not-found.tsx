import Link from "next/link";
import { Arrow } from "@/components/Arrow";

export default function NotFound() {
  return (
    <section className="wrap py-32">
      <h1 className="title-1">Nothing here.</h1>
      <p className="mt-6 text-ink-2">This page doesn’t exist, or it has moved.</p>
      <Link href="/#work" className="btn mt-8">See all work <Arrow /></Link>
    </section>
  );
}
