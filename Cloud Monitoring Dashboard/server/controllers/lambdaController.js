const { getAllFunctions, getLambdaInvocations, getLambdaErrors, getLambdaDuration } = require("../services/lambdaService");

const getFunctions = async (req, res, next) => {
  try {
    const data = await getAllFunctions();
    res.json({ success: true, data, count: data.length });
  } catch (err) {
    next(err);
  }
};

const getFunctionMetrics = async (req, res, next) => {
  try {
    const { name } = req.params;
    const [invocations, errors, duration] = await Promise.all([
      getLambdaInvocations(name),
      getLambdaErrors(name),
      getLambdaDuration(name),
    ]);
    res.json({ success: true, data: { invocations, errors, duration } });
  } catch (err) {
    next(err);
  }
};

module.exports = { getFunctions, getFunctionMetrics };
