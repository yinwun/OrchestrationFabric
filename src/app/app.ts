import { Component } from '@angular/core';
import { WorkflowListComponent } from './components/workflow-list/workflow-list.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [WorkflowListComponent],
  template: '<app-workflow-list></app-workflow-list>',
  styles: [':host { display: block; width: 100%; height: 100%; }']
})
export class App {}
