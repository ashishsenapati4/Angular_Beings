import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserChildComp } from './user-child-comp';

describe('UserChildComp', () => {
  let component: UserChildComp;
  let fixture: ComponentFixture<UserChildComp>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserChildComp],
    }).compileComponents();

    fixture = TestBed.createComponent(UserChildComp);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
