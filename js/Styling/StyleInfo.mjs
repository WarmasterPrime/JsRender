import VCanvas from "../Objects/VCanvas.mjs";
import RenderInstruction from "../Rendering/RenderInstruction.mjs";
import RenderObject from "../Rendering/RenderObject.mjs";
import VArray from "../VArray.mjs";
import VPoint from "../VPoint.mjs";
import VSize from "../VSize.mjs";
import BorderSize from "./BorderSize.mjs";
import Color from "./Color.mjs";
import GPath from "./Rendering/GPath.mjs";
import LineType from "./Rendering/LineType.mjs";

export default class StyleInfo {
	
	#vcanvas;
	#path = new VArray();
	#borderSize = new BorderSize();
	/**
	 * Gets the path to render this object (Use this to create custom renderings of this object.)
	 * @type {GPath}
	 */
	get paths() {return this.#path;}
	/**
	 * Gets the VCanvas object.
	 * @type {VCanvas}
	 */
	get vcanvas() {return this.#vcanvas;}
	/**
	 * Gets the context of the HTMLCanvasElement.
	 * @type {CanvasRenderingContext2D}
	 */
	get ctx() {return this.vcanvas.ctx;}
	/**
	 * Gets the border size object.
	 * @type {BorderSize}
	 */
	get borderSize() {return this.#borderSize;}
	/**
	 * Sets the border size.
	 * @type {number}
	 */
	set borderSize(value) {
		let v = value;
		if(v instanceof BorderSize) {
			this.#borderSize.top = v.top;
			this.#borderSize.bottom = v.bottom;
			this.#borderSize.left = v.left;
			this.#borderSize.right = v.right;
		} else if(typeof(v)==="number") {
			this.#borderSize.top = v;
			this.#borderSize.bottom = v;
			this.#borderSize.left = v;
			this.#borderSize.right = v;
		}
	}
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	get borderTop() {return this.borderSize.top;}
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	set borderTop(value) {this.borderSize.top = value;}
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	get borderBottom() {return this.borderSize.bottom;}
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	set borderBottom(value) {this.borderSize.bottom = value;}
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	get borderLeft() {return this.borderSize.left;}
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	set borderLeft(value) {this.borderSize.left = value;}
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	get borderRight() {return this.borderSize.right;}
	/**
	 * Gets/Sets the border size.
	 * @type {number}
	 */
	set borderRight(value) {this.borderSize.right = value;}
	
	
	
	
	
	
	/**
	 * 
	 * @param {VCanvas|HTMLCanvasElement|CanvasRenderingContext2D} ctx 
	 */
	constructor(ctx) {
		if(ctx instanceof VCanvas)
			this.#vcanvas = ctx;
		else if(ctx instanceof CanvasRenderingContext2D)
			this.#vcanvas = VCanvas.getItem(ctx.canvas);
		else if(ctx instanceof HTMLCanvasElement)
			this.#vcanvas = VCanvas.getItem(ctx);
		this.#path.add(new GPath());
		this.location = new VPoint(0,0);
		this.size = new VSize(0,0);
		this.backgroundColor = new Color(255, 0, 0, 1);
		this.color = new Color(255, 255, 255, 1);
		this.borderRadius = 0;
		this.borderColor = new Color(0, 0, 0, 1);
		this.zIndex = 0;
	}
	
	#updatePathsFromStyles() {
		this.ctx.beginPath();
		this.ctx.moveTo(this.location.x, this.location.y);
		this.ctx.fillStyle = this.borderColor.toString();
		this.ctx.roundRect(this.location.x - this.borderSize, this.location.y - this.borderSize, this.size.width + this.borderSize, this.size.height + this.borderSize, this.borderRadius);
		this.ctx.stroke();
		this.ctx.fillStyle = this.backgroundColor.toString();
		this.ctx.roundRect(this.location.x, this.location.y, this.size.width, this.size.height, this.borderRadius);
		this.ctx.stroke();
	}
	
	/**
	 * 
	 * @param {HTMLCanvasElement|CanvasRenderingContext2D} htmlCanvasElement 
	 */
	render() {
		
		let ins = new RenderObject();
		if(this.borderSize.top>0 && this.borderSize.bottom>0 && this.borderSize.left>0 && this.borderSize.right>0)
			ins.addRenderInstruction(RenderInstruction.fillRoundRect(this.location.x, this.location.y, this.size.width + this.borderSize.right*2, this.size.height + this.borderSize.bottom*2, this.borderColor, this.borderRadius)); // Border
		ins.addRenderInstruction(RenderInstruction.fillRoundRect(this.location.x + this.borderSize.left, this.location.y + this.borderSize.top, this.size.width, this.size.height, this.backgroundColor, this.borderRadius)); // Base
		ins.render(this.#vcanvas);
		
		//this.#updatePathsFromStyles();
		//this.ctx.beginPath();
		//for(let index;index<this.paths.length;index++) {
		//	for(let i=0;i<this.paths[index].lines.length;i++) {
		//		let region = new Path2D();
		//		let sel = this.paths[index].lines[i];
		//		region.moveTo(this.paths.lines[i].points[0].x, this.paths.lines[i].points[0].y);
		//		region.strokeStyle = sel.color.toString();
		//		if(sel.lineType===LineType.line) {
		//			for(let o=0;o<sel.points.length;o++) {
		//				let tmp = sel.points[o];
		//				if(tmp instanceof VPoint)
		//					region.lineTo(tmp.x, tmp.y);
		//			}
		//		} else if(sel.lineType===LineType.arc) {
		//			region.arc(sel.points[0].x, sel.points[0].y, sel.points[1], sel.points[2], sel.points[3], sel.points[4]);
		//		} else if(sel.lineType===LineType.arcTo) {
		//			region.arcTo(sel.points[0].x, sel.points[0].y, sel.points[1].x, sel.points[1].y, sel.points[2]);
		//		} else if(sel.lineType===LineType.bezier) {
		//			region.bezierCurveTo(sel.points[0].x, sel.points[0].y, sel.points[1].x, sel.points[1].y, sel.points[2].x, sel.points[2].y);
		//		} else if(sel.LineType===LineType.quadratic) {
		//			region.quadraticCurveTo(sel.points[0].x, sel.points[0].y, sel.points[1].x, sel.points[1].y);
		//		}
		//		region.closePath();
		//		this.ctx.fillStyle(this.paths[index].fillColor);
		//		this.ctx.fill(region);
		//	}
		//}
	}
	
}
