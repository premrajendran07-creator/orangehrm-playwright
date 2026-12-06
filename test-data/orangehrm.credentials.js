function requiredEnvironmentValue(name) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Missing required environment variable: ${name}`);
  }
  return value;
}

const credentials = {
  baseURL: process.env.ORANGEHRM_BASE_URL || 'https://opensource-demo.orangehrmlive.com',
  username: requiredEnvironmentValue('ORANGEHRM_USERNAME'),
  password: requiredEnvironmentValue('ORANGEHRM_PASSWORD'),
};

module.exports = { credentials };
