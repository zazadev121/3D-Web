import {
  Component,
  OnInit,
  OnDestroy,
  HostListener,
  signal,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import gsap from 'gsap';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.scss',
})
export class NavbarComponent implements OnInit, OnDestroy {
  mobileMenuOpen = signal(false);

  private lastScrollY = 0;
  private ticking = false;
  private navEl!: HTMLElement;

  ngOnInit(): void {
    this.navEl = document.querySelector('.navbar') as HTMLElement;
    // Animate grid line reveal on load
    gsap.from('.navbar', { y: -80, opacity: 0, duration: 1, ease: 'power3.out' });
  }

  ngOnDestroy(): void {}

  @HostListener('window:scroll')
  onWindowScroll(): void {
    if (!this.ticking) {
      window.requestAnimationFrame(() => {
        const currentScrollY = window.scrollY;
        if (currentScrollY > this.lastScrollY && currentScrollY > 80) {
          // Scrolling down — hide
          gsap.to(this.navEl, { y: -100, duration: 0.4, ease: 'power2.inOut' });
        } else {
          // Scrolling up — show
          gsap.to(this.navEl, { y: 0, duration: 0.4, ease: 'power2.out' });
        }
        this.lastScrollY = currentScrollY;
        this.ticking = false;
      });
      this.ticking = true;
    }
  }

  toggleMobileMenu(): void {
    this.mobileMenuOpen.update((v) => !v);
  }

  closeMobileMenu(): void {
    this.mobileMenuOpen.set(false);
  }
}
