const name1 ='hello'
const name2 ='holel'

const a1 = (name1:string)=>toLowerCase().replace(/\s/g, '').split('').sort().join('');
const a2= (name2:string)=>toLowerCase().split('').replace(/\s/g, '').sort().join('');
if(a1 === a2){
    console.log('ana')
   }else{
       console.log('not ana')
       }