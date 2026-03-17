import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NgDiagramModelService } from 'ng-diagram';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-toolbar',
  templateUrl: './toolbar.html',
  imports: [MatIconModule, MatButtonModule, MatTooltipModule, MatInputModule],
})
export class ToolbarComponent {
  private readonly modelService = inject(NgDiagramModelService);

  onClearClick() {
    const edges = this.modelService.edges().map((edge) => edge.id);
    const nodes = this.modelService.nodes().map((node) => node.id);

    this.modelService.deleteEdges(edges);
    this.modelService.deleteNodes(nodes);
  }

  onSaveClick() {
    console.log(this.modelService.toJSON());
  }
}
