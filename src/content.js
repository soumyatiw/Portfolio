// Everything the site says lives here. Edit this file to update the page.
import briefitImg from './images/briefit.webp'
import querlyImg from './images/querly.webp'
import medsiImg from './images/medsi.webp'
import rentleeImg from './images/rentlee.webp'
import metubeImg from './images/metube.webp'
import capstoneImg from './images/capstone.webp'

export const links = {
  resume: '/assets/Resume_Soumya_Tiwari.pdf',
  github: 'https://github.com/soumyatiw',
  linkedin: 'https://www.linkedin.com/in/soumya-tiwari-766430323',
  email: 'soumyatiwari2005@gmail.com',
}

export const experience = [
  {
    role: 'Student Research Consultant',
    place: 'WorldQuant',
    when: 'Current',
    points: [
      'Research quantitative trading signals, known as alphas, on the WorldQuant BRAIN platform.',
      'Turn market ideas into testable expressions and simulate them on historical data.',
      'Check each signal for quality and for overlap with existing ones before submitting it.',
    ],
  },
  {
    role: 'AI Systems Development Intern',
    place: 'Sansoftech Services Pvt. Ltd. & IGDTUW, remote',
    when: 'June to July 2026',
    points: [
      'Built applications with large language models and retrieval-augmented generation.',
      'Engineered retrieval pipelines with embeddings, vector databases and semantic search.',
      'Designed AI agents that call external APIs and reason through multi-step tasks.',
    ],
  },
]

export const education = [
  { when: '2024 to 2028', what: 'B.Tech, Computer Science and AI', where: 'Newton School of Technology, Rishihood University', score: '9.15 CGPA' },
  { when: '2022 to 2023', what: 'Class XII', where: 'Holy Child Academy', score: '86.6%' },
  { when: '2020 to 2021', what: 'Class X', where: 'Holy Child Academy', score: '91.8%' },
]

export const featured = [
  {
    id: 'briefit',
    title: 'BriefIt',
    when: 'July 2026',
    image: briefitImg,
    alt: 'BriefIt home page with the headline News from every angle, distilled for you',
    summary: 'A news platform that gathers articles, groups the ones covering the same event, and writes one short summary of each story.',
    points: [
      'Summaries in English, Hindi, Tamil and Telugu, with sentiment analysis.',
      'Finds duplicates and related stories using embeddings and DBSCAN clustering.',
      'Runs Llama 3.1 8B through Groq, with pgvector for semantic search.',
    ],
    stack: 'Python, FastAPI, React, LangGraph, PostgreSQL, pgvector, FastEmbed',
    demo: 'https://briefit-ai.vercel.app/',
    code: 'https://github.com/soumyatiw/BriefIt',
  },
  {
    id: 'querly',
    title: 'Querly',
    when: 'February 2026',
    image: querlyImg,
    alt: 'Querly home page with the line Your AI Powered Email Assistant',
    summary: 'An email assistant that sorts a Gmail inbox and drafts replies in your own tone, using documents you upload as its reference.',
    points: [
      'Answers from uploaded PDFs through a retrieval pipeline built on Sentence-Transformers.',
      'Uses Gemini to categorise mail and draft replies that follow custom business rules.',
      'Signs in with Google OAuth and processes email asynchronously.',
    ],
    stack: 'Next.js, FastAPI, Python, Gmail API, Google Gemini, PyMuPDF',
    demo: 'https://querly-soumya.vercel.app/',
    code: 'https://github.com/soumyatiw/Querly',
  },
]

export const earlier = [
  { title: 'Medsi', image: medsiImg, link: 'https://medsi-soumya.vercel.app/', text: 'Appointments, prescriptions and patient records for doctors and patients.' },
  { title: 'Rentlee', image: rentleeImg, link: 'https://rentlee-soumya.vercel.app/', text: 'Rental listings with filters, search and a map view.' },
  { title: 'MeTube', image: metubeImg, link: 'https://soumyatiw.github.io/MEtube/', text: 'A video platform layout in plain HTML and CSS.' },
  { title: 'Capstone', image: capstoneImg, link: 'https://soumyatiw.github.io/Capstone/', text: 'A responsive steampunk artist site in HTML and CSS.' },
]

// `icon` is a file name in src/images/skills.
export const skills = [
  {
    group: 'AI and machine learning',
    items: [
      { name: 'PyTorch', icon: 'pytorch' },
      { name: 'TensorFlow', icon: 'tensorflow' },
      { name: 'Scikit-learn', icon: 'scikitlearn' },
      { name: 'Transformers', icon: 'transformers' },
      { name: 'RAG', icon: 'rag' },
      { name: 'NLP', icon: 'nlp' },
      { name: 'LangChain', icon: 'langchain' },
      { name: 'LangGraph', icon: 'langgraph' },
    ],
  },
  {
    group: 'Languages',
    items: [
      { name: 'Python', icon: 'python' },
      { name: 'C++', icon: 'cplusplus' },
      { name: 'SQL', icon: 'sql' },
      { name: 'JavaScript', icon: 'javascript' },
      { name: 'TypeScript', icon: 'typescript' },
    ],
  },
  {
    group: 'Development',
    items: [
      { name: 'FastAPI', icon: 'fastapi' },
      { name: 'React', icon: 'react' },
      { name: 'Next.js', icon: 'nextjs' },
    ],
  },
  {
    group: 'Data and statistics',
    items: [
      { name: 'NumPy', icon: 'numpy' },
      { name: 'Pandas', icon: 'pandas' },
      { name: 'Matplotlib', icon: 'matplotlib' },
      { name: 'Seaborn', icon: 'seaborn' },
      { name: 'Tableau', icon: 'tableau' },
      { name: 'Power BI', icon: 'powerbi' },
    ],
  },
]

export const profiles = [
  { name: 'LeetCode', text: '170+ problems solved, 1450+ rating', link: 'https://leetcode.com/u/soumyatiw/' },
  { name: 'Codeforces', text: '270+ problems solved, 1000+ rating', link: 'https://codeforces.com/profile/soumyatiw' },
  { name: 'CodeChef', text: '2 stars, 1400+ rating', link: 'https://www.codechef.com/users/soum_tiw' },
  { name: 'Kaggle', text: 'Datasets, competitions and notebooks', link: 'https://www.kaggle.com/soumyatiw' },
]
