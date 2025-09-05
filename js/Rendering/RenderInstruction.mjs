import VPoint from "../VPoint.mjs";
import VSize from "../VSize.mjs";

export default class RenderInstruction {
	
	#dataObj;
	
	get dataObj() {return this.#dataObj;}
	
	get points() {return this.dataObj["points"];}
	
	get color() {return this.dataObj["color"];}
	
	get size() {return this.dataObj["size"];}
	
	get width() {return this.size.width;}
	
	get height() {return this.size.height;}
	
	get type() {return this.dataObj["type"];}
	
	get radius() {return this.dataObj["radius"];}
	
	get text() {return this.dataObj["text"];}
	
	get lineType() {return this.dataObj["lineType"];}
	
	get textSize() {return this.dataObj["textSize"];}
	
	
	constructor(dataObj) {
		this.#dataObj = dataObj;
	}
	
	
	static strokeRect(x, y, width, height, color) {
		return new RenderInstruction({
			"points": RenderInstruction.getPoints(x,y, x+width,y, x+width,y+height, x,y+height),
			"size": new VSize(width, height),
			"color": color,
			"type": "stroke-rect"
		});
	}
	
	static fillRect(x, y, width, height, color) {
		return new RenderInstruction({
			"points": RenderInstruction.getPoints(x,y, x+width,y, x+width,y+height, x,y+height),
			"size": new VSize(width, height),
			"color": color,
			"type": "fill-rect"
		});
	}
	
	static fillRoundRect(x, y, width, height, color, radius) {
		return new RenderInstruction({
			"points": RenderInstruction.getPoints(x,y, x+width,y, x+width,y+height, x,y+height),
			"size": new VSize(width, height),
			"color": color,
			"radius": radius,
			"type": "fill-round-rect"
		});
	}
	
	static strokeRoundRect(x, y, width, height, color, radius) {
		return new RenderInstruction({
			"points": RenderInstruction.getPoints(x,y, x+width,y, x+width,y+height, x,y+height),
			"size": new VSize(width, height),
			"color": color,
			"radius": radius,
			"type": "stroke-round-rect"
		});
	}
	
	static point(x, y, color) {
		return new RenderInstruction({
			"points": [new VPoint(x-1, y-1)],
			"size": new VSize(3, 3),
			"color": color,
			"radius": 100,
			"type": "fill-round-rect"
		});
	}
	
	static strokeTriangle(x, y, x0, y0, x1, y1, color) {
		return RenderInstruction.strokePolygon(color, x, y, x0, y0, x1, y1);
	}
	
	static fillTriangle(x, y, x0, y0, x1, y1, color) {
		return RenderInstruction.fillPolygon(color, x, y, x0, y0, x1, y1);
	}
	
	static strokePolygon(color, ...points) {
		return new RenderInstruction({
			"points": RenderInstruction.getPoints(points),
			"color": color,
			"type": "stroke-region"
		});
	}
	
	static fillPolygon(color, ...points) {
		return new RenderInstruction({
			"points": RenderInstruction.getPoints(points),
			"color": color,
			"type": "fill-region"
		});
	}
	
	static strokeText(text, color, size=1) {
		return new RenderInstruction({
			"text": text,
			"color": color,
			"textSize": size,
			"type": "stroke-text"
		});
	}
	
	static fillText(text, color, size=1) {
		return new RenderInstruction({
			"text": text,
			"color": color,
			"textSize": size,
			"type": "fill-text"
		});
	}
	
	static strokePentagon(x, y, width, height, color) {
		const pentagonMidPointPercent = 0.52341643277750261405536294094987;
		return new RenderInstruction({
			"points": RenderInstruction.getPoints(x+(width/2),0, x+width,(y+height)*pentagonMidPointPercent, (x+width)-((x+width)*0.309),y+height, x+((x+width)*0.309),y+height),
			"color": color,
			"type": "stroke-region"
		});
	}
	
	static fillPentagon(x, y, width, height, color) {
		const pentagonMidPointPercent = 0.52341643277750261405536294094987;
		return new RenderInstruction({
			"points": RenderInstruction.getPoints(x+(width/2),0, x+width,(y+height)*pentagonMidPointPercent, (x+width)-((x+width)*0.309),y+height, x+((x+width)*0.309),y+height),
			"color": color,
			"type": "fill-region"
		});
	}
	
	static strokeHexagon(x, y, width, height, color) {
		return new RenderInstruction({
			"points": RenderInstruction.getPoints(x+(width/4),0, (x+width)-(width/4),0, x+width,y+(height/2), (x+width)-(width/4),y+height, x+(width/4),y+height, x,y+(height/2)),
			"color": color,
			"type": "stroke-region"
		});
	}
	
	static fillHexagon(x, y, width, height, color) {
		return new RenderInstruction({
			"points": RenderInstruction.getPoints(x+(width/4),0, (x+width)-(width/4),0, x+width,y+(height/2), (x+width)-(width/4),y+height, x+(width/4),y+height, x,y+(height/2)),
			"color": color,
			"type": "fill-region"
		});
	}
	/**
	 * Creates a dynamic polygon where the number of sides dictates the overall design of the shape.
	 * @param {number} x The X-coordinate position to place the top left most corner of the design.
	 * @param {number} y The Y-coordinate position to place the top left most corner of the design.
	 * @param {number} width The width of the shape.
	 * @param {number} height The height of the shape.
	 * @param {number} sides The number of sides the shape should have.
	 * @param {Color} color The color of the shape.
	 * @param {number} rotation The orientation of the shape in degrees.
	 * @returns {RenderInstruction}
	 */
	static strokeDynagon(x, y, width, height, sides, color, rotation=0) {
		const cx = x+width/2;
		const cy = y+height/2;
		const r = Math.min(width, height)/2;
		const rot = (rotation*Math.PI)/180;
		const startAngle = -Math.PI/2+rot;
		const step = (2*Math.PI)/sides;
		const points = [];
		for(let i=0;i<sides;i++) {
			const a = startAngle+i*step;
			const px = cx+r*Math.cos(a);
			const py=cy+r*Math.sin(a);
			points.push(new VPoint(px, py))
		}
		if(points[points.length-1]!==points[0])
			points.push(points[0]);
		return new RenderInstruction({
			"points": points,
			"color": color,
			"type": "stroke-region"
		});
	}
	/**
	 * Creates a dynamic polygon where the number of sides dictates the overall design of the shape.
	 * @param {number} x The X-coordinate position to place the top left most corner of the design.
	 * @param {number} y The Y-coordinate position to place the top left most corner of the design.
	 * @param {number} width The width of the shape.
	 * @param {number} height The height of the shape.
	 * @param {number} sides The number of sides the shape should have.
	 * @param {Color} color The color of the shape.
	 * @param {number} rotation The orientation of the shape in degrees.
	 * @returns {RenderInstruction}
	 */
	static fillDynagon(x, y, width, height, sides, color, rotation=0) {
		const cx = x+width/2;
		const cy = y+height/2;
		const r = Math.min(width, height)/2;
		const rot = (rotation*Math.PI)/180;
		const startAngle = -Math.PI/2+rot;
		const step = (2*Math.PI)/sides;
		const points = [];
		for(let i=0;i<sides;i++) {
			const a = startAngle+i*step;
			const px = cx+r*Math.cos(a);
			const py=cy+r*Math.sin(a);
			points.push(new VPoint(px, py))
		}
		if(points[points.length-1]!==points[0])
			points.push(points[0]);
		return new RenderInstruction({
			"points": points,
			"color": color,
			"type": "fill-region"
		});
	}
	
	
	static getPoints(...points) {
		let len = points.length%2!==0 ? points.length-1 : points.length;
		let res = [];
		for(let i=0;i<len;i+=2)
			res.push(new VPoint(points[i], points[i+1]));
		if(res[res.length-1]!==res[0])
			res.push(res[0]);
		return res;
	}
	
}
