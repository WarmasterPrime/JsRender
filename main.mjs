
import DragableObject from "./js/Objects/DragableObject.mjs";
import VCanvas from "./js/Objects/VCanvas.mjs";
import RenderInstruction from "./js/Rendering/RenderInstruction.mjs";
import RenderObject from "./js/Rendering/RenderObject.mjs";
import Color from "./js/Styling/Color.mjs";
//import Grid from "./js/Objects/Grid.mjs";

const canvas = document.getElementById("display");
const vcanvas = new VCanvas(canvas);
//const ctx = canvas.getContext("2d");

window.addEventListener("resize", function() {
	updateSize();
});

updateSize();

function updateSize() {
	vcanvas.width = window.innerWidth;
	vcanvas.height = window.innerHeight;
	const dpr = window.devicePixelRatio || 1;
	vcanvas.ctx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0);
	begin();
}

function begin(index=3) {
	
	let ins = new DragableObject(vcanvas);
	ins.style.backgroundColor = Color.createFromRGB(255, 0, 0);
	ins.style.location.x = 10;
	ins.style.location.y = 10;
	ins.style.size.width = 50;
	ins.style.size.height = 50;
	ins.style.borderRadius = 5;
	ins.style.borderSize = 5;
	ins.style.borderColor = Color.createFromRGB(0,255,0);
	
	
	let ins0 = new DragableObject(vcanvas);
	ins0.style.backgroundColor = Color.createFromRGB(255, 0, 0);
	ins0.style.location.x = 200;
	ins0.style.location.y = 10;
	ins0.style.size.width = 50;
	ins0.style.size.height = 50;
	ins0.style.borderRadius = 5;
	ins0.style.borderSize = 5;
	ins0.style.borderColor = Color.createFromRGB(0,255,0);
	
	
	vcanvas.addRenderObject(ins);
	vcanvas.addRenderObject(ins0);
	vcanvas.render();
	
	
	//vcanvas.ctx.clearRect(0, 0, window.screen.width, window.screen.height);
	//const size = 200;
	//const width = size;
	//const height = size;
	//const spacing = 2;
	//let ins = new RenderObject();
	//ins.addRenderInstruction(RenderInstruction.fillDynagon((window.innerWidth/2) - (width/2), (window.innerHeight/2) - (height/2), width, height, 5, new Color(255, 0, 0), 0));
	//ins.render(vcanvas);
	
	//render(index);
}

function render(index) {
	const size = 50;
	const width = size;
	const height = size;
	const spacing = 2;
	let ins = new RenderObject();
	//for(let x=0;x<window.innerWidth+width;x+=width) {
	//	for(let y=0;y<window.innerHeight+height;y+=height) {
	//		ins.addRenderInstruction(RenderInstruction.fillDynagon(x - ((y/height)%2===0 ? 0 : width/2), y - (y<height ? 0 : 0), width, height, 5, new Color(200, 0, 100, 0.75), 0));
	//	}
	//}
	ins.addRenderInstruction(RenderInstruction.fillDynagon((window.innerWidth/2) - width, (window.innerHeight/2) - height, width, height, 5, new Color(255, 0, 0), 0));
	ins.render(vcanvas);
	
	
	
	//if(index<361)
	//	setTimeout(function(){begin(index+1);},3000);
	//else
	//	console.log("COMPLETED");
}




//let ins = new DragableObject(canvas);
//ins.style.backgroundColor = new Color(0, 0, 0, 255);
//ins.style.size.width = 50;
//ins.style.size.height = 50;
//ins.render();


//ins.style.size.width = window.screen.width;
//ins.style.size.height = window.screen.height;
//ins.gridSize.width = 10;
//ins.gridSize.height = 10;
//ins.render();
