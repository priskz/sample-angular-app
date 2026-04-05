import { Routes } from '@angular/router'

export const routes: Routes = [
	{
		path: 'auth',
		loadChildren: () => import('./feature/auth/auth.routes').then(m => m.authRoutes),
	},
	{
		path: 'account',
		loadChildren: () => import('./feature/account/account.routes').then(m => m.accountRoutes),
	},
	{
		path: '',
		loadComponent: () => import('./feature/home/home.component').then(m => m.HomeComponent),
	},
	{
		path: '**',
		loadComponent: () => import('./feature/not-found/not-found.component').then(m => m.NotFoundComponent),
	},
]
