(() => {
 const cfg=window.NEXORA_CONFIG||{}, email=(cfg.contactEmail||"").trim();
 const valid=email!=="REPLACE_WITH_YOUR_EMAIL" && /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email);
 document.getElementById("year")?.replaceChildren(String(new Date().getFullYear()));
 const toggle=document.querySelector(".toggle"), nav=document.querySelector(".header nav");
 toggle?.addEventListener("click",()=>nav?.classList.toggle("open"));
 document.querySelectorAll("[data-service]").forEach(a=>a.addEventListener("click",()=>{const s=document.getElementById("service");if(s)s.value=a.dataset.service;}));
 if(valid){const d=document.getElementById("emailDisplay"),l=document.getElementById("emailLink");if(d)d.textContent=email;if(l){l.href="mailto:"+email;l.textContent="Email Nexora ↗";}}
 function mailForm(form,kind){form?.addEventListener("submit",e=>{e.preventDefault();if(!valid){alert("Please configure Nexora's business email in config.js first.");return;}const data=new FormData(form);let lines=[];for(const [k,v] of data.entries())if(k!=="consent")lines.push(k.toUpperCase()+": "+v);const subject=kind==="provider"?"Nexora provider application":"Nexora service request";const body="Hello Nexora,\\n\\n"+lines.join("\\n\\n")+"\\n\\nThank you.";location.href="mailto:"+email+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body);});}
 mailForm(document.getElementById("requestForm"),"request");mailForm(document.getElementById("providerForm"),"provider");
})();