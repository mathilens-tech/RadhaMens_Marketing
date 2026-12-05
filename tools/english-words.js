// Writes English loanwords that appear in Tamil script in English letters inside the Tamil
// columns of the video script files. Native Tamil words are left as they are.
// Usage: node tools/english-words.js [--dry]
const fs = require("fs");
const path = require("path");
const root = path.join(__dirname, "..");
const DRY = process.argv.includes("--dry");
const FILES = ["Shirt", "Pant", "Blazer"].map(n => `SOCIAL-MEDIA/REELS/PENDING/${n}-Videos-500.md`);

// Phrases first (two Tamil words that make one English term)
const PHRASES = [
  ["ராதா மென்ஸ்", "Radha Mens"], ["புது கோட்க்கு", "புது code-க்கு"], ["dress கோட்", "dress code"], ["டிரஸ் கோட்", "dress code"], ["வொயிட் கோட்", "white coat"],
  ["ட்ரை கிளீன்", "dry clean"], ["ஐடி கார்டு", "ID card"], ["ஐடி கம்பெனி", "IT company"], ["ஐடி ஆபீஸ்", "IT office"],
  ["ஆல் சீசன்", "all season"], ["ரியல் எஸ்டேட்", "real estate"], ["டிரேட் ஃபேர்", "trade fair"], ["நர்சிங் ஹோம்", "nursing home"],
  ["ஃபாதர்ஸ் டே", "Father's Day"], ["ஆஃபர் லெட்டர்", "offer letter"], ["சீஃப் கெஸ்ட்", "chief guest"], ["பாக்கெட் ஸ்கொயர்", "pocket square"],
];
// Tamil-script stem -> English. Longest stems are matched first.
const W = `பிளேசர் blazer|பேன்ட் pant|ஷர்ட் shirt|ஃபிட்டிங் fitting|ஃபிட் fit|கலர் colour|லுக் look|ஃபார்மல் formal|ஃபோட்டோ photo|காலர் collar|ஆபீஸ் office|ஆஃபீஸ் office|கிளாசிக் classic|பிளான் plan|ஆர்டர் order|இன்டர்வியூ interview|டார்க் dark|பட்டன் button|கம்ஃபர்ட் comfort|சீட் seat|பாக்கெட் pocket|டிப்ஸ் tips|டீம் team|மீட்டிங் meeting|பல்க் bulk|கட் cut|கிரீஸ் crease|ஆல்ட்டரேஷன் alteration|ஆல்ட்டர் alter|டெய்லர் tailor|பிசினஸ்மேன் businessman|பிசினஸ் business|காலேஜ் college|லைனிங் lining|ரெடிமேட் readymade|ரெடி ready|அயர்ன் iron|கிளையன்ட் client|ஷேப் shape|ஷேப்பிங் shaping|ஷேப்டு shaped|நேவி navy|செக்ஸ் checks|செக் check|ஓவர் over|ஸ்கூல் school|ப்ரொஃபஷனல் professional|சைஸ் size|செலக்ட் select|செலக்ஷன் selection|ஸ்டாஃப் staff|பார்ட்டி party|டின்னர் dinner|வெயிட் weight|ரெஃபரன்ஸ் reference|டைம்லைன் timeline|டை tie|டெலிவரி delivery|யூனிஃபார்ம் uniform|டிரஸ் dress|பிரீமியம் premium|விசிட் visit|மேட்ச்சிங் matching|மேட்ச் match|லீடர் leader|ஸ்மார்ட் smart|ஈஸி easy|ஃபுல் full|கஸ்டமர் customer|கிஃப்ட் gift|ஆப்ஷன்ஸ் options|ஆப்ஷன் option|லைட் light|ஸ்டைல் style|ஸ்டைலிங் styling|டிரெண்ட் trend|டிரெண்டி trendy|மாடர்ன் modern|ஸ்டேஜ் stage|கேமரா camera|வீடியோ video|ரீல்ஸ் reels|ரீல் reel|கான்ஃபரன்ஸ் conference|பிரசன்டேஷன் presentation|ப்ரமோஷன் promotion|மேனேஜர் manager|மேனேஜ்மென்ட் management|பேங்க் bank|டாக்டர் doctor|டீச்சர் teacher|இன்ஜினியர் engineer|கான்ஃபிடன்ட் confident|கான்ஃபிடன்ஸ் confidence|இம்ப்ரெஷன் impression|ஸ்கின் skin|டோன் tone|ஸ்லீவ் sleeve|ஹாஃப் half|கஃப் cuff|பேட்டர்ன் pattern|லேப்பல் lapel|பீக் peak|நாட்ச் notch|வென்ட் vent|ஆர்ம்ஹோல் armhole|ரைஸ் rise|கிராட்ச் crotch|ஹெம் hem|ப்ளீட் pleat|ஸிப் zip|ஹேங்கர் hanger|பிரஸ்ஸிங் pressing|பிரஸ் press|ஃபினிஷிங் finishing|ஃபினிஷ் finish|ஸ்டெப் step|ப்ராசஸ் process|கன்சல்டேஷன் consultation|ரிசப்ஷன் reception|ப்ரீ pre|வெட்டிங் wedding|ஷூட் shoot|ஷூ shoe|சாக்ஸ் socks|பெல்ட் belt|லூப் loop|டிரையல் trial|ரூம் room|ட்ரை try|கிளீன் clean|வாஷ் wash|வாஷிங் washing|மெஷின் machine|ஸ்டீம் steam|லிமிட் limit|லக்கேஜ் luggage|ஃபிளைட் flight|டிரெயின் train|பஸ் bus|பைக் bike|டூ two|வீலர் wheeler|ஏசி AC|கார்ப்பரேட் corporate|கார்டு card|கம்பெனி company|ஸ்டார்ட்அப் startup|இன்வெஸ்டர் investor|டீலர் dealer|ஷோரூம் showroom|ஓனர் owner|டெண்டர் tender|ஃபேக்டரி factory|சைட் site|ஹோட்டல் hotel|ஸ்டூடன்ட் student|பட்ஜெட் budget|இன்டர்ன்ஷிப் internship|செமினார் seminar|ஃபேர்வெல் farewell|கான்வகேஷன் convocation|ஃப்ரெஷர்ஸ் freshers|ஃப்ரெஷர் fresher|ஃப்ரெஷ் fresh|ஃப்ரெண்ட்ஸ் friends|ஃப்ரெண்ட் friend|ஃப்ரெண்ட்லி friendly|ஃபேமிலி family|குரூப் group|ஸ்டூடியோ studio|பர்த்டே birthday|ஃபங்ஷன் function|பாலியஸ்டர் polyester|காட்டன் cotton|லினன் linen|பிளெண்ட் blend|ஸ்ட்ரெச் stretch|வெல்வெட் velvet|ட்வீட் tweed|மேட் matte|டெக்ஸ்ச்சர் texture|சீசன் season|மீடியம் medium|ஹியூமிடிட்டி humidity|சம்மர் summer|மிக்ஸ் mix|அண்ட் and|ரொட்டேஷன் rotation|சார்ட் chart|காம்பினேஷன் combination|கான்ட்ராஸ்ட் contrast|ஷேட்ஸ் shades|ஷேட் shade|ஸ்டிஃப் stiff|சாஃப்ட் soft|அன்ஸ்ட்ரக்சர்டு unstructured|ஸ்ட்ரக்சர் structure|லேயரிங் layering|லேயர் layer|ஸ்வெட்டர் sweater|டர்டில்நெக் turtleneck|ஸ்கொயர் square|சார்கோல் charcoal|கிரே grey|ப்ளூ blue|பிங்க் pink|லாவண்டர் lavender|மெரூன் maroon|ஆலிவ் olive|பிரவுன் brown|கிரீம் cream|பெய்ஜ் beige|கிரீன் green|பிரைட் bright|டீப் deep|பேஸ்டல் pastel|பிளைன் plain|பிரின்ட் print|மோனோகிராம் monogram|வாட்ச் watch|ஸ்ப்ரெட் spread|பாயின்ட் point|கட்அவே cutaway|இன்ஸ்டாகிராம் Instagram|இன்ஸ்டா Insta|யூடியூப் YouTube|செல்ஃபி selfie|பாட்காஸ்ட் podcast|போஸ்டர் poster|விசா visa|பாஸ்போர்ட் passport|மேட்ரிமோனி matrimony|ப்ரொஃபைல் profile|ஆன்லைன் online|ரிட்டர்ன் return|சேல் sale|ஆஃபர் offer|போனஸ் bonus|அலவன்ஸ் allowance|ரிட்டையர்மென்ட் retirement|ரிட்டையர் retire|அவார்டு award|ப்ரைஸ் prize|டே day|ஆனுவல் annual|பேரண்ட்ஸ் parents|பேரண்ட் parent|ஸ்போர்ட்ஸ் sports|ரேஸ் race|ஜிம் gym|ரெஸ்லிங் wrestling|அத்லெட்டிக் athletic|ஸ்லிம் slim|ரெகுலர் regular|ஸ்ட்ரெய்ட் straight|ஸ்கின்னி skinny|ப்ரேக் break|ஃப்ளாட் flat|ஃப்ரண்ட் front|பில்லிங் pilling|டிடர்ஜென்ட் detergent|ஸ்பின் spin|செட்டிங்ஸ் settings|செட்டிங் setting|கிளிப் clip|பிரஷ் brush|கார்மென்ட் garment|பேக்கிங் packing|லேப்டாப் laptop|ஃபோன் phone|லேன்யார்டு lanyard|மார்க்கர் marker|வொயிட்போர்டு whiteboard|போர்டு board|பிரின்சிபால் principal|லெக்சரர் lecturer|ஃபார்மசிஸ்ட் pharmacist|அக்கவுன்டன்ட் accountant|ஆடிட்டர்ஸ் auditors|ஆடிட்டர் auditor|ஆடிட் audit|இன்ஷூரன்ஸ் insurance|ஏஜென்ட் agent|ஷிஃப்ட் shift|நைட் night|ஹாஸ்பிட்டல் hospital|போலீஸ் police|கோர்ட் court|கிளார்க் clerk|டியூட்டி duty|டியூஷன் tuition|சென்டர் centre|செக்யூரிட்டி security|போஸ்டிங் posting|போஸ்ட் post|கவுன்டர் counter|சேல்ஸ்மேன் salesman|சேல்ஸ் sales|எக்ஸிகியூட்டிவ் executive|டார்கெட் target|லோன் loan|டெமோ demo|ஸ்டால் stall|கிளப் club|டிஸ்ட்ரிபியூட்டர் distributor|கான்ட்ராக்டர் contractor|ஃபைனான்ஸ் finance|ஹனிமூன் honeymoon|டூர் tour|டிரிப் trip|டிராவல் travel|டிரான்ஸ்ஃபர் transfer|ஏர்போர்ட் airport|ஹாஸ்டல் hostel|இன்டர்நேஷனல் international|ஸ்டாண்டர்ட் standard|வொர்த் worth|லேபிள் label|பிராண்ட் brand|லைஃப்ஸ்டைல் lifestyle|கோஆர்டினேட்டட் coordinated|சர்ப்ரைஸ் surprise|டிஜிட்டல் digital|போஸ்ச்சர் posture|நோட்ஸ் notes|ஜாக்கெட் jacket|ஜீன்ஸ் jeans|சினோஸ் chinos|டெரிவுல் terry-wool|பாலிவிஸ்கோஸ் poly-viscose|டபுள் double|பிளாஸ்டிக் plastic|சின்தெட்டிக் synthetic|கோஸ்டல் coastal|லென்த் length|போஸ் pose|ஷாட் shot|ஃப்ரேம் frame|ஸ்கிரீன் screen|வியூஸ் views|ஆங்கிள் angle|நியூஸ் news|சேனல் channel|டிவி TV|பிட்ச் pitch|லாஞ்ச் launch|ஈவென்ட் event|ஹியரிங் hearing|அகாடமிக் academic|ஃபேகல்டி faculty|ட்ரெயினர் trainer|ட்ரெயினிங் training|டிரெயினிங் training|கரஸ்பாண்டன்ட் correspondent|கன்சல்டன்ட் consultant|அட்மின் admin|பேனல் panel|ஹெட் head|பிராஞ்ச் branch|சேர்மேன் chairman|சிக்னேச்சர் signature|ஜூனியர்ஸ் juniors|சீனியர்ஸ் seniors|சீனியர் senior|ப்ராக்டிஸ் practice|மாக் mock|ஹாக்கத்தான் hackathon|ஜட்ஜஸ் judges|ஜட்ஜ் judge|டிபேட் debate|டிப்ளமேட் diplomat|ப்ராம் prom|ஆங்கரிங் anchoring|ஆங்கர் anchor|கல்ச்சுரல்ஸ் culturals|ரெப் rep|ஐடியா idea|வைவா viva|லேப் lab|ஃபைனல்ஸ் finals|ஃபைனல் final|இயர் year|இண்டஸ்ட்ரியல் industrial|இண்டஸ்ட்ரி industry|யூனிவர்சிட்டி university|யூத் youth|ஃபெஸ்டிவல் festival|கேம்பஸ் campus|ப்ளேஸ்மென்ட் placement|ஓரியன்டேஷன் orientation|பேட்ச் batch|லஞ்ச் lunch|கேன்டீன் canteen|கேபின் cabin|ரிவ்யூ review|கேண்டிடேட்ஸ் candidates|ரெஸ்யூம் resume|ஸ்பெஷல் special|சேஃப் safe|வெரைட்டி variety|அப்டேட் update|அப்கிரேட் upgrade|ரிலாக்ஸ்டு relaxed|ரிலாக்ஸ்ட் relaxed|கேஷுவல் casual|கேஷ் cash|பார்ட்னர் partner|டென்ஷன் tension|ஸ்பீக்கர் speaker|டாப் top|சேர் chair|டேபிள் table|பிரின்டர் printer|ப்ரொஃபஷனலா professional-ஆ|ப்ரொஃபைல் profile|எக்ஸாம்பிள் example|வியூ view|லெவல் level|ஓகே okay|பெஸ்ட் best|பெட்டர் better|சூட் suit|ஃபேவரைட் favourite|ஷார்ப் sharp|கிளாஸ் class|கிளாஸி classy|கிளாஸான classy|டீசன்ட் decent|நீட் neat|சிம்பிள் simple|ஸ்டைலான stylish|கெஸ்ட் guest|ஷர்ட்ஸ் shirts|பேன்ட்ஸ் pants|பிளேசர்ஸ் blazers|ஃபோட்டோஜெனிக் photogenic|விசிட்டிங் visiting|கேஷியர் cashier|டாபி dobby|டைட் tight|டைம் time|டேட் date|ஆடிட்டோரியம் auditorium|வெயிட்டர் waiter|ஓவர்வெல்மிங் overwhelming|ஃபேர்வெல்ல் farewell|ஹிப் hip|வெய்ஸ்ட் waist|பேண்ட் band|கவர்மென்ட் government|லூஸ் loose|டான்ஸ் dance|ரோட்டரி Rotary|அட்டென்ட் attend|பேலன்ஸ்டு balanced|பேலன்ஸ் balance|கிறிஸ்துமஸ் Christmas|கம்யூனிட்டி community|பிரசன்ட் present|அட்வைஸ் advice|சீரியஸ் serious|ஸ்டோரேஜ் storage|ட்ரஸ்ட் trust|கலீக்ஸ் colleagues|ஃபீல்டு field|சாக்பீஸ் chalk-piece|ஹால் hall|லயன்ஸ் Lions|டாக்ஸ் tax|செகண்ட் second|கலெக்ஷன் collection|ஃப்ளோ flow|பிஸி busy|யூஸர் user|ஸ்டேஷன் station|பின்ஸ்ட்ரைப் pinstripe|ஹை high|ஷாப்பிங் shopping|பிரமோஷன் promotion|ஷெட்யூல் schedule|ரிலீஃப் relief|ஃபிக்ஸ்டு fixed|ஃபிக்ஸ் fix|கம்ப்யூட்டர் computer|பொசிஷன் position|ஃபைல்ஸ் files|சர்வீஸ் service|அட்மிஷன் admission|வெப்சைட் website|அப்ளிகேஷன் application|ரெஸ்டாரன்ட் restaurant|பாக்ஸ் box|ஃபிரெஷர்ஸ் freshers|இம்போர்ட்டட் imported|கவுன்ட் count|ஆக்ஸ்ஃபோர்டு Oxford|ஹெர்ரிங்போன் herringbone|பிளைண்ட்னஸ் blindness|லோக்கல் local|மெசேஜ் message|ப்ரசன்டேஷன் presentation|ஹீல் heel|ஷார்ட்ஸ் shorts|ஸ்மோக்கிங் smoking|ஆபரேஷன் operation|ஃபார்ம் farm|சாய்ஸ் choice|சார்ஜ் charge|ஃப்ரீ free|ஃபர்ஸ்ட் first|ஃப்ளாப் flap|ஹியூமிட் humid|ஆஃப் off|ஷோல்டர்ஸ் shoulders|செஸ்ட் chest|ஃபைவ் five|ஸ்டார் star|பேஜ் page|ஹில் hill|எக்ஸ்போ expo|லெக்சர்ஸ் lectures|பிளேஸ்மென்ட் placement|மிஸ் miss|பெர்ஃப்யூம் perfume|ஸ்டோர் store`;
// Short stems that are also the start of common Tamil words (கடை, மேடை, சேர்ந்து…): convert only an exact match.
const EXACT_ONLY = new Set(["கட்", "மேட்", "சேர்", "டாப்", "டே", "சூட்"]);
const DICT = W.split("|").map(p => { const i = p.indexOf(" "); return [p.slice(0, i), p.slice(i + 1)]; })
  .filter(([ta, en]) => ta !== en).sort((a, b) => b[0].length - a[0].length);

