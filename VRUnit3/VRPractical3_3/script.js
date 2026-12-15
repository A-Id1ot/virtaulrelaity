let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
let scene, rockets=[],ufos=[],aliens=[],camera, bullet,enemies = [], ammo_boxes = [], ammo_count = 3, enemy_killed = 0;
window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene");
  camera = document.querySelector("a-camera");
  window.addEventListener("keydown",function(e){
    if(e.key == " " && ammo_count > 0  ){
      bullet = new Bullet();
      ammo_count--;
    }
  })
  scene = document.querySelector("a-scene"); 
    for(let i = 0; i < 100; i++){
      let x = rnd(-60,60);
      let z = rnd(-60,60);
      let rocket = new Rocket(x,0,z);
      rockets.push(rocket);
    }
    for(let i = 0; i < 25; i++){
      let x = rnd(-60,60);
      let y = rnd(40,60)
      let z = rnd(-60,60);
      let ufo = new UFO(x,y,z);
      ufos.push(ufo);
    }
    for(let i = 0; i < 10; i++){
      let x = rnd(-60,60);
      let z = rnd(-60,60);
      let width = rnd(1,5);
      let height = rnd(1,5);
      let speed = rnd(0,2)/20;
      let alien = new Alien(x,z,width,height,speed);
      aliens.push(alien);
    }
  setTimeout(loop,100);
  setTimeout(countdown,100);
})

function loop(){
  if(bullet){
    bullet.fire();
  }
  for(let rocket of rockets){
    rocket.launch()
  }
  for(let ufo of ufos){
    ufo.invade()
  }
  for(let alien of aliens){
    alien.move()
  }
  window.requestAnimationFrame( loop );
}
function countdown(){
  setTimeout(countdown,1000);
}

function distance(obj1,obj2){
  let x1 = obj1.object3D.position.x;
  let y1 = obj1.object3D.position.y;
  let z1 = obj1.object3D.position.z;
  let x2 = obj2.object3D.position.x;
  let y2 = obj2.object3D.position.y;
  let z2 = obj2.object3D.position.z;

  let d = Math.sqrt(Math.pow(x1-x2,2) + Math.pow(y1-y2,2) + Math.pow(z1-z2,2));
  return d;
}