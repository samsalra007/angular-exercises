import { Component } from '@angular/core';
import { DataBindingComponentsModule } from "../../components/data-binding-components-module";

@Component({
  selector: 'data-binding-main-page',
  imports: [ DataBindingComponentsModule ] ,
  templateUrl: './data-binding-main-page.html',
  styleUrl: './data-binding-main-page.scss',
})
export class DataBindingMainPage {

}
