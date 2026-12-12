const fs=require('fs');const h=fs.readFileSync('index.html','utf8');
const js=h.split('<script>')[1].split('</script>')[0];
const core=js.slice(js.indexOf('const R=['),js.indexOf('let L='));
const f=new Function(core+';return {analyze,chk}')();
const S=[...js.matchAll(/\['([^']+)','((?:[^'\\]|\\.)*)'\]/g)].filter(m=>m[2].length>60);
for(const [,n,x] of S){const a=f.analyze(x);console.log(n.padEnd(14),a.score,a.hits.length)}
const g=f.analyze("Your Amazon order #123 has shipped. Track at https://www.amazon.in/track. Thanks!");console.log('benign order',g.score);
const g2=f.analyze("Hi, are we meeting at 6pm today? Pay me Rs 200 later.");console.log('chat',g2.score);
