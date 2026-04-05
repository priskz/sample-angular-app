import { describe, it, expect, beforeEach } from 'vitest'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { GlobalNavComponent } from './global-nav.component'
import { MeService } from '~/app/core/service'
import { Me } from '~/app/domain'

describe('GlobalNavComponent', () =>
{
	let component: GlobalNavComponent

	beforeEach(async () =>
	{
		await TestBed.configureTestingModule({
			imports: [GlobalNavComponent],
			providers: [provideRouter([])],
		}).compileComponents()

		const fixture = TestBed.createComponent(GlobalNavComponent)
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

	describe('user is a guest', () =>
	{
		it('should return true for guest status', () =>
		{
			// Assert
			expect(component.me.guest()).toBe(true)
		})
	})

	describe('user is logged in', () =>
	{
		it('should return false for guest status', () =>
		{
			// Init
			const meService = TestBed.inject(MeService)

			// Action
			meService.login({ email: 'test@test.com', password: 'pass' })

			// Assert
			expect(meService.guest()).toBe(false)
			expect(meService.data().username).toBe('mock_user')
		})
	})

	describe('setPage is called', () =>
	{
		it('should update the current page and recalculate page buttons', () =>
		{
			// Action
			component.setPage(5)

			// Assert
			expect(component.page).toBe(5)
			expect(component.pages).toEqual([6, 7, 8])
		})
	})

	describe('logout is called', () =>
	{
		it('should reset the user to guest', () =>
		{
			// Init
			const meService = TestBed.inject(MeService)
			meService.login({ email: 'test@test.com', password: 'pass' })

			// Action
			component.logout()

			// Assert
			expect(meService.guest()).toBe(true)
		})
	})
})
