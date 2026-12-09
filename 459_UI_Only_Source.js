(function(){
  if (window.__M459_DUI_READY === true) return;

document.head.innerHTML = "<meta name=\"viewport\" content=\"width=device-width,initial-scale=1\"><style>:root{--ui-main:#a65aff;--ui-main-r:166;--ui-main-g:90;--ui-main-b:255;--ui-back:#080a11;--ink:#f3f0fa;--sub:#9293a5}\n*{box-sizing:border-box}html,body{width:100%;height:100%;overflow:hidden;margin:0;background:transparent!important;color:var(--ink);font-family:Inter,Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased}button,input{font:inherit}button{cursor:default}\n#menu-root{position:fixed;left:50%;top:50%;width:min(491.7675px,90.6395vw);height:min(710px,92vh);transform:translate(-50%,-50%);background:#080b12;border:1px solid #282634;box-shadow:0 18px 58px #000a,0 0 24px #6f26be24;border-radius:7px;overflow:hidden;display:flex;flex-direction:column;isolation:isolate;user-select:none;will-change:transform}\n#menu-root.hud-only{display:none!important}\n#menu-banner{height:142px;flex:0 0 142px;position:relative;overflow:hidden;background:radial-gradient(ellipse at 70% -40%,#6423ae 0,transparent 53%),radial-gradient(ellipse at 21% 50%,#581693 0,transparent 45%),linear-gradient(125deg,#0b0614 7%,#2e0955 46%,#0a0612 75%,#4e0a8d);border-bottom:1px solid #5b2087;cursor:default}\n#menu-banner:before{content:\"\";inset:-25%;position:absolute;opacity:.49;background:repeating-linear-gradient(115deg,transparent 0 15px,#7e35bc77 17px 23px,#1a082a00 29px 45px),repeating-linear-gradient(20deg,#18071c77 0 7px,transparent 10px 29px);transform:rotate(-9deg);filter:blur(2px)}\n#menu-banner:after{content:\"\";position:absolute;inset:-20px;background:radial-gradient(circle at 5% 10%,#c13cff99 0 2%,transparent 14%),radial-gradient(circle at 80% 63%,#b42eff55 0 8%,transparent 22%),radial-gradient(circle at 38% 112%,#6d00ca83 0 3%,transparent 35%);mix-blend-mode:screen;pointer-events:none}\n.banner-scratch{position:absolute;width:105%;height:5px;top:27%;left:-2%;background:#a840ecaa;transform:rotate(-13deg);filter:blur(3px);box-shadow:5px 16px 7px #8a35d8,220px 45px 8px #6e1cbf,40px 82px 10px #bd67eb;pointer-events:none}\n.banner-copy{position:absolute;left:22px;right:15px;top:36px;z-index:2;font-size:75px;line-height:1;letter-spacing:-6px;font-family:Impact,'Arial Black',Arial,sans-serif;font-weight:900;font-style:italic;text-transform:uppercase;white-space:nowrap;transform:skewX(-9deg) rotate(-3deg);color:#bd62ff;-webkit-text-stroke:1px #4e178a;text-shadow:3px 3px 0 #31044d,5px 5px 0 #170b20,0 0 24px #a120f7}\n.banner-copy em{font-style:inherit;color:#f7ddff;font-size:.48em;vertical-align:middle;letter-spacing:-2px;text-shadow:0 0 10px #5c18b0}\n.banner-badge{position:absolute;right:12px;top:12px;z-index:3;border-radius:8px;background:#0b0b16dc;border:1px solid #9173ab9c;padding:5px 9px;font-weight:900;letter-spacing:2px;font-size:12px;color:#f5eaff}\n.banner-sub{position:absolute;left:17px;bottom:10px;z-index:2;font-size:11px;letter-spacing:3px;font-weight:900;color:#dec5ff;text-shadow:0 0 10px #b166ff}\n#invite-line{height:28px;flex:0 0 28px;padding:6px 11px;background:linear-gradient(#25212a,#17151d);border-bottom:1px solid #484154;font-size:12px;letter-spacing:2px;font-weight:900;color:#f0edf4}\n#menu-tabs{height:42px;flex:0 0 42px;display:flex;overflow-x:auto;overflow-y:hidden;background:#12131b;border-bottom:1px solid #363240;scrollbar-width:none}#menu-tabs::-webkit-scrollbar{display:none}\n.tab-item{flex:1 0 68px;min-width:68px;display:grid;place-items:center;border:0;border-right:1px solid #292737;background:transparent;color:#9f9aaa;line-height:1;font-size:11px;font-weight:700;white-space:nowrap;padding:0 3px;transition:background-color 80ms,color 80ms}\n.tab-item:hover{color:#9f9aaa;background:transparent}.tab-item.active{color:#f9f4ff;background:linear-gradient(0deg,#30203f 0%,#24202e 100%);box-shadow:inset 0 -3px 0 #b778ff}\n#group-tabs{height:43px;flex:0 0 43px;display:flex;background:#0f1018;border-bottom:1px solid #292633;padding:4px 4px 5px;gap:5px}.group-item{min-width:0;flex:1;text-align:center;border-radius:5px 5px 0 0;border:1px solid transparent;background:transparent;color:#878a9d;font-size:12px;font-weight:700;padding:8px 4px;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}.group-item.active{background:#302939;color:#f7f5ff;border:1px solid #50415d;box-shadow:inset 0 -2px 0 #a558fb}.group-item:hover{color:#878a9d}\n#menu-items{min-height:0;flex:1;background:#070a12;overflow:auto;scrollbar-width:thin;scrollbar-color:#7743a2 #0c0e16;padding:7px 3px 7px 3px;overscroll-behavior:contain}#menu-items::-webkit-scrollbar{width:6px}#menu-items::-webkit-scrollbar-thumb{background:#714596;border-radius:5px}\n.menu-item{display:flex;align-items:center;gap:7px;position:relative;width:100%;min-height:38px;height:38px;padding:0 10px 0 10px;border:1px solid transparent;border-radius:5px;color:#f3f0f7;background:#080b13;font-size:13px;font-weight:500;letter-spacing:.03px;transition:background-color 55ms,border-color 55ms;cursor:default}\n.menu-item:hover{background:#080b13}.menu-item.active,.menu-item.keyboard-selected{background:linear-gradient(100deg,#27222f,#1d202a);border:1px solid #484053;box-shadow:inset 3px 0 0 #ae62ff}.menu-item.active:hover{background:#292134}\n.menu-item .chevron{font-size:20px;line-height:1;font-weight:300;color:#a766fb;width:19px;flex:0 0 19px}.menu-item .item-name{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.menu-item .item-right{flex:none;margin-left:auto;color:#9d7bc2;font-size:11px;font-weight:700}.menu-item .pill{border-radius:4px;padding:3px 7px;min-width:39px;text-align:center;background:#292334;color:#9c8eaa;border:1px solid #4b3a56}.menu-item.on .pill{color:#e5caff;background:#3d2754;border-color:#8252ad}.menu-item .slider{display:flex;align-items:center;gap:8px;margin-left:auto}.menu-item .slider-track{width:92px;height:4px;border-radius:3px;background:#2a2433;overflow:hidden}.menu-item .slider-fill{display:block;height:100%;width:0;background:#b06bff}.menu-item .slider-label{color:#efe7ff;font-size:12px;min-width:42px;text-align:right}.menu-item .choice{margin-left:auto;color:#efe7ff;font-size:12px;letter-spacing:.02em}.menu-item input{width:147px;max-width:45%;border-radius:4px;padding:5px 8px;background:#181522;border:1px solid #544368;color:#f9f3ff;outline:0;font-size:11px;font-family:Consolas,monospace;user-select:text}.menu-item input:focus{border-color:#b272ff;box-shadow:0 0 0 1px #6d379c}.menu-item.editing{background:#262135;border-color:#8556b5}.menu-item.home-search input{width:100%;max-width:none}\n.menu-item.preview-row{height:58px;min-height:58px;border-radius:3px;cursor:default;background:#110f1b;border-left:3px solid #a35aff;padding:8px 11px;display:block;white-space:normal;font-size:11px;color:#c5b8dc;line-height:1.55;overflow:hidden}.preview-row strong{display:block;font-size:11px;letter-spacing:.04em;color:#e3d1ff;margin-bottom:3px}.menu-item.note-row{height:42px;min-height:42px;cursor:default;color:#a399aa;font-size:11px;line-height:1.2;white-space:normal;padding:6px 12px;overflow:hidden}.menu-item.preview-row:hover,.menu-item.note-row:hover{background:#110f1b}.empty{padding:35px;text-align:center;color:#868093;font-size:12px}\n#menu-footer{height:33px;flex:0 0 33px;background:#12131b;border-top:1px solid #2e2a35;display:flex;justify-content:space-between;align-items:center;padding:0 12px;font-size:11px;font-weight:800;color:#9694ad}#footer-left{white-space:nowrap}#footer-right{background:#1c1b25;border:1px solid #34303b;border-radius:5px;padding:4px 7px;color:#bc86ff;font-family:Consolas,monospace}\n#virtual-cursor{position:fixed;width:12px;height:12px;border-radius:50%;background:#c9a0ff;box-shadow:0 0 0 2px #52268c,0 0 12px #a65aff;pointer-events:none;z-index:2147483647;display:none;transform:translate(-50%,-50%);will-change:left,top}\n#hud{position:fixed;top:auto;left:25vw;right:auto;bottom:18px;width:210px;max-width:70vw;background:rgba(16,17,20,.96);border:0;color:#f4f2f8;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:400;padding:0;border-radius:6px;box-shadow:0 5px 18px #0003;overflow:hidden;display:none;z-index:999;pointer-events:none}\n#hud .hud-header{display:flex;align-items:center;gap:7px;height:32px;padding:0 8px;border-bottom:2px solid var(--ui-main,#a65aff);color:#f7f5fa;font-size:14px;font-weight:400;letter-spacing:0}\n#hud .hud-icon{display:flex;align-items:center;justify-content:center;width:18px;height:16px;flex:0 0 18px;color:#f7f5fa}\n#hud .hud-icon svg{display:block;width:18px;height:15px}\n#hud .hud-rows{padding:4px 0}\n#hud .hr{display:grid;grid-template-columns:minmax(0,1fr) auto auto;align-items:center;column-gap:6px;min-height:26px;padding:4px 8px;line-height:18px}\n#hud .hud-label{grid-column:1;grid-row:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#f4f2f8}\n#hud .hud-key{grid-column:2;grid-row:1;color:#e7e2ed;white-space:nowrap;text-align:right;font-size:11px;font-variant-numeric:tabular-nums}\n#hud .hud-status{grid-column:3;grid-row:1;min-width:22px;text-align:right;font-size:11px;font-weight:500;white-space:nowrap}\n#hud .hud-status[data-state=\"on\"]{color:#c58aff}\n#hud .hud-status[data-state=\"off\"]{color:#a88cbd}\n#hud .hud-status[hidden]{display:none}\n#toast{position:fixed;left:50%;top:22px;transform:translateX(-50%);z-index:999999;display:flex;flex-direction:column;align-items:center;gap:8px;width:max-content;max-width:min(440px,92vw);pointer-events:none;background:transparent;border:0;padding:0;opacity:1}#toast.show{opacity:1}.m459-note{position:relative;display:flex;gap:12px;align-items:center;min-width:280px;max-width:440px;padding:12px 16px 16px 12px;border-radius:10px;background:#121212;border:1px solid rgba(255,255,255,.08);overflow:hidden;font-family:Arial,Helvetica,sans-serif}.m459-note .mark{width:34px;height:34px;flex:0 0 34px;border-radius:8px;display:grid;place-items:center;font-size:16px;font-weight:700}.m459-note .copy{min-width:0}.m459-note .kicker{font-size:11px;font-weight:800;letter-spacing:1.3px}.m459-note .msg{margin-top:2px;color:#fff;font-size:14px;font-weight:650;line-height:1.25}.m459-note .edge-v{position:absolute;left:0;top:0;width:3px;height:100%;transform:scaleY(0);transform-origin:top center;animation:m459-drop .85s linear forwards}.m459-note .edge-h{position:absolute;left:0;bottom:0;height:3px;width:100%;transform:scaleX(0);transform-origin:left center;animation:m459-extend 2.35s linear .85s forwards}.m459-note.success{border-color:#a855f7}.m459-note.success .mark{background:#2a1844;color:#d8b4fe}.m459-note.success .kicker{color:#c084fc}.m459-note.success .edge-v,.m459-note.success .edge-h{background:#c084fc}.m459-note.error{border-color:#ff3b3b}.m459-note.error .mark{background:#3a1214;color:#ff6b6b}.m459-note.error .kicker{color:#ff5a5a}.m459-note.error .edge-v,.m459-note.error .edge-h{background:#ff3b3b}.m459-note.info{border-color:#3dd68c}.m459-note.info .mark{background:#123224;color:#7dffa8}.m459-note.info .kicker{color:#5ee6a0}.m459-note.info .edge-v,.m459-note.info .edge-h{background:#3dd68c}@keyframes m459-drop{from{transform:scaleY(0)}to{transform:scaleY(1)}}@keyframes m459-extend{from{transform:scaleX(0)}to{transform:scaleX(1)}}\n@media(max-height:630px){#menu-banner{height:110px;flex-basis:110px}.banner-copy{top:22px;font-size:61px}.banner-sub{bottom:4px}}\n\n\n#menu-root,#menu-root *{cursor:default!important}\n.menu-item.active{border-color:#75548d;box-shadow:inset 4px 0 0 #bf77ff,0 0 8px #8a35d81a;background:linear-gradient(90deg,#30243c,#171d29)}\n.menu-item.active .chevron{color:#d3a8ff}\n#menu-footer{gap:6px}\n#footer-left{font-size:9px;letter-spacing:0;color:#afa4bd;font-weight:700;overflow:hidden;text-overflow:ellipsis}\n#footer-right{white-space:nowrap;font-size:11px}\n.menu-item input{pointer-events:none!important}\n.menu-item.editing input{pointer-events:none!important;border-color:#b272ff;background:#21152f}\n#menu-root.hud-only{display:none!important}\n\n/* VERTICAL NEXUS LAYOUT \u2014 always stack main categories down the LEFT. */\n#menu-root{width:min(580px,95vw);height:min(690px,94vh)}\n#menu-banner{height:125px;flex:0 0 125px}\n.banner-copy{top:29px;font-size:67px}\n#menu-workspace{flex:1;display:flex;min-height:0;min-width:0;background:#090a12}\n#menu-tabs{height:auto;min-height:0;width:137px;flex:0 0 137px;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin;scrollbar-color:#643e85 transparent;padding:6px 4px 4px;background:#121018;border-right:1px solid #342640;border-bottom:0;gap:4px}\n#menu-tabs::-webkit-scrollbar{display:none}\n.tab-item{display:flex;flex:0 0 40px;min-width:0;min-height:40px;width:100%;justify-content:flex-start;align-items:center;text-align:left;border:1px solid transparent;border-radius:4px;padding:0 9px;color:#a8a2b7;background:#17141e;font-size:11.5px;letter-spacing:.03em;white-space:normal;line-height:1.18;box-shadow:none;transition:background-color 70ms,color 70ms}\n.tab-item.active{color:#fff;background:linear-gradient(90deg,#42275a,#25202e);border-color:#674785;box-shadow:inset 4px 0 0 #c37bff}\n#menu-content{flex:1;display:flex;flex-direction:column;min-width:0;min-height:0}\n#group-tabs{min-height:40px;height:auto;flex:0 0 40px;gap:3px;padding:4px;background:#0e101a}\n.group-item{min-width:0;flex:1 1 0;padding:5px 2px;font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#menu-items{min-height:0;min-width:0;flex:1;padding:5px 3px}\n.menu-item{height:38px;min-height:38px;padding-left:6px;padding-right:6px;font-size:12.5px;gap:4px}\n.menu-item .chevron{width:15px;flex-basis:15px}\n.menu-item input{min-width:0;width:124px;max-width:48%;font-size:10px;padding:5px 5px}\n.menu-item .pill{min-width:35px;padding:3px 5px}\n#menu-footer{gap:8px}#footer-left{font-size:9px}\n#menu-root,#menu-root *{cursor:default!important}\n@media(max-width:550px){#menu-root{width:min(510px,97vw)}#menu-tabs{width:113px;flex-basis:113px}.tab-item{font-size:10.5px;padding:0 5px}.banner-copy{font-size:59px}.menu-item{font-size:11.5px}.menu-item input{max-width:42%;width:104px}}\n@media(max-height:635px){#menu-banner{height:100px;flex-basis:100px}.banner-copy{top:19px;font-size:56px}.tab-item{min-height:35px;flex-basis:35px}}\n\n/* Browser-only movement visualization. The actual Lua passes WASD to FiveM. */\n#preview-game-hint{position:fixed;bottom:18px;right:20px;padding:9px 13px;background:#1a1526;border:1px solid #54376f;border-radius:6px;font:700 11px Arial,sans-serif;color:#ceb0f0;z-index:1000;letter-spacing:.3px}\n\n/* LINEAR NEXUS DRILL-DOWN: one full-width list; no sidebar, no horizontal tabs. */\n#menu-root{width:min(450px,94vw);height:min(625px,92vh);background:#090b14}\n#menu-banner{height:125px;flex:0 0 125px}\n.banner-copy{top:27px;left:20px;font-size:64px}\n.banner-sub{font-size:10px}\n#menu-workspace{display:flex;flex:1;flex-direction:column;min-width:0;min-height:0;background:#090b14}\n#menu-tabs,#group-tabs,#menu-content{display:none!important}\n#menu-path{height:49px;min-height:49px;padding:10px 14px;border-bottom:1px solid #31283c;background:linear-gradient(90deg,#1b1426,#10121b);display:flex;align-items:center;gap:8px;min-width:0}\n#path-back{font-size:23px;color:#bc7dff;line-height:1;flex:none;width:13px}\n#path-labels{min-width:0;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;display:flex;flex-direction:column;gap:4px}\n#path-title{font-size:12px;color:#eee4ff;font-weight:900;letter-spacing:1.25px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#path-sub{font-size:9px;color:#9389a8;letter-spacing:.7px;text-transform:uppercase;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n#menu-items{min-height:0;flex:1;overflow-y:auto;overflow-x:hidden;padding:8px 5px;background:#080a13}\n.menu-item{min-height:40px;height:40px;font-size:13px;letter-spacing:0;padding:0 12px;gap:7px;background:transparent;border-radius:6px}\n.menu-item .chevron{width:18px;flex:0 0 18px;color:#ae6afb}\n.menu-item.active{background:linear-gradient(95deg,#302239,#191b26);border-color:#5c476c;box-shadow:inset 3px 0 #b66fff}\n.menu-item.active .item-name{font-weight:700;color:#fff}\n.menu-item.preview-row{height:59px;min-height:59px;background:#130d1d;border-left:3px solid #ae71ff}\n.menu-item.note-row{height:auto;min-height:41px}\n.menu-item input{width:154px;max-width:48%;font-size:11px}\n#menu-footer{height:36px;flex:0 0 36px}\n#footer-left{font-size:9px}\n@media(max-height:580px){#menu-root{height:95vh}#menu-banner{height:94px;flex-basis:94px}.banner-copy{top:18px;font-size:49px}}\n@media(max-width:470px){#menu-root{width:96vw}.menu-item{font-size:12px}.menu-item input{max-width:44%}}\n/* Chrome demo only; FiveM movement is controlled in Lua. */\n#preview-game-hint{position:fixed;bottom:18px;right:20px;padding:9px 13px;background:#1a1526;border:1px solid #54376f;border-radius:6px;font:700 11px Arial,sans-serif;color:#ceb0f0;z-index:1000;letter-spacing:.3px}\n\n/* 459 NEXUS \u2014 MAIN LIST + Q/E FEATURE TAB STRIP */\n#menu-root{width:min(445px,95vw);height:min(628px,94vh);border-color:#453252;background:#090a13}\n#menu-banner{height:121px;flex-basis:121px}\n.banner-copy{top:25px;font-size:63px}\n#menu-path{height:43px;min-height:43px;background:#17121e;justify-content:center;text-align:center;padding:7px 12px}\n#path-back{display:none}\n#path-title{font-size:13px;color:#e5c7ff}\n#path-sub{font-size:9px;color:#9485a6}\n#sub-tabs{display:none;flex:0 0 39px;min-height:39px;width:100%;align-items:stretch;background:#16141f;border-bottom:1px solid #43334f;overflow:hidden;gap:2px;padding:3px 4px}\n#sub-tabs.visible{display:flex}\n.subtab{display:flex;flex:1 1 0;align-items:center;justify-content:center;min-width:0;padding:3px 4px;border-radius:3px;color:#978ba8;border-bottom:2px solid transparent;background:#1c1723;font-size:10.8px;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.subtab.active{background:#422958;color:#f9ecff;border-bottom-color:#c681ff}\n#menu-items{background:#090911;padding:7px 6px 9px;scrollbar-color:#8b4fbe #110f18}\n.menu-item{height:37px;min-height:37px;padding:0 10px;font-size:12.5px;font-weight:600;gap:6px;background:transparent;border-color:transparent}\n.menu-item .chevron{font-size:17px;color:#8e61ad;width:13px;flex-basis:13px}\n.menu-item.active{background:linear-gradient(95deg,#693b85,#402154 70%,#2a1a35);border:1px solid #8a58a9;box-shadow:inset 3px 0 0 #d39bff}\n.menu-item.active .chevron{color:#f7d6ff}\n.menu-item .pill{font-size:10px;min-width:43px;border-radius:15px}\n.menu-item input{max-width:49%;width:157px}\n.menu-item.note-row{font-size:10px;color:#af9dc0;background:transparent}\n.menu-item.preview-row{min-height:55px;height:55px;border-left:3px solid #a36bcf;background:#1a1024}\n#menu-footer{height:35px;flex-basis:35px;background:#14111d}\n#footer-left{font-size:9px;letter-spacing:0;max-width:86%}\n#footer-right{font-size:11px;color:#d49aff}\n#preview-game-hint{font-size:10px}\n@media(max-height:590px){#menu-banner{height:90px;flex-basis:90px}.banner-copy{top:15px;font-size:50px}#menu-root{height:96vh}}\n\n/* 459 NEXUS \u2014 WHOAV4 COMPACT THEME & LEFT-DOCKED DRILLDOWN */\n:root{--ui-main:#b28be9;--ink:#f1edf6;--sub:#a4a0ac}\n#menu-root{left:calc(clamp(14px,2.2vw,42px) + 42px);top:clamp(140px,21vh,255px);transform:none;\n width:min(501.41px,calc(96.425vw - 26.999px));height:min(720px,calc(100vh - clamp(140px,21vh,255px) - 20px));\n border:1px solid #34313e;background:#080911;border-radius:6px;\n box-shadow:0 14px 38px #0008,0 0 12px #6e367c18;\n font-family:Arial,Helvetica,sans-serif;-webkit-font-smoothing:antialiased}\n#menu-banner{height:140px;flex-basis:140px;background:\n radial-gradient(ellipse at 21% 42%,#78359d99,transparent 47%),\n radial-gradient(ellipse at 88% 11%,#692799,transparent 46%),\n linear-gradient(120deg,#120a1a,#361448 45%,#0c0816 85%);border-color:#52365e}\n.banner-copy{left:23px;top:33px;font-size:73px;letter-spacing:-4.2px;color:#b96ee9;\n -webkit-text-stroke:.6px #583073;text-shadow:2px 2px 0 #2d1439,0 0 16px #8d3cbb65}\n.banner-copy em{color:#ede2fb;text-shadow:0 0 9px #b765cd6e}\n.banner-badge{font-size:10px;letter-spacing:1.1px;padding:4px 8px;border-color:#62546e;color:#dfd3e8;background:#0c0b16d4}\n.banner-sub{font-size:9px;letter-spacing:2.1px;color:#c7a9dd}\n#invite-line{height:25px;flex-basis:25px;padding:5px 11px;font-size:10px;letter-spacing:1.2px;color:#ddd6e5;\n background:linear-gradient(180deg,#22202a,#16141c);border-color:#3b3440}\n#menu-workspace{background:#090a10}\n#menu-path{display:none!important}\n#sub-tabs{background:#17141d;border-color:#322c3a;min-height:42px;flex-basis:42px;gap:1px;padding:3px}\n.subtab{font-size:11px;font-weight:650;color:#aaa4b4;background:#15131b;border-radius:2px;\n border-color:transparent}\n.subtab.active{color:#f4f0f8;background:#2c2733;border-bottom:2px solid #b38ad4}\n#menu-items{background:#080a10;padding:7px 4px 7px;scrollbar-color:#795792 #101017}\n.menu-item{height:46px;min-height:46px;padding:0 13px;gap:9px;border-radius:5px;\n background:transparent;color:#e9e8f0;border:1px solid transparent;\n font-family:Arial,Helvetica,sans-serif;font-size:14px;font-weight:500;letter-spacing:0}\n.menu-item .chevron{font-size:16px;width:15px;flex-basis:15px;color:#ac79dc}\n.menu-item .item-name{font-weight:500;color:#ece9f0}\n.menu-item .item-right{font-size:11px;color:#b6abbf;font-weight:550}\n.menu-item.active{background:linear-gradient(100deg,#25242e,#1b1b24);border-color:#413949;\n box-shadow:inset 3px 0 0 #b27dde}\n.menu-item.active .chevron{color:#d2a4f5}\n.menu-item.active .item-name{color:#fff;font-weight:650}\n/* 459 SWITCH STYLE: compact dark/off and ivory/on toggle from reference. */\n.menu-item .item-right.pill{display:inline-block!important;position:relative!important;box-sizing:border-box!important;flex:none!important;width:35px!important;min-width:35px!important;height:16px!important;min-height:16px!important;padding:0!important;margin-left:auto;border-radius:999px!important;font-size:0!important;line-height:0!important;text-align:left!important;color:transparent!important;background:#2b2933!important;border:1px solid #625d6b!important;box-shadow:none!important;vertical-align:middle;transition:background .15s ease,border-color .15s ease!important}\n.menu-item .item-right.pill::after{content:'';position:absolute;display:block;top:1px;left:1px;width:12px;height:12px;border-radius:50%;background:#c4c1d0;box-shadow:0 0 0 .5px #aaa6b7;transition:transform .15s ease,background .15s ease}\n.menu-item.on .item-right.pill{background:#e1deed!important;border-color:#d6d2e4!important}\n.menu-item.on .item-right.pill::after{transform:translateX(19px);background:#17151e;box-shadow:none}\n.menu-item input{background:#181620;color:#f3edf8;border:1px solid #55435f;font-family:Consolas,monospace;font-size:11px}\n.menu-item.preview-row{background:#15111a;border-left:3px solid #aa7ccf;color:#bfb0ca}\n.preview-row strong{color:#ddcbec}\n.menu-item.note-row{color:#afa5b9}\n#menu-footer{background:#13121a;border-top:1px solid #39303e;height:38px;flex-basis:38px}\n#footer-left{font-size:9px;color:#b0aab8;letter-spacing:0;font-weight:600}\n#footer-right{color:#c7a5df}\n#hud{top:auto!important;left:25vw!important;right:auto!important;bottom:18px!important;transform:none!important;max-width:min(210px,70vw)!important}\n/* Small, keyboard-only setup panel, placed inside the left-docked menu. */\n#m459-key-setup{position:absolute;inset:0;z-index:30;display:none;align-items:center;\n justify-content:center;padding:18px;background:#090810d9;backdrop-filter:blur(3px)}\n#m459-key-setup.visible{display:flex}\n.setup-dialog{width:100%;max-width:347px;background:#16131e;border:1px solid #614c71;\n border-radius:8px;padding:23px 22px 20px;text-align:center;box-shadow:0 12px 35px #0009}\n.setup-mark{width:39px;height:39px;margin:0 auto 12px;display:grid;place-items:center;\n background:#31203b;color:#d6a4f1;border:1px solid #6e4984;border-radius:9px;font-size:21px}\n.setup-title{font-size:16px;font-weight:800;letter-spacing:.6px;color:#f3eaf8}\n.setup-info{font-size:12px;line-height:1.6;color:#c0b5cb;margin:12px auto}\n.setup-press{margin:14px 0 12px;padding:11px 8px;background:#241a2d;border:1px solid #795695;\n border-radius:5px;color:#e3c3fa;font-size:12px;letter-spacing:1px;font-weight:800}\n.setup-help{font-size:10px;line-height:1.6;color:#9f93aa}\n.setup-help b{color:#dfc0f3}\n@media(max-height:710px){#menu-root{top:clamp(85px,18vh,150px);height:calc(100vh - clamp(85px,18vh,150px) - 14px)}#menu-banner{height:112px;flex-basis:112px}.banner-copy{font-size:59px;top:22px}}\n@media(max-width:500px){#menu-root{left:calc(1.7875vw + 9.6425px);width:calc(96.425vw - 19.285px);top:clamp(95px,18vh,180px);height:calc(100vh - clamp(95px,18vh,180px) - 14px)}#menu-banner{height:112px;flex-basis:112px}.banner-copy{font-size:59px;top:22px}}\n\n/* 459 clean edition: supplied banner, responsive highlight, low-overhead navigation. */\n#menu-banner{background:#15081e}\n#menu-banner::before,#menu-banner::after,.banner-scratch,.banner-copy,.banner-sub{display:none!important}\n#menu-banner .banner-art{position:absolute;inset:0;z-index:1;display:block;width:100%;height:100%;object-fit:cover;object-position:center;pointer-events:none}\n#menu-banner .banner-badge{z-index:3;right:9px;top:9px;font-size:11px;letter-spacing:1px;padding:4px 8px;background:#0d0818d9;border:1px solid #9761bd88;color:#f5e5ff}\n.menu-item{transition:background-color 85ms ease-out,border-color 85ms ease-out,color 85ms ease-out}\n.menu-item .item-name,.menu-item .chevron,.menu-item .item-right{transition:color 85ms ease-out}\n#menu-items{overscroll-behavior:contain;scroll-behavior:auto;contain:layout style;}\n#menu-footer{font-variant-numeric:tabular-nums}\n#preview-game-hint{display:none!important}\n@media(prefers-reduced-motion:reduce){.menu-item,.menu-item .item-name,.menu-item .chevron,.menu-item .item-right{transition:none}}\n\n/* 459 FIX: Transparent Macho DUI compositor. Only the actual menu paints pixels. */\nhtml,body{background:transparent!important;background-color:transparent!important}\n/* Use the FULL original banner: aspect ratio 1536 / 658; never crop top/head. */\n#menu-root{height:min(810px,calc(100vh - clamp(140px,21vh,255px) - 12px))}\n#menu-banner{height:auto!important;flex:0 0 auto!important;aspect-ratio:780 / 335!important;max-height:none!important;min-height:0!important}\n#menu-banner .banner-art{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;object-fit:cover!important;object-position:center center!important;transform:scale(1.07)!important}\n@media(max-height:710px){#menu-root{height:calc(100vh - clamp(85px,18vh,150px) - 10px)}}\n@media(max-width:500px){#menu-root{height:calc(100vh - clamp(95px,18vh,180px) - 10px)}}\n\n\n/* 459 / WoahV4-inspired readable typography + exact 25% shorter banner.\n   Keep image proportions: contain, not cover, with subtle side gutters. */\n#menu-banner{\n  height:auto!important;flex:0 0 auto!important;\n  aspect-ratio:780 / 335!important;\n  min-height:0!important;max-height:none!important;\n  background:#13071d!important;\n}\n#menu-banner .banner-art{\n  position:absolute!important;inset:0!important;\n  object-fit:cover!important;object-position:center center!important;\n  width:100%!important;height:100%!important;\n  transform:scale(1.07)!important;\n}\n/* Resemble WoahV4 compact Arial lettering without affecting logo artwork. */\n#menu-root{font-family:Arial,Helvetica,sans-serif!important;\n  font-synthesis:none;-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}\n#invite-line{font-family:Arial,Helvetica,sans-serif!important;font-size:11px!important;\n  font-weight:800!important;letter-spacing:1.3px!important;color:#f0ecf6!important}\n.subtab{font-family:Arial,Helvetica,sans-serif!important;font-size:12.5px!important;\n  font-weight:600!important;letter-spacing:0!important;color:#aba7b4!important}\n.subtab.active{font-weight:700!important;color:#f6f1fb!important}\n.menu-item{font-family:Arial,Helvetica,sans-serif!important;font-size:14.5px!important;\n  font-weight:400!important;letter-spacing:0!important;color:#e9e8ef!important;\n  -webkit-font-smoothing:antialiased}\n.menu-item .item-name{font-weight:400!important;color:#ebeaf0!important}\n.menu-item.active .item-name{font-weight:600!important;color:#fff!important}\n.menu-item .chevron{font-family:Arial,Helvetica,sans-serif!important;font-weight:400!important;\n  font-size:17px!important}\n.menu-item .item-right{font-family:Arial,Helvetica,sans-serif!important;font-size:12px!important;\n  font-weight:500!important;color:#c3b7cf!important}\n.menu-item .pill{font:500 10.5px Arial,Helvetica,sans-serif!important}\n.menu-item input{font:400 12.5px Arial,Helvetica,sans-serif!important;letter-spacing:0!important}\n.menu-item.preview-row{font:400 11.5px/1.5 Arial,Helvetica,sans-serif!important;color:#c7bdd0!important}\n.preview-row strong{font:700 11.5px Arial,Helvetica,sans-serif!important;letter-spacing:0!important}\n.menu-item.note-row{font:400 11px/1.4 Arial,Helvetica,sans-serif!important}\n#menu-footer{font-family:Arial,Helvetica,sans-serif!important;font-size:11px!important;\n  font-weight:500!important;letter-spacing:0!important}\n#footer-left{font:500 10px Arial,Helvetica,sans-serif!important;color:#b9b3c0!important}\n#footer-right{font:600 11px Arial,Helvetica,sans-serif!important}\n.banner-badge{font:900 16px 'Arial Black',Impact,Arial,Helvetica,sans-serif!important;letter-spacing:1.25px!important;line-height:1.15!important;border-radius:999px!important;padding:5px 12px!important;background:rgba(8,7,16,.94)!important;border:1px solid rgba(202,194,218,.55)!important;box-shadow:0 2px 8px rgba(0,0,0,.6)!important;color:#fff!important;text-shadow:0 1px 2px #08050e!important;transform:scale(.6375)!important;transform-origin:top right!important}\n.setup-title{font-family:Arial,Helvetica,sans-serif!important;font-weight:700!important}\n.setup-info,.setup-press,.setup-help{font-family:Arial,Helvetica,sans-serif!important}\n\n\n/* 459 banner edge-to-edge correction: keep the 25% reduced header and show the\n   entire source image, but fill the whole 520px width with no side bars.\n   Note: filling a shallower rectangle without cropping requires compressing\n   artwork slightly in the vertical direction. */\n#menu-banner{background:#13071d!important}\n#menu-banner .banner-art{\n  width:100%!important;height:100%!important;\n  object-fit:fill!important;object-position:center center!important;\n}\n\n\n/* Reference palette and typography; preserve category lettering and glow. */\n#menu-root{background:#080b11!important;border-color:#303139!important}\n#menu-workspace,#menu-items{background:#080b11!important}\n#invite-line{background:linear-gradient(180deg,#191c23,#11141a)!important;border-color:#272a33!important;color:#ededf2!important}\n#sub-tabs{background:#11141a!important;border-color:#282b33!important}\n.subtab{color:#939db7!important;font-size:15px!important;font-weight:700!important;background:transparent!important}\n.subtab.active{color:#f0f0f4!important;background:#ffffff0c!important;border-color:#45464f!important}\n.menu-item{font-family:Arial,Helvetica,sans-serif!important;font-size:15px!important;font-weight:400!important;color:#edecf1!important}\n.menu-item .item-name{color:#edecf1!important}\n.menu-item .chevron{color:#ad7aef!important}\nbody:not(.m459-on-home) .menu-item{height:41px!important;min-height:41px!important;border-radius:8px!important}\nbody:not(.m459-on-home) .menu-item.active,\nbody:not(.m459-on-home) .menu-item.keyboard-selected{background:#1c1e26!important;border-color:#3b3e48!important;box-shadow:none!important}\nbody:not(.m459-on-home) .menu-item.active::before{content:\"\";position:absolute;left:7px;top:9px;bottom:9px;width:3px;border-radius:3px;background:#b47aef;box-shadow:0 0 7px #b47aefbb;pointer-events:none}\nbody:not(.m459-on-home) .menu-item.active .item-name{font-weight:600!important}\n#menu-footer{background:linear-gradient(180deg,#14171e,#0f1118)!important;border-top-color:#242730!important;height:40px!important;flex-basis:40px!important;padding-left:15px!important}\n#footer-left{font-family:Arial,Helvetica,sans-serif!important;font-size:10px!important;font-weight:400!important;color:#c2becb!important;letter-spacing:0!important}\nbody.m459-on-home #footer-left{font-size:14px!important;font-weight:700!important;color:#939fbc!important}\n#footer-right{font:700 14px Arial,Helvetica,sans-serif!important;color:#b57cf3!important;background:#20222a!important;border-color:#343640!important}\n\n\n/* Short reference-style marker beside the existing chevron. */\n.menu-item:has(.chevron){padding-left:17px!important}\n.menu-item:has(.chevron):is(.active,.keyboard-selected,:hover)::before{\n content:\"\"!important;position:absolute!important;left:7px!important;top:50%!important;bottom:auto!important;\n width:3px!important;height:22px!important;transform:translateY(-50%)!important;border-radius:3px!important;\n background:#b47aef!important;box-shadow:0 0 5px #b47aefcc,0 0 10px #a566e855!important;pointer-events:none!important;\n}\nbody:not(.m459-on-home) .menu-item:has(.chevron):hover{background:#1c1e26!important;border-color:#3b3e48!important;box-shadow:none!important}\n.menu-item:has(.chevron):is(.active,.keyboard-selected,:hover) .chevron{color:#b889f4!important}\n\n/* Neutral selection surface; purple belongs only to the short marker. */\nbody .menu-item:has(.chevron):is(.active,.keyboard-selected,:hover){\n background:#1c1e26!important;border-color:#3b3e48!important;box-shadow:none!important;\n}\n</style>";
document.head.insertAdjacentHTML("beforeend", "<style id=\"m459-polish-setup\">" + "\n/* 459: exact +10% banner height and softer WoahV4-inspired subcategory strip */\n#menu-banner{\n  width:100%!important;\n  height:150px!important;\n  flex:0 0 150px!important;\n  aspect-ratio:auto!important;\n  min-height:0!important;\n  max-height:150px!important;\n  margin:0!important;\n  padding:0!important;\n  position:relative!important;\n  z-index:0!important;\n  background:#13071d!important;\n  overflow:hidden!important;\n}\n#menu-banner .banner-art{\n  position:absolute!important;\n  inset:0!important;\n  width:100%!important;\n  height:100%!important;\n  max-width:none!important;\n  object-fit:cover!important;\n  object-position:center 42%!important;\n  transform:none!important;\n}\n/* Header, panel, and Woah-style subcategory buttons */\n#invite-line{\n  height:28px!important;\n  flex:0 0 28px!important;\n  padding:6px 12px!important;\n  font-size:12px!important;\n  letter-spacing:1.1px!important;\n  font-weight:800!important;\n  color:rgba(244,242,248,.94)!important;\n  background:#1a1c26!important;\n  border-bottom:1px solid rgba(255,255,255,.05)!important;\n}\n#menu-root{\n  background:#101218!important;\n  border-color:#2a2c36!important;\n}\n#menu-items{\n  background:#101218!important;\n  padding:6px 8px 12px!important;\n}\n#menu-footer{\n  background:#161922!important;\n  border-top:1px solid #262833!important;\n}\n.menu-item{\n  height:36px!important;\n  min-height:36px!important;\n  margin:0!important;\n  padding:0 10px!important;\n  border:1px solid transparent!important;\n  border-radius:5px!important;\n  background:transparent!important;\n}\n.menu-item:hover{background:transparent!important}\n.menu-item .chevron{\n  width:16px!important;\n  flex-basis:16px!important;\n  font-size:16px!important;\n  font-weight:500!important;\n  color:#8b8d98!important;\n}\n.menu-item .item-name{\n  color:#b7b8c4!important;\n  font-size:14.5px!important;\n  font-weight:600!important;\n}\n.menu-item.active,.menu-item.keyboard-selected{\n  background:rgba(255,255,255,.11)!important;\n  border-color:rgba(255,255,255,.05)!important;\n  border-radius:6px!important;\n  box-shadow:inset 3px 0 0 #c58bff!important;\n}\n.menu-item.active:hover,.menu-item.keyboard-selected:hover{background:rgba(255,255,255,.11)!important}\n.menu-item.active .item-name,.menu-item.keyboard-selected .item-name{\n  color:#ffffff!important;\n  font-weight:700!important;\n}\n.menu-item.active .chevron,.menu-item.keyboard-selected .chevron{color:#efe7ff!important}\n#sub-tabs{\n  flex:0 0 42px!important;\n  height:42px!important;\n  min-height:42px!important;\n  padding:5px 8px!important;\n  gap:3px!important;\n  background:#12141c!important;\n  border-bottom:1px solid rgba(255,255,255,.04)!important;\n}\n.subtab{\n  flex:1 1 0!important;\n  min-width:0!important;\n  height:30px!important;\n  padding:0 2px!important;\n  font-family:Arial,Helvetica,sans-serif!important;\n  font-size:10px!important;\n  font-weight:600!important;\n  letter-spacing:0!important;\n  color:#a0a2ae!important;\n  border:1px solid transparent!important;\n  border-radius:7px!important;\n  background:transparent!important;\n  overflow:hidden!important;\n  white-space:nowrap!important;\n  text-overflow:clip!important;\n}\n.subtab.active{\n  color:#ffffff!important;\n  background:rgba(255,255,255,.2)!important;\n  border:1px solid rgba(255,255,255,.10)!important;\n  border-radius:7px!important;\n  box-shadow:none!important;\n}\n/* Key setup is a standalone dialog, not a layer obscuring the left menu. */\nbody.m459-await-key #menu-root{visibility:hidden!important;pointer-events:none!important}\nbody.m459-await-key #hud,body.m459-await-key #toast{display:none!important}\n#m459-key-setup{\n  position:fixed!important;\n  z-index:999999!important;\n  inset:0!important;\n  padding:0 16px!important;\n  display:none;\n  align-items:center!important;\n  justify-content:center!important;\n  background:transparent!important;\n  backdrop-filter:none!important;\n  pointer-events:none!important;\n}\n#m459-key-setup.visible{display:flex!important}\n#m459-key-setup .setup-dialog{\n  width:min(400px,calc(100vw - 32px))!important;\n  max-width:400px!important;\n  padding:25px 26px!important;\n  border:1px solid rgba(178,136,225,.64)!important;\n  border-radius:9px!important;\n  background:linear-gradient(180deg,#1b1624,#111017)!important;\n  box-shadow:0 18px 45px rgba(0,0,0,.60),0 0 22px rgba(134,68,212,.16)!important;\n  pointer-events:auto!important;\n}\n" + "</style>");
document.head.insertAdjacentHTML("beforeend", "<style id=\"m459-setup-exclusive-style\">" + "\n/* 459 modal adjustment: darker key-selection panel and a 50% downward shift.\n   Transparent outside the modal so the FiveM scene remains visible. */\nbody.m459-await-key #menu-root{display:none!important}\nbody.m459-await-key #m459-key-setup,\n#m459-key-setup.visible{\n  background:transparent!important;\n  backdrop-filter:none!important;\n}\n#m459-key-setup .setup-dialog{\n  background:linear-gradient(180deg,#101015 0%,#060609 100%)!important;\n  border:1px solid rgba(136,112,166,.70)!important;\n  box-shadow:0 25px 65px rgba(0,0,0,.82),0 0 18px rgba(106,57,154,.15)!important;\n  transform:translateY(50%)!important;\n}\n#m459-key-setup .setup-mark{\n  background:#1d1626!important;\n  border-color:#503664!important;\n}\n#m459-key-setup .setup-press{\n  background:#15101d!important;\n  border-color:#76538f!important;\n}\n@media(max-height:570px){\n  #m459-key-setup .setup-dialog{transform:translateY(16%)!important}\n}\n" + "</style>");
document.body.innerHTML = "<div id=\"menu-root\" class=\"hud-only\">\n <header id=\"menu-banner\"><img class=\"banner-art\" src=\"data:image/jpeg;base64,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\" alt=\"459 Menu\"><span class=\"banner-badge\">PRIVATE</span></header>\n <div id=\"invite-line\">.GG/459MENU</div>\n <div id=\"menu-workspace\">\n  <div id=\"menu-path\"><span id=\"path-back\">\u2039</span><div id=\"path-labels\"><strong id=\"path-title\">MAIN MENU</strong><span id=\"path-sub\">\u2191\u2193 Choose a category \u00b7 ENTER Open</span></div></div>\n  <nav id=\"sub-tabs\" aria-label=\"Subcategories\" aria-hidden=\"true\"></nav>\n  <section id=\"menu-items\" aria-label=\"459 linear navigation menu\"></section>\n </div>\n <footer id=\"menu-footer\"><span id=\"footer-left\">\u2191\u2193 Select \u00b7 Enter Open/Use \u00b7 Q/E Tabs \u00b7 \u232b Back</span><span id=\"footer-right\">1/7</span></footer>\n<div id=\"m459-key-setup\" class=\"visible\" role=\"dialog\" aria-modal=\"true\" aria-label=\"Choose menu toggle key\">\n <div class=\"setup-dialog\">\n  <div class=\"setup-mark\">\u2328</div>\n  <div class=\"setup-title\">CHOOSE YOUR MENU KEY</div>\n  <div class=\"setup-info\">Press a key to open and close <b>459 Menu</b>. You can change it later in Settings.</div>\n  <div class=\"setup-press\">PRESS ANY AVAILABLE KEY</div>\n  <div class=\"setup-help\">Recommended: <b>F7, Insert, Delete, M</b><br>Arrow keys and Q/E control menu navigation.<br><span id=\"m459-setup-default\">Press ENTER to keep DELETE</span></div>\n </div>\n</div>\n</div><aside id=\"hud\"></aside><div id=\"toast\" role=\"status\"></div>";

(function(){
'use strict';
const $=id=>document.getElementById(id);
const ui={root:$('menu-root'),rows:$('menu-items'),subTabs:$('sub-tabs'),pathTitle:$('path-title'),pathSub:$('path-sub'),pathBack:$('path-back'),counter:$('footer-right'),hud:$('hud'),toast:$('toast')};
const footerCaption=document.getElementById('footer-left');if(footerCaption)footerCaption.textContent='459menu \u2022 Private';
const setupUi=$('m459-key-setup'),setupDefault=$('m459-setup-default');
if(setupUi){document.body.appendChild(setupUi);setupUi.classList.add('visible');document.body.classList.add('m459-await-key');if(ui.root)ui.root.classList.add('hud-only')}

const setupPanel=setupUi?.querySelector('.setup-dialog');
const setupHint=setupPanel?.querySelector('.setup-press');
let setupPreview=null, setupConfirm=null;
if(setupPanel){
  if(setupHint)setupHint.remove();
  const previewLabel=document.createElement('div');previewLabel.className='setup-preview-label';previewLabel.textContent='SELECTED MENU KEY';
  setupPreview=document.createElement('div');setupPreview.className='setup-key-preview';setupPreview.setAttribute('aria-live','polite');setupPreview.textContent='';
  setupConfirm=document.createElement('button');setupConfirm.className='setup-confirm';setupConfirm.type='button';setupConfirm.textContent='CONFIRM KEY';
  const oldHelp=setupPanel.querySelector('.setup-help');
  if(oldHelp){setupPanel.insertBefore(previewLabel,oldHelp);setupPanel.insertBefore(setupPreview,oldHelp);setupPanel.insertBefore(setupConfirm,oldHelp);}
  else setupPanel.append(previewLabel,setupPreview,setupConfirm);
  setupConfirm.addEventListener('click',()=>{if(window.M459Nexus?.state?.mode==='browser')acceptSetupKey('Enter')});
  if(oldHelp)oldHelp.innerHTML='Press <b>ENTER</b> to confirm · <b>BACKSPACE</b> to reset<br>Recommended: <b>F7, Insert, Delete, M</b>';
}
const confirmStyle=document.createElement('style');
confirmStyle.textContent=`
.setup-preview-label{margin:15px 0 7px;font-size:10px;font-weight:750;letter-spacing:1.5px;color:#ada4bb}
.setup-key-preview{margin:0 auto 13px;width:100%;min-height:62px;padding:14px 12px;display:flex;align-items:center;justify-content:center;border:1px solid rgba(170,132,210,.65);border-radius:6px;background:linear-gradient(180deg,#292138,#18141f);color:#f8edff;font-size:24px;font-weight:800;letter-spacing:1.4px;box-shadow:inset 0 1px 0 #ffffff0f}
.setup-confirm{display:block;width:100%;border:1px solid #b97bfa;border-radius:5px;padding:12px;background:linear-gradient(180deg,#8944ce,#632c9e);color:#fff;font-size:12px;font-weight:850;letter-spacing:1.2px;box-shadow:0 3px 12px #702c9c45}
.setup-confirm:focus-visible{outline:2px solid #efd2ff;outline-offset:3px}
.setup-help{margin-top:13px!important}
`;
document.head.appendChild(confirmStyle);
const state={tabs:[],tab:1,group:1,focus:1,level:0,catPick:1,groupPick:1,editing:0,search:'',last:'',overlay:{visible:false,binds:[]},mode:'browser',setup:true,openKey:'DELETE',setupCandidate:''};
let structureKey='',lastSelected='',lastLevel=-1,toastTimer=null;
try{const last=localStorage.getItem('459MenuOpenKey');if(last)state.openKey=last}catch(_e){}
const selectable=r=>r&&['toggle','action','input','slider','choice'].includes(r.type);
const make=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!==undefined)e.textContent=text;return e};
const tab=()=>state.tabs[state.tab-1]||{label:'',items:[]};
function groups(){const seen=new Map();for(const row of tab().items||[]){const name=String(row.group||'Main');if(!seen.has(name))seen.set(name,[]);seen.get(name).push(row)}return [...seen].map(([name,items])=>({name,items}));}
function groupItems(){const gs=groups(),g=gs[Math.max(0,Math.min(gs.length-1,state.group-1))];return g?.items||[];}
function menuRows(){
 if(state.level===0){
  const rows=state.tabs.map((t,i)=>({type:'folder',label:t.label,index:i+1,total:t.items?.length||0}));
  const n=rows.length;
  rows.push({type:'input',homeSearch:true,label:'',placeholder:'Search',index:n+1,value:state.search||''});
  const q=String(state.search||'').trim().toLowerCase();
  if(q){let k=0;for(const t of state.tabs){for(const r of (t.items||[])){if(k>=30)break;if(!['toggle','action'].includes(r.type))continue;if(!String(r.label||'').toLowerCase().includes(q))continue;k++;rows.push({...r,label:r.label+'   ·   '+t.label,index:n+1+k,homeResult:true})}}}
  return rows;
 }
 const g=groups()[state.group-1];if(!g)return [];
 const rows=[];for(let i=0;i<(tab().items||[]).length;i++){const r=tab().items[i];if(String(r.group||'Main')!==g.name)continue;
  if(state.search&&!String(r.label||'').toLowerCase().includes(state.search.toLowerCase()))continue;
  rows.push({...r,index:i+1});}
 return rows;
}
function selectedIndex(){return state.level===0?state.catPick:state.focus;}
function clampChoices(){if(!state.tabs.length)return;state.level=Number(state.level)===0?0:2;state.tab=Math.max(1,Math.min(state.tabs.length,Number(state.tab)||1));state.catPick=Math.max(1,Math.min(state.tabs.length+(state.level===0?31:0),Number(state.catPick)||state.tab));const gs=groups();state.group=Math.max(1,Math.min(gs.length,Number(state.group)||1));state.groupPick=Math.max(1,Math.min(gs.length,Number(state.groupPick)||state.group));}
function firstFeature(){const r=menuRows().find(selectable);state.focus=r?r.index:1}
function previewLabel(txt){const p=String(txt).split('|').map(x=>x.trim());return p.length>=4?p.slice(1).join('  ·  '):String(txt)}
function sliderPercent(r){const min=Number(r.min??0),max=Number(r.max??23),value=Number(r.numericValue??r.placeholder??0);if(!Number.isFinite(min)||!Number.isFinite(max)||!Number.isFinite(value)||max<=min)return 0;return Math.round(Math.max(0,Math.min(1,(value-min)/(max-min)))*100)}
function syncHudStatus(element,status){
 if(!element)return;
 const value=String(status||'').toUpperCase();
 const text=value==='ON'||value==='OFF'?value:'';
 element.textContent=text;element.dataset.state=text.toLowerCase();element.hidden=!text;
}
function renderHud(){
 const overlay=state.overlay||{};
 ui.hud.style.display=overlay.visible?'block':'none';ui.hud.textContent='';
 if(!overlay.visible)return;
 const header=make('div','hud-header');
 const icon=make('span','hud-icon');icon.setAttribute('aria-hidden','true');
 icon.innerHTML='<svg viewBox="0 0 26 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="1" y="2" width="24" height="16" rx="1.5" fill="currentColor"/><path d="M5 6h2m3 0h2m3 0h2m3 0h1M5 10h2m3 0h2m3 0h2m3 0h1M6 14h14" stroke="#101114" stroke-width="2"/></svg>';
 header.append(icon,make('span','','Keybinds'));ui.hud.append(header);
 const rows=make('div','hud-rows');
 for(const bind of (overlay.binds||[]).slice(0,10)){
  const row=make('div','hr');row.dataset.bindId=bind.id||'';
  const label=make('span','hud-label',bind.label||'');label.title=bind.label||'';
  const key=make('span','hud-key',bind.key||'');
  const status=make('span','hud-status');syncHudStatus(status,bind.status);
  row.append(label,key,status);rows.append(row);
 }
 ui.hud.append(rows);
}
function render(force=false){if(footerCaption)footerCaption.textContent=state.level===2?'Press F5 To Bind A Key':'459menu \u2022 Private';document.body.classList.toggle('m459-await-key',state.setup===true);if(state.setup&&ui.root)ui.root.classList.add('hud-only');if(setupUi)setupUi.classList.toggle('visible',state.setup===true);if(!state.tabs.length)return;clampChoices();
 setupDefault.textContent=state.setupCandidate?'Press ENTER to confirm '+String(state.setupCandidate):'Choose a key to continue';
 if(setupPreview)setupPreview.textContent=String(state.setupCandidate||'');
 if(setupConfirm){setupConfirm.disabled=!state.setupCandidate;setupConfirm.style.visibility=state.setupCandidate?'visible':'hidden';}
 const title=state.level===0?'MAIN MENU':tab().label.toUpperCase();
 const sub=state.level===0?'':(groups()[state.group-1]?.name||'');
 ui.pathTitle.textContent=title;ui.pathSub.textContent=sub;ui.pathBack.textContent=state.level>0?'‹':'›';document.body.classList.toggle('m459-on-home',state.level===0);
 const gs=groups(),visibleTabs=state.level===2&&gs.length>1;
 ui.subTabs.classList.toggle('visible',visibleTabs);ui.subTabs.setAttribute('aria-hidden',String(!visibleTabs));
 const tabKey=visibleTabs?state.tab+'|'+gs.map(g=>g.name).join('|'):'';
 if(ui.subTabs.dataset.renderKey!==tabKey){ui.subTabs.textContent='';ui.subTabs.dataset.renderKey=tabKey;
  if(visibleTabs)for(let i=0;i<gs.length;i++){const el=make('span','subtab',gs[i].name);el.dataset.group=String(i+1);ui.subTabs.append(el)} }
 if(visibleTabs){for(const el of ui.subTabs.children)el.classList.toggle('active',Number(el.dataset.group)===state.group)}

 lastNavPage=navPage();
 const rows=menuRows(),selected=selectedIndex();
 const key=state.level+'|'+state.tab+'|'+state.group+'|'+state.search+'|'+rows.map(r=>r.index+':'+r.type+':'+(r.type==='status'?(String(r.label).startsWith('JOB PREVIEW')?'jobpreview':r.label):'')).join('~');
 if(force||structureKey!==key){ui.rows.textContent='';structureKey=key;lastSelected='';for(const r of rows){const d=make('div','menu-item');d.dataset.index=r.index;d.dataset.type=r.type;
  if(r.homeSearch){d.classList.add('home-search');const inp=make('input');inp.dataset.index=r.index;inp.placeholder='Search';inp.value=String(state.search||'');inp.readOnly=true;inp.setAttribute('aria-label','Search');inp.autocomplete='off';inp.spellcheck=false;d.append(inp)}
  else if(r.type==='folder'){d.append(make('span','chevron','>'));d.append(make('span','item-name',r.label));d.append(make('span','item-right',String(r.total)+' ›'));}
  else if(r.type==='status'||r.type==='divider'){
   if(String(r.label).startsWith('JOB PREVIEW')){d.classList.add('preview-row');d.append(make('strong','','JOB PREVIEW'),make('span','preview-description',previewLabel(r.label)));}
   else{d.classList.add('note-row');d.textContent=String(r.label||'');}
  }else{d.append(make('span','chevron','>'),make('span','item-name',r.label||''));
   if(r.type==='input'){const inp=make('input');inp.dataset.index=r.index;inp.placeholder=String(r.placeholder||'');inp.value=String(r.value||'');inp.readOnly=true;inp.setAttribute('aria-label',r.label||'Input');inp.autocomplete='off';inp.spellcheck=false;d.append(inp)}
   else if(r.type==='toggle')d.append(make('span','item-right pill',r.value?'ON':'OFF'));
   else if(r.type==='choice')d.append(make('span','item-right choice','‹ '+(r.value||'')+' ›'));
   else if(r.type==='slider'){const wrap=make('span','item-right slider');const track=make('span','slider-track');const fill=make('span','slider-fill');fill.style.width=sliderPercent(r)+'%';track.append(fill);wrap.append(track,make('span','slider-label',r.value||''));d.append(wrap)}
   else d.append(make('span','item-right','›'));}
  ui.rows.appendChild(d)}ui.rows.scrollTop=0;
 }
 const rowByIndex=new Map(rows.map(r=>[r.index,r]));
 for(const d of ui.rows.children){const ix=Number(d.dataset.index);const r=rowByIndex.get(ix);if(!r)continue;
  d.classList.toggle('active',ix===selected&&r.type!=='status'&&r.type!=='divider');d.classList.toggle('editing',(state.level===2&&r.type==='input'&&state.editing===ix)||(!!r.homeSearch&&!!state.searchEditing));
  d.classList.toggle('on',r.type==='toggle'&&!!r.value);
  if(r.type==='toggle'){const p=d.querySelector('.pill');if(p)p.textContent=r.value?'ON':'OFF'}
  if(r.type==='choice'){const c=d.querySelector('.choice');if(c){const v='‹ '+(r.value||'')+' ›';if(c.textContent!==v)c.textContent=v}}
  if(r.type==='slider'){const lab=d.querySelector('.slider-label');if(lab&&lab.textContent!==String(r.value||''))lab.textContent=String(r.value||'');const fill=d.querySelector('.slider-fill');if(fill){fill.style.width=sliderPercent(r)+'%'}}
  if(r.type==='input'){const input=d.querySelector('input');if(input){input.readOnly=state.editing!==ix;if(document.activeElement!==input&&input.value!==String(r.value||''))input.value=String(r.value||'')}}
  if(d.classList.contains('preview-row')){const p=d.querySelector('.preview-description');const value=previewLabel(r.label);if(p&&p.textContent!==value)p.textContent=value}
 }
 const selKey=state.level+':'+state.tab+':'+state.group+':'+selected;if(lastSelected!==selKey){const el=[...ui.rows.children].find(x=>Number(x.dataset.index)===selected);el?.scrollIntoView?.({block:'nearest',inline:'nearest'});lastSelected=selKey;}
 const selectableRows=rows.filter(r=>r.type==='folder'||selectable(r));const pos=selectableRows.findIndex(r=>r.index===selected)+1;
 ui.counter.textContent=(pos||0)+'/'+selectableRows.length;
 renderHud();
}
function move(delta){const rows=menuRows().filter(r=>r.type==='folder'||selectable(r));if(!rows.length)return;const cur=selectedIndex();let i=rows.findIndex(r=>r.index===cur);if(i<0)i=0;i=(i+delta+rows.length)%rows.length;const n=rows[i].index;if(state.level===0)state.catPick=n;else state.focus=n;render()}
function enter(){if(state.mode==='ingame')return;
 if(state.level===0){state.tab=state.catPick;state.group=1;state.groupPick=1;state.level=2;state.editing=0;firstFeature();render(true);return}
 const r=menuRows().find(x=>x.index===state.focus);if(!selectable(r))return;const item=tab().items[r.index-1];
 if(item.type==='toggle'){item.value=!item.value;notify(item.label+' '+(item.value?'ON':'OFF'));render();return}
 if(item.type==='action'){window.previewLastAction=item.label;notify('PREVIEW ONLY · '+item.label);render();return}
 if(item.type==='input'){state.editing=r.index;render();const input=ui.rows.querySelector('[data-index="'+r.index+'"] input');if(input){input.readOnly=false;input.focus({preventScroll:true});input.setSelectionRange(input.value.length,input.value.length)}}
}
function back(){if(state.mode==='ingame')return;if(state.editing){finishInput();return}
 if(state.level===2){state.level=0;state.catPick=state.tab;state.search='';render(true)}
}
function shiftGroup(delta){if(state.mode==='ingame'||state.editing||state.level!==2)return;
 const count=groups().length;if(count<2)return;
 state.group=(state.group-1+delta+count)%count+1;state.search='';firstFeature();render(true);
}
function finishInput(){if(!state.editing)return;const input=ui.rows.querySelector('[data-index="'+state.editing+'"] input');input?.blur();state.editing=0;render()}
function previewJobLabels(){
 const t=state.tabs.find(x=>x.label==='Jobs');if(!t)return;
 for(const [nameLabel,gradeLabel,title,max] of [['EMS Job Name','EMS Grade','Ambulance','8 (Director)'],['PD Job Name','PD Grade','LSPD','2 (Sergeant)'],['Realtor Job Name','Realtor Grade','Real Estate Agent','2 (Boss)']]){
  const name=t.items.find(x=>x.label===nameLabel),grade=t.items.find(x=>x.label===gradeLabel);if(!name||!grade)continue;
  const prefix='JOB PREVIEW  |  '+title+' / ';
  const prev=t.items.find(x=>x.type==='status'&&x.label.startsWith(prefix));
  if(prev)prev.label=prefix+String(name.value||name.placeholder||'')+'  |  Grade: '+String(grade.value||grade.placeholder||'0')+'  |  Highest: '+max;
 }
 const customName=t.items.find(x=>x.label==='Custom Job Name');
 const customGrade=t.items.find(x=>x.label==='Custom Grade');
 const customPreview=t.items.find(x=>x.type==='status'&&x.label.startsWith('JOB PREVIEW  |  Custom Job / '));
 if(customName&&customGrade&&customPreview){
  const name=String(customName.value??customName.placeholder??'').trim().toLowerCase();
  const grade=String(customGrade.value??customGrade.placeholder??'0').trim();
  const known={'ambulance':'8 (Director)','police':'2 (Sergeant)','realestate':'2 (Boss)'};
  const highest=known[name]||'Not listed in supplied Lua';
  customPreview.label='JOB PREVIEW  |  Custom Job / '+(name||'Enter a job name')+'  |  Grade: '+(grade||'—')+'  |  Highest: '+highest;
 }
}
function toastKind(message, kind){if(kind==='success'||kind==='error'||kind==='info')return kind;const s=String(message||'').toLowerCase();if(/fail|error|invalid|disabled|missing|unable|denied/.test(s)||/(^|\s)off$/.test(s))return 'error';if(/enabled|success|saved|loaded|reviv|confirmed/.test(s)||/(^|\s)on$/.test(s))return 'success';return 'info'}
function notify(s, kind){const host=ui.toast;if(!host)return;const type=toastKind(s, kind);const card=document.createElement('div');card.className='m459-note '+type;const mark=document.createElement('div');mark.className='mark';mark.textContent=type==='success'?'✓':type==='error'?'✕':'i';const copy=document.createElement('div');copy.className='copy';const kicker=document.createElement('div');kicker.className='kicker';kicker.textContent=type==='success'?'SUCCESS':type==='error'?'ERROR':'INFO';const msg=document.createElement('div');msg.className='msg';msg.textContent=String(s||'');const edgeV=document.createElement('div');edgeV.className='edge-v';const edgeH=document.createElement('div');edgeH.className='edge-h';copy.append(kicker,msg);card.append(mark,copy,edgeV,edgeH);host.appendChild(card);while(host.children.length>4)host.firstElementChild.remove();setTimeout(()=>card.remove(),3200)}
ui.rows.addEventListener('input',e=>{if(state.mode!=='browser'||e.target.tagName!=='INPUT')return;const idx=Number(e.target.dataset.index),item=tab().items[idx-1];if(item){item.value=e.target.value;previewJobLabels();render()}});
const moveIndicator=make('div','preview-game-hint','');const held=new Set();
function renderMovement(){}
document.addEventListener('keyup',e=>{if(state.mode==='ingame')return;held.delete(e.key.toLowerCase());renderMovement()});window.addEventListener('blur',()=>{held.clear();renderMovement()});
function acceptSetupKey(k){
 const reserved=['arrowup','arrowdown','arrowleft','arrowright','escape','tab','control','shift','alt','meta',' ','w','a','s','d','q','e'];
 const name=String(k||'');
 if(name==='Enter'){
  if(!state.setupCandidate){notify('Choose a key first');return false}
  state.openKey=state.setupCandidate;
  try{localStorage.setItem('459MenuOpenKey',state.openKey)}catch(_e){}
  state.setup=false;
  if(ui.root)ui.root.classList.add('hud-only');
  notify('Menu key confirmed: '+state.openKey+'. Press it to open.');
  render();return true;
 }
 if(name==='Backspace'){state.setupCandidate='';render();return true}
 if(reserved.includes(name.toLowerCase())){notify('Key reserved — try F7, Insert, Delete or M');return false}
 if(name.length===1||/^F(?:[1-9]|1[0-2])$/.test(name)||['Insert','Delete','Home','End','PageUp','PageDown'].includes(name)){
   state.setupCandidate=name.toUpperCase();
   render();return true;
 }
 notify('Choose a letter, function key, Insert or Delete');return false;
}
document.addEventListener('keydown',e=>{if(state.mode==='ingame')return;
 if(state.setup){e.preventDefault();acceptSetupKey(e.key);return}
 if((e.key.toUpperCase()===state.openKey)&&!state.editing){e.preventDefault();finishInput();ui.root.classList.toggle('hud-only');return}
 if(ui.root.classList.contains('hud-only'))return;
 if(state.editing){if(e.key==='Enter'||e.key==='Escape'){e.preventDefault();finishInput()}return}
 if(e.key==='ArrowUp'){e.preventDefault();move(-1);return}
 if(e.key==='ArrowDown'){e.preventDefault();move(1);return}
 if(e.key==='Enter'||e.key==='ArrowRight'){e.preventDefault();enter();return}
 if(e.key==='Backspace'||e.key==='ArrowLeft'||e.key==='Escape'){e.preventDefault();back();return}
 if(state.level===2&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&e.key.toLowerCase()==='q'){e.preventDefault();shiftGroup(-1);return}
 if(state.level===2&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&e.key.toLowerCase()==='e'){e.preventDefault();shiftGroup(1);return}
 if(e.key.length===1&&'wasd'.includes(e.key.toLowerCase())){held.add(e.key.toLowerCase());renderMovement()}
});
let navFrame=0;
let lastNavPage='';
function navPage(){return state.level+'|'+state.tab+'|'+state.group+'|'+state.search}
function renderNavSelection(){
  if(lastNavPage!==navPage()||!ui.rows.children.length){render(false);return}
  const targetIndex=selectedIndex();
  const next=ui.rows.querySelector('.menu-item[data-index="'+targetIndex+'"]');
  const previous=ui.rows.querySelector('.menu-item.active');
  if(previous&&previous!==next)previous.classList.remove('active');
  if(next&&next!==previous&&next.dataset.type!=='status'&&next.dataset.type!=='divider')next.classList.add('active');
  const options=ui.rows.querySelectorAll('.menu-item[data-type="folder"],.menu-item[data-type="input"],.menu-item[data-type="toggle"],.menu-item[data-type="action"]');
  let selectedPos=0;
  for(let i=0;i<options.length;i++)if(Number(options[i].dataset.index)===targetIndex){selectedPos=i+1;break}
  const count=(selectedPos||0)+'/'+options.length;
  if(ui.counter.textContent!==count)ui.counter.textContent=count;
  const key=state.level+':'+state.tab+':'+state.group+':'+targetIndex;
  if(lastSelected!==key){next?.scrollIntoView?.({block:'nearest',inline:'nearest'});lastSelected=key}
}
function queueNavRender(){if(navFrame)return;navFrame=requestAnimationFrame(()=>{navFrame=0;renderNavSelection()})}
window.addEventListener('message',({data:d})=>{if(!d||typeof d!=='object')return;
 if(d.action==='m459State'){state.mode='ingame';moveIndicator.style.display='none';state.tabs=d.tabs||[];state.tab=d.tab||1;state.group=d.group||1;state.focus=d.focus||1;state.level=Number(d.level)||0;state.catPick=d.catPick||state.tab;state.groupPick=d.groupPick||state.group;state.editing=d.edit||0;state.overlay=d.overlay||{visible:false,binds:[]};state.setup=d.setup===true;state.openKey=d.openKey||'DELETE';state.setupCandidate=d.setupCandidate||'';if(state.setup&&ui.root)ui.root.classList.add('hud-only');render(false);return}
 if(d.action==='m459ToggleStatus'){
  const t=state.tabs[Number(d.tab)-1],r=t?.items?.[Number(d.index)-1];
  if(!r||r.type!=='toggle')return;
  r.value=d.value===true;
  if(typeof d.label==='string')r.label=d.label;
  const bind=(state.overlay?.binds||[]).find(x=>x.id===d.bindId);
  if(bind)bind.status=r.value?'ON':'OFF';
  if(Number(d.tab)===Number(state.tab)&&state.level===2){
    const el=ui.rows.querySelector('.menu-item[data-index="'+Number(d.index)+'"]');
    if(el){
      el.classList.toggle('on',r.value);
      const pill=el.querySelector('.pill');if(pill)pill.textContent=r.value?'ON':'OFF';
      const title=el.querySelector('.item-name');if(title&&title.textContent!==r.label)title.textContent=r.label;
    }
  }
  if(bind){
    const el=[...ui.hud.querySelectorAll('.hr')].find(x=>x.dataset.bindId===d.bindId);
    if(el)syncHudStatus(el.querySelector('.hud-status'),bind.status);
  }
  return;
 }
 if(d.action==='m459Nav'){state.tab=d.tab||state.tab;state.group=d.group||state.group;state.focus=d.focus||state.focus;state.level=d.level===0?0:2;state.catPick=d.catPick||state.catPick;state.groupPick=d.groupPick||state.groupPick;state.last=d.last||state.last;queueNavRender();return}
 if(d.action==='m459Notify'){notify(d.message||'', d.kind);return}
 if(d.action==='m459Position'){ui.root.style.transform='translate('+(d.x||0)+'px,'+(d.y||0)+'px)';return}
 if(d.action==='m459HudMode'){ui.root.classList.toggle('hud-only',state.setup===true||d.menuVisible===false);return}
 if(d.action==='m459Search'){state.search=d.query||'';state.searchEditing=d.editing===true;render(true);return}
});
window.M459Nexus={setData:d=>{Object.assign(state,d);if(state.mode==='browser'){try{const savedKey=localStorage.getItem('459MenuOpenKey');if(savedKey)state.openKey=savedKey}catch(_e){}}render(true)},state,move,enter,back,shiftGroup,notify,menuRows,acceptSetupKey};
})();



