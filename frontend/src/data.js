import street from './media/road.webp'

export const personalInfo = {
  name: 'Sachin Shrestha',
  address: 'Green Bay, WI, USA',
  email: 'sachinshrestha2635@gmail.com',
  phone: '986-268-5223',
  linkedin: 'linkedin.com/in/sachin-stha/',
  github: 'github.com/shrestha-sachin',
  facebook: 'facebook.com/sachin.stha.26',
  instagram: 'instagram.com/sachin_shrestha__',
  youtube: '@sachin-stha',
}

export const education = [
  {
    institution: 'University of Wisconsin–Green Bay',
    degree: 'B.S. Computer Science · Artificial Intelligence',
    period: '2024 – May 2027 (expected)',
    detail: 'Dean’s List, High Honors · 3.83 GPA',
    link: 'https://www.uwgb.edu/',
  },
  {
    institution: 'The College of Idaho',
    degree: 'Undergraduate coursework in Computer Science',
    period: '2023 – 2024',
    detail: 'Dean’s List, High Honors · 4.0 GPA',
    link: 'https://www.collegeofidaho.edu/',
  },
  {
    institution: 'St. Xavier’s College, Maitighar',
    degree: 'High school · Computer Science',
    period: '2020 – 2022',
    detail: 'Kathmandu, Nepal · 3.75 GPA',
    link: 'https://www.sxc.edu.np/',
  },
  {
    institution: 'Shree Shanti Varsha Boarding School',
    degree: 'Secondary education',
    period: '2014 – 2020',
    detail: 'Damauli, Nepal · 4.0 GPA',
  },
]

export const skills = {
  Languages: ['Python', 'SQL', 'JavaScript', 'Java', 'Dart', 'R', 'HTML & CSS'],
  'AI & data': [
    'PyTorch',
    'YOLO',
    'Pandas',
    'scikit-learn',
    'XGBoost',
    'CatBoost',
    'K-means',
    'CTAB-GAN+',
    'SHAP',
    'Grok API',
    'BigQuery',
    'PostgreSQL',
    'Vertex AI',
    'Azure OpenAI',
  ],
  Applications: ['React', 'Flask', 'Node.js', 'Flutter', 'Angular', 'Streamlit', 'Tailwind CSS'],
  'Cloud & tools': ['Google Cloud', 'Docker', 'Git', 'Firebase', 'Boomi', 'Figma', 'Jira'],
}

export const togress = {
  id: 'togress',
  role: 'Co-founder',
  company: 'Togress',
  location: 'Green Bay, WI',
  period: 'Present',
  summary:
    'I co-founded Togress to help student organizations keep track of who owns each task, when it’s due and what the next group of officers needs to know.',
  recognition: 'Our team won 2nd place at WiSys Innovation On-Ramp.',
  website: 'https://togress.com/',
}

export const experience = [
  togress,
  {
    role: 'Data Engineering Intern',
    company: 'Faith Technologies Incorporated',
    location: 'Appleton, WI',
    period: 'Jun – Aug 2026',
    summary:
      'On FTI’s Data & Analytics team, I worked on data quality, cost estimation and a safety assistant.',
    details: [
      'Built BigQuery transformations with three checks for duplicate keys, lost records and records without a matching parent.',
      'Tuned K-means models in Python with pandas and scikit-learn to group similar builds for pricing, labor and capacity estimates.',
      'Moved SafetyBot from a Jupyter notebook to a React and Flask app with a BigQuery backend and interactive Plotly charts.',
    ],
    tags: ['BigQuery', 'SQL', 'Python', 'Google Cloud', 'React', 'Flask'],
    post: 'https://www.linkedin.com/posts/sachin-stha_dataengineering-internship-fti-activity-7494535819559337984-UOZ-',
  },
  {
    role: 'IT Intern',
    company: 'Alive & Kickin’ Pizza Crust',
    location: 'Green Bay, WI',
    period: 'Jan – Aug 2025',
    summary: 'I worked with plant teams and vendors on ingredient tracking and help desk automation.',
    details: [
      'Redesigned vendor portals to display live bulk ingredient inventory and reduce manual data entry.',
      'Automated email parsing, ticket creation and suggested replies for the IT help desk, cutting manual work by 40%.',
      'Troubleshot applications and equipment across multiple production sites.',
    ],
    tags: ['Python', 'React', 'Flask', 'Plotly', 'Automation'],
  },
  {
    role: 'IT Assistant',
    company: 'The College of Idaho',
    location: 'Caldwell, ID',
    period: 'Jan – May 2024',
    summary: 'I helped students and faculty access campus systems and supported the IT security team.',
    details: [
      'Helped improve endpoint security and email spam filtering for more than 500 users.',
      'Configured two-factor authentication and resolved account, login and application access issues.',
    ],
    tags: ['Technical support', 'Email security', 'MFA'],
  },
]

