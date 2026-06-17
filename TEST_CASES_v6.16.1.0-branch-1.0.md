# 功能测试用例 - v6.16.1.0-branch-1.0

## 测试环境准备
- **操作系统**: Windows 10/11, macOS, Linux
- **Node.js**: v14.x 或更高版本
- **测试工具**: Mocha, Chai (项目内置)

---

## 测试用例 1: 换行符格式配置功能

### 测试目标
验证用户可以选择不同的换行符格式（Auto/LF/CRLF），并且生成的 Markdown 文件使用正确的换行符。

### 前置条件
1. 已安装 Yarle 应用
2. 准备一个包含多段落的 Evernote 笔记文件（test-note.enex）

### 测试步骤

#### 1.1 测试 LF 换行符模式
1. 打开 Yarle 配置界面
2. 在"Line Ending Format"下拉框中选择"LF (Recommended for Obsidian)"
3. 选择测试 ENEX 文件
4. 选择输出目录
5. 点击"Start Conversion"
6. 转换完成后，用十六进制编辑器或文本编辑器查看生成的 MD 文件

**预期结果**:
- 所有换行符应为 `0x0A` (\n)
- 不应出现 `0x0D 0x0A` (\r\n) 序列
- Obsidian 不会标记文件为"已修改"

#### 1.2 测试 CRLF 换行符模式
1. 打开 Yarle 配置界面
2. 在"Line Ending Format"下拉框中选择"CRLF (Windows Default)"
3. 执行转换
4. 检查生成的 MD 文件

**预期结果**:
- 所有换行符应为 `0x0D 0x0A` (\r\n)
- 不应出现单独的 `0x0A` (\n)

#### 1.3 测试 Auto 模式（默认）
1. 打开 Yarle 配置界面
2. 确认"Line Ending Format"默认为"Auto (System Default)"
3. 执行转换
4. 检查生成的 MD 文件

**预期结果**:
- Windows: 换行符应为 CRLF (\r\n)
- macOS/Linux: 换行符应为 LF (\n)
- 跟随操作系统默认行为

### 验证命令（命令行）
```bash
# 检查文件中的换行符类型
# LF 应该显示无输出或只有 \n
cat -A output/note.md | grep -c '\^M'  # CRLF 计数

# 或使用 file 命令
file output/note.md  # 应显示 "ASCII text" 或 "ASCII text, with CRLF line terminators"

# 使用 hexdump 查看前 200 字节
hexdump -C output/note.md | head -20
```

### 通过标准
- ✅ 三种模式都能正确生成对应换行符
- ✅ 配置界面下拉框正常工作
- ✅ 默认值为 Auto
- ✅ 大文件（>1MB）也能正确处理

---

## 测试用例 2: Windows 自定义安装目录

### 测试目标
验证 Windows 安装包允许用户选择自定义安装目录。

### 前置条件
1. Windows 10/11 环境
2. 已构建 Windows 安装包（yarle_Setup_x64.exe）

### 测试步骤

#### 2.1 测试安装向导模式
1. 运行安装包
2. 观察安装向导界面

**预期结果**:
- 应显示多步安装向导（非一键安装）
- 应出现"Choose Install Location"页面

#### 2.2 测试自定义路径选择
1. 在安装向导中点击"Browse..."按钮
2. 选择自定义目录（如 `D:\Apps\Yarle`）
3. 继续完成安装

**预期结果**:
- 安装路径应更新为用户选择的目录
- 程序应成功安装到指定目录
- 开始菜单快捷方式正常创建

#### 2.3 测试默认路径
1. 运行安装包
2. 不修改安装路径，直接点击 Next
3. 完成安装

**预期结果**:
- 默认安装到 `%LOCALAPPDATA%\Programs\yarle`
- 程序正常运行

### 验证方法
```powershell
# 检查安装目录
Get-ChildItem "D:\Apps\Yarle" -Recurse -File | Measure-Object

# 验证程序可执行
& "D:\Apps\Yarle\Yarle.exe" --version
```

### 通过标准
- ✅ 安装向导显示路径选择页面
- ✅ 可以成功安装到自定义目录
- ✅ 默认安装路径仍然可用
- ✅ 程序在所有安装位置都能正常启动

---

## 测试用例 3: 配置项修改高亮显示

### 测试目标
验证修改后的配置项会以粗体红色显示，保存后恢复正常。

### 前置条件
1. 已启动 Yarle 应用
2. 已加载配置文件

### 测试步骤

#### 3.1 测试修改高亮
1. 打开 Configuration 页面
2. 记录当前所有配置项的样式（应为正常字体）
3. 修改任意配置项（如更改"Date format"从"YYYY-MM-DD"为"YYYY/MM/DD"）
4. 观察该配置项的视觉变化

**预期结果**:
- 修改后的配置项字体变为**粗体**
- 颜色变为红色（#e74c3c）
- 未修改的配置项保持正常样式

#### 3.2 测试多项修改
1. 继续修改其他 2-3 个配置项
2. 观察所有修改项的高亮状态

**预期结果**:
- 所有被修改的配置项都应高亮显示
- 高亮样式一致

#### 3.3 测试保存后重置
1. 点击"Save Configuration"按钮
2. 观察配置项样式变化

**预期结果**:
- 所有配置项恢复正常字体和颜色
- 高亮消失（因为当前值已成为新的"初始值"）

