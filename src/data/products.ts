export type Product = {
  id: string;
  brand: "Nike" | "Vans";
  name: string;
  /** Versão curta, usada no letreiro gigante */
  word: string;
  category: string;
  /** Nome da cor, nos modelos que têm mais de uma */
  color?: string;
  /** id do modelo original, nas cores que nasceram dele */
  base?: string;
  summary: string;
  description: string;
  /** Valor ilustrativo */
  price: number;
  /** Lugar no arco "Os favoritos da casa". Sem isso, fica só na Loja */
  favorite?: number;
  /** Arquivo .glb em /public/models, com o bico apontando para +X */
  model: string;
  /** Render estático usado no seletor e na sacola */
  image: string;
  /** Cor do ambiente inteiro */
  ground: string;
  /** Um capítulo de câmera para cada parte, na página do tênis */
  details: Record<"upper" | "inside" | "heel" | "sole", { title: string; text: string }>;
  /** Crédito exigido pela licença CC BY 4.0 */
  credit: { title: string; author: string; url: string };
};

const catalog: Product[] = [
  {
    id: "dunksb",
    brand: "Nike",
    name: "Nike SB Dunk Low",
    word: "SB Dunk",
    category: "Skate",
    summary: "Verde, marrom e grafismos coloridos",
    description: "Cadarço verde, costura laranja e um desenho diferente em cada lado.",
    price: 1299.9,
    favorite: 2,
    model: "/models/dunksb.glb",
    image: "/images/renders/dunksb.webp",
    ground: "#9dbb6d",
    details: {
      upper: {
        title: "Costura laranja",
        text: "Contorna a lateral, entre os grafismos do calcanhar e a biqueira de textura rachada.",
      },
      inside: {
        title: "Cano baixo",
        text: "A etiqueta Nike SB fica na língua, e o cadarço verde desce até a biqueira.",
      },
      heel: {
        title: "Nike no verde",
        text: "O nome vem na faixa do calcanhar, acima do grafismo que dá a volta no tênis.",
      },
      sole: {
        title: "Feita para girar",
        text: "Círculos na frente, ranhuras no calcanhar e o emblema verde no meio.",
      },
    },
    credit: {
      title: "Nike SB Photoscan",
      author: "3djon",
      url: "https://sketchfab.com/3d-models/nike-sb-photoscan-2ce1c205c1f94c7db2d1af072e8b75b4",
    },
  },
  {
    id: "jordan1",
    brand: "Nike",
    name: "Air Jordan 1 High",
    word: "Jordan",
    category: "Lifestyle",
    color: "Vinho e branco",
    summary: "Vinho, branco e preto",
    description: "Cano alto com jeito de tênis guardado desde 1985.",
    price: 1399.9,
    favorite: 3,
    model: "/models/jordan1.glb",
    image: "/images/renders/jordan1.webp",
    ground: "#e5695e",
    details: {
      upper: {
        title: "Swoosh preto",
        text: "Painéis vinho em volta do branco e a asa do Air Jordan no tornozelo.",
      },
      inside: { title: "Colarinho alto", text: "Forro preto e etiqueta vermelha na ponta da língua." },
      heel: {
        title: "Vinho até o alto",
        text: "O calcanhar fecha em vinho, sobre a entressola amarelada de tênis antigo.",
      },
      sole: { title: "Sola toda em vinho", text: "Um círculo sob a ponta do pé e ranhuras no calcanhar." },
    },
    credit: {
      title: "Air Jordan 1 1985",
      author: "gianpego",
      url: "https://sketchfab.com/3d-models/air-jordan-1-1985-2614cef9a3724ec5852144446fbb726f",
    },
  },
  {
    id: "presto",
    brand: "Nike",
    name: "Nike React Presto",
    word: "Presto",
    category: "Corrida",
    summary: "Preto e roxo com detalhes amarelos",
    description: "Cabedal que veste como meia e entressola com recortes rosa e verde-água.",
    price: 849.9,
    favorite: 4,
    model: "/models/presto.glb",
    image: "/images/renders/presto.webp",
    ground: "#f0c53c",
    details: {
      upper: { title: "Uma gaiola roxa", text: "A peça roxa segura o pé e guia o cadarço mesclado." },
      inside: { title: "Um polvo na palmilha", text: "O desenho roxo só aparece antes de calçar." },
      heel: {
        title: "Amarelo atrás",
        text: "Faixa amarela no calcanhar e uma alça clara para calçar rápido.",
      },
      sole: { title: "Recortes coloridos", text: "Preto na frente, verde-água atrás e rosa na lateral." },
    },
    credit: {
      title: "NIKE REACT PRESTO RUNNING SHOES",
      author: "FletchTech",
      url: "https://sketchfab.com/3d-models/nike-react-presto-running-shoes-c9b878b60d524413becd63dae298b027",
    },
  },
  {
    id: "lebron9",
    brand: "Nike",
    name: "LeBron 9 P.S. Elite",
    word: "LeBron",
    category: "Basquete",
    summary: "Cinza, rosa e verde-água",
    description: "Cano alto para quadra, com cadarço rosa e sola translúcida.",
    price: 1799.9,
    favorite: 5,
    model: "/models/lebron9.glb",
    image: "/images/renders/lebron9.webp",
    ground: "#54c1b5",
    details: {
      upper: { title: "Armadura cinza", text: "Painel lateral alto, swoosh branco e cadarço rosa." },
      inside: { title: "Forro rosa", text: "Colarinho acolchoado que abraça o tornozelo." },
      heel: { title: "Duas torres atrás", text: "As laterais sobem e deixam a alça no meio." },
      sole: { title: "Verde-água por baixo", text: "Placas escuras e verde-água entre bordas amareladas." },
    },
    credit: {
      title: "LeBron 9 P.S. Elite 'South Beach'",
      author: "isthatg",
      url: "https://sketchfab.com/3d-models/lebron-9-ps-elite-south-beach-71de3b1bf8574744b148f0941f32fbfe",
    },
  },
  {
    id: "airforce",
    brand: "Nike",
    name: "Nike Air Force 1",
    word: "Force 1",
    category: "Lifestyle",
    color: "Camuflado",
    summary: "Camuflado cinza com verde-limão",
    description: "O clássico de sola grossa, com palmilha verde-limão.",
    price: 899.9,
    favorite: 6,
    model: "/models/airforce.glb",
    image: "/images/renders/airforce.webp",
    ground: "#b3d743",
    details: {
      upper: {
        title: "Camuflado com raios",
        text: "Tons de cinza cortados por verde-limão, com swoosh escuro.",
      },
      inside: {
        title: "Verde-limão por dentro",
        text: "A cor da estampa continua na palmilha, com a marca Nike.",
      },
      heel: { title: "Calcanhar liso", text: "Um painel cinza-escuro equilibra a estampa." },
      sole: { title: "Círculos do Air Force", text: "Dois desenhos circulares, um sob cada apoio do pé." },
    },
    credit: {
      title: "Air Force",
      author: "matousekfoto",
      url: "https://sketchfab.com/3d-models/air-force-348c77822bff4de3b6df59839b2fd201",
    },
  },
  {
    id: "dunkverde",
    brand: "Nike",
    name: "Nike Dunk Low",
    word: "Dunk",
    category: "Lifestyle",
    color: "Verde-claro e laranja",
    summary: "Verde-claro, marrom e laranja",
    description: "Cano baixo com swoosh e cadarço laranja.",
    price: 999.9,
    favorite: 7,
    model: "/models/dunkverde.glb",
    image: "/images/renders/dunkverde.webp",
    ground: "#f2943a",
    details: {
      upper: { title: "Swoosh laranja", text: "Marrom perfurado na biqueira e verde-claro em volta." },
      inside: {
        title: "Cadarço que chama",
        text: "Laranja de ponta a ponta, com a etiqueta Nike na língua.",
      },
      heel: { title: "Nike em verde", text: "O nome vem em relevo sobre o painel laranja." },
      sole: { title: "Borracha caramelo", text: "Uma cor só, do calcanhar à ponta." },
    },
    credit: {
      title: "Nike Dunks (Game Ready / 2K PBR)",
      author: "Meerschaum Digital",
      url: "https://sketchfab.com/3d-models/nike-dunks-game-ready-2k-pbr-d88162d9ac244b0d9a3aaceaefe475fd",
    },
  },
  {
    id: "pegasustrail",
    brand: "Nike",
    name: "Nike Pegasus Trail",
    word: "Trail",
    category: "Trilha",
    summary: "Azul-ardósia, laranja e vermelho",
    description: "Feito para terra e chuva, com sola vermelha cheia de garras.",
    price: 1099.9,
    favorite: 9,
    model: "/models/pegasustrail.glb",
    image: "/images/renders/pegasustrail.webp",
    ground: "#8dabc8",
    details: {
      upper: { title: "Swoosh gigante", text: "O swoosh escuro atravessa a lateral azul-ardósia." },
      inside: { title: "Laranja por dentro", text: "Colarinho laranja e cadarço preto pontilhado." },
      heel: { title: "Alça verde", text: "Fácil de puxar, com o nome do modelo impresso." },
      sole: { title: "Garras vermelhas", text: "Travas em toda a sola, que sobem pela ponta." },
    },
    credit: {
      title: "Pegasus Trail",
      author: "matousekfoto",
      url: "https://sketchfab.com/3d-models/pegasus-trail-0938bb5f909f4070ae9281b3e37673f1",
    },
  },
  {
    id: "pegasus36",
    brand: "Nike",
    name: "Nike Air Zoom Pegasus 36",
    word: "Pegasus",
    category: "Corrida",
    summary: "Cinza mescla com sola coral",
    description: "Malha leve para o treino de todo dia.",
    price: 799.9,
    model: "/models/pegasus36.glb",
    image: "/images/renders/pegasus36.webp",
    ground: "#f09a80",
    details: {
      upper: { title: "Malha mescla", text: "Fios claros e escuros em um cabedal só, com swoosh preto." },
      inside: { title: "Tom sobre tom", text: "O cadarço cinza some na malha, preso por laçadas pretas." },
      heel: { title: "Colarinho aberto atrás", text: "A borda curva para fora e se afasta do tendão." },
      sole: {
        title: "Sola coral",
        text: "Travas pequenas na frente, trilhos na lateral e um swoosh no meio.",
      },
    },
    credit: {
      title: "Nike Air Zoom Pegasus 36",
      author: "quaz30",
      url: "https://sketchfab.com/3d-models/nike-air-zoom-pegasus-36-00fd99e778c244c3bd3b65f99dad7cb2",
    },
  },
  {
    id: "airmax95",
    brand: "Nike",
    name: "Nike Air Max 95",
    word: "Max 95",
    category: "Lifestyle",
    color: "Estampa animal",
    summary: "Estampa animal com cadarço vermelho",
    description: "Camadas de estampas diferentes sobre as bolhas de ar aparentes.",
    price: 1499.9,
    favorite: 10,
    model: "/models/airmax95.glb",
    image: "/images/renders/airmax95.webp",
    ground: "#dbb67c",
    details: {
      upper: { title: "Estampas em camadas", text: "Onça, zebra e pelo malhado empilhados na lateral." },
      inside: { title: "Cadarço vermelho", text: "Contrasta com a língua preta e o forro caramelo." },
      heel: { title: "Ar à vista", text: "A bolha verde aparece no calcanhar, abaixo do logo." },
      sole: { title: "Janela verde", text: "A câmara de ar também aparece no meio da sola preta." },
    },
    credit: {
      title: "Nike Air Max 95 Animal",
      author: "arnelubbers",
      url: "https://sketchfab.com/3d-models/nike-air-max-95-animal-638fc15fedce42c2ac85f1feed724eb0",
    },
  },
  {
    id: "oldskool",
    brand: "Vans",
    name: "Vans Old Skool",
    word: "Old Skool",
    category: "Skate",
    color: "Azul e marinho",
    summary: "Azul e marinho com faixa branca",
    description: "Lona azul, camurça marinho e a faixa que todo mundo reconhece.",
    price: 499.9,
    favorite: 8,
    model: "/models/oldskool.glb",
    image: "/images/renders/oldskool.webp",
    ground: "#f2b54a",
    details: {
      upper: {
        title: "A faixa lateral",
        text: "Branca, ela cruza a lona azul até a biqueira de camurça marinho.",
      },
      inside: { title: "Cano baixo", text: "Colarinho acolchoado em azul e cadarço branco até o topo." },
      heel: {
        title: "Selo vermelho",
        text: "A etiqueta da Vans fica na borracha branca, atrás do calcanhar.",
      },
      sole: {
        title: "Sola waffle",
        text: "Losangos e círculos de borracha marrom, para firmar o pé na prancha.",
      },
    },
    credit: {
      title: "Unused Blue Vans Shoe",
      author: "Lassi Kaukonen",
      url: "https://sketchfab.com/3d-models/unused-blue-vans-shoe-96baa4684df7415ba8ba87d39bd1c2ee",
    },
  },
  {
    id: "slipon",
    brand: "Vans",
    name: "Vans Slip-On",
    word: "Slip-On",
    category: "Lifestyle",
    summary: "Xadrez preto e branco, sem cadarço",
    description: "É só calçar e sair. O xadrez cobre a frente e volta no calcanhar.",
    price: 449.9,
    model: "/models/slipon.glb",
    image: "/images/renders/slipon.webp",
    ground: "#e2685c",
    details: {
      upper: { title: "Xadrez na frente", text: "Quadrados pretos e creme, do peito do pé até a biqueira." },
      inside: { title: "Sem cadarço", text: "O elástico dos lados abre para o pé entrar e depois segura." },
      heel: { title: "Xadrez atrás", text: "O desenho volta no calcanhar, acima do selo vermelho da Vans." },
      sole: { title: "Borracha caramelo", text: "Desenho waffle raso, do calcanhar à ponta." },
    },
    credit: {
      title: "VANS",
      author: "PlatonDebik",
      url: "https://sketchfab.com/3d-models/vans-313d09bb6e114e2191ef31a7966c5a24",
    },
  },
];

