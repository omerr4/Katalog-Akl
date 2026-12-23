const WHATSAPP_NUMBER = '201012780437';
const GOOGLE_FORM_URL = '';   // ضع رابط Google Forms هنا
const LOOKER_EMBED_URL = '';  // ضع رابط embed من Looker Studio هنا

// عدّادات يدوية (تعدلها من GitHub عند الحاجة)
const SITE_STATS = { surveys: 0, events: 0, volunteers: 0 };

const FOODS = [
  { id: 'f1', name: 'سكر أبيض', unit: 'معلقة صغيرة (5 جم)', kcal: 20 },
  { id: 'f2', name: 'سكر بني', unit: 'معلقة صغيرة (5 جم)', kcal: 19 },
  { id: 'f3', name: 'عسل نحل', unit: 'معلقة صغيرة (7 جم)', kcal: 21 },
  { id: 'f4', name: 'رز أبيض مطبوخ', unit: 'معلقة كبيرة (15 جم)', kcal: 20 },
  { id: 'f5', name: 'رز بني مطبوخ', unit: 'معلقة كبيرة (15 جم)', kcal: 18 },
  { id: 'f6', name: 'مكرونة مطبوخة', unit: 'معلقة كبيرة (15 جم)', kcal: 24 },
  { id: 'f7', name: 'شوفان مطبوخ', unit: 'معلقة كبيرة (15 جم)', kcal: 15 },
  { id: 'f8', name: 'برغل مطبوخ', unit: 'معلقة كبيرة (15 جم)', kcal: 14 },
  { id: 'f9', name: 'كسكسي مطبوخ', unit: 'معلقة كبيرة (15 جم)', kcal: 17 },
  { id: 'f10', name: 'فريك مطبوخ', unit: 'معلقة كبيرة (15 جم)', kcal: 18 },
  { id: 'f11', name: 'فول مدمس', unit: 'معلقة كبيرة (18 جم)', kcal: 20 },
  { id: 'f12', name: 'عدس أصفر مطبوخ', unit: 'معلقة كبيرة (18 جم)', kcal: 21 },
  { id: 'f13', name: 'عدس بجبة مطبوخ', unit: 'معلقة كبيرة (18 جم)', kcal: 21 },
  { id: 'f14', name: 'حمص مسلوق', unit: 'معلقة كبيرة (18 جم)', kcal: 29 },
  { id: 'f15', name: 'فاصوليا بيضاء مطبوخة', unit: 'معلقة كبيرة (18 جم)', kcal: 23 },
  { id: 'f16', name: 'لوبيا مطبوخة', unit: 'معلقة كبيرة (18 جم)', kcal: 21 },
  { id: 'f17', name: 'بقوليات مطبوخة', unit: 'معلقة كبيرة (18 جم)', kcal: 21 },
  { id: 'f18', name: 'طبيخ (خضار بصلصة)', unit: 'معلقة كبيرة (18 جم)', kcal: 15 },
  { id: 'f19', name: 'جبنة قريش', unit: 'معلقة كبيرة (20 جم)', kcal: 20 },
  { id: 'f20', name: 'جبنة بيضاء طبيعية', unit: 'معلقة كبيرة (20 جم)', kcal: 52 },
  { id: 'f21', name: 'جبن نباتي', unit: 'معلقة كبيرة (20 جم)', kcal: 64 },
  { id: 'f22', name: 'لبنة', unit: 'معلقة كبيرة (20 جم)', kcal: 35 },
  { id: 'f23', name: 'زبادي طبيعي', unit: 'معلقة كبيرة (16 جم)', kcal: 11 },
  { id: 'f24', name: 'قشطة بلدي', unit: 'معلقة كبيرة (15 جم)', kcal: 52 },
  { id: 'f25', name: 'طحينة خام', unit: 'معلقة كبيرة (15 جم)', kcal: 89 },
  { id: 'f26', name: 'زبدة فول سوداني', unit: 'معلقة كبيرة (16 جم)', kcal: 94 },
  { id: 'f27', name: 'زيت زيتون', unit: 'معلقة كبيرة (13.5 جم)', kcal: 119 },
  { id: 'f28', name: 'زيت طهي نباتي', unit: 'معلقة كبيرة (13.5 جم)', kcal: 120 },
  { id: 'f29', name: 'سمن بلدي', unit: 'معلقة كبيرة (14 جم)', kcal: 126 },
  { id: 'f30', name: 'سمن نباتي', unit: 'معلقة كبيرة (14 جم)', kcal: 125 },
  { id: 'f31', name: 'زبدة', unit: 'معلقة كبيرة (14 جم)', kcal: 102 },
  { id: 'f32', name: 'مايونيز', unit: 'معلقة كبيرة (14 جم)', kcal: 95 },
  { id: 'f33', name: 'كاتشب', unit: 'معلقة كبيرة (15 جم)', kcal: 17 },
  { id: 'f34', name: 'دبس تمر', unit: 'معلقة كبيرة (20 جم)', kcal: 58 },
  { id: 'f35', name: 'مربى', unit: 'معلقة كبيرة (20 جم)', kcal: 50 },
  { id: 'f36', name: 'ملوخية مطبوخة', unit: 'معلقة كبيرة (18 جم)', kcal: 12 },
  { id: 'f37', name: 'بامية بالصلصة', unit: 'معلقة كبيرة (18 جم)', kcal: 16 },
  { id: 'f38', name: 'سبانخ مطبوخة', unit: 'معلقة كبيرة (18 جم)', kcal: 7 },
  { id: 'f39', name: 'بطاطس مهروسة', unit: 'معلقة كبيرة (20 جم)', kcal: 22 },
  { id: 'f40', name: 'حمص بالطحينة', unit: 'معلقة كبيرة (15 جم)', kcal: 27 },
  { id: 'f41', name: 'بابا غنوج', unit: 'معلقة كبيرة (15 جم)', kcal: 24 },
  { id: 'f42', name: 'طماطم', unit: 'جرام', kcal: 0.18 },
  { id: 'f43', name: 'خيار', unit: 'جرام', kcal: 0.15 },
  { id: 'f44', name: 'جزر', unit: 'جرام', kcal: 0.41 },
  { id: 'f45', name: 'تفاح', unit: 'جرام', kcal: 0.52 },
  { id: 'f46', name: 'موز', unit: 'جرام', kcal: 0.89 },
  { id: 'f47', name: 'برتقال', unit: 'جرام', kcal: 0.47 },
  { id: 'f48', name: 'تمر', unit: 'جرام', kcal: 2.8 },
  { id: 'f49', name: 'أفوكادو', unit: 'جرام', kcal: 1.6 },
  { id: 'f50', name: 'سلطة خضراء', unit: 'جرام', kcal: 0.2 },
  { id: 'f51', name: 'عيش بلدي', unit: 'جرام', kcal: 2.65 },
  { id: 'f52', name: 'عيش فينو', unit: 'جرام', kcal: 2.9 },
  { id: 'f53', name: 'توست', unit: 'جرام', kcal: 2.7 },
  { id: 'f54', name: 'معجنات', unit: 'جرام', kcal: 3.5 },
  { id: 'f55', name: 'كرواسون', unit: 'جرام', kcal: 4.06 },
  { id: 'f56', name: 'باتيه جبنة', unit: 'جرام', kcal: 3.8 },
  { id: 'f57', name: 'بيتزا', unit: 'جرام', kcal: 2.7 },
  { id: 'f58', name: 'فطير باللحمة', unit: 'جرام', kcal: 3.4 },
  { id: 'f59', name: 'بطاطس مقلية', unit: 'جرام', kcal: 3.1 },
  { id: 'f60', name: 'بطاطس إير فراير', unit: 'جرام', kcal: 1.5 },
  { id: 'f61', name: 'طعمية مقلية', unit: 'جرام', kcal: 3.3 },
  { id: 'f62', name: 'سمبوسة مقلية', unit: 'جرام', kcal: 3.1 },
  { id: 'f63', name: 'شيبسي', unit: 'جرام', kcal: 5.3 },
  { id: 'f64', name: 'نودلز سريعة التحضير', unit: 'جرام', kcal: 4.4 },
  { id: 'f65', name: 'أرز كبسة', unit: 'جرام', kcal: 1.7 },
  { id: 'f66', name: 'كشري مصري', unit: 'جرام', kcal: 1.65 },
  { id: 'f67', name: 'محشي كرنب', unit: 'جرام', kcal: 1.3 },
  { id: 'f68', name: 'محشي ورق عنب', unit: 'جرام', kcal: 1.6 },
  { id: 'f69', name: 'حواوشي', unit: 'جرام', kcal: 2.8 },
  { id: 'f70', name: 'برجر بالخبز', unit: 'جرام', kcal: 2.9 },
  { id: 'f71', name: 'شاورما لحم', unit: 'جرام', kcal: 2.5 },
  { id: 'f72', name: 'شاورما فراخ', unit: 'جرام', kcal: 2.1 },
  { id: 'f73', name: 'كبدة', unit: 'جرام', kcal: 1.65 },
  { id: 'f74', name: 'لحم بقري مطبوخ', unit: 'جرام', kcal: 2.5 },
  { id: 'f75', name: 'كفتة', unit: 'جرام', kcal: 2.6 },
  { id: 'f76', name: 'فراخ مقلية', unit: 'جرام', kcal: 2.9 },
  { id: 'f77', name: 'صدور فراخ مشوية', unit: 'جرام', kcal: 1.65 },
  { id: 'f78', name: 'أوراك فراخ مطبوخة', unit: 'جرام', kcal: 2.1 },
  { id: 'f79', name: 'فراخ بانيه', unit: 'جرام', kcal: 2.6 },
  { id: 'f80', name: 'سجق شرقي', unit: 'جرام', kcal: 3.1 },
  { id: 'f81', name: 'هوت دوج', unit: 'جرام', kcal: 2.9 },
  { id: 'f82', name: 'تونة في ماء', unit: 'جرام', kcal: 1.15 },
  { id: 'f83', name: 'تونة في زيت', unit: 'جرام', kcal: 1.98 },
  { id: 'f84', name: 'سمك مشوي', unit: 'جرام', kcal: 1.4 },
  { id: 'f85', name: 'سمك مقلي', unit: 'جرام', kcal: 2.4 },
  { id: 'f86', name: 'جمبري مشوي', unit: 'جرام', kcal: 1.0 },
  { id: 'f87', name: 'بيض مسلوق', unit: 'جرام', kcal: 1.55 },
  { id: 'f88', name: 'بيض مقلي', unit: 'جرام', kcal: 2.0 },
  { id: 'f89', name: 'حليب كامل الدسم', unit: 'جرام (مللي)', kcal: 0.61 },
  { id: 'f90', name: 'حليب خالي الدسم', unit: 'جرام (مللي)', kcal: 0.35 },
  { id: 'f91', name: 'عصير طبيعي بدون سكر', unit: 'جرام (مللي)', kcal: 0.45 },
  { id: 'f92', name: 'مشروب غازي', unit: 'جرام (مللي)', kcal: 0.42 },
  { id: 'f93', name: 'لوز', unit: 'جرام', kcal: 5.79 },
  { id: 'f94', name: 'عين جمل', unit: 'جرام', kcal: 6.54 },
  { id: 'f95', name: 'فول سوداني', unit: 'جرام', kcal: 5.67 },
  { id: 'f96', name: 'شوكولاتة داكنة', unit: 'جرام', kcal: 5.5 },
  { id: 'f97', name: 'شوكولاتة بالحليب', unit: 'جرام', kcal: 5.35 },
  { id: 'f98', name: 'كيك عادي', unit: 'جرام', kcal: 3.5 },
  { id: 'f99', name: 'بسبوسة', unit: 'جرام', kcal: 4.1 },
  { id: 'f100', name: 'كنافة', unit: 'جرام', kcal: 4.0 }
];

