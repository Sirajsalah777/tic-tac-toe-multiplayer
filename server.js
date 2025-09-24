const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const path = require('path');

const app = express();
const server = http.createServer(app);
const io = socketIo(server);

app.use(express.static(path.join(__dirname, 'public')));

const games = new Map();

io.on('connection', (socket) => {
    console.log('New client connected');

    socket.on('joinGame', (roomId) => {
        if (!games.has(roomId)) {
            games.set(roomId, {
                board: Array(9).fill(null),
                players: [],
                currentPlayer: 'X'
            });
        }

        const game = games.get(roomId);
        
        if (game.players.length >= 2) {
            socket.emit('roomFull');
            return;
        }

        const player = game.players.length === 0 ? 'X' : 'O';
        game.players.push({ id: socket.id, symbol: player });
        socket.join(roomId);
        socket.emit('playerAssigned', player);

        if (game.players.length === 2) {
            io.to(roomId).emit('gameStart', { board: game.board, currentPlayer: game.currentPlayer });
        }
    });

    socket.on('makeMove', ({ roomId, index }) => {
        const game = games.get(roomId);
        if (!game) return;

        const player = game.players.find(p => p.id === socket.id);
        if (!player || player.symbol !== game.currentPlayer || game.board[index] !== null) {
            return;
        }

        game.board[index] = game.currentPlayer;
        game.currentPlayer = game.currentPlayer === 'X' ? 'O' : 'X';

        const winner = checkWinner(game.board);
        const isDraw = !game.board.includes(null);

        io.to(roomId).emit('gameUpdate', {
            board: game.board,
            currentPlayer: game.currentPlayer,
            winner,
            isDraw
        });
    });

    socket.on('restartGame', (roomId) => {
        const game = games.get(roomId);
        if (game) {
            game.board = Array(9).fill(null);
            game.currentPlayer = 'X';
            io.to(roomId).emit('gameRestart', {
                board: game.board,
                currentPlayer: game.currentPlayer
            });
        }
    });

    socket.on('disconnect', () => {
        games.forEach((game, roomId) => {
            game.players = game.players.filter(p => p.id !== socket.id);
            if (game.players.length === 0) {
                games.delete(roomId);
            } else {
                io.to(roomId).emit('playerDisconnected');
            }
        });
    });
});

function checkWinner(board) {
    const lines = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
        [0, 4, 8], [2, 4, 6] // diagonals
    ];

    for (const [a, b, c] of lines) {
        if (board[a] && board[a] === board[b] && board[a] === board[c]) {
            return board[a];
        }
    }
    return null;
}

const PORT = process.env.PORT || 3001;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
