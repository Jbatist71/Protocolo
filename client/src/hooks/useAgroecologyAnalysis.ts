import { useMemo } from 'react';

export interface DimensionScore {
  key: string;
  name: string;
  maxScore: number;
  score: number;
  percentage: number;
}

export interface IndicatorInfo {
  key: string;
  name: string;
  dimension: string;
  score: number;
}

export interface TransitionPhase {
  id: string;
  name: string;
  range: [number, number];
  color: string;
  bgColor: string;
  description: string;
}

export interface AnalysisResult {
  totalScore: number;
  maxScore: number;
  percentage: number;
  phase: TransitionPhase;
  dimensions: DimensionScore[];
  strengths: IndicatorInfo[];
  weaknesses: IndicatorInfo[];
  challenges: IndicatorInfo[];
}

const PHASES: TransitionPhase[] = [
  {
    id: 'convencional',
    name: 'Convencional',
    range: [0, 15],
    color: '#dc2626',
    bgColor: '#fee2e2',
    description: 'Alta dependência de insumos externos (químicos e sementes comerciais), monocultura ou baixa diversidade, solo frequentemente descoberto, foco na venda para atravessadores.'
  },
  {
    id: 'fase1',
    name: 'Fase 1: Racionalização',
    range: [16, 35],
    color: '#ea580c',
    bgColor: '#ffedd5',
    description: 'Início da redução do uso de agrotóxicos e adubos sintéticos. Primeiras experiências com adubação orgânica e rotação de culturas. A estrutura produtiva ainda é muito similar à convencional.'
  },
  {
    id: 'fase2',
    name: 'Fase 2: Substituição',
    range: [36, 55],
    color: '#0891b2',
    bgColor: '#cffafe',
    description: 'Adoção consolidada de insumos biológicos e orgânicos, muitos produzidos na propriedade (compostagem, caldas). Eliminação de algumas classes de agrotóxicos (ex: herbicidas). Aumento da diversificação e início da comercialização em feiras.'
  },
  {
    id: 'fase3',
    name: 'Fase 3: Redesenho',
    range: [56, 75],
    color: '#16a34a',
    bgColor: '#dcfce7',
    description: 'A propriedade é redesenhada com base em princípios ecológicos e envolve toda a família. Implantação de sistemas complexos como policultivos e agroflorestas (SAFs). Alta autonomia de insumos e sementes. Práticas de conservação de solo e água bem estabelecidas.'
  },
  {
    id: 'fase4',
    name: 'Fase 4: Consolidação',
    range: [76, 85],
    color: '#059669',
    bgColor: '#d1fae5',
    description: 'Sistema produtivo resiliente, autônomo e diversificado. Fortes vínculos com consumidores através de canais de comercialização direta e redes de confiança. A família é referência em agroecologia na sua comunidade.'
  }
];

const DIMENSIONS = [
  { key: 'A', name: 'Manejo do Solo e da Fertilidade', maxScore: 20 },
  { key: 'B', name: 'Agrobiodiversidade', maxScore: 15 },
  { key: 'C', name: 'Manejo de Pragas e Doenças', maxScore: 10 },
  { key: 'D', name: 'Recursos Hídricos e Energia', maxScore: 10 },
  { key: 'E', name: 'Autonomia e Dependência Externa', maxScore: 10 },
  { key: 'F', name: 'Social, Comercialização e Gestão', maxScore: 20 }
];

const INDICATORS = [
  { key: 'A1', name: 'Cobertura do Solo', dimension: 'A' },
  { key: 'A2', name: 'Uso de Adubos Químicos Sintéticos (NPK)', dimension: 'A' },
  { key: 'A3', name: 'Produção e Uso de Compostos/Biofertilizantes', dimension: 'A' },
  { key: 'A4', name: 'Manejo da Compactação e Erosão do Solo', dimension: 'A' },
  { key: 'B1', name: 'Diversificação de Culturas (Policultivos)', dimension: 'B' },
  { key: 'B2', name: 'Integração Lavoura-Pecuária-Floresta (ILPF)', dimension: 'B' },
  { key: 'B3', name: 'Preservação e Enriquecimento da Vegetação Nativa', dimension: 'B' },
  { key: 'C1', name: 'Uso de Agrotóxicos', dimension: 'C' },
  { key: 'C2', name: 'Uso de Práticas Alternativas (Caldas, Controle Biológico)', dimension: 'C' },
  { key: 'D1', name: 'Uso Racional e Conservação da Água', dimension: 'D' },
  { key: 'D2', name: 'Uso de Energia e Combustíveis Fósseis', dimension: 'D' },
  { key: 'E1', name: 'Autonomia de Sementes e Mudas', dimension: 'E' },
  { key: 'E2', name: 'Dependência de Insumos Externos', dimension: 'E' },
  { key: 'F1', name: 'Canais de Comercialização', dimension: 'F' },
  { key: 'F2', name: 'Agregação de Valor e Processamento', dimension: 'F' },
  { key: 'F3', name: 'Organização Social e Troca de Conhecimentos', dimension: 'F' },
  { key: 'F4', name: 'Gestão da Propriedade e Planejamento', dimension: 'F' }
];

export function useAgroecologyAnalysis(scores: { [key: string]: number }): AnalysisResult {
  return useMemo(() => {
    // Calculate total score
    const totalScore = Object.values(scores).reduce((sum, score) => sum + score, 0);
    const maxScore = 85;
    const percentage = (totalScore / maxScore) * 100;

    // Find current phase
    const phase = PHASES.find(p => totalScore >= p.range[0] && totalScore <= p.range[1]) || PHASES[0];

    // Calculate dimension scores
    const dimensions: DimensionScore[] = DIMENSIONS.map(dim => {
      const indicatorsInDim = INDICATORS.filter(ind => ind.dimension === dim.key);
      const dimScore = indicatorsInDim.reduce((sum, ind) => sum + (scores[ind.key] || 0), 0);
      return {
        key: dim.key,
        name: dim.name,
        maxScore: dim.maxScore,
        score: dimScore,
        percentage: (dimScore / dim.maxScore) * 100
      };
    });

    // Identify strengths (score >= 4), challenges (score 3), and weaknesses (score <= 2)
    const strengths: IndicatorInfo[] = [];
    const challenges: IndicatorInfo[] = [];
    const weaknesses: IndicatorInfo[] = [];

    INDICATORS.forEach(indicator => {
      const score = scores[indicator.key] || 0;
      const info: IndicatorInfo = {
        key: indicator.key,
        name: indicator.name,
        dimension: indicator.dimension,
        score
      };

      if (score >= 4) {
        strengths.push(info);
      } else if (score === 3) {
        challenges.push(info);
      } else if (score <= 2) {
        weaknesses.push(info);
      }
    });

    return {
      totalScore,
      maxScore,
      percentage,
      phase,
      dimensions,
      strengths,
      challenges,
      weaknesses
    };
  }, [scores]);
}