type Colorway = Pick<
  Product,
  "id" | "favorite" | "summary" | "description" | "price" | "ground" | "details"
> & {
  color: string;
};

/** Outras cores do Dunk Low: a mesma forma 3D do modelo verde, com a pintura refeita. */
const dunkColors: Colorway[] = [
  {
    id: "dunkpreto",
    color: "Preto e branco",
    summary: "Branco com painéis pretos",
    description: "A combinação que vai com tudo, do swoosh à sola.",
    price: 899.9,
    ground: "#c9cdd2",
    details: {
      upper: {
        title: "Preto no branco",
        text: "Painéis e swoosh pretos sobre a base branca, sem terceira cor.",
      },
      inside: { title: "Forro preto", text: "Cadarço e colarinho pretos, com a língua branca no meio." },
      heel: { title: "Nike em branco", text: "O nome aparece claro sobre a aba preta do calcanhar." },
      sole: { title: "Sola preta", text: "Círculos na frente para girar, sob uma entressola branca." },
    },
  },
  {
    id: "dunkcinza",
    color: "Cinza e branco",
    summary: "Branco com painéis cinza-claros",
    description: "Dois tons claros e nada mais. Fácil de usar todo dia.",
    price: 899.9,
    ground: "#8fb4cf",
    details: {
      upper: { title: "Cinza bem claro", text: "Os painéis contornam a base branca quase sem contraste." },
      inside: { title: "Tudo em cinza", text: "Cadarço e forro seguem o tom dos painéis." },
      heel: { title: "Aba cinza", text: "O nome vem em branco, discreto, no alto do calcanhar." },
      sole: { title: "Sola no mesmo tom", text: "Cinza por baixo, com a entressola branca em volta." },
    },
  },
  {
    id: "dunkmarinho",
    color: "Marinho e branco",
    summary: "Branco com painéis azul-marinho",
    description: "Cores de uniforme de faculdade, com a sola combinando.",
    price: 899.9,
    ground: "#7fa3e0",
    details: {
      upper: { title: "Marinho e branco", text: "Painéis escuros na biqueira, no cadarço e no calcanhar." },
      inside: { title: "Forro marinho", text: "O azul entra pelo colarinho e vai até a palmilha." },
      heel: { title: "Aba marinho", text: "O nome Nike em branco, no alto do calcanhar." },
      sole: { title: "Azul por baixo", text: "Sola marinho, com ranhuras em círculo na frente." },
    },
  },
  {
    id: "dunkrosa",
    color: "Rosa e branco",
    summary: "Branco com painéis rosa",
    description: "Rosa do cadarço à sola, com a base branca para equilibrar.",
    price: 899.9,
    ground: "#f7c04a",
    details: {
      upper: { title: "Rosa em volta", text: "Biqueira, laterais e swoosh rosa sobre a base branca." },
      inside: { title: "Rosa por dentro", text: "Forro, palmilha e cadarço na mesma cor." },
      heel: { title: "Aba rosa", text: "O nome Nike em branco, no alto do calcanhar." },
      sole: { title: "Sola rosa", text: "A cor continua por baixo, depois da entressola branca." },
    },
  },
  {
    id: "dunktrigo",
    color: "Trigo",
    summary: "Trigo inteiro com sola caramelo",
    description: "Uma cor só, da biqueira ao calcanhar.",
    price: 999.9,
    ground: "#7f9c8a",
    details: {
      upper: { title: "Uma cor só", text: "Base, painéis e swoosh em trigo, separados só pela costura." },
      inside: { title: "Trigo por dentro", text: "Forro e cadarço seguem o tom de fora." },
      heel: { title: "Nike em marrom", text: "As letras do calcanhar são o único contraste." },
      sole: { title: "Sola caramelo", text: "Um tom mais escuro, sob a entressola em trigo." },
    },
  },
  {
    id: "dunkverdeamarelo",
    color: "Verde e amarelo",
    summary: "Branco e verde com swoosh amarelo",
    description: "Verde-escuro nos painéis e um swoosh que aparece de longe.",
    price: 949.9,
    ground: "#f08a5d",
    details: {
      upper: { title: "Swoosh amarelo", text: "Sobre a base branca, entre os painéis verdes." },
      inside: { title: "Cadarço branco", text: "Forro verde e logo amarelo na etiqueta da língua." },
      heel: { title: "Aba verde", text: "O nome Nike em branco, no alto do calcanhar." },
      sole: { title: "Sola verde", text: "Verde-escuro por baixo e entressola branca em volta." },
    },
  },
  {
    id: "dunkcaramelo",
    color: "Caramelo e branco",
    summary: "Branco com painéis caramelo",
    description: "Tom quente nos painéis e muito branco para respirar.",
    price: 899.9,
    ground: "#8ec7d6",
    details: {
      upper: {
        title: "Caramelo em volta",
        text: "Biqueira, laterais e swoosh no mesmo tom, sobre a base branca.",
      },
      inside: { title: "Cadarço branco", text: "O forro caramelo aparece logo atrás, no colarinho." },
      heel: { title: "Aba caramelo", text: "O nome Nike em branco, no alto do calcanhar." },
      sole: { title: "Sola caramelo", text: "A cor volta por baixo, depois da entressola branca." },
    },
  },
  {
    id: "dunkmilitar",
    color: "Verde-militar",
    summary: "Verde-militar inteiro",
    description: "Verde fechado do cadarço à sola, sem nenhum contraste.",
    price: 999.9,
    ground: "#e0a85c",
    details: {
      upper: { title: "Dois verdes", text: "A base é um pouco mais clara que os painéis e o swoosh." },
      inside: { title: "Verde por dentro", text: "Forro e cadarço acompanham os painéis." },
      heel: { title: "Nike em verde-claro", text: "As letras do calcanhar são o ponto mais claro do tênis." },
      sole: { title: "Sola no mesmo tom", text: "Até a entressola é verde, sem a faixa branca de sempre." },
    },
  },
  {
    id: "dunkprata",
    color: "Preto e prata",
    summary: "Preto com painéis prata",
    description: "O preto fica na base e a prata vai por cima.",
    price: 949.9,
    ground: "#b79be8",
    details: {
      upper: { title: "Prata por cima", text: "Painéis e swoosh claros sobre a base preta." },
      inside: { title: "Cadarço claro", text: "Ele corta a língua preta, com o forro prata em volta." },
      heel: { title: "Aba prata", text: "O nome Nike em preto, no alto do calcanhar." },
      sole: { title: "Sola preta", text: "Escura por baixo, com a entressola clara em volta." },
    },
  },
  {
    id: "dunkroyal",
    color: "Branco e azul",
    summary: "Branco com swoosh azul",
    description: "Quase todo branco, com o azul só onde chama atenção.",
    price: 949.9,
    ground: "#f5c9a8",
    details: {
      upper: { title: "Swoosh azul", text: "Ele fica sozinho sobre a base e os painéis brancos." },
      inside: { title: "Cadarço azul", text: "A mesma cor do swoosh, com o forro claro por dentro." },
      heel: { title: "Aba azul", text: "O nome Nike em branco, no alto do calcanhar." },
      sole: { title: "Sola azul", text: "O azul volta por baixo, depois da entressola branca." },
    },
  },
  {
    id: "dunkvinho",
    color: "Vinho e ferrugem",
    summary: "Ferrugem com painéis vinho",
    description: "Cores de outono, com o swoosh preto por cima.",
    price: 999.9,
    ground: "#d9c2a3",
    details: {
      upper: { title: "Vinho e ferrugem", text: "Painéis escuros sobre a base cor de ferrugem." },
      inside: { title: "Vinho por dentro", text: "Forro e cadarço seguem os painéis." },
      heel: { title: "Aba creme", text: "O nome Nike em vinho, no alto do calcanhar." },
      sole: { title: "Sola marrom", text: "Marrom por baixo, com a entressola creme em volta." },
    },
  },
];

