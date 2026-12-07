/* Hjälpfunktioner för frågetyper.
   Vanlig fråga (flerval, ett rätt):  [fråga, RÄTT, fel1, fel2, fel3, förklaring, (valfri text/tabell ovanför frågan)]
   Välj alla rätta:                    QM(fråga, [rätta...], [felaktiga...], förklaring, (text))
   Matchning:                          QP(fråga, [[vänster, höger], ...], förklaring, (text)) */
window.QUIZDATA = window.QUIZDATA || {};
window.QM = function (q, ok, no, expl, ctx) { return { t: 'multi', q: q, ok: ok, no: no, expl: expl, ctx: ctx || '' }; };
window.QP = function (q, pairs, expl, ctx) { return { t: 'match', q: q, pairs: pairs, expl: expl, ctx: ctx || '' }; };