(function(){
  if (window.__m459PublicPeekInstalled) return;
  window.__m459PublicPeekInstalled=true;
  const style=document.createElement('style');
  style.id='m459-public-peek-style';
  style.textContent=`
#m459-player-peek{position:fixed;left:620px;top:240px;width:318px;max-width:calc(100vw - 20px);z-index:9991;
  padding:0 0 10px;display:none;box-sizing:border-box;pointer-events:none;border:1px solid rgba(171,125,209,.42);
  border-radius:7px;background:linear-gradient(150deg,rgba(21,19,29,.95),rgba(9,10,17,.95));
  box-shadow:0 16px 45px rgba(0,0,0,.36),0 0 16px rgba(148,63,204,.14);
  color:#eeeaf5;font:12px Arial,Helvetica,sans-serif;letter-spacing:0;overflow:hidden;}
#m459-player-peek .peek-head{padding:12px 14px 10px;border-bottom:1px solid rgba(156,118,183,.23);display:flex;gap:10px;align-items:center;}
#m459-player-peek .peek-marker{height:25px;width:3px;border-radius:8px;background:#ba79ff;box-shadow:0 0 10px #8f42c5;}
#m459-player-peek .peek-title{min-width:0;flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font-weight:800;font-size:15px;color:#fbf8ff;}
#m459-player-peek .peek-id{font-size:10px;color:#bda5d6;font-weight:700;}
#m459-player-peek .peek-row{display:flex;justify-content:space-between;align-items:baseline;gap:12px;padding:6px 14px;min-height:27px;}
#m459-player-peek .peek-label{color:#9996aa;font-weight:750;font-size:10px;letter-spacing:.6px;white-space:nowrap;}
#m459-player-peek .peek-value{color:#ece8f5;font-weight:650;font-size:11px;text-align:right;overflow:hidden;text-overflow:ellipsis;}
#m459-player-peek .peek-alive{color:#74e5a7;}
#m459-player-peek .peek-section{padding:12px 14px 5px;margin-top:3px;font-weight:800;color:#b49acb;font-size:9px;letter-spacing:1.5px;}
#m459-player-peek .peek-bar{height:6px;border-radius:8px;background:#2e293a;overflow:hidden;margin:0 14px 7px;}
#m459-player-peek .peek-bar > span{display:block;height:100%;border-radius:8px;transition:none;}
#m459-player-peek .peek-bar.health>span{background:linear-gradient(90deg,#8a55d4,#ba81ff)}
#m459-player-peek .peek-bar.armor>span{background:linear-gradient(90deg,#417ba9,#84d9ff)}
#m459-player-peek .peek-foot{margin:6px 14px 0;padding-top:9px;border-top:1px solid rgba(160,145,179,.19);font-size:9px;color:#8e899d;}
body.m459-await-key #m459-player-peek{display:none!important}
/* Keep the main category screen compact; avoid an extra instruction bar. */
body.m459-on-home #menu-path{display:none!important}
#m459-player-peek .peek-bar > span{transition:none}

`;
  document.head.appendChild(style);
  const p=document.createElement('aside');p.id='m459-player-peek';
  p.setAttribute('aria-label','Selected player status');
  const rows=(label,key,extra='')=>`<div class="peek-row"><span class="peek-label">${label}</span><span class="peek-value ${extra}" data-k="${key}">—</span></div>`;
  p.innerHTML=`<div class="peek-head"><span class="peek-marker"></span><span class="peek-title" data-k="name">Player</span><span class="peek-id" data-k="sid"></span></div>
    ${rows('STATUS','status','peek-alive')}
    <div class="peek-section">VITALS</div>${rows('HEALTH','health')}<div class="peek-bar health"><span style="width:0%"></span></div>
    ${rows('ARMOR','armor')}<div class="peek-bar armor"><span style="width:0%"></span></div>
    <div class="peek-section">SESSION</div>
    ${rows('SPEED','speed')}${rows('DISTANCE','distance')}${rows('COORDS','coords')}
    ${rows('JOB','job')}${rows('GRADE','grade')}${rows('RADIO CHANNEL','radio')}
    ${rows('PHONE','phone')}
    `;
  document.body.appendChild(p);
  const fields={}; for(const e of p.querySelectorAll('[data-k]'))fields[e.dataset.k]=e;
  const healthFill=p.querySelector('.peek-bar.health>span'),armorFill=p.querySelector('.peek-bar.armor>span');
  let visibleInGame=true;
  let lastData=null;
  const string=(v)=>String(v===undefined||v===null?'—':v);
  const clamp=(n)=>Math.max(0,Math.min(100,Number(n)||0));
  function position(){
    const menu=document.getElementById('menu-root');if(!menu)return;
    const r=menu.getBoundingClientRect(),w=p.offsetWidth||318,h=p.offsetHeight||480;
    let x=r.right+14;if(x+w>innerWidth-12)x=Math.max(10,r.left-w-14);
    const y=Math.max(10,Math.min(innerHeight-h-10,r.top+180));
    const left=Math.round(x)+'px',top=Math.round(y)+'px';
    if(p.style.left!==left)p.style.left=left;
    if(p.style.top!==top)p.style.top=top;
  }
  function show(d){
    const shouldShow=!!(d&&d.visible&&visibleInGame);
    if(!shouldShow){
      lastData=null;
      if(p.style.display!=='none')p.style.display='none';
      if(p.style.visibility!=='hidden')p.style.visibility='hidden';
      return;
    }
    lastData=d;
    for(const key of ['name','sid','status','health','armor','speed','distance','coords','job','grade','radio','phone']){
      const value=string(d[key]);if(fields[key]&&fields[key].textContent!==value)fields[key].textContent=value;
    }
    const hp=clamp(d.healthPercent)+'%',ap=clamp(d.armorPercent)+'%';
    if(healthFill.style.width!==hp)healthFill.style.width=hp;
    if(armorFill.style.width!==ap)armorFill.style.width=ap;
    const first=p.style.display!=='block'||p.style.visibility==='hidden';
    if(p.style.display!=='block')p.style.display='block';
    if(p.style.visibility!=='visible')p.style.visibility='visible';
    if(first)position();
  }
  window.addEventListener('message',ev=>{
    const d=ev.data;
    if(!d||typeof d!=='object')return;
    if(d.action==='m459PlayerPeek'){show(d);return}
    if(d.action==='m459HudMode'){
      visibleInGame=d.menuVisible!==false;
      if(!visibleInGame) show({visible:false});
      return;
    }
    if(d.action==='m459Position')position();
  });
  window.addEventListener('resize',position);
  window.M459PlayerPeek={show,position,hide:()=>show({visible:false})};
})();

  window.__M459_DUI_READY = true;
})();

