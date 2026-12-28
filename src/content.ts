import * as grammar from './content/grammar.ts'
import * as life from './content/life.ts'
import * as verbs from './content/verbs.ts'
import { CHINESE } from './content/chinese.ts'
import { ITALIAN } from './content/italian.ts'
import type { UiLang } from './i18n.ts'
import { PINYIN, toneVariants, words } from './pinyin.ts'

// German B1/B2 content, Swiss spelling (ss, never ß).
// Card ids are permanent: learning progress is stored against them.
// Gap syntax: "Text {answer|also accepted} text."

export const TOPICS = {
  kasus: 'Fälle & Präpositionen',
  endungen: 'Adjektivendungen',
  verbprep: 'Verben mit Präposition',
  konj: 'Konjunktiv II',
  wort: 'Satzbau',
  konnektor: 'Konnektoren',
  passiv: 'Passiv',
  arbeit: 'Arbeit',
  alltag: 'Alltag in Zürich',
  pruefung: 'Prüfung & Argumentieren',
  relativ: 'Relativsätze',
  zeiten: 'Zeiten & Partizipien',
  wohnen: 'Wohnen & Behörden',
  gesundheit: 'Gesundheit',
  medien: 'Medien & Gesellschaft',
  wortschatz: 'Wortschatz B2',
  redewendung: 'Redewendungen',
} as const

export type Level = 0 | 1 | 2
export type BuiltIn = keyof typeof TOPICS
export type Lang = 'de' | 'it' | 'zh'
/** A built-in topic, a unit of the Italian or Chinese course, or one of the learner's own decks. */
export type Topic = BuiltIn | `it.${string}` | `zh.${string}` | `deck:${string}`
export const langOf = (t: Topic): Lang => (t.startsWith('it.') ? 'it' : t.startsWith('zh.') ? 'zh' : 'de')

interface Base {
  id: string; topic: Topic; en: string; why: string
  /** Position in a beginner course, which is learned in order. */
  step?: number
  /** How far into a course the card is: 0 is A1, 1 is A2, 2 is upper A2 to B1. */
  level?: Level
  /** Words of the same unit that must have been learned first. */
  needs?: string[]
  /** Words of earlier units, with their level: known already if the learner started above it. */
  assumes?: [id: string, level: Level][]
}
export interface TypeCard extends Base { kind: 'type'; de: string; hint?: string }
export interface PickCard extends Base { kind: 'pick'; de: string; wrong: string[] }
export interface OrderCard extends Base { kind: 'order'; given: string; chunks: string[]; end: string; alt?: string[] }
export interface SayCard extends Base { kind: 'say'; de: string }
/** A single word: introduced, then asked in both directions. */
export interface WordCard extends Base { kind: 'word'; de: string }
/** A Chinese word whose tones are to be recognised. */
export interface ToneCard extends Base { kind: 'tone'; de: string; pinyin: string }
/** A sentence that is heard, not read. */
export interface ListenCard extends Base { kind: 'listen'; de: string }
/** A card from an imported deck: plain front and back, graded by the learner. */
/** A card of an own deck. With turn, front and back take turns as the question. */
export interface FlipCard extends Base { kind: 'flip'; turn: boolean; front: string; back: string; frontMedia: string[]; backMedia: string[] }
export type Card = TypeCard | PickCard | OrderCard | SayCard | WordCard | ToneCard | ListenCard | FlipCard

const type = (id: string, topic: Topic, de: string, en: string, why: string, hint?: string): TypeCard =>
  ({ kind: 'type', id, topic, de, en, why, hint })
const pick = (id: string, topic: Topic, de: string, wrong: string[], en: string, why: string): PickCard =>
  ({ kind: 'pick', id, topic, de, wrong, en, why })
const order = (id: string, topic: Topic, given: string, chunks: string, end: string, en: string, why: string, alt?: string[]): OrderCard =>
  ({ kind: 'order', id, topic, given, chunks: chunks.split(' / '), end, en, why, alt })
const say = (id: string, topic: Topic, en: string, de: string, why: string): SayCard =>
  ({ kind: 'say', id, topic, en, de, why })

