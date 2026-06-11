const { Command } = require('commander');
const inquirer = require('inquirer');
const chalk = require('chalk');
const ora = require('ora');
const path = require('path');
const { generateMarkdown } = require('../utils/output');
const { loadTemplate } = require('../utils/template');

const metrics = new Command('metrics')
  .description('Product metrics workflows — North Star, dashboards, analytics');

metrics
  .command('north-star')
  .description('Define North Star metric')
  .action(async () => {
    console.log(chalk.blue.bold('\n⭐ North Star Metric Definition\n'));

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'product',
        message: 'What is your product name?',
        validate: (input) => input.trim().length > 0 || 'Product name is required'
      },
      {
        type: 'input',
        name: 'coreValue',
        message: 'What is the core value users get from your product?',
        validate: (input) => input.trim().length > 0 || 'Core value is required'
      },
      {
        type: 'list',
        name: 'metricType',
        message: 'What type of North Star metric?',
        choices: [
          { name: 'Engagement (e.g., Daily Active Users)', value: 'engagement' },
          { name: 'Growth (e.g., New signups per week)', value: 'growth' },
          { name: 'Retention (e.g., 7-day retention rate)', value: 'retention' },
          { name: 'Revenue (e.g., Monthly Recurring Revenue)', value: 'revenue' },
          { name: 'Efficiency (e.g., Tasks completed per user)', value: 'efficiency' }
        ]
      }
    ]);

    const spinner = ora('🧠 Defining North Star framework...').start();
    await new Promise(r => setTimeout(r, 1000));
    spinner.succeed('North Star framework defined');

    const metricMap = {
      engagement: { metric: 'Weekly Active Users (WAU)', target: '60% of registered users weekly' },
      growth: { metric: 'Week-over-Week User Growth', target: '5% WoW growth' },
      retention: { metric: '30-Day Retention Rate', target: '> 40% after 30 days' },
      revenue: { metric: 'Monthly Recurring Revenue (MRR)', target: '15% MoM growth' },
      efficiency: { metric: 'Core Actions per User per Week', target: '> 5 core actions' }
    };

    const selected = metricMap[answers.metricType];

    const result = {
      metadata: {
        workflow: 'North Star Metric',
        generatedAt: new Date().toISOString()
      },
      product: answers.product,
      coreValue: answers.coreValue,
      northStar: {
        metric: selected.metric,
        definition: `The number of users who receive core value from ${answers.product} within a given time period`,
        target: selected.target,
        rationale: `This metric directly reflects how well ${answers.product} delivers its core value: ${answers.coreValue}`
      },
      inputMetrics: [
        { metric: 'Activation Rate', definition: '% of new users who complete key onboarding step', target: '> 50%' },
        { metric: 'Feature Adoption', definition: '% of users who use core features', target: '> 40%' },
        { metric: 'User Satisfaction', definition: 'Net Promoter Score (NPS)', target: '> 30' },
        { metric: 'Performance', definition: 'App load time', target: '< 2 seconds' }
      ],
      guardrailMetrics: [
        { metric: 'Churn Rate', threshold: '< 5% monthly' },
        { metric: 'Support Tickets', threshold: '< 2% of active users monthly' },
        { metric: 'Revenue per User', threshold: 'Stable or growing' }
      ],
      reviewCadence: 'Weekly team review, monthly leadership review'
    };

    const outputDir = path.join(process.cwd(), 'pm-output');
    const fs = require('fs-extra');
    await fs.ensureDir(outputDir);
    const outputPath = path.join(outputDir, `NorthStar-${answers.product.replace(/\s+/g, '-').toLowerCase()}.md`);

    const template = await loadTemplate('northstar');
    await generateMarkdown(result, outputPath, template);

    console.log(chalk.green.bold(`\n✅ North Star metric defined!`));
    console.log(chalk.gray(`📄 Output saved to: ${outputPath}\n`));
  });

module.exports = metrics;
