import { Routes } from '@angular/router';
import { HomePage } from './pages/home.page';
import { SectionPage } from './pages/section.page';
export const routes:Routes=[
 {path:'',component:HomePage,title:'Inicio | Consejo Estudiantil FMAT'},
 ...[
 ['gestion','Gestión','Lo que prometimos. Lo que hicimos posible. Lo que dejamos para continuar.'],
 ['proyectos','Proyectos','Ideas que nacen en la comunidad y merecen llegar más lejos.'],
 ['emprendimientos','Emprendimientos','Conoce y apoya iniciativas creadas por nuestra comunidad.'],
 ['convenios','Convenios','Alianzas, beneficios y oportunidades con condiciones claras.'],
 ['recursos','Recursos','Herramientas útiles para la vida universitaria.'],
 ['comunidad','Comunidad','Las personas hacen posible todo lo que construimos.'],
 ['contacto','Contacto','La representación estudiantil se construye escuchando.']
 ].map(([path,section,intro])=>({path,component:SectionPage,data:{section,intro},title:`${section} | Consejo Estudiantil FMAT`})),
 {path:'**',redirectTo:''}
];