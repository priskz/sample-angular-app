import { ChangeDetectionStrategy, Component } from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { GlobalNavComponent } from './layout'

@Component({
	selector: 'app-root',
	standalone: true,
	imports: [RouterOutlet, GlobalNavComponent],
	templateUrl: './app.component.html',
	styleUrl: './app.component.css',
	changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent
{
	title = 'web'
}