const gh = 'https://github.com/shrestha-sachin/'
const images = './Resources/Images/Projects/'
const preview = (file) => './Resources/Images/Previews/' + file + '.webp'
export const fedHemo = {
  id: 'fedhemo',
  title:
    'FedHemo: A Federated CTAB-GAN+ Framework for Privacy-Preserving Non-Invasive Hemoglobin Prediction using Smartphone-based PPG Signals',
  authors: [
    'Nafi Us Sabbir Sabith',
    'Nathaniel Parise',
    'Sachin Shrestha',
    'Tasnia Zaman',
    'Iysa Iqbal',
    'Anushka Kolli',
    'Masud Rabbani',
    'Sheikh Iqbal Ahamed',
  ],
  conference: 'IEEE ICHI 2026',
  year: '2026',
  venue: '2026 IEEE 14th International Conference on Healthcare Informatics (ICHI)',
  pages: '1539–1547',
  doi: '10.1109/ICHI69079.2026.00248',
  url: 'https://ieeexplore.ieee.org/document/11635057',
  summary:
    'Can a smartphone estimate hemoglobin levels from a fingertip pulse signal? We developed FedHemo to generate synthetic training data for underrepresented patient groups while keeping original records at each site.',
}

export const publications = [fedHemo]

export const poster = {
  title: 'Enhancing Pothole Detection Accuracy Using Road Video Analysis',
  authors: ['Sachin Shrestha', 'Iftekhar Anam', 'Nafi Us Sabbir Sabith'],
  pdf: './Resources/Research/Pothole-Detection-Poster.pdf',
  preview: preview('pothole-poster'),
}

export const forecastingReport = './Resources/Research/Smart_Home_Forecasting_Progress_Report.pdf'

