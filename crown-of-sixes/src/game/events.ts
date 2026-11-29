// Crown of Sixes — Event Library
// Each event has 2-3 choices. Each choice maps to an `effect` payload that
// the GameContext reducer (RESOLVE_EVENT_CHOICE) knows how to apply.
// This keeps EventScreen purely presentational and keeps all game-state
// mutation centralized in the reducer, same pattern as the rest of the game.

export type EventEffectType =
  | 'gold'                 // amount: number (can be negative)
  | 'apply_seal'           // seal: DiceSeal, target: 'weakest' | 'strongest' | 'random'
  | 'corrupt_all'          // amount: number (can be negative = cleanse)
  | 'corrupt_random_die'   // amount: number
  | 'destroy_random_die'   // (sacrifice a die permanently for this run)
  | 'gain_xp_all'          // amount: number
  | 'upgrade_random_hand'  // levels: number
  | 'grant_consumable'     // id: string
  | 'grant_void_relic'     // id: string (one of the 4 void relics)
  | 'remove_relic'         // (removes a random owned relic)
  | 'gain_material'        // material: string, target: 'random'
  | 'extra_roll_this_run'  // amount: number (adds to maxRolls)
  | 'noop';                // flavor-only choice, nothing happens

export interface EventChoice {
  id: string;
  label: string;
  description: string;
  effect: EventEffectType;
  payload?: Record<string, any>;
  resultText: string; // shown after resolution; may include {amount} placeholder handled by caller if needed
}

export interface EventDef {
  id: string;
  title: string;
  flavorText: string;
  choices: EventChoice[];
}

