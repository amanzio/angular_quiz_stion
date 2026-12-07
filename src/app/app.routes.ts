import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path:'',
        redirectTo:'leaderboard',
        pathMatch: 'full'
    },
    {
        path:'question',
        children : [
            {
                path: ':id',
                loadComponent: () => import('./page/question-display/question-display').then(m=>m.QuestionDisplay)
            }
        ]
    },
    {
        path:'add',
        loadComponent: () => import('./page/create-question/create-question').then(m=>m.CreateQuestion)
    },
    // {
    //     path: 'leaderboard',
    //     loadComponent: ()=>import('./page/leaderboard/leaderboard').then(m=>m.Leaderboard)
    // },
    {
        path: '**',
        redirectTo: 'leaderboard',
        pathMatch: 'full'
    }
];
