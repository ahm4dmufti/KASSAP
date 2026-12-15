// Car makes and models. Sellers pick from this list instead of typing (fix for problem #2:
// free-text make let "تيوتا" through). `aliases` are common misspellings that search still matches.
export const MAKES = [
  { id: 'toyota',   name: 'تويوتا',     en: 'Toyota',        aliases: ['تيوتا', 'تويتا', 'toyota'],          models: ['كامري', 'كورولا', 'لاندكروزر', 'هايلكس', 'تندرا', 'برادو', 'يارس'] },
  { id: 'hyundai',  name: 'هيونداي',    en: 'Hyundai',       aliases: ['هونداي', 'هيونداى', 'hyundai'],       models: ['جراندير', 'إلنترا', 'سوناتا', 'توسان', 'أكسنت', 'سنتافي'] },
  { id: 'kia',      name: 'كيا',         en: 'Kia',           aliases: ['kia'],                               models: ['سبورتاج', 'سيراتو', 'أوبتيما', 'بيكانتو', 'سورينتو'] },
  { id: 'nissan',   name: 'نيسان',       en: 'Nissan',        aliases: ['نيسن', 'nissan'],                    models: ['صني', 'التيما', 'باترول', 'إكس تريل'] },
  { id: 'mercedes', name: 'مرسيدس',      en: 'Mercedes-Benz', aliases: ['مرسيدس بنز', 'مارسيدس', 'mercedes'], models: ['C200', 'E200', 'S500', 'G-Class'] },
  { id: 'chevrolet',name: 'شفروليه',     en: 'Chevrolet',     aliases: ['شيفروليه', 'شفر', 'chevrolet'],      models: ['كمارو', 'تاهو', 'ماليبو', 'سلفرادو'] },
  { id: 'vw',       name: 'فولكس فاجن', en: 'Volkswagen',    aliases: ['فولكس', 'volkswagen', 'vw'],         models: ['جولف', 'باسات', 'طوارق'] },
  { id: 'mitsubishi', name: 'ميتسوبيشي', en: 'Mitsubishi',   aliases: ['متسوبيشي', 'mitsubishi'],            models: ['لانسر', 'باجيرو', 'L200'] },
];

export const CITIES = ['بنغازي', 'طرابلس', 'مصراتة', 'البيضاء', 'طبرق', 'سبها', 'الزاوية', 'درنة', 'سرت', 'أجدابيا'];

// Import spec, explained in words instead of a bare flag (fix for problem #9)
export const SPECS = {
  korea: 'وارد كوريا',
  gulf: 'وارد الخليج',
  usa: 'وارد أمريكا',
  europe: 'وارد أوروبا',
  local: 'وكالة محلية',
};

export const makeById = (id) => MAKES.find((m) => m.id === id);
