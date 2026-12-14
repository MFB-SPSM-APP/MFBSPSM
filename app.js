{document.querySelectorAll('img').forEach(i=>{if(i.complete&&!i.naturalWidth)i.style.display='none'});
const I={
book:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z M4 19V5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
user:'<circle cx="12" cy="8" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
app:'<rect x="4" y="4" width="7" height="7" rx="2" fill="currentColor"/><rect x="13" y="4" width="7" height="7" rx="2" fill="currentColor" opacity=".6"/><rect x="4" y="13" width="7" height="7" rx="2" fill="currentColor" opacity=".6"/><rect x="13" y="13" width="7" height="7" rx="2" fill="currentColor"/>',
shirt:'<path d="M8 3 3 6l2 5 2-1v11h10V10l2 1 2-5-5-3c-.5 2-2 3-4 3s-3.5-1-4-3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
timer:'<circle cx="12" cy="13" r="8" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 9v4l3 2M9 2h6" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
calc:'<rect x="5" y="2" width="14" height="20" rx="3" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 6h8M8 11h2M14 11h2M8 15h2M14 15h2M8 19h2M14 19h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
ai:'<path d="M12 2l2.2 6.3L20 10l-5.8 1.8L12 18l-2.2-6.2L4 10l5.8-1.7z" fill="currentColor"/><circle cx="19" cy="19" r="2" fill="currentColor"/>',
school:'<path d="M2 9l10-5 10 5-10 5z M6 11v5c3 2.5 9 2.5 12 0v-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
folder:'<path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="2"/>',
doc:'<path d="M6 2h8l5 5v15H6z M14 2v5h5M9 13h7M9 17h7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
news:'<rect x="3" y="4" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M7 8h10M7 12h6M7 16h10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
chart:'<path d="M3 20h18M6 16l4-5 3 3 5-7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
sun:'<circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
clock:'<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7v5l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
play:'<rect x="2" y="5" width="20" height="14" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M10 9l5 3-5 3z" fill="currentColor"/>',
chess:'<path d="M8 21h8M9 18h6l-1-6h2V9h-2l1-3h-6l1 3H8v3h2z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
cam:'<path d="M3 8a2 2 0 0 1 2-2h2l2-2h6l2 2h2a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="13" r="3.5" fill="none" stroke="currentColor" stroke-width="2"/>'
};
const S=[
{id:'study',p:'nex/idea.webp',t:'เรียนและระบบนักเรียน',s:'เข้าระบบ ตรวจข้อมูล และเครื่องมือช่วยเรียน',l:[
['SPSM APP','เข้าสู่ระบบนักเรียน','https://mis.e-spsm.online/student/login.php','app',1],
['สารสนเทศนักเรียน','ข้อมูลและผลการเรียน','https://espsm.e-spsm.online/student_login.php','user',1],
['แบ่งเวลาการอ่าน','Pomodoro แบบเต็มจอ','https://pomodorotimer.online/th/study-timer','timer'],
['เครื่องคิดเลข','Desmos วิทยาศาสตร์','https://www.desmos.com/scientific?lang=th','calc'],
['ChatGPT','ผู้ช่วย AI','https://chatgpt.com/','ai'],
['ไฟล์และเอกสาร','โฟลเดอร์ Google Drive','https://drive.google.com/drive/mobile/folders/1zgVWnZat93HhyysAUs87Z7znxF0_PVb7','folder']]},
{id:'school',p:'nex/guide.webp',t:'โรงเรียนของเรา',s:'ทำความรู้จักโรงเรียน กิจกรรม และระเบียบ',l:[
['แนะนำโรงเรียน','ประวัติและข้อมูลโรงเรียน','https://sites.google.com/view/mfbspsm/'+encodeURIComponent('แนะนำโรงเรยน'),'school',1],
['กิจกรรมเสริมหลักสูตร','ชุมนุมและกิจกรรม','https://sites.google.com/view/mfbspsm/'+encodeURIComponent('กจกรรมเสรมหลกสตร'),'star'],
['การแต่งกายนักเรียน','ระเบียบเครื่องแต่งกาย','https://home.e-spsm.online/','shirt'],
['เว็บไซต์โรงเรียน','home.e-spsm.online','https://home.e-spsm.online/','book'],
['ระบบสาธารณะ','oph.e-spsm.online','https://oph.e-spsm.online/public/','doc'],
['เอกสารสแกน','ไฟล์ PDF ของโรงเรียน','https://home.e-spsm.online/wp-content/uploads/2023/04/scan.pdf','doc']]},
{id:'news',p:'nex/finance.webp',t:'ข่าวสารและข้อมูลวันนี้',s:'อัปเดตโลก ตลาดหุ้น อากาศ และเวลามาตรฐาน',l:[
['ข่าวสาร','ไทยรัฐออนไลน์','https://www.thairath.co.th/news','news'],
['SET','ตลาดหลักทรัพย์ฯ','https://www.set.or.th/th/home','chart'],
['สภาพอากาศ','กรมอุตุฯ กรุงเทพฯ','https://www.tmd.go.th/weather/province/bangkok','sun'],
['เวลามาตรฐาน','สถาบันมาตรวิทยาฯ','https://www.nimt.or.th/main/?page_id=36686','clock']]},
{id:'fun',p:'nex/success.webp',t:'ผ่อนคลายหลังเรียน',s:'พักสมองแบบพอดี ๆ',l:[
['YouTube','ดูคลิปเรียนและบันเทิง','https://www.youtube.com/','play'],
['หมากรุก','Master Chess','https://poki.com/th/g/master-chess','chess'],
['กล้อง','ตู้ถ่ายรูปออนไลน์','https://www.beautyplus.com/th/photo-booth/result?type=online-camera','cam']]}
];
const main=document.getElementById('sections');
main.innerHTML=S.map(s=>`<section class="sec" id="${s.id}"><div class="wrap"><div class="sh"><div><h2>${s.t}</h2><p class="sub">${s.s}</p></div><img onerror="this.style.display='none'" src="${s.p}" alt="NEX" loading="lazy"></div><div class="grid">${s.l.map(([n,d,u,i,h])=>`<a class="tile${h?' hot':''}" href="${u}" target="_blank" rel="noopener" data-k="${(n+' '+d).toLowerCase()}"><span class="ic"><svg viewBox="0 0 24 24">${I[i]}</svg></span><span><b>${n}</b><small>${d}</small></span></a>`).join('')}</div></div></section>`).join('');

const q=document.getElementById('q'),empty=document.getElementById('empty');
q.addEventListener('input',()=>{const v=q.value.trim().toLowerCase();let any=0;
 main.querySelectorAll('.sec').forEach(sec=>{let c=0;sec.querySelectorAll('.tile').forEach(t=>{const m=!v||t.dataset.k.includes(v);t.style.display=m?'':'none';c+=m});sec.style.display=c?'':'none';any+=c});
 empty.style.display=any?'none':'block'});

const ck=document.getElementById('clock'),dt=document.getElementById('date'),gr=document.getElementById('greet');
function tick(){const n=new Date();
 ck.textContent=n.toLocaleTimeString('th-TH',{hour:'2-digit',minute:'2-digit',second:'2-digit',timeZone:'Asia/Bangkok'});
 dt.textContent=n.toLocaleDateString('th-TH',{weekday:'long',day:'numeric',month:'long',year:'numeric',timeZone:'Asia/Bangkok'});
 const h=+n.toLocaleString('en-US',{hour:'numeric',hour12:false,timeZone:'Asia/Bangkok'});
 gr.textContent=(h<12?'อรุณสวัสดิ์':h<17?'สวัสดีตอนบ่าย':'สวัสดีตอนเย็น')+' นักเรียน MFB'}
tick();setInterval(tick,1000);

const M=[['อ่าน 25 นาที',25],['พักสั้น 5',5],['พักยาว 15',15],['อ่านยาว 50',50]];
const md=document.getElementById('modes'),tt=document.getElementById('tt'),arc=document.getElementById('arc'),go=document.getElementById('go'),done=document.getElementById('done');
const fz=document.getElementById('fzimg');let total=1500,left=1500,run=null,end=0,cur=0;
md.innerHTML=M.map((m,i)=>`<button data-i="${i}" class="${i?'':'on'}">${m[0]}</button>`).join('');
function draw(){const m=Math.floor(left/60),s=left%60;tt.textContent=String(m).padStart(2,'0')+':'+String(s).padStart(2,'0');arc.style.strokeDashoffset=326.7*(1-left/total)}
function stop(){clearInterval(run);run=null;go.textContent='เริ่ม'}
function set(i){stop();cur=i;total=left=M[i][1]*60;done.textContent='';fz.src='nex/learn.webp';md.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j==i));draw()}
md.addEventListener('click',e=>{const b=e.target.closest('button');if(b)set(+b.dataset.i)});
go.addEventListener('click',()=>{if(run){stop();return}
 if(left<=0)left=total;done.textContent='';end=Date.now()+left*1000;go.textContent='หยุด';
 run=setInterval(()=>{left=Math.max(0,Math.round((end-Date.now())/1000));draw();if(!left){stop();fz.src='nex/success.webp';done.textContent=M[cur][1]>=25?'ครบแล้ว เก่งมาก พักสักหน่อยนะ':'หมดเวลาพัก กลับมาลุยต่อ'}},250)});
