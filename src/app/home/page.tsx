'use client';

import Link from 'next/link';
import { Users, FileText, Activity, TrendingUp, Clock, Stethoscope } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-emerald-50">
      {/* Hero 区域 */}
      <div className="bg-gradient-to-r from-blue-600 to-emerald-600 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold mb-6">眼底疾病智能诊断系统</h1>
          <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">
            基于深度学习和大语言模型的眼底 OCT 影像分析平台，为眼科医生提供智能辅助诊断
          </p>
          <div className="flex justify-center gap-4">
            <Link
              href="/patients"
              className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all shadow-lg"
            >
              开始诊断
            </Link>
            <Link
              href="/about"
              className="bg-white/20 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/30 transition-all backdrop-blur-sm"
            >
              了解更多
            </Link>
          </div>
        </div>
      </div>

      {/* 统计数据 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <StatCard
            icon={<Users className="h-8 w-8" />}
            value="1,234"
            label="累计患者"
            color="bg-blue-500"
            trend="+12%"
          />
          <StatCard
            icon={<FileText className="h-8 w-8" />}
            value="5,678"
            label="分析病例"
            color="bg-emerald-500"
            trend="+25%"
          />
          <StatCard
            icon={<Activity className="h-8 w-8" />}
            value="98.5%"
            label="诊断准确率"
            color="bg-purple-500"
            trend="+2.1%"
          />
          <StatCard
            icon={<Clock className="h-8 w-8" />}
            value="<3s"
            label="平均分析时间"
            color="bg-orange-500"
            trend="-0.5s"
          />
        </div>
      </div>

      {/* 功能特性 */}
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">核心功能</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              整合前沿 AI 技术，为眼科诊疗提供全方位智能支持
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Stethoscope className="h-12 w-12" />}
              title="智能影像分析"
              description="基于 Swin Transformer 深度学习模型，支持 8 种眼底疾病的自动识别，准确率超过 98%"
              color="bg-blue-500"
            />
            <FeatureCard
              icon={<FileText className="h-12 w-12" />}
              title="AI 诊断报告"
              description="大语言模型生成专业诊断意见，包含病情分析、治疗建议和随访指导"
              color="bg-emerald-500"
            />
            <FeatureCard
              icon={<TrendingUp className="h-12 w-12" />}
              title="患者管理"
              description="完整的患者信息管理系统，支持病例追踪、历史记录查询和数据分析"
              color="bg-purple-500"
            />
          </div>
        </div>
      </div>

      {/* 快速入口 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">快速入口</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <QuickLinkCard
            href="/patients"
            title="患者管理"
            description="查看和管理患者信息"
            icon={<Users className="h-6 w-6" />}
            gradient="from-blue-500 to-blue-600"
          />
          <QuickLinkCard
            href="/upload"
            title="上传分析"
            description="上传眼底图像进行 AI 分析"
            icon={<Activity className="h-6 w-6" />}
            gradient="from-emerald-500 to-emerald-600"
          />
          <QuickLinkCard
            href="/history"
            title="历史记录"
            description="查看历史诊断记录"
            icon={<Clock className="h-6 w-6" />}
            gradient="from-purple-500 to-purple-600"
          />
        </div>
      </div>
    </div>
  );
}

function StatCard({ icon, value, label, color, trend }: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <div className={`${color} p-3 rounded-lg text-white`}>
          {icon}
        </div>
        {trend && (
          <span className="text-sm font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full">
            {trend}
          </span>
        )}
      </div>
      <div className="text-3xl font-bold text-gray-900 mb-1">{value}</div>
      <div className="text-gray-600">{label}</div>
    </div>
  );
}

function FeatureCard({ icon, title, description, color }: any) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-all hover:-translate-y-1">
      <div className={`${color} w-16 h-16 rounded-2xl flex items-center justify-center text-white mb-6`}>
        {icon}
      </div>
      <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
    </div>
  );
}

function QuickLinkCard({ href, title, description, icon, gradient }: any) {
  return (
    <Link href={href}>
      <div className={`bg-gradient-to-br ${gradient} rounded-xl shadow-lg p-6 text-white hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer`}>
        <div className="flex items-center space-x-4">
          <div className="bg-white/20 p-3 rounded-lg">
            {icon}
          </div>
          <div>
            <h3 className="text-xl font-bold mb-1">{title}</h3>
            <p className="text-white/80 text-sm">{description}</p>
          </div>
        </div>
      </div>
    </Link>
  );
}
