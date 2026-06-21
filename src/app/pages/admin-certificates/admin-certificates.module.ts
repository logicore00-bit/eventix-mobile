import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AdminCertificatesPageRoutingModule } from './admin-certificates-routing.module';

import { AdminCertificatesPage } from './admin-certificates.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AdminCertificatesPageRoutingModule
  ],
  declarations: [AdminCertificatesPage]
})
export class AdminCertificatesPageModule {}
