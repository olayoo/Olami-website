{
const services=[
 ['Premarital package','Practical help · Four sessions and tests','Four guided sessions on communication, money, in-laws, faith and expectations, plus genotype, blood group and general health tests arranged with a partner laboratory, and every result explained in plain language.'],
 ['Fertility and family planning','Practical help · Guidance and referral','Calm, factual guidance for couples who are planning, trying or waiting, and referral to trusted fertility clinics and doctors at agreed rates, so you are not left searching alone.'],
 ['Group classes','Practical help · Monthly evenings','Small, affordable classes on money in marriage, raising children, blending two families and handling in-laws, in Lagos and online.'],
 ['Family mediation','Practical help · By arrangement','A calm, neutral person in the room when a family disagreement, with in-laws, over property or after a loss, needs to be talked through and settled.'],
 ['Olami membership','Practical help · Monthly','One check-in a month, every group class included, and priority referrals for health, legal and financial questions, for one simple monthly fee.'],
 ['Private counselling','Private · Ongoing, 60 minutes','One-to-one or couple sessions with Tosin, in full confidence, for distance, conflict, grief or any season that feels too heavy to carry alone.'],
 ['Separation and divorce support','Private and practical help · By arrangement','Counselling for couples deciding whether to stay or part, support for each person through a breakup, mediation on children, money and the home, and referral to trusted family lawyers for the legal side.'],
 ['Co-parenting and children','Practical help · Sessions and a written plan','For parents living apart: a calm, written plan for school, time and money, so children are protected whatever happens between the adults.'],
 ['Medical guidance and support','Practical help · Alongside your doctors','For infertility treatment, high-risk pregnancy, a child\'s long-term illness or mental health: plain-language explanations, help preparing for appointments, referral to trusted specialists, and steady support through treatment. Olami does not diagnose or treat.'],
 ['School fees planning','Practical help · Class or one-to-one','Plan and save for school fees ahead of each term, and know where to turn when money runs short.'],
 ['Workshops for groups','Churches, mosques and workplaces','Marriage preparation, parenting and genotype awareness sessions for groups of any size.']
];
const gnotes={AA:'No risk of sickle cell disease. Children will all be AA.',AS:'No child will have sickle cell disease, though some may carry the trait (AS), which is generally healthy.',ASAS:'Each pregnancy carries a 1 in 4 chance of a child with sickle cell disease (SS). Many couples choose to talk this through carefully before marriage.',ASSS:'Each pregnancy carries a 1 in 2 chance of a child with sickle cell disease. This calls for a careful, informed conversation with a doctor.',SSSS:'Every child would have sickle cell disease. Medical guidance before planning a family is essential.',AASS:'Every child will carry the trait (AS), and none will have sickle cell disease.'};
const faqs=[['Is everything confidential?','Yes. What you share stays between you and Tosin. Notes are kept private and never shared without your written permission, except where someone is at risk of serious harm.'],['Do we both have to come?','No. Many people start alone. Tosin can help you think about how to bring your partner in when you are ready.'],['Do you only work with couples?','No. Olami works with whole families: couples at every stage, parents, and families going through a hard season together.'],['Does Olami give medical or legal advice?','No. Tosin explains health and fertility clearly and supports families through separation, but Olami does not diagnose, treat or give legal advice. We refer you to trusted doctors, specialists and family lawyers, and stay with you through the process.'],['Can Olami help with separation or divorce?','Yes. Olami supports couples deciding whether to stay or part, helps each person through a breakup, offers mediation on children, money and the home, and refers you to a trusted family lawyer for the legal side.'],['Can sessions include our faith?','Yes. Many couples want their faith to be part of the conversation, and Tosin welcomes that.'],['Where does the 10% go?','To the Olami Foundation, which helps children stay in school, covers urgent health costs, and supports families through hard seasons. Payments go directly to schools, hospitals and suppliers, and totals are published every quarter.'],['We cannot afford private sessions. Can Olami still help?','Yes. Group classes and membership are priced for working families, and families in real hardship can be referred to the Olami Foundation for free support.'],['Where are you based?','Olami sees couples in person in Lagos, Nigeria and in New York, USA, and online by video call for couples anywhere in the world.']];
const $=id=>document.getElementById(id);
const mb=document.querySelector('.menu'),mn=$('menu');
if(mb&&mn){mb.addEventListener('click',()=>{const o=mb.getAttribute('aria-expanded')==='true';mb.setAttribute('aria-expanded',!o);mn.hidden=o})}
if($('svcList')){$('svcList').innerHTML=services.map(([t,m,d])=>`<div class="row"><h3>${t}</h3><div><p class="meta">${m}</p><p>${d}</p><a href="book.html?s=${encodeURIComponent(t)}">Book this</a></div></div>`).join('')}
if($('svcShort')){$('svcShort').innerHTML=services.slice(0,4).map(([t,m])=>`<div class="row"><h3>${t}</h3><div><p class="meta">${m}</p><a href="services.html">Read more</a></div></div>`).join('')}
if($('sv')){const sv=$('sv');sv.innerHTML=services.map(([t])=>`<option>${t}</option>`).join('')+'<option>Not sure yet</option>';try{const q=new URLSearchParams(location.search).get('s');if(q&&services.some(x=>x[0]===q))sv.value=q}catch(e){}}
if($('faqList')){$('faqList').innerHTML=faqs.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}
if($('sq')){
  const pick=['AS','AS'],sq=$('sq'),res=$('res');
  const draw=()=>{
    const a=pick[0].split(''),b=pick[1].split(''),kids=[];
    let h='<div class="h"></div>'+b.map(x=>`<div class="h">${x}</div>`).join('');
    a.forEach(x=>{h+=`<div class="h">${x}</div>`;b.forEach(y=>{const g=[x,y].sort().join('');kids.push(g);h+=`<div class="c ${g}">${g}</div>`})});
    sq.innerHTML=h;
    const c={AA:0,AS:0,SS:0};kids.forEach(k=>c[k]++);
    const key=[pick[0],pick[1]].sort().join('');
    const msg=gnotes[key]||(c.SS?gnotes.ASSS:(c.AS?gnotes.AS:gnotes.AA));
    const label={AA:'AA, unaffected',AS:'AS, carries the trait',SS:'SS, sickle cell disease'};
    res.innerHTML=`<h3>${pick[0]} with ${pick[1]}</h3><ul>${Object.keys(c).filter(k=>c[k]).map(k=>`<li><span>${label[k]}</span><b>${c[k]*25}%</b></li>`).join('')}</ul><p class="say">${msg}</p>`;
    document.querySelectorAll('.seg').forEach(s=>s.querySelectorAll('button').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.g===pick[s.dataset.p])));
  };
  document.querySelectorAll('.seg').forEach(s=>s.addEventListener('click',e=>{const btn=e.target.closest('button');if(!btn)return;pick[s.dataset.p]=btn.dataset.g;draw()}));
  draw();
}
if($('bookForm')){$('bookForm').addEventListener('submit',e=>{e.preventDefault();const ok=$('ok');
  if(!$('n1').value.trim()||!$('ph').value.trim()){ok.textContent='Please add your name and a phone or WhatsApp number.';ok.classList.add('show');return}
  if(!$('ag').checked){ok.textContent='Please tick the box to confirm you understand what Olami offers.';ok.classList.add('show');return}
  ok.textContent='Thank you. Online booking is not switched on yet, so this request was not sent. Please check back soon.';ok.classList.add('show')})}
}
