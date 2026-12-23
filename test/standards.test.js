const test=require('node:test'),assert=require('node:assert'),{evaluate}=require('../js/standards.js');
const d={cls:'B+',km:5,splices:6,connectors:4,splitter:17.5,margin:3,oltTx:3,ontRx:-19,ontTx:null,oltRx:null};
test('good link passes',()=>assert.equal(evaluate(d).pass,true));
test('weak ONT reading fails',()=>assert.equal(evaluate({...d,ontRx:-28}).pass,false));
test('limits are inclusive',()=>assert.ok(evaluate({...d,km:20,ontRx:-24,splitter:20}).checks.every(c=>c.ok)));
test('invalid and half upstream rejected',()=>{assert.ok(evaluate({...d,ontRx:NaN}).errors.length);assert.ok(evaluate({...d,ontTx:2}).errors.length);assert.ok(evaluate({...d,cls:'X'}).errors.length)});
