(() => {
  const standalone = () => window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  if ('serviceWorker' in navigator && window.isSecureContext) navigator.serviceWorker.register('./sw.js').catch(() => {});
  if (standalone() || sessionStorage.getItem('lifepilot-install-dismissed')) return;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  let prompt;
  const banner = document.createElement('section');
  banner.className = 'lp-install';
  banner.setAttribute('aria-label', 'Install LifePilot');
  const icon = document.createElement('img');icon.src='./icons/apple-touch-icon.png';icon.alt='';icon.width=44;icon.height=44;
  const text=document.createElement('p');
  text.textContent=ios?'Keep LifePilot on your Home Screen. In Safari, tap Share, then Add to Home Screen.':'Keep LifePilot on your Home Screen using your browser’s Install app menu.';
  const close=document.createElement('button');close.type='button';close.textContent='Dismiss';close.onclick=()=>{banner.remove();sessionStorage.setItem('lifepilot-install-dismissed','1');};
  banner.append(icon,text,close);
  if (ios) document.body.append(banner);
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();prompt=event;
    const install=document.createElement('button');install.type='button';install.textContent='Install LifePilot';
    install.onclick=async()=>{await prompt.prompt();const result=await prompt.userChoice;if(result.outcome==='accepted')banner.remove();};
    banner.insertBefore(install,close);if(!banner.isConnected)document.body.append(banner);
  }, {once:true});
  window.addEventListener('appinstalled',()=>banner.remove());
})();
