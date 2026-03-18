import { Component, computed, input } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import {
  NgDiagramNodeSelectedDirective,
  NgDiagramNodeTemplate,
  Node,
  NgDiagramPortComponent,
} from 'ng-diagram';
import { DecisionNodeData } from '../../../types';

@Component({
  selector: 'app-decision-node',
  templateUrl: './decision-node.html',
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
export class DecisionNodeComponent implements NgDiagramNodeTemplate<DecisionNodeData> {
  node = input.required<Node<DecisionNodeData>>();
  ports = computed(() => {
    const opts = this.node().data.options;

    return Array.from({ length: opts }).map((_, idx) => ({
      id: idx,
      label: `Option ${idx + 1}`,
    }));
  });
}
