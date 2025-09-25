import React, { useState } from 'react'

const N = 3

function Square({value, onSquareClick}) {
  return (
    <button className="square" onClick={onSquareClick}>{value}</button>
  )
}

function Board({xIsNext, squares, onPlay}) {

  const winner = calculationWinner(squares)
  let status
  if (winner) {
    status = "Winner: " + winner
  } else {
    status = "Next player: " + (xIsNext ? "X" : "O")
  }
  

  function handleClick(i, j) {
    if (squares[i][j] || calculationWinner(squares)){
      return
    }

    const nextSquares = squares.map( row => row.slice())

    if (xIsNext) {
      nextSquares[i][j] = "X"
    } else {
      nextSquares[i][j] = "O"
    }

    onPlay(nextSquares)
  }

  return (
    <>
      <div className='container'>
        <div className="status">{status}</div>
        <div className="board-row">
          <Square value={squares[0][0]} onSquareClick={() => handleClick(0, 0)} />
          <Square value={squares[0][1]} onSquareClick={() => handleClick(0, 1)} />
          <Square value={squares[0][2]} onSquareClick={() => handleClick(0, 2)} />
        </div>
        <div className="board-row">
          <Square value={squares[1][0]} onSquareClick={() => handleClick(1, 0)} />
          <Square value={squares[1][1]} onSquareClick={() => handleClick(1, 1)} />
          <Square value={squares[1][2]} onSquareClick={() => handleClick(1, 2)} />
        </div>
        <div className="board-row">
          <Square value={squares[2][0]} onSquareClick={() => handleClick(2, 0)} />
          <Square value={squares[2][1]} onSquareClick={() => handleClick(2, 1)} />
          <Square value={squares[2][2]} onSquareClick={() => handleClick(2, 2)} />
        </div>
      </div>
    </>
  )
}

function calculationWinner(squares) {
  for (let i = 0; i < N; i++) {
    if (squares[i][0] && squares[i][0] === squares[i][1] && squares[i][0] === squares[i][2]) {
        return squares[i][0]
    }
    if (squares[0][i] && squares[0][i] === squares[1][i] && squares[0][i] === squares[2][i]) {
        return squares[0][i]
    }
  }

  if (squares[0][0] && squares[0][0] === squares[1][1] && squares[0][0] === squares[2][2]) {
    return squares[0][0]
  }
  if (squares[0][2] && squares[0][2] === squares[1][1] && squares[0][2] === squares[2][0]) {
    return squares[0][2]
  }

  return null
}

export default function Game() {

  const [history, setHistory] = useState([
    Array.from({ length: N }, () => Array(N).fill(null))
  ])
  const [currentMove, setCurrentMove] = useState(0)

  const currentSquares = history[currentMove]

  const xIsNext = currentMove % 2 === 0;

  function handlePlay(nextSquares) {
    const nextHistory = [...history.slice(0, currentMove + 1), nextSquares]
    setHistory(nextHistory)
    setCurrentMove(nextHistory.length - 1)
  }

  function jumpTo(nextMove) {
    setCurrentMove(nextMove)
  }

  const moves = history.map((squares, move) => {
    let description
    if (move > 0) {
      description = 'Go to move #' + move
    } else {
      description = 'Go to game start'
    }
    return (
      <li key={move}>
        <button onClick={() => jumpTo(move)}>{description}</button>
      </li>
    )
  })

  return (
    <div className="game">
      <div className="game-board">
        <Board xIsNext={xIsNext} squares={currentSquares} onPlay={handlePlay} />
      </div>
      <div className="game-info">
        <ol>{moves}</ol>
      </div>
    </div>
  )
}