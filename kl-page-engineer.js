(function () {
// <kl-section> — Kashlux redesign (kl-page-engineer.js) for the Wix editor. GENERATED FILE: don't edit it in Wix.
// Source: design/build/wix/kl-section.template.js + design/build/wix_sections.py (run after build.py).
//
// Editor: Add → Embed Code → Custom Element
//   Source: Velo file → public/custom-elements/kl-page-engineer.js
//   Tag name: kl-section
//   Attributes:
//     name  optional. Empty = the whole page. Or one or more parts (comma-separated): page
//     lang  ru (default) or uz; empty = take the page language
// Guide: docs/WIX-SECTIONS.md
//
// Section "consult" (request form) emits "kl-lead" with { name, phone, topics, message }.
// Page code saves it with backend/leads.web.js and sets the attribute status = "sent" or "error".

// Every Kashlux file (page, home, header/footer) shares one registry and one tag definition: Wix gives all custom
// elements the same tag (wix-default-custom-element), so whichever file loads first defines it and each element
// takes its own content from the registry (header/footer = "shell", anything else = "page").
const REG = (window.KL_REG = window.KL_REG || {});
REG['page'] = {"css":":host{--navy:#211E36;--navy-2:#2B2745;--orange:#E08F45;--orange-deep:#C9752C;--white:#FFFFFF;--grey:#DFDFDE;--grey-2:#ECECEB;--ink:#211E36;--muted:#6E6B7B;--line:rgba(33,30,54,.12);--head:\"Manrope\",system-ui,sans-serif;--body:\"Manrope\",system-ui,sans-serif;--gutter:clamp(16px,4vw,56px);--max:1320px;--r:8px;}*{box-sizing:border-box;margin:0;padding:0}:host{scroll-behavior:smooth}.kl-body{background:var(--grey-2);color:var(--ink);font-family:var(--body);font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}img{display:block;max-width:100%}a{color:inherit;text-decoration:none}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}svg{display:block;fill:var(--navy)}.wrap{max-width:var(--max);margin:0 auto;padding:0 var(--gutter)}.eyebrow{display:inline-flex;align-items:center;gap:10px;font-size:12px;letter-spacing:.18em;text-transform:uppercase;font-weight:600;color:var(--orange)}.eyebrow::before{content:\"\";width:22px;height:2px;background:currentColor}h1,h2,h3,h4{font-family:var(--head);font-weight:800;letter-spacing:-.01em;line-height:1.08}.h-section{font-size:clamp(30px,4vw,54px)}.h-section em{font-style:normal;color:var(--orange)}.lead{font-size:clamp(16px,1.2vw,18px);color:var(--muted);max-width:52ch}.btn{display:inline-flex;align-items:center;gap:12px;padding:16px 24px;font-size:14px;font-weight:600;border-radius:var(--r);transition:.25s;white-space:nowrap}.btn-orange{background:var(--orange);color:var(--navy)}.btn-orange:hover{background:var(--orange-deep)}.btn-line{border:1.5px solid currentColor}.btn-line:hover{background:var(--white);color:var(--navy);border-color:var(--white)}.arrow{width:18px;height:18px;transition:transform .25s}.btn:hover .arrow{transform:translate(3px,-3px)}.pat-fill{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='80' viewBox='0 0 1 2'%3E%3Cg%3E%3Cpath d='M0 .5L.5 0H1L.5 .5V1H0Z' fill='%23211E36'/%3E%3Cpath d='M1 .5L1.5 0H2L1.5 .5V1H1Z' fill='%23211E36' transform='translate(-1 0)'/%3E%3Cpath d='M0 1.5L.5 1H1L.5 1.5V2H0Z' fill='%23E08F45'/%3E%3C/g%3E%3C/svg%3E\");background-size:40px 80px}.pat-line{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 2 2'%3E%3Cpath d='M0 1L1 0H2L1 1V2H0Z' fill='none' stroke='%23E08F45' stroke-width='.018'/%3E%3C/svg%3E\");background-size:120px 120px}header{position:fixed;inset:0 0 auto;z-index:50;background:rgba(255,255,255,.96);backdrop-filter:blur(12px);transition:box-shadow .3s}header.solid{box-shadow:0 1px 0 var(--line)}.nav{display:flex;align-items:center;justify-content:space-between;height:80px;gap:24px}.logo svg{height:20px;width:auto}.menu{display:flex;gap:30px;font-size:14px;font-weight:500}.menu a{position:relative;padding:6px 0}.menu a::after{content:\"\";position:absolute;left:0;bottom:0;height:2px;width:0;background:var(--orange);transition:width .25s}.menu a:hover::after{width:100%}.nav-right{display:flex;align-items:center;gap:16px;font-size:13px}.lang{display:flex;background:var(--grey-2);border-radius:var(--r);padding:3px}.lang button{padding:5px 10px;border-radius:6px;font-size:12px;font-weight:600;color:var(--muted)}.lang button.on{background:var(--navy);color:var(--white)}.phone{font-weight:600;white-space:nowrap}.burger{display:none;width:44px;height:44px;border-radius:var(--r);background:var(--navy);color:#fff;place-items:center}.burger i{display:block;width:16px;height:2px;background:currentColor;box-shadow:0 5px 0 currentColor,0 -5px 0 currentColor}.hero{padding:80px 0 0;background:var(--white)}.hero-grid{display:grid;grid-template-columns:1.05fr 1fr;min-height:calc(100svh - 80px)}.hero-panel{position:relative;background:var(--navy);color:var(--white);padding:clamp(40px,6vw,88px) clamp(24px,5vw,72px);display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}.hero-panel .pat-line{position:absolute;right:-40px;top:-20px;width:360px;height:260px;opacity:.9;-webkit-mask-image:linear-gradient(225deg,#000 30%,transparent 80%);mask-image:linear-gradient(225deg,#000 30%,transparent 80%)}.hero h1{font-size:clamp(32px,3.9vw,58px);position:relative;margin-top:28px}.hero h1 span{color:var(--orange);display:block}.hero .sub{font-family:var(--body);font-weight:700;font-size:clamp(18px,1.6vw,22px);margin-top:22px;opacity:.9}.hero p.desc{max-width:46ch;opacity:.7;margin-top:14px}.hero-ctas{display:flex;gap:12px;flex-wrap:wrap;margin-top:34px}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:56px;padding-top:26px;border-top:1px solid rgba(255,255,255,.15)}.stats b{display:block;font-family:var(--head);font-weight:800;font-size:clamp(28px,3vw,44px);line-height:1;color:var(--orange)}.stats span{font-size:13px;opacity:.7;display:block;margin-top:8px}.hero-media{position:relative;overflow:hidden;background:var(--grey)}.hero-media img{width:100%;height:100%;object-fit:cover}.hero-media .chip{position:absolute;left:24px;bottom:24px;background:var(--white);border-radius:var(--r);padding:14px 18px;display:flex;gap:14px;align-items:center;font-size:13px;box-shadow:0 10px 30px rgba(33,30,54,.18)}.hero-media .chip b{font-family:var(--head);font-size:15px;display:block}.hero-media .chip svg{width:38px;height:38px}.brands{background:var(--orange);color:var(--navy);overflow:hidden;padding:18px 0}.track{display:flex;gap:56px;width:max-content;animation:marquee 34s linear infinite;align-items:center}.track span{font-family:var(--head);font-weight:800;font-size:22px;white-space:nowrap;text-transform:uppercase}.track svg{width:18px;height:18px}@keyframes marquee{to{transform:translateX(-50%)}}section{padding:clamp(72px,10vw,130px) 0}.sec-head{display:flex;justify-content:space-between;align-items:end;gap:40px;margin-bottom:clamp(36px,5vw,64px);flex-wrap:wrap}.sec-head .eyebrow{margin-bottom:18px}.catalog{background:var(--grey-2)}.bento{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:250px;gap:14px}.cat{position:relative;background:var(--white);border-radius:var(--r);overflow:hidden;padding:26px;display:flex;flex-direction:column;justify-content:space-between;transition:transform .3s,box-shadow .3s}.cat:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(33,30,54,.12)}.cat .ico{width:46px;height:46px;color:var(--orange)}.cat h3{font-size:20px;position:relative;z-index:2}.cat p{font-size:13px;color:var(--muted);margin-top:6px;position:relative;z-index:2;max-width:28ch}.cat .go{position:absolute;top:22px;right:22px;width:38px;height:38px;border-radius:var(--r);background:var(--grey-2);display:grid;place-items:center;transition:.25s;z-index:3}.cat:hover .go{background:var(--orange);color:#fff}.cat .go svg{width:16px;height:16px}.cat img.prod{position:absolute;right:-4%;bottom:-4%;width:48%;max-height:80%;object-fit:contain;transition:transform .5s}.cat:hover img.prod{transform:scale(1.05)}.cat.big{grid-column:span 2;grid-row:span 2;background:var(--navy);color:var(--white)}.cat.big h3{font-size:clamp(28px,3vw,40px)}.cat.big p{color:rgba(255,255,255,.65);font-size:15px;max-width:36ch}.cat.big .go{background:rgba(255,255,255,.1)}.cat.big .bigimg{position:absolute;inset:0;background:url(https://static.wixstatic.com/media/a8ce0d_cc5054ebce66467a995f85ecab68b9af~mv2.jpg/v1/fill/w_1200,h_1100,al_c,q_80,enc_auto/c.jpg) center/cover;opacity:.35;transition:opacity .4s,transform .8s}.cat.big:hover .bigimg{opacity:.5;transform:scale(1.04)}.cat.big::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(33,30,54,.2),rgba(33,30,54,.9))}.cat.big>*{position:relative;z-index:2}.cat.big>.go{position:absolute}.cat.big .bigimg{z-index:0}.cat.big .tagrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}.cat.big .tagrow span{font-size:12px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.12)}.cat.wide{grid-column:span 2}.finish{background:var(--white)}.finish-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(40px,6vw,96px);align-items:center}.finish-stage{aspect-ratio:1/1;background:var(--grey-2);border-radius:var(--r);position:relative;display:grid;place-items:center;overflow:hidden}.finish-stage .pat-line{position:absolute;inset:auto -60px -60px auto;width:300px;height:300px;opacity:.5}.finish-stage svg.tap{width:68%;height:auto;position:relative}.finish-stage .tag{position:absolute;left:24px;top:22px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}.finish-stage .tag b{display:block;font-family:var(--head);font-size:20px;letter-spacing:0;text-transform:none;color:var(--navy);margin-top:4px}.swatches{display:flex;gap:10px;margin:30px 0 36px;flex-wrap:wrap}.sw{display:flex;align-items:center;gap:10px;padding:8px 16px 8px 8px;border:1.5px solid var(--line);border-radius:var(--r);font-size:14px;font-weight:600;transition:.2s}.sw i{width:28px;height:28px;border-radius:6px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)}.sw.on{border-color:var(--orange);background:#FDF4EC}.specs{display:grid;grid-template-columns:1fr 1fr;gap:12px}.specs div{padding:16px 18px;background:var(--grey-2);border-radius:var(--r)}.specs dt{font-size:12px;color:var(--muted)}.specs dd{font-family:var(--head);font-weight:700;font-size:17px;margin-top:2px}.projects{background:var(--navy);color:var(--white)}.projects .lead{color:rgba(255,255,255,.65)}.proj-ctrl{display:flex;gap:10px}.proj-ctrl button{width:52px;height:52px;border-radius:var(--r);background:rgba(255,255,255,.08);display:grid;place-items:center;transition:.25s;font-size:18px}.proj-ctrl button:hover{background:var(--orange)}.rail{display:grid;grid-auto-flow:column;grid-auto-columns:min(78vw,440px);gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 var(--gutter) 6px;scrollbar-width:none;margin-left:max(0px,calc((100vw - var(--max))/2))}.rail::-webkit-scrollbar{display:none}.proj{scroll-snap-align:start;background:var(--navy-2);border-radius:var(--r);overflow:hidden}.proj figure{aspect-ratio:4/4.4;overflow:hidden;position:relative}.proj img{width:100%;height:100%;object-fit:cover;transition:transform .8s}.proj:hover img{transform:scale(1.05)}.proj .star{position:absolute;top:16px;left:16px;font-size:12px;font-weight:600;background:var(--orange);padding:6px 12px;border-radius:6px}.proj .meta{padding:20px 22px 24px;display:flex;justify-content:space-between;align-items:end;gap:12px}.proj h3{font-size:22px}.proj p{font-size:14px;color:rgba(255,255,255,.55);margin-top:4px}.proj .meta svg{width:22px;height:22px;color:var(--orange);flex:none}.services{background:var(--grey-2)}.svc{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.svc article{background:var(--white);border-radius:var(--r);padding:30px 26px 32px;display:flex;flex-direction:column;transition:.3s}.svc article:hover{background:var(--navy);color:var(--white)}.svc article:hover p{color:rgba(255,255,255,.65)}.svc .ico{width:44px;height:44px;color:var(--orange)}.svc h3{font-size:20px;margin:34px 0 12px}.svc p{font-size:14px;color:var(--muted);flex:1}.svc a{display:inline-flex;gap:8px;align-items:center;margin-top:22px;font-size:14px;font-weight:600;color:var(--orange)}.svc .sub{font-family:var(--head);font-size:10px;letter-spacing:.3em;color:var(--orange);margin-top:6px;font-weight:700}.story{background:var(--orange);color:var(--navy);position:relative;overflow:hidden}.story .pat-line{position:absolute;right:0;top:0;width:52%;height:62%;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 2 2'%3E%3Cpath d='M0 1L1 0H2L1 1V2H0Z' fill='none' stroke='%23211E36' stroke-width='.012'/%3E%3C/svg%3E\");background-size:160px 160px;-webkit-mask-image:linear-gradient(200deg,#000 20%,transparent 75%);mask-image:linear-gradient(200deg,#000 20%,transparent 75%)}.story-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(40px,6vw,96px);align-items:end;position:relative}.story h2{font-size:clamp(40px,6vw,88px);line-height:1}.story blockquote{font-family:var(--body);font-weight:700;font-size:clamp(20px,2vw,26px);line-height:1.3;margin:28px 0 18px;max-width:30ch}.story p{max-width:50ch;color:rgba(33,30,54,.8)}.timeline{display:grid;gap:10px}.timeline div{display:grid;grid-template-columns:120px 1fr;gap:18px;align-items:center;background:var(--white);border-radius:var(--r);padding:18px 22px}.timeline b{font-family:var(--head);font-size:20px;color:var(--orange)}.timeline span{font-size:15px}.timeline div:last-child{background:var(--navy);color:var(--white)}.showrooms{background:var(--white)}.sr-grid{display:grid;grid-template-columns:360px 1fr;gap:20px}.sr-list{display:grid;gap:10px;align-content:start}.sr-list button{text-align:left;padding:20px 22px;border-radius:var(--r);background:var(--grey-2);transition:.25s;display:flex;justify-content:space-between;align-items:center;gap:12px}.sr-list button:hover{background:var(--grey)}.sr-list button.on{background:var(--navy);color:var(--white)}.sr-list h4{font-size:18px}.sr-list p{font-size:13px;margin-top:2px;opacity:.65}.sr-list svg{width:20px;height:20px;color:var(--orange);flex:none}.sr-card{position:relative;min-height:500px;border-radius:var(--r);overflow:hidden;background:var(--navy)}.sr-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .4s}.sr-info{position:absolute;left:20px;right:20px;bottom:20px;z-index:2;background:var(--white);border-radius:var(--r);padding:24px;display:grid;grid-template-columns:1fr 1fr auto;gap:24px;align-items:center}.sr-info dt{font-size:12px;color:var(--muted);margin-bottom:4px}.sr-info dd{font-size:15px;font-weight:500;line-height:1.5}.consult{background:var(--navy);color:var(--white);position:relative;overflow:hidden}.consult .pat-fill{position:absolute;left:0;bottom:0;width:100%;height:80px;opacity:1}.consult-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(40px,6vw,96px);position:relative;padding-bottom:60px}.consult .lead{color:rgba(255,255,255,.65)}form{display:grid;grid-template-columns:1fr 1fr;gap:16px;background:var(--white);color:var(--navy);border-radius:var(--r);padding:clamp(22px,3vw,36px)}.field{display:flex;flex-direction:column;gap:6px}.field.full{grid-column:1/-1}.field>label{font-size:13px;font-weight:600}.field input,.field textarea{font:inherit;font-size:16px;background:var(--grey-2);border:1.5px solid transparent;padding:13px 14px;color:var(--navy);outline:none;border-radius:var(--r)}.field textarea{resize:none;height:96px}.field input:focus,.field textarea:focus{border-color:var(--orange);background:#fff}.chips{display:flex;gap:8px;flex-wrap:wrap}.chips label{font-size:14px;cursor:pointer}.chips input{display:none}.chips span{display:inline-block;padding:9px 14px;border:1.5px solid var(--line);border-radius:var(--r);transition:.2s}.chips input:checked+span{background:var(--orange);color:#fff;border-color:var(--orange)}.form-note{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;font-size:12px;color:var(--muted)}.sent{grid-column:1/-1;display:none;padding:14px 16px;background:#FDF4EC;color:var(--orange-deep);font-weight:600;border-radius:var(--r)}.contact-mini{margin-top:40px;display:grid;gap:10px}.contact-mini a{display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,.06);border-radius:var(--r);padding:16px 20px;font-family:var(--head);font-weight:700;font-size:18px;transition:.25s}.contact-mini a:hover{background:var(--orange)}.contact-mini small{font-family:var(--body);font-size:12px;opacity:.6;font-weight:500}.system{background:var(--grey)}.sys-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.sys-card{background:var(--white);border-radius:var(--r);padding:26px}.sys-card h4{font-family:var(--body);font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:18px;font-weight:600}.pal{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.pal div{aspect-ratio:1/1.2;border-radius:6px;padding:8px;display:flex;flex-direction:column;justify-content:flex-end;font-size:10px;font-weight:600;line-height:1.3;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}.logos{display:grid;grid-template-columns:1fr 1fr;gap:8px}.logos div{border-radius:6px;display:grid;place-items:center;height:84px;padding:14px}.logos svg{max-height:100%;width:auto;max-width:100%}.sub-logo{display:flex;flex-direction:column;align-items:center;gap:4px}.sub-logo svg{height:16px}.sub-logo span{font-family:var(--head);font-size:8px;letter-spacing:.42em;font-weight:700;color:var(--orange)}footer{background:var(--navy);color:var(--white);padding:80px 0 30px}.foot-top{display:flex;justify-content:space-between;align-items:end;gap:30px;margin-bottom:56px;flex-wrap:wrap}.foot-top .bigword svg{width:min(680px,80vw);height:auto}.foot-top .k svg{width:90px;height:auto}.foot-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:36px;padding-bottom:44px;border-bottom:1px solid rgba(255,255,255,.12)}.foot-grid h5{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--orange);margin-bottom:16px;font-weight:600}.foot-grid a{display:block;font-size:15px;margin-bottom:9px;opacity:.8}.foot-grid a:hover{opacity:1;color:var(--orange)}.foot-bottom{display:flex;justify-content:space-between;padding-top:24px;font-size:13px;opacity:.5;gap:20px;flex-wrap:wrap}.ribbon{position:fixed;left:16px;bottom:16px;z-index:60;background:var(--orange);color:var(--navy);font-size:12px;font-weight:600;padding:10px 16px;border-radius:var(--r);display:flex;gap:10px;align-items:center;box-shadow:0 10px 30px rgba(33,30,54,.25)}.ribbon a{font-weight:800}.rv{opacity:0;transform:translateY(24px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1)}.rv.in{opacity:1;transform:none}.drawer{position:fixed;inset:0;z-index:70;background:var(--navy);color:var(--white);padding:18px var(--gutter);display:flex;flex-direction:column;transform:translateX(100%);transition:transform .45s cubic-bezier(.7,0,.2,1)}.drawer.open{transform:none}.drawer .top{display:flex;justify-content:space-between;align-items:center;height:44px}.drawer .top svg{height:18px;width:auto}.drawer nav{display:flex;flex-direction:column;margin-top:48px}.drawer nav a{font-family:var(--head);font-weight:800;font-size:30px;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.1)}.drawer .burger{display:grid;background:var(--orange)}@media (max-width:1080px){.menu,.phone{display:none}.burger{display:grid}.hero-grid{grid-template-columns:1fr}.hero-media{min-height:340px}.bento{grid-template-columns:repeat(2,1fr)}.svc{grid-template-columns:1fr 1fr}.sr-grid{grid-template-columns:1fr}.sr-list{grid-template-columns:repeat(4,1fr)}.sr-list p{display:none}.sys-grid{grid-template-columns:1fr 1fr}.foot-grid{grid-template-columns:1fr 1fr}}@media (max-width:760px){.nav{height:68px}.hero{padding-top:68px}.lang,.nav-cta{display:none!important}.stats span{font-size:11px}.finish-grid,.story-grid,.consult-grid{grid-template-columns:1fr}.bento{grid-auto-rows:190px;gap:10px}.cat{padding:18px}.cat h3{font-size:16px}.cat p{display:none}.cat .ico{width:36px;height:36px}.cat.big p{display:block}.cat.big .tagrow{display:none}.cat .go{width:32px;height:32px;top:14px;right:14px}.svc{grid-template-columns:1fr}.svc h3{margin-top:22px}.sr-list{display:flex;overflow-x:auto;scrollbar-width:none;margin:0 calc(-1 * var(--gutter));padding:0 var(--gutter)}.sr-list button{flex:0 0 auto;padding:12px 16px}.sr-list svg{display:none}.sr-card{min-height:540px}.sr-info{grid-template-columns:1fr;gap:14px;left:12px;right:12px;bottom:12px}form{grid-template-columns:1fr}.sys-grid{grid-template-columns:1fr}.foot-grid{grid-template-columns:1fr}.proj-ctrl{display:none}.timeline div{grid-template-columns:90px 1fr}.ribbon{left:12px;right:12px;bottom:12px;justify-content:center;font-size:11px}}.heat-art{width:100%;height:100%;min-height:100%;position:absolute;inset:0}.heat-waves path{animation:heatUp 3.2s ease-in-out infinite;opacity:.2}.heat-waves path:nth-child(2n){animation-delay:.7s}.heat-waves path:nth-child(3n){animation-delay:1.4s}@keyframes heatUp{0%{opacity:0;transform:translateY(12px)}45%{opacity:.75}100%{opacity:0;transform:translateY(-14px)}}.heat-snow{animation:heatSnow 9s linear infinite alternate}@keyframes heatSnow{to{transform:translate(8px,16px)}}.rad{background:var(--white);scroll-margin-top:12px}.rad .sec-head{margin-bottom:clamp(24px,3vw,40px)}.rad-card{display:grid;grid-template-columns:1.15fr 1fr;border-radius:14px;overflow:hidden;border:1px solid var(--line)}.rad-card>*{min-width:0}.rad-calc{padding:clamp(22px,3.4vw,48px);display:grid;gap:clamp(24px,2.6vw,36px);align-content:center}.rad-q{border:0;min-width:0}.rad-q legend,.rad-lbl label{font-weight:700;font-size:16px;padding:0}.rad-lbl{display:flex;justify-content:space-between;align-items:baseline;gap:12px}.rad-lbl output{font-family:var(--head);font-weight:800;font-size:28px;line-height:1;font-variant-numeric:tabular-nums}.rad-q input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:32px;margin:12px 0 0;background:none;cursor:pointer;display:block;--p:22%}.rad-q input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:linear-gradient(90deg,var(--orange) var(--p),var(--grey) var(--p))}.rad-q input[type=range]::-moz-range-track{height:8px;border-radius:4px;background:linear-gradient(90deg,var(--orange) var(--p),var(--grey) var(--p))}.rad-q input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;margin-top:-11px;border-radius:50%;background:var(--navy);border:4px solid #fff;box-shadow:0 2px 10px rgba(33,30,54,.35)}.rad-q input[type=range]::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:var(--navy);border:4px solid #fff;box-shadow:0 2px 10px rgba(33,30,54,.35)}.rad-q input[type=range]:focus-visible{outline:2px solid var(--orange);outline-offset:4px;border-radius:8px}.rad-ends{display:flex;justify-content:space-between;font-size:13px;color:var(--muted)}.rad-pick{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.rad-pick label{cursor:pointer;position:relative}.rad-pick input{position:absolute;opacity:0;inset:0}.rad-pick span{display:block;padding:12px 18px;border-radius:var(--r);background:var(--grey-2);border:2px solid transparent;font-weight:600;font-size:15px;transition:background .2s,border-color .2s}.rad-pick label:hover span{background:var(--grey)}.rad-pick input:checked+span{border-color:var(--orange);background:#FDF4EC}.rad-pick input:focus-visible+span{outline:2px solid var(--navy);outline-offset:2px}.rad .rad-res{background:var(--navy);color:var(--white);padding:clamp(22px,3.4vw,48px);display:grid;grid-template-columns:1fr 1fr;gap:16px;align-content:center;border-radius:0}.rad-res>*{grid-column:1/-1;min-width:0}.rad .rad-res .field{grid-column:span 1}.rad-out{padding-bottom:20px;border-bottom:1px solid rgba(255,255,255,.14);margin-bottom:4px}.rad-out>span{font-size:14px;opacity:.75}.rad-out>b{display:block;font-family:var(--head);font-weight:800;font-size:clamp(44px,5vw,68px);line-height:1.1;color:var(--orange);font-variant-numeric:tabular-nums}.rad-out p{opacity:.9}.rad-res .btn{justify-content:center;min-height:54px}.rad-res .field label{color:inherit}.rad-note{font-size:12px;line-height:1.5;opacity:.65}.fe{font-size:13px;line-height:1.4;color:#B3261E;margin-top:2px}.rad-res .fe{color:#FFB4A9}.fe[hidden]{display:none}.field input[aria-invalid=\"true\"]{border-color:#D14343!important}.cat .ask{display:inline-block;font-size:11px;line-height:1;font-weight:700;color:var(--orange-deep);background:#FDF4EC;border-radius:var(--r);padding:6px 9px;margin-bottom:10px}.cat.heat{background:var(--orange)}.cat.heat .ico{color:var(--navy)}.cat.heat p{color:var(--navy);opacity:.85}.cat.heat .ask{background:rgba(255,255,255,.85);color:var(--navy)}.cat.heat .go{background:var(--white)}@media (max-width:1080px){.hero-grid{min-height:0!important}.hero-media{order:-1;min-height:0!important;height:clamp(210px,30svh,420px)}.hero-media .chip,.hero-media .kl-sticker{display:none!important}.hero-panel{padding-top:28px;padding-bottom:32px}.hero h1{margin-top:14px}.hero .sub{margin-top:12px}.hero-ctas{margin-top:22px}.rad-card{grid-template-columns:1fr}}@media (max-width:760px){.hero p.desc{display:none}.hero-ctas .btn{width:100%;justify-content:center;min-height:52px}.rad .rad-res .field{grid-column:1/-1}.rad-pick span{padding:12px 14px}.cat .ask{margin-bottom:6px;padding:5px 7px}}@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.rv{opacity:1;transform:none}}@media (max-width:1320px){.nav-right .phone{display:none}}@media (max-width:1200px){.menu{gap:20px}.nav-right .lang{display:none}}main .btn-navy{background:var(--navy);color:var(--white)}.en-hero{padding:calc(80px + clamp(28px,4vw,48px)) 0 clamp(40px,5vw,64px);background:var(--grey-2)}.en-crumbs{font-size:13px;color:var(--muted);margin-bottom:18px}.en-crumbs a:hover{color:var(--orange)}.en-hero-grid{display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);gap:14px}.en-hero-panel{position:relative;overflow:hidden;background:var(--navy);color:var(--white);border-radius:var(--r);padding:clamp(28px,5vw,64px);min-height:560px;display:flex;flex-direction:column;justify-content:space-between}.en-hero-panel .pat-line{position:absolute;right:-40px;top:-30px;width:360px;height:280px;-webkit-mask-image:linear-gradient(225deg,#000 30%,transparent 80%);mask-image:linear-gradient(225deg,#000 30%,transparent 80%);pointer-events:none}.en-hero h1{font-size:clamp(24px,3.05vw,46px);line-height:1.02;position:relative;max-width:12ch}.en-hero h1 em{font-style:normal;color:var(--orange)}.en-hero .en-sub{position:relative;font-weight:700;font-size:clamp(18px,1.6vw,22px);margin-top:20px}.en-hero .en-desc{position:relative;opacity:.7;max-width:44ch;margin-top:10px}.en-call{position:relative;display:flex;align-items:center;gap:18px;margin-top:34px;background:var(--orange);color:var(--navy);border-radius:var(--r);padding:16px 22px 16px 16px;max-width:440px;transition:transform .35s var(--ease),box-shadow .35s}.en-call:hover{transform:translateY(-3px);box-shadow:0 18px 36px -16px rgba(224,143,69,.7)}.en-call .en-ring{position:relative;flex:none;width:58px;height:58px;border-radius:50%;background:var(--navy);display:grid;place-items:center}.en-call .en-ring svg{width:28px;height:28px;color:var(--orange);animation:en-shake 2.8s var(--ease) infinite}.en-call .en-ring::before,.en-call .en-ring::after{content:\"\";position:absolute;inset:0;border-radius:50%;border:2px solid var(--navy);animation:en-pulse 2.4s ease-out infinite}.en-call .en-ring::after{animation-delay:1.2s}@keyframes en-pulse{from{transform:scale(1);opacity:.7}to{transform:scale(1.7);opacity:0}}@keyframes en-shake{0%,70%,100%{transform:rotate(0)}75%{transform:rotate(-14deg)}80%{transform:rotate(12deg)}85%{transform:rotate(-8deg)}90%{transform:rotate(5deg)}}.en-call small{display:block;font-size:13px;font-weight:600;opacity:.75}.en-call b{display:block;font-family:var(--head);font-weight:800;font-size:clamp(20px,2.2vw,28px);line-height:1.15;white-space:nowrap}.en-hero-ctas{position:relative;display:flex;gap:12px;flex-wrap:wrap;margin-top:14px}.en-hero .btn-line{color:var(--white)}.en-hours{position:relative;display:flex;gap:10px;flex-wrap:wrap;margin-top:40px;padding-top:24px;border-top:1px solid rgba(255,255,255,.15)}.en-hours span{display:inline-flex;align-items:center;gap:8px;font-size:13px;font-weight:600;padding:8px 12px;border-radius:6px;background:rgba(255,255,255,.08)}.en-hours svg{width:18px;height:18px;color:var(--orange)}.en-live{width:8px;height:8px;border-radius:50%;background:#5BC98A;box-shadow:0 0 0 0 rgba(91,201,138,.6);animation:en-live 2s infinite}.en-live.off{background:#9A97A6;animation:none}@keyframes en-live{70%{box-shadow:0 0 0 8px rgba(91,201,138,0)}100%{box-shadow:0 0 0 0 rgba(91,201,138,0)}}.en-hero-media{position:relative;border-radius:var(--r);overflow:hidden;background:var(--grey);min-height:380px}.en-hero-media img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}.en-chip{position:absolute;left:20px;bottom:20px;right:20px;max-width:330px;background:var(--white);border-radius:var(--r);padding:14px 18px;display:flex;gap:14px;align-items:center;font-size:13px;box-shadow:0 10px 30px rgba(33,30,54,.18)}.en-chip svg{width:38px;height:38px;color:var(--orange);flex:none}.en-chip b{display:block;font-family:var(--head);font-size:15px}.en-svc{background:var(--white)}.en-svc-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.en-svc-card{position:relative;border-radius:var(--r);overflow:hidden;background:var(--navy);color:var(--white);min-height:440px;display:flex;flex-direction:column;justify-content:flex-end;isolation:isolate}.en-svc-card .en-ph{position:absolute;inset:0;z-index:-2;overflow:hidden}.en-svc-card .en-ph img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.05);transition:transform .9s var(--ease),filter .6s}.en-svc-card::before{content:\"\";position:absolute;inset:0;z-index:-1;background:linear-gradient(180deg,rgba(33,30,54,.05) 20%,rgba(33,30,54,.92) 78%);transition:background .5s}.en-svc-card:hover .en-ph img,.en-svc-card:focus-within .en-ph img{transform:scale(1.07);filter:grayscale(0)}.en-svc-card .en-ico{position:absolute;top:20px;left:20px;width:52px;height:52px;border-radius:var(--r);background:var(--orange);display:grid;place-items:center;transition:transform .45s var(--ease)}.en-svc-card .en-ico svg{width:30px;height:30px;color:var(--navy)}.en-svc-card:hover .en-ico{transform:rotate(-8deg) scale(1.06)}.en-svc-body{padding:24px}.en-svc-body small{font-family:var(--head);font-size:10px;letter-spacing:.3em;font-weight:700;color:var(--orange)}.en-svc-body h3{font-size:20px;margin:8px 0 8px;line-height:1.15}.en-svc-body p{font-size:14px;color:rgba(255,255,255,.7);max-height:0;opacity:0;overflow:hidden;transition:max-height .5s var(--ease),opacity .4s,margin .4s}.en-svc-card:hover .en-svc-body p,.en-svc-card:focus-within .en-svc-body p{max-height:120px;opacity:1}.en-svc-body button{display:inline-flex;align-items:center;gap:8px;margin-top:14px;font-size:14px;font-weight:700;color:var(--orange)}.en-svc-body button svg{width:16px;height:16px;transition:transform .3s var(--ease)}.en-svc-body button:hover svg{transform:translateX(4px)}@media (hover:none){.en-svc-body p{max-height:none;opacity:1}}.en-proc{background:var(--grey-2)}.en-proc-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(24px,4vw,64px);align-items:stretch}.en-steps{list-style:none;display:grid;gap:8px}.en-step{position:relative;overflow:hidden;border-radius:var(--r);background:var(--white);transition:background .35s,color .35s}.en-step button{display:grid;grid-template-columns:52px minmax(0,1fr);gap:16px;align-items:center;width:100%;text-align:left;padding:18px 20px}.en-step .en-n{width:52px;height:52px;border-radius:var(--r);background:var(--grey-2);display:grid;place-items:center;font-family:var(--head);font-weight:800;font-size:16px;transition:background .35s}.en-step b{font-family:var(--head);font-size:17px;display:block}.en-step span.en-t{font-size:14px;color:var(--muted);display:block;transition:color .35s}.en-step .en-pr{position:absolute;left:0;bottom:0;height:3px;width:100%;background:var(--orange);transform-origin:left;transform:scaleX(0)}.en-step.on{background:var(--navy);color:var(--white)}.en-step.on .en-n{background:var(--orange);color:var(--navy)}.en-step.on span.en-t{color:rgba(255,255,255,.65)}.en-step.on .en-pr{animation:en-fill var(--en-dur,4.5s) linear forwards}.en-steps.paused .en-step.on .en-pr{animation-play-state:paused}@keyframes en-fill{to{transform:scaleX(1)}}.en-step .en-more{display:none;font-size:14px;color:rgba(255,255,255,.7);padding:0 14px 18px 74px;margin-top:-6px}.en-stage{position:relative;border-radius:var(--r);overflow:hidden;background:var(--navy);color:var(--white);padding:clamp(26px,4vw,48px);display:flex;flex-direction:column;justify-content:space-between;min-height:420px}.en-stage .pat-line{position:absolute;right:-30px;bottom:-30px;width:320px;height:320px;opacity:.6;pointer-events:none}.en-big{font-family:var(--head);font-weight:800;font-size:clamp(90px,12vw,180px);line-height:.85;color:var(--orange);position:relative}.en-stage h3{font-size:clamp(24px,2.6vw,34px);margin-top:24px;position:relative}.en-stage p{color:rgba(255,255,255,.7);margin-top:12px;max-width:44ch;position:relative}.en-stage .en-swap{animation:en-in .5s var(--ease) both}@keyframes en-in{from{opacity:0;transform:translateY(16px)}}.en-tip{position:relative;display:flex;gap:12px;align-items:center;margin-top:28px;padding:14px 16px;background:rgba(255,255,255,.07);border-radius:var(--r);font-size:14px}.en-tip svg{width:24px;height:24px;color:var(--orange);flex:none}.en-req{background:var(--navy);color:var(--white);position:relative;overflow:hidden;padding-bottom:calc(clamp(72px,10vw,130px) + 50px)}.en-req .lead{color:rgba(255,255,255,.65)}.en-req .pat-fill{position:absolute;left:0;right:0;bottom:0;height:80px}.en-req-grid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(30px,5vw,80px);position:relative}.en-perks{list-style:none;display:grid;gap:10px;margin-top:30px}.en-perks li{display:flex;gap:14px;align-items:flex-start;background:rgba(255,255,255,.06);border-radius:var(--r);padding:16px 18px;font-size:14px}.en-perks svg{width:26px;height:26px;color:var(--orange);flex:none}.en-perks b{display:block;font-size:15px}.en-perks span{opacity:.65}form.en-form{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:18px;background:var(--white);color:var(--navy);border-radius:var(--r);padding:clamp(22px,3vw,36px);min-width:0}.en-f{display:flex;flex-direction:column;gap:8px;min-width:0}.en-f.full{grid-column:1/-1}.en-f>label,.en-l{font-size:13px;font-weight:600}.en-f input,.en-f select,.en-f textarea{font:inherit;font-size:16px;background:var(--grey-2);border:1.5px solid transparent;padding:13px 14px;color:var(--navy);border-radius:var(--r);width:100%;min-width:0;transition:border-color .2s,box-shadow .2s,background .2s}.en-f select{appearance:none;-webkit-appearance:none;background:var(--grey-2) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 9l6 6 6-6' fill='none' stroke='%23C9752C' stroke-width='2.5'/%3E%3C/svg%3E\") right 14px center/18px no-repeat;padding-right:42px;cursor:pointer}.en-f textarea{resize:none;height:88px}.en-f input:focus,.en-f select:focus,.en-f textarea:focus{border-color:var(--orange);outline:none;background-color:#fff;box-shadow:0 0 0 4px rgba(224,143,69,.18)}.en-f.err input,.en-f.err select{border-color:#C0392B}.en-e{display:none;font-size:12px;color:#B03A2E;font-weight:600}.en-f.err .en-e{display:block}.en-seg{position:relative;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));background:var(--grey-2);border-radius:var(--r);padding:4px}.en-seg label{position:relative;z-index:1;cursor:pointer;text-align:center}.en-seg input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;pointer-events:none}.en-seg span{display:block;padding:11px 6px;font-size:14px;font-weight:600;border-radius:6px;transition:color .3s}.en-seg input:checked+span{color:var(--white)}.en-seg input:focus-visible+span{outline:2px solid var(--orange);outline-offset:-2px}.en-seg .en-thumb{position:absolute;z-index:0;top:4px;bottom:4px;left:4px;width:calc((100% - 8px)/3);border-radius:6px;background:var(--navy);transition:transform .4s var(--ease)}.en-seg-note{font-size:12px;color:var(--muted)}.en-slots{display:flex;gap:8px;flex-wrap:wrap}.en-slots label{position:relative;cursor:pointer}.en-slots input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;pointer-events:none}.en-slots span{display:inline-block;padding:10px 14px;border-radius:var(--r);border:1.5px solid var(--line);font-size:14px;font-weight:600;transition:background .2s,border-color .2s,transform .25s var(--ease)}.en-slots label:hover span{border-color:var(--orange);transform:translateY(-2px)}.en-slots input:checked+span{background:var(--orange);border-color:var(--orange);color:var(--navy)}.en-slots input:focus-visible+span{outline:2px solid var(--orange);outline-offset:2px}.en-slots input:disabled+span{opacity:.35;text-decoration:line-through;cursor:not-allowed;transform:none;border-color:var(--line)}.en-foot{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;font-size:12px;color:var(--muted)}.en-ok{grid-column:1/-1;display:none;text-align:center;padding:clamp(24px,4vw,48px) 0}.en-ok.show{display:block;animation:en-in .5s var(--ease) both}.en-ok .en-tick{width:84px;height:84px;margin:0 auto 22px;border-radius:50%;background:var(--orange);display:grid;place-items:center}.en-ok .en-tick svg{width:44px;height:44px;color:var(--navy);stroke-dasharray:40;stroke-dashoffset:40;animation:en-draw .6s .25s var(--ease) forwards}@keyframes en-draw{to{stroke-dashoffset:0}}.en-ok h3{font-size:clamp(22px,2.4vw,28px)}.en-ok p{color:var(--muted);max-width:46ch;margin:10px auto 0}.en-ok dl{display:inline-grid;grid-template-columns:auto auto;gap:6px 18px;text-align:left;margin-top:20px;background:var(--grey-2);border-radius:var(--r);padding:16px 20px;font-size:14px}.en-ok dt{color:var(--muted)}.en-ok dd{font-weight:600}form.en-form.en-sent>*:not(.en-ok){display:none}.en-faq{background:var(--white)}.en-faq-grid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(30px,5vw,80px)}.en-acc details{border-bottom:1px solid var(--line)}.en-acc summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:18px;padding:22px 0;font-family:var(--head);font-weight:700;font-size:clamp(16px,1.5vw,19px);transition:color .2s}.en-acc summary::-webkit-details-marker{display:none}.en-acc summary:hover{color:var(--orange-deep)}.en-acc summary i{flex:none;position:relative;width:34px;height:34px;border-radius:var(--r);background:var(--grey-2);transition:background .25s,transform .35s var(--ease)}.en-acc summary i::before,.en-acc summary i::after{content:\"\";position:absolute;left:50%;top:50%;width:12px;height:2px;background:var(--navy);transform:translate(-50%,-50%)}.en-acc summary i::after{transform:translate(-50%,-50%) rotate(90deg);transition:transform .3s var(--ease)}.en-acc details[open] summary i{background:var(--orange);transform:rotate(180deg)}.en-acc details[open] summary i::after{transform:translate(-50%,-50%) rotate(0)}.en-acc details p{color:var(--muted);padding:0 50px 22px 0;max-width:62ch}.en-acc details[open] p{animation:en-in .4s var(--ease)}.en-hot{display:flex;gap:16px;align-items:center;background:var(--orange);color:var(--navy);border-radius:var(--r);padding:20px 22px;margin-top:28px}.en-hot .en-ic{width:48px;height:48px;border-radius:50%;background:var(--navy);display:grid;place-items:center;flex:none}.en-hot .en-ic svg{width:24px;height:24px;color:var(--orange)}.en-hot small{display:block;font-size:13px;color:rgba(33,30,54,.75)}.en-hot a{font-family:var(--head);font-weight:800;font-size:clamp(18px,2vw,22px)}.en-cta{background:var(--orange);color:var(--navy);position:relative;overflow:hidden}.en-cta .pat-line{position:absolute;right:0;top:0;width:55%;height:100%;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 2 2'%3E%3Cpath d='M0 1L1 0H2L1 1V2H0Z' fill='none' stroke='%23211E36' stroke-width='.012'/%3E%3C/svg%3E\");background-size:160px 160px;-webkit-mask-image:linear-gradient(240deg,#000 20%,transparent 75%);mask-image:linear-gradient(240deg,#000 20%,transparent 75%);pointer-events:none}.en-cta-in{position:relative;display:flex;justify-content:space-between;align-items:end;gap:30px;flex-wrap:wrap}.en-cta h2{font-size:clamp(30px,4.6vw,64px);line-height:1.02;max-width:16ch}.en-cta p{max-width:46ch;margin-top:16px;color:rgba(33,30,54,.8)}.en-cta .btn-line:hover{background:var(--navy);color:var(--white);border-color:var(--navy)}.en-cta-btns{display:flex;gap:12px;flex-wrap:wrap}@media (max-width:1080px){.en-hero-grid,.en-proc-grid,.en-req-grid,.en-faq-grid{grid-template-columns:minmax(0,1fr)}.en-hero-panel{min-height:0}.en-svc-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.en-stage{min-height:0}}@media (max-width:760px){.en-svc-grid,form.en-form{grid-template-columns:minmax(0,1fr)}.en-hero h1{font-size:6.4vw}.en-svc-card{min-height:340px}.en-svc-body p{max-height:none;opacity:1}.en-call{padding:12px 16px 12px 12px;gap:14px}.en-call .en-ring{width:48px;height:48px}.en-call b{font-size:19px}.en-hero-media{min-height:300px}.en-acc details p{padding-right:0}.en-step button{grid-template-columns:44px minmax(0,1fr);padding:14px}.en-step .en-n{width:44px;height:44px}.en-stage{display:none}.en-step.on .en-more{display:block}}@media (prefers-reduced-motion:reduce){.en-call .en-ring svg,.en-call .en-ring::before,.en-call .en-ring::after,.en-live{animation:none}}:host{--head:\"Manrope\",system-ui,sans-serif;--body:\"Manrope\",system-ui,sans-serif;--sans:\"Manrope\",system-ui,sans-serif;--ease:cubic-bezier(.2,.7,.2,1);--ease-io:cubic-bezier(.7,0,.2,1);--shadow-lg:0 30px 60px -30px rgba(33,30,54,.45);--shadow-md:0 18px 40px -22px rgba(33,30,54,.4);}:host{scroll-padding-top:100px}::selection{background:var(--orange);color:var(--navy)}:focus-visible{outline:2px solid var(--orange);outline-offset:3px;border-radius:4px}.kl-skip{position:fixed;left:12px;top:-60px;z-index:200;background:var(--navy);color:#fff;padding:10px 16px;border-radius:8px;font-weight:600;transition:top .2s}.kl-skip:focus{top:12px}@view-transition{navigation:auto}::view-transition-old(root){animation:kl-vt-out .32s var(--ease-io) both}::view-transition-new(root){animation:kl-vt-in .6s var(--ease) both}#hdr{view-transition-name:kl-header}::view-transition-group(kl-header){animation-duration:0s}@keyframes kl-vt-out{to{opacity:0;transform:translateY(-14px) scale(.995)}}@keyframes kl-vt-in{from{opacity:0;transform:translateY(22px)}}.kl-curtain{position:fixed;inset:0;z-index:150;pointer-events:none;background:var(--navy);transform:scaleY(0);transform-origin:bottom;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2 2' width='40' height='40'%3E%3Cpath d='M0 1L1 0H2L1 1V2H0Z' fill='%23E08F45' fill-opacity='.12'/%3E%3C/svg%3E\");background-size:40px}.kl-curtain.cover{transform:scaleY(1);transition:transform .42s var(--ease-io)}.kl-curtain.lift{transform:scaleY(0);transform-origin:top;transition:transform .6s var(--ease-io)}.kl-curtain.instant{transform:scaleY(1);transition:none}.kl-intro{position:fixed;inset:0;z-index:160;background:var(--navy);display:grid;place-items:center;transition:transform .8s var(--ease-io) .05s}.kl-intro.done{transform:translateY(-100%)}.kl-intro .mk{width:84px;height:auto;fill:var(--orange);animation:kl-pop .7s var(--ease) both}.kl-intro .wm{width:200px;height:auto;fill:#fff;margin-top:22px;clip-path:inset(0 100% 0 0);animation:kl-wipe .7s var(--ease) .25s forwards}.kl-intro .bar{position:absolute;left:0;bottom:0;height:3px;background:var(--orange);width:0;animation:kl-bar .9s var(--ease) forwards}@keyframes kl-pop{from{opacity:0;transform:scale(.6) rotate(-12deg)}}@keyframes kl-wipe{to{clip-path:inset(0)}}@keyframes kl-bar{to{width:100%}}.kl-promo{position:relative;z-index:51;background:#F6F4F1;color:var(--navy);font-size:13px;height:34px;overflow:hidden;border-bottom:1px solid rgba(33,30,54,.08)}.kl-promo.gone{display:none}.kl-promo-in{height:100%;display:flex;align-items:center;justify-content:center;gap:16px;position:relative}.kl-promo-rot{position:relative;flex:1;height:100%;max-width:640px}.kl-promo-rot a{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;font-weight:500;color:var(--navy);opacity:0;transform:translateY(100%);transition:opacity .5s var(--ease),transform .6s var(--ease);pointer-events:none}.kl-promo-rot a.on{opacity:1;transform:none;pointer-events:auto}.kl-promo-rot a.out{opacity:0;transform:translateY(-100%)}.kl-promo-rot a:hover{color:var(--orange-deep)}.kl-promo-rot svg{width:16px;height:16px;flex:none;color:var(--orange-deep);fill:none;stroke:currentColor;stroke-width:3}.kl-promo-tel{position:absolute;left:var(--gutter);font-weight:700;font-size:12.5px;color:var(--navy);opacity:.75;transition:opacity .2s}.kl-promo-tel:hover{opacity:1}.kl-promo-x{position:absolute;right:var(--gutter);top:50%;transform:translateY(-50%);width:24px;height:24px;border-radius:50%;color:var(--navy);opacity:.45;font-size:11px;transition:opacity .2s,background .2s}.kl-promo-x:hover{opacity:1;background:rgba(33,30,54,.08)}@media (max-width:900px){.kl-promo-tel{display:none}}@media (max-width:480px){.kl-promo{font-size:12px;height:32px}.kl-promo-rot a{justify-content:flex-start;padding-right:30px}}#hdr{top:var(--kl-bar,0px)}.kl-sticker{position:absolute;right:28px;top:28px;z-index:3;width:132px;height:132px;border-radius:50%;background:var(--orange);color:var(--navy);display:grid;place-items:center;box-shadow:0 20px 40px -18px rgba(0,0,0,.55);transition:transform .5s var(--ease);animation:kl-pop .8s var(--ease) .6s both}.kl-sticker:hover{transform:scale(1.07) rotate(-6deg)}.kl-sticker svg{position:absolute;inset:6px;width:calc(100% - 12px);height:calc(100% - 12px);animation:kl-spin 16s linear infinite}.kl-sticker text{font:700 10.5px var(--body);letter-spacing:.18em;fill:var(--navy);text-transform:uppercase}.kl-sticker b{font-family:var(--head);font-weight:800;font-size:28px;line-height:1;text-align:center}.kl-sticker b small{display:block;font-family:var(--body);font-size:10px;font-weight:700;letter-spacing:.12em;margin-top:4px}@keyframes kl-spin{to{transform:rotate(360deg)}}@media (max-width:760px){.kl-sticker{width:100px;height:100px;right:16px;top:16px}.kl-sticker b{font-size:21px}.kl-sticker text{font-size:9.5px}}.kl-cat-badge{position:absolute;left:22px;top:22px;z-index:3;background:var(--orange);color:var(--navy);font-size:12px;font-weight:800;padding:5px 10px;border-radius:999px;box-shadow:0 8px 18px -10px rgba(0,0,0,.5);animation:kl-pop .6s var(--ease) both}.cat .kl-cat-badge+svg.ico{margin-top:30px}.cat.big>.kl-cat-badge{position:absolute;width:auto;align-self:flex-start;font-size:13px;padding:7px 14px}.kl-deals{background:var(--white);position:relative;overflow:hidden}.kl-deals .sec-head{align-items:flex-end}.kl-deals-meta{display:flex;align-items:center;gap:16px;flex-wrap:wrap}.kl-count{display:flex;gap:6px;font-variant-numeric:tabular-nums}.kl-count span{background:var(--navy);color:#fff;border-radius:8px;padding:8px 10px;min-width:56px;text-align:center;font-family:var(--head);font-weight:800;font-size:20px;line-height:1}.kl-count span small{display:block;font-family:var(--body);font-weight:500;font-size:10px;opacity:.6;margin-top:4px;letter-spacing:.06em}.kl-deals-rail{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(240px,1fr);gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:4px 2px 14px}.kl-deals-rail::-webkit-scrollbar{display:none}.kl-deal{scroll-snap-align:start;background:var(--grey-2);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;position:relative;transition:transform .45s var(--ease),box-shadow .45s var(--ease)}.kl-deal:hover{transform:translateY(-6px);box-shadow:var(--shadow-md)}.kl-deal .im{aspect-ratio:1;background:#fff;display:grid;place-items:center;overflow:hidden}.kl-deal .im img{width:84%;height:84%;object-fit:contain;transition:transform 1s var(--ease)}.kl-deal:hover .im img{transform:scale(1.07)}.kl-deal .off{position:absolute;left:12px;top:12px;background:var(--orange);color:var(--navy);font-weight:800;font-size:13px;padding:5px 10px;border-radius:999px}.kl-deal .bd{padding:14px 16px 16px;display:flex;flex-direction:column;gap:6px;flex:1}.kl-deal .br{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);font-weight:600}.kl-deal h3{font-family:var(--body);font-weight:600;font-size:14px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.kl-deal .pr{margin-top:auto;display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.kl-deal .pr b{font-family:var(--head);font-size:18px}.kl-deal .pr s{font-size:13px;color:var(--muted)}.kl-deals-nav{display:flex;gap:8px}.kl-deals-nav button{width:44px;height:44px;border-radius:var(--r);background:var(--grey-2);display:grid;place-items:center;transition:background .25s}.kl-deals-nav button:hover{background:var(--navy);color:#fff}.kl-deals-note{font-size:12px;color:var(--muted);margin-top:6px}@media (max-width:760px){.kl-deals-rail{grid-auto-columns:72%}.kl-count span{min-width:46px;font-size:17px;padding:7px 8px}.kl-deals-nav{display:none}}.kl-ab{position:relative;overflow:hidden;background:#8E9097;color:#fff;min-height:min(900px,100svh);display:flex;align-items:center;padding:clamp(80px,9vw,120px) 0}.kl-ab-bg{position:absolute;inset:0}.kl-ab-bg img{width:100%;height:100%;object-fit:cover;object-position:70% center;transform:scale(1.06);transition:transform 2.4s var(--ease)}.kl-ab.kl-seen .kl-ab-bg img{transform:none}.kl-ab::before{content:\"\";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(33,30,54,.82) 0%,rgba(33,30,54,.55) 38%,rgba(33,30,54,0) 64%)}.kl-ab-in{position:relative;z-index:2;width:100%}.kl-ab-in>*{max-width:640px}.kl-ab-q{font-family:var(--head);font-weight:700;font-size:clamp(28px,3.3vw,50px);line-height:1.12;margin:22px 0 26px;letter-spacing:-.01em}.kl-ab-t{font-size:clamp(15px,1.15vw,17px);line-height:1.75;color:rgba(255,255,255,.85);max-width:560px;margin-bottom:34px}.kl-ab .btn-line{color:#fff;border-radius:999px;padding:16px 28px}.kl-ab-line{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:48px;max-width:720px!important;padding-top:24px;border-top:1px solid rgba(255,255,255,.22)}.kl-ab-line b{display:block;font-family:var(--head);font-size:22px;color:var(--orange)}.kl-ab-line span{display:block;font-size:12.5px;line-height:1.45;color:rgba(255,255,255,.75);margin-top:4px}.kl-ab-sign{font-size:12px;color:rgba(255,255,255,.6);margin-top:22px}@media (max-width:760px){.kl-ab{align-items:flex-start;min-height:0;padding:72px 0 360px}.kl-ab::before{background:linear-gradient(180deg,rgba(33,30,54,.85) 0%,rgba(33,30,54,.6) 52%,rgba(33,30,54,0) 78%)}.kl-ab-bg img{object-position:center bottom}.kl-ab-line{grid-template-columns:1fr 1fr}}.kl-how{background:#F6EEE4;position:relative;overflow:hidden}.kl-how::before{content:\"\";position:absolute;inset:0;opacity:.55;pointer-events:none;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2 2' width='220' height='220'%3E%3Cpath d='M0 1L1 0H2L1 1V2H0Z' fill='none' stroke='%23E08F45' stroke-opacity='.35' stroke-width='.008'/%3E%3C/svg%3E\");background-size:220px}.kl-how .wrap{position:relative}.kl-how-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,2vw,28px)}.kl-vid{position:relative;display:block;aspect-ratio:9/14;border-radius:14px;overflow:hidden;background:var(--navy);cursor:pointer;padding:0;text-align:left;box-shadow:0 30px 60px -40px rgba(33,30,54,.6);transition:transform .6s var(--ease),box-shadow .6s var(--ease)}.kl-vid:hover{transform:translateY(-8px);box-shadow:0 40px 70px -36px rgba(33,30,54,.7)}.kl-vid img,.kl-vid video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease),opacity .5s}.kl-vid:hover img{transform:scale(1.05)}.kl-vid video{opacity:0;pointer-events:none}.kl-vid.previewing video{opacity:1}.kl-vid::after{content:\"\";position:absolute;inset:auto 0 0;height:45%;background:linear-gradient(180deg,transparent,rgba(33,30,54,.85))}.kl-play{position:absolute;left:50%;top:50%;z-index:2;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 12px 30px -10px rgba(0,0,0,.45);transition:transform .45s var(--ease),background .3s}.kl-play::before{content:\"\";margin-left:5px;border-left:18px solid var(--navy);border-top:11px solid transparent;border-bottom:11px solid transparent;transition:border-color .3s}.kl-play::after{content:\"\";position:absolute;inset:-10px;border-radius:50%;border:2px solid rgba(255,255,255,.6);animation:kl-ring 2.4s var(--ease) infinite}@keyframes kl-ring{0%{transform:scale(.85);opacity:1}100%{transform:scale(1.35);opacity:0}}.kl-vid:hover .kl-play{transform:scale(1.1);background:var(--orange)}.kl-vid-cap{position:absolute;left:22px;right:22px;bottom:22px;z-index:2;color:#fff;font-weight:600;font-size:15px;line-height:1.35}.kl-vid-cap small{display:block;font-family:var(--head);font-size:12px;color:var(--orange);letter-spacing:.1em;margin-bottom:6px}@media (max-width:900px){.kl-how-grid{grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:72%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:6px}.kl-how-grid::-webkit-scrollbar{display:none}.kl-vid{scroll-snap-align:start}.kl-play{width:62px;height:62px;margin:-31px 0 0 -31px}}.kl-vmodal{position:fixed;inset:0;z-index:130;background:rgba(20,18,34,.82);backdrop-filter:blur(8px);display:grid;place-items:center;padding:20px;opacity:0;transition:opacity .3s}.kl-vmodal[hidden]{display:none}.kl-vmodal.show{opacity:1}.kl-vmodal-box{position:relative;height:min(86vh,900px);aspect-ratio:9/16;max-width:100%;border-radius:16px;overflow:hidden;background:#000;transform:scale(.94);transition:transform .45s var(--ease)}.kl-vmodal.show .kl-vmodal-box{transform:none}.kl-vmodal video{width:100%;height:100%;object-fit:cover;display:block}.kl-vmodal-x{position:absolute;right:12px;top:12px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.9);color:var(--navy);font-size:15px;font-weight:700}.kl-chat{position:fixed;right:20px;bottom:20px;z-index:90;font-size:14px;transform:translateY(calc(-1 * var(--kl-lift,0px)));transition:transform .35s var(--ease),opacity .25s,visibility .25s}:host.kl-chat-hide .kl-chat,:host.kl-chat-hide .kl-top{opacity:0!important;visibility:hidden!important;pointer-events:none!important}.kl-chat-btn{display:flex;align-items:center;gap:10px;background:var(--navy);color:#fff;border-radius:999px;padding:8px 18px 8px 8px;box-shadow:0 18px 40px -16px rgba(33,30,54,.7);transition:transform .35s var(--ease),background .3s;animation:kl-pop .7s var(--ease) 1.4s both}.kl-chat-btn:hover{transform:translateY(-3px);background:var(--navy-2)}.kl-chat-btn .av{position:relative;width:40px;height:40px;border-radius:50%;background:var(--orange);display:grid;place-items:center;flex:none}.kl-chat-btn .av svg{width:20px;height:20px;fill:none;stroke:var(--navy);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.kl-chat-btn .av::after{content:\"\";position:absolute;right:0;top:0;width:11px;height:11px;border-radius:50%;background:#2E9E5B;border:2px solid var(--navy)}.kl-chat-btn b{font-weight:600}.kl-chat.open .kl-chat-btn{opacity:0;pointer-events:none;transform:scale(.8)}.kl-chat-panel{position:absolute;right:0;bottom:0;width:min(370px,calc(100vw - 32px));background:#fff;border-radius:18px;overflow:hidden;box-shadow:var(--shadow-lg),0 0 0 1px var(--line);transform-origin:bottom right;transform:scale(.6) translateY(20px);opacity:0;visibility:hidden;transition:transform .45s var(--ease),opacity .25s,visibility 0s .45s;display:flex;flex-direction:column;max-height:min(600px,calc(100svh - 120px))}.kl-chat.open .kl-chat-panel{transform:none;opacity:1;visibility:visible;transition:transform .45s var(--ease),opacity .25s}.kl-chat-head{background:var(--navy);color:#fff;padding:18px 18px 16px;display:flex;gap:12px;align-items:center;position:relative}.kl-chat-head .av{width:42px;height:42px;border-radius:50%;background:var(--orange);display:grid;place-items:center;flex:none}.kl-chat-head .av svg{width:22px;height:22px;fill:var(--navy)}.kl-chat-head b{display:block;font-size:15px}.kl-chat-head small{display:flex;align-items:center;gap:6px;font-size:12px;opacity:.75}.kl-chat-head small::before{content:\"\";width:7px;height:7px;border-radius:50%;background:#2E9E5B}.kl-chat-x{position:absolute;right:12px;top:12px;width:32px;height:32px;border-radius:50%;color:#fff;opacity:.7}.kl-chat-x:hover{opacity:1;background:rgba(255,255,255,.1)}.kl-chat-body{padding:16px;display:flex;flex-direction:column;gap:10px;overflow-y:auto;background:var(--grey-2);flex:1;min-height:200px}.kl-msg{max-width:86%;padding:10px 14px;border-radius:14px;line-height:1.45;animation:kl-up .35s var(--ease) both}.kl-msg.in{background:#fff;border-bottom-left-radius:4px;align-self:flex-start}.kl-msg.out{background:var(--navy);color:#fff;border-bottom-right-radius:4px;align-self:flex-end}.kl-msg small{display:block;font-size:11px;opacity:.55;margin-top:4px}.kl-typing{align-self:flex-start;background:#fff;border-radius:14px;padding:12px 14px;display:flex;gap:4px}.kl-typing i{width:6px;height:6px;border-radius:50%;background:var(--muted);animation:kl-dot 1s infinite}.kl-typing i:nth-child(2){animation-delay:.15s}.kl-typing i:nth-child(3){animation-delay:.3s}@keyframes kl-dot{0%,100%{opacity:.3;transform:none}50%{opacity:1;transform:translateY(-3px)}}.kl-quick{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}.kl-quick button{font-size:13px;font-weight:600;padding:8px 12px;border-radius:999px;background:#fff;border:1.5px solid var(--line);color:var(--navy);transition:border-color .2s,background .2s}.kl-quick button:hover{border-color:var(--orange);background:#FDF4EC}.kl-chat-ch{display:flex;gap:8px;padding:10px 16px 0;background:#fff}.kl-chat-ch a{flex:1;text-align:center;font-size:12px;font-weight:600;padding:8px 6px;border-radius:9px;background:var(--grey-2);transition:background .2s,color .2s}.kl-chat-ch a:hover{background:var(--navy);color:#fff}.kl-chat-form{display:flex;gap:8px;padding:12px 16px 16px;background:#fff}.kl-chat-form input{flex:1;min-width:0;border:1.5px solid var(--line);border-radius:999px;padding:11px 16px;font:inherit;font-size:14px;outline:none;color:var(--navy)}.kl-chat-form input:focus{border-color:var(--orange)}.kl-chat-form button{width:44px;height:44px;border-radius:50%;background:var(--orange);display:grid;place-items:center;flex:none;transition:transform .25s var(--ease)}.kl-chat-form button:hover{transform:scale(1.08)}.kl-chat-form button svg{width:18px;height:18px;fill:none;stroke:var(--navy);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.kl-chat-note{font-size:11px;color:var(--muted);text-align:center;padding:0 16px 12px;background:#fff}.kl-top{bottom:calc(92px + var(--kl-lift,0px))!important}@media (max-width:760px){.kl-chat{right:14px;bottom:14px}.kl-chat-btn{padding:6px}.kl-chat-btn b{display:none}.kl-chat-btn .av{width:46px;height:46px}.kl-top{right:18px}}.kl-progress{position:fixed;left:0;right:0;top:0;height:3px;z-index:60;pointer-events:none}.kl-progress i{display:block;height:100%;background:var(--orange);transform-origin:left;transform:scaleX(var(--p,0))}#hdr{transition:transform .45s var(--ease),box-shadow .3s,background .3s}#hdr.kl-hide{transform:translateY(-100%)}#hdr .logo svg{transition:transform .4s var(--ease)}#hdr .logo:hover svg{transform:translateX(3px)}.kl-menu{align-items:center}.kl-dd{position:relative;display:flex;align-items:center}.kl-dd>a{display:inline-flex;align-items:center;gap:6px}.kl-caret{width:7px;height:7px;border-right:1.6px solid currentColor;border-bottom:1.6px solid currentColor;transform:rotate(45deg) translateY(-2px);transition:transform .3s var(--ease);opacity:.6}.kl-dd:hover .kl-caret,.kl-dd.open .kl-caret{transform:rotate(225deg) translate(-2px,-1px)}.kl-panel{position:absolute;top:100%;left:-18px;min-width:290px;padding:10px;background:#fff;border-radius:14px;box-shadow:var(--shadow-lg),0 0 0 1px var(--line);opacity:0;visibility:hidden;transform:translateY(10px) scale(.98);transform-origin:top left;transition:opacity .25s,transform .35s var(--ease),visibility 0s .35s;margin-top:14px}.kl-panel::before{content:\"\";position:absolute;left:0;right:0;top:-16px;height:16px}.kl-dd:hover .kl-panel,.kl-dd:focus-within .kl-panel,.kl-dd.open .kl-panel{opacity:1;visibility:visible;transform:none;transition:opacity .25s,transform .35s var(--ease),visibility 0s}.kl-dd.closing .kl-panel{opacity:0!important;visibility:hidden!important}.menu .kl-panel a{display:block;padding:11px 14px;border-radius:9px;transition:background .2s,transform .25s var(--ease)}.menu .kl-panel a::after{display:none}.menu .kl-panel a:hover{background:var(--grey-2);transform:translateX(4px)}.kl-panel b{display:block;font-size:14px;font-weight:600}.kl-panel small{display:block;font-size:12px;color:var(--muted);font-weight:400;margin-top:2px}.kl-panel a:hover b{color:var(--orange-deep)}.kl-panel>a{opacity:0;transform:translateY(6px)}.kl-dd:hover .kl-panel>a,.kl-dd:focus-within .kl-panel>a,.kl-dd.open .kl-panel>a{opacity:1;transform:none;transition:opacity .3s,transform .4s var(--ease),background .2s;transition-delay:calc(var(--i,0)*35ms)}.kl-mega{display:grid;grid-template-columns:repeat(3,minmax(150px,1fr)) 230px;gap:6px 18px;min-width:860px;padding:22px}.kl-mega h6{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--orange-deep);margin:0 0 8px 12px}.menu .kl-mega-col a{padding:7px 12px;font-size:14px}.menu a.kl-mega-promo{background:var(--navy);color:#fff;border-radius:12px;padding:22px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;min-height:220px;position:relative;overflow:hidden}.menu a.kl-mega-promo:hover{background:var(--navy-2);transform:none}.kl-mega-promo b{font-family:var(--head);font-size:20px;line-height:1.15;color:#fff!important}.kl-mega-promo .kl-more{font-size:13px;font-weight:600;color:var(--orange);display:inline-flex;gap:8px;align-items:center}.kl-mega-promo .arrow{fill:var(--orange)}.kl-mega-promo::after{content:\"\";position:absolute;right:-40px;bottom:-40px;width:160px;height:160px;opacity:.25;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2 2' width='32' height='32'%3E%3Cpath d='M0 1L1 0H2L1 1V2H0Z' fill='%23E08F45'/%3E%3C/svg%3E\");background-size:32px;transition:transform .8s var(--ease)}.kl-mega-promo:hover::after{transform:translate(-14px,-14px)}.menu a[aria-current=\"page\"],.kl-dd.kl-active>a{color:var(--orange-deep)}.menu>a[aria-current=\"page\"]::after,.kl-dd.kl-active>a::after{width:100%}.kl-icon-btn{width:44px;height:44px;border-radius:var(--r);background:var(--grey-2);display:grid;place-items:center;transition:background .25s,transform .25s var(--ease);flex:none}.kl-icon-btn svg{width:20px;height:20px;fill:none;stroke:var(--navy);stroke-width:1.8;stroke-linecap:round;transition:stroke .25s}.kl-icon-btn:hover{background:var(--navy);transform:translateY(-2px)}.kl-icon-btn:hover svg{stroke:#fff}.kl-icon-btn[aria-current=\"page\"]{background:var(--orange)}@media (max-width:1460px){.nav-right .lang{display:none}}@media (max-width:1320px){.kl-menu{gap:22px}}@media (max-width:1200px){.kl-menu{gap:16px;font-size:13.5px}.nav-cta{display:none!important}}.drawer{inset:0 0 0 auto!important;width:min(380px,88vw);padding:16px 24px 24px!important;border-radius:18px 0 0 18px;transition:transform .5s var(--ease-io)!important;overflow:hidden}.drawer .top{height:44px}.drawer .top svg{height:16px}.drawer .burger{width:40px;height:40px;font-size:15px}.kl-backdrop{position:fixed;inset:0;z-index:69;background:rgba(33,30,54,.45);backdrop-filter:blur(3px);opacity:0;visibility:hidden;transition:opacity .4s,visibility 0s .4s}:host.kl-drawer-open .kl-backdrop{opacity:1;visibility:visible;transition:opacity .4s}.drawer{overflow-y:auto!important;overscroll-behavior:contain}.kl-drawer-nav{flex:1 0 auto;margin-top:22px!important;padding-bottom:16px}.kl-drawer-foot{flex:none}.drawer .kl-drawer-nav>a,.kl-drawer-nav summary{font-family:var(--body)!important;font-weight:600!important;font-size:17px!important;padding:14px 0!important;border-bottom:1px solid rgba(255,255,255,.1)}.kl-drawer-nav details{border-bottom:1px solid rgba(255,255,255,.1)}.kl-drawer-nav details summary{border-bottom:0}.kl-drawer-nav summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center}.kl-drawer-nav summary::-webkit-details-marker{display:none}.kl-drawer-nav summary::after{content:\"\";width:8px;height:8px;border-right:1.8px solid var(--orange);border-bottom:1.8px solid var(--orange);transform:rotate(45deg) translateY(-3px);transition:transform .3s var(--ease)}.kl-drawer-nav details[open] summary::after{transform:rotate(225deg) translate(-2px,-2px)}.kl-drawer-nav details>div{display:grid;padding:0 0 12px 12px;border-left:2px solid rgba(224,143,69,.35);margin:0 0 12px 2px}.drawer .kl-drawer-nav details>div a{font-family:var(--body);font-weight:500;font-size:15px;padding:7px 0;border:0;opacity:.75;transition:opacity .2s,transform .25s var(--ease)}.drawer .kl-drawer-nav details>div a:hover{opacity:1;transform:translateX(4px);color:var(--orange)}.drawer .kl-drawer-nav>a[aria-current=\"page\"],.drawer .kl-drawer-nav a[aria-current=\"page\"]{color:var(--orange);opacity:1}.kl-drawer-nav details[open]>div a{animation:kl-up .4s var(--ease) both}.kl-drawer-nav details[open]>div a:nth-child(2){animation-delay:.03s}.kl-drawer-nav details[open]>div a:nth-child(3){animation-delay:.06s}.kl-drawer-nav details[open]>div a:nth-child(4){animation-delay:.09s}.kl-drawer-nav details[open]>div a:nth-child(5){animation-delay:.12s}.kl-drawer-nav details[open]>div a:nth-child(6){animation-delay:.15s}.drawer.open .kl-drawer-nav>*{animation:kl-side .5s var(--ease) both}.drawer.open .kl-drawer-nav>*:nth-child(2){animation-delay:.04s}.drawer.open .kl-drawer-nav>*:nth-child(3){animation-delay:.08s}.drawer.open .kl-drawer-nav>*:nth-child(4){animation-delay:.12s}.drawer.open .kl-drawer-nav>*:nth-child(5){animation-delay:.16s}.drawer.open .kl-drawer-nav>*:nth-child(6){animation-delay:.2s}.kl-drawer-foot{display:grid;gap:4px;padding-top:16px;border-top:1px solid rgba(255,255,255,.12)}.kl-drawer-foot span{font-size:12px;opacity:.55;margin-bottom:12px}.kl-drawer-foot .btn{justify-content:center}.kl-drawer-phone{font-family:var(--head);font-weight:800;font-size:19px;color:var(--orange)}@keyframes kl-up{from{opacity:0;transform:translateY(12px)}}@keyframes kl-side{from{opacity:0;transform:translateX(24px)}}:host.kl-lock{overflow:hidden}.kl-search{position:fixed;inset:0;z-index:120;background:rgba(33,30,54,.55);backdrop-filter:blur(8px);display:flex;justify-content:center;align-items:flex-start;padding:12vh 16px 16px;opacity:0;transition:opacity .25s}.kl-search[hidden]{display:none}.kl-search.show{opacity:1}.kl-search-box{width:min(680px,100%);background:#fff;border-radius:16px;box-shadow:var(--shadow-lg);overflow:hidden;transform:translateY(-12px) scale(.98);transition:transform .4s var(--ease)}.kl-search.show .kl-search-box{transform:none}.kl-search-in{display:flex;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid var(--line)}.kl-search-in svg{width:22px;height:22px;fill:none;stroke:var(--muted);stroke-width:2;stroke-linecap:round;flex:none}.kl-search-in input{flex:1;border:0;outline:0;font:inherit;font-size:18px;color:var(--navy);background:none;min-width:0}.kl-search-in kbd{font:inherit;font-size:11px;color:var(--muted);border:1px solid var(--line);border-radius:5px;padding:2px 6px}.kl-search-res{max-height:min(60vh,520px);overflow-y:auto;padding:8px}.kl-search-res h6{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin:10px 12px 6px}.kl-search-res a{display:flex;align-items:center;gap:14px;padding:10px 12px;border-radius:10px}.kl-search-res a[aria-selected=\"true\"],.kl-search-res a:hover{background:var(--grey-2)}.kl-search-res a img,.kl-search-res a .ic{width:44px;height:44px;border-radius:8px;object-fit:cover;background:var(--grey-2);flex:none;display:grid;place-items:center;font-weight:800;color:var(--orange-deep)}.kl-search-res a b{display:block;font-size:14px;font-weight:600;line-height:1.3}.kl-search-res a small{display:block;font-size:12px;color:var(--muted)}.kl-search-res mark{background:rgba(224,143,69,.25);color:inherit;border-radius:3px}.kl-search-res .empty{padding:24px 12px;color:var(--muted);font-size:14px;text-align:center}.kl-top{position:fixed;right:20px;bottom:20px;z-index:55;width:48px;height:48px;border-radius:50%;background:var(--navy);display:grid;place-items:center;box-shadow:var(--shadow-md);opacity:0;transform:translateY(20px) scale(.8);pointer-events:none;transition:opacity .3s,transform .45s var(--ease),background .25s}.kl-top.show{opacity:1;transform:none;pointer-events:auto}.kl-top:hover{background:var(--orange)}.kl-top svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.kl-top:hover svg{stroke:var(--navy)}.kl-body.kl-has-sticky .kl-top{bottom:96px}.kl-demo{position:fixed;left:16px;bottom:16px;z-index:54;font-size:11px;font-weight:600;letter-spacing:.02em;padding:7px 12px;border-radius:999px;background:rgba(33,30,54,.82);color:#fff;backdrop-filter:blur(6px);pointer-events:none;box-shadow:var(--shadow-md)}.kl-demo::before{content:\"\";display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--orange);margin-right:8px;vertical-align:1px}.kl-body.kl-has-sticky .kl-demo{bottom:92px}@media (max-width:760px){.kl-demo{bottom:12px;left:12px;font-size:10px}}.kl-foot-cta{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap;padding-bottom:56px;margin-bottom:56px;border-bottom:1px solid rgba(255,255,255,.12)}.kl-foot-cta .h-section{color:#fff;margin-top:14px}.kl-foot-grid{grid-template-columns:1.6fr 1fr 1fr 1fr 1fr!important}.kl-foot-grid a{transition:color .2s,transform .3s var(--ease),opacity .2s}.kl-foot-grid a:hover{transform:translateX(4px)}.kl-foot-hours{display:block;font-size:13px;opacity:.55;margin-top:6px}.kl-footer .k svg{transition:transform 1.2s var(--ease)}.kl-footer:hover .k svg{transform:rotate(-8deg) scale(1.05)}@media (max-width:1080px){.kl-foot-grid{grid-template-columns:1fr 1fr 1fr!important}}@media (max-width:760px){.kl-foot-grid{grid-template-columns:1fr 1fr!important}.kl-foot-grid>div:first-child{grid-column:1/-1}}.btn-navy{background:var(--navy);color:var(--white)}.btn{position:relative;overflow:hidden;isolation:isolate;transition:transform .3s var(--ease),background .3s,color .3s,border-color .3s,box-shadow .3s}.btn::after{content:\"\";position:absolute;inset:0;z-index:-1;border-radius:inherit;transform:translateX(-102%) skewX(-12deg);transition:transform .55s var(--ease)}.btn:hover::after{transform:translateX(0) skewX(0)}.btn-orange::after{background:var(--orange-deep)}.btn-navy::after{background:var(--navy-2)}.btn:hover{box-shadow:0 14px 30px -14px rgba(33,30,54,.5)}.btn:active{transform:scale(.97)}.btn:hover .arrow{transform:translateX(5px)}.btn .arrow{transition:transform .35s var(--ease)}.kl-magnet{will-change:transform}main p a:not(.btn):not([class]){background:linear-gradient(currentColor,currentColor) 0 100%/0 1.5px no-repeat;transition:background-size .35s var(--ease)}main p a:not(.btn):not([class]):hover{background-size:100% 1.5px}.kl-lift{transition:transform .5s var(--ease),box-shadow .5s var(--ease)}.kl-lift:hover{transform:translateY(-6px);box-shadow:var(--shadow-md)}.kl-zoom img{transition:transform 1.1s var(--ease)!important}.kl-zoom:hover img,.kl-lift:hover .kl-zoom img{transform:scale(1.06)}img.kl-fade{opacity:0;transition:opacity .7s var(--ease)}img.kl-fade.kl-loaded{opacity:1}:host.kl-js [data-kl-rv]{opacity:0;transform:translateY(32px);transition:opacity .9s var(--ease),transform 1s var(--ease);transition-delay:calc(var(--i,0)*80ms)}:host.kl-js [data-kl-rv=\"left\"]{transform:translateX(-36px)}:host.kl-js [data-kl-rv=\"right\"]{transform:translateX(36px)}:host.kl-js [data-kl-rv=\"scale\"]{transform:scale(.94)}:host.kl-js [data-kl-rv].kl-in{opacity:1;transform:none}:host.kl-js [data-kl-rv=\"img\"]{opacity:1;transform:none;clip-path:inset(0 0 100% 0);transition:clip-path 1.2s var(--ease-io)}:host.kl-js [data-kl-rv=\"img\"] img{transform:scale(1.15);transition:transform 1.6s var(--ease)}:host.kl-js [data-kl-rv=\"img\"].kl-in{clip-path:inset(0)}:host.kl-js [data-kl-rv=\"img\"].kl-in img{transform:none}:host.kl-js [data-kl-rv].kl-done{transition-delay:0s}.kl-split .kl-w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.1em;margin-bottom:-.1em}.kl-split .kl-w>span{display:inline-block;transform:translateY(110%);transition:transform 1s var(--ease);transition-delay:calc(var(--i,0)*55ms + 80ms)}.kl-split.kl-in .kl-w>span{transform:none}:host:not(.kl-js) .kl-split .kl-w>span{transform:none}@media (prefers-reduced-motion:reduce){::view-transition-old(root),::view-transition-new(root){animation:none}:host.kl-js [data-kl-rv],:host.kl-js [data-kl-rv] img,.kl-split .kl-w>span{opacity:1!important;transform:none!important;clip-path:none!important;transition:none!important}.kl-intro,.kl-curtain{display:none!important}.kl-lift:hover,.btn:hover .arrow{transform:none}.btn::after{display:none}}.kl-opt{display:flex;flex-direction:column;gap:10px;margin:18px 0 6px}.kl-opt>span{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}.kl-opt>div{display:flex;flex-wrap:wrap;gap:8px}.kl-opt button{font:600 14px/1 var(--body);padding:11px 16px;border-radius:999px;border:1.5px solid var(--grey);background:#fff;color:var(--navy);cursor:pointer;transition:border-color .2s,background .2s,color .2s,transform .2s var(--ease)}.kl-opt button:hover{border-color:var(--orange);transform:translateY(-1px)}.kl-opt button.on{background:var(--navy);border-color:var(--navy);color:#fff}.kl-share{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:14px 0 4px}.kl-share>span{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-right:4px}.kl-share a,.kl-share button{font:600 13px/1 var(--body);padding:9px 13px;border-radius:999px;background:var(--grey-2,#F1F0EE);color:var(--navy);border:0;cursor:pointer;transition:background .2s,color .2s}.kl-share a:hover,.kl-share button:hover{background:var(--navy);color:#fff}.kl-mail{background:var(--white);padding:clamp(56px,7vw,100px) 0}.kl-mail-head{margin-bottom:28px}.kl-mail-head .h-section{margin-top:14px}.kl-mail-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.kl-mail-grid a{display:flex;flex-direction:column;gap:6px;padding:22px;border-radius:18px;background:var(--grey-2,#F1F0EE);color:var(--navy);transition:background .25s,color .25s,transform .3s var(--ease)}.kl-mail-grid a:hover{background:var(--navy);color:#fff;transform:translateY(-3px)}.kl-mail-grid small{font-size:12px;letter-spacing:.1em;text-transform:uppercase;opacity:.65}.kl-mail-grid b{font-size:17px;font-weight:700;overflow-wrap:anywhere}.kl-mail-soc{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}.kl-mail-soc>div{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:18px 22px;border:1.5px solid var(--grey);border-radius:18px}.kl-mail-soc small{flex-basis:100%;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--orange-deep)}.kl-mail-soc a{font-weight:600;font-size:14px;padding:8px 14px;border-radius:999px;background:var(--grey-2,#F1F0EE);color:var(--navy);transition:background .2s,color .2s}.kl-mail-soc a:hover{background:var(--orange);color:var(--navy)}@media (max-width:900px){.kl-mail-grid{grid-template-columns:1fr 1fr}.kl-mail-soc{grid-template-columns:1fr}}@media (max-width:520px){.kl-mail-grid{grid-template-columns:1fr}}a.brands{display:block;text-decoration:none}a.brands:hover .track{animation-play-state:paused}.kl-rev{background:var(--grey-2,#F1F0EE);padding:clamp(64px,8vw,120px) 0}.kl-rev-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:8px}.kl-rev figure{margin:0;background:#fff;border-radius:22px;padding:30px 28px;display:flex;flex-direction:column;justify-content:space-between;gap:26px;position:relative;transition:transform .4s var(--ease),box-shadow .4s}.kl-rev figure::before{content:\"“\";position:absolute;top:6px;right:22px;font:800 90px/1 var(--head);color:var(--orange);opacity:.35}.kl-rev figure:hover{transform:translateY(-4px);box-shadow:var(--shadow-md)}.kl-rev blockquote{margin:0;font-size:16px;line-height:1.6;color:var(--navy)}.kl-rev figcaption{display:grid;grid-template-columns:auto 1fr;column-gap:12px;align-items:center}.kl-rev .av{grid-row:span 2;width:46px;height:46px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;font-weight:800;font-size:14px}.kl-rev figcaption b{font-size:15px}.kl-rev figcaption small{font-size:13px;color:var(--muted)}.kl-blogt{background:var(--white);padding:clamp(64px,8vw,120px) 0}.kl-blogt-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.kl-blogt-grid a{display:flex;flex-direction:column;gap:10px;color:var(--navy)}.kl-blogt-grid img{width:100%;aspect-ratio:16/11;object-fit:cover;border-radius:18px;transition:transform .6s var(--ease),filter .4s}.kl-blogt-grid a:hover img{transform:scale(1.03);filter:saturate(1.1)}.kl-blogt-grid small{font-size:12px;color:var(--muted);letter-spacing:.06em}.kl-blogt-grid b{font-size:17px;line-height:1.35;transition:color .2s}.kl-blogt-grid a:hover b{color:var(--orange-deep)}@media (max-width:1000px){.kl-rev-grid{grid-template-columns:1fr}.kl-blogt-grid{grid-template-columns:1fr 1fr}}@media (max-width:560px){.kl-blogt-grid{grid-template-columns:1fr}}.kl-lang{display:flex;align-items:center;gap:2px;padding:3px;border-radius:999px;background:rgba(33,30,54,.06);margin-right:6px}.kl-lang a{font:700 12px/1 var(--body);letter-spacing:.04em;padding:7px 10px;border-radius:999px;color:var(--navy);opacity:.6;transition:background .25s,opacity .25s,color .25s}.kl-lang a:hover{opacity:1}.kl-lang a.on{background:var(--navy);color:#fff;opacity:1}.kl-lang-m{margin:0 0 14px;margin-right:0;align-self:stretch;background:rgba(255,255,255,.08)}.kl-lang-m a{flex:1;text-align:center;color:#fff;font-size:13px;padding:10px 14px}.kl-lang-m a.on{background:var(--orange);color:var(--navy)}@media (max-width:1100px){.nav .kl-lang:not(.kl-lang-m){display:none}}.kl-icon-btn{position:relative}@media (max-width:480px){.nav-right{gap:8px!important}.nav-right .kl-icon-btn,.nav-right .burger{width:38px;height:38px}}.kl-acct-i{position:absolute;inset:6px;border-radius:50%;background:var(--navy);color:#fff;font:800 14px/1 var(--body);display:grid;place-items:center;pointer-events:none}.kl-acct-i[hidden]{display:none}.kl-cart-n{position:absolute;top:-6px;right:-6px;min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:var(--orange);color:var(--navy);font:800 10.5px/19px var(--body);text-align:center;box-shadow:0 0 0 2px #fff;pointer-events:none}.kl-cart-n.bump{animation:kl-bump .45s var(--ease)}@keyframes kl-bump{40%{transform:scale(1.35)}}.kl-added{position:fixed;left:50%;bottom:24px;z-index:95;display:flex;gap:16px;align-items:center;background:var(--navy);color:#fff;padding:12px 14px 12px 18px;border-radius:14px;font-size:14px;font-weight:600;box-shadow:0 18px 40px -16px rgba(33,30,54,.7);transform:translate(-50%,160%);opacity:0;transition:transform .4s var(--ease),opacity .3s;max-width:calc(100vw - 32px)}.kl-added.show{transform:translate(-50%,0);opacity:1}.kl-added a{background:var(--orange);color:var(--navy);padding:8px 12px;border-radius:10px;white-space:nowrap}.kl-qdel svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}.kl-qdel:hover{color:#C0392B}.drawer.open{box-shadow:-30px 0 60px -20px rgba(0,0,0,.45)}","html":{"ru":{"page":"\n<section class=\"en-hero\"><div class=\"wrap\"><div class=\"en-crumbs\"><a href=\"/\">Главная</a> / <a href=\"/help-design\">Услуги</a> / Сантехническая помощь</div><div class=\"en-hero-grid\"><div class=\"en-hero-panel\"><div class=\"pat-line\" aria-hidden=\"true\"></div><div><span class=\"eyebrow\">Kashlux Service</span><h1 style=\"margin-top:22px\">Сантехническая <em>помощь</em></h1><p class=\"en-sub\">Установим и отремонтируем сантехнику.</p><p class=\"en-desc\">Мастера Kashlux решают задачи с сантехникой: замена труб, канализация, горячая вода, монтаж ванн, душевых кабин и инсталляций.</p><a class=\"en-call kl-magnet\" href=\"tel:+998712311221\"><span class=\"en-ring\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 7h6l3 9-4 3a24 24 0 0 0 9 9l3-4 9 3v6c0 2-2 4-4 4C22 37 11 26 11 11c0-2 2-4 4-4z\"/></g></svg></span><span><small>Вызвать мастера по телефону</small><b>+998 71 231 12 21</b></span></a><div class=\"en-hero-ctas\"><a href=\"#en-form\" class=\"btn btn-line\">Оставить заявку онлайн <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a></div></div><div class=\"en-hours\"><span><i class=\"en-live\" id=\"enLive\"></i><span id=\"enNow\" style=\"padding:0;background:none\">Ежедневно 09:00–19:00</span></span><span><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M30 6a10 10 0 0 0-9 14L7 34a4 4 0 0 0 6 6l14-14a10 10 0 0 0 13-12l-6 6-6-2-2-6z\"/></g></svg>Свои инструменты и расходные материалы</span><span><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 43s14-13 14-24a14 14 0 0 0-28 0c0 11 14 24 14 24z\"/><circle cx=\"24\" cy=\"19\" r=\"5\"/></g></svg>Ташкент и регионы</span></div></div><div class=\"en-hero-media\"><img srcset=\"https://static.wixstatic.com/media/a8ce0d_f24540adc0564d2a9b126d3835905a64~mv2.jpeg/v1/fill/w_550,h_600,al_c,q_80,enc_auto/x.jpg 550w, https://static.wixstatic.com/media/a8ce0d_f24540adc0564d2a9b126d3835905a64~mv2.jpeg/v1/fill/w_825,h_900,al_c,q_80,enc_auto/x.jpg 825w, https://static.wixstatic.com/media/a8ce0d_f24540adc0564d2a9b126d3835905a64~mv2.jpeg/v1/fill/w_1100,h_1200,al_c,q_80,enc_auto/x.jpg 1100w\" sizes=\"(max-width: 605px) 100vw, 605px\" fetchpriority=\"high\" src=\"https://static.wixstatic.com/media/a8ce0d_f24540adc0564d2a9b126d3835905a64~mv2.jpeg/v1/fill/w_1100,h_1200,al_c,q_80,enc_auto/x.jpg\" alt=\"Мастер Kashlux устанавливает смеситель на раковину\"><div class=\"en-chip\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M24 5l16 6v11c0 10-7 18-16 21C15 40 8 32 8 22V11z\"/><path d=\"M17 24l5 5 9-10\"/></g></svg><div><b>Мастера Kashlux</b>Монтаж оборудования, купленного у нас или в другом месте</div></div></div></div></div></section><section class=\"en-svc\" id=\"en-svc\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Услуги</span><h2 class=\"h-section\" style=\"margin-top:18px\">Чем <em>поможем</em></h2></div><p class=\"lead\">Каждый день клиенты покупают оборудование в наших шоурумах. Мастера Kashlux помогают правильно его установить и обслуживать.</p></div><div class=\"en-svc-grid\"><article class=\"en-svc-card\"><div class=\"en-ph\"><img srcset=\"https://static.wixstatic.com/media/a10f6b_01be3925baa54a98a3fee0b275d55f94~mv2.png/v1/fill/w_350,h_450,al_c,q_80,enc_auto/x.jpg 350w, https://static.wixstatic.com/media/a10f6b_01be3925baa54a98a3fee0b275d55f94~mv2.png/v1/fill/w_525,h_675,al_c,q_80,enc_auto/x.jpg 525w, https://static.wixstatic.com/media/a10f6b_01be3925baa54a98a3fee0b275d55f94~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg 700w\" sizes=\"(max-width: 385px) 100vw, 385px\" loading=\"lazy\" decoding=\"async\" src=\"https://static.wixstatic.com/media/a10f6b_01be3925baa54a98a3fee0b275d55f94~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg\" alt=\"Мастер меняет трубы\"></div><span class=\"en-ico\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M8 12h6v24H8zM14 18h14v12H14zM28 14h6v20h-6zM34 20h8v8h-8z\"/></g></svg></span><div class=\"en-svc-body\"><small>01</small><h3>Замена труб</h3><p>Снимем старые и установим новые трубы водоснабжения и отопления.</p><button type=\"button\" data-svc=\"Замена труб\">Вызвать мастера <svg viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></article><article class=\"en-svc-card\"><div class=\"en-ph\"><img srcset=\"https://static.wixstatic.com/media/a10f6b_8633c91fe21c43d9aa0f7e6ca8c7f634~mv2.png/v1/fill/w_350,h_450,al_c,q_80,enc_auto/x.jpg 350w, https://static.wixstatic.com/media/a10f6b_8633c91fe21c43d9aa0f7e6ca8c7f634~mv2.png/v1/fill/w_525,h_675,al_c,q_80,enc_auto/x.jpg 525w, https://static.wixstatic.com/media/a10f6b_8633c91fe21c43d9aa0f7e6ca8c7f634~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg 700w\" sizes=\"(max-width: 385px) 100vw, 385px\" loading=\"lazy\" decoding=\"async\" src=\"https://static.wixstatic.com/media/a10f6b_8633c91fe21c43d9aa0f7e6ca8c7f634~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg\" alt=\"Очистка канализационной трубы\"></div><span class=\"en-ico\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M28 6h8v16h-8zM10 22h26a12 12 0 01-12 12h-2a12 12 0 01-12-12zM18 34l-2 8h14l-2-8\"/></g></svg></span><div class=\"en-svc-body\"><small>02</small><h3>Очистка канализации</h3><p>Устраним засоры и восстановим нормальный сток.</p><button type=\"button\" data-svc=\"Очистка канализации\">Вызвать мастера <svg viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></article><article class=\"en-svc-card\"><div class=\"en-ph\"><img srcset=\"https://static.wixstatic.com/media/a10f6b_0806b3dade7745c38825b0baba4739dd~mv2.png/v1/fill/w_350,h_450,al_c,q_80,enc_auto/x.jpg 350w, https://static.wixstatic.com/media/a10f6b_0806b3dade7745c38825b0baba4739dd~mv2.png/v1/fill/w_525,h_675,al_c,q_80,enc_auto/x.jpg 525w, https://static.wixstatic.com/media/a10f6b_0806b3dade7745c38825b0baba4739dd~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg 700w\" sizes=\"(max-width: 385px) 100vw, 385px\" loading=\"lazy\" decoding=\"async\" src=\"https://static.wixstatic.com/media/a10f6b_0806b3dade7745c38825b0baba4739dd~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg\" alt=\"Настройка водонагревателя\"></div><span class=\"en-ico\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M20 5h8M17 9h14a4 4 0 014 4v24a4 4 0 01-4 4H17a4 4 0 01-4-4V13a4 4 0 014-4z\"/><circle cx=\"24\" cy=\"18\" r=\"2.5\"/><path d=\"M21 30h6M18 41v3M30 41v3\"/></g></svg></span><div class=\"en-svc-body\"><small>03</small><h3>Системы горячей воды</h3><p>Установим и отремонтируем водонагреватели и системы горячего водоснабжения.</p><button type=\"button\" data-svc=\"Монтаж и ремонт систем горячей воды\">Вызвать мастера <svg viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></article><article class=\"en-svc-card\"><div class=\"en-ph\"><img srcset=\"https://static.wixstatic.com/media/a10f6b_8c8b97e4468e470aa77a1a57490f495d~mv2.png/v1/fill/w_350,h_450,al_c,q_80,enc_auto/x.jpg 350w, https://static.wixstatic.com/media/a10f6b_8c8b97e4468e470aa77a1a57490f495d~mv2.png/v1/fill/w_525,h_675,al_c,q_80,enc_auto/x.jpg 525w, https://static.wixstatic.com/media/a10f6b_8c8b97e4468e470aa77a1a57490f495d~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg 700w\" sizes=\"(max-width: 385px) 100vw, 385px\" loading=\"lazy\" decoding=\"async\" src=\"https://static.wixstatic.com/media/a10f6b_8c8b97e4468e470aa77a1a57490f495d~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg\" alt=\"Мастер монтирует сантехнику в ванной\"></div><span class=\"en-ico\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 24h36v4a10 10 0 01-10 10H16A10 10 0 016 28z\"/><path d=\"M12 24V12a4 4 0 018 0M14 38l-2 4M34 38l2 4\"/></g></svg></span><div class=\"en-svc-body\"><small>04</small><h3>Ванны, душевые и инсталляции</h3><p>Установим ванны, душевые кабины, инсталляции и подвесные унитазы.</p><button type=\"button\" data-svc=\"Монтаж ванн, душевых кабин и инсталляций\">Вызвать мастера <svg viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></article></div></div></section><section class=\"en-proc\" id=\"en-proc\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Процесс</span><h2 class=\"h-section\" style=\"margin-top:18px\">Как всё <em>пройдёт</em></h2></div><p class=\"lead\">Узнайте заранее, как всё будет: от звонка до оценки работы мастера.</p></div><div class=\"en-proc-grid\"><ol class=\"en-steps\" id=\"enSteps\"><li class=\"en-step on\"><button type=\"button\" aria-current=\"step\"><span class=\"en-n\">01</span><span><b>Свяжитесь с оператором</b><span class=\"en-t\">Позвоните или оставьте заявку</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li><li class=\"en-step\"><button type=\"button\"><span class=\"en-n\">02</span><span><b>Опишите проблему</b><span class=\"en-t\">Чем подробнее, тем точнее</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li><li class=\"en-step\"><button type=\"button\"><span class=\"en-n\">03</span><span><b>Знакомство с мастером</b><span class=\"en-t\">Имя мастера и время визита</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li><li class=\"en-step\"><button type=\"button\"><span class=\"en-n\">04</span><span><b>Проверьте мастера</b><span class=\"en-t\">Инструменты при себе</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li><li class=\"en-step\"><button type=\"button\"><span class=\"en-n\">05</span><span><b>Оцените работу</b><span class=\"en-t\">Ваш отзыв помогает улучшить сервис</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li></ol><div class=\"en-stage\" aria-live=\"polite\"><div class=\"pat-line\" aria-hidden=\"true\"></div><div id=\"enStage\"></div><div class=\"en-tip\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"24\" r=\"17\"/><path d=\"M24 14v11l7 4\"/></g></svg><span>Мастера работают ежедневно с 09:00 до 19:00</span></div></div></div></div></section><section class=\"en-req\" id=\"en-form\"><div class=\"wrap\"><div class=\"en-req-grid\"><div><span class=\"eyebrow\">Заявка</span><h2 class=\"h-section\" style=\"margin-top:18px\">Вызвать <em>мастера</em></h2><p class=\"lead\" style=\"margin-top:16px\">Заполните заявку. Оператор перезвонит, уточнит детали и назовёт имя мастера и время визита.</p><ul class=\"en-perks\"><li><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M30 6a10 10 0 0 0-9 14L7 34a4 4 0 0 0 6 6l14-14a10 10 0 0 0 13-12l-6 6-6-2-2-6z\"/></g></svg><span><b>Полный набор инструментов</b><span>Мастер приезжает с инструментом и расходными материалами.</span></span></li><li><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 10h32v22H20l-8 7v-7H8z\"/><path d=\"M15 19h18M15 25h11\"/></g></svg><span><b>Стоимость — по выполненной работе</b><span>Опишите объект, и оператор назовёт примерную стоимость.</span></span></li><li><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"24\" r=\"17\"/><path d=\"M24 14v11l7 4\"/></g></svg><span><b>Ежедневно 09:00–19:00</b><span>Работаем каждый день, но не круглосуточно.</span></span></li></ul></div><form class=\"en-form\" id=\"enForm\" novalidate><div class=\"en-f full\"><label for=\"enService\">Услуга</label><select id=\"enService\" name=\"service\" required><option value=\"\">Выберите услугу</option><option>Замена труб</option><option>Очистка канализации</option><option>Монтаж и ремонт систем горячей воды</option><option>Монтаж ванн, душевых кабин и инсталляций</option><option>Другое — опишу в комментарии</option></select><span class=\"en-e\">Выберите услугу</span></div><div class=\"en-f\"><label for=\"enDistrict\">Район</label><select id=\"enDistrict\" name=\"district\" required><option value=\"\">Выберите район</option><option>Алмазарский</option><option>Бектемирский</option><option>Мирабадский</option><option>Мирзо-Улугбекский</option><option>Сергелийский</option><option>Учтепинский</option><option>Чиланзарский</option><option>Шайхантахурский</option><option>Юнусабадский</option><option>Яккасарайский</option><option>Яшнабадский</option><option>Янгихаётский</option><option>Ташкентская область</option><option>Другой регион</option></select><span class=\"en-e\">Выберите район</span></div><div class=\"en-f\"><label for=\"enAddr\">Улица, дом</label><input id=\"enAddr\" name=\"address\" autocomplete=\"street-address\" placeholder=\"ул. …, дом …\" required><span class=\"en-e\">Укажите адрес</span></div><div class=\"en-f full\"><span class=\"en-l\" id=\"enUrgL\">Срочность</span><div class=\"en-seg\" role=\"radiogroup\" aria-labelledby=\"enUrgL\"><i class=\"en-thumb\" aria-hidden=\"true\"></i><label><input type=\"radio\" name=\"urg\" value=\"Сегодня\" checked><span>Сегодня</span></label><label><input type=\"radio\" name=\"urg\" value=\"В ближайшие дни\"><span>1–2 дня</span></label><label><input type=\"radio\" name=\"urg\" value=\"Не срочно\"><span>Не срочно</span></label></div><span class=\"en-seg-note\" id=\"enUrgNote\">Постараемся приехать сегодня. Время подтвердит оператор.</span></div><div class=\"en-f\"><label for=\"enDate\">Дата визита</label><input id=\"enDate\" name=\"date\" type=\"date\" required><span class=\"en-e\">Выберите дату</span></div><div class=\"en-f\"><label for=\"enPhone\">Телефон</label><input id=\"enPhone\" name=\"phone\" type=\"tel\" inputmode=\"tel\" autocomplete=\"tel\" placeholder=\"+998 __ ___ __ __\" required><span class=\"en-e\">Введите номер полностью</span></div><div class=\"en-f full\" id=\"enSlotsF\"><span class=\"en-l\" id=\"enSlotL\">Удобное время</span><div class=\"en-slots\" role=\"radiogroup\" aria-labelledby=\"enSlotL\" id=\"enSlots\"></div><span class=\"en-e\">Выберите время</span></div><div class=\"en-f full\"><label for=\"enMsg\">Что случилось</label><textarea id=\"enMsg\" name=\"msg\" placeholder=\"Например: течёт смеситель на кухне, нужна замена\"></textarea></div><div class=\"en-foot\"><span></span><button type=\"submit\" class=\"btn btn-orange\">Вызвать мастера <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div><div class=\"en-ok\" id=\"enOk\" role=\"status\"><div class=\"en-tick\"><svg viewBox=\"0 0 48 48\"><path d=\"M12 25l8 8 16-17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\"/></svg></div><h3>Заявка принята</h3><p>Оператор перезвонит, подтвердит время и назовёт имя мастера.</p><dl id=\"enSum\"></dl><div style=\"margin-top:22px\"><button type=\"button\" class=\"btn btn-navy\" id=\"enAgain\">Новая заявка</button></div></div></form></div></div></section><section class=\"en-faq\" id=\"en-faq\"><div class=\"wrap\"><div class=\"en-faq-grid\"><div><span class=\"eyebrow\">Вопросы</span><h2 class=\"h-section\" style=\"margin-top:18px\">Частые <em>вопросы</em></h2><p class=\"lead\" style=\"margin-top:16px\">Коротко о стоимости, инструментах, выездах в регионы и графике работы мастеров.</p><div class=\"en-hot\"><div class=\"en-ic\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 7h6l3 9-4 3a24 24 0 0 0 9 9l3-4 9 3v6c0 2-2 4-4 4C22 37 11 26 11 11c0-2 2-4 4-4z\"/></g></svg></div><div><small>Оператор · ежедневно 09:00–19:00</small><a href=\"tel:+998712311221\">+998 71 231 12 21</a></div></div></div><div class=\"en-acc\"><details open><summary>Входит ли демонтаж в стоимость установки?<i></i></summary><p>Нет. Демонтаж старой сантехники оплачивается отдельно.</p></details><details><summary>Привезёт ли мастер инструменты и расходные материалы?<i></i></summary><p>Да. Мастер приезжает с полным набором инструментов и расходных материалов для монтажа. Если при обсуждении заказа понадобится дополнительное оборудование, мастер возьмёт его с собой.</p></details><details><summary>Работают ли мастера Kashlux в регионах?<i></i></summary><p>Да, но с ограничениями. В регионы мастера выезжают в основном на крупные объекты. Подробности уточните у оператора.</p></details><details><summary>Вы работаете круглосуточно?<i></i></summary><p>Нет. Мастера работают ежедневно с 09:00 до 19:00.</p></details><details><summary>Сколько стоят услуги мастера?<i></i></summary><p>Обычно стоимость согласуют после окончания работы. Чтобы узнать примерную цену заранее, подробно опишите объект оператору. Мы подготовим оценку. Дополнительные работы оплачиваются отдельно.</p></details></div></div></div></section><section class=\"en-cta\"><div class=\"pat-line\" aria-hidden=\"true\"></div><div class=\"wrap\"><div class=\"en-cta-in\"><div><h2>Течёт, засорилось или пора менять?</h2><p>Позвоните, и оператор подберёт мастера и время. Если нужен полный ремонт ванной, посмотрите наши услуги дизайна и монтажа.</p></div><div class=\"en-cta-btns\"><a href=\"tel:+998712311221\" class=\"btn btn-navy kl-magnet\">Позвонить мастеру <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a><a href=\"/help-design\" class=\"btn btn-line\">Все услуги</a></div></div></div></section>\n"},"uz":{"page":"\n<section class=\"en-hero\"><div class=\"wrap\"><div class=\"en-crumbs\"><a href=\"/\">Boş sahifa</a> / <a href=\"/help-design\">Xizmatlar</a> / Santexnika yordami</div><div class=\"en-hero-grid\"><div class=\"en-hero-panel\"><div class=\"pat-line\" aria-hidden=\"true\"></div><div><span class=\"eyebrow\">Kashlux Service</span><h1 style=\"margin-top:22px\">Santexnika <em>yordami</em></h1><p class=\"en-sub\">Santexnikani örnatamiz va taʼmirlaymiz.</p><p class=\"en-desc\">Kashlux ustalari santexnika işlarini bajaradi: quvurlarni almaştiriş, kanalizatsiya, issiq suv, vanna, duş kabinalari va installyatsiyalarni örnatiş.</p><a class=\"en-call kl-magnet\" href=\"tel:+998712311221\"><span class=\"en-ring\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 7h6l3 9-4 3a24 24 0 0 0 9 9l3-4 9 3v6c0 2-2 4-4 4C22 37 11 26 11 11c0-2 2-4 4-4z\"/></g></svg></span><span><small>Ustani telefon orqali çaqiriş</small><b>+998 71 231 12 21</b></span></a><div class=\"en-hero-ctas\"><a href=\"#en-form\" class=\"btn btn-line\">Onlayn ariza qoldiriş <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a></div></div><div class=\"en-hours\"><span><i class=\"en-live\" id=\"enLive\"></i><span id=\"enNow\" style=\"padding:0;background:none\">Har kuni 09:00–19:00</span></span><span><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M30 6a10 10 0 0 0-9 14L7 34a4 4 0 0 0 6 6l14-14a10 10 0 0 0 13-12l-6 6-6-2-2-6z\"/></g></svg>Öz asboblari va sarf materiallari</span><span><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 43s14-13 14-24a14 14 0 0 0-28 0c0 11 14 24 14 24z\"/><circle cx=\"24\" cy=\"19\" r=\"5\"/></g></svg>Toşkent va viloyatlar</span></div></div><div class=\"en-hero-media\"><img srcset=\"https://static.wixstatic.com/media/a8ce0d_f24540adc0564d2a9b126d3835905a64~mv2.jpeg/v1/fill/w_550,h_600,al_c,q_80,enc_auto/x.jpg 550w, https://static.wixstatic.com/media/a8ce0d_f24540adc0564d2a9b126d3835905a64~mv2.jpeg/v1/fill/w_825,h_900,al_c,q_80,enc_auto/x.jpg 825w, https://static.wixstatic.com/media/a8ce0d_f24540adc0564d2a9b126d3835905a64~mv2.jpeg/v1/fill/w_1100,h_1200,al_c,q_80,enc_auto/x.jpg 1100w\" sizes=\"(max-width: 605px) 100vw, 605px\" fetchpriority=\"high\" src=\"https://static.wixstatic.com/media/a8ce0d_f24540adc0564d2a9b126d3835905a64~mv2.jpeg/v1/fill/w_1100,h_1200,al_c,q_80,enc_auto/x.jpg\" alt=\"Kashlux ustasi rakovinaga aralaştirgiç örnatmoqda\"><div class=\"en-chip\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M24 5l16 6v11c0 10-7 18-16 21C15 40 8 32 8 22V11z\"/><path d=\"M17 24l5 5 9-10\"/></g></svg><div><b>Kashlux ustalari</b>Bizdan yoki boşqa joydan xarid qilingan uskunani örnatiş</div></div></div></div></div></section><section class=\"en-svc\" id=\"en-svc\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Xizmatlar</span><h2 class=\"h-section\" style=\"margin-top:18px\"><em>Qanday yordam</em> beramiz</h2></div><p class=\"lead\">Har kuni mijozlar şourumlarimizdan uskuna xarid qiladi. Kashlux ustalari uni töğri örnatiş va unga xizmat körsatişda yordam beradi.</p></div><div class=\"en-svc-grid\"><article class=\"en-svc-card\"><div class=\"en-ph\"><img srcset=\"https://static.wixstatic.com/media/a10f6b_01be3925baa54a98a3fee0b275d55f94~mv2.png/v1/fill/w_350,h_450,al_c,q_80,enc_auto/x.jpg 350w, https://static.wixstatic.com/media/a10f6b_01be3925baa54a98a3fee0b275d55f94~mv2.png/v1/fill/w_525,h_675,al_c,q_80,enc_auto/x.jpg 525w, https://static.wixstatic.com/media/a10f6b_01be3925baa54a98a3fee0b275d55f94~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg 700w\" sizes=\"(max-width: 385px) 100vw, 385px\" loading=\"lazy\" decoding=\"async\" src=\"https://static.wixstatic.com/media/a10f6b_01be3925baa54a98a3fee0b275d55f94~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg\" alt=\"Usta quvurlarni almaştirmoqda\"></div><span class=\"en-ico\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M8 12h6v24H8zM14 18h14v12H14zM28 14h6v20h-6zM34 20h8v8h-8z\"/></g></svg></span><div class=\"en-svc-body\"><small>01</small><h3>Quvurlarni almaştiriş</h3><p>Eski suv taʼminoti va isitiş quvurlarini olib taşlab, yangilarini örnatamiz.</p><button type=\"button\" data-svc=\"Quvurlarni almaştiriş\">Ustani çaqiriş <svg viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></article><article class=\"en-svc-card\"><div class=\"en-ph\"><img srcset=\"https://static.wixstatic.com/media/a10f6b_8633c91fe21c43d9aa0f7e6ca8c7f634~mv2.png/v1/fill/w_350,h_450,al_c,q_80,enc_auto/x.jpg 350w, https://static.wixstatic.com/media/a10f6b_8633c91fe21c43d9aa0f7e6ca8c7f634~mv2.png/v1/fill/w_525,h_675,al_c,q_80,enc_auto/x.jpg 525w, https://static.wixstatic.com/media/a10f6b_8633c91fe21c43d9aa0f7e6ca8c7f634~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg 700w\" sizes=\"(max-width: 385px) 100vw, 385px\" loading=\"lazy\" decoding=\"async\" src=\"https://static.wixstatic.com/media/a10f6b_8633c91fe21c43d9aa0f7e6ca8c7f634~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg\" alt=\"Kanalizatsiya quvurini tozalaş\"></div><span class=\"en-ico\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M28 6h8v16h-8zM10 22h26a12 12 0 01-12 12h-2a12 12 0 01-12-12zM18 34l-2 8h14l-2-8\"/></g></svg></span><div class=\"en-svc-body\"><small>02</small><h3>Kanalizatsiyani tozalaş</h3><p>Tiqilişlarni bartaraf etamiz va suvning normal oqişini tiklaymiz.</p><button type=\"button\" data-svc=\"Kanalizatsiyani tozalaş\">Ustani çaqiriş <svg viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></article><article class=\"en-svc-card\"><div class=\"en-ph\"><img srcset=\"https://static.wixstatic.com/media/a10f6b_0806b3dade7745c38825b0baba4739dd~mv2.png/v1/fill/w_350,h_450,al_c,q_80,enc_auto/x.jpg 350w, https://static.wixstatic.com/media/a10f6b_0806b3dade7745c38825b0baba4739dd~mv2.png/v1/fill/w_525,h_675,al_c,q_80,enc_auto/x.jpg 525w, https://static.wixstatic.com/media/a10f6b_0806b3dade7745c38825b0baba4739dd~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg 700w\" sizes=\"(max-width: 385px) 100vw, 385px\" loading=\"lazy\" decoding=\"async\" src=\"https://static.wixstatic.com/media/a10f6b_0806b3dade7745c38825b0baba4739dd~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg\" alt=\"Suv isitgiçni sozlaş\"></div><span class=\"en-ico\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M20 5h8M17 9h14a4 4 0 014 4v24a4 4 0 01-4 4H17a4 4 0 01-4-4V13a4 4 0 014-4z\"/><circle cx=\"24\" cy=\"18\" r=\"2.5\"/><path d=\"M21 30h6M18 41v3M30 41v3\"/></g></svg></span><div class=\"en-svc-body\"><small>03</small><h3>Issiq suv tizimlari</h3><p>Suv isitgiçlar va issiq suv taʼminoti tizimlarini örnatamiz va taʼmirlaymiz.</p><button type=\"button\" data-svc=\"Issiq suv tizimlarini örnatiş va taʼmirlaş\">Ustani çaqiriş <svg viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></article><article class=\"en-svc-card\"><div class=\"en-ph\"><img srcset=\"https://static.wixstatic.com/media/a10f6b_8c8b97e4468e470aa77a1a57490f495d~mv2.png/v1/fill/w_350,h_450,al_c,q_80,enc_auto/x.jpg 350w, https://static.wixstatic.com/media/a10f6b_8c8b97e4468e470aa77a1a57490f495d~mv2.png/v1/fill/w_525,h_675,al_c,q_80,enc_auto/x.jpg 525w, https://static.wixstatic.com/media/a10f6b_8c8b97e4468e470aa77a1a57490f495d~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg 700w\" sizes=\"(max-width: 385px) 100vw, 385px\" loading=\"lazy\" decoding=\"async\" src=\"https://static.wixstatic.com/media/a10f6b_8c8b97e4468e470aa77a1a57490f495d~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg\" alt=\"Usta hammomda santexnika örnatmoqda\"></div><span class=\"en-ico\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 24h36v4a10 10 0 01-10 10H16A10 10 0 016 28z\"/><path d=\"M12 24V12a4 4 0 018 0M14 38l-2 4M34 38l2 4\"/></g></svg></span><div class=\"en-svc-body\"><small>04</small><h3>Vannalar, duş kabinalari va installyatsiyalar</h3><p>Vanna, duş kabinalari, installyatsiyalar va osma unitazlarni örnatamiz.</p><button type=\"button\" data-svc=\"Vanna, duş kabinalari va installyatsiyalarni örnatiş\">Ustani çaqiriş <svg viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></article></div></div></section><section class=\"en-proc\" id=\"en-proc\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Jarayon</span><h2 class=\"h-section\" style=\"margin-top:18px\">Hammasi qanday <em>ötadi</em></h2></div><p class=\"lead\">Hammasi qanday bölişini oldindan bilib oling: qönğiroqdan usta işini baholaşgaça.</p></div><div class=\"en-proc-grid\"><ol class=\"en-steps\" id=\"enSteps\"><li class=\"en-step on\"><button type=\"button\" aria-current=\"step\"><span class=\"en-n\">01</span><span><b>Operator bilan boğlaning</b><span class=\"en-t\">Qönğiroq qiling yoki ariza qoldiring</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li><li class=\"en-step\"><button type=\"button\"><span class=\"en-n\">02</span><span><b>Muammoni tasvirlang</b><span class=\"en-t\">Qança batafsil bölsa, şunça aniq</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li><li class=\"en-step\"><button type=\"button\"><span class=\"en-n\">03</span><span><b>Usta bilan tanişuv</b><span class=\"en-t\">Usta ismi va taşrif vaqti</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li><li class=\"en-step\"><button type=\"button\"><span class=\"en-n\">04</span><span><b>Ustani tekşiring</b><span class=\"en-t\">Asboblar özi bilan</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li><li class=\"en-step\"><button type=\"button\"><span class=\"en-n\">05</span><span><b>Işni baholang</b><span class=\"en-t\">Fikringiz xizmatni yaxşilaşga yordam beradi</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li></ol><div class=\"en-stage\" aria-live=\"polite\"><div class=\"pat-line\" aria-hidden=\"true\"></div><div id=\"enStage\"></div><div class=\"en-tip\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"24\" r=\"17\"/><path d=\"M24 14v11l7 4\"/></g></svg><span>Ustalar har kuni 09:00 dan 19:00 gaça işlaydi</span></div></div></div></div></section><section class=\"en-req\" id=\"en-form\"><div class=\"wrap\"><div class=\"en-req-grid\"><div><span class=\"eyebrow\">Ariza</span><h2 class=\"h-section\" style=\"margin-top:18px\"><em>Usta</em> çaqiriş</h2><p class=\"lead\" style=\"margin-top:16px\">Arizani töldiring. Operator qayta qönğiroq qilib, tafsilotlarni aniqlaydi, usta ismini va taşrif vaqtini aytadi.</p><ul class=\"en-perks\"><li><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M30 6a10 10 0 0 0-9 14L7 34a4 4 0 0 0 6 6l14-14a10 10 0 0 0 13-12l-6 6-6-2-2-6z\"/></g></svg><span><b>Töliq asboblar töplami</b><span>Usta asboblar va sarf materiallari bilan keladi.</span></span></li><li><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 10h32v22H20l-8 7v-7H8z\"/><path d=\"M15 19h18M15 25h11\"/></g></svg><span><b>Narx bajarilgan iş böyiça</b><span>Obyektni tasvirlang, operator taxminiy narxni aytadi.</span></span></li><li><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"24\" r=\"17\"/><path d=\"M24 14v11l7 4\"/></g></svg><span><b>Har kuni 09:00–19:00</b><span>Har kuni işlaymiz, lekin keça-kunduz emas.</span></span></li></ul></div><form class=\"en-form\" id=\"enForm\" novalidate><div class=\"en-f full\"><label for=\"enService\">Xizmat</label><select id=\"enService\" name=\"service\" required><option value=\"\">Xizmatni tanlang</option><option>Quvurlarni almaştiriş</option><option>Kanalizatsiyani tozalaş</option><option>Issiq suv tizimlarini örnatiş va taʼmirlaş</option><option>Vanna, duş kabinalari va installyatsiyalarni örnatiş</option><option>Boşqa — izohda yozaman</option></select><span class=\"en-e\">Xizmatni tanlang</span></div><div class=\"en-f\"><label for=\"enDistrict\">Tuman</label><select id=\"enDistrict\" name=\"district\" required><option value=\"\">Tumanni tanlang</option><option>Olmazor</option><option>Bektemir</option><option>Mirobod</option><option>Mirzo Uluğbek</option><option>Sergeli</option><option>Uçtepa</option><option>Çilonzor</option><option>Şayxontohur</option><option>Yunusobod</option><option>Yakkasaroy</option><option>Yaşnobod</option><option>Yangihayot</option><option>Toşkent viloyati</option><option>Boşqa viloyat</option></select><span class=\"en-e\">Tumanni tanlang</span></div><div class=\"en-f\"><label for=\"enAddr\">Köça, uy</label><input id=\"enAddr\" name=\"address\" autocomplete=\"street-address\" placeholder=\"… köç., … uy\" required><span class=\"en-e\">Manzilni kiriting</span></div><div class=\"en-f full\"><span class=\"en-l\" id=\"enUrgL\">Şoşilinçlik</span><div class=\"en-seg\" role=\"radiogroup\" aria-labelledby=\"enUrgL\"><i class=\"en-thumb\" aria-hidden=\"true\"></i><label><input type=\"radio\" name=\"urg\" value=\"Bugun\" checked><span>Bugun</span></label><label><input type=\"radio\" name=\"urg\" value=\"Yaqin kunlarda\"><span>1–2 kun</span></label><label><input type=\"radio\" name=\"urg\" value=\"Şoşilinç emas\"><span>Şoşilinç emas</span></label></div><span class=\"en-seg-note\" id=\"enUrgNote\">Bugun kelişga harakat qilamiz. Vaqtni operator tasdiqlaydi.</span></div><div class=\"en-f\"><label for=\"enDate\">Taşrif sanasi</label><input id=\"enDate\" name=\"date\" type=\"date\" required><span class=\"en-e\">Sanani tanlang</span></div><div class=\"en-f\"><label for=\"enPhone\">Telefon</label><input id=\"enPhone\" name=\"phone\" type=\"tel\" inputmode=\"tel\" autocomplete=\"tel\" placeholder=\"+998 __ ___ __ __\" required><span class=\"en-e\">Raqamni töliq kiriting</span></div><div class=\"en-f full\" id=\"enSlotsF\"><span class=\"en-l\" id=\"enSlotL\">Qulay vaqt</span><div class=\"en-slots\" role=\"radiogroup\" aria-labelledby=\"enSlotL\" id=\"enSlots\"></div><span class=\"en-e\">Vaqtni tanlang</span></div><div class=\"en-f full\"><label for=\"enMsg\">Nima böldi</label><textarea id=\"enMsg\" name=\"msg\" placeholder=\"Masalan: oşxonadagi aralaştirgiçdan suv oqyapti, almaştiriş kerak\"></textarea></div><div class=\"en-foot\"><span></span><button type=\"submit\" class=\"btn btn-orange\">Ustani çaqiriş <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div><div class=\"en-ok\" id=\"enOk\" role=\"status\"><div class=\"en-tick\"><svg viewBox=\"0 0 48 48\"><path d=\"M12 25l8 8 16-17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\"/></svg></div><h3>Ariza qabul qilindi</h3><p>Operator qayta qönğiroq qilib, vaqtni tasdiqlaydi va ustaning ismini aytadi.</p><dl id=\"enSum\"></dl><div style=\"margin-top:22px\"><button type=\"button\" class=\"btn btn-navy\" id=\"enAgain\">Yangi ariza</button></div></div></form></div></div></section><section class=\"en-faq\" id=\"en-faq\"><div class=\"wrap\"><div class=\"en-faq-grid\"><div><span class=\"eyebrow\">Savollar</span><h2 class=\"h-section\" style=\"margin-top:18px\">Köp beriladigan <em>savollar</em></h2><p class=\"lead\" style=\"margin-top:16px\">Narx, asboblar, viloyatlarga boriş va ustalarning iş vaqti haqida qisqaça.</p><div class=\"en-hot\"><div class=\"en-ic\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 7h6l3 9-4 3a24 24 0 0 0 9 9l3-4 9 3v6c0 2-2 4-4 4C22 37 11 26 11 11c0-2 2-4 4-4z\"/></g></svg></div><div><small>Operator · har kuni 09:00–19:00</small><a href=\"tel:+998712311221\">+998 71 231 12 21</a></div></div></div><div class=\"en-acc\"><details open><summary>Eski jihozni olib taşlaş örnatiş narxiga kiradimi?<i></i></summary><p>Yöq. Eski santexnikani olib taşlaş alohida tölanadi.</p></details><details><summary>Usta asboblar va sarf materiallarini olib keladimi?<i></i></summary><p>Ha. Usta örnatiş uçun asboblar va sarf materiallarining töliq töplami bilan keladi. Agar buyurtmani muhokama qilişda qöşimça uskuna kerak bölsa, usta uni özi bilan olib keladi.</p></details><details><summary>Kashlux ustalari viloyatlarda işlaydimi?<i></i></summary><p>Ha, lekin çeklovlar bor. Viloyatlarga ustalar asosan yirik obyektlar uçun boradi. Tafsilotlarni operatordan sörang.</p></details><details><summary>Keça-kunduz işlaysizmi?<i></i></summary><p>Yöq. Ustalar har kuni 09:00 dan 19:00 gaça işlaydi.</p></details><details><summary>Usta xizmatlari qança turadi?<i></i></summary><p>Odatda narx iş tugagandan keyin kelişiladi. Taxminiy narxni oldindan biliş uçun operatorga obyektni batafsil tasvirlab bering. Biz baho tayyorlaymiz. Qöşimça işlar alohida tölanadi.</p></details></div></div></div></section><section class=\"en-cta\"><div class=\"pat-line\" aria-hidden=\"true\"></div><div class=\"wrap\"><div class=\"en-cta-in\"><div><h2>Suv oqyaptimi, tiqilib qoldimi yoki almaştiriş kerakmi?</h2><p>Qönğiroq qiling, operator usta va vaqtni tanlaydi. Hammomni töliq taʼmirlaş kerak bölsa, dizayn va örnatiş xizmatlarimizni köring.</p></div><div class=\"en-cta-btns\"><a href=\"tel:+998712311221\" class=\"btn btn-navy kl-magnet\">Ustaga qönğiroq qiliş <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a><a href=\"/help-design\" class=\"btn btn-line\">Barça xizmatlar</a></div></div></div></section>\n"},"en":{"page":"\n<section class=\"en-hero\"><div class=\"wrap\"><div class=\"en-crumbs\"><a href=\"/\">Home</a> / <a href=\"/help-design\">Services</a> / Plumbing help</div><div class=\"en-hero-grid\"><div class=\"en-hero-panel\"><div class=\"pat-line\" aria-hidden=\"true\"></div><div><span class=\"eyebrow\">Kashlux Service</span><h1 style=\"margin-top:22px\">Plumbing <em>help</em></h1><p class=\"en-sub\">We install and repair plumbing.</p><p class=\"en-desc\">Kashlux plumbers handle plumbing tasks: pipe replacement, drains, hot water, installation of bathtubs, shower cabins and concealed frames.</p><a class=\"en-call kl-magnet\" href=\"tel:+998712311221\"><span class=\"en-ring\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 7h6l3 9-4 3a24 24 0 0 0 9 9l3-4 9 3v6c0 2-2 4-4 4C22 37 11 26 11 11c0-2 2-4 4-4z\"/></g></svg></span><span><small>Call a plumber by phone</small><b>+998 71 231 12 21</b></span></a><div class=\"en-hero-ctas\"><a href=\"#en-form\" class=\"btn btn-line\">Send a request online <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a></div></div><div class=\"en-hours\"><span><i class=\"en-live\" id=\"enLive\"></i><span id=\"enNow\" style=\"padding:0;background:none\">Daily 09:00–19:00</span></span><span><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M30 6a10 10 0 0 0-9 14L7 34a4 4 0 0 0 6 6l14-14a10 10 0 0 0 13-12l-6 6-6-2-2-6z\"/></g></svg>Our own tools and consumables</span><span><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 43s14-13 14-24a14 14 0 0 0-28 0c0 11 14 24 14 24z\"/><circle cx=\"24\" cy=\"19\" r=\"5\"/></g></svg>Tashkent and regions</span></div></div><div class=\"en-hero-media\"><img srcset=\"https://static.wixstatic.com/media/a8ce0d_f24540adc0564d2a9b126d3835905a64~mv2.jpeg/v1/fill/w_550,h_600,al_c,q_80,enc_auto/x.jpg 550w, https://static.wixstatic.com/media/a8ce0d_f24540adc0564d2a9b126d3835905a64~mv2.jpeg/v1/fill/w_825,h_900,al_c,q_80,enc_auto/x.jpg 825w, https://static.wixstatic.com/media/a8ce0d_f24540adc0564d2a9b126d3835905a64~mv2.jpeg/v1/fill/w_1100,h_1200,al_c,q_80,enc_auto/x.jpg 1100w\" sizes=\"(max-width: 605px) 100vw, 605px\" fetchpriority=\"high\" src=\"https://static.wixstatic.com/media/a8ce0d_f24540adc0564d2a9b126d3835905a64~mv2.jpeg/v1/fill/w_1100,h_1200,al_c,q_80,enc_auto/x.jpg\" alt=\"A Kashlux plumber installs a faucet on a sink\"><div class=\"en-chip\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M24 5l16 6v11c0 10-7 18-16 21C15 40 8 32 8 22V11z\"/><path d=\"M17 24l5 5 9-10\"/></g></svg><div><b>Kashlux plumbers</b>Installation of equipment bought from us or elsewhere</div></div></div></div></div></section><section class=\"en-svc\" id=\"en-svc\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Services</span><h2 class=\"h-section\" style=\"margin-top:18px\">How we <em>can help</em></h2></div><p class=\"lead\">Every day, customers buy equipment in our showrooms. Kashlux plumbers help install and maintain it correctly.</p></div><div class=\"en-svc-grid\"><article class=\"en-svc-card\"><div class=\"en-ph\"><img srcset=\"https://static.wixstatic.com/media/a10f6b_01be3925baa54a98a3fee0b275d55f94~mv2.png/v1/fill/w_350,h_450,al_c,q_80,enc_auto/x.jpg 350w, https://static.wixstatic.com/media/a10f6b_01be3925baa54a98a3fee0b275d55f94~mv2.png/v1/fill/w_525,h_675,al_c,q_80,enc_auto/x.jpg 525w, https://static.wixstatic.com/media/a10f6b_01be3925baa54a98a3fee0b275d55f94~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg 700w\" sizes=\"(max-width: 385px) 100vw, 385px\" loading=\"lazy\" decoding=\"async\" src=\"https://static.wixstatic.com/media/a10f6b_01be3925baa54a98a3fee0b275d55f94~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg\" alt=\"A plumber replaces pipes\"></div><span class=\"en-ico\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M8 12h6v24H8zM14 18h14v12H14zM28 14h6v20h-6zM34 20h8v8h-8z\"/></g></svg></span><div class=\"en-svc-body\"><small>01</small><h3>Pipe replacement</h3><p>We remove old pipes and install new water supply and heating pipes.</p><button type=\"button\" data-svc=\"Pipe replacement\">Call a plumber <svg viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></article><article class=\"en-svc-card\"><div class=\"en-ph\"><img srcset=\"https://static.wixstatic.com/media/a10f6b_8633c91fe21c43d9aa0f7e6ca8c7f634~mv2.png/v1/fill/w_350,h_450,al_c,q_80,enc_auto/x.jpg 350w, https://static.wixstatic.com/media/a10f6b_8633c91fe21c43d9aa0f7e6ca8c7f634~mv2.png/v1/fill/w_525,h_675,al_c,q_80,enc_auto/x.jpg 525w, https://static.wixstatic.com/media/a10f6b_8633c91fe21c43d9aa0f7e6ca8c7f634~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg 700w\" sizes=\"(max-width: 385px) 100vw, 385px\" loading=\"lazy\" decoding=\"async\" src=\"https://static.wixstatic.com/media/a10f6b_8633c91fe21c43d9aa0f7e6ca8c7f634~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg\" alt=\"Cleaning a drain pipe\"></div><span class=\"en-ico\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M28 6h8v16h-8zM10 22h26a12 12 0 01-12 12h-2a12 12 0 01-12-12zM18 34l-2 8h14l-2-8\"/></g></svg></span><div class=\"en-svc-body\"><small>02</small><h3>Drain cleaning</h3><p>We clear blockages and restore normal drainage.</p><button type=\"button\" data-svc=\"Drain cleaning\">Call a plumber <svg viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></article><article class=\"en-svc-card\"><div class=\"en-ph\"><img srcset=\"https://static.wixstatic.com/media/a10f6b_0806b3dade7745c38825b0baba4739dd~mv2.png/v1/fill/w_350,h_450,al_c,q_80,enc_auto/x.jpg 350w, https://static.wixstatic.com/media/a10f6b_0806b3dade7745c38825b0baba4739dd~mv2.png/v1/fill/w_525,h_675,al_c,q_80,enc_auto/x.jpg 525w, https://static.wixstatic.com/media/a10f6b_0806b3dade7745c38825b0baba4739dd~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg 700w\" sizes=\"(max-width: 385px) 100vw, 385px\" loading=\"lazy\" decoding=\"async\" src=\"https://static.wixstatic.com/media/a10f6b_0806b3dade7745c38825b0baba4739dd~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg\" alt=\"Setting up a water heater\"></div><span class=\"en-ico\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M20 5h8M17 9h14a4 4 0 014 4v24a4 4 0 01-4 4H17a4 4 0 01-4-4V13a4 4 0 014-4z\"/><circle cx=\"24\" cy=\"18\" r=\"2.5\"/><path d=\"M21 30h6M18 41v3M30 41v3\"/></g></svg></span><div class=\"en-svc-body\"><small>03</small><h3>Hot water systems</h3><p>We install and repair water heaters and hot water systems.</p><button type=\"button\" data-svc=\"Installation and repair of hot water systems\">Call a plumber <svg viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></article><article class=\"en-svc-card\"><div class=\"en-ph\"><img srcset=\"https://static.wixstatic.com/media/a10f6b_8c8b97e4468e470aa77a1a57490f495d~mv2.png/v1/fill/w_350,h_450,al_c,q_80,enc_auto/x.jpg 350w, https://static.wixstatic.com/media/a10f6b_8c8b97e4468e470aa77a1a57490f495d~mv2.png/v1/fill/w_525,h_675,al_c,q_80,enc_auto/x.jpg 525w, https://static.wixstatic.com/media/a10f6b_8c8b97e4468e470aa77a1a57490f495d~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg 700w\" sizes=\"(max-width: 385px) 100vw, 385px\" loading=\"lazy\" decoding=\"async\" src=\"https://static.wixstatic.com/media/a10f6b_8c8b97e4468e470aa77a1a57490f495d~mv2.png/v1/fill/w_700,h_900,al_c,q_80,enc_auto/x.jpg\" alt=\"A plumber installs fixtures in a bathroom\"></div><span class=\"en-ico\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M6 24h36v4a10 10 0 01-10 10H16A10 10 0 016 28z\"/><path d=\"M12 24V12a4 4 0 018 0M14 38l-2 4M34 38l2 4\"/></g></svg></span><div class=\"en-svc-body\"><small>04</small><h3>Bathtubs, showers and concealed frames</h3><p>We install bathtubs, shower cabins, concealed frames and wall-hung toilets.</p><button type=\"button\" data-svc=\"Installation of bathtubs, shower cabins and concealed frames\">Call a plumber <svg viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></article></div></div></section><section class=\"en-proc\" id=\"en-proc\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Process</span><h2 class=\"h-section\" style=\"margin-top:18px\">How it <em>works</em></h2></div><p class=\"lead\">Know in advance what to expect: from the call to rating the plumber’s work.</p></div><div class=\"en-proc-grid\"><ol class=\"en-steps\" id=\"enSteps\"><li class=\"en-step on\"><button type=\"button\" aria-current=\"step\"><span class=\"en-n\">01</span><span><b>Contact the operator</b><span class=\"en-t\">Call or leave a request</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li><li class=\"en-step\"><button type=\"button\"><span class=\"en-n\">02</span><span><b>Describe the problem</b><span class=\"en-t\">The more detail, the more accurate the estimate</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li><li class=\"en-step\"><button type=\"button\"><span class=\"en-n\">03</span><span><b>Meet your plumber</b><span class=\"en-t\">The plumber’s name and visit time</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li><li class=\"en-step\"><button type=\"button\"><span class=\"en-n\">04</span><span><b>Check the plumber</b><span class=\"en-t\">Tools on hand</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li><li class=\"en-step\"><button type=\"button\"><span class=\"en-n\">05</span><span><b>Rate the work</b><span class=\"en-t\">Your review helps us improve the service</span></span></button><p class=\"en-more\"></p><i class=\"en-pr\"></i></li></ol><div class=\"en-stage\" aria-live=\"polite\"><div class=\"pat-line\" aria-hidden=\"true\"></div><div id=\"enStage\"></div><div class=\"en-tip\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"24\" r=\"17\"/><path d=\"M24 14v11l7 4\"/></g></svg><span>Plumbers work daily from 09:00 to 19:00</span></div></div></div></div></section><section class=\"en-req\" id=\"en-form\"><div class=\"wrap\"><div class=\"en-req-grid\"><div><span class=\"eyebrow\">Request</span><h2 class=\"h-section\" style=\"margin-top:18px\">Call <em>a plumber</em></h2><p class=\"lead\" style=\"margin-top:16px\">Fill in the request. The operator will call you back, clarify the details and give you the plumber’s name and visit time.</p><ul class=\"en-perks\"><li><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M30 6a10 10 0 0 0-9 14L7 34a4 4 0 0 0 6 6l14-14a10 10 0 0 0 13-12l-6 6-6-2-2-6z\"/></g></svg><span><b>Full set of tools</b><span>The plumber arrives with tools and consumables.</span></span></li><li><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 10h32v22H20l-8 7v-7H8z\"/><path d=\"M15 19h18M15 25h11\"/></g></svg><span><b>Price based on the work done</b><span>Describe the job, and the operator will give you an approximate price.</span></span></li><li><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"24\" r=\"17\"/><path d=\"M24 14v11l7 4\"/></g></svg><span><b>Daily, 09:00–19:00</b><span>We work every day, but not around the clock.</span></span></li></ul></div><form class=\"en-form\" id=\"enForm\" novalidate><div class=\"en-f full\"><label for=\"enService\">Service</label><select id=\"enService\" name=\"service\" required><option value=\"\">Select a service</option><option>Pipe replacement</option><option>Drain cleaning</option><option>Installation and repair of hot water systems</option><option>Installation of bathtubs, shower cabins and concealed frames</option><option>Other (I will describe it in the comment)</option></select><span class=\"en-e\">Select a service</span></div><div class=\"en-f\"><label for=\"enDistrict\">District</label><select id=\"enDistrict\" name=\"district\" required><option value=\"\">Select a district</option><option>Almazar</option><option>Bektemir</option><option>Mirabad</option><option>Mirzo Ulugbek</option><option>Sergeli</option><option>Uchtepa</option><option>Chilanzar</option><option>Shaykhantakhur</option><option>Yunusabad</option><option>Yakkasaray</option><option>Yashnabad</option><option>Yangihayot</option><option>Tashkent Region</option><option>Other region</option></select><span class=\"en-e\">Select a district</span></div><div class=\"en-f\"><label for=\"enAddr\">Street, building</label><input id=\"enAddr\" name=\"address\" autocomplete=\"street-address\" placeholder=\"… Street, building …\" required><span class=\"en-e\">Enter the address</span></div><div class=\"en-f full\"><span class=\"en-l\" id=\"enUrgL\">Urgency</span><div class=\"en-seg\" role=\"radiogroup\" aria-labelledby=\"enUrgL\"><i class=\"en-thumb\" aria-hidden=\"true\"></i><label><input type=\"radio\" name=\"urg\" value=\"Today\" checked><span>Today</span></label><label><input type=\"radio\" name=\"urg\" value=\"In the next few days\"><span>1–2 days</span></label><label><input type=\"radio\" name=\"urg\" value=\"Not urgent\"><span>Not urgent</span></label></div><span class=\"en-seg-note\" id=\"enUrgNote\">We will try to come today. The operator will confirm the time.</span></div><div class=\"en-f\"><label for=\"enDate\">Visit date</label><input id=\"enDate\" name=\"date\" type=\"date\" required><span class=\"en-e\">Select a date</span></div><div class=\"en-f\"><label for=\"enPhone\">Phone</label><input id=\"enPhone\" name=\"phone\" type=\"tel\" inputmode=\"tel\" autocomplete=\"tel\" placeholder=\"+998 __ ___ __ __\" required><span class=\"en-e\">Enter the full number</span></div><div class=\"en-f full\" id=\"enSlotsF\"><span class=\"en-l\" id=\"enSlotL\">Preferred time</span><div class=\"en-slots\" role=\"radiogroup\" aria-labelledby=\"enSlotL\" id=\"enSlots\"></div><span class=\"en-e\">Select a time</span></div><div class=\"en-f full\"><label for=\"enMsg\">What happened</label><textarea id=\"enMsg\" name=\"msg\" placeholder=\"For example: the kitchen faucet is leaking and needs replacing\"></textarea></div><div class=\"en-foot\"><span></span><button type=\"submit\" class=\"btn btn-orange\">Call a plumber <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div><div class=\"en-ok\" id=\"enOk\" role=\"status\"><div class=\"en-tick\"><svg viewBox=\"0 0 48 48\"><path d=\"M12 25l8 8 16-17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\"/></svg></div><h3>Request received</h3><p>The operator will call you back, confirm the time and give you the plumber’s name.</p><dl id=\"enSum\"></dl><div style=\"margin-top:22px\"><button type=\"button\" class=\"btn btn-navy\" id=\"enAgain\">New request</button></div></div></form></div></div></section><section class=\"en-faq\" id=\"en-faq\"><div class=\"wrap\"><div class=\"en-faq-grid\"><div><span class=\"eyebrow\">Questions</span><h2 class=\"h-section\" style=\"margin-top:18px\">Frequently asked <em>questions</em></h2><p class=\"lead\" style=\"margin-top:16px\">In short: prices, tools, visits to the regions and plumbers’ working hours.</p><div class=\"en-hot\"><div class=\"en-ic\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 7h6l3 9-4 3a24 24 0 0 0 9 9l3-4 9 3v6c0 2-2 4-4 4C22 37 11 26 11 11c0-2 2-4 4-4z\"/></g></svg></div><div><small>Operator · daily 09:00–19:00</small><a href=\"tel:+998712311221\">+998 71 231 12 21</a></div></div></div><div class=\"en-acc\"><details open><summary>Is removal of old fixtures included in the installation price?<i></i></summary><p>No. Removal of old plumbing is paid separately.</p></details><details><summary>Will the plumber bring tools and consumables?<i></i></summary><p>Yes. The plumber arrives with a full set of tools and consumables for installation. If extra equipment is needed after discussing the order, the plumber will bring it.</p></details><details><summary>Do Kashlux plumbers work in the regions?<i></i></summary><p>Yes, with limits. Plumbers travel to the regions mainly for large projects. Ask the operator for details.</p></details><details><summary>Do you work around the clock?<i></i></summary><p>No. Plumbers work daily from 09:00 to 19:00.</p></details><details><summary>How much does a plumber cost?<i></i></summary><p>The price is usually agreed after the work is done. To know the approximate price in advance, describe the job to the operator in detail. We will prepare an estimate. Extra work is paid separately.</p></details></div></div></div></section><section class=\"en-cta\"><div class=\"pat-line\" aria-hidden=\"true\"></div><div class=\"wrap\"><div class=\"en-cta-in\"><div><h2>Leak, blockage or time to replace?</h2><p>Call us, and the operator will find a plumber and a time. If you need a full bathroom renovation, see our design and installation services.</p></div><div class=\"en-cta-btns\"><a href=\"tel:+998712311221\" class=\"btn btn-navy kl-magnet\">Call a plumber <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a><a href=\"/help-design\" class=\"btn btn-line\">All services</a></div></div></div></section>\n"}},"js":{"ru":{"page":["\nconst hdr=document.getElementById('hdr');\nconst onScroll=()=>hdr.classList.toggle('solid',scrollY>10);\naddEventListener('scroll',onScroll,{passive:true});onScroll();\nconst drawer=document.getElementById('drawer');\ndocument.getElementById('burger').onclick=()=>drawer.classList.add('open');\ndocument.getElementById('close').onclick=()=>drawer.classList.remove('open');\ndrawer.querySelectorAll('a').forEach(a=>a.onclick=()=>drawer.classList.remove('open'));\ndocument.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.lang button').forEach(x=>x.classList.remove('on'));b.classList.add('on')});\n","\n(function(){\n  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;\n\n  /* --- working hours indicator (Tashkent time, UTC+5) --- */\n  const now=new Date(Date.now()+ (new Date().getTimezoneOffset()+300)*60000);\n  const h=now.getHours();const open=h>=9&&h<19;\n  document.getElementById('enLive').classList.toggle('off',!open);\n  document.getElementById('enNow').textContent=open?'Сейчас работаем · до 19:00':'Ежедневно 09:00–19:00';\n\n  /* --- process stepper --- */\n  const D=[\n    ['Свяжитесь с оператором','Нажмите «Вызвать мастера» или позвоните по номеру +998\\u00a095\\u00a0146\\u00a016\\u00a016 — оператор примет заявку.'],\n    ['Опишите проблему','Подробно расскажите оператору, что случилось и какое оборудование установлено. Так мастер возьмёт с собой всё нужное.'],\n    ['Знакомство с мастером','Уточните у оператора, когда мастер приедет к вам домой и как его зовут.'],\n    ['Проверьте мастера','Когда мастер придёт, проверьте, что у него есть рабочие инструменты.'],\n    ['Оцените работу мастера','Ваша оценка помогает нам улучшать качество обслуживания.']\n  ];\n  const list=document.getElementById('enSteps'), steps=[...list.children], stage=document.getElementById('enStage');\n  steps.forEach((li,i)=>li.querySelector('.en-more').textContent=D[i][1]);\n  let cur=0, timer=null, started=false;\n  const DUR=4500;\n  function show(i){\n    cur=i;\n    steps.forEach((li,j)=>{const on=j===i;li.classList.toggle('on',on);const b=li.querySelector('button');on?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current');const pr=li.querySelector('.en-pr');pr.style.animation='none';void pr.offsetWidth;pr.style.animation='';});\n    stage.innerHTML='<div class=\"en-swap\"><div class=\"en-big\">0'+(i+1)+'</div><h3>'+D[i][0]+'</h3><p>'+D[i][1]+'</p></div>';\n  }\n  function tick(){clearTimeout(timer);if(reduce||!started)return;timer=setTimeout(()=>{if(!list.classList.contains('paused'))show((cur+1)%steps.length);tick();},DUR);}\n  steps.forEach((li,i)=>li.querySelector('button').addEventListener('click',()=>{show(i);tick();}));\n  list.addEventListener('mouseenter',()=>list.classList.add('paused'));\n  list.addEventListener('mouseleave',()=>{list.classList.remove('paused');tick();});\n  list.addEventListener('focusin',()=>list.classList.add('paused'));\n  list.addEventListener('focusout',()=>list.classList.remove('paused'));\n  if(reduce)list.style.setProperty('--en-dur','0s');\n  show(0);\n  if('IntersectionObserver' in window){\n    const io=new IntersectionObserver(es=>{es.forEach(e=>{started=e.isIntersecting;if(started){show(cur);tick();}else clearTimeout(timer);});},{threshold:.3});\n    io.observe(list);\n  }\n\n  /* --- form: urgency segmented control --- */\n  const form=document.getElementById('enForm'), thumb=form.querySelector('.en-thumb'), urg=[...form.querySelectorAll('input[name=urg]')], note=document.getElementById('enUrgNote');\n  const dateEl=document.getElementById('enDate');\n  const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*60000);return z.toISOString().slice(0,10)};\n  const today=new Date();dateEl.min=iso(today);\n  const NOTES=['Постараемся приехать сегодня. Время подтвердит оператор.','Подберём мастера на ближайшие 1–2 дня.','Выберите удобную дату. Мы заранее запланируем визит.'];\n  function setUrg(){\n    const i=urg.findIndex(r=>r.checked);thumb.style.transform='translateX('+(i*100)+'%)';note.textContent=NOTES[i];\n    const d=new Date();if(i===1)d.setDate(d.getDate()+1);if(i===2)d.setDate(d.getDate()+3);\n    dateEl.value=iso(d);buildSlots();\n  }\n  urg.forEach(r=>r.addEventListener('change',setUrg));\n\n  /* --- time slots --- */\n  const SLOTS=['09:00–11:00','11:00–13:00','13:00–15:00','15:00–17:00','17:00–19:00'];\n  const slotsEl=document.getElementById('enSlots');\n  function buildSlots(){\n    const prev=(form.querySelector('input[name=slot]:checked')||{}).value;\n    const isToday=dateEl.value===iso(new Date());\n    const hr=new Date(Date.now()+(new Date().getTimezoneOffset()+300)*60000).getHours();\n    slotsEl.innerHTML=SLOTS.map((s,i)=>{const start=9+i*2;const dis=isToday&&hr>=start+1;return '<label><input type=\"radio\" name=\"slot\" value=\"'+s+'\"'+(dis?' disabled':'')+(s===prev&&!dis?' checked':'')+'><span>'+s+'</span></label>';}).join('');\n    if(!form.querySelector('input[name=slot]:not(:disabled)')){slotsEl.insertAdjacentHTML('beforeend','<span class=\"en-seg-note\" style=\"align-self:center\">На сегодня свободного времени нет. Выберите другую дату.</span>');}\n    slotsEl.querySelectorAll('input').forEach(r=>r.addEventListener('change',()=>document.getElementById('enSlotsF').classList.remove('err')));\n  }\n  dateEl.addEventListener('change',buildSlots);\n  setUrg();\n  if(!form.querySelector('input[name=slot]:not(:disabled)')){urg[1].checked=true;setUrg();}\n\n  /* --- service buttons preselect --- */\n  const svcSel=document.getElementById('enService');\n  document.querySelectorAll('[data-svc]').forEach(b=>b.addEventListener('click',()=>{\n    svcSel.value=b.dataset.svc;svcSel.closest('.en-f').classList.remove('err');\n    document.getElementById('en-form').scrollIntoView({behavior:reduce?'auto':'smooth'});\n    setTimeout(()=>document.getElementById('enDistrict').focus({preventScroll:true}),reduce?0:600);\n  }));\n\n  /* --- phone mask --- */\n  const phone=document.getElementById('enPhone');\n  phone.addEventListener('input',()=>{let d=phone.value.replace(/\\D/g,'');if(d.startsWith('998'))d=d.slice(3);d=d.slice(0,9);\n    let o='+998';if(d.length)o+=' '+d.slice(0,2);if(d.length>2)o+=' '+d.slice(2,5);if(d.length>5)o+=' '+d.slice(5,7);if(d.length>7)o+=' '+d.slice(7,9);phone.value=d.length?o:'';});\n  phone.addEventListener('focus',()=>{if(!phone.value)phone.value='+998 ';});\n  phone.addEventListener('blur',()=>{if(phone.value.trim()==='+998')phone.value='';});\n\n  /* --- validate + success --- */\n  form.querySelectorAll('[required]').forEach(el=>['input','change'].forEach(ev=>el.addEventListener(ev,()=>el.closest('.en-f').classList.remove('err'))));\n  form.addEventListener('submit',e=>{\n    e.preventDefault();let first=null;\n    form.querySelectorAll('[required]').forEach(el=>{let ok=el.value.trim()!=='';if(el===phone)ok=phone.value.replace(/\\D/g,'').length===12;el.closest('.en-f').classList.toggle('err',!ok);if(!ok&&!first)first=el;});\n    const slot=form.querySelector('input[name=slot]:checked');document.getElementById('enSlotsF').classList.toggle('err',!slot);\n    if(!slot&&!first)first=form.querySelector('input[name=slot]:not(:disabled)')||dateEl;\n    if(first){first.focus();return;}\n    const dt=new Date(dateEl.value+'T00:00');\n    const rows=[['Услуга',svcSel.value],['Адрес',document.getElementById('enDistrict').value+', '+document.getElementById('enAddr').value],['Когда',dt.toLocaleDateString('ru-RU',{day:'numeric',month:'long'})+', '+slot.value],['Телефон',phone.value]];\n    const sum=document.getElementById('enSum');sum.innerHTML='';\n    rows.forEach(([k,v])=>{const a=document.createElement('dt');a.textContent=k;const b=document.createElement('dd');b.textContent=v;sum.append(a,b);});\n    form.classList.add('en-sent');document.getElementById('enOk').classList.add('show');\n  });\n  document.getElementById('enAgain').addEventListener('click',()=>{form.reset();form.classList.remove('en-sent');document.getElementById('enOk').classList.remove('show');setUrg();svcSel.focus();});\n})();\n"]},"uz":{"page":["\nconst hdr=document.getElementById('hdr');\nconst onScroll=()=>hdr.classList.toggle('solid',scrollY>10);\naddEventListener('scroll',onScroll,{passive:true});onScroll();\nconst drawer=document.getElementById('drawer');\ndocument.getElementById('burger').onclick=()=>drawer.classList.add('open');\ndocument.getElementById('close').onclick=()=>drawer.classList.remove('open');\ndrawer.querySelectorAll('a').forEach(a=>a.onclick=()=>drawer.classList.remove('open'));\ndocument.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.lang button').forEach(x=>x.classList.remove('on'));b.classList.add('on')});\n","\n(function(){\n  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;\n\n  /* --- working hours indicator (Tashkent time, UTC+5) --- */\n  const now=new Date(Date.now()+ (new Date().getTimezoneOffset()+300)*60000);\n  const h=now.getHours();const open=h>=9&&h<19;\n  document.getElementById('enLive').classList.toggle('off',!open);\n  document.getElementById('enNow').textContent=open?'Hozir işlayapmiz · 19:00 gaça':'Har kuni 09:00–19:00';\n\n  /* --- process stepper --- */\n  const D=[\n    ['Operator bilan boğlaning','«Ustani çaqiriş» tugmasini bosing yoki uşbu raqamga qönğiroq qiling: +998\\u00a095\\u00a0146\\u00a016\\u00a016 — operator arizani qabul qiladi.'],\n    ['Muammoni tasvirlab bering','Operatorga nima bölganini va qanday uskuna örnatilganini batafsil aytib bering. Şunda usta kerakli hamma narsani özi bilan oladi.'],\n    ['Usta bilan tanişuv','Usta uyingizga qaçon kelişini va uning ismini operatordan bilib oling.'],\n    ['Ustani tekşiring','Usta kelganda, unda iş asboblari borligini tekşiring.'],\n    ['Usta işini baholang','Bahoyingiz xizmat sifatini yaxşilaşga yordam beradi.']\n  ];\n  const list=document.getElementById('enSteps'), steps=[...list.children], stage=document.getElementById('enStage');\n  steps.forEach((li,i)=>li.querySelector('.en-more').textContent=D[i][1]);\n  let cur=0, timer=null, started=false;\n  const DUR=4500;\n  function show(i){\n    cur=i;\n    steps.forEach((li,j)=>{const on=j===i;li.classList.toggle('on',on);const b=li.querySelector('button');on?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current');const pr=li.querySelector('.en-pr');pr.style.animation='none';void pr.offsetWidth;pr.style.animation='';});\n    stage.innerHTML='<div class=\"en-swap\"><div class=\"en-big\">0'+(i+1)+'</div><h3>'+D[i][0]+'</h3><p>'+D[i][1]+'</p></div>';\n  }\n  function tick(){clearTimeout(timer);if(reduce||!started)return;timer=setTimeout(()=>{if(!list.classList.contains('paused'))show((cur+1)%steps.length);tick();},DUR);}\n  steps.forEach((li,i)=>li.querySelector('button').addEventListener('click',()=>{show(i);tick();}));\n  list.addEventListener('mouseenter',()=>list.classList.add('paused'));\n  list.addEventListener('mouseleave',()=>{list.classList.remove('paused');tick();});\n  list.addEventListener('focusin',()=>list.classList.add('paused'));\n  list.addEventListener('focusout',()=>list.classList.remove('paused'));\n  if(reduce)list.style.setProperty('--en-dur','0s');\n  show(0);\n  if('IntersectionObserver' in window){\n    const io=new IntersectionObserver(es=>{es.forEach(e=>{started=e.isIntersecting;if(started){show(cur);tick();}else clearTimeout(timer);});},{threshold:.3});\n    io.observe(list);\n  }\n\n  /* --- form: urgency segmented control --- */\n  const form=document.getElementById('enForm'), thumb=form.querySelector('.en-thumb'), urg=[...form.querySelectorAll('input[name=urg]')], note=document.getElementById('enUrgNote');\n  const dateEl=document.getElementById('enDate');\n  const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*60000);return z.toISOString().slice(0,10)};\n  const today=new Date();dateEl.min=iso(today);\n  const NOTES=['Bugun kelişga harakat qilamiz. Vaqtni operator tasdiqlaydi.','Yaqin 1–2 kunga usta topamiz.','Qulay sanani tanlang. Taşrifni oldindan rejalaştiramiz.'];\n  function setUrg(){\n    const i=urg.findIndex(r=>r.checked);thumb.style.transform='translateX('+(i*100)+'%)';note.textContent=NOTES[i];\n    const d=new Date();if(i===1)d.setDate(d.getDate()+1);if(i===2)d.setDate(d.getDate()+3);\n    dateEl.value=iso(d);buildSlots();\n  }\n  urg.forEach(r=>r.addEventListener('change',setUrg));\n\n  /* --- time slots --- */\n  const SLOTS=['09:00–11:00','11:00–13:00','13:00–15:00','15:00–17:00','17:00–19:00'];\n  const slotsEl=document.getElementById('enSlots');\n  function buildSlots(){\n    const prev=(form.querySelector('input[name=slot]:checked')||{}).value;\n    const isToday=dateEl.value===iso(new Date());\n    const hr=new Date(Date.now()+(new Date().getTimezoneOffset()+300)*60000).getHours();\n    slotsEl.innerHTML=SLOTS.map((s,i)=>{const start=9+i*2;const dis=isToday&&hr>=start+1;return '<label><input type=\"radio\" name=\"slot\" value=\"'+s+'\"'+(dis?' disabled':'')+(s===prev&&!dis?' checked':'')+'><span>'+s+'</span></label>';}).join('');\n    if(!form.querySelector('input[name=slot]:not(:disabled)')){slotsEl.insertAdjacentHTML('beforeend','<span class=\"en-seg-note\" style=\"align-self:center\">Bugun uçun böş vaqt yöq. Boşqa sanani tanlang.</span>');}\n    slotsEl.querySelectorAll('input').forEach(r=>r.addEventListener('change',()=>document.getElementById('enSlotsF').classList.remove('err')));\n  }\n  dateEl.addEventListener('change',buildSlots);\n  setUrg();\n  if(!form.querySelector('input[name=slot]:not(:disabled)')){urg[1].checked=true;setUrg();}\n\n  /* --- service buttons preselect --- */\n  const svcSel=document.getElementById('enService');\n  document.querySelectorAll('[data-svc]').forEach(b=>b.addEventListener('click',()=>{\n    svcSel.value=b.dataset.svc;svcSel.closest('.en-f').classList.remove('err');\n    document.getElementById('en-form').scrollIntoView({behavior:reduce?'auto':'smooth'});\n    setTimeout(()=>document.getElementById('enDistrict').focus({preventScroll:true}),reduce?0:600);\n  }));\n\n  /* --- phone mask --- */\n  const phone=document.getElementById('enPhone');\n  phone.addEventListener('input',()=>{let d=phone.value.replace(/\\D/g,'');if(d.startsWith('998'))d=d.slice(3);d=d.slice(0,9);\n    let o='+998';if(d.length)o+=' '+d.slice(0,2);if(d.length>2)o+=' '+d.slice(2,5);if(d.length>5)o+=' '+d.slice(5,7);if(d.length>7)o+=' '+d.slice(7,9);phone.value=d.length?o:'';});\n  phone.addEventListener('focus',()=>{if(!phone.value)phone.value='+998 ';});\n  phone.addEventListener('blur',()=>{if(phone.value.trim()==='+998')phone.value='';});\n\n  /* --- validate + success --- */\n  form.querySelectorAll('[required]').forEach(el=>['input','change'].forEach(ev=>el.addEventListener(ev,()=>el.closest('.en-f').classList.remove('err'))));\n  form.addEventListener('submit',e=>{\n    e.preventDefault();let first=null;\n    form.querySelectorAll('[required]').forEach(el=>{let ok=el.value.trim()!=='';if(el===phone)ok=phone.value.replace(/\\D/g,'').length===12;el.closest('.en-f').classList.toggle('err',!ok);if(!ok&&!first)first=el;});\n    const slot=form.querySelector('input[name=slot]:checked');document.getElementById('enSlotsF').classList.toggle('err',!slot);\n    if(!slot&&!first)first=form.querySelector('input[name=slot]:not(:disabled)')||dateEl;\n    if(first){first.focus();return;}\n    const dt=new Date(dateEl.value+'T00:00');\n    const rows=[['Xizmat',svcSel.value],['Manzil',document.getElementById('enDistrict').value+', '+document.getElementById('enAddr').value],['Qaçon',dt.toLocaleDateString('uz-Latn-UZ',{day:'numeric',month:'long'})+', '+slot.value],['Telefon',phone.value]];\n    const sum=document.getElementById('enSum');sum.innerHTML='';\n    rows.forEach(([k,v])=>{const a=document.createElement('dt');a.textContent=k;const b=document.createElement('dd');b.textContent=v;sum.append(a,b);});\n    form.classList.add('en-sent');document.getElementById('enOk').classList.add('show');\n  });\n  document.getElementById('enAgain').addEventListener('click',()=>{form.reset();form.classList.remove('en-sent');document.getElementById('enOk').classList.remove('show');setUrg();svcSel.focus();});\n})();\n"]},"en":{"page":["\nconst hdr=document.getElementById('hdr');\nconst onScroll=()=>hdr.classList.toggle('solid',scrollY>10);\naddEventListener('scroll',onScroll,{passive:true});onScroll();\nconst drawer=document.getElementById('drawer');\ndocument.getElementById('burger').onclick=()=>drawer.classList.add('open');\ndocument.getElementById('close').onclick=()=>drawer.classList.remove('open');\ndrawer.querySelectorAll('a').forEach(a=>a.onclick=()=>drawer.classList.remove('open'));\ndocument.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.lang button').forEach(x=>x.classList.remove('on'));b.classList.add('on')});\n","\n(function(){\n  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;\n\n  /* --- working hours indicator (Tashkent time, UTC+5) --- */\n  const now=new Date(Date.now()+ (new Date().getTimezoneOffset()+300)*60000);\n  const h=now.getHours();const open=h>=9&&h<19;\n  document.getElementById('enLive').classList.toggle('off',!open);\n  document.getElementById('enNow').textContent=open?'Open now · until 19:00':'Daily 09:00–19:00';\n\n  /* --- process stepper --- */\n  const D=[\n    ['Contact the operator','Press “Call a plumber” or call +998\\u00a095\\u00a0146\\u00a016\\u00a016, and the operator will take your request.'],\n    ['Describe the problem','Tell the operator in detail what happened and what equipment is installed. Then the plumber will bring everything needed.'],\n    ['Meet your plumber','Ask the operator when the plumber will come to your home and what the plumber’s name is.'],\n    ['Check the plumber','When the plumber arrives, check that the plumber has working tools.'],\n    ['Rate the plumber’s work','Your rating helps us improve our service.']\n  ];\n  const list=document.getElementById('enSteps'), steps=[...list.children], stage=document.getElementById('enStage');\n  steps.forEach((li,i)=>li.querySelector('.en-more').textContent=D[i][1]);\n  let cur=0, timer=null, started=false;\n  const DUR=4500;\n  function show(i){\n    cur=i;\n    steps.forEach((li,j)=>{const on=j===i;li.classList.toggle('on',on);const b=li.querySelector('button');on?b.setAttribute('aria-current','step'):b.removeAttribute('aria-current');const pr=li.querySelector('.en-pr');pr.style.animation='none';void pr.offsetWidth;pr.style.animation='';});\n    stage.innerHTML='<div class=\"en-swap\"><div class=\"en-big\">0'+(i+1)+'</div><h3>'+D[i][0]+'</h3><p>'+D[i][1]+'</p></div>';\n  }\n  function tick(){clearTimeout(timer);if(reduce||!started)return;timer=setTimeout(()=>{if(!list.classList.contains('paused'))show((cur+1)%steps.length);tick();},DUR);}\n  steps.forEach((li,i)=>li.querySelector('button').addEventListener('click',()=>{show(i);tick();}));\n  list.addEventListener('mouseenter',()=>list.classList.add('paused'));\n  list.addEventListener('mouseleave',()=>{list.classList.remove('paused');tick();});\n  list.addEventListener('focusin',()=>list.classList.add('paused'));\n  list.addEventListener('focusout',()=>list.classList.remove('paused'));\n  if(reduce)list.style.setProperty('--en-dur','0s');\n  show(0);\n  if('IntersectionObserver' in window){\n    const io=new IntersectionObserver(es=>{es.forEach(e=>{started=e.isIntersecting;if(started){show(cur);tick();}else clearTimeout(timer);});},{threshold:.3});\n    io.observe(list);\n  }\n\n  /* --- form: urgency segmented control --- */\n  const form=document.getElementById('enForm'), thumb=form.querySelector('.en-thumb'), urg=[...form.querySelectorAll('input[name=urg]')], note=document.getElementById('enUrgNote');\n  const dateEl=document.getElementById('enDate');\n  const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*60000);return z.toISOString().slice(0,10)};\n  const today=new Date();dateEl.min=iso(today);\n  const NOTES=['We will try to come today. The operator will confirm the time.','We will find a plumber within the next 1–2 days.','Choose a convenient date. We will schedule the visit in advance.'];\n  function setUrg(){\n    const i=urg.findIndex(r=>r.checked);thumb.style.transform='translateX('+(i*100)+'%)';note.textContent=NOTES[i];\n    const d=new Date();if(i===1)d.setDate(d.getDate()+1);if(i===2)d.setDate(d.getDate()+3);\n    dateEl.value=iso(d);buildSlots();\n  }\n  urg.forEach(r=>r.addEventListener('change',setUrg));\n\n  /* --- time slots --- */\n  const SLOTS=['09:00–11:00','11:00–13:00','13:00–15:00','15:00–17:00','17:00–19:00'];\n  const slotsEl=document.getElementById('enSlots');\n  function buildSlots(){\n    const prev=(form.querySelector('input[name=slot]:checked')||{}).value;\n    const isToday=dateEl.value===iso(new Date());\n    const hr=new Date(Date.now()+(new Date().getTimezoneOffset()+300)*60000).getHours();\n    slotsEl.innerHTML=SLOTS.map((s,i)=>{const start=9+i*2;const dis=isToday&&hr>=start+1;return '<label><input type=\"radio\" name=\"slot\" value=\"'+s+'\"'+(dis?' disabled':'')+(s===prev&&!dis?' checked':'')+'><span>'+s+'</span></label>';}).join('');\n    if(!form.querySelector('input[name=slot]:not(:disabled)')){slotsEl.insertAdjacentHTML('beforeend','<span class=\"en-seg-note\" style=\"align-self:center\">No time slots are free today. Please choose another date.</span>');}\n    slotsEl.querySelectorAll('input').forEach(r=>r.addEventListener('change',()=>document.getElementById('enSlotsF').classList.remove('err')));\n  }\n  dateEl.addEventListener('change',buildSlots);\n  setUrg();\n  if(!form.querySelector('input[name=slot]:not(:disabled)')){urg[1].checked=true;setUrg();}\n\n  /* --- service buttons preselect --- */\n  const svcSel=document.getElementById('enService');\n  document.querySelectorAll('[data-svc]').forEach(b=>b.addEventListener('click',()=>{\n    svcSel.value=b.dataset.svc;svcSel.closest('.en-f').classList.remove('err');\n    document.getElementById('en-form').scrollIntoView({behavior:reduce?'auto':'smooth'});\n    setTimeout(()=>document.getElementById('enDistrict').focus({preventScroll:true}),reduce?0:600);\n  }));\n\n  /* --- phone mask --- */\n  const phone=document.getElementById('enPhone');\n  phone.addEventListener('input',()=>{let d=phone.value.replace(/\\D/g,'');if(d.startsWith('998'))d=d.slice(3);d=d.slice(0,9);\n    let o='+998';if(d.length)o+=' '+d.slice(0,2);if(d.length>2)o+=' '+d.slice(2,5);if(d.length>5)o+=' '+d.slice(5,7);if(d.length>7)o+=' '+d.slice(7,9);phone.value=d.length?o:'';});\n  phone.addEventListener('focus',()=>{if(!phone.value)phone.value='+998 ';});\n  phone.addEventListener('blur',()=>{if(phone.value.trim()==='+998')phone.value='';});\n\n  /* --- validate + success --- */\n  form.querySelectorAll('[required]').forEach(el=>['input','change'].forEach(ev=>el.addEventListener(ev,()=>el.closest('.en-f').classList.remove('err'))));\n  form.addEventListener('submit',e=>{\n    e.preventDefault();let first=null;\n    form.querySelectorAll('[required]').forEach(el=>{let ok=el.value.trim()!=='';if(el===phone)ok=phone.value.replace(/\\D/g,'').length===12;el.closest('.en-f').classList.toggle('err',!ok);if(!ok&&!first)first=el;});\n    const slot=form.querySelector('input[name=slot]:checked');document.getElementById('enSlotsF').classList.toggle('err',!slot);\n    if(!slot&&!first)first=form.querySelector('input[name=slot]:not(:disabled)')||dateEl;\n    if(first){first.focus();return;}\n    const dt=new Date(dateEl.value+'T00:00');\n    const rows=[['Service',svcSel.value],['Address',document.getElementById('enDistrict').value+', '+document.getElementById('enAddr').value],['When',dt.toLocaleDateString('en-US',{day:'numeric',month:'long'})+', '+slot.value],['Phone',phone.value]];\n    const sum=document.getElementById('enSum');sum.innerHTML='';\n    rows.forEach(([k,v])=>{const a=document.createElement('dt');a.textContent=k;const b=document.createElement('dd');b.textContent=v;sum.append(a,b);});\n    form.classList.add('en-sent');document.getElementById('enOk').classList.add('show');\n  });\n  document.getElementById('enAgain').addEventListener('click',()=>{form.reset();form.classList.remove('en-sent');document.getElementById('enOk').classList.remove('show');setUrg();svcSel.focus();});\n})();\n"]}}};

// Wix loads only ONE script for a custom-element tag on a page, and every Kashlux element has the same tag.
// So when an element's file is missing (e.g. the page's own file while the header file was loaded), load it here.
const CDN = 'https://cdn.jsdelivr.net/gh/Abduljamil32/kashlux-elements@main/';
const BASE_URL = (() => {
  const src = (document.currentScript && document.currentScript.src) || '';
  return /kashlux-elements|custom-elements|localhost/.test(src) ? src.replace(/[^/]*(\?.*)?$/, '') : CDN;
})();
const PAGE_FILES = {"/redesign-demo":"kl-section.js","/redesign-about":"kl-page-about.js","/about":"kl-page-about.js","/redesign-services":"kl-page-services.js","/help-design":"kl-page-services.js","/redesign-showrooms":"kl-page-showrooms.js","/contact":"kl-page-showrooms.js","/redesign-projects":"kl-page-projects.js","/cases":"kl-page-projects.js","/redesign-blog":"kl-page-blog.js","/blog":"kl-page-blog.js","/redesign-delivery":"kl-page-delivery.js","/delivery":"kl-page-delivery.js","/redesign-warranty":"kl-page-warranty.js","/guarantee":"kl-page-warranty.js","/redesign-b2b":"kl-page-b2b.js","/corporative-partners":"kl-page-b2b.js","/redesign-careers":"kl-page-careers.js","/vacancy":"kl-page-careers.js","/redesign-engineer":"kl-page-engineer.js","/help-engineer":"kl-page-engineer.js","/redesign-cashback":"kl-page-cashback.js","/redesign-gift-card":"kl-page-gift-card.js","/redesign-404":"kl-page-404.js","/":"kl-section.js"};
const loading = {};
function loadFile(file) {
  if (!file || loading[file]) return;
  loading[file] = true;
  const sc = document.createElement('script');
  sc.src = BASE_URL + file + '?v=739d4cee'; // a new build number per release, so browsers don't reuse an old copy
  sc.async = true;
  document.head.appendChild(sc);
}


const TEXT = {
  ru: {
    sending: 'Отправляем…',
    sent: 'Спасибо, заявка принята. Консультант позвонит вам в течение 30 минут в рабочее время.',
    error: 'Заявка не отправлена. Позвоните нам: +998 71 231 12 21',
    kw: 'кВт', calc: (a, h, c, kw, n) => `Радиатор: комната ${a} м², потолок ${h} м, ${c ? 'угловая' : 'не угловая'}. Расчёт: ${kw} кВт, около ${n} секций`,
    rad: 'Радиаторы', m2: 'м²',
    topic: { boil: 'Котлы', wh: 'Водонагреватели', pump: 'Насосы', pipe: 'Трубы и фитинги' }, about: 'Интересует',
    route: 'Маршрут',
    video: 'Видео',
    close: 'Закрыть видео',
  },
  uz: {
    sending: 'Yuborilmoqda…',
    sent: 'Rahmat, ariza qabul qilindi. Maslahatçi iş vaqtida 30 daqiqa içida Sizga qönğiroq qiladi.',
    error: 'Ariza yuborilmadi. Bizga qönğiroq qiling: +998 71 231 12 21',
    kw: 'kVt', calc: (a, h, c, kw, n) => `Radiator: xona ${a} m², şift ${h} m, ${c ? 'burçakdagi xona' : 'burçakda emas'}. Hisob: ${kw} kVt, taxminan ${n} ta seksiya`,
    rad: 'Radiatorlar', m2: 'm²',
    topic: { boil: 'Qozonlar', wh: 'Suv isitgiçlar', pump: 'Nasoslar', pipe: 'Quvurlar va fitinglar' }, about: 'Qiziqtirgan mahsulot',
    route: 'Yönaliş',
    video: 'Video',
    close: 'Videoni yopish',
  },
  en: {
    sending: 'Sending…',
    sent: 'Thank you, your request has been received. A consultant will call you within 30 minutes during business hours.',
    error: 'The request was not sent. Please call us: +998 71 231 12 21',
    kw: 'kW', calc: (a, h, c, kw, n) => `Radiator: room ${a} m², ceiling ${h} m, ${c ? 'corner room' : 'not a corner room'}. Estimate: ${kw} kW, about ${n} sections`,
    rad: 'Radiators', m2: 'm²',
    topic: { boil: 'Boilers', wh: 'Water heaters', pump: 'Pumps', pipe: 'Pipes and fittings' }, about: 'Interested in',
    route: 'Directions',
    video: 'Video',
    close: 'Close video',
  },
};

const FONT_URL = 'https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&display=swap';
const IMG = 'https://static.wixstatic.com/media/';
const BASE_CSS = ':host{display:block;width:100%;font-family:"Manrope",system-ui,sans-serif;color:var(--navy);' +
  'background:transparent;-webkit-font-smoothing:antialiased;overflow-x:clip}.kl-body{margin:0;overflow-x:clip}' +
  '.sent.err{background:#FBE9E7;color:#8E2A1B}' +
  // the demo leaves room for its own fixed header; on Wix the header is a separate native element
  '.hero{padding-top:0!important}' +
  '.kl-body>section:first-child:not(.hero){padding-top:40px!important}' +
  // the Wix editor and Preview draw custom elements in a tall iframe, where 100vh is the whole box
  '.hero-grid{min-height:clamp(560px,calc(100svh - 80px),820px)!important}' +
  // closed slide-in panels (project details) must not widen the Wix page
  '.case:not(.open){display:none}' +
  // sticky parts leave room for the demo's fixed header; the Wix header scrolls away, so stick near the top
  '.svnav{top:12px!important}.est,.dl-res,.gc-prev,.toc,.side{top:24px!important}' +
  // quicker fade-in for content further down the page
  '.rv{transition-duration:.5s}';

// header and footer: the demo's own header is fixed to the window; on Wix it sits in the Wix header section
const SHELL_CSS = ':host{display:block;position:relative;z-index:60;width:100%;font-family:"Manrope",system-ui,sans-serif;color:var(--navy);' +
  '-webkit-font-smoothing:antialiased}.kl-body{margin:0;background:none!important;overflow:visible!important}' +
  'header{position:relative!important;inset:auto!important;top:auto!important;transform:none!important}' +
  '.kl-backdrop.open{opacity:1;visibility:visible;transition:opacity .4s}' +
  '.kl-footer{margin:0!important}' +
  // the footer elements keep the old Wix footer's height (they cover its hidden content): fill the rest in navy
  ':host([name="footer"]){background:#211E36}' +
  // menu items stay on one line; the phone number is already in the promo line, so it leaves the header when space is short
  '.menu>a,.kl-dd>a{white-space:nowrap}@media (max-width:1600px){.nav-right .phone{display:none}}';

const sheets = {}; // one parsed stylesheet per kind ("page", "shell"), shared by every element of that kind
const cssFor = (key) => REG[key].css + (key === 'shell' ? SHELL_CSS : BASE_CSS);
function styles(root, key = 'page') {
  if (!(key in sheets)) {
    try {
      sheets[key] = new CSSStyleSheet();
      sheets[key].replaceSync(cssFor(key));
    } catch (e) {
      sheets[key] = false; // older browser: fall back to a <style> per element
    }
  }
  if (sheets[key]) root.adoptedStyleSheets = [sheets[key]];
  else {
    const st = document.createElement('style');
    st.textContent = cssFor(key);
    root.prepend(st);
  }
}

// Uzbek pages live under /uz and English pages under /en on kashlux.uz: send internal links there too.
// English is a hidden Wix language for now (no /en pages yet): it is reached with ?lang=en, kept on every link
const PREFIX = { ru: '', uz: '/uz', en: '' };
const QUERY_LANG = { en: 'en' };
const withParam = (h, k, v) => {
  if (!h || h.startsWith('//') || new RegExp('[?&]' + k + '=').test(h)) return h;
  const [path, hash] = h.split('#');
  return path + (path.includes('?') ? '&' : '?') + k + '=' + encodeURIComponent(v) + (hash ? '#' + hash : '');
};
const LANG_RE = /^\/(uz|en)(?=\/|$|[?#])/;
function localize(root, lang) {
  const pre = PREFIX[lang];
  const q = QUERY_LANG[lang];
  if (!pre && !q) return;
  root.querySelectorAll('a[href^="/"]').forEach((a) => {
    const h = a.getAttribute('href');
    if (h.startsWith('//') || LANG_RE.test(h)) return;
    if (pre) a.setAttribute('href', pre + (/^\/(?=$|[?#])/.test(h) ? h.slice(1) : h));
    else a.setAttribute('href', withParam(h, 'lang', q));
  });
}
// the Wix editor (its canvas or a custom element's preview frame), not the live or test site
const inEditorPreview = () => /parastorage\.com$|editor\.wix|wixstudio|editorx/.test(location.hostname) || /CustomElementPreview/.test(location.pathname);
const pageLang = () => {
  // the Wix editor marks its canvas with the editor's own language: there only the address counts
  const q = new URLSearchParams(location.search).get('lang');
  if (q === 'en') return 'en';
  // in the editor each custom element is drawn in its own preview frame (static.parastorage.com/…/
  // CustomElementPreviewIframe…), which carries no site language at all: show the main language, Uzbek
  const preview = /parastorage\.com$/.test(location.hostname) || /CustomElementPreview/.test(location.pathname);
  if (preview) return 'uz';
  const editor = /editor\.wix|wixstudio|editorx/.test(location.hostname);
  const l = editor ? '' : (document.documentElement.lang || '').toLowerCase();
  const m = location.pathname.match(LANG_RE);
  return l.startsWith('uz') || (m && m[1] === 'uz') ? 'uz' : l.startsWith('en') || (m && m[1] === 'en') ? 'en' : 'ru';
};
// Wix test site (?rc=test-site): keep the parameter on internal links, so visitors stay on the test version
function keepTestSite(root) {
  const rc = new URLSearchParams(location.search).get('rc');
  if (!rc) return;
  root.querySelectorAll('a[href^="/"]').forEach((a) => {
    const h = a.getAttribute('href');
    if (h.startsWith('//') || /[?&]rc=/.test(h)) return;
    const [path, hash] = h.split('#');
    a.setAttribute('href', path + (path.includes('?') ? '&' : '?') + 'rc=' + encodeURIComponent(rc) + (hash ? '#' + hash : ''));
  });
}
const plainPath = () => location.pathname.replace(LANG_RE, '') || '/';

// Old addresses that ads, search engines and old texts still use → where that content is now (language and
// ad parameters are kept). The Wix redirect manager is the better place for Google; this covers visitors.
const OLD_PATHS = { '/category/santexnika': '/category/all-products', '/category/otoplenie': '/#radiator', '/category/radiatory': '/#radiator' };
(() => {
  if (inEditorPreview()) return;
  const to = OLD_PATHS[plainPath().replace(/\/$/, '')];
  if (!to) return;
  const m = location.pathname.match(LANG_RE);
  const [path, hash] = to.split('#');
  const pre = m ? '/' + m[1] : '';
  location.replace((path === '/' && pre ? pre : pre + path) + location.search + (hash ? '#' + hash : ''));
})();

// Where the visitor came from: the ad's parameters (utm_…, click ids) or the referring site, remembered for the visit
// and sent with every request, so each one can be counted for its campaign.
function leadSource() {
  let src = {};
  try { src = JSON.parse(sessionStorage.getItem('kl-src') || '{}'); } catch (e) { src = {}; }
  const q = new URLSearchParams(location.search);
  const now = {};
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid', 'yclid', 'fbclid'].forEach((k) => {
    if (q.get(k)) now[k] = q.get(k).slice(0, 120);
  });
  let ref = '';
  try { ref = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) { ref = ''; }
  if (/(^|\.)kashlux\.uz$/.test(ref)) ref = '';
  if (Object.keys(now).length) src = { ...now, landing: location.pathname.slice(0, 200) };
  else if (!src.landing) src = { ...(ref ? { ref } : {}), landing: location.pathname.slice(0, 200) };
  try { sessionStorage.setItem('kl-src', JSON.stringify(src)); } catch (e) { /* private mode */ }
  return src;
}
leadSource();
function sendLead(host, detail) {
  host.dispatchEvent(new CustomEvent('kl-lead', {
    detail: { ...detail, src: leadSource(), path: location.pathname.slice(0, 200) },
    bubbles: true,
    composed: true,
  }));
}

// Uzbek phone field: keeps "+998 90 123 45 67" while typing. phoneOk: all 9 digits are there.
const phoneDigits = (v) => { let d = String(v).replace(/\D/g, ''); if (d.startsWith('998')) d = d.slice(3); return d.slice(0, 9); };
const phoneOk = (v) => phoneDigits(v).length === 9;
function phoneMask(input) {
  input.addEventListener('input', () => {
    if (input.selectionStart !== null && input.selectionStart < input.value.length) return; // editing in the middle
    const d = phoneDigits(input.value);
    input.value = d ? '+998 ' + [d.slice(0, 2), d.slice(2, 5), d.slice(5, 7), d.slice(7, 9)].filter(Boolean).join(' ') : '';
  });
}
// marks a field wrong (with its text under it) or right again; returns true when wrong
function fieldError(input, note, bad) {
  if (bad) input.setAttribute('aria-invalid', 'true'); else input.removeAttribute('aria-invalid');
  if (note) { note.hidden = !bad; input.setAttribute('aria-describedby', note.id); }
  return bad;
}

// Wix Stores (catalog, product page, cart) has no Uzbek: on Uzbek pages it shows English texts, and the store's
// category names are Russian/English in both languages. Swap whole texts (exact match only) in the page itself;
// the header file runs this once per page.
const STORE_TEXTS = {
  uz: {
    'Recommended': 'Tavsiya etilgan', 'Price': 'Narxi', 'Характеристики': 'Xususiyatlar',
    'Home': 'Boş sahifa', 'Bosh sahifa': 'Boş sahifa', 'Узбекистан': 'Özbekiston', 'Uzbekistan': 'Özbekiston', 'All Products': 'Barça mahsulotlar', 'Installations': 'Installyatsiyalar',
    'Price (low to high)': 'Avval arzonlari', 'Price (high to low)': 'Avval qimmatlari', 'Newest': 'Avval yangilari',
    'Name A-Z': 'Nomi A–Z', 'Name Z-A': 'Nomi Z–A', 'Sort by': 'Saralaş', 'Filter by': 'Filtrlaş',
    'Order summary': 'Buyurtma', 'Subtotal': 'Oraliq jami', 'Delivery': 'Yetkazib beriş', 'Shipping': 'Yetkazib beriş',
    'FREE': 'Bepul', 'Free': 'Bepul', 'Total': 'Jami', 'Estimated Total': 'Taxminiy jami', 'Secure Checkout': 'Xavfsiz tölov',
    'Quantity': 'Miqdori', 'Out of stock': 'Sotuvda yöq', 'In stock': 'Sotuvda bor', 'Add to Cart': 'Savatga',
    'View Cart': 'Savatni oçiş', 'Continue Browsing': 'Xaridni davom ettiriş', 'Clear Filters': 'Filtrlarni tozalaş',
    'Read More': 'Batafsil', 'Read Less': 'Qisqaroq',
    'Аксессуары': 'Aksessuarlar', 'Биде': 'Bide', 'Ванны': 'Vannalar', 'Врезные раковины': 'Örnatma rakovinalar',
    'Душевые системы': 'Duş tizimlari', 'Зеркало': 'Oynalar', 'Инсталяция': 'Installyatsiya',
    'Накладные раковины': 'Ustki rakovinalar', 'Напольные биде': 'Polga örnatiladigan bide',
    'Напольные раковины': 'Polga örnatiladigan rakovinalar', 'Панель Смыва': 'Suv tuşiriş paneli',
    'Подвесные биде': 'Osma bide', 'Полотенцесушитель': 'Soçiq quritgiç', 'Раковина подвесная': 'Osma rakovina',
    'Раковина со шкафом': 'Tumbali rakovina', 'Раковины': 'Rakovinalar', 'Раковины под столешницу': 'Stol osti rakovinalari',
    'Ручные лейки': 'Qöl duşlari', 'Сифоны для ванны': 'Vanna sifonlari', 'Смесители': 'Aralaştirgiçlar',
    'Смесители для биде': 'Bide uçun aralaştirgiçlar', 'Смесители для ванны и душа': 'Vanna va duş uçun aralaştirgiçlar',
    'Смесители для кухни': 'Oşxona uçun aralaştirgiçlar', 'Смесители для раковины': 'Rakovina uçun aralaştirgiçlar',
    'Унитаз наполный': 'Polga örnatiladigan unitaz', 'Унитаз подвесной': 'Osma unitaz', 'Унитазы': 'Unitazlar',
  },
  ru: { 'Новая страница': 'Главная', 'Recommended': 'Рекомендуемые', 'All Products': 'Все товары', 'Installations': 'Инсталляции', 'Унитаз наполный': 'Унитаз напольный', 'Инсталяция': 'Инсталляция' },
  en: {
    'Аксессуары': 'Accessories', 'Биде': 'Bidets', 'Ванны': 'Bathtubs', 'Врезные раковины': 'Drop-in sinks',
    'Душевые системы': 'Shower systems', 'Зеркало': 'Mirrors', 'Инсталяция': 'Concealed frames',
    'Накладные раковины': 'Countertop sinks', 'Напольные биде': 'Floor-standing bidets',
    'Напольные раковины': 'Freestanding sinks', 'Панель Смыва': 'Flush plates', 'Подвесные биде': 'Wall-hung bidets',
    'Полотенцесушитель': 'Towel warmers', 'Раковина подвесная': 'Wall-hung sinks', 'Раковина со шкафом': 'Sinks with vanity units',
    'Раковины': 'Sinks', 'Раковины под столешницу': 'Undermount sinks', 'Ручные лейки': 'Hand showers',
    'Сифоны для ванны': 'Bath drains', 'Смесители': 'Faucets', 'Смесители для биде': 'Bidet faucets',
    'Смесители для ванны и душа': 'Bath and shower mixers', 'Смесители для кухни': 'Kitchen faucets',
    'Смесители для раковины': 'Basin faucets', 'Унитаз наполный': 'Floor-standing toilets', 'Унитаз подвесной': 'Wall-hung toilets',
    'Унитазы': 'Toilets', 'Узбекистан': 'Uzbekistan', 'Главная': 'Home', 'Все товары': 'All Products',
  },
};
// English is a hidden Wix language: Wix serves the main language (Uzbek) there, so the shop widgets show the
// Uzbek labels set in the editor. Turn them back into English: the reverse of the Uzbek map for Wix's own English
// labels, plus the labels that were typed in Uzbek directly in the widget settings.
Object.entries(STORE_TEXTS.uz).forEach(([en, uz]) => {
  if (/^[\x20-\x7e]+$/.test(en) && !(uz in STORE_TEXTS.en)) STORE_TEXTS.en[uz] = en;
});
Object.assign(STORE_TEXTS.en, {
  'Böyiça qidiriş': 'Browse by', 'Saralaş': 'Sort by', 'Köproq yuklaş': 'Load more', 'Boş sahifa': 'Home',
  'Barça mahsulotlar': 'All Products',
});
const spaced = (n) => n.replace(/\D/g, '').replace(/\B(?=(\d{3})+$)/g, '\u00a0');
const STORE_RE = {
  uz: [[/^(\d[\d\s,.]*) products?$/, '$1 ta mahsulot'], [/^(\d[\d\s,.]*) items?$/, '$1 ta mahsulot'],
    [/^UZS\s*([\d,]+)(?:\.00)?$/, (m, n) => spaced(n) + '\u00a0söm']],
  ru: [[/^([\d\s]+)(?:,00)?\s*UZS$/, (m, n) => spaced(n) + '\u00a0сум']],
  en: [[/^UZS\s*([\d,]+)\.00$/, 'UZS $1']],
};

// Product page: what Wix can't do by itself. The order button says what it really does (adds to the cart), the
// description becomes a readable list of characteristics, products without a photo say so.
const SHOP = {
  ru: { cart: 'В корзину', note: 'Товар добавится в корзину. Там вы проверите заказ и оформите доставку.', ask: 'Спросить консультанта о товаре',
    specs: 'Характеристики', all: 'Все характеристики', less: 'Свернуть', photo: 'Фото скоро добавим', photo2: 'Подробности подскажет консультант', q: 'Вопрос о товаре' },
  uz: { cart: 'Savatga qöşiş', note: 'Mahsulot savatga qöşiladi. U yerda buyurtmani tekşirib, yetkazib berişni rasmiylaştirasiz.', ask: 'Mahsulot haqida maslahatçidan söraş',
    specs: 'Xususiyatlar', all: 'Barça xususiyatlar', less: 'Yiğiş', photo: 'Surat tez orada qöşiladi', photo2: 'Batafsil maʼlumotni maslahatçi beradi', q: 'Mahsulot haqida savol' },
  en: { cart: 'Add to cart', note: 'The product goes to your cart, where you check the order and arrange delivery.', ask: 'Ask a consultant about this product',
    specs: 'Specifications', all: 'All specifications', less: 'Show less', photo: 'Photo coming soon', photo2: 'A consultant can tell you more', q: 'Question about a product' },
};
const SHOP_CSS = `.kl-sp{font-family:Manrope,system-ui,sans-serif;color:#211E36;margin:4px 0 0;width:100%}
.kl-sp h4{font:800 13px/1.3 Manrope,system-ui,sans-serif;color:#C9752C;margin:18px 0 4px}.kl-sp h4:first-child{margin-top:0}
.kl-sp dl{margin:0}.kl-sp dl>div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.1fr);gap:14px;padding:9px 0;border-bottom:1px solid rgba(33,30,54,.1);font-size:15px;line-height:1.4}
.kl-sp dt{color:#6E6B7B;margin:0}.kl-sp dd{margin:0;font-weight:600;overflow-wrap:anywhere}.kl-sp .one{display:block;font-weight:600}
.kl-sp.cut .x{display:none}
.kl-sp button{margin-top:12px;padding:10px 0;border:0;background:none;color:#C9752C;font:700 15px Manrope,system-ui,sans-serif;cursor:pointer}
.kl-buy{font:500 14px/1.5 Manrope,system-ui,sans-serif;color:#5B586A;padding:12px 2px 0;position:relative;z-index:1}
.kl-buy a{display:flex;align-items:center;justify-content:center;min-height:48px;margin-top:12px;padding:8px 14px;border:1.5px solid #211E36;border-radius:8px;color:#211E36;font-weight:700;font-size:15px;text-align:center;text-decoration:none;box-sizing:border-box}
.kl-buy a:hover{background:#211E36;color:#fff}
.kl-nophoto{position:absolute;inset:0;z-index:5;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:24px;text-align:center;background:#ECECEB;border-radius:14px;color:#211E36;font:500 14px/1.45 Manrope,system-ui,sans-serif;pointer-events:none}
.kl-nophoto b{font-weight:800;font-size:18px}.kl-nophoto svg{width:56px;height:56px;color:#E08F45;margin-bottom:8px}`;
const HEADS = ['Основные характеристики', 'Дополнительные характеристики', 'Остальные характеристики', 'Технические характеристики', 'Технические данные',
  'Основные', 'Дополнительные', 'Дополнительно', 'Габариты', 'Размеры', 'Материалы', 'Функциональность', 'Экологичность', 'Комплектация', 'Конструкция', 'Монтаж', 'Разное', 'Совместимые раковины'];
const HEAD_END = new RegExp('\\s(' + HEADS.join('|') + ')$');
// "Основные • Цвет: Хром • Размер: 930×540 мм Материалы • …" → [{h}, {k, v}, …]; null when it isn't a list
function parseSpecs(text) {
  const out = [];
  text.split(/\n|•/).forEach((raw) => {
    let t = raw.replace(/[\s\u00a0]+/g, ' ').trim();
    if (!t) return;
    if (HEADS.includes(t)) { out.push({ h: t }); return; }
    const end = t.match(HEAD_END);
    if (end) t = t.slice(0, end.index).trim();
    const m = t.match(/^([^:]{2,60}):\s*(.+)$/);
    out.push(m ? { k: m[1].trim(), v: m[2].trim() } : { v: t });
    if (end) out.push({ h: end[1] });
  });
  return out.filter((r) => r.k).length >= 3 ? out : null;
}
const blockText = (el) => {
  const c = el.cloneNode(true);
  c.querySelectorAll('style,script').forEach((n) => n.remove());
  c.querySelectorAll('br').forEach((n) => n.replaceWith('\n'));
  c.querySelectorAll('p,li,h1,h2,h3,h4').forEach((n) => n.append('\n'));
  return c.textContent;
};
const slugKey = (v) => { let t = v; try { t = decodeURIComponent(v); } catch (e) { /* as is */ } return t.toLowerCase().replace(/[^a-zа-яё0-9]/g, '').replace(/ё/g, 'е'); };
// Uzbek names and characteristics (kl-uz.js), loaded only on Uzbek shop pages
const uzWord = (kind, t) => { const d = window.KL_UZ; return (d && d[kind][t]) || t; };
const uzValue = (t) => {
  const v = uzWord('v', t);
  if (v !== t || !window.KL_UZ) return v;
  return t.replace(/(\d)\s*мм(?![а-я])/g, '$1 mm').replace(/(\d)\s*см(?![а-я])/g, '$1 sm').replace(/(\d)\s*кг(?![а-я])/g, '$1 kg').replace(/(\d)\s*Вт(?![а-я])/g, '$1 Vt')
    .replace(/(\d)\s*м([²³])/g, '$1 m$2').replace(/(\d)\s*(?:атм|Атмосфер)(?![а-я])/g, '$1 atm').replace(/(\d)\s*бар(?![а-я])/g, '$1 bar').replace(/(\d)\s*лет(?![а-я])/g, '$1 yil')
    .replace(/(\d)\s*шт(?![а-я])/g, '$1 dona').replace(/^до (.+)$/, '$1 gaça').replace(/^Вентиль /, 'Ventil ').replace(/^Эксцентрик /, 'Ekssentrik ').replace(/^Отражатель /, 'Reflektor ').replace(/г\/ш/g, 'g/ş');
};
function shopPage(lang) {
  const t = SHOP[lang];
  const uz = lang === 'uz' && window.KL_UZ;
  const here = plainPath();
  const shop = /^\/(product-page|category|cart-page|search|sale)/.test(here) || document.querySelector('[data-slug]');
  if (!shop) return;
  if (!document.querySelector('style[data-kl-shop]')) {
    const st = document.createElement('style');
    st.dataset.klShop = '';
    st.textContent = SHOP_CSS;
    document.head.appendChild(st);
  }
  if (lang === 'uz' && !window.KL_UZ && !window.KL_UZ_ASKED) { window.KL_UZ_ASKED = true; loadFile('kl-uz.js'); }
  if (uz) {
    // names in product grids
    document.querySelectorAll('[data-slug]').forEach((c) => {
      const name = uz.n[slugKey(c.dataset.slug)];
      const el = name && (c.closest('li') || c).querySelector('[data-hook="product-item-name"]');
      if (el && el.textContent !== name) { const n = [...el.childNodes].find((x) => x.nodeType === 3); if (n) n.nodeValue = name; }
    });
    // links to products (cart, side cart, search results)
    document.querySelectorAll('a[href*="/product-page/"]').forEach((a) => {
      const name = uz.n[slugKey(a.pathname.split('/product-page/')[1] || '')];
      if (!name) return;
      const w = document.createTreeWalker(a, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) {
        if (n.parentNode.nodeName !== 'STYLE' && n.nodeValue.trim().length > 14 && /[а-я]{3}/i.test(n.nodeValue)) { n.nodeValue = name; break; }
      }
    });
  }
  const m = here.match(/^\/product-page\/([^/]+)/);
  if (!m) return;
  const h1 = document.querySelector('main h1, h1');
  if (!h1) return;
  const orig = h1.dataset.klName || h1.textContent.trim();
  if (uz) {
    const name = uz.n[slugKey(m[1])];
    if (name && h1.textContent.trim() !== name) {
      h1.dataset.klName = orig;
      const w = document.createTreeWalker(document.querySelector('main') || document.body, NodeFilter.SHOW_TEXT);
      for (let n = w.nextNode(); n; n = w.nextNode()) if (n.nodeValue.trim() === orig && n.parentNode.nodeName !== 'SCRIPT') n.nodeValue = name;
      if (document.title.includes(orig)) document.title = document.title.replace(orig, name);
    }
  }
  // characteristics
  document.querySelectorAll('[data-id="content-viewer"]').forEach((v) => {
    if (v.querySelector('table')) {
      // Wix shows one paper holder's table on every product: keep it only for paper holders
      const wrong = /держатель бумаги без крышки/.test(v.textContent) && !/бумаг/i.test(orig);
      const box = v.closest('[id^="comp-"]') || v;
      if (wrong) box.style.setProperty('display', 'none', 'important');
      return;
    }
    if (v.querySelector('a[href]')) return; // manuals and downloads stay as they are
    const sign = v.textContent.length + (uz ? 'u' : '');
    if (v.dataset.klSpecs === sign) return;
    v.dataset.klSpecs = sign;
    const rows = parseSpecs(blockText(v));
    const old = v.parentNode.querySelector(':scope > .kl-sp');
    if (old) old.remove();
    v.style.display = rows ? 'none' : '';
    if (!rows) return;
    const box = document.createElement('div');
    box.className = 'kl-sp';
    let dl = null;
    let count = 0;
    const LIMIT = 7;
    rows.forEach((r, i) => {
      if (r.h) {
        if (!rows[i + 1] || rows[i + 1].h) return;
        const h = document.createElement('h4');
        h.textContent = uz ? uzWord('h', r.h) : r.h;
        if (count >= LIMIT) h.className = 'x';
        box.appendChild(h);
        dl = null;
        return;
      }
      if (!dl) { dl = document.createElement('dl'); box.appendChild(dl); }
      const d = document.createElement('div');
      if (r.k) {
        const dt = document.createElement('dt');
        const dd = document.createElement('dd');
        dt.textContent = uz ? uzWord('l', r.k) : r.k;
        dd.textContent = uz ? uzValue(r.v) : r.v;
        d.append(dt, dd);
      } else { d.classList.add('one'); d.textContent = uz ? uzValue(r.v) : r.v; }
      if (count >= LIMIT) d.classList.add('x');
      count += 1;
      dl.appendChild(d);
    });
    if (count > LIMIT + 1) {
      box.classList.add('cut');
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-expanded', 'false');
      b.textContent = `${t.all} (${count})`;
      b.onclick = () => {
        const cut = box.classList.toggle('cut');
        b.setAttribute('aria-expanded', String(!cut));
        b.textContent = cut ? `${t.all} (${count})` : t.less;
      };
      box.appendChild(b);
    }
    v.before(box);
  });
  // order button
  document.querySelectorAll('.wixui-add-to-cart button').forEach((b) => {
    const label = b.querySelector('[data-testid="stylablebutton-label"]') || b;
    if (/^(Подать заявку|Ariza qoldirish|Ariza yuborish|Add to Cart|Savatga)$/.test(label.textContent.trim())) {
      label.textContent = t.cart;
      b.setAttribute('aria-label', t.cart);
    }
    const card = b.closest('.wixui-cta-container');
    if (!card) return;
    let n = card.querySelector('.kl-buy');
    if (!n) {
      n = document.createElement('div');
      n.className = 'kl-buy';
      n.textContent = t.note;
      // the card is a grid: the note takes a row of its own under the button
      n.style.cssText = 'grid-column:1/-1;grid-row:4;align-self:start';
      const link = document.createElement('a');
      link.textContent = t.ask;
      n.appendChild(link);
      card.appendChild(n);
    }
    const a = n.querySelector('a');
    const q = new URLSearchParams();
    q.set('product', (h1.textContent || '').trim().slice(0, 120));
    if (QUERY_LANG[lang]) q.set('lang', QUERY_LANG[lang]);
    const rc = new URLSearchParams(location.search).get('rc');
    if (rc) q.set('rc', rc);
    const to = (PREFIX[lang] || '/') + '?' + q + '#consult';
    if (a.getAttribute('href') !== to) a.setAttribute('href', to); // the name may turn Uzbek a moment later
  });
  // no photo yet
  const gal = document.querySelector('.pro-gallery-parent-container');
  const empty = gal && gal.querySelector('[data-id^="media-placeholder"]');
  const plate = document.querySelector('.kl-nophoto');
  if (empty && !plate) {
    const d = document.createElement('div');
    d.className = 'kl-nophoto';
    d.innerHTML = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"><path d="M6 14h9l3-5h12l3 5h9v25H6z"/><circle cx="24" cy="26" r="8"/></svg><b></b><span></span>';
    d.querySelector('b').textContent = t.photo;
    d.querySelector('span').textContent = t.photo2;
    if (getComputedStyle(gal).position === 'static') gal.style.position = 'relative';
    gal.appendChild(d);
  } else if (!empty && plate) plate.remove();
}
function storeTexts() {
  if (window.KL_STORE_TEXTS) return;
  window.KL_STORE_TEXTS = true;
  const lang = pageLang();
  const map = STORE_TEXTS[lang];
  const res = STORE_RE[lang];
  const swap = (node) => {
    const t = node.nodeValue.trim();
    if (!t || t.length > 60) return;
    let v = map[t];
    if (!v) for (const [re, to] of res) if (re.test(t)) { v = t.replace(re, to); break; }
    if (v && v !== t) node.nodeValue = node.nodeValue.replace(t, v);
  };
  const walk = (root) => {
    const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.parentNode && /^(SCRIPT|STYLE|NOSCRIPT)$/.test(n.parentNode.nodeName) ? 2 : 1),
    });
    for (let n = it.nextNode(); n; n = it.nextNode()) swap(n);
  };
  // long product descriptions: show the first part with a "more" button, so the order button stays in view
  const MORE = { uz: ['Batafsil', 'Qisqaroq'], en: ['Read more', 'Show less'], ru: ['Подробнее', 'Свернуть'] }[lang];
  const clamp = () => {
    document.querySelectorAll('.wixui-collapsible-text:not([data-kl-clamp])').forEach((box) => {
      const el = box.querySelector('.wixui-collapsible-text__text');
      if (!el || el.scrollHeight < 420) return;
      box.setAttribute('data-kl-clamp', '');
      el.setAttribute('data-kl-clamp', 'closed');
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'wixui-kl-more'; // global.css writes .kl-more; Wix prefixes it
      b.textContent = MORE[0];
      b.onclick = () => {
        const open = el.getAttribute('data-kl-clamp') === 'open';
        el.setAttribute('data-kl-clamp', open ? 'closed' : 'open');
        b.textContent = MORE[open ? 0 : 1];
      };
      box.appendChild(b);
    });
  };
  let queued = false;
  const run = () => {
    queued = false;
    walk(document.body);
    clamp();
    try { shopPage(lang); } catch (e) { console.warn('kl shop page', e); } // eslint-disable-line no-console
  };
  window.KL_UZ_READY = run; // kl-uz.js calls this when it has loaded
  const start = () => {
    run();
    new MutationObserver(() => { if (!queued) { queued = true; setTimeout(run, 120); } })
      .observe(document.body, { childList: true, subtree: true, characterData: true });
  };
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
}

function loadFont() {
  if (document.querySelector('link[data-kl-font]')) return;
  ['https://fonts.googleapis.com', 'https://fonts.gstatic.com'].forEach((h) => {
    const p = document.createElement('link');
    p.rel = 'preconnect';
    p.href = h;
    if (h.includes('gstatic')) p.crossOrigin = '';
    document.head.appendChild(p);
  });
  const l = document.createElement('link');
  l.rel = 'stylesheet';
  l.href = FONT_URL;
  l.dataset.klFont = '';
  document.head.appendChild(l);
}

// Wix's login / sign-up window uses the 48px theme heading, so «Зарегистрироваться» is wider than the
// 400px window and gets cut off at both edges. Shrink only that window's titles.
function fitLoginTitles() {
  if (document.querySelector('style[data-kl-login]')) return;
  const st = document.createElement('style');
  st.dataset.klLogin = '';
  st.textContent = '[id^="SM_ROOT_COMP"] h2{font-size:28px!important;line-height:1.2!important;white-space:normal!important}';
  document.head.appendChild(st);
}

const reduce = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

// Find an anchor (#consult, #showrooms…) in any kl-section on the page, or in the page itself.
function findTarget(id) {
  const plain = document.getElementById(id);
  if (plain) return plain;
  for (const el of document.querySelectorAll('kl-section, wix-default-custom-element')) {
    const t = el.shadowRoot && el.shadowRoot.getElementById(id);
    if (t) return t;
  }
  return null;
}

let modal = null; // video player, mounted once on <body> so no Wix container can clip it
function videoModal(lang) {
  if (modal) return modal;
  const host = document.createElement('div');
  host.setAttribute('data-kl-video', '');
  const root = host.attachShadow({ mode: 'open' });
  styles(root, 'page');
  const t = TEXT[lang];
  root.innerHTML = `<div class="kl-vmodal" role="dialog" aria-modal="true" aria-label="${t.video}" hidden>
    <div class="kl-vmodal-box"><video controls playsinline preload="none"></video>
    <button class="kl-vmodal-x" aria-label="${t.close}">✕</button></div></div>`;
  document.body.appendChild(host);
  const box = root.querySelector('.kl-vmodal');
  const player = root.querySelector('video');
  let last = null;
  let overflow = '';
  const close = () => {
    if (box.hidden) return;
    player.pause();
    box.classList.remove('show');
    document.documentElement.style.overflow = overflow;
    setTimeout(() => { box.hidden = true; player.removeAttribute('src'); player.load(); }, 300);
    if (last) last.focus();
  };
  root.querySelector('.kl-vmodal-x').addEventListener('click', close);
  box.addEventListener('click', (e) => { if (e.target === box) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  modal = {
    open(src, from) {
      last = from;
      player.src = src;
      box.hidden = false;
      overflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(() => box.classList.add('show'));
      player.play().catch(() => {});
      root.querySelector('.kl-vmodal-x').focus();
    },
  };
  return modal;
}

// The demo pages' own scripts use document.getElementById / querySelector(All). Run them against this
// section's shadow DOM instead of the Wix page, so they find their elements and touch nothing else.
// Forms of the content pages (contact, services, plumber, B2B, careers…): once the page's own script has accepted
// the form (no field marked as an error), send "kl-lead" with every filled field, so the Wix page code can save it
// with backend/leads.web.js. The page's own "thank you" message stays as it is.
function fieldLabel(form, el) {
  const id = el.id && form.querySelector('label[for="' + el.id + '"]');
  const wrap = el.closest('label, .field, [class*="-f"], div');
  const text = (id && id.textContent) || (wrap && wrap.querySelector('label, b, span') && wrap.querySelector('label, b, span').textContent) ||
    el.getAttribute('aria-label') || el.placeholder || el.name || el.id || '';
  return text.replace(/\s+/g, ' ').replace(/[*:]/g, '').trim().slice(0, 60);
}
function wireForms(host, root, lang) {
  root.querySelectorAll('form').forEach((form) => {
    form.addEventListener('submit', () => {
      setTimeout(() => {
        // the page script rejected it: a visible field or message marked as an error
        const shown = (el) => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden';
        if ([...form.querySelectorAll('.err, .bad, [aria-invalid="true"]')].some(shown)) return;
        const fields = [];
        let name = '';
        let phone = '';
        form.querySelectorAll('input, select, textarea').forEach((el) => {
          if (el.type === 'hidden' || el.type === 'submit' || el.type === 'button' || el.type === 'file') return;
          if ((el.type === 'radio' || el.type === 'checkbox') && !el.checked) return;
          const v = String(el.value || '').trim();
          if (!v || v === 'on') return;
          if (!phone && (el.type === 'tel' || /phone|tel|\bph\b/i.test(el.id + ' ' + el.name))) { phone = v; return; }
          if (!name && /name|nm|\bism/i.test(el.id + ' ' + el.name)) { name = v; return; }
          fields.push(el.type === 'radio' || el.type === 'checkbox' ? v : fieldLabel(form, el) + ': ' + v);
        });
        if (!phone) return;
        sendLead(host, { name: name || '—', phone, message: fields.join('. ').slice(0, 1400), lang, form: form.id || '' });
      }, 0);
    });
  });
}

const LOCAL_EVENTS = ['click', 'input', 'change', 'submit', 'focusin', 'focusout', 'pointerdown', 'pointerup', 'mouseover', 'mouseout'];
const SHELL_IDS = ['hdr','drawer', 'burger', 'close', 'progress', 'klSearch', 'klSearchInput', 'klSearchRes'];
function runPageScript(code, root, body, name) {
  const find = {
    // elements of the demo's own header/drawer/progress bar don't exist on Wix: hand the script a stand-in
    getElementById: (id) => root.getElementById(id) || (SHELL_IDS.includes(id) ? document.createElement('div') : null),
    querySelector: (q) => root.querySelector(q),
    querySelectorAll: (q) => root.querySelectorAll(q),
    getElementsByClassName: (c) => root.querySelectorAll('.' + c.trim().split(/\s+/).join('.')),
    getElementsByTagName: (t) => root.querySelectorAll(t),
    // clicks etc. inside the shadow DOM reach `document` with the host as target, so listen on the shadow root
    addEventListener: (t, fn, o) => (LOCAL_EVENTS.includes(t) ? root : document).addEventListener(t, fn, o),
    removeEventListener: (t, fn, o) => (LOCAL_EVENTS.includes(t) ? root : document).removeEventListener(t, fn, o),
  };
  // the proxy's target is a plain object: Wix makes some document methods read-only and non-configurable,
  // and a proxy of `document` itself may not hand out a different (bound) function for those
  const doc = new Proxy({}, {
    get(_, prop) {
      if (prop in find) return find[prop];
      if (prop === 'body') return body;
      const v = Reflect.get(document, prop);
      return typeof v === 'function' ? v.bind(document) : v;
    },
    set(_, prop, value) {
      if (prop === 'title') return true; // the Wix page keeps its own title
      return Reflect.set(document, prop, value);
    },
    has(_, prop) { return prop in find || prop in document; },
  });
  try {
    // eslint-disable-next-line no-new-func
    new Function('document', code)(doc);
  } catch (e) {
    console.warn('kl-section: script of "' + name + '" failed', e); // eslint-disable-line no-console
  }
}

// --- Chat panel (header only): "AI" tab asks backend/chat.web.js through masterPage.js, "Operator" tab opens the Wix chat ---
// The element sends   kl-chat {id, messages, lang, page}   and masterPage.js answers by setting the "chat" attribute
// to {id, ok, reply, products}. kl-operator asks masterPage.js to open the Wix chat (live replies from the Wix Inbox).
const CHAT_T = {
  ru: { open: 'Чат', ai: 'AI-помощник', op: 'Оператор', hi: 'Здравствуйте! Я AI-помощник Kashlux. Спросите о товарах, доставке, гарантии или шоурумах.', ph: 'Напишите сообщение…', send: 'Отправить', typing: 'Печатает…', note: 'Отвечает ИИ и может ошибаться. Уточняйте важное у консультанта.', opText: 'Консультанты отвечают Пн–Сб, 09:00–18:00.', site: 'Написать в чат на сайте', tg: 'Telegram', call: 'Позвонить', close: 'Закрыть', err: 'Не удалось получить ответ. Позвоните нам: +998 71 231 12 21.', clear: 'Новый диалог', lockT: 'AI-помощник доступен после входа', lockP: 'Войдите или зарегистрируйтесь — это бесплатно и займёт минуту. Оператор доступен без входа.', login: 'Войти / Регистрация' },
  uz: { open: 'Chat', ai: 'AI-yordamchi', op: 'Operator', hi: 'Assalomu alaykum! Men Kashluxning AI-yordamchisiman. Mahsulotlar, yetkazib berish, kafolat yoki shourumlar haqida soʻrang.', ph: 'Xabar yozing…', send: 'Yuborish', typing: 'Yozmoqda…', note: 'Javobni sunʼiy intellekt beradi va xato qilishi mumkin. Muhim narsalarni maslahatchidan aniqlang.', opText: 'Maslahatchilar Du–Sh, 09:00–18:00 javob beradi.', site: 'Saytdagi chatga yozish', tg: 'Telegram', call: 'Qoʻngʻiroq qilish', close: 'Yopish', err: 'Javob olinmadi. Bizga qoʻngʻiroq qiling: +998 71 231 12 21.', clear: 'Yangi suhbat', lockT: 'AI-yordamchi kirgandan keyin ishlaydi', lockP: 'Kiring yoki roʻyxatdan oʻting — bu bepul va bir daqiqa oladi. Operator kirishsiz ham ishlaydi.', login: 'Kirish / Roʻyxatdan oʻtish' },
  en: { open: 'Chat', ai: 'AI assistant', op: 'Operator', hi: 'Hi! I’m the Kashlux AI assistant. Ask about products, delivery, warranty or showrooms.', ph: 'Type a message…', send: 'Send', typing: 'Typing…', note: 'Answers come from AI and may contain mistakes. Check important details with a consultant.', opText: 'Our consultants reply Mon–Sat, 09:00–18:00.', site: 'Write in the site chat', tg: 'Telegram', call: 'Call', close: 'Close', err: 'Couldn’t get an answer. Call us: +998 71 231 12 21.', clear: 'New chat', lockT: 'The AI assistant is available after signing in', lockP: 'Sign in or create a free account — it takes a minute. The operator is available without signing in.', login: 'Sign in / Sign up' },
};
const CHAT_CSS = `:host{all:initial}*{box-sizing:border-box;font-family:Manrope,system-ui,sans-serif}
.fab{position:fixed;right:20px;bottom:20px;z-index:2147483000;display:flex;align-items:center;gap:8px;height:52px;padding:0 20px 0 16px;border:0;border-radius:26px;background:#211E36;color:#fff;font-size:15px;font-weight:700;cursor:pointer;box-shadow:0 10px 28px -10px rgba(33,30,54,.6);transition:transform .2s}
.fab:hover{transform:translateY(-2px)}.fab svg{width:22px;height:22px;color:#E08F45}.fab .dot{width:8px;height:8px;border-radius:50%;background:#3ccf7a;margin-left:2px}
.pan{position:fixed;right:20px;bottom:84px;z-index:2147483001;width:380px;height:min(600px,calc(100vh - 110px));display:flex;flex-direction:column;background:#fff;border-radius:14px;box-shadow:0 24px 60px -20px rgba(33,30,54,.55);overflow:hidden;opacity:0;transform:translateY(12px);pointer-events:none;transition:opacity .2s,transform .2s}
.pan.open{opacity:1;transform:none;pointer-events:auto}
.top{background:#211E36;color:#fff;padding:14px 14px 0}.row{display:flex;align-items:center;gap:10px}.logo{width:34px;height:34px;border-radius:50%;background:#E08F45;display:grid;place-items:center;font-weight:800;color:#211E36}.ttl{flex:1;font-weight:700;font-size:15px}.ttl small{display:block;font-weight:500;font-size:12px;color:rgba(255,255,255,.65)}
.x,.new{background:none;border:0;color:rgba(255,255,255,.75);cursor:pointer;font-size:12px;padding:6px}.x{font-size:22px;line-height:1}.x:hover,.new:hover{color:#fff}
.tabs{display:grid;grid-template-columns:1fr 1fr;gap:4px;margin-top:12px}.tabs button{border:0;background:none;color:rgba(255,255,255,.7);font-size:14px;font-weight:700;padding:10px 4px 12px;cursor:pointer;border-bottom:3px solid transparent}.tabs button.on{color:#fff;border-color:#E08F45}
.body{flex:1;overflow:auto;padding:16px;background:#F6F6F5;display:flex;flex-direction:column;gap:10px}
.m{max-width:86%;padding:10px 13px;border-radius:12px;font-size:14px;line-height:1.45;color:#211E36;background:#fff;box-shadow:0 1px 2px rgba(33,30,54,.08);white-space:normal;overflow-wrap:anywhere}.m a{color:#C9752C}
.m.u{align-self:flex-end;background:#211E36;color:#fff}.m.typ{color:#6E6B7B;font-style:italic}
.prods{display:flex;flex-direction:column;gap:6px;max-width:86%}.prods a{display:flex;justify-content:space-between;gap:10px;padding:9px 12px;border-radius:10px;background:#fff;border:1px solid rgba(33,30,54,.12);color:#211E36;text-decoration:none;font-size:13px}.prods a b{color:#C9752C;white-space:nowrap}
.note{font-size:11px;color:#6E6B7B;padding:6px 16px;background:#F6F6F5;border-top:1px solid rgba(33,30,54,.08)}
.form{display:flex;gap:8px;padding:10px;border-top:1px solid rgba(33,30,54,.1);background:#fff}.form textarea{flex:1;resize:none;height:42px;max-height:110px;border:1px solid rgba(33,30,54,.18);border-radius:10px;padding:10px 12px;font-size:14px;color:#211E36;outline:none}.form textarea:focus{border-color:#E08F45}
.form button{width:42px;height:42px;border:0;border-radius:10px;background:#E08F45;color:#211E36;cursor:pointer;display:grid;place-items:center}.form button:disabled{opacity:.5;cursor:default}.form svg{width:20px;height:20px}
.op{flex:1;padding:22px 18px;display:flex;flex-direction:column;gap:10px;background:#F6F6F5}.op p{margin:0 0 6px;font-size:14px;color:#211E36;line-height:1.45}
.op a,.op button{display:flex;align-items:center;justify-content:center;gap:8px;height:48px;border-radius:10px;font-size:15px;font-weight:700;text-decoration:none;cursor:pointer;border:1px solid rgba(33,30,54,.15);background:#fff;color:#211E36}.op .pri{background:#211E36;color:#fff;border-color:#211E36}.op svg{width:20px;height:20px}
.lock{flex:1;padding:28px 22px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;text-align:center;background:#F6F6F5}.lock .ic{width:56px;height:56px;border-radius:50%;background:#211E36;color:#E08F45;display:grid;place-items:center}.lock .ic svg{width:28px;height:28px}.lock b{font-size:16px;color:#211E36}.lock p{margin:0;font-size:14px;line-height:1.45;color:#6E6B7B}.lock button{margin-top:6px;height:48px;padding:0 22px;border:0;border-radius:10px;background:#E08F45;color:#211E36;font-size:15px;font-weight:800;cursor:pointer}
[hidden]{display:none!important}
@media (max-width:560px){.fab{right:14px;bottom:14px;height:48px;padding:0 16px 0 12px}.pan{right:0;left:0;bottom:0;width:auto;height:calc(100% - 60px);border-radius:16px 16px 0 0}}`;
const CHAT_ICON = '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round"><path d="M8 10h32v22H20l-8 7v-7H8z"/><path d="M15 19h18M15 25h11"/></svg>';
const SEND_ICON = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 20l18-8L3 4v6l12 2-12 2z"/></svg>';

function chatPanel(el, lang, old) {
  if (old) old.host.remove();
  const t = CHAT_T[lang] || CHAT_T.ru;
  const host = document.createElement('div');
  host.setAttribute('data-kl-chat', '');
  const r = host.attachShadow({ mode: 'open' });
  r.innerHTML = `<style>${CHAT_CSS}</style>
<button class="fab" type="button" aria-expanded="false">${CHAT_ICON}<span>${t.open}</span><i class="dot"></i></button>
<div class="pan" role="dialog" aria-label="Kashlux chat">
  <div class="top"><div class="row"><div class="logo">K</div><div class="ttl">Kashlux<small>${t.opText}</small></div><button class="new" type="button">${t.clear}</button><button class="x" type="button" aria-label="${t.close}">×</button></div>
  <div class="tabs" role="tablist"><button type="button" role="tab" data-tab="ai" class="on"><span>🤖</span>&nbsp;${t.ai}</button><button type="button" role="tab" data-tab="op"><span>👤</span>&nbsp;${t.op}</button></div></div>
  <div class="ai-pane" style="display:contents"><div class="body" aria-live="polite"></div><div class="note">${t.note}</div>
  <form class="form"><textarea rows="1" maxlength="1000" placeholder="${t.ph}" aria-label="${t.ph}"></textarea><button type="submit" aria-label="${t.send}">${SEND_ICON}</button></form></div>
  <div class="lock" hidden><div class="ic"><svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="3"><rect x="11" y="21" width="26" height="19" rx="2"/><path d="M17 21v-6a7 7 0 0 1 14 0v6"/></svg></div><b>${t.lockT}</b><p>${t.lockP}</p><button type="button" class="in">${t.login}</button></div>
  <div class="op" hidden><p>${t.opText}</p>
  <button class="pri site" type="button">${CHAT_ICON}${t.site}</button>
  <a href="https://t.me/kashlux" target="_blank" rel="noopener"><span>✈️</span>${t.tg}</a>
  <a href="tel:+998712311221"><span>📞</span>${t.call} · +998 71 231 12 21</a></div>
</div>`;
  document.body.appendChild(host);
  const $ = (s) => r.querySelector(s);
  const fab = $('.fab');
  const pan = $('.pan');
  const body = $('.body');
  const input = $('textarea');
  const sendBtn = $('.form button');
  const KEY = 'kl-chat-v1';
  let msgs = [];
  try { msgs = JSON.parse(sessionStorage.getItem(KEY) || '[]'); } catch (e) { msgs = []; }
  let pending = null;
  let timer = 0;
  let member = !!(el.getAttribute('member') || '').trim();
  let tab = 'ai';
  const show = () => {
    const ai = tab === 'ai';
    const pane = $('.ai-pane');
    pane.style.display = ai && member ? 'contents' : 'none';
    $('.lock').hidden = !(ai && !member);
    $('.op').hidden = ai;
    $('.new').hidden = !(ai && member);
  };

  const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const fmt = (s) => esc(s)
    .replace(/\*\*(.+?)\*\*/g, '<b>$1</b>')
    .replace(/(https?:\/\/[^\s<]+[^\s<.,)])/g, '<a href="$1" target="_blank" rel="noopener">$1</a>')
    .replace(/(\+998[\d\s]{9,14}\d)/g, (m) => `<a href="tel:${m.replace(/\s/g, '')}">${m}</a>`)
    .replace(/\n/g, '<br>');
  const save = () => { try { sessionStorage.setItem(KEY, JSON.stringify(msgs.slice(-30))); } catch (e) { /* private mode */ } };
  const bubble = (cls, html) => { const d = document.createElement('div'); d.className = 'm ' + cls; d.innerHTML = html; body.appendChild(d); return d; };
  const products = (list) => {
    if (!list || !list.length) return;
    const d = document.createElement('div');
    d.className = 'prods';
    d.innerHTML = list.map((p) => `<a href="${esc(p.url)}">${esc(p.name)}<b>${esc(p.price)}</b></a>`).join('');
    body.appendChild(d);
  };
  const paint = () => {
    body.innerHTML = '';
    bubble('', esc(t.hi));
    msgs.forEach((m) => { bubble(m.role === 'user' ? 'u' : '', fmt(m.content)); products(m.products); });
    if (pending) bubble('typ', esc(t.typing));
    body.scrollTop = body.scrollHeight;
    sendBtn.disabled = !!pending;
  };
  const finish = (reply, list) => {
    clearTimeout(timer);
    pending = null;
    msgs.push({ role: 'assistant', content: reply, products: list || [] });
    save();
    paint();
  };
  const send = () => {
    const text = input.value.trim();
    if (!text || pending || !member) return;
    input.value = '';
    msgs.push({ role: 'user', content: text });
    save();
    pending = 'c' + Date.now();
    paint();
    el.dispatchEvent(new CustomEvent('kl-chat', {
      detail: { id: pending, lang, page: location.pathname, messages: msgs.map((m) => ({ role: m.role, content: m.content })) },
      bubbles: true,
      composed: true,
    }));
    timer = setTimeout(() => { if (pending) finish(t.err); }, 60000);
  };
  const open = (on) => {
    pan.classList.toggle('open', on);
    fab.setAttribute('aria-expanded', String(on));
    if (on) { show(); paint(); if (member && tab === 'ai') setTimeout(() => input.focus(), 150); }
  };
  fab.addEventListener('click', () => open(!pan.classList.contains('open')));
  $('.x').addEventListener('click', () => open(false));
  $('.new').addEventListener('click', () => { msgs = []; pending = null; clearTimeout(timer); save(); paint(); });
  r.querySelectorAll('.tabs button').forEach((b) => b.addEventListener('click', () => {
    tab = b.dataset.tab;
    r.querySelectorAll('.tabs button').forEach((x) => x.classList.toggle('on', x === b));
    show();
  }));
  $('.site').addEventListener('click', () => {
    open(false);
    el.dispatchEvent(new CustomEvent('kl-operator', { bubbles: true, composed: true }));
  });
  // the header's own account button does the same: masterPage.js opens the Wix login / sign-up window
  $('.in').addEventListener('click', () => el.dispatchEvent(new CustomEvent('kl-login', { bubbles: true, composed: true })));
  show();
  $('.form').addEventListener('submit', (e) => { e.preventDefault(); send(); });
  input.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(); } });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && pan.classList.contains('open')) open(false); });

  return {
    host,
    member(v) {
      const now = !!(v || '').trim();
      if (now === member) return;
      member = now;
      if (!member) { msgs = []; pending = null; clearTimeout(timer); save(); }
      show();
      paint();
      if (member && pan.classList.contains('open') && tab === 'ai') setTimeout(() => input.focus(), 150);
    },
    reply(raw) {
      let d;
      try { d = JSON.parse(raw || '{}'); } catch (e) { return; }
      if (!d || !pending || d.id !== pending) return;
      finish(d.reply || t.err, d.products);
    },
  };
}