const SIGN = { "ா": "ஆ", "ி": "இ", "ீ": "ஈ", "ு": "உ", "ூ": "ஊ", "ெ": "எ", "ே": "ஏ", "ை": "ஐ", "ொ": "ஒ", "ோ": "ஓ", "ௌ": "ஔ" };
const isSign = ch => ch in SIGN;
const ALLOWED = new Set(["", "ல", "லயும்", "லயே", "லேயே", "லதான்", "லும்", "லாம்", "க்கு", "க்கும்", "க்கே", "க்குத்தான்", "க்குதான்", "க்கா", "ஆ", "ஆன", "ஆனா", "ஆன்னு", "ஆவும்", "ஆவே", "ஆம்", "ஆக", "ஐ", "ஐயும்", "ஐயே", "உம்", "ஓட", "ஓடு", "ஓட்", "ஸ்", "ஏ", "தான்", "ஆல", "ஆலயும்", "ஐ", "ஆனது", "ஆனதா", "ஆல்", "உக்கு", "ஓ", "ஆன்", "கள்", "களை", "களும்", "களையும்", "களில்", "களுக்கு", "கிட்ட", "க்குள்ள", "க்குன்னே", "தானா", "னு", "ன்னு", "னா", "களுக்கும்", "இன்", "ஐத்தான்", "ஐயா", "லேர்ந்து", "ல்", "ஆவா", "ஆனதை"]);

