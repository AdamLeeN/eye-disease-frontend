'use client';

import { useState, useRef, useEffect } from 'react';
import { X, Loader2, FileText, Copy, Check, Send, Download } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

interface AIDiagnosisModalProps {
  isOpen: boolean;
  onClose: () => void;
  patientName?: string;
  diseaseType?: string;
  confidence?: number;
}

export default function AIDiagnosisModal({
  isOpen,
  onClose,
  patientName,
  diseaseType,
  confidence,
}: AIDiagnosisModalProps) {
  const [diagnosis, setDiagnosis] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [copied, setCopied] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isSending, setIsSending] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const chatRef = useRef<HTMLDivElement>(null);

  // 疾病代码转中文
  const getDiseaseName = (code: string | undefined): string => {
    if (!code) return '未知';
    const diseaseMap: Record<string, string> = {
      'AMD': '年龄相关性黄斑变性',
      'CNV': '脉络膜新生血管',
      'CSR': '中心性浆液性视网膜脉络膜病变',
      'DME': '糖尿病性黄斑水肿',
      'DR': '糖尿病视网膜病变',
      'DRUSEN': '玻璃膜疣',
      'MH': '黄斑孔',
      'NORMAL': '正常'
    };
    return diseaseMap[code] || code;
  };

  // 自动滚动到底部
  useEffect(() => {
    if (contentRef.current) {
      contentRef.current.scrollTop = contentRef.current.scrollHeight;
    }
  }, [diagnosis]);

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [messages]);

  // 模拟流式输出
  useEffect(() => {
    if (isOpen && diseaseType && !diagnosis && messages.length === 0) {
      simulateStreamingDiagnosis(diseaseType);
    }
  }, [isOpen, diseaseType]);

  const simulateStreamingDiagnosis = async (diseaseType: string) => {
    setIsStreaming(true);
    setDiagnosis('');

    const mockDiagnosis = getMockDiagnosis(diseaseType);
    const chunks = mockDiagnosis.split(/(\s+)/);

    for (let i = 0; i < chunks.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 30 + Math.random() * 50));
      setDiagnosis(prev => prev + chunks[i]);
    }

    setIsStreaming(false);
  };

  const getMockDiagnosis = (diseaseType: string): string => {
    const diagnoses: Record<string, string> = {
      DME: `## 诊断结论

根据眼底 OCT 影像 AI 分析结果，结合患者临床表现，**初步诊断为：糖尿病性黄斑水肿（DME）**。

## 病情分析

1. **疾病特点**：DME 是糖尿病最常见的眼部并发症之一，主要由于视网膜血管渗漏导致黄斑区液体积聚
2. **危险因素**：长期高血糖、高血压、高血脂等会加重病情
3. **视力影响**：黄斑区水肿会直接影响中心视力，导致视物模糊、变形

## 治疗建议

### 1. 抗 VEGF 治疗（首选）
- 药物：雷珠单抗、阿柏西普等
- 频率：每月 1 次，连续 3 次后根据病情调整
- 目的：抑制血管渗漏，减轻水肿

### 2. 激光治疗
- 适用于：局限性水肿或抗 VEGF 效果不佳者
- 类型：格栅样光凝

### 3. 全身治疗
- 严格控制血糖（HbA1c < 7%）
- 控制血压（< 130/80 mmHg）
- 调节血脂

## 注意事项

- ✅ 定期监测血糖，避免血糖波动
- ✅ 戒烟限酒，健康饮食
- ✅ 避免剧烈运动和重体力劳动
- ✅ 如出现视力突然下降，立即就医

## 随访建议

- **首次治疗后**：1 个月复查
- **稳定期**：每 3 个月复查一次
- **检查项目**：视力、眼底 OCT、眼底荧光造影（必要时）

---

*本诊断由 AI 辅助生成，仅供参考，具体治疗方案请以主治医生意见为准*`,
      NORMAL: `## 诊断结论

根据眼底 OCT 影像 AI 分析结果，**未见明显异常，眼底结构正常**。

## 病情分析

1. **检查结果**：视网膜各层结构清晰，黄斑区形态正常，未见液性暗区或异常反射
2. **评估**：目前眼底状况良好，未发现明显病变迹象

## 健康建议

### 1. 生活方式
- 保持健康饮食，多摄入富含叶黄素的食物（如菠菜、西兰花）
- 适度运动，控制体重
- 避免长时间用眼，注意休息

### 2. 定期筛查
- 糖尿病患者：每年至少 1 次眼底检查
- 高血压患者：每 6-12 个月检查一次
- 45 岁以上人群：建议每年进行眼部健康检查

### 3. 警惕症状
如出现以下症状，及时就医：
- 视力突然下降
- 视物变形
- 眼前黑影飘动
- 视野缺损

## 随访建议

- **常规随访**：每年 1 次
- **高危人群**：每 6 个月 1 次

---

*保持良好生活习惯，定期进行眼部检查，是预防眼底疾病的关键*`,
    };

    return diagnoses[diseaseType] || diagnoses['NORMAL'];
  };

  const getChatResponse = (question: string): string => {
    const responses: Record<string, string> = {
      '治疗': `针对该疾病的治疗方案主要包括：

1. **药物治疗**：根据具体病情使用抗 VEGF 药物或激素治疗
2. **激光治疗**：适用于部分病例，可控制病情发展
3. **手术治疗**：严重病例可能需要玻璃体切除手术

具体方案需要根据患者的实际情况由主治医生制定。`,
      '预后': `该疾病的预后与以下因素相关：

1. **早期发现**：越早诊断治疗效果越好
2. **治疗依从性**：按时复诊和规范治疗很重要
3. **基础疾病控制**：如糖尿病、高血压的控制情况

总体而言，规范治疗下大多数患者可以维持较好的视力。`,
      '注意事项': `患者需要注意以下几点：

1. **定期复查**：按照医嘱定期进行检查
2. **控制基础病**：严格控制血糖、血压等
3. **生活习惯**：戒烟限酒，健康饮食
4. **警惕症状**：如视力突然下降及时就医`,
      '饮食': `饮食建议如下：

1. **多摄入**：富含叶黄素、维生素的食物（深绿色蔬菜、胡萝卜等）
2. **控制**：糖分、盐分摄入
3. **避免**：过度饮酒、吸烟
4. **均衡**：保证营养均衡，控制体重`,
    };

    for (const key of Object.keys(responses)) {
      if (question.includes(key)) {
        return responses[key];
      }
    }

    return `关于您的问题，建议咨询主治医生获取专业意见。AI 诊断仅供参考，具体诊疗方案请以医生意见为准。`;
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = { role: 'user', content: inputValue };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsSending(true);

    // 模拟 AI 回复
    setTimeout(() => {
      const aiResponse: Message = { 
        role: 'assistant', 
        content: getChatResponse(userMessage.content) 
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsSending(false);
    }, 1000);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(diagnosis);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExportPDF = async () => {
    try {
      // 创建一个临时的 DOM 元素来渲染内容
      const tempDiv = document.createElement('div');
      tempDiv.style.position = 'fixed';
      tempDiv.style.left = '-9999px';
      tempDiv.style.top = '0';
      tempDiv.style.width = '595px'; // A4 宽度（72dpi）
      tempDiv.style.padding = '40px';
      tempDiv.style.boxSizing = 'border-box';
      tempDiv.style.fontFamily = 'Microsoft YaHei, PingFang SC, simsun, sans-serif';
      tempDiv.style.fontSize = '12px';
      tempDiv.style.color = '#333';
      
      // 构建 PDF 内容 HTML
      let htmlContent = `
        <div style="text-align: center; border-bottom: 2px solid #1890ff; padding-bottom: 20px; margin-bottom: 30px;">
          <h2 style="margin: 0 0 10px 0; color: #1890ff; font-size: 24px;">AI 眼底疾病诊断报告</h2>
          <p style="margin: 0; color: #666; font-size: 14px;">AI Fundus Disease Diagnosis Report</p>
          <p style="margin: 5px 0 0 0; color: #999; font-size: 12px;">生成时间：${new Date().toLocaleString('zh-CN')}</p>
        </div>
      `;
      
      // 患者信息
      if (patientName || diseaseType) {
        htmlContent += `
          <div style="margin-bottom: 25px; background: #f8f9fa; padding: 15px; border-radius: 8px;">
            <h3 style="margin: 0 0 12px 0; color: #333; font-size: 16px; border-left: 4px solid #1890ff; padding-left: 10px;">基本信息</h3>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
              ${patientName ? `<div><span style="color: #666;">患者：</span><span style="color: #333; font-weight: 500;">${patientName}</span></div>` : ''}
              ${diseaseType ? `<div><span style="color: #666;">诊断结果：</span><span style="color: #1890ff; font-weight: 500;">${getDiseaseName(diseaseType)}</span></div>` : ''}
              ${confidence ? `<div><span style="color: #666;">置信度：</span><span style="color: #333; font-weight: 500;">${(confidence * 100).toFixed(1)}%</span></div>` : ''}
              <div><span style="color: #666;">诊断日期：</span><span style="color: #333; font-weight: 500;">${new Date().toLocaleDateString('zh-CN')}</span></div>
            </div>
          </div>
        `;
      }
      
      // 诊断内容
      if (diagnosis) {
        // 将 Markdown 转换为 HTML（简单处理）
        const htmlDiagnosis = diagnosis
          .replace(/## (.+)/g, '<h3 style="margin: 20px 0 12px 0; color: #333; font-size: 16px; border-left: 4px solid #1890ff; padding-left: 10px;">$1</h3>')
          .replace(/### (.+)/g, '<h4 style="margin: 15px 0 10px 0; color: #333; font-size: 14px; font-weight: 600;">$1</h4>')
          .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
          .replace(/^- (.+)/g, '<div style="margin-left: 20px; margin-bottom: 6px;">• $1</div>')
          .replace(/\n/g, '<br/>');
        
        htmlContent += `
          <div style="margin-top: 30px;">
            <h3 style="margin: 0 0 15px 0; color: #333; font-size: 16px; border-left: 4px solid #1890ff; padding-left: 10px;">诊断详情</h3>
            <div style="line-height: 1.8; color: #444; text-align: justify;">
              ${htmlDiagnosis}
            </div>
          </div>
        `;
      }
      
      // 页脚
      htmlContent += `
        <div style="margin-top: 50px; padding-top: 20px; border-top: 1px solid #e0e0e0; text-align: center; color: #999; font-size: 12px;">
          <p style="margin: 0;">本诊断由 AI 辅助生成，仅供参考</p>
          <p style="margin: 5px 0 0 0;">具体治疗方案请以主治医生意见为准</p>
        </div>
      `;
      
      tempDiv.innerHTML = htmlContent;
      document.body.appendChild(tempDiv);
      
      // 使用 html2canvas 截图
      const canvas = await html2canvas(tempDiv, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      // 移除临时元素
      document.body.removeChild(tempDiv);
      
      // 创建 PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210; // A4 宽度（mm）
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      
      // 保存 PDF
      const fileName = `诊断报告_${patientName || '患者'}_${Date.now()}.pdf`;
      pdf.save(fileName);
      
      console.log('✅ PDF 导出成功');
    } catch (error) {
      console.error('❌ PDF 导出失败:', error);
      alert('PDF 导出失败，请重试');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col">
        {/* 头部 */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center space-x-2">
            <FileText className="h-5 w-5 text-blue-700" />
            <div>
              <h2 className="text-base font-semibold text-gray-800">AI 诊断报告</h2>
              {patientName && (
                <p className="text-xs text-gray-500">患者：{patientName}</p>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded transition-colors"
          >
            <X className="h-4 w-4 text-gray-500" />
          </button>
        </div>

        {/* 疾病信息 */}
        {(diseaseType || confidence) && (
          <div className="px-4 py-3 bg-blue-50 border-b">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-600 mb-1">AI 识别结果</p>
                <p className="text-base font-medium text-gray-900">
                  {getDiseaseName(diseaseType)} {confidence ? `(${(confidence * 100).toFixed(1)}%)` : ''}
                </p>
                <p className="text-xs text-gray-500 mt-1">原始代码：{diseaseType}</p>
              </div>
              {isStreaming && (
                <div className="flex items-center space-x-2 text-blue-700">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-xs">AI 诊断中...</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* 主体内容 - 分栏布局 */}
        <div className="flex-1 overflow-hidden flex">
          {/* 左侧：诊断报告 */}
          <div className="flex-1 overflow-y-auto p-4 border-r" ref={contentRef}>
            {diagnosis ? (
              <div className="prose prose-sm max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {diagnosis}
                </ReactMarkdown>
              </div>
            ) : (
              <div className="flex items-center justify-center h-40">
                <div className="text-center text-gray-500">
                  <Loader2 className="h-6 w-6 animate-spin mx-auto mb-2" />
                  <p className="text-sm">正在生成诊断报告...</p>
                </div>
              </div>
            )}
          </div>

          {/* 右侧：对话窗口 */}
          <div className="w-80 flex flex-col border-l">
            <div className="p-3 border-b bg-gray-50">
              <p className="text-xs font-medium text-gray-700">AI 咨询</p>
            </div>

            {/* 消息列表 */}
            <div className="flex-1 overflow-y-auto p-3 space-y-3" ref={chatRef}>
              {messages.length === 0 && (
                <div className="text-center text-gray-400 text-xs py-8">
                  可以咨询治疗方案、预后、注意事项等
                </div>
              )}
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-lg p-2 text-xs ${
                      msg.role === 'user'
                        ? 'bg-blue-700 text-white'
                        : 'bg-gray-100 text-gray-800'
                    }`}
                  >
                    {msg.content}
                  </div>
                </div>
              ))}
              {isSending && (
                <div className="flex justify-start">
                  <div className="bg-gray-100 rounded-lg p-2">
                    <Loader2 className="h-3 w-3 animate-spin text-gray-500" />
                  </div>
                </div>
              )}
            </div>

            {/* 输入框 */}
            <div className="p-3 border-t">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="输入问题..."
                  className="flex-1 text-xs border border-gray-300 rounded px-2 py-1.5 focus:outline-none focus:border-blue-700"
                  disabled={isSending}
                />
                <button
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim() || isSending}
                  className="p-1.5 bg-blue-700 text-white rounded hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* 底部操作 */}
        <div className="flex items-center justify-between p-4 border-t bg-gray-50 rounded-b-xl">
          <div className="text-xs text-gray-500">
            生成时间：{new Date().toLocaleString('zh-CN')}
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleCopy}
              disabled={!diagnosis}
              className="flex items-center space-x-1 px-3 py-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors disabled:opacity-50 text-xs"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-green-600" />
                  <span className="text-green-600">已复制</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>复制</span>
                </>
              )}
            </button>
            <button
              onClick={handleExportPDF}
              disabled={!diagnosis}
              className="flex items-center space-x-1 px-3 py-1.5 bg-white border border-gray-300 rounded hover:bg-gray-50 transition-colors disabled:opacity-50 text-xs"
            >
              <Download className="h-3.5 w-3.5" />
              <span>导出 PDF</span>
            </button>
            <button
              onClick={onClose}
              className="px-4 py-1.5 bg-blue-700 text-white rounded hover:bg-blue-800 transition-colors text-xs"
            >
              关闭
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
