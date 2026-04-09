import{ useState } from 'react';

import Player from './components/Player.jsx';
import GameBoard from './components/GameBoard.jsx';
import Log from './components/Log.jsx';
import GameOver from './components/GameOver.jsx';
import { WINNING_COMBINATIONS } from './components/WinningCombinations.js'; 

const PLAYERS = {
  'X': 'Player 1',
  'O': 'Player 2' 
};
const INITIAL_GAME_BOARD = [
    [null, null, null],
    [null, null, null],
    [null, null, null]
]

function deriveActivePlayer(gameTurns){
  let currentPlayer = 'X';

  if(gameTurns.length>0 && gameTurns[0].player === 'X'){
      currentPlayer = 'O';
    }
  return currentPlayer;
}

function deriveGameBoard(gameTurns){
  const gameBoard = INITIAL_GAME_BOARD.map(row => [...row]);

  for(let turn of gameTurns){
    const {square, player} = turn;
    const {row, col} = square;

    gameBoard[row][col] = player;
  }

  return gameBoard;
}

function deriveWinner(gameBoard, players){
  let winner;

  for (const combination of WINNING_COMBINATIONS){
    const firstSquareSymbol = gameBoard[combination[0].row][combination[0].column];
    const secondSquareSymbol = gameBoard[combination[1].row][combination[1].column];
    const thirdSquareSymbol = gameBoard[combination[2].row][combination[2].column];
  
    if(firstSquareSymbol && 
      firstSquareSymbol === secondSquareSymbol && 
      firstSquareSymbol === thirdSquareSymbol)
      {
       return players[firstSquareSymbol]; 
    }
  }
  return winner;
}

function App() {
  const [players, setPlayers] = useState(PLAYERS);

  const [gameTurns, setGameTurns] = useState([]);
//const [hasWinner, setHasWinner] = useState(false);
//const [activePlayer, setActivePlayer] = useState('X');
  
const activePlayer = deriveActivePlayer(gameTurns); // this is for the UI to know which player is active
const gameBoard = deriveGameBoard(gameTurns); 
const winner = deriveWinner(gameBoard, players);
const hasDraw = gameTurns.length === 9 && !winner;

  function handleSelectSquare(rowIndex, colIndex) {

    //setActivePlayer(prevActivePlayer => prevActivePlayer === 'X' ? 'O' : 'X');
    setGameTurns(prevTurns => {
    const activePlayer = deriveActivePlayer(prevTurns); //this is for the game logic to know which player is active

      const updatedTurns = [
        {square:{row: rowIndex, col: colIndex}, player: activePlayer},
         ...prevTurns
        ];
      return updatedTurns;
    });
  }

  function handleResetGame(){
    setGameTurns([]);
  }

  function handlePlayerNameChange(symbol, newName){
    setPlayers(prevPlayers => {
      return {
        ...prevPlayers,
        [symbol]: newName
      }
    });
  }

  return (
    <main>
      <div id="game-container">
        <ol id="players" className="highlight-player">
          <Player initialName={PLAYERS.X} symbol="X" isActive={activePlayer === 'X'} onChangeName={handlePlayerNameChange} />
          <Player initialName={PLAYERS.O} symbol="O" isActive={activePlayer === 'O'} onChangeName={handlePlayerNameChange} />
        </ol>
        {(winner || hasDraw)  && <GameOver winner={winner} onRestart={handleResetGame} />}
        <GameBoard 
          onSelectSquare={handleSelectSquare} 
          board={gameBoard}
        />
      </div>
      <Log turns={gameTurns}/>
    </main>
  ); 
}

export default App;
