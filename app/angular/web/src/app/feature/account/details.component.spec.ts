import { describe, it, expect, beforeEach } from 'vitest'
import { TestBed } from '@angular/core/testing'
import { DetailsComponent } from './details.component'
import { MeService } from '~/app/core/service'

describe('DetailsComponent', () =>
{
	let component: DetailsComponent

	beforeEach(async () =>
	{
		await TestBed.configureTestingModule({
			imports: [DetailsComponent],
		}).compileComponents()

		const fixture = TestBed.createComponent(DetailsComponent)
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

	describe('form is initialized with guest user', () =>
	{
		it('should have null values for guest fields', () =>
		{
			// Assert
			expect(component.detailsForm.value.username).toBeNull()
			expect(component.detailsForm.value.first_name).toBeNull()
			expect(component.detailsForm.value.last_name).toBeNull()
		})
	})

	describe('form is initialized with logged-in user', () =>
	{
		it('should populate fields from MeService data', async () =>
		{
			// Init
			const meService = TestBed.inject(MeService)
			meService.login({ email: 'test@test.com', password: 'pass' })

			// Action — recreate component after login
			const fixture = TestBed.createComponent(DetailsComponent)
			const loggedInComponent = fixture.componentInstance
			fixture.detectChanges()

			// Assert
			expect(loggedInComponent.detailsForm.value.username).toBe('mock_user')
			expect(loggedInComponent.detailsForm.value.first_name).toBe('Mock')
			expect(loggedInComponent.detailsForm.value.last_name).toBe('User')
		})
	})

	describe('onSubmit is called', () =>
	{
		it('should update the user data via MeService', () =>
		{
			// Init
			const meService = TestBed.inject(MeService)
			meService.login({ email: 'test@test.com', password: 'pass' })

			// Action
			component.detailsForm.patchValue({
				first_name: 'Updated',
				last_name: 'Name',
			})
			component.onSubmit()

			// Assert
			expect(meService.data().first_name).toBe('Updated')
			expect(meService.data().last_name).toBe('Name')
		})
	})
})
