import { Component, signal } from '@angular/core';
import { RouterModule } from '@angular/router';
import { InlineColorPicker } from '@onuralpbicer/ngx-color-picker';

@Component({
  imports: [RouterModule, InlineColorPicker],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  color = signal('#ff0000');
  protected title = 'app';
}
