import { describe, it, expect, beforeEach } from 'vitest'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { LoginComponent } from './login.component'
import { MeService } from '~/app/core/service'

describe('LoginComponent', () =>
{
	let component: LoginComponent

	beforeEach(async () =>
	{
		await TestBed.configureTestingModule({
			imports: [LoginComponent],
			providers: [provideRouter([])],
		}).compileComponents()

		const fixture = TestBed.createComponent(LoginComponent)
		component = fixture.componentInstance
		fixture.detectChanges()
	})

	describe('component is created', () =>
	{
		it('should create successfully', () =>
		{
			// Assert
			expect(component).toBeTruthy()
		})
	})

	describe('form is initialized', () =>
	{
		it('should have empty email and password fields', () =>
		{
			// Assert
			expect(component.loginForm.value.email).toBe('')
			expect(component.loginForm.value.password).toBe('')
		})

		it('should be invalid when empty', () =>
		{
			// Assert
			expect(component.loginForm.valid).toBe(false)
		})
	})

	describe('valid credentials are provided', () =>
	{
		it('should submit and log the user in', () =>
		{
			// Init
			const meService = TestBed.inject(MeService)

			// Action
			component.loginForm.setValue({ email: 'test@test.com', password: 'password' })
			component.onSubmit()

			// Assert
			expect(meService.guest()).toBe(false)
			expect(meService.data().email).toBe('test@test.com')
		})
	})

	describe('email validation', () =>
	{
		it('should reject an invalid email', () =>
		{
			// Action
			component.loginForm.controls.email.setValue('not-an-email')

			// Assert
			expect(component.loginForm.controls.email.errors?.['email']).toBeTruthy()
		})
	})
})
