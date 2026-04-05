import { Routes } from '@angular/router'

export const accountRoutes: Routes = [
	{
		path: '',
		loadComponent: () => import('./details.component').then(m => m.DetailsComponent),
	},
]
