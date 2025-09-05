
/**
 * Stores color information.
 */
export default class Color {
	
	/**
	 * The red color value.
	 */
	get red() {
		return this._red;
	}
	/**
	 * The green color value.
	 */
	get green() {
		return this._green;
	}
	/**
	 * The blue color value.
	 */
	get blue() {
		return this._blue;
	}
	/**
	 * The alpha value.
	 */
	get alpha() {
		return this._alpha;
	}
	/**
	 * The specified color value.
	 * @param {Number} The value to set the color.
	 */
	set red(value) {
		if(typeof value === "number")
			this._red=Color.#validateRange(value, 0, 255);
	}
	/**
	 * The specified color value.
	 * @param {Number} The value to set the color.
	 */
	set green(value) {
		if(typeof value === "number")
			this._green=Color.#validateRange(value, 0, 255);
	}
	/**
	 * The specified color value.
	 * @param {Number} The value to set the color.
	 */
	set blue(value) {
		if(typeof value === "number")
			this._blue=Color.#validateRange(value, 0, 255);
	}
	/**
	 * The specified color value.
	 * @param {Number} The value to set the color.
	 */
	set alpha(value) {
		if(typeof value === "number")
			this._alpha=Color.#validateRange(value, 0, 1);
	}
	/**
	 * Gets the string representation of the Hexadecimal value of the color.
	 * @type {string}
	 */
	get hex() {return "#"+this.red.toString(16) + this.green.toString(16) + this.blue.toString(16) + this.alphaEncode.toString(16);}
	
	
	/**
	 * Creates a new instance of the Color class.
	 * @param {Number} red 
	 * @param {Number} green 
	 * @param {Number} blue 
	 * @param {Number} alpha 
	 */
	constructor(red=0, green=0, blue=0, alpha=1) {
		this._red=0;
		this._green=0;
		this._blue=0;
		this._alpha=1;
		this.red=red;
		this.green=green;
		this.blue=blue;
		this.alpha=alpha;
		this.alphaEncode=this.alpha*255;
		this.hexColor="#"+this.red.toString(16) + this.green.toString(16) + this.blue.toString(16) + this.alphaEncode.toString(16);
		//this.originalColor=Color.clone(this);
	}
	/**
	 * Brightens the color.
	 * @param {Number} value 
	 */
	brighten(value) {
		this.scale(value);
	}
	/**
	 * Darkens the color.
	 * @param {Number} value 
	 */
	darken(value) {
		this.scale(value*-1);
	}
	/**
	 * Scales the color.
	 * @param {Number} value 
	 */
	scale(value) {
		this.red+=value;
		this.green+=value;
		this.blue+=value;
	}
	
