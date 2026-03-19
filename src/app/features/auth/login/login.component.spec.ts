import { TestBed } from '@angular/core/testing';
import { ActivatedRoute, Router, convertToParamMap } from '@angular/router';
import { of, throwError } from 'rxjs';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { LoginComponent } from './login.component';
import { AuthService } from '../../../core/auth/auth.service';

describe('LoginComponent', () => {
  let authServiceSpy: Pick<AuthService, 'isAuthenticated' | 'login'>;
  let routerSpy: Pick<Router, 'navigate' | 'navigateByUrl'>;

  beforeEach(async () => {
    authServiceSpy = {
      isAuthenticated: jest.fn().mockReturnValue(false),
      login: jest.fn()
    };

    routerSpy = {
      navigate: jest.fn(),
      navigateByUrl: jest.fn()
    };

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideNoopAnimations(),
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              queryParamMap: convertToParamMap({ returnUrl: '/dashboard' })
            }
          }
        }
      ]
    }).compileComponents();
  });

  it('should create', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;
    expect(component).toBeTruthy();
  });

  it('should redirect if already authenticated', () => {
    (authServiceSpy.isAuthenticated as jest.Mock).mockReturnValue(true);
    const fixture = TestBed.createComponent(LoginComponent);

    fixture.detectChanges();

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/dashboard']);
  });

  it('should not login when form is invalid', () => {
    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;

    fixture.detectChanges();
    component.submit();

    expect(authServiceSpy.login).not.toHaveBeenCalled();
  });

  it('should call login and navigate on success', () => {
    (authServiceSpy.login as jest.Mock).mockReturnValue(
      of({ user: { id: 1, email: 'admin@demo.com', name: 'Ana', role: 'admin' }, token: 'mock' })
    );

    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;

    fixture.detectChanges();
    component.loginForm.setValue({ email: 'admin@demo.com', password: 'admin123' });
    component.submit();

    expect(authServiceSpy.login).toHaveBeenCalledWith('admin@demo.com', 'admin123');
    expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/dashboard');
    expect(component.errorMessage).toBe('');
  });

  it('should show error when login fails', () => {
    (authServiceSpy.login as jest.Mock).mockReturnValue(throwError(() => new Error('invalid')));

    const fixture = TestBed.createComponent(LoginComponent);
    const component = fixture.componentInstance;

    fixture.detectChanges();
    component.loginForm.setValue({ email: 'admin@demo.com', password: 'bad-pass' });
    component.submit();

    expect(component.errorMessage).toBe('Email o password incorrecto.');
  });
});