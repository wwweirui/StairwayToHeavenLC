/**
 * 42. 接雨水
 * 给定 n 个非负整数表示每个宽度为 1 的柱子的高度图
 * 计算按此排列的柱子，下雨之后能接多少雨水。
 * 
   输入：height = [0,1,0,2,1,0,1,3,2,1,2,1]
   输出：6
   解释：上面是由数组 [0,1,0,2,1,0,1,3,2,1,2,1] 表示的高度图，在这种情况下，可以接 6 个单位的雨水（蓝色部分表示雨水）。
 * 
 * 
 * 思路：接雨水维护前后preMax postMax 当前节水取决于Math.min(preMax, postMax) - currentNum
 * while 循环内的最小移动一直到最高峰
 * ans左右双指针不断移动更新
 * 
 */

/**
 * @param {number[]} height
 * @return {number}
 */
var trap = function (height) {
  let preMax = 0,
    postMax = 0;
  let left = 0;
  let right = height.length - 1;
  let ans = 0;
  // 因为最小的移动，最后相遇一定会在最高点
  while (left < right) {
    preMax = Math.max(height[left], preMax);
    postMax = Math.max(height[right], postMax);
    // 接水由左右Max的min 决定
    if (preMax < postMax) {
      ans += preMax - height[left++];
    } else {
      ans += postMax - height[right--];
    }
  }
  return ans;
};

/**
 * 
复杂度分析
   时间复杂度：O(n)，其中 n 为 height 的长度。
   空间复杂度：O(1)，仅用到若干额外变量。
 */
