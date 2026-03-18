import { Component } from '@angular/core';
import { NgDiagramPaletteItem, NgDiagramPaletteItemComponent, NgDiagramPaletteItemPreviewComponent } from 'ng-diagram';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { PaletteItemComponent } from '../palette-item/palette-item';
import { PaletteItemPreviewComponent } from '../palette-item-preview/palette-item-preview';
import { PaletteItem } from '../../types';
import { MatTooltipModule } from '@angular/material/tooltip';

@Component({
  selector: 'app-palette',
  templateUrl: './palette.html',
  imports: [
    PaletteItemComponent,
    NgDiagramPaletteItemComponent,
    NgDiagramPaletteItemPreviewComponent,
    PaletteItemPreviewComponent,
    MatIconModule,
    MatButtonModule,
    MatTooltipModule,
  ],
})
export class PaletteComponent {
  paletteItems: PaletteItem[] = [
    {
      item: { type: 'trigger', data: { label: 'Trigger' } },
      icon: 'lightning',
    },
    {
      item: { type: 'prompt', data: { label: 'Prompt' } },
      icon: 'terminal-window',
    },
    {
      item: { type: 'knowledge', data: { label: 'Knowledge' } },
      icon: 'database',
    },
    {
      item: { type: 'tool', data: { label: 'Tool' } },
      icon: 'wrench',
    },
    {
      item: { type: 'result', data: { label: 'Result' } },
      icon: 'paper-plane-tilt',
    },
    {
      item: { type: 'decision', data: { label: 'Decision', options: 2 } },
      icon: 'tree-view',
    },
  ];

  paletteOpen = true;
}
