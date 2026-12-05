import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserDynamicRouting } from './user-dynamic-routing';

describe('UserDynamicRouting', () => {
  let component: UserDynamicRouting;
  let fixture: ComponentFixture<UserDynamicRouting>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserDynamicRouting],
    }).compileComponents();

    fixture = TestBed.createComponent(UserDynamicRouting);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
