/**
 * lc.15 三数之和
 * 
 * 给你一个整数数组 nums ，判断是否存在三元组 [nums[i], nums[j], nums[k]] 
 * 满足 i != j、i != k 且 j != k ，同时还满足 nums[i] + nums[j] + nums[k] == 0 。
 * 请你返回所有和为 0 且不重复的三元组。
 * 
 * 注意：答案中不可以包含重复的三元组
 * 
 * 核心思路： 三数之和可以类比到两数之和的拓展版本，就是找出 -x =  y + z 的计算
 *  拓展下来就是两个循环，外面x的下标大循环，子循环是 y z 下标循环
 * 同时可以注意几点优化(break [x + nums[i + 1] + nums[i + 2]] or continue [x + 后两位小于0])
 * 和答案不可以包含重复的逻辑(continue)
 */

/**
 * @param {number[]} nums
 * @return {number[][]}
 */
var threeSum = function (nums) {
    // 三数之和
    nums.sort((a, b) => a - b);
    const n = nums.length;
    const ans = [];
    for (let i = 0; i < n - 2; i++) {
        const x = nums[i];
        if (i > 0 && x === nums[i - 1]) continue;
        if (x + nums[i + 1] + nums[i + 2] > 0) break;
        if (x + nums[n - 2] + nums[n - 1] < 0) continue;

        let j = i + 1, k = n - 1;
        while (j < k) {
            const s = x + nums[j] + nums[k]
            if (s > 0) {
                k--;
            } else if (s < 0) {
                j++
            } else {
                // get three sun zero
                ans.push([x, nums[j], nums[k]])
                for (j++; j < k && nums[j] === nums[j - 1]; j++);
                for (k--; j < k && nums[k] === nums[k + 1]; k--);
            }
        }
    }
    return ans;
};

/**
 * 时间复杂度: O(n²) 排序是O(nlogn) 内外两层循环n
 * 空间复杂度：O(1) 没有使用额外的空间
 * 
 */