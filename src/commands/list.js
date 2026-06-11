const { Command } = require('commander');
const chalk = require('chalk');

const list = new Command('list')
  .description('List all available skills and commands')
  .action(() => {
    console.log(chalk.blue.bold('\n📚 PM Toolkit CLI — Available Workflows\n'));

    const workflows = [
      {
        category: '🔍 Discovery',
        command: 'pmt discover',
        description: 'Full product discovery: ideation → assumptions → experiments',
        skills: ['brainstorm-ideas', 'identify-assumptions', 'prioritize-assumptions', 'design-experiments']
      },
      {
        category: '🎯 Strategy',
        command: 'pmt strategy',
        description: 'Product strategy canvas, business models, SWOT, pricing',
        skills: ['strategy-canvas', 'lean-canvas', 'swot-analysis', 'value-proposition', 'porters-five-forces']
      },
      {
        category: '📝 Execution',
        command: 'pmt execution <subcommand>',
        description: 'PRDs, OKRs, roadmaps, sprints, retrospectives',
        subcommands: [
          { cmd: 'write-prd', desc: 'Write a Product Requirements Document' },
          { cmd: 'plan-okrs', desc: 'Plan Objectives and Key Results' }
        ],
        skills: ['create-prd', 'brainstorm-okrs', 'outcome-roadmap', 'sprint-plan', 'retro', 'release-notes']
      },
      {
        category: '👥 Research',
        command: 'pmt research <subcommand>',
        description: 'User personas, journey maps, competitor analysis',
        subcommands: [
          { cmd: 'persona', desc: 'Build a user persona' },
          { cmd: 'competitor', desc: 'Analyze competitors' }
        ],
        skills: ['user-personas', 'customer-journey-map', 'competitor-analysis', 'market-sizing']
      },
      {
        category: '📊 Metrics',
        command: 'pmt metrics <subcommand>',
        description: 'North Star metrics, dashboards, analytics frameworks',
        subcommands: [
          { cmd: 'north-star', desc: 'Define North Star metric' }
        ],
        skills: ['north-star-metric', 'metrics-dashboard', 'input-metrics', 'guardrail-metrics']
      },
      {
        category: '🚀 Project',
        command: 'pmt init',
        description: 'Initialize a PM project with directory structure and config',
        skills: ['project-setup', 'template-management']
      }
    ];

    workflows.forEach(wf => {
      console.log(chalk.cyan.bold(`${wf.category}`));
      console.log(chalk.white(`  Command: ${chalk.yellow(wf.command)}`));
      console.log(chalk.gray(`  ${wf.description}`));

      if (wf.subcommands) {
        console.log(chalk.gray('  Subcommands:'));
        wf.subcommands.forEach(sc => {
          console.log(chalk.gray(`    • ${sc.cmd} — ${sc.desc}`));
        });
      }

      console.log(chalk.gray(`  Skills: ${wf.skills.join(', ')}`));
      console.log('');
    });

    console.log(chalk.blue.bold('💡 Quick Start Examples:\n'));
    console.log(chalk.white('  pmt discover --idea "AI meeting summarizer"'));
    console.log(chalk.white('  pmt strategy'));
    console.log(chalk.white('  pmt execution write-prd --feature "Dark mode"'));
    console.log(chalk.white('  pmt research persona'));
    console.log(chalk.white('  pmt metrics north-star'));
    console.log(chalk.white('  pmt init\n'));
  });

module.exports = list;
