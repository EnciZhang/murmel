// Same line format as grammar.ts.

export const arbeit = `
11 S | Hast du kurz fünf Minuten für mich? | Do you have five minutes for me?
12 S | Ich schicke dir die Unterlagen bis heute Abend. | I'll send you the documents by this evening. | | bis = by a deadline.
13 S | Können wir das auf nächste Woche verschieben? | Can we move this to next week?
14 S | Ich bin gerade in einer Besprechung. | I'm in a meeting right now.
15 S | Vielen Dank für die rasche Antwort. | Thank you for the quick reply. | | rasch is a common word for quick in Swiss business writing.
16 S | Wer übernimmt das Protokoll? | Who's taking the minutes? | | das Protokoll = minutes of a meeting.
17 S | Fassen wir kurz zusammen. | Let's sum up briefly. | | zusammenfassen is separable.
18 S | Das liegt leider nicht in meiner Verantwortung. | Unfortunately that's not my responsibility.
19 S | Ich brauche noch etwas mehr Zeit dafür. | I need a bit more time for this.
20 S | Wie weit bist du mit dem Bericht? | How far along are you with the report?
21 S | Lass uns das später unter vier Augen besprechen. | Let's discuss this later in private. | | unter vier Augen = in private, literally under four eyes.
22 S | Da muss ich zuerst nachfragen. | I'll have to check first.
23 S | Ich habe nächste Woche frei. | I'm off next week.
24 S | Könnten Sie bitte etwas lauter sprechen? | Could you speak up a little, please?
25 S | Ich glaube, da liegt ein Missverständnis vor. | I think there's a misunderstanding. | | vorliegen is formal for "exist, be present".
26 S | Ich komme gleich darauf zurück. | I'll come back to that in a moment. | | auf etwas zurückkommen = come back to something.
27 S | Wir liegen gut im Zeitplan. | We're well on schedule. | | im Zeitplan liegen = be on schedule.
28 S | Ich freue mich auf die Zusammenarbeit. | I look forward to working together.
29 T | Nächste Woche bin ich im {Homeoffice}. | I'm working from home next week. | working from home | In German this is called Homeoffice, always with im.
30 T | Wir haben noch keine {Rückmeldung} vom Kunden. | We haven't had any feedback from the client yet. | feedback (die Rück…) | die Rückmeldung = feedback, reply.
31 T | Bitte {bestätigen} Sie den Termin. | Please confirm the appointment. | confirm
32 T | Die {Abteilung} hat zwölf Mitarbeitende. | The department has twelve employees. | department (die Ab…) | Mitarbeitende is a common gender-neutral form in Switzerland.
33 T | Ich möchte mich {weiterbilden}. | I'd like to do further training. | do further training (weiter…) | sich weiterbilden = continue one's professional education.
34 T | Der {Vertrag} ist unbefristet. | The contract is permanent. | contract | unbefristet = permanent, befristet = fixed-term.
35 T | Die Probezeit {dauert} drei Monate. | The probation period lasts three months. | last
36 T | Er hat letzte Woche {gekündigt}. | He resigned last week. | resign, give notice | kündigen = resign. jemandem kündigen = give someone notice.
37 T | Sie wurde zur Teamleiterin {befördert}. | She was promoted to team leader. | promote | jemanden befördern = promote someone.
38 T | Ich bin für die {Buchhaltung} verantwortlich. | I'm responsible for accounting. | accounting (die Buch…)
39 P | Wir müssen {Überstunden} machen. | We have to work overtime. | Oberstunden; Extrastunde; Mehrstunden | Überstunden machen = work overtime.
40 P | Ich vertrete Frau Keller während ihrer {Abwesenheit}. | I'm covering for Ms Keller during her absence. | Anwesenheit; Abreise; Abschaffung | jemanden vertreten = stand in for someone.
41 P | Das hat für uns höchste {Priorität}. | That has top priority for us. | Vorteil; Vorrat; Vorzug | Priorität haben = have priority.
42 P | Bei Fragen stehe ich Ihnen gern zur {Verfügung}. | If you have questions, I'm happy to help. | Hilfe; Antwort; Seite | A standard closing line in formal emails.
43 P | Wir sollten die Aufgaben besser {aufteilen}. | We should divide the tasks better. | austeilen; abteilen; mitteilen | aufteilen = split up. austeilen = hand out, mitteilen = inform.
44 P | Die Kosten sind höher {ausgefallen} als erwartet. | The costs turned out higher than expected. | gefallen; eingefallen; aufgefallen | ausfallen = turn out (also: be cancelled).
45 P | Könntest du mich bitte auf dem {Laufenden} halten? | Could you keep me up to date, please? | Neuesten; Laufen; Aktuellen | jemanden auf dem Laufenden halten = keep someone posted.
46 P | Ihr {Lohn} wird am 25. überwiesen. | Your salary is paid on the 25th. | Rechnung; Preis; Umsatz | der Lohn is the usual Swiss word for salary (Germany: das Gehalt).
47 P | Haben Sie Ihren {Lebenslauf} aktualisiert? | Have you updated your CV? | Lebensweg; Lebensstil; Lebensplan | der Lebenslauf = CV.
48 P | Wir haben uns auf ein Vorgehen {geeinigt}. | We agreed on how to proceed. | vereinbart; zugestimmt; entschlossen | sich einigen auf + accusative.
49 S | Ich melde mich wegen der ausgeschriebenen Stelle. | I'm getting in touch about the advertised position. | | eine Stelle ausschreiben = advertise a job.
50 S | Was sind Ihre Stärken und Schwächen? | What are your strengths and weaknesses?
51 S | Wie hoch sind Ihre Lohnvorstellungen? | What are your salary expectations?
52 S | Ich arbeite gern selbstständig, aber auch im Team. | I like working independently, but also in a team.
53 S | Anbei finden Sie die gewünschten Unterlagen. | Please find the requested documents attached.
54 S | Ich entschuldige mich für die späte Antwort. | I apologise for the late reply.
`

