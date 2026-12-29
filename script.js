const gameboard = (() => {
    let board = ["","","","","","","","",""];

    const addToGameboard = (userIndex, symbol) => {
        let realIndex = userIndex - 1;
        if (checkIfValidIndex(realIndex)) {
            if (checkIfEmpty(realIndex)) {
                board[realIndex] = symbol;
            }
            else {
                throw new Error(`cannot add, spot ${userIndex} is already filled`);
            }
        }
        else {
            throw new Error(`cannot add, ${userIndex} is not a valid spot number. valid spots: integers from 1-9`);
        }
    }

    const checkIfEmpty = (index) => {
        if (board[index] === "")
            return true;
        return false;
    }

    const checkIfValidIndex = (index) => {
        if (index >= 0 && index <= 8 && Number.isInteger(index)) {
            return true;
        }
        return false;
    }

    const resetGameboard = () => {
        board = ["","","","","","","","",""];
    }

    const getGameboard = () => {
        return board
    }

    const displayGameboard = () => {
        let prettyGameboard = ``;
        let count = 1;
        for (const square of board) {
            if (count == 3 || count == 6) {
                if (!square) {
                    prettyGameboard += `_ \n`
                }
                else {
                    prettyGameboard += `${square}\n`
                }
            }
            else {
                if (!square) {
                    prettyGameboard += `_ `
                }
                else {
                    prettyGameboard += `${square} `
                }
            }
            count++;
        }
        console.log(prettyGameboard);
    }

    return {getGameboard, addToGameboard, resetGameboard, displayGameboard};
})()

function createPlayer(name, symbol) {
    const playerName = name;
    const playerSymbol = symbol;
    let score = 0;

    const getPlayerName = () => {
        return playerName
    }

    const getPlayerSymbol = () => {
        return playerSymbol
    }

    const addScore = () => {
        score += 1
    }

    const getScore = () => {
        return score
    }

    return {getPlayerName, getPlayerSymbol, addScore, getScore}
}

const game = (() => {
    const playRound = (player1, player2) => {
        gameboard.resetGameboard();
        let currentPlayer = player1;
        let turn = 0;
        while (turn <= 9) {
            const randomIndex = Math.floor(Math.random() * 9) + 1;
            turn++;
            try {
                playTurn(currentPlayer, randomIndex);
            }
            catch (error) {
                logError(error);
                turn--;
                continue;
            }
            if (turn === 9 && checkForTie()) {
                tie(player1, player2);
                break;
            }
            else if (turn >= 5 && checkForWin()) {
                win(currentPlayer);
                break;
            }
            else {
                currentPlayer = switchCurrentPlayer(currentPlayer, player1, player2);
            }
        }
    }

    const playTurn = (currentPlayer, userIndex) => {
        console.log(`${currentPlayer.getPlayerName()}'s turn. Symbol: ${currentPlayer.getPlayerSymbol()}`);
        try {
            gameboard.addToGameboard(userIndex, currentPlayer.getPlayerSymbol());
        }
        catch (error) {
            throw error;
        }
        gameboard.displayGameboard();
        
    }

    const switchCurrentPlayer = (currentPlayer, player1, player2) => {
        if (currentPlayer === player1) currentPlayer = player2;
        else currentPlayer = player1;
        return currentPlayer;
    }

    const logError = (error) => {
        console.log(error.message);
    }
    
    // checkForTie is only used on turn 9, when the board fills up,
    // so there is no need to internally check whether the gameboard
    // is full
    const checkForTie = () => {
        if (!checkForWin()) return true;
        else return false;    
    }

    const checkForWin = () => {
        let board = gameboard.getGameboard();
        if (checkForVerticalWin(board) ||
            checkForHorizontalWin(board) ||
            checkForDiagonalWin(board)) {
                return true;
            }
        return false;
    }

    const tie = (player1, player2) => {
        console.log(`${player1.getPlayerName()} and ${player2.getPlayerName()} have tied`);
    }

    const win = (currentPlayer) => {
        currentPlayer.addScore();
        if (currentPlayer.getScore() === 1) console.log(`${currentPlayer.getPlayerName()} has won and has 1 point`);
        else console.log(`${currentPlayer.getPlayerName()} has won and has ${currentPlayer.getScore()} points`);
    }

    const checkForVerticalWin = (board) => {
        if (board[0] != "" &&
            board[0] === board[3] &&
            board[0] === board[6]
        ) return true;
        else if (board[1] != "" &&
                 board[1] === board[4] &&
                 board[1] === board[7]
        ) return true;
        else if (board[2] != "" &&
                 board[2] === board[5] &&
                 board[2] === board[8]
        ) return true;
        else return false;
    }

    const checkForHorizontalWin = (board) => {
        if (board[0] != "" &&
            board[0] === board[1] &&
            board[0] === board[2]
        ) return true;
        else if (board[3] != "" &&
                 board[3] === board[4] &&
                 board[3] === board[5]
        ) return true;
        else if (board[6] != "" &&
                 board[6] === board[7] &&
                 board[6] === board[8]
        ) return true;
        else return false;
    }

    const checkForDiagonalWin = (board) => {
        if (board[0] != "" &&
            board[0] === board[4] &&
            board[0] === board[8]
        ) return true;
        else if (board[2] != "" &&
                 board[2] === board[4] &&
                 board[2] === board[6]
        ) return true;
        else return false;
    }

    return {playRound}
})()