document.getElementById('rs').addEventListener('click',()=>set(cur));
draw();

const C=[['กรุงเทพฯ',13.7563,100.5018],['สมุทรปราการ',13.5991,100.5998],['นนทบุรี',13.8621,100.5144],['เชียงใหม่',18.7883,98.9853],['ขอนแก่น',16.4322,102.8236],['ภูเก็ต',7.8804,98.3923]];
const W=c=>c==0?['ท้องฟ้าแจ่มใส','sun']:c<=2?['มีเมฆบางส่วน','pc']:c==3?['เมฆมาก','cl']:c<=48?['มีหมอก','fog']:c<=57?['ฝนปรอย','rain']:c<=67?['ฝนตก','rain']:c<=77?['หิมะ','cl']:c<=82?['ฝนตกเป็นช่วง','rain']:['พายุฝนฟ้าคะนอง','storm'];
const IC={sun:'<circle cx="32" cy="32" r="12" fill="#f2c14e"/><g stroke="#f2c14e" stroke-width="4" stroke-linecap="round"><path d="M32 6v7M32 51v7M6 32h7M51 32h7M13.6 13.6l5 5M45.4 45.4l5 5M13.6 50.4l5-5M45.4 18.6l5-5"/></g>',
cl:'<path d="M18 48a11 11 0 0 1 1-22 15 15 0 0 1 28 4 9 9 0 0 1-1 18z" fill="#cfe0ff"/>',
pc:'<circle cx="24" cy="22" r="10" fill="#f2c14e"/><path d="M20 50a10 10 0 0 1 1-20 14 14 0 0 1 26 4 8 8 0 0 1-1 16z" fill="#e6efff"/>',
fog:'<path d="M18 36a11 11 0 0 1 1-22 15 15 0 0 1 28 4 9 9 0 0 1-1 18z" fill="#b8c8e8"/><g stroke="#b8c8e8" stroke-width="4" stroke-linecap="round"><path d="M12 46h40M18 54h28"/></g>',
rain:'<path d="M18 40a11 11 0 0 1 1-22 15 15 0 0 1 28 4 9 9 0 0 1-1 18z" fill="#cfe0ff"/><g stroke="#60a5fa" stroke-width="4" stroke-linecap="round"><path d="M22 46l-3 8M34 46l-3 8M46 46l-3 8"/></g>',
storm:'<path d="M18 38a11 11 0 0 1 1-22 15 15 0 0 1 28 4 9 9 0 0 1-1 18z" fill="#9fb3e6"/><path d="M34 40l-8 12h7l-4 10 12-15h-7l5-7z" fill="#f2c14e"/>'};
const sv