export const alltag = `
11 S | Wo finde ich hier die Eier? | Where can I find the eggs here?
12 S | Ich hätte gern zweihundert Gramm Käse. | I'd like two hundred grams of cheese.
13 S | Kann ich mit Karte bezahlen? | Can I pay by card?
14 S | Brauchen Sie ein Säckli? | Do you need a small bag? | | das Säckli is Swiss for a small bag. You will hear this at the till.
15 S | Ist hier noch frei? | Is this seat free?
16 S | Entschuldigung, wo muss ich umsteigen? | Excuse me, where do I have to change trains?
17 S | Der Zug hat zehn Minuten Verspätung. | The train is ten minutes late.
18 S | Ich nehme das Tagesmenü, bitte. | I'll have the set menu, please.
19 S | Wir hätten gern einen Tisch für vier Personen. | We'd like a table for four.
20 S | Stimmt so, danke. | Keep the change, thanks.
21 S | Was können Sie empfehlen? | What can you recommend?
22 S | Gern geschehen. | You're welcome.
23 S | Schönen Feierabend! | Have a nice evening after work! | | der Feierabend = the time after work. Colleagues say it when leaving.
24 S | Einen schönen Tag noch. | Have a nice day.
25 S | Wie wäre es mit Samstagabend? | How about Saturday evening?
26 S | Soll ich etwas mitbringen? | Should I bring anything?
27 S | Tut mir leid, ich habe schon etwas vor. | Sorry, I already have plans.
28 S | Das macht nichts. | It doesn't matter.
29 S | Könnten Sie mir den Weg zum Bahnhof zeigen? | Could you show me the way to the station?
30 S | Ich möchte das gern umtauschen. | I'd like to exchange this. | | umtauschen = exchange goods. austauschen = replace or share.
31 T | Ich fahre mit dem {Velo} ins Büro. | I cycle to the office. | bike (Swiss word) | das Velo is Swiss, das Fahrrad is used in Germany.
32 T | Hast du ein {Halbtax}? | Do you have a half-fare card? | half-fare card (Swiss word) | das Halbtax gives you half-price tickets on Swiss public transport.
33 T | Wo kann ich mein Auto {parkieren}? | Where can I park my car? | park (Swiss word) | parkieren is Swiss, parken is used in Germany.
34 T | Im Sommer mache ich gern {Ferien} am Meer. | In summer I like to go on holiday by the sea. | holiday (Swiss usage) | In Switzerland Ferien is used for all holidays, in Germany also Urlaub.
35 T | Zum Zmorge esse ich ein {Gipfeli}. | I have a croissant for breakfast. | croissant (Swiss word) | das Gipfeli = croissant; der Zmorge = breakfast in Swiss German.
36 T | Wir {grillieren} heute Abend im Garten. | We're having a barbecue in the garden tonight. | barbecue (Swiss verb) | grillieren is Swiss, grillen is used in Germany.
37 T | Kannst du bitte die {Spülmaschine} ausräumen? | Can you empty the dishwasher, please? | dishwasher (die Spül…) | Also: der Geschirrspüler.
38 T | Der Abfall kommt in den {Kehrichtsack}. | The rubbish goes in the refuse bag. | refuse bag (Swiss, Kehricht…) | In Zurich you buy official fee-paid bags, called Züri-Säcke.
39 T | Der Laden ist am Sonntag {geschlossen|zu}. | The shop is closed on Sundays. | closed
40 T | Kann ich die Hose {anprobieren}? | Can I try on the trousers? | try on
41 P | Das Tram fährt gleich ab, wir müssen uns {beeilen}. | The tram is about to leave, we have to hurry. | eilen; verspäten; beruhigen | sich beeilen = hurry.
42 P | Ich habe den Bus {verpasst}. | I missed the bus. | vermisst; verloren; verpackt | verpassen = miss a bus or chance. vermissen = miss a person.
43 P | Die Milch ist {abgelaufen}. | The milk is past its date. | ausgelaufen; verlaufen; weggelaufen | ablaufen = expire.
44 P | Können Sie mir einen {Zehner} wechseln? | Can you change a ten for me? | Zehntel; Zehn; Zehnten | der Zehner = a ten-franc note.
45 P | Mein Akku ist fast {leer}. | My battery is almost empty. | null; aus; fertig | der Akku ist leer = the battery is flat.
46 P | Hier hat es viele {Leute}. | There are lots of people here. | Volk; Menschheit; Leuten | es hat = there is, there are: a Swiss alternative to es gibt.
47 P | Kommst du {mit} ins Kino? | Are you coming along to the cinema? | bei; zu; an | mitkommen = come along.
48 S | Ich bin gleich da. | I'll be right there.
49 S | Lass dir Zeit. | Take your time.
50 S | Wie läuft es bei dir? | How are things going?
51 S | Wir sehen uns nächste Woche. | See you next week.
52 S | Ich habe mich verlaufen. | I've got lost. | | sich verlaufen = get lost on foot. sich verfahren = get lost driving.
53 S | Können Sie das bitte langsamer sagen? | Can you say that more slowly, please?
54 S | Könnten wir bitte Hochdeutsch sprechen? | Could we speak standard German, please? | | Useful when people switch to Swiss German.
`

