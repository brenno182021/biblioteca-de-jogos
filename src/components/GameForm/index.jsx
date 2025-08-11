import { useState } from "react"
import PropTypes from "prop-types"
import TextInput from "../TextInput"

GameForm.PropTypes = {
  addGame: PropTypes.func,
}

export default function GameForm({ addGame }) {
  const [title, setTitle] = useState("")
  const [cover, setCover] = useState("")
  const handleSubmit = (ev) => {
    ev.preventDefault()
    addGame({
      title,
      cover,
    })
    setTitle("")
    setCover("")
  }
  return (
    <form onSubmit={handleSubmit}>
      <TextInput id="title" label="Título:" value={title} setValue={setTitle} />
      <TextInput id="cover" label="Capa:" value={cover} setValue={setCover} />
      <button type="submit">Adicionar à biblioteca</button>
    </form>
  )
}