/** Outras cores do Air Jordan 1, com a pintura refeita sobre a mesma forma 3D. */
const jordanColors: Colorway[] = [
  {
    id: "jordanvermelho",
    color: "Preto e vermelho",
    summary: "Vermelho com painéis pretos",
    description: "Preto por cima, vermelho por baixo. Forte sem precisar de mais nada.",
    price: 1499.9,
    ground: "#9fb7c4",
    details: {
      upper: {
        title: "Vermelho na base",
        text: "Painéis e swoosh pretos, com a asa do tornozelo em vermelho.",
      },
      inside: {
        title: "Forro preto",
        text: "Colarinho e cadarço escuros, com a etiqueta vermelha na língua.",
      },
      heel: { title: "Preto até o alto", text: "O calcanhar fecha em preto, sobre a entressola clara." },
      sole: { title: "Sola vermelha", text: "Um círculo sob a ponta do pé e ranhuras no calcanhar." },
    },
  },
  {
    id: "jordanroyal",
    color: "Azul-royal",
    summary: "Branco com painéis azuis",
    description: "O desenho de sempre, com azul no lugar do vinho.",
    price: 1399.9,
    ground: "#f3c35b",
    details: {
      upper: {
        title: "Azul em volta",
        text: "Painéis azuis contornam o couro branco, com o swoosh preto no meio.",
      },
      inside: { title: "Forro preto", text: "A etiqueta azul se destaca na ponta da língua." },
      heel: { title: "Azul até o alto", text: "O calcanhar é de uma cor só, do colarinho à entressola." },
      sole: { title: "Sola azul", text: "A mesma cor dos painéis, com um círculo sob a ponta do pé." },
    },
  },
  {
    id: "jordansombra",
    color: "Preto e cinza",
    summary: "Cinza com painéis pretos",
    description: "Dois tons discretos, para usar com qualquer roupa.",
    price: 1399.9,
    ground: "#d98c6a",
    details: {
      upper: { title: "Cinza na base", text: "Painéis e swoosh pretos, com a asa do tornozelo em cinza." },
      inside: { title: "Colarinho cinza", text: "O tom claro volta por dentro, atrás do cadarço preto." },
      heel: { title: "Preto no calcanhar", text: "O cinza só aparece de novo no colarinho." },
      sole: { title: "Sola cinza", text: "Mesmo tom da base, sob a entressola clara." },
    },
  },
  {
    id: "jordanverde",
    color: "Verde-pinho",
    summary: "Branco com painéis verde-escuros",
    description: "Verde fechado no lugar do vinho, com o branco bem claro.",
    price: 1399.9,
    ground: "#e6b8c8",
    details: {
      upper: {
        title: "Verde em volta",
        text: "Painéis verde-escuros contornam o couro branco e o swoosh preto.",
      },
      inside: { title: "Forro preto", text: "A etiqueta verde aparece na ponta da língua." },
      heel: { title: "Verde até o alto", text: "O calcanhar segue o tom dos painéis." },
      sole: { title: "Sola verde", text: "A cor continua por baixo, depois da entressola clara." },
    },
  },
  {
    id: "jordanceu",
    color: "Azul-claro",
    summary: "Branco com painéis azul-claros",
    description: "O mais leve da linha, sem nenhuma parte preta.",
    price: 1499.9,
    ground: "#f4a582",
    details: {
      upper: {
        title: "Azul e branco",
        text: "Painéis e swoosh na mesma cor, com a asa do tornozelo em branco.",
      },
      inside: { title: "Cadarço branco", text: "Forro e etiqueta seguem o azul dos painéis." },
      heel: { title: "Azul até o alto", text: "O calcanhar é todo claro, do colarinho à entressola." },
      sole: { title: "Sola azul-clara", text: "Um círculo sob a ponta do pé e ranhuras no calcanhar." },
    },
  },
];