let allTopics = [];
let mealItems = [];
let currentWaMode = 'تواصل معنا';

async function loadTopics() {
  const res = await fetch('topics.json');
  allTopics = await res.json();
  document.getElementById('statTopics').textContent = allTopics.length;
  renderTopics(allTopics);
}

function renderTopics(topics) {
  const grid = document.getElementById('topicsGrid');
  grid.innerHTML = topics.length ? topics.map(t => `
    <a href="article.html?id=${t.id}" class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col hover:shadow-md transition">
      <img src="${t.infographic}" alt="${t.title}" class="w-full h-48 object-cover bg-slate-100" />
      <div class="p-5 flex flex-col flex-1">
        <div class="flex items-center justify-between text-xs mb-2">
          <span class="bg-teal-50 text-teal-700 font-bold px-2.5 py-1 rounded-full">${t.category}</span>
          <span class="text-slate-400">${t.readTime}</span>
        </div>
        <h3 class="text-lg font-extrabold text-slate-800 mb-2 leading-snug">${t.title}</h3>
        <p class="text-slate-600 text-sm mb-4 flex-1">${t.summary}</p>
        <div class="pt-3 border-t border-slate-100 text-xs font-bold text-teal-700 flex justify-between">
          <span>${t.type}</span><span>قراءة المقال كاملًا ←</span>
        </div>
      </div>
    </a>
  `).join('') : '<p class="col-span-full text-center text-slate-500 py-8">لا توجد مواضيع مطابقة.</p>';
}

