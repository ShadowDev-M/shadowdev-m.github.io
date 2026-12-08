import EmblaCarousel from "../vendor/embla-carousel/embla-carousel.esm.js";

// Wrapping everything in a function here to support multiple carousels on the same page
const initCarousel = (root) => {
  const slides = [...root.querySelectorAll('.embla__slide')];
  if (!slides.length) return;

  const viewportNode = root.querySelector('.embla__viewport');
  const emblaApi = EmblaCarousel(viewportNode, {
    loop: true,
    containScroll: false
  });

  const prevButtonNode = root.querySelector('.embla__prev');
  prevButtonNode.addEventListener('click', () => {
    if (emblaApi.canScrollPrev()) emblaApi.scrollPrev(); else emblaApi.scrollTo(slides.length - 1);
  });

  const nextButtonNode = root.querySelector('.embla__next');
  nextButtonNode.addEventListener('click', () => {
    if (emblaApi.canScrollNext()) emblaApi.scrollNext(); else emblaApi.scrollTo(0);
  });

  const dotsNode = root.querySelector('.embla__dots');
  const dots = emblaApi.scrollSnapList().map((_, i) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'embla__dot';
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => emblaApi.scrollTo(i));
    dotsNode.appendChild(dot);
    return dot;
  });

  slides.forEach((slide, i) => {
    slide.addEventListener('click', (e) => {
      if (i !== emblaApi.selectedScrollSnap()) {
        e.preventDefault();
        e.stopPropagation();
        emblaApi.scrollTo(i);
      }
    });
  });

  root.addEventListener('lightbox:change', (e) => emblaApi.scrollTo(e.detail, true));

  const captionNode = root.querySelector('.embla__caption');
  const update = () => {
    const selected = emblaApi.selectedScrollSnap();
    slides.forEach((s, i) => s.classList.toggle('embla__slide--selected', i === selected));
    dots.forEach((d, i) => d.setAttribute('aria-current', i === selected));
    captionNode.textContent = slides[selected].querySelector('[data-caption]')?.dataset.caption ?? '';
  };

  emblaApi.on('select', update);
  update();
};

document.querySelectorAll('.embla').forEach(initCarousel);