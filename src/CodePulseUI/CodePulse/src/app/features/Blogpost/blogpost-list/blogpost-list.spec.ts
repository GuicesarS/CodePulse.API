import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { environment } from '../../../../environments/environment';
import { BlogpostList } from './blogpost-list';

describe('BlogpostList', () => {
  let component: BlogpostList;
  let fixture: ComponentFixture<BlogpostList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogpostList],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlogpostList);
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

  it('should list the posts returned by the API', () => {
    const row = fixture.nativeElement.querySelector('tbody tr') as HTMLElement;
    expect(row.textContent).toContain('My first post');
    expect(row.textContent).toContain('Tech');
  });
});
