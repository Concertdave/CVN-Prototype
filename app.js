
const sessionTarget=new Date("2026-12-17T18:00:00-06:00").getTime();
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
const augustTracks = [
{kind:"special",label:"PRE-SHOW MUSIC",artist:"Gem Club",title:"In Roses",album:"In Roses · 2014"},
{artist:"Black Country, New Road",title:"Chaos Space Marine",album:"Ants From Up There · 2022"},
{artist:"Duke Ellington and John Coltrane",title:"In A Sentimental Mood",album:"Duke Ellington & John Coltrane · 1963"},
{artist:"Thelonious Monk",title:"Epistrophy",album:"Monk: Palo Alto · recorded 1968, first released 2020"},
{artist:"Dijon",title:"Scratching / Many Times",album:"Absolutely · 2021"},
{artist:"Rise Against",title:"Collapse (Post-Amerika)",album:"Appeal To Reason · 2008"},
{artist:"New York Pro Musica",title:"Cantina CLXVI",album:"Medieval Roots · 1971"},
{artist:"Tom Tom Club",title:"Wordy Rappinghood",album:"Tom Tom Club · 1981"},
{artist:"Anthony Phillips",title:"God If I Saw Her Now",album:"The Geese & The Ghost · 1977"},
{artist:"Silvio Rodriguez",title:"Unicornio",album:"Canciones Urgentes · 1991"},
{artist:"Ivo Pogorelich",title:"1. Ondine. Lent",album:"Ravel: Gaspard de la Nuit · 1983"},
{artist:"Stevie Ray Vaughan",title:"Couldn’t Stand The Weather",album:"Couldn’t Stand The Weather · 1984"},
{artist:"Dire Straits",title:"Follow Me Home",album:"Communique · 1979"},
{artist:"Little River Band",title:"Reminiscing",album:"Sleeper Catcher · 1978"},
{artist:"Herbie Hancock",title:"Maiden Voyage",album:"The Best of Herbie Hancock (Blue Note) · 1975; originally released 1965"},
{kind:"special",label:"EXIT MUSIC",artist:"Kishi Bashi",title:"Lighght",album:"Lighght · 2014"}
];

