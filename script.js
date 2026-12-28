const gameboard = (() => {
    let board = ["","","","","","","","",""];

    const addToGameboard = (userIndex, symbol) => {
        let realIndex = userIndex - 1;
        if (checkIfValidIndex(realIndex)) {
            if (checkIfEmpty(realIndex)) {
                board[realIndex] = symbol;
            }
            else console.log(`cannot add, spot ${userIndex} is already filled`)
        }
        else console.log (`cannot add, ${userIndex} is not a valid spot number. valid spots: integers from 1-9`)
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
