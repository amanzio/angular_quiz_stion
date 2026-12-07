import { Component, inject, input, OnChanges, signal, SimpleChanges, WritableSignal } from '@angular/core';
import { Db as DbService } from '../../service/db';

@Component({
  imports: [],
  selector: 'app-question-display',
  styleUrl: './question-display.css',
  templateUrl: './question-display.html',
})
export class QuestionDisplay implements OnChanges{
  private readonly _dbService = inject(DbService);
  id = input.required<string>();
  questionDisplayed = this._dbService.findById(this.id);
  selectedProposition: number | null = null;
  isCorrect: WritableSignal<boolean | null> = signal(null);

  selectProposition(prop: number) {
    this.selectedProposition = prop;
    this.checkAnswer();
  }

  checkAnswer() {
    if (this.selectedProposition && this.questionDisplayed.hasValue()) {
      this.isCorrect.set(this.selectedProposition === this.questionDisplayed.value().answer);
    } else {
      this.isCorrect.set(null);
    }
  }

  getProp(index:number) :string|undefined {
    if (index === 1){
      return this.questionDisplayed.value()?.prop1;
    } else if (index === 2) {
      return this.questionDisplayed.value()?.prop2;
    } else if (index === 3) {
      return this.questionDisplayed.value()?.prop3;
    } else if (index === 4) {
      return this.questionDisplayed.value()?.prop4;
    } else {
      return undefined;
    }
  };

  ngOnChanges(changes: SimpleChanges): void {
    this.isCorrect.set(null);
  }
}
