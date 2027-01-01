import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Motif from "@/components/projects/Motif";
import Drift from "@/components/ui/Drift";
import Picture from "@/components/ui/Picture";
import type { Project } from "@/data/projects";
import { projectImages } from "@/lib/assets";

/** Un écran par projet web. Trois compositions, choisies selon les images disponibles et la position. */
export default function ProjectPanel({ project, index }: { project: Project; index: number }) {
  const images = projectImages(project.slug);
  const cover = images[0];
  const mobile = images.find(({ name }) => name.endsWith("mobile"));
  const mirrored = index % 2 === 1;

  return (
    <article
      data-project={project.slug}
      data-tone={project.tone}
      className={`${project.tone} relative overflow-hidden lg:h-svh lg:min-h-[42rem] lg:[@media(min-height:672px)]:sticky lg:[@media(min-height:672px)]:top-0`}
    >
      <Link href={`/projets/${project.slug}/`} className="group flex h-full flex-col focus-visible:outline-offset-[-10px]">
        {cover ? (
          <div className={`relative order-2 mt-10 pl-5 sm:pl-8 lg:absolute lg:bottom-0 lg:mt-0 lg:w-[61%] lg:pl-0 ${mirrored ? "lg:left-0" : "lg:right-0"}`}>
            <div className={`overflow-hidden rounded-tl-[3px] lg:h-[66svh] ${mirrored ? "lg:rounded-tl-none lg:rounded-tr-[3px]" : ""}`}>
              <Picture
                image={cover}
                alt=""
                sizes="(min-width: 1024px) 61vw, 95vw"
                className="aspect-[16/10] w-full object-cover object-left-top transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03] lg:aspect-auto lg:h-full"
              />
            </div>
            {mobile && (
              <Drift distance={90} className={`absolute bottom-6 hidden w-[10.5rem] lg:block xl:w-[12.5rem] ${mirrored ? "-right-16" : "-left-16"}`}>
                <Picture image={mobile} alt="" sizes="200px" className="w-full rounded-[10px] border-[5px] border-noir" />
              </Drift>
            )}
          </div>
        ) : (
          <div className="order-2 mt-6 flex justify-end lg:absolute lg:-bottom-[6svh] lg:-right-[3vw] lg:mt-0">
            <Motif category={project.category} variant={index} className="w-[88vw] transition-transform duration-[1400ms] ease-out group-hover:-translate-x-5 sm:w-[60vw] lg:h-[82svh] lg:w-auto" />
          </div>
        )}

        <div className={`shell relative order-1 flex flex-col pt-20 lg:h-full lg:justify-between lg:pb-14 lg:pt-20 ${mirrored ? "lg:items-end" : ""}`}>
          <h3 className={`text-[clamp(2.75rem,7.8vw,8.5rem)] lg:text-[clamp(4rem,min(7.8vw,11.5svh),8.5rem)] leading-[0.88] tracking-[-0.04em] lg:max-w-[9em] ${mirrored ? "lg:text-right" : ""}`}>{project.title}</h3>
          <div className={`mt-6 lg:mt-0 ${cover ? "lg:w-[26%]" : "lg:w-[32%]"}`}>
            <p className="max-w-md text-xl leading-snug">{project.summary}</p>
            <p className="mt-4 text-muted">{project.technologies.join(", ")}</p>
            <p className="mt-7 flex items-center gap-3 font-medium">
              <span className="link">Voir l&apos;étude de cas</span>
              <ArrowRight size={18} aria-hidden className="transition-transform duration-500 ease-out group-hover:translate-x-2" />
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
