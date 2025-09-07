import { Routes } from '@angular/router';
import { LoginComponent } from './login/login';
import { SignupComponent } from './signup/signup';
import { ProductListComponent } from './product-list/product-list';
import { CartComponent } from './cart/cart';
import { AuthGuard, AdminGuard } from './guards/auth.guard';
import { AdminProductManagementComponent } from './admin-product-management/admin-product-management';
import { ContactUsComponent } from './contact-us/contact-us';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'signup', component: SignupComponent },
  { path: 'products', component: ProductListComponent, canActivate: [AuthGuard] },
  { path: 'cart', component: CartComponent, canActivate: [AuthGuard] },
  { path: 'admin/products', component: AdminProductManagementComponent, canActivate: [AdminGuard] },
  { path: 'contact-us', component: ContactUsComponent },
  
  { path: '', redirectTo: '/products', pathMatch: 'full' },
  { path: '**', redirectTo: '/products' } // fallback لأي مسار مش معروف
];
