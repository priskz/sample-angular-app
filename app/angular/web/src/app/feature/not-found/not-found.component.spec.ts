import { describe, it, expect } from 'vitest'
import { TestBed } from '@angular/core/testing'
import { NotFoundComponent } from './not-found.component'

describe('NotFoundComponent', () =>
{
	describe('component is created', () =>
	{
		it('should render the page not found message', async () =>
		{
			// Init
			await TestBed.configureTestingModule({
				imports: [NotFoundComponent],
			}).compileComponents()

			const fixture = TestBed.createComponent(NotFoundComponent)

			// Action
			fixture.detectChanges()

			// Assert
			const compiled = fixture.nativeElement as HTMLElement
			expect(compiled.querySelector('h2')?.textContent).toContain('Page Not Found')
		})
	})
})
