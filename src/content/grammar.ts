// One exercise per line. Format, with fields separated by " | ":
//   > rule                                      explanation used by the lines below it
//   01 T | text {answer|also ok} | English | hint | own explanation     type the gap
//   01 P | text {answer} | English | wrong; wrong; wrong | explanation  pick the answer
//   01 O | start / chunk / chunk. | English | other order | explanation put in order
//   01 S | German | English | | explanation                             say it aloud
// Hint, options and explanation are optional. Numbers must never change: progress is stored against them.

export const kasus = `
> Wohin? (movement) takes the accusative, wo? (location) takes the dative.
11 T | Leg die Schlüssel bitte auf {den} Tisch. | Please put the keys on the table. | der Tisch
12 T | Die Schlüssel liegen auf {dem} Tisch. | The keys are on the table. | der Tisch
13 T | Wir gehen heute Abend {ins|in das} Kino. | We're going to the cinema tonight. | in + das Kino
14 T | Gestern waren wir {im|in dem} Kino. | We were at the cinema yesterday. | in + das Kino
15 P | Stell die Pflanze neben {das Fenster}. | Put the plant next to the window. | dem Fenster; den Fenster; der Fenster
16 P | Die Pflanze steht neben {dem Fenster}. | The plant is next to the window. | das Fenster; den Fenster; des Fensters
17 P | Die Kinder sitzen schon {am Tisch}. | The children are already sitting at the table. | an den Tisch; an der Tisch; auf den Tisch
18 T | Häng deinen Mantel in {den} Schrank. | Hang your coat in the wardrobe. | der Schrank
19 P | Wir fahren im Sommer {ans Meer}. | We're going to the seaside in summer. | am Meer; an der Meer; im Meer
20 P | Das Café ist gleich hinter {der Kirche}. | The café is right behind the church. | die Kirche; dem Kirche; den Kirche
21 T | Die Katze schläft unter {dem} Bett. | The cat is sleeping under the bed. | das Bett
22 T | Die Katze ist unter {das} Bett gelaufen. | The cat ran under the bed. | das Bett
> These prepositions always take the dative: aus, bei, mit, nach, seit, von, zu, gegenüber.
23 T | Ich fahre jeden Tag mit {dem} Zug zur Arbeit. | I take the train to work every day. | der Zug
24 T | Nach {der} Arbeit gehe ich oft schwimmen. | I often go swimming after work. | die Arbeit
25 T | Ich muss heute noch {zum|zu dem} Arzt. | I still have to go to the doctor today. | zu + der Arzt
26 T | Sie wohnt noch bei {ihren} Eltern. | She still lives with her parents. | ihr
27 P | Das ist ein Geschenk von {meinen Freunden}. | This is a present from my friends. | meine Freunde; meiner Freunde; meinen Freunde | von + dative. In the dative plural the noun also takes -n: den Freunden.
28 P | Der Bahnhof liegt gegenüber {dem Hotel}. | The station is opposite the hotel. | das Hotel; des Hotels; den Hotel
29 T | Seit {dem} Umzug habe ich kaum Zeit. | I've hardly had any time since the move. | der Umzug
30 T | Er kommt gerade aus {der} Schweiz zurück. | He's just coming back from Switzerland. | die Schweiz
> These prepositions always take the accusative: durch, für, gegen, ohne, um, bis.
31 T | Ohne {meinen} Kalender wäre ich verloren. | I'd be lost without my calendar. | mein
32 T | Wir sind durch {den} Wald spaziert. | We walked through the forest. | der Wald
33 T | Das Geschenk ist für {ihn}. | The present is for him. | er
34 T | Hast du etwas gegen {diesen} Vorschlag? | Do you have anything against this suggestion? | dieser
35 P | Die Sitzordnung um {den Tisch} ist egal. | The seating order around the table doesn't matter. | dem Tisch; der Tisch; des Tisches
> These verbs take a dative object: helfen, danken, gefallen, gehören, antworten, folgen, passen, schmecken, zuhören, vertrauen.
36 T | Ich danke {Ihnen} für Ihre schnelle Antwort. | Thank you for your quick reply. | Sie (formal)
37 T | Die neue Wohnung gefällt {uns} sehr. | We like the new flat a lot. | wir
38 P | Bitte antworten Sie {dem Kunden} noch heute. | Please reply to the client today. | den Kunden; der Kunde; dem Kunde | antworten + dative, and der Kunde is an n-noun: dem Kunden.
39 T | Passt {dir} Donnerstag um zehn? | Does Thursday at ten suit you? | du
40 T | Schmeckt {euch} das Essen? | Do you like the food? | ihr
41 P | Ich vertraue {meiner Ärztin}. | I trust my doctor. | meine Ärztin; meinen Ärztin; meines Arztes
42 T | Hör {mir} bitte kurz zu. | Please listen to me for a moment. | ich
43 T | Das Kleid steht {ihr} wirklich gut. | The dress really suits her. | sie (she) | jemandem stehen = suit someone, with the dative.
44 T | Es tut {mir} leid, dass ich zu spät bin. | I'm sorry I'm late. | ich | es tut jemandem leid, with the dative.
> wegen, trotz, während, statt, innerhalb, ausserhalb and aufgrund take the genitive in standard German.
45 P | Aufgrund {des schlechten Wetters} fällt das Fest aus. | The party is cancelled due to the bad weather. | dem schlechten Wetter; das schlechte Wetter; der schlechten Wetters
46 T | Bitte antworten Sie innerhalb {einer} Woche. | Please reply within a week. | eine
47 P | Statt {eines Autos} haben wir zwei Velos gekauft. | Instead of a car we bought two bikes. | eines Auto; einen Auto; einer Auto
48 P | Ausserhalb {der Bürozeiten} erreichen Sie uns per E-Mail. | Outside office hours you can reach us by email. | die Bürozeiten; den Bürozeiten; des Bürozeiten
49 P | Das ist das Büro {meines Chefs}. | That's my boss's office. | meinem Chef; meinen Chef; meiner Chef | Possession: masculine genitive takes -es on the article and -s on the noun.
50 T | Am Ende {des} Monats wird abgerechnet. | Accounts are settled at the end of the month. | der Monat
> n-nouns (der Kollege, Kunde, Herr, Nachbar, Student, Name) add -n or -en in every case except the nominative singular.
51 P | Kennst du {Herrn Müller}? | Do you know Mr Müller? | Herr Müller; Herren Müller; Herrm Müller
52 P | Ich habe unseren {Nachbarn} getroffen. | I met our neighbour. | Nachbar; Nachbars; Nachbarer
53 P | Fragen Sie bitte meinen {Kollegen}. | Please ask my colleague. | Kollege; Kolleges; Kollegem
54 P | Er hat sich mit einem {Studenten} unterhalten. | He talked to a student. | Student; Studentem; Studentes
> Two objects: the person is dative, the thing is accusative.
55 P | Ich habe {meiner Schwester} ein Buch geschenkt. | I gave my sister a book. | meine Schwester; meinen Schwester; meines Schwester
56 T | Kannst du {ihm} die Adresse schicken? | Can you send him the address? | er
57 T | Zeigen Sie {mir} bitte Ihren Ausweis. | Please show me your ID. | ich
`

