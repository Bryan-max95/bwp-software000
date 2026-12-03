import { ImageResponse } from "next/og";
import { readChallenge } from "@/lib/visitor-proof";

export async function GET(request: Request) {
  const challenge = await readChallenge(new URL(request.url).searchParams.get("reto") ?? "");
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  if (!challenge) return new Response(null, { status: 410, headers });
  return new ImageResponse(<div style={{ display:"flex", width:"100%", height:"100%", alignItems:"center", justifyContent:"center", backgroundColor:"#eef1f3", overflow:"hidden" }}>
    {Array.from({length:5}, (_,i) => <div key={i} style={{position:"absolute", display:"flex", top:12+i*13, left:0, width:280, height:1, backgroundColor:"#bac4ce", transform:`rotate(${i % 2 ? 7 : -8}deg)`}} />)}
    {Array.from(challenge.digits, (digit,i) => <div key={i} style={{display:"flex", width:43, justifyContent:"center", color:"#1d3247", fontSize:43, fontWeight:700, transform:`translateY(${parseInt(challenge.seed[i],16)-7}px) rotate(${(parseInt(challenge.seed[i+5],16)-7)*2}deg)`}}>{digit}</div>)}
  </div>, {width:260,height:80,headers});
}
