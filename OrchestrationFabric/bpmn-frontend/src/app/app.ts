import { Component } from '@angular/core';
import { BpmnEditorComponent } from './components/bpmn-editor/bpmn-editor.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [BpmnEditorComponent],
  template: '<app-bpmn-editor />',
  styles: [':host { display: block; width: 100%; height: 100%; }']
})
export class App {}
