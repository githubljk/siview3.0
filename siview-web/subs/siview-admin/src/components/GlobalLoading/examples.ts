/**
 * GlobalLoading 使用示例
 *
 * 本文件展示了 GlobalLoading 组件的各种使用场景
 */

// ==================== 1. 基础使用 ====================

/**
 * 示例 1: 最简单的使用方式
 */
function example1() {
  // 开始加载
  window.$loading.start();

  // 模拟异步操作
  setTimeout(() => {
    window.$loading.stop();
  }, 2000);
}

/**
 * 示例 2: 自定义提示文字
 */
function example2() {
  window.$loading.start('正在处理中...');

  setTimeout(() => {
    window.$loading.stop();
  }, 2000);
}

// ==================== 2. 异步操作 ====================

/**
 * 示例 3: 在异步函数中使用（推荐）
 */
async function fetchData() {
  window.$loading.start('正在获取数据...');
  try {
    const response = await fetch('/api/data');
    const data = await response.json();
    console.log('数据获取成功', data);
    window.$message?.success('数据加载完成');
    return data;
  } catch (error) {
    console.error('数据获取失败', error);
    window.$message?.error('数据加载失败');
    throw error;
  } finally {
    window.$loading.stop();
  }
}

/**
 * 示例 4: 表单提交
 */
async function submitForm(formData: any) {
  window.$loading.start('正在提交表单...');
  try {
    const result = await api.submitForm(formData);
    window.$message?.success('提交成功');
    return result;
  } catch (error) {
    window.$message?.error('提交失败，请重试');
    throw error;
  } finally {
    window.$loading.stop();
  }
}

// ==================== 3. 实际业务场景 ====================

/**
 * 示例 5: 用户登录
 */
async function handleLogin(username: string, password: string) {
  window.$loading.start('正在登录...');
  try {
    const result = await api.login({ username, password });
    window.$message?.success('登录成功');
    return result;
  } catch (error) {
    window.$message?.error('登录失败，请检查用户名和密码');
    throw error;
  } finally {
    window.$loading.stop();
  }
}

/**
 * 示例 6: 用户退出
 */
async function handleLogout() {
  window.$loading.start('正在退出登录...');
  try {
    await api.logout();
    window.$message?.success('已成功退出');
    router.push('/login');
  } catch (error) {
    window.$message?.error('退出失败');
  } finally {
    window.$loading.stop();
  }
}

/**
 * 示例 7: 文件上传
 */
async function uploadFile(file: File) {
  window.$loading.start(`正在上传: ${file.name}`);
  try {
    const result = await api.uploadFile(file);
    window.$message?.success('上传成功');
    return result;
  } catch (error) {
    window.$message?.error('上传失败，请重试');
    throw error;
  } finally {
    window.$loading.stop();
  }
}

/**
 * 示例 8: 文件下载
 */
async function downloadFile(fileId: string) {
  window.$loading.start('正在准备下载...');
  try {
    const blob = await api.downloadFile(fileId);
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'downloaded-file.txt';
    a.click();
    window.URL.revokeObjectURL(url);
    window.$message?.success('下载已开始');
  } catch (error) {
    window.$message?.error('下载失败');
    throw error;
  } finally {
    window.$loading.stop();
  }
}

/**
 * 示例 9: 批量删除
 */
async function batchDelete(ids: number[]) {
  window.$loading.start(`正在删除 ${ids.length} 条数据...`);
  try {
    await api.batchDelete(ids);
    window.$message?.success(`成功删除 ${ids.length} 条数据`);
  } catch (error) {
    window.$message?.error('删除失败');
    throw error;
  } finally {
    window.$loading.stop();
  }
}

/**
 * 示例 10: 数据导出
 */
async function exportData(params: any) {
  window.$loading.start('正在生成导出文件...');
  try {
    const file = await api.exportData(params);
    window.$message?.success('导出成功');
    return file;
  } catch (error) {
    window.$message?.error('导出失败');
    throw error;
  } finally {
    window.$loading.stop();
  }
}

// ==================== 4. Vue 组件中的使用 ====================

/**
 * 示例 11: Vue 3 Composition API
 */
<script setup lang="ts">
import { ref } from 'vue';

const loading = ref(false);
const data = ref([]);

