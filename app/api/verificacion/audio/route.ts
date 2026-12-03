import { readChallenge } from "@/lib/visitor-proof";
import clips from "@/lib/server/spoken-digits.json";

export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const challenge = await readChallenge(params.get("reto") ?? "");
  const headers = { "Cache-Control": "private, no-store", "X-Content-Type-Options": "nosniff" };
  if (!challenge) return new Response(null, { status: 410, headers });
  const voice = clips[params.get("lang") === "en" ? "en" : "es"];
  const silence = Buffer.alloc(1654, 128);
  const samples = Buffer.concat(Array.from(challenge.digits).flatMap(n => [Buffer.from(voice[Number(n)], "base64"), silence]));
  const wave = Buffer.alloc(44);
  wave.write("RIFF"); wave.writeUInt32LE(36 + samples.length, 4); wave.write("WAVEfmt ", 8);
  wave.writeUInt32LE(16,16); wave.writeUInt16LE(1,20); wave.writeUInt16LE(1,22);
  wave.writeUInt32LE(11025,24); wave.writeUInt32LE(11025,28); wave.writeUInt16LE(1,32);
  wave.writeUInt16LE(8,34); wave.write("data",36); wave.writeUInt32LE(samples.length,40);
  return new Response(new Uint8Array(Buffer.concat([wave, samples])), {headers:{...headers, "Content-Type":"audio/wav"}});
}
