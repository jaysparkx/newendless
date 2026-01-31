// "use client";

// import React from "react";
// import { useTranslations } from "next-intl";  
// import { motion } from "framer-motion";
// import Image from "next/image";
// import dynamic from "next/dynamic";
// import LearnMoreButton from "../common/letsTalkBtn";
// import Link from "next/link";
// import { useLocale } from "next-intl";


// // Dynamically import the Aurora component to avoid SSR issues
// // const Aurora = dynamic(() => import("../../components/common/Aurora"), {
// //   ssr: false,
// //   loading: () => (
// //     <div className="absolute inset-0 z-0">
// //       <Image 
// //         src="/images/aboutusbg.png" 
// //         alt="About Background" 
// //         fill 
// //         className="object-cover" 
// //       />
// //     </div>
// //   ),
// // });



// export default function HeroSection() {
//   const t = useTranslations("Aboutushero"); // Translation hook
//     const locale = useLocale();

//   // Animation variants for text appearance
//   const textVariant = {
//     hidden: { opacity: 0, y: -50 },
//     visible: (i = 1) => ({
//       opacity: 1,
//       y: 0,
//       transition: { delay: i * 0.3 + 1, duration: 1, ease: "easeOut" },
//     }),
//   };



//   return (
//     <section className="relative w-full h-screen overflow-hidden">
      
//       {/* Aurora Background */}
//       {/* <div className="absolute inset-0 z-0">
//         <Aurora 
//           colorStops={["#A3F0AC", "#e9c369", "#50808c"]} 
//           blend={2.0} 
//           amplitude={2.0} 
//           speed={1.0} 
//           prefill 
//         />
//       </div> */}

//       {/* Black Glass Blur Overlay */}
//       <div className="absolute inset-0 z-10 bg-black/50 backdrop-blur-xl pointer-events-none" />

//       {/* Main Content */}
//       <div className="relative z-20 w-full h-full grid grid-cols-1 lg:grid-cols-12 gap-y-2 gap-x-5 px-4 sm:px-6 md:px-7 lg:px-8 xl:px-16 place-content-end">

//         {/* Top Label / Company Name */}
//         <motion.div 
//           className="col-span-12 mb-2" 
//           custom={0} 
//           initial="hidden" 
//           animate="visible" 
//           variants={textVariant}
//         >
//           <div className="inline-flex items-center justify-center text-white px-6 py-2 rounded-xl bg-[linear-gradient(180deg,#5c545426,#b8a7a726)] backdrop-blur-lg mb-4">
//             <span>{t("companyName")}</span>
//           </div>
//         </motion.div>

//         {/* Main Heading */}
//         <motion.div 
//           className="col-span-12 md:col-span-5 lg:col-span-10 2xl:col-span-7 mb-4" 
//           custom={1} 
//           initial="hidden" 
//           animate="visible" 
//           variants={textVariant}
//         >
//           <h1 className="text-white text-4xl sm:text-5xl lg:text-7xl font-medium leading-tight">
//             {t("mainHeading")} <br /> {t("spanHeading")}
//           </h1>
//         </motion.div>

//         {/* Subheading and Description */}
//         <motion.div 
//           className="col-span-12 lg:col-span-10 2xl:col-start-8 2xl:col-span-5 mb-6" 
//           custom={2} 
//           initial="hidden" 
//           animate="visible" 
//           variants={textVariant}
//         >
//           <h4 className="text-white font-extrabold text-xl lg:text-base mb-0">{t("subHeading")}</h4>
//           <p className="text-white text-base font-normal mt-2">{t("description")}</p>

//           {/* Learn More Button */}
//           <Link href={`/${locale}/contact`} className="flex flex-row gap-3 mt-4">
//                  <LearnMoreButton />
//           </Link>
//         </motion.div>
//       </div>

//       {/* Trusted Logos Carousel */}
//       {/* <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4 z-20 text-center">
//         <p className="text-white font-light text-sm lg:text-base mb-4">{t("trustedBy")}</p>
//         <div className="relative w-full overflow-hidden">
//           <motion.div 
//             className="flex gap-10 sm:gap-16" 
//             animate={{ x: ["0%", "-50%"] }} 
//             transition={{ ease: "linear", duration: 20, repeat: Infinity }}
//           >
//             {[...logos, ...logos].map((logo, index) => (
//               <Image 
//                 key={index} 
//                 src={logo} 
//                 alt="logo" 
//                 width={90} 
//                 height={40} 
//                 className="object-contain opacity-80 hover:opacity-100 transition" 
//               />
//             ))}
//           </motion.div>
//         </div>
//       </div> */}
//     </section>
//   );
// }

"use client";

import React from "react";
import Link from "next/link";
import { useTranslations } from "next-intl";
import HeroLayout from "../common/HeroLayout";
import LearnMoreButton from "../common/letsTalkBtn";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";

const HeroSection = () => {
  const t = useTranslations("Aboutushero");
  const locale = useLocale();

  // Animation variants for text elements
  const fadeDown = {
    hidden: { opacity: 0, y: -50 },
    visible: (i = 1) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.3 + 0.2, duration: 1, ease: "easeOut" },
    }),
  };

  return (
    <main className="transition-spacing duration-300 ">
      <HeroLayout
        videoSrc="https://res.cloudinary.com/dupanjslv/video/upload/v1769054317/ff_online-video-cutter_f2twdt.mp4"
        poster="https://res.cloudinary.com/dupanjslv/image/upload/v1768755243/Screenshot_2026-01-18_185335_otqr04.png"
      >
        {/* Subheading */}
        <motion.div
          className="col-span-12"
          custom={0}
          initial="hidden"
          animate="visible"
          variants={fadeDown}
        >
          <h4 className="text-white font-light text-sm lg:text-base mb-0">
          {t("companyName")}
          </h4>
        </motion.div>

        {/* Main Heading */}
        <motion.div
          className="col-span-12 md:col-span-5 lg:col-span-10 2xl:col-span-7"
          custom={1}
          initial="hidden"
          animate="visible"
          variants={fadeDown}
        >
          <h1 className="text-white text-4xl sm:text-5xl lg:text-7xl font-medium leading-tight">
              {t("mainHeading")} <br /> {t("spanHeading")}          </h1>
        </motion.div>

        {/* Paragraph + Button */}
        <motion.div
          className="col-span-12 lg:col-span-10 2xl:col-start-8 2xl:col-span-5 flex flex-col justify-evenly space-y-4 2xl:space-y-6"
          custom={2}
          initial="hidden"
          animate="visible"
          variants={fadeDown}
        >
          <p className="text-white text-base font-normal">{t("description")}</p>

          <div className="flex flex-row gap-3">
            <Link href={`/${locale}/about`} >
                <LearnMoreButton />
            </Link>
          </div>
        </motion.div>
      </HeroLayout>
    </main>
  );
};

export default HeroSection;

