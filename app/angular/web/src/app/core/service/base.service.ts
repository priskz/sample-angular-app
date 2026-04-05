import { signal, Signal, WritableSignal } from '@angular/core'

/**
 * Status values for all services.
 */
export type ServiceStatus = 'idle' | 'loading' | 'loaded' | 'error'

/**
 * Abstract base for all domain services.
 * Provides signal-based status tracking.
 * @abstract
 */
export abstract class BaseService
{
	/*
	 * Service status
	 */
	private readonly _status: WritableSignal<ServiceStatus> = signal<ServiceStatus>('idle')

	/*
	 * Public read-only status signal
	 */
	readonly status: Signal<ServiceStatus> = this._status.asReadonly()

	/**
	 * Update the service status.
	 * @param status The new status value
	 */
	protected setStatus(status: ServiceStatus): void
	{
		this._status.set(status)
	}
}

/**
 * Base service for managing a list of domain entities.
 * @abstract
 */
export abstract class BaseListService<T> extends BaseService
{
	/*
	 * List data
	 */
	private readonly _data: WritableSignal<T[]> = signal<T[]>([])

	/*
	 * Public read-only data signal
	 */
	readonly data: Signal<T[]> = this._data.asReadonly()

	/**
	 * Replace the data list.
	 * @param data The new data array
	 */
	protected setData(data: T[]): void
	{
		this._data.set(data)
	}
}

/**
 * Base service for managing a single domain entity.
 * @abstract
 */
export abstract class BaseSingleService<T> extends BaseService
{
	/*
	 * Single record data
	 */
	private readonly _data: WritableSignal<T>

	/*
	 * Public read-only data signal
	 */
	readonly data: Signal<T>

	/**
	 * @param initialValue The default value for this service's data
	 */
	constructor(initialValue: T)
	{
		super()
		this._data = signal<T>(initialValue)
		this.data = this._data.asReadonly()
	}

	/**
	 * Replace the data record.
	 * @param data The new data value
	 */
	protected setData(data: T): void
	{
		this._data.set(data)
	}
}
