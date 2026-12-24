import { Component } from '@angular/core';
import { RouterLink,RouterLinkActive } from '@angular/router';
@Component({selector:'ce-site-header',standalone:true,imports:[RouterLink,RouterLinkActive],
template:`<header class="site-header">
<a class="brand" routerLink="/"><span class="brand-mark">CE</span><span><strong>CONSEJO ESTUDIANTIL</strong><small>FMAT · UADY</small></span></a>
<nav aria-label="Navegación principal">@for(item of links;track item.path){<a [routerLink]="item.path" routerLinkActive="active" [routerLinkActiveOptions]="{exact:item.path==='/'}">{{item.label}}</a>}</nav>
<a class="header-cta" href="https://www.instagram.com/ce.fmat/" target="_blank" rel="noreferrer">Conversemos ↗</a></header>`})
export class SiteHeader {readonly links=[{path:'/',label:'Inicio'},{path:'/gestion',label:'Gestión'},{path:'/proyectos',label:'Proyectos'},{path:'/emprendimientos',label:'Emprende'},{path:'/convenios',label:'Convenios'},{path:'/recursos',label:'Recursos'},{path:'/comunidad',label:'Comunidad'}];}