/**
 * Me domain model — the authenticated user's identity.
 */
export interface MeData
{
	readonly id: string | null
	readonly username: string | null
	readonly first_name: string | null
	readonly last_name: string | null
	readonly email: string | null
}

export class Me implements MeData
{
	readonly id: string | null
	readonly username: string | null
	readonly first_name: string | null
	readonly last_name: string | null
	readonly email: string | null

	/**
	 * Construct a Me instance from partial data.
	 * @param data Partial MeData with defaults applied
	 */
	constructor(data: Partial<MeData> = {})
	{
		this.id = data.id ?? null
		this.username = data.username ?? null
		this.first_name = data.first_name ?? null
		this.last_name = data.last_name ?? null
		this.email = data.email ?? null
	}

	/**
	 * Whether this user is a guest (not logged in).
	 */
	get guest(): boolean
	{
		return this.username === null
	}
}
