import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterTwo } from './register-two';

describe('RegisterTwo', () => {
  let component: RegisterTwo;
  let fixture: ComponentFixture<RegisterTwo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterTwo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterTwo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
