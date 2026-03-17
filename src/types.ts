import { NgDiagramPaletteItem } from 'ng-diagram';

export interface PaletteItem {
  item: NgDiagramPaletteItem<NodeData>;
  icon: string;
}

export interface BaseNodeData {
  label: string;
}

export interface DecisionNodeData extends BaseNodeData {
  options: number;
}

export type NodeData = DecisionNodeData | BaseNodeData;
