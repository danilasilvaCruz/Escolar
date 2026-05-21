/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Bell, 
  ChevronLeft, 
  MoreVertical, 
  Search, 
  Home, 
  MessageSquare, 
  Calendar, 
  User, 
  Plus, 
  Send, 
  Utensils, 
  Moon, 
  Baby, 
  Camera, 
  FileText, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  LayoutGrid, 
  TrendingUp, 
  Users, 
  CheckSquare, 
  BookOpen, 
  GraduationCap, 
  History, 
  FlaskConical, 
  Palette, 
  Calculator, 
  Settings, 
  LogOut, 
  Sun,
  Info,
  Paperclip,
  Filter,
  Heart,
  Bookmark,
  MoreHorizontal,
  ChevronRight,
  Edit3,
  Trash2,
  Save,
  Check,
  Eye,
  EyeOff
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen, UserRole, Student, Activity } from './types';

// --- Mock Data ---

const STUDENTS: Student[] = [
  { id: '1', name: 'Leo Harrison', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDAQU7y9CLXNjYaiZkghFvQ9hAfe54j1J_yYsHWbpi1ernWK9XC1lvkTqV6Rv_KrqL5OCVP9BMiUxGSfwSxYoNgE4bpNSV3_lS9JCY22lx2i9u3PhuRVEIx32OIRqNFDLQlUpl4Dk3qfdnEVxcW6QW8y8tTuxWkcFdvpYFLK_Q_9PfDx96rvBN1AEhzp7larK5_c9LcI2jmKizCZgV7yeTaa_eM_LpcGN9CUcmKHJV_kw79F8HXcaMLuL7O5hbJTbEMqi8kqLG4I9o', room: 'Berçário II', grade: 'Toddler' },
  { id: '2', name: 'Alice Silva', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAE5iBdP4Xf1nTfwPOH3ZW7QTUVgy3B9uZhGN3viSo3Q4TyNFoHxPaKDllSbSAEcjMN5WAgbHWBwoZGjUflAAG76xo4u0BoGJa4wH0TferqAxFonOaXb_U_pLcqXDRd_LwMFK0dXaNcipb2RCGUY1E2Psg4TxhICWGN17W_WLtv7dBdXEzShm4M5tip_4084anhSVVdypAACXM1fJohBcEir0I1N8FdNRxo6yPw0oGPiy0FWuhD2H50bDGHkFNrwJWTExj7Jqc8t0g', grade: '4º Ano A' },
  { id: '3', name: 'Bob Santos', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAVtl8CYgaflMCetXCcFXygS-WBbQphQ3-Y420nJ2q81E94NUCgxYwZ9EDG1uTKcbrq29YRu7blcHysp0kEZ2-bZDblEXgHW2A2_HtdLK743EszlnGllizNr0_h2OxWw1KZe7bHZN0fWkTMQ8K7MgvvnHSXl1JEEOsXJ1gOrNllLifmKH4ssA4ERBoCVE26L-QVq76b4lOOMXssK4RHHdiwxpQyneG8g_S8uCzieygG2gOK-lAtzQu2RbgUiUaXDm-dc_OeaewqCXk', grade: '1º Ano B' },
  { id: '4', name: 'Enzo Oliveira', avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXusTTDHldPc45AKShqCT3Y1YVIlN9PpZ9vboSeAx1WXbXlEZV9t7xf-I7oo0U-8Ux2s2bPYvYp3MgjpSYUzvjO35mdLbU7OD3Li_j1MuZ1lCGud221_iGizs6qfWXfaoK4FHoL5vfljJ1cAO77oa0OqbJBXw5kqYUnKEuHkkDvuWTNXLY2XIfwN374J-znBSjitXNPONW9kkJZf0DtVDK2Xhspc5eDc7Pm8lXKD-R6IY81i594LFWiXwmNMl3ONqzaZORXfLbUvo', grade: '4º Ano A' },
];

const FEED_POSTS = [
  {
    id: '1',
    author: 'Mrs. Smith',
    role: 'Art Instructor',
    time: '2h ago',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCcpP4CGRJzSLmdvRtr6QbONDYjoTPpQ_ciwwWWc831QIvchu3E2qvRTRagUDlJ3_FGzN1uAHFY9yW7zuTxQvACiF59I-gOf1XRnnIMKX8pTK4uHLWZ0VUwx8fHjKCPWbpqs4uN6Oypx_htenaZyBF7aEXEDzv4NdvwNJTGS9PZuz1sXeoJw8Megrp2E9bEY2G2uv4jkQhTygSyZVO4cMEAk2fQ8M2OD_CvK2aBtDL2-2dO-SyzUKAZdXA0aPMff7jVTt7ZQk_zAmw',
    content: 'Alice really enjoyed painting with watercolors today. She showed great creativity while exploring primary colors! 🎨',
    comments: 4,
    liked: false
  },
  {
    id: '2',
    author: 'Mr. Johnson',
    role: 'Science Lab',
    time: '5h ago',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCmeRICROMMW1oafuKs3wXrB6va1v4CcFnVEdJhy4XnjIRXpDMcFbOajckaf2xcDCAJ-J45-JIiw6TKoaaJt5BjEzCUi6FGUR6M7zOnggSHdKrpMxJ2trn93PvtgiMjR64TbDBw8qwsS5f_7StufrKsFX8aHohtXLffm1Ietuu7RHhQTHrG8LL8ojbsFO652WkhgtD8dx6_6TtSv4LTIuK0FKpdggg54e2AXG7s8xt34zOvQqwTuejXiwJR80j9bPHbDNLoULWChGw',
    content: 'The space exploration unit is off to a stellar start! Alice asked some brilliant questions about Mars today. 🚀',
    comments: 2,
    liked: true
  }
];

// --- Components ---

const BottomNav = ({ active, onChange, role }: { active: string, onChange: (s: Screen) => void, role: UserRole }) => {
  const items = role === 'teacher' ? [
    { id: 'teacher_dashboard', label: 'Início', icon: Home },
    { id: 'attendance', label: 'Chamada', icon: CheckSquare },
    { id: 'calendar', label: 'Agenda', icon: Calendar },
    { id: 'profile', label: 'Perfil', icon: User },
  ] : [
    { id: 'parent_feed', label: 'Feed', icon: Home },
    { id: 'grades_absences', label: 'Acadêmico', icon: TrendingUp },
    { id: 'calendar', label: 'Agenda', icon: Calendar },
    { id: 'profile', label: 'Perfil', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-6 py-2 flex justify-between items-center z-50 max-w-md mx-auto">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onChange(item.id as Screen)}
          className={`flex flex-col items-center gap-1 p-2 transition-colors ${active === item.id ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}`}
        >
          <item.icon size={24} fill={active === item.id ? 'currentColor' : 'none'} />
          <span className="text-[10px] font-bold uppercase tracking-wider">{item.label}</span>
        </button>
      ))}
    </nav>
  );
};

const Header = ({ title, subtitle, onBack, rightElement }: { title: string, subtitle?: string, onBack?: () => void, rightElement?: React.ReactNode }) => (
  <header className="sticky top-0 z-40 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 p-4 flex items-center justify-between">
    <div className="flex items-center gap-3">
      {onBack && (
        <button onClick={onBack} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full text-blue-600">
          <ChevronLeft size={24} />
        </button>
      )}
      <div>
        <h1 className="text-lg font-bold leading-tight">{title}</h1>
        {subtitle && <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>}
      </div>
    </div>
    {rightElement}
  </header>
);

// --- Screens ---

const LoginScreen = ({ onLogin }: { onLogin: (role: UserRole) => void }) => {
  const [role, setRole] = useState<UserRole>('teacher');
  const [showPassword, setShowPassword] = useState(false);
  const [emailCpf, setEmailCpf] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: { email?: string; password?: string } = {};

    const emailCpfRegex = /(^[^\s@]+@[^\s@]+\.[^\s@]+$)|(^\d{11}$)/;
    if (!emailCpfRegex.test(emailCpf)) {
      newErrors.email = 'Digite um e-mail válido ou um CPF somente os números.';
    }

    if (password.length < 6) {
      newErrors.password = 'A senha deve ter pelo menos 6 caracteres.';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) {
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        onLogin(role);
      }, 1500);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-slate-950">
      <header className="p-6 flex items-center gap-2">
        <GraduationCap className="text-blue-600" size={32} />
        <h1 className="text-2xl font-bold text-blue-600">SchoolConnect</h1>
      </header>
      <main className="flex-1 flex items-center justify-center p-6">
        <div className="w-full max-w-sm bg-white dark:bg-slate-900 rounded-2xl shadow-xl overflow-hidden border border-slate-200 dark:border-slate-800">
          <div className="relative h-40 bg-blue-600 flex flex-col items-center justify-center text-white p-6">
            <div className="bg-white p-3 rounded-full shadow-lg mb-2">
              <GraduationCap className="text-blue-600" size={32} />
            </div>
            <h2 className="text-xl font-bold">Bem-vindo de volta</h2>
          </div>
          <div className="p-8">
            <div className="flex p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-8">
              <button 
                onClick={() => setRole('teacher')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${role === 'teacher' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-500'}`}
              >
                Professor
              </button>
              <button 
                onClick={() => setRole('parent')}
                className={`flex-1 py-2 text-sm font-bold rounded-lg transition-all ${role === 'parent' ? 'bg-white dark:bg-slate-700 text-blue-600 shadow-sm' : 'text-slate-500'}`}
              >
                Pais
              </button>
            </div>
            <form className="space-y-4" onSubmit={handleSubmit}>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">E-mail ou CPF</label>
                <input 
                  type="text" 
                  placeholder="exemplo@escola.com" 
                  value={emailCpf}
                  onChange={(e) => setEmailCpf(e.target.value)}
                  className={`w-full p-3 bg-slate-50 dark:bg-slate-800 border ${errors.email ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'} rounded-xl focus:ring-2 focus:ring-blue-500 outline-none`}
                />
                {errors.email && <small className="text-red-500 text-[10px] mt-1 block font-medium">{errors.email}</small>}
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Senha</label>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className={`w-full p-3 bg-slate-50 dark:bg-slate-800 border ${errors.password ? 'border-red-500' : 'border-slate-200 dark:border-slate-700'} rounded-xl focus:ring-2 focus:ring-blue-500 outline-none`}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>
                {errors.password && <small className="text-red-500 text-[10px] mt-1 block font-medium">{errors.password}</small>}
              </div>
              <div className="flex justify-end">
                <a href="#" className="text-xs text-blue-600 hover:underline font-medium">
                  Receber link de acesso por e-mail
                </a>
              </div>
              <button className="w-full py-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl shadow-lg transition-all active:scale-95">
                Acessar Portal
              </button>
            </form>
            {showSuccess && (
              <div className="mt-4 p-3 bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-100 dark:border-emerald-800 rounded-xl text-emerald-600 text-center text-sm font-bold animate-in fade-in slide-in-from-top-2">
                Login realizado com sucesso!
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

const TeacherDashboard = ({ onNavigate }: { onNavigate: (s: Screen) => void }) => {
  return (
    <div className="pb-24">
      <Header 
        title="Olá, Prof. Ricardo!" 
        subtitle="Aqui está o que está acontecendo hoje."
        rightElement={
          <div className="flex gap-2">
            <button className="p-2 text-slate-500"><Bell size={20} /></button>
            <div className="w-10 h-10 rounded-full border-2 border-blue-600 overflow-hidden">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuAsgAxKyM5G7C1tJ5yrPwZRrolgEWaZDO3bni94ilf053bTZZ51M0QHEJ-gp7TCdGYtT5OA_vDuJVPwrEK2hyvqo6f3LmavKWbm_RQVFvamnt6GhILVCVJQijdt9jmDw4rMkj4OPV-3LUtp3JB-7N9WRuRz2YQEAk5rn0x6TyxzgugA5QO07Nco3wwTaHLDpdmQiY1N61e_qV9EXCjGzFMLSRKDFEwb9dv048l2ogylJXTvrgM7scgIPK2wS-oHusAEKYpnI_Ya10M" alt="Profile" />
            </div>
          </div>
        }
      />
      <main className="p-4 space-y-6">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <span className="text-slate-500 text-xs font-bold uppercase">Presença</span>
              <Users className="text-blue-600" size={16} />
            </div>
            <p className="text-2xl font-bold">94%</p>
            <p className="text-[10px] text-emerald-500 font-bold">+2.4% vs semana</p>
          </div>
          <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
            <div className="flex justify-between items-start mb-2">
              <span className="text-slate-500 text-xs font-bold uppercase">Turmas</span>
              <LayoutGrid className="text-blue-600" size={16} />
            </div>
            <p className="text-2xl font-bold">3/5</p>
            <p className="text-[10px] text-slate-400 font-bold">Próxima: 14:30</p>
          </div>
        </div>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <LayoutGrid size={20} className="text-blue-600" />
              Minhas Turmas
            </h3>
            <button className="text-blue-600 text-sm font-bold">Ver todas</button>
          </div>
          <div className="space-y-4">
            <div onClick={() => onNavigate('attendance')} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm hover:border-blue-600 transition-all cursor-pointer">
              <div className="flex justify-between mb-4">
                <div>
                  <h4 className="font-bold">9º Ano A</h4>
                  <p className="text-xs text-slate-500">Matemática Avançada</p>
                </div>
                <span className="bg-blue-50 dark:bg-blue-900/30 text-blue-600 text-[10px] font-bold px-2 py-1 rounded">SALA 104</span>
              </div>
              <div className="space-y-2">
                <div className="flex justify-between text-[10px] font-bold">
                  <span className="text-slate-400">Progresso</span>
                  <span className="text-blue-600">75%</span>
                </div>
                <div className="h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-600" style={{ width: '75%' }}></div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <CheckSquare size={20} className="text-blue-600" />
              Pendências
            </h3>
          </div>
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-4 space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-amber-50 dark:bg-amber-900/10 border-l-4 border-amber-500">
                <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-full">
                  <Edit3 size={16} className="text-amber-600" />
                </div>
                <div>
                  <p className="text-sm font-bold">Corrigir Provas</p>
                  <p className="text-[10px] text-slate-500">9º Ano A • Vence em 2h</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 dark:bg-blue-900/10 border-l-4 border-blue-600">
                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                  <Send size={16} className="text-blue-600" />
                </div>
                <div>
                  <p className="text-sm font-bold">Lançar Notas</p>
                  <p className="text-[10px] text-slate-500">3º Ano C • Amanhã</p>
                </div>
              </div>
              <div onClick={() => onNavigate('lesson_plan')} className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border-l-4 border-emerald-500 cursor-pointer hover:bg-emerald-100 transition-all">
                <div className="p-2 bg-emerald-100 dark:bg-emerald-900/30 rounded-full">
                  <BookOpen size={16} className="text-emerald-600" />
                </div>
                <div>
                  <p className="text-sm font-bold">Plano de Aula</p>
                  <p className="text-[10px] text-slate-500">Criar novo planejamento</p>
                </div>
              </div>
            </div>
            <button className="w-full p-3 bg-slate-50 dark:bg-slate-800/50 text-blue-600 text-xs font-bold">Ver Agenda Completa</button>
          </div>
        </section>
      </main>
      <button 
        onClick={() => onNavigate('daily_report')}
        className="fixed bottom-24 right-6 w-14 h-14 bg-blue-600 text-white rounded-full shadow-xl flex items-center justify-center active:scale-90 transition-all z-40"
      >
        <Plus size={32} />
      </button>
    </div>
  );
};

const ParentFeed = ({ onNavigate }: { onNavigate: (s: Screen) => void }) => {
  return (
    <div className="pb-24">
      <Header 
        title="SchoolConnect" 
        subtitle="Feed de Atividades"
        rightElement={
          <div className="flex gap-2">
            <button className="p-2 text-slate-500"><Search size={20} /></button>
            <button className="p-2 text-slate-500 relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
          </div>
        }
      />
      <div className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 px-4 py-3 flex gap-6 overflow-x-auto no-scrollbar">
        <div className="flex flex-col items-center gap-1 shrink-0">
          <div className="relative">
            <img src={STUDENTS[1].avatar} className="w-14 h-14 rounded-full border-2 border-blue-600 p-0.5 object-cover" alt="Alice" />
            <span className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 border-2 border-white rounded-full"></span>
          </div>
          <span className="text-[10px] font-bold text-blue-600">Alice</span>
        </div>
        <div className="flex flex-col items-center gap-1 shrink-0 opacity-50 grayscale">
          <img src={STUDENTS[2].avatar} className="w-14 h-14 rounded-full border-2 border-transparent p-0.5 object-cover" alt="Bob" />
          <span className="text-[10px] font-bold text-slate-500">Bob</span>
        </div>
        <div className="flex flex-col items-center gap-1 shrink-0">
          <div className="w-14 h-14 rounded-full border-2 border-dashed border-slate-300 flex items-center justify-center text-slate-400">
            <Plus size={20} />
          </div>
          <span className="text-[10px] font-bold text-slate-400">Adicionar</span>
        </div>
      </div>
      <main className="space-y-4 pt-4">
        {FEED_POSTS.map(post => (
          <article key={post.id} className="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/30 flex items-center justify-center text-blue-600 font-bold text-[10px]">
                  {post.author.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="text-sm font-bold">{post.author}</p>
                  <p className="text-[10px] text-slate-500">{post.role} • {post.time}</p>
                </div>
              </div>
              <button className="text-slate-400"><MoreHorizontal size={20} /></button>
            </div>
            <div className="aspect-square bg-slate-100 dark:bg-slate-800 overflow-hidden">
              <img src={post.image} className="w-full h-full object-cover" alt="Post" />
            </div>
            <div className="p-4">
              <div className="flex gap-4 mb-3">
                <button className={post.liked ? 'text-red-500' : 'text-slate-700 dark:text-slate-300'}><Heart size={24} fill={post.liked ? 'currentColor' : 'none'} /></button>
                <button className="text-slate-700 dark:text-slate-300"><MessageSquare size={24} /></button>
                <button className="text-slate-700 dark:text-slate-300 ml-auto"><Bookmark size={24} /></button>
              </div>
              <p className="text-sm leading-relaxed">
                <span className="font-bold mr-2">{post.author}</span>
                {post.content}
              </p>
              <button className="mt-2 text-xs font-bold text-blue-600">Ver {post.comments} comentários</button>
            </div>
          </article>
        ))}
      </main>
      <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-40">
        <button 
          onClick={() => onNavigate('student_timeline')}
          className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-full shadow-xl hover:bg-blue-700 transition-all active:scale-95"
        >
          <TrendingUp size={20} />
          <span className="font-bold text-sm">Ver Relatório Completo</span>
        </button>
      </div>
    </div>
  );
};

const DailyReport = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title="Relatório Diário" subtitle="Estudante: Leo Harrison" onBack={onBack} />
      <main className="p-4 space-y-6">
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
          <div className="relative">
            <img src={STUDENTS[0].avatar} className="w-16 h-16 rounded-full border-2 border-blue-100 object-cover" alt="Leo" />
            <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white rounded-full"></span>
          </div>
          <div>
            <h3 className="font-bold">Leo Harrison</h3>
            <p className="text-xs text-slate-500">Toddler Room • Teacher Sarah</p>
          </div>
        </div>

        <section className="space-y-3">
          <h3 className="font-bold text-sm flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <CheckCircle2 size={18} className="text-blue-600" />
            Presença
          </h3>
          <div className="flex gap-2 p-1 bg-blue-50 dark:bg-blue-900/20 rounded-xl border border-blue-100 dark:border-blue-900/30">
            <button className="flex-1 py-2 bg-blue-600 text-white text-sm font-bold rounded-lg shadow-sm">Presente</button>
            <button className="flex-1 py-2 text-slate-500 text-sm font-bold">Ausente</button>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="font-bold text-sm flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Utensils size={18} className="text-blue-600" />
            Alimentação
          </h3>
          <div className="grid grid-cols-3 gap-2">
            <button className="flex flex-col items-center p-3 bg-white dark:bg-slate-900 border-2 border-blue-600 rounded-2xl text-blue-600">
              <Sun size={20} />
              <span className="text-[10px] font-bold mt-1">Comeu Bem</span>
            </button>
            <button className="flex flex-col items-center p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-500">
              <TrendingUp size={20} />
              <span className="text-[10px] font-bold mt-1">Parcial</span>
            </button>
            <button className="flex flex-col items-center p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-slate-500">
              <XCircle size={20} />
              <span className="text-[10px] font-bold mt-1">Recusou</span>
            </button>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="font-bold text-sm flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Moon size={18} className="text-blue-600" />
            Sono
          </h3>
          <div className="flex gap-4">
            <div className="flex-1 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center gap-3">
              <div className="w-5 h-5 rounded border-2 border-blue-600 flex items-center justify-center bg-blue-600 text-white">
                <Check size={14} />
              </div>
              <span className="text-xs font-bold">Dormiu (1:30h)</span>
            </div>
            <div className="flex-1 p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex items-center gap-3">
              <div className="w-5 h-5 rounded border-2 border-slate-300"></div>
              <span className="text-xs font-bold text-slate-500">Agitado</span>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="font-bold text-sm flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Baby size={18} className="text-blue-600" />
            Higiene
          </h3>
          <div className="space-y-2">
            <div className="p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl flex justify-between items-center">
              <span className="text-xs font-bold">Troca de Fralda</span>
              <div className="flex items-center gap-3">
                <button className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center font-bold">-</button>
                <span className="font-bold">3</span>
                <button className="w-8 h-8 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 flex items-center justify-center font-bold">+</button>
              </div>
            </div>
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="font-bold text-sm flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Camera size={18} className="text-blue-600" />
            Fotos
          </h3>
          <div className="grid grid-cols-3 gap-2">
            <div className="aspect-square bg-slate-200 dark:bg-slate-800 rounded-2xl border-2 border-dashed border-blue-200 dark:border-blue-900/50 flex items-center justify-center text-blue-300">
              <Plus size={32} />
            </div>
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdI2sTuSWeLC5w8F_sjsmzrSGzBBdB1pkEF1q7uocVji_tJLNAwzNxANg38pzF0MJ6A73zI4dt361GGHWSygc1i8vBBdcldrIq9B0_M3kPLFnFAJ0t2GHrKfjBz34TzFfFQt84-9CcFJc9TgdZVHvGsdyRuEUeAr_O-tlCuf1wSROdq-6yOwTA6RrRcO3dZ9FxQmPiYppA8IH--vKzmr8XC_jaT_oI5GP2JlKI8IphZpva89ht4TuTXGzOnMsGaO5BLxW1whGWW7g" className="aspect-square object-cover rounded-2xl" alt="Activity" />
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDEyZ12jxUIXIB_dBZh0KR7CqL-5zJL0hxFMBknqYYCa7BIksumJUms0jso4hVRZRFGMnPj_Ga-Zy0umQsH0aV5pfgGe9sqIvOYbYH-BAWPWgV-TByh2B6sdJKz0PNdyiW1y3__QtyRjiY73PUmD0x9H1nNSW3P1M48C-UQEqeqhIwfqJH68Sz6xlfmANrNz8vAqgglilRfWZ7QvRajhkuOd2C9Q-MDwd2L_9i6bLx8vmmxHSrb6e7t_3zryIcn8uvTH0T6AiCRTYA" className="aspect-square object-cover rounded-2xl" alt="Activity" />
          </div>
        </section>

        <section className="space-y-3">
          <h3 className="font-bold text-sm flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <FileText size={18} className="text-blue-600" />
            Nota do Professor
          </h3>
          <textarea 
            className="w-full p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 outline-none min-h-[100px]"
            placeholder="Adicione observações para os pais..."
          />
        </section>

        <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all">
          <Send size={20} />
          Enviar Relatório
        </button>
      </main>
    </div>
  );
};

const StudentTimeline = () => {
  return (
    <div className="pb-24">
      <Header title="Hoje, 24 de Maio" subtitle="Enzo Oliveira • 4º Ano A" />
      <main className="p-4">
        <div className="relative border-l-2 border-blue-100 dark:border-blue-900 ml-4 pl-8 space-y-10">
          <div className="relative">
            <div className="absolute -left-[41px] top-0 w-5 h-5 bg-blue-600 rounded-full border-4 border-white dark:border-slate-950"></div>
            <div>
              <time className="text-[10px] font-bold text-slate-400 uppercase">07:55</time>
              <h4 className="font-bold">Entrada Confirmada</h4>
              <p className="text-xs text-slate-500 mt-1">O Enzo chegou à escola e já está em sala de aula.</p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-[41px] top-0 w-5 h-5 bg-amber-500 rounded-full border-4 border-white dark:border-slate-950"></div>
            <div>
              <time className="text-[10px] font-bold text-slate-400 uppercase">10:15</time>
              <h4 className="font-bold">Lanche da Manhã</h4>
              <p className="text-xs text-slate-500 mt-1">Menu: Frutas da estação e iogurte natural. Comeu tudo!</p>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-[41px] top-0 w-5 h-5 bg-blue-600 rounded-full border-4 border-white dark:border-slate-950"></div>
            <div className="space-y-3">
              <div>
                <time className="text-[10px] font-bold text-slate-400 uppercase">11:30</time>
                <h4 className="font-bold">Aula de Artes</h4>
                <p className="text-xs text-slate-500 mt-1">Trabalhando com texturas e cores primárias hoje.</p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlsFlEJ5MtBzDgpi7vMOc2bTatDwOD25_PmKgreAV7S-_TFAmqh42xLLgmCTC3XMusqRMFX1uzrXNHlDwpVGpb1R8c6GnM7qqctMzBVU5yvrPYLp2Sm9IxEccu_vuZjC6Z9TPW42SeNT__FkGlxBHrT7O27qXweBL0_1v4EL54XLN5nPqUh_vAol2ioCA3yxD59NcnCnCQY8tZe3bw5SHQyzMTpsMyszRXl5-lu9bbzarMfai9JeiO7Wnbe5cBdhf84k6-8L8McqE" className="rounded-xl aspect-square object-cover" alt="Art" />
                <div className="relative rounded-xl overflow-hidden aspect-square">
                  <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuCoL0Z0hs9ynutV-Tf67fn-77C6WU1OCabjNQYsOdJCxhBuSs0A4bh-2ULDZ0vZEwM-9QkTAF6xxlubgR9W07ZmDxQ7mSwe05WFe6bENmDzNwy39QfERkvyRlMuweX_j8cTYr76eTOyVxiHMbkd21pIcIlGZBbQpMuA4Qe7w4dWRQoNgrselzUh0_6_jHJeTmfWKrwf-RZyuOiIcmt6S5vkXEZV6_gj8antG1G72b9tfA7NXQf9s9t5ESotbPZtpKW7F7uN4AVa7O0" className="w-full h-full object-cover" alt="Art" />
                  <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <span className="text-white text-xs font-bold">+2 fotos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-[41px] top-0 w-5 h-5 bg-emerald-500 rounded-full border-4 border-white dark:border-slate-950"></div>
            <div>
              <time className="text-[10px] font-bold text-slate-400 uppercase">12:30</time>
              <h4 className="font-bold">Almoço Concluído</h4>
              <p className="text-xs text-slate-500 mt-1">Refeição equilibrada: Arroz, feijão, frango grelhado e brócolis.</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

const CalendarScreen = () => {
  return (
    <div className="pb-24">
      <Header title="Calendário Escolar" rightElement={<button className="p-2 text-blue-600"><Filter size={20} /></button>} />
      <main className="p-4 space-y-6">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-800">
          <div className="flex justify-between items-center mb-6">
            <button className="p-1"><ChevronLeft size={20} /></button>
            <h3 className="font-bold uppercase tracking-widest text-sm">Outubro 2023</h3>
            <button className="p-1 rotate-180"><ChevronLeft size={20} /></button>
          </div>
          <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-400 mb-2">
            <span>DOM</span><span>SEG</span><span>TER</span><span>QUA</span><span>QUI</span><span>SEX</span><span>SÁB</span>
          </div>
          <div className="grid grid-cols-7 gap-y-2">
            {Array.from({ length: 31 }).map((_, i) => (
              <div key={i} className={`h-10 flex items-center justify-center relative ${i + 1 === 5 ? 'bg-blue-600 text-white rounded-xl shadow-lg' : ''}`}>
                <span className="text-sm font-medium">{i + 1}</span>
                {(i + 1 === 2 || i + 1 === 6) && <div className="absolute bottom-1 w-1 h-1 bg-blue-600 rounded-full"></div>}
              </div>
            ))}
          </div>
        </div>

        <section className="space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold">Quinta-feira, 5 Out</h3>
            <span className="text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-2 py-1 rounded-full">Hoje</span>
          </div>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-10 text-right">
                <p className="text-xs font-bold">08:00</p>
                <div className="w-0.5 h-full bg-slate-100 dark:bg-slate-800 mx-auto mt-2"></div>
              </div>
              <div className="flex-1 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="flex justify-between">
                  <div>
                    <h4 className="font-bold text-sm">Matemática</h4>
                    <p className="text-[10px] text-slate-500">Prof. Roberto Silva • Sala 102</p>
                  </div>
                  <Calculator size={18} className="text-blue-600" />
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-10 text-right">
                <p className="text-xs font-bold">14:00</p>
              </div>
              <div className="flex-1 bg-blue-50 dark:bg-blue-900/20 p-4 rounded-2xl border border-blue-100 dark:border-blue-900/30">
                <h4 className="font-bold text-sm text-blue-600">Reunião de Pais e Mestres</h4>
                <p className="text-[10px] text-slate-500 mt-1">Auditório Principal • 14:00 - 15:30</p>
                <button className="mt-3 px-3 py-1.5 bg-blue-600 text-white text-[10px] font-bold rounded-lg">Confirmar Presença</button>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

const ProfileScreen = ({ onLogout, role }: { onLogout: () => void, role: UserRole }) => {
  return (
    <div className="pb-24">
      <Header title="Meu Perfil" rightElement={<button onClick={onLogout} className="p-2 text-red-500"><LogOut size={20} /></button>} />
      <main className="p-6 flex flex-col items-center">
        <div className="relative mb-6">
          <div className="w-32 h-32 rounded-full border-4 border-white dark:border-slate-800 shadow-xl overflow-hidden">
            <img src={role === 'teacher' ? 'https://lh3.googleusercontent.com/aida-public/AB6AXuAsgAxKyM5G7C1tJ5yrPwZRrolgEWaZDO3bni94ilf053bTZZ51M0QHEJ-gp7TCdGYtT5OA_vDuJVPwrEK2hyvqo6f3LmavKWbm_RQVFvamnt6GhILVCVJQijdt9jmDw4rMkj4OPV-3LUtp3JB-7N9WRuRz2YQEAk5rn0x6TyxzgugA5QO07Nco3wwTaHLDpdmQiY1N61e_qV9EXCjGzFMLSRKDFEwb9dv048l2ogylJXTvrgM7scgIPK2wS-oHusAEKYpnI_Ya10M' : STUDENTS[1].avatar} alt="Profile" />
          </div>
          <button className="absolute bottom-1 right-1 bg-blue-600 text-white p-2 rounded-full border-2 border-white shadow-md">
            <Camera size={16} />
          </button>
        </div>
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold">{role === 'teacher' ? 'Prof. Ricardo' : 'Família Silva'}</h2>
          <p className="text-blue-600 font-medium">{role === 'teacher' ? 'Matemática Avançada' : 'Responsável: Alice & Bob'}</p>
        </div>

        <div className="w-full space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
            <div className="p-4 flex justify-between items-center border-b border-slate-50 dark:border-slate-800">
              <span className="text-slate-500 text-sm">E-mail</span>
              <span className="font-bold text-sm">ricardo@escola.com</span>
            </div>
            <div className="p-4 flex justify-between items-center border-b border-slate-50 dark:border-slate-800">
              <span className="text-slate-500 text-sm">Telefone</span>
              <span className="font-bold text-sm">(11) 98765-4321</span>
            </div>
            <div className="p-4 flex justify-between items-center">
              <span className="text-slate-500 text-sm">Notificações</span>
              <div className="w-10 h-5 bg-blue-600 rounded-full relative">
                <div className="absolute right-0.5 top-0.5 w-4 h-4 bg-white rounded-full"></div>
              </div>
            </div>
          </div>
          
          <button className="w-full py-4 bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 font-bold rounded-2xl flex items-center justify-center gap-2">
            <Settings size={20} />
            Configurações da Conta
          </button>
        </div>
      </main>
    </div>
  );
};

const LessonPlanScreen = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title="Plano de Aula" onBack={onBack} />
      <main className="p-4 space-y-6 max-w-md mx-auto">
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-sm border border-slate-100 dark:border-slate-800">
          <p className="text-sm font-bold flex items-center gap-2 mb-4">
            <Calendar size={18} className="text-blue-600" />
            Data da Aula
          </p>
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
            <div className="flex justify-between items-center mb-4">
              <button className="text-blue-600"><ChevronLeft size={20} /></button>
              <span className="text-xs font-bold uppercase">Outubro 2023</span>
              <button className="text-blue-600 rotate-180"><ChevronLeft size={20} /></button>
            </div>
            <div className="grid grid-cols-7 text-center text-[10px] font-bold text-slate-400 mb-2">
              <span>D</span><span>S</span><span>T</span><span>Q</span><span>Q</span><span>S</span><span>S</span>
            </div>
            <div className="grid grid-cols-7 gap-y-1">
              {Array.from({ length: 14 }).map((_, i) => (
                <div key={i} className={`h-8 flex items-center justify-center rounded-lg ${i + 1 === 5 ? 'bg-blue-600 text-white' : 'text-slate-400'}`}>
                  <span className="text-xs font-medium">{i + 1}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold ml-1">Assunto</label>
          <input 
            type="text" 
            placeholder="Ex: Introdução à Álgebra" 
            className="w-full p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm font-bold ml-1">Descrição e Objetivos</label>
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden">
            <div className="flex gap-2 p-2 bg-slate-50 dark:bg-slate-800/50 border-b border-slate-100 dark:border-slate-800">
              <button className="p-1 text-slate-500"><Palette size={16} /></button>
              <button className="p-1 text-slate-500"><FileText size={16} /></button>
              <button className="p-1 text-slate-500"><Paperclip size={16} /></button>
            </div>
            <textarea 
              className="w-full p-4 bg-transparent text-sm outline-none min-h-[120px] resize-none"
              placeholder="Descreva o que será abordado na aula..."
            />
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-bold ml-1">Tarefas e Atividades</label>
          <div className="space-y-2">
            <div className="flex items-center gap-3 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl">
              <div className="w-5 h-5 rounded border-2 border-slate-300"></div>
              <input type="text" placeholder="Adicionar nova tarefa..." className="flex-1 bg-transparent text-sm outline-none" />
              <Plus size={20} className="text-blue-600" />
            </div>
            <div className="flex items-center gap-3 p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl opacity-60">
              <CheckCircle2 size={20} className="text-blue-600" />
              <span className="text-sm line-through">Preparar slides da apresentação</span>
              <XCircle size={16} className="text-slate-400 ml-auto" />
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <label className="text-sm font-bold ml-1">Anexos</label>
          <div className="grid grid-cols-2 gap-3">
            <button className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
              <FileText size={24} />
              <span className="text-[10px] font-bold mt-1">PDF / Documento</span>
            </button>
            <button className="flex flex-col items-center justify-center p-4 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
              <Camera size={24} />
              <span className="text-[10px] font-bold mt-1">Imagem / Mídia</span>
            </button>
          </div>
        </div>

        <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all">
          <Save size={20} />
          Salvar Plano de Aula
        </button>
      </main>
    </div>
  );
};

const GradesAbsencesScreen = ({ onJustify }: { onJustify: () => void }) => {
  const [activeTab, setActiveTab] = useState<'grades' | 'absences'>('grades');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title="Desempenho Acadêmico" subtitle="Alice Silva • 4º Ano A" />
      
      <div className="p-4">
        <div className="flex p-1 bg-white dark:bg-slate-900 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm mb-6">
          <button 
            onClick={() => setActiveTab('grades')}
            className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${activeTab === 'grades' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500'}`}
          >
            Notas
          </button>
          <button 
            onClick={() => setActiveTab('absences')}
            className={`flex-1 py-3 text-sm font-bold rounded-xl transition-all ${activeTab === 'absences' ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500'}`}
          >
            Faltas
          </button>
        </div>

        {activeTab === 'grades' ? (
          <div className="space-y-4">
            {[
              { subject: 'Matemática', p1: 8.5, p2: 9.0, media: 8.8, status: 'Aprovado' },
              { subject: 'Português', p1: 7.0, p2: 8.5, media: 7.8, status: 'Aprovado' },
              { subject: 'Ciências', p1: 9.5, p2: 10, media: 9.8, status: 'Aprovado' },
              { subject: 'História', p1: 6.5, p2: 7.0, media: 6.8, status: 'Em Recuperação' },
            ].map((item, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm">
                <div className="flex justify-between items-center mb-4">
                  <h4 className="font-bold">{item.subject}</h4>
                  <span className={`text-[10px] font-bold px-2 py-1 rounded-full ${item.status === 'Aprovado' ? 'bg-emerald-50 text-emerald-600' : 'bg-amber-50 text-amber-600'}`}>
                    {item.status}
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">P1</p>
                    <p className="font-bold">{item.p1.toFixed(1)}</p>
                  </div>
                  <div className="text-center">
                    <p className="text-[10px] text-slate-400 font-bold uppercase">P2</p>
                    <p className="font-bold">{item.p2.toFixed(1)}</p>
                  </div>
                  <div className="text-center bg-blue-50 dark:bg-blue-900/20 rounded-xl py-1">
                    <p className="text-[10px] text-blue-600 font-bold uppercase">Média</p>
                    <p className="font-bold text-blue-600">{item.media.toFixed(1)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm text-center">
              <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-blue-50 dark:bg-blue-900/30 text-blue-600 mb-4">
                <span className="text-3xl font-bold">04</span>
              </div>
              <h4 className="font-bold text-lg">Total de Faltas</h4>
              <p className="text-sm text-slate-500 mt-1">Limite permitido: 15 faltas</p>
              <div className="mt-6 h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <div className="h-full bg-blue-600" style={{ width: '26%' }}></div>
              </div>
              <p className="text-[10px] font-bold text-slate-400 mt-2 uppercase">26% do limite atingido</p>
            </div>

            <div className="space-y-3">
              <h4 className="text-sm font-bold ml-1">Histórico Recente</h4>
              {[
                { date: '22 Out', status: 'Falta', justified: false },
                { date: '15 Out', status: 'Falta', justified: true },
                { date: '05 Out', status: 'Presença', justified: false },
              ].map((item, i) => (
                <div key={i} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-2 rounded-full ${item.status === 'Presença' ? 'bg-emerald-500' : 'bg-red-500'}`}></div>
                    <div>
                      <p className="text-sm font-bold">{item.date}</p>
                      <p className="text-[10px] text-slate-500">{item.status}</p>
                    </div>
                  </div>
                  {item.status === 'Falta' && !item.justified && (
                    <button 
                      onClick={onJustify}
                      className="text-[10px] font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/30 px-3 py-1.5 rounded-lg"
                    >
                      Justificar
                    </button>
                  )}
                  {item.justified && (
                    <span className="text-[10px] font-bold text-emerald-600 flex items-center gap-1">
                      <CheckCircle2 size={12} />
                      Justificada
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

const JustifyAbsenceScreen = ({ onBack }: { onBack: () => void }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 pb-24">
      <Header title="Justificar Falta" onBack={onBack} />
      <main className="p-6 space-y-6 max-w-md mx-auto">
        <div className="bg-blue-600 rounded-3xl p-6 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <p className="text-xs font-bold opacity-80 uppercase tracking-widest mb-1">Data da Ausência</p>
            <h3 className="text-2xl font-bold">22 de Outubro, 2023</h3>
            <p className="text-sm opacity-90 mt-2">Alice Silva • 4º Ano A</p>
          </div>
          <div className="absolute -right-4 -bottom-4 opacity-10 rotate-12">
            <Calendar size={120} />
          </div>
        </div>

        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-bold ml-1">Motivo da Falta</label>
            <select className="w-full p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-blue-500 appearance-none">
              <option>Problemas de Saúde / Consulta Médica</option>
              <option>Assuntos Familiares</option>
              <option>Problemas de Transporte</option>
              <option>Outros</option>
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold ml-1">Observações</label>
            <textarea 
              className="w-full p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl text-sm outline-none focus:ring-2 focus:ring-blue-500 min-h-[120px]"
              placeholder="Descreva brevemente o motivo..."
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold ml-1">Anexar Atestado (Opcional)</label>
            <button className="w-full p-8 border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl flex flex-col items-center justify-center text-slate-400 hover:text-blue-600 hover:bg-blue-50 transition-all">
              <Paperclip size={32} />
              <span className="text-xs font-bold mt-2">Clique para fazer upload</span>
              <span className="text-[10px] mt-1">PDF, JPG ou PNG (Máx 5MB)</span>
            </button>
          </div>
        </div>

        <button 
          onClick={onBack}
          className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-all"
        >
          <Send size={20} />
          Enviar Justificativa
        </button>
      </main>
    </div>
  );
};

const ProfileSelectionScreen = ({ onSelect }: { onSelect: (student: Student) => void }) => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col">
      <Header title="Selecionar Perfil" />
      <main className="flex-1 p-6 max-w-md mx-auto w-full space-y-8">
        <div>
          <h2 className="text-2xl font-bold">Olá, Família Silva</h2>
          <p className="text-slate-500 dark:text-slate-400 mt-1">Qual perfil você deseja acessar hoje?</p>
        </div>

        <div className="space-y-4">
          <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Seus Filhos</h3>
          
          <button 
            onClick={() => onSelect(STUDENTS[1])}
            className="w-full flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-600 transition-all group text-left"
          >
            <div className="relative">
              <img src={STUDENTS[1].avatar} className="w-16 h-16 rounded-full border-2 border-blue-100 object-cover" alt="Lucas" />
              <span className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
            </div>
            <div className="flex-1">
              <p className="text-lg font-bold">Lucas Silva</p>
              <div className="flex items-center gap-1 text-blue-600">
                <GraduationCap size={14} />
                <span className="text-xs font-bold">Escola Primária Horizonte</span>
              </div>
            </div>
            <ChevronRight className="text-slate-300 group-hover:text-blue-600 transition-colors" />
          </button>

          <button 
            onClick={() => onSelect(STUDENTS[2])}
            className="w-full flex items-center gap-4 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm hover:border-blue-600 transition-all group text-left"
          >
            <div className="relative">
              <img src={STUDENTS[2].avatar} className="w-16 h-16 rounded-full border-2 border-blue-100 object-cover" alt="Mariana" />
            </div>
            <div className="flex-1">
              <p className="text-lg font-bold">Mariana Silva</p>
              <div className="flex items-center gap-1 text-blue-600">
                <GraduationCap size={14} />
                <span className="text-xs font-bold">Colégio Avançar Premium</span>
              </div>
            </div>
            <ChevronRight className="text-slate-300 group-hover:text-blue-600 transition-colors" />
          </button>

          <button className="w-full flex items-center justify-center gap-2 p-4 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-800 text-slate-400 hover:text-blue-600 hover:border-blue-600 transition-all">
            <Plus size={20} />
            <span className="text-sm font-bold">Adicionar novo dependente</span>
          </button>
        </div>

        <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-2xl border border-blue-100 dark:border-blue-900/30 flex gap-3">
          <Info className="text-blue-600 shrink-0" size={20} />
          <div>
            <p className="text-xs font-bold text-blue-600">Dica de Segurança</p>
            <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              Ao selecionar um perfil, você terá acesso restrito às informações acadêmicas e financeiras do aluno escolhido.
            </p>
          </div>
        </div>
      </main>
    </div>
  );
};

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('login');
  const [role, setRole] = useState<UserRole>('teacher');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const handleLogin = (selectedRole: UserRole) => {
    setRole(selectedRole);
    if (selectedRole === 'teacher') {
      setScreen('teacher_dashboard');
    } else {
      setScreen('profile_selection');
    }
  };

  const handleLogout = () => {
    setScreen('login');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'login':
        return <LoginScreen onLogin={handleLogin} />;
      case 'profile_selection':
        return <ProfileSelectionScreen onSelect={() => setScreen('parent_feed')} />;
      case 'grades_absences':
        return <GradesAbsencesScreen onJustify={() => setScreen('justify_absence')} />;
      case 'justify_absence':
        return <JustifyAbsenceScreen onBack={() => setScreen('grades_absences')} />;
      case 'teacher_dashboard':
        return <TeacherDashboard onNavigate={setScreen} />;
      case 'parent_feed':
        return <ParentFeed onNavigate={setScreen} />;
      case 'daily_report':
        return <DailyReport onBack={() => setScreen('teacher_dashboard')} />;
      case 'student_timeline':
        return <StudentTimeline />;
      case 'calendar':
        return <CalendarScreen />;
      case 'profile':
        return <ProfileScreen onLogout={handleLogout} role={role} />;
      case 'lesson_plan':
        return <LessonPlanScreen onBack={() => setScreen('teacher_dashboard')} />;
      case 'attendance':
        return (
          <div className="pb-24">
            <Header title="Chamada Diária" subtitle="9º Ano A - Matutino" onBack={() => setScreen('teacher_dashboard')} />
            <main className="p-4 space-y-4">
              {STUDENTS.map((s, i) => (
                <div key={s.id} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 shadow-sm flex items-center gap-4">
                  <div className="relative">
                    <img src={s.avatar} className="w-14 h-14 rounded-full border-2 border-blue-50 object-cover" alt={s.name} />
                    <div className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white ${i % 3 === 0 ? 'bg-red-500' : 'bg-green-500'}`}></div>
                  </div>
                  <div className="flex-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase">{String(i + 1).padStart(2, '0')}</p>
                    <h4 className="font-bold">{s.name}</h4>
                    <p className={`text-xs font-bold ${i % 3 === 0 ? 'text-red-500' : 'text-emerald-500'}`}>{i % 3 === 0 ? 'Faltou' : 'Presente'}</p>
                  </div>
                  <div className="w-14 h-8 bg-blue-100 dark:bg-blue-900/30 rounded-full p-1 relative">
                    <div className={`w-6 h-6 bg-blue-600 rounded-full shadow-md transition-all ${i % 3 === 0 ? 'translate-x-0 bg-slate-400' : 'translate-x-6 bg-blue-600'}`}></div>
                  </div>
                </div>
              ))}
            </main>
            <div className="fixed bottom-24 left-0 right-0 p-4 max-w-md mx-auto">
              <button className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl shadow-lg flex items-center justify-center gap-2">
                <Check size={20} />
                Confirmar Chamada
              </button>
            </div>
          </div>
        );
      default:
        return <div className="p-8 text-center">Tela em desenvolvimento</div>;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans selection:bg-blue-100 selection:text-blue-900">
      <div className="max-w-md mx-auto bg-white dark:bg-slate-950 min-h-screen shadow-2xl relative overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={screen}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {renderScreen()}
          </motion.div>
        </AnimatePresence>
        
        {screen !== 'login' && screen !== 'profile_selection' && (
          <BottomNav active={screen} onChange={setScreen} role={role} />
        )}

        {/* Dark Mode Toggle */}
        <button 
          onClick={() => setIsDarkMode(!isDarkMode)}
          className="fixed top-4 right-4 z-50 p-2 bg-white/50 dark:bg-slate-800/50 backdrop-blur-md rounded-full shadow-lg border border-white/20"
        >
          {isDarkMode ? <Sun size={20} className="text-amber-400" /> : <Moon size={20} className="text-blue-600" />}
        </button>
      </div>
    </div>
  );
}
