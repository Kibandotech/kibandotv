let channels = [
  {num:"001", name:"NTV Uganda LIVE", cat:"Live TV", img:"https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200", type:"youtube", video:"https://www.youtube.com/embed/live_stream?channel=UCb3Tg4w2J7b9Z5K5a5Z5K5A", youtube:"https://www.youtube.com/@ntvuganda/live", desc:"NTV News, Entertainment"},
  {num:"002", name:"NBS Television LIVE", cat:"Live TV", img:"https://images.unsplash.com/photo-1495020689067-958852a7765e?w=200", type:"youtube", video:"https://www.youtube.com/embed/live_stream?channel=UCb3Tg4w2J7b9Z5K5a5Z5K5A", youtube:"https://www.youtube.com/@nbstvuganda/live", desc:"NBS Live, Morning Breeze"},
  {num:"003", name:"Bukedde TV LIVE", cat:"Live TV", img:"https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=200", type:"youtube", video:"https://www.youtube.com/embed/live_stream?channel=UCb3Tg4w2J7b9Z5K5a5Z5K5A", youtube:"https://www.youtube.com/@BukeddeTV/live", desc:"Agataliko Nfuufu, Luganda"},
  {num:"004", name:"UBC TV Uganda", cat:"Live TV", img:"https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200", type:"youtube", video:"https://www.youtube.com/embed/live_stream?channel=UCb3Tg4w2J7b9Z5K5a5Z5K5A", youtube:"https://www.youtube.com/@ubctvuganda/live", desc:"National TV - News & Sports"},
  {num:"005", name:"Spark TV Uganda", cat:"Live TV", img:"https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=200", type:"youtube", video:"https://www.youtube.com/embed/live_stream?channel=UCb3Tg4w2J7b9Z5K5a5Z5K5A", youtube:"https://www.youtube.com/@sparktvuganda/live", desc:"Spark TV - Music, Drama"},
  {num:"006", name:"Kibando Sports HD", cat:"Sports", img:"https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=200", type:"video", video:"https://www.w3schools.com/html/mov_bbb.mp4", desc:"Live Football - Man United vs Arsenal"},
  {num:"007", name:"Premier League TV", cat:"Sports", img:"https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=200", type:"youtube", video:"https://www.youtube.com/embed/live_stream?channel=UCb3Tg4w2J7b9Z5K5a5Z5K5A", youtube:"https://www.youtube.com/@premierleague/live", desc:"Highlights & Analysis"},
  {num:"008", name:"FUFA TV - Uganda Football", cat:"Sports", img:"https://images.unsplash.com/photo-1579952363873-27f3bade9f55?w=200", type:"youtube", video:"https://www.youtube.com/embed/live_stream?channel=UCb3Tg4w2J7b9Z5K5a5Z5K5A", youtube:"https://www.youtube.com/@FUFA-TV/live", desc:"Uganda Premier League Live"},
  {num:"009", name:"BBC News LIVE", cat:"News", img:"https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200", type:"youtube", video:"https://www.youtube.com/embed/live_stream?channel=UC16niRr50-MSBwiO3YDb3RA", youtube:"https://www.youtube.com/@BBCNews/live", desc:"World News 24/7"},
  {num:"010", name:"Al Jazeera LIVE", cat:"News", img:"https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=200", type:"youtube", video:"https://www.youtube.com/embed/live_stream?channel=UCNye-wNBqNL5ZzHSJj3l8Bg", youtube:"https://www.youtube.com/@aljazeeraenglish/live", desc:"Al Jazeera English Live"},
  {num:"011", name:"Kibando Movies", cat:"Movies", img:"https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=200", type:"video", video:"https://www.w3schools.com/html/mov_bbb.mp4", desc:"African Movies 24/7"},
  {num:"012", name:"Nollywood Movies", cat:"Movies", img:"https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=200", type:"video", video:"https://www.w3schools.com/html/mov_bbb.mp4", desc:"Nollywood Love Stories"},
  {num:"013", name:"Kibando Music", cat:"Music", img:"https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200", type:"video", video:"https://www.w3schools.com/html/mov_bbb.mp4", desc:"Eddy Kenzo, Afrobeats"},
  {num:"014", name:"Trace Mziki TV", cat:"Music", img:"https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=200", type:"youtube", video:"https://www.youtube.com/embed/live_stream?channel=UCb3Tg4w2J7b9Z5K5a5Z5K5A", youtube:"https://www.youtube.com/@TraceMziki/live", desc:"African Music Videos"},
  {num:"015", name:"Kibando Kids", cat:"Cartoon", img:"https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=200", type:"video", video:"https://www.w3schools.com/html/mov_bbb.mp4", desc:"Tom & Jerry, Kids Learning"},
  {num:"016", name:"Gospel TV LIVE", cat:"Religion", img:"https://images.unsplash.com/photo-1438032005730-c779502df39b?w=200", type:"youtube", video:"https://www.youtube.com/embed/live_stream?channel=UCb3Tg4w2J7b9Z5K5a5Z5K5A", youtube:"https://www.youtube.com/@DaystarTelevisionNetwork/live", desc:"Sunday Service LIVE"},
  {num:"017", name:"Worship & Praise", cat:"Religion", img:"https://images.unsplash.com/photo-1507692049790-de58290a4334?w=200", type:"video", video:"https://www.w3schools.com/html/mov_bbb.mp4", desc:"Gospel Music 24/7"},
  {num:"101", name:"Capital FM 91.3", cat:"Radio", img:"https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=200", type:"radio", video:"https://stream.capitalfm.co.ug/capitalfm", desc:"Capital FM - Music, News, Talk"},
  {num:"102", name:"Radio Simba 97.3", cat:"Radio", img:"https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=200", type:"radio", video:"https://stream.radiosimba.ug/radiosimba", desc:"Simba - Luganda Entertainment"},
  {num:"103", name:"CBS FM 88.8", cat:"Radio", img:"https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=200", type:"radio", video:"https://stream.cbsfm.ug/cbs", desc:"CBS - Buganda, News, Music"},
  {num:"104", name:"Galaxy FM 100.2", cat:"Radio", img:"https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=200", type:"radio", video:"https://stream.galaxyfm.co.ug/galaxy", desc:"Galaxy FM - Zzina, Music"},
  {num:"105", name:"X FM 94.8", cat:"Radio", img:"https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=200", type:"radio", video:"https://stream.xfm.co.ug/xfm", desc:"X FM - Rock, Pop, Youth"},
  {num:"106", name:"NRG Radio Uganda", cat:"Radio", img:"https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=200", type:"radio", video:"https://stream.nrgradiouganda.com/nrg", desc:"NRG - Hits, Entertainment"},
  {num:"107", name:"Kibando Radio", cat:"Radio", img:"https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=200", type:"radio", video:"https://www.w3schools.com/html/horse.mp3", desc:"Kibando Radio - Gospel, Talk, Music"},
  {num:"108", name:"BBC World Service", cat:"Radio", img:"https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=200", type:"radio", video:"https://stream.live.vc.bbcmedia.co.uk/bbc_world_service", desc:"BBC World Service - World News"},
];

