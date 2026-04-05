import { describe, it, expect, beforeEach } from 'vitest'
import { MillionizePipe } from './millionize.pipe'

describe('MillionizePipe', () =>
{
	let pipe: MillionizePipe

	beforeEach(() =>
	{
		pipe = new MillionizePipe()
	})

	describe('a whole number is provided', () =>
	{
		it('should return the value multiplied by 1,000,000', () =>
		{
			// Init
			const input = 5

			// Action
			const result = pipe.transform(input)

			// Assert
			expect(result).toBe(5000000)
		})
	})

	describe('a decimal is provided', () =>
	{
		it('should return the value multiplied by 1,000,000', () =>
		{
			// Init
			const input = 1.5

			// Action
			const result = pipe.transform(input)

			// Assert
			expect(result).toBe(1500000)
		})
	})

	describe('zero is provided', () =>
	{
		it('should return zero', () =>
		{
			// Init
			const input = 0

			// Action
			const result = pipe.transform(input)

			// Assert
			expect(result).toBe(0)
		})
	})
})
