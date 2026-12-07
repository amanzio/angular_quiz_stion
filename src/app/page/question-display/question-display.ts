import { Component, inject, input } from '@angular/core';
import { Db as DbService } from '../../service/db';

@Component({
  imports: [],
  selector: 'app-question-display',
  styleUrl: './question-display.css',
  templateUrl: './question-display.html',
})
export class QuestionDisplay {
  private readonly _dbService = inject(DbService);
  id = input.required<string>();
  questionDisplayed = this._dbService.findById(this.id);
}
