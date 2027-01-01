const LEVELS=['Foundation','Practice','Challenge'];
function evaluate(questions,answers){
 if(!Array.isArray(answers)||answers.length!==questions.length||answers.some((a,i)=>!Number.isInteger(a)||a<0||a>=questions[i].a.length))throw Error('Answer every question before scoring.');
 let correct=0,streak=0,longest=0;
 const details=questions.map((q,i)=>{const ok=answers[i]===q.c;if(ok){correct++;streak=0;}else{streak++;longest=Math.max(longest,streak);}return {ok,chosen:answers[i],correct:q.c};});
 return {correct,total:questions.length,longest,percent:Math.round(correct/questions.length*100),details};
}
function predict(features,tree){
 if(features.length!==3||features.some(v=>!Number.isFinite(v)))throw Error('Invalid model input');
 let n=tree;while(n.label===undefined)n=features[n.feature]<=n.threshold?n.left:n.right;return n.label;
}
function recommend(score,confidence,tree){
 if(score.total!==6||confidence<1||confidence>5||!Number.isInteger(confidence))throw Error('Invalid diagnostic profile');
 return predict([score.correct,confidence,score.longest],tree);
}
function nextLevel(level,correct,total){return correct===total?Math.min(2,level+1):correct===0?Math.max(0,level-1):level;}
if(typeof module!=='undefined')module.exports={evaluate,predict,recommend,nextLevel,LEVELS};