/*
 * 459 Startup Key Selector — Extra Compact (#1), matte/no gloss.
 * Appearance only: keeps the original FiveM / Lua key capture, preview,
 * ENTER-to-confirm and BACKSPACE-to-reset handlers unchanged.
 * Insert this AFTER the existing 459 index.html script.
 */
(function () {
  'use strict';
  if (window.__m459CompactSetupApplied) return;
  const dialog = document.querySelector('#m459-key-setup .setup-dialog');
  if (!dialog) return;
  window.__m459CompactSetupApplied = true;

  const style = document.createElement('style');
  style.id = 'm459-extra-compact-key-setup-style';
  style.textContent = `
    #m459-key-setup.visible,
    body.m459-await-key #m459-key-setup {
      background: transparent !important;
      backdrop-filter: none !important;
    }
    #m459-key-setup .setup-dialog {
      box-sizing: border-box !important;
      width: min(286px, calc(100vw - 32px)) !important;
      max-width: 286px !important;
      min-height: 68px !important;
      height: auto !important;
      padding: 10px 13px !important;
      border-radius: 18px !important;
      border: 1px solid #65467e !important;
      background: linear-gradient(115deg, #24182e 0%, #17111f 68%, #120e19 100%) !important;
      box-shadow: 0 23px 56px rgba(0,0,0,.75) !important;
      overflow: hidden !important;
      color: #f6f1fa !important;
      font-family: Arial, Helvetica, sans-serif !important;
      transform: translateY(34vh) !important;
    }
    #m459-key-setup .setup-dialog > :not(.m459-compact-row) { display: none !important; }
    #m459-key-setup .m459-compact-row {
      display: flex !important; align-items: center; justify-content: space-between;
      width: 100%; min-height: 44px; gap: 10px;
    }
    #m459-key-setup .m459-compact-copy { flex: 1 1 auto; min-width: 0; }
    #m459-key-setup .m459-compact-title {
      color: #faf7ff; font: 700 14px/1.2 Arial,Helvetica,sans-serif !important;
      letter-spacing: -.45px; white-space: nowrap;
    }
    #m459-key-setup .m459-compact-help {
      margin-top: 3px; font: 400 10px/1.2 Arial,Helvetica,sans-serif !important;
      color: #ab9bb8; white-space: nowrap;
    }
    #m459-key-setup .m459-compact-tail {
      flex: 0 0 auto; display: flex; align-items: center; gap: 11px;
    }
    #m459-key-setup .m459-compact-divider {
      display: block; width: 1px; height: 32px; background: #654578;
    }
    #m459-key-setup .m459-compact-tail .setup-key-preview {
      box-sizing: border-box !important; display: flex !important;
      align-items: center !important; justify-content: center !important;
      margin: 0 !important; padding: 0 8px !important;
      width: auto !important; min-width: 46px !important; max-width: 64px !important;
      height: 42px !important; min-height: 42px !important;
      border: 1px solid #8e5cb4 !important; border-radius: 12px !important;
      background: #342044 !important;
      color: #f4e9ff !important; box-shadow: none !important;
      font: 750 16px/1 Arial,Helvetica,sans-serif !important;
      letter-spacing: -.65px !important;
      overflow: hidden !important; white-space: nowrap !important;
      text-overflow: clip !important;
    }
    #m459-key-setup .setup-key-preview:empty::before {
      content: '—'; font-size: 16px; color: #b69ac9;
    }
    #m459-key-setup .m459-compact-tail .setup-key-preview.m459-long-key {
      font-size: 8px !important; letter-spacing: -.3px !important;
    }
    #m459-key-setup .m459-compact-tail .setup-key-preview.m459-very-long-key {
      font-size: 7px !important; letter-spacing: -.3px !important;
    }
    @media (max-height: 570px) {
      #m459-key-setup .setup-dialog { transform: translateY(22vh) !important; }
    }
    @media (max-width: 400px) {
      #m459-key-setup .setup-dialog { padding: 9px 11px !important; }
      #m459-key-setup .m459-compact-title { font-size: 13px !important; }
      #m459-key-setup .m459-compact-tail { gap: 8px; }
      #m459-key-setup .m459-compact-tail .setup-key-preview {
        width: 42px !important; min-width: 42px !important; height: 38px !important; min-height: 38px !important;
      }
    }
  `;
  document.head.appendChild(style);

  // Reuse the ORIGINAL key preview node because the page's render() writes
  // selected key names to this exact element.
  const keyPreview = dialog.querySelector('.setup-key-preview');
  if (!keyPreview) return;
  const row = document.createElement('div');
  row.className = 'm459-compact-row';
  const copy = document.createElement('div');
  copy.className = 'm459-compact-copy';
  const title = document.createElement('div');
  title.className = 'm459-compact-title';
  title.textContent = 'Choose Menu Key';
  const help = document.createElement('div');
  help.className = 'm459-compact-help';
  help.textContent = 'Press any key';
  copy.append(title, help);
  const tail = document.createElement('div');
  tail.className = 'm459-compact-tail';
  const divider = document.createElement('span');
  divider.className = 'm459-compact-divider';
  divider.setAttribute('aria-hidden', 'true');
  keyPreview.setAttribute('aria-label', 'Chosen menu key');
  tail.append(divider, keyPreview);
  row.append(copy, tail);
  dialog.appendChild(row);

  // No keyboard listeners are installed; the original page and Lua remain
  // the only owners of key handling. Only keep long key names fitting.
  const sizeKey = () => {
    const len = keyPreview.textContent.trim().length;
    keyPreview.classList.toggle('m459-long-key', len > 4);
    keyPreview.classList.toggle('m459-very-long-key', len > 8);
    help.textContent = len ? 'Enter to confirm' : 'Press any key';
  };
  new MutationObserver(sizeKey).observe(keyPreview, { childList: true, characterData: true, subtree: true });
  sizeKey();
})();


