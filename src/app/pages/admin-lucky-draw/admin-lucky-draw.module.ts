import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AdminLuckyDrawPageRoutingModule } from './admin-lucky-draw-routing.module';

import { AdminLuckyDrawPage } from './admin-lucky-draw.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AdminLuckyDrawPageRoutingModule
  ],
  declarations: [AdminLuckyDrawPage]
})
export class AdminLuckyDrawPageModule {}
