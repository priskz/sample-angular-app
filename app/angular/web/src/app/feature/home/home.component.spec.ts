import { describe, it, expect, beforeEach } from 'vitest'
import { TestBed } from '@angular/core/testing'
import { HomeComponent } from './home.component'
import { NewsService } from '~/app/core/service'

describe('HomeComponent', () =>
{
	let component: HomeComponent

	beforeEach(async () =>
	{
		await TestBed.configureTestingModule({
			imports: [HomeComponent],
		}).compileComponents()

		const fixture = TestBed.createComponent(HomeComponent)
		component = fixture.componentInstance
	})

	describe('component is created', () =>
	{
		it('should create successfully', () =>
		{
			// Assert
			expect(component).toBeTruthy()
		})
	})

	describe('ngOnInit is called', () =>
	{
		it('should load news with empty articles', () =>
		{
			// Action
			component.ngOnInit()

			// Assert
			expect(component.news.status()).toBe('loaded')
			expect(component.news.data()).toEqual([])
		})
	})

	describe('news data is loaded', () =>
	{
		it('should update the service with article data', () =>
		{
			// Init
			const newsService = TestBed.inject(NewsService)

			// Action
			newsService.load({
				status: 'ok',
				totalResults: 1,
				articles: [{ title: 'Test Article', url: 'https://test.com' }],
			})

			// Assert
			expect(newsService.status()).toBe('loaded')
			expect(newsService.data().length).toBe(1)
			expect(newsService.data()[0].title).toBe('Test Article')
		})
	})
})