	/**
	 * Gets the string representation of the color.
	 * @returns string
	 */
	toString() {
		let tmp=this.alpha>=1;
		let res=tmp ? "rgb" : "rgba";
		return res+"(" + this.red + "," + this.green + "," + this.blue + (tmp ? "" : "," + this.alpha) + ")";
	}
	/**
	 * Validates the range.
	 * @param {Number} value 
	 * @param {Number} min 
	 * @param {Number} max 
	 * @returns 
	 */
	static #validateRange(value, min, max) {
		if(value<min)
			return min;
		if(value>max)
			return max;
		return value;
	}
	/**
	 * Creates a new color object.
	 * @param {Number} red 
	 * @param {Number} green 
	 * @param {Number} blue 
	 * @returns {Color}
	 */
	static createFromRGB(red, green, blue) {
		return Color.createFromRGBA(red, green, blue, 1);
	}
	/**
	 * Creates a new color object.
	 * @param {Number} red 
	 * @param {Number} green 
	 * @param {Number} blue 
	 * @param {Number} alpha 
	 * @returns {Color}
	 */
	static createFromRGBA(red, green, blue, alpha) {
		return new Color(red, green, blue, alpha);
	}
	/**
	 * Creates a new color object.
	 * @param {string} hexString 
	 * @returns {Color}
	 */
	static createFromHex(hexString) {
		let tmpColor=[];
		if(typeof hexString === "string") {
			if(hexString.startsWith("#"))
				hexString=hexString.substring(1);
			let len=hexString.length;
			for(let i=0;i<len;i+=2)
				if(i+1<len)
					tmpColor.push(parseInt(hexString[i] + hexString[i+1], 16));
		}
		let obj={
			r: tmpColor.length>0 ? tmpColor[0] : 0,
			g: tmpColor.length>1 ? tmpColor[1] : 0,
			b: tmpColor.length>2 ? tmpColor[2] : 0,
			a: tmpColor.length>3 ? tmpColor[3] : 1
		};
		return new Color(obj.r, obj.g, obj.b, obj.a);
	}
	
	static createFromHsla(hslaString) {
		if(typeof(hslaString)==="string") {
			const m = hslaString.trim().match(/^hsla?\((.*)\)$/i);
			if(!m)
				throw new Error("Not a valid hsl/hsla function!");
			const inner = m[1].trim();
			const noCommas = inner.replace(/,/g, " ").replace(/\s+/g, " ").trim();
			const slashParts = noCommands.split("/");
			const left = slashParts[0].trim();
			const alphaFromSlash = slashParts[1]?.trim();
			let tokens = left.split(/\s+/);
			let alphaToken = alphaFromSlash;
			if(!alphaToken && tokens.length===4)
				alphaToken = tokens.pop();
			if(tokens.length!==3)
				throw new Error("Expected three H, S, L parameters.");
			const [hToken, sToken, lToken] = tokens;
			const {value:hDeg}=Color.#parseHueToDegrees(hToken);
			const s = Color.#parsePercentOrUnitless(sToken, {name:"S"});
			const l = Color.#parsePercentOrUnitless(lToken, {name:"L"});
			const a = alphaToken !=null ? parseAlpha(alphaToken) : 1;
			const {r,g,b} = Color.#hslToRgb255(hDeg, s, l);
			return new Color(r, g, b, a);
		}
	}
	
	static #rgbaCss({r, g, b, a}) {
		const aStr = (Math.round(a*1000) / 1000).toString().replace(/\.0+$/, "");
		return {r, g, b, a};
	}
	
	static #parseHueToDegrees(token) {
		const m = String(token).trim().match(/^([+-]?(?:\d+\.?\d*|\.\d+))(deg|rad|turn|grad)?$/i);
		if(!m)
			throw new Error(`Invalid hue: ${token}`);
		const val = parseFloat(m[1]);
		const unit = (m[2] || "deg").toLowerCase();
		let deg;
		switch(unit) {
			case "deg":
				deg = val;
				break;
			case "rad":
				deg = val * (180/Math.PI);
				break;
			case "turn":
				deg = val*360;
				break;
			case "grad":
				deg = val * 0.9;
				break;
			default:
				throw new Error("Unsupported hue unit!");
		}
		deg = ((deg & 360)+360)%360;
		return {value:deg};
	}
	
	static #parsePercentOrUnitless(token, {name="value"} = {}) {
		const t = String(token).trim();
		const m = t.match(/^([+-]?(?:\d+\.?\d*|\.\d+))%?$/);
		if(!m)
			throw new Error(`Invalid ${name}`);
		const num = parseFloat(m[1]);
		const isPercent = /%$/.test(t);
		let v = isPercent ? num/100 : num;
		if(!isFinite(v))
			throw new Error(`Invalid ${name}: ${token}`);
		return Color.#clamp01(v);
	}
	
	static #parseAlpha(token) {
		const t = String(token).trim();
		const m = t.match(/^([+-]?(?:\d+\.?\d*|\.\d+))%?$/);
		if (!m) throw new Error(`Invalid alpha: ${token}`);
		const num = parseFloat(m[1]);
		const isPercent = /%$/.test(t);
		const v = isPercent ? num / 100 : num; // 0..1
		return Color.#clamp01(v);
	}
	
	static #clamp01(x) {
		return Math.min(1, Math.max(0, x));
	}
	
	static #hslToRgb255(hDeg, s, l) {
		// H in degrees, S & L in [0,1]
		const c = (1 - Math.abs(2 * l - 1)) * s;
		const hp = hDeg / 60; // sector 0..6
		const x = c * (1 - Math.abs((hp % 2) - 1));
		let r1 = 0, g1 = 0, b1 = 0;
		if (0 <= hp && hp < 1) [r1, g1, b1] = [c, x, 0];
		else if (1 <= hp && hp < 2) [r1, g1, b1] = [x, c, 0];
		else if (2 <= hp && hp < 3) [r1, g1, b1] = [0, c, x];
		else if (3 <= hp && hp < 4) [r1, g1, b1] = [0, x, c];
		else if (4 <= hp && hp < 5) [r1, g1, b1] = [x, 0, c];
		else if (5 <= hp && hp < 6) [r1, g1, b1] = [c, 0, x];
		const m = l - c / 2;
		const r = Color.#to255(r1 + m);
		const g = Color.#to255(g1 + m);
		const b = Color.#to255(b1 + m);
		return { r, g, b };
	}
	
	static #to255(v) {
		return Math.round(Math.min(255, Math.max(0, v * 255)));
	}
	
	/**
	 * Creates a clone of the color object.
	 * @param {Color} colorObject 
	 * @returns 
	 */
	static clone(colorObject) {
		return new Color(colorObject.red, colorObject.green, colorObject.blue, colorObject.alpha);
	}
	
	
}
