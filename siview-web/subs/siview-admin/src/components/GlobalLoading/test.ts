/**
 * GlobalLoading 组件测试示例
 *
 * 本文件用于测试 GlobalLoading 组件的各种功能
 * 可以在浏览器控制台中执行这些代码来测试组件
 */

// ==================== 基础功能测试 ====================

/**
 * 测试 1: 基本显示和隐藏
 */
function test1() {
  console.log('测试 1: 基本 start/stop')
  window.$loading.start()
  setTimeout(() => {
    window.$loading.stop()
    console.log('测试 1 完成')
  }, 2000)
}

/**
 * 测试 2: 自定义提示文字
 */
function test2() {
  console.log('测试 2: 自定义提示文字')
  window.$loading.start('这是一个自定义提示文字')
  setTimeout(() => {
    window.$loading.stop()
    console.log('测试 2 完成')
  }, 3000)
}

/**
 * 测试 3: 多次 start 和 stop
 */
function test3() {
  console.log('测试 3: 多次 start/stop')
  window.$loading.start('第一次加载')
  setTimeout(() => {
    window.$loading.stop()
    setTimeout(() => {
      window.$loading.start('第二次加载')
      setTimeout(() => {
        window.$loading.stop()
        console.log('测试 3 完成')
      }, 2000)
    }, 500)
  }, 2000)
}

// ==================== 异步操作测试 ====================

/**
 * 测试 4: 模拟 API 请求
 */
function test4() {
  console.log('测试 4: 模拟 API 请求')
  window.$loading.start('正在获取数据...')
  new Promise(resolve => {
    setTimeout(resolve, 3000)
  }).then(() => {
    window.$loading.stop()
    window.$message?.success('数据获取成功')
    console.log('测试 4 完成')
  })
}

/**
 * 测试 5: 模拟错误处理
 */
function test5() {
  console.log('测试 5: 错误处理')
  window.$loading.start('正在处理...')
  new Promise((_, reject) => {
    setTimeout(() => reject(new Error('处理失败')), 2000)
  })
    .then(() => {
      window.$loading.stop()
    })
    .catch(error => {
      console.error(error)
      window.$message?.error('处理失败')
      window.$loading.stop()
      console.log('测试 5 完成')
    })
}

/**
 * 测试 6: 使用 finally 确保 stop
 */
function test6() {
  console.log('测试 6: finally 块测试')
  window.$loading.start('正在执行...')
  new Promise(resolve => {
    setTimeout(resolve, 2000)
  })
    .then(() => {
      console.log('操作完成')
    })
    .finally(() => {
      window.$loading.stop()
      console.log('测试 6 完成')
    })
}

// ==================== 边界情况测试 ====================

/**
 * 测试 7: 快速连续调用
 */
function test7() {
  console.log('测试 7: 快速连续调用')
  for (let i = 0; i < 5; i++) {
    window.$loading.start(`第 ${i + 1} 次加载`)
    setTimeout(() => {
      window.$loading.stop()
    }, 500)
  }
  console.log('测试 7 完成')
}

/**
 * 测试 8: 长时间加载
 */
function test8() {
  console.log('测试 8: 长时间加载（10秒）')
  window.$loading.start('这是一个长时间操作...')
  setTimeout(() => {
    window.$loading.stop()
    window.$message?.success('长时间操作完成')
    console.log('测试 8 完成')
  }, 10000)
}

/**
 * 测试 9: 短时间加载
 */
function test9() {
  console.log('测试 9: 短时间加载（0.1秒）')
  window.$loading.start('快速操作...')
  setTimeout(() => {
    window.$loading.stop()
    console.log('测试 9 完成')
  }, 100)
}

// ==================== 集成测试 ====================

/**
 * 测试 10: 模拟完整用户操作流程
 */
async function test10() {
  console.log('测试 10: 完整用户操作流程')

  // 步骤 1: 登录
  window.$loading.start('正在登录...')
  await new Promise(resolve => setTimeout(resolve, 1500))
  window.$loading.stop()
  window.$message?.success('登录成功')

  // 步骤 2: 加载用户信息
  await new Promise(resolve => setTimeout(resolve, 500))
  window.$loading.start('正在加载用户信息...')
  await new Promise(resolve => setTimeout(resolve, 1000))
  window.$loading.stop()

  // 步骤 3: 加载数据列表
  await new Promise(resolve => setTimeout(resolve, 500))
  window.$loading.start('正在加载数据列表...')
  await new Promise(resolve => setTimeout(resolve, 2000))
  window.$loading.stop()
  window.$message?.success('数据加载完成')

  console.log('测试 10 完成')
}

// ==================== 性能测试 ====================

/**
 * 测试 11: 性能测试 - 100 次 start/stop
 */
function test11() {
  console.log('测试 11: 性能测试（100次）')
  const start = performance.now()

  for (let i = 0; i < 100; i++) {
    window.$loading.start()
    window.$loading.stop()
  }

  const end = performance.now()
  console.log(`100 次 start/stop 耗时: ${end - start}ms`)
  console.log('测试 11 完成')
}

// ==================== 辅助函数 ====================

/**
 * 运行所有测试
 */
function runAllTests() {
  console.log('==================== 开始运行所有测试 ====================')

  const tests = [
    { name: '测试 1', fn: test1, delay: 3000 },
    { name: '测试 2', fn: test2, delay: 4000 },
    { name: '测试 3', fn: test3, delay: 5000 },
    { name: '测试 4', fn: test4, delay: 4000 },
    { name: '测试 5', fn: test5, delay: 3000 },
    { name: '测试 6', fn: test6, delay: 3000 },
    { name: '测试 7', fn: test7, delay: 1000 },
    { name: '测试 8', fn: test8, delay: 11000 },
    { name: '测试 9', fn: test9, delay: 500 },
    { name: '测试 10', fn: test10, delay: 6000 },
    { name: '测试 11', fn: test11, delay: 500 },
  ]

  let delay = 0
  tests.forEach(test => {
    setTimeout(() => {
      console.log(`\n==================== ${test.name} ====================`)
      test.fn()
    }, delay)
    delay += test.delay
  })

  setTimeout(() => {
    console.log('\n==================== 所有测试完成 ====================')
  }, delay)
}

/**
 * 显示可用测试列表
 */
function showTests() {
  console.log('\n==================== 可用测试列表 ====================')
  console.log('test1()  - 基本 start/stop')
  console.log('test2()  - 自定义提示文字')
  console.log('test3()  - 多次 start/stop')
  console.log('test4()  - 模拟 API 请求')
  console.log('test5()  - 错误处理')
  console.log('test6()  - finally 块测试')
  console.log('test7()  - 快速连续调用')
  console.log('test8()  - 长时间加载')
  console.log('test9()  - 短时间加载')
  console.log('test10() - 完整用户操作流程')
  console.log('test11() - 性能测试')
  console.log('runAllTests() - 运行所有测试')
  console.log('showTests() - 显示此列表')
  console.log('====================================================\n')
}

// ==================== 导出到全局（方便测试） ====================

if (typeof window !== 'undefined') {
  ;(window as any).loadingTests = {
    test1,
    test2,
    test3,
    test4,
    test5,
    test6,
    test7,
    test8,
    test9,
    test10,
    test11,
    runAllTests,
    showTests,
  }

  console.log('GlobalLoading 测试工具已加载！')
  console.log('输入 showTests() 查看可用测试')
  console.log('输入 runAllTests() 运行所有测试')
}
