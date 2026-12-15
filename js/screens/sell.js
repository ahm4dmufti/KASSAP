// Post a car. Fixes #2 (make & model from a list, no typos), #4 (city and description required),
// #8 (each field means one thing). A live preview shows exactly how the card will look.
import { icon } from '../utils/icons.js';
import { MAKES, CITIES, SPECS, makeById } from '../data/makes.js';
import { carCard } from '../components/carCard.js';
import { state } from '../state.js';
import { toast } from '../utils/toast.js';
import { go } from '../router.js';
import { num } from '../utils/format.js';

const COLORS = [['أبيض', '#EEEDEA'], ['أسود', '#1F2228'], ['فضي', '#B9BEC6'], ['رمادي', '#5C626C'], ['أحمر', '#A3202C'], ['أزرق', '#2B4C8C'], ['بيج', '#CDBB9A']];
const YEARS = Array.from({ length: 37 }, (_, i) => 2026 - i);
const MIN_DESC = 20;

const field = (id, label, control, hint = '', error = 'هذا الحقل مطلوب') => `
  <div class="field" id="f-${id}">
    <label class="field-label" for="${id}">${label} <span class="req">*</span></label>
    ${control}
    ${hint ? `<span class="field-hint" id="h-${id}">${hint}</span>` : ''}
    <span class="field-error">${error}</span>
  </div>`;

