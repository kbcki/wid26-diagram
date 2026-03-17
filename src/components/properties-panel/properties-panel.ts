import { Component, computed, DestroyRef, effect, inject } from '@angular/core';
import { NgDiagramModelService, NgDiagramSelectionService } from 'ng-diagram';
import { MatInputModule } from '@angular/material/input';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-properties-panel',
  templateUrl: './properties-panel.html',
  imports: [MatInputModule, ReactiveFormsModule, MatTooltipModule, MatButtonModule, MatIconModule],
})
export class PropertiesPanelComponent {
  private readonly selectionService = inject(NgDiagramSelectionService);
  private readonly modelService = inject(NgDiagramModelService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly fb = inject(FormBuilder);

  selectedNode = computed(() => this.selectionService.selection().nodes[0] ?? null);
  panelOpen = false;
  form = this.fb.group({
    label: this.fb.control(''),
    options: this.fb.control(0),
  });

  constructor() {
    effect(() => {
      const selectedNode = this.selectionService.selection().nodes[0] ?? null;
      if (!selectedNode) {
        this.form.reset({});
        return;
      }

      const data = selectedNode.data as any;
      if (selectedNode.type === 'decision') {
        this.form.patchValue({
          label: data.label,
          options: data.options,
        });
      } else {
        this.form.patchValue({
          label: data.label,
          options: 0,
        });
      }
    });

    this.form.valueChanges.pipe(takeUntilDestroyed(this.destroyRef)).subscribe((value) => {
      if (!this.selectedNode()) {
        return;
      }

      this.modelService.updateNodeData(this.selectedNode().id, {
        label: value.label,
        options: value.options,
      });
    });
  }
}
