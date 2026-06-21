import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-payment-qris',
  templateUrl: './payment-qris.page.html',
  styleUrls: ['./payment-qris.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    IonicModule,
    RouterModule
  ]
})
export class PaymentQrisPage {}