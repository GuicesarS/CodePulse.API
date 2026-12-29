import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { Home } from './home';

describe('Home', () => {
  let component: Home;
  let fixture: ComponentFixture<Home>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Home],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Home);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const http = TestBed.inject(HttpTestingController);
    http.expectOne(`${environment.apiBaseUrl}/api/BlogPost`).flush([{
      id: '1',
      title: 'My first post',
      shortDescription: 'A short description',
      content: 'Some **bold** text',
      featuredImageUrl: 'data:,',
      urlHandle: 'my-first-post',
      publishedDate: '2026-01-15T00:00:00Z',
      author: 'Author',
      isVisible: true,
      categories: [{ id: 'c1', name: 'Tech', urlHandle: 'tech' }]
    }]);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should link each post to its page', () => {
    const card = fixture.nativeElement.querySelector('.card') as HTMLElement;
    expect(card.querySelector('h2')?.textContent).toContain('My first post');
    expect(card.querySelector('a')?.getAttribute('href')).toBe('/blog/my-first-post');
  });
});