const forceColors: Colorway[] = [
  {
    id: "airforcebranco",
    color: "Todo branco",
    summary: "Branco da sola ao cadarço",
    description: "O Air Force mais conhecido de todos, branco por inteiro.",
    price: 799.9,
    ground: "#6fa8d6",
    details: {
      upper: { title: "Couro liso", text: "Sem estampa, com furinhos no bico e o swoosh no mesmo branco." },
      inside: { title: "Claro por dentro", text: "Forro, língua e palmilha seguem a cor de fora." },
      heel: { title: "Calcanhar branco", text: "A costura marca o painel, sem mudar de cor." },
      sole: { title: "Sola branca", text: "Dois desenhos circulares, um sob cada apoio do pé." },
    },
  },
  {
    id: "airforcepreto",
    color: "Todo preto",
    summary: "Preto da sola ao cadarço",
    description: "Uma cor só, do cadarço à borracha. Vai com tudo.",
    price: 799.9,
    ground: "#e9a13b",
    details: {
      upper: { title: "Preto liso", text: "O swoosh aparece só pelo relevo, na mesma cor do couro." },
      inside: { title: "Forro preto", text: "A palmilha também é escura, com a marca Nike." },
      heel: { title: "Calcanhar preto", text: "O painel acompanha o resto, sem contraste." },
      sole: { title: "Sola preta", text: "Os círculos do Air Force continuam ali, em preto." },
    },
  },
  {
    id: "airforcetrigo",
    color: "Trigo",
    summary: "Caramelo com sola de borracha",
    description: "Tom de bota de trabalho no formato do Air Force.",
    price: 949.9,
    ground: "#8fb3a3",
    details: {
      upper: { title: "Caramelo por inteiro", text: "Couro, swoosh e cadarço no mesmo tom quente." },
      inside: { title: "Forro marrom", text: "Um tom mais fechado por dentro e na palmilha." },
      heel: { title: "Calcanhar caramelo", text: "Um pouco mais escuro do que a lateral." },
      sole: { title: "Borracha natural", text: "Marrom do contorno até os dois círculos da sola." },
    },
  },
  {
    id: "airforcevermelho",
    color: "Branco e vermelho",
    summary: "Branco com swoosh vermelho",
    description: "Base branca com vermelho no swoosh, no calcanhar e na palmilha.",
    price: 849.9,
    ground: "#f0b7a4",
    details: {
      upper: { title: "Swoosh vermelho", text: "A única cor da lateral, sobre couro branco liso." },
      inside: { title: "Palmilha vermelha", text: "Forro claro, com a cor do swoosh sob o pé." },
      heel: { title: "Vermelho atrás", text: "O painel do calcanhar repete a cor do swoosh." },
      sole: { title: "Sola branca", text: "Dois desenhos circulares, um sob cada apoio do pé." },
    },
  },
  {
    id: "airforceverde",
    color: "Verde e creme",
    summary: "Verde-escuro com swoosh creme",
    description: "Verde fechado no couro, com swoosh, cadarço e sola em creme.",
    price: 899.9,
    ground: "#e3c56c",
    details: {
      upper: { title: "Swoosh creme", text: "Contrasta com o verde-escuro e combina com o cadarço." },
      inside: { title: "Palmilha creme", text: "O forro continua verde, do colarinho à língua." },
      heel: { title: "Calcanhar verde", text: "Segue o tom do couro, sobre a sola clara." },
      sole: { title: "Sola creme", text: "Dois desenhos circulares, um sob cada apoio do pé." },
    },
  },
];

