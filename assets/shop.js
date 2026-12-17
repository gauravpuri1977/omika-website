(() => {
  'use strict';
  const CART_KEY = 'omikaCartV2';
  const WHATSAPP_NUMBER = '919355630119';
  const $ = (s, r=document) => r.querySelector(s);
  const $$ = (s, r=document) => Array.from(r.querySelectorAll(s));
  const money = n => new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}).format(Number(n)||0);
  const readCart = () => { try { const v=JSON.parse(localStorage.getItem(CART_KEY)||'[]'); return Array.isArray(v)?v:[]; } catch (_) { return []; } };
  const writeCart = items => { try { localStorage.setItem(CART_KEY,JSON.stringify(items)); return true; } catch (_) { toast('Bag could not be saved. Please allow browser storage.'); return false; } };
  const totalQty = items => items.reduce((n,i)=>n+(Number(i.qty)||0),0);
  function toast(message){let el=$('#commerceToast');if(!el){el=document.createElement('div');el.id='commerceToast';el.className='commerce-toast';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.append(el);}el.textContent=message;el.classList.add('show');window.setTimeout(()=>el.classList.remove('show'),2800);}
  function updateBadges(){const n=totalQty(readCart());$$('[data-cart-count]').forEach(el=>{el.textContent=String(n);el.hidden=n===0;});}
  function getSize(root,group){return $(`[data-size-group="${group}"] [data-size-value][aria-pressed="true"]`,root)?.dataset.sizeValue||'';}
  function readProduct(){
    const root=$('[data-product-page]');if(!root)return null;
    const groups=$$('[data-size-group]',root);let upper='',lower='',size='';
    if(groups.length){upper=getSize(root,'upper');lower=getSize(root,'lower');if(!upper||!lower){toast('Please select both garment sizes.');$('#sizeError',root)?.classList.add('visible');return null;}size=`Upper: ${upper} / Lower: ${lower}`;}
    else {size=$('[data-size-option][aria-pressed="true"]',root)?.dataset.sizeOption||'';if(!size){toast('Please select a size before continuing.');$('#sizeError',root)?.classList.add('visible');return null;}}
    $('#sizeError',root)?.classList.remove('visible');
    const qty=Math.max(1,Math.min(10,parseInt($('#productQuantity',root)?.value||'1',10)||1));
    return {id:root.dataset.productId,sku:root.dataset.sku,name:root.dataset.productName,price:Number(root.dataset.price)||0,image:root.dataset.image,href:root.dataset.productHref,collection:root.dataset.collection||'',collectionHref:root.dataset.collectionHref||'',size,upperSize:upper||size,lowerSize:lower||'',customNotes:($('#customMeasurements',root)?.value||'').trim(),qty};
  }
  function addToBag(item){const items=readCart();const found=items.find(x=>x.id===item.id&&x.size===item.size&&(x.customNotes||'')===(item.customNotes||''));if(found)found.qty=Math.min(10,(Number(found.qty)||0)+item.qty);else items.push(item);if(!writeCart(items))return;updateBadges();toast(`${item.name} added to your bag.`);}
  function whatsapp(item){const msg=`Hello Omika, I would like to place an order:\n\nProduct: ${item.name}\nSKU: ${item.sku}\nQuantity: ${item.qty}\nSize: ${item.size}\n${item.customNotes?`Custom measurements/notes: ${item.customNotes}\n`:''}Price: ${money(item.price)} each\nIndicative total: ${money(item.price*item.qty)}\n\nPlease confirm availability, delivery details, timeline and payment arrangements. Thank you.`;const url=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;window.open(url,'_blank','noopener');}
  // Keep the size-chart control alongside the size choices, right-aligned and centered.
  $$('[data-open-size-chart]').forEach(btn=>{const row=btn.closest('.option-label');const choices=row?.nextElementSibling;if(choices?.classList.contains('size-options'))choices.appendChild(btn);});
  $$('[data-size-option]').forEach(btn=>btn.addEventListener('click',()=>{const root=btn.closest('[data-product-page]');$$('[data-size-option]',root).forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));$('#selectedSize',root)&&( $('#selectedSize',root).textContent=btn.dataset.sizeOption );$('#sizeError',root)?.classList.remove('visible');}));
  $$('[data-size-group] [data-size-value]').forEach(btn=>btn.addEventListener('click',()=>{const group=btn.closest('[data-size-group]');$$('[data-size-value]',group).forEach(b=>b.setAttribute('aria-pressed',String(b===btn)));$('#sizeError',btn.closest('[data-product-page]'))?.classList.remove('visible');}));
  $$('[data-add-to-bag]').forEach(btn=>btn.addEventListener('click',()=>{const item=readProduct();if(item)addToBag(item);}));
  $$('[data-buy-now]').forEach(btn=>btn.addEventListener('click',()=>{const item=readProduct();if(item)whatsapp(item);}));
  $('#qtyMinus')?.addEventListener('click',()=>{const q=$('#productQuantity');if(q)q.value=String(Math.max(1,(parseInt(q.value||'1',10)||1)-1));});
  $('#qtyPlus')?.addEventListener('click',()=>{const q=$('#productQuantity');if(q)q.value=String(Math.min(10,(parseInt(q.value||'1',10)||1)+1));});
  $$('[data-open-size-chart]').forEach(btn=>btn.addEventListener('click',()=>{const modal=$('#sizeChartModal')||$('[data-size-chart-modal]');if(modal){modal.hidden=false;modal.classList.add('open');modal.querySelector('[data-close-size-chart]')?.focus();document.body.classList.add('size-chart-open');}}));
  $$('[data-close-size-chart]').forEach(btn=>btn.addEventListener('click',()=>{const modal=btn.closest('#sizeChartModal,[data-size-chart-modal]');if(modal){modal.hidden=true;modal.classList.remove('open');document.body.classList.remove('size-chart-open');}}));
  $('#sizeChartModal')?.addEventListener('click',e=>{if(e.target.id==='sizeChartModal'){e.currentTarget.hidden=true;e.currentTarget.classList.remove('open');document.body.classList.remove('size-chart-open');}});
  document.addEventListener('click',event=>{if(event.target.closest('#commerceMobileMenu a')){document.getElementById('commerceMobileMenu')?.classList.remove('open');document.getElementById('commerceMenuToggle')?.setAttribute('aria-expanded','false');}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){$$('#sizeChartModal,[data-size-chart-modal]').forEach(m=>{m.hidden=true;m.classList.remove('open');});document.body.classList.remove('size-chart-open');}});
  $('#commerceMenuToggle')?.addEventListener('click',()=>{const menu=$('#commerceMobileMenu');if(!menu)return;const open=menu.classList.toggle('open');$('#commerceMenuToggle').setAttribute('aria-expanded',String(open));});
  $('#checkDelivery')?.addEventListener('click',()=>{const v=($('#deliveryPincode')?.value||'').trim(),n=$('#deliveryNote');if(n)n.textContent=/^\d{6}$/.test(v)?`Demo only: delivery to ${v} will be confirmed by Omika.`:'Enter a valid 6-digit Indian PIN code.';});
  updateBadges();
})();
