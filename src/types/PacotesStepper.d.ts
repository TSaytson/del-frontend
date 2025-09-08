export interface Hotel {
    nome?: string;
    itensIncluso?: boolean;
    itensArray?: string[];
    qtdNoites?: string;
    qtdAdultos?: string;
    possuiCriancas?: boolean;
    qtdCriancas?: string;
}

export interface PacotesHotelStepProps {
    stepTitle?: string;
    title?: string;
    hotel?: Hotel[];
    isActive?: boolean;
    isFirst?: boolean;
    onClick?: () => void;
}
export interface PacotesStepProps {
    stepTitle?: string;
    title?: string;
    subtitle01?: string;
    subtitle02?: string;
    subtitleSeparador?: boolean;
    item?: string;
    itemIncluder?: string;
    iconCheck?: boolean;
    icones?: boolean;
    arrowItem?: boolean;
    tipoIcone?: number;
    isActive?: boolean;
    isFirst?: boolean;
    onClick?: () => void;
  }