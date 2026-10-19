(()=>{
  'use strict';
  document.documentElement.classList.add('js');
  // Dark is the requested default; an explicit choice persists between visits.
  const themeButton=document.querySelector('.theme-toggle');
  const root=document.documentElement;
  function applyTheme(value,persist=false){
    const mode=value==='light'?'light':'dark';
    root.dataset.theme=mode;
    const scheme=document.querySelector('meta[name="color-scheme"]');
    const chrome=document.querySelector('meta[name="theme-color"]');
    if(scheme)scheme.content=mode;
    if(chrome)chrome.content=mode==='light'?'#f5f7fb':'#0b1220';
    const action=mode==='dark'?'Switch to light mode':'Switch to dark mode';
    themeButton?.setAttribute('aria-label',action);
    themeButton?.setAttribute('title',action);
    if(persist){try{localStorage.setItem('zayan-theme',mode)}catch{}}
  }
  applyTheme(root.dataset.theme);
  themeButton?.addEventListener('click',()=>applyTheme(root.dataset.theme==='dark'?'light':'dark',true));
  window.addEventListener('storage',event=>{if(event.key==='zayan-theme'||event.key===null)applyTheme(event.newValue)});
  const menu=document.querySelector('.menu-toggle'),nav=document.querySelector('#main-nav');
  function closeMenu(){nav?.classList.remove('open');menu?.setAttribute('aria-expanded','false');menu?.setAttribute('aria-label','Open navigation');}
  menu?.addEventListener('click',()=>{const expanded=menu.getAttribute('aria-expanded')!=='true';menu.setAttribute('aria-expanded',String(expanded));menu.setAttribute('aria-label',expanded?'Close navigation':'Open navigation');nav?.classList.toggle('open',expanded)});
  nav?.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
  document.addEventListener('keydown',event=>{if(event.key==='Escape'){if(menu?.getAttribute('aria-expanded')==='true'){closeMenu();menu.focus()}}});
  document.querySelectorAll('[data-filter-scope]').forEach(scope=>{
    const items=[...scope.querySelectorAll('[data-category]')],buttons=[...scope.querySelectorAll('[data-filter]')],search=scope.querySelector('[data-search-input]'),count=scope.querySelector('.results-count'),empty=scope.querySelector('.empty-message');
    let category='all';
    function update(){const query=(search?.value||'').trim().toLowerCase();let visible=0;items.forEach(item=>{const match=(category==='all'||item.dataset.category===category)&&(!query||(item.dataset.search||item.textContent).toLowerCase().includes(query));item.hidden=!match;if(match)visible++});if(count)count.textContent=visible+' '+(search?(visible===1?'note':'notes'):(visible===1?'project':'projects'));if(empty)empty.hidden=visible!==0;buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.filter===category)));}
    buttons.forEach(button=>button.addEventListener('click',()=>{category=button.dataset.filter;update()}));search?.addEventListener('input',update);
    scope.querySelector('[data-clear]')?.addEventListener('click',()=>{category='all';if(search)search.value='';update();search?.focus()});update();
  });
  let timer;
  function toast(message){const element=document.querySelector('#toast');if(!element)return;element.textContent=message;element.classList.add('visible');clearTimeout(timer);timer=setTimeout(()=>element.classList.remove('visible'),4000);}
  document.querySelector('[data-copy-email]')?.addEventListener('click',async event=>{try{await navigator.clipboard.writeText(event.currentTarget.dataset.copyEmail);toast('Email address copied.')}catch{toast('Copy unavailable. Select the email address or use “Write an email”.')}});
  document.querySelector('[data-print]')?.addEventListener('click',()=>window.print());
})();
