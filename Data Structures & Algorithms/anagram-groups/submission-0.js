class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const groups = new Map();

        for (let i = 0; i < strs.length; i++) {
            const word = strs[i];
            const count = new Array(26).fill(0);

            // Count character frequencies for the current word
            for (let j = 0; j < word.length; j++) {
                const index = word.charCodeAt(j) - 97;
                count[index]++;
            }

            // Convert the 26-number array into a unique string key
            const key = count.join('#');

            // Create the bucket if it doesn't exist yet, then push the word
            if (!groups.has(key)) {
                groups.set(key, []);
            }
            groups.get(key).push(word);
        }

        return Array.from(groups.values());
    }
}