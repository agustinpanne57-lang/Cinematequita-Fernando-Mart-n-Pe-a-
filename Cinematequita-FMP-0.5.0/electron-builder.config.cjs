const repository = (process.env.GITHUB_REPOSITORY || '').split('/');
const owner = repository[0] || 'CAMBIAR_USUARIO_GITHUB';
const repo = repository[1] || 'CAMBIAR_REPOSITORIO_GITHUB';

module.exports = {
  appId: 'org.cinematequita.fernandomartinpena',
  productName: 'Cinematequita Fernando Martín Peña',
  directories: {
    output: 'dist'
  },
  files: [
    'src/**/*',
    'package.json'
  ],
  artifactName: 'Cinematequita-Setup-${version}.${ext}',
  win: {
    target: [
      {
        target: 'nsis',
        arch: ['x64']
      }
    ],
    publish: [
      {
        provider: 'github',
        owner,
        repo,
        releaseType: 'release'
      }
    ]
  },
  nsis: {
    oneClick: false,
    perMachine: false,
    allowToChangeInstallationDirectory: true,
    createDesktopShortcut: true,
    createStartMenuShortcut: true,
    shortcutName: 'Cinematequita Fernando Martín Peña',
    deleteAppDataOnUninstall: false,
    runAfterFinish: true
  }
};