const FIRST: Card[] = [
  // ---------- Fälle & Präpositionen
  type('kas01', 'kasus', 'Ich stelle das Velo in {den} Keller.', "I'm putting the bike in the cellar.", 'Movement towards a place (wohin?) takes the accusative: der Keller → in den Keller.', 'der Keller'),
  type('kas02', 'kasus', 'Das Velo steht {im|in dem} Keller.', 'The bike is in the cellar.', 'Location (wo?) takes the dative: in + dem = im.', 'in + der Keller'),
  pick('kas03', 'kasus', 'Wegen {des Streiks} fahren heute keine Trams.', ['der Streik', 'den Streik'], 'Because of the strike there are no trams today.', 'wegen takes the genitive in standard German: der Streik → des Streiks.'),
  pick('kas04', 'kasus', 'Seit {einem Jahr} wohnen wir in Zürich.', ['ein Jahr', 'eines Jahres'], "We've been living in Zurich for a year.", 'seit always takes the dative. German also uses the present tense here because it is still going on.'),
  type('kas05', 'kasus', 'Kannst du {mir} kurz helfen?', 'Can you help me for a moment?', 'helfen takes a dative object: jemandem helfen.', 'ich'),
  type('kas06', 'kasus', 'Die Jacke gehört {meinem} Mann.', 'The jacket belongs to my husband.', 'gehören takes the dative: mein Mann → meinem Mann.', 'mein'),
  pick('kas07', 'kasus', 'Ich habe mit {dem Kunden} telefoniert.', ['dem Kunde', 'den Kunden', 'der Kunde'], 'I was on the phone with the client.', 'mit takes the dative, and der Kunde is an n-noun: it adds -n everywhere except the nominative singular.'),
  type('kas08', 'kasus', 'Während {der} Sitzung bitte keine Handys.', 'No phones during the meeting, please.', 'während takes the genitive: die Sitzung → während der Sitzung.', 'die Sitzung'),
  pick('kas09', 'kasus', 'Ich hänge das Bild an {die Wand}.', ['der Wand', 'den Wand'], "I'm hanging the picture on the wall.", 'You are moving it there (wohin?), so an takes the accusative: an die Wand.'),
  type('kas10', 'kasus', 'Trotz {des} Regens gehen wir an den See.', "We're going to the lake despite the rain.", 'trotz takes the genitive: der Regen → trotz des Regens.', 'der Regen'),

  // ---------- Adjektivendungen
  type('end01', 'endungen', 'Wir suchen eine {grössere} Wohnung.', "We're looking for a bigger flat.", 'Comparative grösser + feminine accusative after eine: -e.', 'grösser'),
  type('end02', 'endungen', 'Ich trinke gern {schwarzen} Kaffee.', 'I like drinking black coffee.', 'With no article the adjective shows the case itself: der Kaffee, accusative (den) → schwarzen.', 'schwarz'),
  type('end03', 'endungen', 'Er arbeitet bei einer {grossen} Bank.', 'He works at a big bank.', 'bei + dative. After an article in the dative, the ending is always -en.', 'gross'),
  type('end04', 'endungen', 'Das ist ein {gutes} Angebot.', "That's a good offer.", 'ein does not show the neuter gender, so the adjective does: das Angebot → gutes.', 'gut'),
  type('end05', 'endungen', 'Mein {neuer} Chef kommt aus Bern.', 'My new boss is from Bern.', 'mein has no ending in the masculine nominative, so the adjective shows it: der Chef → neuer.', 'neu'),
  type('end06', 'endungen', 'Bei {schönem} Wetter essen wir draussen.', 'In nice weather we eat outside.', 'No article and dative neuter (dem Wetter): the adjective takes -em.', 'schön'),
  type('end07', 'endungen', 'Die {letzten} zwei Wochen waren stressig.', 'The last two weeks were stressful.', 'Plural after die: always -en.', 'letzt-'),
  type('end08', 'endungen', 'Ich habe einen {wichtigen} Termin.', 'I have an important appointment.', 'Masculine accusative after einen: -en.', 'wichtig'),
  type('end09', 'endungen', 'Wir haben {viele} offene Fragen.', 'We have many open questions.', 'viele takes plural endings like an adjective, and the next adjective matches it: viele offene Fragen.', 'viel'),
  type('end10', 'endungen', 'Mit {freundlichen} Grüssen', 'Kind regards', 'Dative plural without an article: -en. This is the standard way to close a formal email.', 'freundlich'),

  // ---------- Verben mit Präposition
  type('vp01', 'verbprep', 'Ich interessiere mich {für} die Stelle.', "I'm interested in the position.", 'sich interessieren für + accusative.'),
  type('vp02', 'verbprep', 'Wir warten {auf} das Tram.', "We're waiting for the tram.", 'warten auf + accusative. In Switzerland it is das Tram, in Germany die Tram.'),
  type('vp03', 'verbprep', 'Das hängt {vom} Wetter ab.', 'That depends on the weather.', 'abhängen von + dative: von + dem = vom.', 'von + das Wetter'),
  type('vp04', 'verbprep', 'Ich kümmere mich {um} die Rechnung.', "I'll take care of the invoice.", 'sich kümmern um + accusative.'),
  type('vp05', 'verbprep', 'Sie hat sich {an} das Leben hier gewöhnt.', 'She has got used to life here.', 'sich gewöhnen an + accusative.'),
  type('vp06', 'verbprep', 'Ich bewerbe mich {um|auf} die Stelle als Analystin.', "I'm applying for the job as an analyst.", 'sich bewerben um (or auf) + accusative. Both are correct.'),
  pick('vp07', 'verbprep', '{Worauf} freust du dich am meisten?', ['Auf was für', 'Woran', 'Wofür'], 'What are you looking forward to most?', 'sich freuen auf = look forward to. Asking about a thing: wo(r) + auf = worauf.'),
  pick('vp08', 'verbprep', 'Ich habe mich sehr {über} dein Geschenk gefreut.', ['auf', 'für', 'an'], 'I was really happy about your present.', 'sich freuen über = be happy about something already here. sich freuen auf = look forward to it.'),
  type('vp09', 'verbprep', 'Er hat sich {bei} mir entschuldigt.', 'He apologised to me.', 'sich bei jemandem (dative) für etwas (accusative) entschuldigen.'),
  type('vp10', 'verbprep', 'Das Team besteht {aus} fünf Personen.', 'The team consists of five people.', 'bestehen aus = consist of. bestehen auf = insist on.'),

  // ---------- Konjunktiv II
  type('kon01', 'konj', '{Könnten} Sie mir bitte die Unterlagen schicken?', 'Could you please send me the documents?', 'Konjunktiv II of können makes a request polite: Sie könnten.', 'können'),
  type('kon02', 'konj', 'Wenn ich mehr Zeit {hätte}, würde ich mehr lesen.', 'If I had more time, I would read more.', 'Unreal condition in the present: ich hätte.', 'haben'),
  type('kon03', 'konj', 'An deiner Stelle {würde} ich nachfragen.', 'If I were you, I would ask again.', 'An deiner Stelle + würde + infinitive: a natural way to give advice.', 'werden'),
  pick('kon04', 'konj', 'Wenn du mir das früher gesagt {hättest}, hätte ich geholfen.', ['hast', 'würdest', 'wärst'], 'If you had told me earlier, I would have helped.', 'Unreal past: hätte or wäre + past participle in both halves. sagen uses haben.'),
  pick('kon05', 'konj', 'Ohne Stau {wären} wir pünktlich angekommen.', ['hätten', 'würden', 'waren'], 'Without the traffic jam we would have arrived on time.', 'ankommen forms its perfect with sein, so the unreal past uses wären.'),
  order('kon06', 'konj', 'Ich', 'hätte / dich / anrufen / sollen', '.', 'I should have called you.', 'Past with a modal verb: hätte + infinitive + modal infinitive at the end.'),
  type('kon07', 'konj', 'Es {wäre} schön, wenn du kommen könntest.', 'It would be nice if you could come.', 'Konjunktiv II of sein: es wäre.', 'sein'),
  pick('kon08', 'konj', 'Er tut so, als ob er alles {wüsste}.', ['wusste', 'weisst', 'wissen'], 'He acts as if he knew everything.', 'als ob usually takes Konjunktiv II: wusste (past) → wüsste.'),
  say('kon09', 'konj', 'I would like to make an appointment.', 'Ich würde gern einen Termin vereinbaren.', 'Also good: Ich hätte gern einen Termin.'),
  type('kon10', 'konj', 'Du {solltest} dich bald anmelden.', 'You should sign up soon.', 'A recommendation uses sollte-, not soll-: du solltest.', 'sollen'),

  // ---------- Satzbau
  order('wor01', 'wort', 'Ich bleibe zu Hause, weil', 'ich / krank / bin', '.', "I'm staying at home because I'm ill.", 'weil sends the conjugated verb to the end.'),
  order('wor02', 'wort', 'Morgen', 'muss / ich / früher / aufstehen', '.', 'Tomorrow I have to get up earlier.', 'The conjugated verb stays in second position, so the subject moves behind it.'),
  order('wor03', 'wort', 'Weisst du, wann', 'der nächste Zug / nach Bern / fährt', '?', 'Do you know when the next train to Bern leaves?', 'In an indirect question the verb goes to the end.'),
  order('wor04', 'wort', 'Ich habe', 'es / ihm / gestern / gesagt', '.', 'I told him yesterday.', 'Two pronouns: accusative before dative (es ihm).'),
  order('wor05', 'wort', 'Ich habe', 'meinem Chef / den Bericht / geschickt', '.', 'I sent my boss the report.', 'Two nouns: normally dative before accusative.', ['den Bericht meinem Chef geschickt']),
  order('wor06', 'wort', 'Wir fahren', 'am Samstag / mit dem Zug / nach Luzern', '.', "We're taking the train to Lucerne on Saturday.", 'The neutral order is time, manner, place (Tekamolo).'),
  order('wor07', 'wort', 'Er hat gesagt, dass', 'er / morgen / nicht / kommen / kann', '.', "He said that he can't come tomorrow.", 'After dass the modal goes last, right after the infinitive.'),
  order('wor08', 'wort', 'Wenn es regnet,', 'bleiben / wir / zu Hause', '.', "If it rains, we'll stay at home.", 'The whole wenn clause counts as position one, so the main verb comes straight after the comma.'),
  order('wor09', 'wort', 'Das ist die Kollegin, mit', 'der / ich / zusammen / arbeite', '.', "That's the colleague I work with.", 'The preposition comes before the relative pronoun; mit + feminine dative = mit der. The verb goes last.'),
  order('wor10', 'wort', 'Ich weiss nicht, ob', 'ich / das / hätte / machen / sollen', '.', "I don't know if I should have done that.", 'The exception: with a double infinitive, hätte comes before the infinitives instead of last.', ['ich hätte das machen sollen']),

  // ---------- Konnektoren
  pick('knt01', 'konnektor', 'Es war teuer, {trotzdem} haben wir es gekauft.', ['obwohl', 'deshalb', 'weil'], 'It was expensive; we bought it anyway.', 'trotzdem starts a main clause, so the verb follows directly. obwohl would send the verb to the end.'),
  pick('knt02', 'konnektor', '{Obwohl} ich müde war, bin ich joggen gegangen.', ['Trotzdem', 'Deshalb', 'Trotz'], 'Although I was tired, I went for a run.', 'obwohl starts a subordinate clause, so war goes to the end.'),
  type('knt03', 'konnektor', 'Ich lerne Deutsch, {um} hier besser arbeiten zu können.', "I'm learning German so that I can work better here.", 'um … zu expresses purpose when the subject stays the same.'),
  pick('knt04', 'konnektor', 'Ich spreche langsam, {damit} du mich verstehst.', ['um', 'dass', 'deshalb'], "I'm speaking slowly so that you understand me.", 'Two different subjects (ich and du), so use damit instead of um … zu.'),
  type('knt05', 'konnektor', 'Je länger ich hier wohne, {desto|umso} besser gefällt es mir.', 'The longer I live here, the more I like it.', 'je + comparative (verb last), desto or umso + comparative (verb second).'),
  type('knt06', 'konnektor', 'Er spricht nicht nur Deutsch, {sondern} auch Italienisch.', 'He speaks not only German but also Italian.', 'nicht nur …, sondern auch …'),
  pick('knt07', 'konnektor', '{Nachdem} ich gegessen hatte, ging ich spazieren.', ['Bevor', 'Danach', 'Nach'], 'After I had eaten, I went for a walk.', 'nachdem introduces the earlier action: past perfect first, then simple past or perfect.'),
  pick('knt08', 'konnektor', 'Wir können entweder heute {oder} morgen telefonieren.', ['noch', 'sondern', 'und'], 'We can talk either today or tomorrow.', 'entweder … oder = either … or. weder … noch = neither … nor.'),
  type('knt09', 'konnektor', 'Ich habe {weder} Zeit noch Lust.', 'I have neither the time nor the desire.', 'weder … noch already contains the negative, so no extra nicht or kein.'),
  pick('knt10', 'konnektor', '{Als} ich nach Zürich kam, sprach ich kaum Deutsch.', ['Wenn', 'Wann', 'Ob'], 'When I came to Zurich, I hardly spoke any German.', 'als = one single event or period in the past. wenn = repeated, present or future.'),

  // ---------- Passiv
  type('pas01', 'passiv', 'Das Haus {wird} gerade renoviert.', 'The house is being renovated at the moment.', 'Passive of an action: werden + past participle.', 'werden'),
  type('pas02', 'passiv', 'Die Rechnung wurde schon {bezahlt}.', 'The invoice has already been paid.', 'Simple past passive: wurde + participle. Verbs with be- take no ge-: bezahlt.', 'bezahlen'),
  pick('pas03', 'passiv', 'Der Termin ist verschoben {worden}.', ['geworden', 'werden', 'wurde'], 'The appointment has been postponed.', 'In the perfect passive the participle is worden, without ge-.'),
  order('pas04', 'passiv', 'Das Formular', 'muss / bis Freitag / ausgefüllt / werden', '.', 'The form has to be filled in by Friday.', 'Passive with a modal: modal in second position, then participle + werden at the end.'),
  pick('pas05', 'passiv', 'Das Problem {lässt sich} leicht lösen.', ['lässt', 'wird sich', 'kann sich'], 'The problem can easily be solved.', 'sich lassen + infinitive means "can be done". It is common in B2 texts.'),
  pick('pas06', 'passiv', 'Die Aufgabe ist bis morgen {zu erledigen}.', ['erledigen', 'erledigt zu', 'zu erledigt'], 'The task must be completed by tomorrow.', 'sein + zu + infinitive means must or can be done. You will meet it in official letters.'),
  type('pas07', 'passiv', 'Hier {darf} nicht geraucht werden.', 'Smoking is not allowed here.', 'Impersonal passive with no subject: darf nicht geraucht werden.', 'dürfen'),
  pick('pas08', 'passiv', 'Ich wurde {von} meiner Kollegin informiert.', ['durch', 'bei', 'mit'], 'I was informed by my colleague.', 'The person who does it: von + dative. durch is for means or causes.'),

  // ---------- Arbeit
  say('arb01', 'arbeit', 'Could we postpone the meeting to Thursday?', 'Könnten wir die Sitzung auf Donnerstag verschieben?', 'verschieben auf + accusative. In Switzerland die Sitzung is the usual word for a meeting.'),
  type('arb02', 'arbeit', 'Im {Anhang} finden Sie meinen Lebenslauf.', 'Please find my CV attached.', 'der Anhang = attachment. Im Anhang finden Sie … is a standard email phrase.', 'attachment'),
  say('arb03', 'arbeit', "I'll get back to you by tomorrow evening.", 'Ich melde mich bis morgen Abend bei Ihnen.', 'sich bei jemandem melden = get in touch. bis = by a deadline.'),
  pick('arb04', 'arbeit', 'Ich bin leider noch nicht {dazu gekommen}.', ['darauf gekommen', 'davon gekommen', 'daran gekommen'], "Unfortunately I haven't got round to it yet.", 'dazu kommen = find the time for it. darauf kommen = think of it.'),
  say('arb05', 'arbeit', 'May I briefly add something?', 'Darf ich kurz etwas ergänzen?', 'A polite way to step in during a meeting.'),
  type('arb06', 'arbeit', 'Wir müssen die {Frist} unbedingt einhalten.', 'We absolutely have to meet the deadline.', 'die Frist einhalten = meet a deadline; die Frist verpassen = miss it.', 'deadline (feminine)'),
  say('arb07', 'arbeit', "I see it a bit differently.", 'Ich sehe das etwas anders.', 'Disagrees politely. etwas softens it.'),
  pick('arb08', 'arbeit', 'Ich habe ein {Pensum} von 80 Prozent.', ['Beruf', 'Büro', 'Dienst'], 'I work 80 percent.', 'das Pensum is the Swiss term for your workload percentage, and you will see it in every job ad.'),
  say('arb09', 'arbeit', 'Could you explain that again in more detail?', 'Könnten Sie das noch einmal genauer erklären?', 'noch einmal = again; genauer = in more detail.'),
  pick('arb10', 'arbeit', 'Wer ist für das Projekt {zuständig}?', ['ständig', 'anständig', 'selbstständig'], 'Who is responsible for the project?', 'zuständig für + accusative. ständig = constantly, anständig = decent, selbstständig = independent.'),

  // ---------- Alltag in Zürich
  type('all01', 'alltag', 'Haben Sie ein {Billett} gelöst?', 'Have you bought a ticket?', 'das Billett is the Swiss word for a ticket (Germany: die Fahrkarte).', 'ticket (Swiss word)'),
  say('all02', 'alltag', 'Is it okay if I do my laundry on Sunday?', 'Ist es in Ordnung, wenn ich am Sonntag wasche?', 'Good to ask: many Swiss buildings have a laundry schedule and quiet Sundays.'),
  pick('all03', 'alltag', 'Die leeren Flaschen gehören zum {Altglas}.', ['Altpapier', 'Altmetall', 'Kompost'], 'The empty bottles go in the glass recycling.', 'das Altglas = glass for recycling; gehören zu + dative = belong with.'),
  say('all04', 'alltag', 'Something is wrong with the heating.', 'Mit der Heizung stimmt etwas nicht.', 'Mit + dative + stimmt etwas nicht works for anything that is broken.'),
  type('all05', 'alltag', 'Wir müssen die Wohnung drei Monate im Voraus {kündigen}.', 'We have to give three months’ notice on the flat.', 'die Wohnung kündigen = give notice; die Kündigungsfrist = notice period.', 'give notice'),
  say('all06', 'alltag', 'Could I pay separately, please?', 'Könnte ich bitte getrennt bezahlen?', 'getrennt = separately, zusammen = together.'),
  pick('all07', 'alltag', 'Die Krankenkasse {übernimmt} die Kosten.', ['übernehmt', 'nimmt', 'überträgt'], 'The health insurance covers the costs.', 'die Kosten übernehmen = cover the costs. The vowel changes: er übernimmt.'),
  say('all08', 'alltag', "I've had a sore throat since yesterday.", 'Ich habe seit gestern Halsschmerzen.', 'Present tense with seit, because it is still true.'),
  type('all09', 'alltag', 'Entschuldigung, ist dieser Platz noch {frei}?', 'Excuse me, is this seat still free?', 'The standard question on the train. The opposite is besetzt.', 'free'),
  say('all10', 'alltag', 'We should go for a coffee sometime.', 'Wir sollten mal einen Kaffee trinken gehen.', 'mal makes it casual and friendly.'),

  // ---------- Nomen-Verb-Verbindungen
  type('pru01', 'pruefung', 'Wir müssen heute eine Entscheidung {treffen}.', 'We have to make a decision today.', 'eine Entscheidung treffen, not machen.', 'verb: make'),
  pick('pru02', 'pruefung', 'Darf ich Ihnen eine Frage {stellen}?', ['machen', 'fragen', 'legen'], 'May I ask you a question?', 'eine Frage stellen. fragen does not take Frage as its object.'),
  type('pru03', 'pruefung', 'Das spielt keine {Rolle}.', "That doesn't matter.", 'eine Rolle spielen = matter, play a part.', 'role (feminine)'),
  pick('pru04', 'pruefung', 'Wir sollten auch die Kosten in Betracht {ziehen}.', ['nehmen', 'stellen', 'bringen'], 'We should also take the costs into consideration.', 'etwas in Betracht ziehen = consider something.'),
  pick('pru05', 'pruefung', 'Das neue Gesetz tritt im Januar in {Kraft}.', ['Macht', 'Stärke', 'Wirkung'], 'The new law comes into force in January.', 'in Kraft treten = come into force. Typical of news and official texts.'),
  pick('pru06', 'pruefung', 'Ich {bin} der Meinung, dass Homeoffice Vorteile hat.', ['habe', 'stehe', 'mache'], 'I am of the opinion that working from home has advantages.', 'der Meinung sein (genitive). Useful in the speaking and writing parts of the exam.'),
  type('pru07', 'pruefung', 'Der Film hat grossen Eindruck auf mich {gemacht}.', 'The film made a big impression on me.', 'Eindruck auf + accusative machen.', 'verb: make'),
  pick('pru08', 'pruefung', 'Viele Menschen {nehmen} an der Umfrage teil.', ['machen', 'haben', 'sind'], 'Many people are taking part in the survey.', 'teilnehmen an + dative. The prefix teil goes to the end.'),
  pick('pru09', 'pruefung', 'Man sollte auch die Nachteile {berücksichtigen}.', ['rücksichten', 'berichtigen', 'beabsichtigen'], 'One should also take the disadvantages into account.', 'berücksichtigen + accusative, with no preposition.'),
  say('pru10', 'pruefung', 'On the one hand it is practical, on the other hand it is expensive.', 'Einerseits ist es praktisch, andererseits ist es teuer.', 'Each half is a main clause with the verb in second position.'),
]