export const wohnen = `
01 S | Ich interessiere mich für die Wohnung an der Seestrasse. | I'm interested in the flat on Seestrasse. | | Streets: an der Seestrasse in Switzerland, in der Seestrasse in Germany.
02 S | Wann kann man die Wohnung besichtigen? | When can one view the flat?
03 S | Sind die Nebenkosten inbegriffen? | Are the utilities included? | | die Nebenkosten = heating, water and similar costs. inbegriffen = included.
04 S | Der Wasserhahn tropft seit gestern. | The tap has been dripping since yesterday.
05 S | Könnten Sie jemanden vorbeischicken? | Could you send someone round?
06 S | Wir ziehen Ende März aus. | We're moving out at the end of March.
07 S | Ich bin neu hier eingezogen. | I've just moved in here.
08 S | Könnten Sie die Musik etwas leiser machen? | Could you turn the music down a little?
09 S | Ich möchte mich bei der Gemeinde anmelden. | I'd like to register with the municipality. | | After moving in Switzerland you have to register with your Gemeinde.
10 S | Welche Unterlagen muss ich mitbringen? | Which documents do I have to bring?
11 S | Ich brauche eine Bestätigung für meinen Arbeitgeber. | I need a confirmation for my employer.
12 S | Mein Ausweis läuft im Mai ab. | My permit expires in May. | | ablaufen = expire. der Ausweis = ID or permit.
13 T | Die {Miete} ist jeden Monat im Voraus fällig. | The rent is due every month in advance. | rent | fällig = due.
14 T | Der {Vermieter} hat die Heizung reparieren lassen. | The landlord had the heating repaired. | landlord | der Vermieter = landlord, der Mieter = tenant.
15 T | Wir müssen drei Monatsmieten {Kaution} bezahlen. | We have to pay a deposit of three months' rent. | deposit (die K…) | In Switzerland you will also see das Depot or die Mietkaution.
16 T | Die Wohnung hat einen {Balkon} mit Seesicht. | The flat has a balcony with a view of the lake. | balcony | die Seesicht = lake view.
17 T | Ich muss noch die {Steuererklärung} ausfüllen. | I still have to fill in the tax return. | tax return (die Steuer…)
18 T | Bitte {unterschreiben} Sie hier unten. | Please sign down here. | sign
19 T | Das Formular muss {vollständig} ausgefüllt sein. | The form must be completely filled in. | completely (voll…)
20 T | Ich möchte ein {Konto} eröffnen. | I would like to open an account. | account
21 T | Kann ich den Betrag {überweisen}? | Can I transfer the amount? | transfer
22 P | Der {Mietvertrag} läuft auf ein Jahr. | The rental contract runs for one year. | Mietpreis; Kaufvertrag; Mieter
23 P | Wir suchen einen {Nachmieter}. | We're looking for someone to take over the lease. | Vermieter; Vormieter; Untermieter | der Nachmieter = next tenant. In Switzerland you can leave early if you find one.
24 P | Die Wohnung ist ab {sofort} frei. | The flat is available immediately. | gleich; jetzig; bald | ab sofort = with immediate effect.
25 P | Bei der Übergabe wird ein {Protokoll} erstellt. | A record is made at the handover. | Prospekt; Projekt; Produkt | das Übergabeprotokoll lists the condition of the flat.
26 P | Der Aufenthaltsausweis muss {verlängert} werden. | The residence permit has to be extended. | verlangt; vergrössert; verschoben | verlängern = extend. verlangen = demand.
27 P | Gegen den Entscheid kann man {Einsprache} erheben. | You can lodge an objection to the decision. | Ansprache; Absprache; Aussprache | Einsprache erheben is the Swiss term (Germany: Einspruch einlegen).
28 P | Die {Frist} läuft Ende Monat ab. | The deadline expires at the end of the month. | Zeit; Pause; Dauer | die Frist = deadline. Ende Monat is Swiss usage.
29 P | Die Waschküche ist im {Untergeschoss}. | The laundry room is in the basement. | Dachgeschoss; Erdgeschoss; Obergeschoss | das Untergeschoss = basement, das Erdgeschoss = ground floor.
30 P | Bitte werfen Sie den Brief in den {Briefkasten}. | Please put the letter in the letterbox. | Schrank; Umschlag; Koffer
31 S | An wen muss ich mich wenden? | Who should I contact? | | sich wenden an + accusative.
32 S | Bis wann muss ich das einreichen? | By when do I have to submit this?
33 S | Ich habe noch keine Antwort erhalten. | I haven't received a reply yet.
34 S | Entschuldigen Sie die Störung. | Sorry to disturb you.
35 S | Wir möchten Sie zum Apéro einladen. | We'd like to invite you for drinks. | | der Apéro is a Swiss tradition of drinks and snacks with neighbours or colleagues.
`

