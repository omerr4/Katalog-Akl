const ARTICLE_SURVEY_URL = ''; // ضع رابط الاستبيان هنا ليظهر زر الاستبيان داخل كل مقال

function escapeHtml(str) {
  return String(str || '').replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

function getYoutubeEmbedUrl(url) {
  if (!url) return '';
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|shorts\/|embed\/))([A-Za-z0-9_-]{6,})/);
  return m ? `https://www.youtube.com/embed/${m[1]}` : '';
}

function getCommentsKey(id) { return `katalog_comments_${id}`; }

async function loadAndIncrementViews(id) {
  const localKey = `katalog_views_${id}`;
  const el = document.getElementById('artViews');
  const namespace = encodeURIComponent((location.hostname || 'katalog-akl') + '_views');
  const key = `article_${id}`;

  try {
    const res = await fetch(`https://api.counterapi.dev/v1/${namespace}/${key}/up`);
    if (!res.ok) throw new Error('counter error');
    const data = await res.json();
    const count = Number(data.count ?? data.value ?? 0);
    if (count > 0) {
      localStorage.setItem(localKey, String(count));
      el.textContent = count;
      return;
    }
  } catch (_) {}

  const fallback = (Number(localStorage.getItem(localKey)) || 0) + 1;
  localStorage.setItem(localKey, String(fallback));
  el.textContent = fallback;
}

function setupShareButtons(title) {
  const url = location.href;
  const encUrl = encodeURIComponent(url);
  const encText = encodeURIComponent(`${title} — كَتَالُوجُ الأَكْلِ`);

  document.getElementById('shareWa').href = `https://wa.me/?text=${encText}%20${encUrl}`;
  document.getElementById('shareFb').href = `https://www.facebook.com/sharer/sharer.php?u=${encUrl}`;
  document.getElementById('shareTg').href = `https://t.me/share/url?url=${encUrl}&text=${encText}`;
  document.getElementById('shareX').href = `https://twitter.com/intent/tweet?text=${encText}&url=${encUrl}`;

  document.getElementById('copyLinkBtn').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(url);
      document.getElementById('copyLinkBtn').textContent = 'تم النسخ ✓';
    } catch (_) {
      prompt('انسخ الرابط:', url);
    }
  });

  if (ARTICLE_SURVEY_URL) {
    const btn = document.getElementById('artSurveyBtn');
    btn.href = ARTICLE_SURVEY_URL;
    btn.classList.remove('hidden');
  }
}

function renderComments(id) {
  const comments = JSON.parse(localStorage.getItem(getCommentsKey(id)) || '[]');
  const box = document.getElementById('commentsList');
  box.innerHTML = comments.length ? comments.map(c => `
    <div class="bg-slate-50 border border-slate-200 rounded-xl p-4">
      <div class="flex justify-between text-xs mb-1"><span class="font-bold text-slate-800">${escapeHtml(c.name)}</span><span class="text-slate-400">${escapeHtml(c.date)}</span></div>
      <p class="text-sm text-slate-700">${escapeHtml(c.text)}</p>
    </div>
  `).join('') : '<p class="text-sm text-slate-400">لا توجد تعليقات بعد. كن أول من يشارك.</p>';
}

async function initArticle() {
  const params = new URLSearchParams(location.search);
  const id = Number(params.get('id')) || 1;
  const res = await fetch('topics.json');
  const topics = await res.json();
  const topic = topics.find(t => t.id === id) || topics[0];
  if (!topic) return;

  document.title = `${topic.title} | كَتَالُوجُ الأَكْلِ`;
  document.getElementById('artImg').src = topic.infographic;
  document.getElementById('artImg').alt = topic.title;
  document.getElementById('artCategory').textContent = topic.category;
  document.getElementById('artType').textContent = topic.type;
  document.getElementById('artReadTime').textContent = topic.readTime;
  document.getElementById('artTitle').textContent = topic.title;
  document.getElementById('artSummary').textContent = topic.summary;
  document.getElementById('artContent').textContent = topic.content || '';
  document.getElementById('artAlt').textContent = topic.alternative || '';

  document.getElementById('artRefs').innerHTML = (topic.references || [])
    .map(r => `<li><a href="${escapeHtml(r.url)}" target="_blank" rel="noopener" class="hover:underline">${escapeHtml(r.title)}</a></li>`).join('');

  const embed = getYoutubeEmbedUrl(topic.youtubeUrl || '');
  if (topic.youtubeUrl && embed) {
    document.getElementById('artVideoWrap').classList.remove('hidden');
    document.getElementById('artVideoFrame').src = embed;
    document.getElementById('artVideoLink').href = topic.youtubeUrl;
  }

  setupShareButtons(topic.title);
  loadAndIncrementViews(topic.id);
  renderComments(topic.id);

  document.getElementById('commentForm').addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('commentName').value.trim();
    const text = document.getElementById('commentText').value.trim();
    if (!name || !text) return;
    const list = JSON.parse(localStorage.getItem(getCommentsKey(topic.id)) || '[]');
    list.unshift({ name, text, date: new Date().toLocaleDateString('ar-EG') });
    localStorage.setItem(getCommentsKey(topic.id), JSON.stringify(list));
    e.target.reset();
    renderComments(topic.id);
  });
}

initArticle();
