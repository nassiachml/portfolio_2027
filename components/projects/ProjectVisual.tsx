import Picture from "@/components/ui/Picture";
import type { Category, Project } from "@/data/projects";
import { projectImages } from "@/lib/assets";

/** Motif abstrait par catégorie, quand aucune image réelle n'est disponible. */
function Motif({ category, seed }: { category: Category; seed: number }) {
  const stroke = { fill: "none", stroke: "#22D3EE", strokeWidth: 1.25 };
  const motifs: Record<Category, React.ReactNode> = {
    // Gabarit de page
    Développement: (
      <g {...stroke}>
        <rect x="150" y="90" width="500" height="330" rx="10" />
        <path d="M150 130h500M190 200h190M190 228h150M190 290h90" />
        <rect x="430" y="170" width="180" height="200" rx="6" opacity=".5" />
        <circle cx="520" cy="270" r="52" fill="#164E63" stroke="none" />
      </g>
    ),
    // Composition d'affiche
    Graphisme: (
      <g {...stroke}>
        <rect x="270" y="50" width="260" height="400" />
        <circle cx="400" cy="190" r="92" fill="#164E63" stroke="none" />
        <path d="M270 190h260M400 50v400M270 50l260 400M530 50L270 450" opacity=".45" />
        <path d="M300 350h200M300 378h130" strokeWidth="6" />
      </g>
    ),
    // Publications en file
    Communication: (
      <g {...stroke}>
        {[0, 1, 2, 3, 4].map((i) => (
          <rect key={i} x={110 + i * 120} y={110 + Math.abs(2 - i) * 28} width="100" height={250 - Math.abs(2 - i) * 56} rx="8" fill={i === 2 ? "#164E63" : "none"} opacity={i === 2 ? 1 : 0.6} />
        ))}
      </g>
    ),
    "Audiovisuel et WebTV": [
      // Onde sonore
      <g key="son" {...stroke}>
        {Array.from({ length: 41 }, (_, i) => {
          const half = 14 + Math.abs(Math.sin(i * 0.71) * Math.cos(i * 0.23)) * 120;
          return <path key={i} d={`M${120 + i * 14} ${250 - half}v${half * 2}`} strokeWidth="4" stroke={i === 17 ? "#67E8F9" : i < 17 ? "#22D3EE" : "#164E63"} />;
        })}
        <path d="M358 90v320" stroke="#67E8F9" />
      </g>,
      // Mur de caméras en régie
      <g key="regie" {...stroke}>
        <rect x="130" y="80" width="350" height="220" fill="#164E63" strokeWidth="2.5" />
        {[[500, 80], [500, 197], [130, 320], [313, 320], [500, 320]].map(([x, y]) => (
          <rect key={`${x}-${y}`} x={x} y={y} width="167" height="103" opacity=".6" />
        ))}
        <circle cx="305" cy="190" r="48" />
        <path d="M291 190h28m-14-14v28" />
      </g>,
      // Viseur de caméra
      <g key="viseur" {...stroke}>
        <path d="M130 130V80h50M670 130V80h-50M130 370v50h50M670 370v50h-50" strokeWidth="2.5" />
        <path d="M310 80v340M490 80v340M130 193h540M130 307h540" opacity=".28" />
        <circle cx="490" cy="250" r="66" fill="#164E63" stroke="none" />
        <circle cx="490" cy="250" r="100" opacity=".6" />
        <path d="M476 250h28m-14-14v28" />
      </g>,
    ][seed % 3],
  };
  return (
    <svg aria-hidden viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="h-full w-full bg-surface">
      {motifs[category]}
    </svg>
  );
}

interface Props {
  project: Pick<Project, "slug" | "title" | "category" | "imageAlts">;
  index: number;
  sizes: string;
  className?: string;
  priority?: boolean;
  /** Vrai quand le titre voisin décrit déjà l'image. */
  decorative?: boolean;
}

export default function ProjectVisual({ project, index, sizes, className = "", priority, decorative }: Props) {
  const [cover] = projectImages(project.slug);
  return cover ? (
    <Picture
      image={cover}
      alt={decorative ? "" : (project.imageAlts?.[cover.name] ?? `Aperçu du projet ${project.title}`)}
      sizes={sizes}
      priority={priority}
      className={`h-full w-full object-cover object-left-top ${className}`}
    />
  ) : (
    <div className={`h-full w-full ${className}`}>
      <Motif category={project.category} seed={index} />
    </div>
  );
}
