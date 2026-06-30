// vite.config.ts
import { loadEnv } from "file:///Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center/node_modules/vite/dist/node/index.js";
import path from "path";
import os from "os";

// package.json
var package_default = {
  name: "iot-platform",
  version: "1.0.0",
  license: "MIT",
  type: "module",
  scripts: {
    dev: "vite",
    build: "vue-tsc && vite build && node build/script/generateConfig.mjs",
    preview: "vite preview",
    lint: "eslint . --ext .vue,.js,.jsx,.cjs,.mjs,.ts,.tsx,.cts,.mts --fix",
    format: "prettier --write ."
  },
  dependencies: {
    "@micro-zoe/micro-app": "^1.0.0-beta.5",
    "@vicons/antd": "^0.13.0",
    "@vicons/carbon": "^0.12.0",
    "@vicons/fluent": "^0.12.0",
    "@vicons/ionicons4": "^0.12.0",
    "@vicons/ionicons5": "^0.13.0",
    "@vicons/material": "^0.12.0",
    "@vueuse/core": "^14.2.1",
    axios: "^1.6.8",
    "crypto-js": "^4.2.0",
    echarts: "^5.5.0",
    mockjs: "^1.1.0",
    "naive-ui": "^2.38.1",
    pinia: "^2.1.7",
    "pinia-plugin-persistedstate": "^3.2.1",
    qiankun: "^2.10.16",
    qs: "^6.10.3",
    swiper: "8.0.0",
    uuid: "^9.0.0",
    vue: "^3.4.21",
    "vue-awesome-swiper": "^5.0.1",
    "vue-echarts": "^6.6.9",
    "vue-particles": "^1.0.9",
    "vue-router": "^4.0.15",
    "vue-types": "^4.1.1",
    vuedraggable: "^4.1.0"
  },
  devDependencies: {
    "@types/crypto-js": "^4.2.2",
    "@types/mockjs": "^1.0.10",
    "@types/node": "^20.11.30",
    "@typescript-eslint/eslint-plugin": "^7.3.1",
    "@typescript-eslint/parser": "^7.3.1",
    "@vitejs/plugin-vue": "^4.0.0",
    "@vitejs/plugin-vue-jsx": "^1.3.10",
    "@vue/compiler-sfc": "^3.2.33",
    autoprefixer: "^10.4.19",
    dotenv: "^17.4.2",
    eslint: "^8.57.0",
    "eslint-config-prettier": "^8.5.0",
    "eslint-define-config": "1.0.9",
    "eslint-plugin-jest": "^24.7.0",
    "eslint-plugin-prettier": "^3.4.1",
    "eslint-plugin-vue": "^7.20.0",
    "fs-extra": "^11.3.4",
    install: "^0.13.0",
    npm: "^11.13.0",
    postcss: "^8.4.38",
    prettier: "^3.8.3",
    "rollup-plugin-visualizer": "^7.0.1",
    "sass-embedded": "^1.99.0",
    tailwindcss: "^3.4.1",
    typescript: "^5.4.3",
    "unplugin-auto-import": "^21.0.0",
    "unplugin-vue-components": "^32.0.0",
    vite: "^5.2.6",
    "vite-plugin-commonjs": "^0.10.4",
    "vite-plugin-compression": "^0.5.1",
    "vite-plugin-html": "^3.2.2",
    "vite-plugin-mock": "^3.0.2",
    "vite-plugin-style-import": "^2.0.0",
    "vite-plugin-stylelint": "^6.1.0",
    "vite-plugin-vue-setup-extend": "^0.4.0",
    "vitejs-plugin-vue-setup-extend": "^0.0.1",
    "vue-tsc": "^2.0.7"
  }
};

// vite.config.ts
import { format } from "file:///Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center/node_modules/date-fns/index.js";

// build/vite/proxy.ts
var httpsRE = /^https:\/\//;
function createProxy(list = []) {
  const ret = {};
  for (const [prefix, target] of list) {
    const isHttps = httpsRE.test(target);
    ret[prefix] = {
      target,
      changeOrigin: true,
      ws: true,
      rewrite: (path2) => path2.replace(new RegExp(`^${prefix}`), ""),
      // https is require secure=false
      ...isHttps ? { secure: false } : {}
    };
  }
  ret["/sirisk/websocket/livedata"] = {
    target: "ws://139.224.137.31:7090/",
    changeOrigin: true,
    ws: true,
    rewrite: (path2) => {
      return path2.replace(new RegExp(`/sirisk/websocket/livedata`), "");
    }
  };
  ret["/sirisk/websocket/api"] = {
    target: "ws://139.224.137.31:7092/",
    changeOrigin: true,
    ws: true,
    rewrite: (path2) => {
      return path2.replace(new RegExp(`/sirisk/websocket/api`), "");
    }
  };
  ret["/sium/websocket/common/"] = {
    target: "ws://139.224.137.31:13300/",
    changeOrigin: true,
    ws: true,
    rewrite: (path2) => {
      return path2.replace(new RegExp(`/sium/websocket/datasource`), "");
    }
  };
  return ret;
}

// build/utils.ts
import dotenv from "file:///Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center/node_modules/dotenv/lib/main.js";
function wrapperEnv(envConf) {
  const ret = {};
  for (const envName of Object.keys(envConf)) {
    let realName = envConf[envName].replace(/\\n/g, "\n");
    realName = realName === "true" ? true : realName === "false" ? false : realName;
    if (envName === "VITE_PORT") {
      realName = Number(realName);
    }
    if (envName === "VITE_PROXY") {
      try {
        realName = JSON.parse(realName);
      } catch (error) {
      }
    }
    ret[envName] = realName;
    process.env[envName] = realName;
  }
  return ret;
}

// build/constant.ts
var GLOB_CONFIG_FILE_NAME = "app.config.js";
var OUTPUT_DIR = "dist";

// build/vite/plugin/index.ts
import AutoImport from "file:///Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center/node_modules/unplugin-auto-import/dist/vite.mjs";
import vue from "file:///Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center/node_modules/@vitejs/plugin-vue/dist/index.mjs";
import vueJsx from "file:///Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center/node_modules/@vitejs/plugin-vue-jsx/index.js";

// build/vite/plugin/html.ts
import { createHtmlPlugin } from "file:///Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center/node_modules/vite-plugin-html/dist/index.mjs";
function configHtmlPlugin(env, isBuild) {
  const { VITE_GLOB_APP_TITLE, VITE_PUBLIC_PATH } = env;
  const path2 = VITE_PUBLIC_PATH.endsWith("/") ? VITE_PUBLIC_PATH : `${VITE_PUBLIC_PATH}/`;
  const getAppConfigSrc = () => {
    return `${path2 || "/"}${GLOB_CONFIG_FILE_NAME}?v=${package_default.version}-${(/* @__PURE__ */ new Date()).getTime()}`;
  };
  const htmlPlugin = createHtmlPlugin({
    minify: isBuild,
    inject: {
      // Inject data into ejs template
      // @ts-ignore - vite-plugin-html injectData type incompatibility
      injectData: {
        title: VITE_GLOB_APP_TITLE
      },
      // Embed the generated app.config.js file
      tags: isBuild ? [
        {
          tag: "script",
          attrs: {
            src: getAppConfigSrc()
          }
        }
      ] : []
    }
  });
  return htmlPlugin;
}

// build/vite/plugin/compress.ts
import compressPlugin from "file:///Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center/node_modules/vite-plugin-compression/dist/index.mjs";
function configCompressPlugin(compress, deleteOriginFile = false) {
  const compressList = compress.split(",");
  const plugins = [];
  if (compressList.includes("gzip")) {
    plugins.push(
      compressPlugin({
        ext: ".gz",
        deleteOriginFile
      })
    );
  }
  if (compressList.includes("brotli")) {
    plugins.push(
      compressPlugin({
        ext: ".br",
        algorithm: "brotliCompress",
        deleteOriginFile
      })
    );
  }
  return plugins;
}

