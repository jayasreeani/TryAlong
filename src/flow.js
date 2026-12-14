  /* Try Along Learning Library: unified 4-screen redesign (Home -> Course Modules -> Module Lessons -> Lesson Player) */
  (function () {
    if (!document.getElementById("taLibFonts")) {
      var fl = document.createElement("link");
      fl.id = "taLibFonts";
      fl.rel = "stylesheet";
      fl.href = "https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700;800&family=Manrope:wght@500;600;700;800&display=swap";
      document.head.appendChild(fl);
    }
    var st = document.createElement("style");
    st.id = "taLibCss";
    st.textContent = [
      /* Unified Try Along Light Theme Tokens for Learning Library & Lesson Player */
      'html[data-theme="light"]{--bg:#F6F5FF;--panel:#FFFFFF;--panel2:#F1EFFA;--edge:#E4E1F7;--ink:#15123F;--muted:#6B6896;--dim:#8A86AD;--cyan:#5B3DF5;--violet:#5B3DF5;--amber:#B45309;--green:#19B38A;--red:#D93850;--sh1:#FFFFFF;--sh2:#FFFFFF;--shline:#E4E1F7;--shglass:rgba(255,255,255,.94);--shpill:#4B4778;--shsoft:#5B3DF5;--onv:#FFFFFF;--shk:#5B3DF5;--shhi:rgba(91,61,245,.06);--shcont:linear-gradient(125deg,#15123F 0%,#2A1D8F 58%,#5B3DF5 100%);--shcontb:transparent;--shbtn:#5B3DF5;--shbtnt:#FFFFFF}',
      'html[data-theme="light"] body{background:#F6F5FF;background-image:none;font-family:"Manrope","Segoe UI",system-ui,sans-serif;color:#1B1740;-webkit-font-smoothing:antialiased}',
      'html[data-theme="light"] h1,html[data-theme="light"] h2,html[data-theme="light"] h3,html[data-theme="light"] h4,html[data-theme="light"] .brand b,html[data-theme="light"] .stat b{font-family:"Bricolage Grotesque","Manrope",sans-serif;letter-spacing:-.02em}',

      /* Hide legacy SkillHub topbar when unified Try Along shell is shown on Learning Library screens */
      '.app.home.ta-on #shTop{display:none!important}',
      '.app.home.ta-on main{max-width:none;margin:0;padding:0;width:100%}',
      '#dx .logo::after{content:none!important;display:none!important}',
      '.dash .dsec,.dash .kgrid,.dash #kmods{display:none}',

      /* Unified Try Along Sidebar + Canvas Shell (Screens 1, 2, 3) */
      '.ta-shell{display:grid;grid-template-columns:248px minmax(0,1fr);min-height:100vh;background:#F6F5FF;color:#1B1740}',
      '.ta-sb{background:#FFFFFF;border-right:1px solid #E4E1F7;padding:24px 16px 20px;display:flex;flex-direction:column;gap:8px;position:sticky;top:0;height:100vh;overflow-y:auto}',
      '.ta-brand{display:flex;align-items:center;gap:11px;padding:4px 8px 18px;border:0;background:none;text-align:left;width:100%;cursor:pointer}',
      '.ta-brand .ta-lg{width:40px;height:40px;border-radius:13px;background:linear-gradient(135deg,#5B3DF5,#7C5CFF);color:#FFFFFF;display:grid;place-items:center;box-shadow:0 6px 16px rgba(91,61,245,.28);flex:none}',
      '.ta-brand b{display:block;font:800 18px/1.1 "Bricolage Grotesque",Manrope,sans-serif;color:#15123F}',
      '.ta-brand small{display:block;font-size:11px;font-weight:700;color:#6B6896;margin-top:2px}',
      '.ta-nav{display:flex;flex-direction:column;gap:4px}',
      '.ta-mi{display:flex;align-items:center;gap:11px;width:100%;border:0;background:transparent;padding:11px 14px;border-radius:14px;font:700 14px Manrope,sans-serif;color:#4B4778;text-align:left;cursor:pointer;transition:background .15s,color .15s}',
      '.ta-mi:hover{background:#F6F5FF;color:#15123F}',
      '.ta-mi.on{background:linear-gradient(135deg,#5B3DF5,#7C5CFF);color:#FFFFFF;box-shadow:0 8px 18px rgba(91,61,245,.26)}',
      '.ta-mi svg{flex:none}',
      '.ta-sb-foot{margin-top:auto;background:linear-gradient(135deg,#15123F,#261E6B);color:#FFFFFF;border-radius:18px;padding:16px;box-shadow:0 12px 26px rgba(21,18,63,.16)}',
      '.ta-sb-foot .ta-sp{color:#FFD84D;display:inline-flex;margin-bottom:4px}',
      '.ta-sb-foot small{display:block;font-size:11.5px;color:rgba(255,255,255,.78);font-weight:600;line-height:1.35}',
      '.ta-sb-foot b{display:block;font:800 17px "Bricolage Grotesque",Manrope,sans-serif;color:#FFD84D;margin-top:2px}',

      /* Canvas & Top Bar */
      '.ta-main{padding:26px clamp(18px,3.6vw,42px) 48px;max-width:1160px;width:100%;min-width:0;display:flex;flex-direction:column;gap:22px}',
      '.ta-top{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}',
      '.ta-top h1{font:800 clamp(26px,3vw,32px)/1.1 "Bricolage Grotesque",Manrope,sans-serif;color:#15123F;margin:0}',
      '.ta-top p{margin:4px 0 0;font-size:14px;font-weight:600;color:#6B6896}',
      '.ta-top-r{display:flex;align-items:center;gap:9px;flex-wrap:wrap}',
      '.ta-tbtn{display:inline-flex;align-items:center;gap:6px;border:1.5px solid #E4E1F7;background:#FFFFFF;color:#1B1740;font:700 13px Manrope,sans-serif;padding:8px 14px;border-radius:999px;cursor:pointer;transition:border-color .15s,background .15s}',
      '.ta-tbtn:hover{border-color:#5B3DF5;color:#5B3DF5}',
      '.ta-tbtn.v{background:#ECE8FF;border-color:#DDD8F5;color:#2A1D8F;font-weight:800}',
      '.ta-pts{background:#FFF4CC;color:#6B4A00;font:800 13px Manrope,sans-serif;padding:8px 14px;border-radius:999px}',
      '.ta-av{width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#5B3DF5,#7C5CFF);color:#FFFFFF;border:0;display:grid;place-items:center;font:800 13px "Bricolage Grotesque",Manrope,sans-serif;cursor:pointer}',

      /* Shared Try Along Pills, Chips & Buttons */
      '.ta-chip{display:inline-flex;align-items:center;gap:6px;background:#FFD84D;color:#15123F;font:800 12px Manrope,sans-serif;padding:5px 12px;border-radius:999px}',
      '.ta-pill{display:inline-flex;align-items:center;gap:5px;font:800 12px Manrope,sans-serif;padding:5px 11px;border-radius:999px;white-space:nowrap}',
      '.ta-pill.v{background:#ECE8FF;color:#2A1D8F}',
      '.ta-pill.g{background:#D9F6EA;color:#0B6B51}',
      '.ta-pill.y{background:#FFF8E6;color:#6B4A00;border:1px solid #EFE0B4}',
      '.ta-pill.m{background:#F1EFFA;color:#6B6896}',
      '.ta-cta{display:inline-flex;align-items:center;gap:8px;border:0;border-radius:999px;padding:12px 22px;font:800 14.5px Manrope,sans-serif;background:#FFD84D;color:#15123F;cursor:pointer;box-shadow:0 10px 22px rgba(255,216,77,.28);transition:transform .12s,filter .12s}',
      '.ta-cta:hover{transform:translateY(-1px);filter:brightness(1.03)}',
      '.ta-cta.v{background:#5B3DF5;color:#FFFFFF;box-shadow:0 10px 22px rgba(91,61,245,.26)}',
      '.ta-cta-sec{display:inline-flex;align-items:center;gap:7px;border:1.5px solid rgba(255,255,255,.28);border-radius:999px;padding:11px 18px;font:700 13.5px Manrope,sans-serif;background:rgba(255,255,255,.1);color:#FFFFFF;cursor:pointer}',
      '.ta-cta-sec:hover{background:rgba(255,255,255,.18)}',

      /* Screen 1: Learning Library Home Hero & Course Cards */
      '.ta-hero{position:relative;overflow:hidden;border-radius:26px;background:linear-gradient(125deg,#15123F 0%,#2A1D8F 58%,#5B3DF5 100%);color:#FFFFFF;padding:28px 32px;display:grid;grid-template-columns:minmax(0,1.25fr) minmax(0,.75fr);gap:24px;align-items:center;box-shadow:0 18px 42px rgba(21,18,63,.16)}',
      '.ta-hero::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 86% 18%,rgba(255,216,77,.22),transparent 42%);pointer-events:none}',
      '.ta-hero>*{position:relative;z-index:1}',
      '.ta-hero h2{font:800 clamp(26px,3.2vw,34px)/1.1 "Bricolage Grotesque",Manrope,sans-serif;margin:12px 0 8px;color:#FFFFFF}',
      '.ta-hero p{margin:0 0 18px;font-size:14.5px;color:rgba(255,255,255,.85);max-width:520px;line-height:1.5}',
      '.ta-hero-acts{display:flex;align-items:center;gap:12px;flex-wrap:wrap}',
      '.ta-stat-card{background:rgba(255,255,255,.11);border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(10px);border-radius:20px;padding:18px 20px;display:flex;flex-direction:column;gap:12px}',
      '.ta-stat-top{display:flex;align-items:center;justify-content:space-between;font-size:12.5px;font-weight:700;color:rgba(255,255,255,.84)}',
      '.ta-stat-top b{color:#FFD84D;font-size:14px}',
      '.ta-hbar{height:8px;background:rgba(255,255,255,.18);border-radius:99px;overflow:hidden}',
      '.ta-hbar i{display:block;height:100%;background:linear-gradient(90deg,#FFD84D,#19B38A);border-radius:99px}',
      '.ta-stat-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
      '.ta-stat-mini{background:rgba(255,255,255,.09);border-radius:12px;padding:10px 12px}',
      '.ta-stat-mini b{display:block;font:800 20px "Bricolage Grotesque",Manrope,sans-serif;color:#FFFFFF}',
      '.ta-stat-mini span{font-size:11.5px;color:rgba(255,255,255,.78);font-weight:600}',

      '.ta-sech{display:flex;align-items:flex-end;justify-content:space-between;gap:12px;flex-wrap:wrap}',
      '.ta-sech h3{font:800 21px "Bricolage Grotesque",Manrope,sans-serif;color:#15123F;margin:0}',
      '.ta-sech span{font-size:13px;font-weight:700;color:#6B6896}',

      '.ta-cgrid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}',
      '.ta-cgrid .tcard{background:#FFFFFF;border:1.5px solid #E4E1F7;border-radius:24px;overflow:hidden;box-shadow:0 8px 26px rgba(27,23,64,.05);display:flex;flex-direction:column;text-align:left;padding:0;color:inherit;cursor:pointer;transition:transform .16s,border-color .16s,box-shadow .16s}',
      '.ta-cgrid .tcard:hover{transform:translateY(-3px);border-color:#5B3DF5;box-shadow:0 14px 32px rgba(91,61,245,.13)}',
      '.ta-cgrid .tcard.sel{border-color:#5B3DF5;box-shadow:0 12px 30px rgba(91,61,245,.11)}',
      '.ta-cgrid .tcov{position:relative;display:block;aspect-ratio:16/9.2;overflow:hidden;background:#15123F}',
      '.ta-cgrid .tcov img.ta-cov-img{width:100%;height:100%;object-fit:cover;display:block}',
      '.ta-cgrid .tcov::after{content:"";position:absolute;inset:0;background:linear-gradient(180deg,rgba(21,18,63,.1) 0%,rgba(21,18,63,.48) 100%);pointer-events:none}',
      '.ta-cbadge{position:absolute;left:16px;top:14px;z-index:2;background:#D9F6EA;color:#0B6B51;font:800 12px Manrope,sans-serif;padding:5px 12px;border-radius:999px;box-shadow:0 4px 12px rgba(0,0,0,.15)}',
      '.ta-cbadge.lk{background:#FFF4CC;color:#6B4A00}',
      '.ta-cgrid .tcard .tplay,.ta-cgrid .tcard .tintro{z-index:3;left:16px;bottom:14px;padding:7px 13px;font:800 12px Manrope,sans-serif;box-shadow:0 6px 16px rgba(0,0,0,.22)}',
      '.ta-cbody{padding:20px 22px 22px;display:flex;flex-direction:column;gap:8px;flex:1}',
      '.ta-cbody h4{font:800 22px/1.2 "Bricolage Grotesque",Manrope,sans-serif;color:#15123F;margin:0}',
      '.ta-cbody p{margin:0;font-size:13.5px;font-weight:600;color:#6B6896;line-height:1.5}',
      '.ta-cmeta{display:flex;align-items:center;justify-content:space-between;font-size:12.5px;font-weight:700;color:#4B4778;margin-top:6px}',
      '.ta-cbar{height:7px;background:#ECE8FF;border-radius:99px;overflow:hidden}',
      '.ta-cbar i{display:block;height:100%;background:linear-gradient(90deg,#5B3DF5,#19B38A);border-radius:99px}',
      '.ta-cfoot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:auto;padding-top:14px;border-top:1px solid #F1EFFA}',
      '.ta-cfoot small{font-size:12.5px;font-weight:700;color:#6B6896}',
      '.ta-cgo{display:inline-flex;align-items:center;gap:6px;border-radius:999px;padding:8px 16px;font:800 13px Manrope,sans-serif;background:#5B3DF5;color:#FFFFFF;white-space:nowrap}',
      '.ta-cgrid .tcard:not(.sel) .ta-cgo{background:#ECE8FF;color:#2A1D8F}',

      /* Integrated Warm Cream Practical Series Promo Card */
      '.ta-promo{display:flex;align-items:center;gap:20px;background:#FFF8E6!important;border:1.5px solid #EFE0B4!important;border-radius:22px!important;padding:18px 22px!important;color:#15123F!important;width:100%;text-align:left;cursor:pointer;box-shadow:0 6px 20px rgba(107,74,0,.05)!important;transition:transform .15s,border-color .15s}',
      '.ta-promo:hover{transform:translateY(-2px);border-color:#E5C97B!important}',
      '.ta-promo img{width:116px;height:76px;border-radius:14px;object-fit:cover;flex:none;border:2px solid #FFFFFF;box-shadow:0 6px 16px rgba(27,23,64,.12)}',
      '.ta-promo-tx{flex:1;min-width:0}',
      '.ta-promo-tx h4{font:800 19px "Bricolage Grotesque",Manrope,sans-serif;color:#15123F;margin:6px 0 3px}',
      '.ta-promo-tx p{margin:0;font-size:13.5px;font-weight:600;color:#4B4778}',

      /* Breadcrumbs & Course Switcher */
      '.ta-toprow{display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}',
      '.tacrumb{display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:13px;font-weight:700;color:#6B6896}',
      '.tacrumb button{background:none;border:0;padding:2px 0;color:#5B3DF5;font:inherit;font-weight:800;cursor:pointer}',
      '.tacrumb button:hover{text-decoration:underline}',
      '.tacrumb b{color:#15123F}',
      '.ta-switch{display:inline-flex;gap:5px;background:#ECE8FF;padding:4px;border-radius:999px}',
      '.ta-switch button{border:0;background:transparent;color:#4B4778;font:800 12.5px Manrope,sans-serif;padding:6px 14px;border-radius:999px;cursor:pointer}',
      '.ta-switch button.on{background:#5B3DF5;color:#FFFFFF;box-shadow:0 4px 10px rgba(91,61,245,.25)}',

      /* Screen 2: Course Modules Hero & 3-Column Module Grid */
      '.ta-ch{position:relative;overflow:hidden;border-radius:26px;background:linear-gradient(125deg,#15123F 0%,#2A1D8F 58%,#4F35E8 100%);color:#FFFFFF;padding:28px 34px;min-height:170px;display:flex;align-items:center;box-shadow:0 18px 42px rgba(21,18,63,.16)}',
      '.ta-ch img.bg{position:absolute;right:0;top:0;width:46%;height:100%;object-fit:cover;opacity:.34;-webkit-mask-image:linear-gradient(to left,#000 40%,transparent);mask-image:linear-gradient(to left,#000 40%,transparent);pointer-events:none}',
      '.ta-ch-in{position:relative;z-index:1;max-width:560px}',
      '.ta-ch h1{font:800 clamp(30px,3.6vw,40px)/1.08 "Bricolage Grotesque",Manrope,sans-serif;margin:0 0 8px;color:#FFFFFF}',
      '.ta-ch p{margin:0;font-size:15px;color:rgba(255,255,255,.86);line-height:1.5;font-weight:500}',

      '.tamg{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px}',
      '.tamc{display:flex;flex-direction:column;text-align:left;padding:0;border:1.5px solid #E4E1F7;border-radius:22px;background:#FFFFFF;overflow:hidden;color:inherit;cursor:pointer;box-shadow:0 6px 20px rgba(27,23,64,.04);transition:transform .16s,border-color .16s,box-shadow .16s}',
      '.tamc:hover{transform:translateY(-3px);border-color:#5B3DF5;box-shadow:0 14px 30px rgba(91,61,245,.12)}',
      '.tamc.active{border-color:#5B3DF5}',
      '.tamc.lk{opacity:.78}',
      '.tamc .mcv{height:110px;position:relative;padding:15px 18px;display:flex;align-items:flex-end;justify-content:space-between;overflow:hidden}',
      '.tamc .mcv::before{content:"";position:absolute;right:-18px;top:-22px;width:108px;height:108px;border-radius:50%;background:rgba(255,255,255,.14)}',
      '.tamc .mcv::after{content:"";position:absolute;left:-20px;bottom:-36px;width:96px;height:96px;border-radius:50%;background:rgba(255,255,255,.08)}',
      '.tamc .mnum{position:relative;z-index:1;display:inline-flex;align-items:center;gap:6px;background:rgba(255,255,255,.18);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.26);color:#FFFFFF;font:800 12px Manrope,sans-serif;padding:5px 11px;border-radius:999px}',
      '.tamc .mico{position:relative;z-index:1;width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,.94);color:#2A1D8F;display:grid;place-items:center;box-shadow:0 8px 18px rgba(21,18,63,.2)}',
      '.tamc .bd{display:flex;flex-direction:column;gap:6px;padding:18px 20px 20px;flex:1}',
      '.tamc .bd b{font:800 18px/1.25 "Bricolage Grotesque",Manrope,sans-serif;color:#15123F}',
      '.tamc .bd .tx{font-size:13px;line-height:1.45;color:#6B6896;font-weight:600;flex:1}',
      '.tamc .mbar{height:6px;background:#ECE8FF;border-radius:99px;overflow:hidden;margin-top:8px}',
      '.tamc .mbar i{display:block;height:100%;background:linear-gradient(90deg,#5B3DF5,#19B38A);border-radius:99px}',
      '.tamc .ft{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px;padding-top:10px;border-top:1px solid #F1EFFA;font-size:12.5px;color:#4B4778;font-weight:700}',

      /* Screen 3: Module Lessons Hero & 2-Column Lesson Cards */
      '.ta-mh{position:relative;overflow:hidden;border-radius:26px;background:linear-gradient(125deg,#15123F 0%,#2A1D8F 60%,#4D33E8 100%);color:#FFFFFF;padding:28px 34px;display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,.7fr);gap:24px;align-items:center;box-shadow:0 20px 44px rgba(21,18,63,.16)}',
      '.ta-mh img.bg{position:absolute;right:0;top:0;width:48%;height:100%;object-fit:cover;opacity:.22;-webkit-mask-image:linear-gradient(to left,#000,transparent);mask-image:linear-gradient(to left,#000,transparent);pointer-events:none}',
      '.ta-mh>*{position:relative;z-index:1}',
      '.ta-mh h1{font:800 clamp(28px,3.4vw,38px)/1.08 "Bricolage Grotesque",Manrope,sans-serif;margin:12px 0 8px;color:#FFFFFF}',
      '.ta-mh p{margin:0 0 18px;font-size:15px;color:rgba(255,255,255,.85);max-width:540px;line-height:1.5}',
      '.ta-ring-card{background:rgba(255,255,255,.11);border:1px solid rgba(255,255,255,.2);backdrop-filter:blur(10px);border-radius:20px;padding:18px 20px;display:flex;align-items:center;gap:16px}',
      '.ta-ring-meta b{display:block;font:800 18px "Bricolage Grotesque",Manrope,sans-serif;color:#FFFFFF}',
      '.ta-ring-meta span{display:block;font-size:13px;color:rgba(255,255,255,.8);font-weight:600;margin-top:3px}',

      '.tasec{border:1px solid #E4E1F7;border-radius:24px;background:#FFFFFF;padding:8px 24px 12px;box-shadow:0 6px 22px rgba(27,23,64,.04)}',
      '.tasec>summary{list-style:none;display:flex;align-items:center;gap:12px;cursor:pointer;padding:16px 0;font:800 20px "Bricolage Grotesque",Manrope,sans-serif;color:#15123F}',
      '.tasec>summary::-webkit-details-marker{display:none}',
      '.tasec>summary .n{margin-left:auto;background:#ECE8FF;color:#2A1D8F;font:800 12px Manrope,sans-serif;padding:5px 12px;border-radius:999px}',
      '.tasec>summary::before{content:"";width:8px;height:8px;border-right:2.5px solid #5B3DF5;border-bottom:2.5px solid #5B3DF5;transform:rotate(-45deg);transition:transform .15s}',
      '.tasec[open]>summary::before{transform:rotate(45deg)}',
      '.talg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;padding:0 0 14px}',
      '.talc{display:flex;align-items:center;gap:14px;text-align:left;padding:15px 17px;border:1.5px solid #E4E1F7;border-radius:18px;background:#FFFFFF;color:inherit;cursor:pointer;font:inherit;transition:transform .14s,border-color .14s,box-shadow .14s}',
      '.talc:hover:not(.cs){transform:translateY(-2px);border-color:#5B3DF5;box-shadow:0 8px 20px rgba(91,61,245,.1)}',
      '.talc .ic{flex:none;width:40px;height:40px;border-radius:13px;display:grid;place-items:center;background:#ECE8FF;color:#5B3DF5}',
      '.talc .ic svg{width:17px;height:17px}',
      '.talc.ok .ic{background:#D9F6EA;color:#0B6B51}',
      '.talc.nx{border-color:#5B3DF5;background:#FAF9FF;box-shadow:0 8px 22px rgba(91,61,245,.12)}',
      '.talc.nx .ic{background:#5B3DF5;color:#FFFFFF;box-shadow:0 6px 14px rgba(91,61,245,.28)}',
      '.talc.cs{opacity:.6;cursor:default}',
      '.talc .ltx{flex:1;min-width:0}',
      '.talc b{display:block;font-size:15px;font-weight:800;color:#15123F;line-height:1.3}',
      '.talc small{display:block;margin-top:3px;font-size:12.5px;font-weight:600;color:#6B6896}',

      /* Screen 4: Individual Lesson Player & Sidebar Overhaul (#app:not(.home)) */
      'html[data-theme="light"] .app:not(.home){grid-template-columns:286px minmax(0,1fr)}',
      'html[data-theme="light"] .app:not(.home) aside{background:#FFFFFF;border-right:1px solid #E4E1F7;padding:22px 16px}',
      'html[data-theme="light"] .app:not(.home) .brand{border-bottom:1px solid #ECE8FF;padding:0 4px 14px;margin-bottom:12px}',
      'html[data-theme="light"] .app:not(.home) .logo{border-radius:13px;background:linear-gradient(135deg,#5B3DF5,#7C5CFF);box-shadow:0 6px 14px rgba(91,61,245,.26)}',
      'html[data-theme="light"] .app:not(.home) .brand b::before{color:#15123F}',
      'html[data-theme="light"] .app:not(.home) .brand span{color:#6B6896;text-transform:none;letter-spacing:0;font-size:11.5px}',
      '.ta-side-nav{display:flex;gap:8px;margin-bottom:12px}',
      '.ta-side-btn{flex:1;display:inline-flex;align-items:center;justify-content:center;gap:5px;padding:8px 10px;border-radius:12px;border:1.5px solid #E4E1F7;background:#F6F5FF;color:#2A1D8F;font:800 12px Manrope,sans-serif;cursor:pointer}',
      '.ta-side-btn:hover{border-color:#5B3DF5;background:#ECE8FF}',
      'html[data-theme="light"] .cpick{background:#F6F5FF;border:1px solid #E4E1F7;border-radius:12px;padding:4px;margin-bottom:12px}',
      'html[data-theme="light"] .cpick button{font:700 12.5px Manrope,sans-serif;color:#4B4778}',
      'html[data-theme="light"] .cpick button.on{background:#5B3DF5;color:#FFFFFF;box-shadow:0 4px 10px rgba(91,61,245,.22)}',
      'html[data-theme="light"] .prog{background:linear-gradient(135deg,#F6F5FF,#ECE8FF);border:1px solid #DDD8F5;border-radius:16px;padding:12px 14px;margin-bottom:12px}',
      'html[data-theme="light"] .prog .bar{background:#FFFFFF;height:8px}',
      'html[data-theme="light"] .prog .bar i{background:linear-gradient(90deg,#5B3DF5,#19B38A)}',
      'html[data-theme="light"] .prog small{color:#2A1D8F;font-weight:700}',
      'html[data-theme="light"] .planbtn{background:#FFFFFF;border:1.5px solid #E4E1F7;border-radius:14px;color:#15123F;box-shadow:0 2px 8px rgba(27,23,64,.04)}',
      'html[data-theme="light"] .planbtn:hover{border-color:#5B3DF5}',
      'html[data-theme="light"] .mod-h{border-radius:12px;padding:9px 10px;font-weight:800;color:#15123F}',
      'html[data-theme="light"] .mod-h:hover{background:#F6F5FF}',
      'html[data-theme="light"] .mod-h .n{background:#ECE8FF;color:#5B3DF5;border-radius:8px;font-family:"Bricolage Grotesque",sans-serif}',
      'html[data-theme="light"] .les{border-radius:12px;padding:8px 10px 8px 34px;font-weight:600;color:#4B4778}',
      'html[data-theme="light"] .les:hover{background:#F6F5FF;color:#15123F}',
      'html[data-theme="light"] .les.on{background:#ECE8FF;color:#15123F;font-weight:800;box-shadow:inset 3px 0 0 #5B3DF5}',
      'html[data-theme="light"] .les.avail .st{border-color:#5B3DF5}',
      'html[data-theme="light"] .les.done .st{background:#19B38A;border-color:#19B38A;color:#FFFFFF}',

      /* Lesson Player Main Area */
      'html[data-theme="light"] .app:not(.home) main{padding:26px clamp(18px,3.6vw,44px) 52px;max-width:1100px}',
      '.ta-ltags{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:10px}',
      'html[data-theme="light"] .app:not(.home) main h1{font:800 clamp(26px,3.4vw,36px)/1.12 "Bricolage Grotesque",Manrope,sans-serif;color:#15123F;margin:0 0 18px}',
      '.ta-stage{border-radius:24px;overflow:hidden;background:#15123F;border:1px solid #E4E1F7;box-shadow:0 18px 44px rgba(21,18,63,.14);margin-bottom:22px}',
      '.ta-stage .player{margin:0;border:0;border-radius:0;box-shadow:none}',
      '.ta-stage .vmeta{margin:0;padding:12px 18px;background:#FFFFFF;border-top:1px solid #ECE8FF;align-items:center;gap:8px}',
      '.ta-stage .vmeta>span,.ta-stage .vmeta>label{display:inline-flex;align-items:center;gap:6px;background:#F6F5FF;border:1px solid #E4E1F7;color:#4B4778;font-size:12.5px;font-weight:700;padding:6px 12px;border-radius:999px}',
      '.ta-stage .vmeta .sbtn{border-radius:999px;border:1.5px solid #DDD8F5;background:#FFFFFF;color:#5B3DF5;font-weight:800;padding:4px 10px}',
      'html[data-theme="light"] .cols .box{background:#FFFFFF;border:1px solid #E4E1F7;border-radius:22px;padding:22px 24px;box-shadow:0 6px 22px rgba(27,23,64,.04)}',
      'html[data-theme="light"] .cols .box h2{font:800 20px "Bricolage Grotesque",Manrope,sans-serif;color:#15123F;margin:0 0 14px}',
      '.ta-kp-ul{list-style:none!important;padding:0!important;margin:0!important;display:flex;flex-direction:column;gap:10px}',
      '.ta-kp-ul li{display:flex;align-items:flex-start;gap:12px;background:#F6F5FF;border-radius:14px;padding:12px 14px;font-size:14px;font-weight:600;color:#1B1740;line-height:1.45;margin:0!important}',
      '.ta-kp-num{width:24px;height:24px;border-radius:50%;background:#5B3DF5;color:#FFFFFF;display:grid;place-items:center;font:800 12px "Bricolage Grotesque",sans-serif;flex:none;margin-top:1px}',
      'html[data-theme="light"] .cols .box.task{background:#FFF8E6;border:1.5px solid #EFE0B4;box-shadow:0 6px 22px rgba(107,74,0,.05)}',
      'html[data-theme="light"] .cols .box.task .pill{background:#FFD84D;color:#15123F;font:800 12px Manrope,sans-serif;padding:5px 12px;text-transform:none;letter-spacing:0}',
      'html[data-theme="light"] .cols .box.task p{font-size:15px;font-weight:700;color:#1B1740;line-height:1.55}',
      'html[data-theme="light"] #quiz.box{border-top:4px solid #5B3DF5}',
      'html[data-theme="light"] #quiz .q p{font-size:14.5px;font-weight:800;color:#15123F;margin-bottom:10px}',
      'html[data-theme="light"] #quiz .opt{display:flex;align-items:center;gap:11px;border-radius:14px;border:1.5px solid #E4E1F7;background:#FFFFFF;padding:11px 14px;font-weight:700;color:#1B1740}',
      'html[data-theme="light"] #quiz .opt:hover:not(:disabled){border-color:#5B3DF5;background:#FAF9FF}',
      'html[data-theme="light"] #quiz .opt .ta-ltr{width:26px;height:26px;border-radius:50%;background:#F1EFFA;color:#5B3DF5;display:grid;place-items:center;font:800 12px "Bricolage Grotesque",sans-serif;flex:none}',
      'html[data-theme="light"] #quiz .opt.right{background:#D9F6EA;border-color:#19B38A;color:#0B6B51}',
      'html[data-theme="light"] #quiz .opt.right .ta-ltr{background:#19B38A;color:#FFFFFF}',
      'html[data-theme="light"] #quiz .opt.wrong{background:#FFE4EC;border-color:#D93850;color:#9F1239}',
      'html[data-theme="light"] #quiz .opt.wrong .ta-ltr{background:#D93850;color:#FFFFFF}',
      'html[data-theme="light"] #quiz .why{background:#F6F5FF;border:1px solid #E4E1F7;border-radius:12px;padding:10px 12px;font-size:12.5px;font-weight:700;color:#4B4778;margin-top:6px}',
      'html[data-theme="light"] .nav2{padding-top:18px;border-top:1px solid #E4E1F7}',
      'html[data-theme="light"] .nav2 .btn{border-radius:999px;padding:12px 22px;background:#5B3DF5;color:#FFFFFF;font:800 14px Manrope,sans-serif;box-shadow:0 10px 22px rgba(91,61,245,.25)}',
      'html[data-theme="light"] .nav2 .btn.alt{background:#FFFFFF;color:#1B1740;border:1.5px solid #DDD8F5;box-shadow:none}',

      /* Responsive Breakpoints */
      '@media (max-width:1040px){.tamg{grid-template-columns:repeat(2,minmax(0,1fr))}}',
      '@media (max-width:900px){.ta-shell{grid-template-columns:minmax(0,1fr)}.ta-sb{position:static;height:auto;border-right:0;border-bottom:1px solid #E4E1F7;padding:14px 16px}.ta-nav{flex-direction:row;overflow-x:auto;padding-bottom:2px}.ta-mi{white-space:nowrap;width:auto;padding:9px 13px}.ta-sb-foot{display:none}.ta-hero,.ta-mh{grid-template-columns:minmax(0,1fr)}.ta-cgrid,.talg{grid-template-columns:minmax(0,1fr)}.ta-promo{flex-direction:column;align-items:flex-start}.ta-promo img{width:100%;height:140px}html[data-theme="light"] .app:not(.home){grid-template-columns:minmax(0,1fr)}}',
      '@media (max-width:620px){.tamg{grid-template-columns:minmax(0,1fr)}}'
    ].join("\n");
    document.head.appendChild(st);
  })();

  var TA_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
  var TA_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12l5 5 9-10"/></svg>';
  var TA_CLOCK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/></svg>';
  var TA_LOGO = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h12M10 7v13"/><path d="M15 3.5 19.5 7 15 10.5"/></svg>';
  var TA_ICO = {
    home: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1z"/></svg>',
    chal: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r="1.2" fill="currentColor"/></svg>',
    learn: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H3zM21 5h-7a3 3 0 0 0-3 3"/><path d="M21 5v13h-8"/></svg>',
    ach: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 4h8v5a4 4 0 0 1-8 0zM8 6H4v1a4 4 0 0 0 4 4M16 6h4v1a4 4 0 0 1-4 4M12 13v4M8 20h8"/></svg>',
    prof: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg>'
  };
  var TA_MOD_GRAD = [
    "linear-gradient(135deg,#2A1D8F,#5B3DF5)",
    "linear-gradient(135deg,#1B2B7A,#3B6AF5)",
    "linear-gradient(135deg,#0B6B51,#19B38A)",
    "linear-gradient(135deg,#4C1D95,#7C3AED)",
    "linear-gradient(135deg,#92400E,#D97706)",
    "linear-gradient(135deg,#15123F,#344060)"
  ];
  var TA_MOD_ICO = [
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 5h16v11H9l-5 4z"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="11" rx="3"/><path d="M12 3v5M9 13h.01M15 13h.01"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-5.3 5.3 2 2 5.3-5.3a4 4 0 0 0 5.4-5.4l-2.2 2.2-2-2z"/></svg>',
    '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/></svg>'
  ];
  var TA_COURSE_IMG = { ai: "assets/cover_ai.jpg", python: "assets/cover_python.jpg" };

  function taPoints() {
    try { var d = JSON.parse(localStorage.getItem("ta-dx") || "{}"); return d.points || 0; } catch (e) { return 0; }
  }
  function taSidebarHTML() {
    return '<div class="ta-sb" role="complementary" aria-label="Try Along navigation">' +
      '<button type="button" class="ta-brand" data-tanav="dash"><span class="ta-lg">' + TA_LOGO + '</span><span><b>Try Along</b><small>Practical AI Learning</small></span></button>' +
      '<nav class="ta-nav">' +
        '<button type="button" class="ta-mi" data-tanav="dash">' + TA_ICO.home + '<span>Home</span></button>' +
        '<button type="button" class="ta-mi" data-tanav="mission">' + TA_ICO.chal + '<span>Missions</span></button>' +
        '<button type="button" class="ta-mi on" data-tanav="learn" aria-current="page">' + TA_ICO.learn + '<span>Learning Library</span></button>' +
        '<button type="button" class="ta-mi" data-tanav="prog">' + TA_ICO.ach + '<span>Achievements</span></button>' +
        '<button type="button" class="ta-mi" data-tanav="prof">' + TA_ICO.prof + '<span>Profile</span></button>' +
      '</nav>' +
      '<div class="ta-sb-foot"><span class="ta-sp">\u2726</span><small>Real problems. Real AI.</small><b>Try along.</b></div>' +
    '</div>';
  }
  function taWireNav(container) {
    container.querySelectorAll("[data-tanav]").forEach(function (b) {
      b.onclick = function () {
        var dest = b.dataset.tanav;
        if (dest === "learn") return home();
        if (dest === "prof") {
          if (typeof window.SH_PROFILE === "function") return window.SH_PROFILE();
          return toast("Profile opens once signed in");
        }
        if (typeof window.openTryAlongSeries === "function") return window.openTryAlongSeries(dest);
        if (typeof window.openDetective === "function") return window.openDetective(dest);
      };
    });
  }
  function taShell(innerHtml) {
    var main = document.getElementById("main"); if (!main) return null;
    var app = document.getElementById("app");
    if (app) { app.classList.add("home"); app.classList.add("ta-on"); }
    topbar();
    main.innerHTML = '<div class="ta-shell">' + taSidebarHTML() + '<div class="ta-main">' + innerHtml + '</div></div>';
    taWireNav(main);
    window.scrollTo(0, 0);
    return main;
  }
  function taSwitchCourse(cur, targetId) {
    if (targetId === cur) return taModules(cur);
    window.__TA_SHOW = targetId;
    var p = document.querySelector('#coursePick [data-course="' + targetId + '"]');
    if (p) p.click();
    else taModules(targetId);
  }

  /* ---------- Screen 1: Learning Library Home (AI & Python) ---------- */
  function taHome(cur, T) {
    var nDone = READY.filter(function (l) { return done[l.id]; }).length;
    var next = READY.find(function (l) { return !done[l.id]; }) || READY[0];
    var nm = (ME.email || "").split("@")[0].split(/[._-]/)[0];
    var name = nm ? nm.charAt(0).toUpperCase() + nm.slice(1) : "";
    var mail = ((document.getElementById("whoEmail") || {}).textContent || ME.email || "").replace(/\s*\u00B7\s*admin$/, "");
    var init = (mail.split("@")[0] || "TA").slice(0, 2).toUpperCase();
    var pct = READY.length ? Math.round(nDone / READY.length * 100) : 0;
    var allMods = Object.values(T || {});
    var courseIds = ORDER.filter(function (id) { return allMods.some(function (x) { return x.course_id === id; }) || id === cur; });
    var totalMods = allMods.filter(function (x) { return courseIds.indexOf(x.course_id) >= 0; }).length || MODULES.length;
    var openMods = allMods.filter(function (x) { return courseIds.indexOf(x.course_id) >= 0 && unlocked(x.n); }).length || MODULES.filter(function (m) { return unlocked(m.n); }).length;
    var adm = document.getElementById("adminBtn"), showAdmin = adm && !adm.classList.contains("hidden");
    var introBtn = document.querySelector("#shTop .tl.intro");
    var introLabel = introBtn ? introBtn.textContent : "";

    var hero = next
      ? '<section class="ta-hero">' +
          '<div>' +
            '<span class="ta-chip">' + (nDone ? '\u26A1 Continue learning' : '\u26A1 Start learning') + ' \u00B7 ' + esc(TOPIC[cur] || "Course") + '</span>' +
            '<h2>' + esc(next.t) + '</h2>' +
            '<p>A focused video lesson with key takeaways, a hands-on task, and a quick check you can complete right away.</p>' +
            '<div class="ta-hero-acts">' +
              '<button type="button" class="ta-cta" id="startBtn">' + (nDone ? 'Continue lesson' : 'Start lesson') + ' \u2192</button>' +
              '<button type="button" class="ta-cta-sec" id="taPlanCta">Build my daily plan</button>' +
            '</div>' +
          '</div>' +
          '<div class="ta-stat-card">' +
            '<div class="ta-stat-top"><span>' + esc(TOPIC[cur] || "Course") + ' progress</span><b>' + nDone + ' / ' + READY.length + ' lessons</b></div>' +
            '<div class="ta-hbar"><i style="width:' + Math.max(pct, nDone ? 4 : 0) + '%"></i></div>' +
            '<div class="ta-stat-grid">' +
              '<div class="ta-stat-mini"><b>' + courseIds.length + '</b><span>Courses open</span></div>' +
              '<div class="ta-stat-mini"><b>' + openMods + '</b><span>Modules unlocked</span></div>' +
            '</div>' +
          '</div>' +
        '</section>'
      : '<section class="ta-hero"><div><span class="ta-chip">Learning Library</span><h2>Choose a course below</h2><p>Open any module to start learning at your own pace, or request access from your course admin.</p></div></section>';

    var courseCards = courseIds.map(function (id) {
      var mine = allMods.filter(function (x) { return x.course_id === id; });
      var openC = mine.filter(function (x) { return unlocked(x.n); }).length;
      var locked = !openC && !isAdmin();
      var img = TA_COURSE_IMG[id] || TA_COURSE_IMG.ai;
      var modTxt = mine.length ? (locked ? "No access yet" : openC + " of " + mine.length + " modules open") : "Open modules";
      var isCur = id === cur;
      var subMeta = isCur ? (MODULES.length + " modules \u00B7 " + READY.length + " video lessons") : (mine.length ? mine.length + " modules" : "Video lessons & quizzes");
      var cPct = isCur ? pct : 0;
      var footHint = isCur && next ? ("Next: " + next.t) : (locked ? "Request access inside" : "Explore modules");
      return '<button type="button" class="tcard' + (isCur ? " sel" : "") + (locked ? " lk" : "") + '" data-course="' + esc(id) + '">' +
        '<span class="tcov">' +
          '<img class="ta-cov-img" src="' + img + '" alt="' + esc(TOPIC[id] || id) + '">' +
          '<span class="ta-cbadge' + (locked ? " lk" : "") + '">' + (locked ? "\uD83D\uDD12 Locked" : "\u2713 " + esc(modTxt)) + '</span>' +
        '</span>' +
        '<span class="ta-cbody">' +
          '<h4>' + esc(TOPIC[id] || id) + '</h4>' +
          '<p>' + esc(TAG[id] || "") + '</p>' +
          '<div class="ta-cmeta"><span>' + esc(subMeta) + '</span><span>' + (isCur ? cPct + '% complete' : (locked ? 'Locked' : 'Ready')) + '</span></div>' +
          '<div class="ta-cbar"><i style="width:' + cPct + '%"></i></div>' +
          '<div class="ta-cfoot"><small>' + esc(footHint) + '</small><span class="ta-cgo">Open modules \u2192</span></div>' +
        '</span>' +
      '</button>';
    }).join("");

    var promo = '<button type="button" id="dxBanner" class="ta-promo">' +
      '<img src="assets/thumb_scrum_master.jpg" alt="Scrum Master Survival Series">' +
      '<div class="ta-promo-tx">' +
        '<span class="ta-chip">Practical Series \u00B7 Popular</span>' +
        '<h4>Scrum Master Survival Series</h4>' +
        '<p>Real problems, solved with AI. Seven short hands-on challenges built for everyday sprint scenarios.</p>' +
      '</div>' +
      '<span class="ta-cta" style="white-space:nowrap">Explore series \u2192</span>' +
    '</button>';

    var topHtml = '<div class="ta-top">' +
      '<div><h1>Learning Library</h1><p>' + (name ? 'Welcome back, ' + esc(name) + ' \u2014 ' : '') + 'Build core foundations in AI and Python at your own pace.</p></div>' +
      '<div class="ta-top-r">' +
        (introLabel ? '<button type="button" class="ta-tbtn" id="taIntroBtn">' + esc(introLabel) + '</button>' : '') +
        '<button type="button" class="ta-tbtn v" id="taPlanBtn">My Plan</button>' +
        (showAdmin ? '<button type="button" class="ta-tbtn" id="taAdminBtn">Admin</button>' : '') +
        '<span class="ta-pts">' + taPoints() + ' pts</span>' +
        '<button type="button" class="ta-tbtn" id="taOutBtn">Sign out</button>' +
        '<button type="button" class="ta-av" id="taAvBtn" title="' + esc(mail) + '" aria-label="Profile">' + esc(init) + '</button>' +
      '</div>' +
    '</div>';

    var main = taShell(
      topHtml +
      hero +
      '<div class="ta-sech"><h3>Your Courses</h3><span>' + courseIds.length + ' courses \u00B7 ' + openMods + ' of ' + totalMods + ' modules open</span></div>' +
      '<div class="ta-cgrid">' + courseCards + '</div>' +
      promo
    );
    if (!main) return;

    var sb_ = document.getElementById("startBtn"); if (sb_ && next) sb_.onclick = function () { go(next.id); };
    var pBtn = document.getElementById("taPlanBtn"); if (pBtn) pBtn.onclick = function () { var b = document.getElementById("planBtn"); if (b) b.click(); };
    var pCta = document.getElementById("taPlanCta"); if (pCta) pCta.onclick = function () { var b = document.getElementById("planBtn"); if (b) b.click(); };
    var aBtn = document.getElementById("taAdminBtn"); if (aBtn && adm) aBtn.onclick = function () { adm.click(); };
    var oBtn = document.getElementById("taOutBtn"); if (oBtn) oBtn.onclick = signOutNow;
    var iBtn = document.getElementById("taIntroBtn"); if (iBtn && introBtn) iBtn.onclick = function () { introBtn.click(); };
    var avBtn = document.getElementById("taAvBtn"); if (avBtn) avBtn.onclick = function () { if (typeof window.SH_PROFILE === "function") window.SH_PROFILE(); };
    var ban = document.getElementById("dxBanner"); if (ban) ban.onclick = function () { if (typeof window.openTryAlongSeries === "function") window.openTryAlongSeries("dash"); else if (typeof window.openDetective === "function") window.openDetective("dash"); };

    main.querySelectorAll(".tcard").forEach(function (b) {
      b.onclick = function () { taSwitchCourse(cur, b.dataset.course); };
    });
  }

  /* ---------- Screen 2: Course Modules Grid (AI & Python) ---------- */
  function taModules(cur) {
    var mods = MODULES.slice().sort(function (a, b) { return a.n - b.n; });
    var coverImg = TA_COURSE_IMG[cur] || TA_COURSE_IMG.ai;
    var cards = mods.map(function (m, i) {
      var st = modStats(m), open = modOpen(m), chip = chipFor(open, st.avail, st.md, REQS[m.n] === "pending");
      var pct = st.avail ? Math.round(st.md / st.avail * 100) : 0;
      var pillCls = chip[1] === "ok" ? "g" : chip[1] === "part" ? "y" : chip[1] === "new" ? "v" : "m";
      var grad = TA_MOD_GRAD[i % TA_MOD_GRAD.length];
      var ico = TA_MOD_ICO[i % TA_MOD_ICO.length];
      return '<button type="button" class="tamc' + (open ? "" : " lk") + (st.md > 0 && st.md < st.avail ? " active" : "") + '" data-n="' + m.n + '">' +
        '<span class="mcv" style="background:' + grad + '">' +
          '<span class="mnum">Module ' + (i + 1) + '</span>' +
          '<span class="mico">' + (open ? ico : LOCK) + '</span>' +
        '</span>' +
        '<span class="bd">' +
          '<b>' + esc(m.title) + '</b>' +
          '<span class="tx">' + esc(m.sum || "") + '</span>' +
          '<span class="mbar"><i style="width:' + pct + '%"></i></span>' +
          '<span class="ft"><span>' + (open ? st.avail : st.real) + ((open ? st.avail : st.real) === 1 ? ' lesson' : ' lessons') + '</span><span class="ta-pill ' + pillCls + '">' + esc(chip[0]) + '</span></span>' +
        '</span>' +
      '</button>';
    }).join("");

    var switcher = '<div class="ta-switch" role="tablist" aria-label="Switch course">' +
      ORDER.map(function (id) {
        return '<button type="button" class="' + (id === cur ? "on" : "") + '" data-sw="' + esc(id) + '">' + esc(TOPIC[id] || id) + '</button>';
      }).join("") +
    '</div>';

    var main = taShell(
      '<div class="ta-toprow">' +
        '<nav class="tacrumb" aria-label="Breadcrumb"><button type="button" data-a="home">Learning Library</button><span>/</span><b>' + esc(TOPIC[cur] || "Course") + '</b></nav>' +
        switcher +
      '</div>' +
      '<section class="ta-ch">' +
        '<img class="bg" src="' + coverImg + '" alt="" aria-hidden="true">' +
        '<div class="ta-ch-in"><h1>' + esc(TOPIC[cur] || "Course") + '</h1><p>' + esc(TAG[cur] || "") + '</p></div>' +
      '</section>' +
      '<div class="tamg">' + cards + '</div>'
    );
    if (!main) return;
    main.querySelector('[data-a="home"]').onclick = function () { home(); };
    main.querySelectorAll("[data-sw]").forEach(function (b) {
      b.onclick = function () { taSwitchCourse(cur, b.dataset.sw); };
    });
    main.querySelectorAll(".tamc").forEach(function (b) {
      b.onclick = function () { taModule(cur, +b.dataset.n); };
    });
  }

  /* ---------- Screen 3: Module Lessons List ---------- */
  function taModule(cur, n) {
    var m = modByN(n); if (!m) return;
    if (!unlocked(m.n)) return lockedView(m.n);
    var secs = [], curSec = null;
    m.lessons.forEach(function (item) {
      var id = item[0], t = item[1], o = item[2];
      if (o.intro) return;
      if (!curSec || o.g) { curSec = { name: o.g || (curSec ? curSec.name : "Lessons"), items: [] }; secs.push(curSec); }
      curSec.items.push([id, t]);
    });
    var st = modStats(m), pct = st.avail ? Math.round(st.md / st.avail * 100) : 0;
    var nx = m.lessons.find(function (x) { return VIDEOS[x[0]] && !x[2].intro && !done[x[0]]; });
    var coverImg = TA_COURSE_IMG[cur] || TA_COURSE_IMG.ai;
    var circ = 238.76, off = (circ * (1 - pct / 100)).toFixed(1);
    var modIndex = MODULES.slice().sort(function (a, b) { return a.n - b.n; }).findIndex(function (x) { return x.n === m.n; }) + 1;

    var lc = function (pair) {
      var id = pair[0], t = pair[1];
      var ok = !!done[id], has = !!VIDEOS[id], isNx = nx && nx[0] === id;
      var pCls = ok ? "g" : isNx ? "v" : has ? "y" : "m";
      var pTxt = ok ? "Completed" : isNx ? "Up next" : has ? "Watch" : "Coming soon";
      var sub = has ? "Video + Task + Quick check" : "Coming soon";
      return '<button type="button" class="talc' + (ok ? " ok" : "") + (isNx ? " nx" : "") + (has ? "" : " cs") + '" data-id="' + esc(id) + '">' +
        '<span class="ic">' + (ok ? TA_CHECK : has ? TA_PLAY : TA_CLOCK) + '</span>' +
        '<span class="ltx"><b>' + esc(t) + '</b><small>' + sub + '</small></span>' +
        '<span class="ta-pill ' + pCls + '">' + pTxt + '</span>' +
      '</button>';
    };

    var secHtml = secs.map(function (s, i) {
      var secDone = s.items.filter(function (x) { return done[x[0]]; }).length;
      var shouldOpen = i === 0 || s.items.some(function (x) { return nx && nx[0] === x[0]; });
      return '<details class="tasec"' + (shouldOpen ? " open" : "") + '>' +
        '<summary>' + esc(s.name) + '<span class="n">' + s.items.length + ' lessons \u00B7 ' + secDone + ' done</span></summary>' +
        '<div class="talg">' + s.items.map(lc).join("") + '</div>' +
      '</details>';
    }).join("");

    var main = taShell(
      '<nav class="tacrumb" aria-label="Breadcrumb"><button type="button" data-a="home">Learning Library</button><span>/</span><button type="button" data-a="mods">' + esc(TOPIC[cur] || "Course") + '</button><span>/</span><b>' + esc(m.title) + '</b></nav>' +
      '<section class="ta-mh">' +
        '<img class="bg" src="' + coverImg + '" alt="" aria-hidden="true">' +
        '<div>' +
          '<span class="ta-chip">Module ' + (modIndex || m.n) + ' \u00B7 ' + esc(TOPIC[cur] || "") + '</span>' +
          '<h1>' + esc(m.title) + '</h1>' +
          '<p>' + esc(m.sum || "") + '</p>' +
          (nx ? '<button type="button" class="ta-cta" id="taGo">' + (st.md ? 'Continue: ' + esc(nx[1]) : 'Start learning') + ' \u2192</button>' : '') +
        '</div>' +
        '<div class="ta-ring-card">' +
          '<svg width="84" height="84" viewBox="0 0 96 96" aria-hidden="true">' +
            '<circle cx="48" cy="48" r="38" fill="none" stroke="rgba(255,255,255,.18)" stroke-width="9"/>' +
            '<circle cx="48" cy="48" r="38" fill="none" stroke="#FFD84D" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + circ + '" stroke-dashoffset="' + off + '" transform="rotate(-90 48 48)"/>' +
            '<text x="48" y="54" text-anchor="middle" font-family="Bricolage Grotesque,sans-serif" font-size="20" font-weight="800" fill="#fff">' + pct + '%</text>' +
          '</svg>' +
          '<div class="ta-ring-meta"><b>' + st.md + ' of ' + st.avail + ' complete</b><span>' + Math.max(0, st.avail - st.md) + ' remaining in this module</span></div>' +
        '</div>' +
      '</section>' +
      secHtml
    );
    if (!main) return;
    main.querySelector('[data-a="home"]').onclick = function () { home(); };
    main.querySelector('[data-a="mods"]').onclick = function () { taModules(cur); };
    var go_ = document.getElementById("taGo"); if (go_ && nx) go_.onclick = function () { go(nx[0]); };
    main.querySelectorAll(".talc").forEach(function (b) {
      b.onclick = function () { if (b.classList.contains("cs")) return toast("This lesson is coming soon"); go(b.dataset.id); };
    });
  }

  /* ---------- Screen 4: Individual Lesson Player Enhancer ---------- */
  function taEnsureSideNav(cur) {
    var side = document.getElementById("side"); if (!side) return;
    var nav = document.getElementById("taSideNav");
    if (!nav) {
      nav = document.createElement("div");
      nav.id = "taSideNav";
      nav.className = "ta-side-nav";
      nav.innerHTML = '<button type="button" class="ta-side-btn" data-ts="series">\u2190 Practical Series</button><button type="button" class="ta-side-btn" data-ts="mods">All Modules</button>';
      var brand = side.querySelector(".brand");
      if (brand && brand.nextSibling) side.insertBefore(nav, brand.nextSibling);
      else side.prepend(nav);
    }
    nav.querySelector('[data-ts="series"]').onclick = function () {
      if (typeof window.openTryAlongSeries === "function") window.openTryAlongSeries("dash");
      else if (typeof window.openDetective === "function") window.openDetective("dash");
    };
    nav.querySelector('[data-ts="mods"]').onclick = function () {
      var c = "ai"; try { c = localStorage.getItem("course") || "ai"; } catch (e) {}
      taModules(c);
    };
  }

  function taEnhanceLesson(id) {
    var app = document.getElementById("app");
    if (app) app.classList.remove("ta-on");
    var main = document.getElementById("main");
    if (!main) return;
    var cur = "ai"; try { cur = localStorage.getItem("course") || "ai"; } catch (e) {}
    taEnsureSideNav(cur);

    var l = ALL.find(function (x) { return x.id === id; });
    var m = l ? modByN(l.m) : null;
    var modIndex = m ? (MODULES.slice().sort(function (a, b) { return a.n - b.n; }).findIndex(function (x) { return x.n === m.n; }) + 1) : 1;

    /* 1. Breadcrumb + clean Try Along pills */
    var kicker = main.querySelector(".kicker");
    var h1 = main.querySelector("h1");
    if (m && h1 && !main.querySelector(".tacrumb")) {
      var crumb = document.createElement("nav");
      crumb.className = "tacrumb";
      crumb.setAttribute("aria-label", "Breadcrumb");
      crumb.innerHTML = '<button type="button" data-lb="home">Learning Library</button><span>/</span><button type="button" data-lb="mods">' + esc(TOPIC[cur] || "Course") + '</button><span>/</span><button type="button" data-lb="mod">' + esc(m.title) + '</button><span>/</span><b>' + esc(l.t) + '</b>';
      crumb.querySelector('[data-lb="home"]').onclick = function () { home(); };
      crumb.querySelector('[data-lb="mods"]').onclick = function () { taModules(cur); };
      crumb.querySelector('[data-lb="mod"]').onclick = function () { taModule(cur, m.n); };
      main.insertBefore(crumb, main.firstChild);

      var c = CONTENT[id] || {};
      var tags = document.createElement("div");
      tags.className = "ta-ltags";
      tags.innerHTML = '<span class="ta-pill v">Module ' + modIndex + ' \u00B7 ' + esc(m.title) + '</span>' +
        (c.len ? '<span class="ta-pill y">\u25B6 ' + esc(c.len) + '</span>' : '') +
        (done[id] ? '<span class="ta-pill g">\u2713 Completed</span>' : '<span class="ta-pill m">In progress</span>');
      if (kicker) kicker.replaceWith(tags);
      else main.insertBefore(tags, h1);
      h1.textContent = l.t;
    }

    /* 2. Wrap .player + .vmeta in unified .ta-stage cinema card */
    var player = main.querySelector(".player");
    var vmeta = main.querySelector(".vmeta");
    if (player && vmeta && !main.querySelector(".ta-stage")) {
      var stage = document.createElement("div");
      stage.className = "ta-stage";
      player.parentNode.insertBefore(stage, player);
      stage.appendChild(player);
      var verr = main.querySelector("#vidErr");
      if (verr) stage.appendChild(verr);
      stage.appendChild(vmeta);
    }

    /* 3. Upgrade Key Points into numbered Try Along takeaways */
    main.querySelectorAll(".cols .box").forEach(function (box) {
      if (box.id === "quiz" || box.classList.contains("task")) return;
      var h2 = box.querySelector("h2"), ul = box.querySelector("ul");
      if (h2 && ul && !ul.classList.contains("ta-kp-ul")) {
        h2.textContent = "Key takeaways";
        ul.classList.add("ta-kp-ul");
        ul.querySelectorAll("li").forEach(function (li, idx) {
          var txt = li.textContent;
          li.innerHTML = '<span class="ta-kp-num">' + (idx + 1) + '</span><span>' + esc(txt) + '</span>';
        });
      }
    });

    /* 4. Upgrade Quick Check quiz options with A/B/C letter badges */
    var quiz = main.querySelector("#quiz");
    if (quiz) {
      var letters = ["A", "B", "C", "D", "E"];
      quiz.querySelectorAll(".q").forEach(function (qEl) {
        qEl.querySelectorAll(".opt").forEach(function (opt, oi) {
          if (opt.querySelector(".ta-ltr")) return;
          var txt = opt.textContent;
          opt.innerHTML = '<span class="ta-ltr">' + (letters[oi] || (oi + 1)) + '</span><span>' + esc(txt) + '</span>';
        });
      });
    }
  }

  /* Hook window.go so every lesson open gets the Try Along polish without touching app-core.js */
  if (typeof window.go === "function" && !window.__TA_GO_WRAPPED) {
    window.__TA_GO_WRAPPED = true;
    var origGo = window.go;
    window.go = function (id) {
      var res = origGo.apply(this, arguments);
      try { taEnhanceLesson(id); } catch (e) {}
      return res;
    };
  }
