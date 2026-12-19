// BingLLCC public forms only. Wrap each publicOrder, publicConsultation and
// publicSupport HTML response in localizePublic(await handler(request,env,ctx)).
const bar = `<style>
select[name=country]+.bing-field-badge{display:none!important}
#bingLang{background:#0f172a;display:flex;gap:4px;justify-content:center;flex-wrap:wrap;align-items:center;padding:7px;margin:0 auto;box-sizing:border-box;width:100%}
#bingLang button{width:auto;min-width:0;min-height:38px;margin:0;border:none;border-radius:8px;background:transparent;color:white;font:600 14px/1.5 system-ui;padding:7px 12px;cursor:pointer}
#bingLang button:hover{background:#334155}#bingLang button[aria-pressed=true]{background:#1d4ed8}#bingLang button:focus-visible{outline:2px solid white}
html[dir=rtl] :is(h1,h2,legend,label,button){letter-spacing:normal;line-height:1.55}
html[dir=rtl] :is(input[type=email],input[type=tel],input[autocomplete=tel],output,code){direction:ltr;unicode-bidi:isolate}
html[dir=rtl] :is(input,select,textarea,fieldset){min-width:0;max-width:100%}
@media(max-width:440px){#bingLang button{font-size:13px;padding:7px 8px}html[dir=rtl] h1{font-size:1.8rem}}
</style><nav dir="ltr" id="bingLang" aria-label="Language"><button type="button" lang="en">English</button><button type="button" lang="ar">العربية</button><button type="button" lang="ary">الدارجة المغربية</button></nav>`;
const script = String.raw`(()=>{
 const words=new Map(), nav=document.getElementById('bingLang'), root=document.documentElement;
 const langs=['en','ar','ary'], key='bingllcc-language', saved=new WeakMap();
 for(const row of "Free Consultation|استشارة مجانية|استشارة فابور\nTell BingLLCC about your business and what help you need.|أخبر فريق BingLLCC عن نشاطك وكيف يمكننا مساعدتك.|قول لفريق BingLLCC شنو هو المشروع ديالك وفاش نقدروا نعاونوك.\nFull name|الاسم الكامل|السمية كاملة\nEmail|البريد الإلكتروني|الإيميل\nWhatsApp number with country code|رقم واتساب مع رمز البلد|نمرة واتساب مع كود البلاد\nBusiness name or idea|اسم المشروع أو فكرته|سمية المشروع ولا الفكرة ديالك\nWhat would you like help with?|في ماذا تحتاج إلى المساعدة؟|فاش بغيتي نعاونوك؟\nSend consultation request|أرسل طلب الاستشارة|صيفط طلب الاستشارة\nBook on WhatsApp|احجز عبر واتساب|حجز فالواتساب\nSend an email|أرسل بريدًا إلكترونيًا|صيفط إيميل\nContact support|تواصل مع الدعم|تواصل مع فريق المساعدة\nTell us what happened. Bookmark the confirmation page to check for our reply.|أخبرنا بما حدث. احفظ صفحة التأكيد في المفضلة لمتابعة ردنا.|قول لينا شنو وقع. سجّل صفحة التأكيد فالمفضلة باش تشوف الجواب ديالنا.\nName|الاسم|السمية\nWhatsApp phone number, including country code|رقم واتساب مع رمز البلد|نمرة واتساب مع كود البلاد\nDescribe the problem|صف المشكلة|شرح لينا المشكل\nSend support request|أرسل طلب الدعم|صيفط طلب المساعدة\nPlace an order|تقديم طلب|دير طلب\nChoose your services and payment preference. The BingLLCC team will review your order and contact you with the next steps.|اختر الخدمات وطريقة الدفع. سيراجع فريق BingLLCC طلبك ويتواصل معك لإبلاغك بالخطوات التالية.|اختار الخدمات وكيفاش بغيتي تخلّص. فريق BingLLCC غادي يراجع الطلب ويتاصل بيك باش يشرح ليك شنو تدير من بعد.\nOrder on WhatsApp|اطلب عبر واتساب|طلب فالواتساب\nPersonal information|المعلومات الشخصية|المعلومات ديالك\nEmail address|البريد الإلكتروني|الإيميل\nBusiness information|بيانات الشركة|معلومات الشركة\nCompany or desired LLC name|اسم الشركة الحالي أو المقترح|سمية الشركة ولا السمية اللي بغيتي\nBusiness phone (optional)|هاتف الشركة (اختياري)|تلفون الشركة (اختياري)\nBusiness activity|النشاط التجاري|النشاط ديال الشركة\nResidential address|عنوان السكن|العنوان فين ساكن\nCountry|البلد|البلاد\nSelect your country|اختر بلدك|اختار بلادك\nCity|المدينة\nStreet address|عنوان الشارع|العنوان بالتفصيل\nState, province, or region|الولاية أو الإقليم أو الجهة|الولاية ولا الإقليم ولا الجهة\nPostal code (optional)|الرمز البريدي (اختياري)|الكود البريدي (اختياري)\nSelected services|الخدمات المختارة|الخدمات اللي اختاريتي\nLLC / EIN base package|الباقة الأساسية للشركة أو رقم EIN|الباقة الأساسية للشركة ولا رقم EIN\nNo LLC — I already have one|دون تأسيس — لدي شركة|بلا تأسيس — عندي شركة\nStandalone IRS EIN|رقم EIN مستقل|رقم EIN بوحدو\nMercury Business Bank setup|إعداد حساب Mercury للشركات|إعداد حساب الشركة مع Mercury\nRelay Business Banking setup|إعداد حساب Relay للشركات|إعداد حساب الشركة مع Relay\nWise Business consultation|استشارة حول Wise Business|استشارة على Wise Business\nFree consult|استشارة مجانية|استشارة فابور\nUS Stripe Account setup|إعداد حساب Stripe أمريكي|إعداد حساب أمريكي مع Stripe\nEstimated total|المجموع التقديري|المجموع التقريبي\nLoading MAD and EUR estimates…|جارٍ حساب المبلغ التقريبي بالدرهم واليورو…|كنحسبو المبلغ التقريبي بالدرهم والأورو…\nEstimated equivalents:|المبالغ التقريبية بالعملات الأخرى:|تقريباً بالعملات الأخرى:\nMAD and EUR estimates are temporarily unavailable.|التقديرات بالدرهم واليورو غير متاحة مؤقتًا.|دابا ما قدرناش نحسبو الثمن بالدرهم والأورو.\nPayment preference|طريقة الدفع|طريقة الخلاص\nHow would you like to pay?|كيف تود الدفع؟|كيفاش بغيتي تخلّص؟\nPayment instructions will follow after review.|ستصلك تعليمات الدفع بعد مراجعة الطلب.|غادي توصلك طريقة الخلاص من بعد ما نراجعو الطلب.\nI agree to the|أوافق على|كنوافق على\nTerms of Service|شروط الخدمة\nand|و\nPrivacy Policy|سياسة الخصوصية\nPlace order|إرسال الطلب|صيفط الطلب\nRequest sent|تم إرسال الطلب|تصيفط الطلب\nThank you for contacting BingLLCC. We’ve received your consultation request and will be in touch soon.|شكرًا لتواصلك مع BingLLCC. استلمنا طلب الاستشارة وسنتواصل معك قريبًا.|شكراً على تواصلك مع BingLLCC. توصلنا بطلب الاستشارة وغادي نتاصلو بيك قريب.\nThank you for contacting us. We’ve received your request and will reply soon.|شكرًا لتواصلك معنا. استلمنا طلبك وسنرد قريبًا.|شكراً على تواصلك معانا. توصلنا بالطلب ديالك وغادي نجاوبوك قريب.\nRequest unavailable|الطلب غير متاح|الطلب ما متوفرش\nOpen support|فتح صفحة الدعم|فتح صفحة المساعدة\nSupport replies|ردود الدعم|أجوبة فريق المساعدة\nInvalid request|طلب غير صالح|الطلب ما صالحش\nInvalid submission|بيانات غير صالحة|المعلومات ما صحيحاش\nPlease reopen the support form.|أعد فتح نموذج الدعم.|عاود حل استمارة المساعدة.\nCheck your details|راجع بياناتك|راجع المعلومات ديالك\nUse your browser’s Back button to check your email, international WhatsApp number, and message.|ارجع للصفحة السابقة وراجع بريدك ورقم واتساب الدولي ورسالتك.|رجع للصفحة اللي قبل وراجع الإيميل ونمرة واتساب بكود البلاد والرسالة.\nPlease try again later|حاول لاحقًا|عاود جرّب من بعد\nToo many requests from this connection today.|تم تجاوز عدد الطلبات المتاحة اليوم من هذا الاتصال.|فات العدد المسموح به ديال الطلبات من هاد الاتصال اليوم.\nToo many submissions from this connection today.|تم تجاوز عدد الإرسالات المتاحة اليوم من هذا الاتصال.|فات العدد المسموح به ديال الإرسالات من هاد الاتصال اليوم.\nRequest too large|حجم الطلب كبير جدًا|حجم الطلب كبير بزاف\nReopen the consultation form|أعد فتح نموذج الاستشارة|عاود حل استمارة الاستشارة\nReturn to the consultation form|العودة إلى نموذج الاستشارة|رجع لاستمارة الاستشارة\nCheck your name, email, WhatsApp number and message.|راجع الاسم والبريد ورقم واتساب والرسالة.|راجع السمية والإيميل ونمرة واتساب والرسالة.\nCheck the required information and try again.|راجع المعلومات المطلوبة وحاول مجددًا.|راجع المعلومات المطلوبة وعاود جرّب.\nSelect a package or at least one service.|اختر باقة أو خدمة واحدة على الأقل.|اختار باقة ولا خدمة وحدة على الأقل.\nComplete your payment|أكمل الدفع|كمّل الخلاص\nOrder reference:|مرجع الطلب:|مرجع الطلب:\nTotal:|المجموع:\nThe order is priced in USD. Converted amounts are estimates.|سعر الطلب بالدولار الأمريكي والمبالغ المحولة تقريبية.|الثمن بالدولار الأمريكي والمبالغ بالعملات الأخرى تقريبية.\nNo payment is due.|لا يوجد مبلغ مستحق.|ما عليك ما تخلص.\nBeneficiary:|المستفيد:\nAccount number:|رقم الحساب:\nPhone:|الهاتف:|التلفون:\nConfirm the transfer amount and currency with support before sending.|تأكد من المبلغ والعملة مع الدعم قبل التحويل.|تأكد من المبلغ والعملة مع فريق المساعدة قبل ما تصيفط.\nConfirm the MAD amount with support before transferring.|أكد المبلغ بالدرهم مع الدعم قبل التحويل.|تأكد من المبلغ بالدرهم مع فريق المساعدة قبل ما تحول.\nContact support to confirm the wallet and amount before sending.|تواصل مع الدعم لتأكيد المحفظة والمبلغ قبل الإرسال.|تواصل مع فريق المساعدة باش تتأكد من المحفظة والمبلغ قبل ما تصيفط.\nUpload payment receipt|ارفع إيصال الدفع|حمّل وصل الخلاص\nLarge photos are automatically compressed. PDF maximum 1 MB.|تُضغط الصور الكبيرة تلقائيًا. الحد الأقصى لملف PDF هو 1 ميغابايت.|الصور الكبار كيتصغرو بوحدهم. ملف PDF خاصو ما يفوتش 1 ميغابايت.\nComplete order|إتمام الطلب|كمّل الطلب\nFile too large|الملف كبير جدًا|الملف كبير بزاف\nMaximum 1 MB.|الحد الأقصى 1 ميغابايت.|ما تفوتش 1 ميغابايت.\nInvalid file|ملف غير صالح|الملف ما صالحش\nUse PDF, JPG or PNG.|استخدم PDF أو JPG أو PNG.|استعمل PDF ولا JPG ولا PNG.\nThank you for completing your order!|شكرًا لإتمام طلبك!|شكراً حيت كمّلتي الطلب ديالك!\nWe have received your payment receipt. Once verified, we will begin processing your documents.|استلمنا إيصال الدفع وسنبدأ معالجة وثائقك بعد التحقق منه.|توصلنا بوصل الخلاص وغادي نبداو نخدمو على الوراق ديالك ملي نتأكدو منو.\nPayment under review|الدفع قيد المراجعة|كنراجعو الخلاص\nPay with Stripe|الدفع عبر Stripe|خلّص بـ Stripe\nReview the amount on Stripe before paying.|راجع المبلغ على Stripe قبل الدفع.|راجع المبلغ فـ Stripe قبل ما تخلّص.\nContinue to Stripe|المتابعة إلى Stripe|دوز لـ Stripe\nYour Stripe link is being prepared. Check this page again or contact BingLLCC.|نجهز رابط Stripe الخاص بك. عد إلى الصفحة لاحقًا أو تواصل مع BingLLCC.|كنوجدو رابط Stripe ديالك. رجع لهاد الصفحة من بعد ولا تواصل مع BingLLCC.\nKentucky LLC (EIN included) — $109.99|شركة كنتاكي (تشمل EIN) — $109.99|شركة كنتاكي (فيها EIN) — $109.99\nWyoming LLC (EIN included) — $149.99|شركة وايومنغ (تشمل EIN) — $149.99|شركة وايومنغ (فيها EIN) — $149.99\nNew Mexico LLC (EIN included) — $299.99|شركة نيو مكسيكو (تشمل EIN) — $299.99|شركة نيو مكسيكو (فيها EIN) — $299.99".split('\n')){
   const [en,ar,ary]=row.split('|');words.set(en,[en,ar,ary||ar]);
 }
 const prefixes=['Estimated equivalents:','Order reference:','Total:','Beneficiary:','Account number:','Phone:'];
 let lang=0,regions;
 try{regions=new Intl.DisplayNames(['ar'],{type:'region'})}catch{}
 function convert(s,p){
   if(!lang)return s;
   if(words.has(s))return words.get(s)[lang];
   if(s.includes(' · '))return s.split(' · ').map(x=>convert(x,p)).join(' · ');
   if(s.endsWith(' | BingLLCC'))return convert(s.split(' | ')[0],p)+' | BingLLCC';
   for(const key of prefixes)if(s.startsWith(key+' '))return words.get(key)[lang]+' \u2066'+s.slice(key.length+1)+'\u2069';
   if(p.matches('select[name=country] option')&&regions&&/^[A-Z]{2}$/.test(p.value)){
     try{return s.split(' ')[0]+' '+regions.of(p.value)}catch{}
   }
   return s;
 }
 function render(el){
   const w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT);
   for(let n=w.nextNode();n;n=w.nextNode()){
     const p=n.parentElement;
     if(!n.data.trim()||p.closest('script,style,textarea,pre,code,#bingLang,blockquote,[translate=no]'))continue;
     const last=saved.get(n),src=last&&last.out===n.data?last.src:n.data;
     const out=src.replace(src.trim(),()=>convert(src.trim(),p));
     if(n.data!==out){saved.set(n,{src,out});n.data=out}
   }
 }
 function choose(i,persist){
   lang=i;root.lang=langs[i];root.dir=i?'rtl':'ltr';
   nav.setAttribute('aria-label',i?'اللغة':'Language');
   [...nav.children].forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
   render(document.body);render(document.querySelector('title'));
   if(persist)try{localStorage.setItem(key,langs[i])}catch{}
 }
 let initial=0;
 try{initial=Math.max(0,langs.indexOf(new URLSearchParams(location.search).get('lang')||localStorage.getItem(key)))}catch{}
 Array.from(nav.children).forEach((b,i)=>b.addEventListener('click',()=>choose(i,true)));
 choose(initial,langs.includes(new URLSearchParams(location.search).get("lang")));
 const fx=document.querySelector('[data-order-fx]');
 if(fx)new MutationObserver(()=>render(fx)).observe(fx,{childList:true});
})();`;
export async function localizePublic(response){
 if(!response.body||!response.headers.get('content-type')?.includes('text/html'))return response;
 const headers=new Headers(response.headers);
 const policy=headers.get('Content-Security-Policy')||'';
 const nonce=policy.match(/script-src 'nonce-([a-zA-Z0-9+/=_-]+)'/)?.[1]||crypto.randomUUID();
 if(!policy.includes('script-src'))headers.set('Content-Security-Policy',policy+'; script-src \'nonce-'+nonce+'\'');
 const original=await response.text();
 const body=original.replace('<body>',()=>'<body>'+bar).replace('</body>',()=>'<script nonce="'+nonce+'">'+script+'</script></body>');
 headers.delete('Content-Length');
 return new Response(body,{status:response.status,headers});
}
