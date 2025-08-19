import { ApplicationConfig, NgModule, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, RouterModule } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { TimeAgoPipe } from './services/time-ago-pipe'; // adjust path if needed




import { routes } from './app.routes';
import { TitleCasePipe } from '@angular/common';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { FormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(),
    TimeAgoPipe,
    TitleCasePipe,
    FormsModule,
    BrowserAnimationsModule,
    provideAnimationsAsync(),
    providePrimeNG({
            theme: {
                preset: Aura,
                options:{
                  darkModeSelector: 'none'
                }
            }
        })
  ]
};


