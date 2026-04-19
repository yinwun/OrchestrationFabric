# Angular + bpmn-js 集成安装文档

## 环境说明

- Node.js 项目已存在，根目录 `/Users/nickyl/Developer/Sandbox/bpmn/`
- 已安装依赖：`bpmn-js`, `bpmn-js-properties-panel`, `@bpmn-io/properties-panel`, `diagram-js-minimap`

---

## 创建 Angular 项目

### 1. 安装 Angular CLI

由于全局安装权限问题，使用 npx 方式：

```bash
cd /Users/nickyl/Developer/Sandbox/bpmn
mkdir -p frontend
cd frontend
npx -y @angular/cli@latest new bpmn-frontend --defaults --skip-git --skip-tests --style=scss --routing=false --ssr=false
```

### 2. 安装 bpmn-js 依赖

```bash
cd /Users/nickyl/Developer/Sandbox/bpmn/OrchestrationFabric/bpmn-frontend
npm install bpmn-js@18.14.0 @bpmn-io/properties-panel@3.40.6 bpmn-js-properties-panel@5.53.0 diagram-js-minimap@5.3.0
```

---

## 关键配置

### 1. 配置 angular.json

需要在 `angular.json` 中添加：
- BPMN CSS 文件（bpmn-js.css, diagram-js.css, bpmn-font）
- properties-panel CSS
- minimap CSS
- 字体文件夹到 public 目录

```json
{
  "architect": {
    "build": {
      "options": {
        "assets": [
          {
            "glob": "**/*",
            "input": "public"
          }
        ],
        "styles": [
          "src/styles.scss",
          "node_modules/bpmn-js/dist/assets/bpmn-js.css",
          "node_modules/bpmn-js/dist/assets/diagram-js.css",
          "node_modules/bpmn-js/dist/assets/bpmn-font/css/bpmn.css",
          "node_modules/@bpmn-io/properties-panel/dist/assets/properties-panel.css",
          "node_modules/diagram-js-minimap/assets/diagram-js-minimap.css"
        ]
      }
    }
  }
}
```

### 2. 复制字体文件到 public

**重要**：bpmn-font 字体文件不会自动从 node_modules 提供，必须手动复制：

```bash
mkdir -p public/assets/bpmn-font/font
cp -r node_modules/bpmn-js/dist/assets/bpmn-font/* public/assets/bpmn-font/
```

### 3. 添加类型声明 src/typings.d.ts

解决 TypeScript 编译问题：

```typescript
declare module 'bpmn-js-properties-panel' {
  export const BpmnPropertiesPanelModule: any;
  export const BpmnPropertiesProviderModule: any;
}

declare module 'diagram-js-minimap' {
  const minimapModule: any;
  export default minimapModule;
}

declare module 'bpmn-js/lib/Modeler' {
  interface BpmnModelerOptions {
    container: any;
    propertiesPanel?: any;
    additionalModules?: any[];
    moddleExtensions?: any;
    minimap?: any;
  }

  class Modeler {
    constructor(options: BpmnModelerOptions);
    importXML(xml: string): Promise<any>;
    saveXML(options?: any): Promise<{ xml?: string }>;
    get(element: string): any;
    destroy(): void;
  }

  export default Modeler;
}
```

### 4. 全局样式 src/styles.scss

确保 html 和 body 有高度：

```scss
html, body {
  margin: 0;
  padding: 0;
  width: 100%;
  height: 100%;
  overflow: hidden;
}
```

---

## 核心代码

### BpmnEditorComponent（完整版）

包含：工具栏(Palette)、画布(Canvas)、属性面板(Properties Panel)、小地图(Minimap)

