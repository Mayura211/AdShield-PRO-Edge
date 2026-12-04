// SPDX-License-Identifier: GPL-3.0-or-later
// Local passive measurement; no changes to video, network, or page UI.
(()=>{
 let enabled=false, current=null, lastKey=null, timer=null;
 const send=(op,extra={})=>chrome.runtime.sendMessage({what:'adshield:'+op,...extra});
 function key(){const u=new URL(location.href);return u.pathname==='/watch'&&u.searchParams.get('v')||null;}
 function stop(){if(timer!==null)clearInterval(timer);timer=null;current=null;}
 function nav(initial=false){if(!enabled)return;const k=key();if(k===lastKey)return;lastKey=k;stop();if(!k)return;
 const s={start:initial?0:performance.now(),candidate:null,at:0,profile:send('profile').catch(()=>({mode:'unknown',experimental:false}))};current=s;
 function finish(status){if(current!==s)return;const ms=Math.round(performance.now()-s.start);stop();s.profile.then(profile=>send('sample',{ms,status,profile})).catch(()=>{});}
 timer=setInterval(()=>{if(key()!==k){nav();return;}if(performance.now()-s.start>60000){finish('timeout');return;}
 const p=document.getElementById('movie_player'),v=p?.querySelector('video.html5-main-video');
 if(!v||p.classList.contains('ad-showing')||p.classList.contains('ad-interrupting')||v.paused||v.seeking||v.readyState<2){s.candidate=null;return;}
 if(s.candidate!==v){s.candidate=v;s.at=v.currentTime;return;}
 if(v.currentTime>s.at+.08)finish('playing');},200);
 }
 function setEnabled(on,initial=false){enabled=on===true;if(!enabled){stop();lastKey=null;return;}nav(initial);}
 chrome.storage.onChanged.addListener((c,a)=>{if(a==='local'&&c.asMonitorEnabled)setEnabled(c.asMonitorEnabled.newValue);});
 document.addEventListener('yt-navigate-finish',()=>nav());window.addEventListener('popstate',()=>nav());
 chrome.storage.local.get('asMonitorEnabled').then(x=>setEnabled(x.asMonitorEnabled===true,true)).catch(()=>{});
})();