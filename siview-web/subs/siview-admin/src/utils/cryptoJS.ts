import CryptoJS from 'crypto-js'

// 对用户登陆密码进行加密传送

export function encryptPassword(password: string, secretKey: string) {
  // 确保 CryptoJS 已加载
  if (typeof CryptoJS === 'undefined') {
    throw new Error('CryptoJS library is not loaded')
  }

  // AES-CBC 加密，IV 随机 16 字节，密文格式：Base64(IV + cipherText)
  const iv = CryptoJS.lib.WordArray.random(16)
  const key = CryptoJS.enc.Utf8.parse(secretKey)
  const encrypted = CryptoJS.AES.encrypt(password, key, {
    iv: iv,
    mode: CryptoJS.mode.CBC,
    padding: CryptoJS.pad.Pkcs7,
  })

  // 拼接 IV + 密文，再 Base64
  const ivAndCipher = iv.clone().concat(encrypted.ciphertext)
  const encryptedPassword = CryptoJS.enc.Base64.stringify(ivAndCipher)

  return encryptedPassword
}

// // 使用示例
// try {
//   const password = 'A1111111'
//   const secretKey = 'saic_siview_2026'
//   const result = encryptPassword(password, secretKey)

//   // 如果要设置到环境变量（如Postman中）
//   // pm.environment.set("encryptedPassword", result);
// } catch (error) {
//   console.error('加密失败:', error.message)
// }
