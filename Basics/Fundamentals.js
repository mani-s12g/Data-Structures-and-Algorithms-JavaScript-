// Find min & max in an array
let arr = [10, 20, 30, 40, 50];

function findMinMax(arr) {
    let min = arr[0];
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if(arr[i] < min) {
            min = arr[i];
        } 
        else if (arr[i] > max) {
            max = arr[i];
        }
    }
    return [min, max]
    // return {min, max}
}

const result = findMinMax(arr);
console.log(result)
// console.log(`Min: ${result[0]}, Max: ${result[1]}`);
// console.log(`Min: ${result.min}, Max: ${result.max}`);


// Find the sum and average of elements

function findSumAndAverage(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    let average = sum / arr.length;
    return [sum, average]
}

const result2 = findSumAndAverage(arr);
console.log(result2)


// Search for an element (linear search)

function searchElement(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if(arr[i] == target) return i
    }
    return -1;
}

const result3 = searchElement(arr, 20);
console.log(result3)


// Count occurrences of an element or Count frequency of a given element
let arr2 = [10, 20, 10, 30, 20, 10, 40, 50, 10, 20]

function frequency(arr, target) {
    let count = 0;
    for(let i = 0; i < arr2.length; i++) {
        if(arr2[i] == target) count++;
    }
    return count;
}

const result4 = frequency(arr2, 10)
console.log(result4)


// Remove duplicates from an array

function removeDuplicates(arr) {
    let newArr = []
    let seen = new Set()
    for (let i = 0; i < arr.length; i++) {
        if(!seen.has(arr[i])) {
            seen.add(arr[i])
            // newArr[i] = arr[i] // wrong
            newArr.push(arr[i])
        }
    }
    return newArr
}

const result5 = removeDuplicates(arr2)
console.log(result5)


// Reverse an array (in-place & extra space)
// brute force
// 1
function ReverseArray1(arr) {
    let reverseArr = []
    for (let i = arr.length - 1; i >= 0; i--) {
        reverseArr.push(arr[i])
    }
    return reverseArr
}

// 2 
function ReverseArray2(arr) {
    let revArr = []; let n = arr.length;
    for (let i = 0; i < n; i ++) {
        revArr.push(arr[n - 1 - i])
    }
    return revArr;
}

// 3 In-place reversal with two pointers
function ReverseArray3(arr) {
    let start = 0, end = arr.length - 1;
    while (start < end) {
        // let temp = arr[start];
        // arr[start] = arr[end];
        // arr[end] = temp;
        [arr[start], arr[end]] = [arr[end], arr[start]];
        start++; end--;
    }
    return arr;
}

// 4 Using ES6 spread operator 
function ReverseArray4(arr) {
    return [...arr].reverse();
}



// const result6 = ReverseArray1(arr)
// console.log(result6)
const result7 = ReverseArray2(arr)
console.log(result7)
// const result8 = ReverseArray3(arr)
// console.log(result8)



// Check if array is sorted (ascending/descending)
let arr3 = [50, 40, 30, 20, 10]

function isSorted(arr) {
    let n = arr.length;
    if (n <= 1) return "Ascending"; // an array with 0 or 1 elements is considered sorted

    // for (let i = 0; i < n - 1; i++) {
    //     if(arr[i] > arr[i + 1]) return "Descending";
    // }
    // or 
    for (let i = 1; i < n; i++) {
        if(arr[i - 1] > arr[i]) return "Descending";
    }    
    return "Ascending";
}

const result9 = isSorted(arr);
console.log(result9)
