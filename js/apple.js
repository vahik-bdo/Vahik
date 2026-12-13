/* apple.js: крест при прокрутке, автосворачивание левой колонки / меню «···» / панели настроек */
(function(){
var D=document,H=D.documentElement,$=function(s){return D.querySelector(s)};
/* 1. крест статичный; на время, пока он на экране, отключается полноэкранное размытие при прокрутке */
var cxOn=null;function cxChk(){var on=(window.pageYOffset||0)<Math.max(500,innerHeight*.7);if(on!==cxOn){cxOn=on;H.classList.toggle('cx',on)}}
addEventListener('scroll',cxChk,{passive:true});cxChk();

/* толкования: подписи «Стих / Толкование» (язык интерфейса) */
var LV={ru:['Стих','Толкование'],en:['Verse','Commentary'],hy:['Համար','Մեկնություն'],de:['Vers','Auslegung'],pl:['Wers','Komentarz'],hu:['Vers','Magyarázat']};
function decorate(body){
 var L=LV[(H.lang||'ru').slice(0,2)]||LV.en;
 body.querySelectorAll('.com-q:not([data-tag])').forEach(function(q){var b=q.querySelector('b');q.setAttribute('data-tag',L[0]+(b?' '+b.textContent:''))});
 body.querySelectorAll('.com-qt:not([data-tag])').forEach(function(q){q.setAttribute('data-tag',L[0])});
 body.querySelectorAll('.com-q,.com-qt').forEach(function(q){var n=q.nextElementSibling;if(!n||!/^(P|H4)$/.test(n.tagName))return;
  var w=D.createElement('div');w.className='com-body';w.setAttribute('data-tag',L[1]);q.parentNode.insertBefore(w,n);
  while(w.nextElementSibling&&/^(P|H4)$/.test(w.nextElementSibling.tagName))w.appendChild(w.nextElementSibling)})}
function comWatch(){var b=$('#brComBody');if(!b)return false;var mo=new MutationObserver(function(){mo.disconnect();decorate(b);mo.observe(b,{childList:true,subtree:true})});mo.observe(b,{childList:true,subtree:true});decorate(b);return true}
if(!comWatch()){var m=0,iv2=setInterval(function(){if(comWatch()||++m>40)clearInterval(iv2)},400)}

/* общий помощник: закрыть после паузы бездействия */
function idleClose(isOpen,close,ms,zone,ignoreHover){
 var t=0;function stop(){clearTimeout(t);t=0}
 function arm(){stop();if(isOpen())t=setTimeout(fire,ms)}
 function fire(){t=0;if(!isOpen())return;var z=zone();if(!ignoreHover&&z&&z.matches&&z.matches(':hover')&&matchMedia('(hover:hover)').matches){arm();return}
  var a=D.activeElement;if(a&&z&&z.contains(a)&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)){arm();return}
  close()}
 var lx=-1,ly=-1;['pointerdown','pointerover','pointermove','keydown','wheel','touchstart'].forEach(function(e){D.addEventListener(e,function(ev){var z=zone();if(!(z&&ev.target&&z.contains&&z.contains(ev.target)))return;if(ev.type==='pointermove'&&ignoreHover){var dx=ev.clientX-lx,dy=ev.clientY-ly;if(lx>=0&&dx*dx+dy*dy<36)return;lx=ev.clientX;ly=ev.clientY}arm()},{passive:true,capture:true})});
 return arm}

/* 4. меню «···» справа снизу: 8 с без касаний */
var dock=$('#dock');
if(dock){
 var dockPanels=[...D.querySelectorAll('#panel,#npanel,#ppanel,#hpanel,#rpanel,#modal')];
 var dockIsIdleEligible=()=>dock.classList.contains('open')&&
  !dockPanels.some(panel=>panel.classList.contains('open'));
 var armD=idleClose(dockIsIdleEligible,()=>dock.classList.remove('open'),8000,()=>dock,true);
 // Re-arm when the last panel closes, including closures triggered outside the dock.
 var dockObserver=new MutationObserver(records=>{
  if(records.some(({target,oldValue})=>target.classList.contains('open')!==(oldValue||'').split(/\s+/).includes('open')))armD();
 });
 for(const element of [dock,...dockPanels]){
  dockObserver.observe(element,{attributes:true,attributeFilter:['class'],attributeOldValue:true});
 }
 armD();
 /* панель настроек: 25 с без активности внутри неё */
 var pn=$('#panel');
 if(pn){var armP=idleClose(function(){return pn.classList.contains('open')},function(){pn.classList.remove('open')},25000,function(){return pn});
  new MutationObserver(armP).observe(pn,{attributes:true,attributeFilter:['class']})}
}

/* 2. левая колонка: сворачивается через 6 с и при прокрутке текста */
function railInit(){
 var R=$('#brRail');if(!R)return false;
 var armR=idleClose(function(){return R.classList.contains('open')},function(){if($('#brPop.open'))return;R.classList.remove('open')},6000,function(){return $('#brPop.open')||R});
 new MutationObserver(armR).observe(R,{attributes:true,attributeFilter:['class']});
 var touchScreen=matchMedia('(pointer:coarse), (hover:none)');
 var last=window.pageYOffset;addEventListener('scroll',function(){if(!touchScreen.matches)return;var y=window.pageYOffset;if(Math.abs(y-last)>90){last=y;if(R.classList.contains('open')&&!$('#brPop.open'))R.classList.remove('open')}},{passive:true});
 return true}
if(!railInit()){var n=0,iv=setInterval(function(){if(railInit()||++n>40)clearInterval(iv)},250)}

/* 8. толкование креста: при наведении (на сенсорных, по касанию) */
var CT={
ru:['Православный крест',['Верхняя малая перекладина: табличка с надписью «Иисус Назорей, Царь Иудейский» (Ин. 19:19).','Средняя перекладина: распростёртые руки Распятого.','Нижняя косая перекладина: подножие. Поднятый конец указывает на покаявшегося разбойника, опущенный: на непокаявшегося.','IC XC: Иисус Христос. NIKA: «Побеждает».','Череп у подножия Голгофы: голова Адама. Христос Своей смертью победил смерть.']],
en:['The Orthodox cross',['Upper short bar: the plaque reading “Jesus of Nazareth, King of the Jews” (John 19:19).','Middle bar: the outstretched hands of the Crucified.','Lower slanted bar: the footrest. The raised end points to the repentant thief, the lowered end to the unrepentant one.','IC XC: Jesus Christ. NIKA: “He conquers”.','The skull at the foot of Golgotha: the head of Adam. By His death Christ conquered death.']],
hy:['Ուղղափառ խաչ',['Վերին փոքր խաչափայտ. տախտակը՝ «Հիսուս Նազովրեցի, Հրեից թագավոր» (Հովհ. 19:19)։','Միջին խաչափայտ. Խաչյալի տարածված ձեռքերը։','Ստորին թեք խաչափայտ. ոտքերի հենարանը։ Բարձրացած ծայրը ցույց է տալիս զղջացող ավազակին, իջածը՝ չզղջացողին։','IC XC. Հիսուս Քրիստոս։ NIKA. «Հաղթում է»։','Գանգը Գողգոթայի ստորոտին Ադամի գլուխն է։ Քրիստոսը Իր մահվամբ հաղթեց մահվանը։']],
de:['Das orthodoxe Kreuz',['Oberer kurzer Querbalken: die Tafel „Jesus von Nazaret, König der Juden“ (Joh 19,19).','Mittlerer Querbalken: die ausgestreckten Hände des Gekreuzigten.','Unterer schräger Balken: der Fußschemel. Das erhobene Ende weist auf den reuigen Schächer, das gesenkte auf den unbußfertigen.','IC XC: Jesus Christus. NIKA: „Er siegt“.','Der Schädel am Fuß Golgathas: der Kopf Adams. Durch seinen Tod hat Christus den Tod besiegt.']],
pl:['Krzyż prawosławny',['Górna krótka poprzeczka: tabliczka z napisem „Jezus Nazareński, Król Żydowski” (J 19,19).','Środkowa poprzeczka: wyciągnięte ręce Ukrzyżowanego.','Dolna ukośna poprzeczka: podnóżek. Uniesiony koniec wskazuje na skruszonego łotra, opuszczony na nieskruszonego.','IC XC: Jezus Chrystus. NIKA: „Zwycięża”.','Czaszka u stóp Golgoty: głowa Adama. Swoją śmiercią Chrystus pokonał śmierć.']],
hu:['Az ortodox kereszt',['Felső rövid gerenda: a felirat táblája: „Názáreti Jézus, a zsidók királya” (Jn 19,19).','Középső gerenda: a Megfeszített kitárt karjai.','Alsó ferde gerenda: a lábtartó. Az emelkedő vége a megtérő lator felé mutat, a lesüllyedő a megtérni nem akaró felé.','IC XC: Jézus Krisztus. NIKA: „Győz”.','A koponya a Golgota tövében Ádám feje. Halálával Krisztus legyőzte a halált.']]};
var HS=[
{b:[149.8,10.5,84.7,80.5],p:"M154.7 12.8 152 16.2 150.3 20.7 149.8 23 149.8 24.7 150.3 26 151.3 27.5 153 29 153.7 30.3 153.7 32.7 153 35 152.7 39 151.8 42.3 151.5 47.8 150.8 50 150.7 56.8 149.8 61 149.8 81 150.5 82.5 156.5 87 159.7 90.3 160.7 90.8 162.7 90.5 164 88.7 165.7 87.3 173.8 89 176.8 89.2 181 90 194.7 90 197.5 89.3 201.2 89.2 205.3 88.2 207.8 88 220.2 84.7 221.3 84.8 222.3 85.7 222.8 89.2 224 90.7 226 91 227 90.5 228.8 88.2 234.2 78.3 234 71 233.2 67.3 233 64.2 232.2 61.2 232 58.3 231.2 55.7 231 52.2 230.2 49 230 45.3 229.2 42.2 229 38.8 228.2 35.7 227.8 31.7 228.2 30.3 229.2 29.3 232 27.7 234 25 234 21.7 234.5 18.8 234 17.2 232.7 15.5 231.2 14.2 229 13 225.3 11.8 224.2 11.8 222.3 12.5 217.8 15.8 216 16.3 207 12.8 203.3 11.8 196.5 10.7 184.7 10.8 176.2 12.8 170.2 15.2 168.5 15 166 13 160.2 10.5 157.5 10.8Z",ru:["Нерукотворный образ","Лик Христа на плате (убрусе). По преданию, Господь отпечатал Свой образ на плате и послал его эдесскому царю Авгарю. Вверху креста он напоминает: распятый — Господь и Бог."],en:["Image Not Made by Hands","The face of Christ on a cloth. Tradition says the Lord imprinted His likeness on a cloth and sent it to King Abgar of Edessa. At the top of the cross it declares that the Crucified is Lord and God."],hy:["Ձեռքով չստեղծված պատկեր", "Քրիստոսի դեմքը կտավի վրա։ Ըստ ավանդության՝ Տերն Իր պատկերը դրոշմեց կտավի վրա և ուղարկեց Եդեսիայի Աբգար թագավորին։ Խաչի վերևում այն հիշեցնում է, որ խաչյալը Տեր և Աստված է։"],de:["Nicht von Menschenhand gemachtes Bild", "Das Antlitz Christi auf einem Tuch. Nach der Überlieferung drückte der Herr Sein Bild auf ein Tuch und sandte es König Abgar von Edessa. Am oberen Ende des Kreuzes bezeugt es: Der Gekreuzigte ist Herr und Gott."]},
{b:[82.8,70.8,73.8,83.3],p:"M100.3 71.3 98.7 73.3 98.7 76.5 98.2 78.2 97.2 79.2 94.2 80.3 93 81.7 92.5 83.7 92.8 86.2 92.7 91.3 93.7 95.2 93.7 99.3 95.2 104.7 95 109.2 96.2 111.8 99.5 114.3 99.8 116.7 98 119.5 92.7 125 83.2 133.2 82.8 134 82.8 139.5 83.2 140.3 85.8 141.7 87.8 142 93.5 139.7 96.7 139.2 100.8 136.5 104.5 135.3 109.8 130.8 111 130.3 112.5 130.3 114.2 131.2 115.5 132.7 116 136.8 119 141.2 119 142.8 118.3 145.2 118.5 147.2 119 148.2 120.8 149.8 122.7 150.5 124.5 150.5 126.5 149.7 129.3 147.7 131.2 147.5 132 147.8 135.5 151.8 137.2 152.7 138.8 152.7 140.7 151.7 143 149 145.2 148.7 148.2 150.3 149.2 151.3 149.8 153.3 150.7 154 155.2 154.2 156 153.8 156.7 152.8 156.7 146.8 156 144.8 156 142.5 150.5 127.2 150.5 125.3 152.8 121 153.3 118.7 153.3 113 153 111.2 150.8 106.8 147.3 103.2 143.3 101 141.2 100.3 137.8 96.3 132.3 91.2 126.3 86.5 114.7 78.5 107.5 72.5 105.7 71.3 104.2 70.8 101.7 70.8Z",ru:["Ангелы","Ангельские силы предстоят Распятому Владыке со страхом и благоговением."],en:["Angels","The angelic hosts stand before the crucified Master in fear and reverence."],hy:["Հրեշտակներ", "Հրեշտակային զորքերը վախով և ակնածանքով կանգնած են խաչված Տիրոջ առջև։"],de:["Engel", "Die himmlischen Heerscharen stehen in Furcht und Ehrfurcht vor dem gekreuzigten Herrn."]},
{b:[224.8,71.5,74.8,82.7],p:"M279.2 72 277.7 71.5 275 71.8 262.3 79.8 252.7 85.2 250.3 87 246 91.7 242.7 96.7 241.3 99.5 240.3 100.5 235.5 102 233.3 103.2 231.5 104.5 228.2 108.3 226.8 111 225.8 114.5 225.8 118.7 227 122.7 228.8 126 228.8 128.2 227.8 131.7 227.7 133.8 226.8 136.2 226.7 138.2 225.8 140.5 225.7 144.5 224.8 147 224.8 152.5 225.5 153.5 228.2 154.2 229.2 154 231.5 151.8 234.7 151.2 236.8 150 238.2 150 240.5 151.2 242 151.5 244.3 150.8 247.5 148.7 249 148.7 252 150.2 253.8 150.2 255.7 149.5 259.2 147 260.8 145.2 261 140.7 263.7 137.8 264.3 135.2 265.8 132.5 267 131.3 267.8 131 269.7 131.2 275 134.8 277 135.8 278.7 136.2 282 138 284.8 138.5 288.2 140.7 291.3 141.7 296.2 141.7 297.8 140.8 299 139.7 299.7 137.5 299.2 135.8 297.8 133.7 292.2 128 285.8 122.5 281 117 280.2 115.5 280.2 113.5 287 100 287.2 95.8 288 93.2 288 85.2 286.5 82.2 283.7 80.5 282.7 79.5 282 76.3 280.3 73.2Z",ru:["Ангелы","Ангельские силы предстоят Распятому Владыке со страхом и благоговением."],en:["Angels","The angelic hosts stand before the crucified Master in fear and reverence."],hy:["Հրեշտակներ", "Հրեշտակային զորքերը վախով և ակնածանքով կանգնած են խաչված Տիրոջ առջև։"],de:["Engel", "Die himmlischen Heerscharen stehen in Furcht und Ehrfurcht vor dem gekreuzigten Herrn."]},
{b:[155.5,93.7,70.0,32.2],p:"M155.7 95 155.8 122.2 155.5 124.7 156.3 125.5 158.8 125.8 163.7 125.5 183.8 125.8 186.7 125.5 211 125.5 216.2 125.8 217.7 125.3 219.7 125.3 221.3 125.8 224.7 125.7 225.5 124.8 225.5 123.7 224.8 121.8 224.8 97.5 225.3 96.2 225.3 95 224.3 94 221 93.8 219.3 94.3 217.8 94.3 215.2 93.7 207.2 94 204.3 93.7 192.8 94 184.7 93.8 183.3 94.3 181.8 95.5 180 95.7 177.8 94.2 176.2 93.7 171.5 93.7 169.8 94 157.2 93.8 156.3 94.2Z",o:["LUX MUNDI"],ru:["Свет миру","Латинская надпись «Lux mundi» — «Свет мира». Слова Христа: «Я свет миру» (Ин. 8:12)."],en:["Light of the world","Latin “Lux mundi”, “Light of the world”. The words of Christ: “I am the light of the world” (John 8:12)."],hy:["Աշխարհի լույսը", "Լատիներեն «Lux mundi»՝ «Աշխարհի լույս»։ Քրիստոսի խոսքերը՝ «Ես եմ աշխարհի լույսը» (Հովհ. 8.12)։"],de:["Licht der Welt", "Lateinisch „Lux mundi“, „Licht der Welt“. Worte Christi: „Ich bin das Licht der Welt“ (Joh 8,12)."]},
{b:[148.8,129.8,83.3,62.3],p:"M149 146.7 148.8 148.5 149.7 150.7 149.7 189.5 150.2 190.8 151 191.7 152.3 192.2 227.5 192.2 228.7 191.8 229.8 190.7 230.2 189.5 230.2 151.5 230.5 150.7 232 149 232.2 147.2 231.5 146.2 230.7 145.8 218.5 145.8 217.2 145.3 216.2 143.8 216.2 132.5 215.7 131.2 214.7 130.2 213.7 129.8 168.8 130 167.8 130.8 167.2 132.3 167.2 143.7 166.2 145.2 163.8 145.8 150.3 145.8Z",o:["INBI","І.Н.Ц.І.","Ἰησοῦς ὁ Ναζωραῖος ὁ βασιλεὺς τῶν Ἰουδαίων"],ru:["Надпись на кресте","Латинское «Iesus Nazarenus Rex Iudaeorum» — «Иисус Назорей, Царь Иудейский». Пилат велел написать её на еврейском, греческом и латинском языках и прибить над головой Распятого (Ин. 19:19–20). Греческая строка — текст евангелия; церковнославянская — «І.Н.Ц.І.»."],en:["The inscription on the cross","Latin “Iesus Nazarenus Rex Iudaeorum”: “Jesus of Nazareth, King of the Jews”. Pilate had it written in Hebrew, Greek and Latin and fixed above the head of the Crucified (John 19:19–20). The Greek line is the Gospel text; the Church Slavonic form is “І.Н.Ц.І.”."],hy:["Խաչի արձանագրությունը", "Լատիներեն «Iesus Nazarenus Rex Iudaeorum»՝ «Հիսուս Նազովրեցի, հրեաների թագավոր»։ Պիղատոսը հրամայեց գրել այն եբրայերեն, հունարեն և լատիներեն և գամել խաչյալի գլխավերևում (Հովհ. 19.19–20)։ Հունարեն տողը Ավետարանի տեքստն է, եկեղեցասլավոնականը՝ «І.Н.Ц.І.»։"],de:["Die Inschrift am Kreuz", "Lateinisch „Iesus Nazarenus Rex Iudaeorum“: „Jesus von Nazaret, König der Juden“. Pilatus ließ sie auf Hebräisch, Griechisch und Lateinisch schreiben und über dem Haupt des Gekreuzigten anbringen (Joh 19,19–20). Die griechische Zeile ist der Evangelientext, die kirchenslawische Form lautet „І.Н.Ц.І.“."]},
{b:[65.8,198.7,257.7,27.7],p:"M323.5 205.2 322.8 204.3 321 203.7 320.2 202.8 319.5 200.7 318.3 200 316.2 200.2 312.2 202 301.8 202 298.2 201 294.8 201 292.3 200.2 287.8 200.2 283.8 201.2 282 202 280 203.7 277.2 204.2 276 205.2 276 205.8 277.2 207.7 277.5 209.7 277.5 219.3 276.3 221.5 276.2 222.7 277.3 223.7 284.8 223.8 286.7 223.3 290.8 223.7 292.7 223 294.2 223 295.7 223.5 299.3 223.2 301 223.7 302.5 223.7 304.2 223.2 306.3 223.5 314.3 223.5 316.7 222.5 318 222.7 319.5 223.5 321.7 223.3 322.7 222.7 323 221.8 323 207.7 323.5 206.3ZM65.8 207.8 65.8 216 68.7 220.2 69.5 222.3 70.2 222.8 72.2 222.7 74.7 221.2 76.5 221.5 78.3 223.3 81.8 223.3 82.8 223 87.5 223.3 89.7 222.3 90.8 222.3 92.7 223 94.8 223 96.5 222.5 100.3 223 101.2 222.7 101.8 221.8 102 217.2 101.7 216.3 100.2 215.2 97.2 214.2 96.2 213.2 95.8 212.2 96 207.2 97.3 204.5 99.8 201.8 99.7 200.7 98.7 200 95.8 200.2 93.8 201.3 91.3 202.2 90 202.2 85 201 82.3 201 80.2 200.2 75 200 70.8 201.5 69.7 202.7 68.7 204.5 66.8 206.2ZM133.7 200.3 132.3 201.7 132 202.7 132.2 204 131.8 205.8 132.3 207.7 132.2 223.2 133.5 224 135.5 224 137.5 223 138.7 222.8 141.5 224 144.2 224 147.3 222.3 148.7 222.2 150 223 150.7 225.7 151.5 226.3 152.3 226.2 153 225.2 152.8 218.3 152 217.7 150.5 217.5 149.5 217 147.8 214.8 148 213.3 149.2 211.8 148.8 208 148.3 206.8 147.2 205.5 147 204 148.8 201.5 148.7 200.2 147.3 199.2 145.8 199.2 143 201 141.8 201 138.8 199.2 136.8 198.8ZM229.3 199.2 227 200.8 225.8 203.3 224.2 205.2 224.2 206.3 225 208 226.7 213.8 226.7 215.3 224.8 220.2 223.8 221.8 223.8 222.7 224.5 223.5 225.3 223.8 227.8 223.5 232.5 223.8 234.3 223.2 235.3 223.2 238 224 240.3 223.7 242.2 222.5 243.5 221.2 244.3 219.8 245 217.5 244.8 216.3 243.8 214.5 244 213 245 211.5 244.7 208.2 244 206.5 242.2 204 242.2 202.8 243.3 200.8 243.3 200 242.8 199.3 241.2 198.8 240.2 199 237.8 200.5 236.2 200.7 232.7 198.8 231.3 198.7Z",o:["Сн҃ъ Бж҃ій","Іс Хс"],ru:["Сын Божий · Иисус Христос","«Сын Божий» и «Иисус Христос». Слова написаны сокращённо, под знаком титла (~). «ІС ХС» — греческое сокращение ΙΗΣΟΥΣ ΧΡΙΣΤΟΣ: первая и последняя буквы каждого слова."],en:["Son of God · Jesus Christ","“Son of God” and “Jesus Christ”, written in abbreviation under the titlo mark (~). “IC XC” is the Greek abbreviation of ΙΗΣΟΥΣ ΧΡΙΣΤΟΣ, the first and last letters of each word."],hy:["Աստծո Որդի · Հիսուս Քրիստոս", "«Աստծո Որդի» և «Հիսուս Քրիստոս»՝ գրված հապավումով, տիտլոյի նշանի (~) տակ։ «IC XC»-ը հունարեն ΙΗΣΟΥΣ ΧΡΙΣΤΟΣ բառերի հապավումն է՝ յուրաքանչյուր բառի առաջին և վերջին տառերը։"],de:["Sohn Gottes · Jesus Christus", "„Sohn Gottes“ und „Jesus Christus“, abgekürzt unter dem Titlo-Zeichen (~). „IC XC“ ist die griechische Abkürzung von ΙΗΣΟΥΣ ΧΡΙΣΤΟΣ: der erste und der letzte Buchstabe jedes Wortes."]},
{b:[150.8,190.3,71.3,71.3],p:"M181.5 190.5 173.7 192.5 167 195.8 162 199.8 156.8 205.7 153.3 212.2 151.2 219.5 150.8 222.2 150.8 229.7 151.2 232.3 153 238.8 156.5 245.7 160.2 250.2 165.5 255 172.8 259 179.5 261 185.5 261.7 192.5 261.2 199.7 259.2 206.2 255.8 210.7 252.2 215.5 246.8 219.7 239.2 221.7 232.3 222.2 227.3 221.7 219.5 220 213.5 216.5 206.5 212.5 201.5 206.7 196.3 200.5 193 193.3 190.8 189.8 190.3Z",o:["Ὁ ὬΝ"],ru:["Крестчатый нимб: «Сущий»","В нимбе Христа всегда стоят греческие буквы Ὁ ὬΝ — «Сущий». Это имя, которое Бог открыл Моисею в Неопалимой Купине: «Я есмь Сущий» (Исх. 3:14)."],en:["The cruciform nimbus: “He Who Is”","The nimbus of Christ always carries the Greek letters Ὁ ὬΝ, “He Who Is”. This is the name God revealed to Moses at the Burning Bush: “I AM WHO I AM” (Exodus 3:14)."],hy:["Խաչաձև լուսապսակ՝ «Ով կա»", "Քրիստոսի լուսապսակում միշտ դրված են հունարեն Ὁ ὬΝ տառերը՝ «Ով կա»։ Սա այն անունն է, որ Աստված հայտնեց Մովսեսին Այրվող մորենու մոտ. «Ես եմ Նա, ով կա» (Ելք 3.14)։"],de:["Der Kreuznimbus: „Der Seiende“", "Im Nimbus Christi stehen immer die griechischen Buchstaben Ὁ ὬΝ, „Der Seiende“. Es ist der Name, den Gott Mose am brennenden Dornbusch offenbarte: „Ich bin, der ich bin“ (Ex 3,14)."]},
{b:[12.3,199.5,27.2,27.3],p:"M24.5 199.5 19.2 201.3 16.8 203 14 206.3 12.3 210.3 12.3 216.5 14.7 221.3 18.3 224.8 20.8 226.2 22.8 226.7 28 226.8 31 226.2 33 225.2 34.8 223.8 37.8 220.5 39.5 216.5 39.5 210.2 37.8 206.2 33.8 202 31.3 200.7 28.3 199.7Z",ru:["Солнце и Луна", "По сторонам Креста стоят Солнце и Луна — тварь, скорбящая о своём Творце. При крестной смерти Господа «померкло солнце» (Лк. 23:45), и «от шестого часа тьма была по всей земле до часа девятого» (Мф. 27:45)."],en:["The Sun and the Moon", "The Sun and the Moon stand on either side of the Cross: creation mourning its Creator. At the Lord’s death “the sun was darkened” (Luke 23:45) and “from the sixth hour there was darkness over all the land until the ninth hour” (Matthew 27:45)."],hy:["Արևը և լուսինը", "Խաչի երկու կողմերում կանգնած են արևն ու լուսինը՝ արարածը, որ սգում է իր Արարչին։ Տիրոջ մահվան ժամանակ «արևը խավարեց» (Ղուկ. 23.45), և «վեցերորդ ժամից մինչև իններորդ ժամը խավար եղավ ամբողջ երկրի վրա» (Մատթ. 27.45)։"],de:["Sonne und Mond", "Sonne und Mond stehen zu beiden Seiten des Kreuzes: die Schöpfung, die um ihren Schöpfer trauert. Beim Tod des Herrn „verfinsterte sich die Sonne“ (Lk 23,45), und „von der sechsten Stunde an kam eine Finsternis über das ganze Land bis zur neunten Stunde“ (Mt 27,45)."]},
{b:[347.2,200.3,19.0,25.2],p:"M349.2 200.7 347.8 201.8 347.8 203.3 348.8 204.5 351 205.5 353.5 207.8 355 211.2 355.2 213.8 354.5 216.2 353.5 217.8 351.3 219.8 348 221 347.2 222 347.2 223.2 348.8 224.8 350.5 225.3 355.2 225.5 356.7 225.2 359.8 223.8 363.2 221 365.3 217.3 366.2 213.7 366.2 212.2 365.3 208.5 363.2 204.8 360.8 202.7 357.8 201 355.2 200.3Z",ru:["Солнце и Луна", "По сторонам Креста стоят Солнце и Луна — тварь, скорбящая о своём Творце. При крестной смерти Господа «померкло солнце» (Лк. 23:45), и «от шестого часа тьма была по всей земле до часа девятого» (Мф. 27:45)."],en:["The Sun and the Moon", "The Sun and the Moon stand on either side of the Cross: creation mourning its Creator. At the Lord’s death “the sun was darkened” (Luke 23:45) and “from the sixth hour there was darkness over all the land until the ninth hour” (Matthew 27:45)."],hy:["Արևը և լուսինը", "Խաչի երկու կողմերում կանգնած են արևն ու լուսինը՝ արարածը, որ սգում է իր Արարչին։ Տիրոջ մահվան ժամանակ «արևը խավարեց» (Ղուկ. 23.45), և «վեցերորդ ժամից մինչև իններորդ ժամը խավար եղավ ամբողջ երկրի վրա» (Մատթ. 27.45)։"],de:["Sonne und Mond", "Sonne und Mond stehen zu beiden Seiten des Kreuzes: die Schöpfung, die um ihren Schöpfer trauert. Beim Tod des Herrn „verfinsterte sich die Sonne“ (Lk 23,45), und „von der sechsten Stunde an kam eine Finsternis über das ganze Land bis zur neunten Stunde“ (Mt 27,45)."]},
{b:[15.0,236.8,18.0,19.8],p:"M15.8 237.2 15 238.5 15.5 240.7 15.5 252.8 15 254.7 15.3 255.8 15.8 256.3 17 256.7 20.2 256.2 23.7 256.7 26.2 256.2 28.3 256.5 32.2 256.3 32.8 255.5 32.8 254 32.2 252.5 32.2 240.8 33 239 33 237.8 32.3 237.2 31 236.8 28.8 236.8 27.2 237.3 24.7 237 20 237.3 18.3 236.8Z",o:["NI\u00a0\u00a0KA", "Ἰησοῦς Χριστὸς νικᾷ"],ru:["NI KA: «Побеждает»", "Греческое слово Νίκα — «побеждает» — разделено надвое: «NI» слева и «KA» справа от Распятого. Вместе: «Иисус Христос побеждает» (Ἰησοῦς Χριστὸς νικᾷ). Крест, орудие казни, стал знаком победы над смертью."],en:["NI KA: “conquers”", "The Greek word Νίκα, “conquers”, is split in two: “NI” on the left and “KA” on the right of the Crucified. Together: “Jesus Christ conquers” (Ἰησοῦς Χριστὸς νικᾷ). The Cross, an instrument of execution, has become the sign of victory over death."],hy:["NI KA՝ «հաղթում է»", "Հունարեն Νίκα՝ «հաղթում է» բառը բաժանված է երկու մասի. «NI»-ն խաչյալի ձախ կողմում է, «KA»-ն՝ աջ։ Միասին՝ «Հիսուս Քրիստոս հաղթում է» (Ἰησοῦς Χριστὸς νικᾷ)։ Խաչը՝ մահապատժի գործիքը, դարձավ մահվան դեմ հաղթանակի նշան։"],de:["NI KA: „siegt“", "Das griechische Wort Νίκα, „siegt“, ist geteilt: „NI“ links und „KA“ rechts vom Gekreuzigten. Zusammen: „Jesus Christus siegt“ (Ἰησοῦς Χριστὸς νικᾷ). Das Kreuz, ein Werkzeug der Hinrichtung, ist zum Zeichen des Sieges über den Tod geworden."]},
{b:[348.0,237.5,19.8,19.5],p:"M348.3 238.5 348.5 253.3 348 255.7 348.7 256.7 349.7 257 356.7 257 357.7 256.7 360.3 257 366.2 257 367.8 256.2 367.8 239.5 366.8 238 366 237.7 362.5 237.5 359.5 238.7 358.7 238.7 356.7 237.7 352.3 237.8 350.2 237.5Z",o:["NI\u00a0\u00a0KA", "Ἰησοῦς Χριστὸς νικᾷ"],ru:["NI KA: «Побеждает»", "Греческое слово Νίκα — «побеждает» — разделено надвое: «NI» слева и «KA» справа от Распятого. Вместе: «Иисус Христос побеждает» (Ἰησοῦς Χριστὸς νικᾷ). Крест, орудие казни, стал знаком победы над смертью."],en:["NI KA: “conquers”", "The Greek word Νίκα, “conquers”, is split in two: “NI” on the left and “KA” on the right of the Crucified. Together: “Jesus Christ conquers” (Ἰησοῦς Χριστὸς νικᾷ). The Cross, an instrument of execution, has become the sign of victory over death."],hy:["NI KA՝ «հաղթում է»", "Հունարեն Νίκα՝ «հաղթում է» բառը բաժանված է երկու մասի. «NI»-ն խաչյալի ձախ կողմում է, «KA»-ն՝ աջ։ Միասին՝ «Հիսուս Քրիստոս հաղթում է» (Ἰησοῦς Χριστὸς νικᾷ)։ Խաչը՝ մահապատժի գործիքը, դարձավ մահվան դեմ հաղթանակի նշան։"],de:["NI KA: „siegt“", "Das griechische Wort Νίκα, „siegt“, ist geteilt: „NI“ links und „KA“ rechts vom Gekreuzigten. Zusammen: „Jesus Christus siegt“ (Ἰησοῦς Χριστὸς νικᾷ). Das Kreuz, ein Werkzeug der Hinrichtung, ist zum Zeichen des Sieges über den Tod geworden."]},
{b:[16.5,270.5,350.8,17.7],p:"M16.5 272.8 16.5 285.7 17.5 286.7 24.2 286.7 25.2 286.3 27.7 286.5 29.2 286.2 31.5 287 34 286.3 35.5 287.2 36.7 287.3 38.3 286.3 39.7 286.2 40.8 286.7 43.7 286.5 45.3 287.2 47.3 287.3 48.8 287.2 50.3 286.5 53.2 286.7 54.8 286.3 56.8 286.7 57.7 286.3 60.8 286.5 62.7 286.2 64.3 287.2 65.5 287.3 67.3 286.5 69.8 286.7 72 286.3 74 286.7 76 285.8 78.8 286.5 80 285.8 81.3 285.7 83.3 286.7 85.5 286.5 88.7 287 94.5 286.7 99.7 287.2 101.3 286.5 108.2 286.7 109.2 286.3 114.3 286.3 116.3 286.7 118.7 285.8 120.8 287.2 122 287.3 124.7 285.7 125.5 285.7 127.7 287 130.3 287.3 132.8 286.3 134.3 286.7 142 286.7 142.7 286.3 145.3 279.7 145.3 278.3 143.5 275.3 143.3 272.7 142.3 271.7 139.8 271.8 138.8 271.5 136.3 271.7 135.2 271.3 132.2 271.7 129.8 271.3 127.3 272.3 125 273.8 123.5 273.3 121.5 271.5 118 272.3 116.2 271.5 114.2 271.8 111 271.5 109.2 271.8 108 271.3 106.8 271.3 105 272.3 104.2 272.3 102.5 271.5 92 271.5 90.8 272.3 89.3 272.8 86.8 271.5 83.2 271.5 81.7 272.2 80.8 272.2 78.5 271.3 76 272.2 73.3 271.2 70 271.2 69 271.5 67.2 273.5 66.2 273.8 60.5 271.5 56 271.5 54.2 273 52.3 273.3 48.8 271.3 45.7 272 43.3 271.2 40.8 271.2 39.5 271.7 37.7 273.8 36.7 274.2 35.5 273.8 34.3 272 33 271.2 29.2 271.5 26 271.3 24 272 22 271.5 17.7 271.5 17 271.8ZM230.3 287 230.8 287.8 232.3 288.2 234.8 286.7 235.8 286.3 239.3 286.3 241.5 285 243.8 285.5 246.2 285.5 248 286.3 254.2 285.3 256.2 286.3 259.2 285.8 262 286.8 263.5 286.8 265.7 286.2 266.7 285.2 268 284.5 269.2 284.8 271 286.3 272 286.3 273.2 285.8 275.3 286.3 286.7 286.2 288 285.3 289.5 285.2 291.5 286.2 294.8 285.7 297 286.5 299 286 302 286.2 303 285.8 305.8 286.3 308.5 285.7 310 286.3 312.8 286.2 314.3 286.7 318 286.7 320 286 322.7 286.7 325 285.8 326.3 284.7 327.5 284.2 328.7 284.5 331.2 286.5 332 286.5 333.8 285.7 334.8 285.7 337 286.5 338.8 286.2 343.2 286.2 347 286.7 349.5 286.2 366 286.5 367.2 285.8 367.3 284.5 365.3 282.3 364.7 281 365.7 274.8 366.3 273.2 366.2 272 364.7 271.2 363.3 271.5 359.7 271.2 358 271.7 356.2 271.3 351.7 271.3 350 271.7 348.2 271 346.5 271 343.7 272 340.7 271.3 339.2 272 335.2 272.5 333.2 271.2 331.5 270.7 328.5 272.3 327.2 272.2 325.7 271.2 324.2 271.2 321.8 272.3 320.5 272.5 317.8 271.2 314.5 271.5 312.8 270.8 310.8 270.8 304.3 271.7 302.3 271.2 301.2 271.2 300 271.7 296.3 271.3 294.5 272.3 291.3 271.5 288.7 273 287.2 272.5 286 271.5 282.5 271.8 280.3 271.3 277.3 271.7 275.5 271.2 274.3 271.5 270.8 271.3 269 272.7 267.5 273.2 264.2 270.8 262.5 270.7 260.8 271.5 257.2 271.3 255.3 272.8 253.8 273.3 253 273 251.2 271 249.3 270.5 243 271.2 241.7 271.7 239.5 271.3 234.3 271.5 233.7 272.5 233.7 281.7 232.7 283.2 230.5 284.2Z",o:["Кресту Твоему покланяемся, Владыко, и святое воскресение Твое славим.","Τὸν σταυρόν σου προσκυνοῦμεν, Δέσποτα, καὶ τὴν ἁγίαν σου ἀνάστασιν δοξάζομεν."],ru:["Песнь Кресту","Припев церковной песни, которую поют при поклонении Кресту (в Неделю Крестопоклонную и на Воздвижение). Греческий текст — оригинал песни."],en:["The hymn to the Cross","The refrain of the church hymn sung at the veneration of the Cross (the Sunday of the Veneration of the Cross and the Exaltation). The Greek is the original text."],hy:["Խաչի երգը", "Եկեղեցական երգի կրկներգը, որ երգվում է Խաչին երկրպագելիս (Խաչապաշտության կիրակի և Խաչվերացի տոն)։ Հունարեն տեքստը երգի բնագիրն է։"],de:["Das Lied an das Kreuz", "Der Refrain des Kirchenliedes, das bei der Verehrung des Kreuzes gesungen wird (am Sonntag der Kreuzverehrung und zum Fest der Kreuzerhöhung). Der griechische Text ist der Originaltext."]},
{b:[147.8,279.1,17.2,189.9],p:"M154.2 279.1 155.6 279.4 158 284.5 162 299.5 162.4 304 161.2 308 159.4 312 157.7 313 158.8 337 157 341 154.2 338 152.8 312 150 309 148 304 148 300 151.4 286Z M154 352 157 351 159 366 161 395 162.8 425 165 469 160.1 468 158.4 427 157 399 155.4 369Z M157 437.2 155.5 437.2 155 437.7 154.7 439.7 154 440.2 152.2 440.5 149.7 440.3 148.5 440.8 148 441.5 147.8 450.8 148.5 451.8 149.2 452.2 153.8 452.2 154.8 451.5 155.3 450 155.2 444.5 155.7 444.2 157 444.2 157.7 443.2 157.7 438.2Z",o:["К"],ru:["Копьё","Копьё воина, которым был прободён бок Господа (Ин. 19:34)."],en:["The Spear","The soldier’s spear that pierced the Lord’s side (John 19:34)."],hy:["Նիզակը", "Զինվորի նիզակը, որով խոցվեց Տիրոջ կողը (Հովհ. 19.34)։"],de:["Die Lanze", "Die Lanze des Soldaten, die die Seite des Herrn durchbohrte (Joh 19,34)."]},
{b:[216.2,281,18.3,203.8],p:"M222 282Q225 280.2 227 281L231.1 284 234 290 234.3 296 232.8 302 229.7 306 228.5 309 223 484.8 218.2 483 222.7 308 220 306 217.6 302 216.2 296 216.3 290 218.2 285Z M228.5 462.5 227.2 463 226.3 463.8 226.2 465.5 228.3 467.8 228.2 472.5 228.5 473.3 229.7 474.3 231 474.3 232 473.5 232.3 472.5 232.5 467 234.3 465.5 234.5 464 233.5 462.8 232.5 462.5Z",o:["Т"],ru:["Трость с губкой","Трость с губкой, на которой Господу подали уксус (Мф. 27:48)."],en:["The Reed and Sponge","The reed with the sponge on which vinegar was offered to the Lord (Matthew 27:48)."],hy:["Սպունգով եղեգը", "Սպունգով եղեգը, որով Տիրոջը քացախ մատուցեցին (Մատթ. 27.48)։"],de:["Das Rohr mit dem Schwamm", "Das Rohr mit dem Schwamm, auf dem dem Herrn Essig gereicht wurde (Mt 27,48)."]},
{b:[149.0,469.0,83.0,53.0],p:"M157.8 469.8 149.2 497.3 149 499.3 149.7 500 224 521.8 225.7 522 226.5 521.3 227 519.8 232 490.7 232 488.7 231.3 488 160.5 469.2 158.8 469Z",ru:["Подножие","Косая нижняя перекладина. Поднятый конец указывает на мудрого разбойника, который покаялся и услышал: «Ныне же будешь со Мною в раю» (Лк. 23:43), опущенный — на разбойника, который хулил Господа."],en:["The footrest","The slanted lower bar. The raised end points to the wise thief who repented and heard: “Today you will be with Me in Paradise” (Luke 23:43); the lowered end to the thief who blasphemed."],hy:["Պատվանդան", "Թեք ստորին լայնափայտը։ Բարձրացած ծայրը ցույց է տալիս զղջացած իմաստուն ավազակին, որ լսեց. «Այսօր ինձ հետ կլինես դրախտում» (Ղուկ. 23.43), իսկ իջած ծայրը՝ հայհոյած ավազակին։"],de:["Der Fußschemel", "Der schräge untere Balken. Das erhobene Ende weist auf den weisen Schächer, der bereute und hörte: „Heute wirst du mit mir im Paradies sein“ (Lk 23,43); das gesenkte Ende auf den Schächer, der lästerte."]},
{b:[178.8,515.8,23.3,43.3],p:"M179.5 516.2 178.8 517.2 179 558.3 180.3 559.2 200.7 559.2 201.5 558.8 202.2 557.8 202 516.7 200.7 515.8 198.8 515.8 196.7 516.7 195.5 516.7 193 515.8 180.3 515.8Z",o:["МЛ  РБ","ГГ"],ru:["МЛ РБ · ГГ","«МЛ РБ» — «Место Лобное, Рай Бысть». «ГГ» — «Гора Голгофа». Голгофа — по-арамейски «лобное место» (Мф. 27:33). Слова «Рай бысть» говорят, что крестная жертва вновь открыла людям рай."],en:["МЛ РБ · ГГ","“МЛ РБ”: “the Place of the Skull, it became Paradise”. “ГГ”: “Mount Golgotha”. Golgotha means “the place of a skull” (Matthew 27:33). “It became Paradise” says that the sacrifice of the Cross opened Paradise to men again."],hy:["МЛ РБ · ГГ", "«МЛ РБ»՝ «Գանգի տեղ, դրախտ եղավ»։ «ГГ»՝ «Գողգոթա լեռ»։ Գողգոթա նշանակում է «գանգի տեղ» (Մատթ. 27.33)։ «Դրախտ եղավ» խոսքն ասում է, որ խաչի զոհաբերությունը կրկին բացեց դրախտը մարդկանց առջև։"],de:["МЛ РБ · ГГ", "„МЛ РБ“: „Schädelstätte, wurde zum Paradies“. „ГГ“: „Berg Golgota“. Golgota bedeutet „Schädelstätte“ (Mt 27,33). „Wurde zum Paradies“ sagt, dass das Opfer des Kreuzes den Menschen das Paradies wieder geöffnet hat."]},
{b:[105.7,454.3,56.0,92.3],p:"M106.7 458.3 105.8 459.2 106 467.7 105.7 469 106 473 105.7 475.3 106 479 105.8 484.8 106.2 486 105.8 488.8 105.8 525.7 106.2 529 108.5 530.3 112.8 531.2 115.8 532.5 120.7 533.7 129.3 536.5 131.5 536.8 135.2 538.3 143.3 540.3 145.3 541.5 148.5 545.5 150.3 546.7 161 546.5 161.7 545.5 161.5 534.8 161 525 161.2 522 160.8 520.8 160.8 518.5 160.2 516 160.2 514.2 160.7 512.3 160.7 508.3 161.7 505.5 161.7 502.8 160.5 501.5 154.7 499.8 153.7 499.2 152 496.8 151.8 495 158.2 474.3 159.2 472.5 161.5 470.3 161.5 455 160.3 454.3 157.3 454.3 156.2 455.2 155.3 456.7 153.8 458 152.7 458.5 149.5 458.3 148.3 458.7 142.8 462.5 141.2 462.8 136.8 462.7 133.3 463.5 130 465.3 126.8 468.3 125.2 469.2 123.2 469.2 121.5 468.3 120.2 466.8 118 462.7 116.2 460.7 114.7 459.7 111.3 458.3Z",ru:["Град Иерусалим","Господь пострадал вне городских стен: «Иисус… вне врат пострадал» (Евр. 13:12)."],en:["The city of Jerusalem","The Lord suffered outside the city walls: “Jesus… suffered outside the gate” (Hebrews 13:12)."],hy:["Երուսաղեմ քաղաքը", "Տերը չարչարվեց քաղաքի պարսպից դուրս. «Հիսուս… քաղաքի դռնից դուրս չարչարվեց» (Եբր. 13.12)։"],de:["Die Stadt Jerusalem", "Der Herr litt außerhalb der Stadtmauern: „Jesus … hat außerhalb des Tores gelitten“ (Hebr 13,12)."]},
{b:[221.3,480.0,55.7,97.0],p:"M231.5 480.5 229.5 481.7 227.8 483.2 226.7 485.8 227 487.2 229 489 229.8 490.5 231 495.5 229.3 500.2 228.3 504.3 227.5 506.2 226.3 512.8 226.5 514 227.7 516.7 227.5 519 228 520.8 227.8 522.8 227 524.3 224.3 526.3 223.8 527.8 221.3 564.8 221.5 566 222.5 566.7 239.5 566.5 273.8 576.7 276.2 577 276.8 576.2 276.8 524.7 276.3 522.8 276.8 520.2 276.8 509 276.5 507.8 277 502 276.7 500.2 277 494.7 276.8 490 276.3 489.3 275.3 489 272 489.2 268 490.5 266 491.7 263.7 493.7 260.5 498 260.7 502.2 259.7 504.5 257.5 506.2 255 506.3 251.7 504.7 250 502.3 250 499.8 250.8 498.3 253 495.8 253 491.7 251 488.7 250.7 487.5 249 484.7 246.7 482.5 242.2 480.3 240.2 480 233.5 480Z",ru:["Град Иерусалим","Господь пострадал вне городских стен: «Иисус… вне врат пострадал» (Евр. 13:12)."],en:["The city of Jerusalem","The Lord suffered outside the city walls: “Jesus… suffered outside the gate” (Hebrews 13:12)."],hy:["Երուսաղեմ քաղաքը", "Տերը չարչարվեց քաղաքի պարսպից դուրս. «Հիսուս… քաղաքի դռնից դուրս չարչարվեց» (Եբր. 13.12)։"],de:["Die Stadt Jerusalem", "Der Herr litt außerhalb der Stadtmauern: „Jesus … hat außerhalb des Tores gelitten“ (Hebr 13,12)."]},
{b:[147.5,558.7,89.2,73.0],p:"M147.7 561 147.5 620.8 148 623.5 147.5 625.3 147.5 630.5 148 631.3 151.7 631.7 153 631 155.8 628.7 157.3 628 159.8 627.5 162.3 627.5 165.2 628.5 168.7 631.3 171.3 631.7 172.7 631 176.8 626.7 178 626.2 180 626.2 181.2 626.7 182.5 627.8 183.3 629.3 183.7 631 184.7 631.7 188.2 631.7 191.3 631 195.3 631 198.7 631.7 202.8 631.7 203.7 631 202.7 628 202.8 626.5 203.7 625 204.7 624 206.5 623 212.7 621.5 215 621.5 216.2 622 217.7 623.3 220.8 628 221.7 628.5 225.3 629.2 228.7 631.5 235.5 631.7 236.3 631.2 236.5 629.8 236.2 627.8 236.7 626 236.7 607.5 236.2 605.7 236.2 604 236.7 602.3 236.7 592.3 236.3 589.8 236.7 587 234.7 579.5 234.8 577.5 236.7 574.2 236.7 569.8 235.8 568.7 230.7 566.5 227.7 565.7 226.2 564.8 221.8 564 218.5 561.7 211.2 559.3 210.2 559.3 206.8 560.3 200.2 560.2 196 559.7 193.5 560.2 191 560.2 180.3 561.3 165.2 558.7 163.3 558.7 161.5 559.7 160 560 153.8 559.5 149 560.2Z",ru:["Гора Голгофа","Холм за стенами Иерусалима, место казни. Расселина в камне напоминает: «земля потряслась, и камни расселись» (Мф. 27:51)."],en:["Mount Golgotha","The hill outside Jerusalem’s walls where executions took place. The cleft in the rock recalls: “the earth shook, and the rocks were split” (Matthew 27:51)."],hy:["Գողգոթա լեռը", "Երուսաղեմի պարսպից դուրս գտնվող բլուրը՝ մահապատժի վայրը։ Ժայռի պատռվածքը հիշեցնում է. «երկիրը շարժվեց, և ժայռերը պատռվեցին» (Մատթ. 27.51)։"],de:["Der Berg Golgota", "Der Hügel vor den Mauern Jerusalems, die Hinrichtungsstätte. Der Spalt im Fels erinnert: „Die Erde bebte, und die Felsen spalteten sich“ (Mt 27,51)."]},
{b:[160.8,628.5,65.5,48.8],p:"M223.2 641.7 221.7 641.5 219.2 642.2 217.8 642.8 216.8 644 216.7 646 217.8 647.7 217.8 648.5 216.7 650.7 216.7 659.5 217.2 660.2 218 660.5 218.8 660.5 220 659.8 220 657.3 220.5 656.3 222.2 655.2 222.8 655.3 223.2 655.8 222.8 659.8 223.3 660.3 224.8 660.5 225.5 660.3 226.3 659.5 226.3 645 225.7 643.5ZM163.2 641.5 161.7 642.2 160.8 643.7 161.7 644.5 164 644 164.7 644.7 164.7 659.7 165.3 660.3 167 660.5 168.3 659.7 168.5 644.8 169 644.3 169.7 644.8 169.8 646.3 170.7 648.3 171.7 649.3 172.8 649.3 173.3 648.7 173.3 643.7 173 642.8 172 642.2 168.5 641.7ZM190 628.5 186.5 629.5 183.7 630.8 181.3 632.5 179.7 634.3 177.5 638 176.5 640.8 176.2 645.3 176.3 649 178.2 654.2 180 656.3 181.8 657.5 182.5 658.3 182.5 659.2 181.8 660 180.7 662.8 180.5 665 181.5 667.8 184.7 672.7 188.2 675.8 191.5 677.2 197.8 677.3 200.7 675.8 203.3 673.3 204.5 671.3 205.3 668.2 207.3 665.5 207.5 662.3 207.8 661.5 211.3 658.5 213.2 655.3 213.5 652.3 213 643.7 212.3 640 211 637.2 209.5 635.2 207 632.7 205.3 631.5 201.2 629.7 197.2 628.5Z",o:["Г  А","Глава Адамова"],ru:["Глава Адамова","«Г А» — «Глава Адамова», то есть голова Адама. По древнему преданию, Адам погребён на Голгофе, и Кровь Христа, стекая на череп, смыла грех праотца. Христос Своей смертью победил смерть и воскресил падших."],en:["The head of Adam","“Г А”: “the head of Adam”. By ancient tradition Adam was buried at Golgotha, and the Blood of Christ flowing down upon the skull washed away the sin of the forefather. By His death Christ conquered death and raised the fallen."],hy:["Ադամի գլուխը", "«Г А»՝ «Ադամի գլուխ»։ Հին ավանդության համաձայն՝ Ադամը թաղված է Գողգոթայում, և գանգի վրա հոսող Քրիստոսի արյունը լվաց նախահոր մեղքը։ Իր մահով Քրիստոսը հաղթեց մահվանը և հարություն տվեց ընկածներին։"],de:["Das Haupt Adams", "„Г А“: „das Haupt Adams“. Nach alter Überlieferung ist Adam auf Golgota begraben, und das auf den Schädel fließende Blut Christi wusch die Sünde des Stammvaters ab. Durch Seinen Tod besiegte Christus den Tod und richtete die Gefallenen auf."]}
];
const cross = $('.hero .crossw');
if (!cross) return;

const sameInterpretation = [[1,2], [7,8], [9,10], [16,17]];
const primary = new Map(sameInterpretation.map(([first, second]) => [second, first]));
const companion = new Map(sameInterpretation
  .flatMap(([first, second]) => [[first, second], [second, first]]));
const primaryDetail = index => primary.get(index) ?? index;
const sequence = HS.map((_, index) => index).filter(index => !primary.has(index));
const mobileCard = matchMedia('(max-width:820px)');
const reduceMotion = matchMedia('(prefers-reduced-motion:reduce)');
const controls = {
  ru:['Предыдущая деталь','Следующая деталь','Закрыть'],
  en:['Previous detail','Next detail','Close'],
  hy:['Նախորդ մանրամասն','Հաջորդ մանրամասն','Փակել'],
  de:['Vorheriges Detail','Nächstes Detail','Schließen']
};
const locale = () => (H.lang || 'ru').slice(0, 2);
const copyFor = detail => detail[locale()] || detail.en;
const stableCross = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
  (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
cross.classList.toggle('cross-stable', stableCross);
const crossImage = new URL('icons/cross.webp', D.baseURI).href;
const crossBitmap = stableCross ? new Image() : null;
if (crossBitmap) {
  crossBitmap.addEventListener('load', paintSelection, {once:true});
  crossBitmap.src = crossImage;
}
const chevron = '<span class="ct-chevron" aria-hidden="true"></span>';

const card = D.createElement('section');
card.id = 'crossTip';
card.className = 'det';
card.setAttribute('role', 'dialog');
card.setAttribute('aria-labelledby', 'crossTipTitle');
card.inert = true;
card.innerHTML = '<div class="ct-nav"><span class="ct-count" aria-hidden="true"></span>'
  + '<button type="button" class="ct-ar ct-prev">' + chevron + '</button>'
  + '<button type="button" class="ct-ar ct-nx">' + chevron + '</button>'
  + '<button type="button" class="ct-ar ct-close"><span aria-hidden="true">×</span></button></div>'
  + '<div class="ct-body"><h5 id="crossTipTitle" aria-live="polite"></h5>'
  + '<div class="ct-o" hidden></div><p></p></div>';
D.body.appendChild(card);

const cardBody = card.querySelector('.ct-body');
const heading = card.querySelector('h5');
const inscription = card.querySelector('.ct-o');
const description = card.querySelector('p');
const counter = card.querySelector('.ct-count');
const previous = card.querySelector('.ct-prev');
const next = card.querySelector('.ct-nx');
const close = card.querySelector('.ct-close');
let selected = -1;
let side = 1;
let anchor;
let paintFrame = 0;
let positionFrame = 0;

const liftHtml = [];
const hotspots = HS.map((detail, index) => {
  const [x, y, width, height] = detail.b;
  const button = D.createElement('button');
  button.type = 'button';
  button.className = 'hs';
  button.classList.toggle('hs-wide', width > height * 3);
  button.setAttribute('aria-controls', card.id);
  button.setAttribute('aria-expanded', 'false');
  button.style.left = (x / 380 * 100) + '%';
  button.style.top = (y / 696 * 100) + '%';
  button.style.width = (width / 380 * 100) + '%';
  button.style.height = (height / 696 * 100) + '%';
  const svg = ' viewBox="' + detail.b.join(' ') + '" preserveAspectRatio="none" aria-hidden="true" focusable="false">';
  /* подсветка выбранной буквы (SVG с маской-картинкой и drop-shadow) создаётся лениво, только при выборе:
     20 готовых масок с картинкой всего креста и фильтров заметно тормозили прокрутку */
  liftHtml[index] = '<svg class="hs-lift"' + svg
    + '<defs><clipPath id="cross-clip-' + index + '"><path d="' + detail.p + '"/></clipPath>'
    + '<mask id="cross-mask-' + index + '" maskUnits="userSpaceOnUse" x="0" y="0" width="380" height="696" style="mask-type:alpha">'
    + '<image href="' + crossImage + '" width="380" height="696" /></mask></defs>'
    + '<g clip-path="url(#cross-clip-' + index + ')">'
    + '<rect width="380" height="696" mask="url(#cross-mask-' + index + ')" /></g></svg>';
  button.innerHTML = '<svg' + svg + '<path class="hv" d="' + detail.p + '" /><path class="hh" d="' + detail.p + '" /></svg>';
  button.querySelector('.hh').style.strokeWidth = (Math.min(width, height) < 34 ? 9 : 3) + 'px';
  button.addEventListener('click', event => {
    if (selected === index) hideCard(true);
    else showCard(index, false, event.detail === 0);
  });
  cross.appendChild(button);
  return button;
});

function labelControls() {
  const labels = controls[locale()] || controls.en;
  [previous, next, close].forEach((button, index) => button.setAttribute('aria-label', labels[index]));
  hotspots.forEach((button, index) => button.setAttribute('aria-label', copyFor(HS[index])[0]));
}
function readDetail(index) {
  const detail = HS[index];
  const [title, text] = copyFor(detail);
  heading.textContent = title;
  description.textContent = text;
  inscription.replaceChildren(...(detail.o || []).map(line => {
    const item = D.createElement('div');
    item.textContent = line;
    return item;
  }));
  inscription.hidden = !detail.o;
  counter.textContent = (sequence.indexOf(primaryDetail(index)) + 1) + ' / ' + sequence.length;
  cardBody.scrollTop = 0;
}
function positionCard(chooseSide) {
  if (mobileCard.matches || selected < 0) return;
  const frame = cross.getBoundingClientRect();
  const point = hotspots[anchor].getBoundingClientRect();
  const gap = 22;
  const margin = 16;
  const leftSpace = frame.left - gap - margin;
  const rightSpace = innerWidth - frame.right - gap - margin;
  if (chooseSide) side = point.left + point.width / 2 < frame.left + frame.width * .43 ? -1 : 1;
  if ((side < 0 ? leftSpace : rightSpace) < 240) side = leftSpace > rightSpace ? -1 : 1;
  const space = side < 0 ? leftSpace : rightSpace;
  card.style.setProperty('--ct-width', Math.min(354, Math.max(180, space)) + 'px');
  const x = side < 0 ? frame.left - gap - card.offsetWidth : frame.right + gap;
  const y = point.top + point.height / 2 - 60;
  card.dataset.side = side < 0 ? 'left' : 'right';
  card.style.left = Math.max(margin, Math.min(innerWidth - card.offsetWidth - margin, x)) + 'px';
  card.style.top = Math.max(margin, Math.min(innerHeight - card.offsetHeight - margin, y)) + 'px';
}
function revealSelection() {
  if (!mobileCard.matches) return;
  const selectedBounds = hotspots[selected].getBoundingClientRect();
  const overlap = selectedBounds.bottom + 26 - (innerHeight - card.offsetHeight - 18);
  const scrollDistance = Math.min(overlap, selectedBounds.top - 16);
  if (scrollDistance > 0) scrollBy({top: scrollDistance, behavior: reduceMotion.matches ? 'instant' : 'smooth'});
}
// Safari can flash while compositing an SVG mask. Rasterize only the selected
// detail and use its alpha to tint the highlight with the current theme.
function addRasterHighlight(button, detail) {
  if (!crossBitmap?.naturalWidth) return;
  const [x,y,width,height] = detail.b;
  const canvas = D.createElement('canvas');
  canvas.width = Math.ceil(width);
  canvas.height = Math.ceil(height);
  const context = canvas.getContext('2d');
  if (!context) return;
  context.scale(canvas.width / width, canvas.height / height);
  context.translate(-x, -y);
  context.clip(new Path2D(detail.p));
  context.drawImage(crossBitmap, 0, 0, 380, 696);
  const highlight = D.createElement('span');
  highlight.className = 'hs-lift hs-raster';
  highlight.setAttribute('aria-hidden', 'true');
  highlight.style.setProperty('--detail-mask', 'url("' + canvas.toDataURL() + '")');
  button.prepend(highlight);
}
function paintSelection() {
  const linked = companion.get(selected);
  hotspots.forEach((button, index) => {
    const isOn = index === selected || index === linked;
    if (isOn && !button.querySelector('.hs-lift')) {
      if (stableCross) addRasterHighlight(button, HS[index]);
      else { button.insertAdjacentHTML('afterbegin', liftHtml[index]); void button.offsetWidth; }
    }
    button.classList.toggle('on', isOn);
    button.setAttribute('aria-expanded', String(selected >= 0 && primaryDetail(index) === primaryDetail(selected)));
  });
}
// Keep the reader mounted and its scroll position intact while examining the cross.
function showScene(index) {
  if (!window.HTMLDialogElement || !HTMLDialogElement.prototype.showModal) return false;
  if (D.getElementById('crossScene')) return true;
  const dialog = D.createElement('dialog');
  dialog.id = 'crossScene';
  const frame = D.createElement('iframe');
  frame.title = copyFor(HS[index])[0];
  dialog.setAttribute('aria-label', frame.title);
  frame.crossData = {
    index, lang:locale(), theme:H.dataset.theme,
    captions:HS.map(copyFor), labels:controls[locale()] || controls.en
  };
  let ready = false;
  const fallback = () => {
    if (!ready && dialog.open) {
      dialog.close();
      showCard(index, false, true, true);
    }
  };
  const timeout = setTimeout(fallback, 12000);
  frame.sceneReady = () => {
    ready = true;
    clearTimeout(timeout);
    frame.focus();
  };
  dialog.onclose = () => {
    clearTimeout(timeout);
    dialog.remove();
    hotspots[index].focus({preventScroll:true});
  };
  frame.onerror = fallback;
  frame.src = 'assets/reflections/cross/index.html';
  dialog.append(frame);
  D.body.append(dialog);
  dialog.showModal();
  return true;
}
function showCard(index, keepPosition = false, moveFocus = false, legacy = false) {
  if (!legacy && selected < 0 && showScene(index)) return;
  const wasOpen = selected >= 0;
  const sameCard = wasOpen && primaryDetail(index) === primaryDetail(selected);
  selected = index;
  paintSelection();
  if (sameCard) {
    if (moveFocus) close.focus({preventScroll:true});
    return;
  }
  if (!wasOpen || !keepPosition) anchor = index;
  readDetail(index);
  cross.classList.add('has-selection');
  card.classList.remove('ctsw');
  positionCard(!wasOpen);
  card.inert = false;
  card.classList.add('on');
  cancelAnimationFrame(paintFrame);
  if (wasOpen) paintFrame = requestAnimationFrame(() => card.classList.add('ctsw'));
  revealSelection();
  if (moveFocus) close.focus({preventScroll:true});
}
function hideCard(restoreFocus = false) {
  if (selected < 0) return;
  const button = hotspots[selected];
  selected = -1;
  paintSelection();
  cross.classList.remove('has-selection');
  card.classList.remove('on', 'ctsw');
  if (restoreFocus && card.contains(D.activeElement)) button.focus({preventScroll:true});
  card.inert = true;
  cancelAnimationFrame(paintFrame);
}
function step(direction) {
  const current = sequence.indexOf(primaryDetail(selected));
  const target = sequence[(current + direction + sequence.length) % sequence.length];
  showCard(target, true);
}

previous.addEventListener('click', () => step(-1));
next.addEventListener('click', () => step(1));
close.addEventListener('click', () => hideCard(true));
D.addEventListener('click', event => {
  if (selected >= 0 && !card.contains(event.target) && !event.target.closest('.hs')) hideCard();
});
D.addEventListener('keydown', event => {
  if (selected < 0) return;
  if (event.key === 'Escape') hideCard(true);
  if (!card.contains(event.target) && !cross.contains(event.target)) return;
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    step(event.key === 'ArrowRight' ? 1 : -1);
  }
});
function queuePosition() {
  if (selected < 0 || mobileCard.matches || positionFrame) return;
  positionFrame = requestAnimationFrame(() => {
    positionFrame = 0;
    positionCard(false);
  });
}
addEventListener('resize', queuePosition);
addEventListener('scroll', queuePosition, {passive:true});
mobileCard.addEventListener('change', () => {
  if (selected < 0) return;
  if (mobileCard.matches) revealSelection();
  else positionCard(true);
});
labelControls();
new MutationObserver(() => {
  labelControls();
  if (selected >= 0) {
    readDetail(selected);
    queuePosition();
  }
}).observe(H, {attributes:true, attributeFilter:['lang']});
})();
