import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { StageService } from '../core/services/stage.service';
import { SnackbarService } from '../shared/components/app-snackbar/app-snackbar.service';
import { Stage } from '../core/models/stage.model';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent implements OnInit {
  stagesForm: FormGroup;
  stages: Stage[] = [];

  constructor(
    private fb: FormBuilder,
    private stageService: StageService,
    private snackbar: SnackbarService
  ) {
    this.stagesForm = this.fb.group({
      stageName: ['', Validators.required]
    });
  }

  ngOnInit(): void {
    this.loadStages();
  }

  loadStages(): void {
    this.stageService.getStages().subscribe(stages => {
      this.stages = stages;
    });
  }

  addStage(): void {
    if (this.stagesForm.valid) {
      const stageName = this.stagesForm.value.stageName;
      const newStage: Stage = { id: Date.now(), name: stageName };
      this.stageService.addStage(newStage).subscribe(() => {
        this.stages.push(newStage);
        this.stagesForm.reset();
        this.snackbar.showMessage('Stage added successfully!');
      });
    }
  }

  removeStage(stage: Stage): void {
    this.stageService.removeStage(stage).subscribe(() => {
      this.stages = this.stages.filter(s => s.id !== stage.id);
      this.snackbar.showMessage('Stage removed successfully!');
    });
  }

  renameStage(stage: Stage): void {
    this.stageService.updateStage(stage).subscribe(() => {
      this.snackbar.showMessage('Stage renamed successfully!');
    });
  }
}