import { Component, OnInit, AfterViewInit, ElementRef } from '@angular/core';
import { gsap } from 'gsap';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit, AfterViewInit {
  title = 'Fashion Store';
  isLoading = true;

  constructor(private elementRef: ElementRef) {}

  ngOnInit(): void {
    // Simulate loading time
    setTimeout(() => {
      this.isLoading = false;
    }, 2000);
  }

  ngAfterViewInit(): void {
    if (!this.isLoading) {
      this.initAppAnimations();
    }
  }

  initAppAnimations(): void {
    // Fade in the main app content
    gsap.from(this.elementRef.nativeElement.querySelector('.app'), {
      duration: 1,
      opacity: 0,
      ease: "power3.out"
    });
  }
}
