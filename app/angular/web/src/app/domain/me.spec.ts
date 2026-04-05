import { describe, it, expect } from 'vitest'
import { Me } from './me'

describe('Me', () =>
{
	describe('default construction', () =>
	{
		it('should return null for all fields', () =>
		{
			// Init
			const me = new Me()

			// Assert
			expect(me.id).toBeNull()
			expect(me.username).toBeNull()
			expect(me.first_name).toBeNull()
			expect(me.last_name).toBeNull()
			expect(me.email).toBeNull()
		})
	})

	describe('construction with data', () =>
	{
		it('should assign all provided fields', () =>
		{
			// Init
			const me = new Me({
				id: '1',
				username: 'mock_user',
				first_name: 'Mock',
				last_name: 'User',
				email: 'mock@example.com',
			})

			// Assert
			expect(me.id).toBe('1')
			expect(me.username).toBe('mock_user')
			expect(me.first_name).toBe('Mock')
			expect(me.last_name).toBe('User')
			expect(me.email).toBe('mock@example.com')
		})

		it('should default missing fields to null', () =>
		{
			// Init
			const me = new Me({ username: 'partial' })

			// Assert
			expect(me.id).toBeNull()
			expect(me.username).toBe('partial')
			expect(me.email).toBeNull()
		})
	})

	describe('guest accessor', () =>
	{
		it('should return true when username is null', () =>
		{
			// Init
			const me = new Me()

			// Assert
			expect(me.guest).toBe(true)
		})

		it('should return false when username is set', () =>
		{
			// Init
			const me = new Me({ username: 'mock_user' })

			// Assert
			expect(me.guest).toBe(false)
		})
	})
})
