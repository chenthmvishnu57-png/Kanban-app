import { Component, OnInit } from '@angular/core';
import { TaskService } from '../core/services/task.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  totalTasks: number = 0;
  completedTasks: number = 0;
  pendingTasks: number = 0;

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    console.log('Dashboard component loaded');
    this.fetchTaskSummary();
  }

  fetchTaskSummary(): void {
    this.taskService.getTasks().subscribe(tasks => {
      this.totalTasks = tasks.length;
      this.completedTasks = tasks.filter(task => task.status === 'Done').length;
      this.pendingTasks = this.totalTasks - this.completedTasks;
    }, error => {
      console.error('Error fetching tasks:', error);
    });
  }
}