```typescript
import { Component, ElementRef, ViewChild, AfterViewInit, OnDestroy } from '@angular/core';
import Modeler from 'bpmn-js/lib/Modeler';
import {
  BpmnPropertiesPanelModule,
  BpmnPropertiesProviderModule,
} from 'bpmn-js-properties-panel';
import minimapModule from 'diagram-js-minimap';

@Component({
  selector: 'app-bpmn-editor',
  standalone: true,
  imports: [],
  template: `
    <div style="width:100vw;height:100vh;display:flex;">
      <div #container style="flex:1;position:relative;"></div>
      <div #propertiesPanel style="width:300px;background:#f5f5f5;border-left:1px solid #ccc;"></div>
    </div>
  `,
  styles: [`
    :host { display: block; width: 100%; height: 100%; }
    ::ng-deep .djs-minimap {
      top: auto !important;
      bottom: 20px !important;
      right: 20px !important;
    }
    ::ng-deep .djs-minimap .toggle {
      background: #f5f5f5;
      border-radius: 4px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
    }
    ::ng-deep .djs-minimap .toggle:before {
      content: '';
      display: block;
      width: 12px;
      height: 12px;
      border-left: 2px solid #333;
      border-bottom: 2px solid #333;
      transform: rotate(45deg);
      margin: 2px;
    }
    ::ng-deep .djs-minimap.open .toggle:before {
      transform: rotate(-135deg);
    }
  `]
})
export class BpmnEditorComponent implements AfterViewInit, OnDestroy {
  @ViewChild('container', { static: true }) container!: ElementRef;
  @ViewChild('propertiesPanel', { static: true }) propertiesPanel!: ElementRef;
  private modeler!: Modeler;

  ngAfterViewInit() {
    this.modeler = new Modeler({
      container: this.container.nativeElement,
      propertiesPanel: {
        parent: this.propertiesPanel.nativeElement,
      },
      additionalModules: [
        BpmnPropertiesPanelModule,
        BpmnPropertiesProviderModule,
        minimapModule,
      ],
      minimap: {
        open: true,
      },
    });

    const xml = `<?xml version="1.0" encoding="UTF-8"?>
<bpmn:definitions xmlns:bpmn="http://www.omg.org/spec/BPMN/20100524/MODEL"
                  xmlns:bpmndi="http://www.omg.org/spec/BPMN/20100524/DI"
                  xmlns:dc="http://www.omg.org/spec/DD/20100524/DC"
                  xmlns:di="http://www.omg.org/spec/DD/20100524/DI"
                  id="Definitions_1"
                  targetNamespace="http://bpmn.io/schema/bpmn">
  <bpmn:process id="Process_1" isExecutable="false">
    <bpmn:startEvent id="StartEvent_1" name="Start" />
  </bpmn:process>
  <bpmndi:BPMNDiagram id="BPMNDiagram_1">
    <bpmndi:BPMNPlane id="BPMNPlane_1" bpmnElement="Process_1">
      <bpmndi:BPMNShape id="BPMNShape_StartEvent_1" bpmnElement="StartEvent_1">
        <dc:Bounds x="150" y="100" width="36" height="36" />
      </bpmndi:BPMNShape>
    </bpmndi:BPMNPlane>
  </bpmndi:BPMNDiagram>
</bpmn:definitions>`;

    this.modeler.importXML(xml).then(() => {
      this.modeler.get('canvas').zoom('fit-viewport');
    });
  }

  ngOnDestroy() {
    this.modeler?.destroy();
  }
}
```

---

## 问题排查

### 问题1: Palette 白色空白不可见

**原因**：字体文件路径问题，CSS 中引用了字体但文件无法访问

**解决**：将字体文件复制到 public 目录

### 问题2: bpmn-js 默认导出是 Viewer 不是 Modeler

**原因**：`import BpmnModeler from 'bpmn-js'` 导入的是 Viewer，只有查看功能

**解决**：使用 `import Modeler from 'bpmn-js/lib/Modeler'`

### 问题3: 容器尺寸为 0

**原因**：html, body 没有设置高度，100% 不生效

**解决**：在 styles.scss 中设置 html, body { width: 100%; height: 100%; }

### 问题4: Minimap 在右上角而非右下角

**原因**：minimap CSS 默认 `top: 20px; right: 20px`

**解决**：使用 `::ng-deep .djs-minimap { top: auto !important; bottom: 20px !important; right: 20px !important; }` 覆盖样式

---

## 运行项目

```bash
cd /Users/nickyl/Developer/Sandbox/bpmn/OrchestrationFabric/bpmn-frontend
npm run start -- --host 0.0.0.0 --port 4200
```

访问 http://localhost:4200

---

## 回滚

删除 frontend 文件夹即可：

```bash
rm -rf /Users/nickyl/Developer/Sandbox/bpmn/OrchestrationFabric
```
