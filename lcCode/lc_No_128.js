/**
 * 128. 最长连续序列
 *
 * 给定一个未排序的整数数组 nums ，找出数字连续的最长序列（不要求序列元素在原数组中连续）的长度。
 * 请你设计并实现时间复杂度为 O(n) 的算法解决此问题。
 *
 * 核心思路：对于 nums 中的元素 x，以 x 为起点，不断查找下一个数 x+1,x+2,⋯ 是否在 nums 中，并统计序列的长度。
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var longestConsecutive = function (nums) {
  // 查找最长连续数列数量
  const numSet = new Set(nums);
  let ans = 0;
  for (const x of nums) {
    // 若存在更小的就跳过这个数
    if (numSet.has(x - 1)) {
      continue;
    }
    let y = x + 1;
    while (numSet.has(y)) {
      y++;
    }
    // y - 1 到x
    ans = Math.max(y - x, ans);
  }
  return ans;
};

/**
 * 时间复杂度：O(n)
 *  其中 n 是 nums 的长度。在二重循环中，每个元素至多遍历两次：在外层循环中遍历一次，
 *  在内层循环中遍历一次。所以二重循环的时间复杂度是 O(n) 的。比如 nums=[1,2,3,4]，其中 2,3,4 不会进入内层循环，只有 1 会进入内层循环。
 * 空间复杂度：O(m)
 *  其中 m 是 nums 中的不同元素个数。
 */
