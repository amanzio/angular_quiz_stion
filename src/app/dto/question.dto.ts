export interface QuestionDto {
    id:number;
    stmt: string;
    answer: number[];
    propositions: PropositionDto[];
    difficulty?:number; // Optionnaly include gradient of scores.
}

export type QuestionCreateDto = Omit<QuestionDto, 'id'>

export interface PropositionDto {
    text: string;
    image?: string; // Optionally includes an image URL.
}

// relaxed question formatto devlop faster.
export interface QuestionDtoRelaxed {
    id:number;
    stmt: string;
    answer: number;
    prop1: string;
    prop2: string;
    prop3: string;
    prop4: string;
}

export type QuestionCreateDtoRelaxed = Omit<QuestionDtoRelaxed, 'id'>