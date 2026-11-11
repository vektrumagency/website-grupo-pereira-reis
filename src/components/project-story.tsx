import type { Project } from "@/lib/content";
import { ParallaxPhoto } from "./parallax-photo";
import { Reveal } from "./reveal";

// Um projeto em zigue-zague: capa grande de um lado e texto do outro, com
// 1-2 fotos a intercalar por baixo. `flip` troca os lados.
export function ProjectStory({
  project,
  index,
  flip,
}: {
  project: Project;
  index: number;
  flip: boolean;
}) {
  const [first, second] = project.gallery;

  return (
    <article className="grid grid-cols-1 gap-y-10 md:grid-cols-12 md:gap-x-8 md:gap-y-0">
      <ParallaxPhoto
        src={project.cover}
        alt={project.title}
        sizes="(min-width: 768px) 58vw, 100vw"
        priority={index === 0}
        className={`aspect-[4/3] md:col-span-7 md:row-start-1 ${flip ? "md:col-start-6" : "md:col-start-1"}`}
      />

      <Reveal
        delay={0.15}
        className={`flex flex-col justify-center md:col-span-4 md:row-start-1 ${flip ? "md:col-start-1 md:pr-4" : "md:col-start-9 md:pl-4"}`}
      >
        <span className="text-gold-sheen text-[clamp(3.5rem,7vw,6rem)] font-light leading-none">
          {String(index + 1).padStart(2, "0")}
        </span>
        <p className="mt-6 text-[0.72rem] uppercase tracking-[0.18em] text-gold">
          {project.area}
        </p>
        <h2 className="mt-4 text-[clamp(1.6rem,3vw,2.4rem)] font-light leading-[1.15] text-bone">
          {project.title}
        </h2>
        <span className="my-6 h-px w-10 bg-gold/50" />
        <p className="text-[0.95rem] font-light leading-[1.9] text-bone/70">
          {project.summary}
        </p>
        <p className="mt-6 text-[0.72rem] uppercase tracking-[0.18em] text-bone/70">
          {project.location} · {project.year}
        </p>
      </Reveal>

      {first && (
        <ParallaxPhoto
          src={first.src}
          alt={first.caption ?? project.title}
          caption={first.caption}
          sizes="(min-width: 768px) 33vw, 100vw"
          depth={12}
          className={`aspect-[3/4] md:col-span-4 md:row-start-2 md:mt-[-6rem] ${flip ? "md:col-start-8" : "md:col-start-2"}`}
        />
      )}
      {second && (
        <ParallaxPhoto
          src={second.src}
          alt={second.caption ?? project.title}
          caption={second.caption}
          sizes="(min-width: 768px) 42vw, 100vw"
          depth={10}
          className={`aspect-[4/3] md:col-span-5 md:row-start-2 md:mt-24 ${flip ? "md:col-start-2" : "md:col-start-7"}`}
        />
      )}
    </article>
  );
}
