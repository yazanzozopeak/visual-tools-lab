// Run from the repository checkout: node audit-regression.cjs
// These are logic tests, not tests in a real browser.
const assert=require('node:assert/strict'), fs=require('node:fs'), path=require('node:path'), vm=require('node:vm');
const {execFileSync}=require('node:child_process');
const suites={
 'alpha-footprint':'alphaTests','beat-marker-lab':'beatTests','contrast-studio':'tests',
 'day-block-map':'blockTests','json-shape-map':'runShapeTests','line-diff-board':'diffTests',
 'local-contact-sheet':'checks','mirror-pixel-studio':'pixelTests','number-bin-lab':'histogramTests',
 'paired-dot-plot':'plotTests','palette-from-pixels':'paletteTests','reframe-anchor-lab':'reframeTests',
 'script-rhythm-map':'rhythmTests','storyboard-time-map':'tests','subtitle-overlap-map':'selfTest',
 'synthetic-zone-counter':'tests','vertical-safe-zone':'tests','wav-peak-map':'tests'
};
let passed=0,count=0;
function run(name,check){try{const n=check();assert.ok(Number.isInteger(n)&&n>0);passed++;count+=n;console.log('PASS '+name+' '+n);}catch(e){console.error('FAIL '+name+': '+e.message);process.exitCode=1;}}
function load(name){const s=fs.readFileSync(path.join(__dirname,name,'index.html'),'utf8').match(/<script>([\s\S]+?)<\/script>/);assert.ok(s,'missing inline JS');const c=vm.createContext({});vm.runInContext(s[1],c,{filename:name+'/index.html',timeout:3000});return c;}
for(const [name,fn] of Object.entries(suites))run(name,()=>{const r=vm.runInContext(fn+'()',load(name),{timeout:3000});if(Array.isArray(r)){r.forEach((v,i)=>assert.equal(v,true,'test '+(i+1)));return r.length;}return r;});
run('csv-column-spotlight',()=>Number(execFileSync(process.execPath,[path.join(__dirname,'csv-column-spotlight','test.cjs')],{encoding:'utf8',timeout:3000}).match(/^(\d+)\/\1 CSV assertions passed/m)?.[1]));
run('easing-track-lab',()=>{const c=load('easing-track-lab');const v=s=>vm.runInContext(s,c,{timeout:3000});assert.equal(String(v('curves(0)')),'0,0,0,0');assert.equal(String(v('curves(1)')),'1,1,1,1');assert.equal(String(v('curves(.25)')),'0.25,0.0625,0.4375,0.125');assert.equal(String(v('curves(.5)')),'0.5,0.25,0.75,0.5');assert.equal(v('curves(.75)[3]'),.875);assert.equal(String(v('position(-2)')),'66,66,66,66');assert.equal(String(v('position(2)')),'246,246,246,246');assert.throws(()=>v('curves(Infinity)'),/finite/);assert.throws(()=>v('curves("0.5")'),/finite/);assert.equal(v('Array.from({length:100},(_,i)=>curves(i/100).every((x,j)=>x<=curves((i+1)/100)[j])).every(Boolean)'),true);return 10;});
console.log(passed+'/20 tool suites passed; '+count+' logic assertions. No real-browser verification. README-only items excluded.');
