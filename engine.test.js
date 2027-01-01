const assert=require('node:assert/strict');
const {COURSES}=require('../content.js');
const {EDU_MODEL,EDU_METRICS}=require('../model.js');
const {evaluate,recommend,nextLevel,predict}=require('../engine.js');
for(const c of Object.values(COURSES)){
 assert.equal(c.diagnostic.length,6);
 const good=c.diagnostic.map(q=>q.c),bad=c.diagnostic.map(q=>(q.c+1)%q.a.length);
 assert.equal(evaluate(c.diagnostic,good).correct,6);
 assert.equal(evaluate(c.diagnostic,bad).longest,6);
 assert.equal(recommend(evaluate(c.diagnostic,good),5,EDU_MODEL),2);
 assert.equal(recommend(evaluate(c.diagnostic,good),1,EDU_MODEL),1);
 assert.equal(recommend(evaluate(c.diagnostic,bad),5,EDU_MODEL),0);
 assert.throws(()=>evaluate(c.diagnostic,[0]));
 for(const l of c.lessons){assert.equal(l.practice.length,3);assert.equal(evaluate(l.practice,l.practice.map(q=>q.c)).percent,100);}
}
assert.equal(nextLevel(0,3,3),1);assert.equal(nextLevel(2,3,3),2);
assert.equal(nextLevel(1,0,3),0);assert.equal(nextLevel(1,2,3),1);
assert.equal(nextLevel(0,0,3),0);
for(let a=0;a<=6;a++)for(let b=1;b<=5;b++)for(let c=0;c<=6-a;c++){const expected=(a<=2||c>=3)?0:(a>=5&&b>=3&&c<=1)?2:1;assert.equal(predict([a,b,c],EDU_MODEL),expected);}
console.log('PASS: 3 diagnostic banks, 9 practice banks, scoring, model classes, all 140 feasible rubric combinations, progression boundaries and invalid input.');
