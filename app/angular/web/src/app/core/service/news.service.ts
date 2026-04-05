import { Injectable } from '@angular/core'
import { BaseListService } from './base.service'
import { News } from '~/app/domain/news'

/**
 * Response shape from the external news API.
 */
interface NewsApiResponse
{
	readonly articles: Record<string, unknown>[]
	readonly status: string
	readonly totalResults: number
}

/**
 * News service — manages a list of news articles.
 * @extends BaseListService<News>
 */
@Injectable({ providedIn: 'root' })
export class NewsService extends BaseListService<News>
{
	/**
	 * Load news articles from the API response.
	 * Converts raw API data to News domain instances.
	 * @param response The API response payload
	 * @returns void
	 */
	load(response: NewsApiResponse): void
	{
		// Update status
		this.setStatus('loading')

		// Valid response?
		if(response.status !== 'ok')
		{
			this.setStatus('error')
			return
		}

		// Convert to domain models
		const articles = response.articles.map(
			(article) => new News(article),
		)

		// Update state
		this.setData(articles)
		this.setStatus('loaded')
	}
}
