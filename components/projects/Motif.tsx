import type { Category } from "@/data/projects";

/**
 * Signe abstrait par métier, pour les projets sans image réelle.
 * Il prend la couleur du texte courant : aucun visuel n'imite une capture.
 */
export default function Motif({ category, variant, className = "" }: { category: Category; variant: number; className?: string }) {
  const signs: Record<Category, React.ReactNode> = {
    Développement: (
      <>
        {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${60 + i * 60} 40v420`} />)}
        {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M40 ${60 + i * 54}h520`} />)}
        <path d="M60 60h240v216H60z M360 276h180v162H360z" fill="currentColor" stroke="none" />
      </>
    ),
    Graphisme: (
      <>
        <path d="M130 30h340v440H130zM130 30l340 440M470 30L130 470M300 30v440M130 250h340" />
        <circle cx="300" cy="250" r="170" />
        <path d="M300 80a170 170 0 0 1 0 340z" fill="currentColor" stroke="none" />
      </>
    ),
    Communication: (
      <>
        {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={130 + i * 46} cy="250" r={70 + i * 24} />)}
        <circle cx="130" cy="250" r="70" fill="currentColor" stroke="none" />
      </>
    ),
    "Audiovisuel et WebTV":
      variant % 3 === 0 ? (
        Array.from({ length: 31 }, (_, i) => {
          const half = 12 + Math.abs(Math.sin(i * 0.71) * Math.cos(i * 0.23)) * 190;
          return <path key={i} d={`M${60 + i * 16} ${250 - half}v${half * 2}`} strokeWidth="5" />;
        })
      ) : variant % 3 === 1 ? (
        <>
          <path d="M40 60h340v230H40z" fill="currentColor" stroke="none" />
          <path d="M400 60h160v106H400zM400 184h160v106H400zM40 310h160v110H40zM220 310h160v110H220zM400 310h160v110H400z" />
        </>
      ) : (
        <>
          {[210, 165, 120, 75].map((r) => <circle key={r} cx="300" cy="250" r={r} />)}
          <circle cx="300" cy="250" r="34" fill="currentColor" stroke="none" />
          <path d="M50 100V40h60M550 100V40h-60M50 400v60h60M550 400v60h-60" strokeWidth="4" />
        </>
      ),
  };
  return (
    <svg aria-hidden viewBox="0 0 600 500" className={className} fill="none" stroke="currentColor" strokeWidth="1.5">
      {signs[category]}
    </svg>
  );
}
