// DSA ALGORITHMS
let arr = [2, 4, 1, 5, 7, 3];

const binarySearch = (arr, item) => {
  let low = 0;
  let high = arr.length - 1;
  let mid;
  let loc = -1;

  while (low <= high) {
    mid = Math.floor((low + high) / 2);
    if (arr[mid] === item) {
      loc = mid;
      console.log("Item found at the index ... ", loc);
      return loc;
    } else if (item > arr[mid]) {
      low = mid + 1;
    } else {
      high = mid - 1;
    }
  }

  console.log("Data not found ....");
  return loc;
};

const linearSearch = (arr, item) => {
  const length = arr.length;
  let foundIdx;
  for (let i = 0; i <= length - 1; i++) {
    if (arr[i] == item) {
      foundIdx = i;
      break;
    } else {
      foundIdx = -1;
    }
  }
  if (foundIdx > 0) {
    console.log(
      `item : ${item} found at ${foundIdx}th index. and ${foundIdx + 1}th place`
    );
  } else {
    console.log("Item  not found");
  }
};

const mergeSort = (arr) => {
  if (arr.length < 2) {
    return arr;
  }
  const mid = Math.floor(arr.length / 2);
  const left = arr.slice(0, mid);
  const right = arr.slice(mid); // Corrected slice
  return merge(mergeSort(left), mergeSort(right));
};

const merge = (left, right) => {
  const sortedArray = [];
  while (left.length && right.length) {
    if (left[0] < right[0]) {
      sortedArray.push(left.shift());
    } else {
      sortedArray.push(right.shift());
    }
  }
  return [...sortedArray, ...left, ...right];
};

const bubbleSort = (arr) => {
  const length = arr.length;
  for (let i = 0; i < length - 1; i++) {
    for (let j = 0; j < length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
};

const selectionSort = (arr) => {
  const length = arr.length;
  for (let i = 0; i < length; i++) {
    let minIndex = i;
    for (let j = i + 1; j < length; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    if (minIndex != i) {
      let temp = arr[i];
      arr[i] = arr[minIndex];
      arr[minIndex] = temp;
    }
  }
  return arr;
};

const insertionSort = (arr) => {
  const length = arr.length;
  for (let i = 1; i < length; i++) {
    let key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j = j - 1;
    }
    arr[j + 1] = key;
  }
  return arr;
};