/** Outras cores do Air Max 95: as estampas viram faixas lisas, em degradê. */
const maxColors: Colorway[] = [
  {
    id: "airmax95limao",
    color: "Cinza e limão",
    summary: "Degradê de cinza com verde-limão",
    description: "Do grafite ao quase branco, com o limão nas bolhas e nos passadores.",
    price: 1399.9,
    ground: "#8f9fb3",
    details: {
      upper: {
        title: "Cinza em degradê",
        text: "Cada faixa da lateral é um tom mais clara do que a de baixo.",
      },
      inside: { title: "Passadores limão", text: "Seguram o cadarço claro, sobre a língua grafite." },
      heel: { title: "Ar em limão", text: "A bolha aparece acesa na entressola preta, abaixo do logo." },
      sole: { title: "Janela limão", text: "A câmara de ar também aparece no meio da sola preta." },
    },
  },
  {
    id: "airmax95preto",
    color: "Todo preto",
    summary: "Preto da sola ao cadarço",
    description: "Uma cor só. As faixas aparecem pelo relevo e pela costura.",
    price: 1299.9,
    ground: "#e0785a",
    details: {
      upper: { title: "Faixas no relevo", text: "As ondas da lateral continuam ali, sem mudar de cor." },
      inside: { title: "Preto por dentro", text: "Forro, língua e cadarço seguem a cor de fora." },
      heel: { title: "Ar fumê", text: "A bolha é cinza-escura, e o logo aparece em cinza." },
      sole: { title: "Sola preta", text: "A câmara de ar fumê aparece no meio da borracha." },
    },
  },
  {
    id: "airmax95azul",
    color: "Azul",
    summary: "Degradê de azul com sola clara",
    description: "Do marinho ao azul quase branco, sobre entressola branca.",
    price: 1349.9,
    ground: "#f0c274",
    details: {
      upper: { title: "Azul em degradê", text: "O marinho fica embaixo e clareia até o painel do cadarço." },
      inside: {
        title: "Forro marinho",
        text: "Cadarço branco e língua clara, com passadores escuros.",
      },
      heel: { title: "Ar azul", text: "Bolha azul na entressola branca, com o logo claro no marinho." },
      sole: { title: "Sola marinho", text: "A câmara de ar azul aparece no meio da borracha." },
    },
  },
  {
    id: "airmax95vermelho",
    color: "Preto e vermelho",
    summary: "Do preto ao vermelho, faixa por faixa",
    description: "Começa preto perto da sola e termina vermelho em volta do cadarço.",
    price: 1399.9,
    ground: "#b9c4cb",
    details: {
      upper: { title: "Vermelho em degradê", text: "Passa pelo vinho antes de chegar ao painel vermelho." },
      inside: { title: "Forro preto", text: "Cadarço e língua pretos, com passadores vermelhos." },
      heel: { title: "Ar vermelho", text: "A bolha acende a entressola preta, abaixo do logo branco." },
      sole: { title: "Sola vermelha", text: "A borracha e a câmara de ar seguem a cor do painel." },
    },
  },
  {
    id: "airmax95laranja",
    color: "Branco e laranja",
    summary: "Cinza-claro e branco com laranja",
    description: "Faixas claras com laranja nas bolhas, nos passadores e na sola.",
    price: 1349.9,
    ground: "#7fb8b4",
    details: {
      upper: { title: "Tons claros", text: "Do cinza ao branco, com a costura marcando cada faixa." },
      inside: { title: "Passadores laranja", text: "Seguram o cadarço branco, sobre língua e forro claros." },
      heel: { title: "Ar laranja", text: "A cor da bolha volta no logo do calcanhar." },
      sole: { title: "Sola laranja", text: "Borracha e câmara de ar na mesma cor." },
    },
  },
];

