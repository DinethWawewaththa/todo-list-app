import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { TaskService } from '../../services/task.service';
import { FolderService } from '../../services/folder.service';
import { Task, TaskPriority } from '../../models/task.model';
import { Folder } from '../../models/folder.model';

@Component({
  selector: 'app-quick-add-task',
  templateUrl: './quick-add-task.component.html',
  styleUrls: ['./quick-add-task.component.css']
})
export class QuickAddTaskComponent implements OnInit {
  @Output() taskAdded = new EventEmitter<void>();
  @Output() closeModal = new EventEmitter<void>();

  taskForm: FormGroup;
  folders: Folder[] = [];
  priorities = Object.values(TaskPriority);
  isSubmitting = false;

  constructor(
    private fb: FormBuilder,
    private taskService: TaskService,
    private folderService: FolderService
  ) {
    this.taskForm = this.fb.group({
      title: ['', [Validators.required, Validators.minLength(3)]],
      description: [''],
      dueDate: [''],
      dueTime: [''],
      priority: [TaskPriority.MEDIUM, Validators.required],
      folderId: [null]
    });
  }

  ngOnInit(): void {
    this.loadFolders();
    this.setDefaultDate();
  }

  loadFolders(): void {
    this.folderService.getAllFolders().subscribe({
      next: (folders) => {
        this.folders = folders;
      },
      error: (error) => {
        console.error('Error loading folders:', error);
      }
    });
  }

  setDefaultDate(): void {
    const today = new Date();
    const dateString = today.toISOString().split('T')[0];
    this.taskForm.patchValue({ dueDate: dateString });
  }

  onSubmit(): void {
    if (this.taskForm.invalid) {
      this.taskForm.markAllAsTouched();
      return;
    }

    this.isSubmitting = true;

    const task: Task = {
      ...this.taskForm.value,
      completed: false
    };

    this.taskService.createTask(task).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.taskAdded.emit();
      },
      error: (error) => {
        console.error('Error creating task:', error);
        alert('Failed to create task. Please try again.');
        this.isSubmitting = false;
      }
    });
  }

  onClose(): void {
    this.closeModal.emit();
  }

  get title() {
    return this.taskForm.get('title');
  }
}
