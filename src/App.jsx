import Game from "./components/Game"
import GameForm from "./components/GameForm"
import useGameCollection from "./hooks/useGameCollection"

export default function App() {
  const { games, addGame, removeGame } = useGameCollection()

  return (
    <>
      <div id="app">
        <h1>Biblioteca de jogos</h1>
        <GameForm addGame={addGame} />
        <div className="games">
          {games.length > 0 ? (
            games.map((game) => (
              <Game
                Key={game.id}
                title={game.title}
                cover={game.cover}
                onRemove={() => removeGame(game.id)}
              />
            ))
          ) : (
            <h2
              style={{
                margin: "4rem auto",
              }}
            >
              Parece que ainda não tem nada aqui. Tente adicionar alguns jogos!
            </h2>
          )}
        </div>
      </div>
    </>
  )
}
