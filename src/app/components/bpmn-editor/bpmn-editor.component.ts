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
