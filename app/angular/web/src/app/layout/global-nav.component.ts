import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { Router, RouterLink } from '@angular/router'
import { MeService } from '~/app/core/service'

@Component({
	selector: 'global-nav',
	standalone: true,
	imports: [RouterLink],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<nav class="flex items-center justify-between bg-blue-600 px-4 py-2 text-white">
			<div class="flex items-center gap-2">
				<a routerLink="" class="px-3 py-1 hover:bg-blue-700 rounded">Home</a>
			</div>
			<div class="flex items-center gap-2">
				@for (page of pages; track page)
				{
					<button
						class="px-3 py-1 hover:bg-blue-700 rounded"
						(click)="setPage(page)"
					>
						Page {{ page }}
					</button>
				}
			</div>
			<div class="flex items-center gap-2">
				@if (me.guest())
				{
					<a routerLink="auth/login" class="px-3 py-1 hover:bg-blue-700 rounded">Login</a>
				}
				@else
				{
					<span class="px-3 py-1">Hello, {{ me.data().username }}!</span>
					<a routerLink="/account" class="px-3 py-1 hover:bg-blue-700 rounded">Account</a>
					<button
						class="px-3 py-1 hover:bg-blue-700 rounded"
						(click)="logout()"
					>
						Log Out
					</button>
				}
			</div>
		</nav>
	`,
})
export class GlobalNavComponent
{
	readonly me = inject(MeService)
	private readonly _router = inject(Router)

	page = 1
	pages = [2, 3, 4]

	setPage(page: number): void
	{
		this.page = page
		this._setPages()
	}

	logout(): void
	{
		this.me.logout()
		this._router.navigate([''])
	}

	private _setPages(): void
	{
		// Build page buttons
		const pages: number[] = []

		for(let i = 1; i <= 3; i++)
		{
			pages.push(this.page + i)
		}

		this.pages = pages
	}
}
