// lc1 两数之和
// 给定一个整数数组 nums 和一个整数目标值 target，请你在该数组中找出 和为目标值 target  的那 两个 整数，并返回它们的数组下标。

/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var twoSum = function (nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (!map.has(target - nums[i])) {
      map.set(nums[i], i);
    } else {
      return [map.get(target - nums[i]), i];
    }
  }
};

/*
时间复杂度：O(n)
    仅对数组 nums 进行一次遍历，遍历次数等于数组长度 n；
空间复杂度：O(n)
    额外空间来源：用于存储已遍历元素的 Map；
    最坏情况：答案出现在数组最后两个元素，此时 Map 会存储前 n-1 个元素，所需空间与数组长度 n 成正比；
*/
