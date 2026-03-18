import { NgDiagramNodeTemplateMap } from 'ng-diagram';
import { TriggerNodeComponent } from './trigger-node/trigger-node';
import { PromptNodeComponent } from './prompt-node/prompt-node';
import { KnowledgeNodeComponent } from './knowledge-node/knowledge-node';
import { ToolNodeComponent } from './tool-node/tool-node';
import { ResultNodeComponent } from './result-node/result-node';
import { DecisionNodeComponent } from './decision-node/decision-node';

export const nodeTemplateMap = new NgDiagramNodeTemplateMap([
  ['trigger', TriggerNodeComponent],
  ['prompt', PromptNodeComponent],
  ['knowledge', KnowledgeNodeComponent],
  ['tool', ToolNodeComponent],
  ['result', ResultNodeComponent],
  ['decision', DecisionNodeComponent],
]);
