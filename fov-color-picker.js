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
  if (typeof module !== 'undefined' && module.exports) module.exports = { hsvToHex, hexToHsv, sliderPercent };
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
    '<div class="fov-picker-help">Tab / ↑↓ select channel · ←→ adjust<br>Enter / Esc close · colors apply instantly</div>';
  document.body.append(panel);
  const sv = panel.querySelector('.fov-sv'), hue = panel.querySelector('.fov-hue'), hexInput = panel.querySelector('.fov-hex');
  let picker = {open:false,channel:1,...hexToHsv('#c58aff'),hex:'#c58aff'};
  let anchor, frame = 0, incoming = false;
  const host = () => window.M459Nexus;
  const inGame = () => host()?.state?.mode === 'ingame';
  const safeHex = hex => /^#[\da-f]{6}$/i.test(hex) ? hex.toLowerCase() : '#c58aff';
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
    if (picker.open) position();
  }
  function decorate() {
    const row = colorRow();
    if (row) {
      const current = host()?.state?.tabs?.[host().state.tab-1]?.items?.[Number(row.dataset.index)-1];
      const hex = incoming || picker.open ? picker.hex : safeHex(current?.color || current?.value || picker.hex);
      const right = row.querySelector('.item-right');
      if (right && (!right.querySelector('.m459-fov-swatch') || right.dataset.hex !== hex)) {
        right.classList.add('m459-fov-choice'); right.dataset.hex = hex;
        right.textContent = '';
        const swatch = document.createElement('span'); swatch.className='m459-fov-swatch'; swatch.style.background=hex;
        right.append(swatch,document.createTextNode(hex.toUpperCase()));
      }
    }
    const rows = host()?.state?.tabs?.[host().state.tab-1]?.items || [];
    for (const element of document.querySelectorAll('#menu-items .menu-item[data-type="slider"]')) {
      const row = rows[Number(element.dataset.index)-1], fill = element.querySelector('.slider-fill');
      if (row && fill) {const width = sliderPercent(row)+'%'; if (fill.style.width!==width) fill.style.width=width;}
    }
  }
  function commit() {
    paint(); decorate();
    if (!inGame()) {
      const row=colorRow(), item=host()?.state?.tabs?.[host().state.tab-1]?.items?.[Number(row?.dataset.index)-1];
      if (item) {item.value=picker.hex.toUpperCase();item.color=picker.hex;}
      updateRing({visible:true,radius:lastAim?.radius ?? 15,color:picker.hex});
    }
    if (!frame) frame=requestAnimationFrame(()=>{frame=0;call('fovColor',{h:picker.h,s:picker.s,v:picker.v});});
  }
  function open(row) {
    anchor=row;
    if (inGame()) {call('fovColorPicker',{open:true});return;}
    const hex=safeHex(row?.querySelector('.item-right')?.dataset.hex || picker.hex);
    picker={open:true,channel:1,...hexToHsv(hex),hex};paint();decorate();
  }
  function close() {picker.open=false;panel.hidden=true;call('fovColorPicker',{open:false});}
  document.addEventListener('click',event=>{
    const row=event.target.closest?.('.menu-item');
    if (row && row === colorRow()) {event.preventDefault();event.stopImmediatePropagation();open(row);}
  },true);
  panel.querySelector('.fov-picker-close').addEventListener('click',close);
  for (const button of panel.querySelectorAll('.fov-channel')) button.addEventListener('click',()=>{picker.channel=Number(button.dataset.channel);paint();});
  function drag(element,update) {
    const apply=event=>{const r=element.getBoundingClientRect();update(clamp((event.clientX-r.left)/r.width,0,1),clamp((event.clientY-r.top)/r.height,0,1));commit();};
    element.addEventListener('pointerdown',event=>{event.preventDefault();element.setPointerCapture(event.pointerId);apply(event);});
    element.addEventListener('pointermove',event=>{if(element.hasPointerCapture(event.pointerId))apply(event);});
    element.addEventListener('pointerup',event=>{if(element.hasPointerCapture(event.pointerId)){apply(event);element.releasePointerCapture(event.pointerId);}});
  }
  drag(sv,(x,y)=>{picker.s=x*100;picker.v=(1-y)*100;});
  drag(hue,x=>{picker.h=Math.min(359.999,x*360);});
  hexInput.addEventListener('change',()=>{if(/^#[\da-f]{6}$/i.test(hexInput.value)){Object.assign(picker,hexToHsv(hexInput.value));commit();}else hexInput.value=picker.hex.toUpperCase();});
  document.addEventListener('keydown',event=>{
    if(inGame() || !picker.open || event.target===hexInput)return;
    if(!['Tab','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','Enter','Escape','Backspace'].includes(event.key))return;
    event.preventDefault();event.stopImmediatePropagation();
    if(['Enter','Escape','Backspace'].includes(event.key)){close();return;}
    if(['Tab','ArrowUp','ArrowDown'].includes(event.key)){picker.channel=(picker.channel+(event.key==='ArrowUp'?1:0))%3+1;paint();return;}
    const key=['h','s','v'][picker.channel-1], step=(event.shiftKey?5:1)*(event.key==='ArrowLeft'?-1:1);
    picker[key]=key==='h'?(picker.h+step+360)%360:clamp(picker[key]+step,0,100);commit();
  },true);
  const ring = document.getElementById('m459-aim-fov') || document.createElement('div');
  if (!ring.id) {ring.id='m459-fov-ring';ring.hidden=true;document.body.append(ring);}
  let lastAim=null, lastAimAt=0;
  function updateRing(aim) {
    lastAim=aim;lastAimAt=Date.now();ring.hidden=!aim?.visible;
    if(!aim?.visible)return;
    const diameter=innerHeight*clamp(aim.radius ?? 15,1,45)/100*2;
    ring.style.width=ring.style.height=diameter+'px';ring.style.setProperty('--fov-color',safeHex(aim.color));ring.style.borderColor=safeHex(aim.color);
  }
  window.addEventListener('message',event=>{
    let d=event.data;if(typeof d==='string'){try{d=JSON.parse(d);}catch{return;}}
    if(!d || typeof d!=='object')return;
    if(d.action==='m459State' && d.fovPicker){
      incoming=true;picker={...picker,...d.fovPicker};paint();decorate();incoming=false;
    }
    if(d.action==='m459HudMode' && d.menuVisible===false){picker.open=false;panel.hidden=true;}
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
  window.M459FovPicker={open:()=>open(colorRow()),close,hsvToHex,hexToHsv,sliderPercent};
})();
