import React from "react";
import { Card, Badge } from "react-bootstrap";

function Player({ name, team, nationality, jerseyNumber, age, image }) {
  return (
    <Card
      style={{
        width: "16rem",
        margin: "16px",
        borderRadius: "12px",
        overflow: "hidden",
        boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
        background: "linear-gradient(145deg, #1a1a2e, #16213e)",
        border: "2px solid #00d4ff",
        color: "#ffffff",
        transition: "transform 0.2s",
      }}
      onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.04)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
    >
      <div
        style={{
          background: "linear-gradient(135deg, #00d4ff, #0080ff)",
          padding: "8px",
          textAlign: "center",
          fontSize: "0.75rem",
          fontWeight: "bold",
          letterSpacing: "2px",
          textTransform: "uppercase",
        }}
      >
        FIFA Player Card
      </div>

      <Card.Img
        variant="top"
        src={image}
        alt={name}
        style={{
          height: "200px",
          objectFit: "cover",
          objectPosition: "top",
        }}
      />

      <Card.Body style={{ padding: "16px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "8px",
          }}
        >
          <Card.Title
            style={{
              margin: 0,
              fontSize: "1.1rem",
              fontWeight: "bold",
              color: "#00d4ff",
            }}
          >
            {name}
          </Card.Title>
          <Badge
            style={{
              background: "linear-gradient(135deg, #00d4ff, #0080ff)",
              fontSize: "1rem",
              padding: "6px 10px",
              borderRadius: "8px",
            }}
          >
            #{jerseyNumber}
          </Badge>
        </div>

        <div style={{ fontSize: "0.85rem", lineHeight: "1.8" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "#aaaaaa" }}>Team</span>
            <span style={{ fontWeight: "600" }}>{team}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "#aaaaaa" }}>Nationality</span>
            <span style={{ fontWeight: "600" }}>{nationality}</span>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ color: "#aaaaaa" }}>Age</span>
            <span style={{ fontWeight: "600" }}>{age}</span>
          </div>
        </div>
      </Card.Body>
    </Card>
  );
}

Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  image: "https://via.placeholder.com/300x200?text=No+Image",
};

export default Player;
