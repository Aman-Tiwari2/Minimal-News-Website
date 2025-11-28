/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactStrictMode: true,
  images: {
    domains: ['www.htbrandstudio.com', 'media.istockphoto.com', "images.unsplash.com", 'images.pexels.com', 'static.theprint.in'], // add domains like 'images.unsplash.com' if you use external URLs
  },
};

export default nextConfig;
