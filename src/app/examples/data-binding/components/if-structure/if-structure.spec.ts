import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IfStructure } from './if-structure';

describe('IfStructure', () => {
  let component: IfStructure;
  let fixture: ComponentFixture<IfStructure>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IfStructure]
    })
    .compileComponents();

    fixture = TestBed.createComponent(IfStructure);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
