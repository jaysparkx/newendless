/** @type {import('next').NextConfig} */
const nextConfig = {
  // نخلّي المشروع يتصدّر كـ static site
  output: 'export',

  // عشان كل صفحة يبقى ليها index.html جوا فولدرها
  trailingSlash: true,

  // اختيارية (بس مفيدة أحياناً)
  images: {
    unoptimized: true, // لأن Next Image optimization مش بيشتغل على استضافة عادية زي GoDaddy
  },
};

export default nextConfig;
