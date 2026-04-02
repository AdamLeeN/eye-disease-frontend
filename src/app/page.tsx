'use client';

import Link from 'next/link';
import { Eye, Activity, FileText, Users, Shield, Clock } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-blue-700 rounded flex items-center justify-center">
                <Eye className="h-5 w-5 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-semibold text-gray-800">眼科疾病诊断系统</h1>
                <p className="text-xs text-gray-500">眼底 OCT 影像分析</p>
              </div>
            </div>
            <nav className="flex space-x-4">
              <Link href="/" className="text-sm text-blue-700 font-medium">首页</Link>
              <Link href="/workbench" className="text-sm text-gray-600 hover:text-gray-900">工作台</Link>
              <Link href="/history" className="text-sm text-gray-600 hover:text-gray-900">历史记录</Link>
            </nav>
          </div>
        </div>
      </header>

      {/* 主视觉区 */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-12">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4">
            专业眼底疾病诊断平台
          </h2>
          <p className="text-gray-600 mb-8 max-w-2xl">
            基于深度学习的眼底 OCT 影像分析系统，辅助眼科医生进行疾病筛查和诊断
          </p>
          <Link
            href="/workbench"
            className="inline-block bg-blue-700 text-white px-6 py-2.5 rounded text-sm font-medium hover:bg-blue-800 transition-colors"
          >
            开始诊断
          </Link>
        </div>
      </div>

      {/* 功能模块 */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Activity className="h-6 w-6" />}
            title="影像分析"
            description="支持 8 种常见眼底疾病的自动识别，包括糖尿病视网膜病变、黄斑水肿等"
          />
          <FeatureCard
            icon={<FileText className="h-6 w-6" />}
            title="诊断报告"
            description="生成包含病情分析、治疗建议和随访指导的完整诊断报告"
          />
          <FeatureCard
            icon={<Users className="h-6 w-6" />}
            title="患者管理"
            description="管理患者信息和诊断历史，支持病例追踪和数据分析"
          />
        </div>
      </div>

      {/* 技术说明 */}
      <div className="bg-white border-t border-gray-200 py-12">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">系统特点</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <TechItem 
              icon={<Shield className="h-5 w-5" />} 
              title="高准确率" 
              text="基于 Swin Transformer 深度学习模型，诊断准确率达 98% 以上" 
            />
            <TechItem 
              icon={<Clock className="h-5 w-5" />} 
              title="快速分析" 
              text="3 秒内完成图像分析并输出诊断结果" 
            />
            <TechItem 
              icon={<FileText className="h-5 w-5" />} 
              title="专业报告" 
              text="符合临床诊疗规范，辅助医生进行临床决策" 
            />
            <TechItem 
              icon={<Activity className="h-5 w-5" />} 
              title="完整记录" 
              text="保存所有诊断记录，支持历史数据查询和趋势分析" 
            />
          </div>
        </div>
      </div>

      {/* 底部 */}
      <footer className="bg-gray-100 border-t border-gray-200 py-6">
        <div className="max-w-6xl mx-auto px-6 text-center text-sm text-gray-500">
          <p>© 2026 眼科疾病诊断系统 | 仅供医疗专业人员使用</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: any) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
      <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-700 mb-4">
        {icon}
      </div>
      <h4 className="text-base font-semibold text-gray-800 mb-2">{title}</h4>
      <p className="text-sm text-gray-600">{description}</p>
    </div>
  );
}

function TechItem({ icon, title, text }: any) {
  return (
    <div className="flex items-start space-x-3">
      <div className="flex-shrink-0 w-8 h-8 bg-blue-50 rounded flex items-center justify-center text-blue-700">
        {icon}
      </div>
      <div>
        <h4 className="text-sm font-semibold text-gray-800 mb-1">{title}</h4>
        <p className="text-sm text-gray-600">{text}</p>
      </div>
    </div>
  );
}
