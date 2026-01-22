/**
 * 字母异位词分组
 *
 * 给你一个字符串数组，请你将 字母异位词 组合在一起。可以按任意顺序返回结果列表。
 *
 * 输入: strs = ["eat", "tea", "tan", "ate", "nat", "bat"]
 * 输出: [["bat"],["nat","tan"],["ate","eat","tea"]]
 */

/**
 * @param {string[]} strs
 * @return {string[][]}
 */
var groupAnagrams = function (strs) {
  const map = new Map();
  for (const x of strs) {
    const sortX = x.split("").sort().join("");
    // 若不存在则返回空数组，然后push当前元素，再存入Map
    const arr = map.get(sortX) || [];
    arr.push(x);
    map.set(sortX, arr);
  }
  return Array.from(map.values());
};

// 思路： 用哈希表分组，把排序后的字符串当作哈希表的 key，排序前的字符串加到对应的列表中（哈希表的 value）。最后把哈希表的所有 value 加到一个列表中返回

/**
 * 时间复杂度分析： O (n * k log k)
 *  1. 外层遍历：O (n)
 *      代码通过 for...of 遍历 strs 数组，仅遍历一次，次数等于数组长度 n
 *  2. 字符串处理（核心耗时）：O (k log k) per string
 *      对每个字符串 x 执行的 split("").sort().join("") 是时间消耗的核心：
 *      split("") 和 join("")：都是线性操作，时间复杂度为 O(k)（遍历字符串的每个字符）；
 *      sort()：JavaScript 中数组的 sort 方法底层是 Timsort 算法，对长度为 k 的字符数组排序的时间复杂度为 O(k log k)（这是排序的最优时间复杂度）。
 * 总时间复杂度：O (n * k log k)
 * 外层遍历的 O(n) 乘以每个字符串处理的 O(k log k)，是该算法的最终时间复杂度。
 *
 * 空间复杂度：O (nk)
 *      Map 的键：是排序后的字符串，每个键的长度为 k，最坏情况下（所有字符串都不是异位词）有 n 个不同的键，键的总空间为 O(nk)
 *      Map 的值：是存储原字符串的数组，所有数组的元素总数等于输入的字符串总数 n，每个字符串长度为 k，总空间为 O(nk)
 * 总空间复杂度：O (nk)
 */
