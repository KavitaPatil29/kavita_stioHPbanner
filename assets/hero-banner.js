import { Component } from '@theme/component';

/**
 * HeroBannerSlideshow
 * Manages slide transitions for the hero-banner section.
 * Toggles .is-active on .hero-banner__slide and .hero-banner__dot elements.
 */
class HeroBannerSlideshow extends Component {
  connectedCallback() {
    super.connectedCallback();
    this.slides = Array.from(this.querySelectorAll('.hero-banner__slide'));
    this.dots = Array.from(this.querySelectorAll('.hero-banner__dot'));
    this.currentIndex = 0;

    const prevBtn = this.querySelector('.hero-banner__nav--prev');
    const nextBtn = this.querySelector('.hero-banner__nav--next');

    if (prevBtn) {
      prevBtn.addEventListener('click', () => this.prev());
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => this.next());
    }

    for (const dot of this.dots) {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.dataset.index, 10);
        if (!isNaN(index)) this.goTo(index);
      });
    }
  }

  /**
   * Navigate to a specific slide index.
   * @param {number} index
   */
  goTo(index) {
    const total = this.slides.length;
    if (total === 0) return;

    const wrappedIndex = ((index % total) + total) % total;

    if (this.slides[this.currentIndex]) {
      this.slides[this.currentIndex].classList.remove('is-active');
    }
    if (this.dots[this.currentIndex]) {
      this.dots[this.currentIndex].classList.remove('is-active');
    }

    this.currentIndex = wrappedIndex;

    if (this.slides[this.currentIndex]) {
      this.slides[this.currentIndex].classList.add('is-active');
    }
    if (this.dots[this.currentIndex]) {
      this.dots[this.currentIndex].classList.add('is-active');
    }
  }

  prev() {
    this.goTo(this.currentIndex - 1);
  }

  next() {
    this.goTo(this.currentIndex + 1);
  }
}

customElements.define('hero-banner-slideshow', HeroBannerSlideshow);
