export const PORTFOLIO_DATA = {
  hero: {
    name: "Muhammad Taqi",
    eyebrow: "Native Android Developer",
    headline: "I build Android apps people actually use.",
    sub: "Fast, production-ready Android apps with Kotlin and Jetpack Compose. From architecture to Play Store.",
  },
  work: {
    projects: [
      {
        id: 1,
        platform: "Android · Kotlin",
        title: "FiscalCompass",
        description: "A personal finance management app using Firebase and SQLite for cloud sync and offline data.",
        tags: ["Kotlin", "Firebase", "SQLite", "Android"],
        link: { label: "View Source", url: "https://github.com/taqi-m/FiscalCompass" },
        imageColor: "#E8F0FE", // Light Blue
        image: "", 
      },
      {
        id: 2,
        platform: "Android · Kotlin",
        title: "InkMora",
        description: "A digital illustration and creative toolkit built entirely in Kotlin, featuring custom canvas rendering and offline support.",
        tags: ["Kotlin", "Android SDK", "Gemini AI", "Semantic Search "],
        link: { label: "View Source", url: "https://github.com/taqi-m/InkMora" },
        imageColor: "#FCE8E6", // Light Red
        image: "/inkmora-img.jpg", 
      },
      {
        id: 3,
        platform: "Android · Kotlin",
        title: "QuickBite",
        description: "A food delivery concept app with complex UI transitions, Material Design, and an MVVM architecture.",
        tags: ["Kotlin", "Mobile Development"],
        link: { label: "View Source", url: "https://github.com/taqi-m/QuickBite" },
        imageColor: "#E6F4EA", // Light Green
        image: "", 
      },
      {
        id: 4,
        platform: "Android · Compose",
        title: "Jetpack Compose Starter",
        description: "A foundational starter project using modern Android declarative UI and tooling.",
        tags: ["Jetpack Compose", "Kotlin", "Android Studio"],
        link: { label: "View Source", url: "https://github.com/taqi-m/jetpack-compose-starter" },
        imageColor: "#FEF7E0", // Light Yellow
        image: "", 
      },
    ],
  },
  about: {
    paragraphs: [
      "I'm a Native Android Developer based in Lahore. I specialize in building clean, fast, and reliable Android apps with Kotlin and Jetpack Compose.",
      "I care about the details: architecture, performance, and the user experience that comes from getting both right.",
    ],
    stats: [
      { label: "Years exp", number: "2+" },
      { label: "Apps", number: "10+" },
      { label: "Clients", number: "5+" },
    ],
  },
  contact: {
    heading: "Let's work together.",
    sub: "I'm open to full-time roles, contract work, and interesting problems. If you're building something on Android, let's talk.",
    email: "talkto.taqi@gmail.com",
    linkedinUrl: "https://www.linkedin.com/in/taqi-k/",
    githubUrl: "https://github.com/taqi-m",
    footerText: "© 2026 Muhammad Taqi · True Taqi",
  },
};
