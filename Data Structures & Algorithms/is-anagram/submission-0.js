class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        // 1. Fundamental length check
        if (s.length !== t.length) {
            return false;
        }

        // 2. Create a 26-slot array filled with 0s
        const count = new Array(26).fill(0);

        // 3. Increment for s, decrement for t in a single pass
        for (let i = 0; i < s.length; i++) {
            const indexS = s.charCodeAt(i) - 97;
            const indexT = t.charCodeAt(i) - 97;

            count[indexS]++;
            count[indexT]--;
        }

        // 4. Verify every slot returned to 0
        for (let i = 0; i < 26; i++) {
            if (count[i] !== 0) {
                return false;
            }
        }

        return true;
    }
}