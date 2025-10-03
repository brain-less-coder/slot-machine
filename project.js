// 1. money deposit
// 2. number of lines should be determined to get bet on
// 3. bet amount should be collected
// 4. spin
// 5. check win or lose
// 6. give money/take money
// 7. play again

const { forwardRef } = require("react");

// function deposit() {
//     return 1
// }
const prompt = require("prompt-sync")();

const ROWS = 3;
const COLS = 3;

const SYMBOLS_COUNT = {
    A:2,
    B:4,
    C:6,
    D:8
};
// SYMBOLS_COUNT["A"]->2
const SYMBOLS_VALUE = {
    A:5,
    B:4,
    C:3,
    D:2
};



const Deposit = () => {
    while(true){
        const DepoAmt = prompt("Enter the Deposit amount: ");
            const numDepoAmt = parseFloat(DepoAmt); //convert to float-number
        if (isNaN(numDepoAmt) || numDepoAmt <= 0){
            console.log("Invalid Deposit Amount,TRY AGAIN!");
        }
        else{
            return numDepoAmt;
        }
    }
};

const getNumberOfLines = () => {
    while(true){
        const Lines = prompt("Enter the Number of lines you want to bet on (1-3): ");
            const numLines = parseFloat(Lines); //convert to float-number
        if (isNaN(numLines) || numLines <= 0 || numLines > 3){
            console.log("Invalid Number of Lines,TRY AGAIN!");
        }
        else{
            return numLines;
        }
    }
};
 
const getBet = (balance,lines) => {
    while(true){
        const bet = prompt("Enter the bet per line : ");
            const numBet = parseFloat(bet); //convert to float-number
        if (isNaN(numBet) || numBet <= 0 || numBet > (balance/lines)){
            console.log("Invalid Bet,TRY AGAIN!");
        }
        else{
            return numBet;
        }
    }
};
const spin  = () =>{
    const symbols = [];
    for (const [symbol,count] of Object.entries(SYMBOLS_COUNT)){
        for(let i = 0;i<count;i++){
            symbols.push(symbol);
        }
    }
    const reels = [];
    for(let i = 0; i<COLS; i++){
        reels.push([]);
        const reelSymbols = [...symbols];
        for (let j = 0; j<ROWS;j++){
            const randomIndex = Math.floor(Math.random() * reelSymbols.length);
            const selectedSymbol = reelSymbols[randomIndex];
            reels[i].push(selectedSymbol);
            reelSymbols.splice(randomIndex,1);
      }
    }
    return reels;
};
const transpose = (reels) =>{
    const rows = [];
    for(let i = 0;i<ROWS;i++){
        rows.push([]);
        for(let j = 0;j<COLS;j++){
            rows[i].push(reels[j][i]);
        }
    }
    return rows;
}
const PrintRows = (rows) => {
    for (const row of rows) {
        let rowString = "";
        for (const [i, symbol] of row.entries()) {
            rowString += symbol;
            if (i != row.length - 1) {
                rowString += " | ";
            }
        }
        console.log(rowString);
    }
};
const getWinnings = (rows,bet,lines) =>{
    let winnings = 0;
    for(let row =0;row<lines;row++){
        const symbols = rows[row];
        let allSame = true;

        for(const symbol of symbols){
            if(symbol != symbols[0]){
                allSame = false;
                break;
            }
        }
        if(allSame){
            winnings += bet * SYMBOLS_VALUE[symbols[0]] 
        }
    }
    return winnings;
}

let balance = Deposit(); // we can change its value 
while (true) {
    if (balance <= 0) {
        console.log("You ran out of money!");
        break;
    }

    const lines = getNumberOfLines();
    const bet = getBet(balance, lines);
    const reels = spin();
    const rows = transpose(reels);
    PrintRows(rows);

    const winnings = getWinnings(rows, bet, lines);
    balance -= bet * lines;
    balance += winnings;

    console.log("You won $" + winnings);
    console.log("Your new balance is $" + balance);

    const playAgain = prompt("Play again? (y/n): ");
    if (playAgain.toLowerCase() !== "y") break;
}

