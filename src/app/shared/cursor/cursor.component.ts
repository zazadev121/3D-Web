import {
  Component,
  OnInit,
  OnDestroy,
  ElementRef,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cursor',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cursor.component.html',
  styleUrl: './cursor.component.scss',
})
export class CursorComponent implements OnInit, OnDestroy {
  @ViewChild('dot', { static: true }) dotRef!: ElementRef<HTMLDivElement>;
  @ViewChild('ring', { static: true }) ringRef!: ElementRef<HTMLDivElement>;

  private mouseX = 0;
  private mouseY = 0;
  private ringX = 0;
  private ringY = 0;
  private animFrameId = 0;

  private readonly hoverSelectors = 'a, button, .project-card, [data-cursor-hover]';

  private onMouseMove = (e: MouseEvent) => {
    this.mouseX = e.clientX;
    this.mouseY = e.clientY;
  };

  private onMouseEnterLink = () => {
    this.ringRef.nativeElement.classList.add('ring--hover');
  };

  private onMouseLeaveLink = () => {
    this.ringRef.nativeElement.classList.remove('ring--hover');
  };

  ngOnInit(): void {
    document.addEventListener('mousemove', this.onMouseMove);
    this.addHoverListeners();
    this.animate();
    // Re-attach on route navigation (MutationObserver approach)
    const observer = new MutationObserver(() => this.addHoverListeners());
    observer.observe(document.body, { childList: true, subtree: true });
  }

  ngOnDestroy(): void {
    document.removeEventListener('mousemove', this.onMouseMove);
    cancelAnimationFrame(this.animFrameId);
  }

  private addHoverListeners(): void {
    document.querySelectorAll<HTMLElement>(this.hoverSelectors).forEach((el) => {
      el.removeEventListener('mouseenter', this.onMouseEnterLink);
      el.removeEventListener('mouseleave', this.onMouseLeaveLink);
      el.addEventListener('mouseenter', this.onMouseEnterLink);
      el.addEventListener('mouseleave', this.onMouseLeaveLink);
    });
  }

  private animate(): void {
    const dot = this.dotRef.nativeElement;
    const ring = this.ringRef.nativeElement;

    // Dot follows instantly
    dot.style.transform = `translate(${this.mouseX - 4}px, ${this.mouseY - 4}px)`;

    // Ring lerps toward cursor for smooth lag
    this.ringX += (this.mouseX - this.ringX) * 0.12;
    this.ringY += (this.mouseY - this.ringY) * 0.12;
    ring.style.transform = `translate(${this.ringX - 20}px, ${this.ringY - 20}px)`;

    this.animFrameId = requestAnimationFrame(() => this.animate());
  }
}
