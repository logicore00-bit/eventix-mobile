import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminLuckyDrawPage } from './admin-lucky-draw.page';

describe('AdminLuckyDrawPage', () => {
  let component: AdminLuckyDrawPage;
  let fixture: ComponentFixture<AdminLuckyDrawPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminLuckyDrawPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
