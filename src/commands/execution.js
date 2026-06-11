const { Command } = require('commander');
const inquirer = require('inquirer');
const chalk = require('chalk');
const ora = require('ora');
const path = require('path');
const { generateMarkdown } = require('../utils/output');
const { loadTemplate } = require('../utils/template');

const execution = new Command('execution')
  .description('Product execution workflows — PRDs, OKRs, roadmaps, sprints')
  .option('-o, --output <format>', 'Output format: markdown|json', 'markdown')
  .option('-f, --file <filename>', 'Output filename', 'execution-output');

// Subcommands
execution
  .command('write-prd')
  .description('Write a Product Requirements Document')
  .option('--feature <feature>', 'Feature name')
  .action(async (options) => {
    console.log(chalk.blue.bold('\n📝 PRD Writer\n'));

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'feature',
        message: '✨ What feature are you building?',
        when: !options.feature,
        validate: (input) => input.trim().length > 0 || 'Feature name is required'
      },
      {
        type: 'input',
        name: 'problem',
        message: '❓ What problem does this solve?',
        validate: (input) => input.trim().length > 0 || 'Problem statement is required'
      },
      {
        type: 'input',
        name: 'objective',
        message: '🎯 What is the business objective?',
        validate: (input) => input.trim().length > 0 || 'Objective is required'
      },
      {
        type: 'checkbox',
        name: 'sections',
        message: '📋 Which sections to include?',
        choices: [
          { name: 'Overview & Context', value: 'overview', checked: true },
          { name: 'Goals & Success Metrics', value: 'goals', checked: true },
          { name: 'User Stories', value: 'stories', checked: true },
          { name: 'Functional Requirements', value: 'functional', checked: true },
          { name: 'Non-Functional Requirements', value: 'nonfunctional', checked: true },
          { name: 'UI/UX Mockups', value: 'ui', checked: false },
          { name: 'Open Questions', value: 'questions', checked: true },
          { name: 'Timeline & Milestones', value: 'timeline', checked: true }
        ]
      }
    ]);

    const feature = options.feature || answers.feature;
    const spinner = ora('🧠 Generating PRD...').start();
    await new Promise(r => setTimeout(r, 1200));
    spinner.succeed('PRD generated');

    const prd = {
      metadata: {
        workflow: 'PRD Writing',
        version: '1.0.0',
        generatedAt: new Date().toISOString(),
        feature,
        author: 'PM Toolkit CLI'
      },
      overview: {
        feature,
        problem: answers.problem,
        objective: answers.objective,
        status: 'Draft',
        lastUpdated: new Date().toISOString().split('T')[0]
      },
      goals: {
        primary: `Launch ${feature} to improve user engagement by 20%`,
        secondary: [
          'Reduce support tickets related to this workflow by 30%',
          'Increase feature adoption to 40% of active users within 3 months'
        ],
        metrics: [
          'Feature adoption rate',
          'Task completion rate',
          'User satisfaction score (CSAT)',
          'Support ticket volume'
        ]
      },
      userStories: [
        { role: 'User', want: `to use ${feature}`, soThat: `I can accomplish my goals more efficiently` },
        { role: 'Admin', want: `to configure ${feature}`, soThat: `I can customize it for my team\'s needs` },
        { role: 'Manager', want: `to track ${feature} usage`, soThat: `I can measure its impact on productivity` }
      ],
      functionalRequirements: [
        { id: 'FR-001', requirement: `User can access ${feature} from the main navigation`, priority: 'Must Have' },
        { id: 'FR-002', requirement: `User can configure basic settings for ${feature}`, priority: 'Must Have' },
        { id: 'FR-003', requirement: `System validates user input before processing`, priority: 'Must Have' },
        { id: 'FR-004', requirement: `User receives confirmation after completing action`, priority: 'Should Have' },
        { id: 'FR-005', requirement: `Admin can view usage analytics for ${feature}`, priority: 'Should Have' }
      ],
      nonFunctionalRequirements: [
        { id: 'NFR-001', requirement: 'Page load time < 2 seconds', category: 'Performance' },
        { id: 'NFR-002', requirement: '99.9% uptime during business hours', category: 'Reliability' },
        { id: 'NFR-003', requirement: 'WCAG 2.1 AA compliance', category: 'Accessibility' },
        { id: 'NFR-004', requirement: 'All data encrypted in transit and at rest', category: 'Security' }
      ],
      openQuestions: [
        'Should we support mobile browsers in V1?',
        'What is the rollback plan if critical issues are found?',
        'Do we need to migrate existing user data?'
      ],
      timeline: {
        discovery: 'Week 1-2',
        design: 'Week 3-4',
        development: 'Week 5-8',
        testing: 'Week 9-10',
        launch: 'Week 11'
      }
    };

    const outputDir = path.join(process.cwd(), 'pm-output');
    const fs = require('fs-extra');
    await fs.ensureDir(outputDir);
    const outputPath = path.join(outputDir, `PRD-${feature.replace(/\s+/g, '-').toLowerCase()}.md`);

    const template = await loadTemplate('prd');
    await generateMarkdown(prd, outputPath, template);

    console.log(chalk.green.bold(`\n✅ PRD written successfully!`));
    console.log(chalk.gray(`📄 Output saved to: ${outputPath}\n`));
  });

