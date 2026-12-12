/* Single source of truth for every app screen + flow.
   The deck (index.html) and prototype mode (proto/index.html) both render from here,
   so an edit in this file shows up in both places. */
{
const sb = `<div class="sb"><span>9:41</span><i><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="7" width="3" height="5" rx="1" fill="currentColor"/><rect x="5" y="5" width="3" height="7" rx="1" fill="currentColor"/><rect x="10" y="2.5" width="3" height="9.5" rx="1" fill="currentColor"/><rect x="15" y="0" width="3" height="12" rx="1" fill="currentColor"/></svg><svg width="25" height="12" viewBox="0 0 25 12"><rect x=".5" y=".5" width="21" height="11" rx="3" fill="none" stroke="currentColor" opacity=".4"/><rect x="2" y="2" width="16" height="8" rx="2" fill="currentColor"/><rect x="23" y="4" width="1.5" height="4" rx=".7" fill="currentColor" opacity=".4"/></svg></i></div>`;

const ico = {
  menu:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2a1a5e" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg>`,
  bell:`<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2a1a5e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/></svg>`,
  video:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"><rect x="2" y="6" width="14" height="12" rx="3"/><path d="m16 10 6-3v10l-6-3z"/></svg>`,
  mail:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m3 7 9 6 9-6"/></svg>`,
  quiz:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5V14M12 17.5v.01"/></svg>`,
  heart:c=>`<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>`,
  home:c=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linejoin="round"><path d="M4 11 12 4l8 7v9H4z"/></svg>`,
  user:c=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/></svg>`,
  wave:c=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round"><path d="M7 12c0-3 2-5 5-5M4 12c0-5 3-8 8-8M17 12c0 3-2 5-5 5M20 12c0 5-3 8-8 8"/></svg>`,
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
    <div class="row">
      <div class="st on"><u>${ico.video('#fff')}</u>Know Yourself</div>
      <div class="st"><u>${ico.mail('#9a93ad')}</u>Letter</div>
      <div class="st"><u>${ico.quiz('#9a93ad')}</u>Quiz &amp; vibe</div>
      <div class="st"><u>${ico.heart('#9a93ad')}</u>First picks</div>
    </div>
  </div>
  <div class="card">
    <small data-pin="8">Step 1 of 4</small>
    <h3><span data-pin="1">Know Yourself</span></h3>
    <p><span data-pin="3">We'd love to meet you first.</span></p>
    <p style="margin-top:6px"><span data-pin="4">Start with a 30-minute video session</span> with your <span data-pin="2">Wingmate</span>.</p>
    <div class="aud">
      <span class="av"><svg viewBox="0 0 40 40" width="100%" height="100%"><defs><linearGradient id="avg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffd9c2"/><stop offset="1" stop-color="#f4a58a"/></linearGradient></defs><rect width="40" height="40" fill="url(#avg)"/><path d="M4 40c1-8 7-12 16-12s15 4 16 12z" fill="#3b2283"/><rect x="17" y="21" width="6" height="8" rx="3" fill="#e8a285"/><path d="M11 20c-1-9 4-14 10-14s10 5 8 14c-1-5-3-7-9-7s-8 2-9 7z" fill="#2a1a3d"/><ellipse cx="20" cy="19" rx="7" ry="8" fill="#f3bfa3"/><path d="M12 19c0-8 4-11 9-11s8 3 7 9c-2-4-5-5-9-5s-6 3-7 7z" fill="#2a1a3d"/><circle cx="17.3" cy="19" r=".9" fill="#2a1a3d"/><circle cx="22.7" cy="19" r=".9" fill="#2a1a3d"/><path d="M17.5 23c1.5 1.4 3.5 1.4 5 0" stroke="#b5523f" stroke-width="1.2" fill="none" stroke-linecap="round"/></svg></span>
      <div class="pill" data-pin="5"><span class="pl">${ico.play}</span><div><em>Hear from them</em></div><div class="wave">${wave}</div><time>0:46</time></div>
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
    'home-new':{name:'Home · proposed',kind:'ghost',html:ghost('Placeholder · UI pending','They started with a letter. Now they\'re together.','Result first, then the person, then what to expect, then the price.',[
      ['Story strip','3 real-feeling stories, tap to open · illustrative for now'],
      ['Meet your Wingmate','A relationship expert with expertise in human behaviour and emotion.'],
      ['What to expect','30 minutes · one-on-one · on video · no wrong answers'],
      ['Price','One payment of ₹299. Everything included. Lifetime access.']],'Book my session · ₹299'),
      note:'P0. Replaces the process card with proof and plain language.'},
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
