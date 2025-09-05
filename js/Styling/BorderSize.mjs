import FourPoints from "../FourPoints.mjs"

export default class BorderSize extends FourPoints {
	
	/**
	 * Creates a new structured object that stores the border size.
	 * @param {number} top 
	 * @param {number} bottom 
	 * @param {number} left 
	 * @param {number} right 
	 */
	constructor(top=0, bottom=0, left=0, right=0) {
		super(top, bottom, left, right);
	}
	
}