let currentCh = channels[0];
let currentFilter = 'All';
let isRadioPlaying = true;

function renderChannels(){
  let list = channels.filter(c => (currentFilter=='All' || c.cat==currentFilter));
  let search = document.getElementById('searchInput').value.toLowerCase();
  if(search) list = list.filter(c=>c.name.toLowerCase().includes(search));
  document.getElementById('chCount').innerText = '('+list.length+')';
  document.getElementById('channelGrid').innerHTML = list.map(c=>`
    <div class="ch-card ${c.num==currentCh.num?'active':''}" onclick="selectChannel('${c.num}')">
      <span class="ch-num">${c.num}</span>
      <img src="${c.img}">
      <div><h4>${c.name} 🔴 LIVE</h4><p>${c.cat} • ${c.desc}</p></div>
    </div>`).join('');
  document.getElementById('movieRow').innerHTML = channels.filter(c=>c.cat=='Movies').map(c=>`<div class="movie-card" onclick="selectChannel('${c.num}')"><img src="${c.img}"><div><h4>${c.name}</h4><p>${c.desc}</p></div></div>`).join('');
  document.getElementById('musicRow').innerHTML = channels.filter(c=>c.cat=='Music').map(c=>`<div class="movie-card" onclick="selectChannel('${c.num}')"><img src="${c.img}"><div><h4>${c.name}</h4><p>${c.desc}</p></div></div>`).join('');
  document.getElementById('kidsRow').innerHTML = channels.filter(c=>c.cat=='Cartoon').map(c=>`<div class="movie-card" onclick="selectChannel('${c.num}')"><img src="${c.img}"><div><h4>${c.name}</h4><p>${c.desc}</p></div></div>`).join('');
  document.getElementById('radioRow').innerHTML = channels.filter(c=>c.cat=='Radio').map(c=>`<div class="movie-card" onclick="selectChannel('${c.num}')"><img src="${c.img}"><div><h4>${c.name}</h4><p>${c.desc}</p></div></div>`).join('');
}
function selectChannel(num){
  currentCh = channels.find(c=>c.num==num);
  document.getElementById('nowTitle').innerText = currentCh.name + ' - ' + currentCh.desc;
  document.getElementById('mainPoster').src = currentCh.img.replace('w=200','w=800');
  document.getElementById('mainVideo').style.display='none';
  document.getElementById('liveFrame').style.display='none';
  document.getElementById('nowPlaying').style.display='block';
  if(currentCh.type=='radio'){
    document.getElementById('radioPlayer').style.display='block';
    document.getElementById('radioName').innerText = currentCh.name;
    document.getElementById('radioDesc').innerText = currentCh.desc;
  } else {
    document.getElementById('radioPlayer').style.display='none';
  }
  renderChannels();
  window.scrollTo(0,0);
}
function playCurrent(){
  if(currentCh.type=='radio'){ playRadio(currentCh); return; }
  document.getElementById('nowPlaying').style.display='none';
  document.getElementById('radioPlayer').style.display='none';
  if(currentCh.type=='youtube'){
    let f = document.getElementById('liveFrame');
    f.style.display='block';
    f.src = currentCh.video + '&autoplay=1&mute=0';
    document.getElementById('mainVideo').style.display='none';
    document.getElementById('mainVideo').pause();
  } else {
    let v = document.getElementById('mainVideo');
    v.style.display='block'; v.src = currentCh.video; v.play();
    document.getElementById('liveFrame').style.display='none';
  }
  if(currentCh.youtube){
    document.getElementById('nowDesc').innerHTML = 'CH '+currentCh.num+' • LIVE • <a href="'+currentCh.youtube+'" target="_blank" style="color:#ffb300">If video does not play, Click Here to Watch on YouTube</a>';
  }
}
function playRadio(ch){
  document.getElementById('nowPlaying').style.display='none';
  document.getElementById('mainVideo').style.display='none';
  document.getElementById('mainVideo').pause();
  document.getElementById('liveFrame').style.display='none';
  document.getElementById('radioPlayer').style.display='block';
  document.getElementById('radioName').innerText = ch.name;
  document.getElementById('radioDesc').innerText = ch.desc;
  document.getElementById('radioImg').src = ch.img;
  let audio = document.getElementById('radioAudio');
  audio.src = ch.video;
  audio.play().catch(e=>{ console.log('Radio needs click'); });
  document.getElementById('radioBtn').innerText = '⏸️';
  isRadioPlaying = true;
  document.getElementById('nowTitle').innerText = '📻 NOW PLAYING RADIO: ' + ch.name + ' - ' + ch.desc;
}
function toggleRadio(){
  let audio = document.getElementById('radioAudio');
  if(isRadioPlaying){ audio.pause(); document.getElementById('radioBtn').innerText='▶️'; isRadioPlaying=false; }
  else{ audio.play(); document.getElementById('radioBtn').innerText='⏸️'; isRadioPlaying=true; }
}
function filterCh(cat, el){
  currentFilter = cat;
  document.querySelectorAll('.tabs button').forEach(b=>b.classList.remove('active'));
  if(el) el.classList.add('active');
  renderChannels();
}
function searchCh(val){ renderChannels(); }
function showHome(){ window.scrollTo(0,0); }
renderChannels();