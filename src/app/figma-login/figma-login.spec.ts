import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FigmaLogin } from './figma-login';

describe('FigmaLogin', () => {
  let component: FigmaLogin;
  let fixture: ComponentFixture<FigmaLogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FigmaLogin]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FigmaLogin);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
