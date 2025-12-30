import { Routes } from '@angular/router';
import { Products } from './products/products';

import { AddCart } from './addcart/addcart';

export const routes = [
  { path: '', component: Products },
  { path: 'cart', component: AddCart },
];