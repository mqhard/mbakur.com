/* صفحة كيو (q.html و en/q.html) فقط: دخول الشعار، والزجاج، والانتقالات. بدون مكتبات */
{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement,EN=root.lang==='en';
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)),seg=(p,a,b)=>cl((p-a)/(b-a)),mix=(a,b,t)=>a+(b-a)*t;
const out=t=>1-(1-t)**3,io=t=>t<.5?4*t**3:1-(-2*t+2)**3/2,TAU=Math.PI*2;

/* الشعار مرسوم كطبقات مستقلة، وكل وحدة تتحرك لحالها. المقاس الأصلي 943 والمركز 471,466 */
const P={"r1": "M459.0 795.8C441.7 795.1 426.5 793.5 414.0 791.2C412.4 790.9 410.0 790.4 408.7 790.2C390.6 786.8 366.7 779.6 349.8 772.6C347.6 771.7 344.6 770.4 343.0 769.8C338.2 767.8 323.9 760.8 317.2 757.2C276.6 735.6 240.3 706.6 209.1 670.8C184.0 642.0 161.1 603.6 149.6 571.1C146.6 562.5 146.3 561.4 145.5 558.3C145.0 556.6 144.1 553.4 143.5 551.3C142.4 547.6 140.9 541.6 139.8 536.7C132.1 500.1 131.1 463.5 136.7 423.7C138.1 413.7 139.3 407.0 140.6 401.0C140.8 400.2 141.2 398.4 141.5 397.0C142.0 394.7 142.2 393.7 143.5 388.8C146.1 378.7 150.7 363.8 153.9 355.5C154.7 353.3 155.7 350.8 156.0 350.0C156.5 348.6 159.2 342.3 161.2 337.5C163.0 333.5 172.0 315.7 175.0 310.5C208.4 252.3 258.0 206.0 320.7 174.7C333.5 168.3 344.2 163.6 356.5 159.1C428.9 132.4 501.4 130.8 573.4 154.2C609.1 165.8 644.2 184.4 674.8 208.0C701.5 228.4 729.1 257.1 747.2 283.0C755.3 294.6 761.5 304.4 766.7 313.7C768.5 317.1 770.2 320.0 770.4 320.2C771.7 321.9 777.3 334.1 777.0 334.5C776.7 334.9 775.5 335.0 771.7 335.0C765.2 335.0 755.2 336.4 749.4 338.2C735.3 342.5 726.0 347.3 715.5 355.9C712.4 358.5 712.8 358.7 709.9 353.0C707.4 348.1 701.4 337.2 699.8 334.8C681.0 305.8 667.5 290.0 644.6 270.1C609.9 240.0 564.7 218.5 518.3 210.0C515.3 209.5 512.1 208.9 511.2 208.7C495.0 205.5 461.6 204.5 446.8 206.7C445.7 206.8 443.6 207.0 442.2 207.2C438.9 207.4 434.8 208.0 428.0 209.2C354.0 221.5 288.3 263.8 248.2 324.7C246.6 327.1 244.8 329.8 244.3 330.5C238.9 338.5 227.7 360.1 223.2 371.2C219.6 379.9 218.6 382.5 215.8 390.8C211.4 404.2 207.2 421.9 205.7 434.3C205.5 435.9 205.1 438.9 204.8 441.0C203.7 449.7 203.3 456.0 203.1 468.0C203.0 474.9 202.9 480.8 202.8 481.2C202.8 481.5 200.9 483.3 198.8 485.2C163.3 515.3 148.9 554.8 161.7 586.9C174.4 618.8 214.8 630.6 252.8 613.7C254.7 612.8 255.0 613.0 258.4 617.5C278.0 643.0 304.4 667.4 329.7 683.1C330.9 683.9 333.0 685.2 334.5 686.2C342.7 691.5 363.0 701.8 373.0 705.8C388.1 711.7 391.6 712.9 406.7 717.0C449.2 728.6 497.7 727.7 542.3 714.4C546.3 713.3 548.1 712.7 549.9 712.2C553.6 711.1 558.4 709.5 561.8 708.2C563.9 707.4 567.8 705.9 570.5 704.8C581.9 700.5 602.6 690.2 611.2 684.6C619.5 679.2 618.5 679.4 621.6 682.6C624.2 685.2 651.7 713.5 662.1 724.3C665.3 727.6 667.7 730.3 667.7 730.7C667.7 731.3 665.7 732.9 658.8 737.4C648.8 744.0 646.7 745.3 640.3 748.8C638.4 749.9 635.6 751.5 634.2 752.4C629.8 754.9 607.1 766.0 606.2 766.0C606.1 766.0 604.5 766.7 602.8 767.5C599.6 768.9 595.4 770.6 593.0 771.5C591.6 772.0 589.8 772.7 587.8 773.5C582.8 775.3 579.0 776.7 573.7 778.4C569.7 779.8 560.3 782.6 558.5 783.1C558.1 783.2 555.9 783.8 553.5 784.5C525.8 792.2 486.6 796.9 459.0 795.8Z", "r2": "M738.3 658.4C736.1 656.0 714.4 633.6 701.8 620.5C696.0 614.5 692.3 610.5 692.3 610.1C692.3 609.5 692.9 608.7 698.5 601.0C703.1 594.8 708.6 586.1 714.1 576.1C728.0 551.1 737.5 521.7 740.5 494.3C741.6 483.9 741.8 481.6 741.8 470.2C741.8 456.3 741.0 444.7 739.2 432.8C738.7 429.2 738.6 429.3 741.8 424.9C743.1 423.0 745.7 419.4 747.6 416.8C757.5 402.9 765.5 392.2 772.2 383.8C774.4 381.1 777.1 377.8 778.2 376.4C784.2 368.6 788.8 363.3 789.6 363.3C790.2 363.3 792.0 368.0 793.7 374.0C794.1 375.4 794.6 377.2 794.8 378.0C795.3 379.5 797.3 386.5 798.2 390.0C798.5 391.0 798.9 392.4 799.0 393.0C799.2 393.6 799.5 395.1 799.8 396.3C800.1 397.5 800.6 399.9 801.0 401.7C801.6 404.5 801.9 406.1 803.3 413.2C803.5 414.1 803.8 415.9 804.0 417.2C804.2 418.4 804.7 422.0 805.1 425.0C808.8 450.0 809.3 486.5 806.4 508.8C806.2 510.1 805.9 512.1 805.8 513.2C805.6 515.4 803.9 525.9 803.0 530.7C795.3 572.4 777.4 611.8 748.3 651.2C740.3 661.9 741.1 661.4 738.3 658.4Z", "w1": "M211.5 606.8C211.0 606.7 209.2 606.5 207.7 606.3C179.0 602.6 164.9 578.1 173.2 546.5C177.7 529.2 190.4 512.1 209.2 498.1C233.7 479.9 265.9 467.8 314.4 458.6C316.6 458.2 317.1 457.7 318.5 454.4C319.0 453.2 320.5 449.8 322.0 446.9C324.5 441.8 326.5 437.5 335.2 419.2C339.4 410.5 352.3 384.8 354.3 381.3C355.0 380.1 356.8 376.9 358.3 374.2C366.7 359.1 372.4 353.9 384.8 350.3C391.1 348.4 395.6 347.9 404.7 347.9C414.5 347.8 414.7 347.9 413.0 350.3C407.0 358.6 398.5 371.6 393.2 380.8C392.1 382.7 390.0 386.3 388.5 388.8C379.7 403.8 356.3 448.8 356.3 450.8C356.3 451.8 356.8 451.7 365.5 450.5C369.7 449.9 374.6 449.3 385.3 448.0C398.8 446.4 399.3 446.3 403.4 446.0C405.5 445.8 407.7 445.5 408.2 445.3C408.8 444.9 410.9 441.0 418.0 426.8C426.0 410.6 428.8 405.1 437.4 389.2C442.6 379.5 450.3 366.3 456.4 356.9C461.3 349.2 466.6 345.3 475.6 342.6C479.8 341.3 492.5 341.4 497.0 342.8C500.3 343.8 502.8 345.0 503.1 345.8C503.3 346.3 503.1 346.6 499.5 351.7C492.7 361.1 481.1 379.4 472.5 394.0C462.9 410.4 447.0 439.7 447.0 441.1C447.0 441.9 448.2 442.1 452.2 441.7C460.7 440.9 465.8 441.7 467.5 444.1C470.1 447.8 462.2 450.6 445.0 452.2C441.2 452.5 441.2 452.5 438.0 458.9C433.2 468.6 424.9 486.5 420.9 495.7C419.9 498.0 417.8 502.6 416.3 506.0C413.5 512.4 409.5 521.9 409.0 523.3C408.8 523.8 407.6 526.9 406.2 530.3C397.1 552.2 390.2 572.9 388.3 583.7C387.0 591.4 388.2 598.5 391.6 602.1C393.5 604.1 391.9 604.8 385.0 604.8C372.1 604.8 362.4 598.4 359.1 587.8C358.0 584.3 357.7 573.6 358.6 570.0C358.9 569.0 359.4 566.7 359.8 564.8C361.2 559.1 365.6 545.5 368.5 537.9C372.8 526.7 374.1 523.4 376.1 518.7C377.3 515.8 379.2 511.1 380.4 508.2C381.6 505.2 383.4 501.1 384.3 499.0C385.3 496.9 387.5 491.8 389.3 487.7C391.1 483.5 394.9 475.3 397.6 469.3C400.4 463.3 402.7 458.3 402.7 458.1C402.7 457.6 401.5 457.2 400.8 457.5C400.4 457.6 398.5 457.8 396.5 458.0C391.0 458.5 370.4 461.5 357.7 463.5C352.8 464.3 350.2 464.9 349.7 465.3C349.2 465.7 347.7 468.5 345.4 473.4C332.5 501.2 321.5 522.3 312.2 537.2C286.5 578.1 254.5 602.7 222.3 606.3C218.5 606.7 212.9 607.0 211.5 606.8ZM222.6 593.4C245.8 588.9 270.9 554.9 306.8 479.3C310.1 472.3 310.2 471.8 307.9 472.2C295.7 474.2 275.1 481.2 260.5 488.3C231.3 502.5 209.0 525.4 200.6 549.8C191.5 576.3 202.1 597.3 222.6 593.4Z", "w2": "M440.8 551.2C432.9 548.7 429.4 540.3 430.9 527.6C434.5 498.8 463.9 459.3 491.8 445.5C503.3 439.9 511.2 438.9 517.8 442.4C519.5 443.4 523.0 446.6 523.0 447.4C523.0 448.1 524.6 447.6 525.6 446.5C530.3 441.7 542.4 441.4 547.2 446.1C549.5 448.3 549.5 448.7 546.0 454.2C520.7 494.0 503.8 531.7 515.0 523.5C519.2 520.4 532.7 505.3 540.1 495.4C544.9 489.0 546.2 486.5 559.8 458.9C565.4 447.3 570.4 437.4 570.9 437.0C574.8 432.8 584.5 432.7 587.9 436.9C591.4 441.1 590.6 444.1 580.5 464.4C575.9 473.7 574.9 476.2 576.0 475.5C576.2 475.4 577.4 473.7 578.7 471.7C594.3 448.6 603.7 436.7 608.5 433.9C616.5 429.1 625.5 435.0 625.9 445.2C626.1 449.9 625.5 451.8 621.2 458.8C615.8 468.0 611.7 476.4 612.4 477.4C612.9 478.2 613.6 477.4 616.5 472.7C637.8 439.0 666.3 421.5 681.0 433.0C681.9 433.8 682.9 434.3 683.2 434.2C683.4 434.1 685.4 430.6 687.5 426.4C691.4 418.5 698.2 405.5 701.0 400.7C701.9 399.1 704.1 395.3 705.8 392.2C722.3 363.2 738.8 350.2 763.5 346.5C770.8 345.4 782.7 346.1 782.7 347.7C782.7 347.8 780.3 349.7 777.4 352.0C750.0 373.5 720.5 417.6 688.8 484.3C686.1 489.9 683.1 496.3 682.2 498.5C681.2 500.7 679.8 503.8 679.0 505.4C676.2 511.5 671.4 524.2 668.9 532.2C667.5 536.8 655.2 536.1 651.2 531.2C647.2 526.3 647.4 515.8 651.7 504.9C653.0 501.5 651.8 502.1 648.7 506.3C643.2 513.7 631.8 526.0 627.8 528.6C619.8 533.9 612.9 534.4 607.4 530.0C600.2 524.4 599.8 510.4 606.2 494.1C608.2 489.1 608.2 489.3 605.0 489.8C601.7 490.3 597.7 488.6 595.9 485.8C592.8 481.1 593.6 475.5 599.5 462.0C601.3 457.9 601.4 457.3 600.8 456.4C599.9 455.1 599.2 455.5 596.6 458.8C578.7 481.0 560.4 511.2 552.4 531.3C550.0 537.5 549.9 537.8 547.7 538.5C540.9 540.9 532.3 538.2 530.1 533.2C528.9 530.2 529.2 523.4 530.7 520.7C531.1 519.9 531.1 518.3 530.7 518.3C530.6 518.3 529.3 519.6 528.0 521.1C511.2 539.8 500.2 546.3 491.6 542.5C483.7 538.9 482.9 528.6 489.1 512.2C490.6 508.4 490.0 508.0 487.6 511.4C482.7 518.4 470.0 533.9 464.3 539.8C454.9 549.6 447.3 553.3 440.8 551.2ZM463.1 529.5C476.4 516.2 504.3 479.4 515.1 460.8C517.8 456.2 518.1 455.1 517.0 454.0C515.0 452.0 510.6 453.7 503.3 459.6C483.5 475.7 461.0 509.8 458.0 528.7C457.2 533.7 458.6 533.9 463.1 529.5ZM628.9 517.0C634.2 514.4 652.1 491.5 663.1 473.7C666.9 467.6 678.3 444.9 678.3 443.6C678.3 442.6 676.9 441.3 675.6 441.3C668.7 441.3 650.2 462.0 638.0 483.2C630.1 496.9 624.1 514.7 626.5 517.1C627.2 517.8 627.4 517.8 628.9 517.0Z"};
const ring=new Path2D(P.r1+P.r2),word=new Path2D(P.w1+P.w2),CX=471,CY=466,HOLE=260;
const star=(x,k,r)=>{const a=k*TAU/12;x.save();x.translate(Math.sin(a)*391,-Math.cos(a)*391);x.beginPath();for(let i=0;i<10;i++){const q=i*Math.PI/5,d=i%2?r*.42:r;x[i?'lineTo':'moveTo'](Math.sin(q)*d,-Math.cos(q)*d)}x.closePath();x.fill();x.restore()};
/* t تركيب الشعار، o خيارات الدخول */
function emblem(x,cx,cy,s,t,o={}){
const {spin=0,hole=1,fade=1,wz=1,mx=0,my=0,tail=2600}=o;
x.save();x.translate(cx,cy);x.scale(s,s);
x.fillStyle='#100423';x.beginPath();x.arc(0,0,462,0,TAU);x.arc(0,0,HOLE+6,0,TAU,true);x.globalAlpha=out(seg(t,0,.3));x.fill();
if(hole>0){x.globalAlpha=hole*out(seg(t,0,.3));x.beginPath();x.arc(0,0,HOLE+7,0,TAU);x.fill()}
x.globalAlpha=1;
x.strokeStyle='#FD5E01';x.lineWidth=12;x.beginPath();x.arc(0,0,460,-Math.PI/2,-Math.PI/2-TAU*io(seg(t,.12,.62)),true);if(t>.12)x.stroke();
x.save();if(t<.55){x.beginPath();x.moveTo(0,0);x.arc(0,0,480,Math.PI*.25,Math.PI*.25+TAU*io(seg(t,0,.55)));x.closePath();x.clip()}
x.translate(-CX+mx*.4,-CY+my*.4);x.fillStyle='#F8E8D1';x.fill(ring);x.restore();
x.fillStyle='#F8E8D1';x.save();x.rotate(spin);for(let k=0;k<12;k++){const g=seg(t,.42+k*.028,.6+k*.028);if(g>0)star(x,k,(k%6?35:40)*(g<1?out(g)*(1+.5*Math.sin(g*Math.PI)):1))}x.restore();
const L=tail*out(seg(t,.4,.82));if(L>1){x.save();if(tail<400){x.beginPath();x.arc(0,0,466,0,TAU);x.clip()}x.translate(-CX,-CY);x.fillStyle='#FD5E01';x.beginPath();x.moveTo(553,588);x.lineTo(646,588);x.lineTo(646+L,588+L);x.lineTo(553+L,588+L);x.fill();x.restore()}
if(fade>0){const w=io(seg(t,.55,1));x.save();x.globalAlpha=fade;x.scale(wz,wz);x.translate(mx,my);
if(w<1){x.beginPath();const e=-340+760*w;x.moveTo(-340,-200);x.lineTo(e+90,-200);x.lineTo(e-60,200);x.lineTo(-340,200);x.clip()}
x.translate(-CX,-CY);x.lineJoin='round';x.lineWidth=16;x.strokeStyle='#100423';x.stroke(word);x.fillStyle='#F8E8D1';x.fill(word);x.restore()}
x.restore()}
const fit=c=>{const d=Math.min(2,devicePixelRatio||1),r=c.getBoundingClientRect(),w=Math.round(r.width*d),h=Math.round(r.height*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h}const x=c.getContext('2d');x.setTransform(d,0,0,d,0,0);x.clearRect(0,0,r.width,r.height);return[x,r.width,r.height]};

