p='/input/',f=require('fs'),i=f.readdirSync(p)[0],s=''+f.readFileSync(p+i)
f.writeFileSync('/output/'+i.slice(0,-2)+'out',s.replace(/^.*\n|(.)\1*/g,(m,c)=>c?m.length+c:''))