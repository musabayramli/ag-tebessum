import { faTooth, faWandMagicSparkles, faShieldHeart, faTeeth, faChildReaching, faDroplet, faXRay, faClipboardCheck, faCalendarCheck } from "@fortawesome/free-solid-svg-icons";

// ---- Klinikanın məlumatları: yalnız bu faylı dəyişmək kifayətdir ----
export const CLINIC = {
  name: "Ağ Təbəssüm",
  phone: "994500000000",
  phoneView: "+994 50 000 00 00",
  address: "Nizami küçəsi 45, Bakı",
  hours: "B.e.–Şənbə 09:00–20:00 · Bazar 10:00–16:00",
  instagram: "https://instagram.com/",
};

export const LINKS = [
  ["xidmetler", "Xidmətlər"], ["necə", "Qəbul necə keçir"], ["reyler", "Rəylər"],
  ["komanda", "Həkimlər"], ["elaqe", "Əlaqə"],
];

export const SERVICES = [
  { icon: faTooth, title: "İmplantasiya", text: "Çəkilmiş dişin yerinə uzunömürlü, təbii görünüşlü diş. Əvvəlcə 3D tomoqrafiya ilə plan qurulur.", price: "1 diş üçün 600 ₼-dən", big: true },
  { icon: faWandMagicSparkles, title: "Ağartma", text: "Bir seansda 3–4 ton açıq rəng, həssaslığı azaldan gellə.", price: "180 ₼-dən" },
  { icon: faShieldHeart, title: "Müalicə və plomb", text: "Ağrısız anesteziya, kanal müalicəsi mikroskop altında.", price: "40 ₼-dən" },
  { icon: faTeeth, title: "Ortodontiya", text: "Breket və şəffaf kappalar. Hərəkətin ilkin nəticəsini ekranda göstəririk.", price: "Konsultasiya pulsuz" },
  { icon: faChildReaching, title: "Uşaq stomatologiyası", text: "Oyunla keçən qəbul, süd dişlərinin qorunması və fissur örtüyü.", price: "30 ₼-dən" },
  { icon: faDroplet, title: "Peşəkar təmizlik", text: "Ultrasəs, qum təmizliyi və cilalama. İldə iki dəfə tövsiyə edirik.", price: "60 ₼", big: true },
];

export const STEPS = [
  { icon: faCalendarCheck, title: "Yazılırsınız", text: "WhatsApp-da və ya zənglə sizə uyğun saat seçirik. Təcili hallarda eyni gün qəbul var." },
  { icon: faXRay, title: "Müayinə və 3D şəkil", text: "Həkim dişlərinizə baxır, lazım olsa tomoqrafiya çəkilir. Şəkli birlikdə ekranda izləyirik." },
  { icon: faClipboardCheck, title: "Plan və qiymət", text: "Müalicə mərhələləri və dəqiq məbləğ yazılı verilir. Razılıq olmadan heç nəyə başlanmır." },
  { icon: faShieldHeart, title: "Müalicə və nəzarət", text: "Ağrısız müalicədən sonra 2 il zəmanət və növbəti nəzarət tarixi təyin olunur." },
];

export const REVIEWS = [
  { name: "Nigar Hüseynova", service: "İmplantasiya", text: "Əvvəlki klinikalarda qorxudan qapıdan geri dönürdüm. Burada həkim hər addımı əvvəlcədən izah etdi, heç nə hiss etmədim." },
  { name: "Elçin Məmmədov", service: "Uşaq müalicəsi", text: "Oğlum ilk dəfə stomatoloqa özü getmək istədi. Bunu əvvəllər təsəvvür etmirdim." },
  { name: "Aytən Quliyeva", service: "Ortodontiya", text: "Qiymət əvvəldən razılaşdırıldı və sonda dəyişmədi. Nəticə fotolardakı kimi çıxdı." },
  { name: "Rövşən Əliyev", service: "Təcili müalicə", text: "Gecə saat 11-də dişim sızladı, WhatsApp-a yazdım, səhər 9-a təcili qəbul verdilər." },
];

export const DOCTORS = [
  { name: "Dr. Səbinə Abbasova", role: "İmplantoloq, 14 il təcrübə", initials: "SA", text: "Zürix və İstanbulda təkmilləşmə keçib. İmplant və sümük bərpası üzrə baş mütəxəssis." },
  { name: "Dr. Kamran Rzayev", role: "Ortodont", initials: "KR", text: "Mürəkkəb dişlənmə problemlərinin şəffaf kappalarla düzəldilməsi üzrə sertifikatlı həkim." },
  { name: "Dr. Leyla Nuriyeva", role: "Uşaq stomatoloqu", initials: "LN", text: "Körpələrdən yeniyetmələrə qədər, qorxu hiss etmədən müayinə üzrə mütəxəssis." },
];

export const FAQ = [
  ["İmplant əməliyyatı ağrılıdır?", "Yerli anesteziya altında aparılır, əməliyyat zamanı ağrı olmur. Sonrakı iki gündə yüngül narahatlıq normaldır və həkimin yazdığı dərmanla keçir."],
  ["Qiymət müalicə zamanı dəyişə bilər?", "Müayinədən sonra verdiyimiz yazılı planda məbləğ qeyd olunur. Plandan kənar yeni problem çıxsa, əvvəlcə sizinlə razılaşdırırıq."],
  ["Uşağı neçə yaşdan gətirmək olar?", "İlk diş çıxandan, təxminən 6 aylıqdan. İlk qəbul sadəcə tanışlıqdır və müalicə olmur."],
  ["Taksitlə ödəmək mümkündür?", "Bəli, implantasiya və ortodontiya üçün 12 aya qədər faizsiz taksit var."],
];

export const MARQUEE = ["Ağrısız müalicə", "Steril qablaşdırılmış alətlər", "3D tomoqrafiya", "Qiymət əvvəldən razılaşdırılır", "Müalicəyə 2 il zəmanət", "Bazar günü də açığıq", "Taksit imkanı"];
