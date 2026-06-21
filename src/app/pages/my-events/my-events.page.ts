import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { HttpClientModule, HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-my-events',
  templateUrl: './my-events.page.html',
  styleUrls: ['./my-events.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonicModule,
    HttpClientModule
  ]
})
export class MyEventsPage implements OnInit {

  events:any[] = [];

  constructor(
    private http: HttpClient
  ) {}

  ngOnInit()
  {
    const user = JSON.parse(
      localStorage.getItem('user') || '{}'
    );

    this.http.get<any[]>(

      `https://api.logicore.my.id/api/my-events/${user.id}`

    )
    .subscribe(res => {

      console.log(res);

      this.events = res;

    });
  }
}