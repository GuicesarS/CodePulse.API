import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMarkdown } from 'ngx-markdown';
import { environment } from '../../../../environments/environment';
import { BlogDetails } from './blog-details';

describe('BlogDetails', () => {
  let component: BlogDetails;
  let fixture: ComponentFixture<BlogDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BlogDetails],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideMarkdown()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BlogDetails);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('url', 'my-first-post');
    fixture.detectChanges();

    const http = TestBed.inject(HttpTestingController);
    http.expectOne(`${environment.apiBaseUrl}/api/BlogPost/url/my-first-post`).flush({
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
    });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the title and the markdown content', () => {
    const page = fixture.nativeElement as HTMLElement;
    expect(page.querySelector('h1')?.textContent).toBe('My first post');
    expect(page.querySelector('markdown strong')?.textContent).toBe('bold');
  });
});
