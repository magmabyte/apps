/* Format: # name | Text | NAME: Rede | [bedingung] davor | ! wirkung | > Wahl => ziel | wirkung | => ziel (Umleitung)
   Ton: gesprochen, knapp, ruppig, trocken. Alle duzen, „Ihr“ nur für hohe Leute in der Stadt. Niemand hält Vorträge.
   Ruppo: windiger Händler. Strich: gelangweilter Beamter. Blank: hochnäsig. Mattis: Sonnenschein. Pelle: gutmütiger Junge. Bolle: rau, aber herzlich. */
var SZENEN = window.SZENEN || (window.SZENEN = []);
SZENEN.push(String.raw`
# start
Drei Sommer hast du für den Landvermesser Veit Quast geschuftet. Dann war er weg. Dein Lohn auch.
In seinem Gepäck lag nur noch ein Holzstück mit Kerben, ein Schuldschein aus der Stadt Hellmaut. Also gehst du nach Hellmaut und holst dir dein Geld.
Vor der Stadt liegt ein See, der jeden Sommer austrocknet. Du wolltest nachts quer durch, das spart einen halben Tag. Dann kam der Schlamm.
! i.kerbholz+1; a.lohn=1
> Aufwachen => start1

# start1
Morgen. Du liegst im Gras, und jemand zieht dir die Stiefel aus. Zwei Männer stehen über dir.
RUPPO: Zwölf Weißlinge für das Paar. Gutes Leder, frisch besohlt. Und der hier braucht sie nicht mehr. Der ist tot.
Der andere zählt zwölf Münzen ab, nimmt deine Stiefel und geht.
> „Ich bin nicht tot!“ => start2 | frech
> Nach dem Verkäufer treten => start2 | tritt
> Liegen bleiben und zuhören => start_still

# start_still
Der Verkäufer zählt sein Geld noch einmal nach. Dann beugt er sich über dich und greift nach deiner Tasche.
RUPPO: Moment mal. Du blinzelst ja. Wie lange bist du schon wach?
> „Seit du meine Stiefel verkauft hast.“ => start2 | gelauscht

# start2
[tritt] Du erwischst den Verkäufer am Knie. Er flucht und humpelt zwei Schritte zurück.
[!gelauscht] RUPPO: Verdammt! Du lebst ja!
[gelauscht] RUPPO: Und da sagst du nichts? Ich hab dich für tot gehalten!
Der Käufer ist schon weit weg. Barfuß holst du den nicht mehr ein.
RUPPO: Reg dich ab. Ich hab dich heute Nacht aus dem Schlamm gezogen. Ruppo Stak. Ein Danke wäre nett.
> „Wer hat meine Stiefel?“ => start_stiefel
> „Wo bin ich hier?“ => start_see
> „Aus dem Schlamm gezogen?“ => start_wie

# start_see
RUPPO: Mitten im See. Guck nicht so, das Wasser ist gerade nicht da. Im Sommer läuft es unten durch die Löcher ab, im Herbst kommt es wieder. Darum heißt der See bei uns der Gast.
RUPPO: Dieses Jahr hatte der Gast es eilig. Sechs Wochen zu früh.
Ringsum ist nichts als Wiese. In der Mitte steht ein Fels, und oben auf dem Fels steht eine weiße Stadt. Hellmaut.
! wissen:see
> „Und wer hat jetzt meine Stiefel?“ => start_stiefel

# start_wie
RUPPO: Du hast bis zum Bauch dringesteckt und gestrampelt wie ein Kalb. Davon sinkt man nur tiefer. Als du endlich draußen warst, hast du dich nicht mehr gerührt. Was soll man da denken?
RUPPO: Nächstes Mal lehnst du dich zurück und bewegst die Beine schön langsam. Dann kommst du von allein raus. Der Rat ist umsonst.
! wissen:schlamm; gesehen_wie
> „Und die Stiefel waren auch umsonst, ja? Wer hat sie?“ => start_stiefel

# start_stiefel
RUPPO: Tamme Loh, der Gerber. Drüben in der Gerberei am Ufer. Mach das mit ihm aus, ich hab damit nichts mehr zu tun.
[frech] RUPPO: Hättest du das Maul früher aufgemacht, hättest du sie jetzt noch an.
[gelauscht] RUPPO: Wer wach ist und nichts sagt, ist selber schuld.
Du greifst in deine Tasche. Das Holzstück ist noch da.
RUPPO: Wo willst du überhaupt hin?
! a.stiefel=1
> [!geld_gefragt] „Erst mal gibst du mir die zwölf Weißlinge.“ => start_geld | geld_gefragt
> „In die Stadt. Da schuldet mir jemand Geld.“ => weg1
> „Geht dich nichts an.“ => weg1 | verschlossen

# start_geld
RUPPO: Welche zwölf? Die sind fürs Rausziehen. Nachts, im Schlamm, mit meinem Rücken! Oder soll ich dich wieder reinstecken?
Er schiebt den Beutel unter sein Hemd. Er steht fest auf den Beinen und hat Schuhe an. Du kannst kaum stehen.
RUPPO: Also, wo willst du hin?
> „In die Stadt. Da schuldet mir auch jemand Geld.“ => weg1
> „Geht dich nichts an.“ => weg1 | verschlossen

# weg1
[verschlossen] RUPPO: Also in die Stadt. Da wollen sie alle hin.
[!verschlossen] RUPPO: Ha! Viel Spaß. Die lassen da nicht jeden rein.
RUPPO: Geradeaus kommst du nicht hin, da ist alles Schlamm. Erst rüber zum Ufer, von da geht ein fester Weg zum Tor. Ich bring dich hin, bin schließlich der Fährmann. Zwei Weißlinge.
> „Fährmann? Hier ist kein Wasser.“ => weg_wasser
> „Du hast gerade zwölf mit meinen Stiefeln verdient.“ => weg_zwoelf
> „Ich finde den Weg allein.“ => weg_allein

# weg_wasser
RUPPO: Eben. Mit Wasser ist es leicht. Ohne Wasser muss man wissen, wo man hintritt. Hat man ja gesehen.
> „Du hast gerade zwölf mit meinen Stiefeln verdient.“ => weg_zwoelf
> „Ich finde den Weg trotzdem allein.“ => weg_allein

# weg_zwoelf
RUPPO: Hm. Da ist was dran. Na schön, komm mit. Aber erzähl das nicht rum.
Er geht voraus. Du läufst barfuß hinterher.
! mit_ruppo; wissen:boden
RUPPO: Pass auf, wo du hintrittst. Kies hält. Wo Binsen wachsen, wird es nass. Und wenn der Boden knurrt, bleibst du stehen.
> „Wenn der Boden was?“ => weg_knurren
> Weitergehen => wrack_erst

# weg_knurren
RUPPO: Knurrt. Dann liegt da einer drin.
> Weitergehen => wrack_erst

# weg_allein
RUPPO: Wie du meinst. Bleib auf dem Kies, der führt zum Ufer. Noch mal zieh ich dich nicht raus.
Du gehst los, immer auf dem Kies. Drüben am Ufer siehst du ein paar Dächer.
> Weiter => wrack_erst

# wrack_erst
Auf halbem Weg liegt ein altes Schiff im Schlamm. Die Luke steht offen, und drinnen glänzt etwas.
[mit_ruppo] RUPPO: Die „Brave Agnes“. Lass es. Im Schlamm liegen Viecher, die merken jeden Schritt.
[!mit_ruppo] Rund um das Schiff ist der Schlamm frisch aufgewühlt. Das war kein kleines Tier.
! a.wrack=1; ort:wrack; zeit+20
! [mit_ruppo] ruppo_dabei
> Auf dem sicheren Kies vorbeigehen => ufer_an
> Zum Schiff gehen und nachsehen, was da glänzt => wrack_hin

# ufer_an
Endlich das Ufer. Ein Wegweiser zeigt in alle Richtungen: Gerberei, Siedehaus, Schmiede, Unterfisch, Hellmaut. Vor dem Siedehaus trocknen Seifenstücke auf Brettern.
Unten im trockenen See steht ein Dorf. Dahinter führt eine Rampe hoch zum Stadttor.
[mit_ruppo] RUPPO: Das da unten ist Unterfisch. Gibt es nur im Sommer. Im Herbst kommt das Wasser zurück, und dann nehmen alle die Beine in die Hand.
[mit_ruppo] RUPPO: Und da oben ist dein Tor. Ohne Schuhe lachen die dich aus. Aber geh ruhig, ich will dir den Spaß nicht verderben.
[mit_ruppo] RUPPO: Wenn du was brauchst, ich sitze hier in meinem Kahn.
! ort:ufer; zeit+30; ufer_da; da.ufer; ruppo_dabei=0
> Zum Stadttor gehen und den Lohn abholen => tor_warten | ort:tor; zeit+20
> Sich erst mal am Ufer umsehen => @ufer

# ruppo
[!tor_gesehen] => ruppo_vor
[neu & i.stiefel & !ruppo_froh] RUPPO: Sieh an, du hast deine Stiefel wieder. Siehst du, ist doch gar kein Schaden entstanden.
[neu & !i.stiefel] RUPPO: Na, {anrede}? Was gibt's?
[neu & i.stiefel & ruppo_froh] RUPPO: Na, {anrede}? Was gibt's?
[!neu] RUPPO: Und sonst?
! [i.stiefel] ruppo_froh
> [i.pfeife] „Die hier lag in einem alten Kahn. In den Binsen.“ => ruppo_pfeife
> [ruppo_ehrlich & nele_strich] „Du schuldest mir eine ehrliche Antwort. Wer ritzt an den Strichen am Turm?“ => ruppo_gesteht
> „Worauf wartest du hier eigentlich?“ => ruppo_wasser
> [!w.ohle] „Gibt es im See noch irgendwo Wasser?“ => ruppo_loch
> [a.wrack=1] „Was sind das für Viecher bei dem alten Schiff?“ => ruppo_wrack
> „Wer baut denn ein Dorf in einen See?“ => ruppo_stadt
> Gehen => @

# ruppo_vor
[gerettet] RUPPO: Du lebst ja schon wieder. Langsam gewöhn ich mich dran.
[!mit_ruppo & !gerettet] RUPPO: Na, auch schon da? Ich kenn den kurzen Weg. Hätte dich zwei Weißlinge gekostet.
[mit_ruppo & !gerettet] RUPPO: Was stehst du noch hier rum?
RUPPO: Das Stadttor ist da drüben. Geh hin und lass dich auslachen, danach können wir reden.
> „Du machst einem Mut.“ => @

# ruppo_wasser
RUPPO: Aufs Wasser. Das kommt wieder, wie immer. Es haut nur seit ein paar Jahren immer früher ab. Bei meinem Vater ging das noch fast auf den Tag genau.
RUPPO: Interessiert hier keinen. Die freuen sich, dass der Sommer so lang ist.
! wissen:frueher
> [nele_strich & !ruppo_verdacht & !ruppo_gestanden & !ruppo_ehrlich] „Am Messturm ritzt einer an den Strichen rum. Weißt du was davon?“ => ruppo_pegel
> „Was anderes.“ => ruppo

# ruppo_pegel
Ruppo grinst auf einmal nicht mehr.
RUPPO: Wer sagt das?
> „Nele. Ihre Zahlen stimmen nicht mehr.“ => ruppo_pegel2

# ruppo_pegel2
RUPPO: Dann soll sie besser rechnen lernen. Ich weiß von nichts. Und jetzt verzieh dich, ich hab zu tun.
Dabei sitzt er nur in seinem Kahn und tut nichts.
! ruppo_verdacht
> Gehen => @

# ruppo_wrack
RUPPO: Grundknurrer. Fische, so lang wie mein Kahn. Wenn das Wasser weg ist, graben sie sich ein und warten. Sehen tun sie nichts. Aber sie spüren jeden Schritt.
RUPPO: Wenn es knurrt: stehen bleiben, bis Ruhe ist. Oder du wirfst einen dicken Stein weit weg, dann kriechen sie dem hinterher. Klappt aber nur einmal.
! wissen:knurrer; wissen:ablenken; kennt_knurrer
> „Du kennst dich ja gut aus.“ => ruppo_wrack2
> „Was anderes.“ => ruppo

# ruppo_wrack2
RUPPO: Ich war mal mit meinem Bruder da draußen. Er ist gerannt. Ich bin stehen geblieben.
Mehr sagt er nicht.
! ruppo_bruder
> „Was anderes.“ => ruppo

# ruppo_stadt
RUPPO: Leute, die da oben keiner haben will. Der See gehört der Stadt, aber nur, solange Wasser drin ist. Hat irgendein Schlaukopf so ins Gesetz geschrieben. Jetzt kochen sie jedes Jahr vor Wut.
RUPPO: Und hier am Ufer sitzt, wer stinkt oder mit Feuer arbeitet. Seife und Leder kaufen sie da oben gern. Nur riechen wollen sie es nicht.
! wissen:gesetz
> „Was anderes.“ => ruppo

# wrack_hin
[kennt_knurrer & !stein_weg] => wrack_plan
[ruppo_dabei] RUPPO: Bist du taub? Ich hol dich da nicht raus! Einmal reicht!
Du stapfst durch den Schlamm auf das Schiff zu. Dreißig Schritte weit geht das gut. Dann zittert der Boden, und direkt unter dir knurrt etwas.
> Weitergehen => tod_knurrer
> Wegrennen => tod_knurrer
> Stehen bleiben => wrack_steh

# wrack_steh
Du rührst dich nicht. Neben dir schiebt sich ein Fisch durch den Schlamm, so lang wie ein Boot. Er sucht dich. Er findet dich nicht. Dann ist es still.
! wissen:knurrer; kennt_knurrer; ueberlebt_knurrer
> Ganz langsam zurück auf den Kies => wrack_zurueck
> Schnell weiter zum Schiff => tod_knurrer

# wrack_zurueck
Ein Schritt. Warten. Noch ein Schritt. Warten. Nach einer halben Stunde stehst du wieder auf dem Kies.
[ruppo_dabei] Ruppo steht noch da. Er ist blass.
[ruppo_dabei] RUPPO: Du bist stehen geblieben. Gut. Und jetzt weg hier.
! zeit+30
> [!ufer_da & !tor_gesehen] Nichts wie weg, zum Ufer => ufer_an
> [ufer_da] Durchatmen => @wrack
> [tor_gesehen & !ufer_da] Durchatmen => @wrack

# wrack_schau
Du setzt dich hin und schaust. Ein Frosch hüpft über den Schlamm. Ein Maul schnappt von unten zu, und der Frosch ist weg. Was da auch liegt, es spürt jede Bewegung.
[ueberlebt_knurrer] An drei Stellen bewegt sich der Boden. Es sind also drei.
! wissen:knurrer; kennt_knurrer
> „Gut zu wissen.“ => @wrack

# wrack_plan
Vom Kies bis zum Schiff sind es fünfzig Schritte durch den Schlamm. Irgendwo dazwischen liegen die Viecher.
Neben dir liegen Steine, große und kleine.
> Einen dicken Stein weit weg werfen, dann los => wrack_wurf | stein_weg
> Eine Handvoll kleine Steine werfen => wrack_klein
> Lieber nicht => @wrack

# wrack_klein
Es platscht überall. Jetzt sind alle wach und kriechen kreuz und quer durch den Schlamm. Du wartest eine Stunde, bis wieder Ruhe ist.
! zeit+60
> „Das war dumm.“ => @wrack

# wrack_wurf
Der Stein klatscht weit links in den Schlamm. Drei Rücken kriechen hinterher. Du gehst ruhig zum Schiff und kletterst durch die Luke.
Drinnen liegen ein rostiges Haumesser und eine Schriftrolle. Darauf steht: „Funke. Siegel brechen.“ Ein Zauber, und zwar einer, den jeder benutzen kann.
! i.rolle+1; i.haumesser+1; waffe=2; wissen:rolle; a.wrack=9; zeit+20
Bleibt der Rückweg. Steine gibt es hier keine. Aber hinten im Schiff ist ein schweres Fass festgebunden.
> Leise denselben Weg zurückgehen, hin ging es ja auch => tod_knurrer2
> Das Fass losschneiden, damit es hinten durch die Wand kracht => wrack_raus
> Um Hilfe rufen => wrack_rufen

# wrack_rufen
Du rufst. Niemand kommt. Draußen im Schlamm knurrt es, das ist die einzige Antwort.
> Leise denselben Weg zurückgehen, hin ging es ja auch => tod_knurrer2
> Das Fass losschneiden, damit es hinten durch die Wand kracht => wrack_raus

# wrack_raus
Das Fass rollt los und kracht hinten durch die morsche Bordwand in den Schlamm. Alle drei Viecher kriechen dorthin. Du steigst vorne aus und gehst zurück zum Kies. Nicht rennen. Nur nicht rennen.
Geschafft. Dir zittern die Knie.
! held_wrack; zeit+30
> Erst mal hinsetzen => @wrack

# tod_knurrer
Ein Maul kommt aus dem Schlamm und packt dein Bein. Danach weißt du nichts mehr.
! beraubt=0
! [geld>=1] beraubt=1
! [i.holzschuhe] beraubt=1
! [i.brot] beraubt=1
! leben=30; ruhe+320; kraft+30; geld=0; wissen:knurrer; kennt_knurrer; rast:kieloben; ort:kieloben
! [i.holzschuhe] i.holzschuhe=0
! [i.brot] i.brot=0
> Aufwachen => tod_auf

# tod_knurrer2
Kurz vor dem Kies packt dich eins von den Viechern am Bein. Danach weißt du nichts mehr.
! beraubt=0
! [geld>=1] beraubt=1
! [i.holzschuhe] beraubt=1
! [i.haumesser] beraubt=1
! leben=30; ruhe+320; kraft+30; geld=0; ort:kieloben; haumesser_weg; i.haumesser=0; waffe=0
! [i.holzschuhe] i.holzschuhe=0
> Aufwachen => tod_auf

# tod_auf
[!bolle_kennt] Du liegst auf einer Bank in einer Schenke. Dein Bein ist verbunden. Eine Wirtin beugt sich über dich.
[bolle_kennt] Du liegst auf einer Bank in Bolles Schenke. Dein Bein ist verbunden. Bolle beugt sich über dich.
BOLLE: Na also, lebt noch. Zu den Knurrern in den Schlamm! Wie blöd kann man sein?
[!ruppo_dabei] BOLLE: Ein paar Leute haben dich schreien hören und mit einem Seil rausgezogen.
[!ruppo_dabei & beraubt] BOLLE: Dein Zeug haben sie behalten. Hier rettet dich keiner umsonst.
[!ruppo_dabei & beraubt & i.stiefel] BOLLE: Nur die Stiefel wollte keiner. Die stinken.
[!ruppo_dabei & !beraubt] BOLLE: Sie wollten Geld dafür, und du hattest keins. Mann, waren die sauer!
[ruppo_dabei] BOLLE: Ruppo hat dich hergeschleppt. Zum zweiten Mal, sagt er. Geflucht hat er wie zehn Mann.
[!bolle_kennt] BOLLE: Ich bin Bolle. Das hier ist meine Schenke. Ja, das ist ein Schiff, und ja, es liegt falsch rum.
! bolle_kennt; wissen:verband; gerettet; ufer_da; ruppo_dabei=0; drin
> [!tor_gesehen] „Wie komme ich in die Stadt?“ => tod_stadt
> [tor_gesehen] Aufstehen => @kieloben

# tod_stadt
BOLLE: Raus, die Rampe hoch, da ist das Tor. Ob sie dich reinlassen, steht auf einem anderen Blatt.
> Aufstehen => @kieloben

# tor_warten
[std>=18] => tor_spaet
Vor dem Stadttor stehen zwanzig Leute an. Ganz vorne sitzt ein Schreiber an einem Pult, daneben steht eine Wache und langweilt sich. Du stellst dich hinten an.
Eine halbe Stunde später stehen noch zehn vor dir.
! zeit+30
> Weiter warten => tor1
> Den Mann vor dir ansprechen => tor_vormann
> Sich vordrängeln => tor_draengeln

# tor_vormann
Der Mann hat ein Bündel Felle auf der Schulter.
„Ich steh hier jeden Morgen“, sagt er. „Wer drinnen Arbeit hat, darf rein. Wer Geld hat, sowieso.“
„Und du?“
„Ich hab beides nicht. Aber gestern hat mich der Schreiber gegrüßt.“
> Weiter warten => tor1

# tor_draengeln
Du kommst genau drei Leute weit. Dann fährt dir eine Frau mit dem Handkarren vor die Füße. „Hinten ist da, wo du herkommst.“
Bis alle fertig geschimpft haben und du wieder auf deinem alten Platz stehst, ist noch eine halbe Stunde weg.
! zeit+30
> Warten wie alle anderen => tor1

# tor_spaet
Vor dem Stadttor stehen noch viele Leute an. Eine Wache geht die Reihe entlang und bleibt genau vor dir stehen. „Bis hier. Der Rest kommt morgen wieder. Um sieben.“
> „Na toll.“ => @tor

# tor1
Noch eine halbe Stunde, dann bist du dran. Der Schreiber sieht nicht mal hoch.
STRICH: Was willst du?
[!i.holzschuhe & !i.stiefel] Jetzt sieht er doch hoch. Dann sieht er runter, auf deine Füße.
[!i.holzschuhe & !i.stiefel] STRICH: Ach du meine Güte.
[i.holzschuhe] Dann hört er deine Holzschuhe und seufzt.
! tor_gesehen; zeit+30
> „Ich hole meinen Lohn ab. Hier ist der Schuldschein.“ => tor2
> „Ich will mich nur mal umsehen.“ => tor_kurz

# tor_kurz
STRICH: Umsehen kannst du dich draußen. Da ist auch mehr Platz.
> „Ich hab einen Schuldschein. Hier.“ => tor2

# tor2
Der Schreiber dreht das Holzstück um. Dann fängt er an zu grinsen.
STRICH: Blank, komm mal her. Schau dir das an.
BLANK: Das kurze? Nein. Im Ernst, Strich? Das kurze?
Die Wache lacht so laut, dass sich die Schlange umdreht.
> „Was ist daran so lustig?“ => tor3

# tor3
STRICH: Das ist ein Kerbholz. Man ritzt die Schulden rein und spaltet es durch. Wer Geld kriegt, nimmt das lange Stück. Wer zahlen muss, das kurze.
STRICH: Und jetzt rate mal, welches du hast.
Quast hat dir also keinen Lohn dagelassen. Er hat dir seine Schulden dagelassen.
! wissen:kerbholz
> [!bolle_quast] „Dieser Mistkerl. Ist Veit Quast in der Stadt?“ => tor_quast
> [bolle_quast] „Dieser Mistkerl! Ihr habt Veit Quast reingelassen. Wo steckt er?“ => tor_quast
> „Lasst mich rein. Ich muss den Kerl finden.“ => tor4
> „Was kostet es, wenn ihr kurz wegschaut?“ => tor_geld

# tor_quast
STRICH: Auskunft gibt es nur für Bürger.
Aber er blättert in seinem Buch ein paar Seiten zurück, stutzt und klappt es zu. Der weiß was.
! strich_blaettert
> „Dann lasst mich rein.“ => tor4

# tor_geld
BLANK: Mehr, als du in deinem Leben verdienst.
STRICH: Ich schreibe auf: Bestechung, versucht. Wie buchstabiert man dich?
> „Vergiss es. Lasst mich einfach rein.“ => tor4

# tor4
[!i.stiefel] BLANK: Schau dich doch mal an. Keine anständigen Schuhe, und kein Meister, der für dich den Kopf hinhält. So kommt mir hier keiner rein.
[i.stiefel] STRICH: Schuhe: ja. Man riecht sie. Meister: nein.
[i.stiefel] BLANK: Der Gerber, die Seifensiederin oder der Schmied. Einer muss dich in die Lehre nehmen, und die anderen zwei müssen Ja sagen. Vorher kommst du hier nicht rein.
BLANK: Und jetzt mach Platz. Der Nächste!
! [!i.stiefel] a.lohn=2
! [i.stiefel] a.lohn=3; schuhe_ja; teil1
Neben dir wartet noch einer, ein junger Kerl mit offenem Gesicht. Eine Bäckerin kommt vorbei und drückt ihm einen Apfel in die Hand. Dich sieht sie nicht mal an.
MATTIS: Die sind echt nett hier, oder?
> „Zu dir vielleicht.“ => tor_mattis
> Den Apfel anstarren => tor_apfel

# tor_apfel
MATTIS: Willst du? Nimm ruhig, das ist schon mein dritter.
! leben+2; kraft+3
> Essen => tor_mattis

# tor_mattis
MATTIS: Ich bin Mattis! Auch neu hier. Morgen darf ich rein, haben sie gesagt. Ich hab einfach gefragt. Und du?
! mattis_kennt; heute_mattis; zeit+30
> [!i.stiefel] „Ich brauche erst mal Schuhe.“ => tor_pelle
> „Ich brauche Arbeit.“ => tor_pelle

# tor_pelle
MATTIS: Ach, das wird schon! Bei mir wird es auch immer.
[!riemen] Neben der Rampe sitzt ein Junge und hat alles mitgehört. Er bricht sein Brot durch und hält dir die Hälfte hin.
[riemen & !riemen_schuld] Neben der Rampe sitzt Pelle, der Junge aus der Gerberei. Er bricht sein Brot durch und hält dir die Hälfte hin.
[riemen_schuld] Neben der Rampe sitzt Pelle, den Arm in der Schlinge. Er hält dir trotzdem die Hälfte von seinem Brot hin.
[!riemen] PELLE: Hier. Mich haben sie letztes Jahr auch weggejagt. Ich bin Pelle.
[riemen_schuld] PELLE: Das mit dem Riemen war Mist. Aber hungern sollst du deswegen nicht.
[riemen & !riemen_schuld] PELLE: Hier. Mich haben sie letztes Jahr auch weggejagt.
[!haut_getan] PELLE: Wenn du Arbeit suchst: Tamme, der Gerber am Ufer, nimmt jeden. Es hält nur keiner lange aus. Wegen dem Gestank.
[!abend1] PELLE: Und abends gehst du in die Schenke in Unterfisch. Da gibt's Suppe und ein Dach.
! i.brot+1; brot_bekommen
> [!haut_getan & !i.stiefel] „Tamme? Der hat meine Stiefel.“ => tor_pelle3
> [!schuhe_ja] „Danke. Kann ich brauchen.“ => @tor
> [schuhe_ja] „Danke. Kann ich brauchen.“ => ende1
> „Und was willst du dafür?“ => tor_pelle2

# tor_pelle2
PELLE: Nichts. Ist doch nur Brot.
> [!schuhe_ja] „Danke.“ => @tor
> [schuhe_ja] „Danke.“ => ende1

# tor_pelle3
PELLE: Dann weißt du ja, wo du hinmusst. Der ist nicht verkehrt. Er zahlt wenigstens.
> „Danke für das Brot.“ => @tor

# schlange
[mattis_kennt & !heute_mattis & !mattis_drin] => mattis_rein
Eine Frau mit einem Karren Seife wird durchgewinkt. Ein Mann mit einem Brief auch. Der Nächste redet lange auf den Schreiber ein, bis ihn die Wache am Kragen aus der Schlange zieht.
! schlange1
> „Reden hilft hier also nicht.“ => @tor

# mattis_rein
Mattis ist dran. Er sagt irgendwas, die Wachen lachen, und schon ist er drin. Keine zwei Minuten.
MATTIS: Ich frag drinnen nach Arbeit für dich!
Nach deinem Namen hat er nie gefragt.
! mattis_drin
> „Das gibt's doch nicht.“ => @tor

# strich_an
[std>=19] => tor_spaet
Du stellst dich wieder hinten an. Eine halbe Stunde später bist du dran.
! zeit+30
> Vortreten => strich

# strich_frage
STRICH: War's das? Hinter dir warten Leute.
> „Was muss ich haben, damit ihr mich reinlasst?“ => strich_was
> „Was schreibst du da eigentlich die ganze Zeit?“ => strich_alles
> Gehen => @

# strich
[!tor_gesehen] => tor_warten
[schuhe_ja] => strich_meister
[i.stiefel] => tor_stiefel
STRICH: Du schon wieder, {anrede}.
[strich_blaettert] Er legt die Hand auf sein Buch, damit du nicht reinschauen kannst.
> „Was muss ich haben, damit ihr mich reinlasst?“ => strich_was
> „Was schreibst du da eigentlich die ganze Zeit?“ => strich_alles
> Gehen => @

# strich_was
[!i.holzschuhe] STRICH: Schuhe. Fangen wir mal mit Schuhen an.
[i.holzschuhe] STRICH: Schuhe. Nein, das da sind keine Schuhe. Das ist Brennholz.
STRICH: Und dann einen Meister, der für dich geradesteht. Oder einen Auftrag von der Wache. Oder einen Beutel Geld, bei dem mir die Augen übergehen.
BLANK: Oder du stellst was an. Dann kommst du auch rein. In den Kerker.
> „Ich überleg's mir.“ => strich_frage

# strich_meister
STRICH: Schuhe: ja. Meister: nein. Der Gerber, die Seifensiederin oder der Schmied, einer von denen muss dich nehmen. Und die anderen zwei müssen Ja sagen. Hatten wir doch alles schon.
> Gehen => @

# strich_alles
STRICH: Alles. Auch, dass du das gefragt hast.
> „Schreib auch auf, dass ich gähne.“ => strich_frage

# tor_stiefel
Strich beugt sich über sein Pult und mustert deine Stiefel. Dann schreibt er etwas auf.
STRICH: Schuhe: ja. Es geschehen noch Wunder. Fehlt nur noch ein Meister, der für dich geradesteht.
BLANK: Der Nächste!
[mattis_drin] Hinter dem Tor steht Mattis, hat ein Stück Kuchen in der Hand und winkt.
! schuhe_ja
> „Moment. Welcher Meister?“ => tor_rest

# tor_rest
STRICH: Gerber, Seifensiederin oder Schmied. Einer muss dich in die Lehre nehmen, und die anderen zwei müssen Ja sagen. Die drei können sich nicht ausstehen. Viel Vergnügen.
Du drehst dich um. Von hier oben siehst du den ganzen trockenen See. Weit draußen glitzert ein Streifen Wasser. Dafür ist es Monate zu früh.
! a.lohn=3; teil1
> Weiter => ende1

# ende1
Bis hierher geht die Geschichte. Deine Stiefel hast du wieder, und du weißt, was dir für die Stadt noch fehlt. Dein Spielstand bleibt erhalten, später geht es hier weiter.
[wenna_kennt] Bei Tamme und Wenna gibt es weiter Arbeit.
[!wenna_kennt] Bei Tamme gibt es weiter Arbeit.
[jette_kennt & faust<2] Jette am alten Steg kann dir noch etwas beibringen.
[a.wrack!=9] Und in dem alten Schiff im Schlamm glänzt immer noch etwas.
Rund um den See gibt es außerdem Orte, an denen du noch nicht warst. Schau auf die Karte.
> Weiterspielen => @tor
`);
