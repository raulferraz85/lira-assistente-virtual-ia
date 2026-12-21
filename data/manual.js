const manual = [
  ["horario", "Funcionamento", "De segunda a sexta, a biblioteca abre das 8h às 19h. Aos sábados, das 9h às 13h. Fecha aos domingos e feriados.",
   "horário|quando abre|que horas fecha|funcionamento|sábado|domingo|feriados|aberta|sexta|segunda|terça|quarta|quinta|fim de semana"],
  ["cadastro", "Cadastro", "O cadastro é gratuito. Leve um documento com foto e um comprovante de residência ao balcão. Menores de 16 anos precisam ir com um responsável.",
   "cadastro|cadastrar|inscrição|carteirinha|documentos necessários|quais documentos preciso levar|fazer cartão|menor de idade|primeira vez|associar"],
  ["emprestimo", "Empréstimos", "Com a carteirinha, você pode levar até 3 livros por 14 dias corridos. Apresente os livros e a carteirinha no balcão e confira a data no recibo.",
   "empréstimo|quantos livros|pegar emprestado|levar para casa|até quando posso ficar|quantos dias posso ficar|prazo de devolução|limite de livros|pegar livros|por quanto tempo|prazo do empréstimo"],
  ["renovar", "Renovação", "Antes do vencimento, peça a renovação no balcão. Você pode renovar uma vez por mais 14 dias, desde que ninguém tenha reservado o livro. Confira a nova data no recibo.",
   "renovar|renovação|prorrogar|estender o prazo|mais tempo|prolongar|renovo|renovações|adiar a devolução"],
  ["atraso", "Atrasos", "Se o prazo passou, devolva o livro no balcão. Não há multa em dinheiro, mas os empréstimos ficam suspensos por um dia para cada dia de atraso, até 7 dias. Livros vencidos não podem ser renovados.",
   "atraso|atrasei|atrasado|multa|venceu|vencido|perdi o prazo|passou da data|devolver depois do prazo|suspensão|atrasar"],
  ["reserva", "Reservas", "Se o livro estiver emprestado, entre na fila pelo balcão. Depois do aviso por e-mail, você tem 2 dias úteis para retirar o exemplar com a carteirinha.",
   "reservar|reserva|fila de espera|livro indisponível|prazo de retirada|livro já emprestado|reservado|prazo da reserva"],
  ["devolver", "Devolução", "Entregue o exemplar no balcão durante o funcionamento e guarde o comprovante. Outra pessoa pode devolver por você.",
   "devolver|devolução|entregar livro|outra pessoa|onde devolvo|devolvo"]
].map(([id, titulo, texto, termos], i) => ({id, titulo, texto, termos: termos.split("|"), secao: i + 1}));

if (typeof module !== "undefined") module.exports = manual;

