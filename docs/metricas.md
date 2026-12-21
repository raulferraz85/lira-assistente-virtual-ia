# Avaliação reproduzível

Execute `node --test tests/lira.test.js` na raiz com Node.js 22 ou superior. A [suíte](../tests/lira.test.js) usa apenas módulos nativos. Na execução com Node.js 24.16.0, passaram **25 de 25 testes**.

| Verificação | Critério | Resultado |
| --- | --- | --- |
| Seleção da seção | Identificador previsto igual ao esperado nas perguntas cobertas | 15/15 |
| Fidelidade ao manual | Número da seção e texto idênticos ao registro esperado | 15/15 |
| Perguntas sem cobertura ou ações indevidas | Recusa sem citar uma seção | 6/6 |
| Prazo ambíguo sem contexto | Pedido de esclarecimento | 1/1 |
| Integração simulada | Seleção válida, rejeição de saída inválida e recuperação de falha | 3/3 |

A fidelidade usa as mesmas 15 perguntas da primeira linha. A suíte contém 22 casos de conversa e 3 testes de integração simulada. Também foi verificado no navegador que o atalho de empréstimos seguido de “E o prazo?” mantém a referência à seção 3.

Durante o desenvolvimento, a pergunta sobre documentos ficou sem resposta. A inclusão de mais um exemplo de cadastro corrigiu o caso. Os exemplos de regressão incluem frases usadas no ajuste, portanto o resultado não estima a precisão com novos leitores. A comparação com o manual verifica a reprodução da regra cadastrada, sem validar a adequação dessa regra a uma biblioteca real.

O Ollama real não estava disponível nesta avaliação. Para avaliá-lo, repita as consultas com o modo opcional ativo, registre o modo exibido e confira a seção. Separe as respostas da busca local das decisões do modelo. Uma próxima rodada deve incluir perguntas inéditas de leitores, abreviações e pedidos com dois assuntos.
