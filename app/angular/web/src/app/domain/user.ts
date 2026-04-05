/**
 * User domain model — a system user record.
 */
export interface UserData
{
	readonly id: number | null
	readonly username: string
	readonly email: string
	readonly first_name: string
	readonly last_name: string
	readonly created_at: string | null
	readonly updated_at: string | null
	readonly deleted_at: string | null
}

export class User implements UserData
{
	readonly id: number | null
	readonly username: string
	readonly email: string
	readonly first_name: string
	readonly last_name: string
	readonly created_at: string | null
	readonly updated_at: string | null
	readonly deleted_at: string | null

	/**
	 * Construct a User instance from partial data.
	 * @param data Partial UserData with defaults applied
	 */
	constructor(data: Partial<UserData> = {})
	{
		this.id = data.id ?? null
		this.username = data.username ?? 'Guest'
		this.email = data.email ?? ''
		this.first_name = data.first_name ?? ''
		this.last_name = data.last_name ?? ''
		this.created_at = data.created_at ?? null
		this.updated_at = data.updated_at ?? null
		this.deleted_at = data.deleted_at ?? null
	}

	/**
	 * Whether this user is a guest.
	 */
	get guest(): boolean
	{
		return this.username === 'Guest'
	}
}