class KlSection extends HTMLElement {
  static get observedAttributes() { return ['name', 'lang', 'status', 'cart', 'member', 'chat']; }

  connectedCallback() { this.render(); }

  attributeChangedCallback(attr, before, now) {
    if (!this.shadowRoot || before === now) return;
    if (attr === 'status') this.showStatus(now);
    else if (attr === 'cart') this.showCart(now);
    else if (attr === 'member') this.showMember(now);
    else if (attr === 'chat') { if (this.klChat) this.klChat.reply(now); }
    else this.render();
  }

  // header / footer (the "shell"), or null for a page element
  get part() {
    const n = (this.getAttribute('name') || '').trim();
    if (n === 'header' || n === 'footer') return n;
    if (this.closest('#SITE_HEADER, header')) return 'header';
    if (this.closest('#SITE_FOOTER, footer')) return 'footer';
    return null;
  }

  get key() { return this.part ? 'shell' : 'page'; }

  get data() { return REG[this.key]; }

  get language() {
    const a = (this.getAttribute('lang') || '').toLowerCase();
    if (a) return a.startsWith('uz') ? 'uz' : a.startsWith('en') ? 'en' : 'ru';
    return pageLang();
  }

  // name: one part ("hero"), several ("hero,brands"); empty or unknown = the whole page
  get names() {
    const all = Object.keys(this.data.html.ru);
    const asked = (this.getAttribute('name') || '').split(',').map((n) => n.trim()).filter((n) => all.includes(n));
    return asked.length ? asked : all;
  }

