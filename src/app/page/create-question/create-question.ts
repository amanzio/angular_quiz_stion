import { Component, inject, signal } from '@angular/core';
import { Db as DbService } from '../../service/db';
import { QuestionCreateDtoRelaxed } from '../../dto/question.dto';
import { form, required, FormRoot, FormField, min, max } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { Router } from '@angular/router';

@Component({
  imports: [FormRoot, FormField],
  selector: 'app-create-question',
  styleUrl: './create-question.css',
  templateUrl: './create-question.html',
})
export class CreateQuestion {
  private readonly _router = inject(Router);
  private readonly _dbService = inject(DbService);
  newQuestion = signal<QuestionCreateDtoRelaxed>({
    stmt: '',
    answer: -1,
    prop1: '',
    prop2: '',
    prop3: '',
    prop4: '',
  });

  formCreateQuestion = form(this.newQuestion,
    (model) => {
      required(model.stmt, { message: 'Enoncé de question manquante!' });

      required(model.answer, { message: 'Réponse à la question manquante!' });
      
      min(model.answer, 1, {message: 'Donner une réponse entre 1,2,3 ou 4, pas en dessous!'})
      max(model.answer, 4, {message: 'Donner une réponse entre 1,2,3 ou 4, pas au dessus!'})

      required(model.prop1, { message: 'Donner une proposition 1!' });
      required(model.prop2, { message: 'Donner une proposition 2!' });
      required(model.prop3, { message: 'Donner une proposition 3!' });
      required(model.prop4, { message: 'Donner une proposition 4!' });

    },
    {
      submission: {
        action: async (fields) => {
          let validNewQuestion = fields().value();
          const created = await firstValueFrom(this._dbService.add(validNewQuestion));
          this._router.navigate([`/question/${created.id}`]);
        }
      }
    }
  )
}