export const endungen = `
> After der, die, das, dieser, jeder: -e in the nominative singular (and in the accusative feminine and neuter), otherwise -en.
11 T | Der {neue} Mitarbeiter fängt am Montag an. | The new employee starts on Monday. | neu
12 T | Hast du den {neuen} Mitarbeiter schon kennengelernt? | Have you met the new employee yet? | neu
13 T | Das {kleine} Café am See ist mein Lieblingsort. | The little café by the lake is my favourite place. | klein
14 T | Ich nehme die {rote} Jacke. | I'll take the red jacket. | rot
15 T | Mit der {neuen} Software geht alles schneller. | Everything is faster with the new software. | neu
16 T | Die {meisten} Leute hier sprechen Englisch. | Most people here speak English. | meist-
17 T | Jedes {neue} Mitglied bekommt einen Ausweis. | Every new member gets a card. | neu
18 T | Wegen des {starken} Regens blieben wir drinnen. | We stayed inside because of the heavy rain. | stark
19 T | Wir treffen uns vor dem {alten} Rathaus. | We're meeting in front of the old town hall. | alt
20 T | Diese {alten} Fotos sind wunderschön. | These old photos are beautiful. | alt
21 T | Welcher {freie} Termin passt Ihnen am besten? | Which free slot suits you best? | frei
22 T | Am {nächsten} Tag schien wieder die Sonne. | The next day the sun was shining again. | nächst-
> After ein, kein, mein: the adjective shows the gender where the article does not (-er masculine, -es neuter). In the dative and genitive always -en.
23 T | Das war ein {langer} Tag. | That was a long day. | lang
24 T | Ich habe ein {kleines} Problem. | I have a small problem. | klein
25 T | Sie hat eine {interessante} Frage gestellt. | She asked an interesting question. | interessant
26 T | Wir haben einen {guten} Eindruck von ihm. | We have a good impression of him. | gut
27 T | Er wohnt in einem {ruhigen} Quartier. | He lives in a quiet neighbourhood. | ruhig
28 T | Das ist mein {ältester} Freund. | That's my oldest friend. | ältest-
29 T | Ihr {jüngstes} Kind geht schon in die Schule. | Her youngest child already goes to school. | jüngst-
30 T | Leider habe ich keine {guten} Nachrichten. | Unfortunately I don't have any good news. | gut | After keine, meine, deine in the plural, the adjective takes -en.
31 T | Meine {besten} Freunde wohnen im Ausland. | My best friends live abroad. | best- | After meine in the plural, the adjective takes -en.
32 T | Nach einer {kurzen} Pause ging es weiter. | After a short break we carried on. | kurz
33 T | Das ist die Meinung eines {erfahrenen} Arztes. | That is the opinion of an experienced doctor. | erfahren
34 T | Ich suche einen {günstigen} Flug nach Rom. | I'm looking for a cheap flight to Rome. | günstig
> With no article, the adjective takes the ending der, die or das would have (genitive masculine and neuter: -en).
35 T | {Frisches} Brot schmeckt am besten. | Fresh bread tastes best. | frisch
36 T | Ich hätte gern {kaltes} Wasser. | I'd like cold water. | kalt
37 T | Hier gibt es {gute} Restaurants. | There are good restaurants here. | gut
38 T | Wir suchen Leute mit {guten} Deutschkenntnissen. | We're looking for people with good German skills. | gut
39 T | {Alter} Käse hat mehr Geschmack. | Mature cheese has more flavour. | alt
40 T | Aus {verschiedenen} Gründen habe ich abgelehnt. | I declined for various reasons. | verschieden
41 T | Mit {grosser} Freude nehmen wir die Einladung an. | We accept the invitation with great pleasure. | gross
42 T | {Lieber} Thomas, danke für deine Nachricht. | Dear Thomas, thanks for your message. | lieb
43 T | Sehr {geehrte} Frau Keller | Dear Ms Keller | geehrt | A formal letter opens with Sehr geehrte Frau or Sehr geehrter Herr.
44 T | Sehr {geehrter} Herr Meier | Dear Mr Meier | geehrt | A formal letter opens with Sehr geehrte Frau or Sehr geehrter Herr.
45 T | Bei {starkem} Wind fährt die Seilbahn nicht. | The cable car doesn't run in strong wind. | stark
> After viele, einige, wenige, mehrere and numbers, use plural endings without an article: -e in the nominative and accusative, -en in the dative.
46 T | Einige {wichtige} Punkte fehlen noch. | Some important points are still missing. | wichtig
47 T | Sie hat drei {kleine} Kinder. | She has three small children. | klein
48 T | In vielen {grossen} Städten sind Wohnungen teuer. | Flats are expensive in many big cities. | gross
49 T | Wir haben mehrere {gute} Bewerbungen bekommen. | We received several good applications. | gut
> After etwas, nichts, viel and wenig the adjective becomes a noun: capital letter and -es. After alles it takes -e.
50 T | Gibt es etwas {Neues}? | Is there anything new? | neu
51 T | Ich habe heute nichts {Besonderes} vor. | I have nothing special planned today. | besonders
52 T | Ich wünsche dir alles {Gute} zum Geburtstag. | Happy birthday, all the best. | gut
53 T | Wir haben viel {Interessantes} gelernt. | We learned many interesting things. | interessant
> Adjectives and participles used as nouns keep their adjective endings.
54 P | Ein {Bekannter} von mir arbeitet dort. | An acquaintance of mine works there. | Bekannte; Bekannten; Bekanntes
55 P | Alle {Angestellten} haben frei bekommen. | All the employees got the day off. | Angestellte; Angestellter; Angestelltem
56 P | Als {Selbstständige} muss sie viel organisieren. | As a self-employed woman she has to organise a lot. | Selbstständiger; Selbstständigen; Selbstständig
`

