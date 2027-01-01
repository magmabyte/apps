/* Draußen: Seegrund und Hang. Ton siehe szenen_1.js.
   Hedde: müde, trocken, redet in Zettellänge. Ohle: mürrisch und leise, Leute stören ihn. Ilka: kühl, knapp.
   Regel hier draußen: Es hilft keiner mehr. Was man früher gelernt hat, muss man selbst anwenden. Kein Text sagt vorher, welche Wahl die richtige ist. */
SZENEN.push(String.raw`
# hedde
[!hedde_kennt] => hedde1
[i.tasche] => hedde_tasche
[a.zettel=2] => hedde_antwort
[neu & !hedde_gelogen] HEDDE: Du. Tritt nicht auf die Erde, die ist heiß.
[neu & hedde_gelogen] HEDDE: Was willst du. Geld ist hier keins mehr.
[!neu] HEDDE: Sonst was?
> [!heute_meiler & !hedde_gelogen & hang_tage<3] „Hast du Arbeit für mich?“ (3 Weißlinge und Suppe) => hedde_lehre
> [!heute_meiler & !hedde_gelogen & hang_tage>=3] „Willst du schlafen? Ich pass auf.“ (1 bis 4 Weißlinge) => hedde_job
> [!heute_meiler & !hedde_gelogen & hang_tage>=3] „Ist noch Holz zu tragen?“ (3 Weißlinge und Suppe) => hedde_lehre
> [a.zettel<1 & hang_tage>=1 & !schlucht_leer] „Ich muss runter zum Ufer. Brauchst du was?“ => hedde_zettel
> [a.zettel=3 & !schlucht_leer] „Was weißt du über den Träger von damals?“ => hedde_traeger
> [!schlucht_warnung & !wolf_besiegt] „Wo führt der Pfad da oben hin?“ => hedde_schlucht
> [schlucht_warnung & !wolf_besiegt] „Wie kommt man an den Wölfen vorbei?“ => hedde_wolf
> „Wieso haben die Eichen keine Rinde?“ => hedde_rinde
> Gehen => @

# hedde1
Sie dreht sich nicht um. Sie klopft mit einer Schaufel Erde fest, bis kein Rauch mehr durchkommt.
HEDDE: Der Aschehaufen ist unten am Karrenweg. Hier oben gibt es nichts umsonst.
> „Ich suche Arbeit.“ => hedde2
> [tamme_kennt] „Tamme sagt, du redest nicht mit ihm.“ => hedde2 | hedde_tamme_erwaehnt

# hedde2
[hedde_tamme_erwaehnt] HEDDE: Er redet nicht mit mir. Das ist ein Unterschied.
[!hedde_tamme_erwaehnt] HEDDE: Arbeit. Kannst du Holz tragen, ohne zu jammern?
[hedde_tamme_erwaehnt] HEDDE: Und du? Willst du was, oder trägst du nur Tratsch den Berg hoch?
HEDDE: Hedde Rauk. Mehr musst du nicht wissen.
! hedde_kennt
> [i.tasche] „Ich hab was für dich. Aus der Schlucht.“ => hedde_tasche
> [!i.tasche & !hedde_tamme_erwaehnt] „Was zahlst du?“ => hedde_lehre
> [!i.tasche & hedde_tamme_erwaehnt] „Ich will Arbeit. Was zahlst du?“ => hedde_lehre
> „Ich komm wieder.“ => @

# hedde_lehre
[std>=13] => hedde_spaet
[kraft<=35] => hedde_muede
[hang_alle] => hang4
[hang_tage=1] => hang2
[hang_tage=2] => hang3
[hang_ab] HEDDE: Das Holz liegt noch da. Diesmal alles.
[!hang_ab] HEDDE: Drei Weißlinge am Tag, und mittags Suppe. Dafür trägst du Holz. Die Scheite da unten müssen hier hoch, und zwar alle.
[!hang_ab] HEDDE: Vom Meiler lässt du die Finger. Da sind drei Wochen Arbeit drin.
> Anfangen (6 Stunden im Spiel, 20 Minuten in echt) => aufgabe:hang_holz
> „Zu schwer.“ => @

# hang2
HEDDE: Du bist ja wieder da. Dann ist heute Erde dran.
Sie zeigt auf einen Haufen und ein Sieb, so breit wie eine Tür.
HEDDE: Steine raus, Wurzeln raus. Das kommt später oben auf den Meiler. Wo ein Stein drin steckt, zieht Luft durch.
> Anfangen (6 Stunden im Spiel, 30 Minuten in echt) => aufgabe:hang_erde
> „Heute nicht.“ => hedde

# hang3
HEDDE: Der hier wird heute fertig, und der nächste muss stehen. Du reichst mir das Holz. Ich stapel. Du stapelst nicht.
> Anfangen (6 Stunden im Spiel, 45 Minuten in echt) => aufgabe:hang_stapel
> „Heute nicht.“ => hedde

# hang4
HEDDE: Holz ist immer zu tragen. Du weißt, wo es liegt.
> Anfangen (6 Stunden im Spiel, 30 Minuten in echt) => aufgabe:hang_mehr
> „Heute nicht.“ => hedde

# hang1_fertig
Das letzte Scheit liegt oben. Hedde gibt dir eine Schüssel Suppe und setzt sich auf den Stapel.
HEDDE: Unter der Erde da glüht es. Das Holz soll aber nicht brennen, nur verkohlen. Kriegt er Luft, brennt er, und ich verkauf Asche.
HEDDE: Drei Weißlinge. Wenn du willst, schlaf beim Meiler. Da ist es warm.
! geld+3; heute_meiler; hang_tage=1; hedde_bett; wissen:koehler; zeit+360; kraft-20
> „Morgen wieder?“ => @eichenhang

# hang2_fertig
Du hast Erde in den Ohren und Erde in der Suppe. Hedde greift in den gesiebten Haufen und lässt ihn durch die Finger laufen.
HEDDE: Kein Stein. Geht doch.
HEDDE: Drei Weißlinge. Morgen brauch ich zwei Hände mehr.
! geld+3; heute_meiler; hang_tage=2; zeit+360; kraft-20; hedde+1
> „Ich hab genau zwei.“ => @eichenhang

# hang3_fertig
Der alte Meiler ist ringsum mit Erde zugemacht. Er muss abkühlen, bevor Hedde die Kohle herausholt. Daneben steht der neue, rund und mit einem Schacht in der Mitte. Morgen früh zündet sie ihn an.
HEDDE: Dicker weißer Rauch: Lass ihn. Dünn und bläulich: fertig. Sackt die Erde ein, kriegt er Luft. Kommt gar kein Rauch mehr, geht er aus. Merk dir das.
HEDDE: Ich hab seit vier Tagen nicht richtig geschlafen. Wenn du nächstes Mal kommst, setzt du dich davor und schaust. Nur schauen. Ist was, weckst du mich.
! geld+3; heute_meiler; hang_tage=3; hang_alle; wissen:rauch; zeit+360; kraft-20; hedde+1
> „Schauen kann ich.“ => @eichenhang

# hang4_fertig
Der Stapel ist wieder so hoch wie du. Hedde zählt dir das Geld hin und schiebt dir die Suppe rüber.
HEDDE: Drei. Wie immer.
[hang_tage<3] HEDDE: Nächstes Mal darfst du wieder aufpassen. Aber diesmal weckst du mich.
! geld+3; heute_meiler; zeit+360; kraft-20
! [hang_tage<3] hang_tage=3
> „Bis zum nächsten Mal.“ => @eichenhang

# hang_weg
Du hörst auf und sagst Hedde, dass du gehst.
HEDDE: Suppe gibt es für ganze Tage.
! heute_meiler; hang_ab; zeit+120; kraft-8
> Gehen => @eichenhang

# hedde_job
[std>=16] => hedde_spaet
[kraft<=35] => hedde_muede
HEDDE: Gern. Du fasst nichts an. Du schaust auf den Rauch, und wenn was ist, weckst du mich und sagst mir, was.
HEDDE: Weckst du mich umsonst, zahl ich weniger. Verschläfst du es ganz, trägst du wieder Holz.
> Auf den Meiler aufpassen (4 Stunden) => spiel:meiler
> „Heute doch nicht.“ => hedde

# hedde_spaet
HEDDE: Zu spät. Wer hier arbeitet, fängt morgens an.
> „Dann morgen.“ => @

# hedde_muede
HEDDE: Du schläfst ja im Stehen. Geh dich hinlegen.
> „Ist ja gut.“ => @

# meiler_gut
Hedde geht einmal um den Meiler herum und nickt.
HEDDE: Du hast mich nie umsonst geweckt. Den Rest hab ich geschlafen. Vier Weißlinge.
! geld+4; heute_meiler; meiler_zahl+1; zeit+240; kraft-10; hedde+1
> „Hab ich doch gesagt.“ => @eichenhang

# meiler_mittel
HEDDE: Der Meiler steht noch. Geschlafen hab ich aber nicht viel.
Sie gähnt, dass man alle Zähne sieht, und zählt dir das Geld hin.
HEDDE: Zwei Weißlinge.
! geld+2; heute_meiler; meiler_zahl+1; zeit+240; kraft-10
> „Zwei sind zwei.“ => @eichenhang

# meiler_schlecht
Hedde ist von allein wach geworden, nicht von dir. Ihr arbeitet beide, bis euch die Arme zittern. Ein Teil der Kohle ist verdorben.
HEDDE: Ich hab gesagt, du sollst mich wecken. Mehr war nicht zu tun.
HEDDE: Ein Weißling, fürs Mithelfen. Und beim nächsten Mal trägst du wieder Holz.
! geld+1; heute_meiler; meiler_zahl+1; hang_tage=2; zeit+300; kraft-15; leben-4; hedde-1
> „Ich dachte, das geht von selber aus.“ => @eichenhang

# hedde_rinde
HEDDE: Die hol ich mir, für den Gerber. Im Mai geht sie ab wie ein Hemd, da steht der Baum im Saft. Jetzt im Sommer kannst du kratzen, bis du blutest.
[a.zettel=9] HEDDE: Er kriegt die Rinde, ich das Holz. Das Geld bringt er jetzt selber vorbei. Und Tee.
[a.zettel!=9] HEDDE: Er kriegt die Rinde, ich das Holz. Er legt das Geld auf den Stein am Karrenweg. Ich leg die Rinde daneben. So muss keiner den anderen sehen.
! wissen:schaelen
> [a.zettel<4] „Was hat er dir denn getan?“ => hedde_streit
> „Was anderes.“ => hedde

# hedde_streit
HEDDE: Dreißig Weißlinge schuldet er mir. Seit vier Jahren. Er sagt, er hat bezahlt. Ich sag, er lügt. Seitdem schreiben wir uns.
! streit_gehoert
> „Was anderes.“ => hedde

# hedde_zettel
HEDDE: Den Zettel da. Für den Gerber. Er soll seine Rinde holen, bevor es reinregnet.
Sie hält dir einen Zettel hin, schwarz von ihren Fingern. Verschlossen ist er nicht.
! i.zettel+1; a.zettel=1
> „Ich nehm ihn mit.“ => @
> Den Zettel vor ihren Augen lesen => hedde_lesen

# hedde_lesen
Auf dem Zettel steht: „Rinde liegt da. Holen. Und die 30. Rauk“
HEDDE: Steht was Neues drin?
> „Was für dreißig?“ => hedde_streit2

# hedde_streit2
HEDDE: Frag ihn. Bin gespannt, was er dir erzählt. Mir schreibt er immer dasselbe.
> Gehen => @

# hedde_antwort
Du gibst ihr Tammes Zettel. Sie hält ihn weit weg und liest laut.
HEDDE: „Verehrte Frau Rauk. Das Geld habe ich vor vier Jahren mit einem Träger geschickt. Hochachtungsvoll.“ Hochachtungsvoll! Das schreibt er jedes Mal.
HEDDE: Der Träger ist nie angekommen. Mit dreißig Weißlingen in der Tasche wär ich auch nicht angekommen.
! i.zettel=0; a.zettel=3; geld+1
Sie drückt dir einen Weißling in die Hand, fürs Tragen.
> „Welchen Weg ist der Träger denn gegangen?“ => hedde_traeger

# hedde_traeger
HEDDE: Den Karrenweg, wie alle. Aber er war neu hier. Wenn er im Dunkeln am Meiler vorbeigelaufen ist, kommt er oben an der Wolfsschlucht raus.
Sie hört auf zu schaufeln.
HEDDE: Daran hab ich noch nie gedacht.
! schlucht_warnung
> [!wolf_besiegt] „Ich könnte nachsehen.“ => hedde_schlucht
> „Was anderes.“ => hedde

# hedde_schlucht
HEDDE: Der Pfad geht zur Wolfsschlucht. Da gehst du nicht rein. Die haben Junge, und dann laufen sie nicht weg wie sonst.
HEDDE: Den letzten Schlaukopf hab ich mit einem brennenden Ast rausgeholt. Na ja. Das meiste von ihm.
! schlucht_warnung
> „Wie kommt man an denen vorbei?“ => hedde_wolf
> „Was anderes.“ => hedde

# hedde_wolf
HEDDE: Gar nicht. Oder du kannst kämpfen, hast was Dickes an und weißt, was so ein Vieh vorhat.
[faust<2] HEDDE: Du siehst nicht so aus.
HEDDE: Duckt er sich ganz flach, springt er. Schaut er auf deine Beine, will er deine Beine. Kommt er geradeaus auf dich zu, halt ihm einen Ast ins Maul.
! [!wolf_tipp] wolfkunde+1; wolf_tipp
> „Das hast du dir aus der Nähe angeschaut?“ => hedde_wolf2

# hedde_wolf2
Sie zieht den Ärmel hoch. Vier weiße Narben, vom Ellbogen bis zum Handgelenk.
HEDDE: Man kann sie auch vom Felsrand aus beobachten. Hätte ich mal vorher machen sollen.
> „Was anderes.“ => hedde

# hedde_tasche
Du legst ihr die Tasche vor die Füße. Sie macht sie auf, sieht das Geld und liest den Zettel. Dann setzt sie sich hin, mitten in die Asche.
HEDDE: Wo?
> „In der Schlucht. Er ist von oben abgestürzt.“ => hedde_tasche2

# hedde_tasche2
HEDDE: Vier Jahre lang hab ich den Träger einen Dieb genannt und Tamme einen Lügner.
Sie zählt zehn Weißlinge ab und schiebt sie dir hin, ohne dich anzusehen. Dann schreibt sie einen Zettel. Es dauert lange, dafür dass er so kurz ist.
HEDDE: Bring ihm das. Bitte.
! i.tasche=0; geld+10; a.zettel=5; i.zettel=1; hedde+3; hedde_bett
> „Mach ich.“ => @
> Den Zettel lesen, sobald sie nicht hinsieht => hedde_kurz

# hedde_kurz
Auf dem Zettel steht: „Komm hoch. Hedde“
> Zusammenfalten und einstecken => @

# hedde_leer
[hedde_kennt] Hedde wartet schon auf dich. Sie hat die Schaufel in der Hand, aber sie schaufelt nicht.
[!hedde_kennt] Neben dem Meiler wartet eine Frau voller Ruß. Sie hat die Schaufel in der Hand, aber sie schaufelt nicht.
[!hedde_kennt] HEDDE: Hedde Rauk. Das ist mein Hang.
HEDDE: Die Wölfe sind weg. Also bin ich heute früh durch die Schlucht. Da liegt der Träger, seit vier Jahren. Seine Tasche liegt daneben. Leer.
HEDDE: In der Tasche waren dreißig Weißlinge für mich. Du warst vor mir drin. Weißt du was davon?
! hedde_weiss; hedde_kennt; i.zettel=0
> [geld>=20] „Ja. Ich hab es genommen. Hier sind zwanzig.“ => hedde_leer_gut | geld-20
> [geld<20] „Ja. Ich hab es genommen. Es ist weg.“ => hedde_leer_ehrlich
> „Da war kein Geld.“ => hedde_leer_luege

# hedde_leer_gut
Sie zählt nach.
HEDDE: Es waren dreißig. Aber du hättest auch gar nichts sagen können. Den Rest behalte ich beim nächsten Meiler ein. Oder ich vergesse es. Mal sehen.
HEDDE: Und den Gerber geh ich selber fragen, ob er noch Tee hat.
! a.zettel=9; versoehnt; hedde+1
> „Abgemacht.“ => @eichenhang

# hedde_leer_ehrlich
HEDDE: Weg. Alle dreißig.
Sie nickt langsam, als hätte sie nichts anderes erwartet.
HEDDE: Dann her mit dem, was du noch hast.
! a.zettel=9; versoehnt; hedde-1; geld=0
> „Da. Mehr ist es nicht.“ => @eichenhang

# hedde_leer_luege
HEDDE: So.
Mehr sagt sie nicht. Sie schaut dir nach, bis du zwischen den Bäumen bist. Arbeit gibt sie dir so schnell keine mehr.
! hedde-3; hedde_gelogen; hedde_bett=0; a.zettel=8; versoehnt
> Gehen => @ufer | zeit+25

# hedde_tamme
Neben dem Meiler steht ein kleiner Tisch. Daran sitzt Tamme, im sauberen Hemd, und trinkt Tee. Hedde sitzt auf einem Holzklotz und trinkt auch.
TAMME: Du kommst gerade recht. Wir sprechen über das Wetter.
HEDDE: Er spricht.
TAMME: Vier Jahre lang dachte ich, sie sei unhöflich. Sie redet nur nicht gern.
Keiner von beiden sagt Danke. Aber Hedde rückt auf dem Klotz ein Stück zur Seite.
! versoehnt; termin=0; tamme+2; hedde+1; leben+10; kraft+10
> Einen Becher mittrinken => @eichenhang

# hedde_danach
Neben dem Meiler stehen ein kleiner Tisch und zwei Tassen.
HEDDE: Er war da, den ganzen Vormittag. Hat geredet. Vier Jahre am Stück.
HEDDE: War nicht schlecht, der Tee.
! versoehnt; termin=0; hedde+1
> „Schreibt ihr euch jetzt noch?“ => @eichenhang

# nacht_hang
Du legst dich neben den Meiler. Die Erde ist warm, und es riecht nach Rauch.
[!wolf_besiegt] Weit oben am Hang heult etwas. Hedde schnarcht lauter.
[wolf_besiegt] Oben am Hang ist es still. Hedde schnarcht.
! schlaf:12; leben+20
> Aufstehen => morgen

# wolf_schau
Du kriechst auf den Felsrand und liegst eine Stunde still. Unten sind vier große Wölfe und drei Junge.
[wolf_beobachtet<1] Ein Rabe landet zu nah bei den Jungen. Der größte Wolf drückt sich flach auf den Boden, die Hinterbeine zittern. Dann springt er. Von dem Raben bleiben ein paar Federn.
[wolf_beobachtet>=1] Die Alten raufen. Nach jedem Angriff hechelt einer und schaut kurz weg. Genau dann greift der andere an.
Ganz hinten, wo die Wand am höchsten ist, liegt etwas Braunes zwischen den Steinen. Ein Riemen, eine Schnalle.
! [wolf_beobachtet<2] wolfkunde+1
! wolf_beobachtet+1; wolf_gesehen
> Leise zurückkriechen => @wolfsschlucht

# wolf1
Du gehst hinein. Nach hundert Schritten steht ein Wolf auf dem Weg. Er rennt nicht weg. Hinter ihm bewegt sich noch etwas.
! wolf_gesehen
> Wegrennen, solange er noch steht => tod_wolf
> Stehen bleiben, brüllen und in die Hände klatschen => wolf_laut
> Ihn im Auge behalten und langsam rückwärts gehen => wolf_flucht
> [i.rolle] Die Zauberrolle aufbrechen (geht nur einmal) => wolf_funke
> Einen Ast nehmen und angreifen (Kampf) => kampf:wolf

# wolf_laut
Es hallt von den Felsen. Der Wolf zuckt zusammen und geht drei Schritte zurück. Weiter nicht. Hinter ihm fiept etwas Kleines.
Er knurrt, und jetzt knurren auch die anderen.
! wissen:wolf
> Langsam rückwärts hinaus => wolf_flucht
> Sich umdrehen und rennen => tod_wolf
> [i.rolle] Die Zauberrolle aufbrechen (geht nur einmal) => wolf_funke
> Einen Ast nehmen und angreifen (Kampf) => kampf:wolf

# wolf_flucht
Schritt für Schritt gehst du rückwärts, ohne ihn aus den Augen zu lassen. Er kommt genauso langsam hinterher. Am Eingang der Schlucht bleibt er stehen. Weiter will er nicht.
! wissen:wolf; zeit+20
> Durchatmen => @wolfsschlucht

# wolf_funke
Du brichst das Siegel. Der Funke zischt durch die Schlucht, prallt von Wand zu Wand und setzt einen toten Busch in Brand. Als sich der Rauch verzieht, sind die Wölfe weg.
! i.rolle=0; wolf_besiegt; wissen:rolle
> Weiter hinein => schlucht_ende

# wolf_sieg
Der große Wolf lässt den Kopf hängen und humpelt zwischen die Felsen. Die anderen packen die Jungen im Nacken und laufen hinterher. Du stehst da, mit einem halben Ast in der Hand.
! wolf_besiegt; wissen:wolf; kraft-10
> Weiter hinein => schlucht_ende

# tod_wolf
Ein Wolf reißt dich um. Du liegst mit dem Gesicht im Dreck, und etwas zerrt an deinem Bein.
Dann riechst du Rauch und hörst jemanden fluchen.
! leben=10; ruhe+300; kraft+20; geld=0; ort:eichenhang; schlucht_warnung; wolf_gesehen; wissen:wolf
> Aufwachen => tod_wolf2

# tod_wolf_kampf
Der Ast bricht. Danach geht alles sehr schnell. Du liegst am Boden, und etwas zerrt an deinem Bein.
Dann riechst du Rauch und hörst jemanden fluchen.
! leben=10; ruhe+300; kraft+20; geld=0; ort:eichenhang; schlucht_warnung; wolf_gesehen; wissen:wolf
> Aufwachen => tod_wolf2

# tod_wolf2
Du liegst neben dem Meiler. Dein Bein ist mit einem alten Hemd verbunden. Daneben sitzt eine Frau voller Ruß und hält einen angekohlten Ast.
[!hedde_kennt] HEDDE: Hedde Rauk. Das ist mein Hang, und das war mein letztes sauberes Hemd.
[hedde_kennt] HEDDE: Das war mein letztes sauberes Hemd.
HEDDE: Was hattest du da drin verloren? Dein Geld kannst du vergessen. Das liegt da irgendwo im Dreck.
! hedde_kennt; hedde_bett
> „Es war eh nicht viel.“ => @eichenhang

# schlucht_ende
Ganz hinten liegt ein Toter, nur noch Knochen und Kleider. Hoch über ihm ist ein Stück Felskante abgebrochen. Die Wölfe waren das nicht. Er ist gestürzt, und das ist schon Jahre her.
Unter ihm liegt eine Ledertasche. Gutes Leder, durch und durch braun. Drin sind dreißig Weißlinge und ein Zettel: „Verehrte Frau Rauk, anbei das Geld für die Rinde. T. Loh“
! schlucht_leer; zeit+20; wissen:traeger
> Die Tasche mitnehmen, mit dem Geld => schlucht_tasche
> Das Geld einstecken und die Tasche liegen lassen (30 Weißlinge) => schlucht_geld

# schlucht_tasche
Du legst ein paar Steine auf den Mann, so viele, wie du tragen kannst. Dann nimmst du die Tasche.
! i.tasche+1; a.zettel=4; zeit+30
> Zurück => @wolfsschlucht

# schlucht_geld
So viel Geld hattest du seit drei Sommern nicht mehr in der Hand. Außer dir und dem Toten weiß es keiner.
! geld+30; jorn_behalten; heute_jorn
> Zurück => @wolfsschlucht

`);
SZENEN.push(String.raw`
# ohle
[!ohle_kennt] => ohle1
[neu] OHLE: Leise. Du trampelst.
[!neu] OHLE: Was denn noch?
> [!reuse_darf] „Kann ich hier auch fischen?“ => ohle_reuse
> [reuse_darf & !ohle_koeder & faenge>=1] „Wo beißen sie denn am besten?“ => ohle_frage
> [i.reuse & !ohle_reuse_gesehen] „Ich hab jetzt meine eigene Reuse.“ => ohle_eigene
> „Warum ist hier noch Wasser?“ => ohle_wasser
> [!vogel_kennt] „Gibt es in den Binsen was, das ich wissen sollte?“ => ohle_binsen
> Gehen => @

# ohle1
Der Alte dreht sich nicht um. Er hebt nur einen Finger. Unter ihm zieht ein Schatten durchs Wasser, so lang wie dein Bein. Dann ist er weg.
OHLE: Zwei Stunden hab ich auf den gewartet. Zwei Stunden. Und dann kommst du.
! ohle_kennt
> „Tut mir leid.“ => ohle2
> „Der wäre eh nicht gekommen.“ => ohle2 | ohle_frech

# ohle2
[ohle_frech] OHLE: Ha. Vom Fischen verstehst du nichts, aber eine große Klappe.
[!ohle_frech] OHLE: Davon wird er nicht zurückkommen.
OHLE: Ohle Brack. Und jetzt setz dich hin oder geh. Aber steh nicht rum, du wirfst einen Schatten.
> Sich setzen => ohle

# ohle_reuse
OHLE: Mit der Angel nicht. Das kann keiner, der so trampelt. Aber Reusen kannst du legen. Die Reuse ist ein Korb mit einem Trichter vorne. Rein findet jeder Fisch. Raus findet keiner.
OHLE: Ich leih dir eine. Dafür ist immer ein Fisch meiner. Köder sind da in den Eimern: altes Brot, Fischköpfe, Schnecken.
! reuse_darf; wissen:reuse
> „Und wo leg ich sie hin?“ => ohle_wo

# ohle_wo
OHLE: Ins Wasser.
Er schaut wieder aufs Wasser.
> „Sehr hilfreich.“ => ohle

# ohle_frage
OHLE: Kommt drauf an, wer. Die wohnen nicht alle am selben Fleck, und fressen tun sie auch nicht dasselbe. Und nicht jeder ist wach, wenn du wach bist.
OHLE: Ich bin vierzig Jahre hier. Du legst einmal einen Korb rein und willst alles wissen. Schau halt, was drin ist, und merk es dir.
! ohle_koeder
> „Schon gut.“ => ohle

# ohle_eigene
Ohle nimmt dir die Reuse aus der Hand und dreht sie um.
OHLE: Die hat einer von den Staks geflochten. Der Jüngere. Der konnte das. Wo hast du die her?
Er wartet die Antwort nicht ab.
OHLE: Eigene Reuse, eigene Fische. Von mir aus. Köder sind in den Eimern.
! ohle_reuse_gesehen; reuse_darf; wissen:reuse
> „Du kanntest ihn?“ => ohle_stak

# ohle_stak
OHLE: Der Ältere hat früher geredet wie ein Mensch. Seit damals verkauft er nur noch.
> „Was anderes.“ => ohle

# ohle_wasser
OHLE: Da unten ist Lehm, kein Kalk. Lehm hält dicht. Drumherum läuft alles durch die Löcher weg.
OHLE: Aber es wird jedes Jahr kleiner. Und wärmer. Das mögen sie nicht.
! wissen:lehm
> „Was anderes.“ => ohle

# ohle_binsen
OHLE: Einen Vogel. So groß wie du. Was kleiner ist als er, frisst er. Mehr sag ich nicht. Sonst rennen hier noch mehr Leute durch.
! vogel_gehoert
> „Was anderes.“ => ohle

# loch_morgen
Es ist früh. Überall hängen Fische dicht unter der Oberfläche, die Mäuler halb aus dem Wasser, und schnappen.
OHLE: Greif nur rein. Du könntest sie mit der Hand rausholen. Machst du aber nicht.
> „Was haben die denn?“ => loch_morgen2

# loch_morgen2
OHLE: Keine Luft. Warmes Wasser hält weniger davon als kaltes. Und das hier wird jeden Tag wärmer.
Er steht auf, nimmt seinen Eimer, schöpft und gießt das Wasser aus Kopfhöhe wieder hinein. Wieder und wieder. Dann hält er dir den zweiten Eimer hin.
! wissen:warmwasser; luft_gesehen
> Eine Stunde mitschöpfen => loch_hilf | zeit+60; kraft-8
> „Ich hab zu tun.“ => @wasserloch

# loch_hilf
Nach einer Stunde schwimmen sie wieder tiefer. Deine Arme spürst du nicht mehr.
OHLE: Hm.
Er gibt dir eine Schleie, die es nicht geschafft hat.
! i.schleie+1; fische+1; ohle+2
> „War das ein Danke?“ => @wasserloch

# reuse_stelle
Du hast die Reuse in der Hand. Ein Ende kommt an einen Pflock, das andere ins Wasser. Wo legst du sie hin?
> Mitten ins dichte Kraut => reuse_koeder | reuse_ort=1
> In die tiefe Stelle unter den Wurzeln => reuse_koeder | reuse_ort=2
> Auf den flachen Kies, wo die Sonne hinkommt => reuse_koeder | reuse_ort=3
> Doch nicht => @

# reuse_koeder
In den Eimern am Ufer sind Ohles Köder. Was kommt hinein?
> Altes Brot => reuse_liegt | reuse_was=1
> Stinkende Fischköpfe => reuse_liegt | reuse_was=2
> Schnecken => reuse_liegt | reuse_was=3

# reuse_liegt
Die Reuse sinkt, bis nur noch die Schnur zu sehen ist. Jetzt heißt es warten.
[std>=17] Die Sonne steht schon tief.
Nach etwa einer echten Stunde kannst du sie herausziehen. Bis dahin mach, was du willst.
! neben:reuse; reuse_nacht=0; zeit+10
! [std>=17] reuse_nacht=1
! [std<4] reuse_nacht=1
> Gut => @

# reuse_frueh
Du ziehst an der Schnur und schaust in den Korb. Noch zu früh, da ist nichts drin, was sich lohnt.
[std>=4 & std<21] OHLE: Lass das Ding im Wasser.
> Wieder hineinlassen => @

# reuse_fang
[fang_aal] In der Reuse windet sich etwas Dunkles, lang wie dein Arm. Ein Aal!
[fang_schleie & !fang_aal] Etwas Dickes schlägt gegen das Geflecht. Grünlich und schleimig. Eine Schleie.
[fang_weiss & !fang_aal & !fang_schleie] Es zappelt silbern im Korb. Weißfische, klein, aber immerhin.
[!fang_weiss & !fang_aal & !fang_schleie] Im Korb ist nichts. Nur der Köder ist weg.
[fang_teil & std>=4 & std<21] OHLE: Der da ist meiner.
[fang_teil & std<4] Ohle schläft. Du legst ihm seinen Fisch in den Eimer.
[fang_teil & std>=21] Ohle schläft. Du legst ihm seinen Fisch in den Eimer.
[!fang_weiss & !fang_aal & !fang_schleie & faenge<3 & std>=4 & std<21] OHLE: Falscher Fleck oder falsches Futter. Such es dir aus.
[fang_aal & !ohle_aal & std>=4 & std<21] OHLE: Sieh an. Der kommt meistens erst raus, wenn es dämmert. Und finden tut er alles mit der Nase.
! [fang_aal & std>=4 & std<21] ohle_aal
! [fang_aal] wissen:aal
! [fang_schleie] wissen:schleie
! faenge+1; zeit+10
> Einpacken => @wasserloch

# vogel_schau
Lange passiert nichts. Dann bewegt sich etwas zwischen den Binsen. Ein Vogel, so groß wie du, mit einem dicken, langen Schnabel.
Ein Hase hoppelt vorbei. Der Vogel rührt sich nicht. Der Hase duckt sich ins Gras. Da stößt der Vogel zu.
Danach kommt ein Hirsch. Vor dem weicht er zurück und klappert.
! wissen:klapper; vogel_kennt
> Leise aufstehen => @binsenfeld

# weg_vogel
Am Rand der Binsen steht ein Junge mit einem Korb und weint. Sein Arm blutet.
„Der Vogel“, sagt er. „Der große. Ich hab mich nur nach einem Ei gebückt!“
Du verbindest ihm den Arm, so gut es geht. Er rennt nach Hause, den Korb hat er vergessen. Drin liegt ein Stück Käse.
! wissen:klapper; vogel_kennt; leben+5; kraft+5
> Den Käse essen und weiter => @

# binsen_mitte
Du stehst mitten im Binsenfeld auf festem Boden. Die Binsen sind hier dick wie Finger. Du schneidest ein Bündel, so viel du tragen kannst.
[!binsen_weg] Von hier aus siehst du zwei Dinge: offenes Wasser, gar nicht weit. Und einen dunklen Umriss zwischen den Halmen, der kein Baum ist.
! i.binsen+1; heute_binsen; binsen_weg; zeit+60; kraft-8; wissen:schwing
> Denselben Weg zurück => @binsenfeld
> [!da.kahn] Zu dem dunklen Umriss => @kahn | da.binsenfeld; zeit+6
> [!da.wasserloch] Zu dem offenen Wasser => @wasserloch | da.binsenfeld; zeit+12

# binsen_um
Du gehst denselben Weg zurück und stehst wieder am Rand, ohne Binsen.
! zeit+15
> Weiter => @binsenfeld

# binsen_raus
Nass, voller Schlamm und ohne eine einzige Binse stehst du wieder am Rand. Für heute reicht es.
! heute_binsen; zeit+60; kraft-10; wissen:schwing
> Den Schlamm aus den Haaren wischen => @binsenfeld

# kahn_innen
Der Kahn ist voller Gras. Auf der Bank liegt eine Tabakspfeife, als hätte sie eben jemand hingelegt. Unter der Bank klemmt eine Reuse. Ein Ring ist gebrochen, den Rest kann man brauchen.
Vorne ins Holz hat jemand geschnitzt: „Jelle und Ruppo Stak“. Die Buchstaben von Jelle sind schöner.
[!ruppo_bruder] Ruppo hatte einen Bruder.
[ruppo_bruder] Das ist also der Bruder, von dem Ruppo erzählt hat. Der, der gerannt ist.
! kahn_leer; i.reuse+1; i.pfeife+1; a.bruder=1; zeit+30
> Pfeife und Reuse mitnehmen => @kahn

# ruppo_pfeife
Du hältst ihm die Pfeife hin. Er greift nicht danach. Er schaut sie nur an.
RUPPO: Was für ein Kahn?
> „Eurer. ‚Jelle und Ruppo Stak‘ steht drin.“ => ruppo_pfeife2

# ruppo_pfeife2
RUPPO: Er wollte noch schnell zurück, sie holen. Ich hab gesagt, lass sie liegen, der Boden knurrt. Da ist er gerannt.
Er nimmt die Pfeife und steckt sie in die Brusttasche, nicht in den Beutel mit der Ware.
RUPPO: Was willst du dafür?
> „Nichts.“ => ruppo_pfeife3 | ruppo_geschenkt
> „Die zwölf Weißlinge für meine Stiefel.“ => ruppo_zwoelf
> [nele_strich] „Die Wahrheit. Wer ritzt an den Strichen am Turm?“ => ruppo_gesteht

# ruppo_zwoelf
Er macht den Beutel auf und zählt. Es geht langsam, aber er zählt bis zwölf.
RUPPO: Jetzt sind wir quitt. Und zwar für immer.
! geld+12; i.pfeife=0; a.bruder=9
> „Quitt.“ => @

# ruppo_pfeife3
RUPPO: Nichts. Das hat hier noch nie einer gesagt.
Er dreht sich weg und putzt sich lange die Nase.
RUPPO: Wenn du mal was wissen willst. Irgendwas. Dann fragst du mich, und ich lüg nicht. Einmal.
! i.pfeife=0; a.bruder=9; ruppo_ehrlich
> „Ich komm drauf zurück.“ => @
> [nele_strich] „Dann sag mir, wer an den Strichen am Turm ritzt.“ => ruppo_gesteht

# ruppo_gesteht
Ruppo sieht sich um. Es ist keiner da, trotzdem redet er leise.
RUPPO: Ich. Alle paar Wochen, nachts. Ich ritz ein paar Striche neu, ein Stück tiefer. Fünf Weißlinge jedes Mal.
RUPPO: Damit die Zahlen von der Kleinen nicht stimmen. Dann glaubt ihr keiner, dass das Wasser zu früh abhaut. Wer das bezahlt, weiß ich nicht. Er hat eine Kapuze und Kalk an den Stiefeln. Aus der Stadt ist der.
! wissen:striche; ruppo_gestanden; i.pfeife=0; a.bruder=9; ruppo_ehrlich=0
> „Und das machst du mit?“ => ruppo_gesteht2

# ruppo_gesteht2
RUPPO: Fährmann ohne Wasser. Von was soll ich denn leben, im Sommer?
Er befühlt die Pfeife in seiner Brusttasche.
RUPPO: Ich hör auf damit. Sag der Kleinen, was du willst. Nur nicht meinen Namen. Bitte.
> „Mal sehen.“ => @

# ruppo_loch
RUPPO: Eins. Hinter den Binsen, da ist ein Loch, das wird nie ganz leer. Ohle hockt da und fischt. Der redet nicht gern, da habt ihr dann beide eure Ruhe.
RUPPO: Mitten durch die Binsen geh ich nicht. Vom Messturm aus kannst du das alte Bachbett nehmen. Dauert länger, aber da säuft keiner ab.
> „Was anderes.“ => ruppo
`);
SZENEN.push(String.raw`
# rand_blick
Du legst dich auf den Bauch und schaust hinunter. Nasse Wände, dann nur noch Schwarz. Jemand lässt eine Laterne an der Schnur hinab. Je tiefer sie kommt, desto kleiner brennt sie. Dann ist sie aus.
[w.ilka] ILKA: Da unten steht schlechte Luft. Die ist schwer. Die liegt in den Senken wie Wasser in einer Schüssel, und du siehst sie nicht.
[!w.ilka] Die Frau an den Seilen stellt sich neben dich. „Da unten steht schlechte Luft. Die ist schwer. Die liegt in den Senken wie Wasser in einer Schüssel, und du siehst sie nicht.“
„Kopfweh, Schwindel, dann bist du weg. Wenn die Flamme ausgeht, ist es eigentlich schon zu spät. Den Nächsten, der hinterherspringt, holen wir auch gleich tot rauf.“
! wissen:luft; wissen:schluck; rand_gesehen; zeit+10
> Vom Rand wegkriechen => @schluck

# rand_nacht
[!rand_klopf] Du liegst am Rand und hältst die Luft an. Da ist es. Tief unten klopft etwas, ganz gleichmäßig.
[rand_klopf] Es klopft wieder. Du zählst mit. Immer zwölf Schläge, dann eine Pause.
Drüben im Stadtfelsen ist ganz unten ein Loch. Tief drin flackert ein schwacher Schein. Dann ist er weg.
! wissen:klopfen; rand_klopf; licht_gesehen
> Aufstehen => @schluck

# rand
[!w.ilka] => rand1
[a.salz=2] => rand_kalk
[a.salz=4] => rand_ende
[neu] ILKA: Weg vom Rand. Was willst du?
[!neu] ILKA: Noch was?
! ilka_kennt; rand_kennt
> [!heute_eimer & seil_tage<3] „Kann ich hier was helfen?“ (2 Weißlinge) => rand_lehre
> [!heute_eimer & seil_tage>=3] „Braucht ihr jemanden am Seil?“ (1 bis 3 Weißlinge) => rand_job
> [!heute_eimer & seil_tage>=3] „Ist noch Schlamm zu sieben?“ (2 Weißlinge) => rand_lehre
> [eimer_zahl>=1 & a.salz<1] „Was ist das für ein Fass da drüben?“ => rand_fass
> [!hoehle_warnung] „Was ist das für ein Loch im Stadtfelsen?“ => rand_hoehle
> [!i.seil] „Verkauft ihr mir ein Seil?“ (3 Weißlinge) => rand_seil
> Gehen => @

# rand1
Eine Frau mit grauen Augen und drei Seilen über der Schulter mustert dich von oben bis unten.
„Ilka Dreiseil. Die Leute und die Seile hier sind meine. Das Loch gehört {umbe}. Fall nicht rein, wir holen dich nicht umsonst raus.“
! ilka_kennt
> „Was kostet denn Rausholen?“ => rand1b

# rand1b
ILKA: Mehr, als du hast.
> „Ich hab noch eine Frage.“ => rand
> Gehen => @

# rand_lehre
[std>=13] => rand_spaet
[kraft<=30] => rand_muede
[seil_alle] => rand4
[seil_tage=1] => rand2
[seil_tage=2] => rand3
ILKA: Ans Seil kommst du mir nicht. Aber die Eimer sind voll Schlamm, und im Schlamm ist manchmal was drin. Du siebst.
> Anfangen (4 Stunden im Spiel, 20 Minuten in echt, 2 Weißlinge) => aufgabe:rand_sieb
> „Such dir wen anders.“ => @

# rand2
ILKA: Du schon wieder. Gut. Die Seile von gestern sind nass. Nass faulen sie. Du trägst sie hoch auf die Steine und legst sie in die Sonne.
> Anfangen (4 Stunden im Spiel, 30 Minuten in echt, 2 Weißlinge) => aufgabe:rand_seile
> „Heute nicht.“ => rand

# rand3
ILKA: Heute kurbelst du. Ich halte das Seil und sag dir, wann. Du kurbelst, wenn ich hoch sage. Du hörst auf, wenn ich halt sage. Denken musst du nicht.
> Anfangen (4 Stunden im Spiel, 30 Minuten in echt, 2 Weißlinge) => aufgabe:rand_winde
> „Heute nicht.“ => rand

# rand4
ILKA: Schlamm haben wir genug. Das Sieb steht, wo es immer steht.
> Anfangen (4 Stunden im Spiel, 30 Minuten in echt, 2 Weißlinge) => aufgabe:rand_mehr
> „Heute nicht.“ => rand

# rand1_fertig
Vor dir liegen elf Nägel, ein Löffel und ein halber Krug. Ilka schiebt mit dem Fuß alles auf einen Haufen.
ILKA: Zwei Weißlinge. Die Nägel nimmt der Schmied.
! geld+2; heute_eimer; eimer_zahl+1; seil_tage=1; zeit+240; kraft-15
> „Und wer nimmt den Schlamm?“ => @schluck

# rand2_fertig
Neun Seile liegen in der Sonne. Ilka geht an jedem entlang und fühlt es mit den Fingern ab, Stück für Stück.
ILKA: Das mach ich selber. Da hängen Leute dran.
ILKA: Zwei Weißlinge. Morgen kannst du an die Winde.
! geld+2; heute_eimer; eimer_zahl+1; seil_tage=2; zeit+240; kraft-15; ilka+1
> „Ist das besser als Schlamm?“ => @schluck

# rand3_fertig
Deine Arme sind wie Brei. Ilka wickelt das Seil auf.
ILKA: Noch mal, zum Merken. Einmal rucken: halt. Zweimal: hoch. Dreimal: Seil nachgeben. Rufen versteht man da unten nicht.
ILKA: Und wenn die Laterne unten klein wird, ist mir egal, was das Seil sagt. Dann ziehst du. Nächstes Mal hältst du es selber. Nur Eimer, und ich steh daneben.
! geld+2; heute_eimer; eimer_zahl+1; seil_tage=3; seil_alle; wissen:seilzeichen; zeit+240; kraft-18; ilka+1
> „Eins halt, zwei hoch, drei nachgeben.“ => @schluck

# rand4_fertig
[!schuh_krebs] Wieder Nägel. Und ein Schuh, in dem ein Krebs sitzt.
[!schuh_krebs] ILKA: Zwei Weißlinge. Den Krebs kannst du behalten.
[schuh_krebs] Nägel, Scherben, ein Stück Kette. Ilka schaut kurz hin und zahlt.
[schuh_krebs] ILKA: Zwei Weißlinge.
[seil_tage<3] ILKA: Nächstes Mal darfst du wieder ans Seil. Und du schaust auf die Laterne.
! geld+2; heute_eimer; eimer_zahl+1; zeit+240; kraft-15
! [seil_tage<3] seil_tage=3
> [!schuh_krebs] Den Krebs laufen lassen => @schluck | schuh_krebs
> [schuh_krebs] „Bis zum nächsten Mal.“ => @schluck

# rand_weg
ILKA: Schon fertig? Nein. Dann gibt es auch nichts.
! heute_eimer; zeit+90; kraft-6
> Gehen => @schluck

# rand_job
[std>=14] => rand_spaet
[kraft<=30] => rand_muede
ILKA: Nur Eimer. Du kennst die Zeichen. Ich steh daneben, aber ich sag nichts, solange es gut geht. Drei Weißlinge, wenn unten keiner schimpft.
> Ans Seil gehen (3 Stunden) => spiel:seil
> „Heute nicht.“ => rand

# rand_spaet
ILKA: Zu spät. Um fünf ziehen wir den Letzten rauf. Komm morgens.
> „Na gut.“ => @

# rand_muede
ILKA: An mein Seil kommt keiner, der gähnt.
> „Na gut.“ => @

# seil_gut
Der Mann von unten klettert über den Rand, schwarz vor Dreck. Er sucht dich mit den Augen und nickt.
ILKA: Kein einziger Fluch. Selten. Drei Weißlinge.
! geld+3; heute_eimer; eimer_zahl+1; zeit+180; kraft-12; ilka+1
> „Drei. Zähl ruhig nach.“ => @schluck

# seil_mittel
Der Mann von unten klettert über den Rand, sieht dich und flucht noch einmal, diesmal aus der Nähe.
ILKA: Zwei Weißlinge. Er wollte dir einen davon wieder abnehmen. Ich hab Nein gesagt.
! geld+2; heute_eimer; eimer_zahl+1; zeit+180; kraft-12
> „Morgen klappt es besser.“ => @schluck

# seil_schlecht
Du hast gewartet. Ilka hat dir das Seil aus der Hand gerissen und selber gezogen. Jetzt liegt der Mann von unten im Gras, grau im Gesicht, und hustet. Er lebt.
ILKA: Ein Weißling für die Eimer. Was hab ich dir über die Laterne gesagt? Beim nächsten Mal siebst du wieder Schlamm.
! geld+1; heute_eimer; eimer_zahl+1; seil_tage=2; zeit+200; kraft-12; ilka-1
> „Wird sie klein, zieh ich. Egal, was das Seil sagt.“ => @schluck

# rand_seil
ILKA: Ein altes. Drei Weißlinge. Reißt es, war es nicht von mir.
> [geld>=3] Kaufen (3 Weißlinge) => rand | geld-3; i.seil=1
> „Später.“ => rand

# rand_hoehle
Ilkas Gesicht wird hart.
ILKA: Da geht keiner von uns mehr rein. Zwei sind drin geblieben. Der Gang geht erst runter und dann wieder rauf, und unten in der Senke sind sie umgefallen. Einer nach dem anderen.
! hoehle_warnung
> „Was ist da drin?“ => rand_hoehle2
> „Was anderes.“ => rand

# rand_hoehle2
[licht_gesehen] ILKA: Nichts. Und du hast da auch kein Licht gesehen.
[!licht_gesehen] ILKA: Nichts, was uns gehört.
> „Was anderes.“ => rand

# rand_fass
Neben der Winde steht ein Fass mit dem Siegel der Stadt. Rundherum sind Löcher hineingebohrt.
ILKA: Das Salzfass. Jeden Herbst werfen die von der Stadt eins rein, mit Gesang und allem. Damit das Wasser wiederkommt. Das hier ist vom letzten Herbst. Hing auf einem Absatz fest.
Du hebst den Deckel. Es ist voll bis oben hin mit weißem Pulver, nass und fest wie Schnee.
ILKA: Wir verkaufen es Bolle. Für die Suppe.
! wissen:salzfass
> „Das ist kein Salz.“ => rand_fass_nein
> „Salz ist teuer. Da macht ihr einen guten Schnitt.“ => rand_fass_ja
> Einen Finger hineinstecken und probieren => rand_fass_probe

# rand_fass_ja
ILKA: Hoffe ich.
Einer von ihren Leuten klopft den Deckel wieder fest.
> Gehen => @

# rand_fass_probe
Es knirscht zwischen den Zähnen und schmeckt nach nichts. Nach Wand vielleicht.
Ilka sieht dir zu.
ILKA: Und?
> „Das ist kein Salz.“ => rand_fass_nein
> „Schmeckt ein bisschen fad.“ => rand_fass_ja

# rand_fass_nein
ILKA: Da ist ein Siegel drauf. Woher willst du das wissen?
> „Es ist zu weiß.“ => rand_fass_falsch
> „Es lag den ganzen Winter im Wasser und ist noch voll.“ => rand_fass_recht
> „Weil die Stadt immer lügt.“ => rand_fass_falsch

# rand_fass_falsch
ILKA: Das ist kein Grund. Das ist Gerede.
> „Es lag den ganzen Winter im Wasser und ist noch voll.“ => rand_fass_recht
> „Vergiss es.“ => @

# rand_fass_recht
Ilka will etwas sagen. Dann schaut sie auf die Löcher im Fass. Dann auf das Pulver.
ILKA: Salz wäre weg. Nach einem Tag.
Zum ersten Mal sieht sie dich richtig an.
ILKA: Und was ist es dann? Hier, nimm was mit. Und sprich nicht drüber.
! i.pulver+1; a.salz=1; wissen:salzloest; ilka+2
> Einen Beutel voll einstecken => @

# rand_kalk
Ilka sieht dich kommen und schickt ihre Leute ein Stück weg.
ILKA: Und?
> „Es ist Kalk. Einfacher Kalk.“ => rand_kalk2

# rand_kalk2
ILKA: Kalk. Die singen, sie beten, und dann werfen sie {umbe} einen Haufen Kalk ins Maul.
Sie denkt nach. Es dauert eine Weile.
ILKA: Ein Fass Salz ist drinnen so viel wert wie ein Haus. Einer behält es. Jedes Jahr. Und nachts brennt Licht, da drüben in dem Loch unter der Stadt.
! a.salz=3; hoehle_warnung; i.pulver=0; fass_besprochen; geld+3
Sie gibt dir drei Weißlinge.
ILKA: Ich schick keinen da rein. Dich auch nicht.
[rand_gesehen] ILKA: Aber wenn du trotzdem gehst: Laterne. Und denk an die Luft.
[!rand_gesehen] ILKA: Aber wenn du trotzdem gehst: Laterne. Die Luft da drin ist schlecht.
! [!rand_gesehen] wissen:luft
> [rand_gesehen] „Schwer. Liegt in den Senken.“ => @
> [!rand_gesehen] „Was ist mit der Luft?“ => rand_luft

# rand_luft
ILKA: Die ist schwer und sammelt sich in den Senken. Du siehst sie nicht. Erst kriegst du Kopfweh, dann bist du weg. Geht die Laterne aus, ist es eigentlich schon zu spät.
! rand_gesehen
> „Verstanden.“ => @

# rand_ende
Du erzählst Ilka alles: das Salz, die Fässer mit dem Kalk, die zwei Leute in den weißen Kitteln. Und du zeigst ihr die Zeichnung.
[a.salz=4 & !fass_besprochen] ILKA: Jedes Jahr wirft die Stadt ein Fass Salz ins Loch, damit das Wasser wiederkommt. So heißt es. Also ist da Kalk drin. Darum hing das letzte Fass noch voll auf dem Absatz. Ich hab mich schon gewundert.
ILKA: Wer hat das gezeichnet?
> „Veit Quast. Dem hab ich drei Sommer lang die Messkette getragen.“ => rand_ende2

# rand_ende2
ILKA: Dann hat er das Salz gefunden, und jetzt zahlen sie ihm was, damit er das Maul hält. Darum durfte der rein.
ILKA: Behalt die Zeichnung. Der Gang geht hinten weiter, rauf in die Stadt. Noch ist da ein Gitter davor. Noch.
Sie bindet sich ein Seil um und drückt dir das andere Ende in die Hand.
ILKA: Ich muss noch mal runter. Du hältst mich. Einmal halt, zweimal hoch.
! a.salz=9; i.pulver=0; ilka+3; ilka_vertraut; geld+5; wissen:quast_salz; zeit+60
> Festhalten => @schluck

# kapelle_innen
[kapelle_gesehen] Drinnen steht der Schlamm bis zu den Knien. Die Leute auf dem Wandbild schauen dich an.
[!kapelle_gesehen] Drinnen steht der Schlamm bis zu den Knien. An der Wand ist ein Bild, die Farben sind fast weg: Leute in weißen Kleidern kippen ein Fass in ein schwarzes Loch. Darunter steht: „Ein Fass Salz in jedem Jahr. So ist es versprochen.“
[!kapelle_schale] Vor dem Bild steht eine Schale aus Stein. Darin liegen neun alte Silbermünzen, vom Wasser ganz schwarz.
! kapelle_gesehen; wissen:salzfass
> [!kapelle_schale] Alle neun nehmen (9 Weißlinge) => kapelle_alles
> [!kapelle_schale] Ein paar nehmen und den Rest liegen lassen (5 Weißlinge) => kapelle_paar
> [!kapelle_schale & geld>=1] Einen Weißling dazulegen => kapelle_geben | geld-1
> Wieder hinaussteigen => @kapelle

# kapelle_alles
Die Schale ist leer. Es ist sehr still. Dann schmatzt der Schlamm hinter dir, einmal, als hätte jemand den Fuß herausgezogen. Da ist aber niemand.
! geld+9; kapelle_schale; umbe_sauer
> Schnell raus => @kapelle

# kapelle_paar
Du nimmst fünf und lässt vier liegen. Es passiert nichts.
! geld+5; kapelle_schale; umbe_gegruesst
> Hinaussteigen => @kapelle

# kapelle_geben
Du legst eine Münze dazu und kommst dir dabei albern vor. Als du dich umdrehst, liegt im Schlamm vor dem Fenster eine kleine Figur aus Blei. Ein Fisch mit einem Menschengesicht. Die war vorhin nicht da.
Du steckst sie ein. Dir ist auf einmal nicht mehr kalt.
! kapelle_schale; umbe_gegruesst; i.figur=1; maxleben+5; leben+10
> Hinaussteigen => @kapelle

# kapelle_kerben
Der Türpfosten ist voller Kerben, immer eine unter der anderen, jede mit einem Datum. Darüber steht: „Wasser fort“. Jemand hat das jedes Jahr eingeritzt.
Hundert Jahre lang ist es fast immer derselbe Tag. Dann auf einmal eine Woche früher. Dann zwei. Dann drei. Die letzte Kerbe ist von diesem Jahr: sechs Wochen.
! kerben_gelesen; wissen:kerben
> [w.nele] „Das muss Nele sehen.“ => @kapelle
> [!w.nele] Weiter => @kapelle

# nele_kerben
Nele springt so schnell auf, dass die Papiere fliegen.
NELE: Hundert Jahre? Und keiner hat dran rumgeritzt? Endlich Zahlen, mit denen ich rechnen kann!
Sie fällt dir um den Hals. Dann fällt ihr auf, dass sie das getan hat, und sie sortiert sehr gründlich ihre Stifte.
NELE: Vier Weißlinge, aus der Kasse. Und die Pegler vergessen so was nicht. Wir schreiben ja alles auf.
! geld+4; kerben_erzaehlt; pegler+2
> [ruppo_gestanden & !faelscher_erzaehlt] „Noch was. Die Striche am Turm sind gefälscht.“ => nele_faelscher
> „Was anderes.“ => nele

# nele_faelscher
NELE: Ich wusste es! Von wem?
> „Wer ritzt, sag ich nicht. Bezahlt wird er aus der Stadt, von einem mit Kalk an den Stiefeln.“ => nele_faelscher2
> „Ruppo macht es. Einer aus der Stadt bezahlt ihn.“ => nele_faelscher2 | ruppo_verraten

# nele_faelscher2
[ruppo_verraten] NELE: Ruppo? Der bringt mir jede Woche Zwiebeln!
Sie setzt sich langsam wieder hin.
NELE: Dann will da oben jemand nicht, dass man mir glaubt. Das heißt, ich hab recht. Und das heißt, es ist denen nicht egal.
! faelscher_erzaehlt; pegler+1
> „Pass auf dich auf.“ => nele

# hoehle_dunkel
Du tastest dich hinein. Nach zwanzig Schritten siehst du deine Hand nicht mehr. Der Gang geht nach unten. Unter deinen Fingern liegt ein Seil am Boden. In deinem Kopf fängt es an zu pochen.
! zeit+10
> Raus hier => hoehle_zurueck_dunkel
> Dem Seil weiter nach unten folgen => tod_hoehle

# hoehle_zurueck_dunkel
Du tastest dich bergauf, bis du wieder Licht siehst. Draußen dauert es eine Weile, bis das Pochen im Kopf aufhört.
! zeit+20
> Aufstehen => @hoehle

# hoehle1
[!hoehle_drin] Der Gang führt bergab. In der Senke liegen zwei Menschen, Seile über der Schulter. Sie liegen da, als wären sie eingeschlafen.
[hoehle_drin] Wieder der Gang, wieder die Senke mit den beiden Toten.
Deine Laterne brennt auf einmal kleiner. In deinem Kopf fängt es an zu pochen. Hinter der Senke steigt der Gang wieder an.
[i.seil] Oben an der Wand läuft ein Felsabsatz um die Senke herum, zwei Mann hoch.
[!i.seil] Oben an der Wand läuft ein Felsabsatz um die Senke herum, zwei Mann hoch. Ohne Seil kommst du da nicht hinauf.
! hoehle_drin; zeit+10
> Schnell durch die Senke, es sind ja nur zwanzig Schritte => tod_hoehle
> Auf den Boden und kriechen, unten ist die Luft besser => tod_hoehle | kriecht
> [i.seil] Zurück, das Seil über eine Felsnase werfen und oben herum klettern => hoehle_oben
> Umkehren => hoehle_zurueck

# hoehle_zurueck
Ein paar Schritte bergauf, und die Flamme wird wieder groß. Draußen setzt du dich in den Schlick, bis das Pochen im Kopf aufhört.
! zeit+30; wissen:luft
> Aufstehen => @hoehle

# tod_hoehle
[!kriecht & i.laterne] Zehn Schritte. Die Laterne geht aus. Du willst dich umdrehen, aber die Beine knicken dir weg.
[!kriecht & !i.laterne] Das Pochen wird schlimmer. Du willst dich umdrehen, aber die Beine knicken dir weg.
[kriecht] Du kriechst los. Unten geht die Laterne sofort aus. Am Boden ist die Luft am schlechtesten. Du willst aufstehen, aber deine Arme tragen dich nicht mehr.
! kriecht=0; leben=10; ruhe+360; kraft+10; geld=0; i.laterne=0; wissen:luft; ort:kieloben; drin; hoehle_warnung; ufer_da
> Aufwachen => tod_hoehle2

# tod_hoehle2
Du liegst in der Schenke. Dir brummt der Schädel.
Ilka sitzt neben dir und wickelt ein Seil auf.
[std>=9 & std<23] ILKA: Pelle hat dich reingehen sehen. Er hat dir eine Schlinge um den Fuß geworfen und gezogen. Ein paar Atemzüge später, und wir hätten drei da drin.
[std<9] ILKA: Einer von uns hat das Loch bewacht und dich reingehen sehen. Schlinge um den Fuß und gezogen. Ein paar Atemzüge später, und wir hätten drei da drin.
[std>=23] ILKA: Einer von uns hat das Loch bewacht und dich reingehen sehen. Schlinge um den Fuß und gezogen. Ein paar Atemzüge später, und wir hätten drei da drin.
ILKA: Was du an Geld hattest, haben meine Leute. Für die Mühe. Und was da unten liegt, holst du nicht.
! ilka_kennt; bolle_kennt; w.ilka
> „Danke.“ => @kieloben

# hoehle_oben
Du ziehst dich auf den Absatz hoch und schiebst dich an der Wand entlang. Unter dir liegen die beiden in ihrer Senke. Hier oben brennt die Laterne ruhig und hell.
Dahinter steigt der Gang an. Dann stehst du in einer Kammer.
! zeit+20; kraft-6; hoehle_oben_war; wissen:luft
> Mit der Laterne herumleuchten => hoehle_kammer

# hoehle_kammer
Fässer, bis unter die Decke. Auf jedem ist das Siegel der Stadt. Links ist eins offen. Du steckst den Finger hinein. Salz. Echtes Salz, ein Vermögen.
Rechts stehen leere Fässer mit gebohrten Löchern, daneben ein Haufen Kalk und eine Schaufel.
Auf einem Deckel liegt eine Zeichnung. Der ganze Gang, auf den Schritt genau. Diese Schrift kennst du. Drei Sommer lang hast du sie jeden Abend gesehen. Veit Quast.
! i.skizze+1; wissen:salzdieb
> Die Zeichnung einstecken => hoehle_schritte

# hoehle_schritte
Schritte. Von hinten kommt Licht, aus dem Gang, der hinauf in die Stadt führt. Zwei Leute in weißen Kitteln rollen ein Fass herein. Du machst die Laterne aus und duckst dich hinter das Salz.
„Und was ist mit dem Landvermesser?“, fragt der eine.
„Der kriegt sein Geld und hält den Mund. Solange er seinen neuen Namen behalten darf, sagt der gar nichts.“
Dein Fuß stößt an einen Stein. Er rollt. Beide drehen sich um.
> Losrennen, den Weg zurück => hoehle_rennen
> Den Stein nehmen und weit in die andere Ecke werfen => hoehle_stein
> Hocken bleiben und die Luft anhalten => hoehle_still

# hoehle_rennen
Im Dunkeln rennst du gegen die Wand, gegen ein Fass und gegen einen von den beiden. Etwas Hartes trifft dich am Rücken. Aber du kennst den Absatz, und sie trauen sich nicht hinterher.
! leben-15; kittel_gesehen; hoehle_fertig; a.salz=4; zeit+40
> Raus und weg => @schluck

# hoehle_stein
Es klackert in der hintersten Ecke. Beide laufen hin. Du nimmst einen Sack Salz unter den Arm, schleichst zum Absatz und bist weg, bevor sie zurückkommen.
! i.salz+1; hoehle_fertig; a.salz=4; zeit+40
> Raus und weg => @schluck

# hoehle_still
Der eine kommt näher. Du siehst seine Stiefel, weiß von Kalk. „Ratten“, sagt er schließlich. „Die fressen noch das ganze Salz.“ „Ratten fressen kein Salz“, sagt der andere. Dann gehen sie.
Du wartest lange, bevor du die Laterne wieder anmachst. Ein kleiner Sack Salz geht mit.
! i.salz+1; hoehle_fertig; a.salz=4; zeit+90
> Raus und weg => @schluck

# weg_schlamm
Neben dem Weg schreit jemand. Ein Mann steckt bis zum Bauch im Schlamm und strampelt, dass es spritzt. Mit jedem Tritt sinkt er tiefer.
! weg_schlamm_war
> „Hör auf zu strampeln! Lehn dich zurück, und die Beine ganz langsam!“ => weg_schlamm_gut
> Hinlaufen und an den Armen ziehen => weg_schlamm_zieh
> „Ganz fest strampeln, gleich hast du es!“ => weg_schlamm_schlecht
> Weitergehen => weg_schlamm_weg

# weg_schlamm_gut
Er starrt dich an, als wärst du verrückt. Dann lehnt er sich zurück. Es dauert eine halbe Stunde. Erst kommt ein Bein heraus, dann das andere.
„Woher weißt du so was?“
Er kramt in seiner Tasche und gibt dir drei Weißlinge. Sie sind nass.
! geld+3; zeit+30; leute+1
> [gesehen_wie] „Mir hat es auch mal einer gesagt. Hinterher.“ => @
> [!gesehen_wie] „Ich steck selber oft drin.“ => @

# weg_schlamm_zieh
Du ziehst. Er schreit. Er bewegt sich kein Stück, aber dafür steckst du jetzt auch bis zu den Knien drin. Am Ende werft ihr euch beide auf den Rücken, und da geht es auf einmal.
„Hätten wir auch gleich machen können“, sagt er.
! zeit+90; kraft-10; wissen:schlamm
> „Ja. Hätten wir.“ => @

# weg_schlamm_schlecht
Er strampelt fester und sinkt bis zum Hals ein. Zwei Frauen mit einem Brett kommen gerannt und ziehen ihn heraus. Dich schicken sie weg.
! zeit+20
> Gehen => @

# weg_schlamm_weg
Hinter dir wird das Geschrei leiser. Irgendwann hört es auf. Du drehst dich um. Zwei Frauen haben ihn mit einem Brett herausgezogen. Alle drei schauen dir nach.
> Schneller gehen => @

# weg_lauge
Vor einer Hütte brüllt ein Mädchen. Ein Topf ist umgekippt, Lauge ist ihm über die Hand gelaufen, alles ist rot. Der Vater kommt mit einer Flasche Essig gerannt, die Großmutter mit Butter. Daneben steht ein voller Regentrog.
! weg_lauge_war
> Die Hand in den Regentrog halten und festhalten => weg_lauge_gut
> „Essig drauf! Der hebt die Lauge auf!“ => weg_lauge_essig
> „Butter kühlt.“ => weg_lauge_butter

# weg_lauge_gut
Das Mädchen schreit, der Vater schimpft, aber du lässt nicht los. Eine Viertelstunde lang immer neues Wasser über die Hand. Dann schreit es nicht mehr. Die Haut ist rot, aber sie ist noch da.
Der Vater stellt den Essig weg und bringt dir einen Teller Bohnen. Mehr hat er nicht.
! zeit+30; leben+10; kraft+12; leute+2; wissen:lauge
> Essen => @

# weg_lauge_essig
Es zischt, das Mädchen schreit noch lauter. Eine Nachbarin stößt euch beide weg und drückt die Hand in den Trog. „Wasser, ihr Esel! Nur Wasser! Und lange!“
! zeit+20; wissen:lauge
> Kleinlaut weitergehen => @

# weg_lauge_butter
Unter der Butter brennt es weiter, man sieht es am Gesicht des Mädchens. Eine Nachbarin wischt alles ab und drückt die Hand in den Trog. „Wasser, ihr Esel! Nur Wasser! Und lange!“
! zeit+20; wissen:lauge
> Kleinlaut weitergehen => @

# weg_regen
Dicke Tropfen. Gleich darauf schüttet es. Hinter dem Siedehaus steht Wennas Aschehaufen, und das Brett, das ihn abdeckt, liegt daneben im Gras.
[!regen_mal] Alle rennen ins Trockene. Du auch?
[regen_mal] Schon wieder.
> Das Brett über die Asche ziehen, auch wenn du nass wirst => weg_regen_gut
> Unterstellen und warten => weg_regen_warten
> Weitergehen, nass ist nass => weg_regen_weiter

# weg_regen_gut
Du bist nass bis auf die Knochen, aber die Asche ist trocken. Als es aufhört, steht Wenna in der Tür.
WENNA: Eine Fuhre Buche! Die wäre jetzt Matsch! Komm rein, du tropfst!
Sie drückt dir einen Weißling und einen heißen Becher in die Hand.
! geld+1; kraft+5; zeit+20; wenna+1; regen_mal
> Austrinken => @

# weg_regen_warten
Du stehst trocken und schaust zu, wie der Regen in den Aschehaufen läuft. Unten kommt eine braune Brühe heraus. Da geht sie hin, die gute Lauge.
! zeit+30; regen_mal
> Weiter => @

# weg_regen_weiter
Du ziehst den Kopf ein und gehst. Hinter dir läuft braune Brühe aus dem Aschehaufen.
! kraft-3; regen_mal
> Weiter => @

# weg_karren
[!karren_mal] Eine Frau schiebt einen Karren voller Säcke. Ein Rad steckt bis zur Achse im Matsch. Sie flucht auf eine Art, die du dir merken willst.
[karren_mal] Die Frau mit dem Karren steckt wieder fest. „Sag nichts“, sagt sie.
> Mit anschieben => weg_karren_schieb
> Flache Steine und Äste unter das Rad legen, dann schieben => weg_karren_gut
> Vorbeigehen => @

# weg_karren_schieb
Ihr schiebt, das Rad dreht durch, und der Matsch fliegt dir ins Gesicht. Beim zehnten Versuch kommt der Karren frei.
„Danke. Du hast da was.“ Sie zeigt auf dein ganzes Gesicht.
! zeit+30; kraft-6; karren_mal; leute+1
> Weiter => @

# weg_karren_gut
Beim ersten Versuch greift das Rad und rollt. Die Frau schaut erst den Karren an und dann dich.
„Zwei Jahre schieb ich den. Zwei Jahre!“ Du kriegst einen Weißling und einen Apfel.
! zeit+15; geld+1; kraft+3; karren_mal; karren_gelernt; leute+1
> Den Apfel essen => @

# weg_sau
Es knackt im Gebüsch. Vor dir laufen sechs gestreifte Frischlinge über den Pfad. Hinter dir schnauft etwas Großes. Du stehst genau dazwischen.
! weg_sau_war
> Ruhig bleiben und langsam zur Seite weggehen => weg_sau_gut
> Losrennen => weg_sau_schlecht
> Schreien und mit den Armen fuchteln => weg_sau_schlecht
> Nach einem Frischling greifen, das gäbe einen Braten => weg_sau_schlecht

# weg_sau_gut
Schritt für Schritt gehst du zur Seite, bis der Weg zu den Kleinen frei ist. Die Bache schnaubt noch einmal und trabt an dir vorbei. Sie ist so hoch wie dein Bauch.
! zeit+10; wissen:sau
> Ausatmen => @

# weg_sau_schlecht
Die Bache ist schneller. Du liegst im Graben, und dein Oberschenkel blutet. Sie schnaubt dich an und trabt ihren Kleinen hinterher.
! leben-14; zeit+30; wissen:sau
> Aus dem Graben klettern => @

# weg_gauner
Ein Mann mit einem sehr freundlichen Gesicht geht neben dir her. „Du willst in die Stadt, oder? Ich hab einen Schwager bei der Wache. Für zwei Weißlinge stehst du morgen früh auf der Liste.“
! weg_gauner_war
> „Hier.“ (2 Weißlinge) => weg_gauner_zahl | geld-2
> „Wie heißt denn der Schwager?“ => weg_gauner_frage
> „Verzieh dich.“ => @

# weg_gauner_zahl
„Auf welchen Namen?“, fragt er. Du sagst ihn. Er schreibt nichts auf. Das fällt dir erst auf, als er schon weg ist.
> „Na super.“ => @

# weg_gauner_frage
„Äh“, sagt er. „Blank.“
Blank steht am Tor. Der hat dich ausgelacht.
„Man kann es ja mal versuchen“, sagt der Mann, immer noch sehr freundlich, und geht.
> Weiter => @
`);
