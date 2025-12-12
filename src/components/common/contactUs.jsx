"use client";

import React, { useState } from "react";
import { HiOutlinePhone, HiOutlineEnvelope } from "react-icons/hi2";
import { HiLocationMarker } from "react-icons/hi";
import { motion } from "framer-motion";
import { useTranslations } from "next-intl";

const ContactUs = () => {
  const t = useTranslations("contact");
  const inputGroups = [
    [
      { name: "first_name", placeholder: t("form.first_name"), type: "text", required: true },
      { name: "last_name", placeholder: t("form.last_name"), type: "text", required: true },
    ],
    [
      { name: "email", placeholder: t("form.email"), type: "email", required: true },
      { name: "phone", placeholder: t("form.phone"), type: "text", required: true },
    ],
    [
      { name: "company", placeholder: t("form.company"), type: "text", required: false },
    ],
  ];

  const contactInfo = [
    {
      title: t("sections.contact_us.title"),
      items: [
        { icon: <HiOutlineEnvelope size={20} />, text: t("sections.contact_us.email_1") },
        { icon: <HiOutlineEnvelope size={20} />, text: t("sections.contact_us.email_2") },
      ]
    },
    {
      title: t("sections.call_us.title"),
      items: [
        { icon: <HiOutlinePhone size={20} />, text: <span dir="ltr">{t("sections.call_us.phone_1")}</span> },
        { icon: <HiOutlinePhone size={20} />, text: <span dir="ltr">{t("sections.call_us.phone_2")}</span> },
      ]
    },
    {
      title: t("sections.location.title"),
      items: [
        {
          icon: <HiLocationMarker size={20} />,
          text: (
            <a
              href="https://www.google.com/maps/place/33.30152507947668,44.323002076303075"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-blue-400"
            >
              {t("sections.location.label")}
            </a>
          )
        }
      ]
    }
  ];

  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    inputGroups.flat().forEach((input) => {
      if (input.required && !formData[input.name]) {
        newErrors[input.name] = t("form.required");
      } else if (input.type === "email" && formData[input.name]) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData[input.name])) {
          newErrors[input.name] = t("form.invalid_email");
        }
      }
    });
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length === 0) {
      setIsSubmitting(true);
      setTimeout(() => {
        setIsSubmitting(false);
        setIsSuccess(true);
        setFormData({});
        setErrors({});
        setTimeout(() => setIsSuccess(false), 3000);
      }, 1500);
    } else {
      setErrors(validationErrors);
    }
  };

  return (
    <section className="mx-auto px-1 bg-black py-16 md:pt-20" id="contact-us">
      
      {/* Title above form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-12"
      >
        <p className="text-main text-base mb-2">{t("headerSmall")}</p>
        <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-bold leading-tight">
          {t("header_big_line1")} <br /> {t("header_big_line2")}
        </h2>
      </motion.div>

      <div className="bg-[#1c1a1a] rounded-[32px_32px_40px]">
        <div className="flex flex-col lg:flex-row gap-12 p-8 rounded-[32px_32px_40px]">
          
          {/* FORM */}
          <div className="flex-[2] flex flex-col gap-10">
            <div className="backdrop-blur-md rounded-xl flex flex-col gap-6 w-full p-6 md:p-8">
              <form className="space-y-6 w-full" onSubmit={handleSubmit}>
                {inputGroups.map((group, i) => (
                  <div key={i} className={`grid grid-cols-1 ${group.length > 1 ? "md:grid-cols-2 gap-4" : ""}`}>
                    {group.map((input, j) => (
                      <div key={j} className="flex flex-col">
                        <input
                          type={input.type}
                          name={input.name}
                          placeholder={input.placeholder}
                          required={input.required}
                          value={formData[input.name] || ""}
                          onChange={handleChange}
                          className="w-full p-3 border border-white/10 bg-white/5 text-white rounded-2xl placeholder-white/80 focus:outline-none focus:ring-1 focus:ring-main transition"
                        />
                        {errors[input.name] && (
                          <span className="text-red-500 text-sm mt-1">{errors[input.name]}</span>
                        )}
                      </div>
                    ))}
                  </div>
                ))}

                <div className="flex flex-col">
                  <textarea
                    name="message"
                    placeholder={t("form.message")}
                    value={formData.message || ""}
                    onChange={handleChange}
                    rows={5}
                    className="w-full p-3 border border-white/10 rounded-2xl bg-white/5 text-white placeholder-white/80 focus:outline-none focus:ring-1 focus:ring-main transition"
                  />
                </div>

                {/* Submit Button */}
                <motion.button
                  type="submit"
                  className={`px-6 py-3 rounded-2xl font-semibold text-white transition-all 
                    ${isSuccess ? "bg-secondary" : "bg-main hover:bg-main/80"}`}
                  whileTap={{ scale: 0.95 }}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? t("form.send") : isSuccess ? t("form.success") : t("form.submit")}
                </motion.button>
              </form>
            </div>
          </div>

          {/* CONTACT INFO */}
          <div className="flex-[1] flex flex-col gap-6">
            {contactInfo.map((section, i) => (
              <div key={i} className="flex flex-col gap-3">
                <h3 className="text-white font-semibold text-lg">{section.title}</h3>
                <ul className="flex flex-col gap-3 w-full">
                  {section.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3 bg-white/5 rounded-full px-4 py-3 text-white">
                      {item.icon}
                      {item.text}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactUs;