const BANK: [BuiltIn, string, string][] = [
  ['kasus', 'kas', grammar.kasus], ['endungen', 'end', grammar.endungen], ['wort', 'wor', grammar.wort],
  ['konj', 'kon', grammar.konj], ['passiv', 'pas', grammar.passiv], ['relativ', 'rel', grammar.relativ],
  ['zeiten', 'zei', grammar.zeiten], ['verbprep', 'vp', verbs.verbprep], ['pruefung', 'pru', verbs.pruefung],
  ['konnektor', 'knt', verbs.konnektor], ['arbeit', 'arb', life.arbeit], ['alltag', 'all', life.alltag],
  ['wohnen', 'woh', life.wohnen], ['gesundheit', 'ges', life.gesundheit], ['medien', 'med', life.medien],
  ['wortschatz', 'wsz', life.wortschatz], ['redewendung', 'red', life.redewendung],
]

/** Reads the line format described in content/grammar.ts. */
function parse([topic, prefix, text]: [Topic, string, string]): Card[] {
  let rule = ''
  return text.trim().split('\n').flatMap((line): Card[] => {
    if (line.startsWith('>')) { rule = line.slice(1).trim(); return [] }
    const [head, de, en, extra = '', own = ''] = line.split(/ \|(?= |$)/).map(f => f.trim())
    const m = /^(\d+) ([TPOSL])$/.exec(head)
    if (!m || !de || !en) throw new Error(`Cannot read: ${line}`)
    const id = prefix + m[1], free = m[2] === 'L' || (m[2] === 'S' && langOf(topic) !== 'de')
    // Beginner sentences to hear or say are practice, not examples of the rule above them.
    const why = own || (free ? '' : rule)
    if (m[2] === 'T') return [type(id, topic, de, en, why, extra || undefined)]
    if (m[2] === 'P') return [pick(id, topic, de, extra.split('; '), en, why)]
    if (m[2] === 'L') return [{ kind: 'listen', id, topic, de, en, why }]
    if (m[2] === 'S') return [say(id, topic, en, de, why)]
    const [given, ...chunks] = de.split(' / ')
    // Everything from the first closing mark of the last chunk on is shown as fixed text.
    const last = /^([^.,?!，。！？]+)(.*)$/.exec(chunks.pop()!)!
    return [order(id, topic, given, [...chunks, last[1]].join(' / '), last[2], en, why, extra ? extra.split('; ') : undefined)]
  })
}

