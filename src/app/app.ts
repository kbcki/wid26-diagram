import { Component, signal } from '@angular/core';
import { AppComponent } from '../components/diagram/diagram';
import { PaletteComponent } from '../components/palette/palette';
import { provideNgDiagram, NgDiagramMinimapComponent } from 'ng-diagram';
import { PropertiesPanelComponent } from '../components/properties-panel/properties-panel';
import { ToolbarComponent } from '../components/toolbar/toolbar';

@Component({
  selector: 'app-root',
  imports: [
    AppComponent,
    PaletteComponent,
    PropertiesPanelComponent,
    ToolbarComponent,
    NgDiagramMinimapComponent,
  ],
  providers: [provideNgDiagram()],
  templateUrl: './app.html',
})
export class App {}
