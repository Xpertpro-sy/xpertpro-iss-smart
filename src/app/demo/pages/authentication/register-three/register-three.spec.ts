import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterThree } from './register-three';

describe('RegisterThree', () => {
  let component: RegisterThree;
  let fixture: ComponentFixture<RegisterThree>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterThree]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterThree);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
