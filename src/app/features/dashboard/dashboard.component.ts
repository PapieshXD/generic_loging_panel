import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HealthService, HealthDto } from '../../core/health/health.service';
import { AuthService } from '../../core/auth/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent implements OnInit {
  loading = signal(false);
  status = signal<'idle' | 'ok' | 'down'>('idle');
  health = signal<HealthDto | null>(null);
  error = signal<string | null>(null);

  constructor(
    private healthSvc: HealthService,
    private auth: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    console.log('[DASHBOARD] refresh()');
    this.loading.set(true);
    this.error.set(null);
    this.status.set('idle');

    this.healthSvc.ping().subscribe({
      next: (res) => {
        this.loading.set(false);
        this.health.set(res);
        this.status.set(res?.status === 'ok' ? 'ok' : 'down');
      },
      error: (err) => {
        this.loading.set(false);
        this.health.set(null);
        this.status.set('down');
        this.error.set(err?.message ?? 'Health check failed');
      },
    });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
