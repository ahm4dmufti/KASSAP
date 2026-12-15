// The listing card. Shows what a buyer needs to compare cars without opening each one
// (fix for problem #3): year · mileage · city, price, seller type, photo count.
import { icon } from '../utils/icons.js';
import { carArt } from '../utils/carArt.js';
import { km, price, ago, esc } from '../utils/format.js';
import { makeById } from '../data/makes.js';

export function carTitle(c) {
  return `${makeById(c.make)?.name || ''} ${esc(c.model)}`;
}

export function sellerBadge(seller) {
  if (seller.type === 'dealer' && seller.verified) return `<span class="badge badge-verified">${icon('shield')}معرض موثّق</span>`;
  if (seller.type === 'dealer') return `<span class="badge badge-dealer">${icon('store')}معرض</span>`;
  if (seller.verified) return `<span class="badge badge-verified">${icon('shield')}بائع موثّق</span>`;
  return `<span class="badge badge-plain">${icon('user')}بائع فردي</span>`;
}

export function carCard(c, { compact = false } = {}) {
  return `
  <a class="car-card ${compact ? 'compact' : ''}" href="#/car/${c.id}">
    <div class="car-media">
      ${carArt(c.colorHex, c.body)}
      <span class="media-badge">${icon('camera')}${c.photos} صور</span>
      ${c.isNew ? '<span class="media-badge new">إعلانك</span>' : ''}
    </div>
    <div class="car-body">
      <div class="car-title-row">
        <h3>${carTitle(c)}</h3>
        <span class="car-price">${price(c.price)}</span>
      </div>
      <ul class="car-meta" aria-label="معلومات أساسية">
        <li>${icon('calendar')}${c.year}</li>
        <li>${icon('gauge')}${km(c.km)}</li>
        <li>${icon('pin')}${esc(c.city)}</li>
      </ul>
      <div class="car-foot">
        ${sellerBadge(c.seller)}
        <span class="car-time">${ago(c.posted)}</span>
      </div>
    </div>
  </a>`;
}

export function skeletonCard() {
  return `<div class="car-card skel" aria-hidden="true">
    <div class="car-media skeleton"></div>
    <div class="car-body"><div class="skeleton" style="height:18px;width:60%"></div>
    <div class="skeleton" style="height:14px;width:85%;margin-top:10px"></div>
    <div class="skeleton" style="height:14px;width:40%;margin-top:10px"></div></div>
  </div>`;
}
