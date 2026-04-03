import { Routes } from '@angular/router';

export const routes: Routes = [
    {
        path: '', redirectTo: '/login', pathMatch: 'full'
    },
    {
        path: 'figmaExl',
        loadComponent: () => import('./figma-exl/figma-exl').then(m => m.FigmaExl)
    },
    {
        path: 'login',
        loadComponent: () => import('./figma-login/figma-login').then(m => m.FigmaLogin)
    }
];
