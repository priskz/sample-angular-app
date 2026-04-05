import { TestBed } from '@angular/core/testing'
import { describe, it, expect, beforeEach } from 'vitest'
import { MeService } from './me.service'

describe('MeService', () =>
{
	let service: MeService

	beforeEach(() =>
	{
		TestBed.configureTestingModule({})
		service = TestBed.inject(MeService)
	})

	describe('initial state', () =>
	{
		it('should return idle status', () =>
		{
			expect(service.status()).toBe('idle')
		})

		it('should return a guest Me', () =>
		{
			expect(service.data().guest).toBe(true)
		})

		it('should report guest as true', () =>
		{
			expect(service.guest()).toBe(true)
		})
	})

	describe('load is called', () =>
	{
		it('should set status to loaded', () =>
		{
			// Action
			service.load()

			// Assert
			expect(service.status()).toBe('loaded')
		})
	})

	describe('login is called', () =>
	{
		it('should populate user data', () =>
		{
			// Action
			service.login({ email: 'test@example.com', password: 'secret' })

			// Assert
			expect(service.data().username).toBe('mock_user')
			expect(service.data().first_name).toBe('Mock')
			expect(service.data().email).toBe('test@example.com')
		})

		it('should set status to loaded', () =>
		{
			// Action
			service.login({ email: 'test@example.com' })

			// Assert
			expect(service.status()).toBe('loaded')
		})

		it('should report guest as false', () =>
		{
			// Action
			service.login({ email: 'test@example.com' })

			// Assert
			expect(service.guest()).toBe(false)
		})
	})

	describe('logout is called', () =>
	{
		it('should reset to guest state', () =>
		{
			// Init — log in first
			service.login({ email: 'test@example.com' })

			// Action
			service.logout()

			// Assert
			expect(service.data().guest).toBe(true)
			expect(service.guest()).toBe(true)
			expect(service.data().username).toBeNull()
		})

		it('should reset status to idle', () =>
		{
			// Init
			service.login({ email: 'test@example.com' })

			// Action
			service.logout()

			// Assert
			expect(service.status()).toBe('idle')
		})
	})

	describe('update is called', () =>
	{
		it('should merge provided fields with current data', () =>
		{
			// Init — log in first
			service.login({ email: 'test@example.com' })

			// Action
			service.update({ first_name: 'Updated', last_name: 'Name' })

			// Assert
			expect(service.data().first_name).toBe('Updated')
			expect(service.data().last_name).toBe('Name')
			expect(service.data().username).toBe('mock_user')
			expect(service.data().email).toBe('test@example.com')
		})

		it('should preserve fields not included in the update', () =>
		{
			// Init
			service.login({ email: 'test@example.com' })

			// Action
			service.update({ email: 'new@example.com' })

			// Assert
			expect(service.data().email).toBe('new@example.com')
			expect(service.data().first_name).toBe('Mock')
		})
	})
})
