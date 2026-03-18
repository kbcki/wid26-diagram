import { NgComponentOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input, Type } from '@angular/core';
import { NgDiagramNodeTemplate } from 'ng-diagram';
import { nodeTemplateMap } from '../nodes/node-template-map';
import { PaletteItem } from '../../types';

@Component({
  selector: 'app-palette-item-preview',
  templateUrl: './palette-item-preview.html',
  imports: [NgComponentOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PaletteItemPreviewComponent {
  item = input.required<PaletteItem>();

  componentType = computed(
    () => nodeTemplateMap.get(this.item().item.type || '') as Type<NgDiagramNodeTemplate> | undefined,
  );
}
