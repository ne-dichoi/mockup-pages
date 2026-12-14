/* ============================================================
   NE_Books 공용 모달 헬퍼 (css/ne-modal.css 와 함께 사용)
   사용: NEModal.open({
     title:'로그인 후 이용하실 수 있습니다',
     desc:'로그인 페이지로 이동하시겠습니까?',
     cancelText:'취소', confirmText:'로그인',
     onConfirm:function(){ location.href='index.html'; },
     onCancel:function(){}, showClose:true
   });
   - 독립 네임스페이스(NEModal). 기존 팝업/스크립트에 영향 없음.
   ============================================================ */
(function(global){
  var X_SVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
  var dim=null, escBound=false, lastConf=null;

  function esc(s){ return String(s==null?'':s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  function close(){
    if(dim){ dim.classList.remove('on'); }
    document.removeEventListener('keydown', onEsc);
    escBound=false;
  }
  function onEsc(e){ if(e.key==='Escape'){ close(); if(lastConf&&lastConf.onCancel) lastConf.onCancel(); } }

  function open(opts){
    opts=opts||{}; lastConf=opts;
    if(!dim){
      dim=document.createElement('div'); dim.className='ne-modal-dim';
      document.body.appendChild(dim);
      dim.addEventListener('click', function(e){ if(e.target===dim){ close(); if(lastConf&&lastConf.onCancel) lastConf.onCancel(); } });
    }
    var showClose = opts.showClose!==false;
    var hasCancel = opts.cancelText!==null && opts.cancelText!==undefined;
    var btns='';
    if(hasCancel) btns+='<button type="button" class="ne-modal-btn sub" data-act="cancel">'+esc(opts.cancelText||'취소')+'</button>';
    btns+='<button type="button" class="ne-modal-btn main" data-act="confirm">'+esc(opts.confirmText||'확인')+'</button>';

    dim.innerHTML=
      '<div class="ne-modal" role="dialog" aria-modal="true" aria-label="'+esc(opts.title||'알림')+'">'
      +'<div class="ne-modal-head">'
        +'<p class="ne-modal-title">'+esc(opts.title||'')+'</p>'
        +(showClose?'<button type="button" class="ne-modal-x" aria-label="닫기" data-act="cancel">'+X_SVG+'</button>':'')
      +'</div>'
      +(opts.desc?'<p class="ne-modal-body">'+String(opts.desc).replace(/\n/g,'<br>')+'</p>':'')
      +'<div class="ne-modal-btns">'+btns+'</div>'
      +'</div>';

    dim.querySelectorAll('[data-act]').forEach(function(b){
      b.addEventListener('click', function(){
        var act=b.getAttribute('data-act'); close();
        if(act==='confirm'){ if(opts.onConfirm) opts.onConfirm(); }
        else { if(opts.onCancel) opts.onCancel(); }
      });
    });

    dim.classList.add('on');
    if(!escBound){ document.addEventListener('keydown', onEsc); escBound=true; }
  }

  global.NEModal={ open:open, close:close };
})(window);
