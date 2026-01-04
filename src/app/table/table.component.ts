import { Component, OnInit } from '@angular/core';
import { TaskService } from '../core/services/task.service';
import { StageService } from '../core/services/stage.service';
import { Task } from '../core/models/task.model';
import { Stage } from '../core/models/stage.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-table',
  templateUrl: './table.component.html',
  styleUrls: ['./table.component.scss']
})
export class TableComponent implements OnInit {
  tasks: Task[] = [];
  stages: Stage[] = [];
  filteredTasks: Task[] = [];
  paginatedTasks: Task[] = [];
  searchTerm: string = '';
  filterStage: string = '';
  filterPriority: string = '';
  filterAssignee: string = '';
  currentPage: number = 1;
  itemsPerPage: number = 10;

  constructor(private taskService: TaskService, private stageService: StageService, private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    console.log('Table component initialized');
    this.fetchTasks();
    this.fetchStages();
  }

  fetchTasks(): void {
    this.taskService.getTasks().subscribe(
      (data) => {
        console.log('Fetched tasks:', data);
        this.tasks = data;
        this.filterTasks();
      },
      (error) => {
        console.error('Error fetching tasks:', error);
        this.openSnackbar('Failed to fetch tasks');
      }
    );
  }

  fetchStages(): void {
    this.stageService.getStages().subscribe(stages => {
      this.stages = stages;
    });
  }

  filterTasks(): void {
    this.filteredTasks = this.tasks.filter(task => {
      const matchesSearch = task.title.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                            task.description.toLowerCase().includes(this.searchTerm.toLowerCase());
      const matchesStage = !this.filterStage || task.stageId.toString() === this.filterStage;
      const matchesPriority = !this.filterPriority || task.priority === this.filterPriority;
      const matchesAssignee = !this.filterAssignee || task.assignee === this.filterAssignee;
      return matchesSearch && matchesStage && matchesPriority && matchesAssignee;
    });
    this.currentPage = 1;
    this.paginate();
  }

  paginate(): void {
    const start = (this.currentPage - 1) * this.itemsPerPage;
    const end = start + this.itemsPerPage;
    this.paginatedTasks = this.filteredTasks.slice(start, end);
  }

  get totalPages(): number {
    return Math.ceil(this.filteredTasks.length / this.itemsPerPage);
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.paginate();
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.paginate();
    }
  }

  getStageName(stageId: number): string {
    return this.stages.find(s => s.id === stageId)?.name || '';
  }

  getUniqueAssignees(): string[] {
    return [...new Set(this.tasks.map(t => t.assignee))];
  }

  openSnackbar(message: string): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
    });
  }
}