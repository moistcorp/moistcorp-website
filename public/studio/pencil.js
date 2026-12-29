// One-stroke capitals. Rotate, shift and vary the pressure for each impression.
const alphabet = {
 '5':[10,'M9 .4Q6 .6 1 .5L.6 6.9C9 3 12 11 7.5 14Q4 16.4 .2 14'],
 A:[12,'M.5 15 Q3 7 6 .4 L11.8 15M2.8 9.2 L9.3 9'],
 B:[11,'M1 15 L.7 .5 C13 -1 12 6 1 7 Q12 5 11 11 Q10 15 1 15'],
 C:[12,'M11 2 C5 -3 .4 3 .7 9 S8 17 12 12'],
 D:[12,'M1 14 L.6 .5 C14 -1 17 15 .7 15'],
 E:[10,'M9 .4 L1 .8 L.8 15 L10 14.8M1 7 L8 6.9'],
 F:[10,'M1 15 L.7 .6 L10 .1M.7 7.7 L8 7.3'],
 G:[13,'M12 3 C9 -3 -.5 .2 .7 9 C1 16 10 17 12 13 L12 8 L7 8.3'],
 H:[12,'M1 .4L.6 15M11 .2L11.6 15M.8 7.7L11 7.3'],
 I:[3,'M1.3 .5L1.6 15'],
 J:[9,'M8 .3L8.3 10 Q8 18 .5 13'],
 K:[11,'M.6 .5 L1 15 M11 .3L1 8.6M4 6.5L11.3 15'],
 L:[10,'M.8 .1 L1 15 Q4 14.7 10 14.8'],
 M:[15,'M.2 15L1.8 .5 Q5.7 7.6 7.4 12 L13 .4 L15 15.2'],
 N:[12,'M.6 15L.8 .3Q6.1 7 11.3 15L11 .2'],
 O:[13,'M6 .6C-1 1 -1.3 13 5 15S15 9 12 3Q10 -.6 5 .6'],
 P:[11,'M1.1 15L.7 .6C14 -2 14 9 1 8'],
 Q:[14,'M6 .5 C-1 .5 -1 14 6 15S15 3 10 1Q8 0 5 .5M8 10L14.5 16.3'],
 R:[12,'M1 15 L.6 .6C14 -1 13 8 1.3 8M4.4 8L12 15.3'],
 S:[11,'M10.4 2.1 C5 -2 -.6 1.6 .8 5 Q1.6 7 6 7.6 C16 9 9 19 .3 13'],
 T:[12,'M.2 .7L12 0M6 .6L6.4 15'],
 U:[12,'M.8 .2C1.3 5 -1 15 6 15S11 6 11.3 0'],
 V:[12,'M.5 .5L6.4 15L12 .2'],
 W:[17,'M.5 .2L4 15L8.3 3L13.1 14.8L16.7 .2'],
 X:[12,'M1 .5L11 15M11.6 0L.7 15'],
 Y:[12,'M.3 .3L6 7.6L12 0M6 7.6L6 15'],
 Z:[11,'M0 .8L10.5 .3L.4 14.6L11 15'],
 ',':[3,'M1.6 13.5 L.1 17.4'],'.':[2,'M1 14L1.1 15'],
 '&':[13,'M13 15Q-3 2 4 1C10 -1 9 5 4 8C-4 13 4 21 12 8'],
 '-':[8,'M0 8L8 7.6'],'!':[2,'M1 .2L1 10.4M1 14L1.1 15'],
 '?':[10,'M1 3C3 -3 14 1 7 6L5 8L5 10M5 14L5 15'],
 '’':[3,'M2 .3L.8 3.5'],' ':[6,'']
};
function handwriting(s,weight=1.25,space=3){
 let seed = s.length*401, rnd=()=> (seed=seed*16807%2147483647)/2147483647-.5;
 let x=2,paths='';
 for(const ch of s.toUpperCase()){
  let [w,stroke]=alphabet[ch]||alphabet[' '];
  let k=.956+rnd()*.12;
  if(stroke) paths+='<path transform="translate('+x.toFixed(1)+' '+(3+rnd()*1.5).toFixed(1)+') rotate('+(rnd()*7).toFixed(2)+' 6 7) skewX('+(rnd()*8-1.5).toFixed(1)+') scale('+k.toFixed(2)+' '+(1+rnd()*.12).toFixed(2)+')" stroke-width="'+(weight+rnd()*.32).toFixed(2)+'" d="'+stroke+'"/>';
  x+=w*k+space+rnd()*1.25;
 }
 return '<span class="lettering" style="aspect-ratio:'+Math.ceil(x)+'/22"><span class="sr">'+s.replaceAll('&','&amp;')+' </span><svg aria-hidden="true" viewBox="0 0 '+Math.ceil(x)+' 22" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><g filter="url(#grain)">'+paths+'</g></svg></span>';
}
function stitches(){
 let out='', seed=233, rnd=()=> (seed=seed*16807%2147483647)/2147483647;
 for(let y=0; y<730; y+=9+rnd()*6){
  out+='<path d="M-2 '+y.toFixed(1)+' q7 '+(rnd()*2.8).toFixed(1)+' '+(13+rnd()*5).toFixed(1)+' '+(rnd()*3.1+.3).toFixed(1)+'" stroke-width="'+(.75+rnd()*.68).toFixed(1)+'"/>';
 }
 return '<svg class="seam" width="19" height="100%" aria-hidden="true"><defs><pattern id="edge" width="19" height="730" patternUnits="userSpaceOnUse"><g stroke="#ec3845" fill="none" opacity=".86">'+out+'</g></pattern></defs><rect width="100%" height="100%" fill="url(#edge)"/></svg>';
}
