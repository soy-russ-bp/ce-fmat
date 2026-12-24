import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({selector:'ce-site-footer',standalone:true,imports:[RouterLink],template:`<footer class="site-footer">
<div><span class="eyebrow">FMAT · UADY</span><h2>Creemos el futuro<br>que queremos ver.</h2></div>
<div class="footer-meta"><a routerLink="/contacto">Contacto</a><a href="https://www.instagram.com/ce.fmat/" target="_blank" rel="noreferrer">Instagram ↗</a><small>Consejo Estudiantil FMAT · Gestión 2025–2027</small></div></footer>`})
export class SiteFooter {}