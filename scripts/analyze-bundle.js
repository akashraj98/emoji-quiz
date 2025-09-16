#!/usr/bin/env node

/**
 * Bundle Analysis Script
 * 
 * This script analyzes the app bundle size and provides optimization recommendations
 * for the React Native Expo app.
 */

const fs = require('fs');
const path = require('path');

// Configuration for bundle analysis
const BUNDLE_SIZE_LIMITS = {
  // Target bundle sizes in KB
  TOTAL_JS: 2000, // 2MB total JS bundle
  VENDOR_JS: 1500, // 1.5MB for vendor libraries
  APP_JS: 500, // 500KB for app code
  ASSETS: 5000, // 5MB for assets (images, fonts, etc.)
};

const PERFORMANCE_METRICS = {
  // Target performance metrics
  STARTUP_TIME: 3000, // 3 seconds max startup time
  MEMORY_USAGE: 100, // 100MB max memory usage
  FPS_TARGET: 60, // 60 FPS target
};

/**
 * Analyze package.json dependencies for bundle impact
 */
function analyzeDependencies() {
  console.log('📦 Analyzing Dependencies...\n');
  
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  const dependencies = packageJson.dependencies || {};
  const devDependencies = packageJson.devDependencies || {};
  
  // Large libraries that might impact bundle size
  const heavyLibraries = [
    'react-native-reanimated',
    '@react-navigation/native',
    'expo-image',
    'react-native-gesture-handler',
  ];
  
  const optimizationSuggestions = [];
  
  console.log('Production Dependencies:');
  Object.keys(dependencies).forEach(dep => {
    const isHeavy = heavyLibraries.includes(dep);
    console.log(`  ${isHeavy ? '⚠️ ' : '✅ '} ${dep}: ${dependencies[dep]}`);
    
    if (isHeavy) {
      optimizationSuggestions.push(`Consider lazy loading or code splitting for ${dep}`);
    }
  });
  
  console.log('\nDev Dependencies Count:', Object.keys(devDependencies).length);
  
  return {
    productionDeps: Object.keys(dependencies).length,
    devDeps: Object.keys(devDependencies).length,
    suggestions: optimizationSuggestions,
  };
}

/**
 * Analyze source code structure for optimization opportunities
 */
function analyzeSourceCode() {
  console.log('\n🔍 Analyzing Source Code Structure...\n');
  
  const sourceStats = {
    totalFiles: 0,
    totalLines: 0,
    componentFiles: 0,
    hookFiles: 0,
    utilFiles: 0,
    testFiles: 0,
  };
  
  const suggestions = [];
  
  // Analyze different directories
  const directories = ['app', 'components', 'hooks', 'utils', 'data', '__tests__'];
  
  directories.forEach(dir => {
    if (fs.existsSync(dir)) {
      const files = getFilesRecursively(dir);
      sourceStats.totalFiles += files.length;
      
      files.forEach(file => {
        if (file.endsWith('.test.tsx') || file.endsWith('.test.ts')) {
          sourceStats.testFiles++;
        } else if (file.includes('components/')) {
          sourceStats.componentFiles++;
        } else if (file.includes('hooks/')) {
          sourceStats.hookFiles++;
        } else if (file.includes('utils/')) {
          sourceStats.utilFiles++;
        }
        
        // Count lines in file
        try {
          const content = fs.readFileSync(file, 'utf8');
          sourceStats.totalLines += content.split('\n').length;
        } catch (error) {
          // Skip files that can't be read
        }
      });
    }
  });
  
  console.log('Source Code Statistics:');
  console.log(`  Total Files: ${sourceStats.totalFiles}`);
  console.log(`  Total Lines: ${sourceStats.totalLines}`);
  console.log(`  Components: ${sourceStats.componentFiles}`);
  console.log(`  Hooks: ${sourceStats.hookFiles}`);
  console.log(`  Utils: ${sourceStats.utilFiles}`);
  console.log(`  Tests: ${sourceStats.testFiles}`);
  
  // Generate suggestions based on analysis
  if (sourceStats.totalFiles > 100) {
    suggestions.push('Consider code splitting for large number of files');
  }
  
  if (sourceStats.componentFiles > 20) {
    suggestions.push('Consider lazy loading components that are not immediately needed');
  }
  
  return {
    stats: sourceStats,
    suggestions,
  };
}

/**
 * Analyze asset usage and optimization opportunities
 */
