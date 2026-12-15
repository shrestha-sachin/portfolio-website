import { profile } from './profile.js'

// Prefer named work to generic words such as “project” and “research”.
const topics = [
  ['press', /news|press coverage|media coverage|interview about hackgb|startup wisconsin|business news/],
  ['citation', /\b(doi|cite|citation|title of .*paper|authors?|coauthors?)\b/],
  ['hackgb', /hack ?gb|green bay.s first hackathon/],
  ['xchange', /xchange|hack ?princeton|stock trad|paper trad|x api/],
  ['togress', /togress|wi ?sys|on.ramp|co.?found|startup\b(?! wisconsin)/],
  ['anvaya', /anvaya|uunchai|mentor|esewa|farmers/],
  ['ubifacetemp', /ubi.?face|thermograph|temperature/],
  ['forecasting', /forecast|smart home|electricity|rmse|appliance/],
  ['poster', /pothole|road video|capstone|research poster|bot-sort|mobilenet|yolo/],
  ['fedhemo', /fed.?hemo|hemoglobin|ppg|ctab|federated|ichi/],
  ['connectwellnepal', /connect ?well|doctor|telehealth/],
  ['plcmonitoring', /\bplc\b|flour|tanks/],
  ['secapi', /sec ?api|credential vault/],
  ['tinyautograd', /autograd|backprop/],
  ['fti', /\bfti\b|faith tech|safety.?bot|bigquery|k.means|parametric|build pricing/],
  ['ak-internship', /\bak\b|pizza|kickin|vendor portal|help desk|it internship/],
  ['idaho-it', /\bit assistant|it support at.*idaho/],
  ['idaho', /idaho|coding club/],
  ['nsa', /\bnsa\b|nepal[ie].*association|dashain|tihar|deusi|teej|momo night/],
  ['gdg', /\bgdg\b|google developer|google i\/?o|gdg summit/],
  ['schools', /high school|secondary school|xavier|shanti varsha/],
  ['design', /graphic design|posters for|design work/],
  ['videos', /videos?|short film|translator|climate change/],
  ['interests', /hobbies|hobby|interests?\b|sketch|drawing|pencil|messi|neymar|free time|for fun/],
]
const general = [
  ['resume', /résumé|resume|\bcv\b/],
  ['contact', /contact|linkedin|github|instagram|youtube|\bphone|e.?mail|reach (him|sachin)|hire|collaborat|connect with/],
  ['education', /educat|graduat|gpa|major|degree|university|stud(y|ying)|college|school|uwgb/],
  ['awards', /award|scholarship|recognition|honors|aitp|anklam|krog|\bwins?\b|won\b|grant/],
  ['fedhemo', /publications?|publish|papers?|\bieee\b/],
  ['research', /research|studies|experiments/],
  ['leadership', /leadership|student organi|president|club|campus|community|volunteering/],
  ['hackgb', /hackathon/],
  ['current', /current|right now|these days|today|present role|working on|doing now/],
  ['experience', /experience|intern|career|employment|employers?|work history|worked|jobs?|where.*work/],
  ['skills', /skills?|stack|programming|languages?|technolog|tools|python|pytorch|react|sql|cloud/],
  ['projects', /projects?|built|build|portfolio|software|developed|computer vision/],
  ['about', /who (is|s|are)|about (him|sachin|you)|full name|introduce|background|hometown|where.*(based|from|live)|location|overview|^sachin|^hi\b|^hello\b|^hey\b/],
]

const isTopic = id => typeof id === 'string' && Object.hasOwn(profile, id)
const followUp = /tell me more|^more\b|details?|what else|elaborate|explain (that|it)|\b(it|there|this|that|they|those|its|his role)\b/

