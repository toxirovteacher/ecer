window.MYHOME=(()=>{
let shoe=0;
const SH=[['loafer','loafer-leather2'],['outdoor','outdoor-1'],['boots','boot-laced'],['suede','suede']];
const hook='<svg class="e-hk" viewBox="0 0 40 46" aria-hidden="true"><path d="M20 46V27c0-6 9-7 9-16a9 9 0 0 0-18-1"/></svg>';
const hang=p=>{const c=p.colors[0];return `<article class="e-it" data-box><div class="e-sw">${hook}<a href="#/p/${p.id}"><img data-pic="m" src="${src(p.ph[c][0],'m')}" alt="${esc(nm(p))}" loading="lazy" width="720" height="960"></a></div><h3><a href="#/p/${p.id}">${esc(nm(p))}</a></h3><p>${fmtR(priceOf(p))}</p>${colDots(p,'hcolor')}</article>`};
const shoeBig=()=>{const [id,im]=SH[shoe],p=by(id);return `<a href="#/p/${id}"><img src="${src(im,'m')}" alt="${esc(nm(p))}" width="720" height="960"></a>`};
const pick=el=>{shoe=+el.dataset.k;const b=$('#e-shoe');b.innerHTML=shoeBig();$$('.e-sl button').forEach((x,i)=>x.setAttribute('aria-pressed',i===shoe));if(!RM())gsap.fromTo('#e-shoe img',{rotate:-7,yPercent:6,opacity:0},{rotate:0,yPercent:0,opacity:1,duration:.55,ease:'power3.out'})};
return {
html(){ACT.eshoe=pick;const rail=['knight','city','puffer','fur','long','cord'].map(by),L=lookBy('palto-obraz'),sw=by('sweat');
return `<section class="e-door" id="e-door"><div class="e-st">
 <img class="e-front" src="${src('shop','l')}" alt="${esc(lg("ECER do'koni, kechqurun","Магазин ECER вечером"))}" width="720" height="960" fetchpriority="high">
 <div class="e-in"><img src="${src('look-front','l')}" alt="" width="720" height="960"><a href="#/p/palto" tabindex="-1" aria-hidden="true">${esc(nm(by('palto')))}</a></div>
 <div class="e-t1"><h1>${lg("Kiring, eshik ochiq","Заходите, дверь открыта")}</h1><p>${lg("Har kuni 09:00 dan 00:00 gacha","Каждый день с 09:00 до 00:00")}</p><a class="btn gold" href="#/catalog">${t('heroB1')}</a></div>
 </div></section>
<section class="e-rail"><header><h2>${lg("Ilgakdagi kurtkalar","Куртки на вешалках")}</h2><a href="#/catalog" data-a="gocat" data-c="jackets">${t('all9')}</a></header>
 <div class="e-bar"><div class="e-run">${rail.map(hang).join('')}</div></div></section>
<section class="e-knit"><h2>${esc(nm(sw))}<span>${fmtR(priceOf(sw))}</span></h2><div class="e-kn">${[['burgundy','sweat-burgundy'],['navy','sweat-navy'],['brown','sweat-brown']].map(([c,i])=>`<a href="#/p/sweat" style="--c:${COL[c].hex}"><img src="${src(i,'m')}" alt="${esc(nm(sw)+', '+colName(c).toLowerCase())}" loading="lazy"><b>${colName(c)}</b></a>`).join('')}</div></section>
<section class="e-table"><div id="e-shoe" class="e-shoe">${shoeBig()}</div><div class="e-sl"><h2>${lg("Qo'lga olib ko'ring","Возьмите в руки")}</h2>${SH.map(([id],i)=>{const p=by(id);return `<button data-a="eshoe" data-k="${i}" aria-pressed="${i===shoe}"><span>${esc(nm(p))}</span><b>${fmtR(priceOf(p))}</b></button>`}).join('')}<a class="btn gold" href="#/catalog" data-a="gocat" data-c="shoes">${lg("Hamma poyabzal","Вся обувь")}</a></div></section>
${L?`<section class="e-mir"><div class="e-glass"><img src="${src('look-side','l')}" alt="${esc(nm(L))}" loading="lazy"></div><div class="e-mt"><h2>${lg("Oynaga qarang","Взгляните в зеркало")}</h2><ul>${L.slots.map(s=>{const p=by(s.pid);return `<li><a href="#/p/${p.id}"><span>${esc(nm(p))}</span><b>${shortPrice(p)}</b></a></li>`}).join('')}</ul><a class="btn gold" href="#/look/${L.id}">${t('lCustom')}</a></div></section>`:''}
<footer class="e-end"><h2>${lg("Yarim tungacha kutamiz","Ждём вас до полуночи")}</h2><p>${esc(addr())}</p><p class="e-ph"><a href="tel:${F.tel}">${F.telShow}</a><a href="tel:${F.tel2}">${F.tel2Show}</a></p>${tga(t('qHello'),'btn gold',t('stB'))}${fineHTML()}</footer>`},
enter(){gsap.from('.e-front',{scale:1.12,duration:1.8,ease:'power3.out'});gsap.from('.e-t1>*',{y:26,opacity:0,duration:.8,stagger:.1,delay:.3,clearProps:'transform,opacity'})},
scenes(){
 gsap.timeline({defaults:{ease:'none'},scrollTrigger:{trigger:'#e-door',start:'top top',end:'bottom bottom',scrub:.4}})
  .to('.e-t1',{opacity:0,y:-40,duration:.25},0).to('.e-front',{scale:4.2,duration:.8,ease:'power2.in'},0).to('.e-st',{'--sh':0,duration:.4},.4)
  .fromTo('.e-in',{scale:.16,opacity:0},{opacity:1,duration:.16},.16).to('.e-in',{scale:1,duration:.64,ease:'power2.in'},.16).from('.e-in a',{opacity:0,y:20,duration:.1},.84).to({},{duration:.1},.94);
 /* the rail swings a little when it is moved */
 const r=$('.e-run');let last=r.scrollLeft;r.addEventListener('scroll',()=>{const v=gsap.utils.clamp(-9,9,(r.scrollLeft-last)*.5);last=r.scrollLeft;gsap.to('.e-sw',{rotate:v,duration:.25,overwrite:true,onComplete(){gsap.to('.e-sw',{rotate:0,duration:1.6,ease:'elastic.out(1,.35)'})}})},{passive:true});
 gsap.from('.e-sw',{rotate:8,duration:2.2,ease:'elastic.out(1,.3)',stagger:.08,scrollTrigger:{trigger:'.e-bar',start:'top 75%'}})}
}})();
