const categories = [
    "Old Testament",
    "New Testament",
    "Jesus",
    "Prophets",
    "Miracles",
    "Apostles",
];

const leaderboard = [
    { name: "Nathan", xp: 12840 },
    { name: "Sarah", xp: 11220 },
    { name: "David", xp: 10550 },
];

const catContainer = document.getElementById("categories");

categories.forEach((category) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
    <h1>📖</h1>
    <h3>✨ ${category}</h3>
    <p>Test your knowledge and improve your Bible understanding.</p>
  `;
    catContainer.appendChild(card);
});

const leaderboardContainer = document.getElementById("leaderboard");

leaderboard.forEach((player, index) => {
    const item = document.createElement("div");
    item.className = "item";
    item.innerHTML = `
    <div class="item-inner">
      <div class="rank">${index + 1}</div>
      <div class="item-details">
        <b>${player.name}</b>
        <small>Bible Master</small>
      </div>
    </div>
    <div class="item-score">${player.xp} XP</div>
  `;
    leaderboardContainer.appendChild(item);
});