/** Outras cores do Old Skool: a mesma forma 3D do modelo azul, com a pintura refeita. */
const skoolColors: Colorway[] = [
  {
    id: "oldskoolpreto",
    color: "Preto e branco",
    summary: "Preto com faixa branca",
    description: "O clássico da Vans. Combina com tudo e nunca sai de cena.",
    price: 499.9,
    favorite: 1,
    ground: "#8cc0e0",
    details: {
      upper: {
        title: "A faixa branca",
        text: "Ela corta a lona preta, com a costura clara marcando cada painel.",
      },
      inside: { title: "Cano baixo", text: "Colarinho preto acolchoado e cadarço branco até o topo." },
      heel: {
        title: "Selo vermelho",
        text: "A única cor viva do tênis fica na borracha, atrás do calcanhar.",
      },
      sole: {
        title: "Sola caramelo",
        text: "Losangos e círculos de borracha, com a entressola branca em volta.",
      },
    },
  },
  {
    id: "oldskoolxadrez",
    color: "Xadrez",
    summary: "Xadrez preto e creme com cinza-claro",
    description: "O xadrez da Vans na lateral, com a camurça clara em volta.",
    price: 499.9,
    ground: "#7db59a",
    details: {
      upper: {
        title: "Xadrez na lona",
        text: "Quadrados pretos e creme, com a faixa branca passando por cima.",
      },
      inside: { title: "Língua creme", text: "O tom claro do xadrez volta na língua e no forro." },
      heel: {
        title: "Xadrez no alto",
        text: "O desenho dá a volta no colarinho, acima da camurça cinza-clara.",
      },
      sole: { title: "Sola caramelo", text: "Borracha clara com losangos e círculos, do calcanhar à ponta." },
    },
  },
  {
    id: "oldskoolbranco",
    color: "Todo branco",
    summary: "Branco da faixa à sola",
    description: "Sem contraste nenhum: quem desenha o tênis é a costura.",
    price: 499.9,
    ground: "#e58fa6",
    details: {
      upper: { title: "Branco no branco", text: "A faixa lateral aparece só pelo contorno." },
      inside: { title: "Claro por dentro", text: "Cadarço, língua e forro seguem a mesma cor." },
      heel: { title: "Selo discreto", text: "Até a etiqueta da Vans perde o vermelho e fica branca." },
      sole: { title: "Sola clara", text: "Losangos e círculos em um tom logo abaixo do branco." },
    },
  },
  {
    id: "oldskooltodopreto",
    color: "Todo preto",
    summary: "Preto da faixa à sola",
    description: "Tudo preto, até a borracha. Só o selo do calcanhar escapa.",
    price: 499.9,
    ground: "#b7a2e0",
    details: {
      upper: { title: "Preto no preto", text: "A faixa lateral muda só um pouco de tom." },
      inside: { title: "Cadarço preto", text: "Ele some na língua, com o forro escuro por dentro." },
      heel: { title: "Selo vermelho", text: "O único ponto de cor, sobre a borracha preta." },
      sole: { title: "Sola preta", text: "Os losangos e círculos de sempre, agora escuros." },
    },
  },
  {
    id: "oldskoolcinza",
    color: "Preto e cinza",
    summary: "Cinza com painéis pretos",
    description: "O cinza na lona deixa o clássico um pouco mais leve.",
    price: 499.9,
    ground: "#e98b5b",
    details: {
      upper: {
        title: "Lona cinza",
        text: "Entre a biqueira e o calcanhar pretos, com a faixa branca no meio.",
      },
      inside: { title: "Colarinho cinza", text: "Acolchoado, com forro escuro e cadarço branco." },
      heel: { title: "Calcanhar preto", text: "A camurça escura desce até o selo vermelho da Vans." },
      sole: { title: "Sola marrom", text: "Borracha escura, com a entressola branca em volta." },
    },
  },
];

