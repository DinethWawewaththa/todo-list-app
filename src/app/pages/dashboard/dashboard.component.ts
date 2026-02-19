import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { FolderService } from '../../services/folder.service';
import { AuthService } from '../../services/auth.service';
import { Task, TaskSummary } from '../../models/task.model';
import { Folder } from '../../models/folder.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  taskSummary: TaskSummary = {
    total: 0,
    completed: 0,
    pending: 0,
    urgent: 0
  };
  
  todayTasks: Task[] = [];
  folders: Folder[] = [];
  completionPercentage: number = 0;
  isLoading: boolean = true;
  showQuickAddModal: boolean = false;
  isDarkMode: boolean = false;

  constructor(
    private taskService: TaskService,
    private folderService: FolderService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
    this.loadThemePreference();
  }

  loadDashboardData(): void {
    this.isLoading = true;
    
    Promise.all([
      this.taskService.getAllTasks().toPromise(),
      this.taskService.getTodayTasks().toPromise(),
      this.folderService.getAllFolders().toPromise()
    ])
      .then(([tasks, todayTasks, folders]) => {
        if (tasks) {
          this.taskSummary = this.taskService.calculateTaskSummary(tasks);
        }
        this.todayTasks = todayTasks || [];
        this.folders = folders || [];
        this.calculateCompletionPercentage(this.todayTasks);
        this.isLoading = false;
      })
      .catch(error => {
        console.error('Error loading dashboard data:', error);
        this.isLoading = false;
      });
  }

  calculateCompletionPercentage(todayTasks: Task[]): void {
    if (todayTasks.length === 0) {
      this.completionPercentage = 0;
      return;
    }
    const completed = todayTasks.filter(t => t.completed).length;
    this.completionPercentage = Math.round((completed / todayTasks.length) * 100);
  }

  isOverdue(task: Task): boolean {
    if (!task.dueDate) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(task.dueDate);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today && !task.completed;
  }

  completeTask(taskId: number | undefined): void {
    if (!taskId) return;
    
    this.taskService.completeTask(taskId).subscribe({
      next: () => {
        this.loadDashboardData();
      },
      error: (error) => {
        console.error('Error completing task:', error);
        alert('Failed to complete task. Please try again.');
      }
    });
  }

  viewTask(taskId: number | undefined): void {
    if (!taskId) return;
    this.router.navigate(['/tasks', taskId]);
  }

  navigateToFolder(folderId: number | undefined): void {
    if (!folderId) return;
    this.router.navigate(['/folders', folderId]);
  }

  navigateToNewFolder(): void {
    this.router.navigate(['/folders/new']);
  }

  openQuickAddModal(): void {
    this.showQuickAddModal = true;
  }

  closeQuickAddModal(): void {
    this.showQuickAddModal = false;
  }

  onTaskAdded(): void {
    this.closeQuickAddModal();
    this.loadDashboardData();
  }

  toggleTheme(): void {
    this.isDarkMode = !this.isDarkMode;
    localStorage.setItem('theme', this.isDarkMode ? 'dark' : 'light');
    this.applyTheme();
  }

  loadThemePreference(): void {
    const savedTheme = localStorage.getItem('theme');
    this.isDarkMode = savedTheme === 'dark';
    this.applyTheme();
  }

  applyTheme(): void {
    if (this.isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }

  logout(): void {
    this.authService.logout();
  }

  get currentUser() {
    return this.authService.getCurrentUser();
  }

  get username(): string {
    return this.currentUser?.username || 'User';
  }

  get completedTodayCount(): number {
    return this.todayTasks.filter(t => t.completed).length;
  }

  getTaskLabel(count: number): string {
    return count === 1 ? 'task' : 'tasks';
  }
}
