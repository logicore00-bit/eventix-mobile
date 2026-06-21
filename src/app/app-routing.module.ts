import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [

  {
    path: '',
    redirectTo: 'pages/onboarding',
    pathMatch: 'full'
  },

  {
    path: 'pages/onboarding',
    loadComponent: () =>
      import('./pages/onboarding/onboarding.page').then(
        m => m.OnboardingPage
      )
  },

  {
    path: 'pages/auth',
    loadComponent: () =>
      import('./pages/auth/auth.page').then(
        m => m.AuthPage
      )
  },

  {
    path: 'pages/home',
    loadComponent: () =>
      import('./pages/home/home.page').then(
        m => m.HomePage
      )
  },

  {
    path: 'pages/event-detail/:id',
    loadComponent: () =>
      import('./pages/event-detail/event-detail.page').then(
        m => m.EventDetailPage
      )
  },

  {
    path: 'pages/ticket-select/:id',
    loadComponent: () =>
      import('./pages/ticket-select/ticket-select.page').then(
        m => m.TicketSelectPage
      )
  },

  {
    path: 'pages/seat-select/:eventId/:categoryId',
    loadComponent: () =>
      import('./pages/seat-select/seat-select.page').then(
        m => m.SeatSelectPage
      )
  },

  {
    path: 'pages/payment/:eventId/:categoryId/:seat',
    loadComponent: () =>
      import('./pages/payment/payment.page').then(
        m => m.PaymentPage
      )
  },

  {
  path: 'pages/my-events',
  loadComponent: () =>
    import('./pages/my-events/my-events.page')
      .then(m => m.MyEventsPage)
},

  {
    path: 'pages/my-ticket',
    loadComponent: () =>
      import('./pages/my-ticket/my-ticket.page').then(
        m => m.MyTicketPage
      )
  },

  {
    path: 'pages/lucky-draw',
    loadComponent: () =>
      import('./pages/lucky-draw/lucky-draw.page').then(
        m => m.LuckyDrawPage
      )
  },

  {
    path: 'pages/notifications',
    loadComponent: () =>
      import('./pages/notifications/notifications.page').then(
        m => m.NotificationsPage
      )
  },

  {
    path: 'pages/profile',
    loadComponent: () =>
      import('./pages/profile/profile.page').then(
        m => m.ProfilePage
      )
  },

  {
    path: 'pages/certificate',

    loadComponent: () =>
      import('./pages/certificate/certificate.page').then(
        m => m.CertificatePage
      )
  },

  {
    path: 'pages/admin-dashboard',

    loadComponent: () =>
      import('./pages/admin-dashboard/admin-dashboard.page').then(
        m => m.AdminDashboardPage
      )
  },

  {
    path: 'pages/admin-scanner',

    loadComponent: () =>
      import('./pages/admin-scanner/admin-scanner.page').then(
        m => m.AdminScannerPage
      )
  },

  {
    path: 'pages/admin-events',

    loadComponent: () =>
      import('./pages/admin-events/admin-events.page').then(
        m => m.AdminEventsPage
      )
  },

  {
    path: 'pages/admin-users',

    loadComponent: () =>
      import('./pages/admin-users/admin-users.page').then(
        m => m.AdminUsersPage
      )
  },

  {
    path: 'pages/admin-lucky-draw',

    loadComponent: () =>
      import('./pages/admin-lucky-draw/admin-lucky-draw.page').then(
        m => m.AdminLuckyDrawPage
      )
  },

    {
    path: 'pages/admin-certificates',

    loadComponent: () =>
      import('./pages/admin-certificates/admin-certificates.page').then(
        m => m.AdminCertificatePage
      )
  },

  {
  path: 'pages/forgot-password',

  loadComponent: () =>
    import('./pages/forgot-password/forgot-password.page').then(
      m => m.ForgotPasswordPage
    )
},


{
  path: 'pages/register',

  loadComponent: () =>
    import('./pages/register/register.page').then(
      m => m.RegisterPage
    )
},

  {
    path: '**',
    redirectTo: 'pages/onboarding'
  },
  

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})

export class AppRoutingModule {}