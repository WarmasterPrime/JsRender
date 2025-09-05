import VArray from "../../VArray.mjs";
import VPoint from "../../VPoint.mjs";
import Color from "../Color.mjs";
import LineType from "./LineType.mjs";
import VLine from "./VLine.mjs";

export default class GPath {
	
	#lines = new VArray();
	/**
	 * Gets the array of lines for the path.
	 * @type {VArray}
	 */
	get lines() {return this.#lines;}
	
	/**
	 * Creates a new instance of the GPath class.
	 */
	constructor(fillColor = new Color(0, 0, 0, 0)) {
		this.fillColor = fillColor;
	}
	/**
	 * Adds a line.
	 * @param {VLine} line 
	 */
	add(line) {
		this.#lines.add(line);
	}
	/**
	 * Adds a line.
	 * @param {Color} lineColor 
	 * @param {...number} coordinates
	 */
	addLine(lineColor, ...coordinates) {
		let len = coordinates.length;
		len = len%2===0 ? len : len-1;
		for(let i=0;i<coordinates.length;i+=2)
			this.add(new VLine(LineType.line, lineColor, new VPoint(coordinates[i], coordinates[i+1])));
	}
	/**
	 * 
	 * @param {Color} lineColor 
	 * @param {number} x 
	 * @param {number} y 
	 * @param {number} radius 
	 * @param {number} startAngle 
	 * @param {number} endAngle 
	 * @param {boolean} counterClockWise 
	 */
	addArc(lineColor, x, y, radius, startAngle, endAngle, counterClockWise = false) {
		this.add(new VLine(LineType.arc, lineColor, new VPoint(x, y), radius, startAngle, endAngle, counterClockWise));
	}
	/**
	 * 
	 * @param {Color} lineColor 
	 * @param {number} x 
	 * @param {number} y 
	 * @param {number} cx 
	 * @param {number} cy 
	 * @param {number} radius 
	 */
	addArcTo(lineColor, x, y, cx, cy, radius) {
		this.add(new VLine(LineType.arcTo, lineColor, new VPoint(x, y), new VPoint(cx, cy), radius));
	}
	/**
	 * 
	 * @param {Color} lineColor 
	 * @param {number} controlPoint1X 
	 * @param {number} controlPoint1Y 
	 * @param {number} controlPoint2X 
	 * @param {number} controlPoint2Y 
	 * @param {number} x 
	 * @param {number} y 
	 */
	addBezier(lineColor, controlPoint1X, controlPoint1Y, controlPoint2X, controlPoint2Y, x, y) {
		this.add(new VLine(LineType.bezier, lineColor, new VPoint(controlPoint1X, controlPoint1Y), new VPoint(controlPoint2X, controlPoint2Y), new VPoint(x, y)));
	}
	/**
	 * 
	 * @param {Color} lineColor 
	 * @param {number} controlPointX 
	 * @param {number} controlPointY 
	 * @param {number} x 
	 * @param {number} y 
	 */
	addQuadratic(lineColor, controlPointX, controlPointY, x, y) {
		this.add(new VLine(LineType.quadratic, lineColor, new VPoint(controlPointX, controlPointY), new VPoint(x, y)));
	}
	
}