const aprilTracks = [
{kind:"special",label:"PRE-SHOW MUSIC",artist:"Olivia Dean",title:"The Art of Loving",album:"The Art of Loving · 2025"},
{artist:"Magdelana Bay",title:"Death & Romance",album:"Imaginal Disk · 2024"},
{artist:"Miles Davis",title:"Saeta",album:"Sketches of Spain · 1960"},
{artist:"Herb Alpert",title:"Beyond the Rain",album:"Rise · 1979"},
{artist:"Billy Joe Walker, Jr.",title:"The Flower Song",album:"Treehouse · 1987"},
{artist:"Queen",title:"Teo Torriatte (Let Us Cling Together)",album:"A Day At The Races · 1976"},
{artist:"Superorganism",title:"Something For Your M.I.N.D.",album:"Superorganism · 2018"},
{artist:"Dave Mason",title:"Sad And Deep As You",album:"Alone Together · 1970"},
{artist:"Grace Jones",title:"Pull Up to the Bumper (7” Edit)",album:"Island Life · 1985"},
{artist:"John Lee Hooker",title:"Tupelo (Live)",album:"The Cream · 1978"},
{artist:"David Bowie",title:"Heroes",album:"Heroes · 1977"},
{artist:"Five Seconds of Summer",title:"Blender",album:"5SOS5 (Deluxe Edition) · 2022"},
{artist:"Parcels",title:"Overnight",album:"Live Vol. 1 · 2020"},
{artist:"Lawrence Brown & Mike Curb",title:"Pursuit",album:"Mary Jane (Original Motion Picture Soundtrack) · 1968"},
{artist:"Neko Case",title:"Man",album:"The Worse Things Get, the Harder I Fight, the Harder I Fight, the More I Love You · 2013"},
{artist:"The Seatbelts",title:"Tank!",album:"Cowboy Beebop · 1998"},
{artist:"D’Angelo and the Vanguard",title:"Really Love",album:"Black Messiah · 2014"},
{artist:"Cedar",title:"Transcendence",album:""},
{artist:"Medium Build",title:"I Never Learned To Dance",album:"Health · 2022"},
{artist:"Floating Points",title:"Movement 6",album:"Promises · 2021"},
{artist:"Prince",title:"Mountains",album:"Parade · 1986"},
{artist:"Gene Ammons",title:"Skylark",album:"The Soulful Moods of Gene Ammons · 1962"},
{artist:"Pink Floyd",title:"Careful With That Axe, Eugene",album:"Live at Pompeii · 1972"},
{artist:"Donny Hathaway",title:"The Ghetto",album:"Live · 1971"},
{artist:"Sam Cooke",title:"Bring It On Home To Me",album:"Live at the Harlem Square Club · 1963"},
{kind:"special",label:"EXIT MUSIC",artist:"Chet Baker",title:"Chet",album:"Chet · 1959"}
];
const marchTracks = [
{kind:"special",label:"PRE-SHOW MUSIC",artist:"Land of Talk",title:"Cloak & Cypher",album:"Cloak & Cypher · 2010"},
{artist:"Hubert Laws",title:"Feelin’ Alright",album:"Crying Song · 1969"},
{artist:"Darlingside",title:"The Ancestor",album:"Pilot Machines · 2012"},
{artist:"Leroy Carr",title:"Rocks In My Bed",album:"Symposium in Blues · 1966"},
{artist:"The Command All-Stars",title:"Theme From Polovetzian Dances",album:"Persuasive Percussion Volume 3 · 1960"},
{artist:"Chris Isaak",title:"Wicked Game",album:"Heart Shaped World · 1989"},
{artist:"Santana",title:"Taboo",album:"Santana III · 1971"},
{artist:"Harry Connick, Jr.",title:"Don’t Get Around Much Anymore",album:"When Harry Met Sally… · 1989"},
{artist:"Yoshihiro Matsuura",title:"Your Your Baby (Reprise)",album:"This Time For You · 1985"},
{artist:"Berlioz",title:"Jazz Is For Ordinary People",album:"Jazz Is For Ordinary People · 2023"},
{artist:"Ninajirachi",title:"Infohazard",album:"I Love My Computer · 2025"},
{artist:"T-Rex",title:"Jeepster",album:"Electric Warrior · 1971"},
{artist:"Comus",title:"Song to Comus",album:"First Utterance · 1971"},
{artist:"M83",title:"Go",album:"Junk · 2016"},
{artist:"The Pointer Sisters",title:"Yes We Can Can",album:"The Pointer Sisters · 1973"},
{artist:"The Black Keys",title:"Little Black Submarines",album:"El Camino · 2011"},
{artist:"Bernie Worrell",title:"Hold On",album:"All The Woo In The World · 1978"},
{artist:"The Dells",title:"Plastic People",album:"Face To Face · 1978"},
{artist:"Strawberry Alarm Clock",title:"I’m Comin’ Home",album:"Beyond The Valley Of The Dolls · 1970"},
{artist:"The Marías",title:"No One Noticed",album:"Submarine · 2024"},
{artist:"Fenomenon",title:"Solara",album:"Pacific Memories: the early tapes · 2006"},
{artist:"UNT One O’Clock Lab Band",title:"Dizzyland",album:"Lab 2017 · 2017"},
{artist:"Arctic Monkeys",title:"Arabella",album:"AM · 2013"},
{artist:"Racing Mount Pleasant",title:"Call It Easy",album:"Racing Mount Pleasant · 2025"}
];

