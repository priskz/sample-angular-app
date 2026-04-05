import { TestBed } from '@angular/core/testing'
import { describe, it, expect, beforeEach } from 'vitest'
import { NewsService } from './news.service'

describe('NewsService', () =>
{
	let service: NewsService

	beforeEach(() =>
	{
		TestBed.configureTestingModule({})
		service = TestBed.inject(NewsService)
	})

	describe('initial state', () =>
	{
		it('should return idle status', () =>
		{
			expect(service.status()).toBe('idle')
		})

		it('should return an empty list', () =>
		{
			expect(service.data()).toEqual([])
		})
	})

	describe('load is called with valid response', () =>
	{
		it('should populate news articles', () =>
		{
			// Init
			const response = {
				status: 'ok',
				totalResults: 2,
				articles: [
					{ title: 'Article One', author: 'Author A' },
					{ title: 'Article Two', author: 'Author B' },
				],
			}

			// Action
			service.load(response)

			// Assert
			expect(service.data().length).toBe(2)
			expect(service.data()[0].title).toBe('Article One')
			expect(service.data()[1].author).toBe('Author B')
		})

		it('should set status to loaded', () =>
		{
			// Init
			const response = {
				status: 'ok',
				totalResults: 1,
				articles: [{ title: 'Test' }],
			}

			// Action
			service.load(response)

			// Assert
			expect(service.status()).toBe('loaded')
		})

		it('should convert raw data to News domain instances', () =>
		{
			// Init
			const response = {
				status: 'ok',
				totalResults: 1,
				articles: [
					{
						title: 'Test Article',
						author: 'Test Author',
						url: 'https://example.com',
						urlToImage: 'https://example.com/image.jpg',
						description: 'Test description',
						publishedAt: '2026-04-04T12:00:00Z',
						source: { id: 'test', name: 'Test Source' },
					},
				],
			}

			// Action
			service.load(response)

			// Assert
			const article = service.data()[0]
			expect(article.title).toBe('Test Article')
			expect(article.urlToImage).toBe('https://example.com/image.jpg')
			expect(article.source).toEqual({ id: 'test', name: 'Test Source' })
		})
	})

	describe('load is called with error response', () =>
	{
		it('should set status to error', () =>
		{
			// Init
			const response = {
				status: 'error',
				totalResults: 0,
				articles: [],
			}

			// Action
			service.load(response)

			// Assert
			expect(service.status()).toBe('error')
		})

		it('should not update data', () =>
		{
			// Init
			const response = {
				status: 'error',
				totalResults: 0,
				articles: [],
			}

			// Action
			service.load(response)

			// Assert
			expect(service.data()).toEqual([])
		})
	})
})
