import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Service, Signal } from '@angular/core';
import { QuestionCreateDtoRelaxed, QuestionDtoRelaxed } from '../dto/question.dto';
import { map, Observable } from 'rxjs';

@Service()
export class Db {
  private readonly _url = "http://localhost:3000/questions";
  private readonly _http = inject(HttpClient)

  findAll(): HttpResourceRef<QuestionDtoRelaxed[]> {
    return httpResource<QuestionDtoRelaxed[]>(() => this._url, { defaultValue: [] })
  }

  findById(id: Signal<string>) {
    return httpResource<QuestionDtoRelaxed>(() => `${this._url}/${id()}`);
  }

  delete(id: string): Observable<void> {
    return this._http.delete<void>(`${this._url}/${id}`);
  }

  add(newQuestion: QuestionCreateDtoRelaxed): Observable<QuestionDtoRelaxed> {
    return this._http.post<QuestionDtoRelaxed>(this._url, newQuestion);
  }

  getRandomQuestion(): Observable<QuestionDtoRelaxed> {
    return this._http.get<QuestionDtoRelaxed[]>(this._url).pipe(
      map(questions => {
        const randomIndex = Math.floor(Math.random() * questions.length);
        return questions[randomIndex];
      })
    );
  }
}