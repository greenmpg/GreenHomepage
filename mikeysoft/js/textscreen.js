/* Draws DOS text-mode screens on a canvas with an 8x16 CP437 bitmap font (Modern DOS, CC0). */
(function(){
  const PAL=['#000000','#0000aa','#00aa00','#00aaaa','#aa0000','#aa00aa','#aa5500','#aaaaaa',
             '#555555','#5555ff','#55ff55','#55ffff','#ff5555','#ff55ff','#ffff55','#ffffff'];
  const bits=Uint8Array.from(atob(window.DOSFONT),c=>c.charCodeAt(0));
  const idx=new Map();[...window.CP437].forEach((ch,i)=>{if(!idx.has(ch))idx.set(ch,i)});
  const code=ch=>idx.has(ch)?idx.get(ch):63;

  /* A screen is cols x rows of [char, fg, bg]. */
  function blank(cols,rows,fg=7,bg=0){return Array.from({length:rows},()=>Array.from({length:cols},()=>[' ',fg,bg]))}
  function put(scr,x,y,text,fg,bg){
    [...text].forEach((ch,i)=>{const r=scr[y];if(!r||x+i<0||x+i>=r.length)return;
      r[x+i]=[ch,fg??r[x+i][1],bg??r[x+i][2]]});
  }
  function center(scr,y,text,fg,bg){put(scr,Math.floor((scr[0].length-[...text].length)/2),y,text,fg,bg)}
  function box(scr,x,y,w,h,fg,bg,dbl=true){
    const [tl,tr,bl,br,hz,vt]=dbl?['╔','╗','╚','╝','═','║']:['┌','┐','└','┘','─','│'];
    put(scr,x,y,tl+hz.repeat(w-2)+tr,fg,bg);
    for(let j=1;j<h-1;j++){put(scr,x,y+j,vt,fg,bg);put(scr,x+1,y+j,' '.repeat(w-2),fg,bg);put(scr,x+w-1,y+j,vt,fg,bg)}
    put(scr,x,y+h-1,bl+hz.repeat(w-2)+br,fg,bg);
  }
  function render(canvas,scr){
    const rows=scr.length,cols=scr[0].length,W=cols*8,H=rows*16;
    if(canvas.width!==W)canvas.width=W; if(canvas.height!==H)canvas.height=H;
    const ctx=canvas.getContext('2d'),img=ctx.createImageData(W,H),d=img.data;
    const rgb=PAL.map(h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)]);
    for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
      const [ch,fg,bg]=scr[r][c],g=code(ch)*16,F=rgb[fg&15],B=rgb[bg&15];
      for(let y=0;y<16;y++){const b=bits[g+y];for(let x=0;x<8;x++){
        const o=((r*16+y)*W+c*8+x)*4,on=b&(128>>x),p=on?F:B;
        d[o]=p[0];d[o+1]=p[1];d[o+2]=p[2];d[o+3]=255}}
    }
    ctx.putImageData(img,0,0);
  }
  window.TextScreen={blank,put,center,box,render,PAL};
})();
