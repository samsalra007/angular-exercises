import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DataBindingComponentsModule } from './components/data-binding-components-module';
import { DataBindingPagesModule } from './pages/data-binding-pages-module';

@NgModule({
  declarations: [],
  imports: [
    CommonModule, DataBindingPagesModule
  ]
})
export class DataBindingModule { }