function norm(s) {
  if (s === "உ") s = "";
  else if (s.startsWith("உக்")) s = s.slice(1);
  else if (s.startsWith("இல")) s = s.slice(1);
  else if (s.startsWith("உல")) s = s.slice(1);
  return s;
}
function convertToken(t, stats) {
  let matched = false;
  for (const [ta, en] of DICT) {
    let suffix = null;
    if (t === ta) suffix = "";
    else if (EXACT_ONLY.has(ta)) continue;
    else if (ta.endsWith("்")) {
      const base = ta.slice(0, -1), last = base[base.length - 1];
      if (t.startsWith(ta)) {
        const rest = t.slice(ta.length);
        if (last === "ங" && rest[0] === "க" && isSign(rest[1])) suffix = SIGN[rest[1]] + rest.slice(2);
        else if (rest[0] === last && last !== "ல") { const r2 = rest.slice(1); suffix = isSign(r2[0]) ? SIGN[r2[0]] + r2.slice(1) : (r2[0] === "்" ? null : "அ" + r2); }
        else suffix = rest;
      } else if (t.startsWith(base) && isSign(t[base.length])) suffix = SIGN[t[base.length]] + t.slice(base.length + 1);
    } else if (t.startsWith(ta)) {
      const rest = t.slice(ta.length);
      if ((rest[0] === "ய" || rest[0] === "வ") && isSign(rest[1])) suffix = SIGN[rest[1]] + rest.slice(2);
      else suffix = rest;
    }
    if (suffix === null) continue;
    suffix = norm(suffix);
    if (!ALLOWED.has(suffix)) { matched = true; continue; }
    stats.converted++;
    const outw = suffix === "ஸ்" ? en + "s" : suffix ? `${en}-${suffix}` : en;
    stats.map[t + " → " + outw] = (stats.map[t + " → " + outw] || 0) + 1;
    return outw;
  }
  if (matched) stats.rejected[t] = (stats.rejected[t] || 0) + 1;
  return t;
}
function convertText(s, stats) {
  for (const [ta, en] of PHRASES) s = s.split(ta).join(en);
  s = s.replace(/[\u0B80-\u0BFF]+/g, tok => convertToken(tok, stats));
  s = s.replace(/([A-Za-z])(?=[\u0B80-\u0BFF])/g, "$1-"); // "Radha Mens\u0BB2" -> "Radha Mens-\u0BB2"
  // Capitalise an English word that starts the cell or a sentence
  return s.replace(/(^\s*|[.?!]\s+)([a-z])/g, (m, p, c) => p + c.toUpperCase());
}

