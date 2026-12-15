import { state } from '../state.js';

// Sample listings (no backend). Every listing has the fields buyers need to decide:
// year, mileage, city, condition description (fix for problems #3 and #4).
export const CARS = [
  {
    id: 1, make: 'hyundai', model: 'جراندير', year: 2007, km: 263000, city: 'بنغازي',
    price: 18000, cashOnly: true, color: 'أسود', colorHex: '#22252B', fuel: 'بنزين', engine: '2.7', gear: 'أوتوماتيك',
    spec: 'korea', body: 'sedan', views: 83, posted: '2026-12-12', photos: 6,
    seller: { name: 'حمزة', type: 'private', verified: false, phone: '0912345678' },
    description: 'السيارة نظيفة، المحرك والقير ممتازين. تم تغيير الزيت والفلاتر الشهر الماضي. فيها خدش بسيط على الباب الخلفي.',
  },
  {
    id: 2, make: 'toyota', model: 'تندرا', year: 2019, km: 85000, city: 'طرابلس',
    price: 105000, cashOnly: false, color: 'أبيض', colorHex: '#F2F2EF', fuel: 'بنزين', engine: '5.7', gear: 'أوتوماتيك',
    spec: 'usa', body: 'truck', views: 348, posted: '2026-12-10', photos: 9,
    seller: { name: 'معرض بوحلفاية', type: 'dealer', verified: true, phone: '0923456789' },
    description: 'تندرا بلاتينيوم فل كامل، جلد وفتحة سقف. صيانة دورية في الوكالة، بدون حوادث.',
  },
  {
    id: 3, make: 'toyota', model: 'كامري', year: 2018, km: 120000, city: 'بنغازي',
    price: 62000, cashOnly: false, color: 'أسود', colorHex: '#1C1F26', fuel: 'بنزين', engine: '2.5', gear: 'أوتوماتيك',
    spec: 'gulf', body: 'sedan', views: 512, posted: '2026-12-14', photos: 8,
    seller: { name: 'شركة السهم', type: 'dealer', verified: true, phone: '0931234567' },
    description: 'كامري خليجي، مالك واحد. الإطارات جديدة والبطارية جديدة. متوفر فحص كامل.',
  },
  {
    id: 4, make: 'kia', model: 'سبورتاج', year: 2016, km: 140000, city: 'مصراتة',
    price: 38000, cashOnly: true, color: 'فضي', colorHex: '#B9BEC6', fuel: 'ديزل', engine: '2.0', gear: 'أوتوماتيك',
    spec: 'korea', body: 'suv', views: 201, posted: '2026-12-08', photos: 5,
    seller: { name: 'سالم', type: 'private', verified: true, phone: '0915556677' },
    description: 'ديزل اقتصادي جدًا. المكيف يبرد ممتاز. السيارة مستعملة استعمال شخصي.',
  },
  {
    id: 5, make: 'hyundai', model: 'إلنترا', year: 2015, km: 180000, city: 'بنغازي',
    price: 27000, cashOnly: true, color: 'أبيض', colorHex: '#EEEDEA', fuel: 'بنزين', engine: '1.8', gear: 'أوتوماتيك',
    spec: 'korea', body: 'sedan', views: 156, posted: '2026-12-13', photos: 4,
    seller: { name: 'محمد', type: 'private', verified: false, phone: '0947778899' },
    description: 'إلنترا موفرة في البنزين. فيها صبغ خفيف على الرفرف الأمامي.',
  },
  {
    id: 6, make: 'toyota', model: 'لاندكروزر', year: 2014, km: 210000, city: 'البيضاء',
    price: 135000, cashOnly: false, color: 'بيج', colorHex: '#CDBB9A', fuel: 'بنزين', engine: '4.6', gear: 'أوتوماتيك',
    spec: 'gulf', body: 'suv', views: 690, posted: '2026-12-05', photos: 10,
    seller: { name: 'معرض الخليج العربي', type: 'dealer', verified: true, phone: '0928889900' },
    description: 'لاندكروزر GXR خليجي. الشاصي سليم، القير والمحرك ممتازين. جاهزة للسفر.',
  },
  {
    id: 7, make: 'nissan', model: 'صني', year: 2012, km: 230000, city: 'طرابلس',
    price: 16500, cashOnly: true, color: 'أحمر', colorHex: '#A3202C', fuel: 'بنزين', engine: '1.5', gear: 'عادي',
    spec: 'gulf', body: 'sedan', views: 74, posted: '2026-12-11', photos: 3,
    seller: { name: 'علي', type: 'private', verified: false, phone: '0911112233' },
    description: 'صني قير عادي، اقتصادية ومناسبة للمشاوير اليومية.',
  },
  {
    id: 8, make: 'mercedes', model: 'C200', year: 2011, km: 175000, city: 'بنغازي',
    price: 46000, cashOnly: false, color: 'رمادي', colorHex: '#5C626C', fuel: 'بنزين', engine: '1.8', gear: 'أوتوماتيك',
    spec: 'europe', body: 'sedan', views: 289, posted: '2026-12-09', photos: 7,
    seller: { name: 'faraj MD', type: 'dealer', verified: true, phone: '0934445566' },
    description: 'مرسيدس C200 وارد ألمانيا. الداخلية نظيفة جدًا، شاشة وكاميرا خلفية.',
  },
];

// Sample cars + cars the user posted in this browser
export const allCars = () => [...state.myCars(), ...CARS];
export const carById = (id) => allCars().find((c) => c.id === Number(id));
