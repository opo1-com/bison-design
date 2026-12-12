// Derive portable artifacts only from the reviewed public files in this repository.
import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {createHash} from 'node:crypto';
const base=new URL('../skills/bison-design/',import.meta.url);
const read=path=>readFileSync(new URL(path,base));
const out=(path,value)=>writeFileSync(new URL(path,base),JSON.stringify(value,null,2)+'\n');
const digest=data=>createHash('sha256').update(data).digest('hex');
const t=JSON.parse(read('assets/tokens.json'));
const swatches=Object.fromEntries(Object.entries(t.colors.primary).map(([id,val])=>[id,val.hex]));
Object.assign(swatches,t.colors.secondary,{paper:t.colors.paper});
const asColor=hex=>({$type:'color',$value:{colorSpace:'srgb',components:hex.slice(1).match(/../g).map(s=>parseInt(s,16)/255),hex}});
const colors=Object.fromEntries(Object.entries(swatches).map(([id,hex])=>[id,asColor(hex)]));
for(const [name,ramp] of Object.entries(t.colors.rampsDarkToLight)){
  colors[name+'Scale']=Object.fromEntries(ramp.map((hex,index)=>['step'+(index+1),asColor(hex)]));
}
out('assets/bison.tokens.json',{color:colors});
const combos={
  canopy:['paper','terracotta','lime','pale'],white:['canopy','terracotta'],
  terracotta:['canopy'],black:['paper'],pale:['ink']
};
const items=[];
for(const dir of ['logos','fonts']){
  for(const id of readdirSync(new URL('assets/'+dir,base)).sort()){
    const path='assets/'+dir+'/'+id;
    const data=read(path);
    const role=dir==='logos'?'lockup':id.endsWith('.txt')?'license':'font';
    const record={id,path,role,bytes:data.length,sha256:digest(data)};
    if(dir==='logos'){
      const key=id.match(/^bison-([a-z]+)\.(png|svg)$/)?.[1];
      if(!combos[key])throw Error('Unknown logo '+id);
      record.fill=key==='black'?'#221F1F':key==='white'?'#FFFFFF':swatches[key];
      record.backgrounds=combos[key].map(k=>swatches[k]);
      record.source='Volume 01, page 36 paths with a color treatment from pages 37 or 43';
    }else{
      if(!/^SpaceGrotesk(-Regular|-Medium|-Light|-Bold)?\.(ttf|woff2)$|^OFL\.txt$/.test(id))throw Error('Unknown font file');
      record.license='assets/fonts/OFL.txt';
    }
    items.push(record);
  }
}
out('registry/assets.json',{edition:'public',items});
