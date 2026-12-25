window.GAME_DATA = {
  attributes: [
    { key: "COR", label: "Corpo", desc: "Força, resistência" },
    { key: "REF", label: "Reflexo", desc: "Agilidade, mira" },
    { key: "MEN", label: "Mente", desc: "Raciocínio, estudo" },
    { key: "PRE", label: "Presença", desc: "Carisma, convencer" },
    { key: "ALM", label: "Alma", desc: "Fé, vontade, Visão" }
  ],

  oficios: {
    Martelo: {
      hpBase: 20, hpPerGrau: 4, stamBase: 2, stamPerGrau: 2, sanBase: 18,
      abilities: [
        { name: "Escudo de Carne (inicial)", desc: "Reação: quando um aliado a até 2 m for atacado, você vira o alvo e ganha +2 na Defesa." },
        { name: "Golpe Pesado (1 Fôlego)", desc: "+1 dado de dano da arma num ataque." },
        { name: "Ataque Duplo (2 Fôlego)", desc: "Dois ataques com uma ação padrão." },
        { name: "Fé de Ferro (2 Fôlego)", desc: "Por 1 rodada, suas armas corpo a corpo causam dano Consagrado." },
        { name: "Segundo Fôlego", desc: "1x/cena, movimento: recupera 2d8 + Corpo de Vida." },
        { name: "Inabalável", desc: "Imune a Apavorado. +5 em Vontade contra medo." },
        { name: "Guardião", desc: "Aliados a até 3 m de você ganham +2 na Defesa." },
        { name: "Olho de Atirador", desc: "Mirar com um movimento dá +5 no próximo disparo." },
        { name: "De Pé (Juramento)", desc: "1x/sessão, ao chegar a 0 de Vida, age mais 1 rodada antes de cair Morrendo." }
      ]
    },
    Lanterna: {
      hpBase: 16, hpPerGrau: 3, stamBase: 3, stamPerGrau: 2, sanBase: 20,
      abilities: [
        { name: "Olho Clínico (inicial)", desc: "1x/cena, faça uma pergunta ao mestre sobre o lugar ou um objeto." },
        { name: "Sombra", desc: "Vantagem em Furtividade quando está sozinho." },
        { name: "Ataque Furtivo", desc: "1x/rodada, +2d6 contra alvo que não te viu, Caído ou Agarrado." },
        { name: "Perito (1 Fôlego)", desc: "Escolha duas perícias; gaste 1 Fôlego para rolar +1d20 nelas." },
        { name: "Mãos Leves", desc: "Sacar e recarregar viram ações livres." },
        { name: "Conhece Gente", desc: "1x/arco, você tem um contato útil em qualquer bairro." },
        { name: "Ligar os Pontos", desc: "1x/arco, o mestre confirma ou nega uma teoria do grupo." },
        { name: "A Verdade (Juramento)", desc: "1x/campanha, uma pergunta verdadeira sobre o grande mistério." }
      ]
    },
    Verbo: {
      hpBase: 12, hpPerGrau: 2, stamBase: 5, stamPerGrau: 4, sanBase: 14,
      abilities: [
        { name: "Voz da Vigília (inicial)", desc: "Começa com 3 Ritos de Círculo 1. Ritos de dano causam +1 dado." },
        { name: "Ritual Rápido (+2 Fôlego)", desc: "Conjura um Rito como ação de movimento." },
        { name: "Latim Perfeito", desc: "+5 em Teologia e nos testes do Exorcismo Maior." },
        { name: "Canalizar", desc: "Soma sua Alma ao dano dos Ritos." },
        { name: "Contra-rito (3 Fôlego)", desc: "Reação: Fé contra habilidade sobrenatural para anulá-la." },
        { name: "Ampliar (dobro de Fôlego)", desc: "Um Rito de alvo único afeta um segundo alvo." },
        { name: "Proteção Ritual", desc: "Ao conjurar, ganha +2 na Defesa até o próximo turno." },
        { name: "O Nome Verdadeiro (Juramento)", desc: "1x/campanha, ordena que um Pecado responda uma pergunta com a verdade." }
      ]
    },
    Confessor: {
      hpBase: 14, hpPerGrau: 3, stamBase: 4, stamPerGrau: 3, sanBase: 22,
      abilities: [
        { name: "Ouvir em Confissão (inicial)", desc: "10 min de conversa recuperam 1d6 + Presença de Sanidade (1x/aliado/sessão)." },
        { name: "Mãos que Curam", desc: "Kit médico cura +Presença e vale 2x por cena no mesmo paciente." },
        { name: "Palavra Firme (1 Fôlego)", desc: "Reação: um aliado refaz um teste de Sanidade." },
        { name: "Ancorar", desc: "Aliados a até 9 m ganham +2 em testes de Sanidade." },
        { name: "Ler a Alma", desc: "Vantagem em Intuição; sempre sabe quando alguém mente." },
        { name: "Desarmar (1 Fôlego)", desc: "Persuasão vs Vontade; se vencer, humano ou Cria perde o turno." },
        { name: "Último Sacramento (2 Fôlego)", desc: "Estabiliza alguém Morrendo a até 9 m." },
        { name: "Volta pra Casa (Juramento)", desc: "Traz um Perdido (Sanidade 0) de volta com 1d6; você perde 1d6 de Sanidade máxima." }
      ]
    }
  },

  skills: [
    ["Atletismo", "COR"], ["Fortitude", "COR"], ["Luta", "COR"],
    ["Crime", "REF"], ["Furtividade", "REF"], ["Pilotagem", "REF"], ["Pontaria", "REF"], ["Reflexos", "REF"],
    ["Atualidades", "MEN"], ["Ciências", "MEN"], ["Investigação", "MEN"], ["Medicina", "MEN"], ["Ocultismo", "MEN"], ["Teologia", "MEN"],
    ["Artes", "PRE"], ["Enganação", "PRE"], ["Intimidação", "PRE"], ["Intuição", "PRE"], ["Percepção", "PRE"], ["Persuasão", "PRE"],
    ["Fé", "ALM"], ["Visão", "ALM"], ["Vontade", "ALM"]
  ],

  sins: [
    { key: "gula", name: "Gula", color: "#c9a227", p1: "Banquete: 1x/cena, comer/beber (mov.) cura 1d8 + Grau de Vida.", p3: "Fome Sem Fundo: ataques corpo a corpo curam metade do dano causado.", comp: "Comer e beber tudo o que estiver à vista." },
    { key: "luxuria", name: "Luxúria", color: "#b83b4d", p1: "Encanto: +5 em Persuasão e Enganação com quem sente atração por você.", p3: "Desejo: ação padrão; humano a 9 m obedece (Vontade DT 15 + Presença).", comp: "Precisar ser desejado e admirado." },
    { key: "ira", name: "Ira", color: "#d96b27", p1: "Sangue Quente: +2 de dano corpo a corpo.", p3: "Fúria: 1x/cena por 3 rodadas, +1d20 em Luta e −5 na Defesa.", comp: "Revidar qualquer insulto ou ferimento." },
    { key: "inveja", name: "Inveja", color: "#3f9c64", p1: "Espelho: 1x/cena, copie o nível de uma perícia de alguém à vista.", p3: "Roubar o Brilho: 1x/cena, use habilidade de outro Ofício vista em cena.", comp: "Querer o que é do outro." },
    { key: "preguica", name: "Preguiça", color: "#88919a", p1: "Indiferença: 1x/cena, ignore Apavorado ou Atordoado.", p3: "Parar o Tempo: 1x/cena, ganhe um turno extra; depois fica Lento 1 rodada.", comp: "Desistir de tudo o que é longo ou difícil." },
    { key: "avareza", name: "Avareza", color: "#d4af37", p1: "Faro do Ouro: sabe o preço de tudo; +5 para negociar e achar dinheiro.", p3: "Cobrar: ao acertar, toma 1d6 de Fôlego (ou Vida) do alvo.", comp: "Não conseguir dar nem dividir nada." },
    { key: "soberba", name: "Soberba", color: "#8c6bc9", p1: "Porte: +5 em Intimidação; humanos não te deixam Apavorado.", p3: "Voz de Comando: ordem de 1 palavra (Vontade DT 20).", comp: "Recusar ajuda e nunca admitir um erro." }
  ],

  ritos: [
    { name: "Exorcismo Maior", circle: 0, cost: "Especial", desc: "3 sucessos (DT 20) antes de 3 falhas contra um Pecado a 0 de Vida." },
    { name: "Sinal da Cruz", circle: 1, cost: "1 Fôlego", desc: "+3 na Defesa contra criaturas pela cena." },
    { name: "Bênção do Ferro", circle: 1, cost: "1 Fôlego", desc: "Arma causa dano Consagrado por 3 rodadas." },
    { name: "Luz de Círio", circle: 1, cost: "1 Fôlego", desc: "Luz de 9 m revela criaturas; Tormentos fogem." },
    { name: "Selo de Sal", circle: 1, cost: "1 Fôlego", desc: "Linha de 6 m que Tormentos e Crias não cruzam." },
    { name: "Água Viva", circle: 1, cost: "1 Fôlego", desc: "Benze 1 litro: 3 frascos de água benta." },
    { name: "Ouvir os Mortos", circle: 1, cost: "1 Fôlego", desc: "3 perguntas a um cadáver de até 3 dias (0/1d3 Sanidade)." },
    { name: "Expulsão Menor", circle: 1, cost: "1 Fôlego", desc: "Arranca um Tormento de uma pessoa." },
    { name: "Vox Imperii", circle: 2, cost: "3 Fôlego", desc: "Criatura fica Atordoada." },
    { name: "Corrente de Pedro", circle: 2, cost: "3 Fôlego", desc: "Criatura fica Agarrada por correntes de luz." },
    { name: "Lágrima de Maria", circle: 2, cost: "3 Fôlego", desc: "Cura 3d8 + Alma de Vida." },
    { name: "Ladainha", circle: 2, cost: "3 Fôlego", desc: "Aliados a 9 m imunes a Apavorado e +2 em Vontade." },
    { name: "Exorcismo", circle: 2, cost: "3 Fôlego", desc: "4d8 de dano Consagrado numa Cria." },
    { name: "Olho de Cipriano", circle: 2, cost: "3 Fôlego", desc: "Vê o passado de um lugar (1/1d6 Sanidade)." },
    { name: "Coro dos Anjos", circle: 3, cost: "6 Fôlego", desc: "6d8 Consagrado em raio de 9 m." },
    { name: "Véu de Cipriano", circle: 3, cost: "6 Fôlego", desc: "Grupo some da percepção das criaturas." },
    { name: "Penitência", circle: 3, cost: "6 Fôlego", desc: "Recebe dano de um aliado e reduz em 10." },
    { name: "Chamar o Nome", circle: 3, cost: "6 Fôlego", desc: "Conversa à distância com um Pecado enfraquecido." }
  ],

  credits: {
    1: "Comum: 4 · Restrito: 1 · Pesado: 0 · Sagrado: 1",
    3: "Comum: 4 · Restrito: 2 · Pesado: 1 · Sagrado: 2",
    5: "Comum: 5 · Restrito: 3 · Pesado: 1 · Sagrado: 3",
    7: "Comum: 5 · Restrito: 3 · Pesado: 2 · Sagrado: 4"
  },

  arsenal: [
    // Armas Corpo a Corpo
    { id: "soco", name: "Soco / Bastão / Cassetete", group: "Corpo a Corpo", cat: "Comum", dmg: "1d4 + COR", crit: "20", range: "Corpo a corpo", note: "Não letal opcional." },
    { id: "faca", name: "Faca / Navalha", group: "Corpo a Corpo", cat: "Comum", dmg: "1d6 + COR", crit: "19", range: "Corpo a corpo", note: "Fácil de esconder." },
    { id: "ferro-bento", name: "Pé-de-cabra / Barra de Ferro", group: "Corpo a Corpo", cat: "Comum", dmg: "1d8 + COR", crit: "20", range: "Corpo a corpo", note: "Útil para arrombar portas." },
    { id: "lamina-cipriano", name: "Lâmina de São Cipriano", group: "Corpo a Corpo", cat: "Sagrado", dmg: "1d6 + ALM", crit: "19", range: "Corpo a corpo", note: "Dano Consagrado." },
    { id: "espada-benta", name: "Bengala-Espada Benta", group: "Corpo a Corpo", cat: "Restrito", dmg: "1d8 + COR", crit: "19", range: "Corpo a corpo", note: "Discreta em ambientes sociais." },

    // Armas de Fogo
    { id: "revolver-32", name: "Revólver .32", group: "Armas de Fogo", cat: "Comum", dmg: "2d4", crit: "20", range: "Curto (9m)", note: "6 tiros · fácil de ocultar." },
    { id: "revolver-38", name: "Revólver .38", group: "Armas de Fogo", cat: "Comum", dmg: "2d6", crit: "20", range: "Médio (18m)", note: "6 tiros · padrão da polícia." },
    { id: "pistola-45", name: "Pistola .45 (Colt 1911)", group: "Armas de Fogo", cat: "Restrito", dmg: "2d8", crit: "19", range: "Médio (18m)", note: "7 tiros · alto poder de parada." },
    { id: "espingarda", name: "Espingarda Cano Duplo (12)", group: "Armas de Fogo", cat: "Restrito", dmg: "3d6", crit: "20", range: "Curto (9m)", note: "2 tiros · +1d6 à queima-roupa." },
    { id: "rifle", name: "Rifle de Caça", group: "Armas de Fogo", cat: "Restrito", dmg: "2d10", crit: "19", range: "Longo (36m)", note: "5 tiros · ideal para distância." },
    { id: "thompson", name: "Submetralhadora Thompson", group: "Armas de Fogo", cat: "Pesado", dmg: "3d8", crit: "19", range: "Médio (18m)", note: "Rajada consome 5 balas." },

    // Munições Especiais
    { id: "mun-prata", name: "Munição de Prata (6 un.)", group: "Munições Especiais", cat: "Restrito", dmg: "Normal", crit: "—", range: "—", note: "Ignora resistência física de Crias." },
    { id: "mun-sal", name: "Cartuchos de Sal Grosso (6 un.)", group: "Munições Especiais", cat: "Comum", dmg: "2d4", crit: "—", range: "Curto (9m)", note: "Afasta Tormentos e fere Crias leves." },
    { id: "mun-consagrada", name: "Munição Consagrada (6 un.)", group: "Munições Especiais", cat: "Sagrado", dmg: "+1d6", crit: "—", range: "—", note: "Converte o disparo em dano Consagrado." },

    // Proteções
    { id: "casaco-couro", name: "Sobretudo Reforçado", group: "Proteções", cat: "Comum", dmg: "—", crit: "—", range: "—", note: "+1 Proteção (já incluso na Defesa se equipado)." },
    { id: "colete-aco", name: "Colete de Placas de Aço", group: "Proteções", cat: "Restrito", dmg: "—", crit: "—", range: "—", note: "+2 Proteção · -1 em Furtividade." },
    { id: "escapulario", name: "Escapulário de Ouro Velho", group: "Proteções", cat: "Sagrado", dmg: "—", crit: "—", range: "—", note: "+2 em Vontade contra efeitos de Pecados." },

    // Relíquias & Utilitários
    { id: "agua-benta", name: "Água Benta (frasco)", group: "Relíquias & Utilitários", cat: "Sagrado", dmg: "2d6", crit: "—", range: "Curto (6m)", note: "Dano Consagrado em arremesso." },
    { id: "sal-grosso", name: "Saco de Sal Grosso", group: "Relíquias & Utilitários", cat: "Comum", dmg: "—", crit: "—", range: "—", note: "Usado em selos e linhas de proteção." },
    { id: "cruz-oito", name: "Cruz de Oito Pontas", group: "Relíquias & Utilitários", cat: "Sagrado", dmg: "—", crit: "—", range: "—", note: "Foco ritual para Ritos da Vigília." },
    { id: "kit-medico", name: "Kit Médico de 1929", group: "Relíquias & Utilitários", cat: "Comum", dmg: "—", crit: "—", range: "—", note: "Cura 1d8+2 HP (1x/cena por paciente)." },
    { id: "lanterna-querosene", name: "Lanterna / Lampião de Querosene", group: "Relíquias & Utilitários", cat: "Comum", dmg: "—", crit: "—", range: "—", note: "Ilumina 9 m em ambientes escuros." },
    { id: "reliquia-martir", name: "Relíquia de Mártir", group: "Relíquias & Utilitários", cat: "Sagrado", dmg: "—", crit: "—", range: "—", note: "1x/sessão: +5 em um teste de Fé ou Exorcismo." }
  ]
};