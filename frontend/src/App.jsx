import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

// Simple icons
const UserIcon = () => (
  <svg className="w-5 h-5 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
  </svg>
);

const LockIcon = () => (
  <svg className="w-5 h-5 text-gray-400 dark:text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
  </svg>
);

const CheckCircleIcon = () => (
  <svg className="w-6 h-6 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const XCircleIcon = () => (
  <svg className="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
  </svg>
);

const translations = {
  zh: {
    title: 'Eduroam 认证测试',
    subtitle: '西安科技大学',
    heroTitle: 'Eduroam 无线网络认证',
    heroSubtitle: '测试平台',
    description: '本平台用于测试 Eduroam 无线网络认证配置。请使用您的机构账号进行测试，系统不会记录您的用户名和密码。',
    privacyTitle: '隐私说明',
    privacyText: '我们不记录您的密码，仅用于测试过程中的验证。但我们仍强烈建议您使用测试账号。',
    supportedProtocols: '支持的协议',
    startTest: '开始测试',
    accountLabel: '账号',
    accountPlaceholder: '例：0001@pku.edu.cn',
    passwordLabel: '密码',
    passwordPlaceholder: '请输入密码',
    runTest: '运行测试',
    testing: '测试中...',
    testFailed: '测试失败',
    testResults: '测试结果',
    success: '成功',
    failure: '失败',
    footerUniversity: '西安科技大学',
    footerTeam: '网络安全协会（Seesea团队）',
    contactSupport: '联系支持',
    privacyPolicy: '隐私政策',
    goToSeesea: '前往 Seesea 官网'
  },
  en: {
    title: 'Eduroam Test',
    subtitle: "Xi'an University of Science and Technology",
    heroTitle: 'Eduroam Wireless Network',
    heroSubtitle: 'Authentication Test',
    description: 'Use this platform to verify your Eduroam configuration. Simply enter your credentials to test the connection protocols.',
    privacyTitle: 'Privacy Notice',
    privacyText: 'We do not store your password. It is only used for the duration of the test. However, we strongly recommend using a test account if available.',
    supportedProtocols: 'Supported Protocols',
    startTest: 'Start Test',
    accountLabel: 'Account',
    accountPlaceholder: 'e.g. 0001@pku.edu.cn',
    passwordLabel: 'Password',
    passwordPlaceholder: 'Enter your password',
    runTest: 'Run Test',
    testing: 'Testing Connection...',
    testFailed: 'Test Failed',
    testResults: 'Test Results',
    success: 'Success',
    failure: 'Failure',
    footerUniversity: "Xi'an University of Science and Technology",
    footerTeam: 'Cybersecurity Association (Seesea Team)',
    contactSupport: 'Contact Support',
    privacyPolicy: 'Privacy Policy',
    goToSeesea: 'Go to Seesea.site'
  }
};