const stats = { converted: 0, rejected: {}, samples: [], map: {} };
for (const rel of FILES) {
  const fp = path.join(root, rel);
  const lines = fs.readFileSync(fp, "utf8").split(/\r?\n/);
  const out = lines.map(l => {
    if (!/^\| V[A-Z]{2}-\d{3} \|/.test(l)) return l;
    const c = l.split("|");
    const before = c[2] + "|" + c[4];
    c[2] = convertText(c[2], stats); c[4] = convertText(c[4], stats);
    if (stats.samples.length < 12 && before !== c[2] + "|" + c[4]) stats.samples.push(c[1].trim() + " →" + c[2] + "|" + c[4]);
    return c.join("|");
  });
  if (!DRY) fs.writeFileSync(fp, out.join("\n"));
}
console.log((DRY ? "[dry run] " : "") + "converted words:", stats.converted);
const rej = Object.entries(stats.rejected).sort((a, b) => b[1] - a[1]);
console.log("left in Tamil (stem matched, ending not on the allowed list):", rej.length);
console.log(rej.slice(0, 80).map(([w, n]) => `${n} ${w}`).join("  "));
const mi = process.argv.indexOf("--map");
if (mi > -1) fs.writeFileSync(process.argv[mi + 1], Object.entries(stats.map).sort((a, b) => b[1] - a[1]).map(([k, n]) => `${n}  ${k}`).join("\n"));
console.log("\nSAMPLES:\n" + stats.samples.join("\n"));
