import type { LocalizedText } from '../context/LanguageContext';

export type PortfolioTab = 'projects' | 'certificates' | 'awards' | 'tech';

export interface EducationItem {
  id: string;
  institution: string;
  institutionTh: string;
  program: LocalizedText;
  period: string;
  gpax: string;
  coursework: string[];
  logoUrl?: string;
  badgeText: string;
  badgeGradient: string;
}

export interface StrengthItem {
  id: string;
  title: LocalizedText;
  role: LocalizedText;
  iconKey: 'rocket' | 'searchCode' | 'users';
  accentClass: string;
  summary: LocalizedText;
}

export interface ProjectItem {
  id: string;
  year: string;
  label: string;
  coverImageUrl: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  role: LocalizedText;
  category: string;
  techStack: string[];
  theme: 'emerald' | 'indigo';
  liveUrl?: string;
  repoUrl?: string;
  overview: LocalizedText;
  features: LocalizedText[];
  responsibilities: LocalizedText[];
}

export interface CredentialItem {
  id: string;
  kind: 'certificate' | 'award';
  title: LocalizedText;
  issuer: string;
  issueDate: LocalizedText;
  credentialId: string;
  imageUrl?: string;
  accent: 'blue' | 'gold' | 'teal' | 'silver' | 'emerald';
  subtitleBadge: string;
  description: LocalizedText;
  highlights: LocalizedText[];
  skills: string[];
  verifyUrl?: string;
}

export interface TechStackItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend & DB' | 'Tools & API';
}

export interface TrackItem {
  id: string;
  index: string;
  title: string;
  artist: string;
  duration: string;
  previewUrl: string;
  artworkUrl: string;
  spotifyUrl: string;
  appleMusicUrl: string;
}

export const SPOTIFY_EMBED = {
  artistName: 'วสันต์17',
  embedUrl:
    'https://open.spotify.com/embed/artist/0ypwN0UZQiXdI34L2B3R8n?utm_source=generator&theme=0',
  artistUrl: 'https://open.spotify.com/artist/0ypwN0UZQiXdI34L2B3R8n',
};

export const PROFILE = {
  fullNameLines: ['Adisak', 'Kaosang'] as [string, string],
  fullName: 'Adisak Kaosang',
  roleTitle: {
    th: 'Full-Stack Developer Intern',
    en: 'Full-Stack Developer Intern',
  },
  labTag: 'University of Phayao · Computer Science',
  resumePdfUrl: '/Adisak_Resume.pdf',
  email: 'Adisakx2548@gmail.com',
  phone: '092-987-5860',
  phoneHref: 'tel:0929875860',
  githubHandle: '@Adisakx2548',
  githubUrl: 'https://github.com/Adisakx2548',
  location: {
    th: 'ประเทศไทย (มหาวิทยาลัยพะเยา)',
    en: 'Thailand (University of Phayao)',
  },
  typingRoles: [
    'Full-Stack Developer Intern',
    'CS Student · University of Phayao',
    'TypeScript · React · Next.js',
    'Node.js · PostgreSQL · LINE API',
  ],
  heroLine1: {
    th: 'เปลี่ยนไอเดีย',
    en: 'Turning Ideas',
  },
  heroLine2: {
    th: 'ให้เป็นความจริง',
    en: 'Into Reality',
  },
  heroBio: {
    th: 'นักศึกษาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยพะเยา ที่มีพื้นฐานด้านการเขียนโปรแกรมและฐานข้อมูลเชิงสัมพันธ์ พัฒนาเว็บแอปพลิเคชันด้วย TypeScript, React, Next.js, Node.js และ PostgreSQL พร้อมนำทักษะไปประยุกต์ใช้ในการทำงานจริง',
    en: 'Computer Science student at the University of Phayao with a solid foundation in programming and relational databases. Building web apps with TypeScript, React, Next.js, Node.js, and PostgreSQL.',
  },
  aboutBio: {
    th: 'นักศึกษาสาขาวิทยาการคอมพิวเตอร์ มหาวิทยาลัยพะเยา (GPAX 3.05 / 4.00) มุ่งเน้นการพัฒนาเว็บแบบ Full-Stack ทั้งฝั่งหน้าบ้านและหลังบ้าน พร้อมเชื่อมต่อ API ภายนอก เช่น LINE Messaging API และ AI Assistant เพื่อสร้างเว็บที่ใช้งานได้จริงในชีวิตประจำวัน',
    en: 'Computer Science student at the University of Phayao (GPAX 3.05 / 4.00) with hands-on experience building full-stack web apps, PostgreSQL schemas, RESTful APIs, LINE API integrations, and AI-powered features—eager to contribute in a real-world engineering team.',
  },
  playlistTitle: 'Daily Rotation',
  playlistDesc: {
    th: 'เพลงของวสันต์17 ที่ชอบเปิดฟังบ่อยๆ เวลาว่างและตอนเขียนโค้ด',
    en: 'Favorite tracks by วสันต์17 that I love listening to while relaxing and coding.',
  },
  gpaxValue: '3.05',
};

