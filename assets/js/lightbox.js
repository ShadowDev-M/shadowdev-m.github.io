import PhotoSwipeLightBox from '../vendor/photoswipe/photoswipe-lightbox.esm.min.js';
import PhotoSwipeDynamicCaption from '../vendor/photoswipe/photoswipe-dynamic-caption-plugin.esm.min.js';

const lightbox = new PhotoSwipeLightBox({
  gallery: '.pswp-gallery',
  children: 'a.pswp-link',
  pswpModule: () => import('../vendor/photoswipe/photoswipe.esm.min.js')
});

const captionPlugin = new PhotoSwipeDynamicCaption(lightbox, {
  type: 'auto',
});

// Adding a custom event to make sure that the carousel follows the lightbox gallery
lightbox.on('change', () => {
  lightbox.pswp?.currSlide?.data?.element?.closest('.embla')?.dispatchEvent(
    new CustomEvent('lightbox:change', { detail: lightbox.pswp.currIndex })
  );
});

lightbox.init();