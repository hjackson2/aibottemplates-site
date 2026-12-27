/* Feedback / suggestion forms. Static-site safe.
   Backend: Cloudflare Worker in /workspace/aibottemplates/forms-worker (see DEPLOY.md).
   FORMS_ENDPOINT is the ONE place to set the Worker URL. Placeholder until deployed. */
const FORMS_ENDPOINT='https://aibottemplates-forms.aibottemplates.workers.dev';
(()=>{const C=Object.assign({feedbackEndpoint:FORMS_ENDPOINT,turnstileSiteKey:'',site:location.hostname},window.CM_CONFIG||{});
const live=u=>!/PLACEHOLDER|<subdomain>/.test(u);
if(C.turnstileSiteKey){const s=document.createElement('script');s.src='https://challenges.cloudflare.com/turnstile/v0/api.js';s.async=1;document.head.appendChild(s)}
const t0=Date.now();
document.querySelectorAll('form[data-cm]').forEach(f=>{
  if(C.turnstileSiteKey){const d=document.createElement('div');d.className='cf-turnstile';d.dataset.sitekey=C.turnstileSiteKey;f.querySelector('button').before(d)}
  f.addEventListener('submit',async e=>{e.preventDefault();const m=f.querySelector('.cm-msg'),fd=new FormData(f);
    if(fd.get('website')){m.textContent='Thanks!';return}            // honeypot filled = bot; silently drop
    if(Date.now()-t0<3000){m.textContent='Please take a second, then send again.';return} // time trap
    const body=Object.fromEntries(fd);body.kind=f.dataset.cm;body.page=location.pathname;body.site=C.site;body.elapsed_ms=Date.now()-t0;
    const url=C.feedbackEndpoint;
    if(!live(url)){m.textContent='Preview only: this form is not connected yet.';return}
    m.textContent='Sending…';
    try{const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)});
      m.textContent=r.ok?'Thanks, got it.':'Something went wrong. Please try again later.';if(r.ok)f.reset()}
    catch{m.textContent='Network error. Please try again later.'}})});
})();
