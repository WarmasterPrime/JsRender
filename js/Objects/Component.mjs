import Guid from "../Guid.mjs";
import StyleInfo from "../Styling/StyleInfo.mjs";
import VArray from "../VArray.mjs";
import EventManager from "./EventManager.mjs";
import VCanvas from "./VCanvas.mjs";

export default class Component extends EventManager {
	
	static #components = new VArray();
	
	#guid;
	#style;
	/**
	 * Gets the GUID object.
	 * @type {Guid}
	 */
	get guid() {return this.#guid;}
	/**
	 * Gets the stylesheet data object.
	 * @type {StyleInfo}
	 */
	get style() {return this.#style;}
	
	
	
	
	/**
	 * 
	 * @param {HTMLCanvasElement} htmlCanvasElement 
	 */
	constructor(htmlCanvasElement = undefined) {
		super(htmlCanvasElement);
		this.canvas = htmlCanvasElement;
		this.#guid = new Guid();
		this.#style = new StyleInfo(htmlCanvasElement);
		this.name = "";
		this.id = "";
		/**
		 * @type {Function}
		 */
		this.onbeforerender;
		/**
		 * @type {Function}
		 */
		this.onafterrender;
		if(!Component.#components.any((sel) => sel.guid===this.guid))
			Component.#components.add(this);
	}
	/**
	 * 
	 * @param {number} x The y position of the object.
	 * @param {number} y The x position of the object.
	 * @returns 
	 */
	isOnComponent(x, y) {
		//console.log(x);
		//console.log(this.style.location.x>=x && this.style.location.y>=y && x<=(this.style.location.x + this.style.size.width) && y<=(this.style.location.y + this.style.size.height));
		//console.log(`${this.style.location.x} >= ${x} && ${this.style.location.y} >= ${y} && ${x} <= ${this.style.location.x + this.style.size.width} && ${y} <= ${this.style.location.y + this.style.size.height}`);
		return this.style.location.x<=x && this.style.location.y<=y && x<=(this.style.location.x + this.style.size.width) && y<=(this.style.location.y + this.style.size.height);
	}
	/**
	 * 
	 * @param {HTMLCanvasElement|CanvasRenderingContext2D} htmlCanvas 
	 */
	render() {
		if(this.onbeforerender instanceof Function)
			this.onbeforerender.call(this, undefined);
		this.style.render();
		if(this.onafterrender instanceof Function)
			this.onafterrender.call(this, undefined);
	}
	
}
