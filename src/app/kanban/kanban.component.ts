import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CdkDragDrop, moveItemInArray, transferArrayItem } from '@angular/cdk/drag-drop';
import { TaskService } from '../core/services/task.service';
import { StageService } from '../core/services/stage.service';
import { Task } from '../core/models/task.model';
import { Stage } from '../core/models/stage.model';

@Component({
  selector: 'app-kanban',
  templateUrl: './kanban.component.html',
  styleUrls: ['./kanban.component.scss']
})
export class KanbanComponent implements OnInit {
  tasks: Task[] = [];
  stages: Stage[] = [];
  taskForm: FormGroup;
  showAddForm: boolean = false;

  constructor(private taskService: TaskService, private stageService: StageService, private fb: FormBuilder) {
    this.taskForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      stageId: [1, Validators.required],
      priority: ['Medium', Validators.required],
      assignee: ['', Validators.required],
      status: ['Pending', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadTasks();
    this.loadStages();
  }

  loadTasks(): void {
    this.taskService.getTasks().subscribe(tasks => {
      this.tasks = tasks;
    });
  }

  loadStages(): void {
    this.stageService.getStages().subscribe(stages => {
      this.stages = stages;
    });
  }

  addTask(): void {
    if (this.taskForm.valid) {
      const newTask: Task = {
        id: Date.now(),
        ...this.taskForm.value
      };
      this.taskService.createTask(newTask).subscribe(() => {
        this.loadTasks();
        this.taskForm.reset();
        this.showAddForm = false;
      });
    }
  }

  drop(event: CdkDragDrop<Task[]>, stageId: number): void {
    if (event.previousContainer === event.container) {
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );
      const task = event.container.data[event.currentIndex];
      this.taskService.updateTaskStage(task.id, stageId).subscribe(() => {
        this.loadTasks();
      });
    }
  }

  getConnectedLists(): string[] {
    return this.stages.map(stage => `cdk-drop-list-${stage.id}`);
  }

  getTasksForStage(stageId: number): Task[] {
    return this.tasks.filter(task => task.stageId === stageId);
  }
}