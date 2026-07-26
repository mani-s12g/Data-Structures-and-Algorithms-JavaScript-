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
