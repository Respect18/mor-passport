{
/* Sellos del pasaporte: 43 mm para cada clase y 63 mm para el final. [clase, lema, color, dibujo en 24x24] */
const S=[
["CLASS 1","WELCOME ABOARD","#0E7C6B",'<path d="M2.500 13.500l19-8.500-5.500 15-4-5.500z"/><path d="M12 14.500l9.500-9.500M12 14.500l-1 5 2.500-2.800"/>'],
["CLASS 2","MY FAMILY","#c93a5b",'<path d="M3 11.500L12 4l9 7.500M5.500 10v10h13V10"/><path d="M12 17.500c-5-3-3.500-6.500-1.200-6.300.7.100 1.200.8 1.200 1.300 0-.5.500-1.200 1.200-1.300 2.300-.2 3.800 3.300-1.200 6.300z"/>'],
["CLASS 3","MY ROUTINE","#2346d8",'<circle cx="12" cy="13" r="7.500"/><path d="M12 9v4l3 2M4 6l3-2.500M20 6l-3-2.500M7 19l-1.500 2M17 19l1.500 2"/>'],
["CLASS 4","TIME TRAVELLER","#7a3fc0",'<path d="M8 8h8a5.500 5.500 0 0 1 5.500 5.500c0 3-1 5-2.800 5-1.700 0-2.200-2.500-3.700-2.500H9c-1.500 0-2 2.500-3.700 2.500-1.800 0-2.800-2-2.800-5A5.500 5.500 0 0 1 8 8z"/><path d="M8 10.500v3.500M6.200 12.200h3.600M15.500 11h.01M17.500 13.300h.01"/>'],
["CLASS 5","STORY MASTER","#b85a00",'<path d="M3.500 10.500h17V20h-17zM3.500 10.500L3 7l16.500-3.500.7 3.300zM7.500 6l1.800 3.300M12 5.100l1.800 3.300M16.300 4.200l1.700 3.200"/>'],
["CLASS 6","FUTURE PLANS","#00738f",'<path d="M12 2.500c3.500 2.500 4.500 6 4 11H8c-.5-5 .5-8.500 4-11z"/><circle cx="12" cy="8.700" r="1.700"/><path d="M8 10.500l-3 3.500v3l3-1.500M16 10.500l3 3.500v3l-3-1.500M10 16.500l2 5 2-5"/>'],
["CLASS 7","THE BEST","#a37400",'<path d="M7 4h10v5a5 5 0 0 1-10 0zM7 5.500H3.500c0 3.500 1.500 5 4 5M17 5.500h3.500c0 3.500-1.500 5-4 5M12 14v4M8 20.500h8M9.500 18h5v2.500h-5z"/>'],
["CLASS 8","SUPERSTAR","#c02a8a",'<rect x="9" y="2.500" width="6" height="11" rx="3"/><path d="M5.500 10.500a6.500 6.500 0 0 0 13 0M12 17v4M8.500 21h7"/>']];
const st="M12 2l2.900 6.600 7.100.6-5.400 4.700 1.600 7-6.200-3.700-6.200 3.700 1.600-7L2 9.200l7.100-.6z";
const sello=([abajo,arriba,c,d],i)=>`<svg class="sello${i<0?" final":""}" viewBox="0 0 100 100" role="img" aria-label="${abajo}: ${arriba}"><defs><path id="sa${i}" d="M14 50a36 36 0 0 1 72 0"/><path id="sb${i}" d="M7.500 50a42.500 42.500 0 0 0 85 0"/></defs><circle cx="50" cy="50" r="49.500" fill="${c}"/><circle cx="50" cy="50" r="47" fill="none" stroke="#fff" stroke-width=".9" stroke-dasharray="2.200 1.800"/><circle cx="50" cy="50" r="31" fill="#fff"/><circle cx="50" cy="50" r="28.500" fill="none" stroke="${c}" stroke-width="1"/><g fill="#fff" font-family="Fredoka,sans-serif" font-weight="600" font-size="9" text-anchor="middle" letter-spacing=".6"><text><textPath href="#sa${i}" startOffset="50%">${arriba}</textPath></text><text><textPath href="#sb${i}" startOffset="50%">${abajo}</textPath></text></g><g transform="translate(29 29) scale(1.750)" fill="none" stroke="${c}" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round">${d}</g></svg>`;
const fin=["ENGLISH WITH MOR","MISSION COMPLETE","#0E7C6B",`<path d="${st}" fill="#F5B323" stroke="#0E7C6B" stroke-width="1.200"/><path d="M9 11.800l2.200 2.200 4-4.300"/>`];
window.SELLOS=S;window.SELLO=(n,i)=>sello(n>8?fin:S[n-1],i);
if(document.getElementById("sellos"))document.getElementById("sellos").innerHTML=`<div class="sellos">${S.map(sello).join("")}</div><div class="sellos2">${sello(fin,-1)}<div class="estrellas">${`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${st}" fill="#F5B323" stroke="#0E7C6B" stroke-width="1.200" stroke-linejoin="round"/></svg>`.repeat(12)}</div></div>`;
}
