/* ============================================================
   NE_Books 쿠키 동의 (Meta 픽셀) — [SB] 261218 / Jira IT-8540
   사용: <link rel="stylesheet" href="css/ne-modal.css"> + <link rel="stylesheet" href="css/ne-cookie.css">
         <script src="js/ne-cookie.js" defer></script>   (layout.js 뒤)
   - 선택 기록 없으면 하단 배너 노출 (닫기 없음, 딤 없음)
   - [모두 허용]/광고 토글 ON: 비로그인·생년월일 없는 회원 → 연령 확인 / 생년월일 있는 회원 → 생년월일로 판단
   - 푸터 '개인정보처리방침' 옆에 [쿠키 설정] 주입
   - 기획 확인용: ?demo=cookie → 방문자 상태 데모 패널
   ============================================================ */
(function(){
  var KEY='nb_cookie_consent';
  var DEMO=/[?&]demo=cookie\b/.test(location.search);
  var BOTTOM_BARS=['.pdp-bar'];    // 배너가 그 '위에' 떠야 하는 하단 고정 바(교재상세 MO 구매바 등 — 구매 버튼은 가리지 않음)
  var HIDE_BARS=['.m2-jump'];      // 배너가 떠 있는 동안 숨기는 하단 고정 바(css: html.ck-open .m2-jump) → 플로팅 버튼 위치 보정용

  var HTML=''
  /* ① 하단 배너 SB-01/02 */
  +'<section class="ck-banner" id="ckBanner" role="region" aria-label="쿠키 사용 안내">'
  +  '<div class="ck-banner-in">'
  +    '<div class="ck-banner-txt">'
  +      '<h2 class="ck-banner-tit">쿠키 사용 안내</h2>'
  +      '<p class="ck-banner-desc">NE Books는 사이트 운영에 꼭 필요한 쿠키를 사용합니다. 동의하시면 광고 성과 측정과 맞춤형 광고를 위해 <b>광고 쿠키(Meta Pixel)</b>도 사용하며, 이때 이용 기록이 <b>미국의 Meta Platforms, Inc.</b>로 전송됩니다.</p>'
  +      '<ul class="ck-notes">'
  +        '<li>동의하지 않아도 NE Books는 그대로 이용할 수 있으며, 동의는 화면 하단 [쿠키 설정]에서 언제든 철회할 수 있습니다.</li>'
  +        '<li class="key">전송 항목: 방문·구매 기록, 쿠키 식별자, IP 주소, 브라우저·기기 정보 / 보유 기간: 최대 2년</li>'
  +        '<li>광고 쿠키는 만 14세 이상만 허용할 수 있습니다.<button type="button" class="ck-more" data-ck="more">자세히 보기</button></li>'
  +      '</ul>'
  +    '</div>'
  +    '<div class="ck-banner-btns">'
  +      '<button type="button" class="ck-btn dark" data-ck="essential">필수만 허용</button>'
  +      '<button type="button" class="ck-btn line" data-ck="settings">설정</button>'
  +      '<button type="button" class="ck-btn fill" data-ck="all">모두 허용</button>'
  +    '</div>'
  +  '</div>'
  +'</section>'
  /* ② 쿠키 설정 SB-03 + 안내 표 SB-04 */
  +'<div class="ck-dim" id="ckSet" aria-hidden="true">'
  +  '<div class="ck-set" role="dialog" aria-modal="true" aria-labelledby="ckSetTit">'
  +    '<div class="ck-set-head"><div><h2 id="ckSetTit">쿠키 설정</h2></div>'
  +      '<button type="button" class="ne-modal-x" data-ck="close" aria-label="닫기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></button></div>'
  +    '<div class="ck-set-body">'
  +      '<div class="ck-item"><div class="ck-item-top"><h3>필수 쿠키<small>로그인 유지, 장바구니, 보안 등 사이트 운영에 꼭 필요한 쿠키</small></h3><span class="ck-always">항상 사용</span></div></div>'
  +      '<div class="ck-item" id="ckAdItem"><div class="ck-item-top"><h3>광고 쿠키 (Meta Pixel)<small>제3자 제공·국외 이전 동의</small></h3>'
  +        '<div class="ck-tg-wrap"><span class="ck-tg-state" id="ckTgState">꺼짐</span><label class="ck-tg"><input type="checkbox" id="ckAd" aria-label="광고 쿠키 사용"><span></span></label></div></div>'
  +        '<table class="ck-table" id="ckTable"><tbody>'
  +          '<tr><th>이전받는 자</th><td>Meta Platforms, Inc. (korealocalagent@support.facebook.com)</td></tr>'
  +          '<tr><th>이전 국가</th><td>미국</td></tr>'
  +          '<tr><th>시기 및 방법</th><td>동의 후 NE Books 이용 시 네트워크를 통해 전송</td></tr>'
  +          '<tr><th>이전 항목</th><td>방문 페이지 주소, 쿠키 식별자, IP 주소, 브라우저·기기 정보, 상품 조회·장바구니·구매·회원가입·이벤트 신청 기록, 구매 금액, 상품 코드</td></tr>'
  +          '<tr><th>이용 목적</th><td>광고 성과 측정 및 최적화, 맞춤형(리타겟팅) 광고, Meta 광고 서비스 개선</td></tr>'
  +          '<tr><th>보유 기간</th><td>수집일로부터 최대 2년. 이 정보로 만든 광고 타겟(리타겟팅 대상)은 180일 보관</td></tr>'
  +          '<tr><th>거부 방법</th><td>동의하지 않거나 [쿠키 설정]에서 언제든 철회할 수 있습니다. 거부해도 NE Books 이용에는 제한이 없으나, 관심사에 맞는 광고가 표시되지 않을 수 있습니다.</td></tr>'
  +        '</tbody></table></div>'
  +      '<p class="ck-policy">자세한 내용은 <a href="#" target="_blank" rel="noopener">개인정보 처리방침</a> 11번(쿠키 등 자동 수집 장치)과 12번(개인정보의 국외 이전)에서 확인할 수 있습니다.</p>'
  +    '</div>'
  +    '<div class="ck-set-foot">'
  +      '<button type="button" class="ck-btn dark" data-ck="essential">필수만 허용</button>'
  +      '<button type="button" class="ck-btn line" data-ck="save">선택 저장</button>'
  +      '<button type="button" class="ck-btn fill" data-ck="all">모두 허용</button>'
  +    '</div>'
  +  '</div>'
  +'</div>'
  /* ③ 연령 확인 SB-05 — 공용 모달 규격, X 없음. 바깥 클릭·뒤로가기·ESC로 닫힘(저장 안 함) = 개발 요청서 212729954 (IT-8750 12/22 임하정B). 버튼 '~입니다' 제거 = 프로덕트전략팀 확정(IT-8540 12/21)
     버튼 순서 [만 14세 미만][만 14세 이상] = 진행 버튼 오른쪽 관례(기획자 결정, IT-8750에 임하정B 확인 요청 예정 — 정보전략실 제안은 [이상][미만]). 두 버튼 같은 무게(보조 버튼) — IT-8750 하정님: 빨강은 선택 강요처럼 보임. 공통 사용 위해 무채색 */
  +'<div class="ne-modal-dim" id="ckAge" aria-hidden="true">'
  +  '<div class="ne-modal" role="alertdialog" aria-modal="true" aria-labelledby="ckAgeTit" style="max-width:400px">'
  +    '<div class="ne-modal-head"><h2 class="ne-modal-title" id="ckAgeTit">만 14세 이상이신가요?</h2></div>'
  +    '<p class="ne-modal-body">광고 쿠키는 만 14세 이상만 허용할 수 있습니다.</p>'
  +    '<div class="ne-modal-btns"><button type="button" class="ne-modal-btn dark" data-age="under">만 14세 미만</button><button type="button" class="ne-modal-btn dark" data-age="over">만 14세 이상</button></div>'
  +  '</div>'
  +'</div>'
  /* ③-2 14세 미만 안내 — 생년월일상 만 14세 미만 로그인 회원이 [모두 허용] 또는 광고 쿠키 ON 시. 문구·[확인] 1버튼 = IT-8750 12/21 임하정B 확정 */
  +'<div class="ne-modal-dim" id="ckKid" aria-hidden="true">'
  +  '<div class="ne-modal" role="alertdialog" aria-modal="true" aria-labelledby="ckKidTit" style="max-width:400px">'
  +    '<div class="ne-modal-head"><h2 class="ne-modal-title" id="ckKidTit">만 14세 미만은 광고 쿠키를 허용할 수 없습니다.</h2></div>'
  +    '<div class="ne-modal-btns"><button type="button" class="ne-modal-btn main" data-kid="ok">확인</button></div>'
  +  '</div>'
  +'</div>'
  +'<div class="ck-toast" id="ckToast" role="status" aria-live="polite"></div>'
  +'<div class="ck-spacer" id="ckSpacer" aria-hidden="true"></div>';

  var PANEL=''
  +'<aside class="ck-panel" id="ckPanel"><b>DEMO · 방문자 상태</b>'
  +  '<label><input type="radio" name="ckUser" value="guest" checked> 비로그인</label>'
  +  '<label><input type="radio" name="ckUser" value="nobirth"> 로그인 · 생년월일 없음</label>'
  +  '<label><input type="radio" name="ckUser" value="adult"> 로그인 · 만 14세 이상</label>'
  +  '<label><input type="radio" name="ckUser" value="child"> 로그인 · 만 14세 미만 (안내 창)</label>'
  +  '<div class="st" id="ckState"></div><button type="button" id="ckReset">선택 기록 삭제 (첫 방문 재현)</button></aside>'
  +'<button type="button" class="ck-panel-tg" id="ckPanelTg">DEMO</button>';

  function boot(){
    if(document.getElementById('ne-cookie')) return;   // 중복 로드 방지
    var wrap=document.createElement('div'); wrap.id='ne-cookie'; wrap.innerHTML=HTML+(DEMO?PANEL:''); document.body.appendChild(wrap);
    var $=function(s){ return document.getElementById(s); };
    var banner=$('ckBanner'), set=$('ckSet'), age=$('ckAge'), ad=$('ckAd'), toastEl=$('ckToast'), spacer=$('ckSpacer');
    var kid=$('ckKid');
    var ageOK=null, ageCb=null, kidCb=null;

    /* 방문자 상태: 실서비스는 서버 값(로그인·생년월일)으로 대체 */
    function user(){ if(!DEMO) return 'guest'; var r=document.querySelector('input[name=ckUser]:checked'); return r?r.value:'guest'; }
    function needsAge(){ var u=user(); return (u==='guest'||u==='nobirth') && ageOK===null; }
    function isChild(){ return user()==='child' || ageOK===false; }
    function ageTag(){ var u=user(); if(u==='adult') return 'birth:14+'; if(u==='child') return 'birth:<14'; return ageOK===null?null:(ageOK?'confirm:14+':'confirm:<14'); }

    function read(){ try{ return JSON.parse(localStorage.getItem(KEY)); }catch(e){ return null; } }
    function save(adOn){
      var rec={ essential:true, ad:!!adOn && !isChild(), age:ageTag(), at:new Date().toISOString() };
      localStorage.setItem(KEY, JSON.stringify(rec));
      hideBanner(); closeSet(); renderState();
      toast('쿠키 설정을 저장했습니다.');   // 어떤 버튼으로 저장해도 같은 문구 (IT-8750)
    }
    function allowAll(){
      if(user()==='child') return askKid(function(){ save(false); });   // 생년월일상 14세 미만 회원 → 안내 창 후 필수만 저장
      if(needsAge()) return askAge(function(ok){ save(ok); });
      save(true);
    }

    var ageCancel=null;
    function askAge(cb, onCancel){
      ageCb=cb; ageCancel=onCancel||null; age.classList.add('on'); age.setAttribute('aria-hidden','false'); age.querySelector('[data-age=over]').focus();
      try{ history.pushState({ckAge:1}, ''); }catch(e){}   // 뒤로가기로 닫기
    }
    function hideAge(fromPop){
      age.classList.remove('on'); age.setAttribute('aria-hidden','true');
      if(!fromPop && history.state && history.state.ckAge){ try{ history.back(); }catch(e){} }
    }
    function dismissAge(fromPop){   // 바깥 클릭·뒤로가기·ESC = 선택 없이 닫기, 저장 안 함
      if(!age.classList.contains('on')) return;
      hideAge(fromPop);
      var c=ageCancel; ageCb=null; ageCancel=null; if(c) c();
    }
    age.addEventListener('click', function(e){
      if(e.target===age) return dismissAge(false);
      var b=e.target.closest('[data-age]'); if(!b) return;
      ageOK=(b.getAttribute('data-age')==='over');
      hideAge(false);
      var cb=ageCb; ageCb=null; ageCancel=null; if(cb) cb(ageOK);
    });
    addEventListener('popstate', function(){ dismissAge(true); });

    function askKid(cb){ kidCb=cb; kid.classList.add('on'); kid.setAttribute('aria-hidden','false'); kid.querySelector('[data-kid]').focus(); }
    kid.addEventListener('click', function(e){
      if(!e.target.closest('[data-kid]')) return;
      kid.classList.remove('on'); kid.setAttribute('aria-hidden','true');
      var cb=kidCb; kidCb=null; if(cb) cb();
    });

    function openSet(toTable){
      // 안내 표는 항상 펼침 (IT-8750 하정님: 정보전략실 "펼쳐 보이게" 요청 → 접기 버튼 삭제). 배너 '자세히 보기'는 표 위치로 스크롤만
      var r=read(); ad.checked=!!(r&&r.ad); syncTg();   // 현재 선택 상태 반영
      set.classList.add('on'); set.setAttribute('aria-hidden','false'); document.documentElement.style.overflow='hidden';
      var body=set.querySelector('.ck-set-body'); body.scrollTop=0;
      if(toTable){ requestAnimationFrame(function(){ body.scrollTop=$('ckAdItem').offsetTop-body.offsetTop; var t=$('ckTable'); t.classList.remove('flash'); void t.offsetWidth; t.classList.add('flash'); }); }
    }
    function closeSet(){ set.classList.remove('on'); set.setAttribute('aria-hidden','true'); document.documentElement.style.overflow=''; }
    function syncTg(){ $('ckTgState').textContent=ad.checked?'켜짐':'꺼짐'; }
    ad.addEventListener('change', function(){
      if(ad.checked){
        if(user()==='child'){ ad.checked=false; askKid(null); }   // 생년월일상 14세 미만 회원 → 안내 창
        else if(isChild()){ ad.checked=false; askKid(null); }
        else if(needsAge()){ askAge(function(ok){ ad.checked=ok; syncTg(); if(!ok) askKid(null); }, function(){ ad.checked=false; syncTg(); }); }   // 토스트 대신 안내 창
      }
      syncTg();
    });

    document.addEventListener('click', function(e){
      var a=e.target.closest('[data-ck]'); if(!a) return;
      var act=a.getAttribute('data-ck');
      if(act==='footer') e.preventDefault();
      if(act==='essential') save(false);
      else if(act==='all') allowAll();
      else if(act==='settings'||act==='footer') openSet(false);
      else if(act==='more') openSet(true);
      else if(act==='close') closeSet();
      else if(act==='save') save(ad.checked);
    });
    set.addEventListener('click', function(e){ if(e.target===set) closeSet(); });
    document.addEventListener('keydown', function(e){ if(e.key==='Escape' && age.classList.contains('on')){ dismissAge(false); return; } if(e.key==='Escape' && set.classList.contains('on') && !age.classList.contains('on') && !kid.classList.contains('on')) closeSet(); });

    /* 하단 고정 바 위에 배너 배치 + 플로팅 요소를 배너만큼 올림 + 문서 끝 여백 */
    var raf=0;
    function layout(){
      raf=0;
      var on=banner.classList.contains('on'), off=0;
      BOTTOM_BARS.forEach(function(s){ var el=document.querySelector(s); if(!el) return;
        var cs=getComputedStyle(el); if(cs.display==='none'||cs.position!=='fixed') return;
        var r=el.getBoundingClientRect(); if(r.height && r.top<innerHeight) off=Math.max(off, innerHeight-r.top); });
      banner.style.setProperty('--ck-off', off+'px'); banner.classList.toggle('at-bottom', off===0);
      var mo=innerWidth<=767, h=on?banner.offsetHeight:0, hid=0;
      if(on && innerWidth<=767) HIDE_BARS.forEach(function(s){ var el=document.querySelector(s); if(el && getComputedStyle(el).display!=='none') hid=Math.max(hid, el.offsetHeight); });
      document.documentElement.style.setProperty('--ck-h', mo?Math.max(0,h-hid)+'px':'0px');   // MO만 플로팅 올림(PC 카드는 왼쪽이라 오른쪽 퀵메뉴와 안 겹침)
      spacer.style.height=(on?h+(mo?0:40):0)+'px';   // 문서 끝까지 스크롤하면 푸터가 배너에 안 가려지게
      document.documentElement.classList.toggle('ck-open', on);
    }
    function queue(){ if(!raf) raf=requestAnimationFrame(layout); }
    addEventListener('resize', queue); addEventListener('scroll', queue, {passive:true});
    function showBanner(){ banner.classList.add('on'); queue(); setTimeout(queue,350); }
    function hideBanner(){ banner.classList.remove('on'); queue(); }

    var tt; function toast(m){ toastEl.textContent=m; toastEl.classList.add('on'); clearTimeout(tt); tt=setTimeout(function(){ toastEl.classList.remove('on'); },2200); }

    /* ④ 푸터 [쿠키 설정] — 개인정보처리방침 바로 옆 */
    function addFooterLink(){
      var navs=document.querySelectorAll('.foot-nav, .fm-nav'); if(!navs.length) return false;
      Array.prototype.forEach.call(navs, function(n){
        if(n.querySelector('.ck-foot')) return;
        var pp=null; Array.prototype.forEach.call(n.querySelectorAll('a'), function(x){ if(!pp && x.textContent.trim()==='개인정보처리방침') pp=x; });
        var a=document.createElement('a'); a.href='#'; a.className='ck-foot'; a.setAttribute('data-ck','footer'); a.textContent='쿠키 설정';
        if(pp) pp.insertAdjacentElement('afterend', a); else n.insertBefore(a, n.firstChild);
      });
      return true;
    }
    if(!addFooterLink()){ var n=0, iv=setInterval(function(){ if(addFooterLink()||++n>60) clearInterval(iv); },50); }

    /* 데모 패널 */
    function renderState(){
      if(!DEMO) return; var r=read();
      $('ckState').innerHTML = r ? '저장됨<br>광고 쿠키: <em style="color:'+(r.ad?'#E83828':'#666')+'">'+(r.ad?'허용':'거부')+'</em><br>연령: '+(r.age||'-')+'<br>Meta 픽셀: '+(r.ad?'실행':'미실행')
                                 : '선택 기록 없음 → 배너 노출<br>Meta 픽셀: 미실행';
    }
    if(DEMO){
      $('ckReset').addEventListener('click', function(){ localStorage.removeItem(KEY); ageOK=null; renderState(); showBanner(); toast('선택 기록을 지웠습니다.'); });
      Array.prototype.forEach.call(document.querySelectorAll('input[name=ckUser]'), function(r){ r.addEventListener('change', function(){ ageOK=null; }); });
      $('ckPanelTg').addEventListener('click', function(){ $('ckPanel').classList.add('open'); });
      document.addEventListener('click', function(e){ var p=$('ckPanel'); if(p.classList.contains('open') && !p.contains(e.target) && e.target.id!=='ckPanelTg') p.classList.remove('open'); });
    }

    renderState();
    if(!read()) requestAnimationFrame(showBanner); else queue();   // 첫 방문 / 선택 기록 없음 → 노출
  }
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
