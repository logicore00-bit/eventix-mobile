import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyRewardsPage } from './my-rewards.page';

describe('MyRewardsPage', () => {
  let component: MyRewardsPage;
  let fixture: ComponentFixture<MyRewardsPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(MyRewardsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
