import { Injectable, computed, Signal } from '@angular/core'
import { BaseSingleService } from './base.service'
import { Me } from '~/app/domain/me'

/**
 * Identity service — manages the authenticated user's state.
 * @extends BaseSingleService<Me>
 */
@Injectable({ providedIn: 'root' })
export class MeService extends BaseSingleService<Me>
{
	/*
	 * Whether the current user is a guest
	 */
	readonly guest: Signal<boolean> = computed(() => this.data().guest)

	/**
	 * @constructor
	 */
	constructor()
	{
		super(new Me())
	}

	/**
	 * Load the current user's data.
	 * Sets status to loading, then loaded.
	 * @returns void
	 */
	load(): void
	{
		// Update status
		this.setStatus('loading')

		// Stub — in a real app, this would be an HTTP call
		this.setStatus('loaded')
	}

	/**
	 * Log in with credentials.
	 * @param data Login credentials
	 * @returns void
	 */
	login(data: { email?: string; password?: string }): void
	{
		// Create authenticated user
		const me = new Me({
			id: '1',
			username: 'mock_user',
			first_name: 'Mock',
			last_name: 'User',
			email: data.email ?? null,
		})

		// Update state
		this.setData(me)
		this.setStatus('loaded')
	}

	/**
	 * Log the current user out.
	 * Resets data to an empty Me instance.
	 * @returns void
	 */
	logout(): void
	{
		// Reset to guest
		this.setData(new Me())
		this.setStatus('idle')
	}

	/**
	 * Update the current user's data.
	 * @param data Partial user data to merge
	 * @returns void
	 */
	update(data: Partial<{ first_name: string; last_name: string; email: string }>): void
	{
		// Merge with current data — construct new instance
		const current = this.data()
		const updated = new Me({
			id: current.id,
			username: current.username,
			first_name: data.first_name ?? current.first_name,
			last_name: data.last_name ?? current.last_name,
			email: data.email ?? current.email,
		})

		// Update state
		this.setData(updated)
	}
}
