class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // Count the frequency of each number
        const freqMap = new Map();
        for (const num of nums) {
            freqMap.set(num, (freqMap.get(num) || 0) + 1);
        }

        // Create an array of unique numbers and sort by frequency
        const uniqueNums = Array.from(freqMap.keys());
        uniqueNums.sort((a, b) => freqMap.get(b) - freqMap.get(a));

        // Return the first k numbers
        return uniqueNums.slice(0, k);
    }
}
