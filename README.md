# 📅 Validador de Datas

Um script em JavaScript (Node.js) que valida se uma data informada pelo usuário é válida, verificando dia, mês e ano com diferentes regras de negócio.

---

## 📋 Como funciona

O script recebe dia, mês e ano como argumentos e aplica uma série de validações em ordem:

| Validação | Condição | Mensagem |
|---|---|---|
| Valores positivos | Qualquer campo ≤ 0 | Data inválida, informe uma data maior que zero |
| Dia válido | Dia > 31 | O dia deve ser entre 1 e 31 |
| Mês válido | Mês > 12 | O mês deve ser entre 1 e 12 |
| Ano válido | Ano > 2026 | O ano deve ser entre 1 e 2026 |
| Meses com 30 dias | Abril, Junho, Setembro ou Novembro com dia > 30 | O dia deve ser entre 1 e 30 |
| Fevereiro | Fevereiro com dia > 28 | O dia deve ser entre 1 e 28 |
| ✅ Data válida | Todas as condições passaram | Exibe a data formatada |

---

## 🚀 Como usar

**Pré-requisito:** ter o [Node.js](https://nodejs.org/) instalado.

```bash
node data.js <dia> <mes> <ano>
```

**Exemplos:**

```bash
node data.js 7 5 2026
# → Data válida: Dia: 7 Mês: 5 Ano: 2026

node data.js 31 4 2024
# → Data inválida: o dia deve ser um valor entre 1 e 30.

node data.js 30 2 2020
# → Data inválida: o dia deve ser um valor entre 1 e 28.

node data.js 0 5 2020
# → Data inválida, informe uma data correta maior do que zero!
```

---

## 🛠️ Tecnologias

- JavaScript (Node.js)
- `process.argv` para leitura de argumentos do terminal
- `parseInt()` para conversão de tipo
- Estruturas condicionais `if / else if` encadeadas

---

## 💡 Aprendizados

Este projeto pratica:
- Validação de dados com múltiplas regras encadeadas
- Tratamento de casos especiais (meses com 30 dias, fevereiro)
- Uso do operador lógico `||` e `&&` para combinar condições
