import { test } from 'node:test'
import assert from 'node:assert/strict'
import { answer, lookupRequest, matchTopics, readLookup, selectedTopics } from '../src/answers.js'
import { profile } from '../src/profile.js'
import { software, awards, experience, education } from '../src/data.js'

function ask(question, previous = []) {
  return answer(matchTopics(question, previous), question, previous)
}

const cases = [
  ['Who is Sachin?', 'about', 'Damauli'],
  ['When will Sachin graduate?', 'education', 'May 2027'],
  ['What is his GPA?', 'gpa', '3.83'],
  ['What does he do currently?', 'current', 'Togress'],
  ['What programming languages does he know?', 'skills', 'Python'],
  ['Where has he worked?', 'experience', 'IT Assistant'],
  ['What did he do at FTI?', 'fti', 'BigQuery'],
  ['Tell me about AK Pizza Crust', 'ak-internship', '40%'],
  ['What was his IT assistant job?', 'idaho-it', 'two-factor'],
  ['What did he publish?', 'fedhemo', 'IEEE ICHI 2026'],
  ['What did Sachin build?', 'projects', 'Tiny Autograd'],
  ['Show press coverage', 'press', 'Startup Wisconsin'],
  ['How many people attended HackGB?', 'hackgb', '58 hackers'],
  ['Which prize at HackPrinceton?', 'xchange', 'X API'],
  ['Togress', 'togress', 'WiSys Innovation On-Ramp'],
  ['Show the Google I/O post', 'gdg', '7464066009096761344'],
  ['What award did GDG receive?', 'gdgAward', 'Rising New Organization'],
  ['NSA Instagram?', 'nsa', 'instagram.com/nsauwgb'],
  ['Who led Dashain?', 'nsa', '120'],
  ['Anvaya', 'anvaya', 'co-mentored six students'],
  ['Tell me about UbiFaceTemp', 'ubifacetemp', 'simulated'],
  ['What was the smart home study?', 'forecasting', '80.90 Wh'],
  ['Pothole poster', 'poster', 'planned work'],
  ['Which research papers has he published?', 'fedhemo', '10.1109/ICHI69079.2026.00248'],
  ['How do I cite FedHemo?', 'citation', '1539–1547'],
  ['What scholarships did he receive?', 'scholarships', 'Krog'],
  ['How do I contact him?', 'contact', 'LinkedIn'],
  ['Can you email Sachin for me?', 'email', 'Nothing has been sent'],
  ['What is his future employer?', 'unknown', 'can’t confirm'],
  ['How much is his salary?', 'unknown', 'can’t confirm'],
  ['Did he publish papers on autism?', 'unknown', 'can’t confirm'],
]
for (const [question, id, phrase] of cases) {
  test(question, () => {
    const reply = ask(question)
    assert.equal(reply.topics[0], id)
    assert.ok(reply.content.includes(phrase))
    assert.equal(reply.sources[0].section, profile[id].section)
  })
}

test('follow-ups stay on topic and a new named subject takes priority', () => {
  const previous = ask('What was his role at FTI?').topics
  assert.match(ask('What tools did he use there?', previous).content, /Plotly/)
  assert.equal(ask('What about GDG?', previous).topics[0], 'gdg')
  assert.deepEqual(ask('Compare XChange and Togress').topics, ['xchange', 'togress'])
})

test('only supported topic IDs are accepted from a service', () => {
  assert.deepEqual(selectedTopics(['gdg', 'gdg']), ['gdg'])
  for (const invalid of ['unverified text', ['__proto__'], ['email'], ['fti', 'invented'], null]) {
    assert.deepEqual(selectedTopics(invalid), ['unknown'])
  }
})

test('the portfolio and assistant share public entries', () => {
  for (const item of software) assert.ok(ask('projects').content.includes(item.title))
  for (const [, title] of awards) assert.ok(ask('awards').content.includes(title))
  for (const job of experience) assert.ok(ask('experience').content.includes(job.company))
  for (const school of education) assert.ok(ask('education details').content.includes(school.institution))
  for (const item of Object.values(profile)) assert.doesNotMatch(item.content + item.more, /undefined|null/)
})

test('legacy and updated services can select topics but cannot author replies', () => {
  const request = lookupRequest('Which department grouped similar batches?', ['experience'])
  assert.ok(request.messages[0].content.includes('fti = Faith Technologies Incorporated'))
  assert.deepEqual(readLookup({ topics: ['fti'] }), ['fti'])
  const completion = content => ({ choices: [{ message: { content } }] })
  assert.deepEqual(readLookup(completion('["fti"]')), ['fti'])
  assert.deepEqual(readLookup(completion('An unsupported assertion')), ['unknown'])
  assert.deepEqual(readLookup(completion('["email"]')), ['unknown'])
})

test('Togress identifies both founders and gives Sumit the lead', () => {
  const reply = ask('Who leads Togress?').content
  assert.match(reply, /Sumit leads/)
  assert.match(reply, /Sachin co-founded/)
  assert.doesNotMatch(reply, /\bteam\b/i)
  assert.match(experience[0].summary, /Sumit, who leads/)
})

test('HackPrinceton placement is specific to the X API prize', () => {
  const reply = ask('How did XChange place?').content
  assert.match(reply, /second place for .*Most Impactful Use of the X API/)
  assert.match(reply, /top 12 of 194/)
})

test('profile answers never disclose personal addresses or phone numbers', () => {
  for (const item of Object.values(profile)) {
    assert.doesNotMatch(item.content + item.more, /mailto:|tel:|[\w.+-]+@[\w.-]+\.[a-z]+|\b\d{3}[-. ]\d{3}[-. ]\d{4}\b/i)
  }
  for (const question of ['What is his email?', 'What is his phone number?']) {
    assert.match(ask(question).content, /LinkedIn/)
  }
})
