/**
 * Plataforma de Notas UNINASSAU - back-end (Google Apps Script)
 * Le as planilhas ao vivo e devolve SOMENTE a linha da matricula informada.
 * Nao existe rota que liste alunos.
 */
const DISCIPLINAS = [
  { nome: 'Obstetrícia Veterinária', turma: 'Noturno',
    spreadsheetId: '1l9GVlgpqSHkRzuLRVGmx98ITqGB_R7Lbrk6WpZZ-YEs', aba: 'Notas',
    linhaInicial: 4, colMatricula: 3, colProva1: 5, colTotal1: 6, colProva2: 8, colTotal2: 9 },
  { nome: 'Fisiopatologia da Reprodução', turma: 'Manhã',
    spreadsheetId: '159ASII-h8tVaETOwq1BTxkC5mSGiLwIa4-BW9cdJdNE', aba: 'Notas',
    linhaInicial: 4, colMatricula: 3, colProva1: 6, colTotal1: 7, colProva2: 10, colTotal2: 11 },
  { nome: 'Fisiopatologia da Reprodução', turma: 'Noite',
    spreadsheetId: '1hnPxbnFpV0_0nwb7u3c8OAc7gXmvrcCxYBB4ERhUgOs', aba: 'Notas',
    linhaInicial: 4, colMatricula: 3, colProva1: 6, colTotal1: 7, colProva2: 10, colTotal2: 11 }
];

function num_(v) { return (typeof v === 'number' && isFinite(v)) ? v : null; }

function buscar_(d, matricula) {
  const sh = SpreadsheetApp.openById(d.spreadsheetId).getSheetByName(d.aba);
  if (!sh) return null;
  const ult = sh.getLastRow();
  if (ult < d.linhaInicial) return null;
  const maxCol = Math.max(d.colMatricula, d.colProva1, d.colTotal1, d.colProva2, d.colTotal2);
  const vals = sh.getRange(d.linhaInicial, 1, ult - d.linhaInicial + 1, maxCol).getValues();
  for (let i = 0; i < vals.length; i++) {
    const m = String(vals[i][d.colMatricula - 1]).replace(/\D/g, '');
    if (m && m === matricula) {
      const r = vals[i];
      return { disciplina: d.nome, turma: d.turma,
        prova1: num_(r[d.colProva1 - 1]), total1: num_(r[d.colTotal1 - 1]),
        prova2: num_(r[d.colProva2 - 1]), total2: num_(r[d.colTotal2 - 1]) };
    }
  }
  return null;
}

function doGet(e) {
  const matricula = String((e && e.parameter && e.parameter.matricula) || '').replace(/\D/g, '');
  let out;
  if (matricula.length < 5 || matricula.length > 15) {
    out = { ok: false, erro: 'Matrícula inválida.' };
  } else {
    const resultados = [];
    DISCIPLINAS.forEach(function (d) {
      try { const r = buscar_(d, matricula); if (r) resultados.push(r); } catch (err) {}
    });
    out = resultados.length ? { ok: true, resultados: resultados } : { ok: false, erro: 'Matrícula não encontrada.' };
  }
  return ContentService.createTextOutput(JSON.stringify(out)).setMimeType(ContentService.MimeType.JSON);
}
