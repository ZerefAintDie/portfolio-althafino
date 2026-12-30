"use client";

import Image from "next/image";
import { Dialog } from "@base-ui/react/dialog";
import { ExternalLink, X } from "lucide-react";
import type { ProjectItem } from "../../lib/projects";

export function ProjectPreview({ project }: { project: ProjectItem }) {
  return (
    <Dialog.Root>
      <Dialog.Trigger className="mt-5 w-full cursor-pointer text-center text-sm font-medium text-white bg-primary border border-primary rounded-xl px-4 py-2 transition-colors hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
        {project.embed ? "Live preview" : "View screenshot"}
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-[100] bg-black/60" />
        <Dialog.Popup
          data-lenis-prevent
          className="fixed inset-3 md:inset-8 z-[101] flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl outline-none"
        >
          <div className="flex items-center gap-3 border-b border-border px-4 py-3">
            <Dialog.Title className="flex-1 truncate text-sm font-semibold text-foreground">
              {project.title}
            </Dialog.Title>
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex shrink-0 items-center gap-1.5 text-sm font-medium text-primary hover:underline"
              >
                Open site
                <ExternalLink size={14} />
              </a>
            )}
            <Dialog.Close
              aria-label="Close preview"
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-lg text-muted-foreground hover:bg-muted hover:text-foreground"
            >
              <X size={18} />
            </Dialog.Close>
          </div>
          {project.embed ? (
            <iframe src={project.embed} title={project.title} className="w-full flex-1 border-0 bg-white" />
          ) : (
            <div className="relative m-4 flex-1">
              <Image
                src={project.image}
                alt={`Screenshot of ${project.title}`}
                fill
                sizes="100vw"
                className="object-contain"
              />
            </div>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
