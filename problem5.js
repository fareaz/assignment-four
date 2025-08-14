function  resultReport( marks ) {
          // You have to write your code here
if(Array.isArray(marks)!== true){
    return "Invalid"
}
if (marks.length === 0) {
        return { finalScore: 0, pass: 0, fail: 0 }
    }
let sum = 0
let pass =0
let fail =0
for(const num of marks){
    if(num>=40){
        pass++
    }else{
        fail++
    }
}
for(const mark of marks){
    sum = (sum + mark)   
}
let score =Math.round(sum/marks.length)
return {finalScore:score, pass: pass, fail: fail }
}
const result =resultReport('str')
console.log(result)


//
// { finalScore: 79, pass: 6, fail: 1 }
// 
// { finalScore: 70, pass: 4, fail: 1 } 
// 
// { finalScore: 99, pass: 1, fail: 0 }
// 100
// Invalid

