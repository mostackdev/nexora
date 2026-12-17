
import Image from "next/image";

const Logo = () => {
  return (
    <div className="relative h-full w-48">
      <Image
        src="https://res.cloudinary.com/dsnbjtkts/image/upload/v1797545490/copy_of_whatsapp_image_2026-09-03_at_63018_pm_2_kzz88z.webp"
        alt="Nexora"
        fill
        priority
        sizes="(max-width: 640px) 160px, 192px"
        className="object-contain object-left"
      />
    </div>
  );
};

export default Logo;
