// Standard GitHub Actions runner. Only read the public catalog and its public audio.
const crypto = require('node:crypto')
const base='https://alice-listening-room-7kv39.rifeazure4.chatgpt.site'
const sleep=ms=>new Promise(r=>setTimeout(r,ms))
const filename=/^[a-f0-9]{24}\.(mp3|m4a|aac|wav|aif)$/
const group=id=>1+Math.floor(parseInt(id[0],16)/4)
const tag=n=>'room-audio-'+n
const groups=[1,2,3,4]
const mime={mp3:'audio/mpeg',m4a:'audio/mp4',aac:'audio/aac',wav:'audio/wav',aif:'audio/aiff'}
async function read(path,method='GET'){
 return fetch(base+path,{method,redirect:'error',signal:AbortSignal.timeout(180000),headers:{'Cache-Control':'no-cache'}})
}
async function catalog(){
 const res=await read('/catalog.json')
 if(!res.ok)throw Error('Catalog unavailable: '+res.status)
 const {tracks,total,next}=await res.json()
 if(!tracks?.length||tracks.length!==total||next)throw Error('Incomplete public catalog')
 const map=new Map()
 for(const {id,title,date,collection,audio} of tracks){
  const file=audio.split('/').pop()
  if(!filename.test(file)||file.slice(0,24)!==id||audio!==base+'/audio/'+file||map.has(id)||![title,date,collection].every(v=>typeof v==='string'))throw Error('Invalid public record')
  map.set(id,{id,title,date,collection,file})
 }
 return map
}
module.exports=async function mirror({github,context,core}){
 const repo=context.repo,api=github.rest.repos
 const root='https://github.com/'+repo.owner+'/'+repo.repo+'/releases/download/'
 const until=Date.now()+330*60000
 let live=await catalog()
 const parts=new Map(),assets=new Map()
 const limited=async fn=>{
  for(let i=0;;i++){
   try{return await fn()}catch(e){
    if(i>=2||![403,429,502,503,504].includes(e.status))throw e
    const h=e.response?.headers||{}
    const wait=Number(h['retry-after']||0)*1000||(h['x-ratelimit-remaining']==='0'?Number(h['x-ratelimit-reset'])*1000-Date.now()+5000:65000*(i+1))
    if(!Number.isFinite(wait)||wait<0||Date.now()+wait>until)throw e
    await sleep(wait)
   }
  }
 }
 for(const n of groups){
  const name=tag(n)
  let rel
  try{rel=(await api.getReleaseByTag({...repo,tag:name})).data}
  catch(e){
   if(e.status!==404)throw e
   rel=(await api.createRelease({...repo,tag_name:name,name:'Listening Room · Audio '+n,body:'[]',make_latest:'false'})).data
  }
  if(rel.tag_name!==name||rel.draft)throw Error('Unexpected release')
  parts.set(n,rel)
  const files=await github.paginate(api.listReleaseAssets,{...repo,release_id:rel.id,per_page:100})
  for(const f of files){
   if(!filename.test(f.name)||group(f.name)!==n)continue
   if(f.state==='uploaded'&&f.size>0)assets.set(f.name,f)
   else if(f.state==='starter'&&f.size===0)await api.deleteReleaseAsset({...repo,asset_id:f.id})
  }
 }
 const rows=n=>[...live.values()].filter(t=>group(t.id)===n&&assets.has(t.file)).map(t=>[t.file,t.title,t.date,t.collection])
 async function publish(n){
  const rel=parts.get(n),body=JSON.stringify(rows(n))
  if(body===rel.body)return
  if(Buffer.byteLength(body)>120000)throw Error('Split catalog shard before updating')
  await limited(()=>api.updateRelease({...repo,release_id:rel.id,body,make_latest:'false'}))
  rel.body=body
 }
 async function reconcile(){
  for(const [name,asset] of assets){
   if(live.get(name.slice(0,24))?.file===name)continue
   const check=await read('/audio/'+name,'HEAD')
   if(check.status!==404)throw Error('Cannot verify removal '+name)
   await limited(()=>api.deleteReleaseAsset({...repo,asset_id:asset.id}))
   assets.delete(name)
   core.info('Removed unavailable recording '+name)
  }
  for(const n of groups)await publish(n)
 }
 await reconcile()
 let last=0,count=0,failed=0
 const start=Date.now()
 for(const t of live.values()){
  if(assets.has(t.file))continue
  if(Date.now()>until)break
  if(count&&count%30===0){
   live=await catalog()
   await reconcile()
   core.info(assets.size+' mirrored of '+live.size)
  }
  if(live.get(t.id)?.file!==t.file)continue
  if(last)await sleep(Math.max(0,last+9500-Date.now()))
  last=Date.now()
  try{
   const res=await read('/audio/'+t.file)
   if(res.status!==200||!res.headers.get('content-type')?.startsWith('audio/'))throw Error('Audio unavailable '+res.status)
   const size=Number(res.headers.get('content-length'))
   if(!size||size>1024*1024*1024)throw Error('Invalid audio size')
   const data=Buffer.from(await res.arrayBuffer())
   if(size!==data.length)throw Error('Short audio response')
   const sha='sha256:'+crypto.createHash('sha256').update(data).digest('hex')
   const rel=parts.get(group(t.id))
   const {data:asset}=await limited(()=>api.uploadReleaseAsset({...repo,release_id:rel.id,name:t.file,data,headers:{'content-type':mime[t.file.split('.')[1]],'content-length':size}}))
   if(asset.size!==size||asset.name!==t.file||asset.state!=='uploaded'||(asset.digest&&asset.digest!==sha)||asset.browser_download_url!==root+tag(group(t.id))+'/'+t.file){
    if(asset.id&&asset.name===t.file)await api.deleteReleaseAsset({...repo,asset_id:asset.id})
    throw Error('GitHub verification failed')
   }
   assets.set(t.file,asset)
   count++
   if(count===1||count===5||count%30===0)await publish(group(t.id))
   if(count===1)core.info('First verified asset '+asset.browser_download_url)
   failed=0
  }catch(e){
   core.warning(t.id+' upload unavailable ('+(e.status||e.cause?.code||e.message?.slice(0,75)||e.name)+')')
   if(++failed>=3)break
  }
 }
 live=await catalog()
 await reconcile()
 const total=groups.reduce((s,n)=>s+rows(n).length,0)
 core.info('Verified '+total+' of '+live.size+' public recordings in '+Math.round((Date.now()-start)/1000)+' seconds')
 if(failed>=3)core.setFailed('Repeated transfer errors. Resume on next scheduled run.')
}
