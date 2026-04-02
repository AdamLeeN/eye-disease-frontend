'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowLeft, FileText, Calendar, Search } from 'lucide-react';

interface Analysis {
  id: number;
  analysis_id: string;
  patient_name: string;
  image_path: string;
  disease_type: string;
  confidence: number;
  created_at: string;
}

export default function HistoryPage() {
  const [analyses, setAnalyses] = useState<Analysis[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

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

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    console.log('Fetching history...');
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8002';
      const response = await fetch(`${API_URL}/api/analyses`);
      console.log('History response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('History data:', data);
        setAnalyses(data);
      } else {
        const errorText = await response.text();
        console.error('History error:', errorText);
      }
    } catch (error) {
      console.error('获取历史记录失败:', error);
    } finally {
      console.log('Setting loading to false');
      setLoading(false);
    }
  };

  const filteredAnalyses = analyses.filter(item => 
    item.patient_name?.includes(searchTerm) ||
    item.disease_type?.includes(searchTerm)
  );

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('zh-CN', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部导航 */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/" className="p-2 hover:bg-gray-100 rounded transition-colors">
                <ArrowLeft className="h-5 w-5 text-gray-600" />
              </Link>
              <div>
                <h1 className="text-lg font-semibold text-gray-800">诊断历史记录</h1>
                <p className="text-xs text-gray-500">查看所有诊断记录</p>
              </div>
            </div>
            <Link
              href="/workbench"
              className="px-4 py-2 bg-blue-700 text-white text-sm rounded hover:bg-blue-800 transition-colors"
            >
              新诊断
            </Link>
          </div>
        </div>
      </header>

      {/* 搜索栏 */}
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center space-x-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="搜索患者姓名或疾病类型..."
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
            />
          </div>
          <button
            onClick={fetchHistory}
            className="px-4 py-2 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors"
          >
            刷新
          </button>
        </div>
      </div>

      {/* 记录列表 */}
      <div className="max-w-6xl mx-auto px-6 pb-12">
        {loading ? (
          <div className="text-center text-gray-500 py-12">
            <p>加载中...</p>
          </div>
        ) : filteredAnalyses.length === 0 ? (
          <div className="text-center text-gray-500 py-12">
            <FileText className="h-12 w-12 mx-auto mb-4 text-gray-300" />
            <p>暂无诊断记录</p>
            <Link href="/workbench" className="inline-block mt-4 text-blue-700 hover:underline text-sm">
              开始第一次诊断
            </Link>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">患者</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">诊断结果</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">准确率</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">诊断时间</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-gray-600">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredAnalyses.map((analysis) => (
                  <tr key={analysis.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm text-gray-800">
                      {analysis.patient_name || '未知患者'}
                    </td>
                    <td className="px-4 py-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        analysis.disease_type === 'NORMAL' 
                          ? 'bg-green-100 text-green-700'
                          : 'bg-blue-100 text-blue-700'
                      }`}>
                        {getDiseaseName(analysis.disease_type)}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {analysis.confidence ? `${(analysis.confidence * 100).toFixed(1)}%` : '-'}
                    </td>
                    <td className="px-4 py-3 text-sm text-gray-600">
                      {formatDate(analysis.created_at)}
                    </td>
                    <td className="px-4 py-3">
                      <Link
                        href={`/analysis/${analysis.analysis_id}`}
                        className="text-blue-700 hover:underline text-xs"
                      >
                        查看详情
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* 统计信息 */}
        {analyses.length > 0 && (
          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">总诊断次数</p>
              <p className="text-2xl font-semibold text-gray-800">{analyses.length}</p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">异常病例</p>
              <p className="text-2xl font-semibold text-blue-700">
                {analyses.filter(a => a.disease_type && a.disease_type !== 'NORMAL').length}
              </p>
            </div>
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <p className="text-xs text-gray-500 mb-1">正常病例</p>
              <p className="text-2xl font-semibold text-green-700">
                {analyses.filter(a => a.disease_type === 'NORMAL').length}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
