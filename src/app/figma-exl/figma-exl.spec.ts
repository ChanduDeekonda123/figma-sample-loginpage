import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FigmaExl } from './figma-exl';

describe('FigmaExl', () => {
  let component: FigmaExl;
  let fixture: ComponentFixture<FigmaExl>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FigmaExl]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FigmaExl);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
