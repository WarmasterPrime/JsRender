import VSize from "../VSize.mjs";
import StyleInfo from "../Styling/StyleInfo.mjs";
import Component from "./Component.mjs";

export default class Grid extends Component {
	
	#gridSize = new VSize(1, 1);
	#showGridLines = true;
	/**
	 * Gets the grid size object.
	 * @type {VSize}
	 */
	get gridSize() {return this.#gridSize;}
	/**
	 * Determines if the grid lines should be visible.
	 * @type {boolean}
	 */
	get showGridLines() {return this.#showGridLines;}
	/**
	 * Determines if the grid lines should be visible.
	 * @type {boolean}
	 */
	set showGridLines(value) {this.#showGridLines = value;}
	
	/**
	 * Creates a new instance of the Grid class.
	 * @type {HTMLCanvasElement} htmlCanvas
	 */
	constructor(htmlCanvas=undefined) {
		super(htmlCanvas);
		let meIns = this;
		this.onafterrender=function() {
			/**
			 * @type {CanvasRenderingContext2D}
			 */
			let ctx = meIns.style.ctx;
			ctx.strokeStyle = "#000";
			ctx.moveTo(0, 0);
			for(let y=meIns.gridSize.height;y<(meIns.style.size.height / meIns.gridSize.height);y+=meIns.gridSize.height) {
				ctx.moveTo(meIns.style.location.x, meIns.style.location.y + (y * meIns.gridSize.height));
				ctx.lineTo(meIns.style.location.x + meIns.style.size.width, meIns.style.location.y + (y * meIns.gridSize.height));
				for(let x=meIns.gridSize.width;x<(meIns.style.size.width / meIns.gridSize.width);x+=meIns.gridSize.width) {
					ctx.moveTo(meIns.style.location.x + (x * meIns.gridSize.width), meIns.style.location.y);
					ctx.lineTo(meIns.style.location.x + (x * meIns.gridSize.width), meIns.style.location.y + meIns.style.size.height);
				}
			}
			ctx.stroke();
		};
	}
	
}
