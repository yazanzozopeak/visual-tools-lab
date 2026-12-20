const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const s=fs.readFileSync(__dirname+'/index.html','utf8').match(/<script id="core">([\s\S]+?)<\/script>/)[1];
const c=vm.createContext({}); vm.runInContext(s,c);
const plain=x=>JSON.parse(JSON.stringify(x));
const tests=[
()=>assert.deepEqual(plain(c.parseCsv('\uFEFFstore,n\r\n"North, Inc.",2\r\n')), {headers:['store','n'],rows:[['North, Inc.','2']]}),
()=>assert.deepEqual(plain(c.parseCsv('x,y\n"a""b","a\nb"').rows), [['a"b','a\nb']]),
()=>assert.deepEqual(plain(c.parseCsv('x\n""').rows), [['']]),
()=>assert.equal(c.parseCsv('x,y\na,b\n').rows.length,1),
  ()=>assert.deepEqual(plain(c.parseCsv('x,y\r\n\r\na,b\r\n\r\n').rows), [['a','b']]),
  ()=>assert.deepEqual(plain(c.parseCsv('x\n\n""\n \n').rows), [[''],[' ']]),
  ()=>assert.deepEqual(plain(c.parseCsv('x,y\n,\n').rows), [['','']]),
()=>assert.throws(()=>c.parseCsv('x,y\na'),/different number/),
()=>assert.throws(()=>c.parseCsv('x,x\na,b'),/unique/),
()=>assert.throws(()=>c.parseCsv('x\n"abc'),/Unclosed/),
()=>assert.throws(()=>c.parseCsv('x\n"a"b'),/Unexpected/),
()=>assert.deepEqual(plain(c.profile([[' a '],['a'],['A'],['  ']],0)),{rows:4,blanks:1,distinct:2,repeats:1,top:[['a',2],['A',1]]}),
()=>assert.deepEqual(plain(c.profile([],0)),{rows:0,blanks:0,distinct:0,repeats:0,top:[]})
];
for(const test of tests)test();console.log(tests.length+'/'+tests.length+' CSV assertions passed');
