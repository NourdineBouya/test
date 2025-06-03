import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
         
        hostname: 'cdn.sanity.io',
       
      },
      {
        hostname :'img.freepik.com'
      }
    ],
    
  }, 
};

export default nextConfig;
