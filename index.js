const express = require("express");
const { createCanvas, loadImage } = require("canvas");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/rank", async (req, res) => {

  const ranking = req.body.ranking;

  if (!ranking || !ranking.length) {
    return res.status(400).json({ error: "Sem dados" });
  }

  const canvas = createCanvas(900, 150 + ranking.length * 90);
  const ctx = canvas.getContext("2d");

  ctx.fillStyle = "#F5E6CC";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "#2B2B2B";
  ctx.font = "bold 40px Sans";
  ctx.fillText("Ranking NiBank", 40, 60);

  let y = 120;

  for (let i = 0; i < ranking.length; i++) {

    const user = ranking[i];
    const avatar = await loadImage(user.avatar);

    ctx.save();
    ctx.beginPath();
    ctx.arc(90, y, 40, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(avatar, 50, y - 40, 80, 80);
    ctx.restore();

    ctx.fillStyle = "#000";
    ctx.font = "bold 24px Sans";
    ctx.fillText(`#${user.pos}`, 160, y - 10);

    ctx.font = "22px Sans";
    ctx.fillText(user.username, 160, y + 20);

    ctx.fillStyle = "#8B6F47";
    ctx.font = "bold 22px Sans";
    ctx.fillText(
      `${user.coins.toLocaleString()} NiCoins`,
      650,
      y + 10
    );

    y += 90;
  }

  const buffer = canvas.toBuffer("image/png");

  res.set("Content-Type", "image/png");
  res.send(buffer);
});

app.listen(process.env.PORT || 3000, () => {
  console.log("API rodando");
});
