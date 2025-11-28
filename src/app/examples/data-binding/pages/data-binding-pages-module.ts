import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataBindingMainPage } from './data-binding-main-page/data-binding-main-page';

@NgModule({
  declarations: [],
  imports: [
    CommonModule, DataBindingMainPage
  ],
  exports: [
    DataBindingMainPage
  ]
})
export class DataBindingPagesModule { }
