import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24 text-center">
      <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#047857]">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-[#0f1f19]">
        That Tent Blueprint Isn&apos;t Here
      </h1>
      <p className="mx-auto mt-3 max-w-md text-sm text-[#4b5e55]">
        Test your tent floor and sleeping pad combination in our interactive top-down simulator or
        browse all 10 compatibility clusters.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link href="/#simulator" className="btn btn-primary text-sm">
          Open Top-Down Simulator
        </Link>
        <Link href="/guides/" className="btn btn-ghost text-sm">
          Browse All 2,500 Guides
        </Link>
      </div>
    </div>
  );
}
