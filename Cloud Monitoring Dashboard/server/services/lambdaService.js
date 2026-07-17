const { ListFunctionsCommand, GetFunctionCommand } = require("@aws-sdk/client-lambda");
const { GetMetricStatisticsCommand } = require("@aws-sdk/client-cloudwatch");
const { lambdaClient, cloudWatchClient } = require("../config/aws");
const { buildMetricQuery, extractDatapoints } = require("../utils/metricsHelper");

const getAllFunctions = async () => {
  const { Functions } = await lambdaClient.send(new ListFunctionsCommand({}));
  return Functions.map((f) => ({
    name: f.FunctionName,
    arn: f.FunctionArn,
    runtime: f.Runtime,
    memory: f.MemorySize,
    timeout: f.Timeout,
    lastModified: f.LastModified,
    codeSize: f.CodeSize,
    description: f.Description || "",
  }));
};

const getLambdaInvocations = async (functionName) => {
  const params = buildMetricQuery(
    "AWS/Lambda",
    "Invocations",
    [{ Name: "FunctionName", Value: functionName }],
    "Sum"
  );
  const { Datapoints } = await cloudWatchClient.send(new GetMetricStatisticsCommand(params));
  return extractDatapoints(Datapoints);
};

const getLambdaErrors = async (functionName) => {
  const params = buildMetricQuery(
    "AWS/Lambda",
    "Errors",
    [{ Name: "FunctionName", Value: functionName }],
    "Sum"
  );
  const { Datapoints } = await cloudWatchClient.send(new GetMetricStatisticsCommand(params));
  return extractDatapoints(Datapoints);
};

const getLambdaDuration = async (functionName) => {
  const params = buildMetricQuery(
    "AWS/Lambda",
    "Duration",
    [{ Name: "FunctionName", Value: functionName }],
    "Average"
  );
  const { Datapoints } = await cloudWatchClient.send(new GetMetricStatisticsCommand(params));
  return extractDatapoints(Datapoints);
};

module.exports = { getAllFunctions, getLambdaInvocations, getLambdaErrors, getLambdaDuration };