const enter=$('.enter'),stage=$('.stage'),C1=$('#logo'),C2=$('#logo2'),slot=$('.slot'),copy=$('.copy'),world=$('.world'),wh=$('.world h2'),tiles=$$('.tile'),deep=['.d1','.d2','.d3'].map(s=>$(s));
const dome=$('[data-dome]'),slants=$$('[data-slant]'),track=$('.ctrack'),txt=$('.txt'),C3=$('#cutc'),zero=$('#zero-to-hero'),sky=$$('.sky i'),foot=$('footer');
let p=0,cut=calm?1:0,f=calm?1:0,mx=0,my=0,tx=0,ty=0,t0=performance.now(),last=0;
addEventListener('pointermove',e=>{tx=e.clientX/innerWidth-.5;ty=e.clientY/innerHeight-.5;const g=e.target.closest?.('.glass');if(g){const r=g.getBoundingClientRect();g.style.setProperty('--mx',e.clientX-r.left+'px');g.style.setProperty('--my',e.clientY-r.top+'px')}},{passive:true});

function hero(now){
const VW=innerWidth,VH=stage.clientHeight,r=enter.getBoundingClientRect();if(r.bottom<0)return;
const goal=calm?0:cl(-r.top/(enter.offsetHeight-2*VH));p=Math.abs(goal-p)<.0004?goal:mix(p,goal,.13);
const [x,W,H]=fit(C1),b=slot.getBoundingClientRect(),st=stage.getBoundingClientRect(),s0=b.width/943;
const bx=b.left-st.left+CX*s0,by=b.top-st.top+CY*s0,small=VW<=900;
const z=seg(p,0,.62),e=z*z*(3-2*z),K=1.18*Math.max(Math.hypot(W,H)/2/(HOLE*s0),H/2/(118*s0)),s=s0*Math.exp(Math.log(K)*e);
const m=io(seg(p,0,.3)),cx=mix(bx,W/2,m),cy=mix(by,H/2,m),t=calm?1:cl((now-t0-150)/2100),wa=seg(p,.05,.22);
if(z<1)emblem(x,cx,cy,s,t,{spin:calm?0:(now-t0)*.00004+p*2.2,hole:1-wa,fade:1-seg(p,.04,.2),wz:1+seg(p,0,.2)*.5,mx:mx*-26,my:my*-26,tail:calm||small&&p<.02?300:mix(small?300:2600,2600,seg(p,.02,.12))});
if(calm)return;
copy.style.opacity=1-seg(p,.02,.17);copy.style.transform=`translate3d(${seg(p,0,.2)*90}px,0,0)`;copy.style.visibility=p>.18?'hidden':'';
world.style.visibility=p>.04?'visible':'hidden';world.style.clipPath=z<1?`circle(${Math.max(0,(HOLE+3)*s)}px at ${cx}px ${cy}px)`:'none';
const q=seg(p,.2,1);deep[0].setAttribute('transform',`translate(${mix(260,-60,q)+mx*30} ${mix(200,-40,q)})`);deep[1].setAttribute('transform',`translate(${mix(-260,40,q)-mx*50} ${mix(160,-60,q)}) `);const bk=Math.max(VW/1440,VH/900),bm=mix(-700,130,q)*bk;deep[2].style.transform=`translate3d(${bm}px,${bm}px,0) scale(${bk})`;
const h=out(seg(p,.4,.66));wh.style.opacity=h;wh.style.transform=`scale(${mix(.6,1,h)})`;
tiles.forEach((el,i)=>{const g=out(seg(p,.52+i*.05,.76+i*.05));el.style.opacity=g;el.style.transform=`translate3d(${mx*18}px,${(1-g)*(170+i*40)}px,0) rotate(${(1-g)*(i%2?-10:10)}deg)`})}

