sap.ui.define([
    "sap/ui/core/UIComponent",
    "logaligroup/invoicesodata/model/Models",
     "sap/ui/model/resource/ResourceModel"
], (UIComponent, Models, ResourceModel) => {
    "use strict";

    return UIComponent.extend("logaligroup.invoicesodata.Component", {
        metadata: {
            manifest: "json",
            interfaces: [
                "sap.ui.core.IAsyncContentCreation"
            ]
        },

        init() {
            // call the base component's init function
            UIComponent.prototype.init.apply(this, arguments);
            //this.setModel(Models.createRecipient()); 

                //set i18n model on the view 

                var i18nModel = new ResourceModel({  

                      bundleName: "logaligroup.invoicesodata.i18n.i18n" }); 

                //establecemos el modelo en la vista 

                this.setModel(i18nModel, "i18n"); 

            // set the device model
            this.setModel(Models.createDeviceModel(), "device");

            // enable routing
            this.getRouter().initialize();
        }
    });
});