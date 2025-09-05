import Guid from "../Guid.mjs";
import RenderObject from "../Rendering/RenderObject.mjs";
import Color from "../Styling/Color.mjs";
import VArray from "../VArray.mjs";
import VError from "../VError.mjs";
import VSize from "../VSize.mjs";
import Component from "./Component.mjs";
import VEventListener from "./VEventListener.mjs";

export default class VCanvas {
	
	static #items = new VArray();
	
	#dragActive=false;
	#guid;
	#canvasElement;
	#ctx;
	#size = new VSize(0, 0);
	#renderQueue = new VArray();
	#mouseDown = false;
	#events = {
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
	
	get dragActive() {return this.#dragActive;}
	set dragActive(value) {this.#dragActive = value;}
	
	get mouseDown() {return this.#mouseDown;}
	set mouseDown(value) {this.#mouseDown = value;}
	/**
	 * Gets the events.
	 * @type {object}
	 */
	get events() {return this.#events;}
	/**
	 * Gets the render queue consisting of the queued rendering objects.
	 * @type {RenderItem}
	 */
	get renderQueue() {return this.#renderQueue;}
	/**
	 * Gets/Sets the HTMLCanvasElement object.
	 * @type {HTMLCanvasElement}
	 */
	get canvasElement() {return this.#canvasElement;}
	/**
	 * Gets/Sets the HTMLCanvasElement object.
	 * @type {HTMLCanvasElement}
	 */
	set canvasElement(value) {
		if(value instanceof HTMLCanvasElement) {
			this.#canvasElement = value;
			if(VCanvas.tryGetStyle(this.canvasElement, "width"))
				this.size.width = VCanvas.tryGetStyle(this.canvasElement, "width");
			if(VCanvas.tryGetStyle(this.canvasElement, "height"))
				this.size.height = VCanvas.tryGetStyle(this.canvasElement, "height");
			this.#updateProperties();
		} else {
			throw new Error(`Data-type invalid! Must be of type "HTMLCanvasElement", but received "${typeof(value)}" instead.`);
		}
	}
	/**
	 * Gets the context of the canvas.
	 * @type {CanvasRenderingContext2D}
	 */
	get ctx() {return this.#ctx;}
	/**
	 * Gets the parent HTML element containing this HTMLCanvasElement.
	 * @type {HTMLElement}
	 */
	get parentElement() {return this.canvasElement.parentElement;}
	/**
	 * Gets the size data object of this canvas.
	 * @type {VSize}
	 */
	get size() {return this.#size;}
	/**
	 * Gets the width of the canvas.
	 * @type {number}
	 */
	get width() {return this.size.width;}
	
	set width(value) {this.size.width = value;this.#updateSize();}
	/**
	 * Gets the height of the canvas.
	 * @type {number}
	 */
	get height() {return this.size.height;}
	
	set height(value) {this.size.height = value;this.#updateSize();}
	/**
	 * Gets the fill style.
	 * @type {string}
	 */
	get fillStyle() {return this.ctx.fillStyle;}
	/**
	 * Sets the fill style color.
	 * @type {string}
	 */
	set fillStyle(value) {this.ctx.fillStyle = value;}
	/**
	 * Gets the fill style color.
	 * @type {Color}
	 */
	get fillColor() {
		const value = this.ctx.fillStyle;
		if(value.startsWith("#"))
			return Color.createFromHex(value);
		else if(value.startsWith("rgba")) {
			const l = value.replace(/[^\d.,]+/g, "").split(",");
			return Color.createFromRGBA(l[0], l[1], l[2], l[3]);
		} else if(value.startsWith("rgb")) {
			const l = value.replace(/[^\d.,]+/g, "").split(",");
			return Color.createFromRGB(l[0], l[1], l[2]);
		} else if(value.startsWith("hsla")) {
			const l = value.replace(/[^\d.,]+/g, "").split(",");
			return Color.createFromHsla(l[0], l[1], l[2], l[3]);
		} else if(value.startsWith("hls")) {
			const l = value.replace(/[^\d.,]+/g, "").split(",");
			return Color.createFromHsla(l[0], l[1], l[2], l[3]);
		}
		return value;
	}
	/**
	 * Sets the fill color.
	 * @type {Color}
	 */
	set fillColor(value) {this.ctx.fillStyle = value.toString();}
	/**
	 * Gets the line cap type.
	 * @type {string}
	 */
	get lineCap() {return this.ctx.lineCap;}
	/**
	 * Sets the line cap type.
	 * @type {string}
	 */
	set lineCap(value) {this.ctx.lineCap = value;}
	/**
	 * Gets/Sets the line width.
	 * @type {number}
	 */
	get lineWidth() {return this.ctx.lineWidth;}
	/**
	 * Gets/Sets the line width.
	 * @type {number}
	 */
	set lineWidth(value) {this.ctx.lineWidth = value;}
	/**
	 * Gets/Sets the line dash offset.
	 * @type {number}
	 */
	get lineDashOffset() {return this.ctx.lineDashOffset;}
	/**
	 * Gets/Sets the line dash offset.
	 * @type {number}
	 */
	set lineDashOffset(value) {this.ctx.lineDashOffset = value;}
	
	
	
	
	constructor(htmlCanvasElement=undefined) {
		this.#guid = new Guid();
		if(VCanvas.#contains(htmlCanvasElement))
			throw new Error("Cannot create a another instance of an existing VCanvas object! Instead, use `VCanvas.getItem({ htmlCanvasElement | CanvasRenderingContext2D });` instead to obtain the existing object.");
		if(!(htmlCanvasElement instanceof HTMLCanvasElement || htmlCanvasElement instanceof CanvasRenderingContext2D))
			throw VError.paramType("htmlCanvasElement", "HTMLCanvasElement|CanvasRenderingContext2D", htmlCanvasElement);
		if(htmlCanvasElement instanceof CanvasRenderingContext2D) {
			this.#ctx = htmlCanvasElement;
			this.#canvasElement = this.ctx.canvas;
			if(VCanvas.tryGetStyle(this.canvasElement, "width"))
				this.size.width = VCanvas.tryGetStyle(this.canvasElement, "width");
			if(VCanvas.tryGetStyle(this.canvasElement, "height"))
				this.size.height = VCanvas.tryGetStyle(this.canvasElement, "height");
			this.#updateProperties();
		} else {
			this.canvasElement = htmlCanvasElement instanceof HTMLCanvasElement ? htmlCanvasElement : htmlCanvasElement.canvas;
		}
	}
	
	
	
	
	/**
	 * Updates this object's properties.
	 */
	#updateProperties() {
		this.#ctx = this.canvasElement.getContext("2d");
		let meIns = this;
		this.canvasElement.onmousedown = function(evt) { meIns.evtManager(meIns, evt) };
		this.canvasElement.onmouseup = function(evt) { meIns.evtManager(meIns, evt) };
		this.canvasElement.onmousemove = function(evt) { meIns.evtManager(meIns, evt) };
		this.canvasElement.onkeydown = function(evt) { meIns.evtManager(meIns, evt) };
		this.canvasElement.onkeyup = function(evt) { meIns.evtManager(meIns, evt) };
		this.canvasElement.onscroll = function(evt) { meIns.evtManager(meIns, evt) };
		this.#updateSize();
	}
	/**
	 * 
	 * @param {EventManager} instance 
	 * @param  {...any} args 
	 */
	evtManager(instance, ...args) {
		const type = args[0].type;
		for(let i=0;i<this.renderQueue.length;i++) {
			let sel = this.renderQueue[i];
			let key, value;
			//console.log(sel.events);
			for([key, value] of Object.entries(sel.events)) {
				if(value.length>0) {
					for(let o=0;o<value.length;o++) {
						this.#eventInvoker(type, key, value, sel, ...args);
					}
				}
			}
		}
	}
	/**
	 * 
	 * @param {string} eventType 
	 * @param {string} eventName
	 * @param {VEventListener} vEventListener 
	 * @param {Component} instance 
	 * @param  {...any} args 
	 */
	#eventInvoker(eventType, eventName, vEventListener, instance, ...args) {
		if(eventType==="mousedown")
			this.#mouseDown=true;
		if(eventType==="mouseup")
			this.#mouseDown=false;
		if(this.#mouseDown && eventType==="mousemove" && instance.isOnComponent(args[0].clientX, args[0].clientY))
			this.#dragActive = true;
		else
			this.#dragActive = false;
		if(eventName==="collide") {
			const res = this.#checkComponentCollision(instance);
			if(res!==undefined) {
				for(let i=0;i<vEventListener.length;i++) {
					vEventListener[i].call(instance, args[0], res);
				}
			}
		}
		if(this.#dragActive) {
			if(eventName==="dragStart") {
				for(let i=0;i<vEventListener.length;i++) {
					let sel = vEventListener[i];
					sel.eventAction.call(instance, ...args);
				}
			}
		}
	}
	/**
	 * 
	 * @param {Component} collisionComponent 
	 * @returns {Component|undefined}
	 */
	#checkComponentCollision(collisionComponent) {
		for(let i=0;i<this.renderQueue.length;i++) {
			let component = this.renderQueue[i];
			if(collisionComponent!==component && VCanvas.#isColliding(collisionComponent, component)) {
				console.log(component);
				return component;
			}
		}
		return undefined;
	}
	/**
	 * 
	 * @param {Component} componentA 
	 * @param {Component} componentB 
	 */
	static #isColliding(componentA, componentB) {
		return componentA.style.location.x >= componentB.style.location.x && (componentA.style.location.x+componentA.style.size.width) <= (componentB.style.location.x+componentB.style.size.width) && componentA.style.location.y >= componentB.style.location.y && (componentA.style.location.y+componentA.style.size.height) <= (componentB.style.location.y+componentB.style.size.height);
	}
	
	/**
	 * Updates the HTMLCanvasElement's size.
	 */
	#updateSize() {
		this.canvasElement.width = this.size.width;
		this.canvasElement.height = this.size.height;
	}
	
	/**
	 * 
	 * @param {Component} renderObject 
	 */
	addRenderObject(renderObject) {
		if(renderObject instanceof Component) {
			this.#renderQueue.add(renderObject);
		} else {
			throw new Error(`Argument must be of type "Component", but received "${typeof(renderObject)}" instead.`);
		}
	}
	/**
	 * Renders the entire canvas.
	 */
	render() {
		this.ctx.clearRect(0, 0, window.screen.width, window.screen.height);
		for(let i=0;i<this.#renderQueue.length;i++)
			this.#renderQueue[i].render();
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
	
	/**
	 * Tries to get the value at the element's given property name.
	 * @param {HTMLElement} element The HTMLElement to review.
	 * @param {string} propertyName The property name related to the HTMLElement.
	 * @returns {*|undefined}
	 */
	static tryGetProperty(element, propertyName) {
		if(element instanceof HTMLElement) {
			if(element.hasAttribute(propertyName))
				return element.hasAttribute(propertyName);
			else if(element[propertyName]!==undefined)
				return element[propertyName];
			else if(Object.keys(element).includes(propertyName))
				return Object.keys(element).includes(propertyName);
			else if(Object.keys(Object.getOwnPropertyDescriptors(element).includes(propertyName)))
				return Object.keys(Object.getOwnPropertyDescriptors(element).includes(propertyName));
			else if(Object.getOwnPropertyNames(element).includes(propertyName))
				return Object.getOwnPropertyNames(element).includes(propertyName);
			else if(Object.getOwnPropertySymbols(element).includes(propertyName))
				return Object.getOwnPropertySymbols(element).includes(propertyName);
		}
		return undefined;
	}
	/**
	 * Tries to get the value of a computed css property.
	 * @param {HTMLElement} element The HTML element to review.
	 * @param {string} name The name of the css style to look for.
	 * @returns {*|undefined}
	 */
	static tryGetStyle(element, name) {
		if(element instanceof HTMLElement && typeof(name)==="string") {
			const style = window.getComputedStyle(element);
			if(Object.keys(style).includes(name))
				return style[name];
		}
		return undefined;
	}
	/**
	 * Determines if the collection contains the canvas object.
	 * @param {VCanvas} canvasObj 
	 * @returns {boolean}
	 */
	static #contains(canvasObj) {
		return VCanvas.#items.any((sel) => sel===canvasObj || sel.canvasElement===canvasObj.canvasElement || sel.#guid.toString()===canvasObj.#guid.toString());
	}
	/**
	 * Adds a new VCanvas item to the collection.
	 * @param {VCanvas} canvasObj The VCanvas object.
	 */
	static #add(canvasObj) {
		if(!VCanvas.#contains(canvasObj))
			VCanvas.#items.add(canvasObj);
	}
	/**
	 * Gets the index position of the first item that passes the predicate function.
	 * @param {Function} action The predicate function to perform on each item in the collection.
	 * @return {number}
	 */
	static #indexOf(action) {
		return VCanvas.#items.indexOf(action);
	}
	/**
	 * Removes items that pass the predicate function.
	 * @param {Function} action The predicate function to perform on each item in the collection.
	 */
	static #remove(action) {
		for(let i=0;i<VCanvas.#items.length;i++)
			if(action.call(this, VCanvas.#items[i]))
				delete VCanvas.#items[i];
	}
	/**
	 * Gets the first item that passes the predicate function.
	 * @param {HTMLCanvasElement|CanvasRenderingContext2D} htmlCanvasElement The HTMLCanvasElement to include.
	 * @return {VCanvas|undefined}
	 */
	static getItem(htmlCanvasElement=undefined) {
		const found = htmlCanvasElement instanceof HTMLCanvasElement ? VCanvas.#items.first((sel) => sel.canvasElement===htmlCanvasElement || sel.canvasElement.id===htmlCanvasElement) : VCanvas.#items.first((sel) => sel.ctx===htmlCanvasElement || sel===htmlCanvasElement.canvas);
		if(found===undefined) {
			const tmp = new VCanvas(htmlCanvasElement instanceof HTMLCanvasElement ? htmlCanvasElement : htmlCanvasElement.canvas);
			VCanvas.#add(tmp);
			return tmp;
		}
		return found;
	}
	
}
