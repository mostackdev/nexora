export default function AppLoading({ isAdmin }: { isAdmin?: boolean }) {
  return (
    <div
      className={`fixed flex items-center justify-center ${
        isAdmin
          ? "inset-0"
          : "inset-x-0 bottom-0 top-[68px] lg:top-[428px]"
      }`}
    >
      <div className="relative flex items-center justify-center">
        {/* Outer spinning ring */}
        <span className="absolute h-16 w-16 animate-spin rounded-full border-4 border-transparent border-t-primary" />

        {/* Pulsing glow ring */}
        <span className="absolute h-14 w-14 animate-ping rounded-full bg-primary/20" />

        {/* Favicon */}
        <img
          src="https://res.cloudinary.com/dsnbjtkts/image/upload/v1797545300/copy_of_d1d3c978-8e27-40b2-b02f-f657756a3ddf_ff8xm3.webp"
          alt="Loading..."
          className="relative h-8 w-8 animate-pulse rounded-full object-contain"
        />
      </div>
    </div>
  );
}
