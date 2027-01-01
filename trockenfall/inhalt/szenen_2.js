/* Am alten Ufer und in Unterfisch. Ton siehe szenen_1.js.
   Tamme: höflich und trocken, wird nie laut. Wenna: laut, geradeheraus. Ubbo: sanfter Riese. Jette: wortkarg, streng.
   Kuno: Schläger mit guter Laune. Ilka: kühl. Nele: schnell und schlau.
   Regel: Kein Meister lässt eine Aushilfe etwas kaputt machen. Er fragt höchstens, was sie tun würde. */
SZENEN.push(String.raw`
# tamme
[!tamme_kennt] => tamme1
[!haut_getan] => tamme_arbeit
[riemen_schuld & !tamme_riss] => tamme_riss
[neu] TAMME: Da bist du ja wieder. Setz dich lieber nicht, der Stuhl ist sauber.
[!neu] TAMME: Sonst noch etwas? Mein Tee wird kalt.
> [!heute_haeute & tag>=2] „Hast du Arbeit für mich?“ (3 Weißlinge) => tamme_job
> [geld>=12 & !i.stiefel] „Ich will meine Stiefel zurückkaufen.“ (12 Weißlinge) => stiefel_kauf
> [geld<12 & !i.stiefel] „Was ist mit meinen Stiefeln?“ => tamme_preis
> [tag=1] „Hast du noch mehr Arbeit?“ => tamme_morgen
> [a.zettel=1] „Ich hab einen Zettel für dich. Von oben.“ => tamme_zettel
> [a.zettel=5] „Ein Zettel für dich. Von Hedde.“ => tamme_komm
> [haeute_zahl>=2 & !eigene_haut] „Kann ich auch mal eine eigene Haut gerben?“ => eigen1
> [eigene_haut] „Ich will nach meiner Haut sehen.“ => spiel:haut
> „Woher kriegst du die ganze Eichenrinde?“ => tamme_rinde
> Gehen => @

# tamme1
Hinter dem Tisch sitzt der Mann, der deine Stiefel gekauft hat. Sie stehen neben ihm, frisch eingefettet.
TAMME: Oh. Du bist ja gar nicht tot. Ruppo war sich da ganz sicher.
! tamme_kennt
> „Das sind meine Stiefel.“ => tamme2
> „Schöne Stiefel.“ => tamme2 | hoeflich

# tamme2
[hoeflich] TAMME: Nicht wahr? Du hast sie gut gepflegt.
TAMME: Das ist mir jetzt sehr unangenehm. Aber ich habe zwölf Weißlinge dafür bezahlt. Für zwölf bekommst du sie wieder.
! a.stiefel=2
[geld>=12] TAMME: Du hast das Geld? Schön. Aber erst brauche ich zwei Hände, mir ist heute wieder einer weggelaufen. Zwei Weißlinge, und ein Paar alte Holzschuhe leg ich drauf.
[geld<12] TAMME: Du siehst nicht aus, als hättest du zwölf. Aber mir ist heute wieder einer weggelaufen. Wenn du mit anpackst, gibt es zwei Weißlinge und ein Paar alte Holzschuhe.
> „Na gut. Was soll ich machen?“ => tamme_arbeit
> „Hol dir dein Geld doch bei Ruppo.“ => tamme_ruppo
> „Und wenn ich mir die Stiefel einfach nehme?“ => tamme_nehmen

# tamme_ruppo
TAMME: Bei Ruppo? Was der einmal im Beutel hat, sieht keiner wieder. Nein. Du willst Stiefel, ich will zwölf Weißlinge. Bei mir kannst du sie dir wenigstens verdienen.
> „Na gut. Was soll ich machen?“ => tamme_arbeit
> „Und wenn ich mir die Stiefel einfach nehme?“ => tamme_nehmen

# tamme_arbeit_spaet
TAMME: Heute lohnt es nicht mehr, um sieben mache ich zu. Komm morgen früh. Die Häute laufen dir nicht weg. Der Geruch auch nicht.
> „Dann morgen.“ => @

# tamme_nehmen
TAMME: Dann nimmst du sie. Ich laufe dir nicht nach. Ich erzähle es nur jedem, und dann gibt dir hier niemand mehr Arbeit. Nicht mal für Brot.
> „Schon gut. Was soll ich machen?“ => tamme_arbeit

# tamme_arbeit
[std>=17] => tamme_arbeit_spaet
[kraft<=30] => tamme_muede
TAMME: Der Metzger hat Häute gebracht. Die müssen gespült werden, bevor sie anfangen zu leben. Da ist der Karren, da ist der Trog.
> Anfangen => haut_spuelen

# haut_spuelen
Du ziehst die erste Haut vom Karren. Sie ist nass, glitschig und viel schwerer, als sie aussieht. Du spülst Blut und Dreck ab, bis das Wasser klar bleibt.
Dann die nächste. Nach der sechsten stinkst du selber wie eine Haut.
! zeit+60
> „Und das wird mal Leder?“ => haut_kalk

# haut_kalk
TAMME: Mit Geduld. Erst kommen sie in Kalkwasser, davon lösen sich die Haare. Die schabe ich dann ab.
Er geht mit dir an den Gruben entlang. In der ersten ist die Brühe hellbraun, in der letzten fast schwarz.
TAMME: Wasser und gemahlene Eichenrinde. Jede Haut fängt in der hellen Brühe an und wandert dann Grube für Grube weiter, bis zur dunklen. Das dauert viele Monate.
TAMME: Mein Vorgänger hatte es eilig. Der hat sie gleich in die dunkle geworfen. Außen Leder, innen roh. Ist alles gerissen. Darum ist er mein Vorgänger.
! wissen:gerben; wissen:lohe
> „Verstanden.“ => haut_grube

# haut_grube
Tamme holt eine fertig geschabte Haut, weiß und tropfnass. Du nimmst das andere Ende.
TAMME: Na, hast du zugehört? Wo kommt die jetzt rein?
> „In die helle.“ => haut_hell
> „In die dunkle.“ => haut_dunkel

# haut_hell
TAMME: Sieh an. Der Letzte hat drei Tage gebraucht, bis er das wusste.
Ihr lasst die Haut in die helle Brühe gleiten. Dann zählt er dir zwei Weißlinge in die Hand und stellt dir die Holzschuhe hin.
! haut_getan; geld+2; i.holzschuhe=1; zeit+60; kraft-10; tamme+1
> Die Holzschuhe anziehen => tamme_tipp

# haut_dunkel
TAMME: So hat mein Vorgänger auch geredet. Nein. In die helle.
Ihr lasst die Haut in die helle Brühe gleiten. Dann zählt er dir zwei Weißlinge in die Hand und stellt dir die Holzschuhe hin.
! haut_getan; geld+2; i.holzschuhe=1; zeit+60; kraft-10
> Die Holzschuhe anziehen => tamme_tipp

# haut_gut
Pelle biegt das Leder und zieht mit aller Kraft daran.
PELLE: Das hält! Danke!
TAMME: Gut ausgesucht. Hier, dein Lohn.
! riemen=1; haut_getan; geld+2; i.holzschuhe=1; zeit+120; tamme+2
> Die Holzschuhe anziehen => tamme_tipp

# haut_schlecht
PELLE: Sieht gut aus. Danke!
Er schnappt sich das Leder und rennt los. Tamme sieht dich an.
TAMME: Und du bist sicher, dass es durch ist?
! riemen=2; haut_getan; geld+2; i.holzschuhe=1; zeit+120
> „Ganz sicher.“ => tamme_tipp
> „Nein. Ich hol ihn zurück.“ => haut_ruf

# haut_ruf
Du rennst Pelle hinterher und nimmst ihm das Leder wieder ab. Tamme gibt ihm ein anderes.
TAMME: Gut, dass du den Mund aufgemacht hast. Einen Weißling kostet es dich trotzdem.
! riemen=3; geld-1; tamme+1
> Den Weißling zurückgeben => tamme_tipp

# haut_duenn
PELLE: Das ist ja dünn wie Papier. Da soll ich dranhängen?
TAMME: Für einen Tragriemen nimmt man Rind, nicht Kalb oder Ziege. Das gibt nur einen Weißling. Die Holzschuhe kannst du trotzdem haben.
! riemen=3; haut_getan; geld+1; i.holzschuhe=1; zeit+120
> Die Holzschuhe anziehen => tamme_tipp

# haut_keine
Tamme geht die Häute selbst durch und zieht eine heraus.
TAMME: Die wäre es gewesen. Aber lieber nichts verkaufen als Mist. Hier, dein Lohn.
Pelle kommt herein und holt das Leder ab.
! riemen=3; haut_getan; geld+2; i.holzschuhe=1; zeit+120; tamme+1
> Die Holzschuhe anziehen => tamme_tipp

# tamme_tipp
[tag=1] TAMME: Für heute war das alles. Morgen früh müssen dreißig Häute umziehen. Drei Weißlinge, falls du den Gestank aushältst.
[tag>=2] TAMME: Arbeit habe ich jeden Tag, falls du den Gestank aushältst.
[!wenna_kennt] TAMME: Und falls es dir hier nicht genug stinkt: Nebenan im Siedehaus sucht Wenna Leute, für ihre Seife. Grüß sie nicht von mir. Sie schreit.
> „Mach ich.“ => @

# tamme_preis
TAMME: Stehen hier und warten auf dich. Zwölf Weißlinge. Ich habe sie heute schon zweimal nicht verkauft.
> „Sehr nett von dir. Es sind meine.“ => tamme

# stiefel_kauf
Du zählst ihm zwölf Weißlinge auf den Tisch. Er zählt nicht nach.
TAMME: Danke. Verdient habe ich daran nichts, falls dich das tröstet.
[i.holzschuhe] TAMME: Die Holzschuhe kannst du hierlassen. Morgen kommt bestimmt wieder einer barfuß.
! geld-12; i.stiefel=1; i.holzschuhe=0; a.stiefel=9
> Die Stiefel anziehen => stiefel_an

# stiefel_an
Endlich. Deine Stiefel.
TAMME: Das Fett stinkt noch ein paar Wochen. Man wird dir das sagen. Mehrmals.
[tor_gesehen] TAMME: Aber am Tor schauen sie nur, ob du welche anhast.
[!tor_gesehen] TAMME: Falls du in die Stadt willst: Am Tor sehen sie dir zuerst auf die Füße.
> „Danke, Tamme.“ => @

# tamme_morgen
TAMME: Morgen. Heute trinke ich Tee.
> „Was anderes.“ => tamme

# tamme_rinde
TAMME: Oben am Hang, von Hedde Rauk. Sie macht Holzkohle, also braucht sie das Holz und ich die Rinde. Man sollte meinen, das passt gut zusammen.
[a.zettel<8] TAMME: Wir schreiben uns seit vier Jahren nur noch Zettel.
[a.zettel>=8] TAMME: Inzwischen reden wir sogar miteinander.
[!da.eichenhang] TAMME: Falls du hingehst: vom Ufer aus immer den Karrenweg hinauf.
> „Was anderes.“ => tamme

# tamme_spaet
TAMME: Heute nicht mehr. Das dauert vier Stunden, und um sieben mache ich zu. Komm morgen früh.
> „Dann morgen.“ => tamme

# tamme_muede
TAMME: Du schwankst. Nimm es mir nicht übel, aber wer in die Grube fällt, den muss ich wieder rausziehen. Geh schlafen.
> „Ist ja gut.“ => @

# tamme_job
[kraft<=40] => tamme_muede
[std>=15] => tamme_spaet
TAMME: Dreißig Häute müssen eine Grube weiter. Fang hinten bei der dunklen an, sonst hast du vorne keinen Platz. Drei Weißlinge.
> Anfangen (4 Stunden im Spiel, 12 Minuten in echt) => aufgabe:haeute
> „Heute nicht.“ => tamme

# haeute_weg
TAMME: Schade. Halbe Arbeit, kein Lohn. Das verstehst du sicher.
! zeit+60; haut_gerettet=0; haut_falsch=0
> „Schon gut.“ => @gerberei

# haeute_fertig
[haut_gerettet] TAMME: Dir ist eine Haut in die dunkle Grube gerutscht, und du hast sie wieder rausgeholt. Du dachtest, das sieht keiner. Hier, vier Weißlinge statt drei.
[haut_falsch & !haut_gerettet] Tamme krempelt den Ärmel hoch, zieht eine Haut aus der dunkelsten Grube und legt sie in die richtige.
[haut_falsch & !haut_gerettet] TAMME: Die war falsch. Ich habe gewartet, ob du es mir sagst. Zwei Weißlinge. Den dritten gibt es fürs Mundaufmachen.
[!haut_gerettet & !haut_falsch] TAMME: Alle dreißig am richtigen Platz. Hier, drei Weißlinge.
! wissen:lohe; heute_haeute; haeute_zahl+1; zeit+240; kraft-10; ort:gerberei
! [haut_gerettet] geld+4; tamme+1
! [haut_falsch & !haut_gerettet] geld+2
! [!haut_gerettet & !haut_falsch] geld+3
! haut_gerettet=0; haut_falsch=0
> Fertig => @gerberei

# tamme_zettel
Tamme wischt sich die Hände ab, bevor er den Zettel anfasst. Er liest ihn zweimal, obwohl kaum etwas draufsteht.
TAMME: „Und die 30.“ Jedes Mal. Ich habe bezahlt, vor vier Jahren. Mit einem Träger, dreißig Weißlinge in einer guten Ledertasche. Meine Schuld ist es nicht, wenn der Mann damit verschwindet.
Er setzt sich an den Tisch, holt Feder und Papier und schreibt sehr ordentlich.
TAMME: Bringst du ihr das? Einen Weißling fürs Laufen bekommst du von mir, den nächsten sicher von ihr.
! a.zettel=2; geld+1
> „Redet doch einfach mal miteinander.“ => tamme_zettel2
> „Ich nehm ihn mit.“ => tamme

# tamme_zettel2
TAMME: Das tun wir doch. Schriftlich.
> „Von mir aus.“ => tamme

# tamme_komm
Er liest: „Komm hoch. Hedde.“ Dann dreht er den Zettel um und sucht die Rückseite ab.
TAMME: Sie hat mit dem Vornamen unterschrieben.
> „Ich hab die Tasche gefunden. Der Träger ist abgestürzt.“ => tamme_komm2

# tamme_komm2
Er sagt nichts. Er trinkt seinen Tee aus, spült die Tasse, trocknet sie ab und stellt sie in einen Korb. Dann noch eine zweite.
TAMME: Morgen ist hier vormittags zu. Falls jemand fragt, ich habe einen Termin.
Er schiebt dir vier Weißlinge hin und merkt es kaum.
! a.zettel=9; i.zettel=0; termin; heute_versoehnt; tamme+2; geld+4
> „Viel Glück.“ => @

# tamme_zurueck
Tamme stellt gerade zwei Tassen ins Regal. An seinem weißen Kragen ist Ruß.
TAMME: Ihr Tee schmeckt nach Rauch. Ich gehe nächste Woche wieder hin.
! versoehnt; termin=0; tamme+2
> „Klingt nach einem guten Vormittag.“ => @gerberei

# eigen1
[a.haut<9] TAMME: Eine eigene? So, so.
[a.haut=9] TAMME: Noch eine? Gut.
[a.haut<9] Er überlegt länger, als dir lieb ist.
Dann zieht er eine Haut aus dem Stapel, kaum größer als dein Rücken.
TAMME: Ziege. Dünn, die ist schneller durch als Rind. Zwei Weißlinge. Drei Gruben, von hell nach dunkel. Und diesmal sage ich dir nicht, wann sie weiterdarf. Es ist deine.
> [geld>=2] Kaufen und in die helle Grube legen (2 Weißlinge) => eigen2 | geld-2
> „Und woran sehe ich, wann sie so weit ist?“ => eigen_probe
> „Später.“ => tamme

# eigen_probe
TAMME: Du schneidest ein winziges Eck ab und schaust dir die Kante an. Innen weiß heißt roh. Ist sie durch und durch braun, dann hat diese Brühe getan, was sie kann.
TAMME: Und wer es eilig hat, dem gerbt die Außenseite zu. Dann kommt nichts mehr hinein. Den Rest kennst du von meinem Vorgänger.
! wissen:schnitt
> [geld>=2] Kaufen und in die helle Grube legen (2 Weißlinge) => eigen2 | geld-2
> „Später.“ => tamme

# eigen2
Die Haut sinkt in die hellbraune Brühe. Du steckst einen Stock mit einer Kerbe an den Rand, damit du sie wiederfindest.
TAMME: Das dauert. Komm in ein, zwei Tagen wieder. Und lass die anderen in Ruhe, die gehören mir.
Damit sind echte Tage gemeint. Du kannst solange alles andere machen.
! eigene_haut; haut_stufe=1; haut_roh=0; neben:haut; a.haut=1; wissen:eigen
> „Bis dann.“ => tamme

# eigen_gut
Tamme biegt das Leder, zieht daran und schneidet ein Eck ab. Braun, von einer Seite bis zur anderen.
TAMME: Das kaufe ich dir ab. Neun Weißlinge.
! eigene_haut=0; nebenaus:haut; a.haut=9; haut_stufe=0; tamme+3; eigen_gelungen; wissen:schnitt
> [!i.weste] „Mach mir lieber eine Weste draus.“ (umsonst) => eigen_weste
> „Dann kauf es.“ (9 Weißlinge) => @gerberei | geld+9

# eigen_weste
TAMME: Ausnahmsweise. Das Leder ist es wert.
Er misst dir die Schultern ab, schneidet und näht. Zwei Stunden später hast du eine Weste an, die steif ist und stinkt.
! i.weste=1; schutz=5; zeit+120
> „Passt.“ => @gerberei

# eigen_roh
Tamme biegt das Leder. Es knarzt. Er schneidet ein Eck ab und hält es dir hin. Außen dunkelbraun, in der Mitte ein weißer Strich.
TAMME: Außen Leder, innen roh. Wie nennen wir das?
> „Vorgänger.“ => eigen_roh2
> „Zu früh weitergelegt.“ => eigen_roh2

# eigen_roh2
TAMME: Eben. Für einen Hundenapf reicht es. Ein Weißling. Wenn du es noch einmal versuchen willst: Ich habe noch Ziegen.
! eigene_haut=0; nebenaus:haut; a.haut=9; haut_stufe=0; geld+1; wissen:schnitt
> „Nächstes Mal warte ich.“ => tamme

# riemen_gut
Pelle kommt angerannt.
PELLE: He, {anrede}! Der Riemen hält! Wir haben einen ganzen Beutel Münzen aus einem Loch geholt. Hier, dein Anteil.
! riemen_folge; geld+3; pelle+1
> „Na also!“ => @unterfisch

# riemen_riss
Vor der Schenke stehen Leute um Pelle herum. Er trägt den Arm in einer Schlinge.
PELLE: Der Riemen ist gerissen. Drei Schritte tief bin ich gefallen.
Es ist das Leder, das du ausgesucht hast. An der Rissstelle siehst du einen hellen Streifen. Innen noch roh.
[!abend1] Eine Frau mit Kletterseilen steht neben ihm und sieht dich an.
[!abend1] PELLE: Das ist Ilka Dreiseil. Für die klettere ich.
[abend1] Ilka steht neben ihm und sieht dich an.
! riemen_folge; riemen_schuld; wissen:schnitt
> „Das war ich. Ich hab es ausgesucht.“ => riss_ehrlich
> „Das ist Tammes Leder. Fragt den.“ => riss_tamme
> Nichts sagen => riss_still

# riss_ehrlich
ILKA: Weiß ich schon. Von Tamme. Gut, dass du es selber sagst.
PELLE: Wächst wieder zusammen. Aber nächstes Mal guckst du genauer hin, ja?
! ilka+1; pelle_arm
> [geld>=2] Pelle Geld für den Heiler geben (2 Weißlinge) => riss_geld | geld-2
> Gehen => @unterfisch

# riss_geld
PELLE: Echt? Danke. Das hätte nicht jeder gemacht.
! pelle+1
> „Schon gut.“ => @unterfisch

# riss_tamme
ILKA: Haben wir. Tamme sagt, du warst es. Und jetzt lügst du mir auch noch ins Gesicht.
Sie dreht sich um. Die anderen auch.
! ilka-1; gelogen
> Gehen => @unterfisch

# riss_still
Pelle weiß, dass du es warst. Er sagt es nicht. Er sieht dich nur an.
! pelle_arm
> Gehen => @unterfisch

# tamme_riss
TAMME: Pelle hat sich den Arm gebrochen. Das Leder war innen roh.
[haut_zweifel] TAMME: Du hast es nicht mal angeschnitten.
[!haut_zweifel] TAMME: Du hast es angeschnitten. Du hast den Streifen gesehen.
TAMME: Und ich habe nicht nachgeschaut. Das passiert uns beiden nicht noch einmal.
! tamme_riss
> „Nein.“ => tamme

# wenna
[!wenna_kennt] => wenna1
[neu] WENNA: Was ist? Red lauter, der Kessel blubbert!
[!neu] WENNA: Und sonst?
[i.stiefel & !wenna_stiefel] WENNA: Neue Stiefel, was? Die Leute sagen, die stinken. Ich merk nichts!
[krank_schaum] WENNA: Der Boden klebt übrigens immer noch! Wegen dir!
[krank_pampe] WENNA: Zwei Stunden hab ich den Kessel ausgekratzt! Wegen dir!
! krank_schaum=0; krank_pampe=0
! [i.stiefel] wenna_stiefel
> [!asche_getan] „Du hattest Arbeit für mich.“ (1 Weißling) => wenna_asche
> [asche_getan & !wasser_getan] „Hast du noch was zu tun?“ (2 Weißlinge) => wenna_wasser
> [wasser_getan & std<17 & !heute_asche] „Hast du Arbeit?“ (2 Weißlinge) => wenna_karren
> [wasser_getan & std>=17 & !heute_feuer] „Hast du heute Nacht Arbeit?“ (3 bis 4 Weißlinge und ein Schlafplatz) => wenna_feuer
> [wasser_getan & std<17 & !feuer_war] „Gibt es auch nachts was zu tun?“ => wenna_nacht
> [wasser_getan & std<17 & feuer_war] „Brauchst du heute Nacht wieder jemanden?“ => wenna_nacht
> [i.binsen] „Ich hab Binsen. Kannst du die brauchen?“ (2 Weißlinge je Bündel) => spiel:binsenkauf
> [a.salz=1] „Was ist das für ein Pulver?“ => wenna_pulver
> [asche_getan] „Wie macht man eigentlich Seife?“ => wenna_seife
> Gehen => @

# wenna_nacht
[feuer_war] WENNA: Jede Nacht! Komm vor zehn, danach schnarch ich.
[!feuer_war] WENNA: Klar. Irgendwer muss auf das Feuer aufpassen, während ich schnarche. Komm am Abend wieder.
> „Mach ich.“ => wenna

# wenna1
Eine Frau mit roten Armen rührt in einem riesigen Kessel.
[w.wenna] Das muss Wenna sein.
WENNA: Stinkt es hier? Sag ehrlich! Ich riech seit zwölf Jahren nichts mehr!
> „Zum Umfallen.“ => wenna2 | ehrlich_nase
> „Nein, gar nicht.“ => wenna2

# wenna2
[ehrlich_nase] WENNA: Ha! Endlich mal einer, der den Mund aufmacht! Alle anderen lügen mich an.
[!ehrlich_nase] WENNA: Lüg nicht, dir laufen die Tränen runter!
WENNA: Ich bin Wenna! Mit meiner Seife waschen sie sich da oben das Gesicht, aber wohnen darf ich da nicht. Ich stinke ihnen zu sehr!
[i.holzschuhe & haut_getan] WENNA: Und du kommst von Tamme, die Holzschuhe kenn ich! Der grüßt mich seit Jahren nicht!
WENNA: Suchst du Arbeit? Asche schaufeln! Ein Weißling und eine Suppe!
! wenna_kennt
> „Bin dabei.“ => wenna_asche
> „Vielleicht später.“ => @

# wenna_asche
[kraft<=20] => wenna_muede
WENNA: Ohne Asche keine Lauge, ohne Lauge keine Seife! Ich nehm nur Buche. Fichte taugt nichts. Und trocken muss sie sein. Hat es einmal reingeregnet, ist alles Gute rausgespült.
WENNA: Und jetzt guck dir das an! Der Junge vor dir hat mir alles hingekippt, wie es kam!
Hinter dem Haus liegen drei Haufen. Links dunkle Asche, sie riecht nach Harz. In der Mitte helle, ganz locker. Rechts auch helle, aber hart und verklumpt.
WENNA: So, Augen auf. Welchen nehmen wir?
! wissen:asche
> „Den in der Mitte.“ => asche_buche
> „Den linken.“ => asche_nadel
> „Den rechten.“ => asche_nass

# asche_buche
WENNA: Siehst du, du hast ja Augen im Kopf! Los, ab ins Fass damit.
Du schaufelst, bis dir der Rücken wehtut. Danach gibt es einen Weißling und eine Schüssel Suppe.
! asche_getan; geld+1; leben+6; wenna+1; zeit+90; kraft+10
> Suppe essen => @

# asche_nadel
WENNA: Riechst du das Harz nicht? Das ist Fichte! Ich riech ja nichts, aber du hast doch eine Nase! Wir nehmen den in der Mitte.
> „Hätte ja sein können.“ => asche_neu

# asche_nass
WENNA: Und warum ist der so hart? Weil es reingeregnet hat! Da ist nichts mehr drin, damit kannst du höchstens den Weg streuen. Wir nehmen den in der Mitte.
! wissen:auslaugen
> „Für mich ist das alles Dreck.“ => asche_neu

# asche_neu
Du schaufelst, bis dir der Rücken wehtut. Danach gibt es einen Weißling und eine Schüssel Suppe.
WENNA: Iss! Du bist ja nur Haut und Knochen.
! asche_getan; geld+1; leben+6; zeit+90; kraft+10
> Suppe essen => @

# wenna_wasser
[kraft<=20] => wenna_muede
WENNA: Einen Berg Tücher hab ich! Hol mir zwei Eimer Wasser. Aber welches, das schäumt!
Der Brunnen ist gleich nebenan. An seinem Rand klebt weißer Kalk. Weiter hinten steht eine Regentonne.
> Wasser aus dem Brunnen holen => wasser_brunnen
> Wasser aus der Regentonne holen => wasser_regen
> Erst beides mit einem Stück Seife ausprobieren => wasser_probe

# wasser_probe
Im Regenwasser schäumt die Seife sofort. Im Brunnenwasser schwimmen nur graue Flocken.
! wissen:hartwasser; probiert
> Wasser aus der Regentonne holen => wasser_regen

# wasser_regen
Es schäumt bis über den Rand. Ihr schrubbt, bis der Berg Tücher weg ist.
[probiert] WENNA: Ich hab dich gesehen, mit der Seife am Brunnen. Erst probieren, dann schleppen. Du bist nicht blöd!
WENNA: Hier, zwei Weißlinge. Und ein Stück Seife. Benutz es auch!
! wissen:hartwasser; wasser_getan; geld+2; i.seife+1; wenna+1; zeit+90
> „Danke!“ => @

# wasser_brunnen
WENNA: Halt! Nicht in den Bottich! Komm mal her.
Sie wirft einen Rest Seife in deinen Eimer und rührt. Kein Schaum, nur graue Flocken.
WENNA: Brunnenwasser. Da ist Kalk drin, der frisst die Seife auf. Siehst du den weißen Rand am Brunnen? Kipp das weg und geh zur Regentonne.
Also noch mal schleppen. Danach schrubbt ihr, bis der Berg Tücher weg ist.
WENNA: Na also. Hier, zwei Weißlinge.
! wissen:hartwasser; wasser_getan; geld+2; zeit+150
> „Hättest du auch vorher sagen können.“ => @

# wenna_seife
WENNA: Regenwasser durch Asche, das gibt Lauge. Gelöschter Kalk dazu, dann beißt sie richtig. Fett rein und kochen, kochen, kochen. Dann hast du weiche Seife. Viel Salz rein, dann wird sie hart.
WENNA: Und wenn du Lauge abkriegst: Wasser! Viel Wasser, und lange! Kein Essig, keine Butter, egal, was deine Großmutter sagt.
WENNA: Ach ja, und bei abnehmendem Mond wird sie besser.
! wissen:seife; wissen:lauge; wissen:mond
> „Das mit dem Mond glaubst du doch selber nicht.“ => wenna_mond
> „Was anderes.“ => wenna

# wenna_binsen
[!binsen_verkauft] WENNA: Binsen! Weißt du, was Kerzen kosten? Man zieht die Schale ab, bis auf einen Streifen, trocknet das Mark und zieht es durch heißes Fett. Fett hab ich genug! Das brennt eine Viertelstunde und kostet nichts!
[binsen_verkauft] WENNA: Her damit! Die letzten sind schon alle abgebrannt!
WENNA: Zwei Weißlinge das Bündel! Leg sie da hin!
! wissen:binsenlicht; binsen_verkauft; i.binsen=0
> Die Binsen abladen => wenna

# wenna_pulver
WENNA: Zeig her! Riechen kann ich es ja nicht. Fass ich nicht an, bevor ich weiß, was es ist!
Sie holt eine Flasche Essig vom Regal und schüttet einen Schluck über das Pulver. Es zischt leise, und überall steigen kleine Bläschen auf.
WENNA: Ha! Salz macht gar nichts, wenn Essig drankommt. Kalk schon! Das ist gemahlener Kalkstein. Davon liegt hier ein ganzes Gebirge rum. Wer schleppt denn so was in einem Beutel rum?
! wissen:kalkessig; a.salz=2; zeit+10
> „Wenn ich das wüsste.“ => wenna

# wenna_mond
WENNA: Ich koche jeden Tag, Mond hin oder her. Aber die Leute zahlen bei Mondseife das Doppelte!
> „Was anderes.“ => wenna

# wenna_muede
WENNA: Du kippst mir ja gleich in den Kessel! Schlaf dich aus!
[wasser_getan] WENNA: Da hinten liegt Stroh. Und heute Abend brauch ich jemanden am Feuer, das geht auch im Sitzen.
> „Ist ja gut.“ => @

# wenna_karren
[kraft<=35] => wenna_muede
WENNA: Oben am Karrenweg liegt ein Berg Buchenasche, den lässt mir die Köhlerin da! Hol mir eine Fuhre! Der Karren zieht nach links, da musst du gegenhalten. Zwei Weißlinge.
> Anfangen (3 Stunden im Spiel, 8 Minuten in echt) => aufgabe:asche
> „Heute nicht.“ => wenna

# asche_weg
WENNA: Wo ist meine Asche? Keine Asche, kein Geld!
! zeit+30
> „Schon gut.“ => @siedehaus

# asche_fertig
WENNA: Trocken und reine Buche! So will ich das sehen. Hier, zwei Weißlinge.
! geld+2; heute_asche; zeit+180; kraft-10; ort:siedehaus
> „Danke.“ => @siedehaus

# wenna_feuer
WENNA: Der Kessel muss die ganze Nacht heiß bleiben. Aber wehe, er kocht über!
WENNA: Buche brennt lang und ruhig. Fichte brennt wie verrückt und ist gleich wieder weg. Wird es zu heiß, zieh Asche drüber.
WENNA: Drei Weißlinge, und schlafen kannst du auch hier. Machst du es richtig gut, kriegst du vier.
! wissen:brennholz
> [feuer_perfekt] Das Feuer hüten, du weißt ja jetzt, wie (bis zum Morgen, 4 Weißlinge) => feuer_wieder
> Wach bleiben und das Feuer hüten (geht sofort los, 1 bis 4 Weißlinge) => spiel:feuer
> Danebenlegen und ab und zu nachsehen (10 Minuten in echt, bis zu 3 Weißlinge) => aufgabe:feuerwache
> „Heute nicht.“ => wenna

# feuer_weg
WENNA: Wo willst du hin? Und wer passt jetzt auf? Ich, ja? Na danke!
! wenna-1; heute_feuer; kessel_ueber=0
> Gehen => @siedehaus

# feuer_schlaf
Irgendwann bist du eingeschlafen. Am Morgen rüttelt dich Wenna wach.
[kessel_ueber] WENNA: Übergekocht! Ich steh bis zu den Knöcheln in Seife! Einen Weißling, mehr kriegst du nicht!
[!kessel_ueber] WENNA: Aufstehen! Die Seife ist gut geworden. Hier, drei Weißlinge.
! rast:siedehaus; heute_feuer; feuer_war; schlaf:11; leben+30
! [kessel_ueber] geld+1; krank_schaum
! [!kessel_ueber] geld+3; wenna+1; krank_schaum=0
! kessel_ueber=0; heute_feuer=0
> Aufstehen => morgen

# feuer_gut
[kessel_ueber] => feuer_ueber
Das Feuer hat die ganze Nacht ruhig gebrannt. Zwischendurch bist du immer mal eingenickt. Am Morgen rührt Wenna einmal im Kessel um und nickt.
WENNA: So gut krieg ich es selber kaum hin. Vier Weißlinge! Und sag das bloß keinem.
! krank_schaum=0; rast:siedehaus; schlaf:7; geld+4; wenna+2; leben+20; feuer_koennen+1; feuer_war; feuer_perfekt
> „Kein Wort.“ => morgen

# feuer_wieder
Buche, warten, wieder Buche. Als der Wind kommt, lässt du es ein Stück herunterbrennen. Zwischendurch nickst du immer mal ein. Am Morgen ist die Seife fertig.
WENNA: Vier Weißlinge! Langsam wirst du mir unheimlich.
! krank_schaum=0; rast:siedehaus; schlaf:7; geld+4; leben+20; feuer_war
> „Mir auch.“ => morgen

# feuer_mittel
[kessel_ueber] => feuer_ueber
Mal war das Feuer zu groß, mal zu klein. Zwischendurch bist du immer mal eingenickt. Aber die Seife ist noch im Kessel.
WENNA: Na ja. Geht. Buche braucht eine Weile, bis sie brennt, also leg früher nach. Und wenn es zu heiß wird, Asche drüber! Drei Weißlinge.
! krank_schaum=0; rast:siedehaus; schlaf:7; geld+3; leben+20; feuer_koennen+1; feuer_war
> „Merk ich mir.“ => morgen

# feuer_schlecht
[kessel_ueber] => feuer_ueber
Das Feuer war fast nie so, wie es sein sollte. Zwischendurch bist du immer mal eingenickt. Die Seife ist hin.
WENNA: Was ist das denn für eine Pampe? Ruhig soll es brennen! Nicht wild, nicht tot, ruhig! Einen Weißling, weil du wenigstens dageblieben bist.
! rast:siedehaus; schlaf:7; geld+1; leben+15; krank_pampe; feuer_war
> „Gebrannt hat es doch.“ => morgen

# feuer_ueber
Die halbe Nacht lief alles gut. Dann ist der Kessel übergekocht, und ein Teil der Seife schwimmt jetzt auf dem Boden.
WENNA: Einen Weißling. Und du nimmst dir jetzt den Lappen da!
! rast:siedehaus; schlaf:7; geld+1; leben+15; krank_schaum; kessel_ueber=0; feuer_war
> „Wenigstens ist der Boden jetzt sauber.“ => morgen

# morgen
[std<8] Ein neuer Tag. Es ist sieben Uhr.
[std>=8] Du hast lange geschlafen. Die Sonne steht schon hoch.
[tag>=2 & !morgen2 & haut_getan] Bei Tamme in der Gerberei müssen heute dreißig Häute umziehen. Drei Weißlinge.
! morgen2
> Aufstehen und los => @

# ubbo
[!ubbo_kennt] => ubbo1
[neu] UBBO: Oh. Du bist's. Vorsicht, das da ist heiß.
[!neu] UBBO: Und? Brauchst du was?
> [a.kessel=3 & !i.eimer & !i.kessel & !ubbo_zeigt] „Hast du einen großen alten Kessel?“ => ubbo_kessel
> [a.kessel=3 & !i.eimer & !i.kessel & ubbo_zeigt] „Ich nehme den alten Waschkessel.“ => ubbo_kessel2
> [!i.laterne] „Hast du eine Laterne?“ (3 Weißlinge) => ubbo_laterne
> „Verkaufst du Waffen?“ => ubbo_klinge
> Gehen => @

# ubbo1
Der Schmied ist so groß, dass er sich unter seinem eigenen Dach bücken muss. Er hält einen winzigen Nagel ins Licht.
UBBO: Schau mal. Der ist richtig gerade geworden.
! ubbo_kennt
> „Das ist ein Nagel.“ => ubbo2
> „Stimmt, sehr gerade.“ => ubbo2 | ubbo_lob

# ubbo2
[!ubbo_lob] UBBO: Ja. Ein guter.
[ubbo_lob] UBBO: Nicht wahr? Das sieht sonst nie einer.
UBBO: Ich bin Ubbo. Ich kann auch Schwerter. Aber die Stadtwache hat zweihundert Speerspitzen bestellt und nie bezahlt. Jetzt mach ich Nägel. Die werden bezahlt.
> „Kann ich verstehen.“ => ubbo

# ubbo_laterne
UBBO: Die da. Schau, das Türchen. Schließt ganz genau, da kommt kein Wind rein. Zwei Tage hab ich an dem Scharnier gesessen.
UBBO: Drei Weißlinge. Mach das Türchen mal auf und zu.
> [geld>=3] Auf und zu machen und kaufen (3 Weißlinge) => ubbo | geld-3; i.laterne=1
> „Schönes Türchen. Später.“ => ubbo

# ubbo_klinge
[faust>=2] UBBO: Dir würd ich eine machen. Aber erst, wenn die Wache bezahlt hat. Das hab ich mir geschworen.
[faust<2] UBBO: Dir nicht. Nicht böse sein. Du haust dir damit nur ins eigene Bein.
[i.haumesser] UBBO: Und das da an deinem Gürtel ist Rost mit Griff.
[jette_lehrt & faust<2] UBBO: Üb noch ein bisschen bei Jette. Dann reden wir.
[jette_kennt & !jette_lehrt & faust<2] UBBO: Jette am alten Steg könnte es dir beibringen. Wenn sie will. Meistens will sie nicht.
[!jette_kennt] UBBO: Am alten Steg übt vormittags Jette. Die war früher bei der Wache. Vielleicht bringt sie dir was bei. Meistens will sie nicht.
! jette_tipp
> [faust<2] „Ich probier's.“ => ubbo
> [faust>=2] „Dann warte ich, bis die zahlen.“ => ubbo

# ubbo_kessel
UBBO: Hinten liegt ein Waschkessel. Riesig. Hat aber ein Loch im Boden. Wofür denn?
! ubbo_zeigt
> „Für einen Krebs. Seiner ist ihm zu klein.“ => ubbo_kessel2

# ubbo_kessel2
[!ubbo_lob] UBBO: Ein Weißling, für das Eisen. Und grüß den Krebs.
[ubbo_lob] UBBO: Schenk ich dir. Du warst nett zu meinem Nagel. Und grüß den Krebs.
> [ubbo_lob] Den Waschkessel mitnehmen => @schmiede | i.eimer=1
> [!ubbo_lob & geld>=1] Kaufen (1 Weißling) => @schmiede | geld-1; i.eimer=1
> „Später.“ => @schmiede

# jette
[!jette_kennt] => jette1
[a.kuno=1] => jette_lehre
[a.kuno=9 & !jette_lehrt] => jette_lehre
[a.kuno<1] JETTE: Hat dich schon einer verprügelt? Nein? Dann verschwinde.
[a.kuno>=1 & heute_jette & faust<2] JETTE: Für heute reicht es. Morgen Vormittag.
[a.kuno>=1 & !heute_jette & faust<2] JETTE: Steh nicht rum. Was willst du?
[a.kuno>=1 & faust>=2] JETTE: Du schon wieder.
> [faust>=1 & faust<2 & !heute_jette] „Üben.“ (3 Stunden) => jette_ueben
> [faust>=2] „Kannst du mir noch mehr zeigen?“ => jette_genug
> Gehen => @

# jette1
Eine ältere Frau schlägt mit einem Holzschwert auf einen Pfosten ein, immer auf dieselbe Stelle. Sie dreht sich nicht um.
JETTE: Nein.
> „Ich hab doch noch gar nichts gesagt.“ => jette2
> Den Mund halten und zuschauen => jette2 | jette_still

# jette2
[!jette_still] JETTE: Du willst kämpfen lernen. Das wollen alle. Nein.
[jette_still] Nach einer ganzen Weile lässt sie das Holzschwert sinken.
[jette_still] JETTE: Du kannst den Mund halten. Das ist mehr, als die meisten können. Trotzdem nein.
JETTE: Wer noch nie verloren hat, hört nicht zu. Lass dich erst mal ordentlich verprügeln. Dann frag nach Jette.
! jette_kennt
> [a.kuno<1] „Nettes Angebot.“ => @
> [a.kuno>=1 & !kuno_besiegt] „Schon passiert. Kuno, in der Schenke.“ => jette_lehre
> [kuno_besiegt] „Ich hab Kuno besiegt. Aber das war Glück.“ => jette_lehre

# jette_spaet
JETTE: Zu spät. Das dauert, und mittags ist Schluss. Morgen, und zwar früh.
> „Na gut.“ => @

# jette_muede
JETTE: Du schläfst im Stehen. Komm wieder, wenn du wach bist.
> „Na gut.“ => @

# jette_lehre
[std>=11] => jette_spaet
[kraft<=35] => jette_muede
[!kuno_besiegt] JETTE: Kuno hat dich also kleingekriegt. Wo hast du hingeschaut?
[kuno_besiegt & !kuno_verbrannt] JETTE: Du hast Kuno umgehauen und weißt nicht mal, wie. Das war Glück. Wo hast du hingeschaut?
[kuno_verbrannt] JETTE: Du hast Kuno die Augenbrauen weggebrannt. Lustig. Und was machst du beim Nächsten, ohne Rolle? Wo schaust du hin?
> „Auf die Fäuste.“ => jette_lehre2
> „Ehrlich? Ich hab die Augen zugemacht.“ => jette_lehre2 | jette_ehrlich

# jette_lehre2
[!jette_ehrlich] JETTE: Falsch.
[jette_ehrlich] JETTE: Wenigstens lügst du nicht.
JETTE: Auf die Schultern. Zieht er eine zurück, holt er aus. Dann gehst du zur Seite. Bleiben sie ruhig, kommt die Faust geradeaus. Dann nimmst du die Arme hoch.
JETTE: Nimmt er den Kopf runter, rennt er los. Weg da. Und zuhauen darfst du, wenn er schnauft. Vorher nicht.
! wissen:schulter
> „Zeig es mir.“ (3 Stunden) => jette_lehre3
> „Ein andermal.“ => @

# jette_lehre3
Drei Stunden lang schlägt sie nach dir, und drei Stunden lang versuchst du, die Schläge kommen zu sehen. Am Ende klappt es ab und zu.
! [a.kuno<9] a.kuno=2
! [faust<1] faust=1
! jette_lehrt; heute_jette; zeit+180; kraft-10
> „Danke. Glaube ich.“ => @

# jette_ueben
[std>=11] => jette_spaet
[kraft<=35] => jette_muede
Wieder drei Stunden. Jette zeigt dir, wie man aus der Hüfte schlägt und nicht nur mit dem Arm. Du kriegst einiges ab.
! jette_tage+1; heute_jette; zeit+180; leben-6; kraft-10
! [jette_tage>=2] faust=2
[jette_tage<1] JETTE: Weniger schlecht als beim letzten Mal. Morgen wieder.
[jette_tage>=1] JETTE: Das reicht. Mit den Fäusten kann ich dir nichts mehr zeigen.
> „Mir tut alles weh.“ => @

# jette_genug
JETTE: Mit den Fäusten nicht. Besorg dir eine richtige Waffe, dann reden wir weiter.
> „Wo kriege ich die her?“ => jette_genug2

# jette_genug2
JETTE: Dein Problem.
> Gehen => @
`);
SZENEN.push(String.raw`
# abend1
Abends ist die Schenke brechend voll. Einer spielt Geige, nicht gut, aber laut. Es riecht nach Suppe.
[!drin & !bolle_kennt] BOLLE: Tür zu! Dich kenn ich nicht. Ich bin Bolle, mir gehört der Laden. Namen merk ich mir nicht.
[!drin & bolle_kennt & !gerettet] BOLLE: Tür zu, {anrede}! Da bist du ja wieder.
[!drin & bolle_kennt & gerettet] BOLLE: Tür zu, {anrede}! Sieh an, du kannst ja wieder laufen.
[drin & !bolle_kennt] BOLLE: He! Aufwachen! Den ganzen Tag auf meiner Bank gepennt und nichts bestellt! Ich bin Bolle, mir gehört der Laden. Namen merk ich mir nicht.
[drin & bolle_kennt] BOLLE: Rutsch rüber, {anrede}, jetzt wird es voll.
[!bolle_kennt & i.holzschuhe] BOLLE: Dich hört man ja bis zum Tresen, mit dem Holz an den Füßen. Du heißt Klotz.
[!bolle_kennt & !i.holzschuhe] BOLLE: Du heißt {anrede}. Rate mal, warum.
[!suppe_bezahlt] BOLLE: Setz dich. Die erste Suppe geht aufs Haus. Die zweite nicht.
[suppe_bezahlt] BOLLE: Setz dich. Die hier geht aufs Haus. Gewöhn dich nicht dran.
! abend1; bolle_kennt; leben+10; kraft+15
> Essen und zuhören, was die Leute reden => abend2

# abend2
Am Nebentisch geht es um den Großen Schluck, das größte Loch im Seegrund, durch das jedes Jahr das Wasser abläuft. Einer schwört, dass es dort nachts klopft. Tief unten.
[riemen_schuld] Alle lachen. Nur Ilka nicht.
[!riemen_schuld & ilka_kennt] Alle lachen. Nur Ilka in der Ecke nicht.
[!riemen_schuld & !ilka_kennt] Alle lachen. Nur eine Frau mit Kletterseilen über der Schulter nicht.
[!riemen_schuld & !ilka_kennt] „Ilka Dreiseil“, sagt dein Nachbar leise. „Die steigt mit ihren Leuten in die Löcher runter und holt raus, was der See verschluckt hat. Verrückt, die ganze Bande.“
! wissen:klopfen
> Weiteressen => abend3

# abend3
Dann geht die Tür auf, und es wird still. Ein Kerl wie ein Schrank geht von Tisch zu Tisch, und jeder legt ihm Geld hin. Vor dir bleibt er stehen.
KUNO: Ein neues Gesicht! Ich bin Kuno. Ein Weißling am Abend, und dir passiert hier nichts.
> „Was soll mir denn hier passieren?“ => kuno_was
> [geld>=1] „Hier, nimm.“ (1 Weißling) => kuno_zahlen | geld-1
> „Ich hab kein Geld.“ => kuno_nichts
> „Von mir kriegst du nichts.“ (Kampf) => kampf:kuno

# kuno_was
KUNO: Ich.
> [geld>=1] „Hier, nimm.“ (1 Weißling) => kuno_zahlen | geld-1
> „Ich hab kein Geld.“ => kuno_nichts
> „Von mir kriegst du nichts.“ (Kampf) => kampf:kuno

# kuno_nichts
[geld>=1] KUNO: Komisch. Deine Tasche klimpert.
[geld<1] KUNO: Schade. Alle mal hersehen!
Er packt dich am Hemd und zieht dich hoch.
> [geld>=1] „Schon gut, schon gut. Hier.“ (1 Weißling) => kuno_zahlen | geld-1
> Stillhalten und die Ohrfeige einstecken => kuno_ohrfeige
> Sich wehren (Kampf) => kampf:kuno

# kuno_ohrfeige
Es klatscht. Dir klingeln die Ohren, und keiner sieht hin.
KUNO: Morgen hast du was dabei. Ja?
[!jette_kennt] BOLLE: Wenn du lernen willst, wie man sich wehrt: Jette, vormittags am alten Steg. Die war früher bei der Stadtwache.
! leben-6; kuno_kennt; heute_kuno; jette_tipp
! [a.kuno<1] a.kuno=1
> „Ja.“ => abend_nach

# kuno_zahlen
KUNO: Siehst du, tut gar nicht weh.
[jette_kennt] Er geht zum nächsten Tisch. Jette hat vom Tresen aus zugesehen. Sie schüttelt den Kopf.
[!jette_kennt] Er geht zum nächsten Tisch. Eine ältere Frau mit grauem Zopf hat vom Tresen aus zugesehen. Sie schüttelt den Kopf.
! kuno_kennt; kuno_bezahlt; jette_verachtet; heute_kuno
> Weiteressen => abend4

# kuno_zahlen_spaet
„Schon gut! Ich zahle!“
[geld>=2] KUNO: Jetzt kostet es zwei. Wegen der Mühe.
[geld=1] KUNO: Jetzt kostet es zwei. Mehr hast du nicht? Dann her mit dem Rest.
[geld<1] KUNO: Womit denn? Du hast ja wirklich nichts! Na, dann beim nächsten Mal.
[!jette_kennt] BOLLE: Wenn du lernen willst, wie man sich wehrt: Jette, vormittags am alten Steg. Die war früher bei der Stadtwache.
! jette_tipp
! geld-2; kuno_kennt; leben+8; heute_kuno
! [a.kuno<1] a.kuno=1
> Hinsetzen => abend_nach

# kuno_niederlage
Du liegst auf dem Boden, und die Decke dreht sich.
[geld>=5] Eine Hand greift in deine Tasche und nimmt vier Weißlinge raus. Den Rest lässt sie drin.
[geld>=1 & geld<5] Eine Hand greift in deine Tasche und nimmt alles raus, was drin ist.
[geld<1] Eine Hand greift in deine Tasche und findet nichts.
KUNO: Nichts für ungut, {anrede}. Nächstes Mal zahlst du einfach.
Bolle zieht dich hoch und klatscht dir einen nassen Lappen aufs Auge.
[!jette_kennt] BOLLE: Das war ja nicht mit anzusehen. Geh vormittags zum alten Steg, zu Jette. Die war früher bei der Stadtwache. Vielleicht erbarmt sie sich.
! jette_tipp
! geld-4; kuno_kennt; leben=12; verloren+1; heute_kuno; zeit+30
! [a.kuno<1] a.kuno=1
> Hinsetzen => abend_nach

# kuno_sieg
Kuno geht zu Boden und bleibt sitzen. Es ist so still, dass man die Suppe kochen hört.
[a.kuno<1] Damit hat keiner gerechnet, du selber am wenigsten.
[a.kuno>=1 & jette_kennt] Jette sitzt am Tresen. Sie hebt kurz ihren Becher.
KUNO: Is ja gut. Is ja gut! Hier, zwei Weißlinge, und du lässt mich in Ruhe. Abgemacht?
Er steht auf und geht. Am Nebentisch rückt einer zur Seite und macht dir Platz.
! a.kuno=9; kuno_kennt; kuno_besiegt; faust+1; geld+2; heute_kuno
> Hinsetzen => abend_nach

# abend_nach
[!abend_fertig] => abend4
Langsam reden die Leute wieder. Der Geiger spielt weiter, als wäre nichts gewesen.
> Weiter => @kieloben

# abend4
Bolle lässt sich neben dich auf die Bank fallen.
BOLLE: Wo schläfst du? Bei mir kostet ein Bett einen Weißling.
[feuer_war] BOLLE: Oder bist du der Dumme, der Wennas Feuer hütet? Riechen tust du so. Dann hast du ja einen Schlafplatz.
[!feuer_war & wasser_getan] BOLLE: Oder du gehst zu Wenna. Die sucht dauernd einen Dummen, der nachts ihr Feuer hütet. Da schläfst du umsonst und kriegst noch Geld dafür.
[!feuer_war & !wasser_getan] BOLLE: Wenna oben im Siedehaus am Ufer sucht auch dauernd einen Dummen, der nachts ihr Feuer hütet. Da schläfst du umsonst und kriegst noch Geld dafür. Aber nur, wenn sie dich kennt. Schufte erst mal tagsüber bei ihr.
[!feuer_war & wasser_getan & std<21] BOLLE: Sei vor zehn da. Danach schnarcht sie.
[!feuer_war & wasser_getan & std>=21] BOLLE: Aber nicht mehr heute. Um die Zeit schnarcht sie schon.
! abend_fertig; bolle_kennt; zeit+60
> [!feuer_war & wasser_getan & std<21] „Den Dummen kann ich machen.“ => @kieloben
> [!feuer_war & wasser_getan & std>=21] „Dann eben morgen.“ => @kieloben
> [!feuer_war & !wasser_getan] „Ich frag sie mal nach Arbeit.“ => @kieloben
> [feuer_war] „Geräuchert halte ich länger.“ => @kieloben

# bolle
[!bolle_kennt] => bolle1
[kuno_verbrannt & heute_kuno & !kuno_lob] BOLLE: Mein Balken da oben ist schwarz. Aber Kunos Gesicht war es wert. Nur nie wieder, verstanden?
[kuno_besiegt & !kuno_verbrannt & heute_kuno & !kuno_lob] BOLLE: Du hast Kuno umgehauen. In meiner Schenke. Und kein einziger Stuhl ist kaputt!
[kuno_besiegt & !heute_kuno & !kuno_lob] BOLLE: Seit Kuno dich in Ruhe lässt, sitzt er ganz brav in der Ecke. Herrlich.
[neu] BOLLE: Was willst du, {anrede}?
[!neu] BOLLE: Also, was willst du?
! [kuno_besiegt] kuno_lob
> [geld>=1] „Eine Suppe.“ (1 Weißling, gibt Leben und Kraft) => bolle_suppe | geld-1
> [a.kessel<1 & abend1] „Kann ich hier irgendwas tun?“ => bolle_kessel
> [i.kessel] „Hier ist dein Kessel.“ => bolle_kessel_da
> [fische>=1] „Ich hab Fisch.“ (Weißfisch 1, Schleie 2, Aal 4 Weißlinge) => spiel:fisch
> [i.salz] „Brauchst du Salz?“ (6 Weißlinge) => bolle_salz
> [!bolle_quast] „Kennst du einen Veit Quast?“ => bolle_quast
> [abend1 & !bolle_kuno & !kuno_besiegt] „Warum zahlen alle an Kuno?“ => bolle_kuno
> Gehen => @

# bolle1
BOLLE: Dich hab ich hier noch nie gesehen. Ich bin Bolle, mir gehört der Laden. Namen merk ich mir nicht, also heißt du {anrede}.
! bolle_kennt
> „Von mir aus.“ => bolle

# bolle_suppe
[!heute_fisch] BOLLE: Fischsuppe. Ist kein Fisch drin. Der See ist ja weg.
[heute_fisch] BOLLE: Fischsuppe. Heute ist sogar Fisch drin. Die Leute beschweren sich, dass sie anders schmeckt.
! leben+15; zeit+20; kraft+15; suppe_bezahlt
> Aufessen => bolle

# bolle_fisch
[!fisch_verkauft] BOLLE: Fisch? Echter? Leg das hin. Leg das sofort hin!
[!fisch_verkauft] Sie macht die Küchentür zu und zählt dir leise das Geld auf den Tisch.
[fisch_verkauft] BOLLE: Her damit, {anrede}. Bevor es einer riecht.
! fisch_verkauft; heute_fisch
> Das Geld einstecken => bolle

# bolle_salz
BOLLE: So viel? Wem hast du das denn geklaut?
Sie wartet nicht auf die Antwort.
BOLLE: Will ich gar nicht wissen. Sechs Weißlinge, und ich hab dich nie gesehen.
! i.salz=0; geld+6
> „Wen?“ => bolle

# bolle_quast
BOLLE: Namen, Namen. Wie sieht er denn aus?
> „Dünn, schwarzer Bart, misst dauernd alles nach.“ => bolle_quast2

# bolle_quast2
BOLLE: Ach, der! Hat meine Tische nachgemessen und gesagt, sie sind schief. Der war hier, elf, zwölf Wochen her. Dann hatte er auf einmal neue Kleider, ist hoch zum Tor, und sie haben ihn reingelassen. Einfach so.
Quast ist also in der Stadt.
! wissen:quast; bolle_quast
> „Den finde ich.“ => bolle

# bolle_kuno
BOLLE: Weil er dir sonst eine reinhaut. Und danach haut er meine Stühle kaputt. Ein Weißling ist billiger als ein Stuhl.
BOLLE: Nur Jette zahlt nie. Bei der hat er es einmal versucht. Er hinkt heute noch, wenn es regnet. Die übt vormittags am alten Steg, falls du was lernen willst.
! bolle_kuno; jette_tipp
> „Gut zu wissen.“ => bolle

# bolle_kessel
BOLLE: Mir hat einer den Suppenkessel geklaut! Den großen! Jetzt koch ich in drei kleinen Töpfen. Ich stell ihn raus zum Trocknen, und weg ist er. Hinten geht eine Spur zum Tümpel. Aber das sind keine Füße.
BOLLE: Bring ihn mir wieder, und du schläfst hier umsonst. Bis das Wasser kommt.
! a.kessel=1
> „Ich seh mal nach.“ => bolle

# bolle_kessel_da
BOLLE: Mein Kessel! Wer war das? Den bring ich um!
> „Ein Krebs. Er hat drin gewohnt.“ => bolle_kessel_da2

# bolle_kessel_da2
BOLLE: Gewohnt? In meinem Suppenkessel?
Sie denkt kurz nach.
BOLLE: Na ja. Dann schmeckt die Fischsuppe endlich mal nach was. Hier, ein Weißling, und ab heute schläfst du umsonst, {anrede}. Versprochen ist versprochen.
! i.kessel=0; bett; a.kessel=9; bolle+2; geld+1
> „Danke, Bolle. Ich nehm trotzdem keine Suppe.“ => @

# krebs
[a.kessel=3 & i.eimer] => krebs_tausch
[a.kessel>=2] => krebs_wieder
Am Tümpel steht Bolles Kessel. Dann bekommt er Beine. Ein Krebs, groß wie ein Hund, wohnt darin und trägt ihn auf dem Rücken herum.
! a.kessel=2
> Mit einem Ast draufhauen => krebs_hau
> Den Kessel wegziehen => krebs_zieh
> Sich hinsetzen und erst mal zuschauen => krebs_schau

# krebs_wieder
Der Krebs sitzt immer noch in Bolles Kessel und sieht dich an.
> Mit einem Ast draufhauen => krebs_hau
> Den Kessel wegziehen => krebs_zieh
> Sich hinsetzen und erst mal zuschauen => krebs_schau
> Weggehen => @unterfisch

# krebs_hau
Der Krebs zieht sich in den Kessel zurück. Es scheppert, sonst passiert nichts. Dann kommt eine Schere raus und zwickt dich ins Bein.
! leben-4
> „Au!“ => krebs_wieder

# krebs_zieh
Du ziehst. Der Krebs zieht auch. Der Krebs ist stärker. Dann zwickt er dich in die Hand.
! leben-6
> „Au!“ => krebs_wieder

# krebs_schau
Der Krebs findet einen alten Eimer, dreht ihn um und misst ihn mit der Schere ab. Zu klein. Er lässt ihn liegen und sucht weiter.
Bolles Kessel ist ihm auch schon zu eng, die Hälfte der Beine hängt raus. Der will umziehen. Er findet nur nichts Größeres.
! wissen:kesselkrebs; wissen:einsiedler; krebs_klug; zeit+40
! [a.kessel<3] a.kessel=3
> „Ein größerer Kessel. So was hat vielleicht ein Schmied.“ => @unterfisch

# krebs_tausch
Du stellst den großen Waschkessel an den Tümpel und gehst ein Stück weg.
Der Krebs kommt näher und misst ihn ab. Einmal. Zweimal. Dann geht alles ganz schnell: raus aus dem einen, rein in den anderen, und weg ist er.
! i.eimer=0; i.kessel=1; wissen:kesselkrebs; wissen:einsiedler; zeit+30
> Bolles Kessel nehmen => @unterfisch

# ilka
[riemen_schuld & gelogen] => ilka_nein
[!ilka_kennt & !riemen_schuld & riemen!=1] ILKA: Der Platz ist besetzt.
[!ilka_kennt & !riemen_schuld & riemen!=1] Neben ihr ist eine halbe Bank frei.
[!ilka_kennt & riemen=1] ILKA: Du hast den Riemen ausgesucht. Der ist gut. Setz dich.
[riemen_schuld & !ilka_riemen & ilka>=1] ILKA: Der Riemen war Mist. Aber du hast es zugegeben. Setz dich.
[riemen_schuld & !ilka_riemen & ilka<1] ILKA: Pelle hat sich wegen dir den Arm gebrochen. Und du kriegst den Mund nicht auf.
[neu & ilka_kennt] ILKA: Mach's kurz.
[!neu] ILKA: Noch was?
! ilka_kennt
! [riemen_schuld] ilka_riemen
> [a.salz=2] „Ich weiß, was in dem Fass war.“ => ilka_leise
> [a.salz=4] „Ich war in der Höhle.“ => ilka_leise
> „Was macht ihr da unten in den Löchern?“ => ilka_unten
> „Klopft es wirklich im Großen Schluck?“ => ilka_klopf
> [eimer_zahl<1] „Kann ich bei euch mitmachen?“ => ilka_anfang
> Gehen => @

# ilka_leise
ILKA: Nicht hier. Morgen, am Großen Schluck. Bis fünf sind wir da.
Sie schaut zu dem Tisch hinüber, an dem zwei Männer von der Stadtwache trinken.
> „Morgen.“ => @

# ilka_nein
ILKA: Du hast mich angelogen. Verschwinde.
> Gehen => @

# ilka_unten
ILKA: Rausholen, was der See gefressen hat. Münzen. Anker. Einmal eine ganze Glocke. Die Leute nennen uns Schlundfahrer.
ILKA: Da unten gehört alles {umbe}. Also grüßt man, wenn man reinkommt, und nimmt nicht alles mit. Wer alles mitnimmt, kommt nicht wieder hoch.
! ilka_kennt
> „Was anderes.“ => ilka

# ilka_klopf
ILKA: Steine. Da fallen Steine runter.
Sie sieht dabei in ihren Becher. Ihre Leute haben aufgehört zu reden.
! ilka_kennt; ilka_schweigt
> „Was anderes.“ => ilka

# ilka_anfang
ILKA: Du? Bei uns hält einer das Seil, und am anderen Ende hängt jemand. Dir würde ich nicht mal meinen Becher zum Halten geben. Komm morgens zum Großen Schluck, dann darfst du Schlamm sieben.
! ilka_kennt
> „Was anderes.“ => ilka

# kuno_gruss
Kuno kommt dir auf dem Weg entgegen.
[kuno_besiegt] KUNO: Tag.
[kuno_besiegt] Er macht dir Platz. Einen großen Schritt.
[!kuno_besiegt] KUNO: {anrede}! Schönes Wetter, was? Bis heute Abend!
! kuno_gruss
> „Tag.“ => @unterfisch
> Nichts sagen => @unterfisch

# kuno_wieder
Du sitzt noch nicht mal, da steht Kuno schon neben dir.
KUNO: Na, {anrede}? Ein Weißling, wie immer.
> [geld>=1] „Hier, nimm.“ (1 Weißling) => kuno_wieder_zahl | geld-1; heute_kuno
> [geld<1] „Ich hab kein Geld.“ => kuno_nichts
> „Heute nicht. Und morgen auch nicht.“ (Kampf) => kampf:kuno
> [i.rolle] Die Zauberrolle aufbrechen (geht nur einmal) => kuno_funke
> Umdrehen und wieder rausgehen => @unterfisch

# kuno_wieder_zahl
KUNO: Mit dir kann man arbeiten.
> Gehen => @

# kuno_funke
Du brichst das Siegel. Ein Funke, groß wie eine Faust, schießt aus der Rolle. Danach hat Kuno keine Augenbrauen mehr und ein Loch im Hut.
KUNO: Bist du irre?! Bleib mir bloß vom Leib!
Er rennt raus. Der will kein Geld mehr von dir. Die Rolle ist leer.
BOLLE: Mach das noch einmal, und du fliegst hinterher! Der ganze Laden ist aus Holz!
! i.rolle=0; kuno_kennt; a.kuno=9; kuno_besiegt; kuno_verbrannt; bolle-1; heute_kuno; wissen:rolle
> „Hat aber geholfen.“ => @

# pelle
[neu] PELLE: He, {anrede}! Halt mal kurz das Seil. Danke.
[!neu] PELLE: Was noch?
> „Wofür ist das Seil?“ => pelle_unten
> „Danke noch mal für das Brot.“ => pelle_brot
> Gehen => @

# pelle_unten
PELLE: Für Ilka Dreiseil. Die klettert damit in die Löcher im Seegrund und holt raus, was der See verschluckt hat. Ich steh oben und halte fest. Runter darf ich noch nicht.
PELLE: Das größte heißt der Große Schluck. Da unten ist es eiskalt, mitten im Sommer. Und die Laternen gehen fast aus. Wieso, sagt Ilka nur denen, die runtergehen.
! wissen:schluck
> „Und da willst du freiwillig runter?“ => pelle_runter

# pelle_runter
PELLE: Klar! Ilka sagt, wenn ich einen Sommer lang keinen fallen lasse, darf ich mit.
> „Und? Schon einen fallen lassen?“ => pelle_fallen
> Gehen => @

# pelle_fallen
PELLE: Nur einen Eimer. Der zählt nicht.
> Gehen => @

# pelle_brot
PELLE: Ach, war doch nur Brot. Außerdem war es hart.
> „War es.“ => @

# nele
[!nele_kennt] Du kletterst die Leiter hoch, sie nimmt kein Ende. Oben sitzt eine junge Frau zwischen Papierstapeln und schreibt.
[!nele_kennt] NELE: Siebenundvierzig Sprossen. Die meisten kehren bei zwanzig um. Ich bin Nele, von den Peglern. Wir messen das Wasser. Und wenn sich die Stadt und Unterfisch streiten, dürfen wir schlichten. Also dauernd.
[neu & nele_kennt] NELE: Setz dich. Aber nicht auf die Zahlen!
[!neu] NELE: Noch was? Ich kann beim Schreiben reden.
! nele_kennt
> [kerben_gelesen & !kerben_erzaehlt] „An der versunkenen Kapelle sind Kerben. Hundert Jahre lang, jedes Jahr eine.“ => nele_kerben
> [ruppo_gestanden & !faelscher_erzaehlt] „Die Striche unten am Turm sind gefälscht.“ => nele_faelscher
> „Verschwindet der See jedes Jahr zur gleichen Zeit?“ => nele_wasser
> „Und wer hat recht, die Stadt oder Unterfisch?“ => nele_recht
> Die Aussicht anschauen => nele_aus
> Wieder runterklettern => @pegel

# nele_recht
NELE: Kommt drauf an, zu wem du betest. Die Stadt hat {ohrd}, und bei dem gilt, was auf Papier steht. Die Kletterer haben {umbe}, und dem gehört alles, was in der Tiefe liegt.
NELE: Wir Pegler halten es mit {sulme}. Die sagt, Wasser ist nur geliehen. Damit sind beide sauer auf uns.
! wissen:goetter
> „Was anderes.“ => nele

# nele_wasser
NELE: Eben nicht! Dieses Jahr sechs Wochen zu früh. Letztes Jahr fünf, davor vier. Und wenn ich das unten erzähle, sagen sie: schön, mehr Sommer.
NELE: Und noch was. Die Striche unten am Messturm passen manchmal nicht zu meinen Zahlen. Entweder ich kann nicht rechnen, oder da ritzt einer dran rum. Und ich kann rechnen.
[ruppo_verdacht] Du denkst an Ruppo. Der hatte es plötzlich sehr eilig, dich loszuwerden.
! wissen:frueher; nele_strich
> „Was anderes.“ => nele

# nele_aus
[std>=20] Es ist dunkel. Du siehst die Lichter der Stadt und die Feuer in Unterfisch. Mittendrin ist ein großer Fleck, da brennt gar nichts.
[std<20] Von hier oben siehst du alles: die Stadt auf ihrem Fels, Unterfisch, die Werkstätten am Ufer, das alte Schiff im Schlamm. Und mittendrin ein schwarzes Loch, so groß wie ein Marktplatz.
[std<20] Neben dem Loch ragt ein kleines Dach aus dem Schlick. Und auf der anderen Seite, hinter einem Feld voller Binsen, glitzert noch ein Rest Wasser.
NELE: Der Große Schluck. Da läuft das Wasser ab. Ein paar Verrückte klettern da an Seilen rein. Sie sagen, unten ist es auch im Sommer eiskalt, und die Laternen brennen nur noch halb so hell.
! wissen:schluck
! [!nele_sicht & std>=5 & std<20] nele_sicht; zeit+20
> [std<20 & !w.ohle] „Und das Wasser da hinten?“ => nele_loch
> „Was anderes.“ => nele

# nele_loch
NELE: Das letzte Loch, in dem noch was steht. Ohle fischt da. Den darfst du nicht erschrecken. Unten am Turm geht ein trockenes Bachbett ab, da kommst du hin, ohne nass zu werden.
> „Was anderes.“ => nele

# nacht
[!nacht_klopf] Mitten in der Nacht wachst du auf. Tief unter dem Boden klopft etwas, ganz gleichmäßig. Du hältst die Luft an und hörst hin. Dann ist es still.
[nacht_klopf & !umbe_sauer] Du schläfst durch. Jedenfalls fast. Einer schnarcht wie eine Säge.
[nacht_klopf & umbe_sauer] Du träumst von einer leeren Schale aus Stein. Als du aufwachst, klopft es unter dem Boden, genau unter deinem Bett. Neunmal.
! rast:kieloben; schlaf:15; leben+30; wissen:klopfen; nacht_klopf
> Aufstehen => morgen

# ruhe_siede
Du legst dich hinten ins Stroh. Als du aufwachst, ist es sechs Uhr abends.
WENNA: Na, ausgeschlafen? Du schnarchst wie mein Kessel!
> Aufstehen => @

# ruhe_schenke
[!abend1] => abend1
Du legst dich auf eine Bank an der Wand. Als du aufwachst, ist es sechs Uhr abends, und auf deinen Füßen sitzt einer.
> Aufstehen => @

# umgefallen
[std>=3 & std<17] => umgefallen_tag
Nur kurz hinsetzen, denkst du. Dann bist du weg.
[allein & geld>=1] Am Morgen tut dir alles weh, und deine Tasche ist leichter. Da hat sich jemand bedient.
[allein & geld<1] Am Morgen tut dir alles weh. Jemand hat deine Taschen umgedreht. War aber nichts drin.
[!allein] Am Morgen tut dir alles weh. Aber es waren Leute in der Nähe, geklaut hat keiner was.
! [allein] geld-3
! schlaf:8
> Aufstehen => morgen

# umgefallen_tag
Nur kurz hinsetzen, denkst du. Dann bist du weg.
[allein & geld>=1] Vier Stunden später wachst du auf, und deine Tasche ist leichter. Da hat sich jemand bedient.
[allein & geld<1] Vier Stunden später wachst du auf. Jemand hat deine Taschen umgedreht. War aber nichts drin.
[!allein] Vier Stunden später wachst du auf, und dir tut alles weh. Aber es waren Leute in der Nähe, geklaut hat keiner was.
! [allein] geld-3
! ruhe+240; kraft+30
> Aufstehen => @

# nacht_kahn
Für ein Bett reicht dein Geld nicht. Du kriechst draußen unter ein umgedrehtes Boot. Der Boden ist nass, und irgendwas krabbelt dir über die Beine.
! rast:kieloben; schlaf:10; leben+15
> Aufstehen => morgen
`);
