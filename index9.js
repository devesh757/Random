// const input = [2,4,6,8];

// // const newArray = [];
// // for(let i = 0;i<input.length;i++){
// //     newArray.push(input[i]*2);
// // }

// // console.log(newArray);
 
// function transform(i){
//     return i * 3;
// }

// const ans = input.map(transform);
// console.log(ans);

// const input = [2,4,6,7,8];
// const input2 = [3,4,5,6,7];

// function transform(i){
//     return i * 2;
// }
// const ans = input.map(transform);
// const ans2 = input2.map(transform);
// console.log(ans);
// console.log(ans2);


// const arr = [2,3,4,5,6,7,8];

// function filterlogic(n){
//     if(n%2==0){
//         return true;
//     }else{
//         return false;
//     }
// }

// const ans = arr.filter(filterlogic);
// console.log(ans);

// const arr = ["harkirat","yash","himanshu","Devesh"];

// const ans = arr.filter(function(n){
//     if(n.startsWith("h")){
//         return true;
//     }else {
//         return false;
//     }
// });
// console.log(ans);

const arr = [2,3,4,5,6,];
 
const map = (arr,fn)=>{
    const transformeArr = [];
    for (let i = 0;i<arr.length;i++){
        transformerArr.push(fn(arr[i]));
    }
    return transformerArr;
}

