import { Component, input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { PaletteItem } from '../../types';

@Component({
  selector: 'app-palette-item',
  templateUrl: './palette-item.html',
  imports: [MatIconModule],
})
export class PaletteItemComponent {
  item = input.required<PaletteItem>();
}