export const UI_COPY = {
  splash: {
    line1: 'Welcome To',
    line2: 'My Website',
    loading: 'Loading',
  },
  nav: {
    home: { th: 'หน้าแรก', en: 'Home' },
    about: { th: 'เกี่ยวกับ', en: 'About' },
    portfolio: { th: 'ผลงาน', en: 'Portfolio' },
    contact: { th: 'ติดต่อ', en: 'Contact' },
  },
  hero: {
    projectsBtn: { th: 'ดูโปรเจกต์', en: 'Projects' },
    contactBtn: { th: 'ติดต่อผม', en: 'Contact Me' },
    findMe: 'FIND ME',
    saveOnSpotify: { th: 'บันทึกบน Spotify', en: 'Save on Spotify' },
    previewLabel: { th: 'ตัวอย่างเพลง', en: 'Preview' },
  },
  about: {
    heading: { th: 'เกี่ยวกับผม', en: 'About Me' },
    greeting: { th: 'สวัสดีครับ ผมชื่อ', en: "Hi, I'm" },
    viewResume: { th: 'ดูเรซูเม่', en: 'View Resume' },
    viewProjects: { th: 'ดูโปรเจกต์', en: 'View Projects' },
    educationTitle: { th: 'การศึกษา', en: 'Education' },
    strengthsTitle: { th: 'จุดแข็งและแนวทางการทำงาน', en: 'Strengths' },
    courseworkLabel: { th: 'รายวิชาสำคัญ', en: 'Coursework' },
    stats: {
      projects: {
        label: 'PROJECTS',
        desc: { th: 'ผลงานที่ออกแบบและพัฒนาจริง', en: 'Innovative solutions crafted' },
      },
      certificates: {
        label: 'CERTIFICATES',
        desc: { th: 'ใบรับรองทักษะทางเทคนิค', en: 'Skills validated' },
      },
      awards: {
        label: 'AWARDS',
        desc: { th: 'รางวัลและความสำเร็จที่ได้รับ', en: 'Achievements earned' },
      },
    },
  },
  portfolio: {
    heading: { th: 'ผลงานทั้งหมด', en: 'Portfolio' },
    tabs: {
      projects: { th: 'โปรเจกต์', en: 'Projects' },
      certificates: { th: 'เกียรติบัตร', en: 'Certificates' },
      awards: { th: 'รางวัล', en: 'Awards' },
      tech: { th: 'เทคโนโลยี', en: 'Tech Stack' },
    },
    viewDetails: { th: 'ดูรายละเอียด', en: 'View Details' },
    emptyCertificates: {
      title: { th: 'ยังไม่มีรายการเกียรติบัตรที่เพิ่มไว้', en: 'Certificates Coming Soon' },
      desc: {
        th: 'ยังไม่ได้ระบุรายการเกียรติบัตรในเรซูเม่ สามารถเพิ่มข้อมูลใบรับรองจริงของคุณได้ทุกเมื่อในไฟล์ portfolioData.ts',
        en: 'No certificates are listed in Adisak_Resume.pdf yet. You can add verified certificates anytime in portfolioData.ts.',
      },
    },
    emptyAwards: {
      title: { th: 'ยังไม่มีรายการรางวัลที่เพิ่มไว้', en: 'Awards Coming Soon' },
      desc: {
        th: 'ยังไม่ได้ระบุรายการรางวัลในเรซูเม่ สามารถเพิ่มรางวัลหรือผลงานการแข่งขันของคุณได้ทุกเมื่อในไฟล์ portfolioData.ts',
        en: 'No awards are listed in Adisak_Resume.pdf yet. You can add competition honors anytime in portfolioData.ts.',
      },
    },
    modal: {
      overview: { th: 'เกี่ยวกับโปรเจกต์', en: 'Project Overview' },
      features: { th: 'สิ่งที่พัฒนาในโปรเจกต์', en: 'Key Features & Implementation' },
      responsibilities: { th: 'บทบาทและความรับผิดชอบ', en: 'Key Highlights' },
      liveDemo: { th: 'เปิดเว็บไซต์', en: 'Live Demo' },
      sourceCode: { th: 'GitHub', en: 'GitHub' },
      issuer: { th: 'ออกให้โดย', en: 'Issued by' },
      date: { th: 'วันที่ได้รับ', en: 'Issue Date' },
      credentialId: { th: 'รหัสอ้างอิง', en: 'Credential ID' },
      learned: { th: 'รายละเอียด / สิ่งที่ได้รับ', en: 'Highlights & Takeaways' },
      verify: { th: 'ตรวจสอบใบรับรอง', en: 'Verify Credential' },
      close: { th: 'ปิดหน้าต่าง', en: 'Close' },
    },
  },
  contact: {
    heading: { th: 'ติดต่อผม', en: 'Contact Me' },
    cardTitle: { th: 'ติดต่อ', en: 'Contact' },
    cardSubtitle: {
      th: 'สนใจรับฝึกงานหรือร่วมงาน? ส่งข้อความมาพูดคุยได้เลยครับ!',
      en: 'Interested in internships or collaborations? Drop me a message!',
    },
    namePlaceholder: { th: 'ชื่อของคุณ', en: 'Your Name' },
    emailPlaceholder: { th: 'อีเมลของคุณ', en: 'Your Email' },
    messagePlaceholder: { th: 'ข้อความของคุณ...', en: 'Your Message...' },
    sendBtn: { th: 'ส่งข้อความ', en: 'Send Message' },
    sentTitle: { th: 'ส่งข้อความเรียบร้อย!', en: 'Message Sent!' },
    sentDesc: {
      th: 'ขอบคุณที่ติดต่อมาครับ ในโหมดตัวอย่างนี้ระบบตรวจสอบฟอร์มพร้อมเชื่อมต่อ API อีเมลจริงได้ทันที',
      en: 'Thanks for reaching out! Form validation is active and ready to connect to your email backend.',
    },
    findMe: 'FIND ME',
    copyEmail: { th: 'คัดลอกอีเมล', en: 'Copy Email' },
    copied: { th: 'คัดลอกแล้ว', en: 'Copied!' },
  },
  resume: {
    title: { th: 'เรซูเม่ — Adisak Kaosang', en: 'Resume — Adisak Kaosang' },
    close: { th: 'ปิด', en: 'Close' },
    print: { th: 'พิมพ์หน้านี้', en: 'Print' },
    openPdf: { th: 'เปิดไฟล์ PDF จริง', en: 'Open Resume PDF' },
  },
  footer: {
    rights: {
      th: '© 2026 Adisak Kaosang · พัฒนาด้วย Vite + React + TypeScript',
      en: '© 2026 Adisak Kaosang · Built with Vite + React + TypeScript.',
    },
  },
};

