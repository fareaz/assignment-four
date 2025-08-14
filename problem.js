function totalFine( fare ) {
         // You have to write your code here
if(typeof fare !== "number"||fare <= 0){
    return 'Invalid'
}
        const finePercent = fare*20/100;
        const serviceCharge = 30;
        let fine = fare + finePercent + serviceCharge;
        return fine
}
const result = totalFine("Gorib tai ticket katinai")
console.log(result)



// 
// 90
// 
// 692.4
// 
// Invalid
// 
// Invalid
// 
// Invalid


