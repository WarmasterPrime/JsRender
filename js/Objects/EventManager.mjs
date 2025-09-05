import VArray from "../VArray.mjs";
import VCanvas from "./VCanvas.mjs";
import VEventListener from "./VEventListener.mjs";

export default class EventManager {
	
	#events;
	#mouseDown = false;
	#canvas;
	
	/**
	 * Gets the HTMLCanvasElement associated with this object.
	 * @type {VCanvas}
	 */
	get canvas() { return this.#canvas;}
	/**
	 * Sets the canvas component to use.
	 */
	set canvas(value) {
		if(value instanceof VCanvas)
			this.#canvas = value;
		else if(value instanceof HTMLCanvasElement)
			this.#canvas = VCanvas.getItem(value);
		else if(value instanceof CanvasRenderingContext2D)
			this.#canvas = VCanvas.getItem(value.canvas);
		else
			throw new Error(`The given value for the canvas must be of type "VCanvas", "HTMLCanvasElement", or "CanvasRenderingContext2D", but received "${typeof(value)}" instead.`);
	}
	
	
	
	get obj() {return this.canvas.canvasElement;}
	
	set obj(value) {
		if(value!==undefined) {
			if(value instanceof HTMLCanvasElement)
				this.canvas = VCanvas.getItem(value);
			if(value instanceof VCanvas)
				this.canvas = value;
			if(value instanceof CanvasRenderingContext2D)
				this.canvas = VCanvas.getItem(value.canvas);
			this.#events = {
				mousedown: new VArray(),
				mouseup: new VArray(),
				mousemove: new VArray(),
				keydown: new VArray(),
				keyup: new VArray(),
				hover: new VArray(),
				scrollup: new VArray(),
				scrolldown: new VArray(),
				scrollLeft: new VArray(),
				scrollRight: new VArray(),
				dragStart: new VArray(),
				dragEnd: new VArray(),
				collide: new VArray(),
			};
			//let meIns = this;
			//this.obj.onmousedown = function(evt) { meIns.evtManager(meIns, evt) };
			//this.obj.onmouseup = function(evt) { meIns.evtManager(meIns, evt) };
			//this.obj.onmousemove = function(evt) { meIns.evtManager(meIns, evt) };
			//this.obj.onkeydown = function(evt) { meIns.evtManager(meIns, evt) };
			//this.obj.onkeyup = function(evt) { meIns.evtManager(meIns, evt) };
			//this.obj.onscroll = function(evt) { meIns.evtManager(meIns, evt) };
		}
	}
	/**
	 * Gets the events.
	 * @type {object}
	 */
	get events() {return this.#events;}
	/**
	 * Gets the VCanvas object.
	 * @type {VCanvas}
	 */
	get vcanvas() {return this.#canvas;}
	
	
	/**
	 * 
	 * @param {HTMLElement} obj The HTML element to attach the listener to (The HTMLCanvasElement).
	 */
	constructor(obj) {
		this.obj = obj;
		if(obj instanceof HTMLCanvasElement)
			this.#canvas = VCanvas.getItem(obj);
	}
	
	evtManager(instance, ...args) {
		let evt = args[0];
		if(evt instanceof KeyboardEvent) {
			if(evt.type==="keydown")
				for(let i=0;i<instance.#events.keydown.length;i++)
					instance.#events.keydown[i].call(this, ...args);
			else if(evt.type==="keyup")
				for(let i=0;i<instance.#events.keyup.length;i++)
					instance.#events.keyup[i].call(this, ...args);
		} else if(evt instanceof MouseEvent) {
			if(evt.type==="mousedown") {
				if(!instance.#mouseDown)
					instance.#mouseDown=true;
				for(let i=0;i<instance.#events.mousedown.length;i++)
					instance.#events.mousedown[i].call(this, ...args);
			} else if(evt.type==="mouseup") {
				if(instance.#mouseDown) {
					instance.#mouseDown=false;
					for(let i=0;i<instance.#events.dragEnd.length;i++)
						instance.#events.dragEnd[i].call(this, ...args);
				}
				for(let i=0;i<instance.#events.mouseup.length;i++)
					instance.#events.mouseup[i].call(this, ...args);
			} else if(evt.type==="mousemove") {
				if(instance.#mouseDown) {
					for(let i=0;i<instance.#events.dragStart.length;i++)
						instance.#events.dragStart[i].call(this, ...args);
				} else {
					for(let i=0;i<instance.#events.mousemove.length;i++)
						instance.#events.mousemove[i].call(this, ...args);
				}
			} else if(evt.type==="mouseover")
				for(let i=0;i<instance.#events.hover.length;i++)
					instance.#events.hover[i].call(this, ...args);
		} else if(evt instanceof WheelEvent) {
			if(evt.wheelDeltaY<0)
				for(let i=0;i<instance.#events.scrolldown.length;i++)
					instance.#events.scrolldown[i].call(this, ...args);
			else if(evt.wheelDeltaY>0)
				for(let i=0;i<instance.#events.scrollup.length;i++)
					instance.#events.scrollup[i].call(this, ...args);
			else if(evt.wheelDeltaX>0)
				for(let i=0;i<instance.#events.scrollLeft.length;i++)
					instance.#events.scrollLeft[i].call(this, ...args);
			else if(evt.wheelDeltaX<0)
				for(let i=0;i<instance.#events.scrollRight.length;i++)
					instance.#events.scrollRight[i].call(this, ...args);
		}
	}
	/**
	 * Adds a new event.
	 * @param {Component} component The component object to apply to.
	 * @param {string} eventName The event listener name.
	 * @param {Function} eventAction The function to invoke when the event is triggered.
	 * @param  {...any} eventArgs The arguments to pass to the event.
	 */
	addEvent(component, eventName, eventAction, ...eventArgs) {
		let eventObj = new VEventListener(component, eventName, eventAction, eventArgs);
		switch(eventName) {
			case "mousedown":
				this.#events.mousedown.add(eventObj);
				break;
			case "click":
				this.#events.mouseup.add(eventObj);
				break;
			case "mouseup":
				this.#events.mouseup.add(eventObj);
				break;
			case "mousemove":
				this.#events.mousemove.add(eventObj);
				break;
			case "hover":
				this.#events.hover.add(eventObj);
				break;
			case "keydown":
				this.#events.keydown.add(eventObj);
				break;
			case "keyup":
				this.#events.keyup.add(eventObj);
				break;
			case "scrollup":
				this.#events.scrollup.add(eventObj);
				break;
			case "scrolldown":
				this.#events.scrolldown.add(eventObj);
				break;
			case "scrollLeft":
				this.#events.scrollLeft.add(eventObj);
				break;
			case "scrollRight":
				this.#events.scrollRight.add(eventObj);
				break;
			case "dragStart":
				this.#events.dragStart.add(eventObj);
				break;
			case "dragEnd":
				this.#events.dragEnd.add(eventObj);
				break;
			case "collide":
				this.#events.collide.add(eventObj);
				break;
		}
	}
	/**
	 * Removes an event listener.
	 * @param {Component} component The component attached.
	 * @param {string} eventName The name of the event.
	 */
	removeEvent(component, eventName) {
		let selObj = this.getEventSection(eventName);
		if(selObj!==undefined)
			selObj.removeAt(selObj.indexOf( (sel) => sel.component===component && sel.eventName===eventName));
	}
	/**
	 * 
	 * @param {string} eventName 
	 * @returns {VArray|undefined}
	 */
	getEventSection(eventName) {
		switch(eventName) {
			case "mousedown":
				return this.#events.mousedown;
			case "mouseup":
				return this.#events.mouseup;
			case "mousemove":
				return this.#events.mousemove;
			case "click":
				return this.#events.mouseup;
			case "hover":
				return this.#events.hover;
			case "keydown":
				return this.#events.keydown;
			case "keyup":
				return this.#events.keyup;
			case "keypress":
				return this.#events.keyup;
			case "scrollup":
				return this.#events.scrollup;
			case "scrolldown":
				return this.#events.scrolldown;
			case "scrollleft":
				return this.#events.scrollLeft;
			case "scrollright":
				return this.#events.scrollRight;
			case "dragStart":
				return this.#events.dragStart;
			case "dragEnd":
				return this.#events.dragEnd;
			case "collide":
				return this.#events.collide;
		}
		return undefined;
	}
	/**
	 * 
	 * @param {Component} component 
	 * @param {number} x 
	 * @param {number} y 
	 */
	static isInRange(component, x, y) {
		return component.isOnComponent(x, y);
	}
	
}
