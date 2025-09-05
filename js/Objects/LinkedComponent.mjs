import Component from "./Component.mjs";
import EventManager from "./EventManager.mjs";
import VCanvas from "./VCanvas.mjs";

export default class LinkedComponent extends Component {
	
	
	/**
	 * Creates a new LinkedComponent object.
	 * @param {VCanvas} canvasElement The HTML canvas element object.
	 */
	constructor(canvasElement=undefined) {
		super(canvasElement);
		this.canvas = canvasElement;
	}
	
}
