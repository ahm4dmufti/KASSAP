// Account: sign up / log in when signed out, profile when signed in.
// Fixes #5 (keyboard can be closed: see app.js), #6 (labels stay visible),
// #7 (login link looks like a link, right after its question), and validates the phone number.
import { icon } from '../utils/icons.js';
import { state } from '../state.js';
import { carById } from '../data/cars.js';
import { carCard } from '../components/carCard.js';
import { esc } from '../utils/format.js';
import { toast } from '../utils/toast.js';
import { go } from '../router.js';

const DEMO_CODE = '1234';
const cleanPhone = (v) => v.replace(/\D/g, '').replace(/^218/, '').replace(/^0/, '');
const validPhone = (p) => /^9[1-5]\d{7}$/.test(p);
const prettyPhone = (p) => `+218 ${p.slice(0, 2)} ${p.slice(2, 5)} ${p.slice(5)}`;

function authForm(mode) {
  const signup = mode === 'signup';
  return `
  <section class="screen auth">
    <div class="segmented" role="tablist">
      <a role="tab" href="#/account?mode=signup" aria-selected="${signup}">إنشاء حساب</a>
      <a role="tab" href="#/account?mode=login" aria-selected="${!signup}">تسجيل الدخول</a>
    </div>

    <h2>${signup ? 'أنشئ حسابك' : 'مرحبًا بعودتك'}</h2>
    <p class="muted">${signup ? 'حتى تتواصل مع البائعين وتنشر إعلانك.' : 'سجّل دخولك برقم هاتفك.'}</p>

    <form id="authForm" novalidate>
      <div class="field" id="f-phone">
        <label class="field-label" for="phone">رقم الهاتف <span class="req">*</span></label>
        <div class="input-group">
          <span class="addon">+218</span>
          <input class="input" id="phone" name="phone" inputmode="numeric" autocomplete="tel-national"
            enterkeyhint="next" placeholder="91 234 5678" maxlength="12" dir="ltr">
        </div>
        <span class="field-hint" id="phoneHint">9 أرقام تبدأ بـ 91 أو 92 أو 94 أو 95</span>
        <span class="field-error">رقم غير صحيح. مثال صحيح: 91 234 5678</span>
      </div>

      ${signup ? `
      <div class="two-col">
        <div class="field" id="f-first">
          <label class="field-label" for="first">الاسم الأول <span class="req">*</span></label>
          <input class="input" id="first" autocomplete="given-name" enterkeyhint="next" placeholder="مثال: أحمد">
          <span class="field-error">اكتب اسمك الأول</span>
        </div>
        <div class="field" id="f-last">
          <label class="field-label" for="last">اللقب <span class="req">*</span></label>
          <input class="input" id="last" autocomplete="family-name" enterkeyhint="done" placeholder="مثال: المفتي">
          <span class="field-error">اكتب اللقب</span>
        </div>
      </div>` : ''}

      <button class="btn btn-primary btn-block" type="submit">${signup ? 'إنشاء حساب' : 'إرسال رمز التحقق'}</button>
    </form>

    <p class="switch-line">${signup
      ? 'لديك حساب؟ <a class="link" href="#/account?mode=login">تسجيل الدخول</a>'
      : 'ليس لديك حساب؟ <a class="link" href="#/account?mode=signup">إنشاء حساب</a>'}</p>
  </section>`;
}

function otpForm(phone) {
  return `
  <section class="screen auth">
    <div class="otp-icon">${icon('shield')}</div>
    <h2>أدخل رمز التحقق</h2>
    <p class="muted">أرسلنا رمزًا من 4 أرقام إلى <b dir="ltr">${prettyPhone(phone)}</b></p>
    <a class="link small" href="#/account?mode=login">تغيير الرقم</a>
    <form id="otpForm" novalidate>
      <div class="otp" dir="ltr" id="otp">
        ${[0, 1, 2, 3].map((i) => `<input class="otp-box" inputmode="numeric" maxlength="1" aria-label="الرقم ${i + 1}" autocomplete="${i ? 'off' : 'one-time-code'}">`).join('')}
      </div>
      <p class="field-error center" id="otpErr">الرمز غير صحيح، حاول مرة أخرى</p>
      <p class="demo-hint">${icon('info')}للتجربة استخدم الرمز <b>${DEMO_CODE}</b></p>
      <button class="btn btn-primary btn-block" type="submit">تأكيد</button>
    </form>
    <p class="switch-line">لم يصلك الرمز؟ <button class="link" type="button" id="resend" disabled>إعادة الإرسال (<span id="timer">30</span>)</button></p>
  </section>`;
}