function scenes(now){
const VW=innerWidth,VH=innerHeight,Y=scrollY;
const far=seg(Y,VH*3,VH*3.4)*(1-f);sky[1].style.opacity=sky[2].style.opacity=far;
sky[0].style.transform=Y<VH*3&&VW<=900?`translate3d(${mx*-3}vmax,-34vmax,0) scale(.8)`:`translate3d(${Math.sin(Y/900)*18+mx*-3}vmax,${Math.cos(Y/1300)*16-6+my*-3}vmax,0)`;
sky[1].style.transform=`translate3d(${Math.sin(Y/1100+1)*34}vmax,${-40+Math.cos(Y/800)*26}vmax,0) rotate(-45deg)`;
sky[2].style.transform=`translate3d(${Math.cos(Y/700)*-20}vmax,${-34+Math.sin(Y/900)*24}vmax,0)`;
const d=dome.getBoundingClientRect().top;if(d>-10&&d<VH){const h=Math.min(VW*.5,VH*.7)*(1-d/VH<.05?1:(d/VH)**1.4);dome.style.borderRadius=`50% 50% 0 0/${h}px ${h}px 0 0`}else if(d<=-10)dome.style.borderRadius='0';
for(const el of slants){const a=el.getBoundingClientRect().top;if(a<VH&&a>-VH){const k=(1-seg(1-a/VH,0,1))*Math.min(VW*.55,VH*.7);el.style.clipPath=k>1?`polygon(0 0,100% ${k}px,100% 100%,0 100%)`:'none'}}
const c=track.getBoundingClientRect();if(c.top<VH&&c.bottom>0){const g=seg(-c.top,-VH*.1,c.height-VH);cut=Math.abs(g-cut)<.0003?g:mix(cut,g,.12);knife(cut)}
const fr=foot.getBoundingClientRect();if(fr.top<VH){f=mix(f,seg(VH-fr.top,VH*.15,Math.min(fr.height,VH)*.98),.12);end(now)}}
function knife(k){
const [x,W,H]=fit(C3),small=W<=900,R0=small?W*.38:Math.min(W*.19,H*.33,270),left=Math.max(0,(W-1280)/2)+Math.min(64,Math.max(20,W*.05));
const go=io(seg(k,.33,.5)),cx=mix(small||calm?W/2:left+R0,W/2,go),cy=H/2,R=mix(R0,small?W*.52:Math.min(W,H)*.52,go)*(1+.05*Math.sin(seg(k,.33,.5)*Math.PI));
/* الخط: يقطع، يمتد لأطراف الشاشة، ينكمش لحظة، ثم ينفتح */
const D=Math.hypot(W,H),slim=1-.72*io(seg(k,.5,.585)),base=R*.186,open=(a,b)=>{const u=seg(k,a,b);return base*slim+(D*1.12-base*slim)*(u<1?u*u*u*(u*(6*u-15)+10):1)};
const wA=open(.565,.72),wB=open(.59,.75),wC=open(.61,.78),turn=Math.PI/4+io(seg(k,.52,.76))*Math.PI*.28;
const gap=R*.145*out(seg(k,.17,.29)),off=k<.5?gap:gap*(1-seg(k,.5,.58)*.4)+Math.max(0,wA-base)/2;
x.save();x.translate(cx,cy);x.rotate(turn);
const half=(dir,fill,ink,lines,ang)=>{x.save();x.translate(0,dir*off);x.beginPath();x.arc(0,0,R,dir<0?Math.PI:0,dir<0?0:Math.PI);x.fillStyle=fill;x.fill();x.clip();x.rotate(-turn);const v=seg(k,.54,.62),hx=(c,i)=>parseInt(c.slice(i,i+2),16);x.fillStyle=`rgb(${[1,3,5].map(i=>Math.round(mix(hx(ink,i),hx(fill,i),v)))})`;x.textAlign='center';x.textBaseline='middle';x.direction=EN?'ltr':'rtl';x.font=`800 ${R*.165}px Alexandria,sans-serif`;
const q=turn-Math.PI/2+(dir>0?Math.PI:0),dx=Math.cos(q)*R*.48,dy=Math.sin(q)*R*.48;lines.forEach((s,i)=>x.fillText(s,dx,dy+(i-(lines.length-1)/2)*R*.21));x.restore()};
half(-1,'#F8E8D1','#100423',EN?['Real','world']:['واقعي']);half(1,'#100423','#F8E8D1',EN?['AI']:['ذكاء','اصطناعي']);
const band=(w,c)=>{x.fillStyle=c;x.fillRect(-D,-w/2,D*2,w)};
if(k>.565){band(wA,'#100423');band(wB,'#F8E8D1')}
const a=io(seg(k,.03,.19)),far=io(seg(k,.44,.56)),l0=mix(-R*1.14,-D,far),l1=mix(-R*1.14+R*2.28*a,D,far);
if(a>0){x.fillStyle='#FD5E01';const w=wC,sk=(w/2)*(1-far);x.beginPath();x.moveTo(l0-sk,w/2);x.lineTo(l0+sk,-w/2);x.lineTo(l1+sk,-w/2);x.lineTo(l1-sk,w/2);x.fill()}
x.restore();
if(k>.785){x.fillStyle='#FD5E01';x.fillRect(0,0,W,H)}
if(calm)return;
zero.classList.toggle('on',k>.735);
if(!small){const u=io(seg(k,.31,.42));txt.style.opacity=1-u;txt.style.transform=`translate3d(${u*140}px,0,0)`;txt.style.visibility=u>=1?'hidden':''}}
function end(now){const[x,W,H]=fit(C2),s=Math.min(H*.94/943,W*.86/943);emblem(x,W/2,H/2,s*mix(1.5,1,out(f)),f,{spin:calm?0:(now-t0)*.00004+(1-f)*2,mx:mx*-20,my:my*-20,tail:300})}
function loop(now){mx=mix(mx,tx,.07);my=mix(my,ty,.07);hero(now);scenes(now);requestAnimationFrame(loop)}
if(calm){const still=()=>{knife(.3);hero(1e6);end(1e6)};still();addEventListener('resize',still);document.fonts?.ready.then(still)}else{requestAnimationFrame(loop);setTimeout(()=>root.classList.add('ready'),250)}

