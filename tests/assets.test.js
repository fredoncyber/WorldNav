import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import {inflateSync} from "node:zlib";

// Validate PNG chunk integrity, not only file names or successful HTTP responses.
const signature=Buffer.from([137,80,78,71,13,10,26,10]);
function crc32(buf) {
 let crc=0xffffffff;
 for(const byte of buf){crc^=byte;for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);}
 return (crc^0xffffffff)>>>0;
}
function inspectPng(path,expectedSize){
 const data=readFileSync(new URL("../"+path,import.meta.url));
 assert.ok(data.length>100,"PNG must contain image data: "+path);
 assert.ok(data.subarray(0,8).equals(signature),"Invalid PNG signature: "+path);
 let offset=8,header=false,ended=false,images=[];
 while(offset<data.length){
  assert.ok(offset+12<=data.length,"Truncated PNG chunk: "+path);
  const length=data.readUInt32BE(offset),type=data.toString("ascii",offset+4,offset+8);
  assert.ok(length<=data.length-offset-12,"Invalid PNG chunk length: "+path);
  const payload=data.subarray(offset+8,offset+8+length);
  const checksum=data.readUInt32BE(offset+8+length);
  assert.equal(checksum,crc32(data.subarray(offset+4,offset+8+length)),type+" CRC mismatch: "+path);
  if(type==="IHDR"){
   assert.equal(header,false,"Multiple PNG headers");
   assert.equal(length,13,"Invalid PNG header length");
   assert.equal(payload.readUInt32BE(0),expectedSize,"Incorrect PNG width");
   assert.equal(payload.readUInt32BE(4),expectedSize,"Incorrect PNG height");
   header=true;
  }
  if(type==="IDAT") images.push(payload);
  if(type==="IEND"){assert.equal(length,0);ended=true;offset+=12;break;}
  offset+=12+length;
 }
 assert.ok(header&&ended&&images.length>0,"Missing essential PNG chunks: "+path);
 assert.equal(offset,data.length,"Unexpected bytes after PNG trailer: "+path);
 assert.ok(inflateSync(Buffer.concat(images)).length>expectedSize,"PNG pixel data corrupt: "+path);
 return data;
}
for(const size of [192,512]){
 test("WorldNav "+size+"px website and PWA logos contain valid matching PNG data",()=>{
  const primary=inspectPng("icons/icon-"+size+".png",size);
  const mirror=inspectPng("icon-"+size+".png",size);
  assert.ok(primary.equals(mirror),"Root icon must mirror PWA icon");
 });
}
