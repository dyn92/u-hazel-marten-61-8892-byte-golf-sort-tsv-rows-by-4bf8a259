import*as f from'fs'
let{MAKEFUN_INPUT_DIR:i='/input',MAKEFUN_OUTPUT_DIR:o='/output'}=process.env,n=f.readdirSync(i)[0],k=x=>x.split('	')[1].replace(/\d+/g,m=>m.padStart(99,0))
f.writeFileSync(o+'/'+n.slice(0,-2)+'out',(f.readFileSync(i+'/'+n)+'').slice(0,-1).split('\n').sort((a,b)=>k(a)<k(b)?-1:k(a)>k(b)).join('\n')+'\n')