const { getBookById, getIdListOfBookByField } = require("dbLayer");
const { getInventoryById, getIdListOfInventoryByField } = require("dbLayer");
const {
  getInventoryAdjustmentLogById,
  getIdListOfInventoryAdjustmentLogByField,
} = require("dbLayer");
const {
  getInventoryManagementShareTokenById,
  getIdListOfInventoryManagementShareTokenByField,
} = require("dbLayer");
const path = require("path");
const fs = require("fs");
const { ElasticIndexer } = require("serviceCommon");

const indexBookData = async () => {
  const bookIndexer = new ElasticIndexer("book", { isSilent: true });
  console.log("Starting to update indexes for Book");

  const idList = (await getIdListOfBookByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getBookById(chunk);
    if (dataList.length) {
      await bookIndexer.indexBulkData(dataList);
      await bookIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexInventoryData = async () => {
  const inventoryIndexer = new ElasticIndexer("inventory", { isSilent: true });
  console.log("Starting to update indexes for Inventory");

  const idList = (await getIdListOfInventoryByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getInventoryById(chunk);
    if (dataList.length) {
      await inventoryIndexer.indexBulkData(dataList);
      await inventoryIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexInventoryAdjustmentLogData = async () => {
  const inventoryAdjustmentLogIndexer = new ElasticIndexer(
    "inventoryAdjustmentLog",
    { isSilent: true },
  );
  console.log("Starting to update indexes for InventoryAdjustmentLog");

  const idList =
    (await getIdListOfInventoryAdjustmentLogByField("isActive", true)) ?? [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getInventoryAdjustmentLogById(chunk);
    if (dataList.length) {
      await inventoryAdjustmentLogIndexer.indexBulkData(dataList);
      await inventoryAdjustmentLogIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const indexInventoryManagementShareTokenData = async () => {
  const inventoryManagementShareTokenIndexer = new ElasticIndexer(
    "inventoryManagementShareToken",
    { isSilent: true },
  );
  console.log("Starting to update indexes for InventoryManagementShareToken");

  const idList =
    (await getIdListOfInventoryManagementShareTokenByField("isActive", true)) ??
    [];
  const chunkSize = 500;
  let total = 0;
  for (let i = 0; i < idList.length; i += chunkSize) {
    const chunk = idList.slice(i, i + chunkSize);
    const dataList = await getInventoryManagementShareTokenById(chunk);
    if (dataList.length) {
      await inventoryManagementShareTokenIndexer.indexBulkData(dataList);
      await inventoryManagementShareTokenIndexer.deleteRedisCache();
    }
    total += dataList.length;
  }

  return total;
};

const syncElasticIndexData = async () => {
  const startTime = new Date();
  console.log("syncElasticIndexData started", startTime);

  try {
    const dataCount = await indexBookData();
    console.log("Book agregated data is indexed, total books:", dataCount);
  } catch (err) {
    console.log("Elastic Index Error When Syncing Book data", err.toString());
  }

  try {
    const dataCount = await indexInventoryData();
    console.log(
      "Inventory agregated data is indexed, total inventories:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing Inventory data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexInventoryAdjustmentLogData();
    console.log(
      "InventoryAdjustmentLog agregated data is indexed, total inventoryAdjustmentLogs:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing InventoryAdjustmentLog data",
      err.toString(),
    );
  }

  try {
    const dataCount = await indexInventoryManagementShareTokenData();
    console.log(
      "InventoryManagementShareToken agregated data is indexed, total inventoryManagementShareTokens:",
      dataCount,
    );
  } catch (err) {
    console.log(
      "Elastic Index Error When Syncing InventoryManagementShareToken data",
      err.toString(),
    );
  }

  const elapsedTime = new Date() - startTime;
  console.log("initElasticIndexData ended -> elapsedTime:", elapsedTime);
};

module.exports = syncElasticIndexData;
