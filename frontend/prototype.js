(() => {
 const root = document.getElementById('financial-workspace');
 if (!root) return;
 const $ = s => root.querySelector(s);
 const $$ = s => [...root.querySelectorAll(s)];
 let demoUser = null;
 let wallet = 'bKash';

 const samples = {
  bKash:[
   ['Dec 01','Merchant payment','-৳850','Expense'],
   ['Dec 02','Sample incoming payment','+৳4,500','Income'],
   ['Dec 03','Mobile recharge','-৳150','Expense'],
   ['Dec 04','Sample transfer received','+৳2,000','Income']
  ],
  Nagad:[
   ['Dec 01','Sample payment','-৳500','Expense'],
   ['Dec 02','Sample cash-in','+৳3,000','Income'],
   ['Dec 03','Utility bill','-৳900','Expense']
  ],
  Rocket:[
   ['Dec 01','Sample transfer','+৳2,500','Income'],
   ['Dec 02','Sample payment','-৳700','Expense'],
   ['Dec 04','Sample transfer','+৳1,200','Income']
  ],
  Upay:[
   ['Dec 01','Sample payment','-৳350','Expense'],
   ['Dec 02','Sample received','+৳1,800','Income'],
   ['Dec 04','Sample bill','-৳450','Expense']
  ]
 };

 function showResult(id,html){
  const el=document.getElementById(id);
  if(el) el.innerHTML=html;
 }
 function money(n){return '৳'+Number(n||0).toLocaleString('en-BD')}
 function switchTab(name){
  $$('.workspace-panel').forEach(p=>p.classList.toggle('active',p.id==='ws-'+name));
  $$('.workspace-tabs button').forEach(b=>b.classList.toggle('active',b.dataset.ws===name));
 }
 $$('.workspace-tabs button').forEach(b=>b.addEventListener('click',()=>switchTab(b.dataset.ws)));

 // Demo account: memory-only, no password or personal information is transmitted.
 $('#ws-register').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('#ws-name').value.trim();
  const email=$('#ws-email').value.trim();
  const pass=$('#ws-password').value;
  if(!name||!email||pass.length<6){showResult('ws-auth-result','Please enter a name, email and a demo password of at least 6 characters.');return}
  demoUser={name,email};
  updateAuth();
  showResult('ws-auth-result','Demo account created for '+escapeHTML(name)+'. Session only; nothing was transmitted or permanently saved.');
 });
 $('#ws-login').addEventListener('submit',e=>{
  e.preventDefault();
  const email=$('#ws-login-email').value.trim();
  const pass=$('#ws-login-password').value;
  if(!email||!pass){showResult('ws-auth-result','Enter the demo email and password.');return}
  demoUser={name:email.split('@')[0],email};
  updateAuth();
  showResult('ws-auth-result','Demo session started. This is not real authentication.');
 });
 $('#ws-logout').addEventListener('click',()=>{
  demoUser=null;updateAuth();
  showResult('ws-auth-result','Demo session ended.');
 });
 function updateAuth(){
  $('#ws-user').textContent=demoUser?'Signed in: '+demoUser.name:'No demo account signed in';
  $('#ws-logout').classList.toggle('workspace-hidden',!demoUser);
 }
 function escapeHTML(s){
  return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 }

 // MFS sample wallet selector.
 function renderWallet(){
  const rows=samples[wallet];
  $('#ws-wallet-title').textContent=wallet+' sample transactions';
  $('#ws-transactions').innerHTML=rows.map(r=>
   '<tr>'+r.map(v=>'<td>'+escapeHTML(v)+'</td>').join('')+'</tr>'
  ).join('');
  $('#ws-wallet-result').textContent=wallet+' sample data loaded. These are fictional transactions, not provider records.';
 }
 $$('.wallet').forEach(b=>b.addEventListener('click',()=>{
  wallet=b.dataset.wallet;
  $$('.wallet').forEach(x=>x.classList.toggle('active',x===b));
  renderWallet();
 }));
 $('#ws-add-transaction').addEventListener('click',()=>{
  const amount=Number($('#ws-amount').value);
  const type=$('#ws-type').value;
  const note=$('#ws-note').value.trim()||'Sample transaction';
  if(!amount||amount<=0){showResult('ws-wallet-result','Enter a valid positive amount.');return}
  samples[wallet].unshift(['Today',note,(type==='Income'?'+':'-')+money(amount),type]);
  renderWallet();
  showResult('ws-wallet-result','Sample transaction added to this temporary demo session.');
 });

 // Transparent illustrative credit readiness calculation, not AI.
 $('#ws-score-form').addEventListener('submit',e=>{
  e.preventDefault();
  const income=Number($('#ws-income').value);
  const expense=Number($('#ws-expense').value);
  const savings=Number($('#ws-savings').value);
  const ontime=Number($('#ws-ontime').value);
  if(income<=0||expense<0||savings<0){showResult('ws-score-result','Please enter valid financial values.');return}
  const surplus=Math.max(0,income-expense);
  const affordability=Math.min(35,Math.round(surplus/income*35));
  const savingPart=Math.min(25,Math.round(savings/income*100));
  const paymentPart=Math.round(ontime*.4);
  const score=Math.max(300,Math.min(850,300+affordability*5+Math.min(25,savingPart)+paymentPart*2));
  const risk=expense>=income?'High':score>=700?'Lower (illustrative)':'Moderate (illustrative)';
  showResult('ws-score-result',
   '<div class="score-number">'+score+'</div><b>Illustrative readiness indicator</b><p>Monthly surplus: '+money(surplus)+'</p><p>Sample risk band: '+risk+'</p><small>This is a transparent arithmetic demonstration, not an AI credit score, bureau score, eligibility decision or lending recommendation.</small>');
 });

 // Verification demo: filenames are read locally, never uploaded.
 $$('.verification-form').forEach(form=>form.addEventListener('submit',e=>{
  e.preventDefault();
  const file=form.querySelector('input[type=file]').files[0];
  const result=form.querySelector('.verification-result');
  if(!file){result.textContent='Choose a sample document first.';return}
  result.textContent='Demo document selected: '+file.name+'. No upload, authenticity check, registry lookup or ownership verification was performed.';
 }));

 // Fraud and default risk illustrative examples.
 $('#ws-fraud-run').addEventListener('click',()=>{
  const amount=Number($('#ws-fraud-amount').value);
  const count=Number($('#ws-fraud-count').value);
  if(amount<=0||count<1){showResult('ws-fraud-result','Enter valid sample transaction values.');return}
  const flags=[];
  if(amount>=50000) flags.push('Unusually large sample amount');
  if(count>=8) flags.push('High sample transaction frequency');
  showResult('ws-fraud-result',flags.length?
   '<b>Illustrative review flags</b><p>'+flags.join('<br>')+'</p><small>Not a fraud finding. No real transaction was analysed.</small>':
   '<b>No demo flags triggered.</b><p>This does not establish that a transaction is safe or genuine.</p>');
 });
 $('#ws-default-run').addEventListener('click',()=>{
  const income=Number($('#ws-default-income').value);
  const instalment=Number($('#ws-default-instalment').value);
  if(income<=0||instalment<0){showResult('ws-default-result','Enter valid sample amounts.');return}
  const ratio=instalment/income*100;
  const band=ratio>50?'High illustrative burden':ratio>30?'Moderate illustrative burden':'Lower illustrative burden';
  showResult('ws-default-result','<b>'+band+'</b><p>Sample instalment-to-income ratio: '+ratio.toFixed(1)+'%</p><small>This is a simple ratio demonstration, not a trained default-prediction model.</small>');
 });
 renderWallet();updateAuth();

  // CREBIT MFS wallet brand logos
  const walletLogos = {
    bkash: './assets/mfs/bkash.png',
    nagad: './assets/mfs/nagad.png',
    rocket: './assets/mfs/rocket.png',
    upay: './assets/mfs/upay.png'
  };

  function addWalletLogos() {
    root.querySelectorAll('.wallet').forEach(card => {
      const key = (card.dataset.wallet || '').toLowerCase();
      if (!walletLogos[key]) return;

      const img = document.createElement('img');
      img.className = 'mfs-brand-logo';
      img.src = walletLogos[key];
      const walletName = ({bkash:'bKash',nagad:'Nagad',rocket:'Rocket',upay:'Upay'})[key] || key;
      img.alt = walletName + ' logo';
      img.loading = 'lazy';
      img.onerror = () => { img.style.display = 'none'; };

      const label = document.createElement('span');
      label.className = 'wallet-name';
      label.textContent = walletName;
      card.setAttribute('aria-label', walletName + ' sample wallet');
      card.setAttribute('title', walletName + ' sample wallet');
      card.replaceChildren(img, label);
    });
  }
  addWalletLogos();

})();

