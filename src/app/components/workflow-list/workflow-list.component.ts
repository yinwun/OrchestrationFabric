import { Component } from '@angular/core';

interface WorkflowItem {
  id: string;
  name: string;
  version: number;
  modified: Date;
}

@Component({
  selector: 'app-workflow-list',
  standalone: true,
  imports: [],
  templateUrl: './workflow-list.component.html',
  styleUrl: './workflow-list.component.scss'
})
export class WorkflowListComponent {
  workflows: WorkflowItem[] = [
    { id: '1', name: 'Leave Request', version: 1, modified: new Date('2026-04-19') },
    { id: '2', name: 'Leave Request', version: 2, modified: new Date('2026-04-20') },
    { id: '3', name: 'Approval Process', version: 1, modified: new Date('2026-04-18') }
  ];

  onNew(): void {
    console.log('New clicked');
  }

  onImport(): void {
    console.log('Import clicked');
  }

  onEdit(workflow: WorkflowItem): void {
    console.log('Edit clicked', workflow);
  }

  onDelete(workflow: WorkflowItem): void {
    console.log('Delete clicked', workflow);
  }

  onDeploy(workflow: WorkflowItem): void {
    console.log('Deploy clicked', workflow);
  }

  onDownload(workflow: WorkflowItem): void {
    console.log('Download clicked', workflow);
  }

  formatDate(date: Date): string {
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  }
}
