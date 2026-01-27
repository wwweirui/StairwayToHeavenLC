/**
438. 找到字符串中所有字母异位词

    给定两个字符串 s 和 p，找到 s 中所有 p 的 异位词 的子串，
    返回这些子串的起始索引。不考虑答案输出的顺序。

    输入: s = "cbaebabacd", p = "abc"
    输出: [0,6]
    解释:
    起始索引等于 0 的子串是 "cba", 它是 "abc" 的异位词。
    起始索引等于 6 的子串是 "bac", 它是 "abc" 的异位词。

    // 固定窗口
 */

/**
 * @param {string} s
 * @param {string} p
 * @return {number[]}
 */

var findAnagrams = function (s, p) {
  function isSame(arr1, arr2) {
    if (arr1.length !== arr2.length) {
      return false;
    }
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] !== arr2[i]) return false;
    }
    return true;
  }
  const cntP = new Array(26).fill(0);
  for (const c of p) {
    cntP[c.charCodeAt() - "a".charCodeAt()]++;
  }

  const ans = [];
  const cntS = new Array(26).fill(0);
  for (let right = 0; right < s.length; right++) {
    cntS[s[right].charCodeAt() - "a".charCodeAt()]++;
    const left = right - p.length + 1;
    if (left < 0) {
      continue;
    }
    if (isSame(cntP, cntS)) {
      ans.push(left);
    }
    cntS[s[left].charCodeAt() - "a".charCodeAt()]--;
  }
  return ans;
};

// 法一: 移动固定窗口

var findAnagrams = function (s, p) {
  // 统计 p 的每种字母的出现次数
  const cntP = new Array(26).fill(0);
  for (const c of p) {
    cntP[c.charCodeAt() - "a".charCodeAt()]++;
  }

  const ans = [];
  const cntS = new Array(26).fill(0); // 统计 s 的长为 len(p) 的子串 t 的每种字母的出现次数
  for (let right = 0; right < s.length; right++) {
    cntS[s[right].charCodeAt() - "a".charCodeAt()]++; // 右端点字母进入窗口
    const left = right - p.length + 1;
    if (left < 0) {
      // 窗口长度不足 len(p)
      continue;
    }
    if (_.isEqual(cntS, cntP)) {
      // t 和 p 的每种字母的出现次数都相同
      ans.push(left); // t 左端点下标加入答案
    }
    cntS[s[left].charCodeAt() - "a".charCodeAt()]--; // 左端点字母离开窗口
  }
  return ans;
};

// 复杂度分析
// 时间复杂度：O(∣Σ∣m+n)，其中 m 是 s 的长度，n 是 p 的长度，∣Σ∣=26 是字符集合的大小。
// 空间复杂度：O(∣Σ∣)。返回值不计入。

// 法二 不定长滑动
var findAnagrams = function (s, p) {
  // 统计 p 的每种字母的出现次数
  const cnt = new Array(26).fill(0);
  for (const c of p) {
    cnt[c.charCodeAt() - "a".charCodeAt()]++;
  }

  const ans = [];
  let left = 0;
  for (let right = 0; right < s.length; right++) {
    const c = s[right].charCodeAt() - "a".charCodeAt();
    cnt[c]--; // 右端点字母进入窗口
    while (cnt[c] < 0) {
      // 字母 c 太多了
      cnt[s[left].charCodeAt() - "a".charCodeAt()]++; // 左端点字母离开窗口
      left++;
    }
    //  就是求和问题
    if (right - left + 1 === p.length) {
      // t 和 p 的每种字母的出现次数都相同（证明见上）
      ans.push(left); // t 左端点下标加入答案
    }
  }
  return ans;
};

/**
复杂度分析
    时间复杂度：O(m+n)，其中 m 是 s 的长度，n 是 p 的长度。
    虽然写了个二重循环，但是内层循环中对 left 加一的总执行次数不会超过 m 次，所以滑窗的时间复杂度为 O(m)。
    空间复杂度：O(∣Σ∣)，其中 ∣Σ∣=26 是字符集合的大小。返回值不计入。
    注：如果特判 m<n 的情况（直接返回空列表），则时间复杂度为 O(m)。


关键问题：为什么 “窗口长度等于 p.length” 就一定是异位词？
这是整个逻辑的核心，需要从计数数组的总和 + 窗口合法性两个维度理解：
前提 1：计数数组的总和规律
初始时，cnt 数组所有元素的总和 = p.length（因为统计的是 p 的字母总数）。
每向右移动一次右边界：cnt[c]-- → 总和减 1；
每向右移动一次左边界：cnt[某个字符]++ → 总和加 1；
因此，整个遍历过程中，cnt 数组的总和 = p.length - (right - left + 1)（窗口长度 = right-left+1）。
前提 2：while 循环保证了 “窗口内所有字符的计数≥0”
当 cnt[c] < 0 时，说明当前窗口中字符 c 的数量超过了 p 中 c 的数量（比如 p 中 a 有 1 个，窗口里 a 有 2 个，cnt[0] 会变成 - 1），此时必须右移左边界，把多余的字符 “踢出去”，直到 cnt[c] ≥ 0。
最终窗口内的所有字符，计数都不会超过 p 中的数量（即 cnt 数组所有元素≥0）。
结论：当窗口长度 = p.length 时
结合前提 1 和前提 2：
窗口长度 = p.length → cnt 数组总和 = p.length - p.length = 0；
cnt 数组所有元素 ≥ 0，且总和为 0 → 每个元素都必须等于 0；
每个元素等于 0 → 窗口内每个字母的出现次数和 p 完全一致（因为初始是 p 的计数，减到 0 说明数量刚好匹配）；
字母数量完全一致 + 窗口长度 = p.length → 这个窗口就是 p 的异位词。

 */
