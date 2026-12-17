
(() => {
  'use strict';
  const CART_KEY = 'omikaCartV2';
  const WHATSAPP_NUMBER = '919355630119';
  const $ = (selector, root=document) => root.querySelector(selector);
  const $$ = (selector, root=document) => Array.from(root.querySelectorAll(selector));
  const money = value => new Intl.NumberFormat('en-IN', {style:'currency', currency:'INR', maximumFractionDigits:0}).format(Number(value)||0);
  const readCart = () => { try { const value = JSON.parse(localStorage.getItem(CART_KEY) || '[]'); return Array.isArray(value) ? value : []; } catch (_) { return []; } };
  const writeCart = items => { try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (_) {} };
  const totalQty = items => items.reduce((sum, item) => sum + (Number(item.qty)||0), 0);
  let toastTimer;
  function toast(message) {
    let node = $('#commerceToast');
    if (!node) { node=document.createElement('div'); node.id='commerceToast'; node.className='commerce-toast'; node.setAttribute('role','status'); node.setAttribute('aria-live','polite'); document.body.append(node); }
    node.textContent=message; node.classList.add('show'); clearTimeout(toastTimer); toastTimer=setTimeout(()=>node.classList.remove('show'),3000);
  }
  function updateBadges() {
    const count=totalQty(readCart());
    $$('[data-cart-count]').forEach(node=>{node.textContent=String(count);node.hidden=count===0;});
  }
  function selectedSize(root, group) {
    const button=$(`[data-size-group="${group}"] [data-size-value][aria-pressed="true"]`, root);
    return button ? button.dataset.sizeValue : '';
  }
  function updateCustomNotes(root) {
    const upper=selectedSize(root,'upper'), lower=selectedSize(root,'lower');
    const notes=$('#customSizeNotes',root);
    if(notes) notes.hidden = upper!=='Custom' && lower!=='Custom';
  }
  function readCurrentProduct() {
    const root=$('[data-product-page]');
    if(!root) return null;
    const upper=selectedSize(root,'upper'), lower=selectedSize(root,'lower');
    const error=$('#sizeError');
    if(!upper || !lower) {
      if(error){error.textContent='Please select an upper garment size and a lower garment size.';error.classList.add('visible');}
      const missing=!upper?'upper':'lower';
      $(`[data-size-group="${missing}"]`,root)?.scrollIntoView({behavior:'smooth',block:'center'});
      toast('Please select both garment sizes before continuing.');
      return null;
    }
    if(error) error.classList.remove('visible');
    return {
      id:root.dataset.productId, sku:root.dataset.sku, name:root.dataset.productName,
      price:Number(root.dataset.price)||0, image:root.dataset.image, href:root.dataset.productHref,
      collection:root.dataset.collection||'Adah', collectionHref:root.dataset.collectionHref,
      upperSize:upper, lowerSize:lower,
      customNotes:($('#customMeasurements',root)?.value||'').trim(),
      qty:Math.max(1,Math.min(10,parseInt($('#productQuantity',root)?.value||'1',10)||1))
    };
  }
  function whatsappMessage(items) {
    const subtotal=items.reduce((sum,item)=>sum+(Number(item.price)||0)*(Number(item.qty)||1),0);
    let message='Hello Omika, I would like to enquire about placing the following order:\\n\\n';
    items.forEach((item,index)=>{
      message += `${index+1}. ${item.name}\\nSKU: ${item.sku}\\nQuantity: ${item.qty}\\nUpper garment size: ${item.upperSize||'To be confirmed'}\\nLower garment size: ${item.lowerSize||'To be confirmed'}\\n`;
      if(item.customNotes) message += `Custom size / measurement notes: ${item.customNotes}\\n`;
      message += `Unit price: ${money(item.price)}\\n\\n`;
    });
    message += `Indicative subtotal: ${money(subtotal)}\\n\\nPlease confirm availability, delivery details, timeline and payment arrangements. Thank you.`;
    return message;
  }
  function openWhatsApp(items) {
    if(!items.length){toast('Your bag is empty.');return;}
    const url=`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage(items))}`;
    window.location.href=url;
  }
  function addToCart(item) {
    const items=readCart();
    const existing=items.find(entry=>entry.id===item.id && entry.upperSize===item.upperSize && entry.lowerSize===item.lowerSize && (entry.customNotes||'')===(item.customNotes||''));
    if(existing) existing.qty=Math.min(10,(Number(existing.qty)||0)+item.qty);
    else items.push(item);
    writeCart(items); updateBadges(); toast(`${item.name} has been added to your bag.`);
  }
  $$('[data-size-group] [data-size-value]').forEach(button=>{
    button.addEventListener('click',()=>{
      const group=button.closest('[data-size-group]');
      $$('[data-size-value]',group).forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
      const root=button.closest('[data-product-page]');
      if(root){$('#sizeError',root)?.classList.remove('visible');updateCustomNotes(root);}
    });
  });
  $$('[data-add-to-bag]').forEach(button=>button.addEventListener('click',()=>{
    const item=readCurrentProduct(); if(item) addToCart(item);
  }));
  $$('[data-buy-now]').forEach(button=>button.addEventListener('click',()=>{
    const item=readCurrentProduct(); if(item) openWhatsApp([item]);
  }));
  $('#qtyMinus')?.addEventListener('click',()=>{const field=$('#productQuantity');if(field)field.value=String(Math.max(1,(parseInt(field.value||'1',10)||1)-1));});
  $('#qtyPlus')?.addEventListener('click',()=>{const field=$('#productQuantity');if(field)field.value=String(Math.min(10,(parseInt(field.value||'1',10)||1)+1));});
  $('#commerceMenuToggle')?.addEventListener('click',()=>{
    const menu=$('#commerceMobileMenu'); if(!menu)return;
    const button=$('#commerceMenuToggle');
    const open=menu.classList.toggle('open');
    button.setAttribute('aria-expanded',String(open));
    button.setAttribute('aria-label',open?'Close menu':'Open menu');
  });
  $$('#commerceMobileMenu a').forEach(link=>link.addEventListener('click',()=>{
    $('#commerceMobileMenu')?.classList.remove('open');
    $('#commerceMenuToggle')?.setAttribute('aria-expanded','false');
    $('#commerceMenuToggle')?.setAttribute('aria-label','Open menu');
  }));
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape'){
      $('#commerceMobileMenu')?.classList.remove('open');
      $('#commerceMenuToggle')?.setAttribute('aria-expanded','false');
      $('#commerceMenuToggle')?.setAttribute('aria-label','Open menu');
      $$('[data-size-chart-modal]').forEach(modal=>modal.hidden=true);
      document.body.classList.remove('size-chart-open');
    }
  });

  // Separate upper- and lower-garment size charts.
  function closeSizeChart(modal){
    if(modal)modal.hidden=true;
    if(!$$('[data-size-chart-modal]:not([hidden])').length)document.body.classList.remove('size-chart-open');
  }
  $$('[data-open-size-chart]').forEach(button=>button.addEventListener('click',()=>{
    const modal=$(`[data-size-chart-modal="${button.dataset.openSizeChart}"]`);
    if(!modal)return;
    $$('[data-size-chart-modal]').forEach(other=>other.hidden=true);
    modal.hidden=false;
    document.body.classList.add('size-chart-open');
    modal.querySelector('[data-close-size-chart]')?.focus();
  }));
  $$('[data-close-size-chart]').forEach(button=>button.addEventListener('click',()=>closeSizeChart(button.closest('[data-size-chart-modal]'))));
  $$('[data-size-chart-modal]').forEach(modal=>modal.addEventListener('click',event=>{
    if(event.target===modal)closeSizeChart(modal);
  }));

  // Homepage-style back-to-top control on the Adah listing.
  const backToTop=$('#backToTop');
  function updateBackToTop(){backToTop?.classList.toggle('visible',window.scrollY>500);}
  if(backToTop){
    window.addEventListener('scroll',updateBackToTop,{passive:true});
    updateBackToTop();
    backToTop.addEventListener('click',()=>{
      const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});
    });
  }

  // Newsletter visual feedback; connect the form to an email platform to activate subscriptions.
  const newsletterForm=$('#omikaEmailSignup'), newsletterNote=$('#newsletterNote');
  newsletterForm?.addEventListener('submit',event=>{
    event.preventDefault();
    if(!newsletterForm.reportValidity())return;
    if(newsletterNote){
      newsletterNote.textContent='Thank you. Connect this form to Omika’s email marketing platform to activate subscriptions.';
      newsletterNote.classList.add('visible');
    }
  });

  // Collection search, type filters and price sorting.
  const inventory=$('#inventoryGrid');
  let activeFilter='all';
  function filterInventory(){
    if(!inventory)return;
    const query=($('#inventorySearch')?.value||'').trim().toLowerCase();
    const sort=$('#inventorySort')?.value||'featured';
    let cards=$$('.product-card',inventory);
    cards.forEach(card=>{
      const haystack=[card.dataset.name,card.dataset.category,card.dataset.sku,card.dataset.colour].join(' ').toLowerCase();
      const categoryOk=activeFilter==='all'||card.dataset.category===activeFilter;
      card.hidden=!(categoryOk&&haystack.includes(query));
      card.classList.remove('is-lone-last-card');
    });
    cards.sort((a,b)=>{
      if(sort==='price-low')return Number(a.dataset.price)-Number(b.dataset.price);
      if(sort==='price-high')return Number(b.dataset.price)-Number(a.dataset.price);
      return Number(a.dataset.order)-Number(b.dataset.order);
    }).forEach(card=>inventory.append(card));
    const visibleCards=cards.filter(card=>!card.hidden);
    const visible=visibleCards.length;
    const compactViewport=window.matchMedia('(max-width: 900px)').matches;
    const fourColumnDesktop=document.body.classList.contains('adah-four-column-page') && window.innerWidth>1100;
    const columns=compactViewport?2:(fourColumnDesktop?4:3);
    if(visible===1 || (visible>1 && visible%columns===1)){
      visibleCards[visible-1].classList.add('is-lone-last-card');
    }
    inventory.classList.toggle('has-single-result',visible===1);
    const count=$('#inventoryVisibleCount'); if(count)count.textContent=String(visible);
    const empty=$('#inventoryEmpty'); if(empty)empty.hidden=visible!==0;
  }
  $$('[data-inventory-filter]').forEach(button=>button.addEventListener('click',()=>{
    activeFilter=button.dataset.inventoryFilter;
    $$('[data-inventory-filter]').forEach(other=>other.setAttribute('aria-pressed',String(other===button)));
    filterInventory();
  }));
  $('#inventorySearch')?.addEventListener('input',filterInventory);
  $('#inventorySort')?.addEventListener('change',filterInventory);
  window.addEventListener('resize',filterInventory,{passive:true});

  // Cart rendering and quantity controls.
  function renderCart(){
    const list=$('#cartItems'); if(!list)return;
    const items=readCart(); list.replaceChildren();
    const empty=$('#cartEmpty'), layout=$('#cartLayout');
    if(!items.length){if(empty)empty.hidden=false;if(layout)layout.hidden=true;updateBadges();return;}
    if(empty)empty.hidden=true;if(layout)layout.hidden=false;
    items.forEach((item,index)=>{
      const line=document.createElement('article');line.className='cart-line';

      const image=document.createElement('img');
      const savedImage=String(item.image||'').trim();
       // Normalize legacy Adah folder casing (hosting is case-sensitive) and resolve
       // relative product image paths consistently from the cart page.
       const cartImage=savedImage
         .replace(/\\\\/g,'/')
         .replace(/(^|\\/)Adah(?=\\/)/g,'$1adah')
         .replace(/(^|\\/)Rasika(?=\\/)/g,'$1rasika');
       image.src=cartImage;image.alt=item.name||'Omika product';image.loading='lazy';
      image.addEventListener('error',()=>image.remove(),{once:true});

      const info=document.createElement('div');
      const title=document.createElement('a');
      title.className='cart-line-title';title.href=item.href||'../adah/index.html';
      title.textContent=item.name||'Omika piece';

      const meta=document.createElement('div');
      meta.className='cart-line-meta';
      meta.textContent=`SKU ${item.sku||'—'} · ${item.collection||'Adah'}`;

      const sizes=document.createElement('div');
      sizes.className='cart-line-sizes';
      [['Upper garment',item.upperSize],['Lower garment',item.lowerSize]].forEach(([label,value])=>{
        const chip=document.createElement('span');chip.className='cart-size-chip';
        const sizeLabel=document.createElement('span');sizeLabel.textContent=label;
        const sizeValue=document.createElement('strong');sizeValue.textContent=value||'Not selected';
        chip.append(sizeLabel,sizeValue);sizes.append(chip);
      });

      let note=null;
      if(item.customNotes){
        note=document.createElement('div');note.className='cart-line-custom-note';
        note.textContent=`Custom notes: ${item.customNotes}`;
      }

      const controls=document.createElement('div');controls.className='cart-line-controls';
      const minus=document.createElement('button');minus.type='button';minus.textContent='−';
      minus.setAttribute('aria-label',`Decrease quantity of ${item.name}`);
      minus.addEventListener('click',()=>changeQuantity(index,-1));

      const quantityLabel=document.createElement('span');
      quantityLabel.className='cart-qty-label';quantityLabel.textContent='Qty';

      const quantity=document.createElement('strong');
      quantity.className='cart-quantity-value';quantity.textContent=String(item.qty||1);

      const plus=document.createElement('button');plus.type='button';plus.textContent='+';
      plus.setAttribute('aria-label',`Increase quantity of ${item.name}`);
      plus.addEventListener('click',()=>changeQuantity(index,1));

      const remove=document.createElement('button');remove.type='button';
      remove.className='remove-line';remove.textContent='Remove';
      remove.addEventListener('click',()=>removeItem(index));

      controls.append(minus,quantityLabel,quantity,plus,remove);
      info.append(title,meta,sizes);
      if(note)info.append(note);
      info.append(controls);

      const price=document.createElement('div');
      price.className='cart-line-price';
      price.textContent=money((Number(item.price)||0)*(Number(item.qty)||1));

      line.append(image,info,price);list.append(line);
    });
    const subtotal=items.reduce((sum,item)=>sum+(Number(item.price)||0)*(Number(item.qty)||1),0);
    if($('#cartSubtotal'))$('#cartSubtotal').textContent=money(subtotal);
    if($('#cartTotal'))$('#cartTotal').textContent=money(subtotal);
    if($('#cartItemCount'))$('#cartItemCount').textContent=String(totalQty(items));
    updateBadges();
  }
  function changeQuantity(index,delta){const items=readCart();if(!items[index])return;items[index].qty=Math.max(1,Math.min(10,(Number(items[index].qty)||1)+delta));writeCart(items);renderCart();}
  function removeItem(index){const items=readCart();items.splice(index,1);writeCart(items);renderCart();toast('Piece removed from your bag.');}
  $$('[data-whatsapp-cart]').forEach(button=>button.addEventListener('click',()=>openWhatsApp(readCart())));
  renderCart(); updateBadges(); filterInventory();
})();
