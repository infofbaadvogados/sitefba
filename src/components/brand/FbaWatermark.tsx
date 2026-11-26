import Image from "next/image";

interface FbaWatermarkProps {
  id?: string;
  variant?: "light" | "dark";
  className?: string;
}

export function FbaWatermark({
  id,
  variant = "light",
  className = "",
}: FbaWatermarkProps) {
  return (
    <div
      id={id}
      title="Marca d'água decorativa FBA Advogados"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <Image
        src="/images/fba-symbol.png"
        alt=""
        title="Símbolo decorativo FBA Advogados"
        width={560}
        height={415}
        className={`h-auto w-full object-contain ${
          variant === "dark"
            ? "opacity-[0.045] brightness-0 invert"
            : "opacity-[0.045] grayscale"
        }`}
      />
    </div>
  );
}