/* CREBIT: bilingual correction for complete platform section */
(() => {
  const pairs = [
    ["আয়, ব্যয়, লেনদেন, বিদ্যমান ঋণ এবং কিস্তি পরিশোধের আচরণ বিশ্লেষণ করে প্রস্তাবিত ক্রেডিট স্কোর ও আর্থিক প্রোফাইল তৈরির ধারণা।", "A proposed system to analyse income, expenses, transactions, existing debt and repayment behaviour to create a credit score and financial profile."],
    ["অনুমোদিত তথ্যপ্রাপ্তি সাপেক্ষে বিকাশ, নগদ ও রকেটের লেনদেন বিশ্লেষণ করে আয় ও অর্থপ্রবাহের ধরন বোঝার পরিকল্পনা।", "A proposed analysis of bKash, Nagad and Rocket transactions, subject to authorised data access, to understand income and cash-flow patterns."],
    ["গ্রাহকের আয়, ব্যয়, ঋণের বোঝা, অর্থপ্রবাহ এবং কিস্তি পরিশোধের সম্ভাব্য সক্ষমতা মূল্যায়ন।", "Assessment of a customer's income, expenses, debt burden, cash flow and potential repayment capacity."],
    ["দলিল, খতিয়ান ও নামজারি যাচাইয়ের প্রস্তাবিত workflow।", "Proposed workflow for verifying land deeds, records and mutation documents."],
    ["গাড়ি ও মোটরসাইকেলের মালিকানা যাচাই।", "Verification of car and motorcycle ownership."],
    ["ব্যাংকের মাধ্যমে Fixed Deposit যাচাই।", "Verification of Fixed Deposits through the issuing bank."],
    ["ব্যবসার বৈধতা, মালিকানা ও আর্থিক অবস্থা মূল্যায়ন।", "Assessment of business legitimacy, ownership and financial condition."],
    ["জামিনদারের পরিচয় ও আর্থিক সক্ষমতা যাচাই।", "Verification of the guarantor's identity and financial capacity."],
    ["প্রয়োজন অনুযায়ী supporting evidence পর্যালোচনা।", "Review of supporting evidence where required."],
    ["জাল বা পরিবর্তিত নথি, একই নথির একাধিক কপি এবং সন্দেহজনক লেনদেনের ধরন শনাক্তে সহায়ক ঝুঁকির সংকেত তৈরির প্রস্তাব।", "A proposed system that generates risk indicators to help identify forged or altered documents, duplicate documents and suspicious transaction patterns."],
    ["ব্যবসার ধরন ও ঋণের পরিমাণ অনুযায়ী প্রয়োজনীয় কাগজপত্র নির্ধারণের প্রস্তাবিত তালিকা।", "A proposed checklist of required documents based on the business type and loan amount."],
    ["আইনি ও মালিকানা সংক্রান্ত", "Legal and Ownership Documents"],
    ["জমি ও ব্যবসা প্রতিষ্ঠানের কাগজপত্র", "Land and Business Premises Documents"],
    ["আর্থিক ডকুমেন্ট", "Financial Documents"],
    ["ব্যবসার কার্যক্রম ও সম্পদ", "Business Operations and Assets"],
    ["জমি, বাড়ি, গাড়ি, FDR ও অন্যান্য সম্পদের মালিকানা ও মূল্য।", "Ownership and valuation of land, buildings, vehicles, FDRs and other assets."],
    ["জামিনদারের পরিচয় ও আর্থিক সক্ষমতা।", "The guarantor's identity and financial capacity."],
    ["গ্রাহক নিয়মিত কিস্তি পরিশোধ করতে পারবেন কি না।", "Whether the customer can make regular instalment payments."],
    ["Automated Payment Reminder", "Automated Payment Reminder"],
    ["Overdue Alert", "Overdue Alert"],
    ["AI Early Warning Concept", "AI Early Warning Concept"],
    ["Loan Rescheduling Assessment", "Loan Rescheduling Assessment"],
    ["Collateral ও Guarantor Information", "Collateral and Guarantor Information"],
    ["প্রস্তাবিত Workflow", "Proposed Workflow"],
    ["গুরুত্বপূর্ণ:", "Important:"],
    ["CREBIT-এর উদ্দেশ্য শুধু সিদ্ধান্ত গ্রহণে সহায়ক তথ্য ও ঝুঁকি মূল্যায়ন দেওয়া। ঋণ অনুমোদন বা বাতিলের চূড়ান্ত সিদ্ধান্ত সংশ্লিষ্ট ব্যাংক বা আর্থিক প্রতিষ্ঠানের অনুমোদিত কর্মকর্তা নেবেন।", "CREBIT is designed to provide decision-support information and risk assessments only. The final decision to approve or reject a loan will be made by an authorised officer of the relevant bank or financial institution."],
    ["ভূমি মন্ত্রণালয়", "Ministry of Land"],
    ["অনুমোদিত Asset Verification প্রতিষ্ঠান", "Authorised Asset Verification Organisations"],
    ["পরবর্তী উন্নয়ন পর্যায়ে বাস্তবায়নের জন্য প্রস্তাবিত প্রযুক্তি।", "Technologies proposed for implementation in a future development phase."],
    ["মাসিক ক্রেডিট স্কোর সাবস্ক্রিপশন", "Monthly Credit Score Subscription"],
    ["এককালীন ঋণ মূল্যায়ন ফি", "One-Time Loan Assessment Fee"],
    ["ব্যবসায়িক ঋণ মূল্যায়ন ফি", "Business Loan Assessment Fee"],
    ["সম্পদ যাচাই ফি", "Asset Verification Fee"],
    ["ব্যাংক ও NBFI সার্ভিস ফি", "Bank and NBFI Service Fee"],
    ["প্রিমিয়াম আর্থিক প্রতিবেদন", "Premium Financial Report"],
    ["আর্থিক অন্তর্ভুক্তির নতুন দিগন্ত", "A New Horizon for Financial Inclusion"],
    ["CREBIT-এর লক্ষ্য এমন একটি স্মার্ট আর্থিক ব্যবস্থা গড়ে তোলা, যেখানে ব্যক্তি বা ব্যবসার আর্থিক সক্ষমতা শুধু ব্যাংক ব্যালেন্স বা প্রচলিত ক্রেডিট ইতিহাস দিয়ে বিচার করা হবে না। প্রকৃত আয়, ব্যবসা, লেনদেন, সম্পদ ও ঋণ পরিশোধের আচরণ বিশ্লেষণের মাধ্যমে ব্যাংক আরও তথ্যভিত্তিক ও দায়িত্বশীল ঋণ প্রদানের সিদ্ধান্ত নিতে পারবে।", "CREBIT aims to build a smarter financial system where an individual's or business's financial capacity is not judged only by bank balance or traditional credit history. By analysing income, business activity, transactions, assets and repayment behaviour, banks can make more informed and responsible lending decisions."],
    ["এই Round 1 ফ্রন্টএন্ডটি একটি স্থির ধারণাভিত্তিক প্রদর্শনী। এখানে কোনো বাস্তব ব্যাংক, মোবাইল আর্থিক সেবা, সরকারি নিবন্ধন ব্যবস্থা বা ক্রেডিট ব্যুরোর API সংযুক্ত নেই। কোনো প্রকৃত AI মডেল, নথি যাচাই, জালিয়াতি শনাক্তকরণ বা ঋণের সিদ্ধান্ত কার্যকর নয়। প্রদর্শিত সব ব্যবস্থা ও ফিচার প্রস্তাবিত; কোনো বাস্তব আর্থিক তথ্য সংগ্রহ বা সংরক্ষণ করা হয় না।", "This Round 1 frontend is a static concept demonstration. No real bank, mobile financial service, government registry or credit bureau API is connected. No actual AI model, document verification, fraud detection or loan decision is operational. All displayed systems and features are proposals; no real financial data is collected or stored."],
    ["আয় বিশ্লেষণ", "Income Analysis"],
    ["ব্যয় বিশ্লেষণ", "Expense Analysis"],
    ["আর্থিক প্রোফাইল", "Financial Profile"],
    ["নিম্ন ঝুঁকি", "Low Risk"],
    ["মাঝারি ঝুঁকি", "Medium Risk"],
    ["উচ্চ ঝুঁকি", "High Risk"],
    ["নিবন্ধন", "Registration"],
    ["পরিচয় যাচাই", "Identity Verification"],
    ["নথি জমা", "Document Submission"],
    ["আর্থিক বিশ্লেষণ", "Financial Analysis"],
    ["সম্পদ যাচাই", "Asset Verification"],
    ["জালিয়াতি শনাক্তকরণ", "Fraud Detection"],
    ["ঝুঁকি প্রতিবেদন", "Risk Report"],
    ["ব্যাংক পর্যালোচনা", "Bank Review"],
    ["চূড়ান্ত ঋণ সিদ্ধান্ত", "Final Loan Decision"]
  ];

  const enToBn = new Map(pairs.map(([bn, en]) => [en, bn]));
  const bnToEn = new Map(pairs.map(([bn, en]) => [bn, en]));

  function getLanguage() {
    const saved = localStorage.getItem("crebit-language");
    if (saved === "bn" || saved === "en") return saved;
    return document.documentElement.lang === "bn" ? "bn" : "en";
  }

  function translateTextNodes() {
    const language = getLanguage();
    const dictionary = language === "bn" ? enToBn : bnToEn;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);

    nodes.forEach(node => {
      const original = node.nodeValue;
      const trimmed = original.trim();
      if (!trimmed) return;
      const translated = dictionary.get(trimmed);
      if (translated) {
        node.nodeValue = original.replace(trimmed, translated);
      }
    });

    document.documentElement.lang = language;
  }

  function scheduleTranslation() {
    setTimeout(translateTextNodes, 100);
    setTimeout(translateTextNodes, 450);
    setTimeout(translateTextNodes, 1000);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", scheduleTranslation);
  } else {
    scheduleTranslation();
  }

  document.addEventListener("click", event => {
    if (event.target.closest("#languageToggle")) scheduleTranslation();
  });

  window.addEventListener("storage", scheduleTranslation);
})();
