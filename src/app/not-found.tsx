import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/ui/Arrow";
import { Logo } from "@/components/ui/Logo";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <main className="on-dark relative isolate flex min-h-svh flex-col overflow-hidden bg-petrol">
      <Image src="/art/09-hero.svg" alt="" width={1500} height={1300} unoptimized className="absolute top-0 right-0 -z-10 h-full w-3/4 object-cover object-right opacity-60 md:opacity-100" />
      <div className="wrap pt-6"><Link href="/" className="inline-block"><Logo /></Link></div>
      <div className="wrap my-auto py-16">
        <h1 className="h-hero">This page has <br /><span className="text-lime">checked out.</span></h1>
        <p className="mt-6 max-w-[26em]">The address may have changed, or it was typed incorrectly.</p>
        <Link href="/" className="btn btn-lime mt-9">Back to home <Arrow /></Link>
      </div>
    </main>
  );
}
