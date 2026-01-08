export function twoNumberSum(arr, targetSum) {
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
