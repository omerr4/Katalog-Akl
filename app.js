const WHATSAPP_NUMBER = '201012780437';
const LOOKER_EMBED_URL = '';

const SITE_STATS = {
  surveys: 0,
  events: 0,
  volunteers: 0
};

const FOODS = [
  { id: 'sugar_tsp', name: 'سكر أبيض', unit: 'معلقة صغيرة (5 جم)', kcalPerUnit: 20, note: 'مناسبة للتحكم اليومي.' },
  { id: 'brown_sugar', name: 'سكر بني', unit: 'معلقة صغيرة (5 جم)', kcalPerUnit: 19, note: 'قريب من السكر الأبيض.' },
  { id: 'honey', name: 'عسل نحل', unit: 'معلقة صغيرة (7 جم)', kcalPerUnit: 21, note: 'معلقة صغيرة أدق.' },
  { id: 'rice_white', name: 'رز أبيض مطبوخ', unit: 'معلقة كبيرة (15 جم)', kcalPerUnit: 20, note: 'معلقة كبيرة عملية.' },
  { id: 'rice_brown', name: 'رز بني مطبوخ', unit: 'معلقة كبيرة (15 جم)', kcalPerUnit: 18, note: 'ألياف أعلى قليلًا.' },
  { id: 'pasta', name: 'مكرونة مطبوخة', unit: 'معلقة كبيرة (15 جم)', kcalPerUnit: 24, note: 'بدون صوص ثقيل.' },
  { id: 'ful', name: 'فول مدمس', unit: 'معلقة كبيرة (18 جم)', kcalPerUnit: 20, note: 'بدون زيت مضاف.' },
  { id: 'lentils', name: 'عدس مطبوخ', unit: 'معلقة كبيرة (18 جم)', kcalPerUnit: 21, note: 'أصفر أو بجبة.' },
  { id: 'legumes', name: 'بقوليات مطبوخة', unit: 'معلقة كبيرة (18 جم)', kcalPerUnit: 21, note: 'حمص، فاصوليا، لوبيا.' },
  { id: 'stew', name: 'طبيخ (خضار بصلصة)', unit: 'معلقة كبيرة (18 جم)', kcalPerUnit: 15, note: 'متوسط منزلي.' },
  { id: 'cheese_quraish', name: 'جبنة قريش', unit: 'معلقة كبيرة (20 جم)', kcalPerUnit: 20, note: 'قليلة الدهون نسبيًا.' },
  { id: 'cheese_white', name: 'جبنة طبيعية', unit: 'معلقة كبيرة (20 جم)', kcalPerUnit: 52, note: 'متوسط كامل الدسم.' },
  { id: 'plant_cheese', name: 'جبن نباتي', unit: 'معلقة كبيرة (20 جم)', kcalPerUnit: 64, note: 'حسب نسبة الدهن النباتي.' },
  { id: 'yogurt', name: 'زبادي طبيعي', unit: 'معلقة كبيرة (16 جم)', kcalPerUnit: 11, note: 'معلقة كبيرة عملية.' },
  { id: 'oil_olive', name: 'زيت زيتون', unit: 'معلقة كبيرة (13.5 جم)', kcalPerUnit: 119, note: 'دهون صافية.' },
  { id: 'oil_cooking', name: 'زيت طهي نباتي', unit: 'معلقة كبيرة (13.5 جم)', kcalPerUnit: 120, note: 'ذرة/عباد/خليط.' },
  { id: 'bread_baladi', name: 'عيش بلدي', unit: 'جرام (الوزن الفعلي)', kcalPerUnit: 2.65, note: 'الجرام أدق من الرغيف.' },
  { id: 'pastry', name: 'معجنات', unit: 'جرام (الوزن الفعلي)', kcalPerUnit: 3.5, note: 'حسب الحشو والزبدة.' },
  { id: 'pizza', name: 'بيتزا', unit: 'جرام (الوزن الفعلي)', kcalPerUnit: 2.7, note: 'الجرام أدق من القطعة.' },
  { id: 'liver', name: 'كبدة', unit: 'جرام (الوزن الفعلي)', kcalPerUnit: 1.65, note: 'مشوية أو قليلة الزيت.' },
  { id: 'meat', name: 'لحم', unit: 'جرام (الوزن الفعلي)', kcalPerUnit: 2.5, note: 'حسب نسبة الدهن.' },
  { id: 'fries', name: 'بطاطس مقلية', unit: 'جرام (الوزن الفعلي)', kcalPerUnit: 3.1, note: 'الجرام أدق.' },
  { id: 'kofta', name: 'كفتة', unit: 'جرام (الوزن الفعلي)', kcalPerUnit: 2.6, note: 'مشوية أو مطهوة باعتدال.' },
  { id: 'fried_chicken', name: 'فراخ مقلية', unit: 'جرام (الوزن الفعلي)', kcalPerUnit: 2.9, note: 'بالجلد والتغطية.' }
];

