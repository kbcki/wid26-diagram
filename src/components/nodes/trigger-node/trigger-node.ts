import { Component, input } from '@angular/core';
import {
  NgDiagramNodeSelectedDirective,
  NgDiagramNodeTemplate,
  Node,
  NgDiagramPortComponent,
} from 'ng-diagram';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-trigger-node',
  templateUrl: './trigger-node.html',
  imports: [MatIcon, NgDiagramPortComponent],
  host: { '[class.ng-diagram-port-hoverable-over-node]': 'true' },
  hostDirectives: [{ directive: NgDiagramNodeSelectedDirective, inputs: ['node'] }],
  styles: `
    :host {
      display: flex;
      justify-content: center;
      align-items: center;
      width: var(--size-palette-item);
      height: var(--size-palette-item);
      background: var(--color-palette-item);
      border-radius: var(--radius-2xl);
      color: var(--color-blue-900);
    }
  `,
})
export class TriggerNodeComponent implements NgDiagramNodeTemplate {
  node = input.required<Node>();
}
