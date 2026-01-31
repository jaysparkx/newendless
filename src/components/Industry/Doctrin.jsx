"use client";
import { useTranslations } from "next-intl";
import { motion } from "framer-motion";

export default function ExecutionDoctrine() {
  const t = useTranslations("IndustryDoctorin");

  // FETCH ARRAYS FROM JSON
  const axioms = t.raw("axioms");
  const result1 = t.raw("result1");
  const result2 = t.raw("result2");

  // Motion Variants
  const containerVariants = {
    hidden: {},
    show: {
      transition: { staggerChildren: 0.2 },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  const listItemVariants = {
    hidden: { opacity: 0, x: -20 },
    show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section className="w-full bg-black text-white py-24">
      <div className="max-w-6xl mx-auto px-6 space-y-20">

        {/* SECTION TITLE */}
        <motion.div
          className="space-y-4 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-semibold tracking-tight">
            {t("ourServicesOil")}
          </h2>

          <p className="text-xl text-main">{t("titeleServicesOil")}</p>

          {/* <p className="text-gray-300 text-center">{t("titelMain")}</p> */}
        </motion.div>

        {/* AXIOMS */}
        <motion.div
          className="grid md:grid-cols-2 gap-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
        >
          {axioms.map((a, i) => (
            <motion.div
              key={i}
              className="border border-white/10 p-8 rounded-3xl bg-white/5 backdrop-blur-sm hover:bg-white/10 transition"
              variants={cardVariants}
            >
              <h3 className="text-2xl font-medium mb-3">{a.title}</h3>
              <p className="text-gray-300 leading-relaxed">{a.text}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* SEPARATOR */}
        <motion.div
          className="h-px w-full bg-white/10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        />

        {/* RESULT SECTION */}
        <motion.div
          className="space-y-12"
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={containerVariants}
        >
          <motion.h2
            className="text-4xl font-semibold tracking-tight"
            variants={cardVariants}
          >
            {t("result_title")}
          </motion.h2>

          <motion.p
            className="text-xl text-gray-400 max-w-xl"
            variants={cardVariants}
          >
            {t("result_subtitle")}
          </motion.p>

          {/* RESULT LISTS */}
          <div className="grid md:grid-cols-2 gap-16">
            <motion.ul className="space-y-3 text-lg text-gray-300">
              {result1.map((item, idx) => (
                <motion.li
                  key={idx}
                  className="flex items-start gap-3"
                  variants={listItemVariants}
                >
                  <span className="mt-2 h-2 w-2 bg-white rounded-full"></span>
                  {item}
                </motion.li>
              ))}
            </motion.ul>

            <motion.ul className="space-y-3 text-lg text-gray-300">
              {result2.map((item, idx) => (
                <motion.li
                  key={idx}
                  className="flex items-start gap-3 capitalize"
                  variants={listItemVariants}
                >
                  <span className="mt-2 h-2 w-2 bg-white rounded-full"></span>
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </div>

          <motion.p
            className="text-gray-400 text-lg max-w-2xl pt-6"
            variants={cardVariants}
          >
            {t("footer")}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
