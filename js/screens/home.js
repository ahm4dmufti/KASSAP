// Home: search entry, browse by make, verified sellers, latest listings.
import { icon } from '../utils/icons.js';
import { allCars } from '../data/cars.js';
import { MAKES } from '../data/makes.js';
import { carCard } from '../components/carCard.js';
import { state } from '../state.js';
import { esc, cars as carsLabel } from '../utils/format.js';

export default {
  tab: 'home',
  topbar: { type: 'brand' },
  render() {
    const cars = allCars();
    const user = state.user;
    const dealers = [...new Map(cars.filter((c) => c.seller.type === 'dealer').map((c) => [c.seller.name, c.seller])).values()];
    const countBy = (name) => cars.filter((c) => c.seller.name === name).length;

    return `
    <section class="screen home">
      <div class="home-hero">
        <p class="hello">${user ? `أهلاً ${esc(user.first)} 👋` : 'أهلاً بك في كسّاب'}</p>
        <h2>شنو السيارة اللي تدور عليها؟</h2>
        <a class="search-entry" href="#/search?focus=1">
          ${icon('search')}<span>ابحث بالنوع أو الموديل أو المدينة</span>
        </a>
      </div>

      <div class="section-head"><h2>تصفّح حسب النوع</h2></div>
      <div class="chip-row" role="list">
        ${MAKES.slice(0, 6).map((m) => `<a class="chip make-chip" role="listitem" href="#/search?make=${m.id}">${m.name}</a>`).join('')}
      </div>

      <div class="section-head"><h2>معارض موثّقة</h2></div>
      <div class="dealer-row" role="list">
        ${dealers.map((d) => `
          <a class="dealer" role="listitem" href="#/search?q=${encodeURIComponent(d.name)}">
            <span class="dealer-avatar">${icon('store')}</span>
            <span class="dealer-name">${esc(d.name)}</span>
            <span class="badge badge-verified">${icon('shield')}موثّق</span>
            <span class="dealer-count">${carsLabel(countBy(d.name))}</span>
          </a>`).join('')}
      </div>

      <div class="section-head">
        <h2>أحدث الإعلانات</h2>
        <a class="link small" href="#/search">عرض الكل</a>
      </div>
      <div class="card-list">
        ${cars.slice(0, 6).map((c) => carCard(c)).join('')}
      </div>
    </section>`;
  },
};
