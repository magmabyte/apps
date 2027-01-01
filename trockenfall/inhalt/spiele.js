/* Kleine Spiele zum Selbermachen. Sie prüfen Urteil, nicht Tempo. */
// Leder prüfen: im Moment nirgends zu erreichen. Gedacht für später, wenn Tamme einem vertraut. Alte Spielstände können noch mittendrin sein.
const HAEUTE = [
  { tafel: 'Kalb', seit: 'seit dem Frühjahr', dick: 0, strich: 0, ende: 'haut_duenn' },
  { tafel: 'Rind', seit: 'seit letztem Herbst', dick: 1, strich: .16, ende: 'haut_schlecht' },
  { tafel: 'Rind', seit: 'seit vorletztem Herbst, Eilauftrag, gleich in die starke Brühe', dick: 1, strich: .42, dunkel: 1, ende: 'haut_schlecht' },
  { tafel: 'Ziege', seit: 'seit letztem Herbst', dick: 0, strich: 0, ende: 'haut_duenn' },
  { tafel: 'Rind', seit: 'seit vorletztem Herbst', dick: 1, strich: 0, ende: 'haut_gut' },
  { tafel: 'Rind', seit: 'seit dem Frühjahr', dick: 1, strich: .55, ende: 'haut_schlecht' },
];
const SPIELE = {
  haeute: {
    start(m) { m.s.szene = null; m.s.spiel = { id: 'haeute', schnitte: 3, offen: [], wahl: -1 }; this.zeig(m); },
    zeig(m) {
      const p = m.s.spiel, h = HAEUTE[p.wahl], auf = p.offen.includes(p.wahl);
      const t = [{ text: p.schnitte === 3 && p.wahl < 0 ? 'Finde dickes Leder, das ganz durchgegerbt ist. Tippe eine Haut an, um sie dir anzusehen. Drei Häute darfst du anschneiden.' :
        !h ? 'Welche Haut willst du ansehen?' : auf ? 'So sieht die Schnittkante aus. Schau dir die Mitte genau an.' :
        (h.dick ? 'Das Leder ist dick. ' : 'Das Leder ist dünn. ') + (h.dunkel ? 'Außen ist es sehr dunkel. Wie es innen aussieht, siehst du erst, wenn du es anschneidest.' : 'Außen ist es braun. Wie es innen aussieht, siehst du erst, wenn du es anschneidest.') }];
      const w = [];
      if (h && !auf && p.schnitte) w.push({ text: 'Anschneiden und prüfen (noch ' + p.schnitte + ')', tu: () => { p.schnitte--; p.offen.push(p.wahl); this.zeig(m); } });
      if (h) w.push({ text: 'Diese Haut Pelle geben', tu: () => { if (!auf) m.wirke('haut_zweifel'); m.s.spiel = null; m.geh(h.ende); } });
      w.push({ text: '„Ich finde keine passende.“', tu: () => { m.s.spiel = null; m.geh('haut_keine'); } });
      m.zeig(t, w, { karten: HAEUTE.map((x, i) => ({ titel: x.tafel, text: x.seit, aktiv: i === p.wahl, haut: x, offen: p.offen.includes(i), tu: () => { p.wahl = i; this.zeig(m); } })) });
    },
  },
  // Kohlenmeiler: am Rauch erkennen, was zu tun ist. Wie viele Runden es dauert, weiß man vorher nicht.
  meiler: {
    start(m) { m.s.szene = null; m.s.spiel = { id: 'meiler', runde: 0, umsonst: 0, spaet: 0, lang: 4 + Math.floor(m.wuerfel() * 3), ende: (m.s.v.meiler_zahl || 0) % 3 === 2 ? 1 : 0, satz: 0, lage: 'weiss' }; this.zeig(m, 'Hedde legt sich in den Schatten und zieht den Hut übers Gesicht. Du setzt dich vor den Meiler. Bald schnarcht sie.'); },
    LAGEN: {
      weiss: { sieht: ['Der Rauch steht dick und weiß über dem Haufen.', 'Weißer Rauch quillt aus allen Löchern, so dicht, dass du husten musst.', 'Es knackt laut. Das kam aus dem Wald. Der Meiler raucht dick und weiß.'], richtig: 'lassen', gut: 'Er raucht weiter vor sich hin.' },
      loch: { sieht: ['Auf der Rückseite ist die Erde eingesackt. Darunter leuchtet es orange.', 'An einer Stelle bröckelt die Erde weg, und dahinter flackert es hell.'], richtig: 'zu', gut: 'Hedde ist sofort auf den Beinen. Drei Schaufeln Erde, festklopfen. Dann liegt sie wieder.', spaet: 'Das Loch wird größer, und Flammen schlagen heraus. Davon wird Hedde wach. Sie schaufelt und flucht.' },
      matt: { sieht: ['Es kommt kaum noch Rauch. Du hältst die Hand über die Erde. Sie ist nur noch lauwarm.', 'Der Rauch wird immer weniger, und der Haufen ist auf einmal ganz still.'], richtig: 'auf', gut: 'Hedde greift im Halbschlaf nach der Stange und stößt ein Loch hinein. Nach einer Weile kommt wieder weißer Rauch.', spaet: 'Irgendwann kommt gar kein Rauch mehr. Hedde dreht sich um, schnuppert und springt auf. „Der geht aus! Hast du geschlafen?“' },
      fertig: { sieht: ['Der Rauch ist dünn geworden. Du kannst die Bäume dahinter sehen, und gegen den Himmel schimmert er bläulich.'], richtig: 'rufen', gut: 'Hedde ist sofort wach. „Dünn und blau. Stimmt.“ Sie schaufelt alle Löcher zu, damit die Kohle nicht anfängt zu brennen.', spaet: 'Eine Weile passiert nichts. Dann knistert es, und die fertige Kohle fängt an zu brennen.' },
    },
    zeig(m, vor) {
      const p = m.s.spiel, L = this.LAGEN, l = L[p.lage];
      const tat = a => () => {
        const ok = a === l.richtig; let folge = l.gut;
        if (!ok && l.richtig === 'lassen') { p.umsonst++; folge = 'Hedde steht auf, geht einmal um den Meiler herum und schaut dich an. „Der ist in Ordnung. Ich nicht.“ Sie legt sich wieder hin.'; }
        else if (!ok && a === 'lassen') { p.spaet++; folge = l.spaet; }
        else if (!ok) { p.umsonst++; folge = 'Hedde springt auf und schaut selber nach. „Das ist was ganz anderes! Mach die Augen auf!“ Sie bringt es in Ordnung und legt sich wieder hin.'; }
        p.runde++;
        if (p.lage === 'fertig' || p.spaet >= 2 || (p.runde >= p.lang && !p.ende)) { const schlecht = p.spaet >= 2 || (p.lage === 'fertig' && a === 'lassen'); m.s.spiel = null; return m.geh(schlecht ? 'meiler_schlecht' : p.umsonst + p.spaet === 0 ? 'meiler_gut' : 'meiler_mittel', { vor: [{ text: folge }] }); }
        p.satz = Math.floor(m.wuerfel() * 6);
        const r = m.wuerfel(), alt = p.lage; p.lage = p.runde >= p.lang ? 'fertig' : r < .4 ? 'weiss' : r < .7 ? 'loch' : 'matt';
        if (p.lage === alt && p.lage !== 'weiss') p.lage = 'weiss';
        this.zeig(m, folge);
      };
      m.zeig([...(vor ? [{ text: vor }] : []), { text: l.sieht[p.satz % l.sieht.length], zeichen: 1 }], [
        { text: 'Weiter zuschauen', tu: tat('lassen') }, { text: 'Hedde wecken: „Er kriegt Luft!“', tu: tat('zu') }, { text: 'Hedde wecken: „Er geht aus!“', tu: tat('auf') }, { text: 'Hedde wecken: „Er ist fertig!“', tu: tat('rufen') } ]);
    },
  },
  // Eimer am Seil: Zeichen, die man einmal gesagt bekommt
  seil: {
    LAGEN: [
      { t: 'Das Seil ruckt einmal.', r: 'halt' }, { t: 'Zwei kurze Rucke.', r: 'hoch' }, { t: 'Das Seil ruckt dreimal hintereinander.', r: 'nach' },
      { t: 'Ein Ruck. Hinter dir ruft einer von den anderen: „Zieh schon, ich will essen!“', r: 'halt' }, { t: 'Zwei Rucke. Der Eimer ist so schwer, dass dir das Seil durch die Finger brennt.', r: 'hoch' },
      { t: 'Drei Rucke. Das Seil ist schon fast zu Ende, zwei Armlängen hast du noch.', r: 'nach' }, { t: 'Ein Ruck, gerade als der Eimer auf halber Höhe hängt.', r: 'halt' },
      { t: 'Das Seil ruckt dreimal. Du schaust hinunter. Die Laterne unten ist nur noch ein winziger Punkt.', r: 'hoch', luft: 1 }, { t: 'Lange kein Zeichen. Unten wird das Licht kleiner und kleiner.', r: 'hoch', luft: 1 },
    ],
    start(m) {
      const z = [0, 1, 2, 3, 4, 5, 6]; for (let i = z.length - 1; i > 0; i--) { const j = Math.floor(m.wuerfel() * (i + 1)); [z[i], z[j]] = [z[j], z[i]]; }
      const folge = z.slice(0, 4); folge.splice(2 + Math.floor(m.wuerfel() * 3), 0, 7 + Math.floor(m.wuerfel() * 2));
      m.s.szene = null; m.s.spiel = { id: 'seil', folge, runde: 0, fehler: 0 }; this.zeig(m, 'Unten im Dunkeln füllt jemand die Eimer. Du stemmst die Füße in den Boden und nimmst das Seil in beide Hände. Unten neben dem Mann brennt eine Laterne.');
    },
    zeig(m, vor) {
      const p = m.s.spiel, l = this.LAGEN[p.folge[p.runde]];
      const tat = a => () => {
        const ok = a === l.r; let f = { halt: 'Du hältst fest. Unten rumpelt etwas, dann ist wieder Ruhe.', hoch: 'Hand über Hand ziehst du, bis der Eimer über den Rand kommt. Schlamm, ein Hufeisen, ein halber Krug.', nach: 'Du gibst Seil nach, bis es locker hängt.' }[a];
        if (l.luft) f = 'Du ziehst, so schnell du kannst. Am Seil hängt der Mann selbst, bleich und schwindlig. Er setzt sich ins Gras und atmet. Nach einer Weile steigt er an einer anderen Stelle wieder hinunter.';
        else if (!ok) f = { halt: 'Unten schreit einer. Der Eimer hat ihm die Hand eingeklemmt.', hoch: 'Der Eimer hängt unten und niemand holt ihn. Ein lautes Fluchen kommt herauf.', nach: 'Unten wartet einer auf Seil und bekommt keins. Man hört, was er davon hält.' }[l.r];
        if (!ok && l.luft) { m.s.spiel = null; return m.geh('seil_schlecht'); }
        if (!ok) p.fehler++;
        p.runde++;
        if (p.runde >= p.folge.length) { m.s.spiel = null; return m.geh(p.fehler === 0 ? 'seil_gut' : 'seil_mittel', { vor: [{ text: f }] }); }
        this.zeig(m, f);
      };
      m.zeig([...(vor ? [{ text: vor }] : []), { text: l.t, zeichen: 1 }], [{ text: 'Festhalten', tu: tat('halt') }, { text: 'Hochziehen', tu: tat('hoch') }, { text: 'Seil nachgeben', tu: tat('nach') }]);
    },
  },
  // Binsenfeld: niemand sagt einem den Weg. Alles, was man braucht, hat man vorher gehört oder sieht man.
  binsen: {
    LAGEN: [
      { t: 'Vor dir liegt eine glatte, hellgrüne Fläche. Keine einzige Binse steht darauf. Rechts zieht sich ein schmaler Streifen Kies in einem weiten Bogen darum herum.', w: [['Über die grüne Fläche, da kommt man gut voran', 0, 'Der Boden schwankt. Beim fünften Schritt reißt er, und du steckst bis zur Hüfte im Schlamm.'], ['Auf dem Kies außen herum', 1, 'Es dauert, aber der Kies trägt. Neben dir wackelt die grüne Fläche, wenn ein Frosch darauf springt.'], ['Erst mit einem langen Ast in das Grün stechen', 1, 'Der Ast geht ganz hinein und findet keinen Grund. Du nimmst den Kies.']] },
      { t: 'Der Pfad teilt sich. Links stehen die Binsen dicht und dunkelgrün. Rechts wächst kurzes, gelbes Gras, dazwischen Disteln.', w: [['Nach links durch die Binsen', 0, 'Drei Schritte, dann ist kein Boden mehr da. Der Schlamm reicht dir bis zum Bauch.'], ['Nach rechts durch das Gras', 1, 'Trocken und hart. Es sticht, aber es trägt.']] },
      { t: 'Unter deinen Füßen zittert es. Dann knurrt der Boden.', w: [['Schnell weiter, bevor es näher kommt', 0, 'Etwas Großes schiebt sich unter dir durch und wirft dich um. Du liegst im Schlamm und steckst fest.', 1], ['Stehen bleiben und nicht rühren', 1, 'Der Schlamm vor dir wölbt sich, zieht langsam vorbei und wird wieder glatt.'], ['Einen schweren Stein weit weg werfen', 1, 'Es platscht, weit links. Etwas Langes kriecht unter dem Schlamm dorthin. Du gehst ruhig weiter.']] },
      { t: 'Eine nasse Rinne versperrt den Weg. Jemand hat einmal ein Brett darübergelegt. Ein Ende ist schwarz, und Pilze wachsen darauf. Weiter oben wird die Rinne schmal, da liegt Kies.', w: [['Über das Brett', 0, 'In der Mitte bricht es einfach durch, ohne ein Geräusch. Du sitzt bis zur Brust in der Rinne.'], ['Weiter oben über den Kies', 1, 'Ein Umweg. Dafür bleiben deine Knie trocken.']] },
      { t: 'Fußspuren führen geradeaus durch den Schlamm, tief und noch frisch. Zurück führen keine.', w: [['Den Spuren nach, da ist schon jemand gegangen', 0, 'Nach zwölf Schritten hören die Spuren auf. Du merkst auch gleich, warum.'], ['Den Spuren nicht folgen und Kies suchen', 1, 'Nach einer Weile findest du einen Streifen Kies. Du drehst dich nicht nach den Spuren um.']] },
      { t: 'Nebel zieht auf. Nach ein paar Augenblicken siehst du deine eigenen Hände kaum noch.', w: [['Weiter geradeaus, die Richtung kennst du ja', 0, 'Du gehst geradeaus. Jedenfalls glaubst du das. Dann gibt der Boden nach.'], ['Dahin, wo die Frösche quaken', 0, 'Frösche quaken, wo Wasser ist. Das fällt dir ein, als du drinsteckst.'], ['Stehen bleiben, bis der Nebel weg ist', 1, 'Du wartest, bis dir kalt ist. Als der Nebel aufreißt, ist zwei Schritte vor dir nur noch Wasser.']] },
      { t: 'Der Boden gibt bei jedem Schritt ein Stück nach und federt zurück. Noch hält er.', w: [['Schnell hinüber, bevor er ganz nachgibt', 0, 'Beim dritten Schritt hält er nicht mehr.'], ['Genau in den eigenen Spuren zurück und woanders suchen', 1, 'Rückwärts, Fuß für Fuß. Ein Stück weiter rechts findest du festes Gras.']] },
    ],
    start(m) {
      const z = this.LAGEN.map((_, i) => i); for (let i = z.length - 1; i > 0; i--) { const j = Math.floor(m.wuerfel() * (i + 1)); [z[i], z[j]] = [z[j], z[i]]; }
      m.s.szene = null; m.s.spiel = { id: 'binsen', folge: z.slice(0, 3), runde: 0, steckt: 0, stecken: 0, vogel: !m.hol('binsen_weg') || m.wuerfel() < .5 ? 1 : 0 }; this.zeig(m, 'Du schiebst die ersten Halme zur Seite. Hinter dir schließen sie sich wieder.');
    },
    zeig(m, vor) {
      const p = m.s.spiel, davor = vor ? [{ text: vor }] : [];
      const raus = () => { m.s.spiel = null; m.geh('binsen_raus'); };
      if (p.steckt) {
        const frei = (kraft, min, t) => () => { m.wirke('zeit+' + min + '; kraft-' + kraft); p.steckt = 0; if (++p.stecken >= 2) return raus(); p.runde++; this.zeig(m, t); };
        return m.zeig([...davor, { text: 'Du steckst fest. Wenn du dich bewegst, schmatzt es, und du rutschst ein Stück tiefer.', zeichen: 1 }], [
          { text: 'Mit aller Kraft strampeln', tu: frei(20, 60, 'Du strampelst, bis du nicht mehr kannst, und sinkst dabei bis zur Brust. Nur weil deine Hand eine Wurzel findet, kommst du überhaupt heraus.') },
          { text: 'Zurücklehnen und die Beine langsam bewegen', tu: frei(5, 25, 'Du legst dich fast auf den Rücken. Langsam läuft Wasser zwischen deine Beine und den Schlamm. Erst kommt das eine frei, dann das andere.') },
          { text: 'Einen Fuß nach dem anderen mit einem Ruck herausziehen', tu: frei(14, 45, 'Für jeden Fuß, den du herausziehst, sinkt der andere tiefer. Es dauert ewig.') }]);
      }
      if (p.runde >= p.folge.length) {
        if (!p.vogel) { m.s.spiel = null; return m.geh('binsen_mitte'); }
        if (p.vogel === 2) return m.zeig([{ text: p.satz }], [{ text: 'Binsen schneiden', tu: () => { m.s.spiel = null; m.geh('binsen_mitte'); } }]);
        const ende = (e, t) => () => { m.wirke(e); p.vogel = 2; p.satz = t; this.zeig(m); };
        return m.zeig([...davor, { text: 'Endlich fester Boden und dicke Binsen. Zwanzig Schritte weiter steht ein Vogel, so groß wie du, und sieht dich an. Sein Schnabel ist so lang wie dein Arm. Er rührt sich nicht.', zeichen: 1 }], [
          { text: 'Schnell bücken und die Binsen schneiden', tu: ende('leben-14; vogel_kennt; wissen:klapper', 'Du bückst dich. Ein Schatten, ein Schlag, und dein Rücken brennt. Du fährst schreiend hoch, und der Vogel weicht zurück. Er klappert mit dem Schnabel.') },
          { text: 'Aufrecht bleiben, die Arme heben und langsam auf ihn zugehen', tu: ende('vogel_kennt; wissen:klapper', 'Der Vogel klappert. Dann geht er einen Schritt zurück und noch einen. Als du nur noch zehn Schritte weg bist, fliegt er auf.') },
          { text: 'Dich klein machen und warten, bis er weg ist', tu: ende('leben-14; zeit+15; vogel_kennt; wissen:klapper', 'Du hockst dich hin. Darauf hat er gewartet. Der Schnabel trifft dich an der Schulter. Erst als du aufspringst, lässt er von dir ab.') }]);
      }
      const l = this.LAGEN[p.folge[p.runde]];
      m.zeig([...davor, { text: l.t, zeichen: 1 }], [...l.w.map(([text, gut, folge, biss]) => ({ text, tu: () => { m.wirke('zeit+15'); if (gut) p.runde++; else { p.steckt = 1; if (biss) m.wirke('leben-8'); } this.zeig(m, folge); } })), { text: 'Umkehren', tu: p.stecken ? raus : () => { m.s.spiel = null; m.geh('binsen_um'); } }]);
    },
  },
  // Reuse herausziehen: Fang je nach Stelle, Köder und Tageszeit. Mit etwas Glück.
  reuse: {
    start(m) {
      const v = m.s.v, w = (a, b) => a + Math.floor(m.wuerfel() * (b - a + 1)), o = v.reuse_ort, k = v.reuse_was, n = v.reuse_nacht; let weiss = 0, schleie = 0, aal = 0;
      if (o === 1) { if (k === 3) schleie = w(1, 3); else if (k === 1) { weiss = w(1, 2); schleie = w(0, 1); } else schleie = w(0, 1); }
      else if (o === 2) { if (k === 2) { aal = n ? w(1, 2) : w(0, 1); weiss = 1; } else if (k === 3) { schleie = w(0, 1); aal = n ? w(0, 1) : 0; } else weiss = w(0, 1); }
      else { if (k === 1) weiss = w(3, 5); else weiss = w(0, 1); }
      let teil = 0; if (!v['i.reuse'] && weiss + schleie + aal > 1) { teil = 1; if (weiss) weiss--; else if (schleie) schleie--; else aal--; }
      m.wirke('nebenaus:reuse; fang_teil=' + teil + '; fang_weiss=' + weiss + '; fang_schleie=' + schleie + '; fang_aal=' + aal + '; i.weissfisch+' + weiss + '; i.schleie+' + schleie + '; i.aal+' + aal + '; fische+' + (weiss + schleie + aal));
      m.geh('reuse_fang');
    }, zeig(m) { m.geh('@'); },
  },
  binsenkauf: { start(m) { m.wirke('geld+' + 2 * (m.s.v['i.binsen'] || 0)); m.geh('wenna_binsen'); }, zeig(m) { m.geh('@'); } },
  fisch: {
    start(m) { const v = m.s.v, n = k => v['i.' + k] || 0, geld = n('weissfisch') * DINGE.weissfisch.wert + n('schleie') * DINGE.schleie.wert + n('aal') * DINGE.aal.wert; m.wirke('i.weissfisch=0; i.schleie=0; i.aal=0; fische=0; geld+' + geld); m.geh('bolle_fisch'); }, zeig(m) { m.geh('@'); },
  },
  // Die eigene Haut: Der Spieler entscheidet am Schnitt, wann sie weiterdarf. Tamme sagt nichts dazu.
  haut: {
    start(m) { m.s.szene = null; m.s.spiel = { id: 'haut', schnitt: 0 }; this.zeig(m); },
    zeig(m) {
      const v = m.s.v, p = m.s.spiel, q = m.nebenAnteil('haut'), st = v.haut_stufe || 1, grube = ['', 'ersten, hellen', 'mittleren', 'letzten, fast schwarzen'][st];
      const kante = q < .35 ? 'Die Kante ist nur ganz außen braun. Dazwischen ist alles weiß.' : q < .7 ? 'Außen braun, innen weiß. Der weiße Streifen ist so dick wie ein Daumennagel.' : q < 1 ? 'Fast ganz braun. Genau in der Mitte läuft noch ein dünner heller Strich.' : 'Die Kante ist braun, von einer Seite bis zur anderen.';
      const weg = () => { m.s.spiel = null; m.geh('tamme'); };
      const weiter = () => { const roh = (v.haut_roh || 0) + Math.round((1 - q) * 100); m.s.spiel = null; m.wirke('haut_roh=' + roh);
        if (st >= 3) return m.geh(roh > 25 ? 'eigen_roh' : 'eigen_gut'); m.wirke('haut_stufe=' + (st + 1) + '; neben:haut'); m.geh('@gerberei'); };
      const t = [{ text: 'Deine Ziegenhaut liegt in der ' + grube + ' Grube. Du ziehst sie am Stock heraus. Außen ist sie braun und glitschig.' }];
      if (p.schnitt) t.push({ text: kante, zeichen: 1 });
      m.zeig(t, [...(p.schnitt ? [] : [{ text: 'Ein winziges Eck abschneiden und die Kante ansehen', tu: () => { p.schnitt = 1; this.zeig(m); } }]),
        { text: st < 3 ? 'Eine Grube weiterlegen, in die stärkere Brühe' : 'Herausnehmen und Tamme zeigen', tu: weiter }, { text: 'Zurück in dieselbe Grube legen und warten', tu: weg }]);
    },
  },
  feuer: {
    start(m) { m.s.szene = null; m.s.spiel = { id: 'feuer', hitze: 5, glut: 0, runde: 0, gut: 0, wind: 1 + Math.floor(Math.random() * 3), kalt: 4 + Math.floor(Math.random() * 2) }; this.zeig(m, 'Halte das Feuer die ganze Nacht in der Mitte: nicht zu stark, nicht zu schwach.'); },
    zeig(m, vor) {
      const p = m.s.spiel, h = p.hitze, wind = p.wind ?? 2, kalt = p.kalt ?? 4;
      const bild = h <= 1 ? 'Das Feuer ist fast aus.' : h <= 3 ? 'Das Feuer ist zu schwach. Es glüht nur noch.' :
        h <= 6 ? 'Das Feuer ist genau richtig: niedrige, ruhige Flammen.' : h <= 8 ? 'Das Feuer ist zu stark. Hohe, helle Flammen.' : 'Das Feuer ist viel zu stark. Die Seife kocht gleich über.';
      const glut = p.glut > 1 ? ' Ein Teil der Buche ist noch nicht durchgebrannt. Der hält das Feuer noch eine Weile.' : '';
      const ev = p.runde === wind ? ' Wind kommt auf und facht das Feuer an.' : p.runde === kalt ? ' Es wird kälter, das Feuer verliert schneller Hitze.' : '';
      const tat = (a, f) => () => {
        if (a === 'buche') { p.hitze += 1; p.glut += 2; } else if (a === 'fichte') { p.hitze += 4; } else if (a === 'asche') { p.hitze -= 2; p.glut = Math.max(0, p.glut - 1); }
        if (p.glut > 0) { p.hitze += 1; p.glut--; }
        p.hitze += (a === 'fichte' ? -1 : -2) + (p.runde === wind ? 2 : p.runde === kalt ? -1 : 0);
        p.hitze = Math.max(0, Math.min(10, p.hitze)); if (p.hitze >= 4 && p.hitze <= 6) p.gut++;
        p.runde++;
        if (p.runde >= 7) { const g = p.gut; m.s.spiel = null; m.wirke('heute_feuer'); return m.geh(g >= 6 ? 'feuer_gut' : g >= 3 ? 'feuer_mittel' : 'feuer_schlecht'); }
        this.zeig(m, f);
      };
      m.zeig([...(vor ? [{ text: vor }] : []), { text: bild + glut + ev, zeichen: 1 }], [
        { text: 'Buche nachlegen', tu: tat('buche', 'Du hast Buche nachgelegt. Sie braucht etwas, bis sie richtig brennt.') },
        { text: 'Fichte nachlegen', tu: tat('fichte', 'Du hast Fichte nachgelegt. Sie brennt sofort hell und sprüht Funken.') },
        { text: 'Asche über die Glut ziehen', tu: tat('asche', 'Du hast Asche über das Feuer gezogen. Es wird schwächer.') },
        { text: 'Nichts tun', tu: tat('nichts', 'Du lässt das Feuer in Ruhe. Es brennt ein Stück herunter.') },
      ], { feuer: h, nacht: ['Abend', 'Später Abend', 'Mitternacht', 'Nach Mitternacht', 'Tiefe Nacht', 'Vor dem Morgen', 'Erstes Licht'][p.runde] });
    },
  },
};