export const DAILY_ROTATION_TRACKS: TrackItem[] = [
  {
    id: 'wasan-kodam',
    index: '1',
    title: 'โกดำ',
    artist: 'วสันต์17 & ไม้เมือง',
    duration: '04:09',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/5c/3b/c9/5c3bc985-f8d5-3cc2-3edc-b67e33dd4726/mzaf_1208379456259910628.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/36/f9/82/36f982ed-bb9a-ac86-c6c6-549fdb1fe376/0840410454044_Cover.jpg/300x300bb.jpg',
    spotifyUrl: 'https://open.spotify.com/artist/0ypwN0UZQiXdI34L2B3R8n',
    appleMusicUrl:
      'https://music.apple.com/th/album/%E0%B9%82%E0%B8%81%E0%B8%94%E0%B8%B3/1871469457?i=1871469459&uo=4',
  },
  {
    id: 'wasan-konla',
    index: '2',
    title: 'ก่อนลา (Kon La)',
    artist: 'วสันต์17',
    duration: '04:58',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/33/bb/07/33bb07fb-b6da-09a9-d2ac-c767ee61839a/mzaf_4808813274724783866.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/c6/c2/6a/c6c26add-a661-12c5-dce0-92d7d0e71abe/0840291271754_Cover.jpg/300x300bb.jpg',
    spotifyUrl: 'https://open.spotify.com/artist/0ypwN0UZQiXdI34L2B3R8n',
    appleMusicUrl: 'https://music.apple.com/th/album/kon-la/1871805623?i=1871805624&uo=4',
  },
  {
    id: 'wasan-kham',
    index: '3',
    title: 'คำที่เกินจะกล่าว',
    artist: 'วสันต์17',
    duration: '04:17',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/71/98/ff/7198ff32-8d8c-3b10-5559-9a438a665552/mzaf_8171633216022967677.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music221/v4/fb/36/84/fb36846b-d3c5-7298-57c6-2df8f1b7d8fb/0840410484539_Cover.jpg/300x300bb.jpg',
    spotifyUrl: 'https://open.spotify.com/artist/0ypwN0UZQiXdI34L2B3R8n',
    appleMusicUrl:
      'https://music.apple.com/th/album/%E0%B8%84%E0%B8%B3%E0%B8%97-%E0%B9%80%E0%B8%81-%E0%B8%99%E0%B8%88%E0%B8%B0%E0%B8%81%E0%B8%A5-%E0%B8%B2%E0%B8%A7/1871083467?i=1871083470&uo=4',
  },
  {
    id: 'wasan-pass-time',
    index: '4',
    title: 'ช่วยพาฉันผ่านเวลา',
    artist: 'วสันต์17',
    duration: '06:09',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview211/v4/82/cc/29/82cc2910-9e6a-e57c-6129-9cca10cea199/mzaf_3451945303874548291.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/0b/7d/f2/0b7df252-3f77-93a2-1297-3043ed7012d5/0840410421435_Cover.jpg/300x300bb.jpg',
    spotifyUrl: 'https://open.spotify.com/artist/0ypwN0UZQiXdI34L2B3R8n',
    appleMusicUrl:
      'https://music.apple.com/th/album/%E0%B8%8A-%E0%B8%A7%E0%B8%A2%E0%B8%9E%E0%B8%B2%E0%B8%89-%E0%B8%99%E0%B8%9C-%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%A7%E0%B8%A5%E0%B8%B2/1871576635?i=1871576637&uo=4',
  },
  {
    id: 'wasan-jongneepai',
    index: '5',
    title: 'จงหนีไป (Jong Nee Pai)',
    artist: 'วสันต์17',
    duration: '05:25',
    previewUrl:
      'https://audio-ssl.itunes.apple.com/itunes-assets/AudioPreview221/v4/b7/a3/18/b7a31821-909d-ec07-e777-a20a0cb742c7/mzaf_7295877770400655621.plus.aac.p.m4a',
    artworkUrl:
      'https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/9e/6b/7f/9e6b7fd1-753d-b1a8-304a-07585c08ff49/0840410431267_Cover.jpg/300x300bb.jpg',
    spotifyUrl: 'https://open.spotify.com/artist/0ypwN0UZQiXdI34L2B3R8n',
    appleMusicUrl: 'https://music.apple.com/th/album/jong-nee-pai/1871553427?i=1871553432&uo=4',
  },
];

