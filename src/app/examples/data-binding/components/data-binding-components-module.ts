import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OneWay } from './one-way/one-way';
import { TwoWay } from './two-way/two-way';
import { IfStructure } from './if-structure/if-structure';

@NgModule({
  declarations: [],
  imports: [
    CommonModule, OneWay, TwoWay, IfStructure
  ],
  exports: [
    OneWay, TwoWay, IfStructure
  ]
})
export class DataBindingComponentsModule { }