;
/* Independent hosted HUD. No GTA text natives and no new render surface. */
(function () {
 'use strict';
 if (window.M459OverlayHud) return;
 const make=(tag,cls,text)=>{const el=document.createElement(tag);el.className=cls||'';if(text!==undefined)el.textContent=String(text);return el};
 const style=make('style');
 style.textContent=`
 #m459-spectators,#m459-freecam-hud{pointer-events:none;position:fixed;z-index:1100;font-family:Arial,Helvetica,sans-serif;color:#f4f2f8}
 #m459-spectators[hidden],#m459-freecam-hud[hidden]{display:none!important}
 #m459-spectators{top:24px;left:auto;right:clamp(12px,22.7vw,calc(100vw - 242px));width:230px;max-width:calc(100vw - 48px);background:rgba(16,17,20,.96);border-radius:6px;box-shadow:0 5px 18px #0003;overflow:hidden;font-size:12px}
 #m459-spectators .hud-header{display:flex;align-items:center;gap:7px;height:32px;padding:0 8px;border-bottom:2px solid var(--ui-main,#a65aff);font-size:14px;font-weight:400}
 #m459-spectators .hud-icon{font-size:18px;line-height:16px}
 #m459-spectators .hud-count{margin-left:auto;font-size:11px;color:#b9adc9}
 #m459-spectators .hud-rows{padding:4px 0}
 #m459-spectators .hr{display:grid;grid-template-columns:minmax(0,1fr) auto auto;column-gap:6px;align-items:center;min-height:26px;padding:4px 8px;line-height:18px}
 #m459-spectators .hud-label{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
 #m459-spectators .hud-key{color:#b9adc9;font-size:11px;font-variant-numeric:tabular-nums}
 #m459-spectators .hud-admin{font-size:10px;color:#c58aff;font-weight:bold;letter-spacing:.4px}
 #m459-spectators .hud-empty{padding:9px 10px;color:#aaa2b7;font-size:11px;line-height:17px}
 #m459-spectators .hud-role-unknown{color:#99909f;font-size:9px;font-weight:normal}
 #m459-aim-fov{pointer-events:none;position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);border:2px solid #c58aff;border-radius:50%;box-sizing:border-box;background:transparent;z-index:1050}
 #m459-aim-fov[hidden]{display:none!important}
 #m459-freecam-hud{inset:0;text-align:center;text-shadow:0 1px 3px #000,0 0 3px #000}
 #m459-freecam-hud .m459-freecam-crosshair{position:absolute;top:49%;left:50%;transform:translate(-50%,-50%);font-size:20px;line-height:1}
 #m459-freecam-hud .m459-freecam-options{position:absolute;top:78%;left:50%;transform:translateX(-50%);width:min(480px,90vw);display:grid;gap:.5vh}
 #m459-freecam-hud .m459-freecam-option{font-size:clamp(12px,1.7vh,19px);line-height:3.1vh;color:rgba(210,210,210,.65);white-space:nowrap}
 #m459-freecam-hud .m459-freecam-option[data-selected="true"]{font-size:clamp(14px,2.1vh,23px);color:#fff}
 `;
 document.head.appendChild(style);
 const cam=make('div');cam.id='m459-freecam-hud';cam.hidden=true;
 const list=make('div');list.id='m459-spectators';list.hidden=true;
 const aim=document.getElementById('m459-fov-ring')||make('div');aim.id='m459-aim-fov';aim.hidden=true;
 document.body.append(cam,list,aim);
 let lastMessage=0;
 function update(data){
  if(!data||typeof data!=='object')return;
  lastMessage=Date.now();
  if(data.aim && window.M459FovPicker){window.M459FovPicker.updateRing(data.aim);}
  else if(data.aim){
   const cfg=data.aim, size=Number(cfg.radius);
   const pixels=cfg.unit==='px';const radius=Number.isFinite(size)?Math.max(1,pixels?size:Math.min(45,size)):(pixels?150:15);
   aim.hidden=cfg.visible!==true;
   aim.style.width=(radius*2)+(pixels?'px':'vh');aim.style.height=(radius*2)+(pixels?'px':'vh');
   aim.style.borderColor=typeof cfg.color==='string'&&/^#[0-9a-fA-F]{6}$/.test(cfg.color)?cfg.color:'#c58aff';
  }
  if(data.freecam){
   const fc=data.freecam, options=Array.isArray(fc.options)?fc.options.slice(0,10):[];
   cam.hidden=fc.visible!==true||options.length===0;cam.replaceChildren();
   if(!cam.hidden){
    cam.append(make('div','m459-freecam-crosshair','•'));
    const rows=make('div','m459-freecam-options');
    const selected=Math.max(1,Math.min(options.length,Math.floor(Number(fc.selected)||1)));
    options.forEach((name,i)=>{const row=make('div','m459-freecam-option',(i+1===selected?'— ':'')+String(name).slice(0,100)+(i+1===selected?' —':''));row.dataset.selected=String(i+1===selected);rows.append(row)});
    cam.append(rows);
   }
  }
  if(data.spectators){
   const spec=data.spectators;list.hidden=spec.visible!==true;list.replaceChildren();
   if(!list.hidden){
    const estimated=spec.status==='possible', available=estimated||spec.status==='ready';
    const players=available&&Array.isArray(spec.players)?spec.players:[];
    const header=make('div','hud-header');header.append(make('span','hud-icon','◉'),make('span','',estimated?'Possible spectators':'Spectators'),make('span','hud-count',available?players.length:'—'));
    const rows=make('div','hud-rows');
    if(!available) rows.append(make('div','hud-empty',spec.status==='waiting'?'Waiting for spectator data':'Client scan unavailable'));
    else if(!players.length)rows.append(make('div','hud-empty',estimated?'No possible spectators detected':'No spectators'));
    else {
     players.slice(0,12).forEach(player=>{
      const row=make('div','hr'),name=make('span','hud-label',String(player.name||'Unknown').slice(0,80));
      name.title=String(player.name||'Unknown');row.append(name,make('span','hud-key','#'+String(player.id??'?').slice(0,10)));
      if(player.isAdmin===true){const badge=make('span','hud-admin','ADMIN');badge.title='Admin ID present in the received txAdmin roster';row.append(badge)}
      else if(player.adminKnown===false){const badge=make('span','hud-admin hud-role-unknown','ROLE ?');badge.title='Staff status unavailable';row.append(badge)}
      rows.append(row);
     });
     if(players.length>12)rows.append(make('div','hud-empty','+'+(players.length-12)+' more'));
    }
    list.append(header,rows);
    if(estimated)list.append(make('div','hud-empty','Client estimate · streamed players only'));
   }
  }
 }
 window.addEventListener('message',event=>{if(event.data&&event.data.action==='m459Overlays')update(event.data)});
 setInterval(()=>{if(Date.now()-lastMessage>2500){cam.hidden=true;list.hidden=true;aim.hidden=true}},500);
 window.M459OverlayHud={update};
})();