function App() {
  const [lang, setLang] = useState('zh');
  const [login, setLogin] = useState('');
  const [password, setPassword] = useState('');
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Auto-detect language
  useEffect(() => {
    const browserLang = navigator.language.toLowerCase();
    if (browserLang.startsWith('zh')) {
      setLang('zh');
    } else {
      setLang('en');
    }
  }, []);

  const t = translations[lang];

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setResults(null);

    try {
      const response = await axios.post('/api/auth/test', { login, password });
      setResults(response.data.results);
    } catch (err) {
      setError(err.response?.data?.error || (lang === 'zh' ? '认证测试过程中发生错误' : 'An error occurred during authentication test'));
      console.error('Test failed:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900 flex flex-col font-sans text-slate-900 dark:text-slate-100 transition-colors duration-300">
      {/* Navbar / Header */}
      <div className="bg-white dark:bg-slate-800 border-b border-slate-200 dark:border-slate-700 shadow-sm sticky top-0 z-10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="bg-blue-600 text-white p-1.5 rounded-lg font-bold text-xl">
              E
            </div>
            <div>
              <h1 className="text-xl font-bold text-slate-800 dark:text-white leading-tight">{t.title}</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">{t.subtitle}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <button
              onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
              className="text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-3 py-1 rounded-md border border-slate-200 dark:border-slate-600 hover:border-blue-300 dark:hover:border-blue-500"
            >
              {lang === 'zh' ? 'English' : '中文'}
            </button>

            {/* Seesea Button */}
            <a 
              href="https://seesea.site" 
              target="_blank" 
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors shadow-sm"
            >
              {t.goToSeesea}
            </a>
          </div>
        </div>
      </div>

      <main className="flex-grow container mx-auto px-4 py-12 max-w-5xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          
          {/* Left Column: Information */}
          <div className="space-y-8 animate-fade-in-up">
            <div>
              <h2 className="text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mb-4">
                {t.heroTitle}<br/>
                <span className="text-blue-600 dark:text-blue-400">{t.heroSubtitle}</span>
              </h2>
              <p className="text-lg text-slate-600 dark:text-slate-300 leading-relaxed">
                {t.description}
              </p>
            </div>

            <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-100 dark:border-blue-800 rounded-2xl p-6 transition-colors duration-300">
              <h3 className="font-semibold text-blue-900 dark:text-blue-200 mb-2 flex items-center">
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                {t.privacyTitle}
              </h3>
              <p className="text-blue-800 dark:text-blue-300 text-sm">
                {t.privacyText}
              </p>
            </div>

            <div className="hidden lg:block">
               <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-700 transition-colors duration-300">
                 <h4 className="font-semibold text-slate-800 dark:text-slate-200 mb-4">{t.supportedProtocols}</h4>
                 <div className="space-y-3">
                   <div className="flex items-center text-slate-600 dark:text-slate-400">
                     <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                     EAP-PEAP MSCHAPv2
                   </div>
                   <div className="flex items-center text-slate-600 dark:text-slate-400">
                     <span className="w-2 h-2 bg-green-500 rounded-full mr-3"></span>
                     EAP-TTLS PAP
                   </div>
                 </div>
               </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700 p-8 transition-colors duration-300">
            <h3 className="text-2xl font-bold text-slate-800 dark:text-white mb-6">{t.startTest}</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t.accountLabel}</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <UserIcon />
                  </div>
                  <input
                    type="text"
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-700"
                    placeholder={t.accountPlaceholder}
                    value={login}
                    onChange={(e) => setLogin(e.target.value)}
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">{t.passwordLabel}</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <LockIcon />
                  </div>
                  <input
                    type="password"
                    className="block w-full pl-10 pr-3 py-3 border border-slate-200 dark:border-slate-600 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors bg-slate-50 dark:bg-slate-700 text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 focus:bg-white dark:focus:bg-slate-700"
                    placeholder={t.passwordPlaceholder}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 px-4 rounded-xl font-semibold shadow-md hover:shadow-lg transition-all duration-200 transform hover:-translate-y-0.5 disabled:opacity-70 disabled:cursor-not-allowed disabled:transform-none flex justify-center items-center dark:ring-offset-slate-800"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    {t.testing}
                  </>
                ) : (
                  t.runTest
                )}
              </button>
            </form>

            {error && (
              <div className="mt-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-800 rounded-xl flex items-start">
                <XCircleIcon />
                <div className="ml-3">
                  <h3 className="text-sm font-medium text-red-800 dark:text-red-300">{t.testFailed}</h3>
                  <div className="mt-1 text-sm text-red-700 dark:text-red-200">{error}</div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Results Section - Full Width below */}
        {results && (
          <div className="mt-16 animate-fade-in">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{t.testResults}</h2>
              <span className="text-sm text-slate-500 dark:text-slate-400">
                {new Date().toLocaleString()}
              </span>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {results.map((result, index) => (
                <div 
                  key={index} 
                  className={`relative overflow-hidden rounded-2xl border ${
                    result.success 
                      ? 'border-green-200 bg-green-50/50 dark:border-green-800 dark:bg-green-900/20' 
                      : 'border-red-200 bg-red-50/50 dark:border-red-800 dark:bg-red-900/20'
                  } p-6 transition-all hover:shadow-md`}
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center">
                      <div className={`p-2 rounded-lg ${
                        result.success 
                          ? 'bg-green-100 dark:bg-green-900/50' 
                          : 'bg-red-100 dark:bg-red-900/50'
                        } mr-4`}>
                        {result.success ? <CheckCircleIcon /> : <XCircleIcon />}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                          {result.method === 'PEAP_MSCHAPV2' ? 'EAP-PEAP' : 'EAP-TTLS'}
                        </h3>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          {result.method === 'PEAP_MSCHAPV2' ? 'MSCHAPv2' : 'PAP'}
                        </p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${
                      result.success 
                        ? 'bg-green-200 text-green-800 dark:bg-green-800 dark:text-green-200' 
                        : 'bg-red-200 text-red-800 dark:bg-red-800 dark:text-red-200'
                    }`}>
                      {result.success ? t.success : t.failure}
                    </span>
                  </div>

                  <div className="bg-white/60 dark:bg-slate-900/60 rounded-xl p-4 border border-slate-200/60 dark:border-slate-700/60 font-mono text-xs text-slate-700 dark:text-slate-300 overflow-x-auto">
                    <pre className="whitespace-pre-wrap">{result.output}</pre>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      <footer className="bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700 mt-auto transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 py-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-500 dark:text-slate-400">
          <div className="mb-4 md:mb-0 text-center md:text-left">
            <p>&copy; {new Date().getFullYear()} {t.footerUniversity}</p>
            <p className="mt-1">{t.footerTeam}</p>
          </div>
          <div className="flex space-x-6">
             <a href="mailto:contact@seesea.site" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{t.contactSupport}</a>
             <a href="#" className="hover:text-blue-600 dark:hover:text-blue-400 transition-colors">{t.privacyPolicy}</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