export const software = [
  {
    title: 'Pothole verification',
    category: 'Computer vision',
    image: street,
    style: 'road',
    alt: 'Illustration of a pothole on a paved road',
    summary: 'Checking smartphone and dashcam footage for false pothole reports.',
    description:
      'A single pothole can appear in dozens of frames. My capstone groups detections into road events, then checks each one against lookalikes such as shadows, pavement repairs and manhole covers. I compare the results on local Green Bay footage and public road datasets.',
    tags: ['YOLO', 'BoT-SORT', 'MobileNetV3', 'Python'],
    repo: gh + 'pothole-verification',
    more: ['View poster (PDF)', poster.pdf],
  },
  {
    title: 'XChange',
    category: 'Full stack · HackPrinceton',
    image: preview('xchange'),
    style: 'trading',
    alt: 'Dark trading dashboard showing price history and market activity',
    summary: 'A paper trading app that puts market chatter next to price charts.',
    description:
      'In 36 hours at HackPrinceton, my teammates and I built a prototype that pairs sentiment from posts on X with simulated trading. I worked on portfolio tracking and order execution. We placed second for Most Impactful Use of the X API and finished in the top 12 of 194 projects.',
    tags: ['React', 'WebSockets', 'Grok', 'X API'],
    repo: gh + 'Xchange',
    more: [
      'Devpost',
      'https://devpost.com/software/xchange-where-market-chatter-becomes-market-insight',
    ],
  },
  {
    title: 'Connect Well Nepal',
    category: 'Mobile · Web',
    image: preview('connect_well_nepal'),
    style: 'nepal',
    alt: 'Two views of the Connect Well Nepal doctor directory and booking flow',
    summary: 'A telehealth prototype for finding and booking care in Nepal.',
    description:
      'Patients need a way to find a provider and arrange a visit from their phone or computer. I built authentication, profiles and appointment booking screens with shared Flutter components for Android and the web.',
    tags: ['Flutter', 'Dart', 'Firebase', 'Material Design'],
    repo: 'https://github.com/Connect-Well-Nepal/connect-well-nepal',
  },
  {
    title: 'FedHemo',
    more: ['Read the paper', fedHemo.url],
    category: 'Machine learning',
    image: preview('fedhemo'),
    alt: 'FedHemo federated learning concept illustration',
    summary: 'Predicting hemoglobin levels with synthetic clinical data.',
    description:
      'I used a federated CTAB-GAN+ pipeline to create synthetic records without pooling the original patient data. I compared XGBoost and CatBoost and used SHAP to visualize how each feature influenced predictions.',
    tags: ['Python', 'CTAB-GAN+', 'XGBoost', 'CatBoost', 'SHAP'],
  },
  {
    title: 'PLC monitoring',
    category: 'Industrial software',
    image: preview('plc-monitoring-system'),
    alt: 'Illustration of a dashboard for monitoring industrial tank levels',
    summary: 'Tracking flour and oil inventory across production lines.',
    description:
      'I built a Flask dashboard that collects readings from ControlLogix and SLC500 controllers. A multithreaded backend lets operators follow several tanks at once and compare current readings with historical data.',
    tags: ['Python', 'Flask', 'JavaScript', 'pylogix', 'pycomm3'],
    repo: gh + 'plc',
  },
  {
    title: 'SecAPI',
    category: 'Developer tools',
    image: preview('secapi'),
    alt: 'Illustration of a digital lock and terminal',
    summary: 'A command-line vault for managing local API keys.',
    description:
      'I built a Python CLI that stores keys in an encrypted local vault. The project explores how developers can manage credentials from the terminal and use natural language to navigate common vault actions.',
    tags: ['Python', 'AES', 'Azure OpenAI'],
    repo: gh + 'SecAPI',
    more: ['Video demo', 'https://www.youtube.com/watch?v=2Up_qoX97FA'],
  },
  {
    title: 'Tiny Autograd',
    category: 'Deep learning',
    style: 'autograd',
    summary: 'A look inside backpropagation, one derivative at a time.',
    description:
      'I implemented reverse-mode automatic differentiation from scratch in Python. The engine records operations as a graph and traverses it backward, adding gradient contributions when an input is used more than once.',
    tags: ['Python', 'Backpropagation', 'Calculus'],
  },
]

export const graphics = [
  ['NSA logo', 'Brand identity', 'project-1.png'],
  ['Dashain celebration', 'Event poster', 'project-2.png'],
  ['Admissions campaign', 'School poster', 'poster-3.png'],
  ['Dashain 2023', 'Festival poster', 'project-4.png'],
  ['Certificate of appreciation', 'Print design', 'certificate-1.png'],
].map(([title, category, file]) => ({
  title,
  category,
  image: images + 'Graphics/' + file,
  preview: preview(file === 'project-4.png' ? 'project-4-cover' : file.split('.')[0]),
}))

export const sketches = [
  'Portrait in light and shadow',
  'In bloom',
  'Portrait in a topi',
  'Lionel Messi',
  'Cristiano Ronaldo',
].map((title, i) => ({
  title,
  category: 'Pencil drawing',
  preview: preview('art-' + (i + 1)),
  image: images + 'Arts/art-' + (i + 1) + (i < 3 ? '.jpg' : '.png'),
}))

