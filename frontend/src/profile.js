import {
  personalInfo, education, skills, experience, publications, poster, forecastingReport,
  software, leadership, hackGB, coverage, awards, graphics, sketches, videos,
} from './data.js'

// Public facts only. Entries refer to the same data used by the site.
export const profile = {
  about: { name: personalInfo.name, location: personalInfo.address, hometown: 'Damauli, Nepal', interests: ['hiking', 'pencil portraiture'] },
  education, skills, experience, software, leadership, awards, coverage,
  research: { publications },
  poster: { ...poster, method: 'YOLO11 and BoT-SORT for tracking repeated detections. Same project as Pothole verification. Sachin individually completed the final capstone report evaluating MobileNetV3-Small and a Vision Transformer. The three authors are credited on the poster.' },
  forecasting: { report: forecastingReport, type: 'Course final report', title: 'Smart Home Electricity Consumption Forecasting Using Machine Learning', target: 'A single appliance electricity consumption reading one hour ahead, not total hourly use', bestRMSE: 'Tuned Ridge Regression, 79.71 Wh under normal sensor conditions', bestMAE: 'Ridge Regression using historical electricity readings only, 41.48 Wh under normal sensor conditions', baselineImprovement: '10.5% lower test MAE than persistence baseline', dashboards: 'Gradio and Plotly interactive dashboard and offline HTML dashboard; historical predictions only' },
  ubifacetemp: { project: 'UbiFaceTemp', study: 'Paired facial video and thermometer readings on Android and iOS. Simulated estimates.', repo: 'https://github.com/shrestha-sachin/UbiFaceTemp' },
  hackgb: { role: hackGB, dates: 'October 17–18, 2026', durationHours: 24, hackers: 58, projects: 24, totalAttendance: '100+' },
  design: graphics, sketches, videos,
  contact: { linkedin: personalInfo.linkedin, github: personalInfo.github, instagram: personalInfo.instagram },
}
