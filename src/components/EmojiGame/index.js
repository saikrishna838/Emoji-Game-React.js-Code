/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.
// EmojiGame/index.js
import {Component} from 'react'
import EmojiCard from '../EmojiCard'
import NavBar from '../NavBar'
import WinOrLoseCard from '../WinOrLoseCard'
import './index.css'

class EmojiGame extends Component {
  state = {
    clickedEmojis: [],
    isGameInProgress: true,
    score: 0,
    topScore: 0,
  }

  onEmojiClick = id => {
    const {clickedEmojis, isGameInProgress} = this.state

    if (!isGameInProgress) return

    if (clickedEmojis.includes(id)) {
      this.finishGame()
    } else {
      const updatedClicked = [...clickedEmojis, id]

      if (updatedClicked.length === 12) {
        this.setState(prevState => ({
          clickedEmojis: updatedClicked,
          score: 12,
          topScore: Math.max(prevState.topScore, 12),
          isGameInProgress: false,
        }))
      } else {
        this.setState({
          clickedEmojis: updatedClicked,
          score: updatedClicked.length,
        })
      }
    }
  }

  finishGame = () => {
    this.setState(prevState => ({
      isGameInProgress: false,
      topScore: Math.max(prevState.topScore, prevState.score),
    }))
  }

  resetGame = () => {
    this.setState({
      clickedEmojis: [],
      isGameInProgress: true,
      score: 0,
    })
  }

  getShuffledEmojis = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  render() {
    const {clickedEmojis, isGameInProgress, score, topScore} = this.state
    const emojis = this.getShuffledEmojis()

    return (
      <div className="app-container">
        <NavBar
          score={score}
          topScore={topScore}
          isGameInProgress={isGameInProgress}
        />
        <div className="game-body">
          {isGameInProgress ? (
            <ul className="emoji-list">
              {emojis.map(emoji => (
                <EmojiCard
                  key={emoji.id}
                  emojiDetails={emoji}
                  onEmojiClick={this.onEmojiClick}
                />
              ))}
            </ul>
          ) : (
            <WinOrLoseCard
              isWin={clickedEmojis.length === 12}
              score={score}
              onClickPlayAgain={this.resetGame}
            />
          )}
        </div>
      </div>
    )
  }
}

export default EmojiGame
