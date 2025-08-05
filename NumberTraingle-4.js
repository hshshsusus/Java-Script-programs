let n=2924;
let count = 0;
let sum = 0;

while(n>0){
  let rem = n/10;
  console.log("rem", rem)
    sum = sum + (rem * 10);
console.log("sum", sum)
    n = Math.floor(n/10);
    count++;
}
console.log(sum, count)