/* تصفية الحلقات */
const F=EN?[['all','All'],['creative','Creative'],['photo','Cinematography'],['direct','Directing'],['ai','AI'],['real','Real world']]:[['all','الكل'],['creative','الإبداع'],['photo','التصوير'],['direct','الإخراج'],['ai','ذكاء اصطناعي'],['real','واقعي']],chips=$('.chips');
chips.innerHTML=F.map(([k,l])=>`<button type="button" data-k="${k}">${l}</button>`).join('');
const pick=k=>{$$('button',chips).forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===k));$$('.card').forEach(c=>{const no=k!=='all'&&!c.dataset.t.includes(k);c.classList.toggle('off',no);c.inert=no})};pick('all');
chips.onclick=e=>{const b=e.target.closest('button');if(b)pick(b.dataset.k)};
const smooth=calm?'auto':'smooth',jump=el=>scrollTo({top:el.id==='top'?0:el===zero&&!calm?track.getBoundingClientRect().top+scrollY+(track.offsetHeight-innerHeight)*.93:el.getBoundingClientRect().top+scrollY-(el.id==='join'?40:0),behavior:smooth});
tiles.forEach(b=>b.onclick=()=>{pick(b.dataset.go);jump(dome)});
$$('a[href^="#"]').forEach(a=>a.onclick=e=>{e.preventDefault();const h=$(a.getAttribute('href'));if(h){history.replaceState(null,'',a.getAttribute('href'));jump(h)}});
const seen=new IntersectionObserver(l=>l.forEach(e=>e.target.classList.toggle('seen',e.isIntersecting)));$$('.card').forEach(c=>seen.observe(c));
$('form').onsubmit=e=>{if(location.protocol==='file:'){e.preventDefault();$('#note').textContent=EN?'This is a local preview. The form works after upload.':'هذه معاينة محلية. الإرسال يعمل بعد رفع الموقع.'}};
$('[data-year]').textContent=new Date().getFullYear();
if(location.hash.length>1){const h=document.getElementById(decodeURIComponent(location.hash.slice(1)));if(h){history.scrollRestoration='manual';addEventListener('load',()=>setTimeout(()=>jump(h),60))}}

