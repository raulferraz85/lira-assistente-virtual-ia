# Como a Lira orienta o leitor

Uma pessoa que está fazendo a primeira carteira precisa saber quais documentos levar. Quem já retirou um livro pode precisar decidir entre renovar e devolver. A Lira orienta essas decisões em português direto, sem repreender quem perdeu o prazo. Sempre que encontra uma regra, apresenta a seção para conferência.

## De onde vêm as respostas

O [manual fictício](../data/manual.js) foi escrito para este exercício. Cada registro contém um identificador, um título, o texto aprovado e exemplos de consulta separados por barras verticais. A posição no arquivo define o número da seção. Para alterar uma regra, edite seu texto e revise os testes e o pitch. Para ampliar o vocabulário, inclua exemplos e teste também possíveis confusões com as outras seções.

## Caminho de uma pergunta

1. O navegador normaliza acentos e pontuação. Casos especiais, como atraso explícito, têm prioridade sobre a busca. A pergunta curta sobre prazo usa o assunto da última resposta com fonte.
2. A busca transforma palavras em conjuntos de três caracteres consecutivos. Fragmentos raros entre os exemplos recebem maior peso. A similaridade de cosseno com o exemplo mais próximo define a pontuação de cada seção.
3. Somente seções com pontuação a partir de 0,36 podem seguir para o modelo opcional. Na busca local, a melhor precisa atingir 0,48. Se a diferença para a segunda for inferior a 0,07, a Lira pede esclarecimento. Os limites são heurísticos.
4. O modelo recebe apenas a pergunta e as seções candidatas no serviço local. A aplicação exibe o texto cadastrado para um identificador válido. Em caso de erro de conexão ou tempo excedido, repete a busca sem o modelo.
5. O navegador mostra o histórico em memória. Nova conversa limpa as mensagens e o contexto. A aplicação não grava histórico em banco ou armazenamento local.

## Limites

Não envie dados pessoais. Há filtros básicos, sem garantia de anonimização. A Lira não conhece a data de vencimento de uma pessoa, o estoque ou alterações excepcionais de horário. Uma palavra parecida pode levar à seção errada, e perguntas com vários assuntos podem receber resposta parcial. Para um caso específico, consulte o balcão.
