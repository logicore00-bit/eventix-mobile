import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import {
  RouterModule,
  ActivatedRoute
} from '@angular/router';

@Component({
  selector: 'app-seat-select',
  templateUrl: './seat-select.page.html',
  styleUrls: ['./seat-select.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    IonicModule,
    RouterModule
  ]
})

export class SeatSelectPage {

  eventId: any;
  categoryId: any;

  selectedSeat = '';

  seats = [
    'A1','A2','A3','A4','A5',
    'B1','B2','B3','B4','B5',
    'C1','C2','C3','C4','C5'
  ];

  constructor(
    private route: ActivatedRoute
  ) {

    this.eventId =
      this.route.snapshot.paramMap.get('eventId');

    this.categoryId =
      this.route.snapshot.paramMap.get('categoryId');
  }

  selectSeat(seat: string) {

    this.selectedSeat = seat;
  }

}