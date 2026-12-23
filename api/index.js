let appPromise = null;

async function getApp() {
  if (!appPromise) {
    appPromise = (async () => {
      const [{ connectDatabase }, { createApp }] = await Promise.all([
        import('../server/src/config/db.js'),
        import('../server/src/app.js'),
      ]);
      await connectDatabase();
      return createApp();
    })();
  }
  return appPromise;
}

module.exports = async function handler(req, res) {
  const app = await getApp();
  return app(req, res);
};
