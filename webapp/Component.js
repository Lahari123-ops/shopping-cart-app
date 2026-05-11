sap.ui.define([
  "sap/ui/core/UIComponent",
  "sap/ui/model/json/JSONModel"
], function (UIComponent, JSONModel) {
  "use strict";

  return UIComponent.extend("task2.Component", {
    metadata: {
      manifest: "json"
    },

    init: function () {
      UIComponent.prototype.init.apply(this, arguments);

      // 🔥 GLOBAL CART MODEL
      var oCartModel = new JSONModel([]);
      this.setModel(oCartModel, "cart");

      this.getRouter().initialize();
    }
  });
});