// Italian A1-B1. Units are learned in this order. Format:
//   # key | title in German | in English | in the course's language   starts a unit (the key must never change)
//   = parola | meaning                    a word: introduced first, then asked
//   > rule, and 01 T/P/O/S lines          as explained in grammar.ts
//   01 L | sentence | English             listen and choose the meaning
// Numbers and words must never change once published: progress is stored against them.

export const ITALIAN = `
# saluti | Begrüssen & Vorstellen | Greetings & introductions | Saluti e presentazioni
= ciao | hi / bye
= buongiorno | good morning
= buonasera | good evening
= arrivederci | goodbye
= grazie | thank you
= prego | you're welcome
= per favore | please
= scusa | sorry (informal)
= mi chiamo | my name is
= piacere | nice to meet you
= come stai? | how are you?
= bene | well
> chiamarsi (to be called): mi chiamo, ti chiami, si chiama.
01 T | Come ti {chiami}? | What's your name? | chiamarsi
02 T | Mi {chiamo} Anna. | My name is Anna. | chiamarsi
03 P | Buongiorno signora, come {sta}? | Good morning, madam, how are you? | stai; stanno; sto | The formal form uses Lei, which takes the same verb form as "she": come sta?
04 P | Sto {bene}, grazie. | I'm fine, thanks. | buono; bravo; bello | bene is the adverb (well). buono is the adjective (good).
05 P | Ciao Marco, come {stai}? | Hi Marco, how are you? | sta; sto; state | Informal, to one person: tu stai.
06 O | Io / sono / di Zurigo. | I'm from Zurich. | | Your home town takes essere di: sono di Zurigo.
07 S | Piacere, mi chiamo Luca. | Nice to meet you, my name is Luca.
08 S | Scusa, come ti chiami? | Sorry, what's your name?
09 L | Buonasera, come sta? | Good evening, how are you?
10 L | Grazie, arrivederci. | Thank you, goodbye.
11 L | Ciao, a domani! | Bye, see you tomorrow!
12 T | {Di} dove sei? | Where are you from? | from | Asking for origin: di dove sei?

# essere | sein & haben | To be & to have | Essere e avere
= io | I
= tu | you (one person)
= lui | he
= lei | she
= noi | we
= loro | they
= italiano | Italian
= svizzero | Swiss
= stanco | tired
= contento | happy
= la fame | hunger
= la sete | thirst
> essere (to be): sono, sei, è, siamo, siete, sono.
01 T | Io {sono} svizzera. | I'm Swiss. (a woman speaking) | essere
02 T | Tu {sei} molto gentile. | You are very kind. | essere
03 T | Noi {siamo} a casa. | We are at home. | essere
04 P | Marco {è} stanco. | Marco is tired. | e; ha; sei | è (is) has an accent. e without an accent means "and".
05 P | Voi {siete} italiani? | Are you Italian? (several people) | siamo; sono; avete
> avere (to have): ho, hai, ha, abbiamo, avete, hanno. The h is silent.
06 T | Io {ho} due fratelli. | I have two brothers. | avere
07 T | Loro {hanno} un cane. | They have a dog. | avere
08 T | Noi {abbiamo} una casa piccola. | We have a small house. | avere
> Italian says "to have" hunger, thirst and years: ho fame, ho sete, ho 30 anni.
09 P | {Ho} fame. | I'm hungry. | Sono; Sto; È
10 P | Quanti anni {hai}? | How old are you? | sei; stai; fai
11 O | Non / ho / molta sete. | I'm not very thirsty. | | non goes directly before the verb.
12 S | Sono stanca, ma contenta. | I'm tired but happy. (a woman speaking) | | Adjectives agree with the speaker: a man says stanco, contento.
13 L | Non siamo italiani, siamo svizzeri. | We're not Italian, we're Swiss.
14 L | Ho trentadue anni. | I'm thirty-two years old.

# articoli | Artikel & Nomen | Articles & nouns | Articoli e nomi
= il libro | the book
= la porta | the door
= l'acqua | the water
= lo zaino | the backpack
= l'amico | the friend (male)
= l'amica | the friend (female)
= la chiave | the key
= il telefono | the phone
= grande | big
= piccolo | small
= nuovo | new
= vecchio | old
> il before most masculine nouns, lo before z or s + consonant, l' before a vowel. Feminine: la, or l' before a vowel.
01 T | {Il} libro è nuovo. | The book is new. | the
02 T | {La} porta è aperta. | The door is open. | the
03 P | Dov'è {lo} zaino? | Where is the backpack? | il; la; l'
04 P | Questa è {l'}amica di Sara. | This is Sara's friend. | la; il; lo
> The plural: libro → libri, porta → porte, chiave → chiavi. Articles: il → i, lo and l' → gli, la → le.
05 T | I {libri} sono sul tavolo. | The books are on the table. | libro
06 T | Le {porte} sono chiuse. | The doors are closed. | porta
07 T | Dove sono le {chiavi}? | Where are the keys? | chiave
08 P | {Gli} amici di Paolo sono simpatici. | Paolo's friends are nice. | I; Le; Il
09 P | {Le} case sono vecchie. | The houses are old. | I; La; Gli
> un before most masculine nouns, uno before z or s + consonant, una for feminine nouns, un' before a feminine vowel.
10 T | Ho {una} domanda. | I have a question. | a
11 P | Compro {uno} zaino nuovo. | I'm buying a new backpack. | un; una; un'
12 P | Lucia è {un'}amica. | Lucia is a friend. | uno; un; il
> Adjectives agree with the noun: -o, -a, -i, -e. Those in -e only change in the plural: grande, grandi.
13 T | La casa è {piccola}. | The house is small. | piccolo
14 T | Le stanze sono {grandi}. | The rooms are big. | grande
15 O | È / una macchina / nuova. | It's a new car. | | Most adjectives come after the noun.

# bar | Im Café & Restaurant | Café & restaurant | Al bar e al ristorante
= il caffè | the coffee
= il pane | the bread
= il vino | the wine
= la birra | the beer
= il latte | the milk
= il formaggio | the cheese
= la carne | the meat
= il pesce | the fish
= la verdura | the vegetables
= il gelato | the ice cream
= il conto | the bill
= il cameriere | the waiter
= vorrei | I would like
> vorrei is the polite way to ask for something.
01 T | {Vorrei} un caffè, per favore. | I'd like a coffee, please. | I would like
02 P | Per me {una} birra piccola. | A small beer for me. | un; uno; il | la birra is feminine: una birra.
03 P | Il conto, per {favore}. | The bill, please. | grazie; prego; piacere
04 P | Che cosa {prende}, signora? | What will you have, madam? | prendi; prendo; prendono | Waiters use the formal Lei: prende.
05 T | Io {prendo} il pesce. | I'll have the fish. | prendere | For ordering, Italian uses prendere (to take).
> mi piace + singular, mi piacciono + plural: literally "it pleases me".
06 P | Mi {piace} il gelato. | I like ice cream. | piacciono; piaccio; piaci
07 P | Mi {piacciono} le verdure. | I like vegetables. | piace; piaccio; piacere
08 T | Non mi {piace} la carne. | I don't like meat. | piacere
09 O | Vorremmo / un tavolo / per due persone. | We'd like a table for two.
10 S | Possiamo avere il conto? | Can we have the bill?
11 S | Un bicchiere di vino rosso, per favore. | A glass of red wine, please.
12 L | Vorrei un'acqua senza gas. | I'd like a still water.
13 L | Che cosa mi consiglia? | What do you recommend?
14 L | Il pane è finito. | There's no more bread.
15 P | Un caffè {senza} zucchero. | A coffee without sugar. | con; per; da

# famiglia | Familie & Menschen | Family & people | Famiglia e persone
= la madre | the mother
= il padre | the father
= il fratello | the brother
= la sorella | the sister
= il figlio | the son
= la figlia | the daughter
= il marito | the husband
= la moglie | the wife
= i nonni | the grandparents
= il bambino | the child
= sposato | married
= simpatico | nice (person)
> Possessives take an article (il mio amico), but not with one close family member: mio marito, mia madre.
01 T | Questo è {mio} marito. | This is my husband. | my
02 T | {Mia} madre abita a Berna. | My mother lives in Bern. | my
03 P | {Il mio} amico si chiama Paolo. | My friend is called Paolo. | Mio; La mia; I miei
04 P | {Mio} fratello è più giovane di me. | My brother is younger than me. | Il mio; La mia; Mia
05 P | {I miei} nonni vivono in Ticino. | My grandparents live in Ticino. | Miei; Il mio; Le mie | In the plural the article comes back: i miei nonni.
06 P | {La tua} casa è bellissima. | Your house is beautiful. | Tua; Il tuo; Le tue
07 T | Come si chiama {tua} sorella? | What's your sister's name? | your (tu)
08 P | Anna e {suo} marito hanno due figli. | Anna and her husband have two children. | sua; il suo; loro | suo agrees with the thing or person owned (marito), not with the owner.
09 O | Mia sorella / ha / tre figli. | My sister has three children.
10 S | Sono sposata e ho una figlia. | I'm married and I have a daughter. (a woman speaking)
11 L | Mio padre lavora in banca. | My father works at a bank.
12 L | Hai fratelli o sorelle? | Do you have any brothers or sisters?
13 T | Chi {è} quella signora? | Who is that lady? | essere

# verbi | Verben im Präsens | Verbs in the present | Verbi al presente
= parlare | to speak
= mangiare | to eat
= lavorare | to work
= abitare | to live (somewhere)
= leggere | to read
= scrivere | to write
= dormire | to sleep
= capire | to understand
= fare | to do / to make
= andare | to go
= venire | to come
= volere | to want
= potere | to be able to
= dovere | to have to
> Verbs in -are: parlo, parli, parla, parliamo, parlate, parlano.
01 T | Io {parlo} un po' di italiano. | I speak a little Italian. | parlare
02 T | Dove {abiti}? | Where do you live? | abitare, tu
03 T | Noi {mangiamo} alle sette. | We eat at seven. | mangiare
04 P | I miei amici {lavorano} a Milano. | My friends work in Milan. | lavori; lavora; lavoriamo
> Verbs in -ere: leggo, leggi, legge, leggiamo, leggete, leggono. Verbs in -ire: dormo, dormi, dorme, dormiamo, dormite, dormono.
05 T | Lei {legge} un libro. | She is reading a book. | leggere
06 T | Il bambino {dorme}. | The child is sleeping. | dormire
> Many verbs in -ire add -isc-: capisco, capisci, capisce, capiamo, capite, capiscono.
07 T | Non {capisco}. | I don't understand. | capire
08 P | {Capisci} il tedesco? | Do you understand German? | Capi; Capisco; Capiamo
> Irregular: andare (vado, vai, va, andiamo, andate, vanno), fare (faccio, fai, fa, facciamo, fate, fanno).
09 T | Oggi {vado} al lavoro in treno. | Today I'm going to work by train. | andare
10 T | Che cosa {fai} stasera? | What are you doing tonight? | fare
11 P | Loro {vanno} al cinema. | They're going to the cinema. | andano; va; andiamo
> volere, potere and dovere are followed by the infinitive: voglio dormire, posso entrare, devo andare.
12 T | {Posso} entrare? | May I come in? | potere
13 T | {Devo} studiare. | I have to study. | dovere
14 P | {Vuoi} venire con noi? | Do you want to come with us? | Voglio; Vogliono; Vogli
15 O | Non / posso / venire / stasera. | I can't come tonight.
16 S | Può ripetere, per favore? | Can you repeat that, please? (formal)
17 L | Oggi dobbiamo lavorare. | We have to work today.
18 L | Vengono da Roma. | They come from Rome.

# numeri | Zahlen, Zeit & Datum | Numbers, time & dates | Numeri, ora e date
= oggi | today
= domani | tomorrow
= ieri | yesterday
= il giorno | the day
= la settimana | the week
= il mese | the month
= l'anno | the year
= la mattina | the morning
= la sera | the evening
= lunedì | Monday
= sabato | Saturday
= domenica | Sunday
= adesso | now
= presto | early / soon
= tardi | late
> Time is plural: sono le due. Only one o'clock, noon and midnight are singular: è l'una, è mezzogiorno.
01 P | {Che} ore sono? | What time is it? | Quale; Quanto; Come
02 T | {Sono} le tre. | It's three o'clock. | essere
03 P | {È} l'una e mezza. | It's half past one. | Sono; Ha; Sta
04 P | Il treno parte {alle} otto. | The train leaves at eight. | le; a; dalle | At a time: a + le = alle.
05 P | Lavoro {dalle} nove alle cinque. | I work from nine to five. | da; delle; alle | from … to …: da + le = dalle, a + le = alle.
06 T | Oggi è {lunedì}. | Today is Monday. | Monday
07 P | {Il} sabato non lavoro mai. | I never work on Saturdays. | A; Nel; Lo | With the article it means every Saturday: il sabato.
08 O | Il negozio / apre / alle dieci. | The shop opens at ten.
09 S | A che ora comincia il film? | What time does the film start?
10 S | Il mio compleanno è il tre maggio. | My birthday is on the third of May. | | Dates use normal numbers: il tre maggio. Only the first is il primo.
11 L | Sono le sette meno un quarto. | It's a quarter to seven.
12 L | Ci vediamo domenica sera. | See you on Sunday evening.
13 T | Quanto {costa}? | How much does it cost? | costare
14 L | Costa quindici euro. | It costs fifteen euros.

# casa | Zuhause | At home | A casa
= la cucina | the kitchen
= il bagno | the bathroom
= la camera | the bedroom
= il letto | the bed
= la finestra | the window
= il tavolo | the table
= la sedia | the chair
= l'appartamento | the flat
= l'affitto | the rent
= pulito | clean
= sopra | above
= sotto | under
= vicino a | near
> c'è + singular, ci sono + plural: there is, there are.
01 P | {C'è} un letto grande. | There is a big bed. | Ci sono; È; Ha
02 P | {Ci sono} due bagni. | There are two bathrooms. | C'è; Sono; Hanno
03 T | Non {c'è} il balcone. | There's no balcony. | there is
> Prepositions join the article: in + il = nel, in + la = nella, su + il = sul, su + la = sulla.
04 T | Il latte è {nel} frigorifero. | The milk is in the fridge. | in + il
05 T | Il gatto dorme {sul} letto. | The cat is sleeping on the bed. | su + il
06 P | I piatti sono {nella} cucina nuova. | The plates are in the new kitchen. | nel; in; sulla
07 P | La lampada è {sopra} il tavolo. | The lamp is above the table. | sotto; dentro; dietro
08 P | Il cane è {sotto} il tavolo. | The dog is under the table. | sopra; su; davanti
09 O | L'appartamento / è / vicino alla stazione. | The flat is near the station.
10 S | Quante stanze ci sono? | How many rooms are there?
11 S | Quanto costa l'affitto? | How much is the rent?
12 L | Il bagno è in fondo a destra. | The bathroom is at the end on the right.
13 L | La finestra è aperta. | The window is open.
14 P | Abitiamo {al} terzo piano. | We live on the third floor. | nel; sul; in

# citta | In der Stadt | In town | In città
= la stazione | the station
= la strada | the street
= la piazza | the square
= il negozio | the shop
= la chiesa | the church
= l'autobus | the bus
= il treno | the train
= il biglietto | the ticket
= a destra | on the right
= a sinistra | on the left
= dritto | straight ahead
= lontano | far
> To a city: a (vado a Roma). To a country: in (vado in Italia). By vehicle: in (in treno). Two exceptions: a piedi, a casa.
01 P | Domani vado {a} Milano. | Tomorrow I'm going to Milan. | in; di; al
02 P | D'estate andiamo {in} Italia. | In summer we go to Italy. | a; alla; per
03 P | Vado al lavoro {in} autobus. | I go to work by bus. | a; con; su
04 P | Andiamo {a} piedi? | Shall we walk? | in; con; per
> a + il = al, a + la = alla, a + lo = allo, a + l' = all'.
05 T | Vado {al} supermercato. | I'm going to the supermarket. | a + il
06 T | Andiamo {alla} stazione. | We're going to the station. | a + la
07 P | A che ora arrivi {all'}aeroporto? | What time do you arrive at the airport? | al; alla; allo
08 P | Vado {dal} medico. | I'm going to the doctor. | al; nel; del | To a person's place: da. da + il = dal.
09 T | Scusi, dov'{è} la stazione? | Excuse me, where is the station? | essere
10 O | Deve / girare / a sinistra. | You have to turn left. (formal)
11 S | Un biglietto per Lugano, per favore. | A ticket to Lugano, please.
12 S | È lontano da qui? | Is it far from here?
13 L | Vada sempre dritto, poi a destra. | Go straight on, then right. (formal)
14 L | La banca è di fronte alla chiesa. | The bank is opposite the church.
15 L | Il treno è in ritardo. | The train is late.

# routine | Tagesablauf | Daily routine | La giornata
= svegliarsi | to wake up
= alzarsi | to get up
= lavarsi | to wash (oneself)
= vestirsi | to get dressed
= la colazione | the breakfast
= il pranzo | the lunch
= la cena | the dinner
= il lavoro | the work
= sempre | always
= spesso | often
= di solito | usually
= mai | never
> Reflexive verbs: mi alzo, ti alzi, si alza, ci alziamo, vi alzate, si alzano.
01 T | Mi {alzo} alle sei e mezza. | I get up at half past six. | alzarsi
02 P | A che ora {ti} svegli? | What time do you wake up? | mi; si; tu
03 P | Marco {si} lava i denti. | Marco brushes his teeth. | ti; lui; suo
04 P | La domenica {ci} alziamo tardi. | On Sundays we get up late. | noi; si; vi
05 T | I bambini si {vestono} da soli. | The children get dressed by themselves. | vestirsi
> "Never" needs two parts around the verb: non … mai.
06 P | Non mangio {mai} carne. | I never eat meat. | sempre; spesso; già
07 O | Non / bevo / mai / caffè / la sera. | I never drink coffee in the evening.
08 O | Faccio / sempre / colazione / a casa. | I always have breakfast at home. | colazione sempre a casa
09 S | Di solito vado a letto alle undici. | I usually go to bed at eleven.
10 S | Dopo il lavoro faccio la spesa. | After work I do the shopping.
11 L | Ci svegliamo presto. | We wake up early.
12 L | A pranzo mangio spesso un'insalata. | I often eat a salad for lunch.
13 T | {Faccio} colazione alle sette. | I have breakfast at seven. | fare

# passato | Vergangenheit: passato prossimo | Past: passato prossimo | Passato prossimo
= fatto | done / made
= detto | said
= visto | seen
= preso | taken
= scritto | written
= andato | gone
= stato | been
= già | already
= non ancora | not yet
= scorso | last (week, year)
= fa | ago
= l'esperienza | the experience
> Most verbs: avere + participle. -are → -ato, -ere → -uto, -ire → -ito.
01 T | Ieri ho {mangiato} una pizza. | Yesterday I ate a pizza. | mangiare
02 T | Hai {dormito} bene? | Did you sleep well? | dormire
03 T | Abbiamo {venduto} la macchina. | We sold the car. | vendere
> Verbs of movement and change take essere, and the participle agrees with the subject: Anna è andata.
04 P | Ieri {sono} andata al cinema. | Yesterday I went to the cinema. (a woman speaking) | ho; è; sto
05 P | Anna è {arrivata} tardi. | Anna arrived late. | arrivato; arrivati; arrivate
06 P | Marco e Paolo sono {partiti}. | Marco and Paolo have left. | partito; partite; partita
07 P | {Abbiamo} visitato il museo. | We visited the museum. | Siamo; Sono; Siete
> Irregular participles: fare → fatto, dire → detto, vedere → visto, prendere → preso, scrivere → scritto.
08 T | Che cosa hai {fatto} ieri? | What did you do yesterday? | fare
09 T | Ho {preso} il treno delle otto. | I took the eight o'clock train. | prendere
10 T | Hai {visto} le mie chiavi? | Have you seen my keys? | vedere
11 P | Siamo {stati} in Sicilia due anni fa. | We were in Sicily two years ago. | essere; avuti; stato
> già, ancora and mai go between the two parts: ho già mangiato.
12 O | Non / ho / ancora / finito. | I haven't finished yet.
13 S | Sei mai stato a Venezia? | Have you ever been to Venice? (to a man)
14 S | La settimana scorsa ho lavorato molto. | I worked a lot last week.
15 L | Mi sono alzata alle cinque. | I got up at five.
16 L | Non hanno detto niente. | They didn't say anything.

# spesa | Einkaufen & Pronomen | Shopping & pronouns | Acquisti e pronomi
= la mela | the apple
= il pomodoro | the tomato
= il prezzo | the price
= caro | expensive
= economico | cheap
= pagare | to pay
= comprare | to buy
= la borsa | the bag
= le scarpe | the shoes
= la taglia | the size (clothes)
= aperto | open
= chiuso | closed
> Object pronouns go before the verb: lo (him, it), la (her, it), li and le (them).
01 P | Queste scarpe sono belle, {le} prendo. | These shoes are nice, I'll take them. | li; la; lo
02 P | Il vino? {Lo} porto io. | The wine? I'll bring it. | La; Li; Gli
03 T | La borsa è cara, non {la} compro. | The bag is expensive, I'm not buying it. | it (la borsa)
04 P | I pomodori {li} vuole maturi? | Would you like the tomatoes ripe? | le; lo; gli
> Indirect pronouns: mi, ti, gli (to him), le (to her), ci, vi, gli (to them).
05 P | Telefono a Maria e {le} chiedo l'indirizzo. | I'll call Maria and ask her for the address. | la; gli; lei
06 P | Che cosa regali a tuo padre? {Gli} regalo un libro. | What are you giving your father? I'm giving him a book. | Lo; Le; Lui
> ne replaces an amount of something: ne prendo due (I'll take two of them).
07 P | Quante mele vuole? {Ne} prendo sei. | How many apples would you like? I'll take six. | Le; Li; Ci
> di + article means "some": del pane, della frutta, degli spinaci.
08 T | Vorrei {del} pane. | I'd like some bread. | di + il
09 P | Compro {delle} mele. | I'm buying some apples. | degli; dei; della
10 O | Posso / provare / questi pantaloni? | Can I try on these trousers?
11 S | Posso pagare con la carta? | Can I pay by card?
12 S | Avete una taglia più grande? | Do you have a bigger size?
13 L | Mi dispiace, è troppo caro. | I'm sorry, it's too expensive.
14 L | Il supermercato è chiuso la domenica. | The supermarket is closed on Sundays.

# viaggio | Reisen & Vergleiche | Travel & comparisons | Viaggi e confronti
= la valigia | the suitcase
= l'albergo | the hotel
= il mare | the sea
= la montagna | the mountain
= la spiaggia | the beach
= il passaporto | the passport
= prenotare | to book
= la vacanza | the holiday
= il tempo | the weather / the time
= il sole | the sun
= la pioggia | the rain
= freddo | cold
= caldo | hot / warm
> Weather uses fare: fa caldo, fa freddo, fa bel tempo.
01 P | Oggi {fa} molto caldo. | It's very hot today. | ha; sta; va
02 T | In montagna {fa} freddo. | It's cold in the mountains. | fare
> Comparison: più … di (more than), meno … di (less than). Between two adjectives, verbs or places: che.
03 P | Roma è più grande {di} Milano. | Rome is bigger than Milan. | che; da; come
04 P | Il treno è {più} comodo dell'autobus. | The train is more comfortable than the bus. | molto; tanto; così
05 T | L'aereo è {meno} ecologico del treno. | Flying is less environmentally friendly than the train. | less
> The superlative: il più + adjective, or the ending -issimo for "very".
06 P | È {la} spiaggia più bella della Sardegna. | It's the most beautiful beach in Sardinia. | una; il; di
07 T | Il mare è {bellissimo}. | The sea is very beautiful. | bello + -issimo
08 P | Quest'albergo è {migliore} dell'altro. | This hotel is better than the other one. | meglio; bene; ottimo | migliore is the adjective (better), meglio the adverb.
09 O | Vorrei / prenotare / una camera doppia. | I'd like to book a double room.
10 S | La colazione è compresa? | Is breakfast included?
11 S | Ho dimenticato il passaporto a casa. | I left my passport at home.
12 L | Preferisco il mare alla montagna. | I prefer the sea to the mountains.
13 L | Domani piove tutto il giorno. | It's going to rain all day tomorrow.
14 L | Abbiamo prenotato per tre notti. | We've booked for three nights.

# imperfetto | Früher: imperfetto | How it used to be: imperfetto | Imperfetto
= da bambino | as a child
= la scuola | the school
= giocare | to play
= il nonno | the grandfather
= una volta | once / in the past
= mentre | while
= il ricordo | the memory
= la campagna | the countryside
= felice | happy
= tranquillo | quiet / calm
= ogni | every
> The imperfetto describes how things were or used to be: parlavo, parlavi, parlava, parlavamo, parlavate, parlavano.
01 T | Da bambina {abitavo} in campagna. | As a child I lived in the countryside. | abitare, io
02 T | Ogni estate {andavamo} al mare. | Every summer we used to go to the seaside. | andare, noi
03 T | Mio nonno {leggeva} il giornale ogni mattina. | My grandfather used to read the newspaper every morning. | leggere
> essere is irregular: ero, eri, era, eravamo, eravate, erano.
04 T | Quando {ero} piccola, avevo un gatto. | When I was little, I had a cat. | essere, io
05 P | La casa {era} vecchia ma bella. | The house was old but beautiful. | è stato; erano; aveva
06 P | Noi {eravamo} molto stanchi. | We were very tired. | erano; eravate; avevamo
> A situation takes the imperfetto, a single event the passato prossimo: dormivo quando è arrivato.
07 P | Mentre cucinavo, {ha telefonato} Marco. | While I was cooking, Marco called. | telefonava; telefona; è telefonato
08 P | {Dormivo} quando sei arrivato. | I was sleeping when you arrived. | Ho dormito; Dormo; Sono dormito
09 P | Ieri {faceva} freddo. | It was cold yesterday. | fa; farà; è
10 O | Una volta / qui / c'era / un cinema. | There used to be a cinema here. | c'era qui un cinema; c'era un cinema qui
11 S | Da bambino giocavo sempre fuori. | As a child I always played outside. (a man speaking)
12 L | Non avevamo la televisione. | We didn't have a television.
13 L | A scuola ero sempre in ritardo. | I was always late at school.

# futuro | Pläne & Futur | Plans & future | Progetti e futuro
= il progetto | the plan / the project
= l'estate | the summer
= l'inverno | the winter
= prossimo | next
= forse | maybe
= cambiare | to change
= imparare | to learn
= cercare | to look for
= sperare | to hope
= la festa | the party
= la fine | the end
= insieme | together
> The future: parlerò, parlerai, parlerà, parleremo, parlerete, parleranno. Verbs in -are change a to e.
01 T | Domani {parlerò} con il capo. | I'll speak to the boss tomorrow. | parlare, io
02 T | Quando {partirete}? | When will you leave? (several people) | partire
03 P | Il corso {comincerà} a settembre. | The course will start in September. | cominciarà; comincerò; cominceranno
> Irregular: essere → sarò, avere → avrò, andare → andrò, fare → farò, venire → verrò.
04 T | Domani {sarò} a Berna. | I'll be in Bern tomorrow. | essere, io
05 P | L'anno prossimo {andremo} in Giappone. | Next year we'll go to Japan. | anderemo; andrete; andranno
06 P | Che tempo {farà} domani? | What will the weather be like tomorrow? | fara; faceva; ha fatto
> stare + gerund is happening right now: sto mangiando. The gerund: -ando for -are, -endo for -ere and -ire.
07 T | Sto {imparando} l'italiano. | I'm learning Italian. | imparare
08 P | Che cosa {stai} facendo? | What are you doing? | sei; hai; fai
> Hoping and thinking about yourself: spero di + infinitive, penso di + infinitive.
09 P | Spero {di} trovare un lavoro nuovo. | I hope to find a new job. | a; per; che
10 P | Sto cercando {di} dormire. | I'm trying to sleep. | a; per; da
11 O | Forse / cambieremo / casa / l'anno prossimo. | Maybe we'll move house next year.
12 S | Se fa bello, andremo al lago. | If the weather's nice, we'll go to the lake.
13 S | Ti chiamerò domani. | I'll call you tomorrow.
14 L | Quest'inverno resteremo a casa. | We'll stay at home this winter.
15 L | Sto lavorando, ti richiamo dopo. | I'm working, I'll call you back later.

# salute | Gesundheit & Ratschläge | Health & advice | Salute e consigli
= la testa | the head
= la pancia | the belly
= la schiena | the back
= il medico | the doctor
= la farmacia | the pharmacy
= la febbre | the fever
= la medicina | the medicine
= malato | ill
= fare male | to hurt
= riposarsi | to rest
= il consiglio | the advice
= meglio | better (adverb)
> mi fa male + singular, mi fanno male + plural.
01 P | Mi {fa} male la testa. | My head hurts. | fanno; ho; sono
02 P | Mi {fanno} male i piedi. | My feet hurt. | fa; faccio; hanno
03 T | {Ho} la febbre da ieri. | I've had a fever since yesterday. | avere | da + present tense for something still going on.
04 P | Studio italiano {da} due mesi. | I've been studying Italian for two months. | per; fa; di
> Giving advice: dovresti + infinitive (you should).
05 T | {Dovresti} riposarti un po'. | You should rest a bit. | you should
> The imperative with tu: -are → -a (parla!), others → -i (prendi!). Not: non + infinitive.
06 T | {Prendi} questa medicina! | Take this medicine! | prendere, tu
07 P | {Mangia} più frutta! | Eat more fruit! | Mangiato; Mangiare; Mangio
08 P | Non {fumare}! | Don't smoke! | fuma; fumato; fumando
09 P | Oggi sto {meglio}. | I feel better today. | migliore; più bene; buono
10 O | Bevi / molta acqua / e / resta / a letto. | Drink plenty of water and stay in bed.
11 S | Vorrei un appuntamento con il medico. | I'd like an appointment with the doctor.
12 S | Mi fa male la schiena da una settimana. | My back has been hurting for a week.
13 L | Deve prendere queste pillole due volte al giorno. | You have to take these pills twice a day. (formal)
14 L | Sono stato male tutta la notte. | I felt ill all night.

# racconti | Erzählen: zwei Vergangenheiten | Telling stories: two past tenses | Raccontare: due passati
= all'improvviso | suddenly
= succedere | to happen
= accorgersi | to notice
= dimenticare | to forget
= perdere | to lose / to miss
= rompere | to break
= spaventarsi | to get frightened
= il rumore | the noise
= il furto | the theft
= per fortuna | luckily
= purtroppo | unfortunately
= tornare | to go back / to return
= appena | as soon as / just
= alla fine | in the end
> The imperfetto sets the scene, the passato prossimo moves the story on.
01 T | Mentre {aspettavo} il treno, ho incontrato Paolo. | While I was waiting for the train, I met Paolo. | aspettare, io
02 T | Dormivamo tutti quando {è suonato|ha suonato} il telefono. | We were all asleep when the phone rang. | suonare
03 P | All'improvviso {è andata} via la luce. | Suddenly the power went out. | andava; andrà; ha andato
04 P | Non ti ho chiamato perché non {avevo} il tuo numero. | I didn't call you because I didn't have your number. | ho avuto; avrei; avrò
05 T | Ieri {ho perso} il treno per due minuti. | Yesterday I missed the train by two minutes. | perdere, io | perdere → perso. Also: prendere → preso, chiudere → chiuso.
06 T | Chi {ha rotto} il bicchiere? | Who broke the glass? | rompere | rompere → rotto. Also: leggere → letto, scrivere → scritto.
> sapevo = I knew, ho saputo = I found out. conoscevo = I knew (someone), ho conosciuto = I met.
07 P | Ieri {ho saputo} che Marta si sposa. | Yesterday I found out that Marta is getting married. | sapevo; conoscevo; so
08 P | Ci {siamo conosciuti} dieci anni fa. | We met ten years ago. | conoscevamo; abbiamo conosciuto; siamo saputi
> With modal verbs, the auxiliary follows the main verb: sono dovuto andare, ho dovuto lavorare.
09 P | Anna {è} dovuta tornare a casa. | Anna had to go back home. | ha; sta; aveva
> The trapassato prossimo is one step further back: avevo + participle, ero + participle.
10 T | Quando sono arrivata, il film {era} già cominciato. | When I arrived, the film had already started. | essere
11 T | Non ho mangiato perché {avevo} già cenato. | I didn't eat because I had already had dinner. | avere, io
12 P | Mi sono accorta che {avevo dimenticato} le chiavi. | I noticed that I had forgotten my keys. | avrò dimenticato; dimenticavo; ero dimenticata
13 O | Appena / sono uscito / di casa, / ha cominciato / a piovere. | As soon as I left the house, it started to rain. | | appena = as soon as. Verbs of leaving and arriving take essere: sono uscito.
14 O | Non / mi sono / accorto / di niente. | I didn't notice anything. | | accorgersi di = to notice something. It is reflexive, so it takes essere.
15 S | Che cosa è successo? | What happened?
16 S | Purtroppo ho perso il portafoglio. | Unfortunately I've lost my wallet.
17 S | Per fortuna nessuno si è fatto male. | Luckily nobody got hurt.
18 L | Mentre tornavo a casa ho sentito uno strano rumore. | On my way home I heard a strange noise.
19 L | Alla fine siamo rimasti a casa perché pioveva. | In the end we stayed at home because it was raining.
20 L | Il ladro era già scappato quando è arrivata la polizia. | The thief had already escaped when the police arrived.

# pronomi | Pronomen kombinieren | Combining pronouns | Pronomi combinati
= regalare | to give (as a present)
= prestare | to lend
= restituire | to give back
= mandare | to send
= spiegare | to explain
= portare | to bring
= il pacco | the parcel
= la ricetta | the recipe
= il regalo | the present
= il favore | the favour
= mancare | to be missing
= bastare | to be enough
= subito | immediately
= volentieri | gladly
> Two pronouns: mi, ti, ci, vi become me, te, ce, ve before lo, la, li, le, ne: me lo dai?
01 P | Il libro? {Te lo} presto volentieri. | The book? I'll gladly lend it to you. | Ti lo; Lo ti; Te la
02 P | Hai le foto? {Me le} mandi? | Do you have the photos? Will you send them to me? | Mi le; Me li; Le mi
03 T | Non capisco questa parola. {Me la} spieghi? | I don't understand this word. Will you explain it to me? | mi + la
> gli and le both become glie-, written as one word: glielo, gliela, glieli, gliele, gliene.
04 P | Marco vuole la ricetta. {Gliela} mando oggi. | Marco wants the recipe. I'll send it to him today. | Gli la; Glielo; Le la
05 T | Se vedi Anna, {glielo} dici tu? | If you see Anna, will you tell her (it)? | le + lo
06 P | Quanti fiori hai dato a tua madre? {Gliene} ho dati dieci. | How many flowers did you give your mother? I gave her ten. | Glieli; Ne gli; Le ne
> With an infinitive, pronouns can join its end: posso dirtelo or te lo posso dire.
07 P | Devo {restituirglielo} entro lunedì. | I have to give it back to him by Monday. | restituire glielo; glielo restituirlo; restituirgli lo
08 O | Puoi / portarmelo / domani? | Can you bring it to me tomorrow?
> After avere, the participle agrees with lo, la, li, le: le ho viste.
09 T | Le chiavi? Le ho {messe} sul tavolo. | The keys? I put them on the table. | mettere
10 P | La torta? L'ho {mangiata} tutta io. | The cake? I ate all of it. | mangiato; mangiate; mangiati
> ci replaces a place or "about it": ci vado, ci penso. ne replaces "of it": ne parliamo, ne ho bisogno.
11 P | Vai spesso a Lugano? Sì, {ci} vado ogni mese. | Do you often go to Lugano? Yes, I go there every month. | ne; lo; la
12 P | È un problema serio, {ne} parliamo domani. | It's a serious problem, let's talk about it tomorrow. | ci; lo; gli
13 P | Non ti preoccupare, {ci} penso io. | Don't worry, I'll take care of it. | ne; lo; mi
> mancare and bastare work like piacere: mi manchi means "I miss you" (you are missing to me).
14 P | Mi {manchi} molto. | I miss you a lot. (informal) | manco; manca; mancano
15 T | Ti {bastano} venti franchi? | Are twenty francs enough for you? | bastare
16 S | Mi puoi fare un favore? | Can you do me a favour?
17 S | Te lo spiego subito. | I'll explain it to you right away.
18 L | Il pacco non è ancora arrivato, ve lo porto domani. | The parcel hasn't arrived yet, I'll bring it to you tomorrow.
19 L | Gliel'ho già detto tre volte. | I've already told him three times.
20 L | Che bel regalo! Chi te l'ha fatto? | What a lovely present! Who gave it to you?

# desideri | Wünsche & Höflichkeit | Wishes & polite requests | Desideri e cortesia
= il desiderio | the wish
= il sogno | the dream
= preferire | to prefer
= proporre | to suggest
= accettare | to accept
= rifiutare | to turn down
= disturbare | to disturb
= essere d'accordo | to agree
= l'invito | the invitation
= l'impegno | the commitment / appointment
= rimandare | to postpone
= magari | maybe / if only
= invece | instead
= piuttosto | rather
> The conditional means "would": parlerei, parleresti, parlerebbe, parleremmo, parlereste, parlerebbero.
01 T | Mi {piacerebbe} vivere al mare. | I'd like to live by the sea. | piacere
02 T | {Preferirei} restare a casa stasera. | I'd prefer to stay at home tonight. | preferire, io
03 T | Al tuo posto {accetterei} l'offerta. | In your place, I'd accept the offer. | accettare, io
> Verbs that are irregular in the future are irregular here too: sarei, avrei, farei, andrei, potrei, vorrei.
04 T | {Potrebbe} aiutarmi, per favore? | Could you help me, please? (formal) | potere
05 T | Ragazzi, {avreste} un minuto? | Guys, would you have a minute? | avere, voi
06 P | {Sarebbe} meglio rimandare la riunione. | It would be better to postpone the meeting. | Sarà; Fosse; Avrebbe
07 P | Che cosa {faresti} con un milione di franchi? | What would you do with a million francs? | farai; facessi; faresi
08 P | Noi {andremmo} volentieri a teatro. | We'd gladly go to the theatre. | andremo; andiamo; andassimo | One m or two: andremo = we will go, andremmo = we would go.
> avrei / sarei + participle: something that would have happened but didn't.
09 P | {Avrei voluto} venire, ma ero malato. | I would have liked to come, but I was ill. | Vorrei; Volevo avere; Avessi voluto
10 T | {Sarei} venuta, ma ho perso l'autobus. | I would have come, but I missed the bus. | essere, io
11 O | Ti / andrebbe / di mangiare / una pizza / stasera? | Would you feel like having a pizza tonight? | | ti andrebbe di + infinitive = would you feel like doing something.
12 O | Scusi, / le / dispiacerebbe / aprire / la finestra? | Excuse me, would you mind opening the window? | | le dispiacerebbe + infinitive = a very polite request, "would you mind".
13 P | Grazie per l'invito, ma ho già un {impegno}. | Thanks for the invitation, but I already have something on. | favore; desiderio; regalo | avere un impegno = to have something on already.
14 P | Non mi va di uscire, {piuttosto} guardiamo un film. | I don't feel like going out, let's watch a film instead. | purtroppo; volentieri; appena | piuttosto = rather, instead. purtroppo = unfortunately.
15 S | Potrei parlare con il direttore? | Could I speak to the manager?
16 S | Mi dispiace, stasera non posso. | I'm sorry, I can't tonight.
17 S | Sono d'accordo con te. | I agree with you.
18 L | Che ne diresti di fare una passeggiata? | How about going for a walk?
19 L | Scusi se la disturbo, avrei una domanda. | Sorry to disturb you, I have a question.
20 L | Magari potessi venire anch'io! | If only I could come too!

# istruzioni | Anleitungen & Ratschläge | Instructions & advice | Istruzioni e consigli
= girare | to turn
= attraversare | to cross
= l'incrocio | the crossroads
= il semaforo | the traffic light
= tagliare | to cut
= mescolare | to stir / to mix
= aggiungere | to add
= il forno | the oven
= la pentola | the pot
= la padella | the frying pan
= spegnere | to switch off
= accendere | to switch on
= evitare | to avoid
= bisogna | it is necessary to
> The formal imperative (Lei): -are → -i (giri!), -ere and -ire → -a (prenda!, senta!).
01 T | Signora, {giri} a destra al semaforo. | Madam, turn right at the traffic light. | girare, Lei
02 T | {Prenda} la seconda strada a sinistra. | Take the second street on the left. (formal) | prendere, Lei
03 P | {Scusi}, sa dov'è la posta? | Excuse me, do you know where the post office is? (formal) | Scusa; Scusate; Scusare
04 P | {Vada} sempre dritto fino all'incrocio. | Go straight on as far as the crossroads. (formal) | Va'; Vai; Andate
> With tu, short irregular forms: di', fa', da', sta', va'. Pronouns join the end: dimmi, fammi, dammi.
05 P | {Dimmi} la verità! | Tell me the truth! | Mi di'; Dirmi; Mi dica
06 T | {Dammi} una mano, per favore. | Give me a hand, please. | dare + mi
07 P | {Fammi} vedere la foto! | Show me the photo! | Mi fai; Farmi; Mi faccia
> With tu, pronouns follow the verb: chiamalo! With Lei, they come first: lo chiami!
08 T | Il latte è finito. {Compralo} tu! | We're out of milk. You buy some (it)! | comprare + lo, tu
09 P | Prego, {si accomodi}. | Please, have a seat. (formal) | accomodati; accomodarsi; accomodatevi
10 P | Non {ti preoccupare}! | Don't worry! (informal) | si preoccupi; preoccupati; ti preoccupi | After non, tu takes the infinitive. The pronoun can stand before or after: non ti preoccupare, non preoccuparti.
> The impersonal si means "you" or "one": si mangia bene. With a plural noun, the verb is plural too: si vendono libri.
11 T | Come {si dice} questa parola in italiano? | How do you say this word in Italian? | si + dire
12 P | In questa regione si {producono} vini ottimi. | Excellent wines are made in this region. | produce; prodotti; producano
13 P | {Bisogna} arrivare in tempo. | You have to arrive on time. | Devi di; Serve di; Ha bisogno | bisogna + infinitive = it is necessary to. It never changes its form.
14 O | Taglia / le cipolle / e / mettile / in padella. | Cut the onions and put them in the pan. | | With tu, le joins the end of the verb: metti + le = mettile.
15 O | Aggiungi / il sale / quando / l'acqua / bolle. | Add the salt when the water boils. | | The tu form of -ere and -ire verbs ends in -i: aggiungi!
16 S | Spegni la luce, per favore. | Switch off the light, please.
17 S | Mi sa dire dov'è la fermata? | Can you tell me where the stop is? (formal)
18 L | Attraversi la piazza e poi giri a sinistra. | Cross the square and then turn left.
19 L | Mescola bene e lascia riposare per un'ora. | Mix well and leave to rest for an hour.
20 L | Per dimagrire bisogna evitare i dolci. | To lose weight you have to avoid sweets.

# relativi | Sätze verbinden: che & cui | Linking sentences: che & cui | Collegare: che e cui
= il motivo | the reason
= il vicino | the neighbour
= la persona | the person
= il paese | the village / the country
= fidarsi | to trust
= somigliare | to resemble
= crescere | to grow up
= conoscere | to know (a person)
= gentile | kind
= antipatico | unpleasant
= però | however
= quindi | so / therefore
= anche se | even though
= nonostante | despite
> che is "who, which, that" as subject or object: la donna che parla, il libro che leggo. It can never be left out.
01 P | Il film {che} abbiamo visto era bellissimo. | The film we saw was wonderful. | cui; chi; quale
02 P | La ragazza {che} abita qui è spagnola. | The girl who lives here is Spanish. | chi; cui; la quale che
> After a preposition, use cui: a cui, con cui, di cui, in cui.
03 T | La collega con {cui} lavoro è di Milano. | The colleague I work with is from Milan. | with whom = con ...
04 P | È un amico {di cui} mi fido. | He's a friend I trust. | che; a cui; con cui | fidarsi di + person → di cui.
05 P | Il paese {in cui} sono cresciuta è piccolo. | The village I grew up in is small. | che; di cui; a cui
06 P | La persona {a cui} ho scritto non risponde. | The person I wrote to isn't answering. | che; da cui; chi
> chi without a noun means "whoever, those who", with a singular verb. quello che means "what".
07 P | {Chi} dorme non piglia pesci. | The early bird catches the worm. (literally: those who sleep catch no fish) | Che; Cui; Quale
08 P | Non capisco {quello che} dici. | I don't understand what you're saying. | che; cui; chi
09 T | Fai {quello|ciò} che vuoi. | Do what you want. | what = ... che
10 O | Il motivo / per cui / ti scrivo / è semplice. | The reason I'm writing to you is simple. | | il motivo per cui = the reason why.
11 O | Ho trovato / l'appartamento / che / cercavo. | I've found the flat I was looking for. | | l'appartamento is the object of cercavo, so che.
> anche se + normal verb (even though), nonostante + noun (despite), quindi (so), però (however).
12 P | Siamo usciti {anche se} pioveva. | We went out even though it was raining. | nonostante; quindi; affinché
13 P | {Nonostante} il freddo, abbiamo fatto una passeggiata. | Despite the cold, we went for a walk. | Anche se; Però; Quindi
14 P | Ero stanca, {quindi} sono andata a letto. | I was tired, so I went to bed. | anche se; perché; però
15 S | È la persona più gentile che conosco. | He's the kindest person I know.
16 S | Non è quello che volevo. | That's not what I wanted.
17 S | Mio fratello somiglia a nostro padre. | My brother looks like our father.
18 L | Il vicino con cui ho litigato si è trasferito. | The neighbour I argued with has moved away.
19 L | C'è qualcosa di cui vorrei parlarti. | There's something I'd like to talk to you about.
20 L | È simpatico, però parla troppo. | He's nice, but he talks too much.

# opinioni | Meinung sagen: Congiuntivo | Giving opinions: the subjunctive | Opinioni: il congiuntivo
= secondo me | in my opinion
= sembrare | to seem
= credere | to believe
= dubitare | to doubt
= il dubbio | the doubt
= avere ragione | to be right
= avere torto | to be wrong
= la verità | the truth
= possibile | possible
= importante | important
= la discussione | the discussion
= convincere | to convince
= affinché | so that
= prima che | before (someone does something)
> After penso che, credo che, mi sembra che and spero che, the verb is in the subjunctive: sia, abbia, faccia, vada, possa.
01 T | Penso che Luca {sia} malato. | I think Luca is ill. | essere
02 T | Credo che Anna {abbia} ragione. | I believe Anna is right. | avere
03 T | Spero che tu {possa} venire. | I hope you can come. | potere
04 P | Mi sembra che il ristorante {chiuda} alle dieci. | I think the restaurant closes at ten. | chiude; chiudi; chiudere
> Regular: -are → parli, parli, parli, parliamo, parliate, parlino. -ere and -ire → prenda, prendano; dorma, dormano.
05 P | Credo che i bambini {dormano} già. | I think the children are already asleep. | dormono; dormino; dorme
06 T | Non penso che loro {parlino} tedesco. | I don't think they speak German. | parlare
> Facts take the normal form: so che, è vero che, secondo me.
07 P | Secondo me {è} una buona idea. | In my opinion it's a good idea. | sia; fosse; essere
08 P | So che Marco {lavora} in banca. | I know that Marco works in a bank. | lavori; lavorino; lavorasse
> With the same person in both parts, use di + infinitive: penso di partire.
09 P | Penso {di partire} domani. | I'm thinking of leaving tomorrow. | che parto; partire; a partire
> è importante che, è possibile che, voglio che, prima che and affinché also take the subjunctive.
10 T | È importante che voi {siate} puntuali. | It's important that you are punctual. | essere, voi
11 T | Voglio che tu mi {dica} la verità. | I want you to tell me the truth. | dire
12 P | Andiamo via prima che {arrivi} il capo. | Let's leave before the boss arrives. | arriva; arriverà; arrivare
> For something in the past: abbia or sia + participle.
13 P | Credo che {siano} già partiti. | I think they've already left. | sono; abbiano; erano
14 O | Non / sono sicura / che / sia / vero. | I'm not sure it's true. | | non sono sicuro che + subjunctive, because it is not a fact.
15 O | Mi sembra / che / tu / abbia / torto. | I think you're wrong. | | mi sembra che + subjunctive. avere torto = to be wrong.
16 S | Non credo che sia una buona idea. | I don't think it's a good idea.
17 S | Hai ragione, mi hai convinto. | You're right, you've convinced me.
18 L | Può darsi che domani nevichi. | It may snow tomorrow.
19 L | Dubito che riescano a finire in tempo. | I doubt they'll manage to finish in time.
20 L | Senza dubbio è stata una discussione utile. | It was a useful discussion without a doubt.

# carriera | Beruf & Bewerbung | Work & job applications | Lavoro e carriera
= il colloquio | the interview
= lo stipendio | the salary
= assumere | to hire
= licenziare | to dismiss
= dare le dimissioni | to resign
= il contratto | the contract
= la riunione | the meeting
= la scadenza | the deadline
= l'azienda | the company
= il collega | the colleague
= gli straordinari | the overtime
= gestire | to manage
= occuparsi di | to be in charge of
= raggiungere | to reach / to achieve
> Many verbs need a fixed preposition: occuparsi di, riuscire a, cominciare a, finire di, smettere di.
01 P | Mi occupo {di} marketing. | I'm in charge of marketing. | a; con; per
02 P | Non riesco {a} finire entro oggi. | I can't manage to finish by today. | di; per; da
03 P | Ho smesso {di} lavorare la domenica. | I've stopped working on Sundays. | a; da; per
04 P | Tra poco comincio {a} cercare un altro lavoro. | I'll soon start looking for another job. | di; per; da
> da + present: still going on. per + past: finished. tra / fra: in the future.
05 P | Lavoro in questa azienda {da} cinque anni. | I've been working at this company for five years. | per; fa; tra
06 P | Ho lavorato a Ginevra {per} due anni. | I worked in Geneva for two years. | da; tra; fa
07 P | Il contratto scade {tra} tre mesi. | The contract expires in three months. | da; fa; per
> The passive: essere + participle, and da for the person who does it. venire is also possible: viene pagato.
08 T | La decisione è stata {presa} dal direttore. | The decision was taken by the director. | prendere
09 P | Marta {è stata assunta} la settimana scorsa. | Marta was hired last week. | ha assunta; è stato assunto; ha stata assunta
10 P | Gli straordinari {vengono} pagati. | Overtime is paid. | hanno; viene; stanno
> stare per + infinitive: to be about to do something.
11 T | Sto {per} uscire, ti richiamo dopo. | I'm about to go out, I'll call you back later. | about to
12 O | La riunione / è stata / rimandata / a giovedì. | The meeting has been postponed to Thursday. | | The passive in the past: è stata + participle, which agrees with la riunione.
13 O | Ha dato / le dimissioni / dopo solo / tre mesi. | She resigned after only three months. | | dare le dimissioni = to resign, always plural.
14 P | Dobbiamo rispettare la {scadenza}. | We have to meet the deadline. | riunione; stipendio; carriera | rispettare una scadenza = to meet a deadline.
15 S | Domani ho un colloquio di lavoro. | I have a job interview tomorrow.
16 S | Di che cosa si occupa? | What do you do for work? (formal)
17 S | Vorrei parlare del mio stipendio. | I'd like to talk about my salary.
18 L | Ha già esperienza in questo settore? | Do you already have experience in this field? (formal)
19 L | I colleghi sono simpatici, ma lo stipendio è basso. | The colleagues are nice, but the salary is low.
20 L | Abbiamo raggiunto tutti gli obiettivi dell'anno. | We've achieved all our goals for the year.

# quartiere | Wohnen & Reklamieren | Housing & complaints | Casa, quartiere e reclami
= traslocare | to move house
= il padrone di casa | the landlord
= l'inquilino | the tenant
= il piano | the floor / storey
= l'ascensore | the lift
= il riscaldamento | the heating
= il rubinetto | the tap
= guasto | out of order
= riparare | to repair
= l'idraulico | the plumber
= lamentarsi | to complain
= funzionare | to work (of a machine)
= il rimborso | the refund
= la ricevuta | the receipt
> stesso, qualche, alcuni, ogni: qualche and ogni are always followed by the singular.
01 P | Ho visto {qualche} appartamento interessante. | I've seen a few interesting flats. | alcuni; alcune; qualcuno
02 P | {Alcuni} vicini si sono lamentati. | Some neighbours have complained. | Qualche; Ogni; Qualcuno
03 T | {Ogni} appartamento ha una cantina. | Every flat has a cellar. | every
> nessuno, niente and neanche come after a verb with non. Before the verb, non is dropped.
04 P | Non funziona {niente} in questa casa! | Nothing works in this house! | neanche; ogni; nessuno
05 P | {Nessuno} ha pulito le scale. | Nobody has cleaned the stairs. | Non nessuno; Alcuno; Niente
06 P | Non ho {neanche} un balcone. | I don't even have a balcony. | anche; niente; nessuno
> fare + infinitive: to have something done.
07 T | Devo far {riparare} il rubinetto. | I have to get the tap repaired. | to repair
08 P | Abbiamo {fatto} imbiancare le pareti. | We've had the walls painted. | stato; dato; messo
> ci vuole + singular, ci vogliono + plural: it takes (time). ci metto: it takes me.
09 P | {Ci vogliono} due ore per montare l'armadio. | It takes two hours to put the wardrobe together. | Ci vuole; Ci mettono; Vogliono
10 P | {Ci metto} dieci minuti a piedi. | It takes me ten minutes on foot. | Ci vuole; Ci vado; Mi metto
11 O | Il riscaldamento / non / funziona / da / tre giorni. | The heating hasn't worked for three days. | | da + present, because the heating is still not working.
12 O | Abito / al terzo / piano / senza / ascensore. | I live on the third floor without a lift. | | al terzo piano = on the third floor.
13 S | Vorrei un rimborso, ecco la ricevuta. | I'd like a refund, here's the receipt.
14 S | L'ascensore è guasto di nuovo. | The lift is out of order again.
15 S | Quando può passare l'idraulico? | When can the plumber come by?
16 P | Il prodotto che ho comprato è {difettoso}. | The product I bought is faulty. | gustoso; noioso; costoso | difettoso = faulty. costoso = expensive, noioso = boring, gustoso = tasty.
17 L | Traslochiamo alla fine del mese. | We're moving at the end of the month.
18 L | Il padrone di casa non risponde alle mie lettere. | The landlord doesn't answer my letters.
19 L | I vicini del piano di sopra fanno troppo rumore. | The neighbours upstairs make too much noise.
20 L | Le spese sono comprese nell'affitto? | Are the extra costs included in the rent?

# emozioni | Gefühle & Beziehungen | Feelings & relationships | Emozioni e rapporti
= arrabbiarsi | to get angry
= innamorarsi | to fall in love
= litigare | to argue
= fare pace | to make up
= vergognarsi | to be ashamed
= preoccupato | worried
= geloso | jealous
= deluso | disappointed
= orgoglioso | proud
= la paura | the fear
= la fiducia | the trust
= sopportare | to put up with / to stand
= sentirsi | to feel
= il carattere | the character
> Reflexive verbs always take essere: mi sono arrabbiata, ci siamo divertiti.
01 T | Ieri Laura si {è} arrabbiata con me. | Yesterday Laura got angry with me. | essere
02 T | Ci siamo {divertiti|divertite} molto alla festa. | We had a lot of fun at the party. | divertirsi, noi
03 P | Si {sono innamorati} a Venezia. | They fell in love in Venice. | hanno innamorato; è innamorato; sono innamorato
> avere paura di, avere voglia di, avere bisogno di: all with di.
04 P | Ho paura {di} volare. | I'm afraid of flying. | con; da; per
05 P | Non ho voglia {di} litigare. | I don't feel like arguing. | a; per; che
06 T | Abbiamo {bisogno} di una pausa. | We need a break. | need
> Feelings with a noun or verb: fiero di, contento di, stufo di, geloso di.
07 P | Sono molto orgogliosa {di} te. | I'm very proud of you. | con; a; da
08 P | Sono stufo {di} aspettare. | I'm fed up with waiting. | a; da; per
> rendere + adjective: to make someone feel something. fare + verb: to make someone do something.
09 P | Questa notizia mi {rende} felice. | This news makes me happy. | sta; dà; mette
10 P | Quel film mi ha {fatto} piangere. | That film made me cry. | reso; dato; messo
> andare d'accordo con: to get on with. farcela: to manage, to make it.
11 P | Vado {d'accordo} con mia suocera. | I get on with my mother-in-law. | in accordo; bene accordo; di accordo
12 T | Non ce la {faccio} più! | I can't take it any more! | fare, io
13 O | Hanno litigato, / ma poi / hanno fatto / pace. | They argued, but then they made up. | | fare pace = to make up after an argument.
14 O | Non / sopporto / le persone / che / si lamentano. | I can't stand people who complain. | | sopportare takes a direct object. lamentarsi = to complain.
15 S | Non ti arrabbiare, era uno scherzo! | Don't get angry, it was a joke!
16 S | Mi sento molto meglio oggi. | I feel much better today.
17 S | Sono un po' preoccupata per lui. | I'm a bit worried about him.
18 L | È rimasto deluso dal risultato. | He was disappointed by the result.
19 L | Ha un carattere difficile, ma è una brava persona. | He has a difficult character, but he's a good person.
20 L | La fiducia è la cosa più importante in un'amicizia. | Trust is the most important thing in a friendship.

# ipotesi | Wenn … wäre: Bedingungen | What if: conditions | Ipotesi: se fossi
= l'ambiente | the environment
= inquinare | to pollute
= risparmiare | to save (money, energy)
= i rifiuti | the waste
= la notizia | the news item
= il giornale | the newspaper
= la società | the society
= il futuro | the future
= aumentare | to increase
= diminuire | to decrease
= la soluzione | the solution
= scegliere | to choose
= vincere | to win
= altrimenti | otherwise
> Real condition: se + present or future. Se piove, resto a casa.
01 T | Se {avrò} tempo, ti aiuterò. | If I have time, I'll help you. | avere, io (future)
02 P | Se {vuoi}, possiamo prendere il treno. | If you want, we can take the train. | vorresti; volessi; voleva
> Imagined: se + imperfect subjunctive, then the conditional. Se avessi tempo, verrei.
03 T | Se {fossi} ricca, viaggerei tutto l'anno. | If I were rich, I'd travel all year. | essere, io
04 T | Se {avessi} più tempo, leggerei di più. | If I had more time, I'd read more. | avere, io
05 P | Se vincessi alla lotteria, {comprerei} una casa. | If I won the lottery, I'd buy a house. | comprerò; comprassi; compravo
06 P | Se {potessi}, cambierei lavoro. | If I could, I'd change jobs. | potrei; posso; potevo
07 P | Che cosa faresti se {perdessi} il passaporto? | What would you do if you lost your passport? | perderesti; perdi; perderai
> Regular: parlassi, parlassi, parlasse, parlassimo, parlaste, parlassero. Never use the conditional right after se.
08 T | Se tutti {prendessero} il treno, l'aria sarebbe più pulita. | If everyone took the train, the air would be cleaner. | prendere, loro
09 P | Se io {fossi} in te, accetterei. | If I were you, I'd accept. | sarei; ero; sia
10 O | Se / abitassimo / più vicino, / ci vedremmo / più spesso. | If we lived closer, we'd see each other more often.
11 O | Dobbiamo / trovare / una soluzione, / altrimenti / sarà / troppo tardi. | We have to find a solution, otherwise it will be too late. | | altrimenti = otherwise, or else.
> qualcosa di + adjective, niente di + adjective: qualcosa di nuovo.
12 P | C'è qualcosa {di} interessante sul giornale? | Is there anything interesting in the newspaper? | da; che; a
13 P | I prezzi {sono aumentati} molto quest'anno. | Prices have gone up a lot this year. | hanno aumentato; aumentassero; aumentare | Without an object, aumentare takes essere: i prezzi sono aumentati.
14 P | Bisogna {risparmiare} energia. | We have to save energy. | inquinare; aumentare; vincere | risparmiare = to save money or energy. inquinare = to pollute.
15 S | Se fossi in te, non lo farei. | If I were you, I wouldn't do it.
16 S | Dipende dal tempo. | It depends on the weather.
17 S | Che cosa ne pensi? | What do you think about it?
18 L | Se me l'avessi detto prima, ti avrei aiutato. | If you had told me earlier, I would have helped you.
19 L | Le auto inquinano l'aria delle grandi città. | Cars pollute the air in big cities.
20 L | Secondo il giornale, il numero dei disoccupati è diminuito. | According to the newspaper, the number of unemployed has gone down.
`
