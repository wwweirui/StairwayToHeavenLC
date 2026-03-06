/*
给定一个整数数组  nums，处理以下类型的多个查询:
计算索引 left 和 right （包含 left 和 right）之间的 nums 元素的 和 ，其中 left <= right
实现 NumArray 类：
NumArray(int[] nums) 使用数组 nums 初始化对象
int sumRange(int left, int right) 返回数组 nums 中索引 left 和 right 之间的元素的 总和 ，
包含 left 和 right 两点（也就是 nums[left] + nums[left + 1] + ... + nums[right] )
*/

// NumArray  and method sumRange
// make preSum get [left, right] subSum means return preSum[0, right + 1] - preSum[0, left]

class NumArray {
  constructor(num) {
    this.s = Array(num.length + 1);
    this.s[0] = 0;
    for (let i = 0; i < num.length; i++) {
      this.s[i + 1] = this.s[i] + num[i];
    }
  }

  sumRange(left, right) {
    return this.s[right + 1] - this.s[left];
  }
}
