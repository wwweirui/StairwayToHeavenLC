/**
 * 
    3. 无重复字符的最长子串

    给定一个字符串 s ，请你找出其中不含有重复字符的 最长 子串 的长度。

    输入: s = "abcabcbb"
    输出: 3 
    解释: 因为无重复字符的最长子串是 "abc"，所以其长度为 3。注意 "bca" 和 "cab" 也是正确答案。

    思路：滑动窗口，找出无重复字符的最长子串,关键是要维护窗口，窗口使用set维护
    右边指针不断向后移动，窗口判断重复元素后缩小left++
 */

/**
 * @param {string} s
 * @return {number}
 */
var lengthOfLongestSubstring = function (s) {
  let left = 0;
  let ans = 0;
  const longWindow = new Set();
  for (let right = 0; right < s.length; right++) {
    let cur = s[right];
    while (longWindow.has(cur)) {
      // 缩小窗口
      longWindow.delete(s[left]);
      left++;
    }
    longWindow.add(cur);
    ans = Math.max(ans, right - left + 1);
  }
  return ans;
};

/**

复杂度分析
时间复杂度：O(n)，其中 n 为 s 的长度。注意 left 至多增加 n 次，所以整个二重循环至多循环 O(n) 次。
空间复杂度：O(∣Σ∣)，其中 ∣Σ∣ 为字符集合的大小，本题中字符均为 ASCII 字符，所以 ∣Σ∣≤128。
 */
