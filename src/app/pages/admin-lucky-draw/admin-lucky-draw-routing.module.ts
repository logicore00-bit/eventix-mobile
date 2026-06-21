import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AdminLuckyDrawPage } from './admin-lucky-draw.page';

const routes: Routes = [
  {
    path: '',
    component: AdminLuckyDrawPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AdminLuckyDrawPageRoutingModule {}
