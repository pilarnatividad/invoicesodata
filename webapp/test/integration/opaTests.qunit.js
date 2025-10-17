/* global QUnit */
QUnit.config.autostart = false;

sap.ui.require(["logaligroup/invoicesodata/test/integration/AllJourneys"
], function () {
	QUnit.start();
});
