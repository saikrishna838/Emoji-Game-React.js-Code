// Write your code here.
import './index.css'

const WinOrLoseCard = props => {
  const {isWin, score, onClickPlayAgain} = props

  const gameStatusText = isWin ? 'You Won' : 'You Lose'
  const scoreLabel = isWin ? 'Best Score' : 'Score'
  const resultImgUrl = isWin
    ? 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    : 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

  return (
    <div className="result-card">
      <div className="result-content">
        <h1>{gameStatusText}</h1>
        <p>{scoreLabel}</p>
        <p>{score}/12</p>
        <button type="button" onClick={onClickPlayAgain}>
          Play Again
        </button>
      </div>
      <img src={resultImgUrl} alt="win or lose" className="result-img" />
    </div>
  )
}

export default WinOrLoseCard
