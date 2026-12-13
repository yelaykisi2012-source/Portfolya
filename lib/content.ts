/**
 * All site copy lives here, in English and Uzbek.
 *
 * The details below come from Asadbek Karimov. To add your photo, put a file
 * in public/images and set `photo` in the about section. To add a project,
 * copy one object in `projects` and change its text, image and links.
 */

export type Locale = "en" | "uz";

export type SkillGroup = {
  title: string;
  blurb: string;
  icon: "frontend" | "backend" | "code" | "framework" | "tools";
  skills: string[];
  featured?: boolean;
};

export const site = {
  name: "Asadbek Karimov",
  initials: "AK",
  email: "feeyer582@gmail.com",
  role: { en: "Full-Stack Developer", uz: "Full-Stack dasturchi" },
  location: { en: "Sirdaryo, Uzbekistan", uz: "Sirdaryo, O'zbekiston" },
  photo: "/images/profile.jpg", // Set to "" to show the initials placeholder again.
  links: {
    github: "https://github.com/yelaykisi2012-source",
    linkedin: "https://www.linkedin.com/in/asadbek-karimov-55649a440",
    telegram: "https://t.me/Karimov_Asadbek_2012",
  },
  handles: {
    github: "yelaykisi2012-source",
    linkedin: "in/asadbek-karimov",
    telegram: "@Karimov_Asadbek_2012",
  },
};

