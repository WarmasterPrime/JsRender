
export default class Guid {
	
	static #items = [];
	#value;
	
	get value() {return this.#value;}
	
	constructor() {
		let tmpId = Guid.#generateNewGuid();
		while(Guid.#items.includes(tmpId))
			tmpId=Guid.#generateNewGuid();
		Guid.#items.push(tmpId);
		this.#value = tmpId;
	}
	
	static #generateNewGuid() {
		let res = "";
		for(let i=0;i<4;i++)
			res+=(res.length>0 ? "-" : "") + Guid.#getRandomString(Guid.#getRandomNumber(5, 8));
		return res;
	}
	
	static #getRandomString(length) {
		let res="";
		for(let i=0;i<length;i++)
			res+=Guid.#getRandomChar();
		return res;
	}
	
	static #getRandomChar() {
		let selection = Guid.#getRandomNumber(0, 2);
		let res;
		switch(selection) {
			case 0:
				res=Guid.#getRandomNumber(48, 57);
				break;
			case 1:
				res=Guid.#getRandomNumber(65, 90);
				break;
			default:
				res=Guid.#getRandomNumber(97, 122);
				break;
		}
		return String.fromCharCode(res);
	}
	
	static #getRandomNumber(min, max) {
		return Math.floor(Math.random() * (max - min + 1)) + min;
	}
	
}
