'use client';

import Image from "next/image";
import { FadeIn } from "./fadeIn";
import { CERTIFICATE, CERTIFICATE_CATEGORY_FILTERS } from "@/lib/data";
import { useState } from "react";
import { MapPin } from "lucide-react";

export function Certificate() {

    const [activeTab, setActiveTab] = useState("all");
    
    const filteredCertificates = activeTab === "all" 
        ? CERTIFICATE 
        : CERTIFICATE.filter((s) => s.category === activeTab);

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

        {/* Tab Filter */}
        <div className="inline-flex flex-wrap justify-center bg-neutral-100 p-1.5 rounded-full border border-neutral-200 mb-12 gap-1">
          {CERTIFICATE_CATEGORY_FILTERS.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeTab === tab.id 
                  ? "bg-white text-primary shadow-sm border border-neutral-200" 
                  : "text-neutral-500 hover:text-neutral-900"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Certificate Card */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {filteredCertificates.map((certificate, i) => (
            <FadeIn key={certificate.title} delay={i * 0.1}>
            <article className="group border border-border rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 bg-white flex flex-col">
                <div className="overflow-hidden h-44 bg-muted">
                <Image
                    src={certificate.image}
                    alt={certificate.title}
                    width={400}
                    height={200}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                </div>

                <div className="p-6 flex flex-col flex-1">
                <div className="flex items-start justify-between mb-3">
                    <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${certificate.tagColor}`}>
                    {certificate.tag}
                    </span>
                    <div className="flex gap-2"></div>
                </div>

                <h3 className="font-semibold text-foreground text-md leading-snug mb-2">{certificate.title}</h3>
                
                <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
                <MapPin size={10}/>
                <span>{certificate.loc}</span>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed mb-2 flex-1">{certificate.desc}</p>
                </div>
            </article>
            </FadeIn>
        ))}
        </div>
      </div>
    </section>
  );
}