sap.ui.define([
  "sap/ui/core/mvc/Controller"
], function (Controller) {
  "use strict";

  return Controller.extend("task2.controller.View1", {

    onItemPress: function (oEvent) {
      var oItem = oEvent.getSource();
      var id = oItem.getBindingContext().getProperty("ProductID");

      this.getOwnerComponent().getRouter()
        .navTo("view2", { id: id });
    },
    onSearch: function (oEvent) {

  var sValue = oEvent.getParameter("newValue");

  var oList = this.byId("productList");
  var oBinding = oList.getBinding("items");

  var aFilters = [];

  
  aFilters.push(
    new sap.ui.model.Filter(
      "ProductName",
      sap.ui.model.FilterOperator.Contains,
      sValue
    )
  );

  oBinding.filter(aFilters);
},

    onAddToCart: function (oEvent) {
  oEvent.stopPropagation();

  var oItem = oEvent.getSource().getParent().getParent();
  var data = oItem.getBindingContext().getObject();

  var oCartModel = this.getOwnerComponent().getModel("cart");

  
  var aCart = oCartModel.getProperty("/") || [];

  
  var newItem = {
    ProductID: data.ProductID,
    ProductName: data.ProductName,
    UnitPrice: data.UnitPrice,
    quantity: 1
  };

  aCart.push(newItem);

  
  oCartModel.setProperty("/", aCart);

  console.log("Cart Updated:", aCart);
},

    goToCart: function () {
      this.getOwnerComponent().getRouter().navTo("cart");
    }

  });
});