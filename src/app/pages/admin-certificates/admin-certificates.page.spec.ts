import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AdminCertificatesPage } from './admin-certificates.page';

describe('AdminCertificatesPage', () => {
  let component: AdminCertificatesPage;
  let fixture: ComponentFixture<AdminCertificatesPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(AdminCertificatesPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
