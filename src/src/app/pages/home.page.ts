import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
@Component({standalone:true,imports:[RouterLink],template:`
<section class="hero"><div class="hero-grid"></div><div class="hero-content">
<p class="eyebrow">CONSEJO ESTUDIANTIL · FMAT UADY · 2025—2027</p>
<h1>Una historia que<br><em>construimos juntos.</em></h1>
<p class="hero-copy">La facultad también se transforma desde sus estudiantes: con ideas, organización y voluntad para hacer que las cosas sucedan.</p>
<div class="hero-actions"><a class="button button-light" routerLink="/gestion">Conoce la gestión <span>↗</span></a><a class="text-link" routerLink="/proyectos">Explora lo que crea la comunidad →</a></div>
</div><div class="hero-note"><span>01 / 08</span><span>REPRESENTAR · CONECTAR · TRANSFORMAR</span></div></section>
<section class="intro-section section-wrap"><div class="section-kicker">MÁS QUE REPRESENTAR</div><div>
<h2>Un espacio para reconocer lo que hacemos y abrir camino a lo que sigue.</h2>
<p>Este portal reúne la memoria de una gestión, pero también quiere ser una plataforma viva para descubrir proyectos, impulsar emprendimientos, encontrar oportunidades y conectar a nuestra comunidad.</p></div></section>
<section class="directory-section"><div class="section-wrap"><div class="section-heading"><div><span class="eyebrow">EXPLORA EL PORTAL</span><h2>La comunidad tiene<br>mucho que contar.</h2></div><p>Ocho espacios para informarte, participar y encontrar nuevas posibilidades.</p></div>
<div class="directory-grid">@for(item of sections;track item.title;let i=$index){<a class="directory-card" [routerLink]="item.path"><span class="card-index">0{{i+1}}</span><div><h3>{{item.title}}</h3><p>{{item.description}}</p></div><span class="card-arrow">↗</span></a>}</div></div></section>
<section class="closing-band"><span class="eyebrow">LO QUE SIGUE TAMBIÉN NOS PERTENECE</span><h2>Hagamos posible<br><em>lo que todavía falta.</em></h2><a class="button button-outline" routerLink="/contacto">Conecta con el Consejo ↗</a></section>`})
export class HomePage {readonly sections=[
{title:'Gestión',path:'/gestion',description:'Compromisos, acciones, evidencias y aprendizajes.'},
{title:'Proyectos',path:'/proyectos',description:'Ideas estudiantiles que merecen ser conocidas.'},
{title:'Emprendimientos',path:'/emprendimientos',description:'Iniciativas y negocios de nuestra comunidad.'},
{title:'Convenios',path:'/convenios',description:'Beneficios y alianzas vigentes.'},
{title:'Recursos',path:'/recursos',description:'Herramientas para acompañar tu vida universitaria.'},
{title:'Comunidad',path:'/comunidad',description:'Personas, participación y memoria compartida.'},
{title:'Contacto',path:'/contacto',description:'Canales para acercarte y compartir propuestas.'},
{title:'Participa',path:'/contacto',description:'Tu voz también puede convertirse en acción.'}
];}