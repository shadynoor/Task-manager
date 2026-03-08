import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { AsyncPipe } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import { TaskListComponent } from '../task-list/task-list.component';

/**
 * Dashboard component
 */
@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  standalone: true,
  imports: [
    MatToolbarModule,
    MatButtonModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    AsyncPipe,
    TaskListComponent,
    MatIconModule,
  ],
})
export class DashboardComponent {
  private breakpointObserver = inject(BreakpointObserver);
  public navItems = [
    { icon: 'dashboard', title: 'Dashboard' },
    { icon: 'check_box', title: 'Tasks' },
    { icon: 'today', title: 'Calendar' },
    { icon: 'analytics', title: 'Analytics' },
    { icon: 'group', title: 'Team' },
    { icon: 'settings', title: 'Settings' },
  ];

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset).pipe(
    map((result) => result.matches),
    shareReplay(),
  );
}
