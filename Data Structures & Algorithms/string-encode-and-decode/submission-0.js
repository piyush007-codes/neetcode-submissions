class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let res = "";
        for (let i = 0; i < strs.length; i++) {
            res += strs[i].length + "#" + strs[i];
        }
        return res;
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        const res = [];
        let i = 0;

        while (i < str.length) {
            let j = i;
            // Move j until we find '#'
            while (str[j] !== "#") {
                j++;
            }

            // Number between i and j is the word's length
            const length = Number(str.slice(i, j));

            // Slice exact 'length' characters right after '#'
            const word = str.slice(j + 1, j + 1 + length);
            res.push(word);

            // Move i to the start of the next box
            i = j + 1 + length;
        }

        return res;
    }
}