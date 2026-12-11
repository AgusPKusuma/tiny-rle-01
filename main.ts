F=require('fs')
;[f]=F.readdirSync(p='/input'),F.writeFileSync(`/output/${f.slice(0,-2)}out`,`${F.readFileSync(p+'/'+f)}`.replace(/^.*\n|(\w)\1*/g,(m,c)=>c?m.length+c:''))
