const board=document.querySelector('#board'), msg=document.querySelector('#msg');
const money=n=>'৳ '+Number(n).toFixed(2);
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const number=(label,name,max)=>`<label>${label}<input required type="number" name="${name}" min="1" max="${max}" value="1"></label>`;
const action=(op,label,id='',proof='',kind='')=>`<button type="button" data-op="${op}" data-id="${id}" data-proof="${proof}" data-kind="${kind}" class="${['close','reject','read'].includes(op)?'alt':''}">${label}</button>`;
function advertiser(d){
 return `<section><article><h2>ক্যাম্পেইন তৈরি</h2>
 <form data-op="publish"><label>কাজের নাম<input name="title" required minlength="3" maxlength="100"></label>
 <label>নির্দেশনা ও কী প্রমাণ লাগবে<textarea name="brief" required minlength="10" maxlength="2000"></textarea></label>
 ${number('কতজন কর্মী','slots',10000)}${number('জনপ্রতি খরচ (৳)','price',10000)}
 <output></output><small>প্রকাশের সময় পুরো বাজেট সংরক্ষিত হবে। ক্যাম্পেইন বন্ধ করলে অব্যবহৃত টাকা ফেরত পাবেন।</small><button>প্রকাশ করুন</button></form></article>
 <article><h2>বাজেট যোগ করুন</h2><p>অনুরোধ করে রেফারেন্স নম্বরসহ <a href="contact.html">সাপোর্টে যোগাযোগ করুন</a>। পেমেন্ট যাচাইয়ের পর টাকা যোগ হবে।</p>
 ${d.deposits?.some(x=>!x.paid)?'':`<form data-op="deposit">${number('পরিমাণ (৳)','amount',1000000)}<button>ডিপোজিট অনুরোধ</button></form>`}
 ${(d.deposits||[]).map(x=>`<aside>${money(x.amount)} · ${x.paid?'যোগ হয়েছে':'যাচাই বাকি'}<br><small>${x.id}</small></aside>`).join('')}</article></section>`;
}
function card(j,ad){
 const proofs=j.proofs||[], reward=money(j.price*.75);
 return `<article><div class="row"><h2>${esc(j.title)}</h2><b>${reward} / কর্মী</b></div>
 <small>${j.closed?'বন্ধ':j.left+' / '+j.slots+' স্থান খালি'} ${ad?' · মোট বাজেট '+money(j.price*j.slots):''}</small>
 <p>${esc(j.brief)}</p>
 ${proofs.map(p=>`<aside><b>${({approved:'অনুমোদিত · '+reward,rejected:'বাতিল',pending:'যাচাই বাকি'})[p.state]}</b>
 <p>${esc(p.evidence)}</p>${p.reason?'<p>কারণ — '+esc(p.reason)+'</p>':''}
 ${ad&&p.state==='pending'?`<div class="row">${action('approve','অনুমোদন ও পেমেন্ট',j.id,p.id)}${action('reject','বাতিল',j.id,p.id)}</div>`:''}</aside>`).join('')}
 ${ad&&!j.closed&&!proofs.some(x=>x.state==='pending')?action('close','ক্যাম্পেইন বন্ধ করুন',j.id):''}
 ${!ad&&!proofs.length&&!j.closed&&j.left>0?`<form data-op="submit"><input type="hidden" name="id" value="${j.id}"><label>প্রমাণ বা লিংক<textarea name="evidence" minlength="3" maxlength="2000" required></textarea></label><button>প্রমাণ জমা দিন</button></form>`:''}</article>`;
}
function render(d){
 if(!d.kind){
 board.innerHTML='<h1>অ্যাকাউন্টের ধরন বাছুন</h1>একবার বাছলে এই অ্যাকাউন্টে ধরন বদলানো যাবে না।<section>'+
 ['worker','advertiser'].map(k=>`<article><h2>${k==='worker'?'Worker':'Advertiser'}</h2><p>${k==='worker'?'কাজ করে প্রমাণ জমা দিন। অনুমোদনে ওয়ালেটে টাকা পাবেন।':'বাজেট যোগ করে কাজ দিন ও প্রমাণ যাচাই করুন।'}</p>${action('join',k==='worker'?'কাজ করব':'কাজ দেব','','',k)}</article>`).join('')+'</section>';return;
 }
 const ad=d.kind==='advertiser', jobs=d.jobs||[];
 board.innerHTML=`<div class="hero row"><div><h1>${ad?'Advertiser':'Worker'}</h1>${ad?'ব্যবহারযোগ্য বাজেট':'ওয়ালেট'} · <b>${money(ad?d.funds:d.balance)}</b></div>${action('read','রিফ্রেশ')}</div>`+
 (ad?advertiser(d)+'<h2>আমার ক্যাম্পেইন</h2>':'<h2>নতুন কাজ</h2>')+
 (jobs.filter(j=>ad||!j.proofs).map(j=>card(j,ad)).join('')||'<article>এখন কোনো কাজ নেই।</article>')+
 (ad?'':'<h2>আমার জমা দেওয়া কাজ</h2>'+(jobs.filter(j=>j.proofs).map(j=>card(j,false)).join('')||'<article>এখনো কিছু জমা দেননি।</article>'));
 const f=board.querySelector('form[data-op="publish"]');
 if(f){
 f.oninput=()=>{const price=Number(f.elements.price.value),total=price*f.elements.slots.value;
 f.querySelector('output').textContent='মোট '+money(total)+' · প্রতিজন পাবেন '+money(price*.75)+' · সার্ভিস ফি (২৫%) '+money(total*.25)};
 f.oninput();
 }
}
let busy=false;
async function run(op,payload={}){
 if(busy)return;
 busy=true;msg.textContent='অপেক্ষা করুন…';
 board.querySelectorAll('button').forEach(b=>b.disabled=true);
 try{
 const db=window.ujrahAuth.getClient();
 if(!db)throw Error();
 if(!(await db.auth.getSession()).data.session){
 board.innerHTML='<article><h1>কাজের বাজার</h1><a href="login.html?next=market">লগইন</a> অথবা <a href="signup.html?next=market">নতুন অ্যাকাউন্ট</a></article>';msg.textContent='';return;
 }
 const {data,error}=await db.rpc('uj_market_action',{op,payload});
 if(error)throw error;
 render(data);msg.textContent=op==='read'?'':'সম্পন্ন হয়েছে';
 }catch(e){
 msg.textContent=e.code==='P0001'?e.message:e.code==='23514'?'লেখা ও সংখ্যার সীমা যাচাই করুন।':'তথ্য পাওয়া যায়নি। পেজ রিফ্রেশ করে অবস্থা দেখুন।';
 if(!board.querySelector('article'))board.innerHTML=action('read','আবার চেষ্টা করুন');
 }finally{busy=false;board.querySelectorAll('button').forEach(b=>b.disabled=false)}
}
board.onsubmit=e=>{
 e.preventDefault();const f=e.target;
 if(f.dataset.op==='publish'&&!confirm('বাজেট সংরক্ষণ করে প্রকাশ করবেন?'))return;
 run(f.dataset.op,Object.fromEntries(new FormData(f)));
};
board.onclick=e=>{
 const b=e.target.closest('button[data-op]');if(!b)return;
 const {op,id,proof,kind}=b.dataset;
 const ask={join:kind+' অ্যাকাউন্ট নিশ্চিত করবেন?',approve:'অনুমোদন করে টাকা দেবেন?',close:'স্থায়ীভাবে বন্ধ করবেন?'};
 if(ask[op]&&!confirm(ask[op]))return;
 const reason=op==='reject'?prompt('বাতিলের কারণ লিখুন'):'';
 if(reason!==null)run(op,{...(id?{id}:{}),proof,kind,reason});
};
run('read');
