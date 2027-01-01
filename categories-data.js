/**
 * WORK CATEGORIES & VIDEO SHOWCASE DATA
 * ============================================================================
 * Edit this file anytime to add, update, or remove videos from your categories!
 * ============================================================================
 */

const WORK_CATEGORIES_DATA = [
  {
    number: "01",
    id: "ai-films",
    title: "AI Films",
    subtitle: "AI-generated films and storytelling",
    description: "AI-generated films and storytelling",
    stickyTag: "ai cinema ✨",
    thumbnail: "./assets/cat_ai_ad_films.svg",
    tools: ["Runway Gen-3", "Higgsfield", "Premiere Pro", "Claude AI"],
    videos: [
      {
        title: "Godzilla — Cinematic AI Film",
        description: "Narrative AI film highlighting atmospheric scale, drama, and craftsmanship.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/AiFilms/GODY.BAB_fi.mp4",
        poster: "./assets/thumbnails/thumb_gody_bab.jpg"
      },
      {
        title: "Hanuman — Mythological AI Film",
        description: "Atmospheric AI mythological showcase with polished cinematography and color grading.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/AiFilms/for.yttt.mp4",
        poster: "./assets/thumbnails/thumb_for_yttt.jpg"
      },
      {
        title: "Our India — Cinematic Heritage Film",
        description: "Epic cultural storytelling celebrating Indian heritage, architecture, and spirit.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/AiFilms/OUR.INDIA.mp4",
        poster: "./assets/thumbnails/thumb_our_india.jpg"
      },
      {
        title: "Christmas AI Short Film",
        description: "Festive AI-generated storytelling sequence with atmospheric lighting and pacing.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/AiFilms/christmas.mp4",
        poster: "./assets/video_poster.png"
      }
    ]
  },
  {
    number: "02",
    id: "video-editing",
    title: "Video Editing",
    subtitle: "Commercials, reels and cinematic edits",
    description: "Commercials, reels and cinematic edits",
    stickyTag: "post-prod ✂️",
    thumbnail: "./assets/cat_video_editing.svg",
    tools: ["Premiere Pro", "Filmora", "Audio Sync", "Color Match"],
    videos: [
      {
        title: "Corporate Brand & Dynamic Motion",
        description: "Polished corporate edit with seamless graphic transitions and clean pacing.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/VideoEditing/COMPANY.FF.mp4",
        poster: "./assets/thumbnails/thumb_company_ff.jpg"
      },
      {
        title: "Rhythm Montage & Visual Transitions",
        description: "High-energy timeline edit showcasing multi-layer pacing and sync sound design.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/VideoEditing/Comp.1.mp4",
        poster: "./assets/thumbnails/thumb_comp_1.jpg"
      }
    ]
  },
  {
    number: "03",
    id: "motion-graphics",
    title: "Motion Graphics",
    subtitle: "Typography, animations and explainers",
    description: "Typography, animations and explainers",
    stickyTag: "kinetic ⚡",
    thumbnail: "./assets/cat_motion_graphics.svg",
    tools: ["After Effects", "Illustrator", "Cinema 4D", "Lottie"],
    videos: []
  },
  {
    number: "04",
    id: "product-films",
    title: "Product Films",
    subtitle: "Product advertisements",
    description: "Product advertisements",
    stickyTag: "commercial 🎬",
    thumbnail: "./assets/cat_brand_films.svg",
    tools: ["Premiere Pro", "After Effects", "Color Grading", "Sound Design"],
    videos: [
      {
        title: "Titan Watch Commercial",
        description: "Cinematic commercial for Titan timepieces with dynamic motion and lighting.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/ProductFilms/titannn.mp4",
        poster: "./assets/thumbnails/thumb_titannn.jpg"
      },
      {
        title: "Apple Newton Commercial",
        description: "Retro-futuristic brand commercial spot with dynamic kinetic framing.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/ProductFilms/APPLE.NEWTON.AD.mp4",
        poster: "./assets/thumbnails/thumb_apple_newton.jpg"
      },
      {
        title: "Nightcrew AI SaaS Product Film",
        description: "Modern digital product promo highlighting AI SaaS workflow automation.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/ProductFilms/Nightcrew_AI_SaaS_Product_Video_Shahi_Singh.mp4",
        poster: "./assets/thumbnails/thumb_nightcrew.jpg"
      },
      {
        title: "Ice Cream Delight Commercial",
        description: "Vibrant and playful confectionery spot with rich macro close-ups.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/ProductFilms/ice.cream.mp4",
        poster: "./assets/thumbnails/thumb_ice_cream.jpg"
      },
      {
        title: "Amazon Ad Campaign",
        description: "E-commerce commercial visual sequence with product narrative rhythm.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/ProductFilms/amzone.mp4",
        poster: "./assets/thumbnails/thumb_amzone.jpg"
      }
    ]
  },
  {
    number: "05",
    id: "vfx-compositing",
    title: "VFX & Compositing",
    subtitle: "Visual effects and compositing",
    description: "Visual effects and compositing",
    stickyTag: "vfx 💥",
    thumbnail: "./assets/cat_animation.svg",
    tools: ["Nuke", "Fusion", "After Effects", "Photoshop"],
    videos: [
      {
        title: "VFX & Compositing Shot 01",
        description: "Visual effects compositing breakdown and seamless scene integration.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/vfx-compositing/1.mp4",
        poster: "./assets/video_poster.png"
      },
      {
        title: "VFX & Compositing Shot 02",
        description: "Multi-layer compositing, tracking, and atmospheric VFX enhancement.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/vfx-compositing/2.mp4",
        poster: "./assets/video_poster.png"
      },
      {
        title: "VFX & Compositing Shot 03",
        description: "Clean plate, rotoscoping, and dynamic visual effects sequence.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/vfx-compositing/3.mp4",
        poster: "./assets/video_poster.png"
      },
      {
        title: "VFX & Compositing Shot 04",
        description: "CGI integration, color matching, and depth compositing.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/vfx-compositing/4.mp4",
        poster: "./assets/video_poster.png"
      },
      {
        title: "VFX & Compositing Shot 05",
        description: "Complex node-based compositing and lighting polish.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/vfx-compositing/5.mp4",
        poster: "./assets/video_poster.png"
      },
      {
        title: "VFX & Compositing Shot 06",
        description: "High-impact visual effects shot with seamless edge blending.",
        url: "https://github.com/shashicgifx/shashi-portfolio/releases/download/vfx-compositing/6.mp4",
        poster: "./assets/video_poster.png"
      }
    ]
  },
  {
    number: "06",
    id: "experiments",
    title: "Experiments",
    subtitle: "Creative experiments and personal work",
    description: "Creative experiments and personal work",
    stickyTag: "lab 🧪",
    thumbnail: "./assets/cat_photography.svg",
    tools: ["Google Flow", "Runway ML", "OpenArt", "Claude AI"],
    videos: []
  }
];

if (typeof window !== 'undefined') {
  window.WORK_CATEGORIES_DATA = WORK_CATEGORIES_DATA;
}
