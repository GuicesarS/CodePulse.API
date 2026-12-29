import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { environment } from '../../../../environments/environment';
import { EditCategory } from './edit-category';

describe('EditCategory', () => {
  let component: EditCategory;
  let fixture: ComponentFixture<EditCategory>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditCategory],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditCategory);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('id', 'c1');
    fixture.detectChanges();

    const http = TestBed.inject(HttpTestingController);
    http.expectOne(`${environment.apiBaseUrl}/api/Categories/c1`).flush({ id: 'c1', name: 'Tech', urlHandle: 'tech' });
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should fill the form with the category', () => {
    expect(component.editCategoryFormGroup.getRawValue()).toEqual({
      categoryName: 'Tech',
      categoryUrlHandle: 'tech'
    });
  });
});