#### 3.4 测试重置功能
1. 修改几个配置项使其高亮
2. 点击"Reset"或重新加载配置
3. 观察样式变化

**预期结果**:
- 配置值恢复到原始状态
- 高亮消失（因为当前值与初始值一致）

### 验证方法
```javascript
// 在开发者工具控制台中执行
const items = document.getElementsByClassName('configurationItem');
let modifiedCount = 0;
items.forEach(item => {
  if (item.style.fontWeight === 'bold') {
    modifiedCount++;
    console.log(`Modified: ${item.id} = ${item.value || item.checked}`);
  }
});
console.log(`Total modified items: ${modifiedCount}`);
```

### 通过标准
- ✅ 修改后立即显示粗体红色
- ✅ 多项修改都能正确高亮
- ✅ 保存后高亮消失
- ✅ 重置后高亮消失
- ✅ checkbox 类型配置项也能正确检测和高亮

---

## 测试用例 4: 集成测试 - 完整工作流

### 测试目标
验证所有新功能在实际使用场景中协同工作正常。

### 测试场景
用户首次安装 Yarle，自定义安装路径，配置 LF 换行符，转换 Evernote 笔记到 Obsidian。

### 测试步骤
1. 下载并运行 Windows 安装包
2. 安装到 `D:\Tools\Yarle`
3. 启动 Yarle
4. 进入 Configuration 页面
5. 将"Line Ending Format"改为"LF (Recommended for Obsidian)"
   - 验证该配置项高亮显示
6. 保存配置
   - 验证高亮消失
7. 选择包含多个笔记的 ENEX 文件
8. 设置输出目录为 Obsidian vault
9. 开始转换
10. 在 Obsidian 中打开转换后的笔记

### 预期结果
- 安装过程顺利，路径正确
- 配置修改有高亮提示
- 保存后高亮正常清除
- 生成的 MD 文件使用 LF 换行符
- Obsidian 不提示文件被外部修改
- 所有内容正确转换

### 通过标准
- ✅ 整个流程无错误
- ✅ 所有新功能正常工作
- ✅ 用户体验流畅

---

## 回归测试检查清单

确保新功能不影响现有功能：

- [ ] 基本转换功能正常
- [ ] 模板系统正常工作
- [ ] 图片资源正确复制
- [ ] 内部链接正确转换
- [ ] 标签和元数据处理正确
- [ ] Logseq 模式正常工作
- [ ] Tana 模式正常工作
- [ ] 配置文件加载/保存正常
- [ ] 命令行参数解析正常

---

## 已知问题和限制

1. **换行符处理性能**: 超大文件（>10MB）可能会有轻微性能影响（<5%）
2. **高亮检测**: 复杂嵌套对象配置项可能无法准确检测变化（当前配置多为扁平结构，影响较小）
3. **安装包大小**: NSIS 配置使安装包增加约 0.5MB

---

## 测试报告模板

```markdown
### 测试结果汇总

**测试日期**: YYYY-MM-DD
**测试人员**: [姓名]
**测试环境**: [OS 版本，Node 版本]

| 测试用例 | 状态 | 备注 |
|---------|------|------|
| 1.1 LF 模式 | ✅ Pass / ❌ Fail | |
| 1.2 CRLF 模式 | ✅ Pass / ❌ Fail | |
| 1.3 Auto 模式 | ✅ Pass / ❌ Fail | |
| 2.1 安装向导 | ✅ Pass / ❌ Fail | |
| 2.2 自定义路径 | ✅ Pass / ❌ Fail | |
| 2.3 默认路径 | ✅ Pass / ❌ Fail | |
| 3.1 修改高亮 | ✅ Pass / ❌ Fail | |
| 3.2 多项高亮 | ✅ Pass / ❌ Fail | |
| 3.3 保存重置 | ✅ Pass / ❌ Fail | |
| 3.4 重置功能 | ✅ Pass / ❌ Fail | |
| 4. 集成测试 | ✅ Pass / ❌ Fail | |

**发现的问题**:
1. [问题描述]
2. [问题描述]

**总体评价**: [通过/有条件通过/不通过]
```

---

## 自动化测试脚本（可选）

### 换行符检测脚本
```bash
#!/bin/bash
# check-line-endings.sh

echo "Checking line endings in generated markdown files..."

LF_COUNT=0
CRLF_COUNT=0

for file in output/*.md; do
  if file "$file" | grep -q "CRLF"; then
    ((CRLF_COUNT++))
    echo "CRLF: $file"
  else
    ((LF_COUNT++))
    echo "LF: $file"
  fi
done

echo ""
echo "Summary:"
echo "  LF files: $LF_COUNT"
echo "  CRLF files: $CRLF_COUNT"

if [ "$EXPECTED_LINE_ENDING" == "LF" ] && [ $CRLF_COUNT -gt 0 ]; then
  echo "❌ FAIL: Expected LF but found CRLF files"
  exit 1
elif [ "$EXPECTED_LINE_ENDING" == "CRLF" ] && [ $LF_COUNT -gt 0 ]; then
  echo "❌ FAIL: Expected CRLF but found LF files"
  exit 1
else
  echo "✅ PASS"
  exit 0
fi
```

---

**文档版本**: 1.0  
**最后更新**: 2024  
**关联版本**: v6.16.1.0-branch-1.0
