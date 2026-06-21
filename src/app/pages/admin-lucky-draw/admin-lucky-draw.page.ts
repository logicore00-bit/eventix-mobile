import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  IonicModule,
  AlertController
} from '@ionic/angular';

import { RouterModule } from '@angular/router';

import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-admin-lucky-draw',
  templateUrl: './admin-lucky-draw.page.html',
  styleUrls: ['./admin-lucky-draw.page.scss'],
  standalone: true,

  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    HttpClientModule
  ]
})
export class AdminLuckyDrawPage implements OnInit {

  draws:any[] = [];

  winner:any = null;

  constructor(
    private http: HttpClient,
    private alertCtrl: AlertController
  ) {}

  ngOnInit()
  {
    this.loadDraws();
    this.loadWinner();
  }

  loadDraws()
  {
    this.http.get<any[]>(

      'https://api.logicore.my.id/api/lucky-draw'

    )
    .subscribe({

      next:(res)=>{

        this.draws = res;
      },

      error:(err)=>{

        console.log(err);
      }

    });
  }

  loadWinner()
  {
    this.http.get<any>(

      'https://api.logicore.my.id/api/lucky-draw-winner'

    )
    .subscribe({

      next:(res)=>{

        this.winner = res;
      },

      error:(err)=>{

        console.log(err);
      }

    });
  }

  async drawWinner(draw:any)
  {
    this.http.post(

      'https://api.logicore.my.id/api/pick-winner',

      {
        lucky_draw_id: draw.id,
        event_id: draw.event_id
      }

    )
    .subscribe({

      next:()=>{

        window.alert(
          'Pemenang berhasil dipilih'
        );

        this.loadWinner();
      },

      error:(err)=>{

        console.log(err);
      }

    });
  }

}