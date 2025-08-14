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
const result =isSame({data: [2 , 5 , 6] } , [2 , 5 , 6])
console.log(result)

// 
//
// 











// for(const number of arr1)    {
//     if(arr1[number]==arr2[number]){
//         console.log(true)
//     }else{
//         console.log(false)
//     }
// }