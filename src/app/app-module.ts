import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';


import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Productos } from './components/productos/productos';

@NgModule({
  declarations: [
    App,
    Productos
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule,
  ],
  providers: [
    provideClientHydration(),
    provideHttpClient()
  ],
  bootstrap: [App]
})
export class AppModule { }