execution
  .command('plan-okrs')
  .description('Plan Objectives and Key Results')
  .action(async () => {
    console.log(chalk.blue.bold('\n🎯 OKR Planner\n'));

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'quarter',
        message: '📅 Which quarter? (e.g., Q3 2026)',
        validate: (input) => input.trim().length > 0 || 'Quarter is required'
      },
      {
        type: 'input',
        name: 'companyObjective',
        message: '🏢 What is the company-level objective?',
        validate: (input) => input.trim().length > 0 || 'Company objective is required'
      },
      {
        type: 'number',
        name: 'objectiveCount',
        message: 'How many team objectives?',
        default: 3,
        validate: (input) => input > 0 || 'At least 1 objective'
      }
    ]);

    const objectives = [];
    for (let i = 0; i < answers.objectiveCount; i++) {
      const obj = await inquirer.prompt([
        {
          type: 'input',
          name: 'objective',
          message: `🎯 Team Objective ${i + 1}:`,
          validate: (input) => input.trim().length > 0 || 'Objective is required'
        },
        {
          type: 'input',
          name: 'kr1',
          message: '  Key Result 1 (measurable):',
          validate: (input) => input.trim().length > 0 || 'Key result is required'
        },
        {
          type: 'input',
          name: 'kr2',
          message: '  Key Result 2 (measurable):',
          validate: (input) => input.trim().length > 0 || 'Key result is required'
        },
        {
          type: 'input',
          name: 'kr3',
          message: '  Key Result 3 (measurable):',
          validate: (input) => input.trim().length > 0 || 'Key result is required'
        }
      ]);
      objectives.push(obj);
    }

    const spinner = ora('🧠 Generating OKR document...').start();
    await new Promise(r => setTimeout(r, 800));
    spinner.succeed('OKR document generated');

    const result = {
      metadata: {
        workflow: 'OKR Planning',
        quarter: answers.quarter,
        generatedAt: new Date().toISOString()
      },
      companyObjective: answers.companyObjective,
      teamObjectives: objectives.map(o => ({
        objective: o.objective,
        keyResults: [o.kr1, o.kr2, o.kr3]
      }))
    };

    const outputDir = path.join(process.cwd(), 'pm-output');
    const fs = require('fs-extra');
    await fs.ensureDir(outputDir);
    const outputPath = path.join(outputDir, `OKRs-${answers.quarter.replace(/\s+/g, '-').toLowerCase()}.md`);

    const template = await loadTemplate('okrs');
    await generateMarkdown(result, outputPath, template);

    console.log(chalk.green.bold(`\n✅ OKR plan created!`));
    console.log(chalk.gray(`📄 Output saved to: ${outputPath}\n`));
  });

module.exports = execution;
