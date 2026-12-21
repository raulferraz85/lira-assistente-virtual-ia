# Lira | Guia da Biblioteca Ipê

**“Meu livro venceu. Ainda posso renovar?”** A Lira identifica o atraso, explica o que fazer e mostra a seção do regulamento que sustenta a orientação.

Protótipo em português para o [Lab BIA do Futuro da DIO](https://github.com/digitalinnovationone/dio-lab-bia-do-futuro). A biblioteca e suas regras são fictícias. A aplicação não realiza empréstimos nem acessa cadastros.

## Teste em um minuto

1. Baixe e extraia o projeto. Abra [index.html](index.html) em um navegador moderno.
2. Clique em **Quantos livros posso levar?** e depois escreva **E o prazo?**. A Lira retoma o empréstimo e cita a seção 3.
3. Selecione **Nova conversa** e repita **E o prazo?**. Agora a Lira pede o assunto.
4. Tente **Tem Dom Casmurro?**. A base não informa a disponibilidade de títulos.

O modo padrão funciona offline, sem chave de API ou instalação. Ele usa um classificador por vizinho mais próximo com trigramas e pesos IDF. As respostas vêm do manual. Abra **Manual da biblioteca** para conferir as sete seções.

## Usar um modelo de linguagem local

Você precisa do Ollama em execução no computador e do Python 3 para servir a página por HTTP. Na pasta do projeto, execute os comandos abaixo. O primeiro baixa o modelo e requer internet.

```sh
ollama pull qwen2.5:1.5b
python -m http.server 8765 --bind 127.0.0.1
```

Abra [a página local](http://127.0.0.1:8765), marque **Usar Ollama local** e pergunte **Abre no sábado?**. Veja a indicação abaixo da resposta. **Ollama + manual** confirma que o modelo selecionou a seção. Se o serviço falhar, a busca local assume a consulta. Algumas situações seguem regras fixas mesmo com o modelo ativado.

## Os seis passos do desafio

| Etapa | Onde conferir |
| --- | --- |
| 1. Público, objetivo e comportamento | [Documentação da Lira](docs/agente.md) |
| 2. Base de conhecimento | [Manual e exemplos](data/manual.js) |
| 3. Instruções para a IA | [Prompt e situações limite](docs/prompts.md) |
| 4. Aplicação | [Interface](index.html), [conversa](src/chat.js) e [classificação](src/lira.js) |
| 5. Avaliação | [Resultados e reprodução](docs/metricas.md) |
| 6. Pitch | [Vídeo de 3 minutos, sem áudio](docs/pitch.mp4) e [roteiro](docs/pitch.md) |

Para executar a avaliação com Node.js 22 ou superior, use `node --test tests/lira.test.js`. Não há dependências externas para os testes.
