const ApiManager = require("./ApiManager");

class InventoryManagementServiceManager extends ApiManager {
  constructor(request, options) {
    super(request, options);
  }

  parametersToJson(jsonObj) {
    super.parametersToJson(jsonObj);
  }
}

module.exports = InventoryManagementServiceManager;