export const wort = `
> In a subordinate clause (weil, dass, ob, wenn, obwohl, bevor …) the conjugated verb goes to the end.
11 O | Ich glaube, dass / wir / uns / schon / kennen. | I think we already know each other.
12 O | Ruf mich an, sobald / du / zu Hause / bist. | Call me as soon as you're home.
13 O | Bevor / ich / nach Zürich / gezogen / bin, wohnte ich in Genf. | Before I moved to Zurich, I lived in Geneva.
14 O | Obwohl / er / viel / gelernt / hat, war die Prüfung schwer. | Although he studied a lot, the exam was hard.
15 O | Ich frage mich, warum / sie / nicht / geantwortet / hat. | I wonder why she didn't reply.
16 O | Sag mir Bescheid, falls / du / Hilfe / brauchst. | Let me know if you need help.
17 O | Sie fragt, ob / wir / am Freitag / Zeit / haben. | She's asking whether we have time on Friday.
18 O | Während / ich / gekocht / habe, hat er den Tisch gedeckt. | While I was cooking, he set the table.
19 O | Es freut mich, dass / es / dir / besser / geht. | I'm glad that you're feeling better.
20 O | Kannst du mir erklären, wie / das / funktioniert? | Can you explain to me how that works?
> In a main clause the conjugated verb is always in second position. If something else comes first, the subject follows the verb.
21 O | Letztes Jahr / sind / wir / nach Japan / geflogen. | Last year we flew to Japan.
22 O | Leider / habe / ich / heute / keine Zeit. | Unfortunately I don't have time today.
23 O | Vielleicht / kommt / sie / später / noch. | Maybe she'll still come later.
24 O | Als ich ankam, / war / das Büro / schon / geschlossen. | When I arrived, the office was already closed.
25 O | Um pünktlich zu sein, / nehme / ich / den früheren Zug. | To be on time, I'll take the earlier train.
26 O | Trotzdem / möchte / ich / es / versuchen. | I would like to try it anyway.
27 O | Zuerst / müssen / wir / die Daten / prüfen. | First we have to check the data.
28 O | Ausserdem / sollten / wir / das Budget / besprechen. | We should also discuss the budget.
29 O | Wenn du willst, / kann / ich / dir / helfen. | If you want, I can help you.
30 O | Deshalb / habe / ich / mich / beworben. | That's why I applied.
> Separable prefixes go to the end of a main clause, but join the verb again in a subordinate clause.
31 O | Ich / rufe / dich / morgen / an. | I'll call you tomorrow.
32 O | Der Zug / fährt / um acht Uhr / ab. | The train leaves at eight.
33 O | Weisst du, wann / der Film / anfängt? | Do you know when the film starts?
34 O | Bitte / füllen / Sie / dieses Formular / aus. | Please fill in this form.
35 O | Ich habe vergessen, / das Licht / auszuschalten. | I forgot to turn off the light. | | With a separable verb, zu goes between the prefix and the verb: auszuschalten.
36 O | Er hat versprochen, / mich / heute / zurückzurufen. | He promised to call me back today. | | With a separable verb, zu goes between the prefix and the verb: zurückzurufen.
> zu + infinitive goes at the end. Modal verbs, lassen, sehen and hören do not use zu.
37 O | Ich habe keine Lust, / heute / zu / kochen. | I don't feel like cooking today.
38 O | Es ist wichtig, / genug / zu / schlafen. | It's important to sleep enough.
39 O | Wir haben vor, / im Frühling / umzuziehen. | We're planning to move in spring. | | Separable verbs put zu in the middle: umzuziehen.
40 O | Ich lasse / mir / morgen / die Haare / schneiden. | I'm getting my hair cut tomorrow. | mir die Haare morgen schneiden | sich etwas machen lassen = have something done. No zu.
41 P | Ich habe vergessen, dich {anzurufen}. | I forgot to call you. | zu anrufen; anrufen; angerufen | With a separable verb, zu goes between the prefix and the verb: anzurufen.
42 P | Du {brauchst nicht} zu kommen. | You don't need to come. | musst nicht; kannst nicht; sollst nicht | brauchen + nicht + zu + infinitive. The modal verbs never take zu.
> Pronouns come early, right after the verb. With two pronouns, the accusative comes first.
43 O | Kannst du / es / mir / bitte / erklären? | Can you explain it to me, please?
44 O | Ich schicke / sie / Ihnen / morgen / zu. | I'll send them to you tomorrow.
45 O | Hat / dir / das Essen / geschmeckt? | Did you like the food? | das Essen dir geschmeckt
46 O | Gestern hat / mich / meine Mutter / angerufen. | My mother called me yesterday. | meine Mutter mich angerufen
> nicht goes at the end, but before the second verb part, before a prepositional phrase and before what it specifically negates.
47 O | Ich / kann / heute / leider / nicht / kommen. | Unfortunately I can't come today. | kann leider heute nicht kommen
48 O | Er / interessiert / sich / nicht / für Politik. | He isn't interested in politics.
49 O | Ich / verstehe / diese Frage / nicht. | I don't understand this question.
50 O | Das / ist / nicht / so / einfach. | That's not so easy.
> Time, manner, place is the usual neutral order.
51 O | Ich fahre / jeden Tag / mit dem Velo / ins Büro. | I cycle to the office every day.
52 O | Sie ist / gestern / allein / nach Hause / gegangen. | She went home alone yesterday.
53 O | Wir treffen uns / um sechs / vor dem Kino. | We're meeting at six in front of the cinema.
`

