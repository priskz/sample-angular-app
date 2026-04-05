import { describe, it, expect } from 'vitest'
import { News } from './news'

describe('News', () =>
{
	describe('default construction', () =>
	{
		it('should return null for all fields', () =>
		{
			// Init
			const news = new News()

			// Assert
			expect(news.author).toBeNull()
			expect(news.description).toBeNull()
			expect(news.publishedAt).toBeNull()
			expect(news.source).toBeNull()
			expect(news.title).toBeNull()
			expect(news.url).toBeNull()
			expect(news.urlToImage).toBeNull()
		})
	})

	describe('construction with data', () =>
	{
		it('should assign all provided fields', () =>
		{
			// Init
			const news = new News({
				author: 'Test Author',
				description: 'Test description',
				publishedAt: '2026-04-04T12:00:00Z',
				source: { id: 'test-source', name: 'Test Source' },
				title: 'Test Title',
				url: 'https://example.com/article',
				urlToImage: 'https://example.com/image.jpg',
			})

			// Assert
			expect(news.author).toBe('Test Author')
			expect(news.description).toBe('Test description')
			expect(news.publishedAt).toBe('2026-04-04T12:00:00Z')
			expect(news.source).toEqual({ id: 'test-source', name: 'Test Source' })
			expect(news.title).toBe('Test Title')
			expect(news.url).toBe('https://example.com/article')
			expect(news.urlToImage).toBe('https://example.com/image.jpg')
		})

		it('should default missing fields to null', () =>
		{
			// Init
			const news = new News({ title: 'Partial' })

			// Assert
			expect(news.title).toBe('Partial')
			expect(news.author).toBeNull()
			expect(news.url).toBeNull()
		})
	})
})
