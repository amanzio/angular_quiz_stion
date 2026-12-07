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
