import { Component } from '@angular/core';
import { Display } from './display/display';
import { Entry } from './entry/entry';

@Component({
  selector: 'app-root',
  imports: [Display, Entry],
  template: `
    <h1>Shared State Demo</h1>
    <h2>Data Entry Component</h2>
    <app-entry></app-entry>
    <h2>Data Display Component</h2>
    <app-display></app-display>
  `,
})
export class App {

}
