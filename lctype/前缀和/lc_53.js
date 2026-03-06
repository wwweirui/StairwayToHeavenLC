var maxSubArray = function (nums) {
  let ans = -Infinity;
  let minPreSum = 0;
  let preSum = 0;
  for (const x of nums) {
    preSum += x; // 当前的前缀和
    ans = Math.max(ans, preSum - minPreSum); // 减去前缀和的最小值
    minPreSum = Math.min(minPreSum, preSum); // 维护前缀和的最小值
  }
  return ans;
};

// find min presum and get the current presum
// we need get ans in loop cause min is left and presum is right
function maxSubArray(nums) {
  // get the max subSum
  let ans = -Infinity;
  let preSum = 0;
  let minPre = 0;
  for (const x of nums) {
    preSum += x;
    ans = Math.max(ans, preSum - minPre);
    minPre = Math.min(minPre, preSum);
  }
  return ans;
}
