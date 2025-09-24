class TicTacToe {
    constructor() {
        this.board = this.initializeBoard();
        this.currentPlayer = 'X';
        this.scores = { X: 0, O: 0 }; // Initialize scores
        this.aiOpponent = new AIOpponent('O');
    }

    initializeBoard() {
        return [
            ['', '', ''],
            ['', '', ''],
            ['', '', '']
        ];
    }

    makeMove(row, col) {
        if (this.board[row][col] === '') {
            this.board[row][col] = this.currentPlayer;
            const winningCombination = this.checkWin();
            if (winningCombination) {
                this.scores[this.currentPlayer]++; // Increment score
                return `${this.currentPlayer} wins with combination ${winningCombination}!`;
            }
            if (this.checkDraw()) {
                return 'Draw!';
            }
            this.switchPlayer();
            const flatBoard = this.board.flat();
            const aiMove = this.aiOpponent.makeMove(flatBoard);
            const aiRow = Math.floor(aiMove / 3);
            const aiCol = aiMove % 3;
            this.board[aiRow][aiCol] = 'O';
            const aiWinningCombination = this.checkWin();
            if (aiWinningCombination) {
                this.scores['O']++; // Increment score
                return `O wins with combination ${aiWinningCombination}!`;
            }
            if (this.checkDraw()) {
                return 'Draw!';
            }
            this.switchPlayer();
        }
        return null;
    }

    checkWin() {
        const winningCombinations = [
            [[0, 0], [0, 1], [0, 2]],
            [[1, 0], [1, 1], [1, 2]],
            [[2, 0], [2, 1], [2, 2]],
            [[0, 0], [1, 0], [2, 0]],
            [[0, 1], [1, 1], [2, 1]],
            [[0, 2], [1, 2], [2, 2]],
            [[0, 0], [1, 1], [2, 2]],
            [[0, 2], [1, 1], [2, 0]]
        ];
        for (const combination of winningCombinations) {
            const [[a, b], [c, d], [e, f]] = combination;
            if (this.board[a][b] && this.board[a][b] === this.board[c][d] && this.board[a][b] === this.board[e][f]) {
                return combination; // Return the winning combination
            }
        }
        return null;
    }

    checkDraw() {
        return this.board.flat().every(cell => cell !== '');
    }

    resetGame() {
        this.board = this.initializeBoard();
        this.currentPlayer = 'X';
    }

    getScores() {
        return this.scores;
    }

    switchPlayer() {
        this.currentPlayer = this.currentPlayer === 'X' ? 'O' : 'X';
    }
}

class AIOpponent {
    constructor(playerSymbol) {
        this.playerSymbol = playerSymbol;
    }

    makeMove(board) {
        const availableMoves = board.reduce((acc, val, index) => {
            if (val === '') acc.push(index);
            return acc;
        }, []);
        const randomMove = availableMoves[Math.floor(Math.random() * availableMoves.length)];
        return randomMove;
    }
}

module.exports = TicTacToe;
