import BackgroundVideo from "./BackgroundVideo";
import { cldImage } from "../../lib/cloudinary";

const WIDTHS = [640, 1080, 1600];

const HeroLayout = ({ videoSrc, poster, children }) => (
  <section className="relative h-screen w-full overflow-hidden">
    <div className="absolute inset-0 z-0">
      <div className="absolute inset-0 brightness-[0.8]">
        <img
          src={cldImage(poster, 1600)}
          srcSet={WIDTHS.map((w) => `${cldImage(poster, w)} ${w}w`).join(", ")}
          sizes="100vw"
          alt=""
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <BackgroundVideo src={videoSrc} />
      </div>
      <div className="absolute inset-0 bg-black/50" />
    </div>

    <div className="relative z-10 flex items-end pb-16 h-full w-full">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-3 gap-x-5 w-full px-4 sm:px-6 md:px-7 lg:px-8 xl:px-16">
        {children}
      </div>
    </div>
  </section>
);

export default HeroLayout;
