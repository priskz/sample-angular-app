import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { Location } from '@angular/common'

@Component({
	selector: 'not-found',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<div class="flex items-center justify-center pt-5">
			<h2 class="text-xl font-semibold">Page Not Found</h2>
		</div>
	`,
})
export class NotFoundComponent
{
	private readonly _location = inject(Location)

	goBack(): void
	{
		this._location.back()
	}
}
