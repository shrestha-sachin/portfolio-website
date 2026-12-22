import { test } from 'node:test'
import assert from 'node:assert/strict'
import { prompt, parseReply } from '../src/answers.js'
import { profile } from '../src/profile.js'
import { experience, software, publications, awards, leadership } from '../src/data.js'

test('assistant uses published portfolio entries directly', () => {
  for (const item of [experience, software, publications, awards, leadership])
    assert.ok(JSON.stringify(profile).includes(JSON.stringify(item)))
  const facts = prompt([])[0].content
  for (const fact of ['Togress', 'Sumit', 'FedHemo', 'HackGB', 'May 2027', 'Anvaya', 'UbiFaceTemp'])
    assert.ok(facts.includes(fact))
  assert.doesNotMatch(facts, /mailto:|tel:|@gmail|@uwgb/)
})

test('recent turns retain context without including form metadata', () => {
  const messages = Array.from({length: 10}, (_, i) => ({role: 'user', content: String(i), draft: 'private'}))
  const context = prompt(messages)
  assert.equal(context.length, 8)
  assert.deepEqual(context.at(-1), {role:'user',content:'9'})
  assert.equal(context[1].content, '3')
})

test('model prose survives unchanged and only supported section names are linked', () => {
  for (const answer of ['First answer', '**Different** wording']) {
    const reply = parseReply(JSON.stringify({answer, section:'research', suggestions:['How?', 'When?', 'Where?']}))
    assert.equal(reply.choices[0].message.content, answer)
    assert.equal(reply.section,'research')
    assert.equal(reply.suggestions.length,2)
  }
  assert.equal(parseReply('{"answer":"ok","section":"__proto__"}').section,null)
})

test('model cannot supply an email payload or trigger sending', () => {
  const reply = parseReply('{"answer":"Review","compose":true,"send":true,"to":"other@example.com"}')
  assert.equal(reply.compose,true)
  assert.equal(reply.send,undefined)
  assert.equal(reply.to,undefined)
})

test('invalid or private responses are rejected', () => {
  for(const raw of ['', '{}', 'bad@example.com','123-555-0123','{"answer":"ok","suggestions":["person@example.net"]}'])
    assert.throws(() => parseReply(raw))
})

test('final forecasting report supplies the updated research metrics', () => {
  assert.match(profile.forecasting.report, /Smart_Home_Electricity_Forecast_Final_Report\.pdf$/)
  assert.equal(profile.forecasting.type, 'Course final report')
  assert.match(profile.forecasting.bestMAE, /historical electricity readings only, 41\.48 Wh/)
  assert.match(profile.forecasting.bestRMSE, /Tuned Ridge Regression, 79\.71 Wh/)
  assert.match(profile.forecasting.target, /one hour ahead, not total hourly use/)
})
