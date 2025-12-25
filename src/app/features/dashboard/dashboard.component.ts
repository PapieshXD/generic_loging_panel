import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth/auth.service';
import { HealthService, HealthResponse } from '../../core/health/health.service';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class DashboardComponent {
  health: HealthResponse | null = null;
  healthError: string | null = null;
  loading = false;

  constructor(
    private auth: AuthService,
    private healthSvc: HealthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.refreshHealth();
  }

  refreshHealth(): void {
    this.loading = true;
    this.healthError = null;

    this.healthSvc.ping().subscribe({
      next: (res) => {
        this.loading = false;
        this.health = res;
      },
      error: () => {
        this.loading = false;
        this.health = null;
        this.healthError = 'Health check nie przeszedł (API niedostępne lub błąd).';
      },
    });
  }

  logout(): void {
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }
}
