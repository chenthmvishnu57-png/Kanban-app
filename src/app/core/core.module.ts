import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from './auth/auth.service';
import { TaskService } from './services/task.service';
import { StageService } from './services/stage.service';

@NgModule({
  imports: [
    CommonModule
  ],
  providers: [
    AuthService,
    TaskService,
    StageService
  ]
})
export class CoreModule { }