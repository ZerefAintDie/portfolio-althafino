'use client';

import Link from "next/link";
import { FadeIn } from "./fadeIn";
import { CERTIFICATE } from "@/lib/data";
import { CertificateCard } from "../shared/CertificateCard";
import { ExternalLink } from "lucide-react";

export function Certificate() {
    return (
    <section id="certificates" className="py-28 px-6 bg-background relative overflow-hidden">
    {/* Subtle grid background - Tambahkan z-0 agar selalu di paling belakang */}
      <div
        className="pointer-events-none absolute inset-0 z-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(#0f766e 1px, transparent 2px), linear-gradient(90deg, #0f766e 1px, transparent 2px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="max-w-6xl mx-auto relative z-10">
        <FadeIn>
          <p className="text-xs font-mono tracking-widest text-primary uppercase mb-3">certificate</p>
          <h2
            className="text-3xl md:text-4xl font-bold text-foreground mb-4"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            My Certificates
          </h2>
          <p className="text-muted-foreground max-w-lg mb-14">
            Every grinds need their legal documents as a proof of authenticity.
          </p>
        </FadeIn>

        {/* Certificate Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {CERTIFICATE.slice(0, 6).map((certificate, i) => (
            <FadeIn key={certificate.title} delay={i * 0.1}>
              <CertificateCard certificate={certificate} />
            </FadeIn>
          ))}
        </div>

        <FadeIn delay={0.3}>
          <div className="mt-12 text-center">
            <Link
              href="/certificates"
              className="inline-flex items-center px-6 py-3 gap-2 text-black text-sm font-medium hover:text-primary transition-colors"
            >
              View all certificates
              <ExternalLink size={14} />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
