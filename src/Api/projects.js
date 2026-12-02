import thePixploreImg from '@/assets/images/thepixplore.png';
import developerImg from '@/assets/images/developer.png'
import blogImg from '@/assets/images/blogs.png'
import BetPlatformImg from '@/assets/images/online.png'
import sellersmartImg from '@/assets/images/sellersmart.png'
import mdBeautyParlourImg from '@/assets/images/mdbeautyparlour.png'
import slimFileImg from '@/assets/images/slimfile.png'
import cocuiImg from '@/assets/images/cocui.png'


export const projects = [{
image: thePixploreImg,
url:'https://thepixplore.netlify.app/',
title: 'PixPlore',
description: `A web app for searching and downloading high-quality images using the Unsplash API. Users can search for any image and explore a vast collection of stunning visuals. The app provides an intuitive interface to browse images, view details, and download the best available version with ease.`,
technology: [
  'vue3',
  'scss',
  'vite',
  'netlify',
  'pinia',
  'unsplash Api',
],
company: '-',
year: 2025,
linkText: 'thepixplore.netlify.app'
},
{
  image: developerImg,
  url:'https://developers.remita.net/',
  title: 'Developer Page',
  description: `A developer-focused web platform providing comprehensive documentation for Remita APIs. Developers can explore detailed guides, API references, authentication methods, request and response formats, and practical integration examples. The platform offers interactive code snippets, best practices, and troubleshooting resources to streamline the integration of Remita’s payment solutions into various applications.`,
  technology: [
    'Angular',
    'Typescript',
    'Node.js',
    'Notion'
  ],
  company: 'Remita',
  year: 2024,
  linkText: 'developers.remita.net'
  },
  {
    image: blogImg || './assets/images/thepixplore.png',
    url:'https://blog.remita.net/',
    title: 'Blog Page',
    description: `A dedicated blog platform for Remita, featuring insightful articles on fintech trends, payment solutions, API integrations, and industry best practices. Developers, businesses, and financial experts can explore in-depth guides, case studies, and updates on Remita’s products and services. The blog also provides tutorials, use cases, and expert opinions to help users maximize the potential of Remita’s payment ecosystem.`,
    technology: [
      'Angular',
      'Typescript',
      'Node.js',
      'Notion'
    ],
    company: 'Remita',
    year: 2024,
    linkText: 'blog.remita.net'
    },
  {
    image: BetPlatformImg || './assets/images/thepixplore.png',
    url:'http://online.cygnusspin.com/',
    title: 'Online Bet Platform',
    description: `An online betting platform offering a seamless and secure experience for users to place bets on sports, casino games, and virtual events. The platform features real-time odds, live betting, multiple payment options, and an intuitive user interface. With advanced analytics, personalized recommendations, and responsible gaming features, users can enjoy an engaging and fair betting experience.`,
    technology: [
      'Nuxtjs',
      'Pinia',
      'PrimeVue',
      'PrimeFlex'
    ],
    company: 'Cygnusspin',
    year: 2023,
    linkText: 'online.cygnusspin.com'
    },
  {
    image: blogImg || './assets/images/thepixplore.png',
    url:'https://rumuomasichurchofchrist.org/',
    title: 'Rumuomasi Church website',
    description: `A dedicated blog platform for Remita, featuring insightful articles on fintech trends, payment solutions, API integrations, and industry best practices. Developers, businesses, and financial experts can explore in-depth guides, case studies, and updates on Remita’s products and services. The blog also provides tutorials, use cases, and expert opinions to help users maximize the potential of Remita’s payment ecosystem.`,
    technology: [
      'vuejs',
      'vuex',
      'Bootstrap',
      'FireBase'
    ],
    company: 'Rumuomasi Church',
    year: 2023,
    linkText: 'rumuomasichurchofchrist.org'
    },
  {
    image: sellersmartImg,
    url:'https://sellersmart.ng/',
    title: 'SellersMart E-commerce',
    description: `A dedicated blog platform for Remita, featuring insightful articles on fintech trends, payment solutions, API integrations, and industry best practices. Developers, businesses, and financial experts can explore in-depth guides, case studies, and updates on Remita’s products and services. The blog also provides tutorials, use cases, and expert opinions to help users maximize the potential of Remita’s payment ecosystem.`,
    technology: [
      'Nuxtjs',
      'vuex',
      'Bootstrap',
    ],
    company: 'Sellers Mart',
    year: 2023,
    linkText: 'sellersmart.ng'
    },
  {
    image: mdBeautyParlourImg,
    url:'https://mdbeautyparlour.com/',
    title: 'MD Beauty Parlour',
    description: `A full salon and spa operating system for MD Beauty Parlour — guest booking with live slot availability, a role-gated admin dashboard covering appointments, chair/room scheduling, POS checkout, inventory, CRM, staff access, finance, and reporting. Built solo end to end, front and back office.`,
    technology: [
      'Nuxt 4',
      'Vue 3',
      'Firebase',
      'Tailwind CSS',
      'Netlify',
    ],
    company: 'MD Beauty Parlour',
    year: 2026,
    linkText: 'mdbeautyparlour.com'
    },
  {
    image: slimFileImg,
    url:'https://useslimfile.netlify.app/',
    title: 'SlimFile',
    description: `A file compressor and converter that runs entirely in the browser — nothing is ever uploaded. PNG, JPEG, WebP, GIF, SVG and PDF each get a dedicated optimizer running in Web Workers via WASM codecs (mozjpeg, oxipng, libwebp), and every result is decoded and verified against the original before download; if it fails or isn't smaller, you keep the original. Offers lossless, visually lossless and strong compression modes, plus conversion between images, PDF, Word, Markdown, HTML, Excel, CSV and JSON. Covered by 127 Vitest unit tests and 15 Playwright end-to-end tests.`,
    technology: [
      'Vue 3',
      'Pinia',
      'Tailwind CSS',
      'Vite',
      'WebAssembly',
      'Web Workers',
    ],
    company: '-',
    year: 2026,
    linkText: 'useslimfile.netlify.app'
    },
  {
    image: cocuiImg,
    url:'https://cocuniversityofibadan.org/',
    title: 'Church of Christ, University of Ibadan',
    description: `The public website and church management system for the Church of Christ, University of Ibadan, built on Congregation, an open-source platform for churches. Visitors find service times, watch live streams, browse teachings, events and the gallery, and register as members. Behind it, a role-based admin dashboard handles weekly attendance, finance (collections and expenses), the member register, lectureship, business meetings and all public site content, from one codebase backed by Firebase.`,
    technology: [
      'Nuxt 4',
      'Vue 3',
      'Pinia',
      'Firebase',
      'Tailwind CSS',
      'Netlify',
    ],
    company: 'Church of Christ, UI',
    year: 2026,
    linkText: 'cocuniversityofibadan.org'
    },
  ]
