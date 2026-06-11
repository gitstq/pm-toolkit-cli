const { execSync } = require('child_process');
const fs = require('fs-extra');
const path = require('path');

describe('PM Toolkit CLI — Discovery Command', () => {
  const testDir = path.join(__dirname, 'temp-test');
  const cliPath = path.join(__dirname, '..', 'src', 'index.js');

  beforeAll(async () => {
    await fs.ensureDir(testDir);
    process.chdir(testDir);
  });

  afterAll(async () => {
    process.chdir(__dirname);
    await fs.remove(testDir);
  });

  afterEach(async () => {
    const outputDir = path.join(testDir, 'pm-output');
    if (await fs.pathExists(outputDir)) {
      await fs.remove(outputDir);
    }
  });

  test('CLI displays help', () => {
    const output = execSync(`node ${cliPath} --help`, { encoding: 'utf8' });
    expect(output).toContain('PM Toolkit CLI');
    expect(output).toContain('discover');
    expect(output).toContain('strategy');
  });

  test('CLI displays version', () => {
    const output = execSync(`node ${cliPath} --version`, { encoding: 'utf8' });
    expect(output.trim()).toMatch(/^\d+\.\d+\.\d+$/);
  });
});

describe('Utility Functions', () => {
  const { generateMarkdown, generateJSON } = require('../src/utils/output');
  const tempDir = path.join(__dirname, 'temp-utils');

  beforeAll(async () => {
    await fs.ensureDir(tempDir);
  });

  afterAll(async () => {
    await fs.remove(tempDir);
  });

  test('generateMarkdown creates file with correct content', async () => {
    const testData = {
      metadata: { workflow: 'Test', version: '1.0.0', generatedAt: new Date().toISOString() },
      title: 'Test Document',
      items: ['Item 1', 'Item 2']
    };
    const outputPath = path.join(tempDir, 'test-output.md');
    await generateMarkdown(testData, outputPath);

    const content = await fs.readFile(outputPath, 'utf8');
    expect(content).toContain('Test Document');
    expect(content).toContain('Item 1');
    expect(content).toContain('Item 2');
  });

  test('generateJSON creates valid JSON file', async () => {
    const testData = { key: 'value', nested: { a: 1 } };
    const outputPath = path.join(tempDir, 'test-output.json');
    await generateJSON(testData, outputPath);

    const content = await fs.readJson(outputPath);
    expect(content).toEqual(testData);
  });
});

describe('Template Loader', () => {
  const { loadTemplate, builtInTemplates } = require('../src/utils/template');

  test('loads built-in discovery template', async () => {
    const template = await loadTemplate('discovery');
    expect(template).toBeDefined();
    expect(template).toContain('{{metadata.workflow}}');
  });

  test('loads built-in strategy template', async () => {
    const template = await loadTemplate('strategy');
    expect(template).toBeDefined();
    expect(template).toContain('{{metadata.analysisType}}');
  });

  test('returns null for unknown template', async () => {
    const template = await loadTemplate('nonexistent');
    expect(template).toBeNull();
  });

  test('all built-in templates are defined', () => {
    const expectedTemplates = ['discovery', 'strategy', 'prd', 'okrs', 'persona', 'competitor', 'northstar'];
    expectedTemplates.forEach(name => {
      expect(builtInTemplates[name]).toBeDefined();
      expect(builtInTemplates[name].length).toBeGreaterThan(0);
    });
  });
});