const julyTracks = [
  {
    "kind": "special",
    "label": "PRE-SHOW MUSIC",
    "artist": "Billie Eilish",
    "title": "HIT ME HARD AND FAST Live",
    "album": "2026"
  },
  {
    "artist": "Sam Smith",
    "title": "I’m Not The Only One",
    "album": "In the Lonely Hour · 2014"
  },
  {
    "artist": "Jazzanova",
    "title": "No Use",
    "album": "Jazzanova Studio Live Session – Little Big Beat Studios · 2025"
  },
  {
    "artist": "Masayoshi Takanaka",
    "title": "Finger Dancin’",
    "album": "Finger Dancin’ · 1980"
  },
  {
    "artist": "Melody Gardot",
    "title": "Morning Sun",
    "album": "The Essential Melody Gardot · 2024"
  },
  {
    "artist": "City and Colour",
    "title": "The Hurry and the Harm",
    "album": "The Hurry and the Harm · 2013"
  },
  {
    "artist": "Shandi Sinnamon",
    "title": "He’s a Dream",
    "album": "Flashdance · 1983"
  },
  {
    "artist": "Gentle Giant",
    "title": "Why Not",
    "album": "Gentle Giant · 1970"
  },
  {
    "artist": "L’I’mpératrice",
    "title": "Off to the Side",
    "album": "Tako Tsubo · 2021"
  },
  {
    "artist": "Stevie Ray Vaughan",
    "title": "Tin Pan Alley",
    "album": "Couldn’t Stand the Weather · 1984"
  },
  {
    "artist": "Linda Ronstadt",
    "title": "Skylark",
    "album": "Lush Life · 1984"
  },
  {
    "artist": "Pearl Jam",
    "title": "Jeremy",
    "album": "Ten · 1991"
  },
  {
    "artist": "The Partridge Family",
    "title": "I Think I Love You",
    "album": "The Partridge Family Album · 1970"
  },
  {
    "artist": "Say Anything",
    "title": "Woe",
    "album": "…Is A Real Boy · 2004"
  },
  {
    "artist": "Riz Ortolani",
    "title": "Brutes and Savages (Overture)",
    "album": "Brutes and Savages · 1978"
  },
  {
    "artist": "Cassandra Jenkins",
    "title": "Hard Drive",
    "album": "An Overview on Phenomenal Nature · 2021"
  },
  {
    "artist": "Blondshell",
    "title": "Kiss City",
    "album": "Blondshell · 2023"
  },
  {
    "artist": "Blood Incantation",
    "title": "Inner Paths",
    "album": "Hidden History of the Human Race · 2019"
  },
  {
    "artist": "My Chemical Romance",
    "title": "Early Sunsets Over Monroeville",
    "album": "I Brought You My Bullets, You Brought Me Your Love · 2002"
  },
  {
    "artist": "Depeche Mode",
    "title": "Everything Counts",
    "album": "Construction Time Again · 1983"
  },
  {
    "artist": "Johnny “Guitar” Watson",
    "title": "Superman Lover",
    "album": "Ain’t That A Bitch · 1976"
  },
  {
    "artist": "Marvin Gaye",
    "title": "Let’s Get It On",
    "album": "Let’s Get It On · 1973"
  },
  {
    "artist": "Rush",
    "title": "The Analog Kid",
    "album": "Signals · 1982"
  },
  {
    "artist": "Collective Soul",
    "title": "Compliment",
    "album": "Dosage · 1999"
  },
  {
    "artist": "Les Reed",
    "title": "Girl on a Motorcycle",
    "album": "Girl on a Motorcycle · 1966"
  },
  {
    "artist": "Radiohead",
    "title": "Lift",
    "album": "OK Computer OKNOTOK 1997 2017 · 2017"
  },
  {
    "artist": "Khruangbin",
    "title": "First Class",
    "album": "Mordechai · 2020"
  },
  {
    "kind": "special",
    "label": "EXIT MUSIC",
    "artist": "Balmorhea",
    "title": "Clear Language",
    "album": "2017"
  }
];

