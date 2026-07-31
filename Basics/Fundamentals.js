// 1. Find min & max in an array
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


// 2. Find the sum and average of elements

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


// 3. Search for an element (linear search)

function searchElement(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if(arr[i] == target) return i
    }
    return -1;
}

const result3 = searchElement(arr, 20);
console.log(result3)


// 4. Count occurrences of an element or Count frequency of a given element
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


// 5. Remove duplicates from an array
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


// 6. Reverse an array (in-place & extra space)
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



// 7. Check if array is sorted (ascending/descending)
let arr3 = [50, 40, 30, 20, 10]

function isSorted(arr) {
    let n = arr.length;
    let asc = true, dec = true;
    if (n <= 1) return "Ascending"; // an array with 0 or 1 elements is considered sorted

    for (let i = 0; i < n - 1; i++) {
        // if(arr[i] > arr[i + 1]) return "Descending";
        if(arr[i] > arr[i + 1]) asc = false
        if(arr[i] < arr[i + 1]) dec = false
    }

    if(asc) return "Ascending";
    if(dec) return "Descending";
    return "Not Sorted";
    // or 
    // for (let i = 1; i < n; i++) {
    //     if(arr[i - 1] > arr[i]) return "Descending";
    // }    
    return "Ascending";
}

const result9 = isSorted(arr);
const result10 = isSorted(arr3);
console.log(result9)
console.log(result10)


// 8. Copy one array to another (All (brute and optimal ) are O(n) TC and SC. There is no algorithm faster than O(n) because every element must be copied. JavaScript provides built-in methods that internally do the same efficiently.)
// brut
function copyArray(arr) {
    let copy = [];
    for(let i = 0; i < arr.length; i++) {
        copy[i] = arr[i];
    }
    return copy;
}

// optimal methods
function copyArray1 (arr) {
    return arr.slice()
    return Array.from(arr)
    return [...arr]
}

const result11 = copyArray(arr)
console.log(result11)
const result12 = copyArray1(arr)
console.log(result12)

// 9. Find missing number in a range of 1 to n 

function missingNumber(arr) {
    let n = arr.length;
    let expectedSum = (n+1) * (n + 2) / 2;
    let actualSum = arr.reduce((sum, num) => sum + num, 0);
    return expectedSum - actualSum;
}

const result13 = missingNumber([1, 2, 3, 5])
console.log(result13)


// 10. Find the second largest & second smallest element
// brut force - sort the array and return the second largest and second smallest

function secondLargestAndSmallest(arr) {
    let sortArr = [...arr].sort((a, b) => a - b);
    let secondLargest = sortArr[sortArr.length - 2];
    let secondSmallest = sortArr[1];
    return [secondSmallest, secondLargest]
}

// Optimal 
function secondLargestAndSmallest1(arr) {
    let largest = -Infinity;
    let secondLargest = -Infinity;
    let smallest = Infinity;
    let secondSmallest = Infinity;

    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > largest) {
            secondLargest = largest;
            largest = arr[i];
        } else if (arr[i] > secondLargest && arr[i] !== largest) {
            secondLargest = arr[i];
        }

        if (arr[i] < smallest) {
            secondSmallest = smallest;
            smallest = arr[i];
        } else if (arr[i] < secondSmallest && arr[i] !== smallest) {
            secondSmallest = arr[i];
        }
    }

    return [secondSmallest, secondLargest]
}
const result14 = secondLargestAndSmallest([10, 20, 30, 40, 50])
console.log(result14)
const result15 = secondLargestAndSmallest1([10, 20, 30, 40, 50])
console.log(result15)


// 11. LeetCode 26: Remove Duplicates from Sorted Array.
// brute 
function removeDuplicates(arr) {
    if (arr.length === 0) return [];
    const unique = [];
    unique.push(arr[0])
    for(let i = 1; i < arr.length; i++) {
        if(arr[i] !== arr[i - 1]) {
            // unique[i] = arr[i] // wrong - [ 1, <2 empty items>, 2, <1 empty item>, 3, 4, <1 empty item>, 5 ]
            unique.push(arr[i])
        }
    }
    // Copy back to original array
    for (let i = 0; i < unique.length; i++) {
        arr[i] = unique[i];
    }
    return unique.length
    // return unique
}
const random = [1, 1, 1, 2, 2, 3, 4, 4, 5];
// const k = removeDuplicates(random)
// console.log(k) // 5
// console.log(random.slice(0, k)) // [1, 2, 3, 4, 5]


// Time Complexity
// Traversing array → O(n)
// Copying back → O(n)

// Overall:

// O(n)

// Space Complexity
// Temporary array stores unique elements.

// O(n)


// Optimized Approach (Two Pointers)
function removeDuplicates1(arr) {
    let i = 0;
    for(let j = 1; j < arr.length; j++) {
        if(arr[j] !== arr[i]) {
            i++;
            arr[i] = arr[j];    
        }
    }
    // The final length is i + 1 because i is 0-indexed.
    return i + 1;
}

const k = removeDuplicates1(random)
console.log(k) // 5
console.log(random.slice(0, k)) // [1, 2, 3, 4, 5]

// | Approach                  | Time     | Space    |
// | ------------------------- | -------- | -------- |
// | Brute Force (Extra Array) | **O(n)** | **O(n)** |
// | Optimized (Two Pointers)  | **O(n)** | **O(1)** |


// Interview Tip

// If the interviewer asks for:

// Brute force: Explain the temporary array approach first.
// Optimized: Mention that because the array is sorted, duplicates are adjacent, so the two-pointer technique removes duplicates in-place with O(1) extra space. This is the expected optimal solution.


