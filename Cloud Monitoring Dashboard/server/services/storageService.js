const { ListBucketsCommand, GetBucketLocationCommand } = require("@aws-sdk/client-s3");
const { GetMetricStatisticsCommand } = require("@aws-sdk/client-cloudwatch");
const { s3Client, cloudWatchClient } = require("../config/aws");
const { buildMetricQuery, extractDatapoints } = require("../utils/metricsHelper");

const getAllBuckets = async () => {
  const { Buckets } = await s3Client.send(new ListBucketsCommand({}));
  const bucketsWithDetails = await Promise.allSettled(
    Buckets.map(async (b) => {
      let region = "us-east-1";
      try {
        const loc = await s3Client.send(new GetBucketLocationCommand({ Bucket: b.Name }));
        region = loc.LocationConstraint || "us-east-1";
      } catch {}
      return { name: b.Name, creationDate: b.CreationDate, region };
    })
  );
  return bucketsWithDetails.filter((r) => r.status === "fulfilled").map((r) => r.value);
};

const getBucketStorageMetrics = async (bucketName) => {
  const params = {
    ...buildMetricQuery(
      "AWS/S3",
      "BucketSizeBytes",
      [
        { Name: "BucketName", Value: bucketName },
        { Name: "StorageType", Value: "StandardStorage" },
      ],
      "Average",
      1440
    ),
  };
  const { Datapoints } = await cloudWatchClient.send(new GetMetricStatisticsCommand(params));
  return extractDatapoints(Datapoints);
};

const getBucketObjectCount = async (bucketName) => {
  const params = buildMetricQuery(
    "AWS/S3",
    "NumberOfObjects",
    [
      { Name: "BucketName", Value: bucketName },
      { Name: "StorageType", Value: "AllStorageTypes" },
    ],
    "Average",
    1440
  );
  const { Datapoints } = await cloudWatchClient.send(new GetMetricStatisticsCommand(params));
  return extractDatapoints(Datapoints);
};

module.exports = { getAllBuckets, getBucketStorageMetrics, getBucketObjectCount };