let allTopics = [];
let mealItems = [];
let currentWaMode = 'تواصل معنا';

function getYoutubeEmbedUrl(url) {
  if (!url) return '';
  const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([A-Za-z0-9_-]{6,})/);
  return match ? `https://www.youtube.com/embed/${match[1]}` : '';
}

async function loadTopics() {
  try {
    const res = await fetch('topics.json');
    allTopics = await res.json();
    document.getElementById('statTopics').textContent = allTopics.length;
    renderTopics(allTopics);
  } catch (err) {
    console.error('تعذر تحميل المواضيع:', err);
  }
}

function renderTopics(topics) {
  const grid = document.getElementById('topicsGrid');
  if (!topics.length) {
    grid.innerHTML = `<p class="col-span-full text-center text-slate-500 py-8">لا توجد مواضيع مطابقة.</p>`;
    return;
  }

  grid.innerHTML = topics.map(t => `
    <article onclick="openTopicModal(${t.id})" class="cursor-pointer bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden flex flex-col hover:shadow-md transition">
      <img src="${t.infographic}" alt="${t.title}" class="w-full h-48 object-cover bg-slate-100" />
      <div class="p-5 flex flex-col flex-1">
        <div class="flex items-center justify-between text-xs mb-2">
          <span class="bg-teal-50 text-teal-700 font-bold px-2.5 py-1 rounded-full">${t.category}</span>
          <span class="text-slate-400">${t.readTime}</span>
        </div>
        <h3 class="text-lg font-extrabold text-slate-800 mb-2 leading-snug">${t.title}</h3>
        <p class="text-slate-600 text-sm mb-4 flex-1">${t.summary}</p>
        <div class="flex items-center justify-between pt-3 border-t border-slate-100 text-xs font-bold text-teal-700">
          <span>${t.type}${t.youtubeUrl ? ' • فيديو يوتيوب' : ''}</span>
          <span>فتح الموضوع ←</span>
        </div>
      </div>
    </article>
  `).join('');
}

