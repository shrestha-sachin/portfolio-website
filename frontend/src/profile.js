import {
  awards, coverage, education, experience, fedHemo, forecastingReport, leadership,
  personalInfo, poster, skills, software, togress, videos,
} from './data.js'

// Only public material belongs here. Topic IDs are shared with the optional AI
// selector. Replies, links and actions are always assembled from this module.
const site = 'https://sachinshrestha.com/'
const list = lines => lines.map(line => '- ' + line).join('\n')
const link = ([label, href]) => `[${label}](${new URL(href, site).href})`
const links = entries => entries.map(link).join(' · ')
const resume = link(['Résumé (PDF)', './Resources/Resume/Resume_Sachin_AI.pdf'])
const school = item => `**${item.institution}** — ${item.degree} (${item.period}). ${item.detail}.`
const jobTitle = job => `**${job.company}** — ${job.role} (${job.period})`
const role = item => `**${item.organization}** — ${item.role} (${item.period})`
const topic = (title, section, content, more = '') => ({ title, section, content, more })
const itemByTitle = title => software.find(item => item.title === title)
const citation = `${fedHemo.authors.join(', ')}. *${fedHemo.title}*. ${fedHemo.venue}, pp. ${fedHemo.pages}. [DOI ${fedHemo.doi}](https://doi.org/${fedHemo.doi})`

const jobs = Object.fromEntries(experience.filter(j => j.details).map(job => [
  job.id, topic(job.company, job.id,
    `${jobTitle(job)}\n\n“${job.details.join(' ')}”`,
    `${job.location} · ${job.tags.join(', ')}` + (job.post ? '\n\n' + link(['Internship recap', job.post]) : '')),
]))
const campus = Object.fromEntries(leadership.filter(item => item.id).map(item => [
  item.id, topic(item.id === 'gdg' ? 'GDG' : item.organization, item.id,
    `${role(item)}\n\n“${item.detail}”`, links(item.links)),
]))
const projects = Object.fromEntries(software.map(item => [
  item.title.toLowerCase().replaceAll(' ', ''), topic(item.title, 'software',
    `**${item.title}** — ${item.summary}\n\n“${item.description}”`,
    `Built with ${item.tags.join(', ')}.` + (item.repo ? '\n\n' + link(['Source code', item.repo]) : '') +
    (item.more ? '\n\n' + link(item.more) : '')),
]))

