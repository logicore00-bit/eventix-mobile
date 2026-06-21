import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LuckyDrawDetailPage } from './lucky-draw-detail.page';

describe('LuckyDrawDetailPage', () => {
  let component: LuckyDrawDetailPage;
  let fixture: ComponentFixture<LuckyDrawDetailPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(LuckyDrawDetailPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
