import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { AuthService } from '../../../features/Auth/service/auth-service';
import { Navbar } from './navbar';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Navbar],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show the admin menu only to writers', async () => {
    const page = fixture.nativeElement as HTMLElement;
    expect(page.textContent).toContain('Login');
    expect(page.textContent).not.toContain('Admin');

    TestBed.inject(AuthService).setUser({ email: 'writer@test.local', roles: ['Writer'] });
    await fixture.whenStable();

    expect(page.textContent).toContain('Admin');
    expect(page.textContent).toContain('Logout');
  });
});
