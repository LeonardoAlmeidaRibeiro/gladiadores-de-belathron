/* BELATHRON - Game Data */

const CARD_TYPES = {
  standard: {
    cls: 'card-standard',
    label: 'GERAL'
  },
  physical: {
    cls: 'card-physical',
    label: 'FÍSICO'
  },
  magic: {
    cls: 'card-magic',
    label: 'MÁGICO'
  },
  passive: {
    cls: 'card-passive',
    label: 'PASSIVO'
  },
  control: {
    cls: 'card-control',
    label: 'CONTROLE'
  },
  buff: {
    cls: 'card-buff',
    label: 'BUFF'
  }
};

const ROLE_CSS = {
  tank: 'role-tank',
  assassin: 'role-assassin',
  carry: 'role-carry',
  mage: 'role-mage',
  specialist: 'role-specialist',
  bruiser: 'role-bruiser',
  support: 'role-support',
  dark: 'role-dark'
};

const HEROES = [
  {
    id: 'herco',
    name: 'HERCO',
    title: 'O Guerreiro',
    race: 'Galbaraniano',
    img: 'herco.jpg',
    color: '#a93226',
    role: 'tank',
    roleLabel: 'Tanque',
    quote: '"Não há armadura impenetrável senão a honra."',
    lore: 'Campeão da Lâmina-Perfurante de Galbaran. O maior de seu povo. Carrega incontáveis cicatrizes de cada batalha vencida. Luta com honra inabalável e valoriza o combate direto acima de qualquer estratégia. Seu povo, os Galbaranianos, são guerreiros tradicionais mas fracos em política — a Arena de Belathron é seu único caminho para influência galáctica.',
    stats: {
      vida: 9,
      fisico: 2,
      armadura: 3,
      magia: 0,
      resistencia: 1,
      velocidade: 1
    },
    special: null,
    abilities: [
      {
        name: 'Ataque Poderoso',
        type: 'physical',
        icon: '💥',
        mov: 1,
        desc: '1 ataque físico +1 dado de ataque. (4x) Crítico: +1 dano adicional.',
        tags: [
          'Corpo a corpo',
          '+1 Dado',
          '(4x) Crítico'
        ]
      },
      {
        name: 'Tática',
        type: 'passive',
        icon: '🧠',
        mov: 0,
        desc: 'Permanente: reduz em 1 o dado de defesa dos oponentes ao atacar Herco. Herco ganha +1 de movimento.',
        tags: [
          'Passivo',
          'Debuff',
          'Mov+1'
        ]
      },
      {
        name: 'Ataque Giratório',
        type: 'physical',
        icon: '🌀',
        mov: 1,
        desc: '1 ataque físico contra todos os inimigos presentes na mesma área.',
        tags: [
          'Área',
          'Corpo a corpo'
        ]
      }
    ],
    powers: [
      {
        pp: 1,
        active: false,
        name: 'Postura de Defesa',
        icon: '🛡️',
        art: 'linear-gradient(135deg,#4a0e0e,#2d0505)',
        desc: 'PASSIVO — Enquanto Herco não atacar durante seu turno, ganha +2 Armadura temporária até o início do próximo turno.'
      },
      {
        pp: 1,
        active: true,
        name: 'Punho de Honra',
        icon: '👊',
        art: 'linear-gradient(135deg,#6b1a0a,#3d0a05)',
        desc: 'ATIVO — 1 ataque físico. Se total de ataque ≥ 4, o alvo perde 1 Armadura até fim do turno (mínimo 0). Mov: 1'
      },
      {
        pp: 2,
        active: true,
        name: 'Grito de Desafio',
        icon: '📣',
        art: 'linear-gradient(135deg,#7d1a1a,#500a0a)',
        desc: 'ATIVO — Todos os inimigos na área de Herco devem atacá-lo neste turno. Para cada inimigo que o mirar, Herco ganha +1 Armadura temporária. Mov: 0'
      },
      {
        pp: 2,
        active: false,
        name: 'Cicatrizes de Batalha',
        icon: '⭐',
        art: 'linear-gradient(135deg,#5a1505,#350d03)',
        desc: 'PASSIVO — Cada vez que Herco morre e renasce, ganha +1 Físico permanente (máximo +2 acumulado).'
      }
    ]
  },
  {
    id: 'lys',
    name: "LY'S",
    title: 'A Metamorfa',
    race: 'Shvarai',
    img: 'lys.jpg',
    color: '#1f618d',
    role: 'assassin',
    roleLabel: 'Assassina',
    quote: '"Meu lugar são todos os lugares, minha forma são todas as formas."',
    lore: "Matriarca dos temidos Shvarai — raça alienígena que absorve características físicas de outras criaturas. Adaptada a mundos hosteis e à guerra galáctica. Ly's espalha a espécie por onde passa. Sua agenda secreta na Arena é desconhecida, mas sua presença inspira medo em todas as facções.",
    stats: {
      vida: 8,
      fisico: 2,
      armadura: 1,
      magia: 2,
      resistencia: 2,
      velocidade: 1
    },
    special: null,
    abilities: [
      {
        name: 'Garras',
        type: 'physical',
        icon: '🦅',
        mov: 1,
        desc: '1 ataque físico +1 dado. (3x) Crítico: +1 dano.',
        tags: [
          'Corpo a corpo',
          '+1 Dado',
          '(3x) Crítico'
        ]
      },
      {
        name: 'Ácido Venenoso',
        type: 'magic',
        icon: '🧪',
        mov: 1,
        desc: '1 ataque mágico +1 dado. (4x) Paralisa: o alvo não pode se mover no próximo turno.',
        tags: [
          'Mágico',
          '+1 Dado',
          '(4x) Paralisia'
        ]
      },
      {
        name: 'Corpo de Espinhos',
        type: 'passive',
        icon: '🌵',
        mov: 0,
        desc: "Permanente: qualquer inimigo que atacar Ly's corpo a corpo recebe 1 dano automático.",
        tags: [
          'Passivo',
          'Retaliação'
        ]
      }
    ],
    powers: [
      {
        pp: 1,
        active: false,
        name: 'Camuflagem',
        icon: '🌫️',
        art: 'linear-gradient(135deg,#0d2a4a,#071624)',
        desc: "PASSIVO — Na primeira vez por turno que um inimigo tentar atacar Ly's, ela rola 1 dado de defesa extra."
      },
      {
        pp: 1,
        active: true,
        name: 'Predadora',
        icon: '🎯',
        art: 'linear-gradient(135deg,#0a3555,#05182a)',
        desc: "PASSIVO REATIVO — Imediatamente após matar um herói ou criatura, Ly's pode mover-se 2 áreas gratuitamente."
      },
      {
        pp: 2,
        active: true,
        name: 'Absorver Forma',
        icon: '🔄',
        art: 'linear-gradient(135deg,#0a3060,#061830)',
        desc: 'ATIVO — Copie o maior atributo de ataque (Físico ou Magia) de um herói visível por 3 turnos. Mov: 1'
      },
      {
        pp: 2,
        active: false,
        name: 'Instinto Predatório',
        icon: '🩸',
        art: 'linear-gradient(135deg,#1a0d30,#0d0618)',
        desc: "PASSIVO — Após matar um herói inimigo ou criatura, Ly's recupera 1 carta aleatória do cooldown."
      }
    ]
  },
  {
    id: 'nepher',
    name: 'NEPHER',
    title: 'O Sniper',
    race: 'Humano · Federação',
    img: 'nepher.jpg',
    color: '#1d6a3e',
    role: 'carry',
    roleLabel: 'Carry',
    quote: '"Me dê um alvo e considere-o morto."',
    lore: 'O atirador mais letal de toda a Terra. Um sussurro no campo de batalha e dezenas caem em silêncio. O militar mais condecorado da Federação. Fuma cigarros antiquados constantemente — um hábito que seus inimigos jamais terão tempo de entender.',
    stats: {
      vida: 7,
      fisico: 3,
      armadura: 1,
      magia: 1,
      resistencia: 1,
      velocidade: 1
    },
    special: null,
    abilities: [
      {
        name: 'Tiro Certeiro',
        type: 'physical',
        icon: '<img src="tiro_certeiro.png" class="card-icon-img" alt="Tiro Certeiro">',
        mov: 1,
        desc: '1 ataque físico à distância. Alcance: 2. (3x) Crítico: +1 dano.',
        tags: [
          'À distância',
          'Alc. 2',
          '(3x) Crítico'
        ]
      },
      {
        name: 'Disparo Violento',
        type: 'control',
        icon: '<img src="disparo_violento.png" class="card-icon-img" alt="Disparo Violento">',
        mov: 1,
        desc: 'Empurra o alvo 2 áreas para longe. Alcance: 1. O alvo é paralisado por 1 rodada.',
        tags: [
          'Alcance 1',
          'Empurra 2',
          'Paralisia'
        ]
      },
      {
        name: 'Mira Mortal',
        type: 'physical',
        icon: '<img src="sniper.png" class="card-icon-img" alt="Mira Mortal">',
        mov: 1,
        desc: '1 ataque físico +1 dado. Alcance: 3.',
        tags: [
          'À distância',
          'Alc. 3',
          '+1 Dado'
        ]
      }
    ],
    powers: [
      {
        pp: 1,
        active: false,
        name: 'Respiração Controlada',
        icon: '💨',
        art: 'linear-gradient(135deg,#0a2a18,#051510)',
        desc: 'PASSIVO — Se Nepher não se mover no turno, seu próximo ataque à distância ganha +1 dado.'
      },
      {
        pp: 1,
        active: true,
        name: 'Tiro de Aviso',
        icon: '⚠️',
        art: 'linear-gradient(135deg,#0d3a20,#081e10)',
        desc: 'ATIVO — 1 ataque físico à distância. (3x) O alvo perde 1 de movimento no próximo turno. Alcance: 2. Mov: 1'
      },
      {
        pp: 2,
        active: true,
        name: 'Granada EMP',
        icon: '💣',
        art: 'linear-gradient(135deg,#0a3320,#061a10)',
        desc: 'ATIVO — Coloca uma granada em área adjacente. Próximo turno: bots destruídos; heróis sofrem −2 dados por 1 turno. Mov: 1'
      },
      {
        pp: 2,
        active: false,
        name: 'Silenciador',
        icon: '🔇',
        art: 'linear-gradient(135deg,#051e10,#030f08)',
        desc: 'PASSIVO — Ataques à distância de Nepher não podem ser respondidos com cartas de Neblina pelo alvo.'
      }
    ]
  },
  {
    id: 'phira',
    name: 'PHIRA',
    title: 'A Elementalista',
    race: 'Altral',
    img: 'phira.jpg',
    color: '#922b21',
    role: 'mage',
    roleLabel: 'Mago',
    quote: '"Encontrará entre suas próprias cinzas a verdade e a purificação."',
    lore: 'Nascida parcialmente do fogo primordial de Altralax. Sua câmara de gestação explodiu no momento do nascimento. Ensinada desde criança a manipular o elemento sagrado dos Altrals, tornou-se ícone religioso e profetisa de seu povo. Busca espalhar a chama sagrada Altral pelo universo.',
    stats: {
      vida: 7,
      fisico: 0,
      armadura: 1,
      magia: 3,
      resistencia: 2,
      velocidade: 1
    },
    special: null,
    abilities: [
      {
        name: 'Bola de Fogo',
        type: 'magic',
        icon: '<img src="poderes/bola-fogo.png" class="card-icon-img" alt="Bola de Fogo">',
        mov: 1,
        desc: '1 ataque mágico +1 dado. Alcance: 1. (4x) Queima de Mana: o alvo descarta 1 carta aleatória da mão.',
        tags: [
          'Mágico',
          '+1 Dado',
          '(4x) Queima Mana'
        ]
      },
      {
        name: 'Rajada Flamejante',
        type: 'magic',
        icon: '<img src="poderes/rajada-flamejante.png" class="card-icon-img" alt="Rajada Flamejante">',
        mov: 1,
        desc: '1 ataque mágico à distância. Alcance: 2. Se causar dano, o alvo recebe +1 dano adicional.',
        tags: [
          'Mágico',
          'Alc. 2',
          '+1 Dano'
        ]
      },
      {
        name: 'Cortina de Fumaça',
        type: 'control',
        icon: '<img src="poderes/cortina-fumaça.png" class="card-icon-img" alt="Cortina de Fumaça">',
        mov: 1,
        desc: 'Cria uma cortina de fumaça na área de Phira ou em área adjacente. Inimigos na área têm −1 dado de ataque até o próximo turno.',
        tags: [
          'Controle',
          'Área',
          '−1 Dado'
        ]
      }
    ],
    powers: [
      {
        pp: 1,
        active: false,
        name: 'Rastro de Brasas',
        icon: '🌡️',
        art: 'linear-gradient(135deg,#4a1a00,#2d0f00)',
        desc: 'PASSIVO — Após usar Vapor, as áreas percorridas causam 1 dano mágico ao primeiro inimigo que entrar, até o próximo turno de Phira.'
      },
      {
        pp: 1,
        active: true,
        name: 'Escudo de Plasma',
        icon: '🛡️',
        art: 'linear-gradient(135deg,#5a1000,#300800)',
        desc: 'ATIVO — Phira ganha +2 Resistência até seu próximo turno. Inimigos que a atacarem magicamente recebem 1 dano refletido. Mov: 0'
      },
      {
        pp: 2,
        active: true,
        name: 'Colapso Térmico',
        icon: '💥',
        art: 'linear-gradient(135deg,#6b1200,#3d0900)',
        desc: 'ATIVO — Escolha área a alcance 1. Inimigos nessa área e na área de Phira são puxados a um ponto central, cada um recebendo 2 dano mágico. Mov: 0'
      },
      {
        pp: 2,
        active: false,
        name: 'Corpo Flamejante',
        icon: '🔆',
        art: 'linear-gradient(135deg,#500e00,#280700)',
        desc: 'PASSIVO — Phira recebe 1 menos dano de ataques mágicos. Atacantes corpo a corpo recebem 1 dano mágico de retaliação.'
      }
    ]
  },
  {
    id: 'trapster',
    name: 'TRAPSTER',
    title: 'Mestre das Armadilhas',
    race: 'Origem Desconhecida',
    img: 'trapster.jpg',
    color: '#b7770d',
    role: 'specialist',
    roleLabel: 'Especialista',
    quote: '"A surpresa é a minha força."',
    lore: 'Origem completamente desconhecida. Nunca viu outro da sua espécie. Aprende instantaneamente qualquer ferramenta. Curioso e destemido, vive ao redor da Arena acumulando prêmios sem objetivo aparente. Usa armadilhas para locomoção, ataque, controle e suporte.',
    stats: {
      vida: 7,
      fisico: 0,
      armadura: 2,
      magia: 3,
      resistencia: 1,
      velocidade: 1
    },
    special: 'Áreas com armadilhas do Trapster são consideradas adjacentes para seu movimento.',
    abilities: [
      {
        name: 'Armadilha',
        type: 'control',
        icon: '⚙️',
        mov: 1,
        desc: 'Cria armadilha (alc. 1) por 1 turno. Inimigos que saem tomam 1 dano por ponto de Magia do Trapster.',
        tags: [
          'Armadilha',
          'Saída',
          'Alc. 1'
        ]
      },
      {
        name: 'Pegajoso',
        type: 'control',
        icon: '🕸️',
        mov: 1,
        desc: 'Cria armadilha colante (alc. 2). Inimigos têm −1 movimento e cartas de a??o tornam-se a??es b?sicas enquanto lá estiverem.',
        tags: [
          'Armadilha',
          'Alc. 2',
          'Slow'
        ]
      },
      {
        name: 'Remoto',
        type: 'magic',
        icon: '📡',
        mov: 1,
        desc: 'Cria armadilha explosiva. No próximo turno move até 2 áreas. Explode ao ser ativada por inimigo.',
        tags: [
          'Armadilha',
          'Explosão',
          'Gatilho'
        ]
      }
    ],
    powers: [
      {
        pp: 1,
        active: false,
        name: 'Arsenal Expandido',
        icon: '🗃️',
        art: 'linear-gradient(135deg,#3d2800,#1e1400)',
        desc: 'PASSIVO — Trapster pode manter até 2 armadilhas ativas simultaneamente. Cada armadilha dura 1 turno a mais.'
      },
      {
        pp: 1,
        active: true,
        name: 'Detonação Encadeada',
        icon: '💣',
        art: 'linear-gradient(135deg,#4a2d00,#251700)',
        desc: 'ATIVO — Todas as armadilhas ativas explodem simultaneamente, causando dano em suas áreas. Remove todas. Mov: 0'
      },
      {
        pp: 2,
        active: true,
        name: 'Dispositivo Fantasma',
        icon: '👻',
        art: 'linear-gradient(135deg,#3a2200,#1a1000)',
        desc: 'ATIVO — Coloca armadilha invisível (inimigos não notificados). Na primeira ativação, +1 dado de magia bônus. Mov: 1'
      },
      {
        pp: 2,
        active: false,
        name: 'Eficiência Tática',
        icon: '♻️',
        art: 'linear-gradient(135deg,#2d1a00,#150d00)',
        desc: 'PASSIVO — Cada vez que uma armadilha causar dano a pelo menos 1 inimigo, Trapster recupera 1 carta do cooldown.'
      }
    ]
  },
  {
    id: 'beast',
    name: 'BEAST',
    title: 'A Besta Selvagem',
    race: 'Arpos',
    img: 'beast.jpg',
    color: '#c0392b',
    role: 'bruiser',
    roleLabel: 'Bruiser',
    quote: '"Grawwwll..."',
    lore: 'Arpos são bestas de combate de baixa inteligência, utilizadas como entretenimento pelos Héptos. Beast venceu absolutamente todas as batalhas em que foi colocado, gerando fortunas imensas. Uma raça animal que supera adversários tecnologicamente superiores através de força bruta pura e instinto indomável.',
    stats: {
      vida: 10,
      fisico: 3,
      armadura: 1,
      magia: 0,
      resistencia: 1,
      velocidade: 1
    },
    special: 'Pode ser atacado por inimigos em áreas de refúgio (regra especial).',
    abilities: [
      {
        name: 'Mordida',
        type: 'physical',
        icon: '👅',
        mov: 2,
        desc: '1 ataque físico +1 dado. Movimento 2 — Beast avança rapidamente.',
        tags: [
          'Corpo a corpo',
          '+1 Dado',
          'Mov 2'
        ]
      },
      {
        name: 'Investida',
        type: 'physical',
        icon: '🏃',
        mov: 3,
        desc: '1 ataque físico. (4x) Crítico: +1 dano. Movimento 3 — Beast carrega com força total.',
        tags: [
          'Corpo a corpo',
          'Mov 3',
          '(4x) Crítico'
        ]
      },
      {
        name: 'Atropélar',
        type: 'control',
        icon: '🌊',
        mov: 1,
        desc: '1 ataque físico. (5x) Paralisa: o alvo não pode mover no próximo turno.',
        tags: [
          'Corpo a corpo',
          '(5x) Paralisia'
        ]
      }
    ],
    powers: [
      {
        pp: 1,
        active: false,
        name: 'Olfato de Sangue',
        icon: '🩸',
        art: 'linear-gradient(135deg,#3d0a00,#1e0500)',
        desc: 'PASSIVO — Beast conhece a localização de todos os inimigos, mesmo em refúgios. Refúgios perdem proteção contra Beast.'
      },
      {
        pp: 1,
        active: true,
        name: 'Salto Predatório',
        icon: '🦁',
        art: 'linear-gradient(135deg,#4a0e00,#250700)',
        desc: 'ATIVO — Beast move 3 áreas ignorando reações. Deve terminar em área com inimigo. Próximo ataque ganha +1 dado. Mov: 3'
      },
      {
        pp: 2,
        active: true,
        name: 'Devastar',
        icon: '💀',
        art: 'linear-gradient(135deg,#5a1200,#300900)',
        desc: 'ATIVO — 1 ataque físico separado contra cada inimigo na área (rola individualmente). Mínimo 1 dano por alvo. Mov: 1'
      },
      {
        pp: 2,
        active: false,
        name: 'Pele de Ferro',
        icon: '🪨',
        art: 'linear-gradient(135deg,#3d0a0a,#1e0505)',
        desc: 'PASSIVO — Reduz em 1 todo o dano físico recebido (mínimo 1). Imune ao dano de bots.'
      }
    ]
  },
  {
    id: 'mely',
    name: 'MELY',
    title: 'A Exo-Guerreira',
    race: 'Humana · Dissidência Gaia',
    img: 'mely.jpg',
    color: '#148f77',
    role: 'support',
    roleLabel: 'Suporte',
    quote: '"A tecnologia serve à natureza, nunca ao contrário."',
    lore: 'Filha da Dissidência Gaia, uma das primeiras gerações de humanos não-terranos. Sua sensibilidade e força de vontade a tornaram capaz de dominar a exoarmadura experimental — uma unidade de combate que se adapta ao usuário em tempo real. Apenas aqueles com determinação inabalável conseguem pilotá-la.',
    stats: {
      vida: 8,
      fisico: 2,
      armadura: 2,
      magia: 2,
      resistencia: 2,
      velocidade: 1
    },
    special: null,
    abilities: [
      {
        name: 'Proteção Máxima',
        type: 'buff',
        icon: '🛡️',
        mov: 1,
        desc: 'Mely ou um aliado adjacente ganha +2 Armadura e +2 Resistência por 2 turnos.',
        tags: [
          'Buff',
          'Aliado ou si',
          '2 turnos'
        ]
      },
      {
        name: 'Raio Laser',
        type: 'magic',
        icon: '🔆',
        mov: 1,
        desc: '1 ataque mágico à distância. Alcance: 2. (4x) Crítico: +1 dano.',
        tags: [
          'Mágico',
          'Alc. 2',
          '(4x) Crítico'
        ]
      },
      {
        name: 'Explosão de Energia',
        type: 'magic',
        icon: '💥',
        mov: 1,
        desc: '1 ataque mágico −1 dado atingindo a área de Mely e todas as adjacentes simultaneamente.',
        tags: [
          'Mágico',
          'Área',
          '−1 Dado'
        ]
      }
    ],
    powers: [
      {
        pp: 1,
        active: false,
        name: 'Análise de Combate',
        icon: '📊',
        art: 'linear-gradient(135deg,#004a40,#002820)',
        desc: 'PASSIVO — No início de cada turno, Mely sabe o HP exato de todos os heróis no tabuleiro.'
      },
      {
        pp: 1,
        active: true,
        name: 'Pulso de Repulsa',
        icon: '🌊',
        art: 'linear-gradient(135deg,#005540,#002a20)',
        desc: 'ATIVO — Empurra todos os inimigos na mesma área 1 área para longe. Cada um recebe 1 dano mágico. Mov: 0'
      },
      {
        pp: 2,
        active: true,
        name: 'Overclocking',
        icon: '🔋',
        art: 'linear-gradient(135deg,#006650,#003328)',
        desc: 'ATIVO — Mely usa 2 cartas de ação em sequência. Após a segunda ação, recebe 2 de dano pela sobrecarga. Mov: 1'
      },
      {
        pp: 2,
        active: false,
        name: 'Protocolo de Emergência',
        icon: '🚨',
        art: 'linear-gradient(135deg,#004d3d,#002620)',
        desc: 'PASSIVO — Quando qualquer aliado cair para 3 HP ou menos, Mely usa Proteção Máxima nele como reação (1× por turno).'
      }
    ]
  },
  {
    id: 'dowsher',
    name: 'DOWSHER',
    title: 'Príncipe das Sombras',
    race: 'Humano · Federação',
    img: 'dowsher.jpg',
    color: '#6c3483',
    role: 'dark',
    roleLabel: 'Mago Sombrio',
    quote: '"Tudo o que existe pode ser dobrado à minha vontade."',
    lore: 'Príncipe das sombras, senhor da matéria escura, herdeiro do poder Imperial. Dowsher brinca na Arena com seu domínio sobre o visível e o invisível. Filho do grande Imperador, arrisca-se em busca de fama. Sua vaidade e arrogância são suas maiores fraquezas.',
    stats: {
      vida: 7,
      fisico: 0,
      armadura: 1,
      magia: 3,
      resistencia: 1,
      velocidade: 1
    },
    special: null,
    abilities: [
      {
        name: 'Buraco Negro',
        type: 'control',
        icon: '🕳️',
        mov: 1,
        desc: 'Atrai todos os inimigos adjacentes para a área de Dowsher. Cada um recebe 1 dano mágico. Alcance: 1.',
        tags: [
          'Área',
          'Puxar',
          '1 Dano',
          'Alc. 1'
        ]
      },
      {
        name: 'Oscilação Cósmica',
        type: 'magic',
        icon: '✨',
        mov: 1,
        desc: '1 ataque mágico. (3x) Dowsher se teletransporta para área adjacente ao alvo após o ataque.',
        tags: [
          'Mágico',
          '(3x) Teleporte'
        ]
      },
      {
        name: 'Matéria Negra',
        type: 'control',
        icon: '🌫️',
        mov: 1,
        desc: 'Cria zona de escuridão em área adjacente (alc. 1). Inimigos têm −1 dado de ataque e −1 movimento por 2 turnos.',
        tags: [
          'Debuff em área',
          'Alc. 1',
          '2 turnos'
        ]
      }
    ],
    powers: [
      {
        pp: 1,
        active: false,
        name: 'Ilusão de Grandeza',
        icon: '🪞',
        art: 'linear-gradient(135deg,#2a0a40,#150520)',
        desc: 'PASSIVO — Uma vez por turno quando atacado, Dowsher pode "aparecer" em área adjacente: o atacante deve rerolar o ataque.'
      },
      {
        pp: 1,
        active: true,
        name: 'Gravitação Reversa',
        icon: '↕️',
        art: 'linear-gradient(135deg,#330d4d,#1a0628)',
        desc: 'ATIVO — Empurra todos os inimigos em áreas adjacentes 2 espaços para longe. Sem dados necessários. Mov: 0'
      },
      {
        pp: 2,
        active: true,
        name: 'Toque da Morte',
        icon: '☠️',
        art: 'linear-gradient(135deg,#3d0a55,#1e052a)',
        desc: 'ATIVO — 1 ataque mágico a alcance 1. Se dano ≥ 4, Queima de Mana dupla (descarta 2 cartas). Mov: 1'
      },
      {
        pp: 2,
        active: false,
        name: 'Presença Sombria',
        icon: '🌑',
        art: 'linear-gradient(135deg,#2d0840,#160420)',
        desc: 'PASSIVO — Inimigos que iniciem turno adjacentes a Dowsher têm −1 dado em seu primeiro ataque daquele turno.'
      }
    ]
  }
];
