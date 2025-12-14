/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.pexels.com' },
      { protocol: 'https', hostname: 'api-www.louvre.fr' },
      { protocol: 'https', hostname: 'res.cloudinary.com' },
      { protocol: 'https', hostname: 'i.imgur.com' },      // Footer logó
      { protocol: 'https', hostname: 'gvalighting.com' },  // <--- EZ HIÁNYZOTT (Hero háttér)
      { protocol: 'https', hostname: 'holeinthedonut.com' },  // <--- EZ HIÁNYZOTT (Hero háttér)
      { protocol: 'https', hostname: 'img.goodfon.com' },  // <--- EZ HIÁNYZOTT (Hero háttér)
      { protocol: 'https', hostname: 'images.locationscout.net' },  // <--- EZ HIÁNYZOTT (Hero háttér)
      { protocol: 'https', hostname: 'cdn-imgix.headout.com' },  // <--- EZ HIÁNYZOTT (Hero háttér)
      { protocol: 'https', hostname: 'media.tacdn.com' },  // <--- EZ HIÁNYZOTT (Hero háttér)
      { protocol: 'https', hostname: 'www.marble-sculpture.com' },  // <--- EZ HIÁNYZOTT (Hero háttér)
      
    ],
  },
}

module.exports = nextConfig