// Keep phrase keys as answers so that changing the UI language never changes a score.
class SpokenPractice {
 constructor(group, retry = null) {
  const pool = [...spokenIndex.keys()].filter(key => spokenIndex.get(key).group === group)
  const keys = retry ?? SpokenPractice.shuffle(pool).slice(0, 5)
  this.questions = keys.map(key => {
   const candidates = SpokenPractice.shuffle(pool).filter(other => other !== key)
   const choices = [key]
   for (const other of candidates) {
    const translations = spokenIndex.get(other).meanings
    if (choices.some(z => spokenIndex.get(z).meanings.some((t,i) => t === translations[i]))) continue
    choices.push(other)
    if (choices.length === 3) break
   }
   return {key, choices: SpokenPractice.shuffle(choices), answer: null, reveal: false, unavailable: false}
  })
  this.position = 0
 }
 static shuffle(values) {
  const copy = values.slice()
  for (let i = copy.length - 1; i > 0; i--) {
   const j = Math.floor(Math.random() * (i + 1))
   ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
 }
 get current() { return this.questions[this.position] }
 get missed() { return this.questions.filter(q => q.answer && q.answer !== q.key).map(q => q.key) }
 choose(index) {
  const q = this.current
  if (q && !q.answer && q.choices[index]) q.answer = q.choices[index]
 }
 advance() {
  if (this.current?.answer) this.position++
 }
}
