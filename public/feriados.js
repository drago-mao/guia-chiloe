// Feriados nacionales de Chile, calculados para cualquier año (V 1.25). No incluye feriados regionales ni elecciones.
(function(raiz){
var U=Date.UTC,DIA=86400000,cache={};
function iso(t){return new Date(t).toISOString().slice(0,10);}
function dow(t){return new Date(t).getUTCDay();} // 0 = domingo
function pascua(y){var a=y%19,b=Math.floor(y/100),c=y%100,d=b>>2,e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=c>>2,k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),n=h+l-7*m+114;return U(y,Math.floor(n/31)-1,n%31+1);}
// Ley 19.668: si cae martes, miércoles o jueves pasa al lunes anterior; si cae viernes, al lunes siguiente.
function alLunes(t){var d=dow(t);return d>=2&&d<=4?t-(d-1)*DIA:d===5?t+3*DIA:t;}
// Pueblos indígenas: día del solsticio de junio en hora de Chile (UTC-4).
function solsticio(y){var Y=(y-2000)/1000,j=2451716.56767+365241.62603*Y+.00325*Y*Y+.00888*Y*Y*Y;return Math.floor(((j-2440587.5)*24-4)/24)*DIA;}
function delAno(y){
  if(cache[y])return cache[y];
  var o={};function p(t,n,irr){o[iso(t)]={n:n,irr:!!irr};}
  p(U(y,0,1),'Año Nuevo',1);if(dow(U(y,0,2))===1)p(U(y,0,2),'Año Nuevo');
  var e=pascua(y);p(e-2*DIA,'Viernes Santo');p(e-DIA,'Sábado Santo');
  p(U(y,4,1),'Día del Trabajo',1);p(U(y,4,21),'Glorias Navales');p(solsticio(y),'Día de los Pueblos Indígenas');
  p(alLunes(U(y,5,29)),'San Pedro y San Pablo');p(U(y,6,16),'Virgen del Carmen');p(U(y,7,15),'Asunción de la Virgen');
  var s=dow(U(y,8,18));if(s===2||s===6)p(U(y,8,17),'Fiestas Patrias');if(s===3)p(U(y,8,20),'Fiestas Patrias');
  p(U(y,8,18),'Fiestas Patrias',1);p(U(y,8,19),'Fiestas Patrias',1);
  p(alLunes(U(y,9,12)),'Encuentro de Dos Mundos');
  var r=U(y,9,31),d=dow(r);p(d===2?r-4*DIA:d===3?r+2*DIA:r,'Iglesias Evangélicas');
  p(U(y,10,1),'Todos los Santos');p(U(y,11,8),'Inmaculada Concepción');p(U(y,11,25),'Navidad',1);
  return cache[y]=o;
}
// fecha 'AAAA-MM-DD' → {n: nombre, irr: irrenunciable} o null
function feriado(f){return delAno(+String(f).slice(0,4))[f]||null;}
var api={feriado:feriado,delAno:delAno};
if(typeof module!=='undefined'&&module.exports)module.exports=api;else raiz.FERIADOS=api;
})(typeof window!=='undefined'?window:globalThis);
