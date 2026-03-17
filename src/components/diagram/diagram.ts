import { Component } from '@angular/core';
import {
  NgDiagramComponent,
  NgDiagramNodeTemplateMap,
  initializeModel,
  provideNgDiagram,
} from 'ng-diagram';
import { TriggerNodeComponent } from '../nodes/trigger-node/trigger-node';
import { PromptNodeComponent } from '../nodes/prompt-node/prompt-node';
import { KnowledgeNodeComponent } from '../nodes/knowledge-node/knowledge-node';
import { ToolNodeComponent } from '../nodes/tool-node/tool-node';
import { ResultNodeComponent } from '../nodes/result-node/result-node';
import { DecisionNodeComponent } from '../nodes/decision-node/decision-node';

@Component({
  selector: 'app-diagram',
  imports: [NgDiagramComponent],
  templateUrl: './diagram.html',
})
export class AppComponent {
  nodeTemplateMap = new NgDiagramNodeTemplateMap([
    ['trigger', TriggerNodeComponent],
    ['prompt', PromptNodeComponent],
    ['knowledge', KnowledgeNodeComponent],
    ['tool', ToolNodeComponent],
    ['result', ResultNodeComponent],
    ['decision', DecisionNodeComponent],
  ]);

  model = initializeModel({
    nodes: [
      {
        type: 'trigger',
        data: {
          label: 'Trigger',
          options: 0,
        },
        id: 'af8b842d-7f4f-48f1-8e67-cc62cfa09617',
        position: {
          x: -11.53898377491015,
          y: 542.5655453658856,
        },
        size: {
          width: 80,
          height: 80,
        },
      },
      {
        type: 'prompt',
        data: {
          label: 'Prompt',
          options: 0,
        },
        id: '2ce4b360-b6d2-441f-855a-f870da6427bb',
        position: {
          x: 172.46101622508985,
          y: 521.5655453658856,
        },
        size: {
          width: 250,
          height: 120,
        },
      },
      {
        type: 'knowledge',
        data: {
          label: 'Knowledge',
          options: 0,
        },
        id: '2b176990-b58f-48c4-951e-5da6a1b467b5',
        position: {
          x: 664.7852371002913,
          y: 385.8609533192972,
        },
        size: {
          width: 250,
          height: 120,
        },
      },
      {
        type: 'tool',
        data: {
          label: 'Tool',
          options: 0,
        },
        id: '4c83091f-6f28-45d2-a13b-87f798c489cf',
        position: {
          x: 1113.5519402992095,
          y: 385.7468231695622,
        },
        size: {
          width: 250,
          height: 120,
        },
      },
      {
        type: 'decision',
        data: {
          label: 'Decision',
          options: 2,
        },
        id: '0bfe3125-bec5-4878-92cd-72e6b36d33e0',
        position: {
          x: 659.3848569415416,
          y: 640.746358663137,
        },
        size: {
          width: 250,
          height: 216,
        },
      },
      {
        type: 'tool',
        data: {
          label: 'Tool',
          options: 0,
        },
        id: '26718cf4-0581-423a-b58d-4978da3a6b08',
        position: {
          x: 1108.1956998985336,
          y: 626.9603600740144,
        },
        size: {
          width: 250,
          height: 120,
        },
      },
      {
        type: 'tool',
        data: {
          label: 'Tool',
          options: 0,
        },
        id: '79b9d490-a03a-4e54-a7db-a2b95120244c',
        position: {
          x: 1109.7274775195474,
          y: 823.7937843742652,
        },
        size: {
          width: 250,
          height: 120,
        },
      },
      {
        type: 'result',
        data: {
          label: 'Result',
          options: 0,
        },
        id: '3582c4ed-ed57-481b-9c25-f5d2cccf9784',
        position: {
          x: 1576.153763118196,
          y: 506.7158168244449,
        },
        size: {
          width: 80,
          height: 80,
        },
      },
      {
        type: 'result',
        data: {
          label: 'Result',
          options: 0,
        },
        id: '24cc92cc-45ef-46f0-8710-8f16fa5037f5',
        position: {
          x: 1579.98320717073,
          y: 843.7068934474422,
        },
        size: {
          width: 80,
          height: 80,
        },
      },
    ],
    edges: [
      {
        id: '16be2e06-567d-4e8d-95e0-61e8913474f5',
        data: {},
        temporary: false,
        source: 'af8b842d-7f4f-48f1-8e67-cc62cfa09617',
        sourcePort: "'port-source'",
        target: '2ce4b360-b6d2-441f-855a-f870da6427bb',
        targetPort: 'port-target',
        targetArrowhead: 'ng-diagram-arrow',
        points: [
          {
            x: 72.46101622508985,
            y: 582.5655453658856,
          },
          {
            x: 120.46101622508985,
            y: 582.5655453658856,
          },
          {
            x: 120.46101622508985,
            y: 581.5655453658856,
          },
          {
            x: 168.46101622508985,
            y: 581.5655453658856,
          },
        ],
        selected: false,
      },
      {
        id: '638c15a4-313f-40bb-8e1c-a12527f42b81',
        data: {},
        temporary: false,
        source: '2ce4b360-b6d2-441f-855a-f870da6427bb',
        sourcePort: 'port-source',
        target: '2b176990-b58f-48c4-951e-5da6a1b467b5',
        targetPort: 'port-target',
        targetArrowhead: 'ng-diagram-arrow',
        points: [
          {
            x: 426.46101622508985,
            y: 581.5655453658856,
          },
          {
            x: 543.6231266626905,
            y: 581.5655453658856,
          },
          {
            x: 543.6231266626905,
            y: 445.8609533192972,
          },
          {
            x: 660.7852371002913,
            y: 445.8609533192972,
          },
        ],
      },
      {
        id: '06e7b851-7256-4d21-b292-e06a3b301744',
        data: {},
        temporary: false,
        source: '2b176990-b58f-48c4-951e-5da6a1b467b5',
        sourcePort: 'port-source',
        target: '4c83091f-6f28-45d2-a13b-87f798c489cf',
        targetPort: 'port-target',
        targetArrowhead: 'ng-diagram-arrow',
        points: [
          {
            x: 918.7852371002913,
            y: 445.8609533192972,
          },
          {
            x: 1014.1696557942787,
            y: 445.8609533192972,
          },
          {
            x: 1014.1696557942787,
            y: 445.7366936182111,
          },
          {
            x: 1109.554074488266,
            y: 445.7366936182111,
          },
        ],
        selected: false,
      },
      {
        id: '0d79f569-e69b-49cd-a202-1c08c20f49e9',
        data: {},
        temporary: false,
        source: '2ce4b360-b6d2-441f-855a-f870da6427bb',
        sourcePort: 'port-source',
        target: '0bfe3125-bec5-4878-92cd-72e6b36d33e0',
        targetPort: 'port-target',
        targetArrowhead: 'ng-diagram-arrow',
        points: [
          {
            x: 426.46101622508985,
            y: 581.5655453658856,
          },
          {
            x: 540.9188359312132,
            y: 581.5655453658856,
          },
          {
            x: 540.9188359312132,
            y: 748.7494893878397,
          },
          {
            x: 655.3766556373365,
            y: 748.7494893878397,
          },
        ],
      },
      {
        id: 'c6f18459-a5ea-4a2e-a475-d22c582c6975',
        data: {},
        temporary: false,
        source: '0bfe3125-bec5-4878-92cd-72e6b36d33e0',
        sourcePort: "'port-0'",
        target: '26718cf4-0581-423a-b58d-4978da3a6b08',
        targetPort: 'port-target',
        targetArrowhead: 'ng-diagram-arrow',
        points: [
          {
            x: 913.3790678282694,
            y: 778.7467582820585,
          },
          {
            x: 1008.7832832112989,
            y: 778.7467582820585,
          },
          {
            x: 1008.7832832112989,
            y: 686.9677296787659,
          },
          {
            x: 1104.1874985943284,
            y: 686.9677296787659,
          },
        ],
      },
      {
        id: 'e98026f9-6221-411b-8cd4-d701fe06b3ee',
        data: {},
        temporary: false,
        source: '0bfe3125-bec5-4878-92cd-72e6b36d33e0',
        sourcePort: "'port-1'",
        target: '79b9d490-a03a-4e54-a7db-a2b95120244c',
        targetPort: 'port-target',
        targetArrowhead: 'ng-diagram-arrow',
        points: [
          {
            x: 913.3790678282694,
            y: 822.7343297843405,
          },
          {
            x: 1009.5491720218058,
            y: 822.7343297843405,
          },
          {
            x: 1009.5491720218058,
            y: 883.8011539790167,
          },
          {
            x: 1105.7192762153422,
            y: 883.8011539790167,
          },
        ],
      },
      {
        id: '084db56d-6682-461f-a7d3-aa46ad8df267',
        data: {},
        temporary: false,
        source: '26718cf4-0581-423a-b58d-4978da3a6b08',
        sourcePort: 'port-source',
        target: '3582c4ed-ed57-481b-9c25-f5d2cccf9784',
        targetPort: 'port-target',
        targetArrowhead: 'ng-diagram-arrow',
        points: [
          {
            x: 1362.1899107852614,
            y: 686.9677296787659,
          },
          {
            x: 1467.167736299626,
            y: 686.9677296787659,
          },
          {
            x: 1467.167736299626,
            y: 546.7079720926922,
          },
          {
            x: 1572.1455618139908,
            y: 546.7079720926922,
          },
        ],
      },
      {
        id: 'b6e96adc-f16a-44ac-a850-1ff9fd1270ad',
        data: {},
        temporary: false,
        source: '4c83091f-6f28-45d2-a13b-87f798c489cf',
        sourcePort: 'port-source',
        target: '3582c4ed-ed57-481b-9c25-f5d2cccf9784',
        targetPort: 'port-target',
        targetArrowhead: 'ng-diagram-arrow',
        points: [
          {
            x: 1367.5467066071544,
            y: 445.7366936182111,
          },
          {
            x: 1469.8461342105725,
            y: 445.7366936182111,
          },
          {
            x: 1469.8461342105725,
            y: 546.7079720926922,
          },
          {
            x: 1572.1455618139908,
            y: 546.7079720926922,
          },
        ],
      },
      {
        id: '1ec41beb-0ad6-4d0b-a00f-823787da395a',
        data: {},
        temporary: false,
        source: '79b9d490-a03a-4e54-a7db-a2b95120244c',
        sourcePort: 'port-source',
        target: '24cc92cc-45ef-46f0-8710-8f16fa5037f5',
        targetPort: 'port-target',
        targetArrowhead: 'ng-diagram-arrow',
        points: [
          {
            x: 1363.7216884062752,
            y: 883.8011539790167,
          },
          {
            x: 1469.8483471364002,
            y: 883.8011539790167,
          },
          {
            x: 1469.8483471364002,
            y: 883.6990487156895,
          },
          {
            x: 1575.975005866525,
            y: 883.6990487156895,
          },
        ],
      },
    ],
  });
}
