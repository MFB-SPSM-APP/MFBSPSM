{const $=id=>document.getElementById(id);
const C=[['กรุงเทพฯ',13.7563,100.5018],['สมุทรปราการ',13.5991,100.5998],['นนทบุรี',13.8621,100.5144],['เชียงใหม่',18.7883,98.9853],['ขอนแก่น',16.4322,102.8236],['ภูเก็ต',7.8804,98.3923]];
const W=c=>c==0?['ท้องฟ้าแจ่มใส','sun']:c<=2?['มีเมฆบางส่วน','pc']:c==3?['เมฆมาก','cl']:c<=48?['มีหมอก','fog']:c<=57?['ฝนปรอย','rain']:c<=67?['ฝนตก','rain']:c<=77?['หิมะ','cl']:c<=82?['ฝนตกเป็นช่วง','rain']:['พายุฝนฟ้าคะนอง','storm'];
const IC={sun:'<circle cx="32" cy="32" r="12" fill="#f2c14e"/><g stroke="#f2c14e" stroke-width="4" stroke-linecap="round"><path d="M32 6v7M32 51v7M6 32h7M51 32h7M13.6 13.6l5 5M45.4 45.4l5 5M13.6 50.4l5-5M45.4 18.6l5-5"/></g>',
cl:'<path d="M18 48a11 11 0 0 1 1-22 15 15 0 0 1 28 4 9 9 0 0 1-1 18z" fill="#cfe0ff"/>',
pc:'<circle cx="24" cy="22" r="10" fill="#f2c14e"/><path d="M20 50a10 10 0 0 1 1-20 14 14 0 0 1 26 4 8 8 0 0 1-1 16z" fill="#e6efff"/>',
fog:'<path d="M18 36a11 11 0 0 1 1-22 15 15 0 0 1 28 4 9 9 0 0 1-1 18z" fill="#b8c8e8"/><g stroke="#b8c8e8" stroke-width="4" stroke-linecap="round"><path d="M12 46h40M18 54h28"/></g>',
rain:'<path d="M18 40a11 11 0 0 1 1-22 15 15 0 0 1 28 4 9 9 0 0 1-1 18z" fill="#cfe0ff"/><g stroke="#60a5fa" stroke-width="4" stroke-linecap="round"><path d="M22 46l-3 8M34 46l-3 8M46 46l-3 8"/></g>',
storm:'<path d="M18 38a11 11 0 0 1 1-22 15 15 0 0 1 28 4 9 9 0 0 1-1 18z" fill="#9fb3e6"/><path d="M34 40l-8 12h7l-4 10 12-15h-7l5-7z" fill="#f2c14e"/>'};
const svg=k=>`<svg viewBox="0 0 64 64">${IC[k]}</svg>`;
const ci=document.getElementById('cities');let wc=0;
try{wc=+localStorage.getItem('wxc')||0}catch(e){}
ci.innerHTML=C.map((c,i)=>`<button data-i="${i}">${c[0]}</button>`).join('');
function days(T,K,MN,MX,P){const lo2=Math.min(...MN),hi=Math.max(...MX);
 $('wxd').innerHTML=T.map((dt,j)=>{const [tx,kk]=W(K[j]),a=MN[j],b=MX[j],L=(a-lo2)/(hi-lo2||1)*100,R=(b-lo2)/(hi-lo2||1)*100;
   const nm=j?new Date(dt+'T12:00:00+07:00').toLocaleDateString('th-TH',{weekday:'short',day:'numeric',timeZone:'Asia/Bangkok'}):'วันนี้';
   return `<div class="day" title="${tx}"><b>${nm}</b>${svg(kk)}<div><div class="bar"><i style="left:${L}%;width:${Math.max(R-L,4)}%"></i></div><small style="color:var(--mute)">${Math.round(a)}° – ${Math.round(b)}°</small></div><span class="rain">ฝน ${P[j]??0}%</span></div>`}).join('')}
async function wx(i){wc=i;try{localStorage.setItem('wxc',i)}catch(e){}
 ci.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j==i));
 const [n,la,lo]=C[i];$('wxc').textContent='กำลังโหลด…';
 try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${la}&longitude=${lo}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FBangkok&forecast_days=5`);
  if(!r.ok)throw 0;const d=await r.json(),c=d.current,[t,k]=W(c.weather_code);
  $('wxi').innerHTML=svg(k);$('wxt').textContent=Math.round(c.temperature_2m)+'°';$('wxc').textContent=t+' · '+n;
  $('wxf').textContent=Math.round(c.apparent_temperature)+'°';$('wxh').textContent=c.relative_humidity_2m+'%';$('wxw').textContent=Math.round(c.wind_speed_10m)+' กม./ชม.';
  $('wxu').textContent='อัปเดต '+new Date().toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit',timeZone:'Asia/Bangkok'})+' น. · ข้อมูลจาก Open-Meteo';
  $('l1').textContent='รู้สึกเหมือน';$('l2').textContent='ความชื้น';$('l3').textContent='ลม';
  const D=d.daily;days(D.time,D.weather_code,D.temperature_2m_min,D.temperature_2m_max,D.precipitation_probability_max);
  $('wxchip').innerHTML=svg(k)+'<span><b>'+Math.round(c.temperature_2m)+'°</b><small>'+t+' · '+n+'</small></span>';
  $('wxon').style.display='';$('wxoff').style.display='none';
 }catch(e){if(i==0&&snap()){$('wxon').style.display='';$('wxoff').style.display='none';return}$('wxon').style.display='none';$('wxoff').style.display='block';$('wxchip').innerHTML=''}}
const SNAP={at:'2026-12-14T12:03:00+07:00',t:34.3,c:3,d:[['2026-12-14',53,26.3,35,30,26],['2026-12-15',2,25.6,34,15,21],['2026-12-16',0,25.7,34.2,0,23],['2026-12-17',2,25.8,34,15,18],['2026-12-18',2,25.5,34,5,19],['2026-12-19',2,25.6,34.2,15,16],['2026-12-20',2,23,33,15,27],['2026-12-21',2,20.9,30.5,0,29]]};
function snap(){const today=new Date().toLocaleDateString('en-CA',{timeZone:'Asia/Bangkok'}),dd=SNAP.d.filter(x=>x[0]>=today).slice(0,5);if(!dd.length)return false;
 const same=dd[0][0]==SNAP.at.slice(0,10),[t,k]=W(same?SNAP.c:dd[0][1]),a=dd[0];
 $('wxi').innerHTML=svg(k);$('wxt').textContent=Math.round(same?SNAP.t:a[3])+'°';$('wxc').textContent=t+' · กรุงเทพฯ';
 $('l1').textContent='ต่ำสุด';$('l2').textContent='โอกาสฝน';$('l3').textContent='ลมกระโชก';
 $('wxf').textContent=Math.round(a[2])+'°';$('wxh').textContent=a[4]+'%';$('wxw').textContent=a[5]+' กม./ชม.';
 $('wxu').textContent='ข้อมูลล่าสุด ณ '+new Date(SNAP.at).toLocaleString('th-TH',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',timeZone:'Asia/Bangkok'})+' น. · บน Google Sites จะอัปเดตสดเอง';
 days(dd.map(x=>x[0]),dd.map(x=>x[1]),dd.map(x=>x[2]),dd.map(x=>x[3]),dd.map(x=>x[4]));
 $('wxchip').innerHTML=svg(k)+'<span><b>'+Math.round(same?SNAP.t:a[3])+'°</b><small>'+t+' · กรุงเทพฯ</small></span>';return true}
ci.addEventListener('click',e=>{const b=e.target.closest('button');if(b)wx(+b.dataset.i)});

const CS=[['คณิตศาสตร์สำหรับการเงิน','Mathematics for Finance'],['เทคโนโลยีทางคณิตศาสตร์','Mathematical Technology'],['คณิตศาสตร์เศรษฐศาสตร์','Mathematics for Economics'],['คณิตศาสตร์การบัญชีเบื้องต้น','Basic Accounting Mathematics'],['สถิติสำหรับการเงิน','Statistics for Finance'],['คณิตศาสตร์เพื่อการประยุกต์','Applied Mathematics'],['SAT Math & SAT Verbal','SAT Preparation'],['Foundation for IELTS','English Foundation']];
$('courses').innerHTML=CS.map((c,i)=>`<div class="c1"><i>${i+1}</i><span><b>${c[0]}</b><small>${c[1]}</small></span></div>`).join('');
wx(wc);setInterval(()=>wx(wc),15*60*1000);
}
