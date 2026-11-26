import { Building2, FileText, Landmark, Scale, ShieldCheck } from "lucide-react";
import type { PracticeIconName } from "@/types/content";

interface PracticeIconProps {
 name: PracticeIconName;
 className?: string;
}

export function PracticeIcon({
 name,
 className ="h-6 w-6 text-fba-bordo",
}: PracticeIconProps) {
 switch (name) {
 case"landmark":
 return <Landmark className={className} strokeWidth={1.6} aria-hidden="true"/>;
 case"building":
 return <Building2 className={className} strokeWidth={1.6} aria-hidden="true"/>;
 case"shield":
 return <ShieldCheck className={className} strokeWidth={1.6} aria-hidden="true"/>;
 case"scale":
 return <Scale className={className} strokeWidth={1.6} aria-hidden="true"/>;
 case"file-text":
 return <FileText className={className} strokeWidth={1.6} aria-hidden="true"/>;
 }
}
