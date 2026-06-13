import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  QueryList,
  ViewChildren,
  ViewChild,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: number;
  number: string;
  category: string;
  title: string;
  desc?: string;
  imageUrl: string;
  imageAlt: string;
  aspectClass: string;
  spanClass: string;
  linkUrl?: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './projects.component.html',
  styleUrl: './projects.component.scss',
})
export class ProjectsComponent implements AfterViewInit, OnDestroy {
  @ViewChild('projectsCanvas', { static: true })
  canvasRef!: ElementRef<HTMLCanvasElement>;

  @ViewChildren('projectCard') cardRefs!: QueryList<ElementRef<HTMLElement>>;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private mesh!: THREE.Mesh;
  private animFrameId = 0;
  private targetRotX = 0;
  private targetRotY = 0;

  projects: Project[] = [
    {
      id: 1,
      number: '01',
      category: 'E-COMMERCE',
      title: 'EverREST API Web',
      desc: 'A modern e-commerce experience built with Next.js and the EverREST API. Features secure payments, quality guarantees, and trending products.',
      imageUrl: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
      imageAlt: 'EverREST E-commerce Platform',
      aspectClass: 'aspect-16-9',
      spanClass: 'span-8',
      linkUrl: 'https://everrest-web.vercel.app/'
    },
    {
      id: 2,
      number: '02',
      category: 'RETAIL',
      title: 'TechShop NG',
      desc: 'A premium electronics storefront delivering the latest tech accessories and devices with a seamless checkout flow.',
      imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=70&w=800',
      imageAlt: 'TechShop NG Platform',
      aspectClass: 'aspect-square',
      spanClass: 'span-4',
      linkUrl: 'https://techshopngh.netlify.app/'
    },
    {
      id: 3,
      number: '03',
      category: 'COMMERCIAL',
      title: 'Monolith Plaza',
      imageUrl: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=800',
      imageAlt: 'Brutalist concrete skyscraper in moody overcast sky',
      aspectClass: 'aspect-16-9',
      spanClass: 'span-8',
    },
    {
      id: 4,
      number: '04',
      category: 'INTERIOR',
      title: 'Void Residence',
      desc: 'Redefining luxury through the absence of ornament. A study in shadow and silence.',
      imageUrl: 'https://images.unsplash.com/photo-1506146332389-18140dc7b2fb?auto=format&fit=crop&q=80&w=800',
      imageAlt: 'Minimalist gallery hallway with single beam of light',
      aspectClass: 'aspect-square',
      spanClass: 'span-4',
    },
    {
      id: 5,
      number: '05',
      category: 'EXPERIMENTAL',
      title: 'Ether Pavillion',
      imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
      imageAlt: 'Glass pavilion in desert at twilight glowing electric blue',
      aspectClass: 'aspect-21-9',
      spanClass: 'span-12',
    },
    {
      id: 4,
      number: '04',
      category: 'STRUCTURAL',
      title: 'Apex Structure',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuAQOaDKrD1feAsHC9mTiTlk9u8GtscGG1kjQGvHmpIWK0tb8J-VNTfyXMJ0Kl4omYWmtqi9SuKKsZv0HNGEJCDwqvVgRC0X37iEd6BP1pbYY6cmX0zyWTpeFA8qLE4N1AzdlqD7GJSB3d_gBo_nrg1wSNaYy_1Wj0mF9f34Uo5i0MBZTDO10gZzjgAgLSrwVlJBiiv9MD30msnGn7onR9dcZkuyK9PDsMFNmwFtCdYVywQCgIiVrRqUYq_cELxGZ4dGCaVEAne04Pt1',
      imageAlt: 'Steel beams and tension cables geometric structural close-up',
      aspectClass: 'aspect-4-5',
      spanClass: 'span-5',
    },
    {
      id: 5,
      number: '05',
      category: 'URBAN',
      title: 'Pulse Metropolis',
      desc: 'Visualizing the flow of data within the physical constraints of the modern city.',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBRhA2cs-E6fIPZGSbBLkozWJL4uTVUbBTXauYZ_nAhPJsqzetS8vDrch-nq9Nt0ZrYJ4tOxdyv8_vq8AtperUR2Q-fL8yB_-6-2oddSE6VJU9qu12ZETOBocXXsCrBeYFEcerDhzvfca-AGVjTaRQC2cH24vBbYc4zt0-mdWT65KdY2NCAaSrN5V1xfZK38FraGbH-XvztZrI5i6rg9ZGA3nGjs2e8EQdTm-KjdC7LPSinaBwFHY9M6_xjxnP_YqNS5rCeMMpQWu68',
      imageAlt: 'Urban cityscape at night with electric blue light trails',
      aspectClass: 'aspect-16-10',
      spanClass: 'span-7',
    },
  ];

  ngAfterViewInit(): void {
    this.initThree();
    setTimeout(() => {
      this.initAnimations();
      ScrollTrigger.refresh();
    }, 200);
  }

  private initThree(): void {
    const canvas = this.canvasRef.nativeElement;
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || 400;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 1000);
    this.camera.position.z = 4;

    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);

    const geometry = new THREE.TorusKnotGeometry(1.2, 0.3, 100, 16);
    const material = new THREE.MeshBasicMaterial({ 
      color: 0x00aaff, 
      wireframe: true, 
      transparent: true, 
      opacity: 0.15,
      depthWrite: false
    });
    this.mesh = new THREE.Mesh(geometry, material);
    this.scene.add(this.mesh);

    this.animate();
  }

  private animate(): void {
    this.animFrameId = requestAnimationFrame(() => this.animate());
    this.mesh.rotation.x += 0.002;
    this.mesh.rotation.y += 0.003;
    
    // Mouse parallax
    this.mesh.rotation.x += (this.targetRotX - this.mesh.rotation.x) * 0.05;
    this.mesh.rotation.y += (this.targetRotY - this.mesh.rotation.y) * 0.05;
    
    this.renderer.render(this.scene, this.camera);
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    this.targetRotX = (e.clientY / window.innerHeight - 0.5) * 0.5;
    this.targetRotY = (e.clientX / window.innerWidth - 0.5) * 0.5;
  }

  private initAnimations(): void {
    // Header reveal
    gsap.from('.projects-header > *', {
      y: 50,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out',
      delay: 0.2,
    });

    // Cards reveal
    this.cardRefs.forEach((ref, i) => {
      gsap.from(ref.nativeElement, {
        y: 60,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.nativeElement,
          start: 'top 88%',
        },
        delay: i * 0.05,
      });
    });

    // 3D tilt on hover
    this.cardRefs.forEach((ref) => {
      const el = ref.nativeElement;

      el.addEventListener('mousemove', (e: MouseEvent) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(el, {
          rotationY: x * 10,
          rotationX: -y * 10,
          transformPerspective: 800,
          ease: 'power2.out',
          duration: 0.3,
        });
      });

      el.addEventListener('mouseleave', () => {
        gsap.to(el, {
          rotationY: 0,
          rotationX: 0,
          duration: 0.5,
          ease: 'power3.out',
        });
      });
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animFrameId);
    if (this.renderer) this.renderer.dispose();
    ScrollTrigger.getAll().forEach((t) => t.kill());
  }
}
