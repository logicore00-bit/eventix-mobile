import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LuckyDrawDetailPage } from './lucky-draw-detail.page';

const routes: Routes = [
  {
    path: '',
    component: LuckyDrawDetailPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class LuckyDrawDetailPageRoutingModule {}