const sampleComments = {"june":[{"author":"Mara","initial":"M","message":"That Nina Simone track was something else. You could hear a pin drop. I don't think anyone wanted it to end.","replies":[{"author":"Elliot","initial":"E","message":"The piano sits behind her beautifully."},{"author":"Tess","initial":"T","message":"I went home and played the whole album. What a record."},{"author":"Jon","initial":"J","message":"My favorite moment of the night, too."},{"author":"Mara","initial":"M","message":"The arrangement keeps building without feeling overdone."},{"author":"Cal","initial":"C","message":"Adding this one to my next record-store hunt."}]},{"author":"Chris","initial":"C","message":"Man, Avalon never gets old. Such a great late-night record. It sounded especially good through that system."},{"author":"Dana","initial":"D","message":"That ZZ Top bass line! Tres Hombres sounded huge."},{"author":"Alex","initial":"A","message":"Samara Joy was a nice surprise. What a voice."},{"author":"Renee","initial":"R","message":"Hadn't heard Boc Maxima before. Roygbiv totally pulled me in."},{"author":"Paul","initial":"P","message":"Sinatra at the Sands is just a good time. Loved that one."},{"author":"Jamie","initial":"J","message":"That Mal Waldron tune sent me straight to Discogs when I got home."},{"author":"Morgan","initial":"M","message":"The Suburbs still hits. Great hearing it on the big rig."},{"author":"Lee","initial":"L","message":"Love when Nina Simone shows up in a playlist. Always stops me in my tracks."}],"july":[{"author":"Nina","initial":"N","message":"Finger Dancin’ was so much fun. That guitar tone is ridiculous. I was smiling the whole time it played.","replies":[{"author":"Nina","initial":"N","message":"I know! That guitar just makes you grin."},{"author":"Rob","initial":"R","message":"Takanaka is always a good time. I need more of his records."},{"author":"Megan","initial":"M","message":"Same here. The whole album is such a mood."},{"author":"Drew","initial":"D","message":"That would sound great on a sunny afternoon."},{"author":"Pat","initial":"P","message":"Adding it to my wantlist now."}]},{"author":"Rob","initial":"R","message":"Tin Pan Alley sounded fantastic. Stevie Ray just lets it breathe. That slow build really got me."},{"author":"Megan","initial":"M","message":"Lush Life is such a beautiful record. Skylark got me."},{"author":"Drew","initial":"D","message":"Forgot how good Ten is. Jeremy really filled the room."},{"author":"Chris","initial":"C","message":"That L’Imperatrice track was new to me. Going to check out the whole album."},{"author":"Sofia","initial":"S","message":"Hard Drive is one of those songs that sneaks up on you."},{"author":"Ben","initial":"B","message":"Construction Time Again is due for a spin at my place."},{"author":"Ari","initial":"A","message":"That bass on Let’s Get It On. Come on. So good."},{"author":"Kelly","initial":"K","message":"Signals is a favorite. The Analog Kid never disappoints."},{"author":"Pat","initial":"P","message":"First Class was a perfect way to wrap things up."}],"august":[{"author":"Will","initial":"W","message":"Maiden Voyage was such a cool way to settle into the evening. It gave the room a chance to settle in. I could have listened to another ten minutes.","replies":[{"author":"Will","initial":"W","message":"That tune just pulls you right in, doesn't it?"},{"author":"Jules","initial":"J","message":"I love how relaxed the whole performance feels."},{"author":"Sam","initial":"S","message":"Coltrane’s tone on this one is unreal."},{"author":"Erin","initial":"E","message":"Been meaning to spend more time with this album."},{"author":"Lena","initial":"L","message":"It’s going straight onto my weekend listening pile."}]},{"author":"Jules","initial":"J","message":"That Ellington and Coltrane album is magic. Simple as that. Those two playing together never gets old."},{"author":"Sam","initial":"S","message":"Stevie Ray sounded massive. Loved hearing that one."},{"author":"Erin","initial":"E","message":"Had never spent much time with The Geese & The Ghost. Really liked it."},{"author":"Mike","initial":"M","message":"Communiqué doesn't get enough love. Great pick."},{"author":"Tara","initial":"T","message":"Wordy Rappinghood still makes me smile. What a track."},{"author":"Noah","initial":"N","message":"Ondine was wild. You could hear so much going on."},{"author":"Beth","initial":"B","message":"Chaos Space Marine sounded huge. That record is packed with stuff."},{"author":"Owen","initial":"O","message":"Little River Band! Didn't expect that one, but it worked."},{"author":"Lena","initial":"L","message":"Medieval Roots was a fun curveball. More of that, please."}],"april":[{"author":"Frank","initial":"F","message":"Sketches of Spain is a stunner. Saeta gave me chills. I need to pull my copy out this weekend.","replies":[{"author":"Frank","initial":"F","message":"That trumpet sound is just gorgeous."},{"author":"Molly","initial":"M","message":"Miles really knew how to set a scene."},{"author":"Evan","initial":"E","message":"I hadn't listened to the whole album in ages. Time to fix that."},{"author":"Rita","initial":"R","message":"The orchestration is so good on a proper system."},{"author":"Pete","initial":"P","message":"Definitely one I'll be pulling off the shelf again."}]},{"author":"Molly","initial":"M","message":"Dave Mason's Alone Together is such a great album. Need to play mine again. It's been sitting on the shelf way too long."},{"author":"Evan","initial":"E","message":"Heroes! Always gets me. That version sounded beautiful."},{"author":"Rita","initial":"R","message":"Black Messiah has so much going on. Really Love was lush."},{"author":"Chris","initial":"C","message":"Parade is full of surprises. Mountains was a fun one."},{"author":"Dylan","initial":"D","message":"Promises is a whole different kind of listening experience. Loved it."},{"author":"Ava","initial":"A","message":"Tank! brought the energy. Couldn't sit still."},{"author":"Gabe","initial":"G","message":"Sam Cooke live is hard to beat. That crowd was right there with us."},{"author":"Nora","initial":"N","message":"Grace Jones always brings the room up a notch."},{"author":"Pete","initial":"P","message":"Careful With That Axe, Eugene was a pretty wild way to finish."}],"march":[{"author":"Lori","initial":"L","message":"Jeepster is just an instant mood. Love that record. It always gets me moving.","replies":[{"author":"Lori","initial":"L","message":"Marc Bolan had that groove figured out."},{"author":"Matt","initial":"M","message":"Right? Such a great opening track."},{"author":"June","initial":"J","message":"The whole album is a blast from start to finish."},{"author":"Derek","initial":"D","message":"Now I have to go give it another spin."},{"author":"Kara","initial":"K","message":"Please do. It holds up so well."}]},{"author":"Matt","initial":"M","message":"Wicked Game sounded so good. That guitar is everything. Chris Isaak's voice really came through."},{"author":"June","initial":"J","message":"Santana III has such a groove. Taboo was a great pick."},{"author":"Derek","initial":"D","message":"Comus was definitely the left turn of the night. In a good way!"},{"author":"Kara","initial":"K","message":"Yes We Can Can got my foot tapping immediately."},{"author":"Ben","initial":"B","message":"Little Black Submarines is such a great build. Loved that one."},{"author":"Mia","initial":"M","message":"No One Noticed is a gorgeous song. The whole Submarine album is worth a listen."},{"author":"Rob","initial":"R","message":"Persuasive Percussion was a fun surprise. That sound is so cool."},{"author":"Tess","initial":"T","message":"Go is such a catchy track. M83 can do no wrong sometimes."},{"author":"Cal","initial":"C","message":"Arabella hit just right. Great way to end that run."}]};
;
const playlists = {
july:{tracks:julyTracks,month:"JULY",year:"2026",count:26,description:"The records and sounds from our July 2026 gathering.",equipment:[["Turntable","McIntosh MT5"],["Cartridge","DS Audio E3 optical cartridge"],["Equalizer","DS Audio E3 equalizer"],["Integrated amplifier","Vinnie Rossi Brama integrated amplifier"],["Speakers","Sonus faber Olympica III (G3)"],["Signal cabling","Transparent signal cabling"]],comments:sampleComments.july},
june:{tracks,month:"JUNE",year:"2026",count:26,description:"A little bit of everything, played loud and listened to closely.",equipment:[["Turntable","Rega NAIA"],["Cartridge","Dynavector Te Kaitora Rua MC"],["Phono preamplifier","Rega Fono MC"],["Amplifier","Rogue Audio Cronus Magnum III"]],comments:sampleComments.june},
august:{tracks:augustTracks,month:"AUGUST",year:"2026",count:14,description:"The records and sounds from our August 2026 gathering.",equipment:[["Turntable","Rega Naia"],["Cartridge","Aphelion"],["Phono stage","Rega Aria"],["Preamplifier","Naim NSC222"],["Power amplifier","Naim NAP250"],["Speakers","ProAc D48"],["Subwoofer","JL Audio Fathom f112"],["Signal cabling","Nordost"]],comments:sampleComments.august},
april:{tracks:aprilTracks,month:"APRIL",year:"2026",count:24,description:"The records and sounds from CVN Listening Room Night 8, April 16, 2026.",equipment:[["Turntable","Linn Klimax LP12"],["Phono preamplifier","Linn Urika I"],["Preamplifier","Audio Research LS-2 tube preamp"],["Power amplifier","Audio Research S-200 stereo amp"],["Speakers","Sonus faber Electa Maxima"],["Subwoofer","Sonus faber Gravis III"],["Signal cabling","Nordost"]],comments:sampleComments.april },
march:{tracks:marchTracks,month:"MARCH",year:"2026",count:23,description:"The records and sounds from CVN Listening Room Night 7, March 19, 2026.",equipment:[["Turntable","Rega Naia"],["Cartridge","Dynavector Te Kaitora Rua"],["Phono preamplifier","Rega Fono MC"],["Preamplifier","Naim NSC222"],["Power amplifier","Naim NAP250"],["Speakers","Wilson Audio SabrinaV"],["Signal cabling","Nordost"]],comments:sampleComments.march}
};
let activePlaylist="june";
const augustPreview=document.querySelector(".august-preview-tracks");