export default {
  tab: 'sell',
  topbar: { type: 'title', title: 'بيع سيارتك' },
  render() {
    return `
    <section class="screen sell">
      <p class="muted pad-x">الحقول المعلّمة بـ <span class="req">*</span> مطلوبة. يأخذ الإعلان دقيقتين تقريبًا.</p>
      <form id="sellForm" novalidate>
        <fieldset class="form-card">
          <legend>السيارة</legend>
          ${field('make', 'النوع', `<select class="select" id="make"><option value="">اختر النوع</option>${MAKES.map((m) => `<option value="${m.id}">${m.name} · ${m.en}</option>`).join('')}</select>`, '', 'اختر نوع السيارة')}
          ${field('model', 'الموديل', `<select class="select" id="model" disabled><option value="">اختر النوع أولًا</option></select>`, '', 'اختر الموديل')}
          <div class="two-col">
            ${field('year', 'سنة الصنع', `<select class="select" id="year"><option value="">السنة</option>${YEARS.map((y) => `<option>${y}</option>`).join('')}</select>`, '', 'اختر السنة')}
            ${field('km', 'المسافة المقطوعة', `<div class="input-group"><input class="input" id="km" inputmode="numeric" placeholder="120,000" dir="ltr"><span class="addon">كم</span></div>`, '', 'اكتب المسافة')}
          </div>
          <div class="field">
            <span class="field-label">ناقل الحركة <span class="req">*</span></span>
            <div class="seg-choice" role="radiogroup">
              <label><input type="radio" name="gear" value="أوتوماتيك" checked><span>أوتوماتيك</span></label>
              <label><input type="radio" name="gear" value="عادي"><span>عادي</span></label>
            </div>
          </div>
          <div class="two-col">
            ${field('fuel', 'الوقود', `<select class="select" id="fuel"><option>بنزين</option><option>ديزل</option><option>هايبرد</option><option>كهرباء</option></select>`)}
            ${field('spec', 'المواصفات', `<select class="select" id="spec">${Object.entries(SPECS).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select>`)}
          </div>
          <div class="field">
            <span class="field-label">اللون <span class="req">*</span></span>
            <div class="swatches" role="radiogroup">
              ${COLORS.map(([n, h], i) => `<label class="swatch"><input type="radio" name="color" value="${n}" data-hex="${h}" ${i === 0 ? 'checked' : ''}><span style="--c:${h}"></span><small>${n}</small></label>`).join('')}
            </div>
          </div>
        </fieldset>

        <fieldset class="form-card">
          <legend>السعر والمكان</legend>
          <div class="two-col">
            ${field('price', 'السعر', `<div class="input-group"><input class="input" id="price" inputmode="numeric" placeholder="45,000" dir="ltr"><span class="addon">د.ل</span></div>`, '', 'اكتب السعر')}
            ${field('city', 'المدينة', `<select class="select" id="city"><option value="">اختر المدينة</option>${CITIES.map((c) => `<option>${c}</option>`).join('')}</select>`, 'يظهر للمشترين على الكرت', 'اختر المدينة')}
          </div>
          <label class="check"><input type="checkbox" id="cash"><span>كاش فقط</span></label>
        </fieldset>

        <fieldset class="form-card">
          <legend>الصور والوصف</legend>
          <div class="photos" id="photos">
            <button type="button" class="add-photo" id="addPhoto">${icon('camera')}<span>أضف صورة</span></button>
          </div>
          <span class="field-hint">أضف حتى 10 صور. الإعلانات بالصور تُباع أسرع.</span>
          ${field('desc', 'وصف الحالة', `<textarea class="textarea" id="desc" maxlength="500" placeholder="مثال: المحرك والقير ممتازين، تم تغيير الزيت، فيها خدش بسيط على الباب…"></textarea>`, `<span id="descCount">0</span> / ${MIN_DESC} حرف على الأقل`, `اكتب ${MIN_DESC} حرفًا على الأقل عن حالة السيارة`)}
        </fieldset>

        <div class="preview-wrap">
          <p class="field-label">${icon('eye')} هكذا سيظهر إعلانك</p>
          <div id="preview"></div>
        </div>

        <div class="pad"><button class="btn btn-primary btn-block" type="submit">${icon('check')}نشر الإعلان</button></div>
      </form>
    </section>`;
  },

  mount(el) {
    const $ = (id) => el.querySelector('#' + id);
    let photos = 0;

    const read = () => {
      const color = el.querySelector('input[name=color]:checked');
      return {
        make: $('make').value, model: $('model').value, year: Number($('year').value) || null,
        km: Number($('km').value.replace(/\D/g, '')) || null, price: Number($('price').value.replace(/\D/g, '')) || null,
        city: $('city').value, desc: $('desc').value.trim(), fuel: $('fuel').value, spec: $('spec').value,
        gear: el.querySelector('input[name=gear]:checked').value, color: color.value, colorHex: color.dataset.hex,
        cash: $('cash').checked,
      };
    };

    const toCar = (v) => ({
      id: Date.now(), isNew: true, make: v.make || 'toyota', model: v.model || '—', year: v.year || 2026, km: v.km || 0,
      city: v.city || 'المدينة', price: v.price || 0, cashOnly: v.cash, color: v.color, colorHex: v.colorHex,
      fuel: v.fuel, engine: '—', gear: v.gear, spec: v.spec, body: 'sedan', views: 0, posted: new Date().toISOString(),
      photos: Math.max(photos, 1), description: v.desc,
      seller: { name: state.user ? `${state.user.first} ${state.user.last}`.trim() : 'أنت', type: 'private', verified: !!state.user, phone: state.user?.phone || '' },
    });

    const refresh = () => { $('preview').innerHTML = carCard(toCar(read())).replace('<a ', '<div ').replace(/<\/a>\s*$/, '</div>'); };

    // Model list depends on make (constraint: only real models can be chosen)
    $('make').addEventListener('change', () => {
      const m = makeById($('make').value);
      $('model').disabled = !m;
      $('model').innerHTML = m ? `<option value="">اختر موديل ${m.name}</option>${m.models.map((x) => `<option>${x}</option>`).join('')}` : '<option value="">اختر النوع أولًا</option>';
    });

    // Numbers are formatted as you type: 120000 -> 120,000
    ['km', 'price'].forEach((id) => $(id).addEventListener('input', () => {
      const n = $(id).value.replace(/\D/g, '').slice(0, 9);
      $(id).value = n ? num(Number(n)) : '';
      if (n) $('f-' + id).classList.remove('has-error');
    }));

    $('desc').addEventListener('input', () => {
      const n = $('desc').value.trim().length;
      $('descCount').textContent = n;
      $('h-desc').classList.toggle('ok', n >= MIN_DESC);
      if (n >= MIN_DESC) $('f-desc').classList.remove('has-error');
    });

    $('addPhoto').addEventListener('click', () => {
      if (photos >= 10) return toast('الحد الأقصى 10 صور');
      photos++;
      const t = document.createElement('div');
      t.className = 'photo-thumb';
      t.innerHTML = `<span>${photos}</span>`;
      $('photos').insertBefore(t, $('addPhoto'));
      refresh();
    });

    el.querySelector('#sellForm').addEventListener('input', refresh);
    el.querySelector('#sellForm').addEventListener('change', (e) => {
      refresh();
      const f = e.target.closest('.field');
      if (f?.classList.contains('has-error') && e.target.value) f.classList.remove('has-error');
    });
    refresh();

    el.querySelector('#sellForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const v = read();
      const checks = { make: v.make, model: v.model, year: v.year, km: v.km, price: v.price, city: v.city, desc: v.desc.length >= MIN_DESC };
      const bad = Object.keys(checks).filter((k) => !checks[k]);
      Object.keys(checks).forEach((k) => $('f-' + k).classList.toggle('has-error', bad.includes(k)));
      if (bad.length) {
        toast(`أكمل ${bad.length} ${bad.length === 1 ? 'حقل' : 'حقول'} قبل النشر`);
        $('f-' + bad[0]).scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      const car = toCar(v);
      state.addCar(car);
      toast('تم نشر إعلانك ✓');
      go('car/' + car.id);
    });
  },
};
