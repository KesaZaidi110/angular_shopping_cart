import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { App } from './app/app';
import { provideRouter } from '@angular/router';
import { Products } from './app/products/products';
import { AddCart } from './app/addcart/addcart';


bootstrapApplication(App,  {
  providers: [
    provideRouter([
      { path: '', component: Products },
      { path: 'cart', component: AddCart }
    ])
  ]
});