function filterTopics() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const cat = document.getElementById('categoryFilter').value;
  const type = document.getElementById('typeFilter').value;
  renderTopics(allTopics.filter(t =>
    (cat === 'all' || t.category === cat) &&
    (type === 'all' || t.type === type) &&
    (!q || [t.title, t.summary, t.category, t.type].some(v => (v || '').toLowerCase().includes(q)))
  ));
}

function populateFoodSelect(query = '') {
  const q = query.trim().toLowerCase();
  const list = FOODS.filter(f => !q || f.name.toLowerCase().includes(q));
  const select = document.getElementById('foodSelect');
  select.innerHTML = list.length
    ? list.map(f => `<option value="${f.id}">${f.name} (${f.unit})</option>`).join('')
    : '<option value="">لا يوجد صنف مطابق</option>';
  updateFoodHint();
}

function updateFoodHint() {
  const food = FOODS.find(f => f.id === document.getElementById('foodSelect').value);
  if (!food) return;
  const isSpoon = food.unit.includes('معلقة');
  document.getElementById('qtyLabel').textContent = isSpoon ? 'عدد المعالق' : 'الكمية بالجرام';
  const input = document.getElementById('qtyInput');
  input.step = isSpoon ? '0.5' : '10';
  input.value = isSpoon ? '2' : '100';
  document.getElementById('unitHint').textContent = `الوحدة: ${food.unit} | السعرات التقديرية: ${food.kcal} لكل وحدة.`;
}

