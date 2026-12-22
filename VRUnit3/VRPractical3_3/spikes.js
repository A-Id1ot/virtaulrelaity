class Spike {
  constructor(x, y, z) {
    this.x = x;
    this.y = y;
    this.z = z;
    this.obj = document.createElement("a-entity");
    let spike = document.createElement("a-cone");
    spike.setAttribute("position", { x: 0, y: 0, z: 0 });
    spike.setAttribute("radius-bottom", 0.5);
    spike.setAttribute("radius-top", 0);
    spike.setAttribute("height", 1.5);
    spike.setAttribute("color", "#FF0000");
    this.obj.append(spike);
    let top = document.createElement("a-box");
    top.setAttribute("position",{x:0,y:8.5,z:0});
    top.setAttribute("color","#2121DE");
    top.setAttribute("opacity","0.985");
    this.obj.append(top);
    this.obj.setAttribute("position", { x: x, y: y, z: z });
    scene.append(this.obj);
  }
}
