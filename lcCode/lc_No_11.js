/**
 * 11. 盛最多水的容器
 * 
 * 给定一个长度为 n 的整数数组 height 。有 n 条垂线，第 i 条线的两个端点是 (i, 0) 和 (i, height[i]) 。
 * 找出其中的两条线，使得它们与 x 轴共同构成的容器可以容纳最多的水。
 * 返回容器可以储存的最大水量。
 * 说明：你不能倾斜容器。
 * 
 * 核心思路：木桶的短板原理，两端开始向内收缩寻找面积最大
 */

/**
 * @param {number[]} height
 * @return {number}
 */
var maxArea = function (height) {
    // 短板定律  左右两边看最短
    let right = height.length - 1;
    let left = 0;
    let ans = 0
    while (left < right) {
        let area = Math.min(height[left], height[right]) * (right - left)
        ans = Math.max(area, ans)
        if (height[left] <= height[right]) {
            left++
        } else {
            right--
        }
    }
    return ans
};

/**
 * 时间复杂度：O(n)  其中 n 是 height 的长度。
 * 空间复杂度: O(1)
 */