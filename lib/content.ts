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
    note: "These three are public on my GitHub. Open a demo, read the code, or read the full story.",
    counter: "Projects",
    live: "Live",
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
        index: "01",
        slug: "nextora",
        title: "NEXTORA",
        category: "CareerTech product demo",
        study: {
          summary:
            "A working product demo for an AI career-guidance platform for students in Uzbekistan.",
          facts: [
            { label: "Type", value: "Product demo" },
            { label: "Stack", value: "HTML · CSS · JavaScript" },
            { label: "Status", value: "Live on Vercel" },
          ],
          sections: [
            {
              title: "The brief",
              body: "NEXTORA presents an AI career platform for young people in Uzbekistan. The goal was a demo that feels like a finished product, not a slide deck.",
            },
            {
              title: "What I built",
              body: "A landing page and a working demo flow: a career finder, job simulators, an AI mentor view and a skill passport. All screens are in Uzbek and built with plain HTML, CSS and JavaScript, so the demo loads fast and needs no backend.",
            },
            {
              title: "What comes next",
              body: "The demo uses sample data. The next step is real accounts, a database and a working recommendation model.",
            },
          ],
          highlights: ["Uzbek-first interface", "Interactive demo flow", "Static site, no backend"],
        },
        description:
          "An AI career-guidance concept for students in Uzbekistan. The working demo has a career finder, job simulations and a skill passport.",
        stack: ["HTML", "CSS", "JavaScript"],
        image: "/images/project-01.jpg",
        demo: "https://nextora-beige.vercel.app",
        source: "https://github.com/yelaykisi2012-source/NEXTORa",
      },
      {
        index: "02",
        slug: "15-noyabr",
        title: "15-noyabr",
        category: "Story site",
        study: {
          summary:
            "A cinematic anniversary site built for Axror and Yulduz: 15 years in one scrolling story.",
          facts: [
            { label: "Type", value: "Story site" },
            { label: "Stack", value: "React · TypeScript · Vite" },
            { label: "Status", value: "Live on Vercel" },
          ],
          sections: [
            {
              title: "The brief",
              body: "A personal gift for a 15-year wedding anniversary. The site needed to feel like a short film: quiet, warm and emotional.",
            },
            {
              title: "What I built",
              body: "A timeline, scroll-driven scenes, gold typography and optional background music, built with React 19, TypeScript, Vite and Motion. The audio only starts after a click.",
            },
            {
              title: "What I learned",
              body: "Timing matters more than effects. Small delays and soft transitions made the story feel calm.",
            },
          ],
          highlights: ["Scroll-driven scenes", "Optional background music", "Mobile-first layout"],
        },
        description:
          "A long-form anniversary story built in TypeScript. It has a timeline, scroll animation and optional background music.",
        stack: ["TypeScript", "CSS", "HTML"],
        image: "/images/project-02.jpg",
        demo: "https://15-noyabr.vercel.app",
        source: "https://github.com/yelaykisi2012-source/15-noyabr",
      },
      {
        index: "03",
        slug: "ksenus-ai",
        title: "KSENUS AI",
        category: "Personal AI assistant — source only",
        description:
          "KSENUS AI is a personal assistant for Windows: chat with memory, tasks and reminders, voice in and out, a local dashboard and a Telegram account. The source is public; the hosted demo is offline.",
        stack: ["Python", "FastAPI", "OpenAI", "SQLite"],
        study: {
          summary:
            "A personal AI assistant that runs on a Windows PC and talks through a local dashboard and Telegram.",
          facts: [
            { label: "Type", value: "Desktop + Telegram app" },
            { label: "Stack", value: "Python · FastAPI · OpenAI · SQLite" },
            { label: "Status", value: "Source public, demo offline" },
          ],
          sections: [
            {
              title: "The idea",
              body: "KSENUS is a private assistant with a long memory. It holds a conversation in Uzbek or English, keeps tasks and reminders, and checks in at night.",
            },
            {
              title: "What I built",
              body: "A FastAPI backend with an OpenAI tool loop, SQLite memory, scheduled reminders and a local dashboard. Voice input and output run through OpenAI speech models and FFmpeg. A Telethon user account connects it to Telegram chats and calls.",
            },
            {
              title: "Safety and tests",
              body: "Shell and file tools stay inside one project folder and refuse dangerous commands. Sensitive actions need a single-use confirmation. The project ships with 476 automated tests that need no network or keys.",
            },
          ],
          highlights: ["476 automated tests", "Folder-sandboxed computer agent", "Voice in and out"],
        },
        image: "/images/project-03.jpg",
        demo: "",
        source: "https://github.com/yelaykisi2012-source/Ai-agent",
      },
    ],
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
        achievements: ["29 public repositories", "Live demos on Vercel"],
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
    note: "Uchtasi GitHub'da ochiq. Demoni oching, kodini o'qing yoki to'liq hikoyasini o'qing.",
    counter: "Loyihalar",
    live: "Jonli",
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
        index: "01",
        slug: "nextora",
        title: "NEXTORA",
        category: "CareerTech mahsulot demosi",
        study: {
          summary:
            "O'zbekistondagi o'quvchilar uchun AI yordamida kasb tanlash platformasining ishlaydigan demosi.",
          facts: [
            { label: "Turi", value: "Mahsulot demosi" },
            { label: "Texnologiya", value: "HTML · CSS · JavaScript" },
            { label: "Holat", value: "Vercel'da jonli" },
          ],
          sections: [
            {
              title: "Vazifa",
              body: "NEXTORA O'zbekistondagi yoshlar uchun AI kasb platformasini taqdim etadi. Maqsad — slayd emas, tayyor mahsulotga o'xshaydigan demo.",
            },
            {
              title: "Nima qurdim",
              body: "Landing sahifa va ishlaydigan demo oqimi: kasb topish, ish simulyatorlari, AI mentor ko'rinishi va ko'nikma pasporti. Barcha ekranlar o'zbek tilida va oddiy HTML, CSS, JavaScript'da qurilgan. Shuning uchun demo tez yuklanadi va backend talab qilmaydi.",
            },
            {
              title: "Keyingi qadam",
              body: "Demo namunali ma'lumot ishlatadi. Keyingi qadam — haqiqiy akkauntlar, ma'lumotlar bazasi va ishlaydigan tavsiya modeli.",
            },
          ],
          highlights: ["O'zbek tiliga moslashgan interfeys", "Interaktiv demo oqimi", "Backendsiz statik sayt"],
        },
        description:
          "O'zbekistondagi o'quvchilar uchun AI yordamida kasb tanlash g'oyasi. Demoda kasb topish, ish simulyatsiyalari va ko'nikma pasporti bor.",
        stack: ["HTML", "CSS", "JavaScript"],
        image: "/images/project-01.jpg",
        demo: "https://nextora-beige.vercel.app",
        source: "https://github.com/yelaykisi2012-source/NEXTORa",
      },
      {
        index: "02",
        slug: "15-noyabr",
        title: "15-noyabr",
        category: "Hikoya sayti",
        study: {
          summary:
            "Axror va Yulduz uchun kinematik yubiley sayti: 15 yil bir scroll hikoyasida.",
          facts: [
            { label: "Turi", value: "Hikoya sayti" },
            { label: "Texnologiya", value: "React · TypeScript · Vite" },
            { label: "Holat", value: "Vercel'da jonli" },
          ],
          sections: [
            {
              title: "Vazifa",
              body: "15 yillik to'y yubileyi uchun shaxsiy sovg'a. Sayt qisqa film kabi sokin, iliq va hissiy bo'lishi kerak edi.",
            },
            {
              title: "Nima qurdim",
              body: "Vaqt chizig'i, scroll bilan boshqariladigan sahnalar, oltin tipografiya va ixtiyoriy fon musiqasi. React 19, TypeScript, Vite va Motion bilan qurilgan. Musiqa faqat bosilgandan keyin yangraydi.",
            },
            {
              title: "Nima o'rgandim",
              body: "Effektlardan ko'ra vaqt muhimroq. Kichik kechikishlar va yumshoq o'tishlar hikoyani xotirjam qildi.",
            },
          ],
          highlights: ["Scroll bilan boshqariladigan sahnalar", "Ixtiyoriy fon musiqasi", "Telefon uchun qurilgan"],
        },
        description:
          "TypeScript'da qurilgan uzun hikoya sayti. Unda vaqt chizig'i, scroll animatsiyasi va ixtiyoriy fon musiqasi bor.",
        stack: ["TypeScript", "CSS", "HTML"],
        image: "/images/project-02.jpg",
        demo: "https://15-noyabr.vercel.app",
        source: "https://github.com/yelaykisi2012-source/15-noyabr",
      },
      {
        index: "03",
        slug: "ksenus-ai",
        title: "KSENUS AI",
        category: "Shaxsiy AI yordamchi — faqat kod",
        description:
          "KSENUS AI — Windows uchun shaxsiy yordamchi: xotirali suhbat, vazifalar va eslatmalar, ovozli kirish-chiqish, mahalliy panel va Telegram akkaunti. Kod ochiq, jonli demo hozir ishlamaydi.",
        stack: ["Python", "FastAPI", "OpenAI", "SQLite"],
        study: {
          summary:
            "Windows kompyuterda ishlaydigan va mahalliy panel hamda Telegram orqali gaplashadigan shaxsiy AI yordamchi.",
          facts: [
            { label: "Turi", value: "Desktop + Telegram ilova" },
            { label: "Texnologiya", value: "Python · FastAPI · OpenAI · SQLite" },
            { label: "Holat", value: "Kod ochiq, demo o'chirilgan" },
          ],
          sections: [
            {
              title: "G'oya",
              body: "KSENUS uzoq xotiraga ega shaxsiy yordamchi. U o'zbek yoki ingliz tilida suhbatlashadi, vazifalar va eslatmalarni saqlaydi, kechasi holatni tekshiradi.",
            },
            {
              title: "Nima qurdim",
              body: "FastAPI backend, OpenAI tool loop, SQLite xotira, rejalashtirilgan eslatmalar va mahalliy panel. Ovoz kirish-chiqishi OpenAI speech modellari va FFmpeg orqali ishlaydi. Telethon akkaunti uni Telegram suhbatlari va qo'ng'iroqlariga ulaydi.",
            },
            {
              title: "Xavfsizlik va testlar",
              body: "Shell va fayl vositalari bitta loyiha papkasida qoladi va xavfli buyruqlarni rad etadi. Muhim amallar bir martalik tasdiq talab qiladi. Loyihada tarmoq va kalitsiz ishlaydigan 476 ta avtomatik test bor.",
            },
          ],
          highlights: ["476 ta avtomatik test", "Papka bilan cheklangan kompyuter agenti", "Ovozli kirish va chiqish"],
        },
        image: "/images/project-03.jpg",
        demo: "",
        source: "https://github.com/yelaykisi2012-source/Ai-agent",
      },
    ],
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
        achievements: ["29 ta ochiq repozitoriy", "Vercel'da jonli demolar"],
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
