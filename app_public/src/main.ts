import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
//import { App } from './app/app';
import { TrackdayList } from './app/trackday-list/trackday-list';

bootstrapApplication(TrackdayList, appConfig)
  .catch((err) => console.error(err));
