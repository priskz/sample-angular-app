import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { MeService } from '~/app/core/service'

@Component({
	selector: 'account-details',
	standalone: true,
	imports: [ReactiveFormsModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<form [formGroup]="detailsForm" (ngSubmit)="onSubmit()" class="flex flex-col items-center gap-4 pt-8">
			<div class="flex flex-col gap-1 w-72">
				<label class="text-sm font-medium text-gray-700">Username</label>
				<input
					formControlName="username"
					class="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
				/>
			</div>
			<div class="flex flex-col gap-1 w-72">
				<label class="text-sm font-medium text-gray-700">First Name</label>
				<input
					formControlName="first_name"
					class="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
				/>
			</div>
			<div class="flex flex-col gap-1 w-72">
				<label class="text-sm font-medium text-gray-700">Last Name</label>
				<input
					formControlName="last_name"
					class="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
				/>
			</div>
			<div class="flex flex-col gap-1 w-72">
				<label class="text-sm font-medium text-gray-700">Password</label>
				<input
					formControlName="password"
					type="password"
					class="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
				/>
			</div>
			<div class="flex flex-col gap-1 w-72">
				<label class="text-sm font-medium text-gray-700">Confirm Password</label>
				<input
					formControlName="password_confirmation"
					type="password"
					class="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
				/>
			</div>
			<button
				type="submit"
				[disabled]="detailsForm.invalid"
				class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
			>
				Update
			</button>
		</form>
	`,
})
export class DetailsComponent
{
	private readonly _fb = inject(FormBuilder)
	private readonly _me = inject(MeService)

	readonly detailsForm = this._fb.group({
		username: [this._me.data().username, [Validators.required]],
		first_name: [this._me.data().first_name, Validators.required],
		last_name: [this._me.data().last_name, Validators.required],
		password: [''],
		password_confirmation: [''],
	})

	onSubmit(): void
	{
		// Update user data
		this._me.update(this.detailsForm.value as Partial<{ first_name: string; last_name: string; email: string }>)
	}
}
