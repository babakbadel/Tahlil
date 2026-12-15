import {NextResponse} from "next/server";
export const dynamic="force-dynamic";
const base="https://raw.githubusercontent.com/babakbadel/Tahlil/main/data/latest/";
function csv(s:string):string[][]{
 const rows:string[][]=[];let row:string[]=[],v="",q=false;
 for(let i=0;i<s.length;i++){const c=s[i];if(c==='"'){if(q&&s[i+1]==='"'){v+='"';i++;}else q=!q;}else if(!q&&c===","){row.push(v);v="";}else if(!q&&c==="\n"){row.push(v.replace(/\r$/,""));if(row.some(Boolean))rows.push(row);row=[];v="";}else v+=c;}
 row.push(v.replace(/\r$/,""));if(row.some(Boolean))rows.push(row);return rows;
}
const n=(x:string|undefined)=>x==null||x.trim()===""||!Number.isFinite(Number(x))?null:Number(x);
async function read(name:string){const r=await fetch(base+name,{cache:"no-store",signal:AbortSignal.timeout(12000)});if(!r.ok)throw Error("HTTP "+r.status);return csv((await r.text()).replace(/^\uFEFF/,""));}
export async function GET(){
 const [a,b]=await Promise.allSettled([read("all_symbols.csv"),read("OptionMarketWatch.csv")]);
 const stocks=a.status==="fulfilled"?a.value.slice(1).map(r=>{const h=a.value[0];const get=(k:string)=>r[h.indexOf(k)];return {id:get("id"),symbol:get("l18"),name:get("l30"),industry:get("cs"),last:n(get("pl")),change:n(get("plp")),value:n(get("tval")),volume:n(get("tvol")),trades:n(get("tno")),time:get("time"),bid:n(get("pd1")),ask:n(get("po1"))};}).filter(r=>r.symbol):[];
 const options=b.status==="fulfilled"?b.value.slice(1).flatMap(r=>[ {symbol:r[0],type:"call",bid:n(r[13]),ask:n(r[14]),volume:n(r[2]),oi:n(r[6])},{symbol:r[41],type:"put",bid:n(r[28]),ask:n(r[27]),volume:n(r[39]),oi:n(r[35])}].map(o=>({...o,base:r[19],strike:n(r[17]),spot:n(r[22]),expiry:r[25],size:n(r[16])}))).filter(r=>r.symbol&&r.base):[];
 return NextResponse.json({source:"Tahlil / data/latest",fetchedAt:new Date().toISOString(),marketDate:null,live:false,stocks,options,errors:[...(a.status==="rejected"?["فایل سهام در دسترس نیست"]:[]),...(b.status==="rejected"?["فایل اختیار در دسترس نیست"]:[])]},{headers:{"Cache-Control":"no-store"}});
}