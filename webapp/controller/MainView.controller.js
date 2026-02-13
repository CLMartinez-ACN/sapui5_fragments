sap.ui.define([
    "sap/ui/core/mvc/Controller",
    "sap/m/MessageToast"
], function (Controller, MessageToast) {
    "use strict";

    return Controller.extend("com.training.exer4martinez.controller.MainView", {

        onInit: function () {
            // Initialization logic (if any)
        },

       onAddItem: function () {
            // var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
            // var sMsg = oTextBundle.getText("addButtonMsg");
            // this.fnDisplayMsg(sMsg);
            // Instantiate the fragment

            // create dialog lazily
            if (!this.oDialog) {
            // By using loadFragment, we are adding the fragment as a dependent to the View
            // By doing so, we can use the functions inside the view's controller
            this.oDialog = this.loadFragment({
                name: "com.training.exer4martinez.fragment.ProductDialog"
            });
            }

            this.oDialog.then(function(oDialog) {
            oDialog.open();
            })
        },

        onCloseDialog: function () {
            this.getView().byId("idProductDialog").close();
        },

        fnDisplayMsg: function (sMsg) {
            MessageToast.show(sMsg);
        },

        onChangeMOP: function (oEvent) {
            var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
            
            // Safer: selectedItem can be null depending on control
            var oItem = oEvent.getParameter("selectedItem");
            var sSelectedKey = oItem ? oItem.getKey() : "";

            var oMobileLabel = this.getView().byId("idLblPhone");
            var oMobileInput = this.getView().byId("idInputPhone");

            var oCardLabel = this.getView().byId("idLblCard");
            var oCardInput = this.getView().byId("idInputCard");

            if (sSelectedKey === "GCASH") {
                MessageToast.show(oTextBundle.getText("mopGCash"));
                oMobileLabel.setVisible(true);
                oMobileInput.setVisible(true);
                oCardLabel.setVisible(false);
                oCardInput.setVisible(false);
            } else if (sSelectedKey === "CC") {
                MessageToast.show(oTextBundle.getText("mopCreditCard"));
                oCardLabel.setVisible(true);
                oCardInput.setVisible(true);
                oMobileLabel.setVisible(false);
                oMobileInput.setVisible(false);
            } else {
                MessageToast.show(oTextBundle.getText("mopCashOnDelivery"));
                oMobileLabel.setVisible(false);
                oMobileInput.setVisible(false);
                oCardLabel.setVisible(false);
                oCardInput.setVisible(false);
            }
        },

        onPressCheckout: function () {
            var oInputFName = this.getView().byId("idInptFName");
            var oInputLName = this.getView().byId("idInptLName");
            var oInputFNameValue = oInputFName.getValue();
            var oInputLNameValue = oInputLName.getValue();
            var oRouter = this.getOwnerComponent().getRouter();

            // Check if first name and last name is blank
            if (oInputFNameValue === "" || oInputLNameValue === ""){
                // set value state to Error
                oInputFName.setValueState("Error");
                oInputLName.setValueState("Error");
            } else {
                oInputFName.setValueState("None");
                oInputLName.setValueState("None");
                //Navigate to review page passing first
                oRouter.navTo("RouteReviewPage", {
                firstName: oInputFNameValue
                });
            }
        },
        // code function for exercise 4
        // onPressCheckout: function () {
        //     var oTextBundle = this.getOwnerComponent().getModel("i18n").getResourceBundle();
        //     var sFirstName = this.getView().byId("idInptFName").getValue().trim();
        //     var sLastName = this.getView().byId("idInptLName").getValue().trim();

        //     // Check if first name and last name is blank
        //     if (!sFirstName || !sLastName) {
        //         MessageToast.show(oTextBundle.getText("requiredFieldBlank"));
        //         return;
        //     }

        //     MessageToast.show(oTextBundle.getText("checkoutPressed"));
        // }

    });
});