/** Cada cor herda do modelo original a forma, o uso e o crédito. */
const repaint = (baseId: string, name: string, colors: Colorway[]): Product[] => {
  const { brand, word, category, credit } = catalog.find(({ id }) => id === baseId)!;
  return colors.map((item) => ({
    ...item,
    base: baseId,
    brand,
    name: `${name} ${item.color}`,
    word,
    category,
    model: `/models/${item.id}.glb`,
    image: `/images/renders/${item.id}.webp`,
    credit,
  }));
};
catalog.push(
  ...repaint("dunkverde", "Nike Dunk Low", dunkColors),
  ...repaint("jordan1", "Air Jordan 1 High", jordanColors),
  ...repaint("airforce", "Nike Air Force 1", forceColors),
  ...repaint("airmax95", "Nike Air Max 95", maxColors),
  ...repaint("oldskool", "Vans Old Skool", skoolColors),
);

export const favorites = catalog
  .filter((product) => product.favorite)
  .sort((a, b) => a.favorite! - b.favorite!);

/** Todos os tênis, com os favoritos primeiro: assim o índice é o mesmo no arco e na loja. */
export const products = [...favorites, ...catalog.filter((product) => !product.favorite)];

const modelOf = ({ id, base }: Product) => base ?? id;

export const sameModel = (a: Product, b: Product) => modelOf(a) === modelOf(b);

/** Todas as cores do modelo, com as favoritas da casa em primeiro. */
export const colorsOf = (product: Product) => products.filter((item) => sameModel(item, product));

/** O próximo modelo da loja, pulando as outras cores do atual. */
export function nextModel(product: Product) {
  const models = products.filter(({ base }) => !base);
  return models[(models.findIndex((item) => sameModel(item, product)) + 1) % models.length];
}

/** Cores do Dunk Low, com a que está no arco em primeiro. */
export const dunks = products.filter((product) => modelOf(product) === "dunkverde");

/** Marcas da loja, de A a Z. */
export const brands = [...new Set(products.map((product) => product.brand))].sort();

export const sizes = [37, 38, 39, 40, 41, 42, 43];

export const formatPrice = (value: number) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
