import { describe, it, expect } from 'vitest'
import { User } from './user'

describe('User', () =>
{
	describe('default construction', () =>
	{
		it('should return Guest defaults', () =>
		{
			// Init
			const user = new User()

			// Assert
			expect(user.id).toBeNull()
			expect(user.username).toBe('Guest')
			expect(user.email).toBe('')
			expect(user.first_name).toBe('')
			expect(user.last_name).toBe('')
			expect(user.created_at).toBeNull()
			expect(user.updated_at).toBeNull()
			expect(user.deleted_at).toBeNull()
		})
	})

	describe('construction with data', () =>
	{
		it('should assign all provided fields', () =>
		{
			// Init
			const user = new User({
				id: 42,
				username: 'jdoe',
				email: 'jdoe@example.com',
				first_name: 'John',
				last_name: 'Doe',
				created_at: '2026-01-01 00:00:00',
				updated_at: '2026-02-01 00:00:00',
				deleted_at: null,
			})

			// Assert
			expect(user.id).toBe(42)
			expect(user.username).toBe('jdoe')
			expect(user.email).toBe('jdoe@example.com')
			expect(user.first_name).toBe('John')
			expect(user.last_name).toBe('Doe')
			expect(user.created_at).toBe('2026-01-01 00:00:00')
			expect(user.updated_at).toBe('2026-02-01 00:00:00')
			expect(user.deleted_at).toBeNull()
		})
	})

	describe('guest accessor', () =>
	{
		it('should return true when username is Guest', () =>
		{
			// Init
			const user = new User()

			// Assert
			expect(user.guest).toBe(true)
		})

		it('should return false when username is set', () =>
		{
			// Init
			const user = new User({ username: 'jdoe' })

			// Assert
			expect(user.guest).toBe(false)
		})
	})
})