const en = {
  meta: {
    title: "Asadbek Karimov — Full-Stack Developer",
    description:
      "Portfolio of Asadbek Karimov, a full-stack developer from Sirdaryo, Uzbekistan. React, Next.js, TypeScript, Node.js, Python and PHP.",
  },
  nav: {
    about: "About",
    skills: "Skills",
    work: "Work",
    experience: "Journey",
    contact: "Contact",
    talk: "Let's talk",
    menu: "Open menu",
    close: "Close menu",
    navigation: "Navigation",
    language: "Change language",
    skip: "Skip to content",
  },
  hero: {
    availability: "Open to work",
    headline: {
      lines: [
        { words: ["Building", "Digital"], accent: "" },
        { words: ["Experiences"], accent: "" },
        { words: ["That"], accent: "Matter." },
      ],
    },
    intro:
      "Full-stack developer from Sirdaryo, Uzbekistan. I build web apps with React, Next.js, TypeScript and Node.js.",
    ctaWork: "Explore My Work",
    ctaTalk: "Let's Talk",
    scroll: "Scroll to explore",
    now: "Now",
    nowText: "Building public projects and looking for a first full-time role.",
  },
  intro: {
    enter: "Enter",
    skip: "Skip intro",
    hint: "Click to open the portfolio",
    label: "Portfolio 2026",
  },
  about: {
    label: "About",
    title: "A developer who cares about",
    accent: "the last 10%.",
    lede:
      "I learn by building. Every repository is public — from small practice pages to apps with live demos. The details are the part I enjoy most.",
    bio: [
      "I am Asadbek Karimov, a full-stack developer from Sirdaryo, Uzbekistan. I work on both sides of a product: the interface people see and the logic behind it.",
      "I have one year of hands-on practice with HTML, CSS, JavaScript, TypeScript, React, Next.js, Node.js, Python and PHP. I am looking for a first full-time role where I can grow with a team.",
    ],
    quote: "Smarter than the smarties, tougher than the toughies.",
    quoteNote: "How I work",
    photoLabel: "Photo placeholder",
    yearsLabel: "1+ year of practice",
    facts: [
      { label: "Location", value: "Sirdaryo, Uzbekistan" },
      { label: "Focus", value: "Full-stack web development" },
      { label: "Status", value: "Open to work" },
      { label: "Repositories", value: "29 public on GitHub" },
    ],
    stats: [
      { value: 1, suffix: "+", label: "Years of practice" },
      { value: 29, suffix: "", label: "Public repositories" },
      { value: 10, suffix: "", label: "Technologies used" },
      { value: 3, suffix: "", label: "Featured projects" },
    ],
    note: "Figures match my GitHub profile.",
  },
  skills: {
    label: "Skills",
    marqueeLabel: "Tools I work with",
    title: "The stack behind the work.",
    lede:
      "Tools I use now. I add to this list by building, not by reading about it. Every project on GitHub shows how I use them.",
    groups: [
      {
        title: "Frontend Development",
        blurb: "Interfaces that load fast and stay clear.",
        icon: "frontend" as const,
        skills: ["HTML", "CSS", "Tailwind CSS", "React", "Next.js"],
        featured: true,
      },
      {
        title: "Backend Development",
        blurb: "APIs and logic, kept simple.",
        icon: "backend" as const,
        skills: ["Node.js", "PHP", "REST APIs", "Python"],
      },
      {
        title: "Programming Languages",
        blurb: "The languages I write every day.",
        icon: "code" as const,
        skills: ["JavaScript", "TypeScript", "Python", "PHP"],
      },
      {
        title: "Frameworks",
        blurb: "What I build products with.",
        icon: "framework" as const,
        skills: ["React", "Next.js", "Node.js", "Tailwind CSS"],
      },
      {
        title: "Tools & Technologies",
        blurb: "The daily workflow around the code.",
        icon: "tools" as const,
        skills: ["Git", "GitHub", "Vercel", "npm"],
      },
    ] as SkillGroup[],
  },
  work: {
    label: "Selected work",
    title: "Real projects,",
    accent: "in detail.",
    note: "Five projects from my GitHub. Read the code or open the full story.",
    counter: "Projects",
    live: "Live",
    concept: "Concept",
    caseStudy: "Read case study",
    allWork: "All work",
    overview: "Overview",
    highlights: "Highlights",
    links: "Links",
    nextProject: "Next project",
    visitSite: "Visit live site",
    sourceCode: "Source code",
    moreOnGithub: "More projects on GitHub",
    buttons: { demo: "Live Demo", source: "Source Code", open: "Open project" },
    projects: [
      {
        "index": "01",
        "slug": "burger-kingg",
        "title": "Burger Kingg",
        "category": "Food ordering app",
        "study": {
          "summary": "A burger shop site with a live constructor, a cart, checkout and a Telegram bot that takes the orders.",
          "facts": [
            {
              "label": "Type",
              "value": "Food ordering app"
            },
            {
              "label": "Stack",
              "value": "JavaScript · Node.js · Express"
            },
            {
              "label": "Status",
              "value": "Live demo + source"
            },
            {
              "label": "Demo",
              "value": "Interface only — the Telegram bot needs its server"
            }
          ],
          "sections": [
            {
              "title": "The brief",
              "body": "Burger Kingg is a local burger shop. The site had to take orders from a phone, show the full menu and send each order to the shop without a separate till."
            },
            {
              "title": "What I built",
              "body": "A menu with filters, a burger constructor with a live price, a cart, a checkout page and a Telegram bot for order confirmation. Login also runs through Telegram: the site shows a code and the bot confirms it. The site has UZ/RU switching, dark mode, a loyalty counter (five burgers, one free) and a service worker for offline install."
            },
            {
              "title": "How it works",
              "body": "The front end is plain HTML, CSS and JavaScript. A small Express server keeps the Telegram token and talks to the bot. The cart stays in the browser; the bot sends the order to the shop."
            }
          ],
          "highlights": [
            "Telegram bot ordering",
            "Live burger constructor",
            "UZ / RU and dark mode",
            "Installable PWA"
          ]
        },
        "description": "A burger shop site with a live constructor, cart, checkout and a Telegram bot for orders. Plain JavaScript on the front, Express on the back.",
        "stack": [
          "HTML",
          "CSS",
          "JavaScript",
          "Node.js",
          "Express",
          "Telegram Bot API"
        ],
        "image": "/images/work-burger-king.jpg",
        "demo": "/demos/burger-kingg",
        "source": "https://github.com/yelaykisi2012-source/Burger_King"
      },
      {
        "index": "02",
        "slug": "skillarena",
        "title": "SkillArena",
        "category": "Competitive platform — concept",
        "study": {
          "summary": "A concept for a platform where people battle their skills and the community votes on the better submission.",
          "facts": [
            {
              "label": "Type",
              "value": "Concept"
            },
            {
              "label": "Stack",
              "value": "React · Node.js · MongoDB"
            },
            {
              "label": "Status",
              "value": "Concept — code not public"
            }
          ],
          "sections": [
            {
              "title": "The idea",
              "body": "SkillArena is a place to challenge someone at design, code or math. Two people submit their work, and the community votes on the better one."
            },
            {
              "title": "The plan",
              "body": "The plan covers JWT login, profiles with wins and losses, battles with two submissions (text or files), voting with duplicate checks, a leaderboard, and comments with replies and likes. Socket.io would keep votes and comments live. The API uses Express, MongoDB and Mongoose, with helmet, CORS and rate limits."
            },
            {
              "title": "How it will run",
              "body": "A Docker Compose file starts MongoDB, a Node backend on port 5000 and a React front end on port 3000. The front end uses React Query, React Router and Tailwind CSS."
            }
          ],
          "highlights": [
            "Concept mockup",
            "Live voting with Socket.io",
            "JWT auth and profiles",
            "Docker Compose setup"
          ]
        },
        "description": "A concept for a competitive skill platform: two submissions, community voting, live results, a leaderboard and comments. React, Node.js, MongoDB and Socket.io.",
        "stack": [
          "React",
          "Node.js",
          "MongoDB",
          "Socket.io",
          "Tailwind CSS"
        ],
        "image": "/images/work-skillarena.jpg",
        "demo": "",
        "source": "https://github.com/yelaykisi2012-source/DuelUp-"
      },
      {
        "index": "03",
        "slug": "typetest",
        "title": "TypeTest",
        "category": "Typing test",
        "study": {
          "summary": "A typing speed test with live WPM, accuracy and a result chart.",
          "facts": [
            {
              "label": "Type",
              "value": "Web app"
            },
            {
              "label": "Stack",
              "value": "HTML · CSS · JavaScript"
            },
            {
              "label": "Status",
              "value": "Source on GitHub"
            }
          ],
          "sections": [
            {
              "title": "The brief",
              "body": "A small tool to measure typing speed without ads or sign-up. It had to work in Uzbek, Russian and English."
            },
            {
              "title": "What I built",
              "body": "Tests of 15, 30, 60 or 120 seconds and of 10, 25, 50 or 100 words. The page shows a live timer, highlights each character, and reports WPM, accuracy and a WPM chart at the end. Sound and language can be switched, and Tab+Enter restarts the test."
            },
            {
              "title": "What I learned",
              "body": "The timer is the easy part. The hard part is keeping the caret, the word wrap and the hidden input in sync while the user types fast."
            }
          ],
          "highlights": [
            "Live WPM and accuracy",
            "Time and word modes",
            "UZ / RU / EN",
            "Result chart"
          ]
        },
        "description": "A typing test with time and word modes, live WPM, accuracy and a chart. Built with plain JavaScript, no framework.",
        "stack": [
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "image": "/images/work-typetest.jpg",
        "demo": "/demos/typetest",
        "source": "https://github.com/yelaykisi2012-source/Monkey-type"
      },
      {
        "index": "04",
        "slug": "termez",
        "title": "Termez",
        "category": "Tourism guide",
        "study": {
          "summary": "A guide to Termez: its history, landmarks, food, climate and an interactive 3D map.",
          "facts": [
            {
              "label": "Type",
              "value": "Tourism site"
            },
            {
              "label": "Stack",
              "value": "HTML · CSS · JavaScript"
            },
            {
              "label": "Status",
              "value": "Source on GitHub"
            }
          ],
          "sections": [
            {
              "title": "The brief",
              "body": "Termez is one of the oldest cities in Central Asia, but it has little web presence. The site had to show its history and help a visitor plan a trip."
            },
            {
              "title": "What I built",
              "body": "A long-scroll guide with sections for history, six landmarks, local food, climate, a photo gallery and contact. Every photo links to its source. A separate page shows the districts as a 3D model that the user can rotate."
            },
            {
              "title": "What I learned",
              "body": "The photos and the history carry the page. The 3D view is a bonus, not the main event."
            }
          ],
          "highlights": [
            "Six landmarks",
            "3D district map",
            "Photo gallery",
            "Mobile layout"
          ]
        },
        "description": "A tourism guide to Termez with history, landmarks, food, climate and an interactive 3D map.",
        "stack": [
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "image": "/images/work-termez.jpg",
        "demo": "/demos/termez",
        "source": "https://github.com/yelaykisi2012-source/Not-fount"
      },
      {
        "index": "05",
        "slug": "spaceedu",
        "title": "SpaceEdu",
        "category": "Space education landing",
        "study": {
          "summary": "A cinematic space-education landing page with Earth, Venus and Mars, and a custom 404 screen.",
          "facts": [
            {
              "label": "Type",
              "value": "Landing page"
            },
            {
              "label": "Stack",
              "value": "HTML · CSS · JavaScript"
            },
            {
              "label": "Status",
              "value": "Source on GitHub"
            }
          ],
          "sections": [
            {
              "title": "The brief",
              "body": "A landing page for a space education platform. It had to feel like a film: full-screen video, a large planet name and one clear call to action."
            },
            {
              "title": "What I built",
              "body": "One self-contained HTML file. Earth is the featured planet; Venus and Mars sit at the edges. A click swaps the video, the headline and the description. The page also has dialogs for tuition, tutorials, blog and enroll, a mobile menu, and a custom 404 screen with its own animation. Videos load only when needed."
            },
            {
              "title": "What I learned",
              "body": "A single file can still feel premium. Good timing, lazy video and a clean type scale do more than a heavy framework."
            }
          ],
          "highlights": [
            "Planet switching",
            "Full-screen video",
            "Custom 404",
            "Single HTML file"
          ]
        },
        "description": "A cinematic space-education landing page with three switchable planets, full-screen video and a custom 404.",
        "stack": [
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "image": "/images/work-spaceedu.jpg",
        "demo": "/demos/spaceedu",
        "source": "https://github.com/yelaykisi2012-source/Galaktika"
      }
    ]
  },
  journey: {
    label: "Experience",
    title: "The road so far.",
    lede:
      "I have not held a full-time developer role yet. This is the honest record: what I built, what I learned, and what I want next.",
    note: "Open to my first role",
    entries: [
      {
        company: "Open to work",
        position: "Full-Stack Developer",
        period: "Now",
        location: "Uzbekistan · Remote",
        responsibilities: [
          "Looking for a first full-time role in a product team.",
          "Available for freelance and small web projects.",
        ],
        achievements: ["Open to offers"],
      },
      {
        company: "Independent practice",
        position: "Self-taught developer",
        period: "1+ year",
        location: "Sirdaryo, Uzbekistan",
        responsibilities: [
          "Built and deployed web apps with React, Next.js, TypeScript and Node.js.",
          "Used Python and PHP for smaller projects and experiments.",
        ],
        achievements: ["35 public repositories", "Live demos on Vercel"],
      },
      {
        company: "Start",
        position: "Learning the fundamentals",
        period: "Beginning",
        location: "Self-study",
        responsibilities: [
          "Learned HTML, CSS and JavaScript by building small pages.",
          "Published the work on GitHub as it grew.",
        ],
        achievements: ["First deployed site"],
      },
    ],
  },
  contact: {
    label: "Contact",
    pre: "Have a project in mind?",
    accent: "Let's build",
    post: "something great.",
    cta: "Start a conversation",
    elsewhere: "Elsewhere",
    basedIn: "Based in Sirdaryo, Uzbekistan. Open to remote work and relocation.",
    socialNotes: {
      github: "Code and experiments",
      linkedin: "Work history",
      telegram: "Fastest reply",
    },
  },
  footer: {
    blurb:
      "Full-stack developer from Uzbekistan, building fast and accessible web products.",
    sections: "Sections",
    elsewhere: "Elsewhere",
    rights: "All rights reserved.",
    builtWith: "Built with Next.js",
    backToTop: "Back to top",
    replay: "Replay intro",
  },
};

const uz: typeof en = {
  meta: {
    title: "Asadbek Karimov — Full-Stack dasturchi",
    description:
      "Asadbek Karimov portfolyosi — Sirdaryolik full-stack dasturchi. React, Next.js, TypeScript, Node.js, Python va PHP.",
  },
  nav: {
    about: "Men haqimda",
    skills: "Ko'nikmalar",
    work: "Ishlar",
    experience: "Tajriba",
    contact: "Aloqa",
    talk: "Gaplashamiz",
    menu: "Menyuni ochish",
    close: "Menyuni yopish",
    navigation: "Navigatsiya",
    language: "Tilni o'zgartirish",
    skip: "Asosiy qismga o'tish",
  },
  hero: {
    availability: "Ishga tayyor",
    headline: {
      lines: [
        { words: ["Mazmunli"], accent: "" },
        { words: ["tajribalar"], accent: "" },
        { words: [], accent: "yarataman." },
      ],
    },
    intro:
      "Sirdaryolik full-stack dasturchi. React, Next.js, TypeScript va Node.js bilan veb-ilovalar yarataman.",
    ctaWork: "Ishlarimni ko'ring",
    ctaTalk: "Gaplashamiz",
    scroll: "Pastga suring",
    now: "Hozir",
    nowText: "Ochiq loyihalar yaratyapman va birinchi ish joyimni qidiryapman.",
  },
  intro: {
    enter: "Kirish",
    skip: "Kirishni o'tkazib yuborish",
    hint: "Portfolio'ni ochish uchun bosing",
    label: "Portfolio 2026",
  },
  about: {
    label: "Men haqimda",
    title: "Oxirgi 10% gacha e'tibor beradigan",
    accent: "dasturchi.",
    lede:
      "Men qurish orqali o'rganaman. Har bir repozitoriy ochiq — kichik mashq sahifalaridan jonli demoli ilovalargacha. Menga eng qiziqarlisi — detallar.",
    bio: [
      "Men Asadbek Karimovman, Sirdaryolik full-stack dasturchi. Mahsulotning ikki tomonida ishlayman: odamlar ko'radigan interfeys va uning orqasidagi mantiq.",
      "Bir yillik amaliy tajribam bor: HTML, CSS, JavaScript, TypeScript, React, Next.js, Node.js, Python va PHP. Jamoa bilan o'sish uchun birinchi to'liq ish joyimni qidiryapman.",
    ],
    quote: "Smarter than the smarties, tougher than the toughies.",
    quoteNote: "Ish uslubim",
    photoLabel: "Rasm joyi",
    yearsLabel: "1+ yil amaliyot",
    facts: [
      { label: "Manzil", value: "Sirdaryo, O'zbekiston" },
      { label: "Yo'nalish", value: "Full-stack veb-dasturlash" },
      { label: "Holat", value: "Ishga tayyor" },
      { label: "Repozitoriylar", value: "GitHub'da 29 ta ochiq" },
    ],
    stats: [
      { value: 1, suffix: "+", label: "Yillik amaliyot" },
      { value: 29, suffix: "", label: "Ochiq repozitoriy" },
      { value: 10, suffix: "", label: "Texnologiya" },
      { value: 3, suffix: "", label: "Asosiy loyiha" },
    ],
    note: "Raqamlar GitHub profilimga mos.",
  },
  skills: {
    label: "Ko'nikmalar",
    marqueeLabel: "Ishlatadigan vositalarim",
    title: "Ish orqasidagi texnologiyalar.",
    lede:
      "Hozir ishlatadigan vositalarim. Bu ro'yxatni o'qish bilan emas, qurish bilan to'ldiraman. Har bir loyiha ularni qanday ishlatishimni ko'rsatadi.",
    groups: [
      {
        title: "Frontend dasturlash",
        blurb: "Tez yuklanadigan va tushunarli interfeyslar.",
        icon: "frontend" as const,
        skills: ["HTML", "CSS", "Tailwind CSS", "React", "Next.js"],
        featured: true,
      },
      {
        title: "Backend dasturlash",
        blurb: "API va mantiq — sodda va aniq.",
        icon: "backend" as const,
        skills: ["Node.js", "PHP", "REST API", "Python"],
      },
      {
        title: "Dasturlash tillari",
        blurb: "Har kuni yozadigan tillarim.",
        icon: "code" as const,
        skills: ["JavaScript", "TypeScript", "Python", "PHP"],
      },
      {
        title: "Frameworklar",
        blurb: "Mahsulot qurish uchun vositalar.",
        icon: "framework" as const,
        skills: ["React", "Next.js", "Node.js", "Tailwind CSS"],
      },
      {
        title: "Vositalar",
        blurb: "Kod atrofidagi kundalik ish jarayoni.",
        icon: "tools" as const,
        skills: ["Git", "GitHub", "Vercel", "npm"],
      },
    ] as SkillGroup[],
  },
  work: {
    label: "Tanlangan ishlar",
    title: "Haqiqiy loyihalar,",
    accent: "batafsil.",
    note: "GitHub'dagi besh loyiha. Kodni o'qing yoki to'liq hikoyani oching.",
    counter: "Loyihalar",
    live: "Jonli",
    concept: "Konsept",
    caseStudy: "Loyiha tafsiloti",
    allWork: "Barcha ishlar",
    overview: "Umumiy",
    highlights: "Asosiy jihatlar",
    links: "Havolalar",
    nextProject: "Keyingi loyiha",
    visitSite: "Saytni ochish",
    sourceCode: "Kod",
    moreOnGithub: "GitHub'da boshqa loyihalar",
    buttons: { demo: "Jonli demo", source: "Kod", open: "Loyihani ochish" },
    projects: [
      {
        "index": "01",
        "slug": "burger-kingg",
        "title": "Burger Kingg",
        "category": "Ovqat buyurtma qilish ilovasi",
        "study": {
          "summary": "Burger do'koni sayti: jonli konstruktor, savat, checkout va buyurtmalarni qabul qiladigan Telegram bot.",
          "facts": [
            {
              "label": "Turi",
              "value": "Ovqat buyurtma qilish ilovasi"
            },
            {
              "label": "Texnologiya",
              "value": "JavaScript · Node.js · Express"
            },
            {
              "label": "Holat",
              "value": "Jonli demo + kod"
            },
            {
              "label": "Demo",
              "value": "Faqat interfeys — Telegram bot o'z serverini talab qiladi"
            }
          ],
          "sections": [
            {
              "title": "Vazifa",
              "body": "Burger Kingg — mahalliy burger do'koni. Sayt telefondan buyurtma qabul qilishi, to'liq menyuni ko'rsatishi va har bir buyurtmani alohida kassa apparatisiz do'konga yuborishi kerak edi."
            },
            {
              "title": "Nima qurdim",
              "body": "Filtrli menyu, jonli narx bilan burger konstruktori, savat, checkout sahifasi va buyurtmani tasdiqlaydigan Telegram bot. Kirish ham Telegram orqali: sayt kod ko'rsatadi, bot tasdiqlaydi. Saytda UZ/RU almashtirish, tungi rejim, sodiqlik hisoblagichi (besh burgerga bittasi bepul) va oflayn o'rnatish uchun service worker bor."
            },
            {
              "title": "Qanday ishlaydi",
              "body": "Frontend — oddiy HTML, CSS va JavaScript. Kichik Express server Telegram tokenini saqlaydi va bot bilan gaplashadi. Savat brauzerda qoladi; bot buyurtmani do'konga yuboradi."
            }
          ],
          "highlights": [
            "Telegram bot orqali buyurtma",
            "Jonli burger konstruktori",
            "UZ / RU va tungi rejim",
            "O'rnatiladigan PWA"
          ]
        },
        "description": "Burger do'koni sayti: jonli konstruktor, savat, checkout va buyurtmalar uchun Telegram bot. Old tomonda oddiy JavaScript, orqada Express.",
        "stack": [
          "HTML",
          "CSS",
          "JavaScript",
          "Node.js",
          "Express",
          "Telegram Bot API"
        ],
        "image": "/images/work-burger-king.jpg",
        "demo": "/demos/burger-kingg",
        "source": "https://github.com/yelaykisi2012-source/Burger_King"
      },
      {
        "index": "02",
        "slug": "skillarena",
        "title": "SkillArena",
        "category": "Raqobat platformasi — konsept",
        "study": {
          "summary": "Odamlar o'z ko'nikmalarida bellashadigan va jamoa eng yaxshi ishni tanlaydigan platforma konsepti.",
          "facts": [
            {
              "label": "Turi",
              "value": "Konsept"
            },
            {
              "label": "Texnologiya",
              "value": "React · Node.js · MongoDB"
            },
            {
              "label": "Holat",
              "value": "Konsept — kod hali ochiq emas"
            }
          ],
          "sections": [
            {
              "title": "G'oya",
              "body": "SkillArena — dizayn, kod yoki matematikada kimnidir chaqirish joyi. Ikki kishi ishini yuboradi, jamoa yaxshisini tanlaydi."
            },
            {
              "title": "Reja",
              "body": "Reja JWT kirish, g'alaba va mag'lubiyatli profillar, ikki yuborishli bellashuvlar (matn yoki fayl), takroriy ovozni bloklaydigan ovoz berish, reyting jadvali, javob va laykli izohlarni qamrab oladi. Socket.io ovoz va izohlarni jonli yangilaydi. API Express, MongoDB va Mongoose'da; helmet, CORS va so'rov cheklovlari bor."
            },
            {
              "title": "Qanday ishlaydi",
              "body": "Docker Compose MongoDB'ni, 5000-portdagi Node backendni va 3000-portdagi React frontendni ishga tushiradi. Frontend React Query, React Router va Tailwind CSS ishlatadi."
            }
          ],
          "highlights": [
            "Konsept maket",
            "Socket.io bilan jonli ovoz",
            "JWT kirish va profillar",
            "Docker Compose sozlamasi"
          ]
        },
        "description": "Raqobat platformasi konsepti: ikki ish, jamoa ovozi, jonli natijalar, reyting va izohlar. React, Node.js, MongoDB va Socket.io.",
        "stack": [
          "React",
          "Node.js",
          "MongoDB",
          "Socket.io",
          "Tailwind CSS"
        ],
        "image": "/images/work-skillarena.jpg",
        "demo": "",
        "source": "https://github.com/yelaykisi2012-source/DuelUp-"
      },
      {
        "index": "03",
        "slug": "typetest",
        "title": "TypeTest",
        "category": "Yozish tezligi testi",
        "study": {
          "summary": "Jonli WPM, aniqlik va natija grafigi bilan yozish tezligi testi.",
          "facts": [
            {
              "label": "Turi",
              "value": "Veb-ilova"
            },
            {
              "label": "Texnologiya",
              "value": "HTML · CSS · JavaScript"
            },
            {
              "label": "Holat",
              "value": "Kod GitHub'da"
            }
          ],
          "sections": [
            {
              "title": "Vazifa",
              "body": "Reklama va ro'yxatdan o'tishsiz yozish tezligini o'lchaydigan kichik vosita. U o'zbek, rus va ingliz tillarida ishlashi kerak edi."
            },
            {
              "title": "Nima qurdim",
              "body": "15, 30, 60 yoki 120 soniyalik va 10, 25, 50 yoki 100 so'zlik testlar. Sahifada jonli taymer, har bir belgi rangda ajraladi, oxirida WPM, aniqlik va WPM grafigi chiqadi. Ovoz va tilni almashtirish mumkin, Tab+Enter testni qayta boshlaydi."
            },
            {
              "title": "Nima o'rgandim",
              "body": "Taymer — oson qismi. Qiyin qismi — foydalanuvchi tez yozganda karetka, satr ko'chishi va yashirin inputni bir holatda ushlab turish."
            }
          ],
          "highlights": [
            "Jonli WPM va aniqlik",
            "Vaqt va so'z rejimlari",
            "UZ / RU / EN",
            "Natija grafigi"
          ]
        },
        "description": "Vaqt va so'z rejimli yozish testi: jonli WPM, aniqlik va grafik. Oddiy JavaScript, freymvorksiz.",
        "stack": [
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "image": "/images/work-typetest.jpg",
        "demo": "/demos/typetest",
        "source": "https://github.com/yelaykisi2012-source/Monkey-type"
      },
      {
        "index": "04",
        "slug": "termez",
        "title": "Termez",
        "category": "Turizm sayti",
        "study": {
          "summary": "Termez haqida qo'llanma: tarix, diqqatga sazovor joylar, taomlar, iqlim va interaktiv 3D xarita.",
          "facts": [
            {
              "label": "Turi",
              "value": "Turizm sayti"
            },
            {
              "label": "Texnologiya",
              "value": "HTML · CSS · JavaScript"
            },
            {
              "label": "Holat",
              "value": "Kod GitHub'da"
            }
          ],
          "sections": [
            {
              "title": "Vazifa",
              "body": "Termez — Markaziy Osiyodagi eng qadimiy shaharlardan biri, lekin internetda juda kam ma'lumot bor. Sayt uning tarixini ko'rsatishi va sayyohga safarni rejalashtirishda yordam berishi kerak edi."
            },
            {
              "title": "Nima qurdim",
              "body": "Tarix, oltita diqqatga sazovor joy, mahalliy taomlar, iqlim, foto galereya va aloqa bo'limlari bor uzun sahifa. Har bir rasm manbasiga bog'langan. Alohida sahifada tumanlar 3D model sifatida ko'rsatiladi va uni aylantirish mumkin."
            },
            {
              "title": "Nima o'rgandim",
              "body": "Sahifani rasmlar va tarix ko'taradi. 3D ko'rinish — asosiy voqea emas, bonus."
            }
          ],
          "highlights": [
            "Oltita joy",
            "3D tuman xaritasi",
            "Foto galereya",
            "Mobil ko'rinish"
          ]
        },
        "description": "Termez haqida turizm qo'llanmasi: tarix, joylar, taomlar, iqlim va interaktiv 3D xarita.",
        "stack": [
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "image": "/images/work-termez.jpg",
        "demo": "/demos/termez",
        "source": "https://github.com/yelaykisi2012-source/Not-fount"
      },
      {
        "index": "05",
        "slug": "spaceedu",
        "title": "SpaceEdu",
        "category": "Kosmos ta'limi landingi",
        "study": {
          "summary": "Earth, Venus va Mars bilan kinematik kosmos ta'limi landingi va maxsus 404 ekrani.",
          "facts": [
            {
              "label": "Turi",
              "value": "Landing sahifa"
            },
            {
              "label": "Texnologiya",
              "value": "HTML · CSS · JavaScript"
            },
            {
              "label": "Holat",
              "value": "Kod GitHub'da"
            }
          ],
          "sections": [
            {
              "title": "Vazifa",
              "body": "Kosmos ta'limi platformasi uchun landing. U film kabi tuyulishi kerak edi: to'liq ekranli video, katta sayyora nomi va bitta aniq harakat tugmasi."
            },
            {
              "title": "Nima qurdim",
              "body": "Bitta mustaqil HTML fayl. Earth — asosiy sayyora; Venus va Mars chetlarda turadi. Bosish video, sarlavha va tavsifni almashtiradi. Sahifada tuition, tutorials, blog va enroll uchun oynalar, mobil menyu va o'z animatsiyasiga ega maxsus 404 ekrani bor. Videolar faqat kerak bo'lganda yuklanadi."
            },
            {
              "title": "Nima o'rgandim",
              "body": "Bitta fayl ham premium tuyulishi mumkin. Yaxshi vaqt, dangasa video va toza shrift shkalasi og'ir freymvorkdan ko'proq beradi."
            }
          ],
          "highlights": [
            "Sayyora almashtirish",
            "To'liq ekranli video",
            "Maxsus 404",
            "Bitta HTML fayl"
          ]
        },
        "description": "Uch sayyorali, to'liq ekranli video va maxsus 404 ekranli kinematik kosmos ta'limi landingi.",
        "stack": [
          "HTML",
          "CSS",
          "JavaScript"
        ],
        "image": "/images/work-spaceedu.jpg",
        "demo": "/demos/spaceedu",
        "source": "https://github.com/yelaykisi2012-source/Galaktika"
      }
    ]
  },
  journey: {
    label: "Tajriba",
    title: "Bosib o'tgan yo'lim.",
    lede:
      "Hali to'liq ish joyida dasturchi bo'lib ishlamaganman. Bu halol yozuv: nima qurdim, nima o'rgandim va keyin nima xohlayman.",
    note: "Birinchi ishga tayyor",
    entries: [
      {
        company: "Ish qidiryapman",
        position: "Full-Stack dasturchi",
        period: "Hozir",
        location: "O'zbekiston · Masofadan",
        responsibilities: [
          "Mahsulot jamoasida birinchi to'liq ish joyimni qidiryapman.",
          "Frilans va kichik veb-loyihalar uchun tayyorman.",
        ],
        achievements: ["Takliflarga ochiq"],
      },
      {
        company: "Mustaqil amaliyot",
        position: "O'z-o'zini o'rgatgan dasturchi",
        period: "1+ yil",
        location: "Sirdaryo, O'zbekiston",
        responsibilities: [
          "React, Next.js, TypeScript va Node.js bilan ilovalar qurdim va joylashtirdim.",
          "Kichik loyihalar va tajribalar uchun Python va PHP ishlatdim.",
        ],
        achievements: ["35 ta ochiq repozitoriy", "Vercel'da jonli demolar"],
      },
      {
        company: "Boshlanish",
        position: "Asoslarni o'rganish",
        period: "Boshi",
        location: "Mustaqil ta'lim",
        responsibilities: [
          "HTML, CSS va JavaScript'ni kichik sahifalar qurish orqali o'rgandim.",
          "Ishni o'sgan sari GitHub'ga joyladim.",
        ],
        achievements: ["Birinchi joylashtirilgan sayt"],
      },
    ],
  },
  contact: {
    label: "Aloqa",
    pre: "Loyihangiz bormi?",
    accent: "Keling, birga",
    post: "ajoyib narsa yaratamiz.",
    cta: "Suhbatni boshlash",
    elsewhere: "Boshqa joylar",
    basedIn: "Manzil: Sirdaryo, O'zbekiston. Masofadan ishlashga va ko'chishga tayyor.",
    socialNotes: {
      github: "Kod va tajribalar",
      linkedin: "Ish tarixi",
      telegram: "Tez javob",
    },
  },
  footer: {
    blurb:
      "O'zbekistonlik full-stack dasturchi. Tez va qulay veb-mahsulotlar yarataman.",
    sections: "Bo'limlar",
    elsewhere: "Boshqa joylar",
    rights: "Barcha huquqlar himoyalangan.",
    builtWith: "Next.js bilan yaratilgan",
    backToTop: "Yuqoriga",
    replay: "Ochilishni qayta ko'rish",
  },
};

export type Content = typeof en;

export const content: Record<Locale, Content> = { en, uz };

export const navLinks = [
  { label: "about", href: "#about" },
  { label: "skills", href: "#skills" },
  { label: "work", href: "#work" },
  { label: "experience", href: "#experience" },
  { label: "contact", href: "#contact" },
] as const;