export const videos = [
  {
    title: 'Language translator',
    category: 'Project demo · 2023',
    id: 'Ezjd3myC9ZA',
    summary: 'A Python tool for translation, language detection and saved history.',
    repo: gh + 'Language-Translator',
  },
  {
    title: 'Climate change',
    category: 'Short film · 2023',
    id: '59qX-nbr_sg',
    summary: 'How a changing climate affects Nepal’s landscape and its people.',
  },
  {
    title: 'I-FIT Challenge',
    category: 'Pitch · 2022',
    id: 'Ho4NSggbu6E',
    summary:
      'Our proposal for a children’s bank in Nepal, presented at Iowa State University’s I-FIT Challenge.',
  },
]

export const coverage = [
  [
    'The Business News',
    'My interview on organizing UW–Green Bay’s first hackathon',
    'https://thebusinessnews.com/northeast/first-annual-hackgb-hackathon-held-at-uwgb-it-was-a-success/',
  ],
  [
    'Startup Wisconsin',
    'Meet the winning teams and explore their projects',
    'https://www.startupwi.org/blog/hackgb-2026-recap',
  ],
]

export const leadership = [
  {
    role: 'Founder & President',
    organization: 'GDG on Campus · UW–Green Bay',
    period: 'Nov 2025 – Present',
    detail:
      'I founded our Google Developer Groups chapter and lead workshops on software, AI and cloud computing. I represented the chapter at Google I/O and the North America GDG Summit.',
    link: 'https://gdg.uwgb.edu/',
  },
  {
    role: 'President',
    organization: 'Nepalese Students’ Association · UW–Green Bay',
    period: '2026 – Present',
    detail:
      'I helped bring more than 120 guests together for Dashain. Our team also organized Tihar, Deusi Bhailo, Momo Night, Teej and a flood relief fundraiser.',
    link: 'https://www.linkedin.com/company/nsa-uwgb/',
  },
  {
    role: 'Project Co-Mentor',
    organization: 'Uunchai · Anvaya',
    period: 'Summer 2026',
    detail:
      'I co-mentored six high school students in Nepal over six weeks. Together we built Anvaya, a marketplace prototype connecting farmers with retailers, with offline sync and eSewa payments.',
    link: 'https://uunchai.org/',
  },
  {
    role: 'Vice President',
    organization: 'Coding Club · The College of Idaho',
    period: 'Dec 2023 – May 2024',
    detail:
      'I organized coding nights, a coding treasure hunt and workshops on web development and résumés.',
  },
  {
    role: 'Founder & Vice President',
    organization: 'Nepalese Students’ Association · The College of Idaho',
    period: 'Oct 2023 – May 2024',
    detail:
      'I helped start the association, designed posters and organized Dashain, Tihar and Nowruz celebrations.',
  },
]

export const awards = [
  ['2026', 'WiSys Innovation On-Ramp', '2nd place · Togress'],
  ['2026–27', 'Carl E. Krog Memorial Scholarship', 'Academic achievement'],
  ['2026–27', 'Foundations Health & Wholeness Scholarship', 'Academic achievement'],
  ['2026', 'Sherry Anklam Memorial Award', 'NEW AITP · $1,000 grant'],
  ['2025–26', 'Rising Student Organization of the Year', 'GDG on Campus · UW–Green Bay'],
  ['2025', 'HackPrinceton · XChange', '2nd place · Most Impactful Use of the X API'],
  ['2024', 'Campus Service Award', 'The College of Idaho · IT support'],
  ['2022', 'I-FIT Challenge', 'Iowa State University · $500 grant'],
  ['2021', 'National Young Scientists’ Summit', '1st runner-up · Environmental Science'],
  ['Academic', 'Dean’s List · High Honors', 'UW–Green Bay and The College of Idaho'],
  ['School', 'Dr. Prakash Dev Award & Laxmi Award', 'Academic excellence · Secondary education'],
]
