import {maskField} from './mask-field.js';
const surface=new OffscreenCanvas(1,1);
self.onmessage=({data:{id,b,p,precise}})=>{
  try{
    const field=maskField({b,p,precise},surface);
    self.postMessage({id,...field},[field.data.buffer]);
  }catch{self.postMessage({id,error:true});}
};
