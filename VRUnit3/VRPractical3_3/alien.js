class Alien {
    constructor(x, z, width, height, speed) {
        this.x = x;
        this.z = z;
        this.width = width;
        this.height = height;
        this.speed = speed;
        this.health = 100*width/10*height/10;
        this.obj = document.createElement("a-entity");
        let body = document.createElement("a-box");
        body.setAttribute("width", width);
        body.setAttribute("height", height);
        body.setAttribute("depth", "1");
        body.setAttribute("color", "#6CC417");
        this.obj.append(body);
        this.obj.setAttribute("position", { x: x, y: height/2, z: z });
        scene.append(this.obj);
    }
    move() {
        this.x += this.speed;
    }
}