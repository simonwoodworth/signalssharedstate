import { Component, inject } from '@angular/core';
import { Stateservice } from '../stateservice';

@Component({
  selector: 'app-display',
  template: `
    <p>Count {{ state.count() }}</p>

    <ul>
      @for (item of state.items(); track item) {
        <li>{{ item.name }}: €{{ item.price }}</li>
      } @empty {
        <li>There are no items.<
      }
    </ul>  
  `,
})
export class Display {
  readonly state = inject(Stateservice);
}
