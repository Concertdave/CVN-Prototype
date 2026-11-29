
const sessionTarget=new Date("2026-12-15T18:00:00-06:00").getTime();
function updateSessionCountdown(){const el=document.getElementById("session-countdown");if(!el)return;const remaining=sessionTarget-Date.now();if(remaining<=0){el.innerHTML='<span class="countdown-label">THE LISTENING SESSION IS UNDERWAY</span>';return;}const days=Math.floor(remaining/86400000),hours=Math.floor((remaining%86400000)/3600000),minutes=Math.floor((remaining%3600000)/60000),seconds=Math.floor((remaining%60000)/1000);document.getElementById("countdown-days").textContent=String(days).padStart(2,"0");document.getElementById("countdown-hours").textContent=String(hours).padStart(2,"0");document.getElementById("countdown-minutes").textContent=String(minutes).padStart(2,"0");document.getElementById("countdown-seconds").textContent=String(seconds).padStart(2,"0");}
updateSessionCountdown();setInterval(updateSessionCountdown,1000);

const tracks = [
{kind:"special",label:"PRE-SHOW MUSIC",artist:"Charlie XCX",title:"Wuthering Heights Soundtrack",album:"Soundtrack · 2026"},
{artist:"Giorgio Moroder",title:"E=MC2",album:"E=MC2 · 1979"},
{artist:"Louis Prima",title:"Sing, Sing, Sing",album:"The Best – The Wildest · 2018 (orig. rel. 1936)"},
{artist:"Roxy Music",title:"Jealous Guy",album:"Jealous Guy · 1981"},
{artist:"Samara Joy",title:"Guess Who I Saw Today",album:"Linger Awhile · 2022"},
{artist:"Between The Buried And Me",title:"Monochrome",album:"Colors II · 2021"},
{artist:"Nina Simone",title:"I Put A Spell On You",album:"I Put a Spell on You · 1965"},
{artist:"Deep Blue Something",title:"Will You Wait",album:"Lunar Phase · 2025"},
{artist:"Roxy Music",title:"Avalon",album:"Avalon · 1982"},
{artist:"Louis Armstrong",title:"St James Infirmary",album:"Satchmo Plays King Oliver · 1960"},
{artist:"Glass Beams",title:"Horizon/Mahal",album:"Mahal · 2024"},
{artist:"Olivia Rodrigo",title:"Cigarette Smoke",album:"You Seem Pretty Sad for a Girl So in Love · 2026"},
{artist:"ZZ Top",title:"La Grange",album:"Tres Hombres · 1973"},
{artist:"Arcade Fire",title:"The Suburbs",album:"The Suburbs · 2010"},
{artist:"Georges Garvarentz",title:"Haschisch Party",album:"Un Beau Monstre · 1971"},
{artist:"The Psychedelic Porn Crumpets",title:"Mr & Mrs Misanthrope",album:"Fronzoli · 2023"},
{artist:"Boards of Canada",title:"Roygbiv",album:"Boc Maxima · 1996"},
{artist:"Mal Waldron",title:"Warm Canto",album:"The Quest · 1962"},
{artist:"Rusty Wier",title:"Black Hat Saloon",album:"Black Hat Saloon · 1976"},
{artist:"Blond Redhead",title:"Before",album:"Sit Down for Dinner · 2023"},
{artist:"Viagra Boys",title:"Worms",album:"Street Worms · 2018"},
{artist:"Dave Grusin",title:"Condor!",album:"Three Days of the Condor · 1975"},
{artist:"David Byrne & Fatboy Slim",title:"Every Drop of Rain",album:"Here Lies Love · 2010"},
{artist:"Frank Sinatra w/ Count Basie",title:"You Make Me Feel So Young",album:"Sinatra at the Sands · 1966"},
{artist:"Lana Del Ray",title:"Say Yes to Heaven",album:"Say Yes to Heaven · 2023"},
{artist:"54 Ultra",title:"Where Are You",album:"First Works · 2025"},
{artist:"Akira Yamaoka",title:"Lament of Heaven’s Night",album:"Silent Hill 2: Original Soundtrack · 2009"},
{kind:"special",label:"EXIT MUSIC",artist:"Angine de Poitrine",title:"Vol. II",album:"2026"}
];
const modal=document.getElementById("playlist-modal"),list=document.getElementById("playlist-list"),openButton=document.getElementById("open-playlist");let previousFocus;
const artworkCache=new Map();
function discogsSearchUrl(track){const query=[track.artist,track.album.split(" · ")[0]].join(" ");return "https://www.discogs.com/search/?"+new URLSearchParams({q:query,type:"release",country:"US"}).toString();}
function requestItunes(params){return new Promise((resolve,reject)=>{const callback="itunesArtwork_"+Math.random().toString(36).slice(2);const script=document.createElement("script");const cleanup=()=>{delete window[callback];script.remove();};const timer=setTimeout(()=>{cleanup();reject(new Error("Artwork lookup timed out"));},12000);window[callback]=data=>{clearTimeout(timer);cleanup();resolve(data);};script.onerror=()=>{clearTimeout(timer);cleanup();reject(new Error("Artwork lookup failed"));};script.src="https://itunes.apple.com/search?"+new URLSearchParams({...params,callback}).toString();document.head.appendChild(script);});}
async function findArtwork(track){const key=track.artist+"|"+track.album;if(artworkCache.has(key))return artworkCache.get(key);const album=track.album.split(" · ")[0];const norm=s=>(s||"").normalize("NFKD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");const artist=norm(track.artist),wanted=norm(album);const request=(async()=>{try{const data=await requestItunes({term:track.artist+" "+album,entity:"album",limit:"25"});const results=data?.results||[];const scored=results.map(item=>{const a=norm(item.artistName),c=norm(item.collectionName);return {...item,score:(a===artist?5:a.includes(artist)||artist.includes(a)?3:0)+(c===wanted?6:c.includes(wanted)||wanted.includes(c)?4:0)};}).sort((a,b)=>b.score-a.score);const match=scored[0];return match&&match.score>=5?match.artworkUrl100?.replace(/100x100bb/,"600x600bb"):null;}catch(error){return null;}})();artworkCache.set(key,request);return request;}
function renderPlaylist(){list.innerHTML=tracks.map((track,index)=>{const special=track.kind==="special",number=special?"":String(index).padStart(2,"0"),label=special?track.label:track.artist.split(" ").slice(0,2).join(" ");return `<article class="track ${special?"special":""}"><span class="track-number">${number}</span><a class="track-art-link" href="${discogsSearchUrl(track)}" target="_blank" rel="noopener noreferrer" aria-label="Find ${track.artist} — ${track.album} on Discogs, prioritizing US releases"><div class="track-art"><span class="art-placeholder">${label}</span></div></a><div class="track-details">${special?`<div class="card-category">${track.label}</div>`:""}<div class="track-artist">${track.artist}</div><div class="track-title">${track.title}</div><div class="track-album">${track.album}</div><a class="track-discogs-link" href="${discogsSearchUrl(track)}" target="_blank" rel="noopener noreferrer">Find US release on Discogs ↗</a></div></article>`;}).join("");tracks.forEach(async(track,index)=>{if(track.kind==="special")return;const art=list.querySelectorAll(".track-art")[index];if(!art)return;const src=await findArtwork(track);if(!src||!art.isConnected)return;const img=document.createElement("img");img.src=src;img.alt=track.artist+" — "+track.album+" cover artwork";img.loading="lazy";img.onerror=()=>img.remove();art.replaceChildren(img);});}

function openModal(){previousFocus=document.activeElement;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";modal.querySelector(".close-modal").focus();}
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";if(previousFocus)previousFocus.focus();}
renderPlaylist();openButton.addEventListener("click",openModal);modal.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click",closeModal));document.addEventListener("keydown",event=>{if(event.key==="Escape"&&modal.classList.contains("open"))closeModal();});
const menuToggle=document.querySelector(".menu-toggle");menuToggle.addEventListener("click",()=>{const expanded=menuToggle.getAttribute("aria-expanded")==="true";menuToggle.setAttribute("aria-expanded",String(!expanded));const nav=document.querySelector(".main-nav");nav.style.display=expanded?"":"flex";nav.style.position=expanded?"":"absolute";nav.style.top=expanded?"":"68px";nav.style.left=expanded?"":"0";nav.style.right=expanded?"":"0";nav.style.padding=expanded?"":"22px 7%";nav.style.background=expanded?"":"var(--paper)";nav.style.zIndex=expanded?"":"5";nav.style.flexDirection=expanded?"":"column";});