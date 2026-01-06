import { Component, inject } from '@angular/core';
import { Stateservice } from '../stateservice';

@Component({
  selector: 'app-entry',
  imports: [],
  template: `
    <button (click)="state.increment()">Increment</button>
    <button (click)="state.setCount(0)">Reset</button>
    <button (click)="state.addItem({name: 'NewItem', price: state.count()*1.15})">Add Item</button>
  `,
})
export class Entry {
  readonly state = inject(Stateservice);
}