export const konj = `
> würde + infinitive for most verbs. Use the short forms wäre, hätte, könnte, müsste, dürfte, sollte, wüsste, käme and ginge.
11 T | Ich {hätte} gern einen Kaffee, bitte. | I'd like a coffee, please. | haben
12 T | {Dürfte} ich Sie etwas fragen? | Might I ask you something? | dürfen
13 T | {Würden} Sie mir bitte helfen? | Would you please help me? | werden
14 T | Ich {wüsste} gern, wie das funktioniert. | I'd like to know how that works. | wissen
15 T | Eigentlich {müsste} der Zug schon hier sein. | The train should actually be here by now. | müssen
16 T | Wenn ich du {wäre}, würde ich das Angebot annehmen. | If I were you, I would accept the offer. | sein
17 T | Wir {könnten} uns am Samstag treffen. | We could meet on Saturday. | können
18 T | Was {würdest} du an meiner Stelle tun? | What would you do in my place? | werden
19 T | {Hättest} du morgen kurz Zeit? | Would you have a moment tomorrow? | haben
20 T | Es {wäre} besser, früher loszufahren. | It would be better to leave earlier. | sein
21 T | Das {ginge} auch am Mittwoch. | That would also work on Wednesday. | gehen
22 T | Wenn das Wetter besser {wäre}, könnten wir wandern. | If the weather were better, we could go hiking. | sein
23 T | Ihr {solltet} mehr Pausen machen. | You should take more breaks. | sollen
> Unreal past: hätte or wäre + past participle. Verbs of movement and change use wäre.
24 T | Ich {wäre} gern länger geblieben. | I would have liked to stay longer. | sein or haben?
25 T | Das {hätte} ich nicht gedacht. | I wouldn't have thought so. | sein or haben?
26 T | Wir {hätten} den Zug fast verpasst. | We almost missed the train. | sein or haben?
27 T | Fast {wäre} ich eingeschlafen. | I almost fell asleep. | sein or haben?
28 P | Wenn ich das gewusst {hätte}, wäre ich nicht gekommen. | If I had known that, I wouldn't have come. | habe; wäre; würde
29 P | Wenn wir früher losgefahren {wären}, hätten wir keinen Stau gehabt. | If we had left earlier, we wouldn't have hit traffic. | hätten; waren; würden
30 P | Hätte ich nur früher {angefangen}! | If only I had started earlier! | anfangen; angefangen haben; anzufangen
31 S | Was hättest du gemacht? | What would you have done?
32 S | Wenn ich mehr Geld hätte, würde ich weniger arbeiten. | If I had more money, I would work less.
33 S | Ich wäre fast zu spät gekommen. | I was almost late.
> Past with a modal: hätte + infinitive + modal infinitive.
34 O | Du / hättest / mich / fragen / können. | You could have asked me.
35 O | Wir / hätten / früher / buchen / sollen. | We should have booked earlier.
36 O | Das / hätte / nicht / passieren / dürfen. | That should not have happened.
37 O | Sie / hätte / nicht / kommen / müssen. | She wouldn't have had to come.
38 S | Das hättest du mir sagen sollen. | You should have told me that.
> als ob + Konjunktiv II, verb at the end. Without ob, the verb follows als directly.
39 P | Du siehst aus, als ob du müde {wärst}. | You look as if you were tired. | warst; würdest; hättest
40 P | Es klingt, als {hätte} er keine Lust. | It sounds as if he didn't feel like it. | hatte; habt; hätten
> Reported speech (Konjunktiv I) is typical of the news: er sei, er habe, er könne, er werde.
41 P | Der Minister sagte, die Lage {sei} stabil. | The minister said the situation was stable. | seit; seien; seie
42 P | Die Polizei teilte mit, es {habe} keine Verletzten gegeben. | The police stated that there were no injuries. | hätten; sei; werde
43 P | Sie erklärte, sie {könne} dazu nichts sagen. | She explained that she couldn't comment on it. | kannst; konnten; könnt
44 P | Der Sprecher betonte, man {werde} die Vorwürfe prüfen. | The spokesperson stressed that the allegations would be examined. | worden; würden; wirst
> Polite phrases with Konjunktiv II are worth learning as a whole.
45 S | Könnten Sie das bitte wiederholen? | Could you repeat that, please?
46 S | Ich hätte da noch eine Frage. | I have one more question.
47 S | Wäre es möglich, den Termin zu verschieben? | Would it be possible to move the appointment?
48 S | Es wäre nett, wenn Sie mir Bescheid geben könnten. | It would be kind if you could let me know.
49 S | Ich würde vorschlagen, dass wir morgen weitermachen. | I would suggest we continue tomorrow.
50 S | An deiner Stelle würde ich noch warten. | If I were you, I would wait.
`

