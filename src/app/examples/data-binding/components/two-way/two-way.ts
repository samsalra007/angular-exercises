import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'two-way-databinding',
  imports: [ FormsModule ],
  templateUrl: './two-way.html',
  styleUrl: './two-way.scss',
})
export class TwoWay {
  name: string = "Samuel Salazar"
}
