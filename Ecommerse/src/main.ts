import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { Count } from './app/count/count';


bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));

  bootstrapApplication(Count, appConfig)
  .catch((err) => console.error(err));