const modal=document.getElementById("playlist-modal"),list=document.getElementById("playlist-list"),openButton=document.getElementById("open-playlist"),augustButton=document.getElementById("open-august-playlist");let previousFocus;
const artworkCache=new Map();
function discogsSearchUrl(track){const query=[track.artist,track.album.split(" · ")[0]].join(" ");return "https://www.discogs.com/search/?"+new URLSearchParams({q:query,type:"release",country:"US"}).toString();}
function requestItunes(params){return new Promise((resolve,reject)=>{const callback="itunesArtwork_"+Math.random().toString(36).slice(2);const script=document.createElement("script");const cleanup=()=>{delete window[callback];script.remove();};const timer=setTimeout(()=>{cleanup();reject(new Error("Artwork lookup timed out"));},12000);window[callback]=data=>{clearTimeout(timer);cleanup();resolve(data);};script.onerror=()=>{clearTimeout(timer);cleanup();reject(new Error("Artwork lookup failed"));};script.src="https://itunes.apple.com/search?"+new URLSearchParams({...params,callback}).toString();document.head.appendChild(script);});}
async function findArtwork(track){
 const key=track.artist+"|"+track.album;
 if(artworkCache.has(key))return artworkCache.get(key);
 const album=track.album.split(" · ")[0];
 const norm=value=>(value||"").normalize("NFKD").replace(/[\\u0300-\\u036f]/g,"").toLowerCase().replace(/[^a-z0-9]/g,"");
 const artist=norm(track.artist),wanted=norm(album);
 const request=(async()=>{
  // Prefer a US Discogs release so the thumbnail reflects the pressing being linked.
  try{
   const params=new URLSearchParams({artist:track.artist,release_title:album,type:"release",country:"US",per_page:"15",sort:"have",sort_order:"desc"});
   const response=await fetch("https://api.discogs.com/database/search?"+params.toString(),{headers:{"Accept":"application/vnd.discogs.v2.discogs+json"}});
   if(response.ok){
    const data=await response.json();
    const results=(data.results||[]).map(item=>{
     const title=norm(item.title);
     const artistMatch=title.includes(artist);
     const albumMatch=title.includes(wanted);
     const usMatch=(item.country||"").toLowerCase()==="us";
     return {...item,score:(artistMatch?4:0)+(albumMatch?5:0)+(usMatch?3:0)+(item.cover_image?1:0)};
    }).filter(item=>item.cover_image&&item.score>=8).sort((a,b)=>b.score-a.score);
    if(results[0]?.cover_image)return results[0].cover_image;
   }
  }catch(error){}
  // iTunes is a fallback when Discogs has no usable US-release artwork.
  try{
   const data=await requestItunes({term:track.artist+" "+album,entity:"album",limit:"25"});
   const results=data?.results||[];
   const scored=results.map(item=>{
    const a=norm(item.artistName),c=norm(item.collectionName);
    return {...item,score:(a===artist?5:a.includes(artist)||artist.includes(a)?3:0)+(c===wanted?6:c.includes(wanted)||wanted.includes(c)?4:0)};
   }).sort((a,b)=>b.score-a.score);
   const match=scored[0];
   return match&&match.score>=5?match.artworkUrl100?.replace(/100x100bb/,"600x600bb"):null;
  }catch(error){return null;}
 })();
 artworkCache.set(key,request);
 return request;
}
// Set this key to the month featured in the Sound of the Night module.
const featuredPlaylistKey="august";
function renderAugustPreview(){
 if(!augustPreview)return;
 const playlist=playlists[featuredPlaylistKey];
 if(!playlist)return;
 const featuredTracks=playlist.tracks;
 const heading=augustPreview.parentElement.querySelector(".august-preview-heading");
 if(heading){
  const labels=heading.querySelectorAll("span");
  if(labels[0])labels[0].textContent="THE "+playlist.month+" PLAYLIST";
  if(labels[1])labels[1].textContent=featuredTracks.length+" TRACKS · INCLUDING PRE-SHOW & EXIT";
 }
 const tracksMarkup=featuredTracks.map((track,index)=>{
  const special=track.kind==="special";
  return `<article class="august-preview-track ${special?"special":""}"><span class="august-preview-number">${special?"•":String(index).padStart(2,"0")}</span><a class="august-preview-art" href="${discogsSearchUrl(track)}" target="_blank" rel="noopener noreferrer" aria-label="Find ${track.artist} — ${track.album} on Discogs"><span class="art-placeholder">${track.artist.split(" ").slice(0,2).join(" ")}</span></a><div class="august-preview-details">${special?`<span class="august-preview-label">${track.label}</span>`:""}<strong>${track.artist} — ${track.title}</strong><span>${track.album}</span></div></article>`;
 }).join("");
 const equipmentMarkup=`<section class="featured-equipment" aria-label="${playlist.month} listening equipment"><div class="featured-equipment-heading"><span>THE LISTENING SETUP</span><span>${playlist.month} ${playlist.year}</span></div><ul class="featured-equipment-list">${playlist.equipment.map(([label,value])=>`<li><span>${label}</span><strong>${value}</strong></li>`).join("")}</ul></section>`;
 augustPreview.innerHTML=tracksMarkup+equipmentMarkup;
 featuredTracks.forEach(async(track,index)=>{
  const art=augustPreview.querySelectorAll(".august-preview-art")[index];
  if(!art||track.kind==="special")return;
  const src=await findArtwork(track);
  if(!src||!art.isConnected)return;
  const img=document.createElement("img");
  img.src=src;img.alt=track.artist+" — "+track.album+" cover";img.loading="lazy";img.onerror=()=>img.remove();art.replaceChildren(img);
 });
}
renderAugustPreview();
function renderPlaylist(){const playlist=playlists[activePlaylist];const activeTracks=playlist.tracks;list.innerHTML=activeTracks.map((track,index)=>{const special=track.kind==="special",number=special?"":String(index).padStart(2,"0"),label=special?track.label:track.artist.split(" ").slice(0,2).join(" ");return `<article class="track ${special?"special":""}"><span class="track-number">${number}</span><a class="track-art-link" href="${discogsSearchUrl(track)}" target="_blank" rel="noopener noreferrer" aria-label="Find ${track.artist} — ${track.album} on Discogs, prioritizing US releases"><div class="track-art"><span class="art-placeholder">${label}</span></div></a><div class="track-details">${special?`<div class="card-category">${track.label}</div>`:""}<div class="track-artist">${track.artist}</div><div class="track-title">${track.title}</div><div class="track-album">${track.album}</div><a class="track-discogs-link" href="${discogsSearchUrl(track)}" target="_blank" rel="noopener noreferrer">Find US release on Discogs ↗</a></div></article>`;}).join("");activeTracks.forEach(async(track,index)=>{if(track.kind==="special")return;const art=list.querySelectorAll(".track-art")[index];if(!art)return;const src=await findArtwork(track);if(!src||!art.isConnected)return;const img=document.createElement("img");img.src=src;img.alt=track.artist+" — "+track.album+" cover artwork";img.loading="lazy";img.onerror=()=>img.remove();art.replaceChildren(img);});}

