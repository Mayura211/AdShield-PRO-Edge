// SPDX-License-Identifier: GPL-3.0-or-later
import {getFilteringMode} from '../js/mode-manager.js';
let queue=Promise.resolve();
chrome.runtime.onMessage.addListener((msg,sender,respond)=>{
 if(typeof msg?.what!=='string'||!msg.what.startsWith('adshield:'))return;
 const op=msg.what.slice(9), yt=sender.tab&&sender.frameId===0&&sender.url?.startsWith('https://www.youtube.com/');
 const ui=sender.url?.startsWith(chrome.runtime.getURL(''));
 if(op==='profile'&&yt){Promise.all([getFilteringMode('www.youtube.com'),chrome.declarativeNetRequest.getEnabledRulesets()]).then(([level,ids])=>respond({mode:['None','Basic','Optimal','Complete'][level]||'unknown',experimental:ids.includes('ublock-experimental')}),()=>respond({mode:'unknown',experimental:false}));return true;}
 if(op==='sample'&&yt){const {ms,status,profile}=msg;if(!Number.isFinite(ms)||ms<0||ms>600000||!['playing','timeout'].includes(status))return;
 queue=queue.catch(()=>{}).then(async()=>{const {asSamples=[],asMonitorEnabled}=await chrome.storage.local.get(['asSamples','asMonitorEnabled']);if(!asMonitorEnabled)return;const mode=['None','Basic','Optimal','Complete'].includes(profile?.mode)?profile.mode:'unknown';asSamples.push({ms:Math.round(ms),status,mode,experimental:profile?.experimental===true,time:Date.now()});await chrome.storage.local.set({asSamples:asSamples.slice(-300)});});
 }else if(op==='clear'&&ui){queue=queue.catch(()=>{}).then(()=>chrome.storage.local.set({asSamples:[]}));}else return;
 queue.then(()=>respond({ok:true}),()=>respond({ok:false}));return true;
});