/* 459 ESP canvas: draws projected endpoints without sprite rotation or GTA draw limits. */
(()=>{
 const canvas=document.createElement('canvas');
 canvas.id='m459-esp-canvas';
 Object.assign(canvas.style,{position:'fixed',inset:'0',width:'100vw',height:'100vh',pointerEvents:'none',zIndex:'1040'});
 document.body.appendChild(canvas);
 const ctx=canvas.getContext('2d');
 if(!ctx)return;
 let last=0,visible=false;
 function clear(){ctx.clearRect(0,0,canvas.width,canvas.height);visible=false;}
 function update(data){
  if(!data||data.action!=='m459Esp')return;
  if(data.enabled!==true){clear();return;}
  const w=window.innerWidth,h=window.innerHeight,dpr=Math.max(1,Math.min(3,window.devicePixelRatio||1));
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
  }
  ctx.setTransform(1,0,0,1,0,0);clear();ctx.setTransform(dpr,0,0,dpr,0,0);
  const value=Number(data.thickness);
  ctx.lineWidth=Math.max(1,1.3*(Number.isFinite(value)?Math.max(.5,Math.min(5,value)):1));
  ctx.strokeStyle='#ffffff';ctx.lineCap='round';ctx.lineJoin='round';
  ctx.beginPath();
  for(const line of (Array.isArray(data.lines)?data.lines:[]).slice(0,4096)){
   const {x1,y1,x2,y2}=line||{};
   if(![x1,y1,x2,y2].every(Number.isFinite))continue;
   if([x1,y1,x2,y2].some(v=>v<-.01||v>1.01))continue;
   ctx.moveTo(x1*w,y1*h);ctx.lineTo(x2*w,y2*h);
  }
  ctx.stroke();last=Date.now();visible=true;
 }
 window.addEventListener('message',event=>{
  let data=event.data;
  if(typeof data==='string'){try{data=JSON.parse(data)}catch{return}}
  update(data);
 });
 window.addEventListener('resize',clear);
 setInterval(()=>{if(visible&&Date.now()-last>400)clear()},100);
})();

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
