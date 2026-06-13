import {
  Component,
  OnInit,
  OnDestroy,
  AfterViewInit,
  ElementRef,
  ViewChild,
  HostListener,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss',
})
export class HomeComponent implements OnInit, AfterViewInit, OnDestroy {
  @ViewChild('heroCanvas', { static: true })
  canvasRef!: ElementRef<HTMLCanvasElement>;

  private renderer!: THREE.WebGLRenderer;
  private scene!: THREE.Scene;
  private camera!: THREE.PerspectiveCamera;
  private mesh!: THREE.LineSegments;
  private animFrameId = 0;
  private targetRotX = 0;
  private targetRotY = 0;

  ngOnInit(): void {}

  ngAfterViewInit(): void {
    this.initThree();
    this.initScrollAnimations();
  }

  ngOnDestroy(): void {
    cancelAnimationFrame(this.animFrameId);
    this.renderer.dispose();
    ScrollTrigger.getAll().forEach((t) => t.kill());
  }

  // ── Three.js ────────────────────────────────────────────────
  private initThree(): void {
    const canvas = this.canvasRef.nativeElement;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;

    // Scene
    this.scene = new THREE.Scene();

    // Camera
    this.camera = new THREE.PerspectiveCamera(50, w / h, 0.1, 1000);
    this.camera.position.z = 5;

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
    });
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.renderer.setClearColor(0x000000, 0);

    // Wireframe Icosahedron
    const geometry = new THREE.IcosahedronGeometry(1.8, 1);
    const edges = new THREE.EdgesGeometry(geometry);
    const material = new THREE.LineBasicMaterial({
      color: 0x00aaff,
      transparent: true,
      opacity: 0.45,
      depthWrite: false
    });
    this.mesh = new THREE.LineSegments(edges, material);
    this.scene.add(this.mesh);

    // Second outer wireframe for depth
    const geometry2 = new THREE.IcosahedronGeometry(2.8, 0);
    const edges2 = new THREE.EdgesGeometry(geometry2);
    const material2 = new THREE.LineBasicMaterial({
      color: 0x00aaff,
      transparent: true,
      opacity: 0.12,
      depthWrite: false
    });
    const mesh2 = new THREE.LineSegments(edges2, material2);
    this.scene.add(mesh2);

    // GSAP ScrollTrigger — camera moves forward on scroll
    gsap.to(this.camera.position, {
      z: 3.5,
      ease: 'none',
      scrollTrigger: {
        trigger: '.hero-section',
        start: 'top top',
        end: 'bottom top',
        scrub: 1.5,
      },
    });

    this.animate();
  }

  private animate(): void {
    this.animFrameId = requestAnimationFrame(() => this.animate());

    // Auto-rotate
    this.mesh.rotation.x += 0.003;
    this.mesh.rotation.y += 0.005;

    // Mouse parallax lerp
    this.mesh.rotation.x += (this.targetRotX - this.mesh.rotation.x) * 0.04;
    this.mesh.rotation.y += (this.targetRotY - this.mesh.rotation.y) * 0.04;

    this.renderer.render(this.scene, this.camera);
  }

  @HostListener('window:mousemove', ['$event'])
  onMouseMove(e: MouseEvent): void {
    const x = (e.clientY / window.innerHeight - 0.5) * 0.6;
    const y = (e.clientX / window.innerWidth - 0.5) * 0.8;
    this.targetRotX = x;
    this.targetRotY = y;
  }

  @HostListener('window:resize')
  onResize(): void {
    const canvas = this.canvasRef.nativeElement;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  // ── GSAP Section Animations ──────────────────────────────────
  private initScrollAnimations(): void {
    // Hero text
    gsap.from('.hero__text > *', {
      y: 60,
      opacity: 0,
      duration: 1,
      stagger: 0.15,
      ease: 'power3.out',
      delay: 0.3,
    });

    // Hero image
    gsap.from('.hero__image-wrap', {
      x: 60,
      opacity: 0,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.5,
    });

    // Section reveals
    const sections = [
      '.section-works__header',
      '.project-card',
      '.marquee-section',
      '.section-strategy__title',
      '.service-item',
    ];
    sections.forEach((sel) => {
      gsap.from(sel, {
        y: 50,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sel,
          start: 'top 85%',
        },
      });
    });
  }
}