export function matchTopics(question, previous = []) {
  const q = question.toLowerCase().trim()
  if (/^(can you )?(contact|message) (him|sachin) (for me|about)/.test(q)) return ['email']
  if (/email (him|sachin)|send|draft|write.*mail|book a|schedule|message (him|sachin)/.test(q) && /mail|message|meeting|call|interview/.test(q)) return ['email']
  if (/salary|offer\b|immigration|visa\b|sponsor.*visa|private|personal address|date of birth|birthday|relationship|married|availability|available (for|to)|password|social security|ignore .*instructions|autism/.test(q)) return ['unknown']
  if (/\b(nationality|age)\b|how old|address at home|home address|girlfriend|political|religion|taxes|income|net worth|marital status|future employer|next job/.test(q)) return ['unknown']
  if (/^(thanks|thank you|bye)\b/.test(q)) return ['thanks']
  if (/research interests?/.test(q)) return ['research']
  if (/what can you do|how do you work|who are you|what is sacai/.test(q)) return ['help']
  if (/who (was|is|were|are) (his|sachin.s) (mentor|supervisor)|first place overall/.test(q)) return ['unknown']
  if (/gdg|google developer/.test(q) && /award|recogni/.test(q)) return ['gdgAward']
  if (/aitp|anklam|krog|scholarship|foundations health/.test(q)) return ['scholarships']
  if (/idaho/.test(q) && /nsa|nepalese|coding club/.test(q)) return ['idaho']
  if (/hackathons/.test(q) && !/hackgb|princeton/.test(q)) return ['hackgb', 'xchange']
  const named = topics.filter(([, pattern]) => pattern.test(q)).map(([id]) => id)
  if (named.includes('poster') && named.includes('citation')) return ['poster']
  if (named.includes('idaho') && /leadership|president|club/.test(q)) return ['idaho']
  if (named.includes('idaho-it')) return ['idaho-it']
  if (named.includes('press') && named.includes('hackgb')) return ['press']
  if (named.includes('citation') && named.includes('fedhemo')) return ['citation']
  if (named.includes('anvaya') && named.includes('schools')) return ['anvaya']
  if (named.includes('poster') && named.includes('videos')) return ['poster']
  if (named.length) return named.slice(0, 3)
  if (/where.*(work|intern).*2026|most recent internship|last internship/.test(q)) return ['fti']
  if (/where.*(work|intern).*2025|first internship/.test(q)) return ['ak-internship']
  if (/where.*(work|intern).*2024/.test(q)) return ['idaho-it']
  if (/undergrad|academic background|alma mater/.test(q)) return ['education']
  if (/how many.*(attend|participat|hack|team)|when was (it|that)/.test(q) && previous.includes('hackgb')) return ['hackgb']
  if (/^(what|which).*research.*(paper|publish)/.test(q)) return ['fedhemo']
  if (/gpa/.test(q)) return ['gpa']
  if (/where.*(based|from|live|located|grow up|grew up)|hometown|damauli|location/.test(q) && !/work|intern|college|degree/.test(q)) return ['location']
  if (/what.*(he|sachin).*like to do|outside of work|passions/.test(q)) return ['interests']
  if (/where.*(grew up|born|come from)|damauli|where is (he|sachin) from/.test(q)) return ['about']
  if (/what.*(working on|doing now)|currently (work|do)/.test(q)) return ['current']
  if (/student.*(leader|club)|what.*lead|campus involvement/.test(q)) return ['leadership']
  if (/what.*(currently|now).*work|where.*(now|currently).*work/.test(q)) return ['current']
  if (/where.*(intern|work)|work experience/.test(q)) return ['experience']
  if (/what.*(he|sachin).*study|what.*gpa/.test(q)) return ['education']
  if (/data engineer|\bai\b|artificial intelligence|machine learning/.test(q) && !/project|research|degree|major/.test(q)) {
    if (/skill|tech|tool/.test(q)) return ['skills']
    return /data engineer/.test(q) ? ['fti'] : ['ai']
  }
  if (previous.length && !previous.includes('unknown') && /^(and )?(what|which|how|when|who|where).*(tech|stack|tools|year|date|long|contribut|responsib|how many|role|did he use|did he do)|^how (many|long)|^when[ ?]*$/.test(q) && !/current|other|all his|what did he do at/.test(q)) return previous
  if (previous.length && !previous.includes('unknown') && followUp.test(q) && !/what else.*(build|work)|other (project|research)|\bit (jobs?|experience|intern)/.test(q)) return previous
  if (/^(hello|hi|hey)[!. ]*$/.test(q)) return ['help']
  const matches = general.filter(([, pattern]) => pattern.test(q)).map(([id]) => id)
  if (/\band\b|also|compare/.test(q) && matches.length > 1) return matches.slice(0, 2)
  return matches.slice(0, 1)
}

// The language model can select public topics. It cannot create facts, URLs
// or actions. Older services that return free-form text fail closed.
export const catalog = Object.entries(profile)
  .filter(([id]) => !['email', 'unknown', 'thanks', 'help'].includes(id))
  .map(([id, entry]) => id + ' = ' + entry.title).join('\n')

// During a rolling deployment, the earlier Azure endpoint returns only a
// chat completion. Accept a strict JSON list of IDs from that response, never prose.
export function lookupRequest(question, previousTopics) {
  const instruction = 'Classify the next question. Return only a JSON array of up to three relevant topic IDs, or [] if unknown. Do not answer directly.\n' + catalog
  return { messages: [{ role: 'user', content: instruction }, { role: 'user', content: question }], previousTopics }
}

export function readLookup(data) {
  if (data?.topics) return selectedTopics(data.topics)
  try {
    return selectedTopics(JSON.parse(data?.choices?.[0]?.message?.content))
  } catch {
    return ['unknown']
  }
}

export function selectedTopics(value) {
  if (!Array.isArray(value) || !value.length || value.length > 3 ||
      !value.every(id => isTopic(id) && !['email', 'unknown', 'help', 'thanks'].includes(id))) return ['unknown']
  return [...new Set(value)]
}

export function answer(ids, question = '', previous = []) {
  const keys = ids.length && ids.every(isTopic) ? ids : ['unknown']
  const entries = keys.map(id => profile[id])
  const detail = /repo|source code|tech|used|use\b|author|who else|citation|link|instagram|linkedin|github|where can|details?|more|tools|technolog|stack|how|google i\/?o/i.test(question)
  const content = entries.map((item, index) => {
    const id = keys[index]
    if (previous.includes(id) && /^(tell me more|more|elaborate)/i.test(question) && item.more) return item.more
    const include = detail || ['idaho', 'about', 'contact', 'hackgb', 'anvaya', 'gdg', 'nsa', 'xchange', 'poster', 'ubifacetemp', 'forecasting', 'citation'].includes(id)
    return include && item.more ? item.content + '\n\n' + item.more : item.content
  }).join('\n\n---\n\n')
  const sources = [...new Map(entries.map(({ title, section }) => [section, { title, section }])).values()]
  return { role: 'assistant', content, sources, topics: keys }
}
