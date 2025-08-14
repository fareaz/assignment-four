function  onlyCharacter( str ) {
          // You have to write your code here
if(typeof str !== "string"){
    return "Invalid" 
}
str = str.toUpperCase()
const character =str.replaceAll(" ","")
return character
}
const result=onlyCharacter( true) 
console.log(result)




//
// Invalid
//
// Invalid