export const EDUCATION_LIST: EducationItem[] = [
  {
    id: 'edu-up',
    institution: 'University of Phayao',
    institutionTh: 'มหาวิทยาลัยพะเยา',
    program: {
      th: 'วิทยาศาสตรบัณฑิต สาขาวิทยาการคอมพิวเตอร์',
      en: 'Bachelor of Science in Computer Science',
    },
    period: 'University of Phayao · Thailand',
    gpax: '3.05 / 4.00',
    coursework: [
      'Data Structures',
      'Database Systems',
      'Software Engineering',
      'Web Development',
    ],
    logoUrl: '/up-logo.png',
    badgeText: 'UP',
    badgeGradient: 'linear-gradient(135deg, #7c3aed 0%, #2563eb 100%)',
  },
];

export const STRENGTH_LIST: StrengthItem[] = [
  {
    id: 'str-learn',
    title: { th: 'Eager to Learn', en: 'Eager to Learn' },
    role: { th: 'เรียนรู้เทคโนโลยีใหม่อย่างต่อเนื่อง', en: 'Fast & Hands-on Learner' },
    iconKey: 'rocket',
    accentClass:
      'border-sky-400/35 bg-gradient-to-br from-sky-500/25 via-blue-600/20 to-cyan-400/10 text-sky-300 shadow-[0_0_24px_-6px_rgba(56,189,248,0.65)]',
    summary: {
      th: 'สนุกกับการเรียนรู้เครื่องมือใหม่ๆ ผ่านการสร้างโปรเจกต์ขนาดเล็กและอ่านเอกสาร Documentation อย่างละเอียด',
      en: 'Enjoys picking up new tools by building small projects and reading documentation.',
    },
  },
  {
    id: 'str-debug',
    title: { th: 'Patient Troubleshooting', en: 'Patient Troubleshooting' },
    role: { th: 'วิเคราะห์และแก้ปัญหาอย่างเป็นขั้นตอน', en: 'Systematic Debugging' },
    iconKey: 'searchCode',
    accentClass:
      'border-violet-400/35 bg-gradient-to-br from-violet-500/25 via-indigo-600/20 to-blue-400/10 text-violet-300 shadow-[0_0_24px_-6px_rgba(139,92,246,0.65)]',
    summary: {
      th: 'ไล่สาเหตุของบั๊ก อ่าน Error Logs และทดสอบการแก้ไขทีละขั้นตอนอย่างใจเย็น',
      en: 'Tracing bugs, reading error logs, and testing fixes step by step.',
    },
  },
  {
    id: 'str-team',
    title: { th: 'Team Collaboration', en: 'Team Collaboration' },
    role: { th: 'ทำงานร่วมกับทีมได้อย่างราบรื่น', en: 'Clear Communication' },
    iconKey: 'users',
    accentClass:
      'border-emerald-400/35 bg-gradient-to-br from-emerald-500/25 via-teal-600/20 to-cyan-400/10 text-emerald-300 shadow-[0_0_24px_-6px_rgba(16,185,129,0.6)]',
    summary: {
      th: 'ทำงานร่วมกับเพื่อนร่วมทีมได้ดี สื่อสารความคืบหน้าชัดเจน และเปิดรับคำแนะนำจากการ Review โค้ดเสมอ',
      en: 'Works well with teammates, communicates progress clearly, and welcomes code feedback.',
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bottle2cash',
    year: 'Project',
    label: 'AIoT + Web App',
    coverImageUrl: '/project-bottle2cash.jpg',
    title: {
      th: 'Bottle2cash – Smart Recycling & Rewards Web App',
      en: 'Bottle2cash – Smart Recycling & Rewards Web App',
    },
    subtitle: {
      th: 'เว็บแอปพลิเคชันรีไซเคิลอัจฉริยะที่เชื่อมต่อกับเครื่องสแกนขวดอัตโนมัติเพื่อสะสมแต้มและแลกรางวัล พร้อมแจ้งเตือนผ่าน LINE API',
      en: 'Full-stack smart recycling web app connected to a bottle scanning machine with redeemable reward points and LINE API notifications.',
    },
    role: { th: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    category: 'AIoT · Full-Stack',
    techStack: ['React', 'Node.js', 'PostgreSQL', 'LINE API', 'AIoT'],
    theme: 'emerald',
    repoUrl: 'https://github.com/Adisakx2548',
    overview: {
      th: 'พัฒนาเว็บแอปพลิเคชันแบบ Full-Stack ที่เชื่อมต่อกับเครื่องสแกนขวดอัจฉริยะ (Smart Bottle Scanning Machine) เพื่อให้ผู้ใช้งานสะสมแต้มและนำไปแลกของรางวัลได้อย่างสะดวกและโปร่งใส',
      en: 'Developed a full-stack web application connected with a smart bottle scanning machine to reward users with redeemable points and provide transparent tracking.',
    },
    features: [
      {
        th: 'เชื่อมต่อกับเครื่องสแกนขวดอัจฉริยะเพื่อคำนวณและมอบแต้มให้ผู้ใช้งานโดยอัตโนมัติ',
        en: 'Developed a full-stack web application connected with a smart bottle scanning machine to reward users with redeemable points.',
      },
      {
        th: 'เชื่อมต่อ LINE Messaging API เพื่อส่งการแจ้งเตือนอัตโนมัติแบบเรียลไทม์เมื่อสแกนขวดและแลกรางวัล',
        en: 'Integrated LINE Messaging API for real-time automated notifications upon bottle scanning and reward redemption.',
      },
      {
        th: 'ออกแบบโครงสร้างฐานข้อมูลเชิงสัมพันธ์บน PostgreSQL สำหรับจัดเก็บยอดแต้ม ประวัติธุรกรรม และสต็อกของรางวัล',
        en: 'Designed relational database schemas in PostgreSQL to handle user balances, transaction history, and reward inventory.',
      },
      {
        th: 'พัฒนาเว็บพอร์ทัลแบบ Responsive ให้ผู้ใช้ตรวจสอบประวัติการรีไซเคิลและกดแลกของรางวัลได้ทุกหน้าจอ',
        en: 'Built a responsive web portal allowing users to track recycling history and claim rewards.',
      },
    ],
    responsibilities: [
      {
        th: 'พัฒนาทั้งฝั่ง Frontend (React) และ Backend API (Node.js)',
        en: 'Built end-to-end Frontend (React) and Backend REST APIs (Node.js).',
      },
      {
        th: 'ออกแบบ Relational Database Schema บน PostgreSQL และเชื่อมต่อ LINE Messaging API',
        en: 'Designed PostgreSQL relational schemas and integrated LINE Messaging API.',
      },
    ],
  },
  {
    id: 'goodnight-ai',
    year: 'Mini Project',
    label: 'AI + Web App',
    coverImageUrl: '/project-goodnight.jpg',
    title: {
      th: 'GoodNight – AI-Powered Sleep Tracking Web App',
      en: 'GoodNight – AI-Powered Sleep Tracking Web App',
    },
    subtitle: {
      th: 'เว็บแอปพลิเคชันติดตามการนอนหลับพร้อมผู้ช่วย AI ที่วิเคราะห์พฤติกรรมและแนะนำแนวทางปรับปรุงคุณภาพการนอนเฉพาะบุคคล',
      en: 'AI-powered sleep tracking web app calculating sleep quality scores and delivering personalized habit recommendations.',
    },
    role: { th: 'Full-Stack Developer', en: 'Full-Stack Developer' },
    category: 'AI · Full-Stack',
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'AI Integration'],
    theme: 'indigo',
    repoUrl: 'https://github.com/Adisakx2548',
    overview: {
      th: 'สร้างเว็บแอปติดตามการนอนหลับที่ให้ผู้ใช้บันทึกตารางเวลา ระยะเวลาการนอน และไลฟ์สไตล์ประจำวัน พร้อมคำนวณคะแนนคุณภาพการนอนและวิเคราะห์ผ่าน AI',
      en: 'Built a sleep tracking web app allowing users to log daily sleep schedules, duration, and lifestyle habits to calculate personalized sleep quality scores with AI guidance.',
    },
    features: [
      {
        th: 'บันทึกตารางการนอน ระยะเวลา และพฤติกรรมประจำวัน พร้อมคำนวณคะแนนคุณภาพการนอนเฉพาะบุคคล',
        en: 'Built a sleep tracking web app allowing users to log daily sleep schedules, duration, and lifestyle habits to calculate personalized sleep quality scores.',
      },
      {
        th: 'เชื่อมต่อผู้ช่วย AI เพื่อวิเคราะห์รูปแบบการนอนที่บันทึกไว้และสร้างคำแนะนำที่นำไปปรับใช้ได้จริง',
        en: 'Integrated an AI assistant to analyze recorded sleep patterns and generate tailored, practical recommendations for improving sleep routines.',
      },
      {
        th: 'พัฒนา RESTful API สำหรับระบบ Authentication, CRUD บันทึกการนอน, ประวัติย้อนหลัง และการคำนวณคะแนนอัตโนมัติ',
        en: 'Developed RESTful API endpoints for user authentication, sleep log CRUD operations, history tracking, and automated score calculations.',
      },
      {
        th: 'ออกแบบ Dashboard ที่สะอาดและรองรับทุกหน้าจอพร้อมกราฟแสดงแนวโน้มการนอนรายสัปดาห์',
        en: 'Designed a clean, responsive dashboard with visual charts to help users monitor weekly sleep trends and track habit improvements over time.',
      },
    ],
    responsibilities: [
      {
        th: 'พัฒนาด้วย Next.js, React, TypeScript และ Node.js REST APIs',
        en: 'Developed using Next.js, React, TypeScript, and Node.js REST APIs.',
      },
      {
        th: 'เชื่อมต่อ AI Integration และออกแบบ Dashboard พร้อมกราฟวิเคราะห์ข้อมูล',
        en: 'Integrated AI analysis and designed visual weekly trend charts.',
      },
    ],
  },
];

export const CERTIFICATES: CredentialItem[] = [
  {
    id: 'fcc-javascript',
    kind: 'certificate',
    title: {
      th: 'JavaScript Developer Certification',
      en: 'JavaScript Developer Certification',
    },
    issuer: 'freeCodeCamp.org',
    issueDate: { th: '7 กุมภาพันธ์ 2026', en: 'February 7, 2026' },
    credentialId: 'javascript-v9',
    imageUrl: '/cert-javascript.png',
    accent: 'blue',
    subtitleBadge: '~300 HOURS',
    description: {
      th: 'ใบรับรองการพัฒนา JavaScript จาก freeCodeCamp.org ครอบคลุมหลักการเขียนโปรแกรมและโครงสร้างข้อมูล รวมระยะเวลาเรียนรู้ประมาณ 300 ชั่วโมง',
      en: 'Successfully completed the freeCodeCamp JavaScript Developer Certification, representing approximately 300 hours of hands-on coursework and projects.',
    },
    highlights: [
      {
        th: 'ระยะเวลาเรียนรู้และลงมือทำโปรเจกต์ประมาณ 300 ชั่วโมง',
        en: 'Approximately 300 hours of coursework and coding challenges.',
      },
      {
        th: 'รับรองโดย Quincy Larson (Executive Director, freeCodeCamp.org)',
        en: 'Certified by Quincy Larson, Executive Director at freeCodeCamp.org.',
      },
    ],
    skills: ['JavaScript', 'ES6+', 'Algorithms', 'Problem Solving'],
    verifyUrl: 'https://freecodecamp.org/certification/adisaknarakmak/javascript-v9',
  },
  {
    id: 'fcc-rwd',
    kind: 'certificate',
    title: {
      th: 'Responsive Web Design Developer Certification',
      en: 'Responsive Web Design Developer Certification',
    },
    issuer: 'freeCodeCamp.org',
    issueDate: { th: '6 มกราคม 2026', en: 'January 6, 2026' },
    credentialId: 'responsive-web-design-v9',
    imageUrl: '/cert-responsive-web-design.png',
    accent: 'blue',
    subtitleBadge: '~300 HOURS',
    description: {
      th: 'ใบรับรองการออกแบบเว็บไซต์แบบ Responsive จาก freeCodeCamp.org ครอบคลุม HTML5, CSS3 และการจัดเลย์เอาต์รองรับทุกหน้าจอ รวมระยะเวลาประมาณ 300 ชั่วโมง',
      en: 'Successfully completed the freeCodeCamp Responsive Web Design Developer Certification, representing approximately 300 hours of coursework and projects.',
    },
    highlights: [
      {
        th: 'ระยะเวลาเรียนรู้และลงมือทำโปรเจกต์ประมาณ 300 ชั่วโมง',
        en: 'Approximately 300 hours of responsive HTML & CSS projects.',
      },
      {
        th: 'รับรองโดย Quincy Larson (Executive Director, freeCodeCamp.org)',
        en: 'Certified by Quincy Larson, Executive Director at freeCodeCamp.org.',
      },
    ],
    skills: ['HTML5', 'CSS3', 'Responsive Design', 'Accessibility'],
    verifyUrl: 'https://freecodecamp.org/certification/adisaknarakmak/responsive-web-design-v9',
  },
];
export const AWARDS: CredentialItem[] = [];

export const TECH_STACK: TechStackItem[] = [
  // Frontend (from resume)
  { id: 'html', name: 'HTML5', category: 'Frontend' },
  { id: 'css', name: 'CSS3', category: 'Frontend' },
  { id: 'javascript', name: 'JavaScript', category: 'Frontend' },
  { id: 'typescript', name: 'TypeScript', category: 'Frontend' },
  { id: 'react', name: 'React.js', category: 'Frontend' },
  { id: 'nextjs', name: 'Next.js', category: 'Frontend' },
  { id: 'vite', name: 'Vite.js', category: 'Frontend' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frontend' },
  // Backend & Database (from resume)
  { id: 'nodejs', name: 'Node.js', category: 'Backend & DB' },
  { id: 'restapi', name: 'REST APIs', category: 'Backend & DB' },
  { id: 'postgresql', name: 'PostgreSQL', category: 'Backend & DB' },
  // Tools & Integrations (from resume)
  { id: 'git', name: 'Git', category: 'Tools & API' },
  { id: 'github', name: 'GitHub', category: 'Tools & API' },
  { id: 'vercel', name: 'Vercel', category: 'Tools & API' },
  { id: 'lineapi', name: 'LINE API', category: 'Tools & API' },
];
