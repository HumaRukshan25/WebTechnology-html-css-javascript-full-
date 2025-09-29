 const colors = ["green", "red", "yellow", "blue"];
    let gamePattern = [];
    let userPattern = [];
    let started = false;
    let level = 0;
    let currentScore = 0;
    let highScore = localStorage.getItem("highScore") || 0;

    const startBtn = document.getElementById("start-btn");
    const restartBtn = document.getElementById("restart-btn");

    document.getElementById("high-score").textContent = highScore;

    startBtn.addEventListener("click", startGame);
    restartBtn.addEventListener("click", startGame);

    function startGame() {
      started = true;
      level = 0;
      currentScore = 0;
      gamePattern = [];
      userPattern = [];

      document.getElementById("level-title").textContent = "Level 1";
      startBtn.style.display = "none";
      restartBtn.style.display = "none";
      nextSequence();
    }
//?--------------------------------------------------------------------------------------------------------------
//todo: for next round also
//---------------------------------------------------------------------------------------------------------------
//!--------------------------------------------------------------------------------------------------------------
    function nextSequence() {
      userPattern = [];
      level++;
      currentScore = level - 1;
      updateScore();

      document.getElementById("level-title").textContent = `Level ${level}`;

      const randomColor = colors[Math.floor(Math.random() * 4)];
      gamePattern.push(randomColor);

      setTimeout(() => {
        playFullSequence();
      }, 500);
    }

    function updateScore() {
      document.getElementById("current-score").textContent = currentScore;
      if (currentScore > highScore) {
        highScore = currentScore;
        localStorage.setItem("highScore", highScore);
      }
      document.getElementById("high-score").textContent = highScore;
    }

       function playFullSequence() {
      userPattern = [];
      gamePattern.forEach((color, index) => {
        setTimeout(() => {
          flashColor(color);
        }, 600 * index);
      });
    }

    function flashColor(color) {
      const btn = document.getElementById(color);
      btn.classList.add("flash");
      playSound(color);
      setTimeout(() => btn.classList.remove("flash"), 300);
    }

    function playSound(color) {
  const sound = document.getElementById("sound-" + color);
  if (sound) {
    sound.play().catch((e) => console.error("Sound error:", e));
  }
}


    

    document.querySelectorAll(".btn").forEach(btn => {
      btn.addEventListener("click", () => {
        if (!started) return;
        const color = btn.id;
        userPattern.push(color);
        flashColor(color);
        checkAnswer(userPattern.length - 1);
      });
    });

    function checkAnswer(index) {
      if (userPattern[index] === gamePattern[index]) {
        if (userPattern.length === gamePattern.length) {
          setTimeout(nextSequence, 1000);
        }
      } else {
        gameOver();
      }
    }

    

    function gameOver() {
      document.getElementById("level-title").textContent = "❌ Game Over!";
      started = false;
      restartBtn.style.display = "inline-block";
    }
     