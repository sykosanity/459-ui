/* 459 FOV editor: shared by the browser preview and Lua-driven DUI. */
(function () {
  'use strict';
  const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, Number(x)));
  function hsvToHex(h, s, v) {
    h = ((h % 360) + 360) % 360; s = clamp(s, 0, 100) / 100; v = clamp(v, 0, 100) / 100;
    const c = v * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = v - c;
    const rgb = h < 60 ? [c,x,0] : h < 120 ? [x,c,0] : h < 180 ? [0,c,x] : h < 240 ? [0,x,c] : h < 300 ? [x,0,c] : [c,0,x];
    return '#' + rgb.map(n => Math.round((n + m) * 255).toString(16).padStart(2, '0')).join('');
  }
  function hexToHsv(hex) {
    if (!/^#[\da-f]{6}$/i.test(hex)) hex = '#c58aff';
    const [r,g,b] = [1,3,5].map(i => parseInt(hex.slice(i,i+2),16)/255);
    const hi = Math.max(r,g,b), d = hi-Math.min(r,g,b);
    let h = d === 0 ? 0 : hi === r ? ((g-b)/d)%6 : hi === g ? (b-r)/d+2 : (r-g)/d+4;
    return { h: (h*60+360)%360, s: hi === 0 ? 0 : d/hi*100, v: hi*100 };
  }
  function sliderPercent(row) {
    const min = Number(row.min ?? 0), max = Number(row.max ?? 23);
    const value = Number(row.numericValue ?? row.placeholder ?? min);
    return max > min ? clamp((value-min)/(max-min)*100,0,100) : 0;
  }
  function fovDiameter(radius, unit, height) {
    const size=Number(radius), r=Number.isFinite(size)?Math.max(1,size):(unit==='px'?150:15);
    return unit==='px'?r*2:Math.min(45,r)*height/50;
  }
  function radiusSliderMax(value, previous=500) {
    return Math.max(500,Number(previous)||500,Math.ceil(Math.max(1,Number(value)||1)/500)*500);
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { hsvToHex, hexToHsv, sliderPercent, fovDiameter, radiusSliderMax };
  if (typeof document === 'undefined' || window.__m459FovPicker) return;
  window.__m459FovPicker = true;

  const css = document.createElement('style');
  css.textContent = `
    .m459-fov-swatch{display:inline-block;width:21px;height:13px;margin-right:7px;border:1px solid #ffffff70;border-radius:3px;vertical-align:middle;box-shadow:0 0 0 1px #08080c}
    .m459-fov-choice{display:flex;align-items:center;gap:0;font:10px ui-monospace,monospace;cursor:pointer}
    #m459-fov-picker{position:fixed;width:210px;padding:11px;z-index:10020;border:1px solid #665274;border-radius:6px;background:#15131b;box-shadow:0 9px 28px #0009;color:#f4eef8;font:11px Arial,sans-serif;user-select:none}
    #m459-fov-picker[hidden]{display:none!important}
    .fov-picker-title{display:flex;justify-content:space-between;align-items:center;margin:0 0 9px;font-weight:700;letter-spacing:.4px}
    .fov-picker-close{padding:1px 4px;border:0;background:none;color:#d2c6dc;cursor:pointer;font-size:17px;line-height:1}
    .fov-sv{height:157px;position:relative;touch-action:none;cursor:crosshair;border:1px solid #ffffff2b;background:linear-gradient(to top,#000,transparent),linear-gradient(to right,#fff,transparent),var(--hue)}
    .fov-sv-dot{position:absolute;width:8px;height:8px;border:1px solid white;border-radius:50%;box-shadow:0 0 0 1px #0009;transform:translate(-50%,-50%);pointer-events:none}
    .fov-hue{height:12px;position:relative;margin-top:9px;touch-action:none;cursor:crosshair;border:1px solid #ffffff40;background:linear-gradient(to right,#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00)}
    .fov-hue-dot{position:absolute;top:-3px;bottom:-3px;width:4px;border:1px solid white;box-shadow:0 0 0 1px #0007;transform:translateX(-50%);pointer-events:none}
    .fov-hex-row{display:flex;gap:7px;margin:10px 0 8px;align-items:center}.fov-preview{width:27px;height:22px;border-radius:3px;border:1px solid #ffffff50}
    .fov-hex{width:0;flex:1;padding:5px 7px;border:1px solid #504555;border-radius:3px;background:#0e0d12;color:#efe8f7;font:11px ui-monospace,monospace;user-select:text}
    .fov-channel-row{display:flex;gap:4px}.fov-channel{flex:1;border:1px solid #403649;border-radius:3px;padding:5px 1px;color:#c4b7ce;background:#201b27;font:10px Arial;cursor:pointer}
    .fov-channel.active{border-color:#b77aea;background:#382347;color:#fff}.fov-picker-help{margin-top:9px;color:#a99ab7;font-size:9px;line-height:1.6;text-align:center}
    #m459-fov-ring{position:fixed;left:50%;top:50%;border:1px solid var(--fov-color,#c58aff);border-radius:50%;transform:translate(-50%,-50%);pointer-events:none;z-index:5;box-sizing:border-box}
    .m459-px-unit{margin-left:5px;font-size:10px;color:#b5a8c2}.m459-fov-pixels input{max-width:110px;text-align:right}
    #menu-items .m459-fov-pixels input[type=number]{order:2;width:52px;max-width:52px;min-width:40px;flex:0 0 52px;padding:3px 5px}
    #menu-items .m459-fov-pixels .m459-px-unit{order:3;flex:none}
    #menu-items .m459-fov-pixels .m459-fov-range{order:1;appearance:none;-webkit-appearance:none;flex:0 1 110px;width:110px;min-width:70px;max-width:110px;height:18px;min-height:18px;margin:0 9px 0 5px;padding:0;border:0;border-radius:0;outline:none;cursor:ew-resize;touch-action:none;background:linear-gradient(to right,var(--ui-main,#a65aff) 0 var(--fill),#38313f var(--fill) 100%) center/100% 3px no-repeat}
    #menu-items .m459-fov-pixels .m459-fov-range::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:4px;height:13px;border:0;border-radius:1px;background:var(--ui-main,#a65aff);box-shadow:0 0 3px #0007;cursor:ew-resize}
    #menu-items .m459-fov-pixels .m459-fov-range::-moz-range-thumb{width:4px;height:13px;border:0;border-radius:1px;background:var(--ui-main,#a65aff)}
    #menu-items .m459-fov-pixels .m459-fov-range:focus-visible{outline:1px solid #d6b9ed;outline-offset:3px}
    #m459-picker-cursor{position:fixed;z-index:2147483647;width:9px;height:13px;background:#fff;clip-path:polygon(0 0,0 85%,30% 66%,53% 100%,69% 91%,47% 60%,83% 59%);filter:drop-shadow(1px 1px 1px #000);pointer-events:none}
    #m459-picker-cursor[hidden]{display:none!important}
  `;
  document.head.append(css);
  const panel = document.createElement('section');
  panel.id = 'm459-fov-picker'; panel.hidden = true;
  panel.setAttribute('role','dialog'); panel.setAttribute('aria-label','FOV color picker');
  panel.innerHTML = '<div class="fov-picker-title">FOV COLOR<button class="fov-picker-close" aria-label="Close color picker">×</button></div>' +
    '<div class="fov-sv" role="slider" tabindex="0" aria-label="Saturation and brightness"><span class="fov-sv-dot"></span></div>' +
    '<div class="fov-hue" role="slider" tabindex="0" aria-label="Hue" aria-valuemin="0" aria-valuemax="359"><span class="fov-hue-dot"></span></div>' +
    '<div class="fov-hex-row"><span class="fov-preview"></span><input class="fov-hex" aria-label="Hex color" maxlength="7" spellcheck="false"></div>' +
    '<div class="fov-channel-row"><button class="fov-channel" data-channel="1">Hue</button><button class="fov-channel" data-channel="2">Sat</button><button class="fov-channel" data-channel="3">Value</button></div>' +
    '<div class="fov-picker-help">Drag the shade square or rainbow strip<br>Tab / arrows adjust · Enter / Esc close</div>';
  document.body.append(panel);
  const sv = panel.querySelector('.fov-sv'), hue = panel.querySelector('.fov-hue'), hexInput = panel.querySelector('.fov-hex');
  let picker = {open:false,channel:1,...hexToHsv('#c58aff'),hex:'#c58aff'};
  let anchor, frame = 0, incoming = false, lastLocalEdit = 0;
  const host = () => window.M459Nexus;
  const inGame = () => host()?.state?.mode === 'ingame';
  const safeHex = hex => /^#[\da-f]{6}$/i.test(hex) ? hex.toLowerCase() : '#c58aff';
  const colorStorageKey='459.fovColor.v1';
  let chosenColor=null;
  try {const saved=localStorage.getItem(colorStorageKey);if(/^#[\da-f]{6}$/i.test(saved))chosenColor=saved.toLowerCase();} catch (_error) {}
  if(chosenColor)picker={...picker,...hexToHsv(chosenColor),hex:chosenColor};
  function rememberColor() {
    chosenColor=hsvToHex(picker.h,picker.s,picker.v);
    try {localStorage.setItem(colorStorageKey,chosenColor);} catch (_error) {}
  }
  function flushColor() {
    if(frame){cancelAnimationFrame(frame);frame=0;}
    rememberColor();
    call('fovColor',{h:picker.h,s:picker.s,v:picker.v});
  }
  function call(action,data) {
    if (!inGame()) return;
    if (typeof window.M459Call === 'function') window.M459Call(action,data).catch(()=>{});
    else window.parent.postMessage({type:'nuiCallback',action,data},'*');
  }
  function colorRow() {
    return [...document.querySelectorAll('#menu-items .menu-item')].find(e => e.querySelector('.item-name')?.textContent.trim() === 'FOV Color');
  }
  function position() {
    const row = colorRow() || anchor, rect = row?.getBoundingClientRect();
    const w = panel.offsetWidth || 210, h = panel.offsetHeight || 303;
    const right = rect ? rect.right+9 : 340, left = rect ? rect.left-w-9 : 10;
    panel.style.left = Math.max(8,Math.min(innerWidth-w-8,right+w+8 <= innerWidth ? right : left))+'px';
    panel.style.top = Math.max(8,Math.min(innerHeight-h-8,rect?.top ?? 150))+'px';
  }
  function paint() {
    picker.hex = hsvToHex(picker.h,picker.s,picker.v);
    sv.style.setProperty('--hue',hsvToHex(picker.h,100,100));
    sv.querySelector('span').style.left = picker.s+'%';
    sv.querySelector('span').style.top = (100-picker.v)+'%';
    hue.querySelector('span').style.left = picker.h/360*100+'%';
    hue.setAttribute('aria-valuenow',String(Math.round(picker.h)));
    sv.setAttribute('aria-valuetext',`${Math.round(picker.s)}% saturation, ${Math.round(picker.v)}% brightness`);
    panel.querySelector('.fov-preview').style.background = picker.hex;
    if (document.activeElement !== hexInput) hexInput.value = picker.hex.toUpperCase();
    hexInput.readOnly = inGame();
    panel.querySelectorAll('.fov-channel').forEach(b => {
      const c = Number(b.dataset.channel), value = c === 1 ? picker.h : c === 2 ? picker.s : picker.v;
      b.classList.toggle('active',picker.channel===c);
      b.textContent = ['Hue','Sat','Value'][c-1]+' '+Math.round(value)+(c===1?'°':'%');
    });
    panel.hidden = !picker.open;
    if (!picker.open) {cursor.hidden=true;virtualDown=false;virtualDrag=null;}
    if (picker.open) position();
  }
  function decorate() {
    const row = colorRow();
    if (row) {
      const current = host()?.state?.tabs?.[host().state.tab-1]?.items?.[Number(row.dataset.index)-1];
      const hex = chosenColor || (incoming || picker.open ? picker.hex : safeHex(current?.color || current?.value || picker.hex));
      const right = row.querySelector('.item-right');
      if (right && (!right.querySelector('.m459-fov-swatch') || right.dataset.hex !== hex)) {
        right.classList.add('m459-fov-choice'); right.dataset.hex = hex;
        right.textContent = '';
        const swatch = document.createElement('span'); swatch.className='m459-fov-swatch'; swatch.style.background=hex;
        right.append(swatch,document.createTextNode(hex.toUpperCase()));
      }
    }
    const rows = host()?.state?.tabs?.[host().state.tab-1]?.items || [];
    for (const element of document.querySelectorAll('#menu-items .menu-item[data-type="input"]')) {
      const row=rows[Number(element.dataset.index)-1];
      if (row?.fovPixels || (row?.label==='FOV Size' && row?.unit==='px')) {
        element.classList.add('m459-fov-pixels');
        const input=element.querySelector('input:not(.m459-fov-range)');
        if(input){input.type='number';input.min='1';input.step='1';input.inputMode='numeric';input.setAttribute('aria-label','FOV radius in pixels');}
        let range=element.querySelector('.m459-fov-range');
        if(!range){
          range=document.createElement('input');range.type='range';range.className='m459-fov-range';range.min='1';range.step='1';range.max='500';
          range.setAttribute('aria-label','FOV size slider in pixels');
          range.addEventListener('pointerdown',event=>{event.stopPropagation();range.dataset.dragging='true';});
          range.addEventListener('click',event=>event.stopPropagation());
          range.addEventListener('pointerup',()=>setTimeout(()=>{range.dataset.dragging='false';},250));
          range.addEventListener('pointercancel',()=>{range.dataset.dragging='false';});
          element.append(range);
        }
        const value=range.dataset.dragging==='true'?Number(range.value):Math.max(1,Number(input?.value||row.numericValue||row.value)||1);
        range.max=String(radiusSliderMax(value,range.max));
        if(range.dataset.dragging!=='true')range.value=String(value);
        if(range.dataset.dragging==='true' && input)input.value=String(value);
        range.style.setProperty('--fill',sliderPercent({min:1,max:Number(range.max),numericValue:value})+'%');
        range.setAttribute('aria-valuetext',Math.round(value)+' px');
        if(!element.querySelector('.m459-px-unit')){const unit=document.createElement('span');unit.className='m459-px-unit';unit.textContent='px';element.append(unit);}
      }
    }
    for (const element of document.querySelectorAll('#menu-items .menu-item[data-type="slider"]')) {
      const row = rows[Number(element.dataset.index)-1], fill = element.querySelector('.slider-fill');
      if (row && fill) {const width = sliderPercent(row)+'%'; if (fill.style.width!==width) fill.style.width=width;}
    }
  }
  function commit() {
    lastLocalEdit=Date.now();
    rememberColor();paint(); decorate();
    if(lastAim)updateRing({...lastAim,color:picker.hex});
    if (!inGame()) {
      const row=colorRow(), item=host()?.state?.tabs?.[host().state.tab-1]?.items?.[Number(row?.dataset.index)-1];
      if (item) {item.value=picker.hex.toUpperCase();item.color=picker.hex;}
      updateRing({visible:true,radius:lastAim?.radius ?? 150,unit:lastAim?.unit ?? 'px',color:picker.hex});
    }
    if (!frame) frame=requestAnimationFrame(()=>{frame=0;call('fovColor',{h:picker.h,s:picker.s,v:picker.v});});
  }
  function open(row) {
    anchor=row;
    if (inGame()) {call('fovColorPicker',{open:true});return;}
    const hex=chosenColor || safeHex(row?.querySelector('.item-right')?.dataset.hex || picker.hex);
    picker={open:true,channel:1,...hexToHsv(hex),hex};paint();decorate();
  }
  function close() {
    flushColor();
    picker.open=false;panel.hidden=true;cursor.hidden=true;virtualDown=false;virtualDrag=null;
    call('fovColorPicker',{open:false,h:picker.h,s:picker.s,v:picker.v});
    decorate();
  }
  document.addEventListener('click',event=>{
    const row=event.target.closest?.('.menu-item');
    if (row && row === colorRow()) {event.preventDefault();event.stopImmediatePropagation();open(row);}
  },true);
  panel.querySelector('.fov-picker-close').addEventListener('click',close);
  for (const button of panel.querySelectorAll('.fov-channel')) button.addEventListener('click',()=>{picker.channel=Number(button.dataset.channel);paint();call('fovPickerChannel',{channel:picker.channel});});
  // Color drag gain: clicks stay absolute; held movement changes color twice as fast.
  const colorDragSensitivity=2;
  function colorDragPoint(x,y,start){
    return [clamp(start.x+(x-start.x)*colorDragSensitivity,0,1),
      clamp(start.y+(y-start.y)*colorDragSensitivity,0,1)];
  }
  let nativeDragging=false;
  function drag(element,update) {
    let start=null;
    const apply=event=>{const r=element.getBoundingClientRect();
      const x=clamp((event.clientX-r.left)/r.width,0,1),y=clamp((event.clientY-r.top)/r.height,0,1);
      if(event.type==='pointerdown'||!start)start={x,y};
      update(...colorDragPoint(x,y,start));commit();};
    element.addEventListener('pointerdown',event=>{event.preventDefault();nativeDragging=true;element.setPointerCapture(event.pointerId);apply(event);});
    element.addEventListener('pointermove',event=>{if(element.hasPointerCapture(event.pointerId))apply(event);});
    element.addEventListener('lostpointercapture',()=>{nativeDragging=false;});
    element.addEventListener('pointercancel',()=>{nativeDragging=false;});
    element.addEventListener('pointerup',event=>{if(element.hasPointerCapture(event.pointerId)){apply(event);nativeDragging=false;element.releasePointerCapture(event.pointerId);}});
  }
  drag(sv,(x,y)=>{picker.s=x*100;picker.v=(1-y)*100;});
  drag(hue,x=>{picker.h=Math.min(359.999,x*360);});
  hexInput.addEventListener('change',()=>{if(/^#[\da-f]{6}$/i.test(hexInput.value)){Object.assign(picker,hexToHsv(hexInput.value));commit();}else hexInput.value=picker.hex.toUpperCase();});
  document.addEventListener('input',event=>{
    const element=event.target.closest?.('.m459-fov-pixels');if(!element)return;
    const value=Number(event.target.value);if(!Number.isFinite(value)||value<1||!event.target.value.trim())return;
    const row=host()?.state?.tabs?.[host().state.tab-1]?.items?.[Number(element.dataset.index)-1];
    if(row){row.value=String(Math.round(value));row.numericValue=Math.round(value);}
    const number=element.querySelector('input[type=number]'),range=element.querySelector('.m459-fov-range');
    if(number && event.target!==number)number.value=String(Math.round(value));
    if(range){range.max=String(radiusSliderMax(value,range.max));range.value=String(Math.round(value));range.style.setProperty('--fill',sliderPercent({min:1,max:Number(range.max),numericValue:value})+'%');range.setAttribute('aria-valuetext',Math.round(value)+' px');}
    call('fovRadius',{value:Math.round(value)});
    if(lastAim)updateRing({...lastAim,radius:Math.round(value),unit:'px'});
  });
  document.addEventListener('change',event=>{
    if(!event.target.closest?.('.m459-fov-pixels'))return;
    const value=Number(event.target.value);
    if(!Number.isFinite(value)||value<1||!event.target.value.trim()){
      event.target.value='1';event.target.dispatchEvent(new Event('input',{bubbles:true}));
    }
  });
  function adjustKey(key,fast=false) {
    if(['Enter','Escape','Backspace'].includes(key)){close();return;}
    if(['Tab','ArrowUp','ArrowDown'].includes(key)){picker.channel=(picker.channel+(key==='ArrowUp'?1:0))%3+1;paint();return;}
    if(!['ArrowLeft','ArrowRight'].includes(key))return;
    const channel=['h','s','v'][picker.channel-1], step=(fast?5:1)*(key==='ArrowLeft'?-1:1);
    picker[channel]=channel==='h'?(picker.h+step+360)%360:clamp(picker[channel]+step,0,100);commit();
  }
  document.addEventListener('keydown',event=>{
    if(inGame() || !picker.open || event.target===hexInput)return;
    if(!['Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter','Escape','Backspace'].includes(event.key))return;
    event.preventDefault();event.stopImmediatePropagation();
    adjustKey(event.key,event.shiftKey);
  },true);
  const ring = document.getElementById('m459-aim-fov') || document.createElement('div');
  if (!ring.id) {ring.id='m459-fov-ring';ring.hidden=true;document.body.append(ring);}
  let lastAim=null, lastAimAt=0;
  function updateRing(aim) {
    lastAim=aim;lastAimAt=Date.now();ring.hidden=!aim?.visible;
    if(!aim?.visible)return;
    const diameter=fovDiameter(aim.radius,aim.unit,innerHeight);
    const color=chosenColor || safeHex(aim.color);
    ring.style.width=ring.style.height=diameter+'px';ring.style.setProperty('--fov-color',color);ring.style.borderColor=color;
  }
  const cursor=document.createElement('div');cursor.id='m459-picker-cursor';cursor.hidden=true;document.body.append(cursor);
  let virtualDown=false,virtualDrag=null,virtualColorStart=null;
  let sizeDown=false,sizeDragging=false;
  function sizePointer(data) {
    const range=document.querySelector('.m459-fov-range');
    if(!data.slider || !range){sizeDown=false;sizeDragging=false;return;}
    const x=clamp(data.x,0,1)*innerWidth,y=clamp(data.y,0,1)*innerHeight,r=range.getBoundingClientRect();
    if(data.down && !sizeDown && x>=r.left&&x<=r.right&&y>=r.top-5&&y<=r.bottom+5)sizeDragging=true;
    if(data.down && sizeDragging){
      range.dataset.dragging='true';
      range.value=String(Math.round(1+clamp((x-r.left)/r.width,0,1)*(Number(range.max)-1)));
      range.dispatchEvent(new Event('input',{bubbles:true}));
    }
    if(!data.down && sizeDragging){
      range.dispatchEvent(new Event('input',{bubbles:true}));
      sizeDragging=false;setTimeout(()=>{range.dataset.dragging='false';},250);
    }
    sizeDown=data.down===true;
  }
  function virtualPointer(data) {
    const x=clamp(data.x,0,1)*innerWidth,y=clamp(data.y,0,1)*innerHeight;
    cursor.hidden=data.nativeCursor===true || (!picker.open && !data.slider);cursor.style.left=x+'px';cursor.style.top=y+'px';
    if(!picker.open){virtualDown=false;virtualDrag=null;sizePointer(data);return;}
    const inside=element=>{const r=element.getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom;};
    if(data.down && !virtualDown){
      if(inside(sv))virtualDrag='sv';
      else if(inside(hue))virtualDrag='hue';
      else if(inside(panel.querySelector('.fov-picker-close'))){close();return;}
      else{
        const button=[...panel.querySelectorAll('.fov-channel')].find(inside);
        if(button){picker.channel=Number(button.dataset.channel);paint();call('fovPickerChannel',{channel:picker.channel});}
        else if(!inside(panel)){close();return;}
      }
    }
    if(data.down && virtualDrag){
      const element=virtualDrag==='sv'?sv:hue,r=element.getBoundingClientRect();
      const px=clamp((x-r.left)/r.width,0,1),py=clamp((y-r.top)/r.height,0,1);
      if(!virtualDown)virtualColorStart={x:px,y:py};
      const [rx,ry]=colorDragPoint(px,py,virtualColorStart);
      if(virtualDrag==='sv'){picker.s=rx*100;picker.v=(1-ry)*100;}else picker.h=Math.min(359.999,rx*360);
      commit();
    }
    virtualDown=data.down===true;
    if(!virtualDown)virtualDrag=null;
  }
  window.addEventListener('message',event=>{
    let d=event.data;if(typeof d==='string'){try{d=JSON.parse(d);}catch{return;}}
    if(!d || typeof d!=='object')return;
    if(d.action==='m459PickerPointer'){virtualPointer(d);return;}
    if(d.action==='m459ColorKey' && picker.open){
      const key={8:'Backspace',9:'Tab',13:'Enter',27:'Escape',37:'ArrowLeft',38:'ArrowUp',39:'ArrowRight',40:'ArrowDown'}[d.vk];
      if(key)adjustKey(key);
      return;
    }
    if(d.action==='m459ColorConfirm' && picker.open){close();return;}
    if(d.action==='m459State' && d.fovPicker){
      incoming=true;
      // Host keyboard changes are authoritative; local storage is only a default.
      // Ignore delayed color echoes while dragging or awaiting a local edit's reply.
      if(!virtualDown && !nativeDragging && Date.now()-lastLocalEdit>200){
        picker={...picker,...d.fovPicker};
        rememberColor();
      }else picker.open=d.fovPicker.open===true;
      paint();decorate();incoming=false;
    }
    if(d.action==='m459HudMode' && d.menuVisible===false){picker.open=false;panel.hidden=true;cursor.hidden=true;virtualDown=false;virtualDrag=null;sizeDown=false;sizeDragging=false;const range=document.querySelector('.m459-fov-range');if(range)range.dataset.dragging='false';}
    if(d.action==='m459Overlays' && d.aim)updateRing(d.aim);
    if(d.action==='m459Position' && picker.open)requestAnimationFrame(position);
  });
  let decorating=false;
  const list=document.getElementById('menu-items');
  if(list)new MutationObserver(()=>{if(decorating)return;decorating=true;requestAnimationFrame(()=>{decorate();if(picker.open)position();decorating=false;});}).observe(list,{childList:true,subtree:true,characterData:true});
  document.addEventListener('pointerdown',event=>{if(picker.open && !panel.contains(event.target) && !colorRow()?.contains(event.target))close();});
  window.addEventListener('resize',()=>{if(picker.open)position();if(lastAim)updateRing(lastAim);});
  setInterval(()=>{if(inGame() && Date.now()-lastAimAt>2500)ring.hidden=true;},1000);
  paint();decorate();
  window.M459FovPicker={build:50,updateRing,open:()=>open(colorRow()),close,hsvToHex,hexToHsv,sliderPercent,fovDiameter,radiusSliderMax};
})();
