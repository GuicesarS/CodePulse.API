import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMarkdown } from 'ngx-markdown';
import { environment } from '../../../../environments/environment';
import { EditBlogPost } from './edit-blog-post';

describe('EditBlogPost', () => {
  let component: EditBlogPost;
  let fixture: ComponentFixture<EditBlogPost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditBlogPost],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideMarkdown()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditBlogPost);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('id', '1');
    fixture.detectChanges();

    const http = TestBed.inject(HttpTestingController);
    http.expectOne(`${environment.apiBaseUrl}/api/BlogPost/id/1`).flush({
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
    http.expectOne(`${environment.apiBaseUrl}/api/Categories`).flush([{ id: 'c1', name: 'Tech', urlHandle: 'tech' }]);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fill the form with the post', () => {
    const form = component.editBlogPostForm.getRawValue();
    expect(form.title).toBe('My first post');
    expect(form.publishedDate).toBe('2026-01-15');
    expect(form.categories).toEqual(['c1']);
  });
});