export const gesundheit = `
01 S | Ich hätte gern einen Termin bei Frau Doktor Weber. | I'd like an appointment with Dr Weber.
02 S | Ich fühle mich seit ein paar Tagen nicht gut. | I haven't been feeling well for a few days.
03 S | Mir ist schwindlig. | I feel dizzy. | | Many feelings use the dative: mir ist kalt, mir ist schlecht.
04 S | Mir ist schlecht. | I feel sick. | | mir ist schlecht = I feel nauseous. Ich bin schlecht would mean I'm bad.
05 S | Ich habe mir den Fuss verstaucht. | I've sprained my foot. | | Body parts: dative pronoun + article, not mein.
06 S | Es tut hier weh. | It hurts here.
07 S | Wie oft muss ich das Medikament nehmen? | How often do I have to take the medicine?
08 S | Ich bin gegen Nüsse allergisch. | I'm allergic to nuts. | | allergisch gegen + accusative, also allergisch auf.
09 S | Können Sie mir etwas gegen Husten geben? | Can you give me something for a cough? | | Medicine is gegen an illness, not für.
10 S | Ich brauche ein Arztzeugnis. | I need a doctor's note. | | das Arztzeugnis is the Swiss term for a sick note.
11 S | Gute Besserung! | Get well soon!
12 S | Ich muss mich heute krankmelden. | I have to call in sick today. | | sich krankmelden = report sick.
13 T | Ich habe {Kopfschmerzen|Kopfweh}. | I have a headache. | headache
14 T | Sie hat hohes {Fieber}. | She has a high temperature. | fever
15 T | Ich habe mich {erkältet}. | I've caught a cold. | catch a cold | sich erkälten = catch a cold.
16 T | Der Arzt hat mir Tabletten {verschrieben}. | The doctor prescribed me tablets. | prescribe | verschreiben = prescribe.
17 T | Sie müssen sich gut {ausruhen}. | You need to rest well. | rest
18 T | Er hat sich das Bein {gebrochen}. | He broke his leg. | break | sich (dative) das Bein brechen.
19 T | Die {Untersuchung} dauert zwanzig Minuten. | The examination takes twenty minutes. | examination (die Unter…)
20 T | Ich mache regelmässig {Sport}. | I exercise regularly. | exercise
21 T | Nehmen Sie die Tabletten vor dem {Essen}. | Take the tablets before eating. | meal
22 P | Dafür brauchen Sie ein {Rezept}. | You need a prescription for that. | Rezeption; Quittung; Rechnung | das Rezept = prescription (also: recipe).
23 P | Die Wunde ist gut {verheilt}. | The wound has healed well. | geheizt; vergangen; geholt | verheilen = heal up.
24 P | Ich möchte mich {impfen} lassen. | I'd like to get vaccinated. | geimpft; zu impfen; impfend | sich impfen lassen = get vaccinated.
25 P | Er wurde ins Spital {eingeliefert}. | He was taken to hospital. | geliefert; ausgeliefert; abgeliefert | das Spital is Swiss for hospital (Germany: das Krankenhaus).
26 P | Meine {Franchise} beträgt 2500 Franken. | My deductible is 2,500 francs. | Prämie; Gebühr; Miete | die Franchise = the yearly amount you pay before Swiss health insurance starts.
27 P | Ich habe mich wieder {erholt}. | I've recovered. | geholt; wiederholt; überholt | sich erholen = recover, relax.
28 P | Das Medikament hat starke {Nebenwirkungen}. | The medicine has strong side effects. | Nebenkosten; Nebensachen; Auswirkung | die Nebenwirkung = side effect.
29 P | Man sollte viel Wasser {trinken}. | You should drink a lot of water. | schlucken; giessen; essen
30 S | Ich möchte die Prämien vergleichen. | I'd like to compare the premiums. | | die Prämie = monthly insurance premium.
31 S | Seit wann haben Sie diese Beschwerden? | How long have you had these symptoms? | | die Beschwerden (plural) = symptoms. eine Beschwerde = a complaint.
32 S | Ich mache mir Sorgen um dich. | I'm worried about you. | | sich (dative) Sorgen machen um + accusative.
`

