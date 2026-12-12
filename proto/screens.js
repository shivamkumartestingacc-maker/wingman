/* Single source of truth for every app screen + flow.
   The deck (index.html) and prototype mode (proto/index.html) both render from here,
   so an edit in this file shows up in both places. */
{
const sb = `<div class="stb"><span>9:41</span><i><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor"/><rect x="10" y="2.5" width="3" height="9.5" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg><svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor"/><rect x="23" y="4" width="1.5" height="4" rx=".7" fill="currentColor" opacity=".4"/></svg></i></div>`;

const advImg = 'data:image/jpeg;base64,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';

const ico = {
  menu:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2a1a5e" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>`,
  bell:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2a1a5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>`,
  video:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="3"/><path d="m16 10 6-3v10l-6-3z"/></svg>`,
  mail:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg>`,
  quiz:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5v.01"/></svg>`,
  heart:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`,
  home:c=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="${c}" stroke="${c}" stroke-width="2" stroke-linejoin="round"><path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/></svg>`,
  user:c=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>`,
  wave:c=>`<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V3.5a1.5 1.5 0 0 1 3 0V10M14 10V5a1.5 1.5 0 0 1 3 0v8M17 9a1.5 1.5 0 0 1 3 0v5a7 7 0 0 1-7 7h-1a6 6 0 0 1-5-3l-2.5-4a1.5 1.5 0 0 1 2.4-1.8L8 14"/></svg>`,
  play:`<svg width="10" height="12" viewBox="0 0 10 12"><path d="M1 1l8 5-8 5z" fill="#3b2283"/></svg>`
};
const wave = [6,10,14,8,16,12,18,9,13,7,15,11,17,8,12,6,10,14,9,5,11,8].map(h=>`<i style="height:${h}px"></i>`).join('');

/* Current Wingmann Home, recreated from the live app screenshot.
   data-pin numbers line up with the annotations on deck slide 7. */
const homeNow = `
${sb}
<div class="body">
  <div class="top"><span class="ic">${ico.menu}</span><b>Wingmann</b><span class="ic">${ico.bell}</span></div>
  <div class="hi">Good afternoon, Shivam</div>
  <div class="steps" data-pin="8"><h4>Before your first match</h4>
    <div class="srow">
      <div class="st on"><u>${ico.video('#fff')}</u>Know Yourself</div>
      <div class="st"><u>${ico.mail('#9a93ad')}</u>Letter</div>
      <div class="st"><u>${ico.quiz('#9a93ad')}</u>Quiz &amp; vibe</div>
      <div class="st"><u>${ico.heart('#9a93ad')}</u>First picks</div>
    </div>
  </div>
  <div class="hcard">
    <small data-pin="8">Step 1 of 4</small>
    <h3><span data-pin="1">Know Yourself</span></h3>
    <p><span data-pin="3">We'd love to meet you first.</span></p>
    <p style="margin-top:6px"><span data-pin="4">Start with a 30-minute video session</span> with your <span data-pin="2">Wingmate</span>.</p>
    <div class="aud" data-pin="5">
      <span class="av"><img src="${advImg}" alt="" style="width:100%;height:100%;object-fit:cover;display:block"></span>
      <div class="apill"><span class="pl">${ico.play}</span><div><em>Hear from them</em></div><div class="wave">${wave}</div><time>0:46</time></div>
    </div>
    <div class="pay"><b data-pin="6" class="pl-l">₹299</b><button>Choose a time</button></div>
  </div>
  <a class="lnk"><span data-pin="7">What is a Know Yourself Session?</span></a>
  <nav class="nav">
    <span class="on">${ico.home('#4b2fa6')}Home</span>
    <span>${ico.heart('#9a93ad')}Matches</span>
    <span class="mid"><u>${ico.mail('#fff')}</u></span>
    <span>${ico.wave('#9a93ad')}My Waves</span>
    <span>${ico.user('#9a93ad')}Profile</span>
  </nav>
</div>`;


const dots = [0,1,2,3].map(i=>`<span class="hn-st${i===0?' on':''}"><i></i><i></i><i></i><i></i><i></i><i></i>${i===0?'':''}</span>`).join('');
const tick = `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#5b3cc4" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12 5 5 9-10"/></svg>`;
const shield = `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#2f7a52" stroke-width="2.2" stroke-linejoin="round"><path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/></svg>`;
const homeNew = `
${sb}
<div class="body">
  <div class="top"><span class="ic">${ico.menu}</span><b>Wingmann</b><span class="ic">${ico.bell}</span></div>
  <div class="hi">Good afternoon, Shivam</div>
  <div class="hn-card hn-prog">
    <div class="hn-h"><b>4 steps to your first date</b><em>Step 1 of 4</em></div>
    <div class="hn-trk">${dots}</div>
    <div class="hn-lb"><span class="on">Your call</span><span>Your letter</span><span>Your match</span><span>First date</span></div>
  </div>
  <div class="hn-card hn-call">
    <h3>A letter that finds your match.</h3>
    <div class="hn-w"><img src="${advImg}" alt=""><div><b>Your Wingmate</b><small>Relationship expert · human behaviour &amp; emotion</small></div></div>
    <ul class="hn-get">
      <li>${tick}<span><b>Your letter</b>, written after one 30-min video call</span></li>
      <li>${tick}<span><b>Matches at 12:00 PM</b>, each sent with your letter</span></li>
      <li>${tick}<span><b>Lifetime access.</b> No subscription.</span></li>
    </ul>
    <div class="hn-pay"><div><b>₹299</b><small>One time, everything included</small></div><button>Choose a time</button></div>
    <div class="hn-ref">${shield} Call doesn't happen? Full refund.</div>
  </div>
  <div class="hn-sec"><b>Letters that led to dates</b><small>Illustrative</small></div>
  <div class="hn-row">${'<div class="hn-s"><div class="hn-e"><svg viewBox="0 0 120 80" width="104" height="69" style="transform:rotate(-3deg);filter:drop-shadow(0 6px 8px rgba(80,55,20,.22))"><defs><linearGradient id="ea" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1e6cf"/><stop offset="1" stop-color="#dcc9a2"/></linearGradient></defs><rect x="2" y="4" width="116" height="72" rx="4" fill="url(#ea)"/><path d="M2 8 60 46 118 8" fill="#ead9b8" stroke="#cdb98f" stroke-width="1"/><path d="M2 74 46 40M118 74 74 40" stroke="#cdb98f" stroke-width="1" fill="none"/><circle cx="60" cy="46" r="9.5" fill="#b3202e"/><circle cx="60" cy="46" r="6.3" fill="none" stroke="#d24a55" stroke-width="1.2"/><circle cx="57.4" cy="43.4" r="2.2" fill="#e8808a" opacity=".6"/></svg></div><p>"The date was easy. She is exactly who I wanted."</p><small>Meera & Karan · Pune</small></div><div class="hn-s"><div class="hn-e"><svg viewBox="0 0 120 80" width="104" height="69" style="transform:rotate(2deg);filter:drop-shadow(0 6px 8px rgba(80,55,20,.22))"><defs><linearGradient id="eb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1e6cf"/><stop offset="1" stop-color="#dcc9a2"/></linearGradient></defs><rect x="2" y="4" width="116" height="72" rx="4" fill="url(#eb)"/><path d="M2 8 60 46 118 8" fill="#ead9b8" stroke="#cdb98f" stroke-width="1"/><path d="M2 74 46 40M118 74 74 40" stroke="#cdb98f" stroke-width="1" fill="none"/><circle cx="60" cy="46" r="9.5" fill="#b3202e"/><circle cx="60" cy="46" r="6.3" fill="none" stroke="#d24a55" stroke-width="1.2"/><circle cx="57.4" cy="43.4" r="2.2" fill="#e8808a" opacity=".6"/></svg></div><p>"My letter sounded like me. He had read it twice."</p><small>Aditi & Rohan · Bengaluru</small></div><div class="hn-s"><div class="hn-e"><svg viewBox="0 0 120 80" width="104" height="69" style="transform:rotate(-2deg);filter:drop-shadow(0 6px 8px rgba(80,55,20,.22))"><defs><linearGradient id="ec" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f1e6cf"/><stop offset="1" stop-color="#dcc9a2"/></linearGradient></defs><rect x="2" y="4" width="116" height="72" rx="4" fill="url(#ec)"/><path d="M2 8 60 46 118 8" fill="#ead9b8" stroke="#cdb98f" stroke-width="1"/><path d="M2 74 46 40M118 74 74 40" stroke="#cdb98f" stroke-width="1" fill="none"/><circle cx="60" cy="46" r="9.5" fill="#b3202e"/><circle cx="60" cy="46" r="6.3" fill="none" stroke="#d24a55" stroke-width="1.2"/><circle cx="57.4" cy="43.4" r="2.2" fill="#e8808a" opacity=".6"/></svg></div><p>"Three weeks of chat, then a real date. No games."</p><small>Neha & Vikram · Mumbai</small></div>'}</div>
  <nav class="nav">
    <span class="on">${ico.home('#4b2fa6')}Home</span>
    <span>${ico.heart('#9a93ad')}Matches</span>
    <span class="mid"><u>${ico.mail('#fff')}</u>Letter</span>
    <span>${ico.wave('#9a93ad')}My Waves</span>
    <span>${ico.user('#9a93ad')}Profile</span>
  </nav>
</div>`;

/* Placeholder: screen name, one-line intent, and the content blocks it must carry. */
const ghost = (tag,title,intent,blocks,cta) => `
${sb}
<div class="body">
  <span class="tag">${tag}</span>
  <h3>${title}</h3>
  <p>${intent}</p>
  <ol>${blocks.map(([k,v])=>`<li><b>${k}</b>${v}</li>`).join('')}</ol>
  ${cta?`<div class="ctab">${cta}</div>`:''}
</div>`;

window.W = {
  screens:{
    'home-now':{name:'Home · current',kind:'now',html:homeNow,
      note:'Recreated from the live app. This is where 9 in 10 people stop.'},
    'onb':{name:'Onboarding · 4 taps',kind:'ghost',html:ghost('Placeholder · UI pending','Tell us what you\'re building.','Four tap questions. Each answer is reflected back and becomes your Wingmate\'s briefing.',[
      ['Q1','What are you here to build?'],['Q2','How do you like to move in a new relationship?'],['Q3','When there\'s a disagreement, you usually…'],['Q4','What does a good Sunday look like?']],'Continue'),
      note:'Goal gradient + endowed progress. No religion or caste questions here.'},
    'home-new':{name:'Home · proposed',kind:'hn',html:homeNew,
      note:'P0. Progress toward a date, a named expert, price and refund up front, letters as proof.'},
    'story':{name:'Story · tap-through',kind:'ghost',html:ghost('Placeholder · UI pending','Meera & Karan, Pune','Five beats, tap to move. Skimmable in 30 seconds.',[
      ['1 · Before','Two years of apps. Lots of chat, no plans.'],['2 · The call','30 minutes with her Wingmate.'],
      ['3 · Her letter','"Warm, direct, slow to trust. Wants a partner who is calm in disagreement…"'],
      ['4 · The match','Karan\'s letter arrived at 12:00 PM.'],['5 · Now','Café in Pune. Together 8 months.']],'Shared with permission · illustrative'),
      note:'Illustrative placeholder story. Replace with real, consented stories before launch.'},
    'wingmate':{name:'Wingmate · sheet',kind:'ghost',html:ghost('Placeholder · UI pending','Meet your Wingmate.','One person who listens, then writes your letter.',[
      ['Who','A relationship expert with expertise in human behaviour and emotion.'],
      ['The call','30 minutes, one-on-one, on video. No wrong answers.'],
      ['After','Your letter goes to people who fit what you want to build.'],
      ['Not the right fit yet?','You get personal pointers and can reapply in 90 days.']],'Pick a time'),
      note:'Expectation + not-approved disclosure before any payment.'},
    'slot':{name:'Pick a time',kind:'ghost',html:ghost('Placeholder · UI pending','Pick a time that works.','Slot first. Nothing is charged yet.',[
      ['Days','Next 7 days, horizontal'],['Times','Morning · Afternoon · Evening groups'],
      ['Reassure','Pick a time first. You pay only to confirm it.']],'Hold this slot'),
      note:'Commitment before cost (foot-in-the-door).'},
    'pay':{name:'Confirm · ₹299',kind:'ghost',html:ghost('Placeholder · UI pending','Confirm your session.','Your slot is held for 10 minutes.',[
      ['Session','Sat, 14 Dec · 6:30 PM · 30 min video'],['Includes','Your letter, daily curated matches, lifetime access'],
      ['If it doesn\'t happen','Your ₹299 goes back to you.']],'Pay ₹299 and confirm'),
      note:'Risk reversal next to the button, not in FAQ.'},
    'booked':{name:'Booked',kind:'ghost',html:ghost('Placeholder · UI pending','You\'re all set.','We\'ll see you Saturday at 6:30 PM.',[
      ['Next','Add to calendar · we\'ll remind you an hour before'],['Prepare','Nothing to prepare. Come as you are.'],
      ['Meanwhile','Read how Aditi & Rohan met']],'Add to calendar'),
      note:'Peak moment. Motion direction pending.'}
  },
  flows:{
    current:{name:'Current flow',steps:['home-now']},
    proposed:{name:'Proposed flow',steps:['onb','home-new','story','wingmate','slot','pay','booked']}
  },
  /* Phone shell around any screen markup. */
  frame:inner=>`<div class="shell"><i class="btn b1"></i><i class="btn b2"></i><i class="btn b3"></i><i class="btn b4"></i><div class="bz"><div class="vp"><div class="isl"></div>${inner}</div></div></div>`,
  /* Render one screen into a .dev element. opts: {ann:true} adds pins. */
  render(el,id,opts={}){
    const s=this.screens[id]; if(!s) return;
    el.innerHTML=this.frame(`<div class="ph ${s.kind}${opts.ann?' ann':''}">${s.html}</div>`);
  },
  mount(root=document){
    root.querySelectorAll('.dev[data-screen]').forEach(el=>this.render(el,el.dataset.screen,{ann:el.hasAttribute('data-ann')}));
  }
};

/* Edits made in prototype mode (stored in this browser) override the placeholder screens, in the deck too. */
try{const e=JSON.parse(localStorage.getItem('wm-edits')||'{}');for(const k in e)if(W.screens[k]&&W.screens[k].kind==='ghost')W.screens[k].html=e[k]}catch(_){}
}
