p='/input/',f=require('fs'),i=f.readdirSync(p)[0],s=''+f.readFileSync(p+i)
f.writeFileSync('/output/'+i.slice(0,-2)+'out',s.replace(/.*\n/,'').replace(/(.)\1*/g,m=>m.length+m[0]))