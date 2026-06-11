const { Command } = require('commander');
const inquirer = require('inquirer');
const chalk = require('chalk');
const ora = require('ora');
const path = require('path');
const { generateMarkdown } = require('../utils/output');
const { loadTemplate } = require('../utils/template');

const strategy = new Command('strategy')
  .description('Product strategy workflows — vision, business model, pricing, competitive analysis')
  .option('-o, --output <format>', 'Output format: markdown|json', 'markdown')
  .option('-f, --file <filename>', 'Output filename', 'strategy-output')
  .action(async (options) => {
    console.log(chalk.blue.bold('\n🎯 Product Strategy Workflow\n'));

    const answers = await inquirer.prompt([
      {
        type: 'input',
        name: 'productName',
        message: '📦 What is your product name?',
        validate: (input) => input.trim().length > 0 || 'Product name is required'
      },
      {
        type: 'input',
        name: 'targetAudience',
        message: '👥 Who is your target audience?',
        validate: (input) => input.trim().length > 0 || 'Target audience is required'
      },
      {
        type: 'list',
        name: 'analysisType',
        message: '📊 Which strategy analysis do you want to run?',
        choices: [
          { name: 'Full Product Strategy Canvas (9 sections)', value: 'full' },
          { name: 'Lean Canvas (Business Model)', value: 'lean-canvas' },
          { name: 'SWOT Analysis', value: 'swot' },
          { name: 'Value Proposition Design', value: 'value-prop' },
          { name: 'Competitive Analysis (Porter\'s Five Forces)', value: 'porters' }
        ]
      }
    ]);

    const spinner = ora('🧠 Generating strategy framework...').start();
    await new Promise(r => setTimeout(r, 1000));
    spinner.succeed('Strategy framework generated');

    let result = {
      metadata: {
        workflow: 'Product Strategy',
        version: '1.0.0',
        generatedAt: new Date().toISOString(),
        ...answers
      }
    };

    switch (answers.analysisType) {
      case 'full':
        result.canvas = generateStrategyCanvas(answers);
        break;
      case 'lean-canvas':
        result.canvas = generateLeanCanvas(answers);
        break;
      case 'swot':
        result.analysis = generateSWOT(answers);
        break;
      case 'value-prop':
        result.valueProposition = generateValueProposition(answers);
        break;
      case 'porters':
        result.competitiveAnalysis = generatePortersFiveForces(answers);
        break;
    }

    const outputDir = path.join(process.cwd(), 'pm-output');
    const fs = require('fs-extra');
    await fs.ensureDir(outputDir);
    const outputPath = path.join(outputDir, `${options.file}.${options.output === 'json' ? 'json' : 'md'}`);

    if (options.output === 'markdown') {
      const template = await loadTemplate('strategy');
      await generateMarkdown(result, outputPath, template);
    }

    console.log(chalk.green.bold(`\n✅ Strategy workflow complete!`));
    console.log(chalk.gray(`📄 Output saved to: ${outputPath}\n`));
  });

function generateStrategyCanvas({ productName, targetAudience }) {
  return {
    sections: [
      { section: '1. Vision', content: `Become the most trusted ${productName.toLowerCase()} solution for ${targetAudience}.` },
      { section: '2. Target Audience', content: `${targetAudience} who struggle with existing solutions.` },
      { section: '3. Problem Statement', content: `Current tools for ${targetAudience} are fragmented, expensive, or difficult to use.` },
      { section: '4. Solution', content: `${productName} provides an all-in-one platform designed specifically for ${targetAudience}.` },
      { section: '5. Unique Value Proposition', content: `The only solution that combines ease of use, affordability, and powerful features for ${targetAudience}.` },
      { section: '6. Business Model', content: 'Freemium SaaS with tiered pricing based on team size and feature access.' },
      { section: '7. Go-to-Market', content: `Content marketing, community building, and partnerships with ${targetAudience} influencers.` },
      { section: '8. Key Metrics', content: 'Monthly Recurring Revenue (MRR), Customer Acquisition Cost (CAC), Lifetime Value (LTV), Net Promoter Score (NPS).' },
      { section: '9. Competitive Advantage', content: 'Deep focus on user experience, rapid iteration based on customer feedback, strong community engagement.' }
    ]
  };
}

function generateLeanCanvas({ productName, targetAudience }) {
  return {
    sections: [
      { section: 'Problem', content: `Top 3 problems faced by ${targetAudience}` },
      { section: 'Solution', content: `${productName} key features solving these problems` },
      { section: 'Unique Value Proposition', content: `Single, clear, compelling message for ${targetAudience}` },
      { section: 'Unfair Advantage', content: 'Something that cannot be easily copied or bought' },
      { section: 'Customer Segments', content: `${targetAudience}` },
      { section: 'Key Metrics', content: 'Activation rate, retention rate, referral rate, revenue' },
      { section: 'Channels', content: 'Direct sales, content marketing, partnerships, app stores' },
      { section: 'Cost Structure', content: 'Development, marketing, infrastructure, support' },
      { section: 'Revenue Streams', content: 'Subscription, usage-based, enterprise licensing' }
    ]
  };
}

function generateSWOT({ productName }) {
  return {
    strengths: [
      'Focused niche targeting',
      'Agile development process',
      'Strong technical team'
    ],
    weaknesses: [
      'Limited brand recognition',
      'Smaller resource pool vs. competitors',
      'New market entrant'
    ],
    opportunities: [
      'Growing demand in target market',
      'Partnership opportunities',
      'Feature gaps in competitor products'
    ],
    threats: [
      'Established competitors with deep pockets',
      'Rapid technology changes',
      'Economic downturn affecting spending'
    ]
  };
}

function generateValueProposition({ productName, targetAudience }) {
  return {
    who: `${targetAudience}`,
    why: 'Need to streamline their workflow and reduce manual effort',
    whatBefore: 'Using multiple disconnected tools with high switching costs',
    how: `${productName} integrates all essential functions in one intuitive platform`,
    whatAfter: 'Saved time, reduced errors, improved collaboration, and better outcomes',
    alternatives: 'Spreadsheets, generic project management tools, manual processes'
  };
}

function generatePortersFiveForces({ productName }) {
  return {
    forces: [
      { force: 'Competitive Rivalry', level: 'High', analysis: `Multiple players in ${productName} space, frequent feature releases` },
      { force: 'Supplier Power', level: 'Low', analysis: 'Cloud infrastructure commoditized, many API providers' },
      { force: 'Buyer Power', level: 'Medium', analysis: 'Low switching costs, but sticky workflows reduce churn' },
      { force: 'Threat of Substitution', level: 'Medium', analysis: 'Free alternatives exist, but lack integration depth' },
      { force: 'Threat of New Entry', level: 'High', analysis: 'Low barriers to entry, venture funding available' }
    ]
  };
}

module.exports = strategy;
