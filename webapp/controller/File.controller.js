sap.ui.define([
	"sap/ui/core/mvc/Controller",
	"sap/ui/core/Item",
	"sap/m/MessageToast"
], function (Controller, Item, MessageToast) {
	"use strict";

	return Controller.extend("mrg.sample.controller.File", {
		onInit: function () {

		},

		getUrl: function (id) {
			return `${this.getView().getModel("Northwind").sServiceUrl}/FileSet(guid'${id}')/$value`;
		},

		onBeforeUploadStarts: function (oEvent) {
			this.oFileUploader = this.getView().byId("UploadSet");
			let oHeaderSlug = new Item({
				key: "slug",
				text: oEvent.getParameter("item").getFileName()
			});
			let oCSRFHeader = new Item({
				key: "x-csrf-token",
				text: this.getView().getModel("Northwind").getSecurityToken()
			});

			this.oFileUploader.removeAllHeaderFields();
			this.oFileUploader.addHeaderField(oHeaderSlug);
			this.oFileUploader.addHeaderField(oCSRFHeader);
		},

		onUploadCompleted: function (oEvent) {
			this.getView().getModel("Northwind").refresh();
			this.byId("UploadSet").getBinding("items").refresh();
			MessageToast.show("File Uploaded!");
		}
	});
});