export const medien = `
01 T | Die {Bevölkerung} wächst jedes Jahr. | The population grows every year. | population
02 T | Die Partei hat die {Wahlen} gewonnen. | The party won the elections. | elections
03 T | Über die Vorlage wird im Juni {abgestimmt}. | The proposal will be voted on in June. | vote (ab…) | abstimmen über = vote on an issue. wählen = elect people.
04 T | Der {Bundesrat} hat neue Regeln beschlossen. | The Federal Council has decided on new rules. | Swiss government | der Bundesrat = the seven-member Swiss government.
05 T | Die Preise sind im letzten Jahr {gestiegen}. | Prices rose last year. | rise
06 T | Die {Umwelt} leidet unter dem Verkehr. | The environment suffers from traffic. | environment
07 T | Der {Klimawandel} betrifft uns alle. | Climate change affects us all. | climate change (der Klima…)
08 T | Viele junge Leute {engagieren} sich politisch. | Many young people are politically active. | get involved | sich engagieren = be actively involved.
09 T | Die {Gesellschaft} verändert sich schnell. | Society is changing quickly. | society
10 T | Der Film {handelt} von einer Familie in Bern. | The film is about a family in Bern. | be about | handeln von + dative = be about (films, books).
11 P | Die Regierung will die Steuern {senken}. | The government wants to lower taxes. | sinken; versinken; steigen | senken = lower something. sinken = go down by itself.
12 P | Die Temperaturen {sinken} am Wochenende. | Temperatures will drop at the weekend. | senken; steigern; erhöhen | sinken = go down by itself. senken needs an object.
13 P | Das Unternehmen baut 200 Stellen {ab}. | The company is cutting 200 jobs. | auf; aus; an | abbauen = cut, reduce. aufbauen = build up.
14 P | Der Unfall {ereignete} sich am frühen Morgen. | The accident happened early in the morning. | passierte; geschah; stattfand | sich ereignen = occur. Only this verb is reflexive.
15 P | Die Ursache ist noch {unklar}. | The cause is still unclear. | klarlos; ungeklart; erklärt
16 P | Nach {Angaben} der Polizei wurde niemand verletzt. | According to the police, nobody was injured. | Ausgaben; Aufgaben; Eingaben | nach Angaben + genitive = according to.
17 P | Die Ausstellung findet im Kunsthaus {statt}. | The exhibition is taking place at the Kunsthaus. | an; ab; vor | stattfinden = take place.
18 P | Der Vorschlag stiess auf {Widerstand}. | The proposal met with resistance. | Rückstand; Gegenteil; Abstand | auf Widerstand stossen = meet with resistance.
19 P | Die Zahlen {beziehen} sich auf das letzte Jahr. | The figures refer to last year. | betreffen; handeln; erziehen | sich beziehen auf + accusative = refer to.
20 P | Das Gesetz wurde mit grosser Mehrheit {angenommen}. | The law was passed by a large majority. | aufgenommen; genommen; übernommen | ein Gesetz annehmen = pass a law.
21 P | Die Nachfrage ist grösser als das {Angebot}. | Demand is greater than supply. | Gebot; Verbot; Anbieter | Angebot und Nachfrage = supply and demand.
22 P | Die Autorin wurde mit einem Preis {ausgezeichnet}. | The author was awarded a prize. | gezeichnet; bezeichnet; verzeichnet | auszeichnen = give an award to.
23 P | Der Artikel ist gestern {erschienen}. | The article came out yesterday. | geschienen; gescheint; ersetzt | erscheinen = be published, appear.
24 P | Es {herrscht} grosse Unsicherheit. | There is great uncertainty. | regiert; macht; steht | es herrscht = there is (a mood or condition).
25 P | Die Folgen sind noch nicht {absehbar}. | The consequences can't be predicted yet. | sehbar; übersichtlich; ansehnlich | absehbar = foreseeable.
26 S | Hast du die Nachrichten gesehen? | Have you seen the news?
27 S | Worum geht es in dem Buch? | What is the book about?
28 S | Ich kann dir die Serie nur empfehlen. | I can really recommend the series.
29 S | Das habe ich in der Zeitung gelesen. | I read that in the newspaper.
30 S | Der Artikel hat mich zum Nachdenken gebracht. | The article made me think.
31 S | Das Ende hat mich enttäuscht. | The ending disappointed me.
32 S | Die Handlung ist spannend, aber etwas unrealistisch. | The plot is exciting but a bit unrealistic.
`

