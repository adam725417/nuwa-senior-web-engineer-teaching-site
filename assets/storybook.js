const sheets = [...document.querySelectorAll('.sheet')];
const total = sheets.length;
let current = 0;
let animating = false;

function setZ() {
  sheets.forEach((sheet, i) => {
    sheet.style.zIndex = sheet.classList.contains('flipped') ? (i + 1) : (total - i + 10);
  });
}
function updateUI() {
  document.getElementById('prevBtn').disabled = current === 0 || animating;
  document.getElementById('nextBtn').disabled = current === total || animating;
  const label = current === 0 ? '封面' : (current === total ? '讀畢' : `第 ${current} 幕 / ${total - 1}`);
  document.getElementById('progressText').textContent = label;
  [...document.querySelectorAll('#pageDots button')].forEach((b,i)=>b.classList.toggle('active', i === current));
}
function finishAnim() {
  animating = false;
  setZ();
  updateUI();
}
function next() {
  if (animating || current >= total) return;
  const sheet = sheets[current];
  animating = true;
  sheet.style.zIndex = 1000;
  sheet.classList.add('flipped');
  current += 1;
  updateUI();
  setTimeout(finishAnim, 940);
}
function prev() {
  if (animating || current <= 0) return;
  const sheet = sheets[current - 1];
  animating = true;
  sheet.style.zIndex = 1000;
  sheet.classList.remove('flipped');
  current -= 1;
  updateUI();
  setTimeout(finishAnim, 940);
}
function goTo(spread) {
  const target = Math.max(0, Math.min(total, Number(spread)));
  if (target === current || animating) return;
  if (target === current + 1) return next();
  if (target === current - 1) return prev();

  // Chapter jumps should be immediate rather than flipping many sheets at once.
  sheets.forEach(s => s.classList.add('no-transition'));
  sheets.forEach((sheet, i) => sheet.classList.toggle('flipped', i < target));
  current = target;
  setZ();
  updateUI();
  requestAnimationFrame(() => requestAnimationFrame(() => {
    sheets.forEach(s => s.classList.remove('no-transition'));
  }));
}

const dots = document.getElementById('pageDots');
for (let i=0;i<=total;i++){
  const b=document.createElement('button');
  b.setAttribute('aria-label',`前往第 ${i} 幕`);
  b.addEventListener('click',()=>goTo(i));
  dots.appendChild(b);
}
document.getElementById('nextBtn').addEventListener('click',next);
document.getElementById('prevBtn').addEventListener('click',prev);

document.querySelectorAll('[data-spread]').forEach(el=>{
  el.addEventListener('click',e=>{
    e.stopPropagation();
    goTo(el.dataset.spread);
  });
});
document.querySelectorAll('[data-dialog]').forEach(btn=>{
  btn.addEventListener('click',e=>{
    e.stopPropagation();
    document.getElementById(btn.dataset.dialog).showModal();
  });
});
document.querySelectorAll('.close-dialog').forEach(btn=>{
  btn.addEventListener('click',()=>btn.closest('dialog').close());
});
document.querySelectorAll('.reading-dialog').forEach(dlg=>{
  dlg.addEventListener('click',e=>{
    const r=dlg.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dlg.close();
  });
});
document.querySelectorAll('.copy-dialog').forEach(btn=>{
  btn.addEventListener('click',async()=>{
    const target=document.getElementById(btn.dataset.copy);
    try{
      await navigator.clipboard.writeText(target.innerText);
      const old=btn.textContent;
      btn.textContent='已複製';
      btn.classList.add('copied');
      setTimeout(()=>{btn.textContent=old;btn.classList.remove('copied')},1200);
    }catch(e){btn.textContent='請手動複製'}
  });
});

document.addEventListener('keydown',e=>{
  if(document.querySelector('dialog[open]')) return;
  if(e.key==='ArrowRight') next();
  if(e.key==='ArrowLeft') prev();
});

const book = document.getElementById('book');
book.addEventListener('click', e=>{
  if(window.innerWidth <= 900 || animating) return;
  if(e.target.closest('a,button,dialog,pre')) return;
  const r=book.getBoundingClientRect();
  const x=e.clientX-r.left;
  if(x > r.width/2) next(); else prev();
});

setZ();
updateUI();