  render() {
    const data = this.data;
    this.klPending = !data; // its file hasn't loaded yet: rendered when it does
    if (!data) {
      loadFile(this.key === 'shell' ? 'kl-shell.js' : PAGE_FILES[window.KL_TEST_PATH || plainPath()]); // KL_TEST_PATH: test.html only
      return;
    }
    const lang = this.language;
    const root = this.shadowRoot || this.attachShadow({ mode: 'open' });
    if (this.styled !== this.key) { styles(root, this.key); this.styled = this.key; }
    loadFont();
    if (this.part) {
      this.renderShell(root, lang, this.part);
      // the footer's editor minimum height (704px) left ~270px of empty space under the copyright line
      if (this.part === 'footer') this.fitHost();
      return;
    }
    const names = this.names;
    const known = names.filter((n) => data.html[lang][n]);
    root.querySelectorAll(':scope > :not(style)').forEach((n) => n.remove());
    const wrap = document.createElement('div');
    wrap.className = 'kl-body';
    wrap.lang = lang;
    wrap.innerHTML = known.map((n) => data.html[lang][n]).join('');
    root.appendChild(wrap);
    if (!known.length) return;
    localize(root, lang);
    keepTestSite(root);
    this.links(root);
    this.reveal(root);
    const setup = { finish: this.finish, projects: this.projects, how: this.videos, showrooms: this.showrooms, consult: this.form, radiator: this.radiator, story: this.story };
    known.forEach((n) => { if (setup[n]) setup[n].call(this, root, lang); });
    known.forEach((n) => (data.js[lang][n] || []).forEach((code) => runPageScript(code, root, wrap, n)));
    if (known.includes('page')) wireForms(this, root, lang);
    this.fitHost();
    // arriving with #anchor (e.g. /contact#book): scroll to it once the page has settled
    const id = decodeURIComponent(location.hash.slice(1));
    if (id && /^[\w-]+$/.test(id) && root.getElementById(id)) {
      setTimeout(() => { const t = root.getElementById(id); if (t) t.scrollIntoView({ block: 'start' }); }, 400);
    }
  }

