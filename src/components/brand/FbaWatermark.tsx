interface FbaWatermarkProps {
 variant?:"light"|"dark";
 className?: string;
}

export function FbaWatermark({
 variant ="light",
 className ="",
}: FbaWatermarkProps) {
 const strokeColor = variant ==="light"?"#F3ECEE":"rgba(255,255,255,0.035)";
 const barFill = variant ==="light"?"#F3ECEE":"rgba(255,255,255,0.035)";

 return (
 <svg
 aria-hidden="true"
 viewBox="0 0 520 340"
 fill="none"
 className={`pointer-events-none select-none ${className}`}
 >
 <circle cx="190"cy="170"r="128"stroke={strokeColor} strokeWidth="38"/>
 <circle cx="330"cy="170"r="128"stroke={strokeColor} strokeWidth="38"/>
 <rect x="208"y="152"width="46"height="36"fill={barFill} />
 <rect x="266"y="152"width="46"height="36"fill={barFill} />
 </svg>
 );
}
