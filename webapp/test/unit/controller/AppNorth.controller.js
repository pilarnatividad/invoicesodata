/*global QUnit*/

sap.ui.define([
	"logaligroup/invoicesodata/controller/AppNorth.controller"
], function (Controller) {
	"use strict";

	QUnit.module("AppNorth Controller");

	QUnit.test("I should test the AppNorth controller", function (assert) {
		var oAppController = new Controller();
		oAppController.onInit();
		assert.ok(oAppController);
	});

});
