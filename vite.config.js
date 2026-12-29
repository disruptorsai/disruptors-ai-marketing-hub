import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc' // Using SWC for faster builds (2025 best practice)
import path from 'path'
import { seoAuditApiPlugin } from './scripts/vite-seo-audit-plugin.mjs'

/**
 * Vite plugin to inject build timestamp into index.html
 * This enables automatic cache-busting when new deployments go live
 */
function injectBuildVersion() {
  return {
    name: 'inject-build-version',
    transformIndexHtml(html) {
      const buildVersion = new Date().toISOString();
      return html.replace('BUILD_TIMESTAMP_PLACEHOLDER', buildVersion);
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), injectBuildVersion(), seoAuditApiPlugin()],
  server: {
    allowedHosts: true,
    fs: {
      strict: false
    }
  },
  // Increase SSR transform timeout
  ssr: {
    noExternal: []
  },
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
    extensions: ['.mjs', '.js', '.jsx', '.ts', '.tsx', '.json']
  },
  define: {
    global: 'globalThis',
    'process.env': {}
  },
  optimizeDeps: {
    exclude: ['cloudinary'],
    include: ['@google/generative-ai', 'openai', 'replicate'],
    esbuildOptions: {
      loader: {
        '.js': 'jsx',
      },
      define: {
        global: 'globalThis',
        'process.env': '{}'
      },
    },
  },
  // Increase worker threads for faster parallel processing
  worker: {
    format: 'es',
  },
  // Increase build timeout for large projects
  esbuild: {
    logLevel: 'info',
    logLimit: 0,
    drop: ['console', 'debugger'],
  },
  build: {
    // Performance: Set chunk size warning limit to 1MB (increased for large projects)
    chunkSizeWarningLimit: 1000,
    // Ensure proper cache busting with hash-based filenames
    assetsInlineLimit: 4096, // 4kb - inline small assets as base64
    // Split route CSS (Quill, Leaflet) out of the global stylesheet so public
    // pages do not download editor and map rules they never use.
    cssCodeSplit: true,
    // Source maps are NOT emitted in production. They were 18.23MB across 136 files
    // (73% of /assets), publicly downloadable, and linked via //# sourceMappingURL -
    // which vulnerability scanners actively crawl for. Bandwidth fix, 2026-08-21.
    // For local bundle analysis, temporarily flip this to true and run `npm run build`.
    sourcemap: false,
    // Build optimizations for complex projects
    minify: 'esbuild', // Use esbuild for faster minification
    target: 'es2020', // Modern browsers only (reduces transformation overhead)
    reportCompressedSize: false, // Skip compressed size reporting (saves time)
    emptyOutDir: true, // Clean dist folder before build

    // CRITICAL FIX: Disable modulePreload
    // modulePreload causes vendor chunks to load in PARALLEL with main bundle
    // This means vendor-ui (Radix components) executes BEFORE React is available
    // Disabling forces SEQUENTIAL loading: main bundle first, then vendor chunks
    modulePreload: false,

    rollupOptions: {
      external: () => {
        // Don't externalize these in the browser build
        return false;
      },
      output: {
        // Ensure hash-based filenames for cache busting
        entryFileNames: 'assets/[name]-[hash].js',
        chunkFileNames: 'assets/[name]-[hash].js',
        assetFileNames: 'assets/[name]-[hash].[ext]',

        // Keep React in one vendor chunk so dependents never execute first.
        // Other large libraries are split so public pages download less unused JS.
        manualChunks(id) {
          if (!id.includes('node_modules')) return undefined;
          if (
            id.includes('node_modules/react/') ||
            id.includes('node_modules/react-dom/') ||
            id.includes('node_modules/scheduler/')
          ) {
            return 'vendor-react';
          }
          if (id.includes('node_modules/react-router')) return 'vendor-router';
          if (id.includes('node_modules/framer-motion')) return 'vendor-motion';
          if (id.includes('node_modules/gsap')) return 'vendor-gsap';
          if (id.includes('node_modules/@supabase')) return 'vendor-supabase';
          if (id.includes('node_modules/lucide-react')) return 'vendor-icons';
          if (id.includes('node_modules/@radix-ui')) return 'vendor-radix';
          return undefined;
        },
      }
    }
  }
})
