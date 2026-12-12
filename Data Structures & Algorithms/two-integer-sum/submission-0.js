class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        const seen = new Map(); // stores: number -> index

        for (let i = 0; i < nums.length; i++) {
            const complement = target - nums[i];

            if (seen.has(complement)) {
                return [seen.get(complement), i];
            }

            seen.set(nums[i], i);
        }

        return [];
    }
}