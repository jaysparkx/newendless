'use client';
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { GlobeAltIcon } from '@heroicons/react/24/outline';

export default function LanguageSwitcher() {
  const router = useRouter();
  const pathname = usePathname();

  const [mounted, setMounted] = useState(false);
  const [open, setOpen] = useState(false);
  const [currentLocale, setCurrentLocale] = useState('en');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const localeFromPath = pathname.split('/')[1] || 'en';
    setCurrentLocale(localeFromPath);
    setMounted(true);

    // detect screen size
    const checkScreenSize = () => setIsMobile(window.innerWidth < 768);
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, [pathname]);

  if (!mounted) return null;

  const languages = [
    { code: 'en', label: 'English', native: 'English' },
    { code: 'ar', label: 'العربية', native: 'Arabic' },
  ];

  const handleChange = (lang) => {
    setOpen(false);
    setCurrentLocale(lang);
    document.cookie = `NEXT_LOCALE=${lang}; path=/`;

    const segments = pathname.split('/');
    segments[1] = lang;
    const newPath = segments.join('/');
    router.push(newPath);
    router.refresh();
  };

  const toggleLang = () => {
    const newLang = currentLocale === 'en' ? 'ar' : 'en';
    handleChange(newLang);
  };

  return (
    <div className="relative">
      {/* Globe Icon Button */}
      <button
        onClick={() => {
          if (isMobile) {
            toggleLang();
          } else {
            setOpen(!open);
          }
        }}
        className="flex items-center gap-2  rounded-md text-white hover:text-main transition"
      >
        <GlobeAltIcon className="w-6 h-6" />
      </button>

      {/* Dropdown for large screens only */}
      {!isMobile && open && (
        <div
          className={`absolute top-full mt-4 bg-white rounded-[8px] shadow-lg border border-gray-200 p-6 min-w-[320px] z-[60] ${
            currentLocale === 'ar' ? 'left-[2.5%]' : 'right-[2.5%]'
          }`}
        >
          <div className="flex flex-col gap-6">
            <h3 className="font-poppins font-normal text-[20px] leading-[30px] text-[#17171b]">
              Select Language
            </h3>

            <div className="flex flex-col gap-4">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => handleChange(lang.code)}
                  className="group w-full text-start text-main p-4 rounded-[4px] hover:transition-colors bg-white"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2 flex-1">
                      <div className="p-2 bg-white rounded-[6px] text-global-blue">
                        <svg
                          width="24"
                          height="24"
                          viewBox="0 0 24 24"
                          fill="none"
                          className="size-6"
                        >
                          <path
                            d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          ></path>
                          <circle
                            cx="12"
                            cy="10"
                            r="3"
                            stroke="currentColor"
                            strokeWidth="2"
                          ></circle>
                        </svg>
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="font-inter font-normal text-[16px] leading-[24px] text-[#17171b]">
                          {lang.label}
                        </div>
                        <div className="font-inter font-normal text-[12px] leading-[18px] text-[#949496]">
                          {lang.native}
                        </div>
                      </div>
                    </div>

                    {/* ✅ السهم يتقلب حسب اللغة */}
                    <svg
                      stroke="currentColor"
                      fill="currentColor"
                      strokeWidth="0"
                      viewBox="0 0 512 512"
                      className={`size-6 text-secondary transition-all duration-300 ${
                        currentLocale === 'ar' ? 'rotate-180' : ''
                      } ${
                        currentLocale === lang.code
                          ? 'opacity-100'
                          : 'opacity-0 group-hover:opacity-100'
                      }`}
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path
                        fill="none"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="32"
                        d="M262.62 336 342 256l-79.38-80m68.35 80H170"
                      ></path>
                      <path
                        fill="none"
                        strokeMiterlimit="10"
                        strokeWidth="32"
                        d="M256 448c106 0 192-86 192-192S362 64 256 64 64 150 64 256s86 192 192 192z"
                      ></path>
                    </svg>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
