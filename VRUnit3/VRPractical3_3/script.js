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
let scene, camera, scoreText;
let ufos = [], bullets = [], walls = [], falls = [], balls = [],spikes = [];
let collectedCount = 0;
let totalBalls = 0;
window.addEventListener("DOMContentLoaded", function () {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  scoreText = document.querySelector("#scoreText");
  window.onclick = () => {
    bullets.push(new Bullet());
  };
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
        let r=rnd(1,2);
        if(r==1){
          balls.push(new Ball(c, 5, r));
          totalBalls++;
        }else{
          spikes.push(new Spike(c, 5, r));
        }
      } else if (cols[c] == "y") {
        falls.push(new Fall(c, 5, r));
      } else if (cols[c] == "e") {
        exit = new Exit(c, 5, r);
    }
  }
  updateScore();
  loop();
});
function updateScore() {
  if (scoreText) {
    scoreText.setAttribute("value", `Collectibles: ${collectedCount} / ${totalBalls}`);
  }
  if (collectedCount == totalBalls/3) {
    alert("You have collected 1/3 of the collectibles.");
  }
  if(collectedCount == totalBalls){
    alert("You have collected all the collectibles, find the exit to finish the game.");
    exit.obj.remove();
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
    for (let i = falls.length - 1; i >= 0; i--) {
      if (distance(camera, falls[i].obj) < 0.6) {
        falls[i].obj.remove();
        falls.splice(i, 1);
      }
    }
    for (let i = balls.length - 1; i >= 0; i--) {
      if (distance(camera, balls[i].obj) < 0.6) {
        balls[i].obj.remove();
        balls.splice(i, 1);
        collectedCount++;
        updateScore();
      }
    }
    if (exit && distance(camera, exit.obj) < 0.6) {
      alert("You have completed the game. Reloading in 5 seconds.");
      camera.object3D.position.set(1, 1.3, 0);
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