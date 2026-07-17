const { DescribeInstancesCommand, DescribeInstanceStatusCommand } = require("@aws-sdk/client-ec2");
const { ec2Client } = require("../config/aws");

const getAllInstances = async () => {
  const { Reservations } = await ec2Client.send(new DescribeInstancesCommand({}));
  return Reservations.flatMap((r) =>
    r.Instances.map((i) => ({
      id: i.InstanceId,
      type: i.InstanceType,
      state: i.State.Name,
      publicIp: i.PublicIpAddress || null,
      privateIp: i.PrivateIpAddress || null,
      az: i.Placement?.AvailabilityZone,
      launchTime: i.LaunchTime,
      name: i.Tags?.find((t) => t.Key === "Name")?.Value || i.InstanceId,
      platform: i.Platform || "linux",
    }))
  );
};

const getInstanceStatuses = async () => {
  const { InstanceStatuses } = await ec2Client.send(new DescribeInstanceStatusCommand({ IncludeAllInstances: true }));
  return InstanceStatuses.map((s) => ({
    id: s.InstanceId,
    instanceStatus: s.InstanceStatus?.Status,
    systemStatus: s.SystemStatus?.Status,
    state: s.InstanceState?.Name,
  }));
};

module.exports = { getAllInstances, getInstanceStatuses };
