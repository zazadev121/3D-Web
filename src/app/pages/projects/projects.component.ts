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
      category: 'E-COMMERCE · FULL-STACK',
      title: 'EverREST API Web',
      desc: 'A modern e-commerce platform built with Angular and the EverREST API. Features a seamless product browsing experience, secure checkout flow, and real-time data via RxJS.',
      imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800',
      imageAlt: 'EverREST E-commerce Platform',
      aspectClass: 'aspect-16-9',
      spanClass: 'span-8',
      linkUrl: 'https://everrest-web.vercel.app/'
    },
    {
      id: 2,
      number: '02',
      category: 'RETAIL · FRONTEND',
      title: 'TechShop NGH',
      desc: 'A premium electronics storefront delivering the latest tech accessories and devices with a seamless checkout flow built in Angular.',
      imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=70&w=800',
      imageAlt: 'TechShop NGH Platform',
      aspectClass: 'aspect-square',
      spanClass: 'span-4',
      linkUrl: 'https://techshopngh.netlify.app/'
    },
    {
      id: 3,
      number: '03',
      category: 'GAME DEV · UNITY 6',
      title: 'What the Forest Keeps',
      desc: 'A five-chapter first-person horror/mystery game built in Unity 6, set in a fictional Georgian mountain village and inspired by local mythology. Planned for Steam release.',
      imageUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=800',
      imageAlt: 'Dark atmospheric forest in fog, horror game aesthetic',
      aspectClass: 'aspect-21-9',
      spanClass: 'span-12',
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
