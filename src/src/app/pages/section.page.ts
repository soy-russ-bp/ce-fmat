import { Component,inject } from '@angular/core';
import { ActivatedRoute,RouterLink } from '@angular/router';
@Component({standalone:true,imports:[RouterLink],template:`<section class="page-hero"><div class="section-wrap">
<a class="back-link" routerLink="/">← Inicio</a><p class="eyebrow">CONSEJO ESTUDIANTIL · FMAT UADY</p>
<h1>{{title}}</h1><p>{{intro}}</p></div></section>
<section class="section-wrap placeholder-content"><span class="status-label">SECCIÓN EN CONSTRUCCIÓN</span>
<h2>Estamos preparando este espacio.</h2><p>El contenido se incorporará conforme se verifiquen la información, las evidencias, las autorías y, cuando aplique, las condiciones de publicación.</p>
<a class="text-link" routerLink="/">Volver al inicio →</a></section>`})
export class SectionPage {private route=inject(ActivatedRoute);readonly title=this.route.snapshot.data['section'] as string;readonly intro=this.route.snapshot.data['intro'] as string;}