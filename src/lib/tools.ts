export interface Tool {
  name: string;
  description: string;
  icon: string;
  path: string;
}

export interface Category {
  name: string;
  icon: string;
  tools: Tool[];
}

export const categories: Category[] = [
  {
    name: "文本工具",
    icon: "✏️",
    tools: [
      { name: "字数统计", description: "统计字符数、单词数、行数，支持中英文", icon: "🔢", path: "/tools/word-counter" },
      { name: "大小写转换", description: "文本大小写、驼峰、下划线等格式转换", icon: "🔤", path: "/tools/case-converter" },
      { name: "文本对比", description: "对比两段文本的差异，高亮显示不同之处", icon: "📄", path: "/tools/text-diff" },
      { name: "CSV 转 JSON", description: "粘贴 CSV 文本快速转换为 JSON 格式", icon: "📊", path: "/tools/csv-to-json" },
      { name: "文本去重/排序", description: "按行去重、排序、去空行，快速整理文本", icon: "📑", path: "/tools/text-sort" },
      { name: "JSON ↔ YAML", description: "JSON 与 YAML 格式互相转换", icon: "🔀", path: "/tools/json-yaml" },
      { name: "转义工具", description: "HTML/URL/JS 特殊字符转义与反转义", icon: "🛡️", path: "/tools/escape-tool" },
    ],
  },
  {
    name: "开发工具",
    icon: "💻",
    tools: [
      { name: "JSON 格式化", description: "JSON 美化、压缩、校验，支持语法高亮", icon: "📋", path: "/tools/json-formatter" },
      { name: "Base64 编解码", description: "Base64 编码与解码，支持文本和文件", icon: "🔐", path: "/tools/base64" },
      { name: "URL 编解码", description: "URL 编码与解码转换", icon: "🔗", path: "/tools/url-encoder" },
      { name: "正则测试", description: "在线正则表达式测试与匹配高亮", icon: "🎯", path: "/tools/regex-tester" },
      { name: "日志高亮", description: "粘贴日志自动识别级别并高亮显示", icon: "📜", path: "/tools/log-highlighter" },
      { name: "JSON Path 查询", description: "使用 JSONPath 语法查询 JSON 数据", icon: "🔎", path: "/tools/json-path" },
      { name: "HTTP 状态码", description: "HTTP 状态码速查表，含说明和使用场景", icon: "📡", path: "/tools/http-status" },
      { name: "Cron 表达式", description: "Cron 表达式可视化编辑和解读", icon: "⏱️", path: "/tools/cron-parser" },
      { name: "JSON → TypeScript", description: "将 JSON 数据自动转换为 TypeScript 类型定义", icon: "🏷️", path: "/tools/json-to-ts" },
      { name: "SQL 格式化", description: "SQL 语句美化、压缩，支持关键字高亮", icon: "🗃️", path: "/tools/sql-formatter" },
      { name: "HTML 实时预览", description: "在线编辑 HTML/CSS/JS 并实时预览效果", icon: "🌐", path: "/tools/html-preview" },
      { name: "AI Token 计数器", description: "估算文本在 GPT/Claude 等模型中的 Token 数", icon: "🤖", path: "/tools/token-counter" },
      { name: "AI Agent 构建器", description: "设计 Agent 角色、流程、工具并生成提示词配置", icon: "🧠", path: "/tools/agent-builder" },
      { name: "CIDR/子网计算", description: "CIDR 地址解析、子网掩码与 IP 范围计算", icon: "🌐", path: "/tools/cidr-calculator" },
    ],
  },
  {
    name: "转换工具",
    icon: "🔄",
    tools: [
      { name: "颜色转换", description: "HEX、RGB、HSL 颜色格式互转与预览", icon: "🎨", path: "/tools/color-converter" },
      { name: "进制转换", description: "二进制、八进制、十进制、十六进制互转", icon: "🔢", path: "/tools/number-base" },
      { name: "Markdown 预览", description: "实时 Markdown 编辑与预览", icon: "📝", path: "/tools/markdown-preview" },
      { name: "单位换算", description: "长度、重量、温度、面积等常用单位换算", icon: "📏", path: "/tools/unit-converter" },
      { name: "JSON → CSV", description: "将 JSON 数组转换为 CSV 格式并下载", icon: "📊", path: "/tools/json-to-csv" },
    ],
  },
  {
    name: "生成工具",
    icon: "⚡",
    tools: [
      { name: "UUID 生成器", description: "批量生成 UUID v4，一键复制", icon: "🆔", path: "/tools/uuid-generator" },
      { name: "密码生成器", description: "自定义长度和字符类型的安全密码生成", icon: "🔑", path: "/tools/password-generator" },
      { name: "Lorem Ipsum", description: "生成占位文本，支持中英文", icon: "📝", path: "/tools/lorem-ipsum" },
      { name: "二维码生成", description: "输入文本或 URL 生成二维码图片", icon: "📱", path: "/tools/qrcode" },
      { name: "占位图生成", description: "生成自定义尺寸和颜色的占位图片", icon: "🖼️", path: "/tools/placeholder-image" },
      { name: "Emoji 搜索", description: "搜索和浏览 Emoji 表情，一键复制", icon: "😀", path: "/tools/emoji-search" },
      { name: "SVG 图标编辑", description: "在线编辑和预览 SVG 代码，调整样式", icon: "✏️", path: "/tools/svg-editor" },
    ],
  },
  {
    name: "加密解密",
    icon: "🔒",
    tools: [
      { name: "Hash 计算", description: "SHA-1、SHA-256、SHA-512 等哈希值计算", icon: "🧮", path: "/tools/hash" },
      { name: "JWT 解析", description: "解码并查看 JWT Token 的 Header 和 Payload", icon: "🎫", path: "/tools/jwt-decoder" },
      { name: "AES 加密/解密", description: "AES-CBC 模式加密解密，支持自定义 Key 和 IV", icon: "🔐", path: "/tools/aes" },
      { name: "RSA 密钥生成", description: "在线生成 RSA 公钥/私钥对", icon: "🗝️", path: "/tools/rsa-keygen" },
      { name: "摩尔斯电码", description: "文本与摩尔斯电码互转，支持播放音频", icon: "📡", path: "/tools/morse-code" },
      { name: "文件哈希校验", description: "计算文件的 MD5/SHA 哈希值用于完整性校验", icon: "📁", path: "/tools/file-hash" },
    ],
  },
  {
    name: "时间工具",
    icon: "🕐",
    tools: [
      { name: "时间戳转换", description: "Unix 时间戳与日期时间互转", icon: "⏰", path: "/tools/timestamp" },
      { name: "世界时钟", description: "全球主要城市实时时间对照", icon: "🌍", path: "/tools/world-clock" },
      { name: "日期计算", description: "计算日期差、加减天数、倒计时等", icon: "📅", path: "/tools/date-calculator" },
      { name: "万年历", description: "公历农历对照，节日节气标注", icon: "🗓️", path: "/tools/calendar" },
      { name: "备忘提醒", description: "创建备忘录，支持到期浏览器通知提醒", icon: "📋", path: "/tools/notes" },
    ],
  },
  {
    name: "图片工具",
    icon: "🖼️",
    tools: [
      { name: "图片压缩", description: "在线无损/有损压缩，不上传服务器", icon: "📦", path: "/tools/image-compress" },
      { name: "图片转 Base64", description: "图片与 Base64 字符串互转", icon: "🖼️", path: "/tools/image-to-base64" },
      { name: "图片裁剪", description: "在线裁剪图片，自定义尺寸和比例", icon: "✂️", path: "/tools/image-crop" },
      { name: "图片格式转换", description: "JPG、PNG、WebP 格式互转", icon: "🔄", path: "/tools/image-convert" },
      { name: "图片水印", description: "给图片添加文字水印", icon: "💧", path: "/tools/image-watermark" },
      { name: "图片拼接", description: "多张图片横向或纵向拼接", icon: "🧩", path: "/tools/image-merge" },
      { name: "Favicon 生成", description: "上传图片生成多尺寸 Favicon", icon: "⭐", path: "/tools/favicon-generator" },
    ],
  },
  {
    name: "多媒体",
    icon: "🎵",
    tools: [
      { name: "文字转语音", description: "使用浏览器语音合成 API 将文字朗读出来", icon: "🔊", path: "/tools/text-to-speech" },
      { name: "视频转 GIF", description: "上传视频片段转换为 GIF 动图", icon: "🎬", path: "/tools/video-to-gif" },
    ],
  },
  {
    name: "计算工具",
    icon: "📐",
    tools: [
      { name: "科学计算器", description: "支持三角函数、对数、幂运算的科学计算器", icon: "🔬", path: "/tools/calculator" },
      { name: "百分比计算", description: "百分比增减、占比、变化率等常用计算", icon: "💯", path: "/tools/percentage" },
      { name: "房贷计算器", description: "等额本息/等额本金还款方式计算月供", icon: "🏠", path: "/tools/mortgage" },
    ],
  },
];
