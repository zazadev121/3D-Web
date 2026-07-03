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
    { value: '2+', label: 'Live Projects' },
    { value: '10+', label: 'Technologies' },
    { value: '5', label: 'Unity Game Chapters' },
    { value: '1', label: 'Certiport Exam Prep' },
  ];

  timeline = [
    {
      year: '2025',
      title: 'What the Forest Keeps',
      desc: 'Developing a five-chapter first-person horror/mystery game in Unity 6, inspired by Georgian mythology and planned for Steam release.',
      role: 'Solo Dev',
    },
    {
      year: '2024',
      title: 'Full-Stack Web Development',
      desc: 'Completed IT Academy Step Georgia\'s full-stack program — Angular, ASP.NET Core, Entity Framework Core, and SQL from the ground up.',
      role: 'Graduate',
    },
    {
      year: '2024',
      title: 'Game Development with C# & Unity',
      desc: 'Parallel study of game development patterns, C# in Unity, and interactive 3D systems.',
      role: 'Student',
    },
    {
      year: '2024',
      title: 'Certiport Software Engineering',
      desc: 'Currently preparing for the Certiport Software Engineering exam, with a longer-term goal of joining the MACS Bachelor\'s program at Free University of Tbilisi.',
      role: 'Candidate',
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
