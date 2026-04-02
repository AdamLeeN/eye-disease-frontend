'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { ArrowLeft, Upload, Plus, User, FileText } from 'lucide-react';
import AIDiagnosisModal from '@/components/AIDiagnosisModal';

interface Patient {
  id: string;
  name: string;
  age?: number;
  gender?: string;
}

export default function WorkbenchPage() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(false);
  const [showPatientForm, setShowPatientForm] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [newPatient, setNewPatient] = useState({ name: '', age: '', gender: '', medical_history: '', phone: '' });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [symptoms, setSymptoms] = useState('');
  const [analysisResult, setAnalysisResult] = useState<any>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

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
    fetchPatients();
  }, []);

  const fetchPatients = async () => {
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8002';
      const response = await fetch(`${API_URL}/api/patients`);
      if (response.ok) {
        const data = await response.json();
        setPatients(data);
      }
    } catch (error) {
      console.error('获取患者列表失败:', error);
    }
  };

  const handleCreatePatient = async () => {
    if (!newPatient.name.trim()) {
      alert('请输入患者姓名');
      return;
    }

    console.log('Creating patient:', newPatient);
    setLoading(true);
    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8002';
      const response = await fetch(`${API_URL}/api/patients`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: newPatient.name,
          age: newPatient.age ? parseInt(newPatient.age) : undefined,
          gender: newPatient.gender || undefined,
          medical_history: newPatient.medical_history || undefined,
          phone: newPatient.phone || undefined,
        })
      });

      console.log('Response status:', response.status);
      
      if (response.ok) {
        const data = await response.json();
        console.log('Created patient:', data);
        setPatients(prev => [...prev, { id: data.id, name: data.name, age: data.age, gender: data.gender }]);
        setNewPatient({ name: '', age: '', gender: '', medical_history: '', phone: '' });
        setShowPatientForm(false);
        alert('患者创建成功');
      } else {
        const errorText = await response.text();
        console.error('Create patient error:', errorText);
        alert('创建患者失败：' + errorText);
      }
    } catch (error) {
      console.error('创建患者失败:', error);
      alert('创建患者失败，请重试');
    } finally {
      setLoading(false);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  };

  const handleUploadAndAnalyze = async () => {
    if (!selectedFile || !selectedPatient) {
      alert('请选择患者和图像');
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append('file', selectedFile);
    formData.append('patient_id', selectedPatient.id);
    formData.append('symptoms', symptoms);

    try {
      const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8002';
      const response = await fetch(`${API_URL}/api/upload`, {
        method: 'POST',
        body: formData
      });

      if (response.ok) {
        const data = await response.json();
        setAnalysisResult(data);
        setShowAnalysis(true);
      } else {
        alert('分析失败，请重试');
      }
    } catch (error) {
      console.error('上传分析失败:', error);
      alert('上传分析失败，请重试');
    } finally {
      setLoading(false);
    }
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
                <h1 className="text-lg font-semibold text-gray-800">诊断工作台</h1>
                <p className="text-xs text-gray-500">上传图像进行 AI 分析</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <Link
                href="/history"
                className="px-4 py-2 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors"
              >
                历史记录
              </Link>
              <button
                onClick={() => setShowPatientForm(true)}
                className="flex items-center space-x-1 px-4 py-2 bg-blue-700 text-white text-sm rounded hover:bg-blue-800 transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>新建患者</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 主体内容 */}
      <div className="max-w-6xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* 左侧：患者选择和图像上传 */}
          <div className="space-y-6">
            {/* 患者选择 */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-base font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                <User className="h-5 w-5 text-gray-500" />
                <span>选择患者</span>
              </h2>
              {patients.length === 0 ? (
                <p className="text-sm text-gray-500">暂无患者，请先新建患者</p>
              ) : (
                <div className="space-y-2">
                  {patients.map((patient) => (
                    <button
                      key={patient.id}
                      onClick={() => {
                        setSelectedPatient(patient);
                        setAnalysisResult(null);
                        setShowAnalysis(false);
                      }}
                      className={`w-full text-left px-4 py-3 rounded border transition-colors ${
                        selectedPatient?.id === patient.id
                          ? 'border-blue-700 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <p className="text-sm font-medium text-gray-800">{patient.name}</p>
                      <p className="text-xs text-gray-500">
                        {patient.age ? `${patient.age}岁 ` : ''}{patient.gender || ''}
                      </p>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* 图像上传 */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-base font-semibold text-gray-800 mb-4 flex items-center space-x-2">
                <Upload className="h-5 w-5 text-gray-500" />
                <span>上传图像</span>
              </h2>
              
              {!previewUrl ? (
                <div
                  onClick={() => fileInputRef.current?.click()}
                  className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center cursor-pointer hover:border-blue-700 transition-colors"
                >
                  <Upload className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                  <p className="text-sm text-gray-600">点击选择眼底 OCT 图像</p>
                  <p className="text-xs text-gray-400 mt-1">支持 PNG、JPG 格式</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="relative">
                    <img src={previewUrl} alt="Preview" className="w-full h-64 object-contain bg-gray-100 rounded" />
                    <button
                      onClick={() => {
                        setSelectedFile(null);
                        setPreviewUrl(null);
                      }}
                      className="absolute top-2 right-2 p-1 bg-white rounded-full shadow hover:bg-gray-100"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <p className="text-xs text-gray-500">{selectedFile?.name}</p>
                </div>
              )}
              
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />

              {/* 症状输入 */}
              <div className="mt-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">症状描述（可选）</label>
                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="请输入患者主诉症状..."
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                />
              </div>

              {/* 分析按钮 */}
              <button
                onClick={handleUploadAndAnalyze}
                disabled={!selectedFile || !selectedPatient || loading}
                className="w-full mt-4 px-4 py-2.5 bg-blue-700 text-white rounded hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {loading ? '分析中...' : '开始 AI 分析'}
              </button>
            </div>
          </div>

          {/* 右侧：分析结果 */}
          <div className="bg-white border border-gray-200 rounded-lg p-6">
            <h2 className="text-base font-semibold text-gray-800 mb-4 flex items-center space-x-2">
              <FileText className="h-5 w-5 text-gray-500" />
              <span>分析结果</span>
            </h2>

            {!analysisResult ? (
              <div className="text-center text-gray-400 py-12">
                <FileText className="h-12 w-12 mx-auto mb-3" />
                <p className="text-sm">上传图像并开始分析后，结果将显示在这里</p>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <p className="text-xs text-gray-500 mb-1">识别结果</p>
                  <p className="text-lg font-semibold text-gray-800">
                    {getDiseaseName(analysisResult.disease_type)}
                    {analysisResult.confidence && (
                      <span className="text-sm font-normal text-gray-500 ml-2">
                        ({(analysisResult.confidence * 100).toFixed(1)}%)
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-gray-400 mt-1">原始代码：{analysisResult.disease_type}</p>
                </div>

                <button
                  onClick={() => setShowAnalysis(true)}
                  className="w-full px-4 py-2 bg-blue-700 text-white rounded hover:bg-blue-800 transition-colors"
                >
                  查看完整诊断报告
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 新建患者弹窗 */}
      {showPatientForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md p-6">
            <h3 className="text-base font-semibold text-gray-800 mb-4">新建患者</h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">姓名 *</label>
                <input
                  type="text"
                  value={newPatient.name}
                  onChange={(e) => setNewPatient(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  placeholder="患者姓名"
                />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">年龄</label>
                  <input
                    type="number"
                    value={newPatient.age}
                    onChange={(e) => setNewPatient(prev => ({ ...prev, age: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                    placeholder="年龄"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">性别</label>
                  <select
                    value={newPatient.gender}
                    onChange={(e) => setNewPatient(prev => ({ ...prev, gender: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  >
                    <option value="">选择</option>
                    <option value="男">男</option>
                    <option value="女">女</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">既往病史</label>
                <textarea
                  value={newPatient.medical_history}
                  onChange={(e) => setNewPatient(prev => ({ ...prev, medical_history: e.target.value }))}
                  rows={2}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  placeholder="糖尿病、高血压等"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">联系电话</label>
                <input
                  type="tel"
                  value={newPatient.phone}
                  onChange={(e) => setNewPatient(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-700"
                  placeholder="手机号"
                />
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowPatientForm(false)}
                className="flex-1 px-4 py-2 border border-gray-300 rounded text-sm hover:bg-gray-50 transition-colors"
              >
                取消
              </button>
              <button
                onClick={handleCreatePatient}
                disabled={loading}
                className="flex-1 px-4 py-2 bg-blue-700 text-white rounded text-sm hover:bg-blue-800 disabled:opacity-50 transition-colors"
              >
                {loading ? '创建中...' : '创建'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* AI 诊断报告弹窗 */}
      {showAnalysis && analysisResult && (
        <AIDiagnosisModal
          isOpen={showAnalysis}
          onClose={() => setShowAnalysis(false)}
          patientName={selectedPatient?.name}
          diseaseType={analysisResult.disease_type}
          confidence={analysisResult.confidence}
        />
      )}
    </div>
  );
}
