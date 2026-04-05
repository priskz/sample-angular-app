import { Pipe, PipeTransform } from '@angular/core'

@Pipe({
	name: 'millionize',
	standalone: true,
})
export class MillionizePipe implements PipeTransform
{
	transform(value: number): number
	{
		return value * 1000000
	}
}