function openTopicModal(id) {
  const topic = allTopics.find(t => t.id === id);
  if (!topic) return;

  document.getElementById('modalTitle').textContent = topic.title;
  document.getElementById('modalImg').src = topic.infographic;
  document.getElementById('modalImg').alt = topic.title;
  document.getElementById('modalCategory').textContent = topic.category;
  document.getElementById('modalType').textContent = topic.type;
  document.getElementById('modalReadTime').textContent = topic.readTime;
  document.getElementById('modalSummary').textContent = topic.summary;
  document.getElementById('modalDetails').textContent = topic.details || '';
  document.getElementById('modalAlternative').textContent = topic.alternative || '';
  document.getElementById('modalSource').textContent = topic.source || '';

  const videoBox = document.getElementById('modalVideoBox');
  const videoFrame = document.getElementById('modalVideoFrame');
  const videoLink = document.getElementById('modalVideoLink');
  const embedUrl = getYoutubeEmbedUrl(topic.youtubeUrl || '');

  if (topic.youtubeUrl && embedUrl) {
    videoBox.classList.remove('hidden');
    videoFrame.src = embedUrl;
    videoLink.href = topic.youtubeUrl;
  } else {
    videoBox.classList.add('hidden');
    videoFrame.src = '';
  }

  const modal = document.getElementById('topicModal');
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function filterTopics() {
  const q = document.getElementById('searchInput').value.trim().toLowerCase();
  const cat = document.getElementById('categoryFilter').value;
  const type = document.getElementById('typeFilter').value;

  const filtered = allTopics.filter(t => {
    const matchCat = cat === 'all' || t.category === cat;
    const matchType = type === 'all' || t.type === type;
    const matchQ = !q || [t.title, t.summary, t.category, t.type].some(v => (v || '').toLowerCase().includes(q));
    return matchCat && matchType && matchQ;
  });

  renderTopics(filtered);
}

function initCalculator() {
  const select = document.getElementById('foodSelect');
  select.innerHTML = FOODS.map(f => `<option value="${f.id}">${f.name} — (${f.unit})</option>`).join('');
  updateFoodHint();

  select.addEventListener('change', updateFoodHint);
  document.getElementById('addFoodBtn').addEventListener('click', addFoodToMeal);
  document.getElementById('clearFoodsBtn').addEventListener('click', () => {
    mealItems = [];
    renderMealList();
  });
}

function updateFoodHint() {
  const food = FOODS.find(f => f.id === document.getElementById('foodSelect').value);
  if (!food) return;
  const isSpoon = food.unit.includes('معلقة');
  document.getElementById('qtyLabel').textContent = isSpoon ? 'عدد المعالق' : 'الكمية بالجرام';
  const input = document.getElementById('qtyInput');
  input.step = isSpoon ? '0.5' : '10';
  input.value = isSpoon ? '2' : '100';
  document.getElementById('unitHint').textContent = `الوحدة: ${food.unit} | ${food.note}`;
}

function addFoodToMeal() {
  const food = FOODS.find(f => f.id === document.getElementById('foodSelect').value);
  const qty = parseFloat(document.getElementById('qtyInput').value);
  if (!food || !qty || qty <= 0) return;

  const calories = Math.round(food.kcalPerUnit * qty);
  mealItems.push({ name: food.name, unit: food.unit, qty, calories });
  renderMealList();
}

function renderMealList() {
  const list = document.getElementById('mealList');
  list.innerHTML = mealItems.map((item, idx) => `
    <div class="flex items-center justify-between bg-white border border-slate-200 rounded-xl px-4 py-2.5 text-sm">
      <div>
        <span class="font-bold text-slate-800">${item.name}</span>
        <span class="text-slate-500 text-xs">(${item.qty} × ${item.unit})</span>
      </div>
      <div class="flex items-center gap-3">
        <span class="font-extrabold text-teal-700">${item.calories} سعرة</span>
        <button type="button" onclick="removeMealItem(${idx})" class="text-rose-600 text-xs font-bold">حذف</button>
      </div>
    </div>
  `).join('');

  const total = mealItems.reduce((sum, i) => sum + i.calories, 0);
  document.getElementById('totalCalories').textContent = `${total} سعرة`;
}

function removeMealItem(idx) {
  mealItems.splice(idx, 1);
  renderMealList();
}

function initWhatsAppModal() {
  const modal = document.getElementById('waModal');
  document.querySelectorAll('[data-wa-open]').forEach(btn => {
    btn.addEventListener('click', () => {
      currentWaMode = btn.getAttribute('data-wa-open');
      document.getElementById('waModalTitle').textContent = currentWaMode;
      modal.classList.remove('hidden');
      modal.classList.add('flex');
    });
  });

  document.getElementById('closeWaModal').addEventListener('click', () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  });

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

if (LOOKER_EMBED_URL) {
  document.getElementById('lookerContainer').innerHTML = `
    <iframe src="${LOOKER_EMBED_URL}" class="w-full h-[460px] rounded-xl border-0" allowfullscreen></iframe>
  `;
}

document.getElementById('closeTopicModal').addEventListener('click', () => {
  const modal = document.getElementById('topicModal');
  document.getElementById('modalVideoFrame').src = '';
  modal.classList.add('hidden');
  modal.classList.remove('flex');
});

document.getElementById('searchInput').addEventListener('input', filterTopics);
document.getElementById('categoryFilter').addEventListener('change', filterTopics);
document.getElementById('typeFilter').addEventListener('change', filterTopics);

initCalculator();
initWhatsAppModal();
loadTopics();
