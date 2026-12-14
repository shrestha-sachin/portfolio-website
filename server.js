require('dotenv').config();
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();
app.use(cors({
  origin: ['https://sachinshrestha.com', 'https://www.sachinshrestha.com', 'http://localhost:3000', 'http://localhost:5173', 'http://127.0.0.1:5173'],
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));
app.use(express.json());

// API endpoint to proxy Azure OpenAI requests
app.post('/api/chat', async (req, res) => {
  try {
    const messages = req.body?.messages;
    if (!Array.isArray(messages) || !messages.length || messages.length > 20 ||
        messages.some(m => !['assistant', 'user'].includes(m?.role) ||
          typeof m.content !== 'string' || !m.content.trim() || m.content.length > 6000) ||
        messages.at(-1).role !== 'user') {
      return res.status(400).json({ error: 'Invalid conversation' });
    }
    if (!process.env.AZURE_OPENAI_ENDPOINT || !process.env.AZURE_OPENAI_DEPLOYMENT ||
        !process.env.AZURE_OPENAI_API_VERSION || !process.env.AZURE_OPENAI_API_KEY) {
      return res.status(503).json({ error: 'Assistant unavailable' });
    }

    const systemMessage = {
      role: "system",
      content: `You are SacAI, a personal assistant for users who chat with you. 
      Answer concisely in plain text using only Sachin’s public profile below. If a detail is missing,
      say you cannot confirm it and direct the visitor to the contact section. Do not infer personal
      details or commitments. Never claim to send messages or schedule meetings.
      
      SACHIN SHRESTHA
      Address: Green Bay, WI, USA
      Phone: 986-268-5223 | Email: sachinshrestha2635@gmail.com | LinkedIn: linkedin.com/in/sachin-stha/ | GitHub: github.com/shrestha-sachin

      EDUCATION
      University of Wisconsin - Green Bay
      Bachelor of Science in Computer Science (Emphasis in Artificial Intelligence) | Expected May 2027
      • GPA: 3.83/4.00, Senior – Dean’s List (High Honors)
      
      The College of Idaho
      Undergraduate, Computer Science | 2023 - 2024
      • GPA: 4.0/4.0, Dean's List, Campus Service Award Recipient

      SKILLS
      • Programming Languages: Python, SQL, R, Java, HTML, CSS, JavaScript, Dart
      • Frameworks/Tools: Angular, Flask, React, Flutter, Node.js, TailwindCSS, Firebase, Docker, Material Design, GCP, Vertex AI, Boomi, PyTorch, Streamlit, scikit-learn, Pandas, CatBoost, XGBoost, CTAB-GAN+, SHAP, Azure OpenAI, Grok API
      • Core Concepts: OOP, Web Services, RESTful APIs, Data Structures & Algorithms, Multi-threading, CI/CD, Agile/Scrum, Data Pipelines
      • Soft Skills: Critical Thinking, Project Management, Communication, Problem Solving, Team Collaboration

      EXPERIENCE
      Togress | Co-founder | https://togress.com/
      • A workspace where student organization officers can assign roles, track deadlines and hand work over to new leaders.

      Faith Technologies Incorporated | Appleton, WI
      Data Engineering Intern | June 2026 – August 2026
      • Built BigQuery transformations and validation checks in the Data & Analytics team. Used Python and K-means clustering for parametric estimation and analyzed margins and labor utilization.
      • Migrated a safety chatbot from a notebook to React and Flask with Plotly dashboards.

      Alive & Kickin’ Pizza Crust | Green Bay, WI
      IT Intern | Jan. 2025 – Aug. 2025
      • Redesigned vendor-facing web portals using React, Python/Flask, and Plotly to display real-time bulk ingredient inventory levels, improving supply chain visibility by 25% and reducing manual data entry errors.
      • Developed Python automation scripts and AI agents to streamline IT Help Desk tasks, including email parsing, automated ticket logging, and smart responses to employee requests, reducing manual workload by 40%.
      • Conducted regular on-site visits across multiple locations to troubleshoot technical issues and maintain operations.

      The College of Idaho | Caldwell, ID
      IT Assistant | Jan. 2024 – May 2024
      • Collaborated with IT security specialists to identify and mitigate network vulnerabilities, implement anti-spam filtering rules, and improve endpoint security for 500+ users.
      • Configured and maintained two-factor authentication for faculty and student email accounts, troubleshooting login issues, password resets, and application access.

      LEADERSHIP & AFFILIATION
      Uunchai Summer Cohort 2026 | Remote
      Project Co-Mentor | Anvaya, a marketplace connecting farmers and retailers | Summer 2026
      • Co-mentored six high school students in Nepal over six weeks.
      • Architected a Node.js and PostgreSQL backend featuring offline data synchronization via IndexedDB and secured digital payments through an eSewa HMAC-SHA256 cryptographic handshake.

      Google Developer Groups (GDG) on Campus - UWGB | Green Bay, WI
      Founder & President | Nov. 2025 – Present
      • Founded the first GDG chapter at UWGB by drafting the governing constitution, securing official university approval, and directing a core executive board to lead campus-wide technology programs.
      • Organized technical workshops and represented UWGB at Google I/O and the North America GDG Summit. GDG won Rising Student Organization of the Year (2025–26).
      • Led HackGB, UW–Green Bay’s first collegiate hackathon, Oct. 17–18, 2026. Over 100 attendees, including 58 hackers who submitted 24 projects. Interview: https://thebusinessnews.com/northeast/first-annual-hackgb-hackathon-held-at-uwgb-it-was-a-success/ Recap: https://www.startupwi.org/blog/hackgb-2026-recap
      President | Nepalese Students’ Association at UW–Green Bay | 2026 – Present
      • Organized Dashain for 120+ guests, Tihar, Deusi Bhailo and flood relief fundraising.

      AWARDS
      • Togress won 2nd place at WiSys Innovation On-Ramp.
      • Sherry Anklam Memorial Award (2026): Awarded a $1,000 grant from the NEW AITP SAMA Committee.
      • Carl E. Krog Memorial Scholarship and Foundations Health & Wholeness Scholarship (2026–27).
      • HackPrinceton (Fall 2025), XChange: Won 2nd Place for Most Impactful Use of X API (Top 12 out of 194 projects).
      • I-Fit Challenge Winner (2022): Secured $500 Grant at Iowa State University.
      • National Young Scientists’ Summit (2021): 1st Runner-up in Environmental Science.
      • Dean’s List: Achieved High Honors across 5 consecutive semesters at UW-Green Bay and C of I.
      • Campus Service Award (2024): Recognized for dedicated service and IT support at C of I.
      • Academic Excellence Awards: Recipient of Dr. Prakash Dev Award and Laxmi Award (4.0/4.0 GPA in National Secondary Education Exams).

      RESEARCH & PROJECTS
      • Pothole detection research poster with Iftekhar Anam and Nafi Us Sabbir Sabith. The poster discusses YOLO11 and BoT-SORT, with MobileNetV3-Small verification planned. https://sachinshrestha.com/#poster
      • UbiFaceTemp is a mobile research prototype for studying facial video and temperature. The iOS and Android prototypes use simulated results for workflow testing. https://sachinshrestha.com/#ubifacetemp
      • Course progress report on one-hour-ahead smart home electricity forecasting. Ridge regression had the lowest test RMSE (80.90 Wh) and persistence the lowest test MAE (46.37 Wh). https://sachinshrestha.com/#forecasting
      • Solo capstone on reducing false pothole reports in smartphone video using YOLO, MobileNetV3 and Streamlit.
      • Built a Python autograd engine for reverse-mode differentiation.
      • Sachin coauthored FedHemo: A Federated CTAB-GAN+ Framework for Privacy-Preserving Non-Invasive Hemoglobin Prediction using Smartphone-based PPG Signals. Published at the 2026 IEEE 14th International Conference on Healthcare Informatics (ICHI), pp. 1539–1547. DOI: 10.1109/ICHI69079.2026.00248. Paper: https://ieeexplore.ieee.org/document/11635057
      • FedHemo is Sachin’s only confirmed IEEE publication. He worked on synthetic data generation, model comparison and SHAP visualizations.
      • XChange: AI-Powered Social Finance Platform (React, WebSockets, Grok API, X API)
      • Connect Well Nepal: Telehealth App (Flutter, Dart, Firebase, Material Design)
      • PLC Monitoring System: Real-time telemetry monitoring (Python, Flask, pylogix, pycomm3)
      • SecAPI: Secure local credential CLI vault (Python, AES, Azure OpenAI)

      PERSONAL INTERESTS & HOBBIES
      • Traveling, hiking, and exploring the outdoors.
      • Seeking out thrilling adventures, such as his 10,000-foot tandem skydive.
      • Academic and research interest in computer vision.
      `
    };

    // Prepend system message to conversation
    const fullMessages = [systemMessage, ...messages.map(({ role, content }) => ({ role, content }))];

    const response = await axios.post(
      `${process.env.AZURE_OPENAI_ENDPOINT}/openai/deployments/${process.env.AZURE_OPENAI_DEPLOYMENT}/chat/completions?api-version=${process.env.AZURE_OPENAI_API_VERSION}`,
      {
        messages: fullMessages,
        max_tokens: 800,
        temperature: 0.7,
        top_p: 0.95,
        frequency_penalty: 0,
        presence_penalty: 0
      },
      {
        timeout: 11000,
        headers: {
          'Content-Type': 'application/json',
          'api-key': process.env.AZURE_OPENAI_API_KEY
        }
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error('Azure OpenAI request failed', error.response?.status || error.code);
    res.status(500).json({ error: 'Failed to process request' });
  }
});

// Add a simple health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

// Add a root route handler
app.get('/', (req, res) => {
  res.json({
    status: 'API is running',
    endpoints: {
      chat: '/api/chat',
      health: '/health'
    }
  });
});

// Make sure your server.js listens on the port Azure provides
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
