import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SiteHeader } from './site-header';
import { SiteFooter } from './site-footer';
@Component({selector:'ce-root',standalone:true,imports:[RouterOutlet,SiteHeader,SiteFooter],
template:`<ce-site-header/><main id="contenido"><router-outlet/></main><ce-site-footer/>`})
export class App {}