export const CARDS: Card[] = [...FIRST, ...BANK.flatMap(parse)]

export type Title = Partial<Record<UiLang, string>>
/**
 * A course in steps: units in order, each with its words first and then sentences.
 * a2 and b1 are the units where those levels begin.
 */
function course(lang: 'it' | 'zh', source: string, a2: string, b1: string): { cards: Card[]; topics: Record<string, Title> } {
  const topics: Record<string, Title> = {}
  let level: Level = 0
  const cards = source.trim().split(/^# /m).filter(Boolean).flatMap((unit): Card[] => {
    const [head, ...lines] = unit.trim().split('\n')
    const [key, de, en, own] = head.split(' | ')
    const topic = `${lang}.${key}` as Topic
    if (key === a2) level = 1
    if (key === b1) level = 2
    topics[topic] = { de, en, [lang]: own }
    const vocabulary: Card[] = [], tones: Card[] = []
    for (const line of lines) if (line.startsWith('= ')) {
      const [term, en] = line.slice(2).split(' | ')
      const de = lang === 'zh' ? term.split(' ')[0] : term
      const id = `${lang}:${de}`
      vocabulary.push({ kind: 'word', id, topic, de, en, why: '' })
      const pinyin = PINYIN.get(de) ?? ''
      // Tone drills belong to the first steps. Later units spend that time on sentences.
      if (lang === 'zh' && level < 2 && toneVariants(pinyin).length) tones.push({ kind: 'tone', id: `zh~${de}`, topic, de, en, pinyin, why: '', needs: [id] })
    }
    return [...vocabulary, ...tones, ...parse([topic, topic, lines.filter(l => !l.startsWith('= ')).join('\n')])].map(c => ({ ...c, level }))
  })
  const taught = new Map(cards.filter(c => c.kind === 'word').map(c => [c.id, c]))
  cards.forEach((c, i) => {
    c.step = i
    // A Chinese sentence waits until all its words are known.
    if (lang === 'zh' && c.kind !== 'word' && c.kind !== 'tone' && c.kind !== 'flip') {
      const text = c.kind === 'order' ? [c.given, ...c.chunks].join(' ') + c.end : c.de.replace(/\|[^}]*/, '').replace(/[{}]/g, '')
      const used = [...new Set(words(text).map(w => `zh:${w.word}`))].flatMap(id => taught.get(id) ?? [])
      c.needs = used.filter(w => w.topic === c.topic).map(w => w.id)
      c.assumes = used.filter(w => w.topic !== c.topic).map(w => [w.id, w.level!])
    }
    // An Italian sentence waits for all words of its unit.
    if (lang === 'it' && c.kind !== 'word') c.needs = cards.filter(w => w.kind === 'word' && w.topic === c.topic).map(w => w.id)
  })
  return { cards, topics }
}
const italian = course('it', ITALIAN, 'routine', 'racconti'), chinese = course('zh', CHINESE, 'unterwegs', 'jieguo')

export interface Course { id: Lang; badge: string; level: string; cards: Card[]; topics: Record<string, Title> }
export const COURSES: Course[] = [
  { id: 'de', badge: 'DE', level: 'B1/B2', cards: CARDS, topics: Object.fromEntries(Object.entries(TOPICS).map(([k, de]) => [k, { de }])) },
  { id: 'it', badge: 'IT', level: 'A1–B1', ...italian },
  { id: 'zh', badge: '中', level: 'A1–B1', ...chinese },
]