function addFoodToMeal() {
  const food = FOODS.find(f => f.id === document.getElementById('foodSelect').value);
  const qty = parseFloat(document.getElementById('qtyInput').value);
  if (!food || !qty || qty <= 0) return;
  mealItems.push({ name: food.name, unit: food.unit, qty, calories: Math.round(food.kcal * qty) });
  renderMealList();
}

function renderMealList() {
  const list = document.getElementById('mealList');
  list.innerHTML = mealItems.map((item, i) => `
    <div class="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm">
      <div><span class="font-bold">${item.name}</span> <span class="text-xs text-slate-500">(${item.qty} × ${item.unit})</span></div>
      <div class="flex items-center gap-3">
        <span class="font-extrabold text-teal-700">${item.calories} سعرة</span>
        <button type="button" onclick="removeMealItem(${i})" class="text-rose-600 text-xs font-bold">حذف</button>
      </div>
    </div>
  `).join('');
  document.getElementById('totalCalories').textContent = `${mealItems.reduce((s, x) => s + x.calories, 0)} سعرة`;
}

function removeMealItem(i) { mealItems.splice(i, 1); renderMealList(); }

document.getElementById('calcNeedsBtn').addEventListener('click', () => {
  const gender = document.getElementById('genderInput').value;
  const age = parseFloat(document.getElementById('ageInput').value);
  const height = parseFloat(document.getElementById('heightInput').value);
  const weight = parseFloat(document.getElementById('weightInput').value);
  const factor = parseFloat(document.getElementById('activityInput').value);
  if (!age || !height || !weight) return;
  const bmr = gender === 'male'
    ? 10 * weight + 6.25 * height - 5 * age + 5
    : 10 * weight + 6.25 * height - 5 * age - 161;
  const tdee = Math.round(bmr * factor);
  const box = document.getElementById('needsResult');
  box.classList.remove('hidden');
  box.innerHTML = `
    <div class="text-sm text-slate-600">احتياجك اليومي التقريبي للمحافظة على الوزن:</div>
    <div class="text-3xl font-extrabold text-teal-700">${tdee} سعرة / يوم</div>
    <div class="text-xs text-slate-500">للتنشيف التدريجي: ~${tdee - 400} سعرة | لزيادة الوزن: ~${tdee + 350} سعرة</div>
  `;
});