const loadData = async () => {
  window.$loading.start('正在加载数据...');
  try {
    const response = await api.getData();
    data.value = response.data;
    window.$message?.success('加载成功');
  } catch (error) {
    window.$message?.error('加载失败');
  } finally {
    window.$loading.stop();
  }
};
</script>

/**
 * 示例 12: 在事件处理中使用
 */
<script setup lang="ts">
const handleSave = async () => {
  window.$loading.start('正在保存...');
  try {
    await saveData();
    window.$message?.success('保存成功');
  } catch (error) {
    window.$message?.error('保存失败');
  } finally {
    window.$loading.stop();
  }
};

const handleDelete = async (id: number) => {
  window.$loading.start('正在删除...');
  try {
    await deleteData(id);
    window.$message?.success('删除成功');
  } catch (error) {
    window.$message?.error('删除失败');
  } finally {
    window.$loading.stop();
  }
};
</script>

// ==================== 5. 高级用法 ====================

/**
 * 示例 13: 多个异步操作
 */
async function processMultipleTasks() {
  window.$loading.start('正在处理中...');
  try {
    await Promise.all([
      task1(),
      task2(),
      task3(),
    ]);
    window.$message?.success('所有任务完成');
  } catch (error) {
    window.$message?.error('处理失败');
    throw error;
  } finally {
    window.$loading.stop();
  }
}

/**
 * 示例 14: 条件性加载
 */
async function loadDataWithCondition(shouldLoad: boolean) {
  if (shouldLoad) {
    window.$loading.start('正在加载...');
    try {
      const data = await fetchData();
      return data;
    } finally {
      window.$loading.stop();
    }
  } else {
    return getCachedData();
  }
}

/**
 * 示例 15: 动态提示文字
 */
async function processSteps() {
  const steps = [
    { name: '步骤1', duration: 1000 },
    { name: '步骤2', duration: 2000 },
    { name: '步骤3', duration: 1500 },
  ];

  window.$loading.start('开始处理...');
  try {
    for (const step of steps) {
      window.$loading.start(`正在执行: ${step.name}`);
      await new Promise(resolve => setTimeout(resolve, step.duration));
    }
    window.$message?.success('处理完成');
  } finally {
    window.$loading.stop();
  }
}

// ==================== 6. 错误处理 ====================

/**
 * 示例 16: 带重试的异步操作
 */
async function fetchDataWithRetry(maxRetries = 3) {
  let lastError: any;

  for (let i = 0; i < maxRetries; i++) {
    window.$loading.start(`正在加载数据... (第 ${i + 1} 次尝试)`);
    try {
      const data = await api.getData();
      window.$message?.success('数据加载成功');
      return data;
    } catch (error) {
      lastError = error;
      console.warn(`第 ${i + 1} 次尝试失败`, error);
    } finally {
      window.$loading.stop();
    }
  }

  window.$message?.error('数据加载失败，请稍后重试');
  throw lastError;
}

// ==================== 注意事项 ====================

/**
 * ❌ 错误示例 1: 忘记调用 stop()
 */
function badExample1() {
  window.$loading.start();
  await doSomething();
  // 忘记调用 stop()，loading 会一直显示
}

/**
 * ✅ 正确示例 1: 使用 finally 确保 stop() 被调用
 */
function goodExample1() {
  window.$loading.start();
  try {
    await doSomething();
  } finally {
    window.$loading.stop();
  }
}

/**
 * ❌ 错误示例 2: 在循环中频繁调用 start/stop
 */
async function badExample2() {
  for (const item of items) {
    window.$loading.start(`处理: ${item.name}`);
    await processItem(item);
    window.$loading.stop();
  }
}

/**
 * ✅ 正确示例 2: 在循环外调用一次 start/stop
 */
async function goodExample2() {
  window.$loading.start('正在批量处理...');
  try {
    for (const item of items) {
      await processItem(item);
    }
    window.$message?.success('处理完成');
  } finally {
    window.$loading.stop();
  }
}

// ==================== 工具函数 ====================

/**
 * 包装异步函数，自动处理 loading
 */
function withLoading<T>(
  asyncFn: () => Promise<T>,
  message = '加载中...'
): Promise<T> {
  window.$loading.start(message);
  return asyncFn()
    .finally(() => {
      window.$loading.stop();
    });
}

/**
 * 使用示例
 */
const data = await withLoading(() => api.getData(), '获取数据中...');