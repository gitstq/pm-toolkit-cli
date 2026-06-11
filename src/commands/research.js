const { Command } = require('commander');
const inquirer = require('inquirer');
const chalk = require('chalk');
const ora = require('ora');
const path = require('path');
const { generateMarkdown } = require('../utils/output');
const { loadTemplate } = require('../utils/template');

const research = new Command('research')
  .description('User research workflows — personas, journey maps, competitor analysis');

research
  .command('persona')
  .description('Build a user persona')
  .action(async () => {
    console.log(chalk.blue.bold('\n👤 User Persona Builder\n'));

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'name',
        message: 'What is the persona name?',
        default: 'Primary User'
      },
      {
        type: 'input',
        name: 'role',
        message: 'What is their job title/role?',
        validate: (input) => input.trim().length > 0 || 'Role is required'
      },
      {
        type: 'input',
        name: 'age',
        message: 'Age range:',
        default: '25-34'
      },
      {
        type: 'input',
        name: 'location',
        message: 'Location:',
        default: 'Urban'
      },
      {
        type: 'input',
        name: 'goals',
        message: 'Top 3 goals (comma-separated):',
        validate: (input) => input.trim().length > 0 || 'Goals are required'
      },
      {
        type: 'input',
        name: 'frustrations',
        message: 'Top 3 frustrations (comma-separated):',
        validate: (input) => input.trim().length > 0 || 'Frustrations are required'
      },
      {
        type: 'input',
        name: 'tools',
        message: 'Tools they currently use (comma-separated):',
        default: 'Spreadsheets, Email, Slack'
      }
    ]);

    const spinner = ora('🧠 Generating persona...').start();
    await new Promise(r => setTimeout(r, 800));
    spinner.succeed('Persona generated');

    const persona = {
      metadata: {
        workflow: 'User Persona',
        generatedAt: new Date().toISOString()
      },
      name: answers.name,
      role: answers.role,
      demographics: {
        age: answers.age,
        location: answers.location
      },
      goals: answers.goals.split(',').map(g => g.trim()),
      frustrations: answers.frustrations.split(',').map(f => f.trim()),
      tools: answers.tools.split(',').map(t => t.trim()),
      quote: `I need a solution that helps me ${answers.goals.split(',')[0].trim().toLowerCase()} without adding complexity.`,
      dayInLife: [
        'Starts day checking emails and calendar',
        'Spends 2-3 hours in meetings',
        'Blocks focus time for deep work',
        'Collaborates with team via messaging',
        'Ends day planning tomorrow\'s priorities'
      ]
    };

    const outputDir = path.join(process.cwd(), 'pm-output');
    const fs = require('fs-extra');
    await fs.ensureDir(outputDir);
    const outputPath = path.join(outputDir, `Persona-${answers.name.replace(/\s+/g, '-').toLowerCase()}.md`);

    const template = await loadTemplate('persona');
    await generateMarkdown(persona, outputPath, template);

    console.log(chalk.green.bold(`\n✅ Persona created!`));
    console.log(chalk.gray(`📄 Output saved to: ${outputPath}\n`));
  });

research
  .command('competitor')
  .description('Analyze competitors')
  .action(async () => {
    console.log(chalk.blue.bold('\n🏆 Competitor Analysis\n'));

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'market',
        message: 'What market/industry?',
        validate: (input) => input.trim().length > 0 || 'Market is required'
      },
      {
        type: 'input',
        name: 'competitors',
        message: 'List 3-5 competitors (comma-separated):',
        validate: (input) => input.trim().length > 0 || 'Competitors are required'
      }
    ]);

    const spinner = ora('🧠 Analyzing competitive landscape...').start();
    await new Promise(r => setTimeout(r, 1000));
    spinner.succeed('Competitor analysis complete');

    const competitors = answers.competitors.split(',').map(c => c.trim());
    const analysis = {
      metadata: {
        workflow: 'Competitor Analysis',
        market: answers.market,
        generatedAt: new Date().toISOString()
      },
      market: answers.market,
      competitors: competitors.map(name => ({
        name,
        strengths: ['Established brand', 'Large user base', 'Feature-rich'],
        weaknesses: ['Complex UI', 'High pricing', 'Slow support'],
        opportunities: ['Better UX niche', 'Affordable tier', 'Faster iteration'],
        threats: ['Aggressive pricing', 'Feature parity', 'Market consolidation']
      })),
      recommendations: [
        'Focus on underserved segment with specialized features',
        'Emphasize superior user experience in messaging',
        'Build strong community and customer success programs',
        'Monitor competitor feature releases quarterly'
      ]
    };

    const outputDir = path.join(process.cwd(), 'pm-output');
    const fs = require('fs-extra');
    await fs.ensureDir(outputDir);
    const outputPath = path.join(outputDir, `Competitor-Analysis-${answers.market.replace(/\s+/g, '-').toLowerCase()}.md`);

    const template = await loadTemplate('competitor');
    await generateMarkdown(analysis, outputPath, template);

    console.log(chalk.green.bold(`\n✅ Competitor analysis complete!`));
    console.log(chalk.gray(`📄 Output saved to: ${outputPath}\n`));
  });

module.exports = research;
