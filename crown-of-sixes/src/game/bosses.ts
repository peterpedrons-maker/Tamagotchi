import { BossPhase } from '../types/game';

export interface BossDef {
  id: BossPhase;
  name: string;
  shortHud: string; // short label for the in-game HUD chip
  description: string; // shown on the boss_intro screen
}

export const BOSSES_DB: Record<BossPhase, BossDef> = {
  the_void: {
    id: 'the_void',
    name: 'O VAZIO',
    shortHud: 'Boss: 1s subtraem pontos',
    description: 'Dados com valor 1 subtraem pontos em vez de somar.',
  },
  the_wall: {
    id: 'the_wall',
    name: 'O MURO',
    shortHud: 'Boss: Máx. 2 rolagens',
    description: 'Você só pode rolar os dados no máximo 2 vezes nesta rodada.',
  },
  the_chains: {
    id: 'the_chains',
    name: 'AS CORRENTES',
    shortHud: 'Boss: Travas bloqueadas',
    description: 'Os dados não podem ser travados (locked) durante este confronto.',
  },
  the_needle: {
    id: 'the_needle',
    name: 'A AGULHA',
    shortHud: 'Boss: Combos pequenos penalizados',
    description:
      'Mãos com menos de 3 dados envolvidos (Solo Die ou Double) sofrem -75% no Score Base. Vá atrás de combinações maiores.',
  },
  the_glitch: {
    id: 'the_glitch',
    name: 'A FALHA',
    shortHud: 'Boss: Travas aleatórias',
    description: 'A cada rolagem, cada dado tem 50% de chance de travar ou destravar sozinho.',
  },
  the_black_hole: {
    id: 'the_black_hole',
    name: 'O BURACO NEGRO',
    shortHud: 'Boss: 1 dado consumido',
    description: 'Um dos seus dados é consumido pelo vazio no início do confronto e fica indisponível.',
  },
  the_taxes: {
    id: 'the_taxes',
    name: 'OS IMPOSTOS',
    shortHud: 'Boss: Ímpares custam ouro',
    description: 'Toda vez que um dado é rolado com valor ímpar, você perde $1.',
  },
};

export function getBossDef(phase: BossPhase | null): BossDef | null {
  if (!phase) return null;
  return BOSSES_DB[phase] || null;
}

export const ALL_BOSS_PHASES: BossPhase[] = [
  'the_void',
  'the_wall',
  'the_chains',
  'the_needle',
  'the_glitch',
  'the_black_hole',
  'the_taxes',
];
