import Image from "next/image";
import { MapPin } from "lucide-react";
import type { CertificateItem } from "../../lib/data";

export function CertificateCard({ certificate }: { certificate: CertificateItem }) {
  return (
    <article className="group h-full border border-border rounded-2xl overflow-hidden hover:border-primary/40 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300 bg-white flex flex-col">
      <div className="overflow-hidden h-44 bg-muted">
        <Image
          src={certificate.image}
          alt={certificate.title}
          width={800}
          height={400}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      <div className="p-6 flex flex-col flex-1">
        <div className="flex items-start mb-3">
          <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${certificate.tagColor}`}>
            {certificate.tag}
          </span>
        </div>

        <h3 className="font-semibold text-foreground text-md leading-snug mb-2">{certificate.title}</h3>

        <div className="flex items-center gap-1 text-xs text-muted-foreground mb-3">
          <MapPin size={10} />
          <span>{certificate.loc}</span>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed mb-2 flex-1">{certificate.desc}</p>
      </div>
    </article>
  );
}
