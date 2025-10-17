//@ts-nocheck
sap.ui.define([
  "sap/ui/core/format/NumberFormat"
], function(NumberFormat) {
  return {
    formatNumber: function(value) {
      const number = parseFloat(value);
      if (isNaN(number)) return value;

      const oFloatFormat = NumberFormat.getFloatInstance({
        maxFractionDigits: 2,
        minFractionDigits: 2
      });
      return oFloatFormat.format(number);
    },

    invoiceStatus: function(sStatus) {
                const resourceBundle = this.getView().getModel("i18n").getResourceBundle();
                switch (sStatus) {
                    case 'A': return resourceBundle.getText("invoiceStatusA");
                    case 'B': return resourceBundle.getText("invoiceStatusB");
                    case 'C': return resourceBundle.getText("invoiceStatusC");
                    default:return sStatus;  
                }
            }
  };
});
	
	