const prototypePollVotes={};
let pollHasVoted={};
// Seed each monthly poll with 20 stable, simulated votes so the demo has results on first view.
function seededPollRandom(key){
 let seed=Array.from(key).reduce((value,char)=>((value*31)+char.charCodeAt(0))>>>0,2166136261);
 return ()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
}
Object.keys(playlists).forEach(key=>{
 const choices=playlists[key].tracks.filter(track=>track.kind!=="special");
 const random=seededPollRandom(key);
 const counts={};
 for(let vote=0;vote<20;vote++){
  const index=Math.floor(random()*choices.length);
  counts[index]=(counts[index]||0)+1;
 }
 prototypePollVotes[key]=counts;
 try{
  const saved=sessionStorage.getItem("cvn-poll-vote-"+key);
  if(saved!==null&&Number.isInteger(Number(saved))&&Number(saved)>=0&&Number(saved)<choices.length){
   const index=Number(saved);
   counts[index]=(counts[index]||0)+1;
   pollHasVoted[key]=true;
  }
 }catch(error){}
});
function renderPoll(){
 const playlist=playlists[activePlaylist];
 const choices=playlist.tracks.filter(track=>track.kind!=="special");
 const select=document.getElementById("poll-song");
 const button=document.getElementById("submit-poll");
 const feedback=document.getElementById("poll-feedback");
 const results=document.getElementById("poll-results");
 select.innerHTML='<option value="">Select a song…</option>'+choices.map((track,index)=>'<option value="'+index+'">'+track.artist+' — '+track.title+'</option>').join("");
 select.disabled=!!pollHasVoted[activePlaylist];
 button.disabled=!!pollHasVoted[activePlaylist];
 button.textContent=pollHasVoted[activePlaylist]?"Vote submitted":"Cast your vote →";
 feedback.textContent=pollHasVoted[activePlaylist]?"Thanks for weighing in. Your vote has been added to these sample results.":"";
 results.hidden=false;
 const counts=prototypePollVotes[activePlaylist]||{};
 const total=Object.values(counts).reduce((sum,count)=>sum+count,0);
 const ranked=choices.map((track,index)=>({track,count:counts[index]||0})).filter(item=>item.count>0).sort((a,b)=>b.count-a.count);
 results.innerHTML='<div class="poll-results-title">SAMPLE RESULTS <span>'+total+' '+(total===1?'VOTE':'VOTES')+'</span></div>'+ranked.map(item=>'<div class="poll-result"><div class="poll-result-label"><span>'+item.track.artist+' — '+item.track.title+'</span><strong>'+Math.round(item.count/total*100)+'%</strong></div><div class="poll-bar"><span style="width:'+(item.count/total*100)+'%"></span></div></div>').join("");
}
document.getElementById("submit-poll").addEventListener("click",()=>{
 const select=document.getElementById("poll-song");
 if(select.value===""){document.getElementById("poll-feedback").textContent="Choose a song before casting your vote.";return;}
 const index=Number(select.value);
 prototypePollVotes[activePlaylist]=prototypePollVotes[activePlaylist]||{};
 prototypePollVotes[activePlaylist][index]=(prototypePollVotes[activePlaylist][index]||0)+1;
 pollHasVoted[activePlaylist]=true;
 try{sessionStorage.setItem("cvn-poll-vote-"+activePlaylist,String(index));}catch(error){}
 renderPoll();
});
function openModal(which="june"){activePlaylist=which;const playlist=playlists[activePlaylist];modal.querySelector(".modal-header .eyebrow").textContent="THE CVN LISTENING ROOM · "+playlist.month+" "+playlist.year;modal.querySelector("#modal-title").textContent=playlist.month.charAt(0)+playlist.month.slice(1).toLowerCase()+" "+playlist.year+" Playlist";modal.querySelector(".playlist-intro p").textContent=playlist.description;modal.querySelector(".playlist-intro span").textContent=playlist.count+" TRACKS · "+(playlist.tracks.some(track=>track.label==="EXIT MUSIC")?"PRE-SHOW TO EXIT MUSIC":"INCLUDES PRE-SHOW MUSIC");modal.querySelector(".equipment-list").innerHTML=playlist.equipment.map(([label,value])=>"<li><span>"+label+"</span><strong>"+value+"</strong></li>").join("");const comments=playlist.comments||[];const replyCount=comments.reduce((sum,c)=>sum+(c.replies?.length||0)+(c.reply?1:0),0);modal.querySelector(".playlist-comments-heading span:last-child").textContent=(comments.length+replyCount)+" POSTS";modal.querySelector(".playlist-comments-content").innerHTML=comments.map(c=>`<div class="playlist-comment"><span class="playlist-comment-initial" aria-hidden="true">${c.initial}</span><p>“${c.message}” <span>— ${c.author}${c.detail?" · "+c.detail:""}</span></p></div>${(c.replies||(c.reply?[c.reply]:[])).map(reply=>`<div class="playlist-comment playlist-comment-reply"><span class="playlist-comment-initial" aria-hidden="true">${reply.initial}</span><p>“${reply.message}” <span>— ${reply.author} · Reply</span></p></div>`).join("")}`).join("");modal.querySelector(".equipment-section .eyebrow").textContent="THE LISTENING SETUP";modal.querySelector(".modal-footer span").textContent="THE "+playlist.month+" "+playlist.year+" LISTENING SESSION";renderPoll();renderPlaylist();previousFocus=document.activeElement;modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";modal.querySelector(".close-modal").focus();}
const commentForm=document.getElementById("add-comment-form");
document.getElementById("show-comment-form").addEventListener("click",()=>{commentForm.hidden=false;document.getElementById("show-comment-form").hidden=true;document.getElementById("comment-name").focus();});
document.getElementById("cancel-comment").addEventListener("click",()=>{commentForm.reset();commentForm.hidden=true;document.getElementById("show-comment-form").hidden=false;});
commentForm.addEventListener("submit",event=>{event.preventDefault();const name=document.getElementById("comment-name").value.trim();const message=document.getElementById("comment-message").value.trim();if(!name||!message)return;const post=document.createElement("div");post.className="playlist-comment";const paragraph=document.createElement("p");const author=document.createElement("span");author.textContent=name+" · just now";paragraph.append(document.createTextNode(message));paragraph.append(author);post.append(paragraph);modal.querySelector(".playlist-comments-content").append(post);const count=modal.querySelector(".playlist-comments-heading span:last-child");const current=Number.parseInt(count.textContent,10)||0;count.textContent=(current+1)+" POSTS";commentForm.reset();commentForm.hidden=true;document.getElementById("show-comment-form").hidden=false;});
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow="";if(previousFocus)previousFocus.focus();}
openButton.addEventListener("click",()=>openModal("june"));augustButton.addEventListener("click",()=>openModal("august"));document.querySelectorAll("[data-playlist]").forEach(button=>button.addEventListener("click",()=>openModal(button.dataset.playlist)));modal.querySelectorAll("[data-close]").forEach(el=>el.addEventListener("click",closeModal));document.addEventListener("keydown",event=>{if(event.key==="Escape"&&modal.classList.contains("open"))closeModal();});
const menuToggle=document.querySelector(".menu-toggle");menuToggle.addEventListener("click",()=>{const expanded=menuToggle.getAttribute("aria-expanded")==="true";menuToggle.setAttribute("aria-expanded",String(!expanded));const nav=document.querySelector(".main-nav");nav.style.display=expanded?"":"flex";nav.style.position=expanded?"":"absolute";nav.style.top=expanded?"":"68px";nav.style.left=expanded?"":"0";nav.style.right=expanded?"":"0";nav.style.padding=expanded?"":"22px 7%";nav.style.background=expanded?"":"var(--paper)";nav.style.zIndex=expanded?"":"5";nav.style.flexDirection=expanded?"":"column";});