import { Injectable, signal, computed } from '@angular/core';
import { Item } from './item';

@Injectable({
  providedIn: 'root',
})
export class Stateservice {
  
  //shared mutable signal
  private readonly _count = signal(0);
  private readonly _items = signal<Item[]>([]);

  //read-only or derived signal
  readonly count = computed (() => this._count());
  readonly items = computed (() => this._items());

  addItem(item: Item) {
    this._items.update( items => [...items, item]); //Spread operator to create new array
  }

  increment() {
    this._count.update(value => value +1);
  }

  setCount(value: number) {
    this._count.set(value);
  }
}