export const wortschatz = `
> Similar verbs, different meanings.
01 P | Ich {weiss} nicht, wo er wohnt. | I don't know where he lives. | kenne; kann; merke | wissen + clause or fact, kennen + person, place or thing.
02 P | {Kennst} du ein gutes Restaurant hier? | Do you know a good restaurant here? | Weisst; Kannst; Erkennst | kennen + person, place or thing, wissen + clause or fact.
03 P | Kannst du mir dein Velo {leihen}? | Can you lend me your bike? | mieten; vermieten; verlieren | jemandem etwas leihen = lend. sich etwas leihen = borrow.
04 P | Ich habe es noch nicht {bemerkt}. | I hadn't noticed it yet. | angemerkt; bemerkbar; aufgemerkt | bemerken = notice. sich etwas merken = remember, memorise.
05 P | Das kann ich mir nie {merken}. | I can never remember that. | bemerken; erinnern; gedenken | sich (dative) etwas merken = keep in mind.
06 P | Ich {erinnere} mich gut an diesen Tag. | I remember that day well. | merke; denke; vergesse | sich erinnern an + accusative.
07 P | Wir müssen das Problem {lösen}. | We have to solve the problem. | losen; auslösen; erlösen | ein Problem lösen = solve a problem.
08 P | Ich habe beschlossen, weniger zu {arbeiten}. | I've decided to work less. | erarbeiten; bearbeiten; verarbeiten | bearbeiten = edit or process something, verarbeiten = process, digest.
09 P | Könntest du den Text noch {überarbeiten}? | Could you revise the text? | arbeiten; verarbeiten; erarbeiten | überarbeiten = revise.
10 P | Er hat mir {versprochen}, pünktlich zu sein. | He promised me to be on time. | gesprochen; besprochen; widersprochen | versprechen = promise, besprechen = discuss, widersprechen = contradict.
11 P | Wir haben den Plan ausführlich {besprochen}. | We discussed the plan in detail. | versprochen; gesprochen; entsprochen | besprechen + accusative = discuss.
12 P | Das {entspricht} nicht meinen Erwartungen. | That doesn't meet my expectations. | verspricht; bespricht; spricht | entsprechen + dative = correspond to, meet.
13 P | Sie hat die Prüfung {bestanden}. | She passed the exam. | gestanden; verstanden; entstanden | eine Prüfung bestehen = pass. eine Prüfung ablegen = sit an exam.
14 P | Er ist durch die Prüfung {gefallen}. | He failed the exam. | gefehlt; verfallen; ausgefallen | durchfallen = fail an exam.
15 P | Wie ist das Missverständnis {entstanden}? | How did the misunderstanding arise? | bestanden; verstanden; gestanden | entstehen = arise, come about.
16 P | Ich habe die Einladung {abgelehnt}. | I declined the invitation. | gelehnt; angelehnt; abgelegt | ablehnen = decline, reject.
17 P | Sie konnte mich {überzeugen}. | She was able to convince me. | erzeugen; bezeugen; überziehen | überzeugen = convince.
18 P | Er hat mich {überredet} mitzukommen. | He talked me into coming along. | geredet; verredet; beredet | überreden = persuade someone to do something.
19 P | Wir haben uns gut {unterhalten}. | We had a good chat. | gehalten; erhalten; behalten | sich unterhalten = chat, talk.
20 P | Du darfst das Buch {behalten}. | You can keep the book. | erhalten; enthalten; anhalten | behalten = keep, erhalten = receive, enthalten = contain.
21 P | Das Getränk {enthält} viel Zucker. | The drink contains a lot of sugar. | behält; erhält; unterhält | enthalten = contain.
22 P | Ich habe ihn auf der Strasse {getroffen}. | I met him in the street. | betroffen; übertroffen; getreten | treffen = meet, betreffen = concern, übertreffen = surpass.
> Everyday B2 words worth having ready.
23 T | Das ist mir {peinlich}. | That's embarrassing for me. | embarrassing | etwas ist jemandem (dative) peinlich.
24 T | Sie ist sehr {zuverlässig}. | She is very reliable. | reliable
25 T | Das kommt mir {bekannt} vor. | That seems familiar to me. | familiar | jemandem (dative) bekannt vorkommen.
26 T | Er war sehr {überrascht}. | He was very surprised. | surprised
27 T | Ich bin total {erschöpft}. | I'm totally exhausted. | exhausted (er…)
28 T | Das war ein {Missverständnis}. | That was a misunderstanding. | misunderstanding
29 T | Die {Umgebung} ist wunderschön. | The surroundings are beautiful. | surroundings (die Um…)
30 T | Er ist sehr {ehrgeizig}. | He's very ambitious. | ambitious (ehr…)
31 T | Das ist {selbstverständlich}. | That goes without saying. | goes without saying (selbst…)
32 T | Ich habe {zufällig} deine Schwester getroffen. | I met your sister by chance. | by chance
33 T | Wir sollten das {rechtzeitig} planen. | We should plan that in good time. | in good time (recht…)
34 T | Sie hat {wahrscheinlich} recht. | She's probably right. | probably (wahr…)
35 T | Das ist eine {Ausnahme}. | That's an exception. | exception
36 T | Was ist der {Unterschied}? | What's the difference? | difference
37 T | Ich habe keine {Ahnung}. | I have no idea. | idea (die Ah…) | keine Ahnung haben = have no idea.
38 T | Das ist {allerdings} richtig. | That is indeed right. | indeed (aller…) | allerdings = indeed, or however at the start of a restriction.
39 T | Er hat das {absichtlich} gemacht. | He did it on purpose. | on purpose (ab…)
40 T | Das {lohnt} sich auf jeden Fall. | It's definitely worth it. | be worth it | sich lohnen = be worth it.
> False friends: these words do not mean what they look like in English.
41 P | Ich möchte einen Kaffee {bekommen}. | I would like to get a coffee. | werden; geworden; bekannt | bekommen = get, receive. werden = become.
42 P | Er ist {tatsächlich} gekommen. | He actually came. | aktuell; eventuell; akut | tatsächlich = actually. aktuell = current.
43 P | Ich komme {eventuell} später. | I might come later. | schliesslich; endlich; aktuell | eventuell = possibly. schliesslich = eventually, after all.
44 P | {Schliesslich} haben wir uns geeinigt. | Eventually we came to an agreement. | Eventuell; Aktuell; Zuerst | schliesslich = eventually. eventuell = possibly.
45 P | Sie ist sehr {sensibel}. | She is very sensitive. | sinnvoll; vernünftig; sensationell | sensibel = sensitive. vernünftig = sensible.
46 P | Das war eine {vernünftige} Entscheidung. | That was a sensible decision. | sensible; sinnliche; empfindliche | vernünftig = sensible. sensibel = sensitive.
47 P | Mein {Chef} ist heute nicht da. | My boss isn't in today. | Koch; Kopf; Kellner | der Chef = boss. der Koch = cook, chef.
48 P | Das ist ein {bekannter} Schriftsteller. | He's a well-known writer. | bekannte; bekanntes; bekannten | bekannt = well-known. It takes -er after ein with a masculine noun.
49 P | Ich habe eine {Quittung} verlangt. | I asked for a receipt. | Rezept; Rate; Rente | die Quittung = receipt. das Rezept = recipe or prescription.
50 P | Die Firma {existiert} seit 1950. | The company has existed since 1950. | exisiert; existet; existent | Verbs from Latin end in -ieren: existieren.
`

