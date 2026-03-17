import {
  ApplicationConfig,
  APP_INITIALIZER,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideHttpClient } from '@angular/common/http';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideRouter } from '@angular/router';
import { MatIconRegistry } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';

import { routes } from './app.routes';

function registerPhosphorIcons(iconRegistry: MatIconRegistry, sanitizer: DomSanitizer) {
  return () =>
    [
      'database',
      'lightning',
      'paper-plane-tilt',
      'terminal-window',
      'tree-view',
      'wrench',
      'broom',
      'floppy-disk',
      'caret-double-left',
      'caret-double-right',
    ].forEach((icon) =>
      iconRegistry.addSvgIconInNamespace(
        'phosphor',
        icon,
        sanitizer.bypassSecurityTrustResourceUrl(`/phosphor/${icon}.svg`),
      ),
    );
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideAnimationsAsync(),
    provideRouter(routes),
    provideHttpClient(),
    {
      provide: APP_INITIALIZER,
      useFactory: registerPhosphorIcons,
      deps: [MatIconRegistry, DomSanitizer],
      multi: true,
    },
  ],
};
