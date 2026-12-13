const name ='jagadeesh'

const count : number[] = {}

for(const a of name){
    count[a] = (count[a] || 0) + 1
    }
console.log(count)