export const passiv = `
> Passive of an action: a form of werden + past participle.
09 T | Hier {werden} Velos repariert. | Bikes are repaired here. | werden
10 T | Du {wirst} am Bahnhof abgeholt. | You will be picked up at the station. | werden
11 T | Die Strasse {wurde} letztes Jahr gebaut. | The road was built last year. | werden (past)
12 T | Die Gäste {wurden} herzlich empfangen. | The guests were warmly welcomed. | werden (past)
13 T | Das Paket wurde gestern {geliefert}. | The parcel was delivered yesterday. | liefern
14 T | Die Sitzung wurde {abgesagt}. | The meeting was cancelled. | absagen
15 T | Mein Velo ist {gestohlen} worden. | My bike has been stolen. | stehlen
16 T | Der Vertrag wird morgen {unterschrieben}. | The contract will be signed tomorrow. | unterschreiben
17 T | In der Schweiz werden vier Landessprachen {gesprochen}. | Four national languages are spoken in Switzerland. | sprechen
18 T | Die E-Mail wurde an alle {verschickt}. | The email was sent to everyone. | verschicken
19 P | Die Wohnung ist letzte Woche verkauft {worden}. | The flat was sold last week. | geworden; wurde; werden | Perfect passive: ist + participle + worden, without ge-.
20 P | Sind Sie schon informiert {worden}? | Have you already been informed? | geworden; wurden; werden | Perfect passive: sein + participle + worden, without ge-.
> With a modal: modal in second position, participle + werden at the end.
21 O | Die Rechnung / muss / noch / bezahlt / werden. | The invoice still has to be paid.
22 O | Das / kann / leicht / geändert / werden. | That can easily be changed.
23 O | Der Fehler / sollte / sofort / korrigiert / werden. | The mistake should be corrected immediately.
24 O | Die Tür / darf / nicht / geöffnet / werden. | The door must not be opened.
25 O | Der Antrag / musste / online / eingereicht / werden. | The application had to be submitted online.
26 O | Ich weiss nicht, ob / das / repariert / werden / kann. | I don't know if that can be repaired. | | In a subordinate clause the modal goes last: repariert werden kann.
> sein + participle describes the result (a state), werden + participle describes the action.
27 P | Das Geschäft {ist} seit gestern geschlossen. | The shop has been closed since yesterday. | wird; wurde; hat
28 P | Der Tisch {ist} schon gedeckt, wir können essen. | The table is already set, we can eat. | wird; wurde; hat
29 P | Achtung, die Türen {werden} jetzt geschlossen. | Attention, the doors are now being closed. | sind; haben; waren
> Verbs with a dative object keep the dative in the passive: Mir wurde geholfen.
30 P | {Mir} wurde sofort geholfen. | I was helped immediately. | Ich; Mich; Meiner
31 P | {Den Kunden} wurde eine Lösung angeboten. | The customers were offered a solution. | Die Kunden; Der Kunden; Die Kundin
> Alternatives to the passive: man, sich lassen + infinitive, sein + zu + infinitive, and adjectives with -bar.
32 P | Das Wasser ist {trinkbar}. | The water is drinkable. | trinklich; getrinkt; trinkend
33 P | Der Text ist kaum {lesbar}. | The text is barely readable. | lesend; leslich; gelesbar
34 P | Das {lässt sich} nicht mehr ändern. | That can no longer be changed. | lässt; wird sich; muss sich
35 P | Die Formulare sind bis Montag {auszufüllen}. | The forms must be filled in by Monday. | zu ausfüllen; ausgefüllt; ausfüllen | With a separable verb, zu goes between the prefix and the verb: auszufüllen.
36 S | Das lässt sich machen. | That can be done.
37 S | Hier darf man nicht parkieren. | You can't park here. | | man + active verb replaces the passive. parkieren is Swiss; in Germany it is parken.
38 S | Mir wurde gesagt, dass Sie mir helfen können. | I was told that you can help me.
39 S | Wann wird das erledigt? | When will that be done?
`

