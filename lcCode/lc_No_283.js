/**
 * 283. 移动零
 * 
 * 给定一个数组 nums，编写一个函数将所有 0 移动到数组的末尾，同时保持非零元素的相对顺序。
 * 请注意 ，必须在不复制数组的情况下原地对数组进行操作
 * 
 * 核心思路：原地操作移动数组内前面的零值，使用快慢指针方法，快指针向后移动，慢指针控制靠前的位置
 */

/**
 * @param {number[]} nums
 * @return {void} Do not return anything, modify nums in-place instead.
 */
var moveZeroes = function (nums) {
    // 使用快慢指针
    let slow = 0;
    for (let fast = 0; fast < nums.length; fast++) {
        if (nums[fast] !== 0) {
            [nums[fast], nums[slow]] = [nums[slow], nums[fast]]
            slow++;
        }
    }
}


/**
 * 时间复杂度: O(n) n 为长度大小
 * 空间复杂度：O(1)
 */