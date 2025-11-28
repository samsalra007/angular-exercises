import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DataBindingMainPage } from './data-binding-main-page';

describe('DataBindingMainPage', () => {
  let component: DataBindingMainPage;
  let fixture: ComponentFixture<DataBindingMainPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DataBindingMainPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DataBindingMainPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
