/* MRI 對照「基礎概念」分頁（V25）。結構比照頭部 CT 的 basics.js。
   頁面呼叫 BASICS.init({demo:key=>void, has:key=>bool, show:id=>void})。
   內容字串裡不可有反引號與錢號大括號。出處：<span class="src">…</span>；頁內跳節：<button class="jump" data-to="節號">；
   片上看：<button class="demo" data-d="key">；跳到「顯示」分頁某區：<button class="tolink" data-show="元素 id">。
   每條出處的核對紀錄在 notes/基礎概念/。 */
(function(){
"use strict";
const CSS=[
'#tp-basic{font-size:13.5px;line-height:1.6}',
'.bnav{display:grid;grid-template-columns:repeat(11,1fr);gap:3px;margin:0 0 8px}',
'.bnav button{min-width:0;padding:0;height:28px;border:1px solid var(--line);background:rgba(255,255,255,.04);border-radius:7px;cursor:pointer;color:var(--fg);font:inherit;font-size:12.5px;font-variant-numeric:tabular-nums}',
'.bnav button[aria-current="true"]{background:var(--accent);color:var(--ink);border-color:var(--accent);font-weight:600}',
'.bsec h3{margin:2px 0 8px;font-size:15px}',
'.bsec p{margin:0 0 8px}',
'.bsec ul,.bsec ol{margin:0 0 8px;padding-left:18px}',
'.bsec li{margin:0 0 4px}',
'.bsec .src{color:var(--muted);font-size:11.5px;margin-left:3px}',
'.bsec .src::before{content:"〔"}.bsec .src::after{content:"〕"}',
'.bsec .demo,.bsec .jump{border:1px solid var(--accent);background:none;color:var(--accent);border-radius:7px;padding:3px 9px;cursor:pointer;margin:0 4px 6px 0;font:inherit;font-size:12.5px}',
'.bsec .demo.on{background:var(--accent);color:var(--ink)}',
'.bsec .jump{border-color:var(--line);color:var(--fg)}',
'.bsec .demos{margin:2px 0 8px}',
'.bsec .tw{overflow-x:auto;margin:0 0 8px}',
'.bsec table{width:100%;border-collapse:collapse;font-size:12.5px}',
'.bsec th,.bsec td{border-bottom:1px solid var(--line);padding:4px;text-align:left;vertical-align:top}',
'.bsec th{color:var(--muted);font-weight:500;white-space:nowrap}',
'.bsec .note{color:var(--muted);font-size:12.5px}',
'.bfig{margin:4px 0 10px}',
'.bfig svg{width:100%;max-width:440px;height:auto;display:block}',
'.bfig figcaption{color:var(--muted);font-size:12px;margin-top:3px}',
'.bfig .ln{stroke:var(--fg);fill:none;stroke-width:1.2}',
'.bfig .ln2{stroke:var(--muted);fill:none;stroke-width:1;stroke-dasharray:3 3}',
'.bfig .ac{stroke:var(--accent);fill:none;stroke-width:2}',
'.bfig .acf{fill:var(--accent)}',
'.bfig .tx{fill:var(--fg);font-size:11px}',
'.bfig .tm{fill:var(--muted);font-size:10.5px}',
'.bfig .ta{fill:var(--accent);font-size:11px;font-weight:600}',
'.tolink{border:none;background:none;color:var(--accent);padding:0;cursor:pointer;font:inherit;font-size:12.5px;text-decoration:underline}',
'.bstep{display:flex;gap:8px;margin-top:10px}',
'.bstep button{flex:1;border:1px solid var(--line);background:var(--panel);border-radius:8px;padding:6px;cursor:pointer;color:var(--fg);font:inherit}',
'.bstep button.pri{background:var(--accent);color:var(--ink);border-color:var(--accent);font-weight:600}',
'.bstep button:disabled{opacity:.45;cursor:default}'
].join('\n');
let cfg=null,cur=0,box=null;
function init(c){
  cfg=c;box=document.getElementById('tp-basic');
  const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);
  try{const v=+localStorage.getItem('mri.bsec');if(v>=0&&v<SECS.length)cur=v;}catch(e){}
  render();
}
function render(){
  const s=SECS[cur];
  box.innerHTML='<div class="bnav" role="group" aria-label="基礎概念各節">'+SECS.map((x,i)=>'<button type="button" data-i="'+i+'" title="'+x.t+'" aria-label="第 '+(i+1)+' 節：'+x.t+'" aria-current="'+(i===cur)+'">'+(i+1)+'</button>').join('')+'</div>'+
    '<div class="bsec"><h3>'+(cur+1)+'. '+s.t+'</h3>'+s.html.join('')+'</div>'+
    '<div class="bstep"><button type="button" data-n="-1"'+(cur===0?' disabled':'')+'>上一節</button><button type="button" class="pri" data-n="1"'+(cur===SECS.length-1?' disabled':'')+'>下一節</button></div>';
  box.querySelectorAll('.demo').forEach(b=>{
    if(!cfg.has(b.dataset.d)){b.remove();return;}
    b.type='button';
    b.onclick=()=>{box.querySelectorAll('.demo.on').forEach(x=>x.classList.remove('on'));b.classList.add('on');cfg.demo(b.dataset.d);};
  });
  box.querySelectorAll('.demos').forEach(d=>{if(!d.querySelector('.demo,.jump,.tolink'))d.remove();});
  box.querySelectorAll('.bnav button').forEach(b=>b.onclick=()=>go(+b.dataset.i));
  box.querySelectorAll('.bstep button').forEach(b=>b.onclick=()=>go(cur+ +b.dataset.n));
  box.querySelectorAll('.jump').forEach(b=>{b.type='button';b.onclick=()=>go(+b.dataset.to-1);});
  box.querySelectorAll('.tolink').forEach(b=>{b.type='button';b.onclick=()=>cfg.show(b.dataset.show);});
}
function go(i){
  if(i<0||i>=SECS.length)return;cur=i;render();
  try{localStorage.setItem('mri.bsec',String(i));}catch(e){}
  const sc=box.closest('.body')||box.parentElement;if(sc)sc.scrollTop=0;
  const r=box.getBoundingClientRect();if(r.top<0)box.scrollIntoView({block:'start'});
}
function open(n){const t=document.querySelector('.tabs button[data-t="basic"]');if(t)t.click();go(n-1);}

const S_=t=>'<span class="src">'+t+'</span>';
const J=(n,t)=>'<button class="jump" data-to="'+n+'">'+t+'</button>';
const D=(k,t)=>'<button class="demo" data-d="'+k+'">▶ '+t+'</button>';
const T=(head,rows)=>'<div class="tw"><table><tr>'+head.map(h=>'<th>'+h+'</th>').join('')+'</tr>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</table></div>';

/* ---------- 示意圖（自己畫的卡通腦，不是真實影像） ---------- */
// 一格軸切卡通：外圈灰質、內部白質、蝴蝶形側腦室、腦溝；g＝[CSF, 灰質, 白質]灰階；ed＝水腫灰階（null 不畫）
function brain(x,lab,g,ed){
  const c=v=>'rgb('+v+','+v+','+v+')';
  let s='<g transform="translate('+x+',0)">';
  s+='<rect x="0" y="0" width="130" height="150" rx="6" fill="#000"/>';
  s+='<ellipse cx="65" cy="72" rx="52" ry="62" fill="'+c(g[0])+'"/>';          // 腦外 CSF
  s+='<ellipse cx="65" cy="72" rx="48" ry="58" fill="'+c(g[1])+'"/>';          // 皮質
  s+='<ellipse cx="65" cy="72" rx="38" ry="47" fill="'+c(g[2])+'"/>';          // 白質
  s+='<path d="M65 14 V130" stroke="'+c(g[0])+'" stroke-width="3"/>';           // 大腦縱裂
  ['M20 50 l12 6','M110 50 l-12 6','M18 92 l13 -3','M112 92 l-13 -3','M36 122 l8 -9','M94 122 l-8 -9'].forEach(d=>{s+='<path d="'+d+'" stroke="'+c(g[0])+'" stroke-width="2.5"/>';});
  s+='<path d="M63 52 C52 50 45 60 47 74 C49 86 56 94 60 92 C62 84 62 70 63 60 Z" fill="'+c(g[0])+'"/>';
  s+='<path d="M67 52 C78 50 85 60 83 74 C81 86 74 94 70 92 C68 84 68 70 67 60 Z" fill="'+c(g[0])+'"/>';
  if(ed!=null)s+='<ellipse cx="96" cy="66" rx="10" ry="13" fill="'+c(ed)+'"/>';
  s+='<text class="ta" x="6" y="146">'+lab+'</text></g>';
  return s;
}
const FIG_W='<figure class="bfig"><svg viewBox="0 0 410 152" role="img" aria-label="T1、T2、FLAIR 的 CSF、灰質、白質與水腫亮暗示意">'+
  brain(0,'T1WI',[25,120,175],70)+brain(140,'T2WI',[240,140,90],225)+brain(280,'FLAIR',[20,150,105],230)+
  '</svg><figcaption>自畫示意：右上小圓是水腫。CSF 在 T1、FLAIR 黑，在 T2 白；水腫在 T2、FLAIR 都亮。</figcaption></figure>';

// 軸切方位：從病人腳往頭看
const FIG_O='<figure class="bfig"><svg viewBox="0 0 410 170" role="img" aria-label="軸切影像的左右：影像左邊是病人右邊">'+
  '<rect x="0" y="0" width="190" height="170" rx="6" fill="none" class="bd" stroke="var(--line)"/>'+
  '<ellipse cx="95" cy="88" rx="58" ry="68" class="ln"/><path d="M95 20 V156" class="ln2"/>'+
  '<path d="M88 22 L95 8 L102 22" class="ln"/>'+
  '<text class="ta" x="10" y="92">R</text><text class="ta" x="172" y="92">L</text>'+
  '<text class="tm" x="88" y="168">P（後）</text><text class="tm" x="104" y="16">A（前）</text>'+
  '<text class="tx" x="36" y="92">病人右</text><text class="tx" x="118" y="92">病人左</text>'+
  '<g transform="translate(210,0)"><text class="tx" x="0" y="30">軸切：像從病人腳底往頭看</text>'+
  '<text class="tx" x="0" y="52">冠切：像面對面站在病人前方</text>'+
  '<text class="tx" x="0" y="74">→ 兩者影像左邊＝病人右邊</text>'+
  '<text class="tx" x="0" y="104">矢切：前方（臉）在影像左邊</text>'+
  '<text class="tm" x="0" y="134">本頁四邊字 A／P／R／L；</text><text class="tm" x="0" y="150">右下 MNI 座標 x 負＝病人左</text></g>'+
  '</svg><figcaption>自畫示意。</figcaption></figure>';

// 軸切基準線：CT 與 MRI 傾斜角度不同（頭部側面，前方在左）
const FIG_AXL='<figure class="bfig"><svg viewBox="0 0 410 196" role="img" aria-label="頭部側面：MRI 軸切沿胼胝體膝部與壓部下緣的連線，CT 軸切沿眼眶耳道線，CT 的線前高後低比較斜">'+
  '<path d="M120 106 C108 60 150 12 215 12 C285 12 326 58 322 104 C320 132 300 152 268 160 L262 184 L178 184 L172 172 L134 172 C124 170 120 162 122 154 L118 146 L122 140 L108 134 C106 130 114 122 120 106 Z" class="ln"/>'+
  '<circle cx="142" cy="112" r="11" class="ln"/><circle cx="234" cy="128" r="4" class="ln"/>'+
  '<path d="M174 86 C160 84 160 66 182 60 C206 53 240 55 258 66 C270 74 268 88 256 88" fill="none" stroke="var(--fg)" stroke-width="5" stroke-linecap="round"/>'+
  '<path d="M92 104.3 L334 146.4" fill="none" stroke="var(--fg)" stroke-width="2" stroke-dasharray="7 4"/>'+
  '<path d="M92 90.5 L334 93.5" fill="none" stroke="#ffd166" stroke-width="2.2"/>'+
  '<text class="tx" x="338" y="97" style="fill:#ffd166;font-weight:600">MRI 軸切</text><text class="tx" x="338" y="150">CT 軸切</text>'+
  '<text class="tm" x="150" y="54">膝部</text><text class="tm" x="262" y="54">壓部</text>'+
  '<text class="tm" x="130" y="137">眼眶</text><text class="tm" x="222" y="145">外耳道</text>'+
  '<text class="tm" x="78" y="16">前</text><text class="tm" x="330" y="16">後</text>'+
  '</svg><figcaption>自畫示意。實線＝MRI 軸切基準線，虛線＝CT 軸切基準線。</figcaption></figure>';

// DTI：左＝水分子擴散（CSF 各方向一樣、白質沿纖維）；右＝彩色 FA 方向配色（軸切）
const FIG_DTI='<figure class="bfig"><svg viewBox="0 0 410 176" role="img" aria-label="左：CSF 裡水往各方向擴散一樣，FA 接近 0；白質裡水沿纖維擴散，FA 高。右：彩色 FA 在軸切上，紅＝左右，綠＝前後，藍＝上下（穿過切面）">'+
  '<circle cx="46" cy="58" r="26" class="ln"/><text class="tx" x="20" y="104">CSF</text><text class="tm" x="12" y="120">各方向一樣</text><text class="tm" x="12" y="136">FA ≈ 0</text>'+
  '<path d="M96 40 H216 M96 50 H216 M96 66 H216 M96 76 H216" class="ln2"/>'+
  '<ellipse cx="156" cy="58" rx="54" ry="10" class="ln" style="stroke-width:1.8"/>'+
  '<text class="tx" x="104" y="104">白質（纖維平行）</text><text class="tm" x="104" y="120">沿纖維走比橫越容易</text><text class="tm" x="104" y="136">FA 高（接近 1）</text>'+
  '<g transform="translate(250,0)"><rect x="0" y="10" width="150" height="128" rx="6" fill="none" stroke="var(--line)"/>'+
  '<path d="M26 74 H124" stroke="#ff5050" stroke-width="3" fill="none"/><path d="M26 74 l8 -5 v10z M124 74 l-8 -5 v10z" fill="#ff5050"/>'+
  '<path d="M75 26 V122" stroke="#3ccf3c" stroke-width="3" fill="none"/><path d="M75 26 l-5 8 h10z M75 122 l-5 -8 h10z" fill="#3ccf3c"/>'+
  '<circle cx="104" cy="104" r="9" fill="none" stroke="#5a8cff" stroke-width="2.4"/><circle cx="104" cy="104" r="2.6" fill="#5a8cff"/>'+
  '<text class="tx" x="10" y="64" style="fill:#ff6a6a">左右</text><text class="tx" x="80" y="38" style="fill:#4ee04e">前後</text><text class="tx" x="88" y="132" style="fill:#7aa4ff">上下</text>'+
  '<text class="tm" x="0" y="158">軸切：上下＝穿過切面的方向</text></g>'+
  '</svg><figcaption>自畫示意。橢圓＝水分子擴散的範圍。</figcaption></figure>';

/* ---------- 11 節 ---------- */
const SECS=[
{t:'T1／T2 加權',html:[
'<p>MRI 的亮暗是<b>訊號強弱</b>，不是密度；描述用高訊號（hyperintense）、低訊號（hypointense）、等訊號。'+S_('蔣宜璋 1021-3 p27')+'</p>',
'<p>最快的認法是看 <b>CSF</b>（腦室、腦溝）：T1WI 水是低訊號（黑），T2WI 水是高訊號（白）。FLAIR 是 T2WI 再把水的訊號壓掉：CSF 變黑，但水腫仍是高訊號。'+S_('蔣宜璋 1021-3 p5')+'</p>',
FIG_W,
'<p>T1WI 白質比灰質亮，T2WI 灰質比白質亮；脂肪在 T1WI 是高訊號。'+S_('Grainger &amp; Allison 53 章 Fig 53.32')+'</p>',
'<p>spin echo 依 TR、TE 的組合，得到 T1、T2 或質子密度（PD）加權。'+S_('Grainger &amp; Allison 53 章')+'</p>',
'<div class="demos">'+D('t1','本頁的 T1（腦室黑、白質比灰質亮）')+D('q4','同一層 T1、T2、FLAIR、SWI 並排')+J(2,'各序列一覽 →')+'</div>',
'<p class="note">本頁影像：T1、T2、PD 是 ICBM152 平均腦；FLAIR、SWI 是 MNI CTRL17（17 位健康人平均，39–84 歲，仿射對齊到 ICBM152）；另有 TOF MRA。都是正常平均影像，沒有病灶；SWI 平均後看不出單條靜脈。DWI、ADC 是另一位真實急性梗塞病人（ISLES 2022 公開資料，仿射大致對齊，不是同一人）。</p>'
]},
{t:'序列一覽',html:[
'<p>常規腦部 MRI 的組合：定位片 → T2WI、FLAIR、T1WI → DWI（附 EADC、ADC）→ MRA → 打顯影劑的 T1WI。'+S_('蔣宜璋 1021-3 p8')+'</p>',
T(['序列','怎麼認','主要看什麼'],[
 ['T1WI','CSF 黑','解剖；打顯影劑後看強化'+S_('蔣宜璋 1021-3 p5、p6')],
 ['T2WI','CSF 白','水腫與多數病灶'+S_('蔣宜璋 1021-3 p5')],
 ['FLAIR','T2 加抑水：CSF 黑、水腫白','水腫'+S_('蔣宜璋 1021-3 p5')],
 ['STIR','T2 加抑脂：水、水腫白','去掉脂肪的亮，留下水腫'+S_('蔣宜璋 1021-3 p5')],
 ['DWI／ADC','DWI 由 EPI T2WI 算出，另出 ADC map','擴散受限（急性梗塞、膿瘍）'+S_('蔣宜璋 1021-3 p32')+' '+J(6,'第 6 節')],
 ['T2*／SWI','對含鐵血黃素敏感：出血是低訊號，範圍看起來放大（blooming）','出血、微出血（&lt;5 mm，CT 看不到）'+S_('Neuroradiology Requisites ch3、ch4；林威辰 1102-6 p21')+''],
 ['T1＋C','Gd 顯影後的 T1WI','BBB 破壞處強化'+S_('蔣宜璋 1021-3 p6、p25')+' '+J(4,'第 4 節')],
 ['MRA','TOF：不打顯影劑，靠流動血液在 GRE 上的亮訊號'+S_('Neuroradiology Requisites ch3')+'','動脈；另有 MR venography 看靜脈'+S_('謝賜吉 1030-1')+' '+J(10,'第 10 節')]
]),
'<p>另有 T1WI＋FS、T2WI＋FS（抑脂）。'+S_('蔣宜璋 1021-3 p5')+'</p>',
'<div class="demos">'+D('t1','T1')+D('mra','TOF MRA（和 T1 並排）')+'</div>'
]},
{t:'組織訊號對照',html:[
'<p>高、低都是和腦實質比；CT 是密度（高＝白），MRI 是訊號。先記水（CSF）和水腫，其他照表查。</p>',
T(['組織','CT','T1','T2','FLAIR','ADC'],[
 ['CSF','低（水約 0 HU）','低','高','低','高'],
 ['水腫','低','—','高','高','血管源性：高'],
 ['急性梗塞（數小時）','早期常看不出','—','12–24 小時後才高','高（急性到亞急性）','低（DWI 先亮）'],
 ['白質（和灰質比）','較暗','較亮','較暗','—','—'],
 ['脂肪','很低（負值）','高','低（FSE 可能亮）','—','—'],
 ['鈣化','高','低','低','—','—'],
 ['快速流動的血','—','低（flow void）','低（flow void）','—','—'],
 ['亞急性出血（metHb）','—','高','依時期 '+J(8,'第 8 節'),'—','—'],
 ['Gd 強化處','—','高（T1＋C）','—','—','—']
]),
'<p>CT 和常見 MR 序列並排（謝賜吉 1030-1 p55）：CT 與 T1 腦室黑、T2 腦室白、FLAIR 把會流動的水壓掉所以腦室黑、水腫照樣亮；ADC 由 DWI 計算，腦室白。急性梗塞 T2 還看不出時 DWI 就已經亮。'+S_('謝賜吉 1030-1 p55')+' '+J(6,'第 6 節')+'</p>',
'<p class="note">出處：CSF、水腫 蔣宜璋 1021-3 p5；鈣化 蔣宜璋 1021-4；亞急性出血 蔣宜璋 1021-3 p39；Gd 強化 蔣宜璋 1021-3 p6；白質、脂肪 Grainger &amp; Allison 53 章 Fig 53.32；流動的血 Neuroradiology Requisites ch3。CT 欄：水 0 HU、脂肪負值 蔣宜璋 1021-3 p3；水腫 林威辰 1102-6（M111 共筆 p19）；梗塞要數小時到一天以上才變黑 林威辰 1102-6 p32；白質比灰質暗、ADC 腦室白 謝賜吉 1030-1 p55 影像。急性梗塞列：T2、FLAIR、ADC 林威辰 1102-6 p39；DWI 先亮 謝賜吉 1030-1 p55（M111 共筆）。血管源性水腫 ADC 高 Mullins et al. AJNR 2004;25:1666。</p>',
'<div class="demos">'+D('t1','看 T1 的 CSF、白質、灰質')+'</div>'
]},
{t:'顯影劑與強化',html:[
'<ul>',
'<li>CT 顯影劑含碘，MRI 顯影劑含 <b>gadolinium（Gd）</b>。'+S_('蔣宜璋 1021-3 p20、p25')+'</li>',
'<li>Gd 縮短 T1、T2 relaxation time，對 T1 的效果較好，所以強化都看 T1WI；看軟組織腫瘤要加抑脂（FS）。'+S_('蔣宜璋 1021-3 p6')+'</li>',
'<li>會強化的是 <b>BBB 破壞</b>的病灶，或<b>本來就沒有 BBB</b> 的構造。'+S_('蔣宜璋 1021-3 p25')+'</li>',
'<li>本來就沒有 BBB、正常會強化的構造：脈絡叢、松果體、垂體與漏斗柄、正中隆起。'+S_('Neuroradiology Requisites ch1')+'</li>',
'<li>腎功能差（GFR &lt;30 mL/min）打 Gd 有 NSF（nephrogenic systemic fibrosis）風險。'+S_('Neuroradiology Requisites ch3')+'</li>',
'<li>環狀強化（ring enhancement）：膿瘍中心 DWI 常是高訊號，腫瘤壞死區 DWI 是低訊號。'+S_('蔣宜璋 1021-3 p34')+' '+J(6,'第 6 節')+'</li>',
'</ul>',
'<p class="note">本頁沒有打顯影劑的影像。</p>'
]},
{t:'方位與切面',html:[
'<p>本頁軸切、冠切都是<b>影像左邊＝病人右邊</b>，四邊有 A／P／R／L 字可核對；矢切是前方（臉）在影像左邊。</p>',
FIG_O,
'<p>三個方向：軸切（axial）、冠切（coronal）、矢切（sagittal）。本頁可單看一個方向，或三平面同時看，翻層會同步。</p>',
'<div class="demos">'+D('ax','軸切＋方位字')+D('co','冠切')+D('sa','矢切（正中）')+D('tri','三平面')+'</div>',
'<p>軸切的傾斜角度 CT 和 MRI 不同：<b>MRI</b> 沿胼胝體膝部下緣到壓部下緣的連線，<b>CT</b> 沿眼眶耳道線（OM line），兩條線角度略不同。'+S_('謝賜吉 1030-1 p37')+'</p>',
FIG_AXL,
'<div class="demos">'+D('ccl','矢切看 MRI 軸切基準線')+'</div>',
'<p class="note">本頁 T1 是 ICBM152 平均腦（MNI 空間），四邊方位字可用 I 鍵切換；斜切與預設角度在切面工具列。</p>'
]},
{t:'DWI／ADC 與梗塞時序',html:[
'<p>DWI 由 EPI T2WI 計算出來，同時產生 EADC、ADC map。擴散受限時 DWI 是高訊號：明顯亮的是梗塞、膿瘍；輕度亮的是腫瘤、cerebritis。'+S_('蔣宜璋 1021-3 p32')+'</p>',
'<p><b>T2 shine-through</b>：DWI 高訊號但 ADC 也高（不暗），不是真的擴散受限；真受限是 DWI 高、ADC 低。梗塞約 3 小時 DWI 就是高訊號、ADC 低。'+S_('Neuroradiology Requisites ch3 Fig 3.18')+'</p>',
'<p>梗塞在各序列出現的時間：'+S_('林威辰 1102-6 p39')+'</p>',
T(['序列','梗塞的表現'],[
 ['T2WI','12–24 小時後才看得到高訊號'],
 ['FLAIR','急性到亞急性（10 天內的梗塞）高訊號'],
 ['DWI','高訊號，持續到亞急性至慢性'],
 ['ADC','低訊號，維持 5–10 天，最長 30 天']
]),
'<p>DWI 時序圖：acute → 24 h → 7 d → 30 d。'+S_('蔣宜璋 1021-3 p33；林威辰 1102-6 p38')+'</p>',
'<p>灌流（PWI）缺損比 DWI 病灶大，差的那一圈是 <b>penumbra</b>（PWI–DWI mismatch）。'+S_('林威辰 1102-6 p40–41')+'</p>',
'<p>片上看：一位左 MCA 急性梗塞病人，左 DWI、右 ADC 同一層並排，梗塞區 DWI 亮、ADC 暗。</p>',
'<div class="demos">'+D('dwi','DWI／ADC 並排（梗塞個案）')+J(10,'供應區 →')+'</div>',
'<p class="note">DWI／ADC 是真實病人（ISLES 2022，CC BY 4.0），和本頁 T1 不是同一人，只做仿射大致對齊；病灶在左 MCA 供應區是看影像判斷的。</p>'
]},
{t:'DTI 與 FA',html:[
'<p><b>DTI</b>（diffusion tensor imaging，擴散張量影像）從多個方向的擴散加權影像，算出每一點水分子擴散的方向性。白質纖維平行排列處，水沿纖維走比橫越容易，擴散有方向。'+S_('Basser &amp; Pierpaoli, J Magn Reson B 1996;111:209')+'</p>',
'<p><b>FA</b>（fractional anisotropy）介於 0–1：0＝各方向擴散一樣（如 CSF），越接近 1 越偏向單一方向。灰階 FA 圖白質亮，灰質、CSF 暗。'+S_('Basser &amp; Pierpaoli 1996')+'</p>',
FIG_DTI,
'<p><b>彩色 FA</b>：亮度＝FA，顏色＝主方向。紅＝左右（橫向），綠＝前後，藍＝上下；例如胼胝體是橫向走，所以紅色。'+S_('劉安祥 1103-34 p9；共筆 M111 p11')+'</p>',
'<p><b>纖維追蹤</b>（tractography，HDFT）沿主方向一點一點連成線，畫出整條纖維束；纖維束沒顏色、追不到，表示纖維被破壞。'+S_('劉安祥 1103-34 p9；共筆 M111 p11')+'</p>',
'<p><b>臨床用途：術前評估</b>。看腫瘤和纖維束的關係，纖維束被<b>推擠</b>（移位但仍完整）或被<b>破壞</b>，可解釋症狀、規劃從哪裡切入。老師個案：右側腫塊在尾核頭旁、緊貼內囊，MRI 看似破壞內囊後肢，病人卻沒有偏癱；DTI 顯示後肢被往前擠、變厚但完整，手術從避開內囊的方向進去。'+S_('劉安祥 1103-34 p38–39；共筆 M111 p12–13')+'</p>',
'<p><b>外傷</b>：瀰漫性軸突損傷（DAI）在 CT 不易看出，詳解寫用 DTI 評估。'+S_('BM110 期末 59，楊宜曉〈中樞神經系統外傷之影像學〉p23')+'</p>',
'<p>片上看：左彩色 FA、右 T1 疊胼胝體、皮質脊髓徑、扣帶束、上縱束（軸切 z +25）。胼胝體紅、皮質脊髓徑藍、扣帶束與上縱束綠。</p>',
'<div class="demos">'+D('dti','彩色 FA 對照纖維束')+J(6,'← DWI／ADC')+'</div>',
'<p class="note">本頁 FA 是 1065 位健康年輕人平均（HCP1065，CC BY 4.0），沒有病灶。檔內沒有張量 FA，用 GFA（generalized FA）代替，定義與外觀接近 FA，數值偏低，不能和單人 DTI 直接比。</p>'
]},
{t:'出血隨時間',html:[
'<p>血腫的 MR 訊號隨血紅素成分改變。'+S_('蔣宜璋 1021-3 p39；林威辰 1102-6 p16')+'</p>',
T(['時期','成分','T1','T2'],[
 ['超急性（數小時）','oxyHb＋周圍水腫','低','高'],
 ['急性（1～3 天）','deoxyHb','低','低，周圍高訊號邊'],
 ['亞急性（4～7 天）','metHb','高','早期（細胞內 metHb）低；晚期（細胞外，6～7 天）高'],
 ['慢性（＞7 天）','hemosiderin','低','低訊號邊（或裂隙）圍著高訊號液腔']
]),
'<p>出血性梗塞看 susceptibility effect（T2*／SWI 低訊號）。'+S_('林威辰 1102-6 p21')+' '+J(2,'序列一覽')+'</p>'
]},
{t:'正常變異與假影',html:[
'<p><b>正常變異</b>（不要當病灶）</p>',
'<ul><li>Virchow-Robin 腔（血管周圍腔）：沿穿通血管的小點或細線，訊號和 CSF 相同。'+S_('Neuroradiology Requisites ch1 Fig 1.17')+'</li>'+
'<li>透明中隔腔、vergae 腔：出生後由後往前閉合，3–6 個月大約 85% 已全閉。'+S_('Diagnostic Ultrasound ch46')+'</li>'+
'<li>大枕大池（mega cisterna magna）：小腦蚓部完整、第四腦室正常，矢切後方 CSF 空間 &gt;10 mm。'+S_('Neuroradiology Requisites ch8')+'</li>'+
'<li>蒼白球的鐵：從第二個十年起增加，T2 是低訊號。'+S_('Grainger &amp; Allison 53 章')+'</li></ul>',
'<p><b>常見假影</b></p>',
'<ul><li>動作假影：沿相位編碼方向出現模糊或鬼影（ghost），換相位編碼方向可以把它移開。'+S_('Grainger &amp; Allison 53 章')+'</li>'+
'<li>磁化率假影：鐵、金屬、牙科材料造成訊號缺失與變形，GRE 比 SE 明顯，看 DWI 時要注意。'+S_('Grainger &amp; Allison 53 章')+'</li>'+
'<li>搏動假影：動脈或 CSF 的搏動造成。'+S_('Grainger &amp; Allison 53 章')+'</li></ul>',
'<p class="note">本頁是 152 人的平均腦，個人的變異與假影在這裡看不到。</p>'
]},
{t:'血管供應區',html:[
'<p>梗塞的形狀要對到動脈供應區：大腦前動脈（ACA）、中大腦動脈（MCA）、大腦後動脈（PCA），加上深部的豆紋動脈、視丘穿通動脈，與後循環。'+S_('鍾嘉勵 1030-7 p7–p34')+'</p>',
'<p>兩條大動脈供應區交界是<b>邊界帶</b>（分水嶺）：ACA／MCA、MCA／PCA。'+S_('蔡志仁 1027-13 p35')+'</p>',
'<div class="demos">'+D('vas','切面疊供應區')+D('bz','只看邊界帶')+'<button class="tolink" data-show="vasBox">左欄：15 個供應區、14 張中風卡</button></div>',
'<p>MRA 看動脈本身。本頁的 TOF MRA 有兩組：544 位健康人平均（和 T1 同格），與 Lausanne 資料集的真實個案（sub-001 正常、sub-081 動脈瘤）。動脈瘤好發在 Willis 環分叉處。'+S_('林志隆 1022-5 p6、p8')+'</p>',
'<div class="demos">'+D('mra','Willis 環（MRA 和 T1 並排）')+D('an','真實個案：右 MCA 動脈瘤')+'<button class="tolink" data-show="mraBox">左欄：MRA 工具</button></div>'
]},
{t:'看片順序',html:[
'<p>本頁建議的順序，用蔣宜璋老師的判讀線索排成步驟。'+S_('蔣宜璋 1021-3 p27')+'</p>',
'<ol>',
'<li>確認序列與方位：看四角字與 CSF 黑白，分出 T1、T2、FLAIR。'+J(1,'第 1 節')+D('ax','軸切')+'</li>',
'<li>中線與對稱：有無 mass effect、herniation。'+D('o_mid','側腦室層')+'</li>',
'<li>腦溝寬窄、腦室大小，配合年齡判斷。'+D('o_sulc','高位腦溝')+'</li>',
'<li>訊號：灰白質、基底核、視丘，有無異常高或低訊號。'+D('o_bg','基底核層')+'</li>',
'<li>後顱窩：腦幹、小腦、第四腦室。'+D('o_pf','後顱窩')+'</li>',
'<li>病灶位置：軸內（腦實質）或軸外。</li>',
'<li>DWI、打顯影劑的強化。'+J(6,'第 6 節')+J(4,'第 4 節')+'</li>',
'<li>顱骨完整性。</li>',
'<li>血管：MRA。'+D('mra','MRA')+'</li>',
'</ol>',
'<p class="note">步驟順序是本頁設定；每一步的線索出自上面的投影片。</p>'
]}
];
window.BASICS={init,open,go,n:()=>SECS.length,SECS};
})();
