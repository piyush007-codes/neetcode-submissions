class Solution {
    /**
     * @param {character[][]} board
     * @return {boolean}
     */
    isValidSudoku(board) {
        // Create 9 Sets each for rows, columns, and 3x3 boxes
        const rows = Array.from({ length: 9 }, () => new Set());
        const cols = Array.from({ length: 9 }, () => new Set());
        const boxes = Array.from({ length: 9 }, () => new Set());

        for (let r = 0; r < 9; r++) {
            for (let c = 0; c < 9; c++) {
                const val = board[r][c];

                // Skip empty cells
                if (val === '.') {
                    continue;
                }

                const boxIndex = Math.floor(r / 3) * 3 + Math.floor(c / 3);

                // If val already exists in current row, col, or 3x3 box -> invalid
                if (
                    rows[r].has(val) ||
                    cols[c].has(val) ||
                    boxes[boxIndex].has(val)
                ) {
                    return false;
                }

                // Record val in all three sets
                rows[r].add(val);
                cols[c].add(val);
                boxes[boxIndex].add(val);
            }
        }

        return true;
    }
}