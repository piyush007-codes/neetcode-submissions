class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        // 1. Count frequency of each number
        const countMap = new Map();
        for (let i = 0; i < nums.length; i++) {
            const current = countMap.get(nums[i]) || 0;
            countMap.set(nums[i], current + 1);
        }

        // 2. Create frequency buckets (index = frequency)
        const buckets = new Array(nums.length + 1);
        for (let i = 0; i < buckets.length; i++) {
            buckets[i] = [];
        }

        for (const [num, freq] of countMap) {
            buckets[freq].push(num);
        }

        // 3. Collect top k elements from highest frequency bucket downwards
        const result = [];
        for (let i = buckets.length - 1; i >= 1; i--) {
            for (let j = 0; j < buckets[i].length; j++) {
                result.push(buckets[i][j]);
                if (result.length === k) {
                    return result;
                }
            }
        }

        return result;
    }
}