function profile(user) {
  const mine = state.myCars();
  const favs = state.favs().map(carById).filter(Boolean);
  return `
  <section class="screen profile">
    <div class="profile-card">
      <span class="profile-avatar">${esc(user.first[0] || '؟')}</span>
      <div><h2>${esc(user.first)} ${esc(user.last || '')}</h2><p dir="ltr" class="muted">${prettyPhone(user.phone)}</p></div>
    </div>

    <div class="section-head"><h2>إعلاناتي</h2><a class="link small" href="#/sell">أضف إعلان</a></div>
    ${mine.length ? `<div class="card-list">${mine.map((c) => carCard(c)).join('')}</div>`
      : `<p class="muted pad">لم تنشر أي إعلان بعد.</p>`}

    <div class="section-head"><h2>السيارات المحفوظة</h2></div>
    ${favs.length ? `<div class="card-list">${favs.map((c) => carCard(c)).join('')}</div>`
      : `<p class="muted pad">اضغط «حفظ» في صفحة أي سيارة لتظهر هنا.</p>`}

    <div class="pad"><button class="btn btn-secondary btn-block" type="button" id="logout">تسجيل الخروج</button></div>
  </section>`;
}

let pending = null; // { phone, first, last } waiting for the code

export default {
  tab: 'account',
  topbar: { type: 'title', title: 'حسابي' },

  render({ query }) {
    if (state.user) return profile(state.user);
    if (query.step === 'otp' && pending) return otpForm(pending.phone);
    return authForm(query.mode === 'login' ? 'login' : 'signup');
  },

  mount(el, { query }) {
    el.querySelector('#logout')?.addEventListener('click', () => { state.logout(); toast('تم تسجيل الخروج'); go('account?mode=login'); });

    const form = el.querySelector('#authForm');
    if (form) {
      const $phone = el.querySelector('#phone');
      const fPhone = el.querySelector('#f-phone');
      const hint = el.querySelector('#phoneHint');
      const touched = {};

      // Constraint: digits only, formatted as typed (prevents errors instead of reporting them)
      $phone.addEventListener('input', () => {
        const p = cleanPhone($phone.value).slice(0, 9);
        $phone.value = p.replace(/^(\d{2})(\d{0,3})(\d{0,4}).*/, (_, a, b, c) => [a, b, c].filter(Boolean).join(' '));
        const ok = validPhone(p);
        fPhone.classList.toggle('is-valid', ok);
        hint.textContent = ok ? '✓ رقم صحيح' : `${p.length} من 9 أرقام`;
        if (touched.phone) fPhone.classList.toggle('has-error', !ok);
      });
      $phone.addEventListener('blur', () => { touched.phone = true; fPhone.classList.toggle('has-error', !validPhone(cleanPhone($phone.value))); });

      ['first', 'last'].forEach((k) => {
        const inp = el.querySelector('#' + k);
        if (!inp) return;
        inp.addEventListener('blur', () => el.querySelector('#f-' + k).classList.toggle('has-error', !inp.value.trim()));
        inp.addEventListener('input', () => el.querySelector('#f-' + k).classList.remove('has-error'));
      });

      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const phone = cleanPhone($phone.value);
        const first = el.querySelector('#first');
        const last = el.querySelector('#last');
        const bad = [];
        if (!validPhone(phone)) bad.push('f-phone');
        if (first && !first.value.trim()) bad.push('f-first');
        if (last && !last.value.trim()) bad.push('f-last');
        el.querySelectorAll('.field').forEach((f) => f.classList.toggle('has-error', bad.includes(f.id)));
        if (bad.length) { el.querySelector('#' + bad[0] + ' .input')?.focus(); return; }
        pending = { phone, first: first?.value.trim() || 'أحمد', last: last?.value.trim() || '' };
        document.activeElement?.blur();
        go('account?step=otp');
      });
    }

    const otp = el.querySelector('#otpForm');
    if (otp) {
      const boxes = [...el.querySelectorAll('.otp-box')];
      boxes[0].focus();
      boxes.forEach((b, i) => {
        b.addEventListener('input', () => {
          b.value = b.value.replace(/\D/g, '').slice(-1);
          el.querySelector('#otpErr').style.display = 'none';
          if (b.value && boxes[i + 1]) boxes[i + 1].focus();
          if (boxes.every((x) => x.value)) otp.requestSubmit();
        });
        b.addEventListener('keydown', (e) => { if (e.key === 'Backspace' && !b.value && boxes[i - 1]) boxes[i - 1].focus(); });
      });
      otp.addEventListener('submit', (e) => {
        e.preventDefault();
        const code = boxes.map((b) => b.value).join('');
        if (code !== DEMO_CODE) {
          el.querySelector('#otpErr').style.display = 'block';
          el.querySelector('#otp').classList.remove('shake'); void el.offsetWidth; el.querySelector('#otp').classList.add('shake');
          boxes.forEach((b) => (b.value = '')); boxes[0].focus();
          return;
        }
        state.setUser(pending);
        pending = null;
        document.activeElement?.blur();
        toast('تم تسجيل الدخول بنجاح ✓');
        go('account');
      });
      // Resend timer
      let t = 30;
      const tm = setInterval(() => {
        const span = el.querySelector('#timer');
        if (!span) return clearInterval(tm);
        t--; span.textContent = t;
        if (t <= 0) { clearInterval(tm); const r = el.querySelector('#resend'); r.disabled = false; r.textContent = 'إعادة الإرسال'; }
      }, 1000);
      el.querySelector('#resend').addEventListener('click', () => toast('تم إرسال رمز جديد'));
    }
  },
};
