// Full-screen image viewer. Close with the X, a click outside, or Esc.
import { $ } from '../lib/dom.js';

const lb = document.createElement('div');
lb.className = 'lb';
lb.setAttribute('role', 'dialog');
lb.setAttribute('aria-modal', 'true');
lb.setAttribute('aria-label', 'Image preview');
lb.innerHTML = '<button class="icon-btn lb-x" aria-label="Close"><i class="fa-solid fa-xmark"></i></button><div class="lb-in"><img alt=""><p></p></div>';
document.body.appendChild(lb);

const close = () => { lb.classList.remove('on'); document.body.style.overflow = ''; };
lb.onclick = e => { if (e.target === lb || e.target.closest('.lb-x')) close(); };
addEventListener('keydown', e => { if (e.key === 'Escape') close(); });

export function openLightbox(src, caption) {
  $('img', lb).src = src;
  $('img', lb).alt = caption;
  $('p', lb).textContent = caption;
  lb.classList.add('on');
  document.body.style.overflow = 'hidden';
  $('.lb-x', lb).focus();
}
