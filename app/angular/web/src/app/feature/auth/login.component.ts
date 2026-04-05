import { ChangeDetectionStrategy, Component, inject } from '@angular/core'
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms'
import { Router } from '@angular/router'
import { MeService } from '~/app/core/service'

@Component({
	selector: 'auth-login',
	standalone: true,
	imports: [ReactiveFormsModule],
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		<form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="flex flex-col items-center gap-4 pt-8">
			<div class="flex flex-col gap-1 w-72">
				<label class="text-sm font-medium text-gray-700">Email</label>
				<input
					formControlName="email"
					type="email"
					class="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
				/>
				@if (loginForm.controls.email.touched && loginForm.controls.email.errors)
				{
					@if (loginForm.controls.email.errors['required'])
					{
						<span class="text-red-500 text-xs">Required.</span>
					}
					@if (loginForm.controls.email.errors['email'])
					{
						<span class="text-red-500 text-xs">Must be a valid email address.</span>
					}
				}
			</div>
			<div class="flex flex-col gap-1 w-72">
				<label class="text-sm font-medium text-gray-700">Password</label>
				<input
					formControlName="password"
					type="password"
					class="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
				/>
				@if (loginForm.controls.password.touched && loginForm.controls.password.errors?.['required'])
				{
					<span class="text-red-500 text-xs">Required.</span>
				}
			</div>
			<button
				type="submit"
				[disabled]="loginForm.invalid"
				class="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
			>
				Login
			</button>
		</form>
	`,
})
export class LoginComponent
{
	private readonly _fb = inject(FormBuilder)
	private readonly _router = inject(Router)
	private readonly _me = inject(MeService)

	readonly loginForm = this._fb.group({
		email: ['', [Validators.required, Validators.email]],
		password: ['', Validators.required],
	})

	onSubmit(): void
	{
		// Attempt login
		this._me.login(this.loginForm.value as { email: string; password: string })

		// Navigate home
		this._router.navigate([''])
	}
}
