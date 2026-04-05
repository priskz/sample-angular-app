import { describe, it, expect } from 'vitest'
import { BaseService, BaseListService, BaseSingleService } from './base.service'
import type { ServiceStatus } from './base.service'

// Concrete implementations for testing
class TestService extends BaseService
{
	// Expose protected method for testing
	public updateStatus(status: ServiceStatus): void
	{
		this.setStatus(status)
	}
}

class TestListService extends BaseListService<string>
{
	public updateStatus(status: ServiceStatus): void
	{
		this.setStatus(status)
	}

	public updateData(data: string[]): void
	{
		this.setData(data)
	}
}

interface TestRecord
{
	readonly id: number | null
	readonly name: string | null
}

class TestSingleService extends BaseSingleService<TestRecord>
{
	constructor()
	{
		super({ id: null, name: null })
	}

	public updateStatus(status: ServiceStatus): void
	{
		this.setStatus(status)
	}

	public updateData(data: TestRecord): void
	{
		this.setData(data)
	}
}

describe('BaseService', () =>
{
	describe('initial state', () =>
	{
		it('should return idle status', () =>
		{
			// Init
			const service = new TestService()

			// Assert
			expect(service.status()).toBe('idle')
		})
	})

	describe('setStatus is called', () =>
	{
		it('should update the status signal', () =>
		{
			// Init
			const service = new TestService()

			// Action
			service.updateStatus('loading')

			// Assert
			expect(service.status()).toBe('loading')
		})

		it('should cycle through all status values', () =>
		{
			// Init
			const service = new TestService()
			const statuses: ServiceStatus[] = ['idle', 'loading', 'loaded', 'error']

			for(const status of statuses)
			{
				// Action
				service.updateStatus(status)

				// Assert
				expect(service.status()).toBe(status)
			}
		})
	})
})

describe('BaseListService', () =>
{
	describe('initial state', () =>
	{
		it('should return an empty array', () =>
		{
			// Init
			const service = new TestListService()

			// Assert
			expect(service.data()).toEqual([])
		})

		it('should return idle status', () =>
		{
			// Init
			const service = new TestListService()

			// Assert
			expect(service.status()).toBe('idle')
		})
	})

	describe('setData is called', () =>
	{
		it('should update the data signal', () =>
		{
			// Init
			const service = new TestListService()

			// Action
			service.updateData(['alpha', 'bravo', 'charlie'])

			// Assert
			expect(service.data()).toEqual(['alpha', 'bravo', 'charlie'])
		})

		it('should replace data entirely on each call', () =>
		{
			// Init
			const service = new TestListService()

			// Action
			service.updateData(['first'])
			service.updateData(['second'])

			// Assert
			expect(service.data()).toEqual(['second'])
		})
	})
})

describe('BaseSingleService', () =>
{
	describe('initial state', () =>
	{
		it('should return the initial value', () =>
		{
			// Init
			const service = new TestSingleService()

			// Assert
			expect(service.data()).toEqual({ id: null, name: null })
		})

		it('should return idle status', () =>
		{
			// Init
			const service = new TestSingleService()

			// Assert
			expect(service.status()).toBe('idle')
		})
	})

	describe('setData is called', () =>
	{
		it('should update the data signal', () =>
		{
			// Init
			const service = new TestSingleService()
			const record: TestRecord = { id: 1, name: 'Test' }

			// Action
			service.updateData(record)

			// Assert
			expect(service.data()).toEqual({ id: 1, name: 'Test' })
		})

		it('should replace the record entirely', () =>
		{
			// Init
			const service = new TestSingleService()

			// Action
			service.updateData({ id: 1, name: 'First' })
			service.updateData({ id: 2, name: 'Second' })

			// Assert
			expect(service.data()).toEqual({ id: 2, name: 'Second' })
		})
	})
})