export const EVENTS_DB: EventDef[] = [
  {
    id: 'rift_anomaly',
    title: 'Anomalia Detectada',
    flavorText:
      'Você encontra uma fenda sub-dimensional. O ar parece metálico. Sussurros pedem por um sacrifício ou oferecem fortunas perigosas.',
    choices: [
      {
        id: 'gold',
        label: 'Aceitar Ouro Corrompido',
        description: 'Ganha +25 Ouro, mas arrisca sua bússola moral.',
        effect: 'gold',
        payload: { amount: 25 },
        resultText: 'Você aceita o pacto mercenário. +25 Ouro.',
      },
      {
        id: 'blood_seal',
        label: 'Pacto de Sangue',
        description: 'Aplica um Selo de Sangue em um dado (x1.5 Mult perene).',
        effect: 'apply_seal',
        payload: { seal: 'blood_seal', target: 'weakest' },
        resultText: 'Seu dado mais fraco foi banhado com um Selo de Sangue (+x1.5 Mult).',
      },
      {
        id: 'skip',
        label: 'Ignorar Anomalia',
        description: 'Você segue em frente sem se arriscar.',
        effect: 'noop',
        resultText: 'Você passa silenciosamente pela anomalia. Nada perturbado.',
      },
    ],
  },
  {
    id: 'wandering_merchant',
    title: 'Mercador Errante',
    flavorText:
      'Uma figura encapuzada estende a mão entre as sombras, oferecendo trocas que cheiram a enxofre e oportunidade.',
    choices: [
      {
        id: 'sell_relic',
        label: 'Vender uma Relíquia ao Acaso',
        description: 'Perde uma relíquia aleatória, mas recebe 40 Ouro em troca.',
        effect: 'remove_relic',
        payload: { goldReward: 40 },
        resultText: 'O mercador arranca uma de suas relíquias e entrega uma bolsa pesada de ouro. +40 Ouro.',
      },
      {
        id: 'buy_consumable',
        label: 'Comprar Executável Misterioso',
        description: 'Gasta 20 Ouro para receber um consumível aleatório gratuito.',
        effect: 'grant_consumable',
        payload: { cost: 20, random: true },
        resultText: 'Você recebe um executável misterioso em troca de seu ouro.',
      },
      {
        id: 'decline',
        label: 'Recusar a Oferta',
        description: 'Você não confia no mercador.',
        effect: 'noop',
        resultText: 'Você dá as costas. O mercador desaparece nas sombras sem dizer palavra.',
      },
    ],
  },
  {
    id: 'corrupted_shrine',
    title: 'Santuário Corrompido',
    flavorText:
      'Um altar de pedra negra pulsa com energia instável. Tocá-lo pode purificar ou amaldiçoar seus dados.',
    choices: [
      {
        id: 'cleanse',
        label: 'Purificar os Dados',
        description: 'Remove 30 de Corrupção de todos os dados.',
        effect: 'corrupt_all',
        payload: { amount: -30 },
        resultText: 'Uma luz fria varre seus dados. -30 Corrupção em todos eles.',
      },
      {
        id: 'embrace',
        label: 'Abraçar o Caos',
        description: 'Todos os dados ganham +25 Corrupção, mas você recebe um dado de Vidro grátis.',
        effect: 'corrupt_all',
        payload: { amount: 25, grantMaterial: 'glass' },
        resultText: 'Energia corrosiva percorre seus dados. +25 Corrupção, mas um deles agora é de Vidro.',
      },
      {
        id: 'leave',
        label: 'Recuar do Altar',
        description: 'Melhor não mexer com isso.',
        effect: 'noop',
        resultText: 'Você recua. O altar volta a dormir em silêncio.',
      },
    ],
  },
  {
    id: 'void_whisper',
    title: 'Sussurro do Vazio',
    flavorText:
      'Uma voz sem origem oferece poder absoluto — pelo preço de uma maldição permanente em sua run.',
    choices: [
      {
        id: 'accept_void',
        label: 'Aceitar o Poder do Vazio',
        description: 'Recebe uma Relíquia do Vazio aleatória (poder colossal + maldição).',
        effect: 'grant_void_relic',
        resultText: 'O Vazio se entranha em você. Uma Relíquia do Vazio agora é sua — para o bem ou para o mal.',
      },
      {
        id: 'resist',
        label: 'Resistir ao Sussurro',
        description: 'Você resiste e ganha +15 Ouro por sua força de vontade.',
        effect: 'gold',
        payload: { amount: 15 },
        resultText: 'Você resiste à tentação. O Vazio recua, deixando 15 Ouro para trás como zombaria.',
      },
    ],
  },
  {
    id: 'training_grounds',
    title: 'Câmara de Treinamento',
    flavorText:
      'Uma sala antiga com runas de aprendizado gravadas no chão. Seus dados podem evoluir aqui.',
    choices: [
      {
        id: 'train_all',
        label: 'Treinar Todos os Dados',
        description: 'Todos os dados ativos ganham +20 XP.',
        effect: 'gain_xp_all',
        payload: { amount: 20 },
        resultText: 'Seus dados brilham levemente — todos ganharam +20 de experiência.',
      },
      {
        id: 'study_hand',
        label: 'Estudar uma Combinação',
        description: 'Uma combinação de mão aleatória sobe 1 nível instantaneamente.',
        effect: 'upgrade_random_hand',
        payload: { levels: 1 },
        resultText: 'Você domina uma nova técnica de combinação. Uma mão foi promovida de nível.',
      },
      {
        id: 'skip_training',
        label: 'Ignorar a Câmara',
        description: 'Seguir em frente sem perder tempo.',
        effect: 'noop',
        resultText: 'Você decide que não há tempo para treino agora.',
      },
    ],
  },
  {
    id: 'collapsing_vault',
    title: 'Cofre em Colapso',
    flavorText:
      'Um cofre antigo racha diante de você, prestes a desabar. Há tesouro lá dentro, mas o tempo é curto.',
    choices: [
      {
        id: 'grab_gold',
        label: 'Pegar o Ouro Rápido',
        description: 'Ganha 35 Ouro, mas um dado aleatório sofre +15 Corrupção pela pressa.',
        effect: 'corrupt_random_die',
        payload: { amount: 15, goldReward: 35 },
        resultText: 'Você agarra o ouro e foge. +35 Ouro, mas um dado ficou marcado pela pressa (+15 Corrupção).',
      },
      {
        id: 'careful_extra_roll',
        label: 'Reforçar a Estrutura com Cuidado',
        description: 'Ganha +1 rolagem máxima permanente nesta run, sem ouro.',
        effect: 'extra_roll_this_run',
        payload: { amount: 1 },
        resultText: 'Você reforça as vigas com cuidado. Sua run ganha +1 rolagem máxima por rodada, permanentemente.',
      },
      {
        id: 'flee',
        label: 'Fugir do Cofre',
        description: 'Mais seguro não arriscar.',
        effect: 'noop',
        resultText: 'O cofre desaba atrás de você. Você escapa ileso, mas de mãos vazias.',
      },
    ],
  },
  {
    id: 'masked_gambler',
    title: 'Apostador Mascarado',
    flavorText:
      'Uma figura sentada a uma mesa de jogo solitária convida você para uma aposta de tudo ou nada.',
    choices: [
      {
        id: 'bet_gold',
        label: 'Apostar Metade do seu Ouro',
        description: '50% de chance de dobrar seu ouro atual; 50% de chance de perder metade dele.',
        effect: 'gold',
        payload: { gamble: true },
        resultText: 'GAMBLE_RESULT',
      },
      {
        id: 'small_safe_bet',
        label: 'Aposta Segura e Pequena',
        description: 'Ganha garantidamente +10 Ouro, sem risco.',
        effect: 'gold',
        payload: { amount: 10 },
        resultText: 'Você faz uma aposta conservadora e sai com +10 Ouro garantido.',
      },
      {
        id: 'walk_away',
        label: 'Recusar a Mesa',
        description: 'Apostas não são para você hoje.',
        effect: 'noop',
        resultText: 'Você se afasta da mesa. O apostador mascarado dá de ombros.',
      },
    ],
  },
  {
    id: 'forge_of_materials',
    title: 'Forja Esquecida',
    flavorText:
      'Uma forja antiga ainda queima com brasas de outro tempo, capaz de transmutar a própria essência de um dado.',
    choices: [
      {
        id: 'temper_steel',
        label: 'Temperar com Aço',
        description: 'Um dado aleatório se torna um dado de Aço (bônus quando travado).',
        effect: 'gain_material',
        payload: { material: 'steel' },
        resultText: 'A forja envolve um de seus dados em aço temperado.',
      },
      {
        id: 'carve_wood',
        label: 'Esculpir em Madeira Antiga',
        description: 'Um dado aleatório se torna um dado de Madeira Entalhada (+50 Base quando envolvido na mão).',
        effect: 'gain_material',
        payload: { material: 'wood' },
        resultText: 'A madeira antiga se funde ao dado, entalhada com símbolos esquecidos.',
      },
      {
        id: 'leave_forge',
        label: 'Deixar a Forja Apagar',
        description: 'Você não confia em magia tão antiga.',
        effect: 'noop',
        resultText: 'Você se afasta. As brasas voltam a esmaecer lentamente.',
      },
    ],
  },
  {
    id: 'sacrificial_altar',
    title: 'Altar do Sacrifício',
    flavorText:
      'Um altar sangrento exige um pagamento em carne de dado. O que resta se torna mais forte.',
    choices: [
      {
        id: 'sacrifice',
        label: 'Sacrificar um Dado',
        description: 'Destrói permanentemente um dado aleatório nesta run, mas todos os outros ganham +40 XP.',
        effect: 'destroy_random_die',
        payload: { xpBonus: 40 },
        resultText: 'Um dado é consumido pelo altar. Os sobreviventes pulsam com nova força (+40 XP cada).',
      },
      {
        id: 'refuse',
        label: 'Recusar o Sacrifício',
        description: 'Nenhum dado será perdido hoje.',
        effect: 'noop',
        resultText: 'Você recusa. O altar volta à escuridão, insatisfeito.',
      },
    ],
  },
];

export function getRandomEvent(excludeId?: string): EventDef {
  const pool = excludeId ? EVENTS_DB.filter(e => e.id !== excludeId) : EVENTS_DB;
  return pool[Math.floor(Math.random() * pool.length)];
}
