// Logica de calculo (mesma regra das planilhas):
// media por bimestre 7,0 | soma minima 14,0 | Prova Final: nota necessaria = 10 - media
const MEDIA_MIN_SOMA = 14;

function r2(x) { return Math.round((x + Number.EPSILON) * 100) / 100; }

function calcular(d) {
  const ausente1 = d.prova1 === null || d.total1 === null;
  const ausente2 = d.prova2 === null || d.total2 === null;
  const out = {
    disciplina: d.disciplina, turma: d.turma,
    bim1: ausente1 ? null : r2(d.total1),
    bim2: ausente2 ? null : r2(d.total2),
    ausente1, ausente2,
    soma: null, media: null, situacao: null, final: null
  };
  if (!ausente1 && !ausente2) {
    out.soma = r2(out.bim1 + out.bim2);
    out.media = r2(out.soma / 2);
    if (out.soma >= MEDIA_MIN_SOMA) out.situacao = 'Aprovado';
    else { out.situacao = 'Prova Final'; out.final = r2(10 - out.media); }
  }
  return out;
}

function fmt(n) { return n === null ? '' : n.toFixed(2).replace(/\.?0+$/, '').replace('.', ',') || '0'; }

if (typeof module !== 'undefined') module.exports = { calcular, fmt };
