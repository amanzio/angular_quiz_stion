import { HttpClient, httpResource, HttpResourceRef } from '@angular/common/http';
import { inject, Service, Signal } from '@angular/core';
import { QuestionCreateDto, QuestionDto } from '../dto/question.dto';
import { Observable } from 'rxjs';

@Service()
export class Db {
  private readonly _url = "http://localhost:3000/questions";
  private readonly _http = inject(HttpClient)

  
  findAll(): HttpResourceRef<QuestionDto[]> {
    return httpResource<QuestionDto[]>(() => this._url, { defaultValue: [] })
  }

  findById(id: Signal<number>) {
    return httpResource<QuestionDto>(() => `${this._url}/${id()}`);
  }

  delete(id: string): Observable<void> {
    return this._http.delete<void>(`${this._url}/${id}`);
  }

  add(newQuestion: QuestionCreateDto): Observable<QuestionDto> {
    return this._http.post<QuestionDto>(this._url, newQuestion);
  }

}