export const relativ = `
> The relative pronoun takes its gender and number from the noun, and its case from its role in the relative clause. The verb goes last.
01 T | Das ist der Mann, {der|welcher} über uns wohnt. | That's the man who lives above us. | nominative
02 T | Das ist der Mann, {den|welchen} ich gestern getroffen habe. | That's the man I met yesterday. | accusative
03 T | Das ist der Mann, {dem|welchem} das Auto gehört. | That's the man the car belongs to. | dative
04 T | Die Kollegin, {die|welche} neben mir sitzt, kommt aus Polen. | The colleague who sits next to me is from Poland. | nominative
05 T | Die Kollegin, {der|welcher} ich geholfen habe, hat sich bedankt. | The colleague I helped said thank you. | helfen + dative
06 T | Das Buch, {das|welches} du mir empfohlen hast, ist toll. | The book you recommended to me is great. | accusative
07 T | Die Leute, {die|welche} hier arbeiten, sind sehr nett. | The people who work here are very nice. | plural
08 T | Die Freunde, {denen} wir geschrieben haben, kommen auch. | The friends we wrote to are coming too. | dative plural | The dative plural of the relative pronoun is denen, not den.
09 T | Das ist der Film, von {dem} alle reden. | That's the film everyone is talking about. | der Film
10 T | Die Firma, für {die} ich arbeite, ist in Zug. | The company I work for is in Zug. | die Firma
11 T | Der Stuhl, auf {dem} du sitzt, ist kaputt. | The chair you're sitting on is broken. | der Stuhl
12 T | Das Haus, in {dem} wir wohnen, ist hundert Jahre alt. | The house we live in is a hundred years old. | das Haus
13 T | Die Themen, über {die} wir gesprochen haben, waren spannend. | The topics we talked about were interesting. | plural
14 T | Die Freundin, mit {der} ich reise, spricht Italienisch. | The friend I'm travelling with speaks Italian. | die Freundin
15 T | Das ist ein Problem, an {dem} wir noch arbeiten. | That's a problem we're still working on. | das Problem
> Possession: dessen for masculine and neuter, deren for feminine and plural (= whose).
16 P | Der Nachbar, {dessen} Hund immer bellt, zieht aus. | The neighbour whose dog always barks is moving out. | deren; der; dem
17 P | Die Frau, {deren} Tasche gestohlen wurde, ging zur Polizei. | The woman whose bag was stolen went to the police. | dessen; die; der
18 P | Firmen, {deren} Umsatz sinkt, müssen sparen. | Companies whose sales are falling have to cut costs. | dessen; denen; die
19 P | Das Kind, {dessen} Eltern spät kamen, wartete geduldig. | The child whose parents were late waited patiently. | deren; das; dem
> was refers to alles, nichts, etwas, das, a superlative or a whole sentence. wo refers to places.
20 P | Das ist alles, {was} ich weiss. | That's all I know. | das; dass; welches
21 P | Es gibt nichts, {was} mich mehr freut. | There's nothing that pleases me more. | das; dass; wer
22 P | Er kam zu spät, {was} mich geärgert hat. | He was late, which annoyed me. | das; welches; dass
23 P | Das Schönste, {was} ich je gesehen habe, waren die Berge. | The most beautiful thing I've ever seen was the mountains. | welche; dass; wo
24 P | Die Stadt, {wo} ich aufgewachsen bin, liegt am Meer. | The city where I grew up is by the sea. | was; wohin; die
25 P | Wir haben gewonnen, {womit} niemand gerechnet hatte. | We won, which nobody had expected. | mit was; mit das; damit | rechnen mit: for a whole sentence, use wo + mit = womit.
26 T | {Wer} zuletzt geht, macht das Licht aus. | Whoever leaves last turns off the light. | whoever
> Put the relative clause directly after its noun, with the verb at the end.
27 O | Das ist das Restaurant, / das / ich / dir / empfohlen / habe. | That's the restaurant I recommended to you.
28 O | Kennst du jemanden, / der / gut / Französisch / spricht? | Do you know someone who speaks good French?
29 O | Ich suche einen Job, / bei / dem / ich / reisen / kann. | I'm looking for a job where I can travel.
30 O | Das sind die Unterlagen, / um / die / Sie / gebeten / haben. | These are the documents you asked for.
31 O | Es gibt vieles, / was / ich / noch / lernen / möchte. | There's a lot I'd still like to learn.
32 S | Das ist genau das, was ich meine. | That's exactly what I mean.
33 S | Der Kollege, mit dem ich gesprochen habe, war sehr hilfsbereit. | The colleague I spoke to was very helpful.
34 S | Gibt es etwas, was ich tun kann? | Is there anything I can do?
`

