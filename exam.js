//n1

//qayta tartiblash
//[m,,,,,,n]


// function reArr(arr) {
//     let maxin = arr.indexOf(Math.max(...arr))
//     let minin = arr.indexOf(Math.min(...arr))
//     let m = Math.max(minin, maxin) - 1;
//     let n = Math.min(minin, maxin) + 1;
//     [arr[m], arr[n]] = [arr[n], arr[m]];
//     [arr[0],arr[6]] = [arr[6],arr[0]];
//     [arr[0],arr[5]] = [arr[5],arr[0]]
//     return arr
// }
// console.log(reArr([3,1,4,1,5,9,2]));





//n2

//unique

// function findUniqueWords(str) {
//     let newArr=[...new Set(str.split(" "))]
//     return newArr
// }
// console.log(findUniqueWords("apple banana apple orange grape"));



//n3

// function findLongestWord(arr) {
//     let max=arr[0]
//     for (let i = 1; i < arr.length; i++) {
//         if (max.length<arr[i].length) {
//             max=arr[i]
//         }
//     }
//     return max
// }
// console.log(findLongestWord(["apple","banana","grapefruit","kiwi"]));





//n4


//sonchalik ko'paytr


// function multiString(str,num) {
//     let newStr=""
//     newStr=str.repeat(num)

//     return newStr
// }
// console.log(multiString("men",3));




//n5


// function findCommon(arr1,arr2) {
//     let newArr=[]
//     for (let i = 0; i < arr1.length; i++) {
//         const element = arr1[i]
//         if (arr2.includes(element)===true) {
//             newArr.push(element)
//         }
//     }
//     return newArr
// }
// console.log(findCommon([1,2,3],[4,3,2]));

