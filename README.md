# Plataforma de Notas UNINASSAU

Site onde o aluno digita a matrícula e vê, por disciplina: nota do 1º e 2º bimestre, soma, média, situação e, se for Prova Final, quanto precisa tirar (10 − média). Prova em branco aparece como **(nota ausente)**.

## Como funciona
Planilhas (Google Sheets) -> Apps Script (lê ao vivo, devolve só a linha da matrícula) -> site no GitHub Pages.
Mudou a nota na planilha, muda no site na próxima consulta.

## Regra de cálculo
Média 7,0 por bimestre. Soma mínima 14,0 para aprovação direta. Abaixo disso: Prova Final, nota necessária = 10 − média.

## Manutenção
- Edite as notas SOMENTE nas planilhas em Google Planilhas (Drive > UNINASSAU > NOTAS), não nos .xlsx.
- Novas turmas ou disciplinas: acrescente uma entrada em DISCIPLINAS no apps-script/Code.gs e publique uma nova versão (Implantar > Gerenciar implantações > editar > nova versão).
- A URL do Apps Script fica em index.html (API_URL).

## Segurança
Só a matrícula protege o acesso. O site nunca lista alunos, mas matrículas são sequenciais e adivinháveis. Para mais proteção, exigir também uma segunda informação.