function initWhatsApp() {
  const modal = document.getElementById('waModal');
  document.querySelectorAll('[data-wa-open]').forEach(btn => btn.addEventListener('click', () => {
    currentWaMode = btn.getAttribute('data-wa-open');
    document.getElementById('waModalTitle').textContent = currentWaMode;
    modal.classList.remove('hidden'); modal.classList.add('flex');
  }));
  document.getElementById('closeWaModal').addEventListener('click', () => { modal.classList.add('hidden'); modal.classList.remove('flex'); });
  document.getElementById('sendWaBtn').addEventListener('click', () => {
    const name = document.getElementById('waName').value.trim();
    const msg = document.getElementById('waMsg').value.trim();
    const text = encodeURIComponent(`مرحبا - ${currentWaMode}\nالاسم: ${name || 'غير محدد'}\nالرسالة: ${msg || 'أرغب في التواصل.'}`);
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${text}`, '_blank', 'noopener');
  });
}

document.getElementById('statSurveys').textContent = SITE_STATS.surveys;
document.getElementById('statEvents').textContent = SITE_STATS.events;
document.getElementById('statVolunteers').textContent = SITE_STATS.volunteers;

if (GOOGLE_FORM_URL) {
  const link = document.getElementById('surveyFormLink');
  link.href = GOOGLE_FORM_URL;
  link.classList.remove('hidden');
}
if (LOOKER_EMBED_URL) {
  document.getElementById('lookerContainer').innerHTML = `<iframe src="${LOOKER_EMBED_URL}" class="w-full h-[460px] rounded-xl border-0" allowfullscreen></iframe>`;
}

document.getElementById('searchInput').addEventListener('input', filterTopics);
document.getElementById('categoryFilter').addEventListener('change', filterTopics);
document.getElementById('typeFilter').addEventListener('change', filterTopics);
document.getElementById('foodSearch').addEventListener('input', e => populateFoodSelect(e.target.value));
document.getElementById('foodSelect').addEventListener('change', updateFoodHint);
document.getElementById('addFoodBtn').addEventListener('click', addFoodToMeal);
document.getElementById('clearFoodsBtn').addEventListener('click', () => { mealItems = []; renderMealList(); });

populateFoodSelect();
initWhatsApp();
loadTopics();