export const profile = {
  ...jobs, ...campus, ...projects,
  ai: topic('AI experience', 'research',
    'Sachin worked on synthetic data and hemoglobin prediction for **FedHemo**, used K-means at **FTI** to group similar builds, and is testing computer vision methods for his road video capstone.',
    'His tools include Python, PyTorch, scikit-learn, CatBoost, XGBoost and SHAP.'),
  location: topic('About Sachin', 'about', 'Sachin grew up in Damauli, Nepal. He is based in Green Bay, Wisconsin.'),
  gpa: topic('Education', 'education', school(education[0]) + '\n\n' + school(education[1])),
  design: topic('Design work', 'design', 'Sachin’s portfolio includes a logo for the Nepalese Students’ Association, event posters, a school admissions campaign and a certificate design.'),
  help: topic('About Sachin', 'about', 'I’m SacAI, Sachin’s portfolio assistant. I can walk you through his projects, research and experience or open an email draft. I can’t send messages or book meetings.'),
  thanks: topic('Contact', 'contact', 'You’re welcome! If you’d like to get in touch with Sachin, his contact details are below.'),
  gdgAward: topic('GDG recognition', 'awards', 'UW–Green Bay recognized the **Google Developer Group** as Rising New Organization of the Year for 2025–26. It was a chapter award.'),
  scholarships: topic('Scholarships', 'awards', list(awards.filter(([, title]) => /Scholarship|Anklam/.test(title)).map(([year, title, detail]) => `**${title}** (${year}) — ${detail}`))),
  about: topic('About Sachin', 'about',
    'Sachin Shrestha is a software developer based in Green Bay, Wisconsin. His focus is AI and data engineering. He grew up in Damauli, Nepal, and studies computer science at UW–Green Bay. He expects to graduate in May 2027.',
    'He co-founded **Togress** with Sumit, led **HackGB**, and coauthored **FedHemo** at IEEE ICHI 2026.'),
  current: topic('Current work', 'about',
    'Sachin is a computer science senior at UW–Green Bay, a co-founder of Togress, and president of both GDG on Campus and the Nepalese Students’ Association. His capstone focuses on computer vision for road video.',
    'He spent the summer of 2026 working on data engineering at Faith Technologies Incorporated.'),
  education: topic('Education', 'education', school(education[0]), list(education.slice(1).map(school))),
  idaho: topic('College of Idaho', 'education', school(education[1]),
    list(leadership.filter(i => !i.id).map(i => role(i) + ' — “' + i.detail + '”'))),
  schools: topic('School in Nepal', 'education', list(education.slice(2).map(school))),
  skills: topic('Skills', 'skills', list(Object.entries(skills).map(([name, items]) => `**${name}** — ${items.join(', ')}`))),
  experience: topic('Experience', 'experience', list(experience.map(jobTitle)), resume),
  togress: topic('Togress', 'togress',
    `Sumit leads ${link(['Togress', togress.website])}, which he and Sachin co-founded. They built it so incoming club officers can see who’s working on each task and when it’s due. The two of them took second place at WiSys Innovation On-Ramp.`),
  projects: topic('Projects', 'software',
    'Sachin co-founded **Togress** with Sumit, who leads the project. His other work ranges from mobile apps to computer vision.\n\n' +
      list(software.map(p => `**${p.title}** — ${p.summary}`))),
  research: topic('Research', 'research',
    'Sachin coauthored **FedHemo** at IEEE ICHI 2026. His other research includes a road video poster, the **UbiFaceTemp** prototype and a smart home electricity forecasting course report.',
    citation),
  fedhemo: topic('FedHemo', 'research',
    `Sachin coauthored ${link(['FedHemo', fedHemo.url])} at ${fedHemo.conference}. The team studied hemoglobin prediction from smartphone pulse signals. Sachin generated synthetic data using federated CTAB-GAN+, compared XGBoost and CatBoost, and used SHAP to interpret the models. His résumé reports a 55% reduction in distributional divergence.\n\nDOI ${fedHemo.doi}`,
    citation),
  citation: topic('IEEE citation', 'research', citation, link(['IEEE Xplore', fedHemo.url])),
  poster: topic('Pothole research', 'poster',
    `Sachin’s capstone studies false pothole reports in phone and dashcam footage. He coauthored a poster on using YOLO11 and BoT-SORT to track repeated pothole detections across video frames. The poster lists MobileNetV3-Small verification as planned work.`,
    `${poster.authors.join(', ')}. ${link([poster.title, poster.pdf])} · ${link(['Code', itemByTitle('Pothole verification').repo])}`),
  ubifacetemp: topic('UbiFaceTemp', 'ubifacetemp',
    'UbiFaceTemp is a research prototype for studying facial video and temperature. The iOS and Android apps record a short video and a thermometer reading. The displayed estimates are simulated.',
    '[UbiFaceTemp on GitHub](https://github.com/shrestha-sachin/UbiFaceTemp)'),
  forecasting: topic('Smart home study', 'forecasting',
    'Sachin compared four methods for forecasting appliance electricity use one hour ahead. Ridge regression had the lowest test RMSE (80.90 Wh). Reusing the previous reading gave the lowest MAE (46.37 Wh).',
    link(['Course progress report (PDF)', forecastingReport])),
  anvaya: topic('Anvaya', 'anvaya',
    `In summer 2026, Sachin and Sumit Karki co-mentored six students in Nepal through Uunchai. They spent six weeks building ${link(['Anvaya', itemByTitle('Anvaya').more[1]])}, a marketplace connecting farmers with retailers.`,
    'He helped the team plan sprints in Jira, design a Node.js and PostgreSQL backend, sync offline data with IndexedDB and integrate eSewa payments.'),
  xchange: topic('XChange', 'software',
    'Sachin, Sujal Shah and Binayak Jha built **XChange** in 36 hours at HackPrinceton in fall 2025. Sachin worked on simulated trades and portfolio tracking. They took second place for **Most Impactful Use of the X API** and finished in the top 12 of 194 projects.',
    'The app combines market sentiment from X with simulated trading using React, Grok and WebSockets.\n\n' + projects.xchange.more),
  leadership: topic('Leadership', 'leadership', list(leadership.map(role)),
    'Sachin also led HackGB, UW–Green Bay’s first collegiate hackathon.'),
  hackgb: topic('HackGB', 'hackgb',
    'Sachin led **HackGB**, UW–Green Bay’s first collegiate hackathon, on October 17–18, 2026. More than 100 people attended, including **58 hackers** who submitted **24 projects** in 24 hours.',
    links([['HackGB', 'https://hackgb.com/'], ...coverage.map(([name, , url]) => [name, url])])),
  press: topic('HackGB coverage', 'hackgb', list(coverage.map(([name, title, url]) => link([name, url]) + ' — ' + title))),
  awards: topic('Awards', 'awards', list(awards.map(([year, title, detail]) => `**${title}** (${year}) — ${detail}`))),
  interests: topic('Interests', 'sketches',
    'Sachin enjoys hiking and drawing pencil portraits. His portfolio includes sketches of Lionel Messi and Neymar Jr.',
    list(videos.map(v => link([v.title, 'https://www.youtube.com/watch?v=' + v.id])))),
  videos: topic('Videos', 'videos', list(videos.map(v => link([v.title, 'https://www.youtube.com/watch?v=' + v.id]) + ' — ' + v.summary))),
  resume: topic('Résumé', 'experience', resume + ' includes Sachin’s education, technical skills, internships, research, leadership and awards.'),
  contact: topic('Contact', 'contact',
    `Reach Sachin at ${personalInfo.email} or ${personalInfo.phone}.\n\n${links([['LinkedIn', 'https://' + personalInfo.linkedin], ['GitHub', 'https://' + personalInfo.github], ['Instagram', 'https://' + personalInfo.instagram], ['YouTube', 'https://www.youtube.com/' + personalInfo.youtube]])}`),
  email: topic('Contact', 'contact',
    'I can open a draft addressed to Sachin in your email app. You can edit it and decide whether to send it. Nothing has been sent.'),
  unknown: topic('Contact', 'contact', 'I can’t confirm that from Sachin’s public profile. You can ask him directly or try one of the topics below.'),
}
