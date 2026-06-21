import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TicketSelectPage } from './ticket-select.page';

describe('TicketSelectPage', () => {
  let component: TicketSelectPage;
  let fixture: ComponentFixture<TicketSelectPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TicketSelectPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
