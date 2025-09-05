import VArray from "../VArray.mjs";
import Component from "./Component.mjs";

export default class VEventListener {
	
	/**
	 * Creates a new instance of the VEventListener object.
	 * @param {Component} component The component to link to.
	 * @param {string} eventName The name of the event (Usually like "mousedown" or "click").
	 * @param {Function} eventAction The function to perform/invoke when the event is triggered.
	 * @param  {...any} args Additional arguments that are passed to the eventAction function.
	 */
	constructor(component, eventName, eventAction, ...args) {
		this.component = component;
		this.eventName = eventName;
		this.eventAction = eventAction;
		this.args = args;
	}
	
	call(instance, ...args) {
		this.eventAction.call(instance, args);
	}
	
}
