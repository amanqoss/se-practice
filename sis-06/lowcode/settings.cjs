module.exports = {
  uiHost: '127.0.0.1',
  uiPort: 1880,
  httpAdminRoot: process.env.PAPERBENCH_EDIT === '1' ? '/editor' : false,
  functionExternalModules: false,
  flowFilePretty: true
};
