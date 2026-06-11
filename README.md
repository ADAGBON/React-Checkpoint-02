# FIFA Player Cards

A React application that displays FIFA-style player cards for some of the world's greatest football stars.

## Preview

Each card displays:
- Player photo
- Full name & jersey number
- Club team
- Nationality
- Age

## Tech Stack

- [React](https://reactjs.org/) (Create React App)
- [React Bootstrap](https://react-bootstrap.github.io/) — Card component
- [Bootstrap 5](https://getbootstrap.com/) — Base CSS

## Project Structure

```
src/
├── players.js       # Array of player data objects
├── Player.js        # Single player card component
├── PlayersList.js   # Maps over players and renders all cards
└── App.js           # Root component
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v14 or higher
- npm

### Installation

```bash
# Clone the repo
git clone <your-repo-url>
cd fifa-player-cards

# Install dependencies
npm install
```

### Running the App

```bash
npm start
```

Opens at [http://localhost:3000](http://localhost:3000) in your browser.

## Players Featured

| Player | Team | Nationality |
|---|---|---|
| Lionel Messi | Inter Miami CF | Argentina |
| Cristiano Ronaldo | Al Nassr | Portugal |
| Kylian Mbappé | Real Madrid | France |
| Erling Haaland | Manchester City | Norway |
| Vinicius Junior | Real Madrid | Brazil |

## Adding a Player

Open `src/players.js` and add a new object to the array:

```js
{
  id: 6,
  name: "Player Name",
  team: "Club Name",
  nationality: "Country",
  jerseyNumber: 10,
  age: 25,
  image: "https://link-to-player-image.jpg",
}
```

The new card will appear automatically — no other changes needed.

## Key React Concepts Used

- **Component composition** — `App` → `PlayersList` → `Player`
- **Props destructuring** — all attributes destructured directly in the `Player` function signature
- **Spread operator** — `{...player}` passes all data attributes as props in one expression
- **Array `.map()`** — iterates over the players array to render a card per player
- **`defaultProps`** — fallback values defined on the `Player` component
- **Inline styling** — card styled entirely via the React `style` prop

## License

MIT
