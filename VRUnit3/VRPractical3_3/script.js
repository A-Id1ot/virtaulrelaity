let rnd = (l, u) => Math.floor(Math.random() * (u - l) + l);
let maze = [
  "xpxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  "xpxpppppppppxpppppppppxpppppppypppppppppxppppppx",
  "xpxxxpxpxxxpxpxxxpxxxpxpxxxxxpxxxxxpxxxpxpxxxxpx",
  "xpppxpxpxpppxpppxpppxpxpppppxpppppxpxpxppppppxpx",
  "xxxpxxxpxpxxxxxpxxxpxxxpxxxxxpxxxpxpxpxxxxxxpxpx",
  "xpxpxpppxpxpxpppxpxpppppxpppppxpppxpppxpppxppxpx",
  "xpxpxpxxxpxpxpxxxpxxxxxxxpxxxxxpxxxxxpxpxpxpxxpx",
  "xpxpxpxpxpxpxpppxpppppppxpxpppxpxpppxpxpxpxppxpx",
  "xpxpxpxpxpxpxxxpxxxxxpxpxpxxxpxpxxxpxpxpxpxxxxpx",
  "xpxpxpxpppppxpxpppxpppxpxpppxpppppxpxpxpxppppppx",
  "xpxpxpxxxxxpxpxxxpxpxxxpxxxpxxxxxpxpxpxpxxxxxxpx",
  "xpppxpppppxpppxpppxpxpxpppxpppxpxpxpxpxpppxxpppx",
  "xpxxxxxxxpxxxxxpxxxpxpxpxxxxxpxpxpxpxpxxxpxppxpx",
  "xpppppxpppxpppppppppxpppxpppppxpxpxpppxpxpxpxxpx",
  "xxxxxpxpxxxpxxxxxxxxxxxpxpxxxxxpxpxxxpxpxppppxpx",
  "xpxpppxpppppxpppppppppxpxpxpppppxpppxpxpxxxxxxpx",
  "xpxpxxxpxxxxxpxxxxxxxpxpxpxxxpxpxxxpxpxpxppppppx",
  "xpppxpppppppxpxpxpppxpxpxpppxpxpxpppxpppxpxxxxpx",
  "xpxxxxxxxxxxxpxpxpxpxpxpxxxpxpxxxpxxxxxpxpxppppx",
  "xpppxpppppxpxpxpxpxpxpxpppxpxpppppxpppxpxpxpxxxx",
  "xxxpxpxxxxxpxpxpxpxpxpxxxxxpxpxxxxxpxpxpxpxppppx",
  "xpppppxxppppxpxpxpxpxpxpppxpxpppxpxpxpxxxpxxxxpx",
  "xpxxxppppxxpppxpppxpppppxpppppxpppxppppppppppxpx",
  "xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxex",
];
let scene, camera, scoreText, exit;
let ufos = [], bullets = [], walls = [], falls = [], balls = [], spikes = [];
let collectedCount = 0;
let totalBalls = 0;
let gameWon = false;
window.addEventListener("DOMContentLoaded", function () {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  scoreText = document.querySelector("#scoreText");
  window.addEventListener("keydown",function(e){
    if(e.key == " "){
      bullets.push(new Bullet());
    }
  });
  for (let i = 0; i < 5; i++) {
    let x = rnd(0, 47);
    let z = rnd(1, 25);
    ufos.push(new UFO(x, 10, z));
  }
  for (let r = 0; r < maze.length; r++) {
    let cols = maze[r].split("");
    for (let c = 0; c < cols.length; c++) {
      if (cols[c] == "x") {
        walls.push(new Wall(c, 5, r));
      } else if (cols[c] == "p") {
        let chance = rnd(1, 10);
        if (chance <= 8) {
          balls.push(new Ball(c, 1, r));
          totalBalls++;
        } else {
          let s=new Spike(c, 0.75, r);
          spikes.push(s);
        }
      } else if (cols[c] == "y") {
        falls.push(new Fall(c, 5, r));
      } else if (cols[c] == "e") {
        exit = new Exit(c, 5, r);
      }
    }
  }
  updateScore();
  loop();
});
function updateScore() {
  if (collectedCount >= totalBalls) {
    scoreText.setAttribute("value", "You have collected everything, Find the exit to complete the game.");
  } else {
    scoreText.setAttribute("value", `Collectibles: ${collectedCount} / ${totalBalls}`);
  }
}

function loop() {
  for (let ufo of ufos) {
    ufo.invade();
  }
  for (let b of bullets) {
    b.fire();
  }

  if (camera) {
    for (let w of walls) {
      if (distance(camera, w.obj) < 0.45) {
        camera.object3D.position.set(1, 1.3, 0);
        break;
      }
    }
    for (let s of spikes) {
      if (distance(camera, s.obj) < 0.45) {
        camera.object3D.position.set(1, 1.3, 0);
        break;
      }
      for (let b of bullets) {
        if (distance(b.obj, s.obj) < 0.45) {
          s.obj.remove();
          b.obj.remove();
          break;
        }
      }
    }
    for (let s of spikes) {
      if (distance(camera, s.obj) < 0.45) {
        camera.object3D.position.set(0, 1.3, 1);
        break;
      }
      for (let b of bullets) {
        if (distance(b.obj, s.obj) < 0.45) {
          b.obj.remove();
          s.obj.remove();
          break;
        }
      }
    }
    for (let i = balls.length - 1; i >= 0; i--) {
      let ball = balls[i];
      if (distance(camera, ball.obj) < 0.6) {
        ball.obj.remove();
        balls.splice(i, 1);
        collectedCount++;
        updateScore();
      }
    }
    if (!gameWon && exit && collectedCount >= totalBalls && distance(camera, exit.obj) < 0.6) {
      gameWon = true;
      scoreText.setAttribute("value", "You have completed the game. Reloading in 5 seconds.");
      setTimeout(() => {
        window.location.reload();
      }, 5000);
    }
  }
  window.requestAnimationFrame(loop);
}
function distance(obj1, obj2) {
  let x1 = obj1.object3D.position.x;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let z2 = obj2.object3D.position.z;
  return Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(z1 - z2, 2));
}