import { describe, it, expect, beforeEach } from 'vitest'
import { TestBed } from '@angular/core/testing'
import { provideRouter } from '@angular/router'
import { AppComponent } from './app.component'

describe('AppComponent', () =>
{
	beforeEach(async () =>
	{
		await TestBed.configureTestingModule({
			imports: [AppComponent],
			providers: [provideRouter([])],
		}).compileComponents()
	})

	describe('component is created', () =>
	{
		it('should create the app', () =>
		{
			// Init
			const fixture = TestBed.createComponent(AppComponent)
			const app = fixture.componentInstance

			// Assert
			expect(app).toBeTruthy()
		})

		it('should have the web title', () =>
		{
			// Init
			const fixture = TestBed.createComponent(AppComponent)
			const app = fixture.componentInstance

			// Assert
			expect(app.title).toEqual('web')
		})
	})

	describe('template renders', () =>
	{
		it('should include the global nav', () =>
		{
			// Init
			const fixture = TestBed.createComponent(AppComponent)
			fixture.detectChanges()
			const compiled = fixture.nativeElement as HTMLElement

			// Assert
			expect(compiled.querySelector('global-nav')).toBeTruthy()
		})
	})
})
