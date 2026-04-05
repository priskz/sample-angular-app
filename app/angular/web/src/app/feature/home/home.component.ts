import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core'
import { MeService, NewsService } from '~/app/core/service'

@Component({
	selector: 'home',
	standalone: true,
	changeDetection: ChangeDetectionStrategy.OnPush,
	template: `
		@if (news.status() === 'loading')
		{
			<div class="w-full h-1 bg-blue-100">
				<div class="h-1 bg-blue-600 animate-pulse w-full"></div>
			</div>
		}

		@if (news.status() === 'loaded')
		{
			<div class="flex flex-col items-center gap-6 p-4">

				<!-- Headline + sidebar -->
				<div class="flex flex-col md:flex-row gap-4 w-full max-w-5xl">

					<!-- Featured article -->
					@if (news.data().length > 0)
					{
						<div class="flex-1 rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden">
							<img src="/assets/no-image.png" alt="headline" class="w-full h-48 object-cover" />
							<div class="p-4">
								<h2 class="text-xl font-bold mb-2">{{ news.data()[0].title }}</h2>
								<p class="text-gray-600">
									{{ news.data()[0].description }}
									<a [href]="news.data()[0].url" target="_blank" class="text-blue-600 hover:underline">More...</a>
								</p>
							</div>
						</div>
					}

					<!-- Headlines list -->
					<div class="flex-1 rounded-lg border border-gray-200 bg-white shadow-sm p-4">
						<h3 class="font-semibold text-lg mb-3 border-b pb-2">News</h3>
						<ul class="divide-y divide-gray-100">
							@for (article of news.data(); track article.url; let i = $index)
							{
								@if (i > 0 && i < 15 && article.title)
								{
									<li class="py-2">
										<a [href]="article.url" target="_blank" class="text-sm text-blue-600 hover:underline">
											{{ article.title }}
										</a>
									</li>
								}
							}
						</ul>
					</div>
				</div>

				<!-- Trending cards -->
				<div class="flex flex-col sm:flex-row gap-4 w-full max-w-5xl">
					@for (article of news.data(); track article.url; let i = $index)
					{
						@if (i > 0 && i < 5)
						{
							<div class="flex-1 rounded-lg border border-gray-200 bg-white shadow-sm overflow-hidden">
								<img src="/assets/no-image.png" alt="headline" class="w-full h-32 object-cover" />
								<div class="p-3">
									<h4 class="font-semibold text-sm mb-1">{{ article.title }}</h4>
									<p class="text-xs text-gray-500 mb-2">By {{ article.author }}</p>
									<p class="text-sm text-gray-600 mb-2">{{ article.description }}</p>
									<a [href]="article.url" target="_blank" class="text-sm text-blue-600 hover:underline">More...</a>
								</div>
							</div>
						}
					}
				</div>

				<!-- Attribution -->
				<p class="text-sm text-gray-500">
					Powered by <a href="https://newsapi.org/" target="_blank" class="text-blue-600 hover:underline">NewsAPI.org</a>
				</p>
			</div>
		}
	`,
})
export class HomeComponent implements OnInit
{
	readonly me = inject(MeService)
	readonly news = inject(NewsService)

	ngOnInit(): void
	{
		// Load mock news data
		this.news.load({
			status: 'ok',
			totalResults: 0,
			articles: [],
		})
	}
}