  renderShell(root, lang, part) {
    const html = this.data.html[lang] || this.data.html.ru;
    root.querySelectorAll(':scope > :not(style)').forEach((n) => n.remove());
    const wrap = document.createElement('div');
    wrap.className = 'kl-body';
    wrap.lang = lang;
    wrap.innerHTML = html[part];
    root.appendChild(wrap);
    localize(root, lang);
    keepTestSite(root);
    this.links(root);
    if (part === 'header') this.header(root, lang, html);
    this.markCurrent(root);
  }

  // the link to the page being viewed (and its dropdown) is highlighted
  markCurrent(root) {
    const here = plainPath();
    const same = (a) => {
      try { return (new URL(a.href).pathname.replace(LANG_RE, '') || '/') === here; } catch (e) { return false; }
    };
    root.querySelectorAll('a[href^="/"]').forEach((a) => {
      if (!same(a) || a.closest('.kl-promo') || a.classList.contains('logo') || a.classList.contains('btn')) return;
      a.setAttribute('aria-current', 'page');
      const dd = a.closest('.kl-dd');
      if (dd) dd.classList.add('kl-active');
    });
  }

  header(root, lang, html) {
    const $ = (s) => root.querySelector(s);
    const $$ = (s, r = root) => [...r.querySelectorAll(s)];
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;

    // side menu, its backdrop and the search box: mounted on <body> so no Wix container can clip or shift them
    if (this.portal) this.portal.remove();
    const host = document.createElement('div');
    host.setAttribute('data-kl-shell', '');
    const proot = host.attachShadow({ mode: 'open' });
    styles(proot, 'shell');
    const pwrap = document.createElement('div');
    pwrap.className = 'kl-body';
    pwrap.lang = lang;
    pwrap.innerHTML = html.portal || '';
    proot.appendChild(pwrap);
    localize(proot, lang);
    keepTestSite(proot);
    this.markCurrent(proot);
    document.body.appendChild(host);
    this.portal = host;
    const P = (s) => proot.querySelector(s);

    // promo line: rotating messages, can be closed
    const promo = $('#klPromo');
    if (promo) {
      try { if (localStorage.getItem('kl-promo-x') === '1') promo.classList.add('gone'); } catch (e) { /* private mode */ }
      const msgs = $$('#klPromoRot a');
      let i = 0;
      clearInterval(this.rot);
      if (msgs.length > 1 && !reduce()) {
        this.rot = setInterval(() => {
          if (document.hidden || promo.matches(':hover')) return;
          const prev = msgs[i];
          prev.classList.remove('on');
          prev.classList.add('out');
          setTimeout(() => prev.classList.remove('out'), 600);
          i = (i + 1) % msgs.length;
          msgs[i].classList.add('on');
        }, 4200);
      }
      const x = $('#klPromoX');
      if (x) {
        x.addEventListener('click', () => {
          promo.classList.add('gone');
          try { localStorage.setItem('kl-promo-x', '1'); } catch (e) { /* private mode */ }
        });
      }
    }

    // dropdown menus: hover, keyboard, touch (first tap opens, second follows the link)
    $$('.kl-dd').forEach((dd) => {
      const trigger = dd.firstElementChild;
      const panel = dd.querySelector('.kl-panel');
      $$(':scope > a', panel).forEach((a, k) => a.style.setProperty('--i', k));
      trigger.setAttribute('aria-haspopup', 'true');
      trigger.setAttribute('aria-expanded', 'false');
      const set = (open) => { dd.classList.toggle('open', open); trigger.setAttribute('aria-expanded', String(open)); };
      dd.addEventListener('mouseenter', () => set(true));
      dd.addEventListener('mouseleave', () => set(false));
      dd.addEventListener('focusout', (e) => { if (!dd.contains(e.relatedTarget)) set(false); });
      trigger.addEventListener('click', (e) => {
        if (fine || dd.classList.contains('open')) return;
        e.preventDefault();
        $$('.kl-dd.open').forEach((o) => o !== dd && o.classList.remove('open'));
        set(true);
      });
      dd.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { set(false); trigger.focus(); }
        if (e.key === 'ArrowDown' && root.activeElement === trigger) {
          e.preventDefault();
          set(true);
          const f = panel.querySelector('a');
          if (f) f.focus();
        }
      });
    });
    document.addEventListener('click', (e) => {
      if (!e.composedPath().includes(this)) $$('.kl-dd.open').forEach((d) => d.classList.remove('open'));
    });

    // language switch: kashlux.uz/page (Russian) ⇄ /uz/page (Uzbek) ⇄ /en/page (English)
    const tail = location.search + location.hash;
    const path = plainPath();
    [root, proot].forEach((r) => $$('.kl-lang a[data-lang]', r).forEach((a) => {
      const to = a.dataset.lang;
      const on = to === lang;
      a.classList.toggle('on', on);
      if (on) a.setAttribute('aria-current', 'true');
      const pre = PREFIX[to] || '';
      const params = new URLSearchParams(location.search);
      params.delete('lang');
      if (QUERY_LANG[to]) params.set('lang', QUERY_LANG[to]);
      const qs = params.toString();
      a.href = (pre ? (path === '/' ? pre : pre + path) : path) + (qs ? '?' + qs : '') + location.hash;
    }));

    // side menu (phones, tablets)
    const drawer = P('#drawer');
    const backdrop = P('#klBackdrop');
    const burger = $('#burger');
    let overflow = '';
    const openDrawer = (open) => {
      if (!drawer || drawer.classList.contains('open') === open) return;
      drawer.classList.toggle('open', open);
      if (backdrop) backdrop.classList.toggle('open', open);
      if (burger) burger.setAttribute('aria-expanded', String(open));
      if (open) {
        overflow = document.documentElement.style.overflow;
        document.documentElement.style.overflow = 'hidden';
        setTimeout(() => { const c = P('#close'); if (c) c.focus(); }, 300);
      } else {
        document.documentElement.style.overflow = overflow;
      }
    };
    if (burger) burger.addEventListener('click', () => openDrawer(true));
    const close = P('#close');
    if (close) close.addEventListener('click', () => openDrawer(false));
    if (backdrop) backdrop.addEventListener('click', () => openDrawer(false));
    if (drawer) $$('a', drawer).forEach((a) => a.addEventListener('click', () => openDrawer(false)));

    // search: quick links to the site's pages, or the Wix site search for anything else
    const search = P('#klSearch');
    const input = P('#klSearchInput');
    const res = P('#klSearchRes');
    const t = {
      uz: { pages: 'Sahifalar', find: (q) => `«${q}» böyiça qidiriş`, all: 'Butun sayt böyiça qidiruv' },
      en: { pages: 'Pages', find: (q) => `Search for “${q}”`, all: 'Search the whole site and catalog' },
      ru: { pages: 'Страницы', find: (q) => `Искать «${q}»`, all: 'Поиск по всему сайту и каталогу' },
    }[lang];
    const seen = new Set();
    const pages = [];
    $$('nav a[href^="/"]').forEach((a) => {
      const href = a.getAttribute('href');
      const name = ((a.querySelector('b') || a).textContent || '').replace(/\s+/g, ' ').trim();
      const sub = a.querySelector('small') ? a.querySelector('small').textContent.trim() : '';
      if (!name || seen.has(href + '|' + name)) return;
      seen.add(href + '|' + name);
      pages.push({ href, name, sub });
    });
    const rcParam = new URLSearchParams(location.search).get('rc');
    const searchUrl = (q) => (PREFIX[lang] || '') + '/search?q=' + encodeURIComponent(q) + (rcParam ? '&rc=' + encodeURIComponent(rcParam) : '') + (QUERY_LANG[lang] ? '&lang=' + QUERY_LANG[lang] : '');
    const esc = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
    let sel = 0;
    const mark = () => $$('a', res).forEach((a, k) => a.setAttribute('aria-selected', String(k === sel)));
    const paint = () => {
      const q = input.value.trim();
      const low = q.toLowerCase();
      const hits = (q ? pages.filter((p) => (p.name + ' ' + p.sub).toLowerCase().includes(low)) : pages).slice(0, 8);
      res.innerHTML = (q ? `<a href="${esc(searchUrl(q))}"><span class="ic">⌕</span><span><b>${esc(t.find(q))}</b><small>${esc(t.all)}</small></span></a>` : '') +
        (hits.length ? `<h6>${t.pages}</h6>` + hits.map((p) =>
          `<a href="${esc(p.href)}"><span class="ic">K</span><span><b>${esc(p.name)}</b>${p.sub ? `<small>${esc(p.sub)}</small>` : ''}</span></a>`).join('') : '');
      sel = 0;
      mark();
    };
    let sOverflow = '';
    const openSearch = () => {
      if (!search || !search.hidden) return;
      search.hidden = false;
      sOverflow = document.documentElement.style.overflow;
      document.documentElement.style.overflow = 'hidden';
      requestAnimationFrame(() => search.classList.add('show'));
      input.value = '';
      paint();
      setTimeout(() => input.focus(), 50);
    };
    const closeSearch = () => {
      if (!search || search.hidden) return;
      search.classList.remove('show');
      document.documentElement.style.overflow = sOverflow;
      setTimeout(() => { search.hidden = true; }, 250);
    };
    const sb = $('#klSearchBtn');
    if (sb) sb.addEventListener('click', openSearch);
    if (search) {
      search.addEventListener('click', (e) => { if (e.target === search) closeSearch(); });
      input.addEventListener('input', paint);
      input.addEventListener('keydown', (e) => {
        const items = $$('a', res);
        if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && items.length) {
          e.preventDefault();
          sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
          mark();
        }
        if (e.key === 'Enter') {
          e.preventDefault();
          const q = input.value.trim();
          const a = items[sel];
          if (a) location.href = a.href;
          else if (q) location.href = searchUrl(q);
        }
      });
    }
    if (!this.keys) {
      this.keys = true;
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') { closeSearch(); openDrawer(false); }
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); openSearch(); }
      });
    }
    if (this.hasAttribute('cart')) this.showCart(this.getAttribute('cart'));
    // account button: masterPage.js opens the Wix login / sign-up window or the member's account
    const ab = $('#klAcctBtn');
    if (ab) ab.addEventListener('click', () => this.dispatchEvent(new CustomEvent('kl-login', { bubbles: true, composed: true })));
    this.showMember(this.getAttribute('member'));
    fitLoginTitles();
    if (!inEditorPreview()) this.klChat = chatPanel(this, lang, this.klChat);
  }

  // logged-in member's initial on the account button (set by masterPage.js; empty = logged out)
  showMember(v) {
    const i = this.shadowRoot && this.shadowRoot.querySelector('.kl-acct-i');
    if (!i) return;
    if (this.klChat) this.klChat.member(v);
    const t = (v || '').trim();
    i.textContent = t.slice(0, 1).toUpperCase();
    i.hidden = !t;
  }

  // Page elements and the footer: the editor's minimum height was set for longer content (and differs per language and
  // screen width), which left an empty gap above the footer. Let the element take its content's height,
  // unless other visible Wix elements share its section (they would show through, as in the footer).
  fitHost() {
    if (inEditorPreview()) return;
    const box = this.parentElement;
    const sec = this.closest('section');
    if (!box || !sec) return;
    const others = [...sec.querySelectorAll('[id^="comp-"]')]
      .filter((n) => !n.contains(this) && !this.contains(n) && n.offsetHeight > 0);
    if (others.length) return;
    box.style.setProperty('min-height', '0', 'important');
    this.style.setProperty('min-height', '0', 'important');
    this.style.setProperty('height', 'auto', 'important');
  }

  // cart count from the Wix store (set by masterPage.js)
  showCart(n) {
    const b = this.shadowRoot && this.shadowRoot.querySelector('.kl-cart-n');
    if (!b) return;
    const v = parseInt(n, 10) || 0;
    b.textContent = v > 99 ? '99+' : String(v);
    b.hidden = v <= 0;
  }


  // In-page anchors (#consult…) jump to the matching section, wherever it is on the page.
  links(root) {
    root.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('a[href*="#"]');
      if (!a) return;
      const href = a.getAttribute('href');
      const flat = (p) => p.replace(/\/$/, '');
      if (!href.startsWith('#') && (flat(a.pathname) !== flat(location.pathname) || !a.hash)) return;
      const id = decodeURIComponent(a.hash ? a.hash.slice(1) : href.slice(1));
      if (!id) return;
      const t = findTarget(id);
      if (!t) return;
      e.preventDefault();
      const topic = new URLSearchParams(a.search).get('topic');
      if (topic) document.dispatchEvent(new CustomEvent('kl-topic', { detail: topic }));
      t.scrollIntoView({ behavior: reduce() ? 'auto' : 'smooth', block: 'start' });
    });
  }

  // Fade-in on scroll, without hiding content: whatever is on (or above) the screen when the page draws shows
  // at once, and the rest starts fading in a little before it scrolls into view.
  reveal(root) {
    const els = [...root.querySelectorAll('.rv')];
    if (!('IntersectionObserver' in window) || reduce()) { els.forEach((el) => el.classList.add('in')); return; }
    const fold = window.innerHeight * 1.1;
    const later = els.filter((el) => {
      if (el.getBoundingClientRect().top < fold) { el.style.transition = 'none'; el.classList.add('in'); return false; }
      return true;
    });
    if (!later.length) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0, rootMargin: '0px 0px 20% 0px' });
    later.forEach((el, i) => { el.style.transitionDelay = (i % 3) * 50 + 'ms'; io.observe(el); });
  }

  story(root) {
    const ab = root.querySelector('.kl-ab');
    if (!ab || !('IntersectionObserver' in window)) { if (ab) ab.classList.add('kl-seen'); return; }
    new IntersectionObserver((es, o) => es.forEach((e) => {
      if (e.isIntersecting) { ab.classList.add('kl-seen'); o.disconnect(); }
    }), { threshold: 0.2 }).observe(ab);
  }

  finish(root) {
    const stops = ['s1', 's2', 's3', 's4'].map((id) => root.getElementById(id));
    const v1 = root.getElementById('v1');
    const v2 = root.getElementById('v2');
    root.querySelectorAll('.sw').forEach((b) => b.addEventListener('click', () => {
      root.querySelectorAll('.sw').forEach((x) => x.classList.remove('on'));
      b.classList.add('on');
      const c = b.dataset.c.split(',');
      stops.forEach((s, i) => s && s.setAttribute('stop-color', c[i]));
      if (v1) v1.setAttribute('stop-color', c[1]);
      if (v2) v2.setAttribute('stop-color', c[0]);
      const n = root.getElementById('finishName');
      if (n) n.textContent = b.dataset.name;
    }));
  }

  projects(root) {
    const rail = root.getElementById('rail');
    if (!rail) return;
    const step = () => (rail.querySelector('.proj') ? rail.querySelector('.proj').offsetWidth + 18 : 300);
    const go = (d) => rail.scrollBy({ left: d * step(), behavior: 'smooth' });
    const next = root.getElementById('next');
    const prev = root.getElementById('prev');
    if (next) next.addEventListener('click', () => go(1));
    if (prev) prev.addEventListener('click', () => go(-1));
  }

  videos(root, lang) {
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce();
    root.querySelectorAll('.kl-vid').forEach((card) => {
      if (fine) {
        card.addEventListener('mouseenter', () => {
          let v = card.querySelector('video');
          if (!v) {
            v = document.createElement('video');
            v.muted = true; v.loop = true; v.playsInline = true; v.preload = 'auto';
            v.src = card.dataset.preview;
            card.querySelector('img').after(v);
            v.addEventListener('playing', () => card.classList.add('previewing'));
          }
          v.play().catch(() => {});
        });
        card.addEventListener('mouseleave', () => {
          const v = card.querySelector('video');
          if (v) v.pause();
          card.classList.remove('previewing');
        });
      }
      card.addEventListener('click', () => {
        const v = card.querySelector('video');
        if (v) v.pause();
        videoModal(lang).open(card.dataset.src, card);
      });
    });
  }

  showrooms(root, lang) {
    const list = (this.data.sr || {})[lang];
    if (!list) return;
    const img = root.getElementById('srImg');
    const addr = root.getElementById('srAddr');
    const tel = root.getElementById('srTel');
    const route = root.querySelector('.sr-info .btn, .showrooms a.btn');
    const map = (s) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Kashlux ' + s.a.replace(/<[^>]+>/g, ' '));
    if (route) { route.href = map(list[0]); route.target = '_blank'; route.rel = 'noopener'; }
    root.querySelectorAll('#srList button').forEach((b) => b.addEventListener('click', () => {
      root.querySelectorAll('#srList button').forEach((x) => x.classList.remove('on'));
      b.classList.add('on');
      const s = list[+b.dataset.i];
      if (!s) return;
      addr.textContent = s.a;
      tel.innerHTML = s.t.split('<br>').map((n) => `<a href="tel:${n.replace(/[^\d+]/g, '')}">${n}</a>`).join('<br>');
      if (route) route.href = map(s);
      img.style.opacity = 0;
      setTimeout(() => {
        img.onload = () => { img.style.opacity = 1; };
        img.src = IMG + s.i + '/v1/fill/w_1400,h_1000,al_c,q_80,enc_auto/s.jpg';
      }, 200);
    }));
  }

  form(root, lang) {
    const t = TEXT[lang];
    const form = root.getElementById('form');
    const sent = root.getElementById('sent');
    const tg = root.querySelector('.contact-mini a[href="#"]');
    if (tg) { tg.href = 'https://t.me/kashlux_uz'; tg.target = '_blank'; tg.rel = 'noopener'; }
    if (!form) return;
    sent.setAttribute('role', 'status');
    sent.textContent = ''; // the demo's placeholder note
    const message = root.getElementById('m');
    // a card or menu item asked about something the shop doesn't sell online: tick its topic
    const topic = (key) => {
      const chip = { bath: 'bath', water: 'water', ac: 'ac' }[key] || (t.topic[key] ? 'heat' : '');
      if (!chip) return;
      form.querySelectorAll('.chips input').forEach((i) => { i.checked = i.dataset.topic === chip; });
      if (t.topic[key]) message.value = `${t.about}: ${t.topic[key]}`;
    };
    const q = new URLSearchParams(location.search);
    if (q.get('topic')) topic(q.get('topic'));
    if (q.get('product')) message.value = `${SHOP[lang].q}: ${q.get('product').slice(0, 120)}`;
    document.addEventListener('kl-topic', (e) => topic(e.detail));
    this.leadForm(root, lang, form, sent, 'n', 'p', 'ne', 'pe', () => ({
      topics: [...form.querySelectorAll('.chips input:checked')].map((i) => i.nextElementSibling.textContent.trim()),
      message: message.value.trim(),
    }));
  }

  // room → heat needed → a request with the answer already in it
  radiator(root, lang) {
    const t = TEXT[lang];
    const $ = (id) => root.getElementById(id);
    const calc = $('radCalc');
    if (!calc) return;
    const num = (v) => (lang === 'en' ? v : v.replace('.', ','));
    let line = '';
    const count = () => {
      const area = +$('radArea').value;
      const h = +calc.querySelector('[name=radH]:checked').value;
      const corner = calc.querySelector('[name=radC]:checked').value === '1';
      const watt = area * h * 41 * (corner ? 1.2 : 1);
      const kw = num((Math.ceil(watt / 100) / 10).toFixed(1));
      const n = Math.ceil(watt / 180);
      $('radArea').style.setProperty('--p', ((area - 6) / 54) * 100 + '%');
      $('radAreaV').textContent = `${area} ${t.m2}`;
      $('radKw').textContent = `${kw} ${t.kw}`;
      $('radSec').textContent = n;
      line = t.calc(area, num(String(h)), corner, kw, n);
    };
    calc.addEventListener('input', count);
    count();
    this.leadForm(root, lang, $('radForm'), $('radSent'), 'radN', 'radP', 'radNe', 'radPe', () => ({ topics: [t.rad], message: line }));
  }

  leadForm(root, lang, form, sent, nameId, phoneId, nameNote, phoneNote, extra) {
    const name = root.getElementById(nameId);
    const phone = root.getElementById(phoneId);
    const nn = root.getElementById(nameNote);
    const pn = root.getElementById(phoneNote);
    phoneMask(phone);
    name.addEventListener('input', () => fieldError(name, nn, false));
    phone.addEventListener('input', () => { if (phoneOk(phone.value)) fieldError(phone, pn, false); });
    phone.addEventListener('blur', () => { if (phone.value) fieldError(phone, pn, !phoneOk(phone.value)); });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const badN = fieldError(name, nn, name.value.trim().length < 2);
      const badP = fieldError(phone, pn, !phoneOk(phone.value));
      if (badN || badP) { (badN ? name : phone).focus(); return; }
      if (this.getAttribute('status') === 'sending') return;
      this.sentBox = sent;
      this.sendBtn = form.querySelector('button[type=submit]');
      this.sentForm = form;
      this.setAttribute('status', 'sending');
      sendLead(this, { name: name.value.trim(), phone: phone.value.trim(), lang, form: form.id, ...extra() });
      // no page code answered (not connected yet): don't leave the visitor waiting
      clearTimeout(this.wait);
      this.wait = setTimeout(() => { if (this.getAttribute('status') === 'sending') this.setAttribute('status', 'error'); }, 12000);
    });
  }

  say(text, bad) {
    if (!this.sentBox) return;
    this.sentBox.textContent = text;
    this.sentBox.classList.toggle('err', !!bad);
    this.sentBox.style.display = 'block';
  }

  showStatus(status) {
    const t = TEXT[this.language];
    if (!this.sendBtn) {
      // content pages show their own "thank you": if saving failed after all, say so
      if (status !== 'error') return;
      const n = document.createElement('div');
      n.setAttribute('role', 'alert');
      n.style.cssText = 'position:fixed;left:16px;right:16px;bottom:84px;z-index:99;max-width:460px;margin:auto;padding:16px 18px;border-radius:10px;background:#8E2A1B;color:#fff;font-weight:600;box-shadow:0 14px 40px rgba(33,30,54,.4)';
      n.textContent = t.error;
      this.shadowRoot.querySelector('.kl-body').appendChild(n);
      setTimeout(() => n.remove(), 12000);
      return;
    }
    this.sendBtn.disabled = status === 'sending';
    if (status === 'sending') this.say(t.sending);
    else if (status === 'sent') {
      clearTimeout(this.wait);
      this.say(t.sent);
      if (this.sentForm) this.sentForm.reset();
    } else if (status === 'error') {
      clearTimeout(this.wait);
      this.say(t.error, true);
    }
  }
}

loadFont(); // start the font download while the page is still drawing
storeTexts();
if (!customElements.get('kl-section')) customElements.define('kl-section', KlSection);
// The Wix editor and Preview sometimes keep the default tag name of a new custom element; answer to it too,
// so the section also shows there. (Only on pages that load this file.)
if (!customElements.get('wix-default-custom-element')) {
  customElements.define('wix-default-custom-element', class extends KlSection {});
}

// elements whose file loaded after the tag was defined (by another Kashlux file): draw them now
document.querySelectorAll('kl-section, wix-default-custom-element').forEach((el) => {
  if (el.klPending && typeof el.render === 'function') el.render();
});
})();
