import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./pages/home/home.component').then((m) => m.HomeComponent),
    title: 'STUDIO_ARCH | Architectural & Digital Brutalism',
    data: { description: 'A multidisciplinary design practice led by creative direction that bridges architectural precision with editorial fluidity.' }
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./pages/about/about.component').then((m) => m.AboutComponent),
    title: 'About | STUDIO_ARCH',
    data: { description: 'Learn about STUDIO_ARCH, an architectural studio dedicated to the intersection of raw materiality and digital precision.' }
  },
  {
    path: 'projects',
    loadComponent: () =>
      import('./pages/projects/projects.component').then(
        (m) => m.ProjectsComponent
      ),
    title: 'Projects | STUDIO_ARCH',
    data: { description: 'Explore the architectural registry of STUDIO_ARCH. Brutalist geometry and digital minimalism through high-fidelity visual storytelling.' }
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./pages/contact/contact.component').then(
        (m) => m.ContactComponent
      ),
    title: 'Contact | STUDIO_ARCH',
    data: { description: 'Get in touch with STUDIO_ARCH to commission structurally significant projects.' }
  },
  { path: '**', redirectTo: '' },
];
