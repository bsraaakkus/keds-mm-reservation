/* global QUnit */
QUnit.config.autostart = false;

sap.ui.getCore().attachInit(function () {
	"use strict";

	sap.ui.require([
		"comreservationcalik/kosovaapp1/test/unit/AllTests"
	], function () {
		QUnit.start();
	});
});
