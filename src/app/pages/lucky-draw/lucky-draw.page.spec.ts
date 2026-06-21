import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LuckyDrawPage } from './lucky-draw.page';

describe('LuckyDrawPage', () => {
  let component: LuckyDrawPage;
  let fixture: ComponentFixture<LuckyDrawPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LuckyDrawPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
