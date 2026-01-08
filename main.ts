function twoNumberSum(arr, targetSum) {
  const ref = {}

  for (let i = 0; i < arr.length; i++) {
    const arrElement = arr[i]
    ref[arrElement] = i
    
    const targetNum = targetSum - arrElement
    
    if (ref[targetNum]) {
      console.log(targetNum, arrElement)
    }
  }
  
  console.log(ref)
}

twoNumberSum([3, 5, -4, 8, 11, 1, -1, 6], 10)