export const redewendung = `
> Learn idioms as a whole. They make you sound natural.
01 S | Ich drücke dir die Daumen. | I'll keep my fingers crossed for you. | | Literally: I press my thumbs for you.
02 S | Das ist mir egal. | I don't care. | | etwas ist jemandem (dative) egal.
03 S | Ich verstehe nur Bahnhof. | It's all Greek to me. | | Literally: I only understand train station. Informal.
04 S | Mach dir keine Sorgen. | Don't worry.
05 S | Das ist nicht mein Ding. | That's not my thing.
06 S | Ich habe die Nase voll. | I'm fed up. | | Literally: I have my nose full. Informal.
07 S | Das geht mir auf die Nerven. | That gets on my nerves.
08 S | Da hast du Glück gehabt. | You were lucky there.
09 S | Ich bin gespannt. | I'm curious to see. | | gespannt auf + accusative = eager to find out.
10 S | Das ist halt so. | That's just how it is. | | halt shows that something can't be changed.
11 S | Na ja, es geht so. | Well, it's so-so.
12 S | Das kann doch nicht wahr sein! | That can't be true! | | doch adds surprise or protest.
13 S | Genau, das meine ich auch. | Exactly, that's what I think too.
14 S | Von mir aus gern. | Fine by me. | | von mir aus = as far as I'm concerned.
15 S | Lass uns in Ruhe darüber reden. | Let's talk about it calmly. | | in Ruhe = calmly, without rushing.
16 S | Ich habe es eilig. | I'm in a hurry.
17 S | Du hast den Nagel auf den Kopf getroffen. | You've hit the nail on the head.
18 S | Übung macht den Meister. | Practice makes perfect.
19 S | Aller Anfang ist schwer. | Every beginning is hard.
20 S | Ende gut, alles gut. | All's well that ends well.
21 P | Das ist nur die Spitze des {Eisbergs}. | That's only the tip of the iceberg. | Berges; Schnees; Eises
22 P | Er hat zwei linke {Hände}. | He's all thumbs. | Füsse; Arme; Augen | zwei linke Hände haben = be clumsy with practical tasks.
23 P | Wir sitzen alle im selben {Boot}. | We're all in the same boat. | Zug; Haus; Bett
24 P | Das ist ein {Katzensprung} von hier. | It's a stone's throw from here. | Hundesprung; Mausesprung; Weitsprung | Literally: a cat's jump.
25 P | Ich habe einen {Kater}. | I have a hangover. | Hund; Hahn; Fisch | der Kater = hangover (literally: tomcat). Informal.
26 P | Er ist ins {Fettnäpfchen} getreten. | He put his foot in it. | Fass; Wasser; Feuerchen | ins Fettnäpfchen treten = make a social blunder.
27 P | Mir fällt die {Decke} auf den Kopf. | I'm going stir-crazy at home. | Wand; Tür; Lampe | Literally: the ceiling is falling on my head.
28 P | Sie nimmt kein {Blatt} vor den Mund. | She doesn't mince her words. | Papier; Buch; Wort | Literally: she doesn't put a leaf in front of her mouth.
29 P | Das ist Schnee von {gestern}. | That's old news. | heute; morgen; früher | Literally: that's yesterday's snow.
30 P | Wir müssen in den sauren {Apfel} beissen. | We have to bite the bullet. | Zitrone; Käse; Gurke | Literally: bite into the sour apple.
31 P | Jetzt geht es um die {Wurst}. | Now it's do or die. | Suppe; Butter; Pizza | Literally: now it's about the sausage. Informal.
32 P | Er macht aus einer Mücke einen {Elefanten}. | He makes a mountain out of a molehill. | Löwen; Berg; Hund | Literally: he makes an elephant out of a mosquito.
33 P | Hast du Tomaten auf den {Augen}? | Are you blind? It's right there. | Ohren; Händen; Füssen | Literally: to have tomatoes on your eyes. Informal.
34 P | Ich stehe auf dem {Schlauch}. | I'm drawing a blank. | Bahnhof; Dach; Stuhl | Literally: I'm standing on the hose. Informal.
35 P | Das ist nicht das Gelbe vom {Ei}. | It's not exactly brilliant. | Huhn; Käse; Kuchen | Literally: that's not the yolk of the egg.
> Small words that change the tone: doch, mal, ja, eben, eigentlich, schon.
36 P | Komm {doch} mit! | Why don't you come along! | denn; ob; etwa | doch makes an invitation friendly and encouraging.
37 P | Kannst du mir {mal} helfen? | Can you give me a hand? | einst; je; mals | mal makes a request casual.
38 P | Was machst du {denn} hier? | What are you doing here? | ob; dann; weil | denn in a question shows interest or surprise.
39 P | Du kommst nicht? {Doch}! | You're not coming? Yes, I am! | Ja; Nein; Eben | doch contradicts a negative question or statement.
40 P | Wie heisst du {eigentlich}? | What's your name, by the way? | endlich; einzeln; eigen | eigentlich makes a question casual: by the way.
`
