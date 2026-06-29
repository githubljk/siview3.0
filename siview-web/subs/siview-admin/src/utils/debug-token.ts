/**
 * Token调试工具
 * 用于诊断用户管理页面未授权问题
 */

export function debugTokenInfo() {
  const tokenKey = 'SIVIEW_BASE__ACCESS_TOKEN'
  const token = localStorage.getItem(tokenKey)

  console.group('🔍 Token Debug Information')
  console.log('📱 AppKey:', 'siview-base')
  console.log('🔑 Token Key:', tokenKey)
  console.log('✅ Token Exists:', !!token)
  console.log('📏 Token Length:', token ? token.length : 0)
  console.log('💡 Token Preview:', token ? `${token.substring(0, 30)}...` : 'N/A')
  console.log('⏰ Token Storage Time:', localStorage.getItem(`${tokenKey}__expire`))

  // 列出所有localStorage中的token相关key
  const allKeys = Object.keys(localStorage).filter(
    k => k.includes('TOKEN') || k.includes('token') || k.includes('ACCESS')
  )

  console.log('📋 All Token-Related Keys:', allKeys)
  allKeys.forEach(key => {
    const value = localStorage.getItem(key)
    console.log(
      `  - ${key}:`,
      value ? `${value.substring(0, 20)}... (${value.length} chars)` : 'N/A'
    )
  })

  // 检查登录状态
  const loginSign = localStorage.getItem('LOGIN_SIGN')
  console.log('🔐 Login Sign Exists:', !!loginSign)

  // 检查用户信息
  const userInfo = localStorage.getItem('USERINFO')
  console.log('👤 User Info Exists:', !!userInfo)

  console.groupEnd()

  return {
    tokenKey,
    tokenExists: !!token,
    tokenLength: token ? token.length : 0,
    loginSignExists: !!loginSign,
    userInfoExists: !!userInfo,
    allTokenKeys: allKeys,
  }
}

export function checkRequestHeaders() {
  console.group('🌐 Request Headers Check')
  console.log('提示: 在浏览器开发者工具的 Network 标签中查看请求头')
  console.log('应该包含: Authorization: bearer <your-token>')
  console.groupEnd()
}

export function commonDebugSteps() {
  console.group('🔧 常见问题排查步骤')
  console.log('1. 检查浏览器控制台是否有错误信息')
  console.log('2. 检查 Network 标签中请求的 Authorization 头')
  console.log('3. 检查 localStorage 中是否有 SIVIEW_BASE__ACCESS_TOKEN')
  console.log('4. 检查用户是否已正确登录')
  console.log('5. 检查 token 是否过期')
  console.log('6. 尝试重新登录')
  console.groupEnd()
}

// 在控制台运行 debugTokenInfo() 来查看token信息
if (typeof window !== 'undefined') {
  ;(window as any).debugTokenInfo = debugTokenInfo
  ;(window as any).checkRequestHeaders = checkRequestHeaders
  ;(window as any).commonDebugSteps = commonDebugSteps
}
