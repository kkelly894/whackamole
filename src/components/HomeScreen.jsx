export default function Homescreen({ startGame }) {
  return (
    <div className="home-screen">
      <h1>Frog in a Log</h1>

      <p>Catch frogs to win big, baybee!</p>

      <button
        onClick={() => {
          console.log("button clicked");
          console.log(startGame);
          startGame();
        }}
      >
        Find those frogs
      </button>
    </div>
  );
}
