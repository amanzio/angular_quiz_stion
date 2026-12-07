import { Component, inject, signal } from '@angular/core';
import { RouterOutlet, RouterLinkWithHref, Router } from '@angular/router';
import { Db as DbService } from './service/db';
import { firstValueFrom } from 'rxjs';

@Component({
  imports: [RouterOutlet, RouterLinkWithHref],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('quiz_stion');
  protected readonly _router = inject(Router);
  protected readonly _dbService = inject(DbService);

    loading = signal(false);

  async goToRandomQuestion(): Promise<void> {
    this.loading.set(true);
    const question = await firstValueFrom(this._dbService.getRandomQuestion());
    this.loading.set(false);
    this._router.navigate(['/question', question.id]);
  }
}
