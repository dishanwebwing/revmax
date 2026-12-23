import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <main className="on-dark relative isolate flex min-h-svh flex-col overflow-hidden bg-petrol">
      <Image src="/art/09-hero.svg" alt="" width={1500} height={1300} unoptimized className="absolute top-0 right-0 -z-10 h-full w-3/4 object-cover object-right opacity-40 lg:w-1/2 lg:opacity-100" />
      <div className="wrap pt-5"><Link href="/" className="inline-block"><Logo /></Link></div>
      <div className="wrap my-auto py-10">
        <h1 className="h-section">We could not <br /><span className="text-lime">find that page.</span></h1>
        <p className="mt-6 max-w-[26em]">The address may have changed or may have been typed incorrectly.</p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-lime">Back to home <Arrow /></Link>
          <Link href="/services/" className="btn btn-lime-line">View our services <Arrow /></Link>
        </div>
      </div>
    </main>
  );
}
