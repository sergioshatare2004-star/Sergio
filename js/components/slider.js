// Featured-work slider (Swiper.js, loaded globally from the CDN).
import { $, reduce } from '../lib/dom.js';
import { link, url } from '../lib/paths.js';

const slide = p => `<a class="slide swiper-slide" href="${link.project(p.id)}" data-cursor="View"><div class="shot"><div class="px" data-swiper-parallax-x="8%"><img src="${url(p.image)}" alt="${p.name} website" loading="lazy"></div><span class="go"><i class="fa-solid fa-arrow-right"></i></span></div><h3><span>${p.name}</span></h3><p>${p.type} on ${p.platform}</p></a>`;

export const slider = list => `<div class="sl"><div class="swiper"><div class="swiper-wrapper">${list.map(slide).join('')}</div></div>
  <div class="ctrl"><button class="icon-btn s-prev" aria-label="Previous"><i class="fa-solid fa-arrow-left"></i></button><button class="icon-btn s-next" aria-label="Next"><i class="fa-solid fa-arrow-right"></i></button></div></div>`;

export const initSlider = el => new Swiper(el, {
  slidesPerView: 1.12, spaceBetween: 20, speed: 900, keyboard: true,
  parallax: true, watchSlidesProgress: true, rewind: true,
  autoplay: reduce ? false : { delay: 4200, disableOnInteraction: false, pauseOnMouseEnter: true },
  navigation: { prevEl: $('.s-prev', el.parentElement), nextEl: $('.s-next', el.parentElement) },
  breakpoints: { 760: { slidesPerView: 2.1 }, 1100: { slidesPerView: 2.5 } }
});
