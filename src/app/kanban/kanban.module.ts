import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { KanbanComponent } from './kanban.component';
import { DragDropModule } from '@angular/cdk/drag-drop';
import { SharedModule } from '../shared/shared.module';
import { ReactiveFormsModule } from '@angular/forms';
import { KanbanRoutingModule } from './kanban-routing.module';

@NgModule({
  declarations: [KanbanComponent],
  imports: [
    CommonModule,
    DragDropModule,
    SharedModule,
    ReactiveFormsModule,
    KanbanRoutingModule
  ],
  exports: [KanbanComponent]
})
export class KanbanModule { }