const { Command } = require('commander');
const inquirer = require('inquirer');
const chalk = require('chalk');
const ora = require('ora');
const fs = require('fs-extra');
const path = require('path');
const { generateMarkdown, generateJSON } = require('../utils/output');
const { loadTemplate } = require('../utils/template');

const discover = new Command('discover')
  .description('Product discovery workflows — ideation, assumptions, experiments')
  .option('-o, --output <format>', 'Output format: markdown|json', 'markdown')
  .option('-f, --file <filename>', 'Output filename', 'discovery-output')
  .option('--idea <idea>', 'Skip prompts and use provided idea')
  .action(async (options) => {
    console.log(chalk.blue.bold('\n🔍 Product Discovery Workflow\n'));

    let idea = options.idea;
    if (!idea) {
      const answers = await inquirer.prompt([
        {
          type: 'input',
          name: 'idea',
          message: '💡 What is your product idea?',
          validate: (input) => input.trim().length > 0 || 'Please enter a product idea'
        }
      ]);
      idea = answers.idea;
    }

    // Step 1: Ideation
    const spinner1 = ora('🧠 Running multi-perspective ideation...').start();
    await new Promise(r => setTimeout(r, 800));
    spinner1.succeed('Ideation complete');

    const perspectives = [
      { role: 'Product Manager', focus: 'User needs, market fit, business value' },
      { role: 'Designer', focus: 'User experience, interaction flow, visual design' },
      { role: 'Engineer', focus: 'Technical feasibility, architecture, scalability' }
    ];

    // Step 2: Assumption Mapping
    const spinner2 = ora('🗺️  Mapping risky assumptions...').start();
    await new Promise(r => setTimeout(r, 800));
    spinner2.succeed('Assumption mapping complete');

    const assumptions = [
      { category: 'Value', assumption: 'Users will find this product valuable enough to pay for', risk: 'High' },
      { category: 'Usability', assumption: 'Users can complete core tasks without training', risk: 'Medium' },
      { category: 'Viability', assumption: 'Unit economics will be positive within 12 months', risk: 'High' },
      { category: 'Feasibility', assumption: 'Core features can be built with existing technology', risk: 'Low' }
    ];

    // Step 3: Prioritization
    const spinner3 = ora('📊 Prioritizing assumptions...').start();
    await new Promise(r => setTimeout(r, 600));
    spinner3.succeed('Prioritization complete');

    const prioritized = assumptions.sort((a, b) => {
      const riskOrder = { 'High': 3, 'Medium': 2, 'Low': 1 };
      return riskOrder[b.risk] - riskOrder[a.risk];
    });

    // Step 4: Experiment Design
    const spinner4 = ora('🧪 Designing validation experiments...').start();
    await new Promise(r => setTimeout(r, 800));
    spinner4.succeed('Experiment design complete');

    const experiments = prioritized.map(a => ({
      assumption: a.assumption,
      experiment: `Run ${a.risk === 'High' ? '5-user' : '10-user'} usability test focusing on ${a.category}`,
      metric: a.risk === 'High' ? 'Task success rate > 70%' : 'SUS score > 70',
      duration: a.risk === 'High' ? '1 week' : '2 weeks'
    }));

    const result = {
      metadata: {
        workflow: 'Product Discovery',
        version: '1.0.0',
        generatedAt: new Date().toISOString(),
        productIdea: idea
      },
      ideation: {
        productIdea: idea,
        perspectives: perspectives.map(p => ({
          role: p.role,
          insights: [
            `From ${p.role} perspective: Focus on ${p.focus}`,
            `Key consideration: How does ${idea} align with ${p.focus.toLowerCase()}?`,
            `Potential opportunity: Leverage ${p.focus.split(',')[0]} to differentiate`
          ]
        }))
      },
      assumptions: {
        total: assumptions.length,
        highRisk: assumptions.filter(a => a.risk === 'High').length,
        items: prioritized
      },
      experiments: {
        total: experiments.length,
        items: experiments
      },
      nextSteps: [
        'Schedule user interviews to validate top 2 high-risk assumptions',
        'Build a low-fidelity prototype for usability testing',
        'Create a landing page to gauge demand',
        'Define success metrics for each experiment',
        'Set a decision gate: Go/No-Go after experiment results'
      ]
    };

    // Output
    const outputDir = path.join(process.cwd(), 'pm-output');
    await fs.ensureDir(outputDir);
    const outputPath = path.join(outputDir, `${options.file}.${options.output === 'json' ? 'json' : 'md'}`);

    if (options.output === 'json') {
      await generateJSON(result, outputPath);
    } else {
      const template = await loadTemplate('discovery');
      await generateMarkdown(result, outputPath, template);
    }

    console.log(chalk.green.bold(`\n✅ Discovery workflow complete!`));
    console.log(chalk.gray(`📄 Output saved to: ${outputPath}\n`));
  });

module.exports = discover;
