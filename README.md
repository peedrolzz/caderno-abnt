# Caderno ABNT

Site de treino de citação e referência no padrão ABNT. Você escreve a resposta, o site confere item por item e explica a regra por trás de cada erro.

Fiz para a minha namorada usar enquanto estudava o conteúdo descritivo da faculdade. Ela precisava praticar mais do que decorar, e o caderno acabou servindo para qualquer pessoa que esteja apanhando de ABNT.

![Tela inicial do Caderno ABNT](docs/preview.png)

## O que tem

- 84 exercícios de citação, referência e teoria.
- Exercícios de escrever, múltipla escolha, ordenar blocos, completar pontuação e achar erros.
- Prova rápida com 10 questões e cronômetro de 8 minutos.
- Guia de consulta com 24 cartões.
- Progresso salvo no navegador, com reinício, exportação e importação em JSON.
- Tema claro e escuro.

## Como usar

Abra o `index.html` no navegador. Não precisa de instalação, servidor ou internet.

Se preferir rodar com servidor local:

```bash
python -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## O que a correção verifica

Cada exercício de escrita tem uma estrutura esperada. O site compara a sua resposta com essa estrutura e aponta:

1. elemento que faltou;
2. elemento fora de ordem;
3. pontuação errada entre um elemento e outro;
4. aspas, parênteses ou ponto final faltando;
5. regras específicas, como `et al.` para mais de três autores e reticências no autor desconhecido;
6. título sem negrito, que aparece como aviso e não como erro.

No fim aparecem a resposta modelo e uma explicação curta da regra.

## Feito com IA

O código, os textos e os exercícios foram feitos com apoio de IA. Revisei o conteúdo com base na NBR 10520:2002 e na NBR 6023:2018, mas o site é material de estudo. Sempre vale conferir a norma ou as regras da sua instituição.

## Testes

```bash
node test/test.js
node test/variantes.js
```

O primeiro valida todos os modelos de escrita. O segundo testa respostas alternativas, tanto as que devem passar quanto as que devem falhar.

## Estrutura

```
index.html
css/styles.css
js/
  data-guia.js
  data-cit.js
  data-ref.js
  data-quiz.js
  data-treino.js
  data-extra.js
  data.js
  engine.js
  app.js
test/
  test.js
  variantes.js
  browser-test.html
  persist.html
  preview.html
```

Se encontrar algum erro de ABNT ou quiser sugerir um exercício, abre uma issue.
