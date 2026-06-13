import { Component, AfterViewInit, OnDestroy, ElementRef, ViewChild, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './about.component.html',
  styleUrl: './about.component.scss',
})
export class AboutComponent implements AfterViewInit, OnDestroy {
  @ViewChild('aboutCanvas', { static: true })
  canvasRef!: ElementRef<HTMLCanvasElement>;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private particles!: THREE.Points;
  private animFrameId = 0;
  private targetRotX = 0;
  private targetRotY = 0;

  stats = [
    { value: '12+', label: 'Global Awards' },
    { value: '85', label: 'Projects Delivered' },
    { value: '09', label: 'Countries Reached' },
    { value: '04', label: 'Design Biennales' },
  ];

  timeline = [
    {
      year: '2024',
      title: 'Expansion into Digital Sculpting',
      desc: 'Exploring the intersection of generative AI and physical spatial design in Zurich.',
      role: 'Lead Architect',
    },
    {
      year: '2022',
      title: 'The Brutalist Monograph',
      desc: 'Award-winning editorial series documenting post-war architecture across Central Europe.',
      role: 'Creative Director',
    },
    {
      year: '2020',
      title: 'Studio Foundation',
      desc: 'Opening the doors of STUDIO_ARCH in a converted warehouse in East London.',
      role: 'Founder',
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
    this.camera.position.z = 5;

    this.renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);

    const geometry = new THREE.BufferGeometry();
    const vertices = [];
    for (let i = 0; i < 2000; i++) {
      vertices.push((Math.random() - 0.5) * 10);
      vertices.push((Math.random() - 0.5) * 10);
      vertices.push((Math.random() - 0.5) * 10);
    }
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));

    const material = new THREE.PointsMaterial({
      color: 0x00aaff,
      size: 0.02,
      transparent: true,
      opacity: 0.4,
      depthWrite: false
    });

    this.particles = new THREE.Points(geometry, material);
    this.scene.add(this.particles);

    this.animate();
  }

  private animate(): void {
    this.animFrameId = requestAnimationFrame(() => this.animate());
    this.particles.rotation.y -= 0.001;
    this.particles.rotation.x -= 0.0005;

    this.particles.rotation.x += (this.targetRotX - this.particles.rotation.x) * 0.05;
    this.particles.rotation.y += (this.targetRotY - this.particles.rotation.y) * 0.05;

    this.renderer.render(this.scene, this.camera);
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    this.targetRotX = (e.clientY / window.innerHeight - 0.5) * 0.2;
    this.targetRotY = (e.clientX / window.innerWidth - 0.5) * 0.2;
  }

  private initAnimations(): void {
    // Hero
    gsap.from('.about-hero__text > *', {
      y: 50,
      opacity: 0,
      duration: 0.9,
      stagger: 0.12,
      ease: 'power3.out',
      delay: 0.2,
    });
    gsap.from('.about-hero__image', {
      x: 40,
      opacity: 0,
      duration: 1.1,
      ease: 'power3.out',
      delay: 0.4,
    });

    // Stats
    gsap.from('.stat-item', {
      y: 30,
      opacity: 0,
      duration: 0.7,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about-stats',
        start: 'top 85%',
      },
    });

    // Timeline items
    gsap.from('.timeline-item', {
      y: 40,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about-timeline',
        start: 'top 80%',
      },
    });

    // Quote
    gsap.from('.about-quote blockquote', {
      y: 40,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '.about-quote',
        start: 'top 80%',
      },
    });
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animFrameId);
    if (this.renderer) this.renderer.dispose();
    ScrollTrigger.getAll().forEach((t) => t.kill());
  }
}