/* انكسار الحافة مثل العدسة: يعمل في كروم وتطبيق كلود، وغيرها يبقى على الزجاج الضبابي */
if((navigator.userAgentData?.brands||[]).some(b=>/Chromium/.test(b.brand))){
const NS='http://www.w3.org/2000/svg',defs=document.createElementNS(NS,'svg');defs.setAttribute('width',0);defs.setAttribute('height',0);defs.style.position='absolute';defs.setAttribute('aria-hidden','true');document.body.append(defs);
const lens=(el,i)=>{const w=el.offsetWidth,h=el.offsetHeight;if(!w||el.dataset.sz===w+'x'+h)return;el.dataset.sz=w+'x'+h;
const r=Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius),h/2,w/2),bz=Math.min(34,h/2.2),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),im=x.createImageData(w,h),D=im.data;
for(let y=0;y<h;y++)for(let X=0;X<w;X++){const px=X-w/2+.5,py=y-h/2+.5,qx=Math.abs(px)-(w/2-r),qy=Math.abs(py)-(h/2-r),ax=Math.max(qx,0),ay=Math.max(qy,0),l=Math.hypot(ax,ay),dist=r-l-Math.min(Math.max(qx,qy),0);let nx=0,ny=0;if(l>0){nx=ax/l;ny=ay/l}else if(qx>qy)nx=1;else ny=1;
const g=cl(1-dist/bz)**2.2,k=(y*w+X)*4;D[k]=128-Math.sign(px)*nx*g*127;D[k+1]=128-Math.sign(py)*ny*g*127;D[k+2]=128;D[k+3]=255}
x.putImageData(im,0,0);let fl=$('#lens'+i);if(!fl){fl=document.createElementNS(NS,'filter');fl.id='lens'+i;defs.append(fl)}
for(const[a,v]of[['x',0],['y',0],['width',w],['height',h],['filterUnits','userSpaceOnUse'],['primitiveUnits','userSpaceOnUse'],['color-interpolation-filters','sRGB']])fl.setAttribute(a,v);
fl.innerHTML=`<feGaussianBlur in="SourceGraphic" stdDeviation="${el.tagName==='NAV'?7:4}" result="b"/><feImage href="${c.toDataURL()}" x="0" y="0" width="${w}" height="${h}" result="m"/><feDisplacementMap in="b" in2="m" scale="90" xChannelSelector="R" yChannelSelector="G"/>`;
el.style.backdropFilter=`url(#lens${i}) saturate(${el.tagName==='NAV'?160:115}%)`};
const all=$$('.lens'),run=()=>all.forEach(lens);let q;run();document.fonts.ready.then(run);addEventListener('resize',()=>{clearTimeout(q);q=setTimeout(run,200)})}
}