// build/vite/plugin/index.ts
import { visualizer } from "file:///Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center/node_modules/rollup-plugin-visualizer/dist/plugin/index.js";
import vueSetupExtend from "file:///Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center/node_modules/vitejs-plugin-vue-setup-extend/dist/vue-setup-extend.umd.js";
import commonjs from "file:///Users/lijiangkun/Documents/code/siview3.0/SiView/siview-web/main/siview-center/node_modules/vite-plugin-commonjs/dist/index.mjs";
function createVitePlugins(viteEnv, isBuild) {
  const { VITE_BUILD_COMPRESS, VITE_BUILD_COMPRESS_DELETE_ORIGIN_FILE } = viteEnv;
  const vitePlugins = [
    // have to
    vue({
      template: {
        compilerOptions: {
          isCustomElement: (tag) => /^micro-app/.test(tag)
        }
      }
    }),
    // have to
    vueJsx({
      isCustomElement: (tag) => /^micro-app/.test(tag)
    }),
    // 处理 CommonJS 模块导出
    commonjs(),
    // 按需引入NaiveUi且自动创建组件声明
    AutoImport({
      imports: ["vue", "vue-router"],
      dts: "typings/auto-import.d.ts",
      ignore: ["PropType"]
    }),
    // Components({
    //   resolvers: [NaiveUiResolver()],
    //   dts: 'typings/components.d.ts',
    //   include: [/\.vue$/, /\.vue\?vue/],
    // }),
    // stylelintPlugin(),
    visualizer({
      open: true,
      filename: "visualizer.html"
      //分析图生成的文件名
    }),
    // vite-plugin-html
    // @ts-ignore - vite-plugin-html type incompatibility
    configHtmlPlugin(viteEnv, isBuild),
    // vue 3 的 Vite 插件，主要作用是在 <script setup>语法糖中扩展支持定义组件的 name和 inheritAttrs属性，支持较好的 props 类型导入文件解析
    vueSetupExtend()
  ];
  if (isBuild) {
    vitePlugins.push(
      configCompressPlugin(VITE_BUILD_COMPRESS, VITE_BUILD_COMPRESS_DELETE_ORIGIN_FILE)
    );
  }
  return vitePlugins;
}

