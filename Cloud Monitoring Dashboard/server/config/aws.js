const { EC2Client } = require("@aws-sdk/client-ec2");
const { CloudWatchClient } = require("@aws-sdk/client-cloudwatch");
const { S3Client } = require("@aws-sdk/client-s3");
const { LambdaClient } = require("@aws-sdk/client-lambda");
const { CloudWatchLogsClient } = require("@aws-sdk/client-cloudwatch-logs");

const awsConfig = {
  region: process.env.AWS_REGION || "us-east-1",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  },
};

const ec2Client = new EC2Client(awsConfig);
const cloudWatchClient = new CloudWatchClient(awsConfig);
const s3Client = new S3Client(awsConfig);
const lambdaClient = new LambdaClient(awsConfig);
const logsClient = new CloudWatchLogsClient(awsConfig);

module.exports = { ec2Client, cloudWatchClient, s3Client, lambdaClient, logsClient };
