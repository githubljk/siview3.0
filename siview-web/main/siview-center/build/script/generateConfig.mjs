/**
 * Generate app.config.js for production environment
 * This script runs after vite build to create the external config file
 */

import fs from 'fs-extra'
import path from 'path'
import dotenv from 'dotenv'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..', '..')
const outputDir = path.resolve(rootDir, 'dist')
const configFile = 'app.config.js'

// Get environment variables from .env.production
function getEnvConfig() {
  const envPath = path.resolve(rootDir, '.env.production')
  let envConfig = {}

  try {
    const content = fs.readFileSync(envPath, 'utf-8')
    envConfig = dotenv.parse(content)
  } catch (error) {
    console.warn('Warning: .env.production file not found or cannot be parsed')
  }

  // Filter only VITE_GLOB_* variables
  const globConfig = {}
  Object.keys(envConfig).forEach(key => {
    if (key.startsWith('VITE_GLOB_')) {
      globConfig[key] = envConfig[key]
    }
  })

  return globConfig
}

// Generate config file name based on app short name
function getConfigFileName(config) {
  const shortName = config.VITE_GLOB_APP_SHORT_NAME || '__APP'
  return `__PRODUCTION__${shortName}__CONF__`
    .toUpperCase()
    .replace(/\s/g, '')
}

// Create the config file
function createConfig() {
  const config = getEnvConfig()

  if (!config.VITE_GLOB_APP_SHORT_NAME) {
    console.error('Error: VITE_GLOB_APP_SHORT_NAME is required in .env.production')
    process.exit(1)
  }

  const configName = getConfigFileName(config)
  const windowConf = `window.${configName}`

  // Generate config content
  const configStr = `${windowConf}=${JSON.stringify(config)};
Object.freeze(${windowConf});
Object.defineProperty(window, "${configName}", {
  configurable: false,
  writable: false,
});`.replace(/\s/g, '')

  // Write file
  fs.mkdirpSync(outputDir)
  fs.writeFileSync(path.resolve(outputDir, configFile), configStr)

  console.log(`\x1b[36m✨ [iot-platform]\x1b[0m - configuration file is build successfully:`)
  console.log(`\x1b[90mdist/\x1b[32m${configFile}\x1b[0m\n`)
}

createConfig()