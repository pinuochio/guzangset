const CLOUD_ENV_ID = 'YOUR_CLOUD_ENV_ID';

module.exports = {
  cloudEnvId: CLOUD_ENV_ID,
  isCloudEnabled: CLOUD_ENV_ID && CLOUD_ENV_ID !== 'YOUR_CLOUD_ENV_ID'
};
