import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ReviewTestComponent } from './components/review-test/review-test';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,ReviewTestComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'pr-review';
}
