/**
 * News domain model — a news article from an external API.
 */
export interface NewsData
{
	readonly author: string | null
	readonly description: string | null
	readonly publishedAt: string | null
	readonly source: Record<string, unknown> | null
	readonly title: string | null
	readonly url: string | null
	readonly urlToImage: string | null
}

export class News implements NewsData
{
	readonly author: string | null
	readonly description: string | null
	readonly publishedAt: string | null
	readonly source: Record<string, unknown> | null
	readonly title: string | null
	readonly url: string | null
	readonly urlToImage: string | null

	/**
	 * Construct a News instance from partial data.
	 * @param data Partial NewsData with defaults applied
	 */
	constructor(data: Partial<NewsData> = {})
	{
		this.author = data.author ?? null
		this.description = data.description ?? null
		this.publishedAt = data.publishedAt ?? null
		this.source = data.source ?? null
		this.title = data.title ?? null
		this.url = data.url ?? null
		this.urlToImage = data.urlToImage ?? null
	}
}
