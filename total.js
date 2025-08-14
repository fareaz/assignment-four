/** Problem -01**/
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


/** Problem -02**/
function  onlyCharacter( str ) {
          // You have to write your code here
if(typeof str !== "string"){
    return "Invalid" 
}
str = str.toUpperCase()
const character =str.replaceAll(" ","")
return character
}


/** Problem -03**/
function  bestTeam( player1, player2 ) {
          // You have to write your code here
    if(typeof player1 !== "object"||typeof player2 !== "object"){
        return "Invalid";

    }
    const teamOneScore=player1.foul+player1.cardY+player1.cardR;
    const teamTwoScore=player2.foul+player2.cardY+player2.cardR;
    if(teamOneScore<teamTwoScore){
        return player1.name
    }
    else if(teamOneScore == teamTwoScore){
        return 'Tie'
    }
    else{
        return player2.name
    }

}



/** Problem -04**/
function  isSame(arr1 , arr2 ) {
          // You have to write your code here
if(Array.isArray(arr1)!== true||Array.isArray(arr2)!== true){
    return "Invalid"
}
if(arr1.length !==arr2.length){
return false
}
for(let i = 0; i<arr1.length;i++){
        if(arr1[i] !== arr2[i]) {
            return false 
        }
    }return true
}



/** Problem -05**/
function  resultReport( marks ) {
          // You have to write your code here
if(Array.isArray(marks)!== true){
    return "Invalid"
}
if (marks.length === 0) {
        return { finalScore: 0, pass: 0, fail: 0 };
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