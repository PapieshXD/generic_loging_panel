import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
  FormControl,
  FormGroup,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../core/auth/auth.service';

@Component({
  standalone: true,
  selector: 'app-register',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css',
})
export class RegisterComponent {
  loading = signal(false);
  error = signal<string | null>(null);
  success = signal<string | null>(null);

  form: FormGroup<{
    email: FormControl<string>;
    password: FormControl<string>;
    password2: FormControl<string>;
  }>;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      email: this.fb.nonNullable.control('', [Validators.required, Validators.email]),
      password: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(6)]),
      password2: this.fb.nonNullable.control('', [Validators.required, Validators.minLength(6)]),
    });
  }

  private passwordsMatch(): boolean {
    const { password, password2 } = this.form.getRawValue();
    return password === password2;
  }

  submit(): void {
    this.error.set(null);
    this.success.set(null);

    if (this.form.invalid || !this.passwordsMatch()) {
      this.form.markAllAsTouched();
      if (!this.passwordsMatch()) this.error.set('Hasła muszą być takie same.');
      return;
    }

    const { email, password } = this.form.getRawValue();

    this.loading.set(true);
    this.auth.register(email, password).subscribe({
      next: () => {
        this.loading.set(false);
        this.success.set('Konto utworzone. Możesz się zalogować.');
        // sensownie: przerzuć po 0.6s do loginu
        setTimeout(() => this.router.navigateByUrl('/login'), 600);
      },
      error: (err) => {
        this.loading.set(false);

        const status = err?.status;
        const msg =
          status === 409 ? 'Użytkownik o takim e-mailu już istnieje.' :
          status === 400 ? (err?.error?.message ?? 'Niepoprawne dane rejestracji.') :
          (err?.error?.message ?? 'Błąd serwera.');

        this.error.set(msg);
      },
    });
  }
}
