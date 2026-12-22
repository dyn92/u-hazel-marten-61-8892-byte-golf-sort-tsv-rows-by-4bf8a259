import*as s from'fs'
let{MAKEFUN_INPUT_DIR:a='/input',MAKEFUN_OUTPUT_DIR:b='/output'}=process.env,c=s.readdirSync(a)[0],d=r=>r.split('	')[1].replace(/\d+/g,t=>t.padStart(99,0))
s.writeFileSync(b+'/'+c.slice(0,-2)+'out',(s.readFileSync(a+'/'+c)+'').slice(0,-1).split('\n').sort((x,y)=>d(x)<d(y)?-1:d(x)>d(y)).join('\n')+'\n')