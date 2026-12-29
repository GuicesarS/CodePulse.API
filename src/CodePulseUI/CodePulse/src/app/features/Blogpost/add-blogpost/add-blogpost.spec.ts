import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideMarkdown } from 'ngx-markdown';
import { environment } from '../../../../environments/environment';
import { AddBlogpost } from './add-blogpost';

describe('AddBlogpost', () => {
  let component: AddBlogpost;
  let fixture: ComponentFixture<AddBlogpost>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddBlogpost],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideMarkdown()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddBlogpost);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const http = TestBed.inject(HttpTestingController);
    http.expectOne(`${environment.apiBaseUrl}/api/Categories`).flush([{ id: 'c1', name: 'Tech', urlHandle: 'tech' }]);
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should start with an invalid form and offer the existing categories', () => {
    expect(component.addBlogPostForm.valid).toBe(false);
    expect(fixture.nativeElement.textContent).toContain('Tech');
  });
});
