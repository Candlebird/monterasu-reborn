(function(){
var q=document.getElementById('q'),box=document.getElementById('results'),idx=null,sel=-1,waiting=null;
function load(cb){if(idx){cb();return}if(waiting){waiting.push(cb);return}waiting=[cb];var s=document.createElement('script');s.src='search-index.js';
s.onload=function(){idx=window.WIKI_INDEX||[];var w=waiting;waiting=[];w.forEach(function(f){f()})};document.head.appendChild(s)}
function norm(s){return s.toLowerCase()}
function run(){var v=norm(q.value.trim());if(!v){box.hidden=true;return}var words=v.split(/\s+/),hits=[];
for(var i=0;i<idx.length;i++){var e=idx[i],t=norm(e[0]),x=norm(e[3]),ok=true,score=0;
for(var w=0;w<words.length;w++){var a=t.indexOf(words[w]);if(a>=0){score+=a===0?30:20}else if(x.indexOf(words[w])>=0){score+=2}else{ok=false;break}}
if(ok){if(t===v)score+=50;score-=e[0].length/40;hits.push([score,e])}}
hits.sort(function(a,b){return b[0]-a[0]});hits=hits.slice(0,14);sel=-1;
box.innerHTML=hits.length?'':'<a>No results</a>';
hits.forEach(function(h){var e=h[1],a=document.createElement('a');a.href=e[1];
var x=e[3],p=norm(x).indexOf(words[0]),snip=p>40?'... '+x.substr(p-40,110):x.substr(0,110);
a.innerHTML='';var b=document.createElement('b');b.textContent=e[0];a.appendChild(b);var sm=document.createElement('small');sm.textContent=e[2]+(snip?' - '+snip:'');a.appendChild(sm);box.appendChild(a)});
box.hidden=false}
q.addEventListener('focus',function(){load(function(){})});
q.addEventListener('input',function(){load(run)});
q.addEventListener('keydown',function(ev){var as=box.querySelectorAll('a[href]');if(ev.key==='ArrowDown'||ev.key==='ArrowUp'){ev.preventDefault();
sel=(sel+(ev.key==='ArrowDown'?1:-1)+as.length)%as.length;as.forEach(function(a,i){a.className=i===sel?'sel':''})}
else if(ev.key==='Enter'){var a=as[sel>=0?sel:0];if(a)location.href=a.href}else if(ev.key==='Escape'){box.hidden=true;q.blur()}});
document.addEventListener('click',function(ev){if(!ev.target.closest('.search'))box.hidden=true});
document.addEventListener('keydown',function(ev){if(ev.key==='/'&&document.activeElement!==q){ev.preventDefault();q.focus()}});
})();
