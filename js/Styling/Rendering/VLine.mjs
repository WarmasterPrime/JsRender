import VPoint from "../../VPoint.mjs";
import Color from "../Color.mjs";
import LineType from "./LineType.mjs";

export default class VLine {
	/**
	 * Creates a new collection of points to represent a line.
	 * @param {LineType} lineType 
	 * @param {Color} lineColor 
	 * @param  {...VPoint|...any} points 
	 */
	constructor(lineType, lineColor, ...points) {
		this.type = lineType;
		this.color = lineColor;
		this.points = points;
	}
	
}
