import { Download } from "lucide-react";
import { asset, assets } from "@/lib/assets";

interface Props {
  className?: string;
  children?: React.ReactNode;
}

/** Télécharge le CV, ou mène à la section CV tant que le PDF n'est pas déposé. */
export default function CvButton({ className = "button button-secondary", children = "Télécharger mon CV" }: Props) {
  const { available, path } = assets.cv;
  const attributes = available ? { href: asset(path), download: "CV_Nassia_Chemlal.pdf" } : { href: `${asset("/")}#cv` };
  return (
    <a {...attributes} className={`${className} [--shift-y:2px]`}>
      {children}
      <Download size={17} aria-hidden />
    </a>
  );
}
