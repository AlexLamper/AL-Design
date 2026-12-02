import Image from "next/image";

type LogoProps = {
  className?: string;
  /**
   * Which artwork to use. "default"/"dark" → black logo (for the light UI),
   * "light" → white logo (for dark backgrounds).
   */
  variant?: "default" | "light" | "dark";
};

export default function Logo({ className, variant = "default" }: LogoProps) {
  const src =
    variant === "light" ? "/logo/al-design-white-trim.png" : "/logo/al-design-dark-trim.png";
  const autoClass = variant === "default" ? "logo-auto" : "";
  return (
    <Image
      src={src}
      alt="AL Design"
      width={512}
      height={512}
      priority
      className={`${autoClass} ${className ?? ""}`.trim()}
    />
  );
}
