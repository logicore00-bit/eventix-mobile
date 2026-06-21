import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TicketSelectPage } from './ticket-select.page';

const routes: Routes = [
  {
    path: '',
    component: TicketSelectPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TicketSelectPageRoutingModule {}