function analyzeAssets() {
  console.log('\n🖼️  Analyzing Assets...\n');
  
  const assetStats = {
    totalAssets: 0,
    totalSize: 0,
    imageFiles: 0,
    fontFiles: 0,
    otherFiles: 0,
  };
  
  const suggestions = [];
  
  if (fs.existsSync('assets')) {
    const assetFiles = getFilesRecursively('assets');
    assetStats.totalAssets = assetFiles.length;
    
    assetFiles.forEach(file => {
      try {
        const stats = fs.statSync(file);
        assetStats.totalSize += stats.size;
        
        const ext = path.extname(file).toLowerCase();
        if (['.png', '.jpg', '.jpeg', '.gif', '.webp'].includes(ext)) {
          assetStats.imageFiles++;
          
          // Check for large images
          if (stats.size > 500 * 1024) { // 500KB
            suggestions.push(`Large image detected: ${file} (${Math.round(stats.size / 1024)}KB)`);
          }
        } else if (['.ttf', '.otf', '.woff', '.woff2'].includes(ext)) {
          assetStats.fontFiles++;
        } else {
          assetStats.otherFiles++;
        }
      } catch (error) {
        // Skip files that can't be analyzed
      }
    });
  }
  
  console.log('Asset Statistics:');
  console.log(`  Total Assets: ${assetStats.totalAssets}`);
  console.log(`  Total Size: ${Math.round(assetStats.totalSize / 1024)}KB`);
  console.log(`  Images: ${assetStats.imageFiles}`);
  console.log(`  Fonts: ${assetStats.fontFiles}`);
  console.log(`  Other: ${assetStats.otherFiles}`);
  
  // Check against limits
  if (assetStats.totalSize > BUNDLE_SIZE_LIMITS.ASSETS * 1024) {
    suggestions.push(`Asset size (${Math.round(assetStats.totalSize / 1024)}KB) exceeds recommended limit (${BUNDLE_SIZE_LIMITS.ASSETS}KB)`);
  }
  
  return {
    stats: assetStats,
    suggestions,
  };
}

/**
 * Generate performance optimization recommendations
 */
function generateOptimizationReport(depAnalysis, codeAnalysis, assetAnalysis) {
  console.log('\n📊 Performance Optimization Report\n');
  console.log('='.repeat(50));
  
  const allSuggestions = [
    ...depAnalysis.suggestions,
    ...codeAnalysis.suggestions,
    ...assetAnalysis.suggestions,
  ];
  
  // General React Native performance recommendations
  const generalRecommendations = [
    '🚀 Enable Hermes JavaScript engine for better performance',
    '📱 Use FlatList for large lists instead of ScrollView',
    '🎨 Optimize images using WebP format where possible',
    '⚡ Implement lazy loading for screens not immediately needed',
    '🔄 Use React.memo() for components that don\'t need frequent re-renders',
    '📦 Enable bundle splitting in production builds',
    '🎯 Use useCallback and useMemo hooks to prevent unnecessary re-renders',
    '📊 Monitor memory usage and implement proper cleanup in useEffect',
  ];
  
  console.log('\n🎯 Specific Optimization Suggestions:');
  if (allSuggestions.length > 0) {
    allSuggestions.forEach((suggestion, index) => {
      console.log(`  ${index + 1}. ${suggestion}`);
    });
  } else {
    console.log('  ✅ No specific issues detected!');
  }
  
  console.log('\n💡 General Performance Best Practices:');
  generalRecommendations.forEach((rec, index) => {
    console.log(`  ${index + 1}. ${rec}`);
  });
  
  // Performance checklist
  console.log('\n✅ Performance Checklist:');
  const checklist = [
    'Bundle size is under recommended limits',
    'Images are optimized and compressed',
    'Unnecessary dependencies are removed',
    'Code splitting is implemented where appropriate',
    'Memory leaks are prevented with proper cleanup',
    'Animations use native driver where possible',
    'Lists use FlatList for performance',
    'Components are memoized appropriately',
  ];
  
  checklist.forEach(item => {
    console.log(`  ☐ ${item}`);
  });
  
  console.log('\n' + '='.repeat(50));
  console.log('📈 Run this script regularly to monitor performance metrics');
}

/**
 * Utility function to get all files recursively
 */
function getFilesRecursively(dir) {
  const files = [];
  
  function traverse(currentDir) {
    try {
      const items = fs.readdirSync(currentDir);
      
      items.forEach(item => {
        const fullPath = path.join(currentDir, item);
        const stat = fs.statSync(fullPath);
        
        if (stat.isDirectory()) {
          // Skip node_modules and other build directories
          if (!['node_modules', '.git', '.expo', 'dist', 'build'].includes(item)) {
            traverse(fullPath);
          }
        } else {
          files.push(fullPath);
        }
      });
    } catch (error) {
      // Skip directories that can't be read
    }
  }
  
  traverse(dir);
  return files;
}

/**
 * Main execution
 */
function main() {
  console.log('🔍 React Native Bundle Analysis\n');
  console.log('Analyzing emoji-quiz app performance...\n');
  
  try {
    const depAnalysis = analyzeDependencies();
    const codeAnalysis = analyzeSourceCode();
    const assetAnalysis = analyzeAssets();
    
    generateOptimizationReport(depAnalysis, codeAnalysis, assetAnalysis);
    
    console.log('\n✅ Analysis complete!');
    
  } catch (error) {
    console.error('❌ Error during analysis:', error.message);
    process.exit(1);
  }
}

// Run the analysis
if (require.main === module) {
  main();
}

module.exports = {
  analyzeDependencies,
  analyzeSourceCode,
  analyzeAssets,
  generateOptimizationReport,
};