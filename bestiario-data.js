window.BESTIARY_DATA = {
  rules: {
    title: "Como Ler e Rodar as Fichas",
    items: [
      { label: "Camadas de ameaça", text: "Cada um dos sete arcos tem três camadas: Cria (pessoas consumidas), Arauto (tenente com nome e mecânica própria) e Pecado (chefe do arco, com um vaso humano dentro). Os Tormentos são criaturas menores e recorrentes em qualquer distrito." },
      { label: "Rolagem de ataque", text: "Expressões como 3d20+10 significam rolar 3 dados de 20 lados, ficar com o maior resultado e somar 10." },
      { label: "Resistência Profana (RP)", text: "Reduz todo dano recebido que não seja de origem Consagrada." },
      { label: "Sanidade", text: "Custo ao ver a forma verdadeira pela primeira vez na cena (DT de Vontade e perda em sucesso/falha). Ex.: DT 15 (1/1d6)." },
      { label: "Resistência da criatura", text: "Quando um Rito ou efeito exigir teste de Vontade, Fortitude ou Reflexos da criatura, use o bônus de ataque dela como modificador, salvo indicação em contrário." },
      { label: "Imortalidade dos Pecados", text: "Pecados não morrem com dano comum. Ao chegar a 0 de Vida, caem enfraquecidos e aguardam o Exorcismo Maior. Se ninguém concluir o rito em até 3 rodadas, levantam-se com metade da Vida máxima." },
      { label: "Escala de grupo", text: "Para mesas com menos ou mais de 4 jogadores, ajuste a Vida de Arautos e Pecados em ±25% por jogador de diferença (ex.: 3 jogadores = -25%; 5 jogadores = +25%)." }
    ],
    scaleTable: [
      { arco: "Arco 1: Gula", cria: "25 / 11 / 3", arauto: "70 / 15 / 5", pecado: "140 / 14 / 10", fraqueza: "Sal grosso (dano Consagrado total)" },
      { arco: "Arco 2: Luxúria", cria: "30 / 13 / 3", arauto: "90 / 17 / 6", pecado: "180 / 16 / 10", fraqueza: "Luz de Círio, câmera ou espelho benzido" },
      { arco: "Arco 3: Ira", cria: "35 / 13 / 3", arauto: "110 / 16 / 7", pecado: "230 / 15 / 10", fraqueza: "Água benta (2x dano), nomes e paz" },
      { arco: "Arco 4: Inveja", cria: "40 / 15 / 4", arauto: "120 / 18 / 7", pecado: "270 / 17 / 10", fraqueza: "Verdade, espelho e fogo (na Calúnia)" },
      { arco: "Arco 5: Preguiça", cria: "50 / 8 / 5", arauto: "140 / 16 / 8", pecado: "300 / 14 / 10", fraqueza: "Sinos, apitos e barulhos altos" },
      { arco: "Arco 6: Avareza", cria: "45 / 15 / 5", arauto: "160 / 18 / 8", pecado: "340 / 18 / 10", fraqueza: "Prata consagrada e generosidade" },
      { arco: "Arco 7: Soberba", cria: "55 / 15 / 6", arauto: "180 / 19 / 9", pecado: "400 / 18 / 12", fraqueza: "Humildade (atacar ajoelhado)" }
    ]
  },

  epilogues: [
    {
      num: "1",
      title: "Os Novos Sete",
      condition: "Rito de Sucessão completo ou aceito pelo grupo.",
      effect: "Cada personagem fica com Ressonância 5 em 1 ou 2 pecados e assume um lugar na contenção da cidade."
    },
    {
      num: "2",
      title: "A Cerca Cai",
      condition: "A pedra fundamental é destruída (dinamite ou 3 sucessos de Corpo + Atletismo DT 25).",
      effect: "A barreira se rompe e a cidade mergulha no silêncio definitivo da Tristeza."
    },
    {
      num: "3",
      title: "O Oitavo Vaso (Secreto)",
      condition: "Os 4 de mãos dadas juntam 4 Lembranças e dizem em voz alta o que perderam.",
      effect: "A Sanidade máxima cai pela metade, mas nunca chega a 0 enquanto os quatro viverem juntos."
    },
    {
      num: "4",
      title: "A Queda",
      condition: "Um personagem com Ressonância 5 se junta ao Reitor Ambrose Kell.",
      effect: "O traidor se torna um Pecado completo e assume a Vigília de São Cipriano."
    }
  ],

  categories: [
    { key: "todos", label: "Todos (28)", color: "#d4af37" },
    { key: "tormento", label: "Tormentos (4)", color: "#8f6bc2" },
    { key: "gula", label: "Arco 1 · Gula", color: "#c9a227" },
    { key: "luxuria", label: "Arco 2 · Luxúria", color: "#b83b4d" },
    { key: "ira", label: "Arco 3 · Ira", color: "#d96b27" },
    { key: "inveja", label: "Arco 4 · Inveja", color: "#3f9c64" },
    { key: "preguica", label: "Arco 5 · Preguiça", color: "#88919a" },
    { key: "avareza", label: "Arco 6 · Avareza", color: "#d4af37" },
    { key: "soberba", label: "Arco 7 · Soberba", color: "#8c6bc9" },
    { key: "humano", label: "Vigília / Humanos (2)", color: "#c05050" },
    { key: "cosmico", label: "O Oitavo (1)", color: "#5e7a99" }
  ],

  creatures: [
    // ==================== TORMENTOS ====================
    {
      id: "sanguessuga",
      name: "Sanguessuga",
      category: "tormento",
      arcLabel: "Tormentos",
      tier: "Tormento",
      tierKey: "tormento",
      color: "#8f6bc2",
      scalable: false,
      vessel: "",
      period: "Recorrente — qualquer distrito",
      hp: 8,
      def: 12,
      rp: 2,
      move: "6 m",
      sanity: "DT 10 (0/1d3)",
      resistanceBonus: 3,
      arcWeakness: "Gente comum não vê Tormentos, mas sente. Para exorcistas, são lembrete constante de que a cidade está doente.",
      description: "Uma coisa mole e cinzenta, do tamanho de um gato, presa nas costas de alguém. Suga a vontade da pessoa e a deixa sempre querendo mais de alguma coisa.",
      attacks: [
        { name: "Ventosa", dice: 2, bonus: 3, dmg: "1d4", note: "O alvo perde 1 de Fôlego." }
      ],
      abilities: [],
      weaknesses: [
        { name: "Sal", text: "Se tocar sal, morre na hora." }
      ],
      quotes: [
        "Sussurro úmido: \"Mais um. Só mais um.\""
      ]
    },
    {
      id: "sussurrador",
      name: "Sussurrador",
      category: "tormento",
      arcLabel: "Tormentos",
      tier: "Tormento",
      tierKey: "tormento",
      color: "#8f6bc2",
      scalable: false,
      vessel: "",
      period: "Recorrente — qualquer distrito",
      hp: 6,
      def: 14,
      rp: 2,
      move: "Pula até 3 m",
      sanity: "DT 10 (0/1d4)",
      resistanceBonus: 0,
      arcWeakness: "Pequeno e agarrado ao ombro de alguém, falando no ouvido do hospedeiro o dia inteiro.",
      description: "Uma boca sem rosto que cresce no ombro de alguém e fala no ouvido dele o dia inteiro.",
      attacks: [
        { name: "Sussurro", dice: 0, bonus: 0, dmg: "—", note: "Alvo a até 9 m faz Vontade DT 12 ou fica Apavorado por 1 rodada." }
      ],
      abilities: [
        { name: "Especial", text: "O hospedeiro tem desvantagem em Vontade." }
      ],
      weaknesses: [],
      quotes: [
        "\"Eles riem de você quando você sai da sala.\""
      ]
    },
    {
      id: "mascara",
      name: "Máscara",
      category: "tormento",
      arcLabel: "Tormentos",
      tier: "Tormento",
      tierKey: "tormento",
      color: "#8f6bc2",
      scalable: false,
      vessel: "",
      period: "Recorrente — qualquer distrito",
      hp: 10,
      def: 13,
      rp: 2,
      move: "No hospedeiro",
      sanity: "DT 10 (0/1d3)",
      resistanceBonus: 0,
      arcWeakness: "Fina como papel, colada por cima do rosto verdadeiro.",
      description: "Um rosto falso, fino como papel, colado por cima do rosto de verdade. Faz a pessoa mentir sem esforço. Quando é arrancado, descasca como pele queimada de sol.",
      attacks: [],
      abilities: [
        { name: "Especial", text: "O hospedeiro ganha +10 em Enganação. Intuição não funciona contra ele." }
      ],
      weaknesses: [
        { name: "Expulsão Menor", text: "A Expulsão Menor arranca a Máscara sem teste." }
      ],
      quotes: [
        "\"Sorria.\""
      ]
    },
    {
      id: "enxame-de-maos",
      name: "Enxame de Mãos",
      category: "tormento",
      arcLabel: "Tormentos",
      tier: "Tormento",
      tierKey: "tormento",
      color: "#8f6bc2",
      scalable: false,
      vessel: "",
      period: "Teatros, metrô e estádios",
      hp: 15,
      def: 10,
      rp: 0,
      move: "12 m",
      sanity: "DT 12 (0/1d4)",
      resistanceBonus: 0,
      arcWeakness: "Corre por baixo das multidões.",
      description: "Centenas de mãozinhas de criança que correm por baixo das multidões, nos teatros, nas estações de metrô e nos estádios.",
      attacks: [
        { name: "Ataque", dice: 0, bonus: 0, dmg: "1d6", note: "Todos os adjacentes sofrem 1d6 de dano automaticamente (sem rolagem de acerto)." }
      ],
      abilities: [
        { name: "Especial", text: "Recebe dano dobrado de ataques em área." }
      ],
      weaknesses: [],
      quotes: [
        "Não fala — faz um barulho de aplausos baixinhos."
      ]
    },

    // ==================== ARCO 1: GULA ====================
    {
      id: "os-bebados",
      name: "Os Bêbados",
      category: "gula",
      arcLabel: "Arco 1 — Gula",
      tier: "Cria da Gula",
      tierKey: "cria",
      color: "#c9a227",
      scalable: false,
      vessel: "",
      period: "Março de 1929",
      hp: 25,
      def: 11,
      rp: 3,
      move: "9 m",
      sanity: "DT 15 (1/1d6)",
      resistanceBonus: 4,
      arcWeakness: "Sal: Cartuchos de sal grosso causam dano total (e não metade) e o sal conta como dano Consagrado contra todas as criaturas da Gula, ignorando a RP.",
      description: "Frequentadores de bares clandestinos que não conseguem parar de beber, nem depois de mortos. Pele amarelada, lábios rachados e barriga inchada como um barril.",
      attacks: [
        { name: "Soco", dice: 2, bonus: 4, dmg: "1d6+3", note: "Ataque corpo a corpo." },
        { name: "Vômito de gim", dice: 0, bonus: 0, dmg: "—", note: "Cone de 3 m; Fortitude DT 13 ou fica Lento por 1 rodada." }
      ],
      abilities: [
        { name: "Insaciável", text: "Beber qualquer coisa (ação de movimento) cura 1d6 de Vida." }
      ],
      weaknesses: [
        { name: "Sal grosso", text: "Causa dano total e conta como Consagrado (ignora RP)." }
      ],
      quotes: [
        "\"Uma rodada pra mesa! A última! Juro que é a última!\""
      ]
    },
    {
      id: "o-renaturador",
      name: "O Renaturador",
      category: "gula",
      arcLabel: "Arco 1 — Gula",
      tier: "Arauto da Gula",
      tierKey: "arauto",
      color: "#c9a227",
      scalable: true,
      vessel: "",
      period: "Março de 1929",
      hp: 70,
      def: 15,
      rp: 5,
      move: "9 m",
      sanity: "DT 18 (1/1d6)",
      resistanceBonus: 8,
      arcWeakness: "Sal: Cartuchos de sal grosso causam dano total (e não metade) e o sal conta como dano Consagrado contra todas as criaturas da Gula, ignorando a RP.",
      description: "Um químico de jaleco manchado, olhos de vidro e dedos azuis. Rouba álcool industrial envenenado pelo governo, \"renatura\" a bebida e a adoça com algo vivo. Quem bebe vira Bêbado.",
      attacks: [
        { name: "Seringa", dice: 3, bonus: 8, dmg: "1d6+3", note: "Veneno: Fortitude DT 15 ou 1d6/rodada por 3 rodadas." },
        { name: "Frasco arremessado", dice: 0, bonus: 0, dmg: "2d6", note: "Dano ácido num raio de 3 m." }
      ],
      abilities: [
        { name: "Banquete dos Mortos (1x/cena)", text: "Todos os Bêbados a até 9 m recuperam 2d6 de Vida." },
        { name: "Fuga", text: "Com metade da Vida, quebra um frasco de fumaça e tenta fugir pelos túneis." }
      ],
      weaknesses: [
        { name: "Sal grosso", text: "Causa dano total e conta como Consagrado (ignora RP)." }
      ],
      quotes: [
        "\"O governo envenena. Eu curo. Eu devolvo o gosto. Ninguém nunca reclamou do gosto.\""
      ]
    },
    {
      id: "a-mesa-posta",
      name: "A Mesa Posta",
      category: "gula",
      arcLabel: "Arco 1 — Gula",
      tier: "Pecado da Gula",
      tierKey: "pecado",
      color: "#c9a227",
      scalable: true,
      vessel: "Teodoro Grimaldi",
      period: "Março de 1929 — Porão de um bar do Bowery",
      hp: 140,
      def: 14,
      rp: 10,
      move: "0 m (fixa)",
      sanity: "DT 25 (1d6/2d6)",
      resistanceBonus: 10,
      arcWeakness: "Sal: Cartuchos de sal grosso causam dano total (e não metade) e o sal conta como dano Consagrado contra todas as criaturas da Gula, ignorando a RP.",
      description: "Num porão embaixo de um bar do Bowery, uma massa enorme de carne está sentada diante de um banquete que nunca termina. Tubos de borracha descem do teto, ligados às torneiras do bar, e enchem sua boca sem parar.",
      attacks: [
        { name: "Tubo (Alcance 9 m)", dice: 3, bonus: 10, dmg: "2d6+5", note: "Deixa Agarrado." },
        { name: "Engolir", dice: 0, bonus: 0, dmg: "3d6", note: "No início do turno da Mesa, cada alvo Agarrado sofre 3d6 de dano e fica Lento." }
      ],
      abilities: [
        { name: "Fome do Lugar", text: "Todos a até 9 m fazem Vontade DT 15 no início do turno ou gastam a ação comendo do banquete (perdem 1d6 de Sanidade ao perceber o que comeram)." },
        { name: "Os Quatro Tubos", text: "Cada tubo tem Vida 15 e Defesa 12. Cada tubo cortado reduz o dano da Mesa em 2 e o alcance em 2 m." },
        { name: "Covil (Iniciativa 20)", text: "1d2 Bêbados descem a escada." }
      ],
      weaknesses: [
        { name: "Sal grosso", text: "Causa dano total e conta como Consagrado (ignora RP)." },
        { name: "Cortar os tubos", text: "Reduz dano (-2/tubo) e alcance (-2 m/tubo)." }
      ],
      quotes: [
        "Pecado: \"Senta. Senta. Tem pra todo mundo. Sempre tem.\"",
        "Enfraquecido: \"Água... só água. Faz trinta e sete anos que eu não sinto sede de verdade.\""
      ],
      trackers: [
        { id: "tubo1", label: "Tubo 1", max: 15, def: 12 },
        { id: "tubo2", label: "Tubo 2", max: 15, def: 12 },
        { id: "tubo3", label: "Tubo 3", max: 15, def: 12 },
        { id: "tubo4", label: "Tubo 4", max: 15, def: 12 }
      ]
    },

    // ==================== ARCO 2: LUXÚRIA ====================
    {
      id: "os-obcecados",
      name: "Os Obcecados",
      category: "luxuria",
      arcLabel: "Arco 2 — Luxúria",
      tier: "Cria da Luxúria",
      tierKey: "cria",
      color: "#b83b4d",
      scalable: false,
      vessel: "",
      period: "Maio de 1929",
      hp: 30,
      def: 13,
      rp: 3,
      move: "9 m",
      sanity: "DT 15 (1/1d6)",
      resistanceBonus: 6,
      arcWeakness: "Ser visto como é: A Luz de Círio, a câmera de fole e um espelho benzido revelam a verdade das criaturas da Luxúria e as atrapalham.",
      description: "Fãs que viraram cascas. Vestem a mesma roupa do dia em que viram o espetáculo pela primeira vez, agora suja e larga, porque emagreceram até o osso. Sorriem o tempo todo.",
      attacks: [
        { name: "Abraço", dice: 2, bonus: 6, dmg: "1d6+2", note: "Deixa Agarrado." }
      ],
      abilities: [
        { name: "Adoração", text: "Quem estiver Agarrado perde 1 de Sanidade por rodada." },
        { name: "Plateia", text: "Com 3 ou mais juntos, aplaudem — Ritos conjurados perto deles têm desvantagem." }
      ],
      weaknesses: [
        { name: "Luz de Círio", text: "Dentro da Luz de Círio, ficam Atordoados por 1 rodada." }
      ],
      quotes: [
        "\"Você viu ela? Você viu como ela olhou pra mim?\""
      ]
    },
    {
      id: "o-desejado",
      name: "O Desejado",
      category: "luxuria",
      arcLabel: "Arco 2 — Luxúria",
      tier: "Arauto da Luxúria",
      tierKey: "arauto",
      color: "#b83b4d",
      scalable: true,
      vessel: "",
      period: "Maio de 1929",
      hp: 90,
      def: 17,
      rp: 6,
      move: "18 m (sem reações)",
      sanity: "DT 20 (1d3/1d8)",
      resistanceBonus: 9,
      arcWeakness: "Ser visto como é: A Luz de Círio, a câmera de fole e um espelho benzido revelam a verdade das criaturas da Luxúria e as atrapalham.",
      description: "Um dançarino de terno branco cujo rosto muda conforme quem olha. Cada pessoa vê nele quem mais deseja. Ninguém lembra do rosto dele depois.",
      attacks: [
        { name: "Beijo", dice: 3, bonus: 9, dmg: "2d8", note: "O alvo perde 1d4 de Sanidade." }
      ],
      abilities: [
        { name: "Rosto Querido", text: "Para atacá-lo, é preciso passar em Vontade DT 18 (falha perde a ação)." }
      ],
      weaknesses: [
        { name: "Câmera ou espelho benzido", text: "Fotografado com câmera de fole ou visto num espelho benzido, perde o Rosto Querido e a RP até o fim da cena." }
      ],
      quotes: [
        "\"Você me quer assim? Ou assim? Eu posso ser qualquer um. Menos eu.\""
      ]
    },
    {
      id: "a-plateia",
      name: "A Plateia",
      category: "luxuria",
      arcLabel: "Arco 2 — Luxúria",
      tier: "Pecado da Luxúria",
      tierKey: "pecado",
      color: "#b83b4d",
      scalable: true,
      vessel: "Madeleine Fournier",
      period: "Maio de 1929 — Teatro",
      hp: 180,
      def: 16,
      rp: 10,
      move: "12 m (palco/camarotes)",
      sanity: "DT 25 (1d6/2d6)",
      resistanceBonus: 12,
      arcWeakness: "Ser visto como é: A Luz de Círio, a câmera de fole e um espelho benzido revelam a verdade das criaturas da Luxúria e as atrapalham.",
      description: "O teatro inteiro é o Pecado. As cortinas vermelhas se juntam numa mulher gigantesca, de vestido de veludo e sem rosto, e mil binóculos de ópera se viram ao mesmo tempo para os personagens.",
      attacks: [
        { name: "Fio de cortina (Alcance 6 m)", dice: 4, bonus: 12, dmg: "2d8+6", note: "Ataque com alcance de 6 m." },
        { name: "Holofote", dice: 0, bonus: 0, dmg: "—", note: "Um alvo faz Vontade DT 20 ou fica Fascinado (não age, só olha; repete o teste todo turno)." }
      ],
      abilities: [
        { name: "O Que Você Mais Quer (1x/personagem)", text: "Mostra o desejo secreto da Sessão 0. Custa 1d4/1d10 de Sanidade; falha deixa Fascinado." },
        { name: "Bis", text: "Na primeira vez que cai a 0 PV, retorna com 30 PV — exceto se desligarem as luzes na cabine de luz (Ciências ou Crime DT 18)." }
      ],
      weaknesses: [
        { name: "Visão DT 25", text: "Sucesso em Visão DT 25 mostra Madeleine lá dentro, dando vantagem contra a Plateia por 1 rodada." }
      ],
      quotes: [
        "Pecado: \"Aplaudam. Aplaudam. Se pararem, eu sumo.\"",
        "Enfraquecida: \"Me dá um espelho, menino. Eu quero ver se ainda tô aqui.\""
      ]
    },

    // ==================== ARCO 3: IRA ====================
    {
      id: "os-homicidas",
      name: "Os Homicidas",
      category: "ira",
      arcLabel: "Arco 3 — Ira",
      tier: "Cria da Ira",
      tierKey: "cria",
      color: "#d96b27",
      scalable: false,
      vessel: "",
      period: "Julho de 1929 — Hell's Kitchen",
      hp: 35,
      def: 13,
      rp: 3,
      move: "9 m",
      sanity: "DT 15 (1/1d6)",
      resistanceBonus: 7,
      arcWeakness: "Água benta e calma: Água benta causa dano dobrado em todas as criaturas da Ira. Elas também enfraquecem diante de quem se recusa a lutar.",
      description: "Gente comum de Hell's Kitchen (estivadores, açougueiros e veteranos) que mata em transe e acorda sem lembrar de nada. Os olhos ficam brancos de fuligem.",
      attacks: [
        { name: "Faca", dice: 2, bonus: 7, dmg: "1d8+3", note: "Ataque corpo a corpo." },
        { name: "Revólver", dice: 2, bonus: 6, dmg: "2d6", note: "Ataque à distância." }
      ],
      abilities: [
        { name: "Sem Dor", text: "Ignoram Atordoado e Caído." }
      ],
      weaknesses: [
        { name: "Ouvir o próprio nome", text: "Persuasão DT 15 acorda o Homicida, que larga a arma e chora." },
        { name: "Água benta", text: "Causa dano dobrado." }
      ],
      quotes: [
        "\"Ele olhou torto. Ele olhou torto pra mim.\""
      ]
    },
    {
      id: "a-vinganca",
      name: "A Vingança",
      category: "ira",
      arcLabel: "Arco 3 — Ira",
      tier: "Arauto da Ira",
      tierKey: "arauto",
      color: "#d96b27",
      scalable: true,
      vessel: "",
      period: "Julho de 1929 — Hell's Kitchen",
      hp: 110,
      def: 16,
      rp: 7,
      move: "9 m",
      sanity: "DT 20 (1d3/1d8)",
      resistanceBonus: 11,
      arcWeakness: "Água benta e calma: Água benta causa dano dobrado em todas as criaturas da Ira. Elas também enfraquecem diante de quem se recusa a lutar.",
      description: "Um soldado de 1918 com máscara de gás, sobretudo coberto de lama e baioneta calada. A farda muda de nome a cada noite: é sempre a de alguém que morreu sem justiça.",
      attacks: [
        { name: "Baioneta", dice: 3, bonus: 11, dmg: "2d8+5", note: "Ataque corpo a corpo." },
        { name: "Fuzil (Longo)", dice: 3, bonus: 10, dmg: "2d10", note: "Alcance longo." },
        { name: "Gás (1x/cena)", dice: 0, bonus: 0, dmg: "2d6", note: "Nuvem de 9 m de raio; Fortitude DT 17 ou 2d6 de dano e Cego por 1 rodada." }
      ],
      abilities: [
        { name: "Contas a Acertar", text: "+2 de dano acumulativo contra quem o feriu no turno anterior." }
      ],
      weaknesses: [
        { name: "Patrick 'Paddy' Shea", text: "Dizer em voz alta \"Patrick 'Paddy' Shea\" remove sua RP até o fim da cena." },
        { name: "Água benta", text: "Causa dano dobrado." }
      ],
      quotes: [
        "\"Tinha um nome. Alguém tinha que lembrar. Ninguém lembrou.\""
      ]
    },
    {
      id: "o-front",
      name: "O Front",
      category: "ira",
      arcLabel: "Arco 3 — Ira",
      tier: "Pecado da Ira",
      tierKey: "pecado",
      color: "#d96b27",
      scalable: true,
      vessel: "Michael \"Mick\" Donnelly",
      period: "Julho de 1929 — Hell's Kitchen",
      hp: 230,
      def: 15,
      rp: 10,
      move: "9 m (ignora ter. difícil)",
      sanity: "DT 25 (1d6/2d6)",
      resistanceBonus: 14,
      arcWeakness: "Água benta e calma: Água benta causa dano dobrado em todas as criaturas da Ira. Elas também enfraquecem diante de quem se recusa a lutar.",
      description: "As ruas de Hell's Kitchen viram uma trincheira de 1918. Um gigante de lama e arame farpado com capacete de soldado e um coração de brasa visível entre as costelas.",
      attacks: [
        { name: "Punho de arame", dice: 4, bonus: 14, dmg: "3d6+7", note: "Aplica Sangrando." },
        { name: "Barragem (a cada 2 rodadas)", dice: 0, bonus: 0, dmg: "4d6", note: "Artilharia em raio de 9 m (até 30 m); Reflexos DT 20, 4d6 de dano (metade se passar)." }
      ],
      abilities: [
        { name: "Trincheira", text: "Todo o campo é terreno difícil; a cada 2 rodadas, 1d4 Homicidas mortos levantam-se da lama." },
        { name: "Ódio que Cresce", text: "+1 de dano para cada 10 PV que já perdeu." }
      ],
      weaknesses: [
        { name: "Recusar-se a lutar", text: "Um personagem passar uma rodada inteira sem atacar, rezando ou cantando (Vontade DT 20), cancela a Barragem seguinte." },
        { name: "Água benta", text: "Causa dano dobrado." }
      ],
      quotes: [
        "Pecado: \"Levanta! Levanta e luta!\"",
        "Enfraquecido: \"Vocês tão fazendo o rito do Ambrose. Olhem as mãos de vocês.\""
      ]
    },

    // ==================== ARCO 4: INVEJA ====================
    {
      id: "os-substitutos",
      name: "Os Substitutos",
      category: "inveja",
      arcLabel: "Arco 4 — Inveja",
      tier: "Cria da Inveja",
      tierKey: "cria",
      color: "#3f9c64",
      scalable: false,
      vessel: "",
      period: "Agosto de 1929",
      hp: 40,
      def: 15,
      rp: 4,
      move: "9 m",
      sanity: "DT 15 (1/1d6) · Próprio: 1d4/1d8",
      resistanceBonus: 8,
      arcWeakness: "Verdade e espelho: Criaturas da Inveja não têm reflexo e não sabem responder o que só o original saberia.",
      description: "Sósias perfeitos que tomam a vida de quem invejam. Usam a mesma roupa, têm a mesma voz e são um pouco melhores em tudo.",
      attacks: [
        { name: "Arma do original", dice: 2, bonus: 8, dmg: "Copiada", note: "Causa o dano da arma copiada. Possui as mesmas perícias do original." }
      ],
      abilities: [
        { name: "Troca", text: "Ao lado do original, exige Visão DT 18 para diferenciar quem é quem." }
      ],
      weaknesses: [
        { name: "Sem reflexo / Pergunta pessoal", text: "Não tem reflexo. Uma pergunta pessoal (Intuição DT 15) o faz travar e perder o turno." }
      ],
      quotes: [
        "\"Eu faço melhor. Eu sempre fiz melhor. Só não tinha a chance.\""
      ]
    },
    {
      id: "a-calunia",
      name: "A Calúnia",
      category: "inveja",
      arcLabel: "Arco 4 — Inveja",
      tier: "Arauto da Inveja",
      tierKey: "arauto",
      color: "#3f9c64",
      scalable: true,
      vessel: "",
      period: "Agosto de 1929",
      hp: 120,
      def: 18,
      rp: 7,
      move: "12 m",
      sanity: "DT 20 (1d3/1d8)",
      resistanceBonus: 12,
      arcWeakness: "Verdade e espelho: Criaturas da Inveja não têm reflexo e não sabem responder o que só o original saberia.",
      description: "Figura feita de jornal amassado, com dezenas de bocas recortadas que repetem fofocas. No meio de uma multidão, some e só aparece como texto nas manchetes.",
      attacks: [
        { name: "Rasgo de papel", dice: 3, bonus: 12, dmg: "2d8+4", note: "Ataque cortante." },
        { name: "Boato (Alcance 18 m)", dice: 0, bonus: 0, dmg: "—", note: "Vontade DT 19 ou o alvo acredita num boato horrível sobre um aliado (como Paranoia) até o fim da cena." }
      ],
      abilities: [
        { name: "Mil Vozes", text: "Numa multidão, só é encontrada com Visão DT 20." }
      ],
      weaknesses: [
        { name: "Fogo e Verdade", text: "Fogo causa dano dobrado. Dizer a verdade em voz alta com prova (Persuasão DT 20) a deixa Atordoada." }
      ],
      quotes: [
        "\"Sabe o que ele disse de você quando você não estava?\""
      ]
    },
    {
      id: "o-reflexo",
      name: "O Reflexo",
      category: "inveja",
      arcLabel: "Arco 4 — Inveja",
      tier: "Pecado da Inveja",
      tierKey: "pecado",
      color: "#3f9c64",
      scalable: true,
      vessel: "Cordelia Whitmore",
      period: "Agosto de 1929 — Galeria de espelhos da mansão Whitmore (5ª Avenida)",
      hp: 270,
      def: 17,
      rp: 10,
      move: "12 m (atravessa espelhos)",
      sanity: "DT 25 (1d6/2d6)",
      resistanceBonus: 15,
      arcWeakness: "Verdade e espelho: Criaturas da Inveja não têm reflexo e não sabem responder o que só o original saberia.",
      description: "Galeria de espelhos na mansão Whitmore (5ª Avenida). No centro, uma mulher feita de cacos de espelho flutuantes — o reflexo de Cordelia jovem, presa em 1892.",
      attacks: [
        { name: "Estilhaço", dice: 4, bonus: 15, dmg: "3d8+6", note: "Ataque com cacos de espelho." }
      ],
      abilities: [
        { name: "Sósias", text: "No início da luta, cria um Substituto de cada personagem (mesmas estatísticas e metade da Vida)." },
        { name: "Inveja (1x/rodada)", text: "Quando um personagem usa uma habilidade, o Reflexo pode usá-la na hora." },
        { name: "O Melhor de Você (1x/personagem)", text: "Mostra a versão feliz sem a Visão. Custa 1d6/1d10 de Sanidade." }
      ],
      weaknesses: [
        { name: "Derrotar o próprio Substituto", text: "Cada Substituto derrotado pelo próprio original causa 20 de dano direto no Reflexo (sem RP)." }
      ],
      quotes: [
        "Pecado: \"Ela é melhor que você. Até sua mãe acha.\"",
        "Enfraquecida: \"Nós não somos o mal. Nós somos a cerca.\""
      ]
    },

    // ==================== ARCO 5: PREGUIÇA ====================
    {
      id: "os-parados",
      name: "Os Parados",
      category: "preguica",
      arcLabel: "Arco 5 — Preguiça",
      tier: "Cria da Preguiça",
      tierKey: "cria",
      color: "#88919a",
      scalable: false,
      vessel: "",
      period: "Setembro de 1929 — Welfare Island",
      hp: 50,
      def: 8,
      rp: 5,
      move: "3 m",
      sanity: "DT 15 (1/1d6)",
      resistanceBonus: 6,
      arcWeakness: "Sinos e barulho: Sinos, apitos e gritos altos acordam o que a Preguiça adormeceu. Um sino de mão é o melhor item deste arco.",
      description: "Pacientes e presos de Welfare Island que simplesmente pararam. Ficam sentados, de olhos abertos, com uma camada fina de poeira no rosto.",
      attacks: [
        { name: "Peso Morto (Reação ao ser atacado)", dice: 2, bonus: 6, dmg: "—", note: "O alvo fica Agarrado e Lento." }
      ],
      abilities: [
        { name: "Contágio Imóvel", text: "No fim do turno dos Parados, adjacentes fazem Vontade DT 16 ou ficam Lentos (2 rodadas seguidas = Atordoado)." }
      ],
      weaknesses: [
        { name: "Sino ou barulho alto", text: "Deixa todos Atordoados por 1 rodada." }
      ],
      quotes: [
        "Um suspiro longo: \"Pra quê?\""
      ]
    },
    {
      id: "o-abandono",
      name: "O Abandono",
      category: "preguica",
      arcLabel: "Arco 5 — Preguiça",
      tier: "Arauto da Preguiça",
      tierKey: "arauto",
      color: "#88919a",
      scalable: true,
      vessel: "",
      period: "Setembro de 1929 — Welfare Island",
      hp: 140,
      def: 16,
      rp: 8,
      move: "9 m",
      sanity: "DT 20 (1d3/1d8)",
      resistanceBonus: 12,
      arcWeakness: "Sinos e barulho: Sinos, apitos e gritos altos acordam o que a Preguiça adormeceu. Um sino de mão é o melhor item deste arco.",
      description: "Uma enfermeira ou carcereiro com um molho enorme de chaves e o rosto liso, sem traços. Tranca as portas e esquece quem está do outro lado.",
      attacks: [
        { name: "Molho de chaves", dice: 3, bonus: 12, dmg: "2d8+5", note: "Ataque corpo a corpo." },
        { name: "Esquecimento", dice: 0, bonus: 0, dmg: "—", note: "Alvo a até 9 m faz Vontade DT 20 ou esquece por que luta (não pode atacar por 1 rodada; dizer o nome da própria Âncora dá +5)." }
      ],
      abilities: [
        { name: "Tranca", text: "Fecha uma porta ou sala (abrir exige Corpo + Atletismo ou Reflexo + Crime DT 22)." }
      ],
      weaknesses: [
        { name: "Sino", text: "A cada sino tocado perto dele, perde a próxima ação." }
      ],
      quotes: [
        "\"Ninguém vem buscar. Ninguém nunca vem.\""
      ]
    },
    {
      id: "a-sala-de-espera",
      name: "A Sala de Espera",
      category: "preguica",
      arcLabel: "Arco 5 — Preguiça",
      tier: "Pecado da Preguiça",
      tierKey: "pecado",
      color: "#88919a",
      scalable: true,
      vessel: "Irmão Tobias Lund",
      period: "Setembro de 1929 — Velho Octógono de Welfare Island",
      hp: 300,
      def: 14,
      rp: 10,
      move: "0 m (fixa)",
      sanity: "DT 25 (1d6/2d6)",
      resistanceBonus: 15,
      arcWeakness: "Sinos e barulho: Sinos, apitos e gritos altos acordam o que a Preguiça adormeceu. Um sino de mão é o melhor item deste arco.",
      description: "Sala branca dentro do velho Octógono de Welfare Island, cheia de cadeiras com pessoas dormindo. No centro, um monge cujo corpo se espalha pelas paredes como um relógio de carne.",
      attacks: [
        { name: "Peso das Horas (Alcance 9 m)", dice: 4, bonus: 15, dmg: "3d8+6", note: "Deixa Lento." },
        { name: "Sono (1x/rodada)", dice: 0, bonus: 0, dmg: "—", note: "Um alvo faz Vontade DT 22 ou dorme (Atordoado até alguém sacudi-lo com ação de movimento)." }
      ],
      abilities: [
        { name: "Tempo Lento (Raio 18 m)", text: "Todos ficam Lentos salvo Vontade DT 20 no início do turno. Cada rodada na sala custa 1 de Sanidade." }
      ],
      weaknesses: [
        { name: "Sino da capela", text: "Tocar o sino da capela da ilha desliga o Tempo Lento. Parar o Tempo funciona normalmente aqui." }
      ],
      quotes: [
        "Pecado: \"Senta. Descansa. O que você acha que vai mudar?\"",
        "Enfraquecido: \"A tristeza só mata quem fica sozinho com ela.\""
      ]
    },

    // ==================== ARCO 6: AVAREZA ====================
    {
      id: "os-contadores",
      name: "Os Contadores",
      category: "avareza",
      arcLabel: "Arco 6 — Avareza",
      tier: "Cria da Avareza",
      tierKey: "cria",
      color: "#d4af37",
      scalable: false,
      vessel: "",
      period: "Fim de Setembro de 1929 — Wall Street",
      hp: 45,
      def: 15,
      rp: 5,
      move: "9 m",
      sanity: "DT 15 (1/1d6)",
      resistanceBonus: 9,
      arcWeakness: "Prata e generosidade: Balas de prata consagrada causam dano dobrado. Dar algo de verdade, sem querer nada em troca, machuca essas criaturas.",
      description: "Corretores de terno risca de giz, com fita de telex saindo dos punhos da camisa. Olham para qualquer pessoa e sabem quanto ela vale.",
      attacks: [
        { name: "Caneta-tinteiro", dice: 2, bonus: 9, dmg: "1d8+4", note: "Ataque corpo a corpo." },
        { name: "Preço", dice: 0, bonus: 0, dmg: "—", note: "Diz o preço do alvo em voz alta; o alvo perde 1d4 de Fôlego." }
      ],
      abilities: [
        { name: "Acordo", text: "Oferece comprar o próximo turno de um personagem por 100 dólares (se aceitar, recebe e perde o turno)." }
      ],
      weaknesses: [
        { name: "Presente sincero", text: "Oferecer um presente sincero (Persuasão DT 15) deixa o Contador Atordoado." },
        { name: "Prata consagrada", text: "Causa dano dobrado." }
      ],
      quotes: [
        "\"Tudo tem preço. Você tem preço. O seu é baixo.\""
      ]
    },
    {
      id: "a-usura",
      name: "A Usura",
      category: "avareza",
      arcLabel: "Arco 6 — Avareza",
      tier: "Arauto da Avareza",
      tierKey: "arauto",
      color: "#d4af37",
      scalable: true,
      vessel: "",
      period: "Fim de Setembro de 1929 — Wall Street",
      hp: 160,
      def: 18,
      rp: 8,
      move: "9 m",
      sanity: "DT 20 (1d3/1d8)",
      resistanceBonus: 13,
      arcWeakness: "Prata e generosidade: Balas de prata consagrada causam dano dobrado. Dar algo de verdade, sem querer nada em troca, machuca essas criaturas.",
      description: "Um escriturário corcunda, de viseira verde, com um livro-razão acorrentado ao pulso. Cobra juros em memórias.",
      attacks: [
        { name: "Régua de ferro", dice: 3, bonus: 13, dmg: "2d10+5", note: "Ataque corpo a corpo." }
      ],
      abilities: [
        { name: "Cobrança", text: "Quem ela fere esquece uma perícia treinada (fica destreinada até o fim da cena)." },
        { name: "Juros", text: "Quem ela feriu perde 1 de Fôlego por rodada, aumentando em +1 a cada rodada." }
      ],
      weaknesses: [
        { name: "O Livro-Razão", text: "Roubar o livro (Reflexo + Crime DT 22) desfaz todas as cobranças e tira a RP dela." },
        { name: "Prata consagrada", text: "Causa dano dobrado." }
      ],
      quotes: [
        "\"Consta aqui uma dívida. Sua mãe. 1919. Vamos acertar?\""
      ]
    },
    {
      id: "o-cofre",
      name: "O Cofre",
      category: "avareza",
      arcLabel: "Arco 6 — Avareza",
      tier: "Pecado da Avareza",
      tierKey: "pecado",
      color: "#d4af37",
      scalable: true,
      vessel: "Jonas Pell",
      period: "Fim de Setembro de 1929 — Subsolo de Wall Street nº 23",
      hp: 340,
      def: 18,
      rp: 10,
      move: "6 m",
      sanity: "DT 25 (1d6/2d6)",
      resistanceBonus: 16,
      arcWeakness: "Prata e generosidade: Balas de prata consagrada causam dano dobrado. Dar algo de verdade, sem querer nada em troca, machuca essas criaturas.",
      description: "No subsolo de Wall Street nº 23, um homem enorme feito de moedas, fita de telex e barras de ouro, com outra porta de cofre fechada no meio do peito.",
      attacks: [
        { name: "Chuva de moedas (Raio 3 m)", dice: 4, bonus: 16, dmg: "3d8+7", note: "Dano em área de 3 m de raio." },
        { name: "Fita de telex", dice: 0, bonus: 0, dmg: "—", note: "Alvo a 9 m fica Agarrado." }
      ],
      abilities: [
        { name: "Tudo Tem Preço (1x/personagem)", text: "Oferece o que ele mais deseja em troca de sair da luta (quem aceita sai da cena e ganha +2 de Ressonância na Avareza)." },
        { name: "Acúmulo", text: "Recupera 10 PV/rodada com a porta do peito fechada (abrir exige 2 sucessos de Corpo + Atletismo ou Reflexo + Crime DT 25)." }
      ],
      weaknesses: [
        { name: "Sacrifício de item Sagrado", text: "Sacrificar um item Sagrado jogando-o fora de propósito remove a RP do Cofre por 2 rodadas." },
        { name: "Prata consagrada", text: "Causa dano dobrado." }
      ],
      quotes: [
        "Pecado: \"Quanto vale sua mãe? Eu pago o dobro.\"",
        "Enfraquecido: \"A bomba foi da Vigília. Explodiu na minha porta. Vocês estavam perto.\""
      ]
    },

    // ==================== ARCO 7: SOBERBA ====================
    {
      id: "os-construtores",
      name: "Os Construtores",
      category: "soberba",
      arcLabel: "Arco 7 — Soberba",
      tier: "Cria da Soberba",
      tierKey: "cria",
      color: "#8c6bc9",
      scalable: false,
      vessel: "",
      period: "23 de Outubro de 1929",
      hp: 55,
      def: 15,
      rp: 6,
      move: "9 m (escalam paredes)",
      sanity: "DT 15 (1/1d6)",
      resistanceBonus: 10,
      arcWeakness: "Humildade: Quem ataca ajoelhado causa dano Consagrado nas criaturas da Soberba. Elas não suportam ser ignoradas.",
      description: "Operários que morreram caindo dos arranha-céus e continuam subindo. Andam pelas vigas de aço como se fosse chão, com pescoço torto e sorriso orgulhoso.",
      attacks: [
        { name: "Rebite", dice: 2, bonus: 10, dmg: "2d6+4", note: "Ataque à distância/corpo a corpo." },
        { name: "Empurrão", dice: 0, bonus: 0, dmg: "4d6", note: "Reflexos DT 18 ou cai (no andaime: 4d6; do topo: morte)." }
      ],
      abilities: [],
      weaknesses: [
        { name: "Humildade", text: "Ataques de quem está ajoelhado causam dano Consagrado." }
      ],
      quotes: [
        "\"Mais alto. Sempre mais alto. Lá de cima ninguém te alcança.\""
      ]
    },
    {
      id: "a-vangloria",
      name: "A Vanglória",
      category: "soberba",
      arcLabel: "Arco 7 — Soberba",
      tier: "Arauto da Soberba",
      tierKey: "arauto",
      color: "#8c6bc9",
      scalable: true,
      vessel: "",
      period: "23 de Outubro de 1929",
      hp: 180,
      def: 19,
      rp: 9,
      move: "12 m",
      sanity: "DT 20 (1d3/1d8)",
      resistanceBonus: 14,
      arcWeakness: "Humildade: Quem ataca ajoelhado causa dano Consagrado nas criaturas da Soberba. Elas não suportam ser ignoradas.",
      description: "O outro pecado perdido da lista de Evagrius. Uma figura dourada, de coroa feita de manchetes de jornal, que aplaude a si mesma sem parar.",
      attacks: [
        { name: "Cetro", dice: 3, bonus: 14, dmg: "2d10+6", note: "Ataque corpo a corpo." },
        { name: "Espelho de Ouro", dice: 0, bonus: 0, dmg: "—", note: "Um alvo faz Vontade DT 21 ou passa a agir só para se exibir (sem ajudar nem receber ajuda até o fim da cena)." }
      ],
      abilities: [
        { name: "Glória", text: "Quando um personagem tira 20 natural, ela rouba o crítico (vira acerto comum) e recupera 10 de Vida." }
      ],
      weaknesses: [
        { name: "Ignorar", text: "Se ninguém olhar para ela por 1 rodada inteira (Vontade DT 18), perde metade da RP pelo resto da luta." },
        { name: "Humildade", text: "Ataques ajoelhados causam dano Consagrado." }
      ],
      quotes: [
        "\"Escrevam meu nome. Escrevam grande.\""
      ]
    },
    {
      id: "a-torre",
      name: "A Torre",
      category: "soberba",
      arcLabel: "Arco 7 — Soberba",
      tier: "Pecado da Soberba",
      tierKey: "pecado",
      color: "#8c6bc9",
      scalable: true,
      vessel: "Padre Cornelius Thane",
      period: "23 de Outubro de 1929 — Topo do Chrysler Building",
      hp: 400,
      def: 18,
      rp: 12,
      move: "9 m",
      sanity: "DT 25 (2d6/3d6)",
      resistanceBonus: 18,
      arcWeakness: "Humildade: Quem ataca ajoelhado causa dano Consagrado nas criaturas da Soberba. Elas não suportam ser ignoradas.",
      description: "No topo do Chrysler Building, Padre Cornelius Thane está fundido à agulha de aço que sobe pelo telhado, cercado pelas águias metálicas voando ao seu redor.",
      attacks: [
        { name: "Agulha", dice: 5, bonus: 18, dmg: "4d8+8", note: "Ataque principal." },
        { name: "Águias de aço (2x/rodada)", dice: 3, bonus: 12, dmg: "2d6+4", note: "Duas por rodada; cada uma causa 2d6+4 de dano." }
      ],
      abilities: [
        { name: "Ventania", text: "No telhado, cada personagem faz Atletismo DT 20 no início do turno ou escorrega e fica Caído. Duas falhas seguidas: cai do prédio, a menos que um aliado o segure." },
        { name: "Do Alto", text: "Imune a Apavorado; quem está abaixo dele tem desvantagem em testes de Presença." },
        { name: "A Agulha Sobe (Relógio de 15 rodadas)", text: "Se a agulha terminar de subir antes do Exorcismo Maior, a Torre recupera toda a Vida uma única vez." }
      ],
      weaknesses: [
        { name: "Ajoelhar", text: "Além do dano Consagrado, quem conduz o Exorcismo Maior de joelhos ganha +5 nos testes." }
      ],
      quotes: [
        "Pecado: \"Eu engaiolei o vazio de Deus com sete pessoas e uma pedra. E você, o que fez?\"",
        "\"Ajoelhar? Eu construí o chão em que você ajoelha.\"",
        "Enfraquecido: \"Amanhã é quinta-feira.\""
      ],
      clocks: [
        { id: "agulha", label: "A Agulha Sobe", max: 15, desc: "Ao chegar a 15, a Torre recupera toda a Vida (1x)." }
      ]
    },

    // ==================== HUMANOS DA VIGÍLIA (excl. capanga/policial/atirador) ====================
    {
      id: "irmao-da-guarda",
      name: "Irmão da Guarda (Vigília)",
      category: "humano",
      arcLabel: "Ameaças Humanas — Vigília",
      tier: "Humano Ordem",
      tierKey: "humano",
      color: "#c05050",
      scalable: false,
      vessel: "",
      period: "Ordem — Vigília de São Cipriano",
      hp: 30,
      def: 15,
      rp: 0,
      move: "9 m",
      sanity: "—",
      resistanceBonus: 8,
      arcWeakness: "Regra de Humanos: Humanos não têm Resistência Profana (RP) e não cobram teste de Sanidade, mas atiram primeiro.",
      description: "Agente treinado da Vigília de São Cipriano encarregado da contenção e proteção das criptas.",
      attacks: [
        { name: "Lâmina de Cipriano", dice: 2, bonus: 8, dmg: "1d6+2", note: "Arma ritual da Vigília." }
      ],
      abilities: [
        { name: "Rito de Contenção", text: "Correntes de luz que deixam Agarrado qualquer um com Ressonância 3 ou mais num pecado." }
      ],
      weaknesses: [],
      quotes: []
    },
    {
      id: "reitor-ambrose-kell",
      name: "Reitor Ambrose Kell",
      category: "humano",
      arcLabel: "Ameaças Humanas — Vigília",
      tier: "Chefe Final (Cripta)",
      tierKey: "humano",
      color: "#e04646",
      scalable: true,
      vessel: "",
      period: "29 de Outubro de 1929 — Cripta da Pedra Fundamental (Cena 3)",
      hp: 120,
      def: 17,
      rp: 0,
      move: "9 m",
      sanity: "—",
      resistanceBonus: 10,
      arcWeakness: "Regra de Humanos: Humanos não têm Resistência Profana (RP) e não cobram teste de Sanidade, mas atiram primeiro.",
      description: "Só entra em combate no final, na cripta da catedral, durante a Cena 3 do Ato Final (29 de outubro de 1929). É escoltado por Declan Rourke (chefe de operações externas da Irmandade da Guarda) e 4 Irmãos da Guarda.",
      attacks: [
        { name: "Lâmina de Cipriano", dice: 3, bonus: 10, dmg: "1d6+4", note: "Ataque corpo a corpo." },
        { name: "Ritos (Círculos 1 a 3)", dice: 4, bonus: 15, dmg: "Variável", note: "Conhece todos os Ritos de Círculo 1 a 3, com Fé 4d20+15." }
      ],
      abilities: [
        { name: "Rito de Sucessão", text: "Se completar 3 rodadas seguidas de cântico com os personagens dentro do círculo da pedra fundamental, todos ganham +1 de Ressonância em cada pecado por rodada." },
        { name: "Escolta da Cripta", text: "Declan Rourke (chefe de operações externas da Irmandade da Guarda) e 4 Irmãos da Guarda." },
        { name: "Apoio na Cena 3 (Livro da História)", text: "Se o grupo tiver conquistado a confiança de Michael \"Mick\" Donnelly, ele vai junto até a porta da cripta para segurar os Irmãos da Guarda (usando a ficha de um Arauto da Ira)." }
      ],
      weaknesses: [
        { name: "Quebrar o Círculo", text: "Apagar as 3 velas rituais (uma ação padrão cada) ou derrubar o Reitor." }
      ],
      quotes: [
        "\"Vocês acham que eu queria isso? Eu fiquei no canto da foto. Eu vi eles entrarem. Eu nunca saí do canto da foto.\""
      ],
      clocks: [
        { id: "sucessao", label: "Rito de Sucessão (3 rodadas)", max: 3, desc: "Ao completar 3, todos ganham +1 de Ressonância em cada pecado por rodada." },
        { id: "velas", label: "Velas Rituais Apagadas", max: 3, desc: "Cada vela exige 1 ação padrão para apagar e quebrar o círculo." }
      ]
    },

    // ==================== ENCONTRO CÓSMICO ====================
    {
      id: "a-tristeza",
      name: "A Tristeza, o Oitavo",
      category: "cosmico",
      arcLabel: "Encontro Cósmico — Tristitia",
      tier: "Encontro Cósmico",
      tierKey: "cosmico",
      color: "#5e7a99",
      scalable: false,
      vessel: "",
      period: "Ato Final — Nova York vazia",
      hp: null,
      def: null,
      rp: null,
      move: "Onipresente",
      sanity: "DT 25 (1d10/3d6)",
      resistanceBonus: 0,
      arcWeakness: "Cena de Sanidade: A Tristeza não tem ficha de combate. Não tem Vida, não tem Defesa e não pode ser ferida.",
      description: "Aparece como Nova York vazia — as mesmas ruas, os mesmos postes acesos, nenhuma pessoa — falando com a voz de quem cada personagem perdeu (pai, mãe, irmão ou a Irmã Benedetta, se ela tiver morrido). Não ataca. Só oferece descanso.",
      attacks: [],
      abilities: [
        { name: "Teste por rodada", text: "A cada rodada, cada personagem faz Vontade DT 20 (sucesso: perde 1 de Sanidade; falha: perde 1d4)." },
        { name: "Lembrar (ação padrão)", text: "O personagem fala em voz alta algo sobre a própria Âncora e faz Vontade DT 20. Se passar, recupera 1d6 de Sanidade e o grupo marca 1 Lembrança." },
        { name: "Segurar a mão (ação de movimento)", text: "Dois personagens dividem entre si a perda de Sanidade daquela rodada." },
        { name: "Ceder (ação livre)", text: "O personagem para e vira um Parado. Sai da campanha, a menos que um Confessor use o Juramento." }
      ],
      weaknesses: [
        { name: "Lembranças (Epílogo Secreto)", text: "Os 4 de mãos dadas juntam 4 Lembranças e dizem em voz alta o que perderam." }
      ],
      quotes: [
        "\"Vocês estão cansados. Eu sei. Eu sou o cansaço.\"",
        "\"Ninguém vai sentir falta. Deita um pouco.\"",
        "\"Eu não quero nada de vocês. Eu sou o que sobra quando ninguém quer nada.\""
      ],
      clocks: [
        { id: "lembrancas", label: "Lembranças Marcadas", max: 4, desc: "4 Lembranças permitem o Epílogo 3 (O Oitavo Vaso)." }
      ]
    }
  ]
};
