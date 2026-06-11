import React from "react";
import Player from "./Player";
import players from "./players";

function PlayersList() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f0c29, #302b63, #24243e)",
        padding: "40px 20px",
      }}
    >
      <h1
        style={{
          textAlign: "center",
          color: "#00d4ff",
          fontFamily: "'Segoe UI', sans-serif",
          fontWeight: "800",
          fontSize: "2.5rem",
          letterSpacing: "4px",
          textTransform: "uppercase",
          marginBottom: "8px",
          textShadow: "0 0 20px rgba(0,212,255,0.5)",
        }}
      >
        FIFA Player Cards
      </h1>
      <p
        style={{
          textAlign: "center",
          color: "#aaaaaa",
          marginBottom: "40px",
          fontFamily: "'Segoe UI', sans-serif",
        }}
      >
        World's Greatest Football Stars
      </p>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {players.map((player) => (
          <Player key={player.id} {...player} />
        ))}
      </div>
    </div>
  );
}

export default PlayersList;
