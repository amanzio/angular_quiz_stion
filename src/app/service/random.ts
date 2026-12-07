import { Service } from '@angular/core';

@Service()
export class Random {
    generateRandomNumber(min: number, max: number): number {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}