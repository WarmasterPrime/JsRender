import VCanvas from "../Objects/VCanvas.mjs";
import VArray from "../VArray.mjs";
import RenderInstruction from "./RenderInstruction.mjs";

/**
 * This class is built for direct object rendering management. Meaning that if a component has multiple different rendering components/designs (Example: The button has a background, border, text, dropshadow, filter, etc.), this will allow you to implement all of the design components and be easily modified, adjusted, etc. through this object.
 */
export default class RenderObject {
	
	#instructions = new VArray();
	/**
	 * Gets the list of instructions on rendering the object.
	 * @type {VArray}
	 */
	get instructions() {return this.#instructions;}
	
	/**
	 * Creates a new instance of the RenderObject class.
	 */
	constructor() {
		
	}
	/**
	 * Adds a RenderInstruction to this object's rendering instructions.
	 * @param {RenderInstruction} renderInstructionObj The RenderInstruction object used to provide instructions to the VCanvas object for rendering.
	 */
	addRenderInstruction(renderInstructionObj) {
		if(renderInstructionObj instanceof RenderInstruction) {
			this.instructions.add(renderInstructionObj);
		}
	}
	/**
	 * Renders the entire object (All designs related to this object) onto the HTMLCanvasElement.
	 * @param {VCanvas} vcanvas The VCanvas object used to manage the direct raw decoding and rendering of this object.
	 */
	render(vcanvas) {
		if(vcanvas instanceof VCanvas) {
			for(let i=0;i<this.instructions.length;i++) {
				vcanvas.ctx.beginPath();
				vcanvas.ctx.strokeStyle = "rgba(0,0,0,0)";
				vcanvas.ctx.fillStyle = "rgba(0,0,0,0)";
				/**
				 * @type {RenderInstruction}
				 */
				let sel = this.instructions[i];
				if(sel.type.startsWith("stroke")) {
					vcanvas.ctx.strokeStyle = sel.color.toString();
				} else if(sel.type.startsWith("fill")) {
					vcanvas.ctx.fillStyle = sel.color.toString();
				}
				if(sel.type.includes("rect")) {
					if(sel.type.includes("round")) {
						vcanvas.ctx.roundRect(sel.points[0].x,sel.points[0].y, sel.size.width, sel.size.height, sel.radius);
					} else {
						if(sel.type.startsWith("stroke")) {
							vcanvas.ctx.strokeRect(sel.points[0].x,sel.points[0].y, sel.size.width, sel.size.height);
						} else if(sel.type.startsWith("fill")) {
							vcanvas.ctx.fillRect(sel.points[0].x,sel.points[0].y, sel.size.width, sel.size.height);
						}
					}
					if(sel.type.startsWith("fill"))
						vcanvas.ctx.fill();
					else if(sel.type.startsWith("stroke"))
						vcanvas.ctx.stroke();
				} else {
					const region = RenderObject.#preparePoints(sel.points);
					if(sel.type.startsWith("stroke"))
						vcanvas.ctx.stroke(region);
					else if(sel.type.startsWith("fill"))
						vcanvas.ctx.fill(region);
				}
			}
		}
	}
	
	
	
	
	static #preparePoints(points) {
		let region = new Path2D();
		region.moveTo(points[0].x, points[0].y);
		for(let i=0;i<points.length;i++)
			region.lineTo(points[i].x, points[i].y);
		region.closePath();
		return region;
	}
	
	
}
