sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";

  return Controller.extend("task2.controller.Cart", {

    onInit: function () {
      
      var oRouter = this.getOwnerComponent().getRouter();
      oRouter.getRoute("cart").attachPatternMatched(this._onObjectMatched, this);
    },

    
    _onObjectMatched: function () {
      this.updateTotal();
    },

    
    updateTotal: function () {
      var oCartModel = this.getOwnerComponent().getModel("cart");
      var aCart = oCartModel.getProperty("/") || [];

      console.log("Cart Data:", aCart); // 🔍 check this

      var total = 0;

      aCart.forEach(function (item) {
        total += Number(item.UnitPrice) * Number(item.quantity);
      });

      this.getView().byId("grandTotalText").setText(total);
    },

    onDelete: function (oEvent) {

  var oCartModel = this.getOwnerComponent().getModel("cart");
  var aCart = oCartModel.getProperty("/");

  var oItem = oEvent.getSource().getParent().getParent();
  var index = oItem.getBindingContext("cart").getPath().split("/")[1];

  
  this.deletedItem = aCart[index];

  
  aCart.splice(index, 1);

  oCartModel.setProperty("/", aCart);

  sap.m.MessageToast.show("Item Deleted");
},
    onUndo: function () {

  if (this.deletedItem) {

    var oCartModel = this.getOwnerComponent().getModel("cart");
    var aCart = oCartModel.getProperty("/");

    aCart.push(this.deletedItem);

    oCartModel.setProperty("/", aCart);

    sap.m.MessageToast.show("Item Restored");
  }
},

    
    onClear: function () {
      var oCartModel = this.getOwnerComponent().getModel("cart");

      oCartModel.setProperty("/", []);

      this.updateTotal();
    }

  });
});