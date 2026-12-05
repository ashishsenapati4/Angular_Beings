import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NewProfile } from './new-profile';

describe('NewProfile', () => {
  let component: NewProfile;
  let fixture: ComponentFixture<NewProfile>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewProfile],
    }).compileComponents();

    fixture = TestBed.createComponent(NewProfile);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
