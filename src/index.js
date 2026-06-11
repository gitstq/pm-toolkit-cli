#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const pkg = require('../package.json');

// Import commands
const discoverCmd = require('./commands/discover');
const strategyCmd = require('./commands/strategy');
const executionCmd = require('./commands/execution');
const researchCmd = require('./commands/research');
const metricsCmd = require('./commands/metrics');
const initCmd = require('./commands/init');
const listCmd = require('./commands/list');

const args = process.argv.slice(2);
const isVersion = args.includes('-v') || args.includes('--version');
const isHelp = args.includes('-h') || args.includes('--help') || args.length === 0;

if (!isVersion) {
  console.log(chalk.cyan.bold(`
╔══════════════════════════════════════════════════════════╗
║                                                          ║
║   🚀 PM Toolkit CLI v${pkg.version}                              ║
║   Product Management workflows at your fingertips       ║
║                                                          ║
╚══════════════════════════════════════════════════════════╝
`));
}

program
  .name('pm-toolkit')
  .description('A lightweight CLI toolkit for Product Managers')
  .version(pkg.version, '-v, --version', 'Display version number')
  .helpOption('-h, --help', 'Display help for command')
  .addHelpCommand('help [command]', 'Display help for command')
  .on('--help', () => {
    console.log('');
    console.log(chalk.yellow('Examples:'));
    console.log('  $ pmt discover              Start product discovery workflow');
    console.log('  $ pmt strategy              Create product strategy canvas');
    console.log('  $ pmt execution write-prd   Write a Product Requirements Document');
    console.log('  $ pmt research persona      Build user persona');
    console.log('  $ pmt metrics north-star    Define North Star metrics');
    console.log('  $ pmt init                  Initialize PM project in current directory');
    console.log('  $ pmt list                  List all available skills and commands');
    console.log('');
  });

// Register commands
program.addCommand(discoverCmd);
program.addCommand(strategyCmd);
program.addCommand(executionCmd);
program.addCommand(researchCmd);
program.addCommand(metricsCmd);
program.addCommand(initCmd);
program.addCommand(listCmd);

// Global error handling
process.on('uncaughtException', (err) => {
  console.error(chalk.red('\n❌ Error:'), err.message);
  process.exit(1);
});

process.on('unhandledRejection', (err) => {
  console.error(chalk.red('\n❌ Error:'), err.message);
  process.exit(1);
});

program.parse();