function fitBookPages(){
  if(window.innerWidth <= 900) return;
  document.querySelectorAll('.page-scroll').forEach(el=>{
    el.classList.remove('compact-1','compact-2');
    if(el.scrollHeight > el.clientHeight + 2) el.classList.add('compact-1');
    if(el.scrollHeight > el.clientHeight + 2) el.classList.add('compact-2');
  });
}
window.addEventListener('load', fitBookPages);
window.addEventListener('resize', ()=>requestAnimationFrame(fitBookPages));
setTimeout(fitBookPages, 150);


/* =========================================================
   V5 — ONE UNIVERSAL READER FOR ALL "放大閱讀"
   ========================================================= */
(function(){
  const reader = document.getElementById('universal-reader');
  const canvas = document.getElementById('universal-reader-canvas');
  const viewport = document.getElementById('universal-reader-viewport');
  const heading = document.getElementById('universal-reader-heading');
  const level = document.getElementById('universal-reader-level');
  const closeBtn = document.getElementById('universal-reader-close');

  const titles = {
    sources:'官方參考來源',
    workflow:'8-Phase Workflow',
    quick:'Quick Test 5 題',
    acceptance:'23 題驗收架構',
    discussion:'學生討論題',
    downloads:'下載資料櫃'
  };

  let zoom = 1;
  let lastOpen = 0;

  function applyZoom(){
    zoom = Math.max(.75, Math.min(1.6, zoom));
    canvas.style.setProperty('--reader-zoom', zoom);
    level.textContent = Math.round(zoom*100) + '%';
  }

  function openReader(key){
    const tmpl = document.getElementById('reader-template-' + key);
    if(!tmpl){
      console.error('Reader template missing:', key);
      return false;
    }
    canvas.replaceChildren(tmpl.content.cloneNode(true));
    heading.textContent = titles[key] || '放大閱讀';
    zoom = 1;
    applyZoom();
    viewport.scrollTop = 0;
    viewport.scrollLeft = 0;
    reader.hidden = false;
    reader.setAttribute('aria-hidden','false');
    document.body.classList.add('reader-lock');
    lastOpen = Date.now();
    requestAnimationFrame(()=>closeBtn.focus({preventScroll:true}));
    return true;
  }

  function closeReader(){
    reader.hidden = true;
    reader.setAttribute('aria-hidden','true');
    document.body.classList.remove('reader-lock');
    canvas.replaceChildren();
    zoom = 1;
    applyZoom();
  }

  function openerFromEvent(e){
    return e.target.closest('[data-reader-key]');
  }

  // Capture click BEFORE the 3D book's own click handler.
  document.addEventListener('click', function(e){
    const opener = openerFromEvent(e);
    if(!opener) return;

    e.preventDefault();
    e.stopPropagation();
    if(e.stopImmediatePropagation) e.stopImmediatePropagation();

    openReader(opener.dataset.readerKey);
  }, true);

  // Keyboard support for whole-card openers.
  document.addEventListener('keydown', function(e){
    const opener = document.activeElement?.closest?.('[data-reader-key]');
    if(opener && (e.key==='Enter' || e.key===' ')){
      e.preventDefault();
      e.stopPropagation();
      openReader(opener.dataset.readerKey);
      return;
    }

    if(e.key==='Escape' && !reader.hidden){
      e.preventDefault();
      e.stopPropagation();
      closeReader();
    }
  }, true);

  // Reader controls use one listener.
  reader.addEventListener('click', function(e){
    if(e.target === reader){
      closeReader();
      return;
    }

    const z = e.target.closest('[data-reader-zoom]');
    if(z){
      e.preventDefault();
      e.stopPropagation();
      const action=z.dataset.readerZoom;
      if(action==='in') zoom += .1;
      if(action==='out') zoom -= .1;
      if(action==='reset') zoom = 1;
      applyZoom();
    }
  });

  closeBtn.addEventListener('click', function(e){
    e.preventDefault();
    e.stopPropagation();
    closeReader();
  });

  // Prevent the book keyboard arrows while the reader is open.
  document.addEventListener('keydown', function(e){
    if(reader.hidden) return;
    if(e.key==='ArrowLeft' || e.key==='ArrowRight'){
      e.stopImmediatePropagation();
    }
  }, true);

  window.NUWA_READER = {
    open:openReader,
    close:closeReader,
    validate(){
      const openers=[...document.querySelectorAll('[data-reader-key]')];
      const keys=[...new Set(openers.map(x=>x.dataset.readerKey))];
      return {
        openerCount:openers.length,
        keys,
        missingTemplates:keys.filter(k=>!document.getElementById('reader-template-'+k)),
        readerExists:!!reader
      };
    }
  };

  applyZoom();
})();
