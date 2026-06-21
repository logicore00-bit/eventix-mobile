import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { LuckyDrawDetailPageRoutingModule } from './lucky-draw-detail-routing.module';

import { LuckyDrawDetailPage } from './lucky-draw-detail.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    LuckyDrawDetailPageRoutingModule
  ],
  declarations: [LuckyDrawDetailPage]
})
export class LuckyDrawDetailPageModule {}
