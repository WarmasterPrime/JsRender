//import EventManager from "./EventManager.mjs";
import LinkedComponent from "./LinkedComponent.mjs";

export default class DragableObject extends LinkedComponent {
	
	#eventManager;
	#lastX;
	#lastY;
	#dragActive = false;
	
	get dragActive() {return this.#dragActive;}
	set dragActive(value) {this.#dragActive = value;}
	
	/**
	 * Creates a new instance of the DragableObject
	 * @param {EventManager} eventManager 
	 * @param {HTMLCanvasElement} canvasElement 
	 */
	constructor(canvasElement = undefined) {
		super(canvasElement);
		//this.#eventManager = eventManager;
		this.addEvent(this, "dragStart", this.receiveOnDragStart);
		this.addEvent(this, "dragEnd", this.receiveOnDragEnd);
		this.addEvent(this, "collide", this.receiveCollide);
	}
	
	receiveCollide(...args) {
		console.log(args);
	}
	
	receiveOnDragStart(...args) {
		let evt = args[0];
		//console.log(evt);
		if(!this.dragActive) {
			if(this.isOnComponent(evt.clientX, evt.clientY)) {
				//if(!this.#dragActive) {
				//	this.#lastX = this.style.location.x + evt.clientX;
				//	this.#lastY = this.style.location.y + evt.clientY;
				//	this.#dragActive = true;
				//}
				//this.canvas.ctx.clearRect(0, 0, window.screen.width, window.screen.height);
				//console.log(this);
				this.style.location.x+=evt.movementX;
				this.style.location.y+=evt.movementY;
				this.dragActive = true;
				this.canvas.render();
				//this.render();
				//this.style.location.x = evt.clientX;
				//this.style.location.y = evt.clientY;
				//this.render();
			}
		} else {
			//this.canvas.ctx.clearRect(0, 0, window.screen.width, window.screen.height);
			//console.log(this);
			this.style.location.x+=evt.movementX;
			this.style.location.y+=evt.movementY;
			//this.render();
			this.canvas.render();
		}
	}
	
	receiveOnDragEnd(obj, ...args) {
		this.dragActive = false;
	}
	
}
