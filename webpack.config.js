const path = require("node:path")
const TerserPlugin = require("terser-webpack-plugin")
module.exports = {
  entry: {
    index: "./src/index.ts",
    diagram: "./src/diagrams.ts",
    mathavan: "./src/mathavan.ts",
    compare: "./src/compare.ts",
    stronge: "./src/stronge_diagram.ts",
    worker: "./src/worker.ts",
  },
  module: {
    rules: [
      {
        use: {
          loader: "swc-loader",
          options: {
            jsc: {
              parser: {
                syntax: "typescript",
                tsx: false,
              },
            },
            env: {
              targets: {
                ios: "12",
              },
            },
          },
        },
        exclude: /node_modules\/(?!(three|@tailuge\/messaging|jsoncrush))/,
      },
    ],
  },
  resolve: {
    extensions: [".ts", ".js"],
  },
  devServer: {
    static: {
      directory: path.join(__dirname, "dist"),
    },
    allowedHosts: [".gitpod.io"],
    host: "localhost",
    compress: true,
    port: 8080,
    client: {
      progress: true,
    },
  },
  performance: { hints: false },
  mode: "production",
  // TypeScript is handled by swc-loader below. Disabling webpack's built-in
  // TypeScript support also stops it probing `module.stripTypeScriptTypes`,
  // which prints an ExperimentalWarning on Node >= 22.6.
  experiments: { typescript: false },
  optimization: {
    minimize: true,
    minimizer: [
      new TerserPlugin({
        minify: TerserPlugin.swcMinify,
        extractComments: false,
        terserOptions: {
          compress: {
            unused: true,
            dead_code: true,
          },
          mangle: {
            keep_classnames: true,
          },
          safari10: true,
        },
      }),
    ],
    usedExports: true,
    sideEffects: true,
    innerGraph: true,
    splitChunks: {
      cacheGroups: {
        three_core: {
          test: /[\\/]node_modules[\\/]three[\\/]build[\\/]three\.core\.js/,
          name: "three_core",
          chunks: (chunk) => chunk.name !== "worker",
          priority: 30,
        },
        three_module: {
          test: /[\\/]node_modules[\\/]three[\\/]build[\\/]three\.module\.js/,
          name: "three_module",
          chunks: (chunk) => chunk.name !== "worker",
          priority: 30,
        },
        three_examples: {
          test: /[\\/]node_modules[\\/]three[\\/]examples[\\/]jsm[\\/]/,
          name: "three_examples",
          // Initial chunks only: a lazy chunk (e.g. the debug glTF exporter)
          // must keep its own copy or the import stops being lazy.
          chunks: (chunk) => chunk.name !== "worker" && chunk.canBeInitial(),
          priority: 30,
        },
        messaging: {
          test: /[\\/]node_modules[\\/]@tailuge[\\/]messaging[\\/]/,
          name: "messaging",
          chunks: (chunk) => chunk.name !== "worker",
          priority: 20,
        },
      },
    },
    moduleIds: "named",
  },
  stats: {
    errorDetails: true,
  },
  cache: {
    type: "filesystem",
  },
}
