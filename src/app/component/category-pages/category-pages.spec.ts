import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CategoryPages } from './category-pages';

describe('CategoryPages', () => {
  let component: CategoryPages;
  let fixture: ComponentFixture<CategoryPages>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CategoryPages]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CategoryPages);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
