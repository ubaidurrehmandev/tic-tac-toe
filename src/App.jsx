import { useState } from 'react'
import './App.css'

const WINNING_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
]

function getWinner(board) {
  for (const [a, b, c] of WINNING_LINES) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { mark: board[a], line: [a, b, c] }
    }
  }
  return null
}

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [currentPlayer, setCurrentPlayer] = useState('X')
  const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 })
  const [roundResult, setRoundResult] = useState(null)

  const winner = getWinner(board)
  const isDraw = !winner && board.every(Boolean)

  function playSquare(index) {
    if (board[index] || winner || isDraw || roundResult) return

    const nextBoard = [...board]
    nextBoard[index] = currentPlayer
    const winningResult = getWinner(nextBoard)

    setBoard(nextBoard)

    if (winningResult) {
      setScores((previous) => ({
        ...previous,
        [currentPlayer]: previous[currentPlayer] + 1,
      }))
      setRoundResult({ type: 'win', mark: currentPlayer })
    } else if (nextBoard.every(Boolean)) {
      setScores((previous) => ({ ...previous, draws: previous.draws + 1 }))
      setRoundResult({ type: 'draw', mark: currentPlayer })
    } else {
      setCurrentPlayer((previous) => (previous === 'X' ? 'O' : 'X'))
    }
  }

  function startNextRound() {
    setBoard(Array(9).fill(null))
    setRoundResult(null)
    setCurrentPlayer(roundResult?.mark === 'O' ? 'X' : 'O')
  }

  function resetMatch() {
    setBoard(Array(9).fill(null))
    setScores({ X: 0, O: 0, draws: 0 })
    setRoundResult(null)
    setCurrentPlayer('X')
  }

  const status = roundResult?.type === 'win'
    ? `Player ${roundResult.mark} wins!`
    : roundResult?.type === 'draw'
      ? 'It\'s a draw'
      : `Player ${currentPlayer}'s turn`

  return (
    <main className="game-shell">
      <section className="game" aria-label="Tic-Tac-Toe game">
        <header className="game-header">
          <div>
            <p className="eyebrow">Classic match</p>
            <h1>Tic-Tac-Toe</h1>
          </div>
          <button className="icon-button" type="button" onClick={resetMatch} aria-label="Reset match" title="Reset match">
            ↻
          </button>
        </header>

        <div className="scoreboard" aria-label="Match score">
          <div className="score score-x">
            <span>Player X</span>
            <strong>{scores.X}</strong>
          </div>
          <div className="score score-draw">
            <span>Draws</span>
            <strong>{scores.draws}</strong>
          </div>
          <div className="score score-o">
            <span>Player O</span>
            <strong>{scores.O}</strong>
          </div>
        </div>

        <p className="status" aria-live="polite">
          <span className={`status-dot ${roundResult?.type === 'draw' ? 'draw-dot' : currentPlayer === 'X' ? 'x-dot' : 'o-dot'}`} />
          {status}
        </p>

        <div className="board" role="grid" aria-label="Game board">
          {board.map((mark, index) => {
            const isWinningSquare = winner?.line.includes(index)
            return (
              <button
                className={`square ${mark ? `marked mark-${mark.toLowerCase()}` : ''} ${isWinningSquare ? 'winning' : ''}`}
                type="button"
                role="gridcell"
                key={index}
                onClick={() => playSquare(index)}
                disabled={Boolean(mark) || Boolean(winner) || isDraw}
                aria-label={mark ? `Square ${index + 1}: ${mark}` : `Square ${index + 1}: empty`}
              >
                {mark}
              </button>
            )
          })}
        </div>

        {(winner || isDraw) && (
          <button className="next-button" type="button" onClick={startNextRound}>
            Next round
            <span aria-hidden="true">→</span>
          </button>
        )}
      </section>
    </main>
  )
}

export default App
