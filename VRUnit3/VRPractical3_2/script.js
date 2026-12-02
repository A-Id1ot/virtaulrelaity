let scene,ufos=[],rockets=[],snowmen=[],snowflakes=[];
let rnd = (l,u) => Math.floor(Math.random()*(u-l) + l);
window.addEventListener("DOMContentLoaded",function() {
  scene = document.querySelector("a-scene")
  for(let i = 0; i < 25; i++){
    let x = rnd(-60,60);
    let z = rnd(-60,60);
    let rocket = new Rocket(x,0,z);
    rockets.push(rocket);
  }
  for(let i = 0; i < 25; i++){
    let x = rnd(-60,60);
    let y = rnd(20,60);
    let z = rnd(-60,60);
    let ufo = new UFO(x,y,z);
    ufos.push(ufo);
  }
  for(let i = 0; i < 25; i++){
    let x = rnd(-60,60);
    let z = rnd(-60,60);
    let snowman = new Snowman(x,z);
    snowmen.push(snowman);
  }
  for(let i = 0; i < 100; i++){
    let x = rnd(-20,20);
    let y = rnd(10,20);
    let z = rnd(-20,20);
    let snowflake = new Snowflake(x,y,z);
    snowflakes.push(snowflake);
  }
  loop();
})

function loop(){
  for(let rocket of rockets){
    rocket.launch()
  }
  for(let ufo of ufos){
    ufo.invade()
  }
  for(let snowman of snowmen){
    snowman.spin()
  }
  for(let snowflake of snowflakes){
    snowflake.fall()
  }
  window.requestAnimationFrame(loop);
}