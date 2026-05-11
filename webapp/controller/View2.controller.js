sap.ui.define([
  "sap/ui/core/mvc/Controller",
  "sap/m/MessageToast"
], function (Controller, MessageToast) {
  "use strict";

  return Controller.extend("task2.controller.View2", {

    onInit: function () {
      this.getOwnerComponent().getRouter()
        .getRoute("view2")
        .attachPatternMatched(this._onMatched, this);
    },

    _onMatched: function (oEvent) {
      var id = oEvent.getParameter("arguments").id;
      this.getView().bindElement("/Products(" + id + ")");
    },

    addToCart: function () {

  var oView = this.getView();
  var qty = parseInt(oView.byId("qtyInput").getValue());

  var data = oView.getBindingContext().getObject();

  
  if (data.UnitsInStock <= 0) {
    sap.m.MessageToast.show("Product is out of stock");
    return;
  }

  
 if (isNaN(qty) || qty <= 0) {
  sap.m.MessageToast.show("Quantity must be numeric and greater than 0");
  return;
}

  
  if (qty > data.UnitsInStock) {
    sap.m.MessageToast.show("Quantity exceeds stock");
    return;
  }

  
  var newItem = {
    ProductID: data.ProductID,
    ProductName: data.ProductName,
    UnitPrice: data.UnitPrice,
    quantity: qty
  };

var oCartModel = this.getOwnerComponent().getModel("cart");
var aCart = oCartModel.getProperty("/") || [];

// 🔥 CHECK DUPLICATE
var existing = aCart.find(function (item) {
  return item.ProductID === data.ProductID;
});

// 🔥 IF PRODUCT ALREADY EXISTS
if (existing) {

  // STOCK VALIDATION
  if (existing.quantity + qty > data.UnitsInStock) {

    sap.m.MessageToast.show("Stock limit exceeded");
    return;
  }

  // increase quantity
  existing.quantity += qty;

} else {

  
  var newItem = {
    ProductID: data.ProductID,
    ProductName: data.ProductName,
    UnitPrice: data.UnitPrice,
    quantity: qty,
    UnitsInStock: data.UnitsInStock
  };

  aCart.push(newItem);
}


oCartModel.setProperty("/", aCart);

sap.m.MessageToast.show("Added to Cart");
},
    goToCart: function () {
      this.getOwnerComponent().getRouter().navTo("cart");
    }

  });
});