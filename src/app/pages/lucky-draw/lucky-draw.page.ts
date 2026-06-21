import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import {
  HttpClient,
  HttpClientModule
} from '@angular/common/http';

@Component({
  selector: 'app-lucky-draw',
  templateUrl: './lucky-draw.page.html',
  styleUrls: ['./lucky-draw.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    RouterModule,
    HttpClientModule
  ]
})

export class LuckyDrawPage implements OnInit {

  draws: any[] = [];

  winner: any = null;

  joinedDraws: number[] = [];

  constructor(
    private http: HttpClient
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
    .subscribe(res => {

      this.draws = res;

      console.log(
        'DRAWS:',
        res
      );

    });
  }

  loadWinner()
  {
    this.http.get(
      'https://api.logicore.my.id/api/lucky-draw-winner'
    )
    .subscribe((res:any) => {

      this.winner = res;

      console.log(
        'WINNER:',
        res
      );

    });
  }

  joinDraw(drawId: number)
  {
    const user = JSON.parse(
      localStorage.getItem('user') || '{}'
    );

    this.http.post(
      'https://api.logicore.my.id/api/join-lucky-draw',
      {
        lucky_draw_id: drawId,
        user_id: user.id
      }
    )
    .subscribe({

      next: (res: any) => {

        alert(res.message);

        if (
          !this.joinedDraws.includes(drawId)
        ) {
          this.joinedDraws.push(drawId);
        }

      },

      error: (err) => {

        console.log(err);

        alert(
          err.error?.message ||
          'Gagal ikut lucky draw'
        );

      }

    });
  }

}