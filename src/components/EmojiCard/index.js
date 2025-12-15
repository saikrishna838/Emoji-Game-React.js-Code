// Write your code here.
import './index.css'

const EmojiCard = props => {
  const {emojiDetails, onEmojiClick} = props
  const {id, emojiUrl, emojiName} = emojiDetails

  const handleClick = () => {
    onEmojiClick(id)
  }

  return (
    <li className="emoji-item">
      <button type="button" className="emoji-btn" onClick={handleClick}>
        <img src={emojiUrl} alt={emojiName} className="emoji-img" />
      </button>
    </li>
  )
}

export default EmojiCard
