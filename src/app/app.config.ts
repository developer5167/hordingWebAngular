import { ApplicationConfig, NgModule, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, RouterModule } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { TimeAgoPipe } from './services/time-ago-pipe'; // adjust path if needed




import { routes } from './app.routes';
import { TitleCasePipe } from '@angular/common';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    TimeAgoPipe,
    TitleCasePipe
  ]
};


