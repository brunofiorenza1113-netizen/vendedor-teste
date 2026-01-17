
export enum SegmentType {
  MODA = 'Moda/Varejo/Beleza',
  IMOVEIS = 'Imóveis/Automóveis/Alto Padrão',
  SAUDE = 'Saúde/Dentista/Estética',
  B2B = 'B2B/Serviços/Software',
  CURSOS = 'Cursos Online/Infoprodutos',
  OUTROS = 'Outro'
}

export enum StrategyType {
  ESCASSEZ = 'Escassez',
  URGENCIA = 'Urgência',
  PROVA_SOCIAL = 'Prova Social',
  AUTORIDADE = 'Autoridade',
  DESCONTO = 'Desconto/Condição Especial',
  EMPATIA = 'Empatia/Quebra de Objeção'
}

export interface SalesInputs {
  clientName: string;
  segment: SegmentType;
  product: string;
  objection: string;
  strategy: StrategyType;
}

export interface GeneratedMessage {
  id: string;
  content: string;
  timestamp: number;
  inputs: SalesInputs;
}
