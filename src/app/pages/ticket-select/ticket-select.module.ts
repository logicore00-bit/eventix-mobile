import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { TicketSelectPageRoutingModule } from './ticket-select-routing.module';

import { TicketSelectPage } from './ticket-select.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    TicketSelectPageRoutingModule
  ],
  declarations: [TicketSelectPage]
})
export class TicketSelectPageModule {}
