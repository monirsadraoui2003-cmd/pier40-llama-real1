/* ═══ SAGAIR · ANUNCIOS ═══
   Van aparte del juego y de la página: todo se controla aquí. Apagados no ocupan sitio ni cargan nada de fuera.
   Para encenderlos, cuando Google AdSense haya aprobado tu web:
     1. pon activo:true
     2. pega tu código de editor en cliente (empieza por ca-pub-)
     3. crea en AdSense tres bloques «adaptables» y pega el número de cada uno en huecos
     4. en AdSense activa el mensaje de consentimiento para Europa (Privacidad y mensajes)
   Para ver dónde quedan sin encenderlos: abre la web con ?huecos al final.
   Nunca pulses tus propios anuncios ni pidas a nadie que los pulse: Google cierra la cuenta. */
window.ANUNCIOS={
  activo:false,
  cliente:'',
  huecos:{arriba:'',medio:'',abajo:''},
};
(function(){'use strict';
  const A=window.ANUNCIOS,ver=/[?&]huecos\b/.test(location.search),on=A.activo&&/^ca-pub-\d{10,20}$/.test(A.cliente);
  const L=[...document.querySelectorAll('[data-anuncio]')];
  if(!on&&!ver)return;
  for(const e of L){
    const id=A.huecos[e.dataset.anuncio];if(on&&!/^\d{6,}$/.test(id||''))continue;
    e.classList.add('ver');const t=document.createElement('small');t.textContent='Publicidad';e.append(t);
    if(!on){const d=document.createElement('div');d.className='hueco';d.textContent='Hueco de anuncio: '+e.dataset.anuncio;e.append(d);continue}
    const i=document.createElement('ins');i.className='adsbygoogle';i.style.display='block';i.dataset.adClient=A.cliente;i.dataset.adSlot=id;i.dataset.adFormat='auto';i.dataset.fullWidthResponsive='true';e.append(i);(window.adsbygoogle=window.adsbygoogle||[]).push({});
  }
  if(on){const s=document.createElement('script');s.async=true;s.crossOrigin='anonymous';s.src='https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client='+A.cliente;document.head.append(s)}
})();
