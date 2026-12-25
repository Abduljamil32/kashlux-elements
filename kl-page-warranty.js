(function () {
// <kl-section> — Kashlux redesign (kl-page-warranty.js) for the Wix editor. GENERATED FILE: don't edit it in Wix.
// Source: design/build/wix/kl-section.template.js + design/build/wix_sections.py (run after build.py).
//
// Editor: Add → Embed Code → Custom Element
//   Source: Velo file → public/custom-elements/kl-page-warranty.js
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
REG['page'] = {"css":":host{--navy:#211E36;--navy-2:#2B2745;--orange:#E08F45;--orange-deep:#C9752C;--white:#FFFFFF;--grey:#DFDFDE;--grey-2:#ECECEB;--ink:#211E36;--muted:#6E6B7B;--line:rgba(33,30,54,.12);--head:\"Manrope\",system-ui,sans-serif;--body:\"Manrope\",system-ui,sans-serif;--gutter:clamp(16px,4vw,56px);--max:1320px;--r:8px;}*{box-sizing:border-box;margin:0;padding:0}:host{scroll-behavior:smooth}.kl-body{background:var(--grey-2);color:var(--ink);font-family:var(--body);font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}img{display:block;max-width:100%}a{color:inherit;text-decoration:none}button{font:inherit;cursor:pointer;border:0;background:none;color:inherit}svg{display:block;fill:var(--navy)}.wrap{max-width:var(--max);margin:0 auto;padding:0 var(--gutter)}.eyebrow{display:inline-flex;align-items:center;gap:10px;font-size:12px;letter-spacing:.18em;text-transform:uppercase;font-weight:600;color:var(--orange)}.eyebrow::before{content:\"\";width:22px;height:2px;background:currentColor}h1,h2,h3,h4{font-family:var(--head);font-weight:800;letter-spacing:-.01em;line-height:1.08}.h-section{font-size:clamp(30px,4vw,54px)}.h-section em{font-style:normal;color:var(--orange)}.lead{font-size:clamp(16px,1.2vw,18px);color:var(--muted);max-width:52ch}.btn{display:inline-flex;align-items:center;gap:12px;padding:16px 24px;font-size:14px;font-weight:600;border-radius:var(--r);transition:.25s;white-space:nowrap}.btn-orange{background:var(--orange);color:var(--navy)}.btn-orange:hover{background:var(--orange-deep)}.btn-line{border:1.5px solid currentColor}.btn-line:hover{background:var(--white);color:var(--navy);border-color:var(--white)}.arrow{width:18px;height:18px;transition:transform .25s}.btn:hover .arrow{transform:translate(3px,-3px)}.pat-fill{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='80' viewBox='0 0 1 2'%3E%3Cg%3E%3Cpath d='M0 .5L.5 0H1L.5 .5V1H0Z' fill='%23211E36'/%3E%3Cpath d='M1 .5L1.5 0H2L1.5 .5V1H1Z' fill='%23211E36' transform='translate(-1 0)'/%3E%3Cpath d='M0 1.5L.5 1H1L.5 1.5V2H0Z' fill='%23E08F45'/%3E%3C/g%3E%3C/svg%3E\");background-size:40px 80px}.pat-line{background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='120' height='120' viewBox='0 0 2 2'%3E%3Cpath d='M0 1L1 0H2L1 1V2H0Z' fill='none' stroke='%23E08F45' stroke-width='.018'/%3E%3C/svg%3E\");background-size:120px 120px}header{position:fixed;inset:0 0 auto;z-index:50;background:rgba(255,255,255,.96);backdrop-filter:blur(12px);transition:box-shadow .3s}header.solid{box-shadow:0 1px 0 var(--line)}.nav{display:flex;align-items:center;justify-content:space-between;height:80px;gap:24px}.logo svg{height:20px;width:auto}.menu{display:flex;gap:30px;font-size:14px;font-weight:500}.menu a{position:relative;padding:6px 0}.menu a::after{content:\"\";position:absolute;left:0;bottom:0;height:2px;width:0;background:var(--orange);transition:width .25s}.menu a:hover::after{width:100%}.nav-right{display:flex;align-items:center;gap:16px;font-size:13px}.lang{display:flex;background:var(--grey-2);border-radius:var(--r);padding:3px}.lang button{padding:5px 10px;border-radius:6px;font-size:12px;font-weight:600;color:var(--muted)}.lang button.on{background:var(--navy);color:var(--white)}.phone{font-weight:600;white-space:nowrap}.burger{display:none;width:44px;height:44px;border-radius:var(--r);background:var(--navy);color:#fff;place-items:center}.burger i{display:block;width:16px;height:2px;background:currentColor;box-shadow:0 5px 0 currentColor,0 -5px 0 currentColor}.hero{padding:80px 0 0;background:var(--white)}.hero-grid{display:grid;grid-template-columns:1.05fr 1fr;min-height:calc(100svh - 80px)}.hero-panel{position:relative;background:var(--navy);color:var(--white);padding:clamp(40px,6vw,88px) clamp(24px,5vw,72px);display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}.hero-panel .pat-line{position:absolute;right:-40px;top:-20px;width:360px;height:260px;opacity:.9;-webkit-mask-image:linear-gradient(225deg,#000 30%,transparent 80%);mask-image:linear-gradient(225deg,#000 30%,transparent 80%)}.hero h1{font-size:clamp(32px,3.9vw,58px);position:relative;margin-top:28px}.hero h1 span{color:var(--orange);display:block}.hero .sub{font-family:var(--body);font-weight:700;font-size:clamp(18px,1.6vw,22px);margin-top:22px;opacity:.9}.hero p.desc{max-width:46ch;opacity:.7;margin-top:14px}.hero-ctas{display:flex;gap:12px;flex-wrap:wrap;margin-top:34px}.stats{display:grid;grid-template-columns:repeat(3,1fr);gap:20px;margin-top:56px;padding-top:26px;border-top:1px solid rgba(255,255,255,.15)}.stats b{display:block;font-family:var(--head);font-weight:800;font-size:clamp(28px,3vw,44px);line-height:1;color:var(--orange)}.stats span{font-size:13px;opacity:.7;display:block;margin-top:8px}.hero-media{position:relative;overflow:hidden;background:var(--grey)}.hero-media img{width:100%;height:100%;object-fit:cover}.hero-media .chip{position:absolute;left:24px;bottom:24px;background:var(--white);border-radius:var(--r);padding:14px 18px;display:flex;gap:14px;align-items:center;font-size:13px;box-shadow:0 10px 30px rgba(33,30,54,.18)}.hero-media .chip b{font-family:var(--head);font-size:15px;display:block}.hero-media .chip svg{width:38px;height:38px}.brands{background:var(--orange);color:var(--navy);overflow:hidden;padding:18px 0}.track{display:flex;gap:56px;width:max-content;animation:marquee 34s linear infinite;align-items:center}.track span{font-family:var(--head);font-weight:800;font-size:22px;white-space:nowrap;text-transform:uppercase}.track svg{width:18px;height:18px}@keyframes marquee{to{transform:translateX(-50%)}}section{padding:clamp(72px,10vw,130px) 0}.sec-head{display:flex;justify-content:space-between;align-items:end;gap:40px;margin-bottom:clamp(36px,5vw,64px);flex-wrap:wrap}.sec-head .eyebrow{margin-bottom:18px}.catalog{background:var(--grey-2)}.bento{display:grid;grid-template-columns:repeat(4,1fr);grid-auto-rows:250px;gap:14px}.cat{position:relative;background:var(--white);border-radius:var(--r);overflow:hidden;padding:26px;display:flex;flex-direction:column;justify-content:space-between;transition:transform .3s,box-shadow .3s}.cat:hover{transform:translateY(-4px);box-shadow:0 18px 40px rgba(33,30,54,.12)}.cat .ico{width:46px;height:46px;color:var(--orange)}.cat h3{font-size:20px;position:relative;z-index:2}.cat p{font-size:13px;color:var(--muted);margin-top:6px;position:relative;z-index:2;max-width:28ch}.cat .go{position:absolute;top:22px;right:22px;width:38px;height:38px;border-radius:var(--r);background:var(--grey-2);display:grid;place-items:center;transition:.25s;z-index:3}.cat:hover .go{background:var(--orange);color:#fff}.cat .go svg{width:16px;height:16px}.cat img.prod{position:absolute;right:-4%;bottom:-4%;width:48%;max-height:80%;object-fit:contain;transition:transform .5s}.cat:hover img.prod{transform:scale(1.05)}.cat.big{grid-column:span 2;grid-row:span 2;background:var(--navy);color:var(--white)}.cat.big h3{font-size:clamp(28px,3vw,40px)}.cat.big p{color:rgba(255,255,255,.65);font-size:15px;max-width:36ch}.cat.big .go{background:rgba(255,255,255,.1)}.cat.big .bigimg{position:absolute;inset:0;background:url(https://static.wixstatic.com/media/a8ce0d_cc5054ebce66467a995f85ecab68b9af~mv2.jpg/v1/fill/w_1200,h_1100,al_c,q_80,enc_auto/c.jpg) center/cover;opacity:.35;transition:opacity .4s,transform .8s}.cat.big:hover .bigimg{opacity:.5;transform:scale(1.04)}.cat.big::after{content:\"\";position:absolute;inset:0;background:linear-gradient(180deg,rgba(33,30,54,.2),rgba(33,30,54,.9))}.cat.big>*{position:relative;z-index:2}.cat.big>.go{position:absolute}.cat.big .bigimg{z-index:0}.cat.big .tagrow{display:flex;gap:8px;flex-wrap:wrap;margin-top:18px}.cat.big .tagrow span{font-size:12px;padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.12)}.cat.wide{grid-column:span 2}.finish{background:var(--white)}.finish-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(40px,6vw,96px);align-items:center}.finish-stage{aspect-ratio:1/1;background:var(--grey-2);border-radius:var(--r);position:relative;display:grid;place-items:center;overflow:hidden}.finish-stage .pat-line{position:absolute;inset:auto -60px -60px auto;width:300px;height:300px;opacity:.5}.finish-stage svg.tap{width:68%;height:auto;position:relative}.finish-stage .tag{position:absolute;left:24px;top:22px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}.finish-stage .tag b{display:block;font-family:var(--head);font-size:20px;letter-spacing:0;text-transform:none;color:var(--navy);margin-top:4px}.swatches{display:flex;gap:10px;margin:30px 0 36px;flex-wrap:wrap}.sw{display:flex;align-items:center;gap:10px;padding:8px 16px 8px 8px;border:1.5px solid var(--line);border-radius:var(--r);font-size:14px;font-weight:600;transition:.2s}.sw i{width:28px;height:28px;border-radius:6px;box-shadow:inset 0 0 0 1px rgba(0,0,0,.1)}.sw.on{border-color:var(--orange);background:#FDF4EC}.specs{display:grid;grid-template-columns:1fr 1fr;gap:12px}.specs div{padding:16px 18px;background:var(--grey-2);border-radius:var(--r)}.specs dt{font-size:12px;color:var(--muted)}.specs dd{font-family:var(--head);font-weight:700;font-size:17px;margin-top:2px}.projects{background:var(--navy);color:var(--white)}.projects .lead{color:rgba(255,255,255,.65)}.proj-ctrl{display:flex;gap:10px}.proj-ctrl button{width:52px;height:52px;border-radius:var(--r);background:rgba(255,255,255,.08);display:grid;place-items:center;transition:.25s;font-size:18px}.proj-ctrl button:hover{background:var(--orange)}.rail{display:grid;grid-auto-flow:column;grid-auto-columns:min(78vw,440px);gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;padding:0 var(--gutter) 6px;scrollbar-width:none;margin-left:max(0px,calc((100vw - var(--max))/2))}.rail::-webkit-scrollbar{display:none}.proj{scroll-snap-align:start;background:var(--navy-2);border-radius:var(--r);overflow:hidden}.proj figure{aspect-ratio:4/4.4;overflow:hidden;position:relative}.proj img{width:100%;height:100%;object-fit:cover;transition:transform .8s}.proj:hover img{transform:scale(1.05)}.proj .star{position:absolute;top:16px;left:16px;font-size:12px;font-weight:600;background:var(--orange);padding:6px 12px;border-radius:6px}.proj .meta{padding:20px 22px 24px;display:flex;justify-content:space-between;align-items:end;gap:12px}.proj h3{font-size:22px}.proj p{font-size:14px;color:rgba(255,255,255,.55);margin-top:4px}.proj .meta svg{width:22px;height:22px;color:var(--orange);flex:none}.services{background:var(--grey-2)}.svc{display:grid;grid-template-columns:repeat(4,1fr);gap:14px}.svc article{background:var(--white);border-radius:var(--r);padding:30px 26px 32px;display:flex;flex-direction:column;transition:.3s}.svc article:hover{background:var(--navy);color:var(--white)}.svc article:hover p{color:rgba(255,255,255,.65)}.svc .ico{width:44px;height:44px;color:var(--orange)}.svc h3{font-size:20px;margin:34px 0 12px}.svc p{font-size:14px;color:var(--muted);flex:1}.svc a{display:inline-flex;gap:8px;align-items:center;margin-top:22px;font-size:14px;font-weight:600;color:var(--orange)}.svc .sub{font-family:var(--head);font-size:10px;letter-spacing:.3em;color:var(--orange);margin-top:6px;font-weight:700}.story{background:var(--orange);color:var(--navy);position:relative;overflow:hidden}.story .pat-line{position:absolute;right:0;top:0;width:52%;height:62%;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160' viewBox='0 0 2 2'%3E%3Cpath d='M0 1L1 0H2L1 1V2H0Z' fill='none' stroke='%23211E36' stroke-width='.012'/%3E%3C/svg%3E\");background-size:160px 160px;-webkit-mask-image:linear-gradient(200deg,#000 20%,transparent 75%);mask-image:linear-gradient(200deg,#000 20%,transparent 75%)}.story-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(40px,6vw,96px);align-items:end;position:relative}.story h2{font-size:clamp(40px,6vw,88px);line-height:1}.story blockquote{font-family:var(--body);font-weight:700;font-size:clamp(20px,2vw,26px);line-height:1.3;margin:28px 0 18px;max-width:30ch}.story p{max-width:50ch;color:rgba(33,30,54,.8)}.timeline{display:grid;gap:10px}.timeline div{display:grid;grid-template-columns:120px 1fr;gap:18px;align-items:center;background:var(--white);border-radius:var(--r);padding:18px 22px}.timeline b{font-family:var(--head);font-size:20px;color:var(--orange)}.timeline span{font-size:15px}.timeline div:last-child{background:var(--navy);color:var(--white)}.showrooms{background:var(--white)}.sr-grid{display:grid;grid-template-columns:360px 1fr;gap:20px}.sr-list{display:grid;gap:10px;align-content:start}.sr-list button{text-align:left;padding:20px 22px;border-radius:var(--r);background:var(--grey-2);transition:.25s;display:flex;justify-content:space-between;align-items:center;gap:12px}.sr-list button:hover{background:var(--grey)}.sr-list button.on{background:var(--navy);color:var(--white)}.sr-list h4{font-size:18px}.sr-list p{font-size:13px;margin-top:2px;opacity:.65}.sr-list svg{width:20px;height:20px;color:var(--orange);flex:none}.sr-card{position:relative;min-height:500px;border-radius:var(--r);overflow:hidden;background:var(--navy)}.sr-card img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:opacity .4s}.sr-info{position:absolute;left:20px;right:20px;bottom:20px;z-index:2;background:var(--white);border-radius:var(--r);padding:24px;display:grid;grid-template-columns:1fr 1fr auto;gap:24px;align-items:center}.sr-info dt{font-size:12px;color:var(--muted);margin-bottom:4px}.sr-info dd{font-size:15px;font-weight:500;line-height:1.5}.consult{background:var(--navy);color:var(--white);position:relative;overflow:hidden}.consult .pat-fill{position:absolute;left:0;bottom:0;width:100%;height:80px;opacity:1}.consult-grid{display:grid;grid-template-columns:1fr 1fr;gap:clamp(40px,6vw,96px);position:relative;padding-bottom:60px}.consult .lead{color:rgba(255,255,255,.65)}form{display:grid;grid-template-columns:1fr 1fr;gap:16px;background:var(--white);color:var(--navy);border-radius:var(--r);padding:clamp(22px,3vw,36px)}.field{display:flex;flex-direction:column;gap:6px}.field.full{grid-column:1/-1}.field>label{font-size:13px;font-weight:600}.field input,.field textarea{font:inherit;font-size:16px;background:var(--grey-2);border:1.5px solid transparent;padding:13px 14px;color:var(--navy);outline:none;border-radius:var(--r)}.field textarea{resize:none;height:96px}.field input:focus,.field textarea:focus{border-color:var(--orange);background:#fff}.chips{display:flex;gap:8px;flex-wrap:wrap}.chips label{font-size:14px;cursor:pointer}.chips input{display:none}.chips span{display:inline-block;padding:9px 14px;border:1.5px solid var(--line);border-radius:var(--r);transition:.2s}.chips input:checked+span{background:var(--orange);color:#fff;border-color:var(--orange)}.form-note{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:16px;flex-wrap:wrap;font-size:12px;color:var(--muted)}.sent{grid-column:1/-1;display:none;padding:14px 16px;background:#FDF4EC;color:var(--orange-deep);font-weight:600;border-radius:var(--r)}.contact-mini{margin-top:40px;display:grid;gap:10px}.contact-mini a{display:flex;justify-content:space-between;align-items:center;background:rgba(255,255,255,.06);border-radius:var(--r);padding:16px 20px;font-family:var(--head);font-weight:700;font-size:18px;transition:.25s}.contact-mini a:hover{background:var(--orange)}.contact-mini small{font-family:var(--body);font-size:12px;opacity:.6;font-weight:500}.system{background:var(--grey)}.sys-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.sys-card{background:var(--white);border-radius:var(--r);padding:26px}.sys-card h4{font-family:var(--body);font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-bottom:18px;font-weight:600}.pal{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.pal div{aspect-ratio:1/1.2;border-radius:6px;padding:8px;display:flex;flex-direction:column;justify-content:flex-end;font-size:10px;font-weight:600;line-height:1.3;box-shadow:inset 0 0 0 1px rgba(0,0,0,.06)}.logos{display:grid;grid-template-columns:1fr 1fr;gap:8px}.logos div{border-radius:6px;display:grid;place-items:center;height:84px;padding:14px}.logos svg{max-height:100%;width:auto;max-width:100%}.sub-logo{display:flex;flex-direction:column;align-items:center;gap:4px}.sub-logo svg{height:16px}.sub-logo span{font-family:var(--head);font-size:8px;letter-spacing:.42em;font-weight:700;color:var(--orange)}footer{background:var(--navy);color:var(--white);padding:80px 0 30px}.foot-top{display:flex;justify-content:space-between;align-items:end;gap:30px;margin-bottom:56px;flex-wrap:wrap}.foot-top .bigword svg{width:min(680px,80vw);height:auto}.foot-top .k svg{width:90px;height:auto}.foot-grid{display:grid;grid-template-columns:2fr 1fr 1fr 1fr;gap:36px;padding-bottom:44px;border-bottom:1px solid rgba(255,255,255,.12)}.foot-grid h5{font-size:12px;letter-spacing:.14em;text-transform:uppercase;color:var(--orange);margin-bottom:16px;font-weight:600}.foot-grid a{display:block;font-size:15px;margin-bottom:9px;opacity:.8}.foot-grid a:hover{opacity:1;color:var(--orange)}.foot-bottom{display:flex;justify-content:space-between;padding-top:24px;font-size:13px;opacity:.5;gap:20px;flex-wrap:wrap}.ribbon{position:fixed;left:16px;bottom:16px;z-index:60;background:var(--orange);color:var(--navy);font-size:12px;font-weight:600;padding:10px 16px;border-radius:var(--r);display:flex;gap:10px;align-items:center;box-shadow:0 10px 30px rgba(33,30,54,.25)}.ribbon a{font-weight:800}.rv{opacity:0;transform:translateY(24px);transition:opacity .8s cubic-bezier(.2,.7,.2,1),transform .8s cubic-bezier(.2,.7,.2,1)}.rv.in{opacity:1;transform:none}.drawer{position:fixed;inset:0;z-index:70;background:var(--navy);color:var(--white);padding:18px var(--gutter);display:flex;flex-direction:column;transform:translateX(100%);transition:transform .45s cubic-bezier(.7,0,.2,1)}.drawer.open{transform:none}.drawer .top{display:flex;justify-content:space-between;align-items:center;height:44px}.drawer .top svg{height:18px;width:auto}.drawer nav{display:flex;flex-direction:column;margin-top:48px}.drawer nav a{font-family:var(--head);font-weight:800;font-size:30px;padding:12px 0;border-bottom:1px solid rgba(255,255,255,.1)}.drawer .burger{display:grid;background:var(--orange)}@media (max-width:1080px){.menu,.phone{display:none}.burger{display:grid}.hero-grid{grid-template-columns:1fr}.hero-media{min-height:340px}.bento{grid-template-columns:repeat(2,1fr)}.svc{grid-template-columns:1fr 1fr}.sr-grid{grid-template-columns:1fr}.sr-list{grid-template-columns:repeat(4,1fr)}.sr-list p{display:none}.sys-grid{grid-template-columns:1fr 1fr}.foot-grid{grid-template-columns:1fr 1fr}}@media (max-width:760px){.nav{height:68px}.hero{padding-top:68px}.lang,.nav-cta{display:none!important}.stats span{font-size:11px}.finish-grid,.story-grid,.consult-grid{grid-template-columns:1fr}.bento{grid-auto-rows:190px;gap:10px}.cat{padding:18px}.cat h3{font-size:16px}.cat p{display:none}.cat .ico{width:36px;height:36px}.cat.big p{display:block}.cat.big .tagrow{display:none}.cat .go{width:32px;height:32px;top:14px;right:14px}.svc{grid-template-columns:1fr}.svc h3{margin-top:22px}.sr-list{display:flex;overflow-x:auto;scrollbar-width:none;margin:0 calc(-1 * var(--gutter));padding:0 var(--gutter)}.sr-list button{flex:0 0 auto;padding:12px 16px}.sr-list svg{display:none}.sr-card{min-height:540px}.sr-info{grid-template-columns:1fr;gap:14px;left:12px;right:12px;bottom:12px}form{grid-template-columns:1fr}.sys-grid{grid-template-columns:1fr}.foot-grid{grid-template-columns:1fr}.proj-ctrl{display:none}.timeline div{grid-template-columns:90px 1fr}.ribbon{left:12px;right:12px;bottom:12px;justify-content:center;font-size:11px}}.heat-art{width:100%;height:100%;min-height:100%;position:absolute;inset:0}.heat-waves path{animation:heatUp 3.2s ease-in-out infinite;opacity:.2}.heat-waves path:nth-child(2n){animation-delay:.7s}.heat-waves path:nth-child(3n){animation-delay:1.4s}@keyframes heatUp{0%{opacity:0;transform:translateY(12px)}45%{opacity:.75}100%{opacity:0;transform:translateY(-14px)}}.heat-snow{animation:heatSnow 9s linear infinite alternate}@keyframes heatSnow{to{transform:translate(8px,16px)}}.rad{background:var(--white);scroll-margin-top:12px}.rad .sec-head{margin-bottom:clamp(24px,3vw,40px)}.rad-card{display:grid;grid-template-columns:1.15fr 1fr;border-radius:14px;overflow:hidden;border:1px solid var(--line)}.rad-card>*{min-width:0}.rad-calc{padding:clamp(22px,3.4vw,48px);display:grid;gap:clamp(24px,2.6vw,36px);align-content:center}.rad-q{border:0;min-width:0}.rad-q legend,.rad-lbl label{font-weight:700;font-size:16px;padding:0}.rad-lbl{display:flex;justify-content:space-between;align-items:baseline;gap:12px}.rad-lbl output{font-family:var(--head);font-weight:800;font-size:28px;line-height:1;font-variant-numeric:tabular-nums}.rad-q input[type=range]{-webkit-appearance:none;appearance:none;width:100%;height:32px;margin:12px 0 0;background:none;cursor:pointer;display:block;--p:22%}.rad-q input[type=range]::-webkit-slider-runnable-track{height:8px;border-radius:4px;background:linear-gradient(90deg,var(--orange) var(--p),var(--grey) var(--p))}.rad-q input[type=range]::-moz-range-track{height:8px;border-radius:4px;background:linear-gradient(90deg,var(--orange) var(--p),var(--grey) var(--p))}.rad-q input[type=range]::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;margin-top:-11px;border-radius:50%;background:var(--navy);border:4px solid #fff;box-shadow:0 2px 10px rgba(33,30,54,.35)}.rad-q input[type=range]::-moz-range-thumb{width:22px;height:22px;border-radius:50%;background:var(--navy);border:4px solid #fff;box-shadow:0 2px 10px rgba(33,30,54,.35)}.rad-q input[type=range]:focus-visible{outline:2px solid var(--orange);outline-offset:4px;border-radius:8px}.rad-ends{display:flex;justify-content:space-between;font-size:13px;color:var(--muted)}.rad-pick{display:flex;flex-wrap:wrap;gap:8px;margin-top:12px}.rad-pick label{cursor:pointer;position:relative}.rad-pick input{position:absolute;opacity:0;inset:0}.rad-pick span{display:block;padding:12px 18px;border-radius:var(--r);background:var(--grey-2);border:2px solid transparent;font-weight:600;font-size:15px;transition:background .2s,border-color .2s}.rad-pick label:hover span{background:var(--grey)}.rad-pick input:checked+span{border-color:var(--orange);background:#FDF4EC}.rad-pick input:focus-visible+span{outline:2px solid var(--navy);outline-offset:2px}.rad .rad-res{background:var(--navy);color:var(--white);padding:clamp(22px,3.4vw,48px);display:grid;grid-template-columns:1fr 1fr;gap:16px;align-content:center;border-radius:0}.rad-res>*{grid-column:1/-1;min-width:0}.rad .rad-res .field{grid-column:span 1}.rad-out{padding-bottom:20px;border-bottom:1px solid rgba(255,255,255,.14);margin-bottom:4px}.rad-out>span{font-size:14px;opacity:.75}.rad-out>b{display:block;font-family:var(--head);font-weight:800;font-size:clamp(44px,5vw,68px);line-height:1.1;color:var(--orange);font-variant-numeric:tabular-nums}.rad-out p{opacity:.9}.rad-res .btn{justify-content:center;min-height:54px}.rad-res .field label{color:inherit}.rad-note{font-size:12px;line-height:1.5;opacity:.65}.fe{font-size:13px;line-height:1.4;color:#B3261E;margin-top:2px}.rad-res .fe{color:#FFB4A9}.fe[hidden]{display:none}.field input[aria-invalid=\"true\"]{border-color:#D14343!important}.cat .ask{display:inline-block;font-size:11px;line-height:1;font-weight:700;color:var(--orange-deep);background:#FDF4EC;border-radius:var(--r);padding:6px 9px;margin-bottom:10px}.cat.heat{background:var(--orange)}.cat.heat .ico{color:var(--navy)}.cat.heat p{color:var(--navy);opacity:.85}.cat.heat .ask{background:rgba(255,255,255,.85);color:var(--navy)}.cat.heat .go{background:var(--white)}@media (max-width:1080px){.hero-grid{min-height:0!important}.hero-media{order:-1;min-height:0!important;height:clamp(210px,30svh,420px)}.hero-media .chip,.hero-media .kl-sticker{display:none!important}.hero-panel{padding-top:28px;padding-bottom:32px}.hero h1{margin-top:14px}.hero .sub{margin-top:12px}.hero-ctas{margin-top:22px}.rad-card{grid-template-columns:1fr}}@media (max-width:760px){.hero p.desc{display:none}.hero-ctas .btn{width:100%;justify-content:center;min-height:52px}.rad .rad-res .field{grid-column:1/-1}.rad-pick span{padding:12px 14px}.cat .ask{margin-bottom:6px;padding:5px 7px}}@media (prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}.rv{opacity:1;transform:none}}@media (max-width:1320px){.nav-right .phone{display:none}}@media (max-width:1200px){.menu{gap:20px}.nav-right .lang{display:none}}main .btn-navy{background:var(--navy);color:var(--white)}.wr-hero{padding:calc(80px + clamp(28px,4vw,48px)) 0 clamp(40px,5vw,64px);background:var(--grey-2)}.wr-crumbs{font-size:13px;color:var(--muted);margin-bottom:18px}.wr-crumbs a:hover{color:var(--orange)}.wr-hero-grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(28px,5vw,72px);align-items:center}.wr-hero h1{font-size:clamp(34px,5vw,72px);line-height:1;max-width:13ch}.wr-hero h1 em{font-style:normal;color:var(--orange)}.wr-hero .lead{margin-top:20px}.wr-ctas{display:flex;gap:12px;flex-wrap:wrap;margin-top:30px}.wr-facts{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;margin-top:40px}.wr-facts div{background:var(--white);border-radius:var(--r);padding:18px}.wr-facts b{display:block;font-family:var(--head);font-weight:800;font-size:clamp(26px,2.8vw,38px);line-height:1;color:var(--orange-deep)}.wr-facts span{display:block;font-size:13px;color:var(--muted);margin-top:8px}.wr-hero-media{position:relative;border-radius:var(--r);overflow:hidden;aspect-ratio:1/1.05;background:var(--navy)}.wr-hero-media img{width:100%;height:100%;object-fit:cover}.wr-hero-media .pat-fill{position:absolute;left:0;right:0;bottom:0;height:80px}.wr-seal{position:absolute;right:22px;top:22px;width:118px;height:118px;border-radius:50%;background:var(--orange);color:var(--navy);display:grid;place-items:center;text-align:center;font-family:var(--head);font-weight:800;font-size:12px;line-height:1.2;box-shadow:0 14px 30px rgba(33,30,54,.3)}.wr-seal svg{width:34px;height:34px;color:var(--navy);margin:0 auto 4px}.wr-seal::before{content:\"\";position:absolute;inset:7px;border-radius:50%;border:1.5px dashed rgba(33,30,54,.45);animation:wr-spin 18s linear infinite}@keyframes wr-spin{to{transform:rotate(360deg)}}.wr-gar{background:var(--white)}.wr-gar-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:14px}.wr-card{background:var(--grey-2);border-radius:var(--r);padding:clamp(24px,3vw,34px);display:flex;flex-direction:column;transition:background .35s var(--ease),color .35s var(--ease)}.wr-card:hover{background:var(--navy);color:var(--white)}.wr-card:hover p{color:rgba(255,255,255,.65)}.wr-card .wr-ico{width:50px;height:50px;color:var(--orange);transition:transform .45s var(--ease)}.wr-card:hover .wr-ico{transform:rotate(-8deg) scale(1.08)}.wr-card small{font-family:var(--head);font-size:10px;letter-spacing:.3em;font-weight:700;color:var(--orange-deep);margin-top:28px}.wr-card:hover small{color:var(--orange)}.wr-card h3{font-size:21px;margin:10px 0}.wr-card p{font-size:15px;color:var(--muted);transition:color .35s}.wr-defect{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:22px;align-items:center;background:var(--orange);color:var(--navy);border-radius:var(--r);padding:22px 26px;margin-top:14px}.wr-defect .wr-ic{width:54px;height:54px;border-radius:50%;background:var(--navy);display:grid;place-items:center}.wr-defect .wr-ic svg{width:26px;height:26px;color:var(--orange)}.wr-defect b{font-family:var(--head);font-size:18px;display:block}.wr-defect p{font-size:14px;color:rgba(33,30,54,.8)}.wr-defect a.wr-tel{font-family:var(--head);font-weight:800;font-size:clamp(18px,2vw,24px);white-space:nowrap}.wr-tabs-sec{background:var(--grey-2)}.wr-tablist{display:inline-flex;gap:6px;background:var(--white);border-radius:var(--r);padding:5px;margin-bottom:22px;max-width:100%;overflow-x:auto;scrollbar-width:none}.wr-tab{padding:12px 18px;border-radius:6px;font-size:14px;font-weight:600;color:var(--muted);white-space:nowrap;transition:background .25s,color .25s}.wr-tab:hover{color:var(--navy)}.wr-tab[aria-selected=\"true\"]{background:var(--navy);color:var(--white)}.wr-panel{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:14px}.wr-panel[hidden]{display:none}.wr-panel.wr-anim>*{animation:wr-in .5s var(--ease) both}.wr-panel.wr-anim>*:nth-child(2){animation-delay:.08s}@keyframes wr-in{from{opacity:0;transform:translateY(14px)}}.wr-pbox{background:var(--white);border-radius:var(--r);padding:clamp(24px,3vw,36px)}.wr-pbox h3{font-size:clamp(22px,2.4vw,30px);margin-bottom:14px}.wr-pbox p{color:var(--muted)}.wr-pbox p+p{margin-top:12px}.wr-terms{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:22px}.wr-terms div{background:var(--grey-2);border-radius:var(--r);padding:16px}.wr-terms b{font-family:var(--head);font-size:30px;line-height:1;display:block}.wr-terms span{font-size:13px;color:var(--muted)}.wr-ul{list-style:none;display:grid;gap:12px}.wr-ul li{display:flex;gap:12px;align-items:flex-start;font-size:15px}.wr-ul li::before{content:\"\";width:22px;height:22px;border-radius:6px;flex:none;margin-top:1px;background:var(--orange) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 12.5l4 4L18 8' fill='none' stroke='%23211E36' stroke-width='3'/%3E%3C/svg%3E\") center/15px no-repeat}.wr-ul.wr-no li::before{background:var(--navy) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M7 7l10 10M17 7L7 17' fill='none' stroke='%23E08F45' stroke-width='3'/%3E%3C/svg%3E\") center/14px no-repeat}.wr-pbox.wr-dark{background:var(--navy);color:var(--white)}.wr-pbox.wr-dark p{color:rgba(255,255,255,.65)}.wr-pbox .btn{margin-top:24px}.wr-chk{background:var(--navy);color:var(--white);position:relative;overflow:hidden}.wr-chk .lead{color:rgba(255,255,255,.65)}.wr-chk .pat-line{position:absolute;right:-60px;top:-40px;width:420px;height:360px;opacity:.6;-webkit-mask-image:linear-gradient(220deg,#000 25%,transparent 80%);mask-image:linear-gradient(220deg,#000 25%,transparent 80%);pointer-events:none}.wr-chk-grid{display:grid;grid-template-columns:minmax(0,.85fr) minmax(0,1.15fr);gap:clamp(30px,5vw,80px);align-items:start;position:relative}.wr-quiz{background:var(--navy-2);border-radius:var(--r);padding:clamp(22px,3vw,36px);min-height:340px;display:flex;flex-direction:column}.wr-dots{display:flex;gap:6px;margin-bottom:26px}.wr-dots i{flex:1;height:4px;border-radius:2px;background:rgba(255,255,255,.15);transition:background .4s}.wr-dots i.on{background:var(--orange)}.wr-q{flex:1;animation:wr-in .45s var(--ease) both}.wr-q small{font-family:var(--head);font-size:11px;letter-spacing:.24em;color:var(--orange);font-weight:700}.wr-q h3{font-size:clamp(20px,2.2vw,28px);margin:12px 0 10px;line-height:1.2}.wr-q p{color:rgba(255,255,255,.6);font-size:14px}.wr-ans{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:28px}.wr-ans button{padding:18px;border-radius:var(--r);background:rgba(255,255,255,.08);font-weight:700;font-size:16px;border:2px solid transparent;transition:background .25s,border-color .25s,transform .25s var(--ease)}.wr-ans button:hover{border-color:var(--orange);background:rgba(224,143,69,.15);transform:translateY(-2px)}.wr-res{flex:1;animation:wr-in .45s var(--ease) both}.wr-res .wr-verdict{display:inline-flex;align-items:center;gap:10px;font-family:var(--head);font-weight:800;font-size:clamp(22px,2.6vw,32px)}.wr-res .wr-verdict i{width:44px;height:44px;border-radius:50%;display:grid;place-items:center;flex:none}.wr-res .wr-verdict svg{width:24px;height:24px}.wr-res.ok .wr-verdict i{background:var(--orange);color:var(--navy)}.wr-res.no .wr-verdict i{background:rgba(255,255,255,.12);color:var(--orange)}.wr-res p{color:rgba(255,255,255,.7);margin-top:14px;max-width:52ch}.wr-res .wr-acts{display:flex;gap:10px;flex-wrap:wrap;margin-top:24px}.wr-res .btn-line{color:var(--white)}.wr-quiz-foot{display:flex;justify-content:space-between;margin-top:22px;font-size:13px}.wr-quiz-foot button{color:rgba(255,255,255,.6);font-weight:600;transition:color .2s}.wr-quiz-foot button:hover{color:var(--orange)}.wr-quiz-foot button[disabled]{visibility:hidden}.wr-req{background:var(--white)}.wr-req-grid{display:grid;grid-template-columns:minmax(0,.8fr) minmax(0,1.2fr);gap:clamp(30px,5vw,80px)}.wr-steps-nav{list-style:none;display:grid;gap:10px;margin-top:30px}.wr-steps-nav li{display:flex;gap:14px;align-items:center;padding:14px 16px;border-radius:var(--r);background:var(--grey-2);font-weight:600;font-size:15px;transition:background .3s,color .3s}.wr-steps-nav li span{width:32px;height:32px;border-radius:6px;display:grid;place-items:center;background:var(--white);font-family:var(--head);font-size:13px;flex:none;transition:background .3s}.wr-steps-nav li.on{background:var(--navy);color:var(--white)}.wr-steps-nav li.on span{background:var(--orange);color:var(--navy)}.wr-steps-nav li.done span{background:var(--orange)}form.wr-form{display:block;background:var(--grey-2);color:var(--navy);border-radius:var(--r);padding:clamp(22px,3vw,36px);min-width:0}.wr-prog{height:4px;background:var(--white);border-radius:2px;overflow:hidden;margin-bottom:26px}.wr-prog i{display:block;height:100%;width:33.3%;background:var(--orange);transition:width .5s var(--ease)}.wr-fs{border:0;display:grid;grid-template-columns:1fr 1fr;gap:16px}.wr-fs[hidden]{display:none}.wr-fs.wr-anim{animation:wr-in .45s var(--ease) both}.wr-fs legend{font-family:var(--head);font-weight:800;font-size:clamp(20px,2vw,24px);margin-bottom:18px}.wr-f{display:flex;flex-direction:column;gap:6px;min-width:0}.wr-f.full{grid-column:1/-1}.wr-f>label,.wr-f>.wr-l{font-size:13px;font-weight:600}.wr-f input,.wr-f select,.wr-f textarea{font:inherit;font-size:16px;background:var(--white);border:1.5px solid transparent;padding:13px 14px;color:var(--navy);border-radius:var(--r);width:100%;min-width:0;transition:border-color .2s,box-shadow .2s}.wr-f select{appearance:none;-webkit-appearance:none;background:var(--white) url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 9l6 6 6-6' fill='none' stroke='%23C9752C' stroke-width='2.5'/%3E%3C/svg%3E\") right 14px center/18px no-repeat;padding-right:42px;cursor:pointer}.wr-f textarea{resize:none;height:96px}.wr-f input:focus,.wr-f select:focus,.wr-f textarea:focus{border-color:var(--orange);outline:none;box-shadow:0 0 0 4px rgba(224,143,69,.18)}.wr-f.err input,.wr-f.err select{border-color:#C0392B}.wr-f .wr-e{display:none;font-size:12px;color:#B03A2E;font-weight:600}.wr-f.err .wr-e{display:block}.wr-seg{display:flex;gap:8px;flex-wrap:wrap}.wr-seg label{position:relative;cursor:pointer}.wr-seg input{position:absolute;inset:0;width:100%;height:100%;margin:0;opacity:0;pointer-events:none}.wr-seg span{display:inline-block;padding:11px 16px;border-radius:var(--r);background:var(--white);border:1.5px solid transparent;font-size:14px;font-weight:600;transition:.2s}.wr-seg input:checked+span{border-color:var(--orange);background:#FDF4EC}.wr-seg input:focus-visible+span{outline:2px solid var(--orange);outline-offset:2px}.wr-drop{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;border:2px dashed rgba(33,30,54,.22);border-radius:var(--r);padding:24px;text-align:center;background:var(--white);cursor:pointer;transition:border-color .2s,background .2s}.wr-drop:hover,.wr-drop.over{border-color:var(--orange);background:#FDF4EC}.wr-drop input{position:absolute;inset:0;opacity:0;cursor:pointer;width:100%}.wr-drop svg{width:34px;height:34px;color:var(--orange)}.wr-drop b{font-size:14px}.wr-drop small{font-size:12px;color:var(--muted)}.wr-drop:focus-within{outline:2px solid var(--orange);outline-offset:2px}.wr-thumbs{display:flex;gap:8px;flex-wrap:wrap}.wr-thumbs img{width:64px;height:64px;object-fit:cover;border-radius:6px;animation:wr-in .35s var(--ease) both}.wr-nav{grid-column:1/-1;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-top:6px}.wr-nav .wr-back{font-weight:600;font-size:14px;color:var(--muted)}.wr-nav .wr-back:hover{color:var(--navy)}.wr-note{font-size:12px;color:var(--muted)}.wr-ok{display:none;text-align:center;padding:clamp(20px,4vw,40px) 0}.wr-ok.show{display:block;animation:wr-in .5s var(--ease) both}.wr-ok .wr-tick{width:84px;height:84px;margin:0 auto 22px;border-radius:50%;background:var(--orange);display:grid;place-items:center}.wr-ok .wr-tick svg{width:44px;height:44px;color:var(--navy);stroke-dasharray:40;stroke-dashoffset:40;animation:wr-draw .6s .25s var(--ease) forwards}@keyframes wr-draw{to{stroke-dashoffset:0}}.wr-ok h3{font-size:clamp(22px,2.4vw,28px)}.wr-ok p{color:var(--muted);margin:10px auto 0;max-width:44ch}.wr-ok .wr-id{display:inline-block;margin-top:16px;font-family:var(--head);font-weight:700;background:var(--white);padding:8px 14px;border-radius:6px}.wr-ok .wr-id small{font-family:var(--body);font-size:11px;font-weight:700;color:var(--orange-deep);margin-left:8px;text-transform:uppercase;letter-spacing:.06em}.wr-cont{background:var(--grey-2)}.wr-cont-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px}.wr-cont-card{background:var(--white);border-radius:var(--r);padding:26px;display:flex;flex-direction:column;gap:6px;min-width:0;transition:transform .3s var(--ease),box-shadow .3s}.wr-cont-card svg{width:40px;height:40px;color:var(--orange);margin-bottom:18px}.wr-cont-card small{font-size:12px;color:var(--muted);text-transform:uppercase;letter-spacing:.12em;font-weight:600}.wr-cont-card b,.wr-cont-card a{font-family:var(--head);font-weight:700;font-size:17px;overflow-wrap:anywhere}.wr-cont-card a:hover{color:var(--orange-deep)}.wr-cta{background:var(--navy);color:var(--white);position:relative;overflow:hidden;padding-bottom:calc(clamp(72px,10vw,130px) + 40px)}.wr-cta .pat-fill{position:absolute;left:0;right:0;bottom:0;height:80px}.wr-cta-in{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:30px;align-items:end;position:relative}.wr-cta h2{font-size:clamp(30px,4.6vw,64px);line-height:1.02;max-width:16ch}.wr-cta h2 em{font-style:normal;color:var(--orange)}.wr-cta p{color:rgba(255,255,255,.65);margin-top:16px;max-width:48ch}.wr-cta .btn-line{color:var(--white)}.wr-cta-btns{display:flex;gap:12px;flex-wrap:wrap}@media (max-width:1080px){.wr-hero-grid,.wr-chk-grid,.wr-req-grid{grid-template-columns:minmax(0,1fr)}.wr-hero-media{aspect-ratio:16/11}.wr-gar-grid{grid-template-columns:minmax(0,1fr) minmax(0,1fr)}.wr-gar-grid>:last-child{grid-column:1/-1}.wr-cont-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.wr-steps-nav{grid-template-columns:repeat(3,minmax(0,1fr))}}@media (max-width:760px){.wr-facts{grid-template-columns:minmax(0,1fr) minmax(0,1fr) minmax(0,1fr);gap:8px}.wr-facts div{padding:14px 12px}.wr-facts span{font-size:11px}.wr-gar-grid,.wr-panel,.wr-cont-grid{grid-template-columns:minmax(0,1fr)}.wr-defect{grid-template-columns:minmax(0,1fr);gap:14px}.wr-fs{grid-template-columns:minmax(0,1fr)}.wr-steps-nav li{flex-direction:column;align-items:flex-start;gap:8px;font-size:13px;padding:12px}.wr-cta-in{grid-template-columns:minmax(0,1fr)}.wr-seal{width:96px;height:96px;font-size:10px;right:14px;top:14px}.wr-seal svg{width:26px;height:26px}.wr-tablist{display:flex}.wr-ans{grid-template-columns:1fr 1fr}}@media (prefers-reduced-motion:reduce){.wr-seal::before{animation:none}}:host{--head:\"Manrope\",system-ui,sans-serif;--body:\"Manrope\",system-ui,sans-serif;--sans:\"Manrope\",system-ui,sans-serif;--ease:cubic-bezier(.2,.7,.2,1);--ease-io:cubic-bezier(.7,0,.2,1);--shadow-lg:0 30px 60px -30px rgba(33,30,54,.45);--shadow-md:0 18px 40px -22px rgba(33,30,54,.4);}:host{scroll-padding-top:100px}::selection{background:var(--orange);color:var(--navy)}:focus-visible{outline:2px solid var(--orange);outline-offset:3px;border-radius:4px}.kl-skip{position:fixed;left:12px;top:-60px;z-index:200;background:var(--navy);color:#fff;padding:10px 16px;border-radius:8px;font-weight:600;transition:top .2s}.kl-skip:focus{top:12px}@view-transition{navigation:auto}::view-transition-old(root){animation:kl-vt-out .32s var(--ease-io) both}::view-transition-new(root){animation:kl-vt-in .6s var(--ease) both}#hdr{view-transition-name:kl-header}::view-transition-group(kl-header){animation-duration:0s}@keyframes kl-vt-out{to{opacity:0;transform:translateY(-14px) scale(.995)}}@keyframes kl-vt-in{from{opacity:0;transform:translateY(22px)}}.kl-curtain{position:fixed;inset:0;z-index:150;pointer-events:none;background:var(--navy);transform:scaleY(0);transform-origin:bottom;background-image:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2 2' width='40' height='40'%3E%3Cpath d='M0 1L1 0H2L1 1V2H0Z' fill='%23E08F45' fill-opacity='.12'/%3E%3C/svg%3E\");background-size:40px}.kl-curtain.cover{transform:scaleY(1);transition:transform .42s var(--ease-io)}.kl-curtain.lift{transform:scaleY(0);transform-origin:top;transition:transform .6s var(--ease-io)}.kl-curtain.instant{transform:scaleY(1);transition:none}.kl-intro{position:fixed;inset:0;z-index:160;background:var(--navy);display:grid;place-items:center;transition:transform .8s var(--ease-io) .05s}.kl-intro.done{transform:translateY(-100%)}.kl-intro .mk{width:84px;height:auto;fill:var(--orange);animation:kl-pop .7s var(--ease) both}.kl-intro .wm{width:200px;height:auto;fill:#fff;margin-top:22px;clip-path:inset(0 100% 0 0);animation:kl-wipe .7s var(--ease) .25s forwards}.kl-intro .bar{position:absolute;left:0;bottom:0;height:3px;background:var(--orange);width:0;animation:kl-bar .9s var(--ease) forwards}@keyframes kl-pop{from{opacity:0;transform:scale(.6) rotate(-12deg)}}@keyframes kl-wipe{to{clip-path:inset(0)}}@keyframes kl-bar{to{width:100%}}.kl-promo{position:relative;z-index:51;background:#F6F4F1;color:var(--navy);font-size:13px;height:34px;overflow:hidden;border-bottom:1px solid rgba(33,30,54,.08)}.kl-promo.gone{display:none}.kl-promo-in{height:100%;display:flex;align-items:center;justify-content:center;gap:16px;position:relative}.kl-promo-rot{position:relative;flex:1;height:100%;max-width:640px}.kl-promo-rot a{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;white-space:nowrap;font-weight:500;color:var(--navy);opacity:0;transform:translateY(100%);transition:opacity .5s var(--ease),transform .6s var(--ease);pointer-events:none}.kl-promo-rot a.on{opacity:1;transform:none;pointer-events:auto}.kl-promo-rot a.out{opacity:0;transform:translateY(-100%)}.kl-promo-rot a:hover{color:var(--orange-deep)}.kl-promo-rot svg{width:16px;height:16px;flex:none;color:var(--orange-deep);fill:none;stroke:currentColor;stroke-width:3}.kl-promo-tel{position:absolute;left:var(--gutter);font-weight:700;font-size:12.5px;color:var(--navy);opacity:.75;transition:opacity .2s}.kl-promo-tel:hover{opacity:1}.kl-promo-x{position:absolute;right:var(--gutter);top:50%;transform:translateY(-50%);width:24px;height:24px;border-radius:50%;color:var(--navy);opacity:.45;font-size:11px;transition:opacity .2s,background .2s}.kl-promo-x:hover{opacity:1;background:rgba(33,30,54,.08)}@media (max-width:900px){.kl-promo-tel{display:none}}@media (max-width:480px){.kl-promo{font-size:12px;height:32px}.kl-promo-rot a{justify-content:flex-start;padding-right:30px}}#hdr{top:var(--kl-bar,0px)}.kl-sticker{position:absolute;right:28px;top:28px;z-index:3;width:132px;height:132px;border-radius:50%;background:var(--orange);color:var(--navy);display:grid;place-items:center;box-shadow:0 20px 40px -18px rgba(0,0,0,.55);transition:transform .5s var(--ease);animation:kl-pop .8s var(--ease) .6s both}.kl-sticker:hover{transform:scale(1.07) rotate(-6deg)}.kl-sticker svg{position:absolute;inset:6px;width:calc(100% - 12px);height:calc(100% - 12px);animation:kl-spin 16s linear infinite}.kl-sticker text{font:700 10.5px var(--body);letter-spacing:.18em;fill:var(--navy);text-transform:uppercase}.kl-sticker b{font-family:var(--head);font-weight:800;font-size:28px;line-height:1;text-align:center}.kl-sticker b small{display:block;font-family:var(--body);font-size:10px;font-weight:700;letter-spacing:.12em;margin-top:4px}@keyframes kl-spin{to{transform:rotate(360deg)}}@media (max-width:760px){.kl-sticker{width:100px;height:100px;right:16px;top:16px}.kl-sticker b{font-size:21px}.kl-sticker text{font-size:9.5px}}.kl-cat-badge{position:absolute;left:22px;top:22px;z-index:3;background:var(--orange);color:var(--navy);font-size:12px;font-weight:800;padding:5px 10px;border-radius:999px;box-shadow:0 8px 18px -10px rgba(0,0,0,.5);animation:kl-pop .6s var(--ease) both}.cat .kl-cat-badge+svg.ico{margin-top:30px}.cat.big>.kl-cat-badge{position:absolute;width:auto;align-self:flex-start;font-size:13px;padding:7px 14px}.kl-deals{background:var(--white);position:relative;overflow:hidden}.kl-deals .sec-head{align-items:flex-end}.kl-deals-meta{display:flex;align-items:center;gap:16px;flex-wrap:wrap}.kl-count{display:flex;gap:6px;font-variant-numeric:tabular-nums}.kl-count span{background:var(--navy);color:#fff;border-radius:8px;padding:8px 10px;min-width:56px;text-align:center;font-family:var(--head);font-weight:800;font-size:20px;line-height:1}.kl-count span small{display:block;font-family:var(--body);font-weight:500;font-size:10px;opacity:.6;margin-top:4px;letter-spacing:.06em}.kl-deals-rail{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(240px,1fr);gap:14px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:4px 2px 14px}.kl-deals-rail::-webkit-scrollbar{display:none}.kl-deal{scroll-snap-align:start;background:var(--grey-2);border-radius:12px;overflow:hidden;display:flex;flex-direction:column;position:relative;transition:transform .45s var(--ease),box-shadow .45s var(--ease)}.kl-deal:hover{transform:translateY(-6px);box-shadow:var(--shadow-md)}.kl-deal .im{aspect-ratio:1;background:#fff;display:grid;place-items:center;overflow:hidden}.kl-deal .im img{width:84%;height:84%;object-fit:contain;transition:transform 1s var(--ease)}.kl-deal:hover .im img{transform:scale(1.07)}.kl-deal .off{position:absolute;left:12px;top:12px;background:var(--orange);color:var(--navy);font-weight:800;font-size:13px;padding:5px 10px;border-radius:999px}.kl-deal .bd{padding:14px 16px 16px;display:flex;flex-direction:column;gap:6px;flex:1}.kl-deal .br{font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--muted);font-weight:600}.kl-deal h3{font-family:var(--body);font-weight:600;font-size:14px;line-height:1.35;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden}.kl-deal .pr{margin-top:auto;display:flex;align-items:baseline;gap:10px;flex-wrap:wrap}.kl-deal .pr b{font-family:var(--head);font-size:18px}.kl-deal .pr s{font-size:13px;color:var(--muted)}.kl-deals-nav{display:flex;gap:8px}.kl-deals-nav button{width:44px;height:44px;border-radius:var(--r);background:var(--grey-2);display:grid;place-items:center;transition:background .25s}.kl-deals-nav button:hover{background:var(--navy);color:#fff}.kl-deals-note{font-size:12px;color:var(--muted);margin-top:6px}@media (max-width:760px){.kl-deals-rail{grid-auto-columns:72%}.kl-count span{min-width:46px;font-size:17px;padding:7px 8px}.kl-deals-nav{display:none}}.kl-ab{position:relative;overflow:hidden;background:#8E9097;color:#fff;min-height:min(900px,100svh);display:flex;align-items:center;padding:clamp(80px,9vw,120px) 0}.kl-ab-bg{position:absolute;inset:0}.kl-ab-bg img{width:100%;height:100%;object-fit:cover;object-position:70% center;transform:scale(1.06);transition:transform 2.4s var(--ease)}.kl-ab.kl-seen .kl-ab-bg img{transform:none}.kl-ab::before{content:\"\";position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(33,30,54,.82) 0%,rgba(33,30,54,.55) 38%,rgba(33,30,54,0) 64%)}.kl-ab-in{position:relative;z-index:2;width:100%}.kl-ab-in>*{max-width:640px}.kl-ab-q{font-family:var(--head);font-weight:700;font-size:clamp(28px,3.3vw,50px);line-height:1.12;margin:22px 0 26px;letter-spacing:-.01em}.kl-ab-t{font-size:clamp(15px,1.15vw,17px);line-height:1.75;color:rgba(255,255,255,.85);max-width:560px;margin-bottom:34px}.kl-ab .btn-line{color:#fff;border-radius:999px;padding:16px 28px}.kl-ab-line{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:14px;margin-top:48px;max-width:720px!important;padding-top:24px;border-top:1px solid rgba(255,255,255,.22)}.kl-ab-line b{display:block;font-family:var(--head);font-size:22px;color:var(--orange)}.kl-ab-line span{display:block;font-size:12.5px;line-height:1.45;color:rgba(255,255,255,.75);margin-top:4px}.kl-ab-sign{font-size:12px;color:rgba(255,255,255,.6);margin-top:22px}@media (max-width:760px){.kl-ab{align-items:flex-start;min-height:0;padding:72px 0 360px}.kl-ab::before{background:linear-gradient(180deg,rgba(33,30,54,.85) 0%,rgba(33,30,54,.6) 52%,rgba(33,30,54,0) 78%)}.kl-ab-bg img{object-position:center bottom}.kl-ab-line{grid-template-columns:1fr 1fr}}.kl-how{background:#F6EEE4;position:relative;overflow:hidden}.kl-how::before{content:\"\";position:absolute;inset:0;opacity:.55;pointer-events:none;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2 2' width='220' height='220'%3E%3Cpath d='M0 1L1 0H2L1 1V2H0Z' fill='none' stroke='%23E08F45' stroke-opacity='.35' stroke-width='.008'/%3E%3C/svg%3E\");background-size:220px}.kl-how .wrap{position:relative}.kl-how-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(14px,2vw,28px)}.kl-vid{position:relative;display:block;aspect-ratio:9/14;border-radius:14px;overflow:hidden;background:var(--navy);cursor:pointer;padding:0;text-align:left;box-shadow:0 30px 60px -40px rgba(33,30,54,.6);transition:transform .6s var(--ease),box-shadow .6s var(--ease)}.kl-vid:hover{transform:translateY(-8px);box-shadow:0 40px 70px -36px rgba(33,30,54,.7)}.kl-vid img,.kl-vid video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transition:transform 1.2s var(--ease),opacity .5s}.kl-vid:hover img{transform:scale(1.05)}.kl-vid video{opacity:0;pointer-events:none}.kl-vid.previewing video{opacity:1}.kl-vid::after{content:\"\";position:absolute;inset:auto 0 0;height:45%;background:linear-gradient(180deg,transparent,rgba(33,30,54,.85))}.kl-play{position:absolute;left:50%;top:50%;z-index:2;width:76px;height:76px;margin:-38px 0 0 -38px;border-radius:50%;background:#fff;display:grid;place-items:center;box-shadow:0 12px 30px -10px rgba(0,0,0,.45);transition:transform .45s var(--ease),background .3s}.kl-play::before{content:\"\";margin-left:5px;border-left:18px solid var(--navy);border-top:11px solid transparent;border-bottom:11px solid transparent;transition:border-color .3s}.kl-play::after{content:\"\";position:absolute;inset:-10px;border-radius:50%;border:2px solid rgba(255,255,255,.6);animation:kl-ring 2.4s var(--ease) infinite}@keyframes kl-ring{0%{transform:scale(.85);opacity:1}100%{transform:scale(1.35);opacity:0}}.kl-vid:hover .kl-play{transform:scale(1.1);background:var(--orange)}.kl-vid-cap{position:absolute;left:22px;right:22px;bottom:22px;z-index:2;color:#fff;font-weight:600;font-size:15px;line-height:1.35}.kl-vid-cap small{display:block;font-family:var(--head);font-size:12px;color:var(--orange);letter-spacing:.1em;margin-bottom:6px}@media (max-width:900px){.kl-how-grid{grid-auto-flow:column;grid-template-columns:none;grid-auto-columns:72%;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding-bottom:6px}.kl-how-grid::-webkit-scrollbar{display:none}.kl-vid{scroll-snap-align:start}.kl-play{width:62px;height:62px;margin:-31px 0 0 -31px}}.kl-vmodal{position:fixed;inset:0;z-index:130;background:rgba(20,18,34,.82);backdrop-filter:blur(8px);display:grid;place-items:center;padding:20px;opacity:0;transition:opacity .3s}.kl-vmodal[hidden]{display:none}.kl-vmodal.show{opacity:1}.kl-vmodal-box{position:relative;height:min(86vh,900px);aspect-ratio:9/16;max-width:100%;border-radius:16px;overflow:hidden;background:#000;transform:scale(.94);transition:transform .45s var(--ease)}.kl-vmodal.show .kl-vmodal-box{transform:none}.kl-vmodal video{width:100%;height:100%;object-fit:cover;display:block}.kl-vmodal-x{position:absolute;right:12px;top:12px;width:40px;height:40px;border-radius:50%;background:rgba(255,255,255,.9);color:var(--navy);font-size:15px;font-weight:700}.kl-chat{position:fixed;right:20px;bottom:20px;z-index:90;font-size:14px;transform:translateY(calc(-1 * var(--kl-lift,0px)));transition:transform .35s var(--ease),opacity .25s,visibility .25s}:host.kl-chat-hide .kl-chat,:host.kl-chat-hide .kl-top{opacity:0!important;visibility:hidden!important;pointer-events:none!important}.kl-chat-btn{display:flex;align-items:center;gap:10px;background:var(--navy);color:#fff;border-radius:999px;padding:8px 18px 8px 8px;box-shadow:0 18px 40px -16px rgba(33,30,54,.7);transition:transform .35s var(--ease),background .3s;animation:kl-pop .7s var(--ease) 1.4s both}.kl-chat-btn:hover{transform:translateY(-3px);background:var(--navy-2)}.kl-chat-btn .av{position:relative;width:40px;height:40px;border-radius:50%;background:var(--orange);display:grid;place-items:center;flex:none}.kl-chat-btn .av svg{width:20px;height:20px;fill:none;stroke:var(--navy);stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.kl-chat-btn .av::after{content:\"\";position:absolute;right:0;top:0;width:11px;height:11px;border-radius:50%;background:#2E9E5B;border:2px solid var(--navy)}.kl-chat-btn b{font-weight:600}.kl-chat.open .kl-chat-btn{opacity:0;pointer-events:none;transform:scale(.8)}.kl-chat-panel{position:absolute;right:0;bottom:0;width:min(370px,calc(100vw - 32px));background:#fff;border-radius:18px;overflow:hidden;box-shadow:var(--shadow-lg),0 0 0 1px var(--line);transform-origin:bottom right;transform:scale(.6) translateY(20px);opacity:0;visibility:hidden;transition:transform .45s var(--ease),opacity .25s,visibility 0s .45s;display:flex;flex-direction:column;max-height:min(600px,calc(100svh - 120px))}.kl-chat.open .kl-chat-panel{transform:none;opacity:1;visibility:visible;transition:transform .45s var(--ease),opacity .25s}.kl-chat-head{background:var(--navy);color:#fff;padding:18px 18px 16px;display:flex;gap:12px;align-items:center;position:relative}.kl-chat-head .av{width:42px;height:42px;border-radius:50%;background:var(--orange);display:grid;place-items:center;flex:none}.kl-chat-head .av svg{width:22px;height:22px;fill:var(--navy)}.kl-chat-head b{display:block;font-size:15px}.kl-chat-head small{display:flex;align-items:center;gap:6px;font-size:12px;opacity:.75}.kl-chat-head small::before{content:\"\";width:7px;height:7px;border-radius:50%;background:#2E9E5B}.kl-chat-x{position:absolute;right:12px;top:12px;width:32px;height:32px;border-radius:50%;color:#fff;opacity:.7}.kl-chat-x:hover{opacity:1;background:rgba(255,255,255,.1)}.kl-chat-body{padding:16px;display:flex;flex-direction:column;gap:10px;overflow-y:auto;background:var(--grey-2);flex:1;min-height:200px}.kl-msg{max-width:86%;padding:10px 14px;border-radius:14px;line-height:1.45;animation:kl-up .35s var(--ease) both}.kl-msg.in{background:#fff;border-bottom-left-radius:4px;align-self:flex-start}.kl-msg.out{background:var(--navy);color:#fff;border-bottom-right-radius:4px;align-self:flex-end}.kl-msg small{display:block;font-size:11px;opacity:.55;margin-top:4px}.kl-typing{align-self:flex-start;background:#fff;border-radius:14px;padding:12px 14px;display:flex;gap:4px}.kl-typing i{width:6px;height:6px;border-radius:50%;background:var(--muted);animation:kl-dot 1s infinite}.kl-typing i:nth-child(2){animation-delay:.15s}.kl-typing i:nth-child(3){animation-delay:.3s}@keyframes kl-dot{0%,100%{opacity:.3;transform:none}50%{opacity:1;transform:translateY(-3px)}}.kl-quick{display:flex;flex-wrap:wrap;gap:6px;margin-top:2px}.kl-quick button{font-size:13px;font-weight:600;padding:8px 12px;border-radius:999px;background:#fff;border:1.5px solid var(--line);color:var(--navy);transition:border-color .2s,background .2s}.kl-quick button:hover{border-color:var(--orange);background:#FDF4EC}.kl-chat-ch{display:flex;gap:8px;padding:10px 16px 0;background:#fff}.kl-chat-ch a{flex:1;text-align:center;font-size:12px;font-weight:600;padding:8px 6px;border-radius:9px;background:var(--grey-2);transition:background .2s,color .2s}.kl-chat-ch a:hover{background:var(--navy);color:#fff}.kl-chat-form{display:flex;gap:8px;padding:12px 16px 16px;background:#fff}.kl-chat-form input{flex:1;min-width:0;border:1.5px solid var(--line);border-radius:999px;padding:11px 16px;font:inherit;font-size:14px;outline:none;color:var(--navy)}.kl-chat-form input:focus{border-color:var(--orange)}.kl-chat-form button{width:44px;height:44px;border-radius:50%;background:var(--orange);display:grid;place-items:center;flex:none;transition:transform .25s var(--ease)}.kl-chat-form button:hover{transform:scale(1.08)}.kl-chat-form button svg{width:18px;height:18px;fill:none;stroke:var(--navy);stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}.kl-chat-note{font-size:11px;color:var(--muted);text-align:center;padding:0 16px 12px;background:#fff}.kl-top{bottom:calc(92px + var(--kl-lift,0px))!important}@media (max-width:760px){.kl-chat{right:14px;bottom:14px}.kl-chat-btn{padding:6px}.kl-chat-btn b{display:none}.kl-chat-btn .av{width:46px;height:46px}.kl-top{right:18px}}.kl-progress{position:fixed;left:0;right:0;top:0;height:3px;z-index:60;pointer-events:none}.kl-progress i{display:block;height:100%;background:var(--orange);transform-origin:left;transform:scaleX(var(--p,0))}#hdr{transition:transform .45s var(--ease),box-shadow .3s,background .3s}#hdr.kl-hide{transform:translateY(-100%)}#hdr .logo svg{transition:transform .4s var(--ease)}#hdr .logo:hover svg{transform:translateX(3px)}.kl-menu{align-items:center}.kl-dd{position:relative;display:flex;align-items:center}.kl-dd>a{display:inline-flex;align-items:center;gap:6px}.kl-caret{width:7px;height:7px;border-right:1.6px solid currentColor;border-bottom:1.6px solid currentColor;transform:rotate(45deg) translateY(-2px);transition:transform .3s var(--ease);opacity:.6}.kl-dd:hover .kl-caret,.kl-dd.open .kl-caret{transform:rotate(225deg) translate(-2px,-1px)}.kl-panel{position:absolute;top:100%;left:-18px;min-width:290px;padding:10px;background:#fff;border-radius:14px;box-shadow:var(--shadow-lg),0 0 0 1px var(--line);opacity:0;visibility:hidden;transform:translateY(10px) scale(.98);transform-origin:top left;transition:opacity .25s,transform .35s var(--ease),visibility 0s .35s;margin-top:14px}.kl-panel::before{content:\"\";position:absolute;left:0;right:0;top:-16px;height:16px}.kl-dd:hover .kl-panel,.kl-dd:focus-within .kl-panel,.kl-dd.open .kl-panel{opacity:1;visibility:visible;transform:none;transition:opacity .25s,transform .35s var(--ease),visibility 0s}.kl-dd.closing .kl-panel{opacity:0!important;visibility:hidden!important}.menu .kl-panel a{display:block;padding:11px 14px;border-radius:9px;transition:background .2s,transform .25s var(--ease)}.menu .kl-panel a::after{display:none}.menu .kl-panel a:hover{background:var(--grey-2);transform:translateX(4px)}.kl-panel b{display:block;font-size:14px;font-weight:600}.kl-panel small{display:block;font-size:12px;color:var(--muted);font-weight:400;margin-top:2px}.kl-panel a:hover b{color:var(--orange-deep)}.kl-panel>a{opacity:0;transform:translateY(6px)}.kl-dd:hover .kl-panel>a,.kl-dd:focus-within .kl-panel>a,.kl-dd.open .kl-panel>a{opacity:1;transform:none;transition:opacity .3s,transform .4s var(--ease),background .2s;transition-delay:calc(var(--i,0)*35ms)}.kl-mega{display:grid;grid-template-columns:repeat(3,minmax(150px,1fr)) 230px;gap:6px 18px;min-width:860px;padding:22px}.kl-mega h6{font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:var(--orange-deep);margin:0 0 8px 12px}.menu .kl-mega-col a{padding:7px 12px;font-size:14px}.menu a.kl-mega-promo{background:var(--navy);color:#fff;border-radius:12px;padding:22px;display:flex;flex-direction:column;justify-content:space-between;gap:14px;min-height:220px;position:relative;overflow:hidden}.menu a.kl-mega-promo:hover{background:var(--navy-2);transform:none}.kl-mega-promo b{font-family:var(--head);font-size:20px;line-height:1.15;color:#fff!important}.kl-mega-promo .kl-more{font-size:13px;font-weight:600;color:var(--orange);display:inline-flex;gap:8px;align-items:center}.kl-mega-promo .arrow{fill:var(--orange)}.kl-mega-promo::after{content:\"\";position:absolute;right:-40px;bottom:-40px;width:160px;height:160px;opacity:.25;background:url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 2 2' width='32' height='32'%3E%3Cpath d='M0 1L1 0H2L1 1V2H0Z' fill='%23E08F45'/%3E%3C/svg%3E\");background-size:32px;transition:transform .8s var(--ease)}.kl-mega-promo:hover::after{transform:translate(-14px,-14px)}.menu a[aria-current=\"page\"],.kl-dd.kl-active>a{color:var(--orange-deep)}.menu>a[aria-current=\"page\"]::after,.kl-dd.kl-active>a::after{width:100%}.kl-icon-btn{width:44px;height:44px;border-radius:var(--r);background:var(--grey-2);display:grid;place-items:center;transition:background .25s,transform .25s var(--ease);flex:none}.kl-icon-btn svg{width:20px;height:20px;fill:none;stroke:var(--navy);stroke-width:1.8;stroke-linecap:round;transition:stroke .25s}.kl-icon-btn:hover{background:var(--navy);transform:translateY(-2px)}.kl-icon-btn:hover svg{stroke:#fff}.kl-icon-btn[aria-current=\"page\"]{background:var(--orange)}@media (max-width:1460px){.nav-right .lang{display:none}}@media (max-width:1320px){.kl-menu{gap:22px}}@media (max-width:1200px){.kl-menu{gap:16px;font-size:13.5px}.nav-cta{display:none!important}}.drawer{inset:0 0 0 auto!important;width:min(380px,88vw);padding:16px 24px 24px!important;border-radius:18px 0 0 18px;transition:transform .5s var(--ease-io)!important;overflow:hidden}.drawer .top{height:44px}.drawer .top svg{height:16px}.drawer .burger{width:40px;height:40px;font-size:15px}.kl-backdrop{position:fixed;inset:0;z-index:69;background:rgba(33,30,54,.45);backdrop-filter:blur(3px);opacity:0;visibility:hidden;transition:opacity .4s,visibility 0s .4s}:host.kl-drawer-open .kl-backdrop{opacity:1;visibility:visible;transition:opacity .4s}.drawer{overflow-y:auto!important;overscroll-behavior:contain}.kl-drawer-nav{flex:1 0 auto;margin-top:22px!important;padding-bottom:16px}.kl-drawer-foot{flex:none}.drawer .kl-drawer-nav>a,.kl-drawer-nav summary{font-family:var(--body)!important;font-weight:600!important;font-size:17px!important;padding:14px 0!important;border-bottom:1px solid rgba(255,255,255,.1)}.kl-drawer-nav details{border-bottom:1px solid rgba(255,255,255,.1)}.kl-drawer-nav details summary{border-bottom:0}.kl-drawer-nav summary{list-style:none;cursor:pointer;display:flex;justify-content:space-between;align-items:center}.kl-drawer-nav summary::-webkit-details-marker{display:none}.kl-drawer-nav summary::after{content:\"\";width:8px;height:8px;border-right:1.8px solid var(--orange);border-bottom:1.8px solid var(--orange);transform:rotate(45deg) translateY(-3px);transition:transform .3s var(--ease)}.kl-drawer-nav details[open] summary::after{transform:rotate(225deg) translate(-2px,-2px)}.kl-drawer-nav details>div{display:grid;padding:0 0 12px 12px;border-left:2px solid rgba(224,143,69,.35);margin:0 0 12px 2px}.drawer .kl-drawer-nav details>div a{font-family:var(--body);font-weight:500;font-size:15px;padding:7px 0;border:0;opacity:.75;transition:opacity .2s,transform .25s var(--ease)}.drawer .kl-drawer-nav details>div a:hover{opacity:1;transform:translateX(4px);color:var(--orange)}.drawer .kl-drawer-nav>a[aria-current=\"page\"],.drawer .kl-drawer-nav a[aria-current=\"page\"]{color:var(--orange);opacity:1}.kl-drawer-nav details[open]>div a{animation:kl-up .4s var(--ease) both}.kl-drawer-nav details[open]>div a:nth-child(2){animation-delay:.03s}.kl-drawer-nav details[open]>div a:nth-child(3){animation-delay:.06s}.kl-drawer-nav details[open]>div a:nth-child(4){animation-delay:.09s}.kl-drawer-nav details[open]>div a:nth-child(5){animation-delay:.12s}.kl-drawer-nav details[open]>div a:nth-child(6){animation-delay:.15s}.drawer.open .kl-drawer-nav>*{animation:kl-side .5s var(--ease) both}.drawer.open .kl-drawer-nav>*:nth-child(2){animation-delay:.04s}.drawer.open .kl-drawer-nav>*:nth-child(3){animation-delay:.08s}.drawer.open .kl-drawer-nav>*:nth-child(4){animation-delay:.12s}.drawer.open .kl-drawer-nav>*:nth-child(5){animation-delay:.16s}.drawer.open .kl-drawer-nav>*:nth-child(6){animation-delay:.2s}.kl-drawer-foot{display:grid;gap:4px;padding-top:16px;border-top:1px solid rgba(255,255,255,.12)}.kl-drawer-foot span{font-size:12px;opacity:.55;margin-bottom:12px}.kl-drawer-foot .btn{justify-content:center}.kl-drawer-phone{font-family:var(--head);font-weight:800;font-size:19px;color:var(--orange)}@keyframes kl-up{from{opacity:0;transform:translateY(12px)}}@keyframes kl-side{from{opacity:0;transform:translateX(24px)}}:host.kl-lock{overflow:hidden}.kl-search{position:fixed;inset:0;z-index:120;background:rgba(33,30,54,.55);backdrop-filter:blur(8px);display:flex;justify-content:center;align-items:flex-start;padding:12vh 16px 16px;opacity:0;transition:opacity .25s}.kl-search[hidden]{display:none}.kl-search.show{opacity:1}.kl-search-box{width:min(680px,100%);background:#fff;border-radius:16px;box-shadow:var(--shadow-lg);overflow:hidden;transform:translateY(-12px) scale(.98);transition:transform .4s var(--ease)}.kl-search.show .kl-search-box{transform:none}.kl-search-in{display:flex;align-items:center;gap:12px;padding:16px 20px;border-bottom:1px solid var(--line)}.kl-search-in svg{width:22px;height:22px;fill:none;stroke:var(--muted);stroke-width:2;stroke-linecap:round;flex:none}.kl-search-in input{flex:1;border:0;outline:0;font:inherit;font-size:18px;color:var(--navy);background:none;min-width:0}.kl-search-in kbd{font:inherit;font-size:11px;color:var(--muted);border:1px solid var(--line);border-radius:5px;padding:2px 6px}.kl-search-res{max-height:min(60vh,520px);overflow-y:auto;padding:8px}.kl-search-res h6{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin:10px 12px 6px}.kl-search-res a{display:flex;align-items:center;gap:14px;padding:10px 12px;border-radius:10px}.kl-search-res a[aria-selected=\"true\"],.kl-search-res a:hover{background:var(--grey-2)}.kl-search-res a img,.kl-search-res a .ic{width:44px;height:44px;border-radius:8px;object-fit:cover;background:var(--grey-2);flex:none;display:grid;place-items:center;font-weight:800;color:var(--orange-deep)}.kl-search-res a b{display:block;font-size:14px;font-weight:600;line-height:1.3}.kl-search-res a small{display:block;font-size:12px;color:var(--muted)}.kl-search-res mark{background:rgba(224,143,69,.25);color:inherit;border-radius:3px}.kl-search-res .empty{padding:24px 12px;color:var(--muted);font-size:14px;text-align:center}.kl-top{position:fixed;right:20px;bottom:20px;z-index:55;width:48px;height:48px;border-radius:50%;background:var(--navy);display:grid;place-items:center;box-shadow:var(--shadow-md);opacity:0;transform:translateY(20px) scale(.8);pointer-events:none;transition:opacity .3s,transform .45s var(--ease),background .25s}.kl-top.show{opacity:1;transform:none;pointer-events:auto}.kl-top:hover{background:var(--orange)}.kl-top svg{width:20px;height:20px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}.kl-top:hover svg{stroke:var(--navy)}.kl-body.kl-has-sticky .kl-top{bottom:96px}.kl-demo{position:fixed;left:16px;bottom:16px;z-index:54;font-size:11px;font-weight:600;letter-spacing:.02em;padding:7px 12px;border-radius:999px;background:rgba(33,30,54,.82);color:#fff;backdrop-filter:blur(6px);pointer-events:none;box-shadow:var(--shadow-md)}.kl-demo::before{content:\"\";display:inline-block;width:7px;height:7px;border-radius:50%;background:var(--orange);margin-right:8px;vertical-align:1px}.kl-body.kl-has-sticky .kl-demo{bottom:92px}@media (max-width:760px){.kl-demo{bottom:12px;left:12px;font-size:10px}}.kl-foot-cta{display:flex;justify-content:space-between;align-items:flex-end;gap:30px;flex-wrap:wrap;padding-bottom:56px;margin-bottom:56px;border-bottom:1px solid rgba(255,255,255,.12)}.kl-foot-cta .h-section{color:#fff;margin-top:14px}.kl-foot-grid{grid-template-columns:1.6fr 1fr 1fr 1fr 1fr!important}.kl-foot-grid a{transition:color .2s,transform .3s var(--ease),opacity .2s}.kl-foot-grid a:hover{transform:translateX(4px)}.kl-foot-hours{display:block;font-size:13px;opacity:.55;margin-top:6px}.kl-footer .k svg{transition:transform 1.2s var(--ease)}.kl-footer:hover .k svg{transform:rotate(-8deg) scale(1.05)}@media (max-width:1080px){.kl-foot-grid{grid-template-columns:1fr 1fr 1fr!important}}@media (max-width:760px){.kl-foot-grid{grid-template-columns:1fr 1fr!important}.kl-foot-grid>div:first-child{grid-column:1/-1}}.btn-navy{background:var(--navy);color:var(--white)}.btn{position:relative;overflow:hidden;isolation:isolate;transition:transform .3s var(--ease),background .3s,color .3s,border-color .3s,box-shadow .3s}.btn::after{content:\"\";position:absolute;inset:0;z-index:-1;border-radius:inherit;transform:translateX(-102%) skewX(-12deg);transition:transform .55s var(--ease)}.btn:hover::after{transform:translateX(0) skewX(0)}.btn-orange::after{background:var(--orange-deep)}.btn-navy::after{background:var(--navy-2)}.btn:hover{box-shadow:0 14px 30px -14px rgba(33,30,54,.5)}.btn:active{transform:scale(.97)}.btn:hover .arrow{transform:translateX(5px)}.btn .arrow{transition:transform .35s var(--ease)}.kl-magnet{will-change:transform}main p a:not(.btn):not([class]){background:linear-gradient(currentColor,currentColor) 0 100%/0 1.5px no-repeat;transition:background-size .35s var(--ease)}main p a:not(.btn):not([class]):hover{background-size:100% 1.5px}.kl-lift{transition:transform .5s var(--ease),box-shadow .5s var(--ease)}.kl-lift:hover{transform:translateY(-6px);box-shadow:var(--shadow-md)}.kl-zoom img{transition:transform 1.1s var(--ease)!important}.kl-zoom:hover img,.kl-lift:hover .kl-zoom img{transform:scale(1.06)}img.kl-fade{opacity:0;transition:opacity .7s var(--ease)}img.kl-fade.kl-loaded{opacity:1}:host.kl-js [data-kl-rv]{opacity:0;transform:translateY(32px);transition:opacity .9s var(--ease),transform 1s var(--ease);transition-delay:calc(var(--i,0)*80ms)}:host.kl-js [data-kl-rv=\"left\"]{transform:translateX(-36px)}:host.kl-js [data-kl-rv=\"right\"]{transform:translateX(36px)}:host.kl-js [data-kl-rv=\"scale\"]{transform:scale(.94)}:host.kl-js [data-kl-rv].kl-in{opacity:1;transform:none}:host.kl-js [data-kl-rv=\"img\"]{opacity:1;transform:none;clip-path:inset(0 0 100% 0);transition:clip-path 1.2s var(--ease-io)}:host.kl-js [data-kl-rv=\"img\"] img{transform:scale(1.15);transition:transform 1.6s var(--ease)}:host.kl-js [data-kl-rv=\"img\"].kl-in{clip-path:inset(0)}:host.kl-js [data-kl-rv=\"img\"].kl-in img{transform:none}:host.kl-js [data-kl-rv].kl-done{transition-delay:0s}.kl-split .kl-w{display:inline-block;overflow:hidden;vertical-align:top;padding-bottom:.1em;margin-bottom:-.1em}.kl-split .kl-w>span{display:inline-block;transform:translateY(110%);transition:transform 1s var(--ease);transition-delay:calc(var(--i,0)*55ms + 80ms)}.kl-split.kl-in .kl-w>span{transform:none}:host:not(.kl-js) .kl-split .kl-w>span{transform:none}@media (prefers-reduced-motion:reduce){::view-transition-old(root),::view-transition-new(root){animation:none}:host.kl-js [data-kl-rv],:host.kl-js [data-kl-rv] img,.kl-split .kl-w>span{opacity:1!important;transform:none!important;clip-path:none!important;transition:none!important}.kl-intro,.kl-curtain{display:none!important}.kl-lift:hover,.btn:hover .arrow{transform:none}.btn::after{display:none}}.kl-opt{display:flex;flex-direction:column;gap:10px;margin:18px 0 6px}.kl-opt>span{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--muted)}.kl-opt>div{display:flex;flex-wrap:wrap;gap:8px}.kl-opt button{font:600 14px/1 var(--body);padding:11px 16px;border-radius:999px;border:1.5px solid var(--grey);background:#fff;color:var(--navy);cursor:pointer;transition:border-color .2s,background .2s,color .2s,transform .2s var(--ease)}.kl-opt button:hover{border-color:var(--orange);transform:translateY(-1px)}.kl-opt button.on{background:var(--navy);border-color:var(--navy);color:#fff}.kl-share{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin:14px 0 4px}.kl-share>span{font-size:12px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--muted);margin-right:4px}.kl-share a,.kl-share button{font:600 13px/1 var(--body);padding:9px 13px;border-radius:999px;background:var(--grey-2,#F1F0EE);color:var(--navy);border:0;cursor:pointer;transition:background .2s,color .2s}.kl-share a:hover,.kl-share button:hover{background:var(--navy);color:#fff}.kl-mail{background:var(--white);padding:clamp(56px,7vw,100px) 0}.kl-mail-head{margin-bottom:28px}.kl-mail-head .h-section{margin-top:14px}.kl-mail-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}.kl-mail-grid a{display:flex;flex-direction:column;gap:6px;padding:22px;border-radius:18px;background:var(--grey-2,#F1F0EE);color:var(--navy);transition:background .25s,color .25s,transform .3s var(--ease)}.kl-mail-grid a:hover{background:var(--navy);color:#fff;transform:translateY(-3px)}.kl-mail-grid small{font-size:12px;letter-spacing:.1em;text-transform:uppercase;opacity:.65}.kl-mail-grid b{font-size:17px;font-weight:700;overflow-wrap:anywhere}.kl-mail-soc{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}.kl-mail-soc>div{display:flex;flex-wrap:wrap;align-items:center;gap:8px;padding:18px 22px;border:1.5px solid var(--grey);border-radius:18px}.kl-mail-soc small{flex-basis:100%;font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--orange-deep)}.kl-mail-soc a{font-weight:600;font-size:14px;padding:8px 14px;border-radius:999px;background:var(--grey-2,#F1F0EE);color:var(--navy);transition:background .2s,color .2s}.kl-mail-soc a:hover{background:var(--orange);color:var(--navy)}@media (max-width:900px){.kl-mail-grid{grid-template-columns:1fr 1fr}.kl-mail-soc{grid-template-columns:1fr}}@media (max-width:520px){.kl-mail-grid{grid-template-columns:1fr}}a.brands{display:block;text-decoration:none}a.brands:hover .track{animation-play-state:paused}.kl-rev{background:var(--grey-2,#F1F0EE);padding:clamp(64px,8vw,120px) 0}.kl-rev-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px;margin-top:8px}.kl-rev figure{margin:0;background:#fff;border-radius:22px;padding:30px 28px;display:flex;flex-direction:column;justify-content:space-between;gap:26px;position:relative;transition:transform .4s var(--ease),box-shadow .4s}.kl-rev figure::before{content:\"“\";position:absolute;top:6px;right:22px;font:800 90px/1 var(--head);color:var(--orange);opacity:.35}.kl-rev figure:hover{transform:translateY(-4px);box-shadow:var(--shadow-md)}.kl-rev blockquote{margin:0;font-size:16px;line-height:1.6;color:var(--navy)}.kl-rev figcaption{display:grid;grid-template-columns:auto 1fr;column-gap:12px;align-items:center}.kl-rev .av{grid-row:span 2;width:46px;height:46px;border-radius:50%;background:var(--navy);color:#fff;display:grid;place-items:center;font-weight:800;font-size:14px}.kl-rev figcaption b{font-size:15px}.kl-rev figcaption small{font-size:13px;color:var(--muted)}.kl-blogt{background:var(--white);padding:clamp(64px,8vw,120px) 0}.kl-blogt-grid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:16px}.kl-blogt-grid a{display:flex;flex-direction:column;gap:10px;color:var(--navy)}.kl-blogt-grid img{width:100%;aspect-ratio:16/11;object-fit:cover;border-radius:18px;transition:transform .6s var(--ease),filter .4s}.kl-blogt-grid a:hover img{transform:scale(1.03);filter:saturate(1.1)}.kl-blogt-grid small{font-size:12px;color:var(--muted);letter-spacing:.06em}.kl-blogt-grid b{font-size:17px;line-height:1.35;transition:color .2s}.kl-blogt-grid a:hover b{color:var(--orange-deep)}@media (max-width:1000px){.kl-rev-grid{grid-template-columns:1fr}.kl-blogt-grid{grid-template-columns:1fr 1fr}}@media (max-width:560px){.kl-blogt-grid{grid-template-columns:1fr}}.kl-lang{display:flex;align-items:center;gap:2px;padding:3px;border-radius:999px;background:rgba(33,30,54,.06);margin-right:6px}.kl-lang a{font:700 12px/1 var(--body);letter-spacing:.04em;padding:7px 10px;border-radius:999px;color:var(--navy);opacity:.6;transition:background .25s,opacity .25s,color .25s}.kl-lang a:hover{opacity:1}.kl-lang a.on{background:var(--navy);color:#fff;opacity:1}.kl-lang-m{margin:0 0 14px;margin-right:0;align-self:stretch;background:rgba(255,255,255,.08)}.kl-lang-m a{flex:1;text-align:center;color:#fff;font-size:13px;padding:10px 14px}.kl-lang-m a.on{background:var(--orange);color:var(--navy)}@media (max-width:1100px){.nav .kl-lang:not(.kl-lang-m){display:none}}.kl-icon-btn{position:relative}@media (max-width:480px){.nav-right{gap:8px!important}.nav-right .kl-icon-btn,.nav-right .burger{width:38px;height:38px}}.kl-acct-i{position:absolute;inset:6px;border-radius:50%;background:var(--navy);color:#fff;font:800 14px/1 var(--body);display:grid;place-items:center;pointer-events:none}.kl-acct-i[hidden]{display:none}.kl-cart-n{position:absolute;top:-6px;right:-6px;min-width:19px;height:19px;padding:0 5px;border-radius:10px;background:var(--orange);color:var(--navy);font:800 10.5px/19px var(--body);text-align:center;box-shadow:0 0 0 2px #fff;pointer-events:none}.kl-cart-n.bump{animation:kl-bump .45s var(--ease)}@keyframes kl-bump{40%{transform:scale(1.35)}}.kl-added{position:fixed;left:50%;bottom:24px;z-index:95;display:flex;gap:16px;align-items:center;background:var(--navy);color:#fff;padding:12px 14px 12px 18px;border-radius:14px;font-size:14px;font-weight:600;box-shadow:0 18px 40px -16px rgba(33,30,54,.7);transform:translate(-50%,160%);opacity:0;transition:transform .4s var(--ease),opacity .3s;max-width:calc(100vw - 32px)}.kl-added.show{transform:translate(-50%,0);opacity:1}.kl-added a{background:var(--orange);color:var(--navy);padding:8px 12px;border-radius:10px;white-space:nowrap}.kl-qdel svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round;vertical-align:middle}.kl-qdel:hover{color:#C0392B}.drawer.open{box-shadow:-30px 0 60px -20px rgba(0,0,0,.45)}","html":{"ru":{"page":"\n<section class=\"wr-hero\"><div class=\"wrap\"><div class=\"wr-crumbs\"><a href=\"/\">Главная</a> / Покупателям / Гарантия и возврат</div><div class=\"wr-hero-grid\"><div><span class=\"eyebrow\">Покупателям</span><h1 style=\"margin-top:22px\">Гарантия <em>и&nbsp;возврат</em></h1><p class=\"lead\">Если товар не подошёл, мы примем его обратно или обменяем. Расскажем, как получить гарантию производителя. Поможем с любым вопросом после покупки.</p><div class=\"wr-ctas\"><a href=\"#wr-check\" class=\"btn btn-orange kl-magnet\">Можно ли вернуть? <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a><a href=\"#wr-form\" class=\"btn btn-navy\">Оформить заявку</a></div><div class=\"wr-facts\"><div><b class=\"num\">7</b><span>дней на возврат при покупке онлайн</span></div><div><b class=\"num\">14</b><span>дней на возврат при покупке в магазине</span></div><div><b class=\"num\">100%</b><span>оригинальная продукция</span></div></div></div><div class=\"wr-hero-media\"><img srcset=\"https://static.wixstatic.com/media/a8ce0d_74c0f2a8eaa04281835bfe1bc1bb0dc5~mv2.jpeg/v1/fill/w_550,h_580,al_c,q_80,enc_auto/x.jpg 550w, https://static.wixstatic.com/media/a8ce0d_74c0f2a8eaa04281835bfe1bc1bb0dc5~mv2.jpeg/v1/fill/w_825,h_870,al_c,q_80,enc_auto/x.jpg 825w, https://static.wixstatic.com/media/a8ce0d_74c0f2a8eaa04281835bfe1bc1bb0dc5~mv2.jpeg/v1/fill/w_1100,h_1160,al_c,q_80,enc_auto/x.jpg 1100w\" sizes=\"(max-width: 605px) 100vw, 605px\" fetchpriority=\"high\" src=\"https://static.wixstatic.com/media/a8ce0d_74c0f2a8eaa04281835bfe1bc1bb0dc5~mv2.jpeg/v1/fill/w_1100,h_1160,al_c,q_80,enc_auto/x.jpg\" alt=\"Рукопожатие менеджера и клиента над документами\"><div class=\"wr-seal\" aria-hidden=\"true\"><div><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M24 5l16 6v11c0 10-7 18-16 21C15 40 8 32 8 22V11z\"/><path d=\"M17 24l5 5 9-10\"/></g></svg>Официальная<br>гарантия</div></div></div></div></div></section><section class=\"wr-gar\" id=\"wr-gar\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Гарантия</span><h2 class=\"h-section\" style=\"margin-top:18px\">Подлинность <em>без сомнений</em></h2></div><p class=\"lead\">Kashlux работает только с проверенными производителями и официальными дилерами мировых брендов. Поэтому каждый товар у нас подлинный.</p></div><div class=\"wr-gar-grid\"><article class=\"wr-card\"><svg class=\"wr-ico\" viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"29\" r=\"11\"/><path d=\"M17 7l5 12M31 7l-5 12M24 24l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z\"/></g></svg><small>01 · ПАРТНЁРЫ</small><h3>Официальные поставки</h3><p>Geberit, Roca, Duravit, Hansgrohe, TECE, Buderus и другие бренды — напрямую от производителей и официальных дилеров.</p></article><article class=\"wr-card\"><svg class=\"wr-ico\" viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M30 6a10 10 0 0 0-9 14L7 34a4 4 0 0 0 6 6l14-14a10 10 0 0 0 13-12l-6 6-6-2-2-6z\"/></g></svg><small>02 · СЕРВИС</small><h3>Сервисные центры производителя</h3><p>Гарантийное обслуживание выполняют сервисные центры производителя.</p></article><article class=\"wr-card\"><svg class=\"wr-ico\" viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M24 5l16 6v11c0 10-7 18-16 21C15 40 8 32 8 22V11z\"/><path d=\"M17 24l5 5 9-10\"/></g></svg><small>03 · СРОК</small><h3>Гарантийный талон</h3><p>Срок гарантии устанавливает производитель. Он указан в гарантийном талоне или инструкции. Перед отправкой каждого заказа мы проверяем комплект документов. При получении убедитесь, что они на месте.</p></article></div><div class=\"wr-defect\"><div class=\"wr-ic\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 7h6l3 9-4 3a24 24 0 0 0 9 9l3-4 9 3v6c0 2-2 4-4 4C22 37 11 26 11 11c0-2 2-4 4-4z\"/></g></svg></div><div><b>Обнаружили дефект после покупки?</b><p>Позвоните нам или обратитесь напрямую в сервисный центр производителя.</p></div><a class=\"wr-tel\" href=\"tel:+998712311221\">+998 71 231 12 21</a></div></div></section><section class=\"wr-tabs-sec\" id=\"wr-rules\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Правила</span><h2 class=\"h-section\" style=\"margin-top:18px\">Возврат, обмен <em>и отказ</em></h2></div><p class=\"lead\">Такое случается, и мы поможем. Каждый случай рассматриваем отдельно.</p></div><div><div class=\"wr-tablist\" role=\"tablist\" aria-label=\"Условия\"><button class=\"wr-tab\" role=\"tab\" id=\"wrT1\" aria-controls=\"wrP1\" aria-selected=\"true\">Возврат</button><button class=\"wr-tab\" role=\"tab\" id=\"wrT2\" aria-controls=\"wrP2\" aria-selected=\"false\" tabindex=\"-1\">Обмен</button><button class=\"wr-tab\" role=\"tab\" id=\"wrT3\" aria-controls=\"wrP3\" aria-selected=\"false\" tabindex=\"-1\">Отказ при получении</button></div><div class=\"wr-panel\" role=\"tabpanel\" id=\"wrP1\" aria-labelledby=\"wrT1\"><div class=\"wr-pbox\"><h3>Как вернуть товар</h3><p>Иногда купленный товар нужно вернуть в магазин. Позвоните на горячую линию. Мы примем заявку и расскажем, что делать дальше.</p><div class=\"wr-terms\"><div><b>7</b><span>дней с даты получения — покупка онлайн</span></div><div><b>14</b><span>дней — покупка в магазине</span></div></div></div><div class=\"wr-pbox wr-dark\"><h3>Что важно для возврата</h3><ul class=\"wr-ul\"><li>Товар надлежащего качества, не подвергался внешнему воздействию</li><li>Сохранён товарный вид и упаковка</li><li>Рекомендуем сохранить документы: товарный и кассовый чеки, акты</li></ul><a href=\"#wr-form\" class=\"btn btn-orange\">Оформить возврат <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a></div></div><div class=\"wr-panel\" role=\"tabpanel\" id=\"wrP2\" aria-labelledby=\"wrT2\" hidden><div class=\"wr-pbox\"><h3>Поможем обменять</h3><p>Бывает, что после покупки нужен другой товар. Позвоните на горячую линию магазина. Мы поможем выбрать и обменять товар.</p><p>Обменять товар можно в течение 7 дней с момента получения, если вы покупали онлайн. При покупке в магазине — в течение 14 дней.</p></div><div class=\"wr-pbox wr-dark\"><h3>Общие условия обмена</h3><ul class=\"wr-ul\"><li>Изделие не устанавливали и не подключали</li><li>Сохранены все товарные свойства и внешний вид</li><li>Сохранены документы, включая товарный и кассовый чеки</li></ul><a href=\"tel:+998712311221\" class=\"btn btn-orange\">Позвонить для обмена <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a></div></div><div class=\"wr-panel\" role=\"tabpanel\" id=\"wrP3\" aria-labelledby=\"wrT3\" hidden><div class=\"wr-pbox\"><h3>Вы вправе отказаться</h3><p>При получении заказа вы можете отказаться от некачественного товара. Осмотрите товар до подписания документов. Это быстрее, чем оформлять возврат позже.</p><a href=\"/delivery#dl-check\" class=\"btn btn-navy\">Чек-лист при получении <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a></div><div class=\"wr-pbox wr-dark\"><h3>Когда можно отказаться</h3><ul class=\"wr-ul wr-no\"><li>Товар повреждён</li><li>Товар некомплектен</li><li>Товар отличается от описания на нашем сайте</li></ul></div></div></div></div></section><section class=\"wr-chk\" id=\"wr-check\"><div class=\"pat-line\" aria-hidden=\"true\"></div><div class=\"wrap\"><div class=\"wr-chk-grid\"><div><span class=\"eyebrow\">Проверка за 30 секунд</span><h2 class=\"h-section\" style=\"margin-top:18px\">Можно ли <em>вернуть?</em></h2><p class=\"lead\" style=\"margin-top:16px\">Ответьте на четыре вопроса. Мы покажем, подходит ли ваш случай под возврат или обмен. Окончательное решение менеджер примет после осмотра товара.</p></div><div class=\"wr-quiz\" id=\"wrQuiz\" aria-live=\"polite\"><div class=\"wr-dots\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i></div><div id=\"wrQBody\"></div><div class=\"wr-quiz-foot\"><button type=\"button\" id=\"wrQBack\">← Назад</button><button type=\"button\" id=\"wrQReset\">Начать заново</button></div></div></div></div></section><section class=\"wr-req\" id=\"wr-form\"><div class=\"wrap\"><div class=\"wr-req-grid\"><div><span class=\"eyebrow\">Заявка</span><h2 class=\"h-section\" style=\"margin-top:18px\">Заявка <em>на возврат</em></h2><p class=\"lead\" style=\"margin-top:16px\">Три коротких шага. Менеджер свяжется с вами, уточнит детали и расскажет, как передать товар.</p><ol class=\"wr-steps-nav\" id=\"wrStepsNav\"><li class=\"on\"><span>01</span>Заказ</li><li><span>02</span>Причина</li><li><span>03</span>Контакты</li></ol></div><form class=\"wr-form\" id=\"wrForm\" novalidate><div class=\"wr-prog\" aria-hidden=\"true\"><i id=\"wrProg\"></i></div><fieldset class=\"wr-fs\" data-step=\"1\"><legend>Данные заказа</legend><div class=\"wr-f full\"><label for=\"wrOrder\">Номер заказа или чека</label><input id=\"wrOrder\" name=\"order\" placeholder=\"Например, 104523\" autocomplete=\"off\" required><span class=\"wr-e\">Укажите номер заказа</span></div><div class=\"wr-f full\"><span class=\"wr-l\" id=\"wrWhereL\">Где покупали</span><div class=\"wr-seg\" role=\"radiogroup\" aria-labelledby=\"wrWhereL\"><label><input type=\"radio\" name=\"where\" value=\"online\" checked><span>Онлайн</span></label><label><input type=\"radio\" name=\"where\" value=\"store\"><span>В шоуруме</span></label></div></div><div class=\"wr-f\"><label for=\"wrDate\">Дата получения</label><input id=\"wrDate\" name=\"date\" type=\"date\" required><span class=\"wr-e\">Укажите дату</span></div><div class=\"wr-f\"><label for=\"wrType\">Что нужно</label><select id=\"wrType\" name=\"type\"><option>Возврат</option><option>Обмен</option><option>Гарантийный случай</option></select></div><div class=\"wr-nav\"><span class=\"wr-note\">Шаг 1 из 3</span><button type=\"button\" class=\"btn btn-navy\" data-next>Далее <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></fieldset><fieldset class=\"wr-fs\" data-step=\"2\" hidden><legend>Причина</legend><div class=\"wr-f full\"><label for=\"wrReason\">Причина обращения</label><select id=\"wrReason\" name=\"reason\" required><option value=\"\">Выберите причину</option><option>Не подошёл размер или модель</option><option>Не подошёл цвет или дизайн</option><option>Обнаружен дефект</option><option>Некомплектный товар</option><option>Товар не соответствует описанию</option><option>Другое</option></select><span class=\"wr-e\">Выберите причину</span></div><div class=\"wr-f full\"><label for=\"wrComment\">Комментарий</label><textarea id=\"wrComment\" name=\"comment\" placeholder=\"Коротко опишите ситуацию\"></textarea></div><div class=\"wr-f full\"><span class=\"wr-l\">Фото товара и упаковки</span><label class=\"wr-drop\" id=\"wrDrop\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 15l18-8 18 8v18l-18 8-18-8zM6 15l18 8 18-8M24 23v18\"/></g></svg><b>Перетащите фото или выберите файлы</b><small>JPG, PNG · до 5 файлов</small><input type=\"file\" id=\"wrFiles\" accept=\"image/*\" multiple aria-label=\"Фото товара и упаковки\"></label><div class=\"wr-thumbs\" id=\"wrThumbs\"></div></div><div class=\"wr-nav\"><button type=\"button\" class=\"wr-back\" data-prev>← Назад</button><button type=\"button\" class=\"btn btn-navy\" data-next>Далее <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></fieldset><fieldset class=\"wr-fs\" data-step=\"3\" hidden><legend>Контакты</legend><div class=\"wr-f\"><label for=\"wrName\">Имя</label><input id=\"wrName\" name=\"name\" autocomplete=\"given-name\" required><span class=\"wr-e\">Укажите имя</span></div><div class=\"wr-f\"><label for=\"wrPhone\">Телефон</label><input id=\"wrPhone\" name=\"phone\" type=\"tel\" inputmode=\"tel\" placeholder=\"+998 __ ___ __ __\" autocomplete=\"tel\" required><span class=\"wr-e\">Введите номер полностью</span></div><div class=\"wr-nav\"><button type=\"button\" class=\"wr-back\" data-prev>← Назад</button><button type=\"submit\" class=\"btn btn-orange\">Отправить заявку <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div><p class=\"wr-note full\" style=\"grid-column:1/-1\"></p></fieldset><div class=\"wr-ok\" id=\"wrOk\" role=\"status\"><div class=\"wr-tick\"><svg viewBox=\"0 0 48 48\"><path d=\"M12 25l8 8 16-17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\"/></svg></div><h3>Заявка принята</h3><p>Менеджер свяжется с вами в рабочее время (Пн–Сб, 09:00–18:00) и расскажет, что делать дальше.</p><span class=\"wr-id\" id=\"wrId\">№ 0000<small>Пример</small></span></div></form></div></div></section><section class=\"wr-cont\" id=\"wr-contacts\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Контакты</span><h2 class=\"h-section\" style=\"margin-top:18px\">Мы <em>на связи</em></h2></div><p class=\"lead\">Горячая линия принимает заявки на возврат, обмен и гарантийное обслуживание.</p></div><div class=\"wr-cont-grid\"><div class=\"wr-cont-card\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 7h6l3 9-4 3a24 24 0 0 0 9 9l3-4 9 3v6c0 2-2 4-4 4C22 37 11 26 11 11c0-2 2-4 4-4z\"/></g></svg><small>Горячая линия</small><a href=\"tel:+998712311221\">+998 71 231 12 21</a></div><div class=\"wr-cont-card\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 10h32v22H20l-8 7v-7H8z\"/><path d=\"M15 19h18M15 25h11\"/></g></svg><small>E-mail</small><a href=\"mailto:info@kashlux.uz\">info@kashlux.uz</a></div><div class=\"wr-cont-card\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 43s14-13 14-24a14 14 0 0 0-28 0c0 11 14 24 14 24z\"/><circle cx=\"24\" cy=\"19\" r=\"5\"/></g></svg><small>Шоурумы</small><a href=\"/contact\">Адреса шоурумов</a></div><div class=\"wr-cont-card\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"24\" r=\"17\"/><path d=\"M24 14v11l7 4\"/></g></svg><small>Часы работы</small><b>Пн–Сб, 09:00–18:00</b></div></div></div></section><section class=\"wr-cta\"><div class=\"wrap\"><div class=\"wr-cta-in\"><div><h2>Покупайте <em>уверенно</em> — оригинал с гарантией</h2><p>Официальные бренды, проверенные документы и помощь после покупки. Выберите оборудование в каталоге или в шоуруме.</p></div><div class=\"wr-cta-btns\"><a href=\"/category/all-products\" class=\"btn btn-orange kl-magnet\">В каталог <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a><a href=\"/partners\" class=\"btn btn-line\">Наши бренды</a></div></div></div></section>\n"},"uz":{"page":"\n<section class=\"wr-hero\"><div class=\"wrap\"><div class=\"wr-crumbs\"><a href=\"/\">Boş sahifa</a> / Xaridorlarga / Kafolat va qaytariş</div><div class=\"wr-hero-grid\"><div><span class=\"eyebrow\">Xaridorlarga</span><h1 style=\"margin-top:22px\">Kafolat <em>va&nbsp;qaytariş</em></h1><p class=\"lead\">Tovar mos kelmasa, uni qaytarib olamiz yoki almaştiramiz. Işlab çiqaruvçi kafolatidan qanday foydalanişni tuşuntiramiz. Xariddan keyingi har qanday savolda yordam beramiz.</p><div class=\"wr-ctas\"><a href=\"#wr-check\" class=\"btn btn-orange kl-magnet\">Qaytariş mumkinmi? <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a><a href=\"#wr-form\" class=\"btn btn-navy\">Ariza qoldiriş</a></div><div class=\"wr-facts\"><div><b class=\"num\">7</b><span>kun — onlayn xarid qilinganda qaytariş muddati</span></div><div><b class=\"num\">14</b><span>kun — dökondan xarid qilinganda qaytariş muddati</span></div><div><b class=\"num\">100%</b><span>original mahsulot</span></div></div></div><div class=\"wr-hero-media\"><img srcset=\"https://static.wixstatic.com/media/a8ce0d_74c0f2a8eaa04281835bfe1bc1bb0dc5~mv2.jpeg/v1/fill/w_550,h_580,al_c,q_80,enc_auto/x.jpg 550w, https://static.wixstatic.com/media/a8ce0d_74c0f2a8eaa04281835bfe1bc1bb0dc5~mv2.jpeg/v1/fill/w_825,h_870,al_c,q_80,enc_auto/x.jpg 825w, https://static.wixstatic.com/media/a8ce0d_74c0f2a8eaa04281835bfe1bc1bb0dc5~mv2.jpeg/v1/fill/w_1100,h_1160,al_c,q_80,enc_auto/x.jpg 1100w\" sizes=\"(max-width: 605px) 100vw, 605px\" fetchpriority=\"high\" src=\"https://static.wixstatic.com/media/a8ce0d_74c0f2a8eaa04281835bfe1bc1bb0dc5~mv2.jpeg/v1/fill/w_1100,h_1160,al_c,q_80,enc_auto/x.jpg\" alt=\"Menejer va mijoz hujjatlar ustida qöl berib körişmoqda\"><div class=\"wr-seal\" aria-hidden=\"true\"><div><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M24 5l16 6v11c0 10-7 18-16 21C15 40 8 32 8 22V11z\"/><path d=\"M17 24l5 5 9-10\"/></g></svg>Rasmiy<br>kafolat</div></div></div></div></div></section><section class=\"wr-gar\" id=\"wr-gar\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Kafolat</span><h2 class=\"h-section\" style=\"margin-top:18px\">Haqiqiyligiga <em>şubha yöq</em></h2></div><p class=\"lead\">Kashlux faqat tekşirilgan işlab çiqaruvçilar va jahon brendlarining rasmiy dilerlari bilan işlaydi. Şuning uçun bizdagi har bir tovar asl.</p></div><div class=\"wr-gar-grid\"><article class=\"wr-card\"><svg class=\"wr-ico\" viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"29\" r=\"11\"/><path d=\"M17 7l5 12M31 7l-5 12M24 24l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z\"/></g></svg><small>01 · HAMKORLAR</small><h3>Rasmiy taʼminot</h3><p>Geberit, Roca, Duravit, Hansgrohe, TECE, Buderus va boşqa brendlar — bevosita işlab çiqaruvçilar va rasmiy dilerlardan.</p></article><article class=\"wr-card\"><svg class=\"wr-ico\" viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M30 6a10 10 0 0 0-9 14L7 34a4 4 0 0 0 6 6l14-14a10 10 0 0 0 13-12l-6 6-6-2-2-6z\"/></g></svg><small>02 · SERVIS</small><h3>Işlab çiqaruvçining servis markazlari</h3><p>Kafolatli xizmatni işlab çiqaruvçining servis markazlari körsatadi.</p></article><article class=\"wr-card\"><svg class=\"wr-ico\" viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M24 5l16 6v11c0 10-7 18-16 21C15 40 8 32 8 22V11z\"/><path d=\"M17 24l5 5 9-10\"/></g></svg><small>03 · MUDDAT</small><h3>Kafolat taloni</h3><p>Kafolat muddatini işlab çiqaruvçi belgilaydi. U kafolat talonida yoki yöriqnomada körsatilgan. Har bir buyurtmani jönatişdan oldin hujjatlar töplamini tekşiramiz. Qabul qilişda ular joyida ekanini tekşiring.</p></article></div><div class=\"wr-defect\"><div class=\"wr-ic\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 7h6l3 9-4 3a24 24 0 0 0 9 9l3-4 9 3v6c0 2-2 4-4 4C22 37 11 26 11 11c0-2 2-4 4-4z\"/></g></svg></div><div><b>Xariddan keyin nuqson topdingizmi?</b><p>Bizga qönğiroq qiling yoki bevosita işlab çiqaruvçining servis markaziga murojaat qiling.</p></div><a class=\"wr-tel\" href=\"tel:+998712311221\">+998 71 231 12 21</a></div></div></section><section class=\"wr-tabs-sec\" id=\"wr-rules\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Qoidalar</span><h2 class=\"h-section\" style=\"margin-top:18px\">Qaytariş, almaştiriş <em>va voz keçiş</em></h2></div><p class=\"lead\">Bunday holatlar bölib turadi, biz yordam beramiz. Har bir holatni alohida körib çiqamiz.</p></div><div><div class=\"wr-tablist\" role=\"tablist\" aria-label=\"Şartlar\"><button class=\"wr-tab\" role=\"tab\" id=\"wrT1\" aria-controls=\"wrP1\" aria-selected=\"true\">Qaytariş</button><button class=\"wr-tab\" role=\"tab\" id=\"wrT2\" aria-controls=\"wrP2\" aria-selected=\"false\" tabindex=\"-1\">Almaştiriş</button><button class=\"wr-tab\" role=\"tab\" id=\"wrT3\" aria-controls=\"wrP3\" aria-selected=\"false\" tabindex=\"-1\">Qabul qilişda voz keçiş</button></div><div class=\"wr-panel\" role=\"tabpanel\" id=\"wrP1\" aria-labelledby=\"wrT1\"><div class=\"wr-pbox\"><h3>Tovarni qanday qaytariş mumkin</h3><p>Baʼzan xarid qilingan tovarni dökonga qaytariş kerak böladi. Işonç telefoniga qönğiroq qiling. Arizani qabul qilamiz va keyingi qadamlarni aytamiz.</p><div class=\"wr-terms\"><div><b>7</b><span>kun — onlayn xarid, qabul qilingan sanadan boşlab</span></div><div><b>14</b><span>kun — dökondan xarid</span></div></div></div><div class=\"wr-pbox wr-dark\"><h3>Qaytariş uçun nima muhim</h3><ul class=\"wr-ul\"><li>Tovar sifatli, taşqi taʼsirga uçramagan</li><li>Tovar körinişi va qadoq saqlangan</li><li>Hujjatlarni saqlaşni tavsiya qilamiz: tovar va kassa çeklari, dalolatnomalar</li></ul><a href=\"#wr-form\" class=\"btn btn-orange\">Qaytarişni rasmiylaştiriş <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a></div></div><div class=\"wr-panel\" role=\"tabpanel\" id=\"wrP2\" aria-labelledby=\"wrT2\" hidden><div class=\"wr-pbox\"><h3>Almaştirişga yordam beramiz</h3><p>Baʼzan xariddan keyin boşqa tovar kerak böladi. Dökonning işonç telefoniga qönğiroq qiling. Tovarni tanlaş va almaştirişda yordam beramiz.</p><p>Onlayn xarid qilgan bölsangiz, tovarni qabul qilgan kundan boşlab 7 kun içida almaştiriş mumkin. Dökonda xarid qilganda — 14 kun içida.</p></div><div class=\"wr-pbox wr-dark\"><h3>Almaştirişning umumiy şartlari</h3><ul class=\"wr-ul\"><li>Mahsulot örnatilmagan va ulanmagan</li><li>Tovarning barça xususiyatlari va taşqi körinişi saqlangan</li><li>Hujjatlar, jumladan tovar va kassa çeklari saqlangan</li></ul><a href=\"tel:+998712311221\" class=\"btn btn-orange\">Almaştiriş uçun qönğiroq qiliş <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a></div></div><div class=\"wr-panel\" role=\"tabpanel\" id=\"wrP3\" aria-labelledby=\"wrT3\" hidden><div class=\"wr-pbox\"><h3>Siz voz keçişga haqlisiz</h3><p>Buyurtmani qabul qilişda sifatsiz tovardan voz keçişingiz mumkin. Hujjatlarni imzolaşdan oldin tovarni közdan keçiring. Bu keyinroq qaytarişni rasmiylaştirişdan tezroq.</p><a href=\"/delivery#dl-check\" class=\"btn btn-navy\">Qabul qilişda tekşiriş röyxati <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a></div><div class=\"wr-pbox wr-dark\"><h3>Qaçon voz keçiş mumkin</h3><ul class=\"wr-ul wr-no\"><li>Tovar şikastlangan</li><li>Tovar töliq emas</li><li>Tovar saytimizdagi tavsifdan farq qiladi</li></ul></div></div></div></div></section><section class=\"wr-chk\" id=\"wr-check\"><div class=\"pat-line\" aria-hidden=\"true\"></div><div class=\"wrap\"><div class=\"wr-chk-grid\"><div><span class=\"eyebrow\">30 soniyada tekşiriş</span><h2 class=\"h-section\" style=\"margin-top:18px\"><em>Qaytariş</em> mumkinmi?</h2><p class=\"lead\" style=\"margin-top:16px\">Törtta savolga javob bering. Holatingiz qaytariş yoki almaştirişga mos kelişini körsatamiz. Yakuniy qarorni menejer tovarni körib çiqqandan söng qabul qiladi.</p></div><div class=\"wr-quiz\" id=\"wrQuiz\" aria-live=\"polite\"><div class=\"wr-dots\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i></div><div id=\"wrQBody\"></div><div class=\"wr-quiz-foot\"><button type=\"button\" id=\"wrQBack\">← Orqaga</button><button type=\"button\" id=\"wrQReset\">Qaytadan boşlaş</button></div></div></div></div></section><section class=\"wr-req\" id=\"wr-form\"><div class=\"wrap\"><div class=\"wr-req-grid\"><div><span class=\"eyebrow\">Ariza</span><h2 class=\"h-section\" style=\"margin-top:18px\"><em>Qaytariş uçun</em> ariza</h2><p class=\"lead\" style=\"margin-top:16px\">Uçta qisqa qadam. Menejer siz bilan boğlanadi, tafsilotlarni aniqlaydi va tovarni qanday topşirişni aytadi.</p><ol class=\"wr-steps-nav\" id=\"wrStepsNav\"><li class=\"on\"><span>01</span>Buyurtma</li><li><span>02</span>Sabab</li><li><span>03</span>Aloqa</li></ol></div><form class=\"wr-form\" id=\"wrForm\" novalidate><div class=\"wr-prog\" aria-hidden=\"true\"><i id=\"wrProg\"></i></div><fieldset class=\"wr-fs\" data-step=\"1\"><legend>Buyurtma maʼlumotlari</legend><div class=\"wr-f full\"><label for=\"wrOrder\">Buyurtma yoki çek raqami</label><input id=\"wrOrder\" name=\"order\" placeholder=\"Masalan, 104523\" autocomplete=\"off\" required><span class=\"wr-e\">Buyurtma raqamini kiriting</span></div><div class=\"wr-f full\"><span class=\"wr-l\" id=\"wrWhereL\">Qayerdan xarid qilgansiz</span><div class=\"wr-seg\" role=\"radiogroup\" aria-labelledby=\"wrWhereL\"><label><input type=\"radio\" name=\"where\" value=\"online\" checked><span>Onlayn</span></label><label><input type=\"radio\" name=\"where\" value=\"store\"><span>Şourumda</span></label></div></div><div class=\"wr-f\"><label for=\"wrDate\">Qabul qilingan sana</label><input id=\"wrDate\" name=\"date\" type=\"date\" required><span class=\"wr-e\">Sanani kiriting</span></div><div class=\"wr-f\"><label for=\"wrType\">Nima kerak</label><select id=\"wrType\" name=\"type\"><option>Qaytariş</option><option>Almaştiriş</option><option>Kafolat holati</option></select></div><div class=\"wr-nav\"><span class=\"wr-note\">1-qadam / 3</span><button type=\"button\" class=\"btn btn-navy\" data-next>Davom etiş <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></fieldset><fieldset class=\"wr-fs\" data-step=\"2\" hidden><legend>Sabab</legend><div class=\"wr-f full\"><label for=\"wrReason\">Murojaat sababi</label><select id=\"wrReason\" name=\"reason\" required><option value=\"\">Sababni tanlang</option><option>Ölçam yoki model mos kelmadi</option><option>Rang yoki dizayn mos kelmadi</option><option>Nuqson aniqlandi</option><option>Töliq bölmagan tovar</option><option>Tovar tavsifga mos emas</option><option>Boşqa</option></select><span class=\"wr-e\">Sababni tanlang</span></div><div class=\"wr-f full\"><label for=\"wrComment\">Izoh</label><textarea id=\"wrComment\" name=\"comment\" placeholder=\"Vaziyatni qisqaça tasvirlab bering\"></textarea></div><div class=\"wr-f full\"><span class=\"wr-l\">Tovar va qadoq rasmi</span><label class=\"wr-drop\" id=\"wrDrop\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 15l18-8 18 8v18l-18 8-18-8zM6 15l18 8 18-8M24 23v18\"/></g></svg><b>Rasmni şu yerga torting yoki fayllarni tanlang</b><small>JPG, PNG · 5 tagaça fayl</small><input type=\"file\" id=\"wrFiles\" accept=\"image/*\" multiple aria-label=\"Tovar va qadoq rasmi\"></label><div class=\"wr-thumbs\" id=\"wrThumbs\"></div></div><div class=\"wr-nav\"><button type=\"button\" class=\"wr-back\" data-prev>← Orqaga</button><button type=\"button\" class=\"btn btn-navy\" data-next>Davom etiş <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></fieldset><fieldset class=\"wr-fs\" data-step=\"3\" hidden><legend>Aloqa</legend><div class=\"wr-f\"><label for=\"wrName\">Ism</label><input id=\"wrName\" name=\"name\" autocomplete=\"given-name\" required><span class=\"wr-e\">Ismingizni kiriting</span></div><div class=\"wr-f\"><label for=\"wrPhone\">Telefon</label><input id=\"wrPhone\" name=\"phone\" type=\"tel\" inputmode=\"tel\" placeholder=\"+998 __ ___ __ __\" autocomplete=\"tel\" required><span class=\"wr-e\">Raqamni töliq kiriting</span></div><div class=\"wr-nav\"><button type=\"button\" class=\"wr-back\" data-prev>← Orqaga</button><button type=\"submit\" class=\"btn btn-orange\">Arizani yuboriş <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div><p class=\"wr-note full\" style=\"grid-column:1/-1\"></p></fieldset><div class=\"wr-ok\" id=\"wrOk\" role=\"status\"><div class=\"wr-tick\"><svg viewBox=\"0 0 48 48\"><path d=\"M12 25l8 8 16-17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\"/></svg></div><h3>Ariza qabul qilindi</h3><p>Menejer iş vaqtida (Du–Ş, 09:00–18:00) siz bilan boğlanadi va keyingi qadamlarni aytadi.</p><span class=\"wr-id\" id=\"wrId\">№ 0000<small>Namuna</small></span></div></form></div></div></section><section class=\"wr-cont\" id=\"wr-contacts\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Aloqa</span><h2 class=\"h-section\" style=\"margin-top:18px\">Biz <em>aloqadamiz</em></h2></div><p class=\"lead\">Işonç telefoni qaytariş, almaştiriş va kafolatli xizmat böyiça arizalarni qabul qiladi.</p></div><div class=\"wr-cont-grid\"><div class=\"wr-cont-card\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 7h6l3 9-4 3a24 24 0 0 0 9 9l3-4 9 3v6c0 2-2 4-4 4C22 37 11 26 11 11c0-2 2-4 4-4z\"/></g></svg><small>Işonç telefoni</small><a href=\"tel:+998712311221\">+998 71 231 12 21</a></div><div class=\"wr-cont-card\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 10h32v22H20l-8 7v-7H8z\"/><path d=\"M15 19h18M15 25h11\"/></g></svg><small>E-mail</small><a href=\"mailto:info@kashlux.uz\">info@kashlux.uz</a></div><div class=\"wr-cont-card\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 43s14-13 14-24a14 14 0 0 0-28 0c0 11 14 24 14 24z\"/><circle cx=\"24\" cy=\"19\" r=\"5\"/></g></svg><small>Şourumlar</small><a href=\"/contact\">Şourumlar manzillari</a></div><div class=\"wr-cont-card\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"24\" r=\"17\"/><path d=\"M24 14v11l7 4\"/></g></svg><small>Iş vaqti</small><b>Du–Ş, 09:00–18:00</b></div></div></div></section><section class=\"wr-cta\"><div class=\"wrap\"><div class=\"wr-cta-in\"><div><h2><em>Işonç bilan</em> xarid qiling — kafolatli original</h2><p>Rasmiy brendlar, tekşirilgan hujjatlar va xariddan keyingi yordam. Uskunani katalogda yoki şourumda tanlang.</p></div><div class=\"wr-cta-btns\"><a href=\"/category/all-products\" class=\"btn btn-orange kl-magnet\">Katalogga ötiş <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a><a href=\"/partners\" class=\"btn btn-line\">Brendlarimiz</a></div></div></div></section>\n"},"en":{"page":"\n<section class=\"wr-hero\"><div class=\"wrap\"><div class=\"wr-crumbs\"><a href=\"/\">Home</a> / For customers / Warranty and returns</div><div class=\"wr-hero-grid\"><div><span class=\"eyebrow\">For customers</span><h1 style=\"margin-top:22px\">Warranty <em>and&nbsp;returns</em></h1><p class=\"lead\">If a product does not suit you, we will take it back or exchange it. We explain how to use the manufacturer’s warranty. We help with any question after your purchase.</p><div class=\"wr-ctas\"><a href=\"#wr-check\" class=\"btn btn-orange kl-magnet\">Can I return it? <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a><a href=\"#wr-form\" class=\"btn btn-navy\">Send a request</a></div><div class=\"wr-facts\"><div><b class=\"num\">7</b><span>days to return an online purchase</span></div><div><b class=\"num\">14</b><span>days to return an in-store purchase</span></div><div><b class=\"num\">100%</b><span>original products</span></div></div></div><div class=\"wr-hero-media\"><img srcset=\"https://static.wixstatic.com/media/a8ce0d_74c0f2a8eaa04281835bfe1bc1bb0dc5~mv2.jpeg/v1/fill/w_550,h_580,al_c,q_80,enc_auto/x.jpg 550w, https://static.wixstatic.com/media/a8ce0d_74c0f2a8eaa04281835bfe1bc1bb0dc5~mv2.jpeg/v1/fill/w_825,h_870,al_c,q_80,enc_auto/x.jpg 825w, https://static.wixstatic.com/media/a8ce0d_74c0f2a8eaa04281835bfe1bc1bb0dc5~mv2.jpeg/v1/fill/w_1100,h_1160,al_c,q_80,enc_auto/x.jpg 1100w\" sizes=\"(max-width: 605px) 100vw, 605px\" fetchpriority=\"high\" src=\"https://static.wixstatic.com/media/a8ce0d_74c0f2a8eaa04281835bfe1bc1bb0dc5~mv2.jpeg/v1/fill/w_1100,h_1160,al_c,q_80,enc_auto/x.jpg\" alt=\"A manager and a customer shake hands over documents\"><div class=\"wr-seal\" aria-hidden=\"true\"><div><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M24 5l16 6v11c0 10-7 18-16 21C15 40 8 32 8 22V11z\"/><path d=\"M17 24l5 5 9-10\"/></g></svg>Official<br>warranty</div></div></div></div></div></section><section class=\"wr-gar\" id=\"wr-gar\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Warranty</span><h2 class=\"h-section\" style=\"margin-top:18px\">Authenticity <em>beyond doubt</em></h2></div><p class=\"lead\">Kashlux works only with trusted manufacturers and official dealers of global brands. So every product we sell is genuine.</p></div><div class=\"wr-gar-grid\"><article class=\"wr-card\"><svg class=\"wr-ico\" viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"29\" r=\"11\"/><path d=\"M17 7l5 12M31 7l-5 12M24 24l2 4 4 1-3 3 1 4-4-2-4 2 1-4-3-3 4-1z\"/></g></svg><small>01 · PARTNERS</small><h3>Official supplies</h3><p>Geberit, Roca, Duravit, Hansgrohe, TECE, Buderus and other brands, directly from the manufacturers and official dealers.</p></article><article class=\"wr-card\"><svg class=\"wr-ico\" viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M30 6a10 10 0 0 0-9 14L7 34a4 4 0 0 0 6 6l14-14a10 10 0 0 0 13-12l-6 6-6-2-2-6z\"/></g></svg><small>02 · SERVICE</small><h3>Manufacturer service centers</h3><p>Warranty service is provided by the manufacturer’s service centers.</p></article><article class=\"wr-card\"><svg class=\"wr-ico\" viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\"><path d=\"M24 5l16 6v11c0 10-7 18-16 21C15 40 8 32 8 22V11z\"/><path d=\"M17 24l5 5 9-10\"/></g></svg><small>03 · TERM</small><h3>Warranty card</h3><p>The warranty period is set by the manufacturer. It is stated in the warranty card or the manual. We check the set of documents before each order is sent. When you receive it, make sure they are included.</p></article></div><div class=\"wr-defect\"><div class=\"wr-ic\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 7h6l3 9-4 3a24 24 0 0 0 9 9l3-4 9 3v6c0 2-2 4-4 4C22 37 11 26 11 11c0-2 2-4 4-4z\"/></g></svg></div><div><b>Found a defect after purchase?</b><p>Call us or contact the manufacturer’s service center directly.</p></div><a class=\"wr-tel\" href=\"tel:+998712311221\">+998 71 231 12 21</a></div></div></section><section class=\"wr-tabs-sec\" id=\"wr-rules\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Rules</span><h2 class=\"h-section\" style=\"margin-top:18px\">Returns, exchanges <em>and cancellations</em></h2></div><p class=\"lead\">It happens, and we will help. We review each case individually.</p></div><div><div class=\"wr-tablist\" role=\"tablist\" aria-label=\"Terms\"><button class=\"wr-tab\" role=\"tab\" id=\"wrT1\" aria-controls=\"wrP1\" aria-selected=\"true\">Return</button><button class=\"wr-tab\" role=\"tab\" id=\"wrT2\" aria-controls=\"wrP2\" aria-selected=\"false\" tabindex=\"-1\">Exchange</button><button class=\"wr-tab\" role=\"tab\" id=\"wrT3\" aria-controls=\"wrP3\" aria-selected=\"false\" tabindex=\"-1\">Refusal on receipt</button></div><div class=\"wr-panel\" role=\"tabpanel\" id=\"wrP1\" aria-labelledby=\"wrT1\"><div class=\"wr-pbox\"><h3>How to return a product</h3><p>Sometimes a product you bought needs to be returned to the store. Call our hotline. We will take your request and tell you what to do next.</p><div class=\"wr-terms\"><div><b>7</b><span>days from the date of receipt for online purchases</span></div><div><b>14</b><span>days for in-store purchases</span></div></div></div><div class=\"wr-pbox wr-dark\"><h3>What matters for a return</h3><ul class=\"wr-ul\"><li>The product is of proper quality and has not been exposed to external damage</li><li>The product’s appearance and packaging are preserved</li><li>We recommend keeping the documents: sales receipt, cash receipt and certificates</li></ul><a href=\"#wr-form\" class=\"btn btn-orange\">Request a return <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a></div></div><div class=\"wr-panel\" role=\"tabpanel\" id=\"wrP2\" aria-labelledby=\"wrT2\" hidden><div class=\"wr-pbox\"><h3>We will help you exchange it</h3><p>Sometimes you need a different product after purchase. Call the store hotline. We will help you choose and exchange the product.</p><p>You can exchange a product within 7 days of receipt if you bought it online. For in-store purchases, within 14 days.</p></div><div class=\"wr-pbox wr-dark\"><h3>General exchange terms</h3><ul class=\"wr-ul\"><li>The product has not been installed or connected</li><li>All product properties and the appearance are preserved</li><li>The documents are kept, including the sales receipt and cash receipt</li></ul><a href=\"tel:+998712311221\" class=\"btn btn-orange\">Call about an exchange <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a></div></div><div class=\"wr-panel\" role=\"tabpanel\" id=\"wrP3\" aria-labelledby=\"wrT3\" hidden><div class=\"wr-pbox\"><h3>You have the right to refuse</h3><p>When you receive your order, you can refuse a product of poor quality. Inspect the product before you sign the documents. This is faster than requesting a return later.</p><a href=\"/delivery#dl-check\" class=\"btn btn-navy\">Checklist on receipt <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a></div><div class=\"wr-pbox wr-dark\"><h3>When you can refuse</h3><ul class=\"wr-ul wr-no\"><li>The product is damaged</li><li>The product is incomplete</li><li>The product differs from the description on our website</li></ul></div></div></div></div></section><section class=\"wr-chk\" id=\"wr-check\"><div class=\"pat-line\" aria-hidden=\"true\"></div><div class=\"wrap\"><div class=\"wr-chk-grid\"><div><span class=\"eyebrow\">Check in 30 seconds</span><h2 class=\"h-section\" style=\"margin-top:18px\">Can I <em>return it?</em></h2><p class=\"lead\" style=\"margin-top:16px\">Answer four questions. We will show whether your case qualifies for a return or exchange. A manager makes the final decision after inspecting the product.</p></div><div class=\"wr-quiz\" id=\"wrQuiz\" aria-live=\"polite\"><div class=\"wr-dots\" aria-hidden=\"true\"><i></i><i></i><i></i><i></i></div><div id=\"wrQBody\"></div><div class=\"wr-quiz-foot\"><button type=\"button\" id=\"wrQBack\">← Back</button><button type=\"button\" id=\"wrQReset\">Start over</button></div></div></div></div></section><section class=\"wr-req\" id=\"wr-form\"><div class=\"wrap\"><div class=\"wr-req-grid\"><div><span class=\"eyebrow\">Request</span><h2 class=\"h-section\" style=\"margin-top:18px\">Return <em>request</em></h2><p class=\"lead\" style=\"margin-top:16px\">Three short steps. A manager will contact you, clarify the details and explain how to hand over the product.</p><ol class=\"wr-steps-nav\" id=\"wrStepsNav\"><li class=\"on\"><span>01</span>Order</li><li><span>02</span>Reason</li><li><span>03</span>Contacts</li></ol></div><form class=\"wr-form\" id=\"wrForm\" novalidate><div class=\"wr-prog\" aria-hidden=\"true\"><i id=\"wrProg\"></i></div><fieldset class=\"wr-fs\" data-step=\"1\"><legend>Order details</legend><div class=\"wr-f full\"><label for=\"wrOrder\">Order or receipt number</label><input id=\"wrOrder\" name=\"order\" placeholder=\"For example, 104523\" autocomplete=\"off\" required><span class=\"wr-e\">Enter the order number</span></div><div class=\"wr-f full\"><span class=\"wr-l\" id=\"wrWhereL\">Where you bought it</span><div class=\"wr-seg\" role=\"radiogroup\" aria-labelledby=\"wrWhereL\"><label><input type=\"radio\" name=\"where\" value=\"online\" checked><span>Online</span></label><label><input type=\"radio\" name=\"where\" value=\"store\"><span>At a showroom</span></label></div></div><div class=\"wr-f\"><label for=\"wrDate\">Date of receipt</label><input id=\"wrDate\" name=\"date\" type=\"date\" required><span class=\"wr-e\">Enter the date</span></div><div class=\"wr-f\"><label for=\"wrType\">What you need</label><select id=\"wrType\" name=\"type\"><option>Return</option><option>Exchange</option><option>Warranty claim</option></select></div><div class=\"wr-nav\"><span class=\"wr-note\">Step 1 of 3</span><button type=\"button\" class=\"btn btn-navy\" data-next>Next <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></fieldset><fieldset class=\"wr-fs\" data-step=\"2\" hidden><legend>Reason</legend><div class=\"wr-f full\"><label for=\"wrReason\">Reason for request</label><select id=\"wrReason\" name=\"reason\" required><option value=\"\">Select a reason</option><option>Wrong size or model</option><option>Wrong color or design</option><option>Defect found</option><option>Incomplete product</option><option>Product does not match the description</option><option>Other</option></select><span class=\"wr-e\">Select a reason</span></div><div class=\"wr-f full\"><label for=\"wrComment\">Comment</label><textarea id=\"wrComment\" name=\"comment\" placeholder=\"Briefly describe the situation\"></textarea></div><div class=\"wr-f full\"><span class=\"wr-l\">Photos of the product and packaging</span><label class=\"wr-drop\" id=\"wrDrop\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M6 15l18-8 18 8v18l-18 8-18-8zM6 15l18 8 18-8M24 23v18\"/></g></svg><b>Drag photos here or select files</b><small>JPG, PNG · up to 5 files</small><input type=\"file\" id=\"wrFiles\" accept=\"image/*\" multiple aria-label=\"Photos of the product and packaging\"></label><div class=\"wr-thumbs\" id=\"wrThumbs\"></div></div><div class=\"wr-nav\"><button type=\"button\" class=\"wr-back\" data-prev>← Back</button><button type=\"button\" class=\"btn btn-navy\" data-next>Next <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div></fieldset><fieldset class=\"wr-fs\" data-step=\"3\" hidden><legend>Contacts</legend><div class=\"wr-f\"><label for=\"wrName\">Name</label><input id=\"wrName\" name=\"name\" autocomplete=\"given-name\" required><span class=\"wr-e\">Enter your name</span></div><div class=\"wr-f\"><label for=\"wrPhone\">Phone</label><input id=\"wrPhone\" name=\"phone\" type=\"tel\" inputmode=\"tel\" placeholder=\"+998 __ ___ __ __\" autocomplete=\"tel\" required><span class=\"wr-e\">Enter the full number</span></div><div class=\"wr-nav\"><button type=\"button\" class=\"wr-back\" data-prev>← Back</button><button type=\"submit\" class=\"btn btn-orange\">Send request <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></button></div><p class=\"wr-note full\" style=\"grid-column:1/-1\"></p></fieldset><div class=\"wr-ok\" id=\"wrOk\" role=\"status\"><div class=\"wr-tick\"><svg viewBox=\"0 0 48 48\"><path d=\"M12 25l8 8 16-17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\"/></svg></div><h3>Request received</h3><p>A manager will contact you during working hours (Mon–Sat, 09:00–18:00) and explain what to do next.</p><span class=\"wr-id\" id=\"wrId\">№ 0000<small>Example</small></span></div></form></div></div></section><section class=\"wr-cont\" id=\"wr-contacts\"><div class=\"wrap\"><div class=\"sec-head\"><div><span class=\"eyebrow\">Contacts</span><h2 class=\"h-section\" style=\"margin-top:18px\">We are <em>here for you</em></h2></div><p class=\"lead\">The hotline takes requests for returns, exchanges and warranty service.</p></div><div class=\"wr-cont-grid\"><div class=\"wr-cont-card\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M15 7h6l3 9-4 3a24 24 0 0 0 9 9l3-4 9 3v6c0 2-2 4-4 4C22 37 11 26 11 11c0-2 2-4 4-4z\"/></g></svg><small>Hotline</small><a href=\"tel:+998712311221\">+998 71 231 12 21</a></div><div class=\"wr-cont-card\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8 10h32v22H20l-8 7v-7H8z\"/><path d=\"M15 19h18M15 25h11\"/></g></svg><small>E-mail</small><a href=\"mailto:info@kashlux.uz\">info@kashlux.uz</a></div><div class=\"wr-cont-card\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M24 43s14-13 14-24a14 14 0 0 0-28 0c0 11 14 24 14 24z\"/><circle cx=\"24\" cy=\"19\" r=\"5\"/></g></svg><small>Showrooms</small><a href=\"/contact\">Showroom addresses</a></div><div class=\"wr-cont-card\"><svg viewBox=\"0 0 48 48\"><g fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"24\" cy=\"24\" r=\"17\"/><path d=\"M24 14v11l7 4\"/></g></svg><small>Opening hours</small><b>Mon–Sat, 09:00–18:00</b></div></div></div></section><section class=\"wr-cta\"><div class=\"wrap\"><div class=\"wr-cta-in\"><div><h2>Buy <em>with confidence</em>: original products with a warranty</h2><p>Official brands, verified documents and help after purchase. Choose equipment in the catalog or at a showroom.</p></div><div class=\"wr-cta-btns\"><a href=\"/category/all-products\" class=\"btn btn-orange kl-magnet\">Go to catalog <svg class=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M6 18L18 6M8 6h10v10\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.8\"/></svg></a><a href=\"/partners\" class=\"btn btn-line\">Our brands</a></div></div></div></section>\n"}},"js":{"ru":{"page":["\nconst hdr=document.getElementById('hdr');\nconst onScroll=()=>hdr.classList.toggle('solid',scrollY>10);\naddEventListener('scroll',onScroll,{passive:true});onScroll();\nconst drawer=document.getElementById('drawer');\ndocument.getElementById('burger').onclick=()=>drawer.classList.add('open');\ndocument.getElementById('close').onclick=()=>drawer.classList.remove('open');\ndrawer.querySelectorAll('a').forEach(a=>a.onclick=()=>drawer.classList.remove('open'));\ndocument.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.lang button').forEach(x=>x.classList.remove('on'));b.classList.add('on')});\n","\n(function(){\n  /* --- tabs --- */\n  const tabs=[...document.querySelectorAll('.wr-tab')];\n  function sel(t){tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;if(on){p.classList.remove('wr-anim');void p.offsetWidth;p.classList.add('wr-anim');}});}\n  tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{let j=null;if(e.key==='ArrowRight')j=(i+1)%tabs.length;if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;if(j!==null){e.preventDefault();sel(tabs[j]);tabs[j].focus();}});});\n\n  /* --- \"can I return?\" checker --- */\n  const body=document.getElementById('wrQBody'), dots=[...document.querySelectorAll('.wr-dots i')], back=document.getElementById('wrQBack');\n  let ans=[];\n  const ICO_OK='<svg viewBox=\"0 0 48 48\"><path d=\"M12 25l8 8 16-17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\"/></svg>';\n  const ICO_NO='<svg viewBox=\"0 0 48 48\"><path d=\"M14 14l20 20M34 14L14 34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\"/></svg>';\n  function days(){return ans[0]?7:14}\n  const Q=[\n    ()=>({t:'Вы покупали товар онлайн?',d:'Срок зависит от способа покупки: 7 дней для онлайн-заказов, 14 дней для покупок в магазине.',y:'Да, онлайн',n:'Нет, в магазине'}),\n    ()=>({t:'С момента получения прошло не больше '+days()+' дней?',d:ans[0]?'Для онлайн-заказов срок отсчитывается с даты получения.':'Для покупок в шоуруме срок — 14 дней.',y:'Да',n:'Нет, больше'}),\n    ()=>({t:'Товар не устанавливали и не подключали?',d:'Принимаем изделия, которые не подключали и которые сохранили все товарные свойства.',y:'Не устанавливали',n:'Уже установлен'}),\n    ()=>({t:'Сохранены товарный вид, упаковка и документы?',d:'Товарный и кассовый чеки, гарантийный талон, оригинальная упаковка.',y:'Да, всё есть',n:'Не полностью'})\n  ];\n  function render(){\n    dots.forEach((d,i)=>d.classList.toggle('on',i<ans.length+ (ans.length<4&&!verdict()?1:0)));\n    back.disabled=ans.length===0;\n    const v=verdict();\n    if(v){\n      dots.forEach(d=>d.classList.add('on'));\n      body.innerHTML='<div class=\"wr-res '+v.k+'\"><div class=\"wr-verdict\"><i>'+(v.k==='ok'?ICO_OK:ICO_NO)+'</i>'+v.t+'</div><p>'+v.d+'</p><div class=\"wr-acts\">'+v.a+'</div></div>';\n      return;\n    }\n    const q=Q[ans.length]();\n    body.innerHTML='<div class=\"wr-q\"><small>ВОПРОС '+(ans.length+1)+' ИЗ 4</small><h3>'+q.t+'</h3><p>'+q.d+'</p><div class=\"wr-ans\"><button type=\"button\" data-a=\"1\">'+q.y+'</button><button type=\"button\" data-a=\"0\">'+q.n+'</button></div></div>';\n    body.querySelectorAll('[data-a]').forEach(b=>b.addEventListener('click',()=>{ans.push(b.dataset.a==='1');render();const f=body.querySelector('button');if(f)f.focus({preventScroll:true});}));\n  }\n  const CALL='<a href=\"tel:+998712311221\" class=\"btn btn-orange\">Позвонить <svg class=\"arrow\"><use href=\"#i-arrow\"/></svg></a>';\n  function verdict(){\n    if(ans.length>=2&&!ans[1])return{k:'no',t:'Срок возврата истёк',d:'Вернуть товар можно в течение '+days()+' дней. Если обнаружен дефект, действует гарантия производителя. Позвоните нам или обратитесь в сервисный центр бренда.',a:CALL+'<a href=\"#wr-gar\" class=\"btn btn-line\">О гарантии</a>'};\n    if(ans.length>=3&&!ans[2])return{k:'no',t:'Возврат вряд ли возможен',d:'Установленные и подключённые изделия возврату не подлежат. Если товар неисправен, это гарантийный случай. Мы поможем обратиться в сервисный центр.',a:CALL+'<a href=\"#wr-form\" class=\"btn btn-line\">Гарантийная заявка</a>'};\n    if(ans.length>=4&&!ans[3])return{k:'no',t:'Рассмотрим индивидуально',d:'Без упаковки или документов вернуть товар можно не всегда. Опишите ситуацию в заявке. Менеджер рассмотрит ваш случай.',a:'<a href=\"#wr-form\" class=\"btn btn-orange\">Оформить заявку <svg class=\"arrow\"><use href=\"#i-arrow\"/></svg></a>'};\n    if(ans.length>=4)return{k:'ok',t:'Да, можно вернуть',d:'Ваш случай подходит под условия возврата и обмена. Оформите заявку. Менеджер подтвердит детали и расскажет, как передать товар.',a:'<a href=\"#wr-form\" class=\"btn btn-orange\">Оформить заявку <svg class=\"arrow\"><use href=\"#i-arrow\"/></svg></a>'};\n    return null;\n  }\n  back.addEventListener('click',()=>{ans.pop();render();});\n  document.getElementById('wrQReset').addEventListener('click',()=>{ans=[];render();});\n  render();\n\n  /* --- phone mask --- */\n  function mask(el){\n    const fmt=()=>{let d=el.value.replace(/\\D/g,'');if(d.startsWith('998'))d=d.slice(3);d=d.slice(0,9);\n      let o='+998';if(d.length)o+=' '+d.slice(0,2);if(d.length>2)o+=' '+d.slice(2,5);if(d.length>5)o+=' '+d.slice(5,7);if(d.length>7)o+=' '+d.slice(7,9);el.value=d.length?o:'';};\n    el.addEventListener('input',fmt);el.addEventListener('focus',()=>{if(!el.value)el.value='+998 ';});el.addEventListener('blur',()=>{if(el.value.trim()==='+998')el.value='';});\n  }\n  const phone=document.getElementById('wrPhone');mask(phone);\n\n  /* --- return request stepper --- */\n  const form=document.getElementById('wrForm'), steps=[...form.querySelectorAll('.wr-fs')], nav=[...document.querySelectorAll('#wrStepsNav li')], prog=document.getElementById('wrProg');\n  const date=document.getElementById('wrDate');const today=new Date();date.max=today.toISOString().slice(0,10);\n  let cur=0;\n  function valid(step){\n    let ok=true;\n    step.querySelectorAll('[required]').forEach(el=>{\n      let good=el.value.trim()!=='';\n      if(el===phone)good=phone.value.replace(/\\D/g,'').length===12;\n      el.closest('.wr-f').classList.toggle('err',!good);\n      if(!good&&ok){el.focus();ok=false;}\n    });\n    return ok;\n  }\n  form.querySelectorAll('[required]').forEach(el=>el.addEventListener('input',()=>el.closest('.wr-f').classList.remove('err')));\n  form.querySelectorAll('select[required]').forEach(el=>el.addEventListener('change',()=>el.closest('.wr-f').classList.remove('err')));\n  function go(n){\n    steps[cur].hidden=true;cur=n;steps[cur].hidden=false;steps[cur].classList.remove('wr-anim');void steps[cur].offsetWidth;steps[cur].classList.add('wr-anim');\n    nav.forEach((li,i)=>{li.classList.toggle('on',i===cur);li.classList.toggle('done',i<cur);});\n    prog.style.width=((cur+1)/3*100)+'%';\n    const f=steps[cur].querySelector('input,select,textarea');if(f)f.focus({preventScroll:true});\n  }\n  form.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>{if(valid(steps[cur]))go(cur+1);}));\n  form.querySelectorAll('[data-prev]').forEach(b=>b.addEventListener('click',()=>go(cur-1)));\n  form.addEventListener('submit',e=>{\n    e.preventDefault();if(!valid(steps[cur]))return;\n    steps.forEach(s=>s.hidden=true);form.querySelector('.wr-prog').hidden=true;\n    nav.forEach(li=>{li.classList.remove('on');li.classList.add('done');});\n    document.getElementById('wrId').firstChild.textContent='№ '+(Math.floor(Math.random()*9000)+1000)+' ';\n    document.getElementById('wrOk').classList.add('show');\n  });\n\n  /* --- photo previews (local only) --- */\n  const files=document.getElementById('wrFiles'), thumbs=document.getElementById('wrThumbs'), drop=document.getElementById('wrDrop');\n  files.addEventListener('change',()=>{thumbs.innerHTML='';[...files.files].slice(0,5).forEach(f=>{if(!f.type.startsWith('image/'))return;const i=document.createElement('img');i.alt='Фото: '+f.name;i.src=URL.createObjectURL(f);thumbs.appendChild(i);});\n    drop.querySelector('b').textContent=files.files.length?('Выбрано файлов: '+Math.min(files.files.length,5)):'Перетащите фото или выберите файлы';});\n  ['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,()=>drop.classList.add('over')));\n  ['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,()=>drop.classList.remove('over')));\n})();\n"]},"uz":{"page":["\nconst hdr=document.getElementById('hdr');\nconst onScroll=()=>hdr.classList.toggle('solid',scrollY>10);\naddEventListener('scroll',onScroll,{passive:true});onScroll();\nconst drawer=document.getElementById('drawer');\ndocument.getElementById('burger').onclick=()=>drawer.classList.add('open');\ndocument.getElementById('close').onclick=()=>drawer.classList.remove('open');\ndrawer.querySelectorAll('a').forEach(a=>a.onclick=()=>drawer.classList.remove('open'));\ndocument.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.lang button').forEach(x=>x.classList.remove('on'));b.classList.add('on')});\n","\n(function(){\n  /* --- tabs --- */\n  const tabs=[...document.querySelectorAll('.wr-tab')];\n  function sel(t){tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;if(on){p.classList.remove('wr-anim');void p.offsetWidth;p.classList.add('wr-anim');}});}\n  tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{let j=null;if(e.key==='ArrowRight')j=(i+1)%tabs.length;if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;if(j!==null){e.preventDefault();sel(tabs[j]);tabs[j].focus();}});});\n\n  /* --- \"can I return?\" checker --- */\n  const body=document.getElementById('wrQBody'), dots=[...document.querySelectorAll('.wr-dots i')], back=document.getElementById('wrQBack');\n  let ans=[];\n  const ICO_OK='<svg viewBox=\"0 0 48 48\"><path d=\"M12 25l8 8 16-17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\"/></svg>';\n  const ICO_NO='<svg viewBox=\"0 0 48 48\"><path d=\"M14 14l20 20M34 14L14 34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\"/></svg>';\n  function days(){return ans[0]?7:14}\n  const Q=[\n    ()=>({t:'Tovarni onlayn xarid qilganmisiz?',d:'Muddat xarid usuliga boğliq: onlayn buyurtmalar uçun 7 kun, dökondagi xaridlar uçun 14 kun.',y:'Ha, onlayn',n:'Yöq, dökonda'}),\n    ()=>({t:'Qabul qilganingizdan beri köpi bilan '+days()+' kun ötdimi?',d:ans[0]?'Onlayn buyurtmalar uçun muddat qabul qilingan sanadan boşlab hisoblanadi.':'Şourumdagi xaridlar uçun muddat — 14 kun.',y:'Ha',n:'Yöq, köproq'}),\n    ()=>({t:'Tovar örnatilmagan va ulanmaganmi?',d:'Ulanmagan va barça tovar xususiyatlarini saqlagan mahsulotlarni qabul qilamiz.',y:'Örnatilmagan',n:'Allaqaçon örnatilgan'}),\n    ()=>({t:'Tovar körinişi, qadoq va hujjatlar saqlanganmi?',d:'Tovar va kassa çeklari, kafolat taloni, asl qadoq.',y:'Ha, hammasi bor',n:'Töliq emas'})\n  ];\n  function render(){\n    dots.forEach((d,i)=>d.classList.toggle('on',i<ans.length+ (ans.length<4&&!verdict()?1:0)));\n    back.disabled=ans.length===0;\n    const v=verdict();\n    if(v){\n      dots.forEach(d=>d.classList.add('on'));\n      body.innerHTML='<div class=\"wr-res '+v.k+'\"><div class=\"wr-verdict\"><i>'+(v.k==='ok'?ICO_OK:ICO_NO)+'</i>'+v.t+'</div><p>'+v.d+'</p><div class=\"wr-acts\">'+v.a+'</div></div>';\n      return;\n    }\n    const q=Q[ans.length]();\n    body.innerHTML='<div class=\"wr-q\"><small>SAVOL '+(ans.length+1)+' / 4</small><h3>'+q.t+'</h3><p>'+q.d+'</p><div class=\"wr-ans\"><button type=\"button\" data-a=\"1\">'+q.y+'</button><button type=\"button\" data-a=\"0\">'+q.n+'</button></div></div>';\n    body.querySelectorAll('[data-a]').forEach(b=>b.addEventListener('click',()=>{ans.push(b.dataset.a==='1');render();const f=body.querySelector('button');if(f)f.focus({preventScroll:true});}));\n  }\n  const CALL='<a href=\"tel:+998712311221\" class=\"btn btn-orange\">Qönğiroq qiliş <svg class=\"arrow\"><use href=\"#i-arrow\"/></svg></a>';\n  function verdict(){\n    if(ans.length>=2&&!ans[1])return{k:'no',t:'Qaytariş muddati tugagan',d:'Tovarni qaytariş muddati: '+days()+' kun. Agar nuqson aniqlansa, işlab çiqaruvçi kafolati amal qiladi. Bizga qönğiroq qiling yoki brendning servis markaziga murojaat qiling.',a:CALL+'<a href=\"#wr-gar\" class=\"btn btn-line\">Kafolat haqida</a>'};\n    if(ans.length>=3&&!ans[2])return{k:'no',t:'Qaytariş, ehtimol, mumkin emas',d:'Örnatilgan va ulangan mahsulotlar qaytarib olinmaydi. Agar tovar nosoz bölsa, bu kafolat holati. Servis markaziga murojaat qilişda yordam beramiz.',a:CALL+'<a href=\"#wr-form\" class=\"btn btn-line\">Kafolat arizasi</a>'};\n    if(ans.length>=4&&!ans[3])return{k:'no',t:'Alohida körib çiqamiz',d:'Qadoq yoki hujjatlarsiz tovarni qaytariş har doim ham mumkin emas. Arizada vaziyatni tasvirlab bering. Menejer holatingizni körib çiqadi.',a:'<a href=\"#wr-form\" class=\"btn btn-orange\">Ariza qoldiriş <svg class=\"arrow\"><use href=\"#i-arrow\"/></svg></a>'};\n    if(ans.length>=4)return{k:'ok',t:'Ha, qaytariş mumkin',d:'Holatingiz qaytariş va almaştiriş şartlariga mos keladi. Ariza qoldiring. Menejer tafsilotlarni tasdiqlaydi va tovarni qanday topşirişni aytadi.',a:'<a href=\"#wr-form\" class=\"btn btn-orange\">Ariza qoldiriş <svg class=\"arrow\"><use href=\"#i-arrow\"/></svg></a>'};\n    return null;\n  }\n  back.addEventListener('click',()=>{ans.pop();render();});\n  document.getElementById('wrQReset').addEventListener('click',()=>{ans=[];render();});\n  render();\n\n  /* --- phone mask --- */\n  function mask(el){\n    const fmt=()=>{let d=el.value.replace(/\\D/g,'');if(d.startsWith('998'))d=d.slice(3);d=d.slice(0,9);\n      let o='+998';if(d.length)o+=' '+d.slice(0,2);if(d.length>2)o+=' '+d.slice(2,5);if(d.length>5)o+=' '+d.slice(5,7);if(d.length>7)o+=' '+d.slice(7,9);el.value=d.length?o:'';};\n    el.addEventListener('input',fmt);el.addEventListener('focus',()=>{if(!el.value)el.value='+998 ';});el.addEventListener('blur',()=>{if(el.value.trim()==='+998')el.value='';});\n  }\n  const phone=document.getElementById('wrPhone');mask(phone);\n\n  /* --- return request stepper --- */\n  const form=document.getElementById('wrForm'), steps=[...form.querySelectorAll('.wr-fs')], nav=[...document.querySelectorAll('#wrStepsNav li')], prog=document.getElementById('wrProg');\n  const date=document.getElementById('wrDate');const today=new Date();date.max=today.toISOString().slice(0,10);\n  let cur=0;\n  function valid(step){\n    let ok=true;\n    step.querySelectorAll('[required]').forEach(el=>{\n      let good=el.value.trim()!=='';\n      if(el===phone)good=phone.value.replace(/\\D/g,'').length===12;\n      el.closest('.wr-f').classList.toggle('err',!good);\n      if(!good&&ok){el.focus();ok=false;}\n    });\n    return ok;\n  }\n  form.querySelectorAll('[required]').forEach(el=>el.addEventListener('input',()=>el.closest('.wr-f').classList.remove('err')));\n  form.querySelectorAll('select[required]').forEach(el=>el.addEventListener('change',()=>el.closest('.wr-f').classList.remove('err')));\n  function go(n){\n    steps[cur].hidden=true;cur=n;steps[cur].hidden=false;steps[cur].classList.remove('wr-anim');void steps[cur].offsetWidth;steps[cur].classList.add('wr-anim');\n    nav.forEach((li,i)=>{li.classList.toggle('on',i===cur);li.classList.toggle('done',i<cur);});\n    prog.style.width=((cur+1)/3*100)+'%';\n    const f=steps[cur].querySelector('input,select,textarea');if(f)f.focus({preventScroll:true});\n  }\n  form.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>{if(valid(steps[cur]))go(cur+1);}));\n  form.querySelectorAll('[data-prev]').forEach(b=>b.addEventListener('click',()=>go(cur-1)));\n  form.addEventListener('submit',e=>{\n    e.preventDefault();if(!valid(steps[cur]))return;\n    steps.forEach(s=>s.hidden=true);form.querySelector('.wr-prog').hidden=true;\n    nav.forEach(li=>{li.classList.remove('on');li.classList.add('done');});\n    document.getElementById('wrId').firstChild.textContent='№ '+(Math.floor(Math.random()*9000)+1000)+' ';\n    document.getElementById('wrOk').classList.add('show');\n  });\n\n  /* --- photo previews (local only) --- */\n  const files=document.getElementById('wrFiles'), thumbs=document.getElementById('wrThumbs'), drop=document.getElementById('wrDrop');\n  files.addEventListener('change',()=>{thumbs.innerHTML='';[...files.files].slice(0,5).forEach(f=>{if(!f.type.startsWith('image/'))return;const i=document.createElement('img');i.alt='Rasm: '+f.name;i.src=URL.createObjectURL(f);thumbs.appendChild(i);});\n    drop.querySelector('b').textContent=files.files.length?('Tanlangan fayllar: '+Math.min(files.files.length,5)):'Rasmni şu yerga torting yoki fayllarni tanlang';});\n  ['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,()=>drop.classList.add('over')));\n  ['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,()=>drop.classList.remove('over')));\n})();\n"]},"en":{"page":["\nconst hdr=document.getElementById('hdr');\nconst onScroll=()=>hdr.classList.toggle('solid',scrollY>10);\naddEventListener('scroll',onScroll,{passive:true});onScroll();\nconst drawer=document.getElementById('drawer');\ndocument.getElementById('burger').onclick=()=>drawer.classList.add('open');\ndocument.getElementById('close').onclick=()=>drawer.classList.remove('open');\ndrawer.querySelectorAll('a').forEach(a=>a.onclick=()=>drawer.classList.remove('open'));\ndocument.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>{document.querySelectorAll('.lang button').forEach(x=>x.classList.remove('on'));b.classList.add('on')});\n","\n(function(){\n  /* --- tabs --- */\n  const tabs=[...document.querySelectorAll('.wr-tab')];\n  function sel(t){tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;const p=document.getElementById(x.getAttribute('aria-controls'));p.hidden=!on;if(on){p.classList.remove('wr-anim');void p.offsetWidth;p.classList.add('wr-anim');}});}\n  tabs.forEach((t,i)=>{t.addEventListener('click',()=>sel(t));t.addEventListener('keydown',e=>{let j=null;if(e.key==='ArrowRight')j=(i+1)%tabs.length;if(e.key==='ArrowLeft')j=(i-1+tabs.length)%tabs.length;if(j!==null){e.preventDefault();sel(tabs[j]);tabs[j].focus();}});});\n\n  /* --- \"can I return?\" checker --- */\n  const body=document.getElementById('wrQBody'), dots=[...document.querySelectorAll('.wr-dots i')], back=document.getElementById('wrQBack');\n  let ans=[];\n  const ICO_OK='<svg viewBox=\"0 0 48 48\"><path d=\"M12 25l8 8 16-17\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\"/></svg>';\n  const ICO_NO='<svg viewBox=\"0 0 48 48\"><path d=\"M14 14l20 20M34 14L14 34\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"5\"/></svg>';\n  function days(){return ans[0]?7:14}\n  const Q=[\n    ()=>({t:'Did you buy the product online?',d:'The period depends on how you bought it: 7 days for online orders, 14 days for in-store purchases.',y:'Yes, online',n:'No, in store'}),\n    ()=>({t:'Did you receive it no more than '+days()+' days ago?',d:ans[0]?'For online orders, the period starts from the date of receipt.':'For showroom purchases, the period is 14 days.',y:'Yes',n:'No, more'}),\n    ()=>({t:'Was the product installed or connected?',d:'We accept products that have not been connected and have kept all their product properties.',y:'Not installed',n:'Already installed'}),\n    ()=>({t:'Are the appearance, packaging and documents preserved?',d:'Sales receipt, cash receipt, warranty card, original packaging.',y:'Yes, all of it',n:'Not completely'})\n  ];\n  function render(){\n    dots.forEach((d,i)=>d.classList.toggle('on',i<ans.length+ (ans.length<4&&!verdict()?1:0)));\n    back.disabled=ans.length===0;\n    const v=verdict();\n    if(v){\n      dots.forEach(d=>d.classList.add('on'));\n      body.innerHTML='<div class=\"wr-res '+v.k+'\"><div class=\"wr-verdict\"><i>'+(v.k==='ok'?ICO_OK:ICO_NO)+'</i>'+v.t+'</div><p>'+v.d+'</p><div class=\"wr-acts\">'+v.a+'</div></div>';\n      return;\n    }\n    const q=Q[ans.length]();\n    body.innerHTML='<div class=\"wr-q\"><small>QUESTION '+(ans.length+1)+' OF 4</small><h3>'+q.t+'</h3><p>'+q.d+'</p><div class=\"wr-ans\"><button type=\"button\" data-a=\"1\">'+q.y+'</button><button type=\"button\" data-a=\"0\">'+q.n+'</button></div></div>';\n    body.querySelectorAll('[data-a]').forEach(b=>b.addEventListener('click',()=>{ans.push(b.dataset.a==='1');render();const f=body.querySelector('button');if(f)f.focus({preventScroll:true});}));\n  }\n  const CALL='<a href=\"tel:+998712311221\" class=\"btn btn-orange\">Call <svg class=\"arrow\"><use href=\"#i-arrow\"/></svg></a>';\n  function verdict(){\n    if(ans.length>=2&&!ans[1])return{k:'no',t:'The return period has expired',d:'You can return a product within '+days()+' days. If a defect is found, the manufacturer’s warranty applies. Call us or contact the brand’s service center.',a:CALL+'<a href=\"#wr-gar\" class=\"btn btn-line\">About the warranty</a>'};\n    if(ans.length>=3&&!ans[2])return{k:'no',t:'A return is unlikely',d:'Installed and connected products cannot be returned. If the product is faulty, it is a warranty case. We will help you contact the service center.',a:CALL+'<a href=\"#wr-form\" class=\"btn btn-line\">Warranty request</a>'};\n    if(ans.length>=4&&!ans[3])return{k:'no',t:'We will review it individually',d:'Without packaging or documents, a return is not always possible. Describe the situation in your request. A manager will review your case.',a:'<a href=\"#wr-form\" class=\"btn btn-orange\">Send a request <svg class=\"arrow\"><use href=\"#i-arrow\"/></svg></a>'};\n    if(ans.length>=4)return{k:'ok',t:'Yes, you can return it',d:'Your case meets the return and exchange terms. Send a request. A manager will confirm the details and explain how to hand over the product.',a:'<a href=\"#wr-form\" class=\"btn btn-orange\">Send a request <svg class=\"arrow\"><use href=\"#i-arrow\"/></svg></a>'};\n    return null;\n  }\n  back.addEventListener('click',()=>{ans.pop();render();});\n  document.getElementById('wrQReset').addEventListener('click',()=>{ans=[];render();});\n  render();\n\n  /* --- phone mask --- */\n  function mask(el){\n    const fmt=()=>{let d=el.value.replace(/\\D/g,'');if(d.startsWith('998'))d=d.slice(3);d=d.slice(0,9);\n      let o='+998';if(d.length)o+=' '+d.slice(0,2);if(d.length>2)o+=' '+d.slice(2,5);if(d.length>5)o+=' '+d.slice(5,7);if(d.length>7)o+=' '+d.slice(7,9);el.value=d.length?o:'';};\n    el.addEventListener('input',fmt);el.addEventListener('focus',()=>{if(!el.value)el.value='+998 ';});el.addEventListener('blur',()=>{if(el.value.trim()==='+998')el.value='';});\n  }\n  const phone=document.getElementById('wrPhone');mask(phone);\n\n  /* --- return request stepper --- */\n  const form=document.getElementById('wrForm'), steps=[...form.querySelectorAll('.wr-fs')], nav=[...document.querySelectorAll('#wrStepsNav li')], prog=document.getElementById('wrProg');\n  const date=document.getElementById('wrDate');const today=new Date();date.max=today.toISOString().slice(0,10);\n  let cur=0;\n  function valid(step){\n    let ok=true;\n    step.querySelectorAll('[required]').forEach(el=>{\n      let good=el.value.trim()!=='';\n      if(el===phone)good=phone.value.replace(/\\D/g,'').length===12;\n      el.closest('.wr-f').classList.toggle('err',!good);\n      if(!good&&ok){el.focus();ok=false;}\n    });\n    return ok;\n  }\n  form.querySelectorAll('[required]').forEach(el=>el.addEventListener('input',()=>el.closest('.wr-f').classList.remove('err')));\n  form.querySelectorAll('select[required]').forEach(el=>el.addEventListener('change',()=>el.closest('.wr-f').classList.remove('err')));\n  function go(n){\n    steps[cur].hidden=true;cur=n;steps[cur].hidden=false;steps[cur].classList.remove('wr-anim');void steps[cur].offsetWidth;steps[cur].classList.add('wr-anim');\n    nav.forEach((li,i)=>{li.classList.toggle('on',i===cur);li.classList.toggle('done',i<cur);});\n    prog.style.width=((cur+1)/3*100)+'%';\n    const f=steps[cur].querySelector('input,select,textarea');if(f)f.focus({preventScroll:true});\n  }\n  form.querySelectorAll('[data-next]').forEach(b=>b.addEventListener('click',()=>{if(valid(steps[cur]))go(cur+1);}));\n  form.querySelectorAll('[data-prev]').forEach(b=>b.addEventListener('click',()=>go(cur-1)));\n  form.addEventListener('submit',e=>{\n    e.preventDefault();if(!valid(steps[cur]))return;\n    steps.forEach(s=>s.hidden=true);form.querySelector('.wr-prog').hidden=true;\n    nav.forEach(li=>{li.classList.remove('on');li.classList.add('done');});\n    document.getElementById('wrId').firstChild.textContent='№ '+(Math.floor(Math.random()*9000)+1000)+' ';\n    document.getElementById('wrOk').classList.add('show');\n  });\n\n  /* --- photo previews (local only) --- */\n  const files=document.getElementById('wrFiles'), thumbs=document.getElementById('wrThumbs'), drop=document.getElementById('wrDrop');\n  files.addEventListener('change',()=>{thumbs.innerHTML='';[...files.files].slice(0,5).forEach(f=>{if(!f.type.startsWith('image/'))return;const i=document.createElement('img');i.alt='Photo: '+f.name;i.src=URL.createObjectURL(f);thumbs.appendChild(i);});\n    drop.querySelector('b').textContent=files.files.length?('Files selected: '+Math.min(files.files.length,5)):'Drag photos here or select files';});\n  ['dragenter','dragover'].forEach(ev=>drop.addEventListener(ev,()=>drop.classList.add('over')));\n  ['dragleave','drop'].forEach(ev=>drop.addEventListener(ev,()=>drop.classList.remove('over')));\n})();\n"]}}};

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
