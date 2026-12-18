/**
 * Contato e regras de EXEMPLO. Troque pelos dados reais antes de vender.
 * O domínio .example é reservado: não pertence a ninguém e não recebe mensagens.
 */
export const support = {
  email: "ajuda@floopstore.example",
  reply: "Resposta em até 4 horas úteis",
  hours: "Segunda a sexta, das 9h às 18h",
};

export const topics = ["Tênis", "Tamanho", "Entrega", "Pagamento", "Troca"] as const;
export type Topic = (typeof topics)[number];

type Question = {
  topic: Topic;
  question: string;
  answer: string;
  list?: string[];
  link?: { href: string; label: string };
  /** Mostra a tabela de medidas */
  sizes?: boolean;
};

/** Comprimento aproximado do pé, em centímetros, para cada número. */
export const footLengths: [size: number, length: string][] = [
  [37, "24"],
  [38, "25"],
  [39, "26"],
  [40, "26,5"],
  [41, "27,5"],
  [42, "28"],
  [43, "29"],
];

export const questions: Question[] = [
  {
    topic: "Tênis",
    question: "Os tênis são originais?",
    answer: "Sim, todos. Cada par chega como saiu da fábrica, e você recebe:",
    list: [
      "a caixa da marca, com a etiqueta do modelo",
      "as etiquetas internas do par",
      "a nota fiscal no seu nome",
    ],
  },
  {
    topic: "Tênis",
    question: "O tênis é igual ao que vejo em 3D?",
    answer:
      "A forma e os detalhes são os do modelo. A cor pode variar um pouco, porque depende da sua tela e da luz do lugar.",
    link: { href: "/#dunk", label: "Ver as cores do Dunk" },
  },
  {
    topic: "Tênis",
    question: "Como limpo o tênis sem estragar?",
    answer: "Três cuidados resolvem quase tudo:",
    list: [
      "pano úmido e sabão neutro, sem máquina de lavar",
      "cadarço e palmilha lavados à parte",
      "secagem na sombra, com papel dentro para manter a forma",
    ],
  },
  {
    topic: "Tamanho",
    question: "Como escolho o número?",
    answer:
      "Encoste o calcanhar na parede, meça até a ponta do dedo maior e compare com a tabela. Entre dois números, fique com o maior.",
    sizes: true,
  },
  {
    topic: "Tamanho",
    question: "Todo modelo veste igual?",
    answer:
      "Quase. Dunk e Air Force 1 costumam seguir o seu número de sempre. Pegasus e Presto abraçam mais o pé, então prefira o maior se o seu for largo.",
  },
  {
    topic: "Entrega",
    question: "Quanto custa o frete?",
    answer:
      "Nada em pedidos a partir de R$ 900. Abaixo disso, o valor depende do CEP e aparece antes de pagar.",
  },
  {
    topic: "Entrega",
    question: "Em quanto tempo chega?",
    answer: "O pedido sai em 1 dia útil. Depois, o prazo depende da região:",
    list: [
      "capitais do Sul e do Sudeste: 2 a 4 dias úteis",
      "outras capitais: 4 a 7 dias úteis",
      "interior: 5 a 10 dias úteis",
    ],
  },
  {
    topic: "Entrega",
    question: "Como acompanho o pedido?",
    answer:
      "O código de rastreio vai para o seu e-mail assim que o par sai daqui. Ele funciona no site da transportadora.",
  },
  {
    topic: "Pagamento",
    question: "Quais são as formas de pagamento?",
    answer: "Você escolhe na hora de fechar o pedido:",
    list: [
      "Pix, com 5% de desconto e confirmação na hora",
      "cartão de crédito, em até 10 vezes sem juros",
      "boleto, que leva até 2 dias úteis para cair",
    ],
  },
  {
    topic: "Pagamento",
    question: "Posso cancelar depois de pagar?",
    answer:
      "Pode, sem custo, enquanto o par não saiu para entrega. O dinheiro volta pelo mesmo meio que você usou.",
  },
  {
    topic: "Troca",
    question: "E se não servir?",
    answer: "Você tem 30 dias para trocar, e a primeira troca é grátis. O par precisa estar:",
    list: ["sem uso na rua", "na caixa original", "com as etiquetas e a nota fiscal"],
  },
  {
    topic: "Troca",
    question: "Me arrependi. Posso devolver?",
    answer:
      "Sim. Em compras pela internet, você tem 7 dias depois de receber para desistir, sem explicar o motivo. O valor volta inteiro, com o frete.",
  },
  {
    topic: "Troca",
    question: "O tênis veio com defeito. E agora?",
    answer:
      "Mande uma foto do defeito e o número do pedido. A garantia é de 90 dias, e buscamos o par na sua casa sem custo.",
  },
];
