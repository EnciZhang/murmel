// Italian A1-A2. Units are learned in this order. Format:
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
`
