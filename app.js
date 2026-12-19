"use strict";
const venues=[
["葛飾シニア","埼玉県三郷市高州4-140",7.7,"12〜18分",null,"",0,"","",0],
["吉川市旭球場","埼玉県吉川市旭2977",13.3,"22〜30分",null,"",0,"","",0],
["荒川ボーイズ","東京都足立区扇1丁目（扇大橋ゴルフ場隣）",13.5,"22〜45分",14.6,"14〜20分",600,"八潮","扇大橋",17],
["常総ボーイズ","茨城県坂東市小山1820",25.2,"40〜55分",34.6,"35〜50分",790,"三郷","谷和原",5],
["水海道球場","茨城県常総市坂手町3552",30.1,"45〜65分",31.7,"30〜45分",790,"三郷","谷和原",18],
["幸手東中学校","埼玉県幸手市平須賀2912-3",31.8,"45〜70分",50.9,"40〜55分",1640,"外環三郷西","幸手",10],
["西遊馬中学グランド","埼玉県さいたま市西区西遊馬3433-1周辺",36.2,"45〜100分",39.1,"35〜60分",1210,"外環三郷西","与野",25],
["五霞中学グランド","茨城県猿島郡五霞町元栗橋953",36.6,"50〜80分",57.3,"45〜60分",1760,"外環三郷西","五霞",13],
["所沢航空公園球場","埼玉県所沢市並木1-13",42.9,"55〜120分",49.5,"45〜70分",1230,"外環三郷西","所沢",30],
["古河市三和野球場","茨城県古河市東山田1808-1",42.9,"55〜90分",63.5,"50〜65分",1920,"外環三郷西","境古河",15],
["久喜ボーイズ","埼玉県久喜市高柳1335",44.5,"55〜110分",48.2,"40〜60分",1510,"外環三郷西","久喜",33],
["阿見ボーイズ","茨城県稲敷郡阿見町阿見1002",50.9,"65〜110分",49.3,"40〜55分",1260,"三郷","桜土浦",40],
["鶴ヶ島ボーイズ","埼玉県鶴ヶ島市太田ヶ谷1211周辺",54.7,"70〜140分",63.9,"50〜70分",1780,"外環三郷西","圏央鶴ヶ島",45],
["鹿窪球場","茨城県結城市鹿窪1",61.4,"70〜110分",82.1,"65〜100分",1760,"外環三郷西","五霞",8],
["その他の会場","距離・料金を入力してください",0,"未登録",null,"",0,"","",0]
].map(([name,address,free,freeTime,paid,paidTime,toll,entry,exit,save])=>({name,address,free,freeTime,paid,paidTime,toll,entry,exit,save}));
const $=id=>document.getElementById(id);
const num=id=>Math.max(0,Number($(id).value)||0);
const yen=n=>Math.round(n).toLocaleString("ja-JP")+"円";
const dec=n=>Number(n.toFixed(2)).toLocaleString("ja-JP",{maximumFractionDigits:2});
const sel=()=>venues[Number($("venue").value)]||venues[0];
const carLabels=["バス","ホロ","アルミ","審判車","車 1","車 2","車 3","車 4"];
const today=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*60000).toISOString().slice(0,10)};
const calculate=(out,back,fuelPrice,eff,tollOut,tollBack,parkingCount,parkingFee)=>{const distance=out+back;const liters=eff>0?distance/eff:0;const fuel=Math.round(liters*fuelPrice);const toll=Math.round(tollOut+tollBack);return {distance,liters,fuel,toll,total:fuel+toll,parking:Math.round(parkingCount*parkingFee)}};
function getCalc(){return calculate(num("outDist"),num("backDist"),num("fuelPrice"),num("efficiency"),num("outToll"),num("backToll"),num("parkingCount"),num("parkingFee"))}
function setLeg(leg){const v=sel();let paid=$(leg+"Paid").checked;
 if(paid&&v.paid===null&&v.name!=="その他の会場"){$(leg+"Free").checked=true;paid=false}
 $(leg+"Dist").value=paid?(v.paid??0):v.free;$(leg+"Toll").value=paid?v.toll:0;
 $(leg+"Start").value=paid?(leg==="out"?v.entry:v.exit):"";$(leg+"End").value=paid?(leg==="out"?v.exit:v.entry):"";
}
function updateVenue(){const v=sel();$("address").textContent=v.address;
 $("freeDistance").innerHTML=dec(v.free)+" <span>km</span>";$("freeTime").textContent=v.freeTime;
 $("paidDistance").innerHTML=v.paid===null?"—":dec(v.paid)+" <span>km</span>";$("paidTime").textContent=v.paid===null?"有料ルート未登録":v.paidTime;$("paidFee").textContent=v.paid===null?"":yen(v.toll)+" / 片道";
 for(const leg of ["out","back"]){$(leg+"Paid").disabled=v.paid===null&&v.name!=="その他の会場";if($(leg+"Paid").disabled&&$(leg+"Paid").checked)$(leg+"Free").checked=true;}
 const origin="八潮エイトアリーナ 埼玉県八潮市鶴ケ曽根1535-1";
 $("googleLink").href="https://www.google.com/maps/dir/?api=1&origin="+encodeURIComponent(origin)+"&destination="+encodeURIComponent(v.name+" "+v.address)+"&travelmode=driving";
 $("googleLink").hidden=v.name==="その他の会場";
}
function update(){const v=sel(),c=getCalc(),eff=num("efficiency"),price=num("fuelPrice");
 $("roundDistance").textContent=dec(c.distance);$("liters").textContent=dec(c.liters);
 $("fuelCost").textContent=eff>0?yen(c.fuel):"—";$("tollCost").textContent=yen(c.toll);
 $("total").innerHTML=eff>0?c.total.toLocaleString("ja-JP")+'<small> 円</small>':"—";
 $("stickyTotal").textContent=eff>0?yen(c.total):"—";$("parkingTotal").textContent=yen(c.parking);
 $("formula").textContent=dec(c.distance)+"km ÷ "+dec(eff)+"km/L × "+yen(price)+" = "+(eff>0?yen(c.fuel):"—");$("calcError").hidden=eff>0;
 const free=Math.round(v.free*2/eff*price),paid=v.paid===null?null:Math.round(v.paid*2/eff*price)+v.toll*2;
 $("freeTotal").textContent=eff>0?yen(free):"—";$("paidTotal").textContent=paid===null||eff<=0?"—":yen(paid);
 if(v.name==="その他の会場")$("routeNote").textContent="行き・帰りの距離と高速代を直接入力してください。";
 else if(v.paid===null)$("routeNote").textContent="一般道がおすすめ。有料ルートによる短縮効果は確認できませんでした。";
 else $("routeNote").textContent="高速利用は片道約"+v.save+"分短縮。"+(eff>0?"往復の追加費用は"+(paid-free<0?"−"+yen(Math.abs(paid-free)):"＋"+yen(paid-free))+"（ガソリン代込み）。":"")+(v.save>=30?" 高速の利用メリット大。":v.save<=10?" 一般道がおすすめ。":"");
 save();
}
function save(){const data={};document.querySelectorAll("main input,main select,main textarea").forEach(el=>{if(el.type==="radio"){if(el.checked)data[el.name]=el.value}else if(el.id)data[el.id]=el.value});try{localStorage.setItem("baseball-travel-draft-v1",JSON.stringify(data))}catch{}}
function restore(){let data;try{data=JSON.parse(localStorage.getItem("baseball-travel-draft-v1")||"null")}catch{} if(!data)return false;
 for(const [k,value] of Object.entries(data)){const el=$(k);if(el)el.value=value;else if(k==="outMode"||k==="backMode"){const leg=k.slice(0,-4);const radio=$(leg+(value==="paid"?"Paid":"Free"));if(radio)radio.checked=true}}
 return true;
}
function init(){venues.forEach((v,i)=>{$("venue").add(new Option(v.name,i))});
 carLabels.forEach((name,i)=>{const box=document.createElement("div");box.className="vehicle";box.innerHTML='<h3>'+name+'</h3><div class="field"><label for="driver'+i+'">運転手</label><input id="driver'+i+'" placeholder="氏名"></div><div class="field"><label for="riders'+i+'">同乗者</label><textarea id="riders'+i+'" rows="2" placeholder="氏名"></textarea></div><div class="field"><label for="count'+i+'">人数</label><div class="inline-unit"><input type="number" min="0" step="1" id="count'+i+'" inputmode="numeric" placeholder="0"><span>人</span></div></div>'; $("vehicles").append(box)});
 $("date").value=today();if(!restore()){updateVenue();setLeg("out");setLeg("back")}else updateVenue();update();
 $("venue").addEventListener("change",()=>{updateVenue();setLeg("out");setLeg("back");update()});
 for(const leg of ["out","back"])for(const m of ["Free","Paid"])$(leg+m).addEventListener("change",()=>{setLeg(leg);update()});
 document.querySelectorAll("main input:not([type=radio]),main textarea").forEach(e=>e.addEventListener("input",update));
 $("print").addEventListener("click",()=>{if(!validate())return;renderPrint();window.print()});
 $("copy").addEventListener("click",async()=>{if(!validate())return;const c=getCalc(),v=sel();const text=["交通費計算表", $("date").value+" "+$("game").value,v.name,"記入者："+$("author").value,"行き："+dec(num("outDist"))+"km / ETC "+yen(num("outToll")),"帰り："+dec(num("backDist"))+"km / ETC "+yen(num("backToll")),"往復距離："+dec(c.distance)+"km","ガソリン代："+dec(c.distance)+"÷"+num("efficiency")+"×"+num("fuelPrice")+"＝"+yen(c.fuel),"高速代："+yen(c.toll),"1台当たり交通費："+yen(c.total),"駐車場代合計："+yen(c.parking)].join("\n");
 try{await navigator.clipboard.writeText(text);status("コピーしました")}catch{const t=document.createElement("textarea");t.value=text;document.body.append(t);t.select();let ok=false;try{ok=document.execCommand("copy")}catch{}t.remove();status(ok?"コピーしました":"コピーできませんでした。印刷をご利用ください。")}});
 $("reset").addEventListener("click",()=>{if(confirm("入力内容をすべてリセットしますか？")){localStorage.removeItem("baseball-travel-draft-v1");location.reload()}});
}
function validate(){if(num("efficiency")<=0){$("efficiency").focus();return false}return true}
function status(t){$("status").textContent=t}
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const value=id=>esc($(id).value);
const ic=leg=>($(leg+"Paid").checked||num(leg+"Toll")>0)?(value(leg+"Start")||"—")+" 〜 "+(value(leg+"End")||"—"):"利用なし";
function renderPrint(){const c=getCalc(),v=sel(),different=num("outDist")!==num("backDist"),highway=$("outPaid").checked||$("backPaid").checked||c.toll>0;
 const date=$("date").value;let dateLabel="";if(date){const [y,m,d]=date.split("-");dateLabel=Number(y)>=2019?"令和 "+(Number(y)-2018)+"年 "+Number(m)+"月 "+Number(d)+"日":date}
 $("printSheet").innerHTML='<h1>交通費計算表</h1><div class="p-row"><div class="p-line">日付：'+esc(dateLabel)+'</div><div class="p-line">記入者：'+value("author")+'</div></div><div class="p-row"><div class="p-line">高速利用：'+(highway?"あり":"なし")+'</div><div class="p-line">試合名：'+value("game")+'</div><div class="p-line">場所：'+esc(v.name)+'</div></div><h2>配車</h2><div class="p-vehicles">'+carLabels.map((name,i)=>'<div class="p-car"><b>'+name+'</b>運転手：'+value("driver"+i)+'<hr style="margin:2mm 0"><div class="p-pass">'+value("riders"+i)+'</div><div class="count">'+value("count"+i)+' 人</div></div>').join("")+'</div><div class="p-break"><h2>高速代</h2><table><tr><th style="width:20%">行程</th><th>区間</th><th style="width:25%">金額</th></tr><tr><td>行き</td><td>'+ic("out")+'</td><td>'+yen(num("outToll"))+'</td></tr><tr><td>帰り</td><td>'+ic("back")+'</td><td>'+yen(num("backToll"))+'</td></tr><tr><td colspan="2">支払額</td><td>'+yen(c.toll)+'</td></tr></table></div><div class="p-break"><h2>ガソリン代</h2><div class="p-row"><div class="p-line">片道距離：'+dec(num("outDist"))+' km'+(different?"（帰り "+dec(num("backDist"))+" km）":"")+'</div><div class="p-line">往復距離：'+dec(c.distance)+' km</div><div class="p-line">単価：'+yen(num("fuelPrice"))+'/L</div></div><table><tr><th>往復距離 ÷ 燃費（'+dec(num("efficiency"))+'）</th><th>ガソリン単価</th><th>1台当たりのガソリン代</th></tr><tr><td>'+dec(c.liters)+' L</td><td>'+yen(num("fuelPrice"))+'</td><td>'+yen(c.fuel)+'</td></tr></table><div class="p-summary"><span>1台当たりの交通費<br><small>高速代 '+yen(c.toll)+' ＋ ガソリン代 '+yen(c.fuel)+'</small></span><strong>'+yen(c.total)+'</strong></div></div><div class="p-break"><h2>駐車場代</h2><div class="p-row"><div class="p-line">駐車人数：'+num("parkingCount")+' 人</div><div class="p-line">駐車料金：'+yen(num("parkingFee"))+'</div><div class="p-line">合計：'+yen(c.parking)+'</div></div><p style="white-space:pre-wrap;overflow-wrap:anywhere">駐車した人：'+value("parkingNames")+'</p></div><p class="p-note">出発地：八潮エイトアリーナ　※交通費は入力された距離・金額に基づく計算です。</p>';
}
if(typeof document!=="undefined")init();
if(typeof module!=="undefined")module.exports={calculate,venues};