export const zeiten = `
> Perfect with sein: movement from A to B, a change of state, and bleiben, sein, passieren.
01 T | Wir {sind} am Wochenende gewandert. | We went hiking at the weekend. | sein or haben?
02 T | Ich {habe} schlecht geschlafen. | I slept badly. | sein or haben?
03 T | Ich {bin} heute früh aufgestanden. | I got up early today. | sein or haben?
04 T | Was {ist} passiert? | What happened? | sein or haben?
05 T | Er {ist} zu Hause geblieben. | He stayed at home. | sein or haben?
06 T | Wir {haben} uns sofort verstanden. | We got on straight away. | sein or haben?
07 T | Sie {ist} letztes Jahr Mutter geworden. | She became a mother last year. | sein or haben?
08 T | Ich {habe} letzte Woche angefangen. | I started last week. | sein or haben?
> Irregular past participles have to be learned one by one.
09 T | Hast du schon {gegessen}? | Have you eaten yet? | essen
10 T | Ich habe meine Brille {vergessen}. | I've forgotten my glasses. | vergessen
11 T | Wer hat das {geschrieben}? | Who wrote that? | schreiben
12 T | Wir haben uns lange nicht {gesehen}. | We haven't seen each other for a long time. | sehen
13 T | Ich habe den Schlüssel {verloren}. | I've lost the key. | verlieren
14 T | Hast du dich schon {entschieden}? | Have you decided yet? | entscheiden
15 T | Er hat mir ein Glas Wasser {gebracht}. | He brought me a glass of water. | bringen
16 T | Ich habe oft an dich {gedacht}. | I've often thought of you. | denken
17 T | Sie hat das Angebot {angenommen}. | She accepted the offer. | annehmen
18 T | Wir haben lange darüber {gesprochen}. | We talked about it for a long time. | sprechen
19 T | Der Preis ist stark {gestiegen}. | The price has risen sharply. | steigen
20 T | Ich habe dich nicht {erkannt}. | I didn't recognise you. | erkennen
21 T | Er hat mich zum Essen {eingeladen}. | He invited me to dinner. | einladen
22 T | Das hat mir niemand {empfohlen}. | Nobody recommended that to me. | empfehlen
23 T | Wir sind gestern Abend {umgezogen}. | We moved yesterday evening. | umziehen
24 T | Ich habe mich beim Arzt {angemeldet}. | I registered with the doctor. | anmelden
25 T | Hast du die Tür {abgeschlossen}? | Did you lock the door? | abschliessen
26 T | Das habe ich nicht so {gemeint}. | I didn't mean it like that. | meinen
> Verbs ending in -ieren and verbs with be-, emp-, ent-, er-, ge-, miss-, ver-, zer- take no extra ge-.
27 T | Ich habe zwei Jahre in Wien {studiert}. | I studied in Vienna for two years. | studieren
28 T | Haben Sie meine E-Mail {bekommen|erhalten}? | Did you get my email? | bekommen
29 T | Sie hat mir alles genau {erklärt}. | She explained everything to me in detail. | erklären
30 T | Ich habe dich kaum {verstanden}. | I could hardly understand you. | verstehen
> In writing and with sein, haben and the modals, the simple past is normal.
31 T | Ich {wollte} dich nicht stören. | I didn't want to disturb you. | wollen
32 T | Wir {mussten} lange warten. | We had to wait a long time. | müssen
33 T | Als Kind {durfte} ich nie fernsehen. | As a child I was never allowed to watch TV. | dürfen
34 T | Es {gab} leider keine Karten mehr. | Unfortunately there were no tickets left. | geben
35 T | Er {wusste} nichts davon. | He knew nothing about it. | wissen
36 T | Die Sitzung {begann} um neun Uhr. | The meeting began at nine. | beginnen
37 T | Plötzlich {ging} das Licht aus. | Suddenly the light went out. | gehen
38 T | Sie {blieb} drei Monate in Zürich. | She stayed in Zurich for three months. | bleiben
39 T | Damals {kannte} ich hier niemanden. | Back then I didn't know anyone here. | kennen
40 T | Er {schlug} eine andere Lösung vor. | He suggested a different solution. | vorschlagen
> Past perfect (hatte or war + participle) is for what happened before another past event.
41 T | Als wir ankamen, {hatte} das Konzert schon begonnen. | When we arrived, the concert had already started. | sein or haben?
42 T | Nachdem er gegangen {war}, wurde es ruhig. | After he had left, it went quiet. | sein or haben?
43 T | Ich war müde, weil ich schlecht geschlafen {hatte}. | I was tired because I had slept badly. | sein or haben?
> werden + infinitive is the future, and it often expresses a guess: Er wird wohl im Stau stehen.
44 T | Ich {werde} mich darum kümmern. | I'll take care of it. | werden
45 T | Sie {wird} wohl noch im Büro sein. | She's probably still at the office. | werden
46 S | Das wird schon klappen. | It'll work out.
47 S | Ich bin gerade erst angekommen. | I've only just arrived.
48 S | Seit wann arbeitest du hier? | How long have you been working here? | | seit + present tense, because it is still going on.
49 S | Ich habe es mir anders überlegt. | I've changed my mind. | | es sich (dative) anders überlegen = change one's mind.
`
