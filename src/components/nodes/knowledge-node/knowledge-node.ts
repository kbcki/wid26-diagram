import { Component, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import {
  NgDiagramNodeSelectedDirective,
  NgDiagramNodeTemplate,
  Node,
  NgDiagramPortComponent,
} from 'ng-diagram';
import { BaseNodeData } from '../../../types';

@Component({
  selector: 'app-knowledge-node',
  templateUrl: './knowledge-node.html',
  imports: [MatIcon, NgDiagramPortComponent],
  host: { '[class.ng-diagram-port-hoverable-over-node]': 'true' },
  hostDirectives: [{ directive: NgDiagramNodeSelectedDirective, inputs: ['node'] }],
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 250px;
      min-height: var(--size-palette-item);
      background: var(--color-palette-item);
      border-radius: var(--radius-2xl);
      color: var(--color-blue-900);
    }
  `,
})
export class KnowledgeNodeComponent implements NgDiagramNodeTemplate<BaseNodeData> {
  node = input.required<Node<BaseNodeData>>();
}
