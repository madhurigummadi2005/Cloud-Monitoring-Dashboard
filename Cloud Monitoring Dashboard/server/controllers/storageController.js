const { getAllBuckets, getBucketStorageMetrics, getBucketObjectCount } = require("../services/storageService");

const getBuckets = async (req, res, next) => {
  try {
    const data = await getAllBuckets();
    res.json({ success: true, data, count: data.length });
  } catch (err) {
    next(err);
  }
};

const getBucketMetrics = async (req, res, next) => {
  try {
    const { name } = req.params;
    const [storage, objects] = await Promise.all([
      getBucketStorageMetrics(name),
      getBucketObjectCount(name),
    ]);
    res.json({ success: true, data: { storage, objects } });
  } catch (err) {
    next(err);
  }
};

module.exports = { getBuckets, getBucketMetrics };
