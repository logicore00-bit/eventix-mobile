import {
  Component,
  ViewChild,
  ElementRef
} from '@angular/core';

import { CommonModule } from '@angular/common';
import { IonicModule, AlertController } from '@ionic/angular';
import { RouterModule } from '@angular/router';

import {
  BrowserMultiFormatReader
} from '@zxing/browser';

import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-admin-scanner',
  templateUrl: './admin-scanner.page.html',
  styleUrls: ['./admin-scanner.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    HttpClientModule
  ]
})
export class AdminScannerPage {

  @ViewChild('video')
  video!: ElementRef;

  scannedTicket = '-';

  status = 'Belum Scan';

  codeReader = new BrowserMultiFormatReader();

  isScanning = false;

  constructor(
    private http: HttpClient,
    private alertCtrl: AlertController
  ) {}

async startScanner() {

  if (this.isScanning) return;

  this.isScanning = true;

  const devices =
    await BrowserMultiFormatReader.listVideoInputDevices();

  console.log('DEVICES = ', devices);

  const backCamera = devices.find(device =>
    device.label.toLowerCase().includes('back') ||
    device.label.toLowerCase().includes('rear')
  );

  const deviceId =
    backCamera?.deviceId ||
    devices[devices.length - 1].deviceId;

  console.log('USE CAMERA = ', deviceId);

  this.codeReader.decodeFromVideoDevice(

    deviceId,

    this.video.nativeElement,

    (result, err) => {

      if (result) {

        const ticketCode =
          result.getText();

        console.log(
          'QR RESULT = ',
          ticketCode
        );

        this.scannedTicket =
          ticketCode;

        this.isScanning = false;

        this.checkin(ticketCode);
      }

    }

  );

}

  async checkin(ticketCode: string) {

    console.log(
      'SEND TO API =',
      ticketCode
    );

    this.http.post<any>(

      'https://api.logicore.my.id/api/checkin',

      {
        ticket_code: ticketCode
      }

    )
    .subscribe({

      next: async (res) => {

        console.log(
          'SUCCESS',
          res
        );

        this.status = 'VALID';

        const alert =
          await this.alertCtrl.create({

            header: 'Berhasil',

            message:
              res.message,

            buttons: ['OK']

          });

        await alert.present();
      },

      error: async (err) => {

        console.log(
          'ERROR',
          err
        );

        this.status =
          'SUDAH DIGUNAKAN';

        const alert =
          await this.alertCtrl.create({

            header: 'Gagal',

            message:
              err?.error?.message ||
              'Tiket sudah digunakan',

            buttons: ['OK']

          });

        await alert.present();
      }

    });
  }
}