// vite.config.ts
function getLocalIP() {
  const interfaces = os.networkInterfaces();
  for (const name2 of Object.keys(interfaces)) {
    for (const iface of interfaces[name2] || []) {
      if (iface.family === "IPv4" && !iface.internal) {
        return iface.address;
      }
    }
  }
  return "localhost";
}
function pathResolve(dir) {
  return path.resolve(process.cwd(), ".", dir);
}
var { dependencies, devDependencies, name, version } = package_default;
var __APP_INFO__ = {
  pkg: { dependencies, devDependencies, name, version },
  lastBuildTime: format(/* @__PURE__ */ new Date(), "yyyy-MM-dd HH:mm:ss")
};
var vite_config_default = ({ command, mode }) => {
  const root = process.cwd();
  const env = loadEnv(mode, root);
  const viteEnv = wrapperEnv(env);
  const { VITE_PUBLIC_PATH, VITE_DROP_CONSOLE, VITE_PORT, VITE_PROXY } = viteEnv;
  const isBuild = command === "build";
  return {
    base: VITE_PUBLIC_PATH,
    esbuild: {},
    resolve: {
      alias: [
        {
          find: /\/#\//,
          replacement: pathResolve("typings") + "/"
        },
        {
          find: "@",
          replacement: pathResolve("src") + "/"
        }
      ],
      dedupe: ["vue"],
      extensions: [".mjs", ".js", ".ts", ".jsx", ".tsx", ".json"]
    },
    define: {
      __APP_INFO__: JSON.stringify(__APP_INFO__)
    },
    plugins: createVitePlugins(viteEnv, isBuild),
    server: {
      headers: {
        "Access-Control-Allow-Origin": "*"
      },
      host: true,
      port: VITE_PORT,
      open: `http://${getLocalIP()}:${VITE_PORT}`,
      proxy: createProxy(VITE_PROXY)
    },
    // optimizeDeps: {
    //   include: [
    //     'vue',
    //     'vue-router',
    //     'pinia',
    //     'axios',
    //     'naive-ui',
    //     '@vueuse/core',
    //     'echarts',
    //     'vue-echarts',
    //   ],
    //   exclude: ['qiankun'],
    // },
    build: {
      target: "es2015",
      cssTarget: "chrome80",
      outDir: OUTPUT_DIR,
      minify: "terser",
      terserOptions: {
        compress: {
          keep_infinity: true,
          drop_console: VITE_DROP_CONSOLE,
          drop_debugger: false
        }
      },
      chunkSizeWarningLimit: 2e3,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes("node_modules/@vicons")) {
              const paths = id.toString().split("node_modules/")[1].split("/");
              return `${paths[0]}-${paths[1]}`;
            }
            if (id.includes("node_modules")) {
              return id.toString().split("node_modules/")[1].split("/")[0].toString();
            }
          }
        }
      }
    },
    publicDir: "public"
  };
};
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiLCAicGFja2FnZS5qc29uIiwgImJ1aWxkL3ZpdGUvcHJveHkudHMiLCAiYnVpbGQvdXRpbHMudHMiLCAiYnVpbGQvY29uc3RhbnQudHMiLCAiYnVpbGQvdml0ZS9wbHVnaW4vaW5kZXgudHMiLCAiYnVpbGQvdml0ZS9wbHVnaW4vaHRtbC50cyIsICJidWlsZC92aXRlL3BsdWdpbi9jb21wcmVzcy50cyJdLAogICJzb3VyY2VzQ29udGVudCI6IFsiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIi9Vc2Vycy9saWppYW5na3VuL0RvY3VtZW50cy9jb2RlL3NpdmlldzMuMC9TaVZpZXcvc2l2aWV3LXdlYi9tYWluL3Npdmlldy1jZW50ZXJcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIi9Vc2Vycy9saWppYW5na3VuL0RvY3VtZW50cy9jb2RlL3NpdmlldzMuMC9TaVZpZXcvc2l2aWV3LXdlYi9tYWluL3Npdmlldy1jZW50ZXIvdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL1VzZXJzL2xpamlhbmdrdW4vRG9jdW1lbnRzL2NvZGUvc2l2aWV3My4wL1NpVmlldy9zaXZpZXctd2ViL21haW4vc2l2aWV3LWNlbnRlci92aXRlLmNvbmZpZy50c1wiO2ltcG9ydCB0eXBlIHsgVXNlckNvbmZpZywgQ29uZmlnRW52IH0gZnJvbSAndml0ZSdcbmltcG9ydCB7IGxvYWRFbnYgfSBmcm9tICd2aXRlJ1xuaW1wb3J0IHBhdGggZnJvbSAncGF0aCdcbmltcG9ydCBvcyBmcm9tICdvcydcbmltcG9ydCBwa2cgZnJvbSAnLi9wYWNrYWdlLmpzb24nXG5pbXBvcnQgeyBmb3JtYXQgfSBmcm9tICdkYXRlLWZucydcbmltcG9ydCB7IGNyZWF0ZVByb3h5IH0gZnJvbSAnLi9idWlsZC92aXRlL3Byb3h5J1xuaW1wb3J0IHsgd3JhcHBlckVudiB9IGZyb20gJy4vYnVpbGQvdXRpbHMnXG5pbXBvcnQgeyBPVVRQVVRfRElSIH0gZnJvbSAnLi9idWlsZC9jb25zdGFudCdcbmltcG9ydCB7IGNyZWF0ZVZpdGVQbHVnaW5zIH0gZnJvbSAnLi9idWlsZC92aXRlL3BsdWdpbidcblxuZnVuY3Rpb24gZ2V0TG9jYWxJUCgpOiBzdHJpbmcge1xuICBjb25zdCBpbnRlcmZhY2VzID0gb3MubmV0d29ya0ludGVyZmFjZXMoKVxuICBmb3IgKGNvbnN0IG5hbWUgb2YgT2JqZWN0LmtleXMoaW50ZXJmYWNlcykpIHtcbiAgICBmb3IgKGNvbnN0IGlmYWNlIG9mIGludGVyZmFjZXNbbmFtZV0gfHwgW10pIHtcbiAgICAgIGlmIChpZmFjZS5mYW1pbHkgPT09ICdJUHY0JyAmJiAhaWZhY2UuaW50ZXJuYWwpIHtcbiAgICAgICAgcmV0dXJuIGlmYWNlLmFkZHJlc3NcbiAgICAgIH1cbiAgICB9XG4gIH1cbiAgcmV0dXJuICdsb2NhbGhvc3QnXG59XG5cbmZ1bmN0aW9uIHBhdGhSZXNvbHZlKGRpcjogc3RyaW5nKSB7XG4gIHJldHVybiBwYXRoLnJlc29sdmUocHJvY2Vzcy5jd2QoKSwgJy4nLCBkaXIpXG59XG5jb25zdCB7IGRlcGVuZGVuY2llcywgZGV2RGVwZW5kZW5jaWVzLCBuYW1lLCB2ZXJzaW9uIH0gPSBwa2dcbmNvbnN0IF9fQVBQX0lORk9fXyA9IHtcbiAgcGtnOiB7IGRlcGVuZGVuY2llcywgZGV2RGVwZW5kZW5jaWVzLCBuYW1lLCB2ZXJzaW9uIH0sXG4gIGxhc3RCdWlsZFRpbWU6IGZvcm1hdChuZXcgRGF0ZSgpLCAneXl5eS1NTS1kZCBISDptbTpzcycpLFxufVxuXG5leHBvcnQgZGVmYXVsdCAoeyBjb21tYW5kLCBtb2RlIH06IENvbmZpZ0Vudik6IFVzZXJDb25maWcgPT4ge1xuICBjb25zdCByb290ID0gcHJvY2Vzcy5jd2QoKVxuICBjb25zdCBlbnYgPSBsb2FkRW52KG1vZGUsIHJvb3QpXG4gIGNvbnN0IHZpdGVFbnYgPSB3cmFwcGVyRW52KGVudilcbiAgY29uc3QgeyBWSVRFX1BVQkxJQ19QQVRILCBWSVRFX0RST1BfQ09OU09MRSwgVklURV9QT1JULCBWSVRFX1BST1hZIH0gPSB2aXRlRW52XG4gIGNvbnN0IGlzQnVpbGQgPSBjb21tYW5kID09PSAnYnVpbGQnXG5cbiAgcmV0dXJuIHtcbiAgICBiYXNlOiBWSVRFX1BVQkxJQ19QQVRILFxuICAgIGVzYnVpbGQ6IHt9LFxuICAgIHJlc29sdmU6IHtcbiAgICAgIGFsaWFzOiBbXG4gICAgICAgIHtcbiAgICAgICAgICBmaW5kOiAvXFwvI1xcLy8sXG4gICAgICAgICAgcmVwbGFjZW1lbnQ6IHBhdGhSZXNvbHZlKCd0eXBpbmdzJykgKyAnLycsXG4gICAgICAgIH0sXG4gICAgICAgIHtcbiAgICAgICAgICBmaW5kOiAnQCcsXG4gICAgICAgICAgcmVwbGFjZW1lbnQ6IHBhdGhSZXNvbHZlKCdzcmMnKSArICcvJyxcbiAgICAgICAgfSxcbiAgICAgIF0sXG4gICAgICBkZWR1cGU6IFsndnVlJ10sXG4gICAgICBleHRlbnNpb25zOiBbJy5tanMnLCAnLmpzJywgJy50cycsICcuanN4JywgJy50c3gnLCAnLmpzb24nXSxcbiAgICB9LFxuICAgIGRlZmluZToge1xuICAgICAgX19BUFBfSU5GT19fOiBKU09OLnN0cmluZ2lmeShfX0FQUF9JTkZPX18pLFxuICAgIH0sXG4gICAgcGx1Z2luczogY3JlYXRlVml0ZVBsdWdpbnModml0ZUVudiwgaXNCdWlsZCksXG4gICAgc2VydmVyOiB7XG4gICAgICBoZWFkZXJzOiB7XG4gICAgICAgICdBY2Nlc3MtQ29udHJvbC1BbGxvdy1PcmlnaW4nOiAnKicsXG4gICAgICB9LFxuICAgICAgaG9zdDogdHJ1ZSxcbiAgICAgIHBvcnQ6IFZJVEVfUE9SVCxcbiAgICAgIG9wZW46IGBodHRwOi8vJHtnZXRMb2NhbElQKCl9OiR7VklURV9QT1JUfWAsXG4gICAgICBwcm94eTogY3JlYXRlUHJveHkoVklURV9QUk9YWSksXG4gICAgfSxcbiAgICAvLyBvcHRpbWl6ZURlcHM6IHtcbiAgICAvLyAgIGluY2x1ZGU6IFtcbiAgICAvLyAgICAgJ3Z1ZScsXG4gICAgLy8gICAgICd2dWUtcm91dGVyJyxcbiAgICAvLyAgICAgJ3BpbmlhJyxcbiAgICAvLyAgICAgJ2F4aW9zJyxcbiAgICAvLyAgICAgJ25haXZlLXVpJyxcbiAgICAvLyAgICAgJ0B2dWV1c2UvY29yZScsXG4gICAgLy8gICAgICdlY2hhcnRzJyxcbiAgICAvLyAgICAgJ3Z1ZS1lY2hhcnRzJyxcbiAgICAvLyAgIF0sXG4gICAgLy8gICBleGNsdWRlOiBbJ3FpYW5rdW4nXSxcbiAgICAvLyB9LFxuICAgIGJ1aWxkOiB7XG4gICAgICB0YXJnZXQ6ICdlczIwMTUnLFxuICAgICAgY3NzVGFyZ2V0OiAnY2hyb21lODAnLFxuICAgICAgb3V0RGlyOiBPVVRQVVRfRElSLFxuICAgICAgbWluaWZ5OiAndGVyc2VyJyxcbiAgICAgIHRlcnNlck9wdGlvbnM6IHtcbiAgICAgICAgY29tcHJlc3M6IHtcbiAgICAgICAgICBrZWVwX2luZmluaXR5OiB0cnVlLFxuICAgICAgICAgIGRyb3BfY29uc29sZTogVklURV9EUk9QX0NPTlNPTEUsXG4gICAgICAgICAgZHJvcF9kZWJ1Z2dlcjogZmFsc2UsXG4gICAgICAgIH0sXG4gICAgICB9LFxuICAgICAgY2h1bmtTaXplV2FybmluZ0xpbWl0OiAyMDAwLFxuICAgICAgcm9sbHVwT3B0aW9uczoge1xuICAgICAgICBvdXRwdXQ6IHtcbiAgICAgICAgICBtYW51YWxDaHVua3MoaWQpIHtcbiAgICAgICAgICAgIGlmIChpZC5pbmNsdWRlcygnbm9kZV9tb2R1bGVzL0B2aWNvbnMnKSkge1xuICAgICAgICAgICAgICBjb25zdCBwYXRocyA9IGlkLnRvU3RyaW5nKCkuc3BsaXQoJ25vZGVfbW9kdWxlcy8nKVsxXS5zcGxpdCgnLycpXG4gICAgICAgICAgICAgIHJldHVybiBgJHtwYXRoc1swXX0tJHtwYXRoc1sxXX1gXG4gICAgICAgICAgICB9XG4gICAgICAgICAgICBpZiAoaWQuaW5jbHVkZXMoJ25vZGVfbW9kdWxlcycpKSB7XG4gICAgICAgICAgICAgIHJldHVybiBpZC50b1N0cmluZygpLnNwbGl0KCdub2RlX21vZHVsZXMvJylbMV0uc3BsaXQoJy8nKVswXS50b1N0cmluZygpXG4gICAgICAgICAgICB9XG4gICAgICAgICAgfSxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSxcbiAgICBwdWJsaWNEaXI6ICdwdWJsaWMnLFxuICB9XG59IiwgIntcbiAgXCJuYW1lXCI6IFwiaW90LXBsYXRmb3JtXCIsXG4gIFwidmVyc2lvblwiOiBcIjEuMC4wXCIsXG4gIFwibGljZW5zZVwiOiBcIk1JVFwiLFxuICBcInR5cGVcIjogXCJtb2R1bGVcIixcbiAgXCJzY3JpcHRzXCI6IHtcbiAgICBcImRldlwiOiBcInZpdGVcIixcbiAgICBcImJ1aWxkXCI6IFwidnVlLXRzYyAmJiB2aXRlIGJ1aWxkICYmIG5vZGUgYnVpbGQvc2NyaXB0L2dlbmVyYXRlQ29uZmlnLm1qc1wiLFxuICAgIFwicHJldmlld1wiOiBcInZpdGUgcHJldmlld1wiLFxuICAgIFwibGludFwiOiBcImVzbGludCAuIC0tZXh0IC52dWUsLmpzLC5qc3gsLmNqcywubWpzLC50cywudHN4LC5jdHMsLm10cyAtLWZpeFwiLFxuICAgIFwiZm9ybWF0XCI6IFwicHJldHRpZXIgLS13cml0ZSAuXCJcbiAgfSxcbiAgXCJkZXBlbmRlbmNpZXNcIjoge1xuICAgIFwiQG1pY3JvLXpvZS9taWNyby1hcHBcIjogXCJeMS4wLjAtYmV0YS41XCIsXG4gICAgXCJAdmljb25zL2FudGRcIjogXCJeMC4xMy4wXCIsXG4gICAgXCJAdmljb25zL2NhcmJvblwiOiBcIl4wLjEyLjBcIixcbiAgICBcIkB2aWNvbnMvZmx1ZW50XCI6IFwiXjAuMTIuMFwiLFxuICAgIFwiQHZpY29ucy9pb25pY29uczRcIjogXCJeMC4xMi4wXCIsXG4gICAgXCJAdmljb25zL2lvbmljb25zNVwiOiBcIl4wLjEzLjBcIixcbiAgICBcIkB2aWNvbnMvbWF0ZXJpYWxcIjogXCJeMC4xMi4wXCIsXG4gICAgXCJAdnVldXNlL2NvcmVcIjogXCJeMTQuMi4xXCIsXG4gICAgXCJheGlvc1wiOiBcIl4xLjYuOFwiLFxuICAgIFwiY3J5cHRvLWpzXCI6IFwiXjQuMi4wXCIsXG4gICAgXCJlY2hhcnRzXCI6IFwiXjUuNS4wXCIsXG4gICAgXCJtb2NranNcIjogXCJeMS4xLjBcIixcbiAgICBcIm5haXZlLXVpXCI6IFwiXjIuMzguMVwiLFxuICAgIFwicGluaWFcIjogXCJeMi4xLjdcIixcbiAgICBcInBpbmlhLXBsdWdpbi1wZXJzaXN0ZWRzdGF0ZVwiOiBcIl4zLjIuMVwiLFxuICAgIFwicWlhbmt1blwiOiBcIl4yLjEwLjE2XCIsXG4gICAgXCJxc1wiOiBcIl42LjEwLjNcIixcbiAgICBcInN3aXBlclwiOiBcIjguMC4wXCIsXG4gICAgXCJ1dWlkXCI6IFwiXjkuMC4wXCIsXG4gICAgXCJ2dWVcIjogXCJeMy40LjIxXCIsXG4gICAgXCJ2dWUtYXdlc29tZS1zd2lwZXJcIjogXCJeNS4wLjFcIixcbiAgICBcInZ1ZS1lY2hhcnRzXCI6IFwiXjYuNi45XCIsXG4gICAgXCJ2dWUtcGFydGljbGVzXCI6IFwiXjEuMC45XCIsXG4gICAgXCJ2dWUtcm91dGVyXCI6IFwiXjQuMC4xNVwiLFxuICAgIFwidnVlLXR5cGVzXCI6IFwiXjQuMS4xXCIsXG4gICAgXCJ2dWVkcmFnZ2FibGVcIjogXCJeNC4xLjBcIlxuICB9LFxuICBcImRldkRlcGVuZGVuY2llc1wiOiB7XG4gICAgXCJAdHlwZXMvY3J5cHRvLWpzXCI6IFwiXjQuMi4yXCIsXG4gICAgXCJAdHlwZXMvbW9ja2pzXCI6IFwiXjEuMC4xMFwiLFxuICAgIFwiQHR5cGVzL25vZGVcIjogXCJeMjAuMTEuMzBcIixcbiAgICBcIkB0eXBlc2NyaXB0LWVzbGludC9lc2xpbnQtcGx1Z2luXCI6IFwiXjcuMy4xXCIsXG4gICAgXCJAdHlwZXNjcmlwdC1lc2xpbnQvcGFyc2VyXCI6IFwiXjcuMy4xXCIsXG4gICAgXCJAdml0ZWpzL3BsdWdpbi12dWVcIjogXCJeNC4wLjBcIixcbiAgICBcIkB2aXRlanMvcGx1Z2luLXZ1ZS1qc3hcIjogXCJeMS4zLjEwXCIsXG4gICAgXCJAdnVlL2NvbXBpbGVyLXNmY1wiOiBcIl4zLjIuMzNcIixcbiAgICBcImF1dG9wcmVmaXhlclwiOiBcIl4xMC40LjE5XCIsXG4gICAgXCJkb3RlbnZcIjogXCJeMTcuNC4yXCIsXG4gICAgXCJlc2xpbnRcIjogXCJeOC41Ny4wXCIsXG4gICAgXCJlc2xpbnQtY29uZmlnLXByZXR0aWVyXCI6IFwiXjguNS4wXCIsXG4gICAgXCJlc2xpbnQtZGVmaW5lLWNvbmZpZ1wiOiBcIjEuMC45XCIsXG4gICAgXCJlc2xpbnQtcGx1Z2luLWplc3RcIjogXCJeMjQuNy4wXCIsXG4gICAgXCJlc2xpbnQtcGx1Z2luLXByZXR0aWVyXCI6IFwiXjMuNC4xXCIsXG4gICAgXCJlc2xpbnQtcGx1Z2luLXZ1ZVwiOiBcIl43LjIwLjBcIixcbiAgICBcImZzLWV4dHJhXCI6IFwiXjExLjMuNFwiLFxuICAgIFwiaW5zdGFsbFwiOiBcIl4wLjEzLjBcIixcbiAgICBcIm5wbVwiOiBcIl4xMS4xMy4wXCIsXG4gICAgXCJwb3N0Y3NzXCI6IFwiXjguNC4zOFwiLFxuICAgIFwicHJldHRpZXJcIjogXCJeMy44LjNcIixcbiAgICBcInJvbGx1cC1wbHVnaW4tdmlzdWFsaXplclwiOiBcIl43LjAuMVwiLFxuICAgIFwic2Fzcy1lbWJlZGRlZFwiOiBcIl4xLjk5LjBcIixcbiAgICBcInRhaWx3aW5kY3NzXCI6IFwiXjMuNC4xXCIsXG4gICAgXCJ0eXBlc2NyaXB0XCI6IFwiXjUuNC4zXCIsXG4gICAgXCJ1bnBsdWdpbi1hdXRvLWltcG9ydFwiOiBcIl4yMS4wLjBcIixcbiAgICBcInVucGx1Z2luLXZ1ZS1jb21wb25lbnRzXCI6IFwiXjMyLjAuMFwiLFxuICAgIFwidml0ZVwiOiBcIl41LjIuNlwiLFxuICAgIFwidml0ZS1wbHVnaW4tY29tbW9uanNcIjogXCJeMC4xMC40XCIsXG4gICAgXCJ2aXRlLXBsdWdpbi1jb21wcmVzc2lvblwiOiBcIl4wLjUuMVwiLFxuICAgIFwidml0ZS1wbHVnaW4taHRtbFwiOiBcIl4zLjIuMlwiLFxuICAgIFwidml0ZS1wbHVnaW4tbW9ja1wiOiBcIl4zLjAuMlwiLFxuICAgIFwidml0ZS1wbHVnaW4tc3R5bGUtaW1wb3J0XCI6IFwiXjIuMC4wXCIsXG4gICAgXCJ2aXRlLXBsdWdpbi1zdHlsZWxpbnRcIjogXCJeNi4xLjBcIixcbiAgICBcInZpdGUtcGx1Z2luLXZ1ZS1zZXR1cC1leHRlbmRcIjogXCJeMC40LjBcIixcbiAgICBcInZpdGVqcy1wbHVnaW4tdnVlLXNldHVwLWV4dGVuZFwiOiBcIl4wLjAuMVwiLFxuICAgIFwidnVlLXRzY1wiOiBcIl4yLjAuN1wiXG4gIH1cbn1cbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiL1VzZXJzL2xpamlhbmdrdW4vRG9jdW1lbnRzL2NvZGUvc2l2aWV3My4wL1NpVmlldy9zaXZpZXctd2ViL21haW4vc2l2aWV3LWNlbnRlci9idWlsZC92aXRlXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvVXNlcnMvbGlqaWFuZ2t1bi9Eb2N1bWVudHMvY29kZS9zaXZpZXczLjAvU2lWaWV3L3Npdmlldy13ZWIvbWFpbi9zaXZpZXctY2VudGVyL2J1aWxkL3ZpdGUvcHJveHkudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL1VzZXJzL2xpamlhbmdrdW4vRG9jdW1lbnRzL2NvZGUvc2l2aWV3My4wL1NpVmlldy9zaXZpZXctd2ViL21haW4vc2l2aWV3LWNlbnRlci9idWlsZC92aXRlL3Byb3h5LnRzXCI7LyoqXG4gKiBVc2VkIHRvIHBhcnNlIHRoZSAuZW52LmRldmVsb3BtZW50IHByb3h5IGNvbmZpZ3VyYXRpb25cbiAqL1xuaW1wb3J0IHR5cGUgeyBQcm94eU9wdGlvbnMgfSBmcm9tICd2aXRlJ1xuXG50eXBlIFByb3h5SXRlbSA9IFtzdHJpbmcsIHN0cmluZ11cblxudHlwZSBQcm94eUxpc3QgPSBQcm94eUl0ZW1bXVxuXG50eXBlIFByb3h5VGFyZ2V0TGlzdCA9IFJlY29yZDxzdHJpbmcsIFByb3h5T3B0aW9ucyAmIHsgcmV3cml0ZTogKHBhdGg6IHN0cmluZykgPT4gc3RyaW5nIH0+XG5cbmNvbnN0IGh0dHBzUkUgPSAvXmh0dHBzOlxcL1xcLy9cblxuLyoqXG4gKiBHZW5lcmF0ZSBwcm94eVxuICogQHBhcmFtIGxpc3RcbiAqL1xuZXhwb3J0IGZ1bmN0aW9uIGNyZWF0ZVByb3h5KGxpc3Q6IFByb3h5TGlzdCA9IFtdKSB7XG4gIGNvbnN0IHJldDogUHJveHlUYXJnZXRMaXN0ID0ge31cbiAgZm9yIChjb25zdCBbcHJlZml4LCB0YXJnZXRdIG9mIGxpc3QpIHtcbiAgICBjb25zdCBpc0h0dHBzID0gaHR0cHNSRS50ZXN0KHRhcmdldClcblxuICAgIC8vIGh0dHBzOi8vZ2l0aHViLmNvbS9odHRwLXBhcnR5L25vZGUtaHR0cC1wcm94eSNvcHRpb25zXG4gICAgcmV0W3ByZWZpeF0gPSB7XG4gICAgICB0YXJnZXQ6IHRhcmdldCxcbiAgICAgIGNoYW5nZU9yaWdpbjogdHJ1ZSxcbiAgICAgIHdzOiB0cnVlLFxuICAgICAgcmV3cml0ZTogcGF0aCA9PiBwYXRoLnJlcGxhY2UobmV3IFJlZ0V4cChgXiR7cHJlZml4fWApLCAnJyksXG4gICAgICAvLyBodHRwcyBpcyByZXF1aXJlIHNlY3VyZT1mYWxzZVxuICAgICAgLi4uKGlzSHR0cHMgPyB7IHNlY3VyZTogZmFsc2UgfSA6IHt9KSxcbiAgICB9XG4gIH1cbiAgcmV0Wycvc2lyaXNrL3dlYnNvY2tldC9saXZlZGF0YSddID0ge1xuICAgIHRhcmdldDogJ3dzOi8vMTM5LjIyNC4xMzcuMzE6NzA5MC8nLFxuICAgIGNoYW5nZU9yaWdpbjogdHJ1ZSxcbiAgICB3czogdHJ1ZSxcbiAgICByZXdyaXRlOiBwYXRoID0+IHtcbiAgICAgIHJldHVybiBwYXRoLnJlcGxhY2UobmV3IFJlZ0V4cChgL3Npcmlzay93ZWJzb2NrZXQvbGl2ZWRhdGFgKSwgJycpXG4gICAgfSxcbiAgfVxuICByZXRbJy9zaXJpc2svd2Vic29ja2V0L2FwaSddID0ge1xuICAgIHRhcmdldDogJ3dzOi8vMTM5LjIyNC4xMzcuMzE6NzA5Mi8nLFxuICAgIGNoYW5nZU9yaWdpbjogdHJ1ZSxcbiAgICB3czogdHJ1ZSxcbiAgICByZXdyaXRlOiBwYXRoID0+IHtcbiAgICAgIHJldHVybiBwYXRoLnJlcGxhY2UobmV3IFJlZ0V4cChgL3Npcmlzay93ZWJzb2NrZXQvYXBpYCksICcnKVxuICAgIH0sXG4gIH1cbiAgcmV0Wycvc2l1bS93ZWJzb2NrZXQvY29tbW9uLyddID0ge1xuICAgIHRhcmdldDogJ3dzOi8vMTM5LjIyNC4xMzcuMzE6MTMzMDAvJyxcbiAgICBjaGFuZ2VPcmlnaW46IHRydWUsXG4gICAgd3M6IHRydWUsXG4gICAgcmV3cml0ZTogcGF0aCA9PiB7XG4gICAgICByZXR1cm4gcGF0aC5yZXBsYWNlKG5ldyBSZWdFeHAoYC9zaXVtL3dlYnNvY2tldC9kYXRhc291cmNlYCksICcnKVxuICAgIH0sXG4gIH1cbiAgcmV0dXJuIHJldFxufVxuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvVXNlcnMvbGlqaWFuZ2t1bi9Eb2N1bWVudHMvY29kZS9zaXZpZXczLjAvU2lWaWV3L3Npdmlldy13ZWIvbWFpbi9zaXZpZXctY2VudGVyL2J1aWxkXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvVXNlcnMvbGlqaWFuZ2t1bi9Eb2N1bWVudHMvY29kZS9zaXZpZXczLjAvU2lWaWV3L3Npdmlldy13ZWIvbWFpbi9zaXZpZXctY2VudGVyL2J1aWxkL3V0aWxzLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9Vc2Vycy9saWppYW5na3VuL0RvY3VtZW50cy9jb2RlL3NpdmlldzMuMC9TaVZpZXcvc2l2aWV3LXdlYi9tYWluL3Npdmlldy1jZW50ZXIvYnVpbGQvdXRpbHMudHNcIjtpbXBvcnQgZnMgZnJvbSAnZnMnXG5pbXBvcnQgcGF0aCBmcm9tICdwYXRoJ1xuaW1wb3J0IGRvdGVudiBmcm9tICdkb3RlbnYnXG5cbmV4cG9ydCBmdW5jdGlvbiBpc0RldkZuKG1vZGU6IHN0cmluZyk6IGJvb2xlYW4ge1xuICByZXR1cm4gbW9kZSA9PT0gJ2RldmVsb3BtZW50J1xufVxuXG5leHBvcnQgZnVuY3Rpb24gaXNQcm9kRm4obW9kZTogc3RyaW5nKTogYm9vbGVhbiB7XG4gIHJldHVybiBtb2RlID09PSAncHJvZHVjdGlvbidcbn1cblxuLyoqXG4gKiBXaGV0aGVyIHRvIGdlbmVyYXRlIHBhY2thZ2UgcHJldmlld1xuICovXG5leHBvcnQgZnVuY3Rpb24gaXNSZXBvcnRNb2RlKCk6IGJvb2xlYW4ge1xuICByZXR1cm4gcHJvY2Vzcy5lbnYuUkVQT1JUID09PSAndHJ1ZSdcbn1cblxuLy8gUmVhZCBhbGwgZW52aXJvbm1lbnQgdmFyaWFibGUgY29uZmlndXJhdGlvbiBmaWxlcyB0byBwcm9jZXNzLmVudlxuZXhwb3J0IGZ1bmN0aW9uIHdyYXBwZXJFbnYoZW52Q29uZjogUmVjb3JkYWJsZSk6IFZpdGVFbnYge1xuICBjb25zdCByZXQ6IGFueSA9IHt9XG5cbiAgZm9yIChjb25zdCBlbnZOYW1lIG9mIE9iamVjdC5rZXlzKGVudkNvbmYpKSB7XG4gICAgbGV0IHJlYWxOYW1lID0gZW52Q29uZltlbnZOYW1lXS5yZXBsYWNlKC9cXFxcbi9nLCAnXFxuJylcbiAgICByZWFsTmFtZSA9IHJlYWxOYW1lID09PSAndHJ1ZScgPyB0cnVlIDogcmVhbE5hbWUgPT09ICdmYWxzZScgPyBmYWxzZSA6IHJlYWxOYW1lXG5cbiAgICBpZiAoZW52TmFtZSA9PT0gJ1ZJVEVfUE9SVCcpIHtcbiAgICAgIHJlYWxOYW1lID0gTnVtYmVyKHJlYWxOYW1lKVxuICAgIH1cbiAgICBpZiAoZW52TmFtZSA9PT0gJ1ZJVEVfUFJPWFknKSB7XG4gICAgICB0cnkge1xuICAgICAgICByZWFsTmFtZSA9IEpTT04ucGFyc2UocmVhbE5hbWUpXG4gICAgICB9IGNhdGNoIChlcnJvcikge31cbiAgICB9XG4gICAgcmV0W2Vudk5hbWVdID0gcmVhbE5hbWVcbiAgICBwcm9jZXNzLmVudltlbnZOYW1lXSA9IHJlYWxOYW1lXG4gIH1cbiAgcmV0dXJuIHJldFxufVxuXG4vKipcbiAqIEdldCB0aGUgZW52aXJvbm1lbnQgdmFyaWFibGVzIHN0YXJ0aW5nIHdpdGggdGhlIHNwZWNpZmllZCBwcmVmaXhcbiAqIEBwYXJhbSBtYXRjaCBwcmVmaXhcbiAqIEBwYXJhbSBjb25mRmlsZXMgZXh0XG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRFbnZDb25maWcobWF0Y2ggPSAnVklURV9HTE9CXycsIGNvbmZGaWxlcyA9IFsnLmVudicsICcuZW52LnByb2R1Y3Rpb24nXSkge1xuICBsZXQgZW52Q29uZmlnID0ge31cbiAgY29uZkZpbGVzLmZvckVhY2goaXRlbSA9PiB7XG4gICAgdHJ5IHtcbiAgICAgIGNvbnN0IGVudiA9IGRvdGVudi5wYXJzZShmcy5yZWFkRmlsZVN5bmMocGF0aC5yZXNvbHZlKHByb2Nlc3MuY3dkKCksIGl0ZW0pKSlcbiAgICAgIGVudkNvbmZpZyA9IHsgLi4uZW52Q29uZmlnLCAuLi5lbnYgfVxuICAgIH0gY2F0Y2ggKGVycm9yKSB7fVxuICB9KVxuXG4gIE9iamVjdC5rZXlzKGVudkNvbmZpZykuZm9yRWFjaChrZXkgPT4ge1xuICAgIGNvbnN0IHJlZyA9IG5ldyBSZWdFeHAoYF4oJHttYXRjaH0pYClcbiAgICBpZiAoIXJlZy50ZXN0KGtleSkpIHtcbiAgICAgIFJlZmxlY3QuZGVsZXRlUHJvcGVydHkoZW52Q29uZmlnLCBrZXkpXG4gICAgfVxuICB9KVxuICByZXR1cm4gZW52Q29uZmlnXG59XG5cbi8qKlxuICogR2V0IHVzZXIgcm9vdCBkaXJlY3RvcnlcbiAqIEBwYXJhbSBkaXIgZmlsZSBwYXRoXG4gKi9cbmV4cG9ydCBmdW5jdGlvbiBnZXRSb290UGF0aCguLi5kaXI6IHN0cmluZ1tdKSB7XG4gIHJldHVybiBwYXRoLnJlc29sdmUocHJvY2Vzcy5jd2QoKSwgLi4uZGlyKVxufVxuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvVXNlcnMvbGlqaWFuZ2t1bi9Eb2N1bWVudHMvY29kZS9zaXZpZXczLjAvU2lWaWV3L3Npdmlldy13ZWIvbWFpbi9zaXZpZXctY2VudGVyL2J1aWxkXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvVXNlcnMvbGlqaWFuZ2t1bi9Eb2N1bWVudHMvY29kZS9zaXZpZXczLjAvU2lWaWV3L3Npdmlldy13ZWIvbWFpbi9zaXZpZXctY2VudGVyL2J1aWxkL2NvbnN0YW50LnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9Vc2Vycy9saWppYW5na3VuL0RvY3VtZW50cy9jb2RlL3NpdmlldzMuMC9TaVZpZXcvc2l2aWV3LXdlYi9tYWluL3Npdmlldy1jZW50ZXIvYnVpbGQvY29uc3RhbnQudHNcIjsvKipcbiAqIFRoZSBuYW1lIG9mIHRoZSBjb25maWd1cmF0aW9uIGZpbGUgZW50ZXJlZCBpbiB0aGUgcHJvZHVjdGlvbiBlbnZpcm9ubWVudFxuICovXG5leHBvcnQgY29uc3QgR0xPQl9DT05GSUdfRklMRV9OQU1FID0gJ2FwcC5jb25maWcuanMnXG5cbmV4cG9ydCBjb25zdCBPVVRQVVRfRElSID0gJ2Rpc3QnXG4iLCAiY29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2Rpcm5hbWUgPSBcIi9Vc2Vycy9saWppYW5na3VuL0RvY3VtZW50cy9jb2RlL3NpdmlldzMuMC9TaVZpZXcvc2l2aWV3LXdlYi9tYWluL3Npdmlldy1jZW50ZXIvYnVpbGQvdml0ZS9wbHVnaW5cIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZmlsZW5hbWUgPSBcIi9Vc2Vycy9saWppYW5na3VuL0RvY3VtZW50cy9jb2RlL3NpdmlldzMuMC9TaVZpZXcvc2l2aWV3LXdlYi9tYWluL3Npdmlldy1jZW50ZXIvYnVpbGQvdml0ZS9wbHVnaW4vaW5kZXgudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL1VzZXJzL2xpamlhbmdrdW4vRG9jdW1lbnRzL2NvZGUvc2l2aWV3My4wL1NpVmlldy9zaXZpZXctd2ViL21haW4vc2l2aWV3LWNlbnRlci9idWlsZC92aXRlL3BsdWdpbi9pbmRleC50c1wiO2ltcG9ydCB0eXBlIHsgUGx1Z2luIH0gZnJvbSAndml0ZSdcbi8vIGltcG9ydCB7IE5haXZlVWlSZXNvbHZlciB9IGZyb20gJ3VucGx1Z2luLXZ1ZS1jb21wb25lbnRzL3Jlc29sdmVycyc7XG4vLyBpbXBvcnQgQ29tcG9uZW50cyBmcm9tICd1bnBsdWdpbi12dWUtY29tcG9uZW50cy92aXRlJztcbmltcG9ydCBBdXRvSW1wb3J0IGZyb20gJ3VucGx1Z2luLWF1dG8taW1wb3J0L3ZpdGUnXG5pbXBvcnQgdnVlIGZyb20gJ0B2aXRlanMvcGx1Z2luLXZ1ZSdcbmltcG9ydCB2dWVKc3ggZnJvbSAnQHZpdGVqcy9wbHVnaW4tdnVlLWpzeCdcbmltcG9ydCB7IGNvbmZpZ0h0bWxQbHVnaW4gfSBmcm9tICcuL2h0bWwnXG5pbXBvcnQgeyBjb25maWdDb21wcmVzc1BsdWdpbiB9IGZyb20gJy4vY29tcHJlc3MnXG4vLyBpbXBvcnQgc3R5bGVsaW50UGx1Z2luIGZyb20gJ3ZpdGUtcGx1Z2luLXN0eWxlbGludCc7XG5pbXBvcnQgeyB2aXN1YWxpemVyIH0gZnJvbSAncm9sbHVwLXBsdWdpbi12aXN1YWxpemVyJ1xuLy8gaW1wb3J0IFZ1ZVNldHVwRXh0ZW5kIGZyb20gJ3ZpdGUtcGx1Z2luLXZ1ZS1zZXR1cC1leHRlbmQnO1xuaW1wb3J0IHZ1ZVNldHVwRXh0ZW5kIGZyb20gJ3ZpdGVqcy1wbHVnaW4tdnVlLXNldHVwLWV4dGVuZCcgLy8gXHU2Q0U4XHU2MTBGXHU2M0QyXHU0RUY2XHU1NDBEXHU3OUYwXG5pbXBvcnQgY29tbW9uanMgZnJvbSAndml0ZS1wbHVnaW4tY29tbW9uanMnXG5cbmV4cG9ydCBmdW5jdGlvbiBjcmVhdGVWaXRlUGx1Z2lucyh2aXRlRW52OiBWaXRlRW52LCBpc0J1aWxkOiBib29sZWFuKSB7XG4gIGNvbnN0IHsgVklURV9CVUlMRF9DT01QUkVTUywgVklURV9CVUlMRF9DT01QUkVTU19ERUxFVEVfT1JJR0lOX0ZJTEUgfSA9IHZpdGVFbnZcblxuICBjb25zdCB2aXRlUGx1Z2luczogKFBsdWdpbiB8IFBsdWdpbltdKVtdID0gW1xuICAgIC8vIGhhdmUgdG9cbiAgICB2dWUoe1xuICAgICAgdGVtcGxhdGU6IHtcbiAgICAgICAgY29tcGlsZXJPcHRpb25zOiB7XG4gICAgICAgICAgaXNDdXN0b21FbGVtZW50OiB0YWcgPT4gL15taWNyby1hcHAvLnRlc3QodGFnKSxcbiAgICAgICAgfSxcbiAgICAgIH0sXG4gICAgfSksXG4gICAgLy8gaGF2ZSB0b1xuICAgIHZ1ZUpzeCh7XG4gICAgICBpc0N1c3RvbUVsZW1lbnQ6IHRhZyA9PiAvXm1pY3JvLWFwcC8udGVzdCh0YWcpLFxuICAgIH0pLFxuICAgIC8vIFx1NTkwNFx1NzQwNiBDb21tb25KUyBcdTZBMjFcdTU3NTdcdTVCRkNcdTUxRkFcbiAgICBjb21tb25qcygpLFxuICAgIC8vIFx1NjMwOVx1OTcwMFx1NUYxNVx1NTE2NU5haXZlVWlcdTRFMTRcdTgxRUFcdTUyQThcdTUyMUJcdTVFRkFcdTdFQzRcdTRFRjZcdTU4RjBcdTY2MEVcbiAgICBBdXRvSW1wb3J0KHtcbiAgICAgIGltcG9ydHM6IFsndnVlJywgJ3Z1ZS1yb3V0ZXInXSxcbiAgICAgIGR0czogJ3R5cGluZ3MvYXV0by1pbXBvcnQuZC50cycsXG4gICAgICBpZ25vcmU6IFsnUHJvcFR5cGUnXSxcbiAgICB9KSxcbiAgICAvLyBDb21wb25lbnRzKHtcbiAgICAvLyAgIHJlc29sdmVyczogW05haXZlVWlSZXNvbHZlcigpXSxcbiAgICAvLyAgIGR0czogJ3R5cGluZ3MvY29tcG9uZW50cy5kLnRzJyxcbiAgICAvLyAgIGluY2x1ZGU6IFsvXFwudnVlJC8sIC9cXC52dWVcXD92dWUvXSxcbiAgICAvLyB9KSxcbiAgICAvLyBzdHlsZWxpbnRQbHVnaW4oKSxcbiAgICB2aXN1YWxpemVyKHtcbiAgICAgIG9wZW46IHRydWUsXG4gICAgICBmaWxlbmFtZTogJ3Zpc3VhbGl6ZXIuaHRtbCcsIC8vXHU1MjA2XHU2NzkwXHU1NkZFXHU3NTFGXHU2MjEwXHU3Njg0XHU2NTg3XHU0RUY2XHU1NDBEXG4gICAgfSksXG4gICAgLy8gdml0ZS1wbHVnaW4taHRtbFxuICAgIC8vIEB0cy1pZ25vcmUgLSB2aXRlLXBsdWdpbi1odG1sIHR5cGUgaW5jb21wYXRpYmlsaXR5XG4gICAgY29uZmlnSHRtbFBsdWdpbih2aXRlRW52LCBpc0J1aWxkKSxcbiAgICAvLyB2dWUgMyBcdTc2ODQgVml0ZSBcdTYzRDJcdTRFRjZcdUZGMENcdTRFM0JcdTg5ODFcdTRGNUNcdTc1MjhcdTY2MkZcdTU3MjggPHNjcmlwdCBzZXR1cD5cdThCRURcdTZDRDVcdTdDRDZcdTRFMkRcdTYyNjlcdTVDNTVcdTY1MkZcdTYzMDFcdTVCOUFcdTRFNDlcdTdFQzRcdTRFRjZcdTc2ODQgbmFtZVx1NTQ4QyBpbmhlcml0QXR0cnNcdTVDNUVcdTYwMjdcdUZGMENcdTY1MkZcdTYzMDFcdThGODNcdTU5N0RcdTc2ODQgcHJvcHMgXHU3QzdCXHU1NzhCXHU1QkZDXHU1MTY1XHU2NTg3XHU0RUY2XHU4OUUzXHU2NzkwXG4gICAgdnVlU2V0dXBFeHRlbmQoKSxcbiAgXVxuXG4gIGlmIChpc0J1aWxkKSB7XG4gICAgLy8gcm9sbHVwLXBsdWdpbi1nemlwXG4gICAgdml0ZVBsdWdpbnMucHVzaChcbiAgICAgIGNvbmZpZ0NvbXByZXNzUGx1Z2luKFZJVEVfQlVJTERfQ09NUFJFU1MsIFZJVEVfQlVJTERfQ09NUFJFU1NfREVMRVRFX09SSUdJTl9GSUxFKVxuICAgIClcbiAgfVxuXG4gIHJldHVybiB2aXRlUGx1Z2luc1xufVxuIiwgImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCIvVXNlcnMvbGlqaWFuZ2t1bi9Eb2N1bWVudHMvY29kZS9zaXZpZXczLjAvU2lWaWV3L3Npdmlldy13ZWIvbWFpbi9zaXZpZXctY2VudGVyL2J1aWxkL3ZpdGUvcGx1Z2luXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCIvVXNlcnMvbGlqaWFuZ2t1bi9Eb2N1bWVudHMvY29kZS9zaXZpZXczLjAvU2lWaWV3L3Npdmlldy13ZWIvbWFpbi9zaXZpZXctY2VudGVyL2J1aWxkL3ZpdGUvcGx1Z2luL2h0bWwudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL1VzZXJzL2xpamlhbmdrdW4vRG9jdW1lbnRzL2NvZGUvc2l2aWV3My4wL1NpVmlldy9zaXZpZXctd2ViL21haW4vc2l2aWV3LWNlbnRlci9idWlsZC92aXRlL3BsdWdpbi9odG1sLnRzXCI7LyoqXG4gKiBQbHVnaW4gdG8gbWluaW1pemUgYW5kIHVzZSBlanMgdGVtcGxhdGUgc3ludGF4IGluIGluZGV4Lmh0bWwuXG4gKiBodHRwczovL2dpdGh1Yi5jb20vYW5uY3diL3ZpdGUtcGx1Z2luLWh0bWxcbiAqL1xuXG5pbXBvcnQgeyBjcmVhdGVIdG1sUGx1Z2luIH0gZnJvbSAndml0ZS1wbHVnaW4taHRtbCdcblxuaW1wb3J0IHBrZyBmcm9tICcuLi8uLi8uLi9wYWNrYWdlLmpzb24nXG5pbXBvcnQgeyBHTE9CX0NPTkZJR19GSUxFX05BTUUgfSBmcm9tICcuLi8uLi9jb25zdGFudCdcblxuZXhwb3J0IGZ1bmN0aW9uIGNvbmZpZ0h0bWxQbHVnaW4oZW52OiBWaXRlRW52LCBpc0J1aWxkOiBib29sZWFuKSB7XG4gIGNvbnN0IHsgVklURV9HTE9CX0FQUF9USVRMRSwgVklURV9QVUJMSUNfUEFUSCB9ID0gZW52XG5cbiAgY29uc3QgcGF0aCA9IFZJVEVfUFVCTElDX1BBVEguZW5kc1dpdGgoJy8nKSA/IFZJVEVfUFVCTElDX1BBVEggOiBgJHtWSVRFX1BVQkxJQ19QQVRIfS9gXG5cbiAgY29uc3QgZ2V0QXBwQ29uZmlnU3JjID0gKCkgPT4ge1xuICAgIHJldHVybiBgJHtwYXRoIHx8ICcvJ30ke0dMT0JfQ09ORklHX0ZJTEVfTkFNRX0/dj0ke3BrZy52ZXJzaW9ufS0ke25ldyBEYXRlKCkuZ2V0VGltZSgpfWBcbiAgfVxuXG4gIC8vIEB0cy1pZ25vcmUgLSB2aXRlLXBsdWdpbi1odG1sIHJldHVybnMgUGx1Z2luT3B0aW9uW10gbm90IFBsdWdpbltdXG4gIGNvbnN0IGh0bWxQbHVnaW4gPSBjcmVhdGVIdG1sUGx1Z2luKHtcbiAgICBtaW5pZnk6IGlzQnVpbGQsXG4gICAgaW5qZWN0OiB7XG4gICAgICAvLyBJbmplY3QgZGF0YSBpbnRvIGVqcyB0ZW1wbGF0ZVxuICAgICAgLy8gQHRzLWlnbm9yZSAtIHZpdGUtcGx1Z2luLWh0bWwgaW5qZWN0RGF0YSB0eXBlIGluY29tcGF0aWJpbGl0eVxuICAgICAgaW5qZWN0RGF0YToge1xuICAgICAgICB0aXRsZTogVklURV9HTE9CX0FQUF9USVRMRSxcbiAgICAgIH0sXG4gICAgICAvLyBFbWJlZCB0aGUgZ2VuZXJhdGVkIGFwcC5jb25maWcuanMgZmlsZVxuICAgICAgdGFnczogaXNCdWlsZFxuICAgICAgICA/IFtcbiAgICAgICAgICAgIHtcbiAgICAgICAgICAgICAgdGFnOiAnc2NyaXB0JyxcbiAgICAgICAgICAgICAgYXR0cnM6IHtcbiAgICAgICAgICAgICAgICBzcmM6IGdldEFwcENvbmZpZ1NyYygpLFxuICAgICAgICAgICAgICB9LFxuICAgICAgICAgICAgfSxcbiAgICAgICAgICBdXG4gICAgICAgIDogW10sXG4gICAgfSxcbiAgfSlcbiAgcmV0dXJuIGh0bWxQbHVnaW5cbn1cbiIsICJjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfZGlybmFtZSA9IFwiL1VzZXJzL2xpamlhbmdrdW4vRG9jdW1lbnRzL2NvZGUvc2l2aWV3My4wL1NpVmlldy9zaXZpZXctd2ViL21haW4vc2l2aWV3LWNlbnRlci9idWlsZC92aXRlL3BsdWdpblwiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiL1VzZXJzL2xpamlhbmdrdW4vRG9jdW1lbnRzL2NvZGUvc2l2aWV3My4wL1NpVmlldy9zaXZpZXctd2ViL21haW4vc2l2aWV3LWNlbnRlci9idWlsZC92aXRlL3BsdWdpbi9jb21wcmVzcy50c1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9pbXBvcnRfbWV0YV91cmwgPSBcImZpbGU6Ly8vVXNlcnMvbGlqaWFuZ2t1bi9Eb2N1bWVudHMvY29kZS9zaXZpZXczLjAvU2lWaWV3L3Npdmlldy13ZWIvbWFpbi9zaXZpZXctY2VudGVyL2J1aWxkL3ZpdGUvcGx1Z2luL2NvbXByZXNzLnRzXCI7LyoqXG4gKiBVc2VkIHRvIHBhY2thZ2UgYW5kIG91dHB1dCBnemlwLiBOb3RlIHRoYXQgdGhpcyBkb2VzIG5vdCB3b3JrIHByb3Blcmx5IGluIFZpdGUsIHRoZSBzcGVjaWZpYyByZWFzb24gaXMgc3RpbGwgYmVpbmcgaW52ZXN0aWdhdGVkXG4gKiBodHRwczovL2dpdGh1Yi5jb20vYW5uY3diL3ZpdGUtcGx1Z2luLWNvbXByZXNzaW9uXG4gKi9cbmltcG9ydCB0eXBlIHsgUGx1Z2luIH0gZnJvbSAndml0ZSdcblxuaW1wb3J0IGNvbXByZXNzUGx1Z2luIGZyb20gJ3ZpdGUtcGx1Z2luLWNvbXByZXNzaW9uJ1xuXG5leHBvcnQgZnVuY3Rpb24gY29uZmlnQ29tcHJlc3NQbHVnaW4oXG4gIGNvbXByZXNzOiAnZ3ppcCcgfCAnYnJvdGxpJyB8ICdub25lJyxcbiAgZGVsZXRlT3JpZ2luRmlsZSA9IGZhbHNlXG4pOiBQbHVnaW4gfCBQbHVnaW5bXSB7XG4gIGNvbnN0IGNvbXByZXNzTGlzdCA9IGNvbXByZXNzLnNwbGl0KCcsJylcblxuICBjb25zdCBwbHVnaW5zOiBQbHVnaW5bXSA9IFtdXG5cbiAgaWYgKGNvbXByZXNzTGlzdC5pbmNsdWRlcygnZ3ppcCcpKSB7XG4gICAgcGx1Z2lucy5wdXNoKFxuICAgICAgY29tcHJlc3NQbHVnaW4oe1xuICAgICAgICBleHQ6ICcuZ3onLFxuICAgICAgICBkZWxldGVPcmlnaW5GaWxlLFxuICAgICAgfSlcbiAgICApXG4gIH1cbiAgaWYgKGNvbXByZXNzTGlzdC5pbmNsdWRlcygnYnJvdGxpJykpIHtcbiAgICBwbHVnaW5zLnB1c2goXG4gICAgICBjb21wcmVzc1BsdWdpbih7XG4gICAgICAgIGV4dDogJy5icicsXG4gICAgICAgIGFsZ29yaXRobTogJ2Jyb3RsaUNvbXByZXNzJyxcbiAgICAgICAgZGVsZXRlT3JpZ2luRmlsZSxcbiAgICAgIH0pXG4gICAgKVxuICB9XG4gIHJldHVybiBwbHVnaW5zXG59XG4iXSwKICAibWFwcGluZ3MiOiAiO0FBQ0EsU0FBUyxlQUFlO0FBQ3hCLE9BQU8sVUFBVTtBQUNqQixPQUFPLFFBQVE7OztBQ0hmO0FBQUEsRUFDRSxNQUFRO0FBQUEsRUFDUixTQUFXO0FBQUEsRUFDWCxTQUFXO0FBQUEsRUFDWCxNQUFRO0FBQUEsRUFDUixTQUFXO0FBQUEsSUFDVCxLQUFPO0FBQUEsSUFDUCxPQUFTO0FBQUEsSUFDVCxTQUFXO0FBQUEsSUFDWCxNQUFRO0FBQUEsSUFDUixRQUFVO0FBQUEsRUFDWjtBQUFBLEVBQ0EsY0FBZ0I7QUFBQSxJQUNkLHdCQUF3QjtBQUFBLElBQ3hCLGdCQUFnQjtBQUFBLElBQ2hCLGtCQUFrQjtBQUFBLElBQ2xCLGtCQUFrQjtBQUFBLElBQ2xCLHFCQUFxQjtBQUFBLElBQ3JCLHFCQUFxQjtBQUFBLElBQ3JCLG9CQUFvQjtBQUFBLElBQ3BCLGdCQUFnQjtBQUFBLElBQ2hCLE9BQVM7QUFBQSxJQUNULGFBQWE7QUFBQSxJQUNiLFNBQVc7QUFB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QVcsSUFBSTtBQUN2RSxRQUFNLFVBQVUsWUFBWTtBQUU1QixTQUFPO0FBQUEsSUFDTCxNQUFNO0FBQUEsSUFDTixTQUFTLENBQUM7QUFBQSxJQUNWLFNBQVM7QUFBQSxNQUNQLE9BQU87QUFBQSxRQUNMO0FBQUEsVUFDRSxNQUFNO0FBQUEsVUFDTixhQUFhLFlBQVksU0FBUyxJQUFJO0FBQUEsUUFDeEM7QUFBQSxRQUNBO0FBQUEsVUFDRSxNQUFNO0FBQUEsVUFDTixhQUFhLFlBQVksS0FBSyxJQUFJO0FBQUEsUUFDcEM7QUFBQSxNQUNGO0FBQUEsTUFDQSxRQUFRLENBQUMsS0FBSztBQUFBLE1BQ2QsWUFBWSxDQUFDLFFBQVEsT0FBTyxPQUFPLFFBQVEsUUFBUSxPQUFPO0FBQUEsSUFDNUQ7QUFBQSxJQUNBLFFBQVE7QUFBQSxNQUNOLGNBQWMsS0FBSyxVQUFVLFlBQVk7QUFBQSxJQUMzQztBQUFBLElBQ0EsU0FBUyxrQkFBa0IsU0FBUyxPQUFPO0FBQUEsSUFDM0MsUUFBUTtBQUFBLE1BQ04sU0FBUztBQUFBLFFBQ1AsK0JBQStCO0FBQUEsTUFDakM7QUFBQSxNQUNBLE1BQU07QUFBQSxNQUNOLE1BQU07QUFBQSxNQUNOLE1BQU0sVUFBVSxXQUFXLENBQUMsSUFBSSxTQUFTO0FBQUEsTUFDekMsT0FBTyxZQUFZLFVBQVU7QUFBQSxJQUMvQjtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUE7QUFBQTtBQUFBO0FBQUEsSUFjQSxPQUFPO0FBQUEsTUFDTCxRQUFRO0FBQUEsTUFDUixXQUFXO0FBQUEsTUFDWCxRQUFRO0FBQUEsTUFDUixRQUFRO0FBQUEsTUFDUixlQUFlO0FBQUEsUUFDYixVQUFVO0FBQUEsVUFDUixlQUFlO0FBQUEsVUFDZixjQUFjO0FBQUEsVUFDZCxlQUFlO0FBQUEsUUFDakI7QUFBQSxNQUNGO0FBQUEsTUFDQSx1QkFBdUI7QUFBQSxNQUN2QixlQUFlO0FBQUEsUUFDYixRQUFRO0FBQUEsVUFDTixhQUFhLElBQUk7QUFDZixnQkFBSSxHQUFHLFNBQVMsc0JBQXNCLEdBQUc7QUFDdkMsb0JBQU0sUUFBUSxHQUFHLFNBQVMsRUFBRSxNQUFNLGVBQWUsRUFBRSxDQUFDLEVBQUUsTUFBTSxHQUFHO0FBQy9ELHFCQUFPLEdBQUcsTUFBTSxDQUFDLENBQUMsSUFBSSxNQUFNLENBQUMsQ0FBQztBQUFBLFlBQ2hDO0FBQ0EsZ0JBQUksR0FBRyxTQUFTLGNBQWMsR0FBRztBQUMvQixxQkFBTyxHQUFHLFNBQVMsRUFBRSxNQUFNLGVBQWUsRUFBRSxDQUFDLEVBQUUsTUFBTSxHQUFHLEVBQUUsQ0FBQyxFQUFFLFNBQVM7QUFBQSxZQUN4RTtBQUFBLFVBQ0Y7QUFBQSxRQUNGO0FBQUEsTUFDRjtBQUFBLElBQ0Y7QUFBQSxJQUNBLFdBQVc7QUFBQSxFQUNiO0FBQ0Y7IiwKICAibmFtZXMiOiBbInBhdGgiLCAicGF0aCIsICJuYW1lIl0KfQo=
