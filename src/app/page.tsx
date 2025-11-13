'use client'

import { useState } from 'react'
import { 
  Dumbbell, 
  Apple, 
  TrendingUp, 
  Trophy, 
  Users, 
  Heart, 
  Zap,
  Target,
  Brain,
  Camera,
  Flame,
  Award,
  Calendar,
  Activity,
  Moon,
  Sparkles,
  ChevronRight,
  Play,
  Star,
  MessageCircle,
  Share2,
  BarChart3,
  Clock,
  Droplet,
  Wind
} from 'lucide-react'

export default function FitMatchApp() {
  const [currentScreen, setCurrentScreen] = useState<'welcome' | 'onboarding' | 'dashboard' | 'workout' | 'nutrition' | 'gamification' | 'community' | 'profile' | 'reports'>('welcome')
  const [onboardingStep, setOnboardingStep] = useState(1)

  // Welcome Screen
  const WelcomeScreen = () => (
    <div className="min-h-screen bg-gradient-to-br from-[#0D7377] via-[#0A0E27] to-[#14FFEC] flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-32 h-32 bg-[#A4FF3D] rounded-full opacity-10 blur-3xl animate-float"></div>
        <div className="absolute bottom-40 right-20 w-40 h-40 bg-[#14FFEC] rounded-full opacity-10 blur-3xl animate-float" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-[#A4FF3D] rounded-full opacity-10 blur-2xl animate-float" style={{ animationDelay: '2s' }}></div>
      </div>

      <div className="relative z-10 text-center space-y-8 max-w-md animate-slide-up">
        {/* Logo */}
        <div className="flex items-center justify-center space-x-3">
          <div className="relative">
            <Zap className="w-16 h-16 text-[#A4FF3D] animate-pulse-glow" />
            <Dumbbell className="w-8 h-8 text-[#14FFEC] absolute -bottom-2 -right-2" />
          </div>
        </div>

        {/* Title */}
        <div className="space-y-3">
          <h1 className="text-6xl font-bold text-white tracking-tight">
            FIT<span className="text-[#A4FF3D]">MATCH</span>
          </h1>
          <p className="text-xl text-white/80 font-light">
            O teu coach de IA pessoal
          </p>
        </div>

        {/* Features */}
        <div className="grid grid-cols-3 gap-4 py-6">
          <div className="flex flex-col items-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center">
              <Brain className="w-7 h-7 text-[#14FFEC]" />
            </div>
            <span className="text-xs text-white/70">IA Inteligente</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center">
              <Trophy className="w-7 h-7 text-[#A4FF3D]" />
            </div>
            <span className="text-xs text-white/70">Gamificação</span>
          </div>
          <div className="flex flex-col items-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center">
              <Users className="w-7 h-7 text-[#14FFEC]" />
            </div>
            <span className="text-xs text-white/70">Comunidade</span>
          </div>
        </div>

        {/* CTA Button */}
        <button 
          onClick={() => setCurrentScreen('onboarding')}
          className="w-full bg-gradient-to-r from-[#A4FF3D] to-[#14FFEC] text-[#0A0E27] font-bold py-4 px-8 rounded-2xl text-lg shadow-2xl hover:shadow-[#A4FF3D]/50 transition-all duration-300 hover:scale-105 flex items-center justify-center space-x-2"
        >
          <span>Começar Jornada</span>
          <ChevronRight className="w-5 h-5" />
        </button>

        <p className="text-sm text-white/50">
          Já tens conta? <button className="text-[#14FFEC] font-semibold hover:underline">Entrar</button>
        </p>
      </div>
    </div>
  )

  // Onboarding Screen
  const OnboardingScreen = () => (
    <div className="min-h-screen bg-[#0A0E27] text-white p-6">
      <div className="max-w-md mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm text-white/60">Passo {onboardingStep} de 5</span>
            <span className="text-sm text-[#A4FF3D] font-semibold">{onboardingStep * 20}%</span>
          </div>
          <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-[#A4FF3D] to-[#14FFEC] transition-all duration-500"
              style={{ width: `${onboardingStep * 20}%` }}
            ></div>
          </div>
        </div>

        {/* Step Content */}
        {onboardingStep === 1 && (
          <div className="space-y-6 animate-slide-up">
            <div className="text-center space-y-3">
              <Target className="w-16 h-16 text-[#A4FF3D] mx-auto" />
              <h2 className="text-3xl font-bold">Qual é o teu objetivo?</h2>
              <p className="text-white/60">Vamos personalizar tudo para ti</p>
            </div>

            <div className="space-y-3">
              {['Perder Peso', 'Ganhar Massa', 'Definir Corpo', 'Melhorar Saúde', 'Aumentar Energia'].map((goal) => (
                <button
                  key={goal}
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#A4FF3D] hover:bg-[#A4FF3D]/10 transition-all duration-300 text-left flex items-center justify-between group"
                >
                  <span className="font-medium">{goal}</span>
                  <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-[#A4FF3D] transition-colors" />
                </button>
              ))}
            </div>
          </div>
        )}

        {onboardingStep === 2 && (
          <div className="space-y-6 animate-slide-up">
            <div className="text-center space-y-3">
              <Activity className="w-16 h-16 text-[#14FFEC] mx-auto" />
              <h2 className="text-3xl font-bold">Qual é o teu nível?</h2>
              <p className="text-white/60">Vamos adaptar os treinos</p>
            </div>

            <div className="space-y-3">
              {[
                { level: 'Iniciante', desc: 'Nunca treinei ou parei há muito tempo' },
                { level: 'Intermédio', desc: 'Treino regularmente há alguns meses' },
                { level: 'Avançado', desc: 'Treino há anos e conheço técnicas' }
              ].map((item) => (
                <button
                  key={item.level}
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 hover:border-[#14FFEC] hover:bg-[#14FFEC]/10 transition-all duration-300 text-left"
                >
                  <div className="font-medium mb-1">{item.level}</div>
                  <div className="text-sm text-white/50">{item.desc}</div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Navigation */}
        <div className="flex gap-3 mt-8">
          {onboardingStep > 1 && (
            <button
              onClick={() => setOnboardingStep(onboardingStep - 1)}
              className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 font-semibold hover:bg-white/10 transition-all"
            >
              Voltar
            </button>
          )}
          <button
            onClick={() => {
              if (onboardingStep < 5) {
                setOnboardingStep(onboardingStep + 1)
              } else {
                setCurrentScreen('dashboard')
              }
            }}
            className="flex-1 py-3 rounded-xl bg-gradient-to-r from-[#A4FF3D] to-[#14FFEC] text-[#0A0E27] font-bold hover:shadow-lg hover:shadow-[#A4FF3D]/30 transition-all"
          >
            {onboardingStep === 5 ? 'Finalizar' : 'Continuar'}
          </button>
        </div>
      </div>
    </div>
  )

  // Dashboard Screen
  const DashboardScreen = () => (
    <div className="min-h-screen bg-gradient-to-b from-[#0A0E27] to-[#0D7377]/20 text-white pb-24">
      {/* Header */}
      <div className="p-6 pb-8 bg-gradient-to-br from-[#0D7377] to-[#0A0E27]">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Olá, João! 👋</h1>
            <p className="text-white/60 text-sm">Vamos arrasar hoje!</p>
          </div>
          <div className="flex items-center space-x-3">
            <button className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#A4FF3D]" />
            </button>
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#A4FF3D] to-[#14FFEC] flex items-center justify-center font-bold text-[#0A0E27]">
              J
            </div>
          </div>
        </div>

        {/* Daily Stats */}
        <div className="grid grid-cols-3 gap-3">
          <div className="glass-effect rounded-2xl p-4 text-center">
            <Flame className="w-6 h-6 text-orange-400 mx-auto mb-2" />
            <div className="text-2xl font-bold">1,847</div>
            <div className="text-xs text-white/60">kcal</div>
          </div>
          <div className="glass-effect rounded-2xl p-4 text-center">
            <Activity className="w-6 h-6 text-[#14FFEC] mx-auto mb-2" />
            <div className="text-2xl font-bold">8,432</div>
            <div className="text-xs text-white/60">passos</div>
          </div>
          <div className="glass-effect rounded-2xl p-4 text-center">
            <Droplet className="w-6 h-6 text-blue-400 mx-auto mb-2" />
            <div className="text-2xl font-bold">1.8L</div>
            <div className="text-xs text-white/60">água</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-6 space-y-6">
        {/* Today's Workout */}
        <div className="glass-effect rounded-3xl p-6 border border-[#A4FF3D]/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold">Treino de Hoje</h3>
            <span className="text-xs text-[#A4FF3D] font-semibold">45 min</span>
          </div>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#A4FF3D] to-[#14FFEC] flex items-center justify-center">
                <Dumbbell className="w-6 h-6 text-[#0A0E27]" />
              </div>
              <div className="flex-1">
                <div className="font-semibold">Treino de Peito e Tríceps</div>
                <div className="text-sm text-white/60">8 exercícios • Nível Intermédio</div>
              </div>
            </div>
            <button 
              onClick={() => setCurrentScreen('workout')}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-[#A4FF3D] to-[#14FFEC] text-[#0A0E27] font-bold flex items-center justify-center space-x-2 hover:shadow-lg hover:shadow-[#A4FF3D]/30 transition-all"
            >
              <Play className="w-5 h-5" />
              <span>Iniciar Treino</span>
            </button>
          </div>
        </div>

        {/* Nutrition Summary */}
        <div className="glass-effect rounded-3xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold flex items-center space-x-2">
              <Apple className="w-5 h-5 text-[#14FFEC]" />
              <span>Nutrição Hoje</span>
            </h3>
            <button 
              onClick={() => setCurrentScreen('nutrition')}
              className="text-sm text-[#14FFEC] font-semibold"
            >
              Ver mais
            </button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/60">Calorias</span>
              <span className="font-semibold">1,847 / 2,200</span>
            </div>
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-[#A4FF3D] to-[#14FFEC]" style={{ width: '84%' }}></div>
            </div>
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div>
                <div className="text-xs text-white/60 mb-1">Proteína</div>
                <div className="text-sm font-semibold">89g / 120g</div>
              </div>
              <div>
                <div className="text-xs text-white/60 mb-1">Carbs</div>
                <div className="text-sm font-semibold">156g / 200g</div>
              </div>
              <div>
                <div className="text-xs text-white/60 mb-1">Gordura</div>
                <div className="text-sm font-semibold">45g / 60g</div>
              </div>
            </div>
          </div>
        </div>

        {/* Gamification Preview */}
        <div className="glass-effect rounded-3xl p-6 bg-gradient-to-br from-[#A4FF3D]/10 to-[#14FFEC]/10 border border-[#A4FF3D]/20">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-bold flex items-center space-x-2">
              <Trophy className="w-5 h-5 text-[#A4FF3D]" />
              <span>Desafio Semanal</span>
            </h3>
            <button 
              onClick={() => setCurrentScreen('gamification')}
              className="text-sm text-[#A4FF3D] font-semibold"
            >
              Ver ranking
            </button>
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Treinar 5x esta semana</span>
              <span className="text-[#A4FF3D] font-bold">3/5</span>
            </div>
            <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
              <div className="h-full bg-[#A4FF3D]" style={{ width: '60%' }}></div>
            </div>
            <div className="flex items-center space-x-2 text-sm text-white/60">
              <Award className="w-4 h-4 text-[#A4FF3D]" />
              <span>+500 XP ao completar</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => setCurrentScreen('community')}
            className="glass-effect rounded-2xl p-4 flex flex-col items-center space-y-2 hover:border-[#14FFEC]/50 transition-all"
          >
            <Users className="w-8 h-8 text-[#14FFEC]" />
            <span className="text-sm font-semibold">Comunidade</span>
          </button>
          <button 
            onClick={() => setCurrentScreen('reports')}
            className="glass-effect rounded-2xl p-4 flex flex-col items-center space-y-2 hover:border-[#A4FF3D]/50 transition-all"
          >
            <BarChart3 className="w-8 h-8 text-[#A4FF3D]" />
            <span className="text-sm font-semibold">Relatórios</span>
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
    </div>
  )

  // Workout Screen
  const WorkoutScreen = () => (
    <div className="min-h-screen bg-[#0A0E27] text-white pb-24">
      {/* Header */}
      <div className="p-6 bg-gradient-to-br from-[#0D7377] to-[#0A0E27]">
        <button onClick={() => setCurrentScreen('dashboard')} className="mb-4 text-white/60 hover:text-white">
          ← Voltar
        </button>
        <h1 className="text-2xl font-bold mb-2">Treino de Peito e Tríceps</h1>
        <div className="flex items-center space-x-4 text-sm text-white/60">
          <span className="flex items-center space-x-1">
            <Clock className="w-4 h-4" />
            <span>45 min</span>
          </span>
          <span className="flex items-center space-x-1">
            <Flame className="w-4 h-4" />
            <span>~380 kcal</span>
          </span>
          <span className="flex items-center space-x-1">
            <Activity className="w-4 h-4" />
            <span>Intermédio</span>
          </span>
        </div>
      </div>

      {/* 3D Coach Preview */}
      <div className="p-6">
        <div className="glass-effect rounded-3xl p-6 mb-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-[#A4FF3D]/20 to-[#14FFEC]/20"></div>
          <div className="relative z-10 text-center space-y-4">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-[#A4FF3D] to-[#14FFEC] flex items-center justify-center">
              <Camera className="w-12 h-12 text-[#0A0E27]" />
            </div>
            <div>
              <h3 className="font-bold text-lg mb-1">Coach Virtual 3D</h3>
              <p className="text-sm text-white/60">Ativa a câmara para correção de postura em tempo real</p>
            </div>
            <button className="px-6 py-2 rounded-xl bg-white/10 border border-white/20 text-sm font-semibold hover:bg-white/20 transition-all">
              Ativar Câmara
            </button>
          </div>
        </div>

        {/* Exercise List */}
        <div className="space-y-3">
          <h3 className="font-bold text-lg mb-4">Exercícios (8)</h3>
          
          {[
            { name: 'Supino Reto', sets: '4x12', rest: '90s', completed: true },
            { name: 'Supino Inclinado', sets: '3x12', rest: '90s', completed: true },
            { name: 'Crucifixo', sets: '3x15', rest: '60s', completed: false },
            { name: 'Flexões', sets: '3x20', rest: '60s', completed: false },
            { name: 'Tríceps Testa', sets: '4x12', rest: '75s', completed: false },
            { name: 'Tríceps Corda', sets: '3x15', rest: '60s', completed: false },
            { name: 'Mergulho', sets: '3x12', rest: '90s', completed: false },
            { name: 'Tríceps Unilateral', sets: '3x12', rest: '60s', completed: false }
          ].map((exercise, idx) => (
            <div 
              key={idx}
              className={`glass-effect rounded-2xl p-4 border ${exercise.completed ? 'border-[#A4FF3D]/50 bg-[#A4FF3D]/5' : 'border-white/10'}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${exercise.completed ? 'bg-[#A4FF3D] text-[#0A0E27]' : 'bg-white/10'}`}>
                    {exercise.completed ? '✓' : idx + 1}
                  </div>
                  <div>
                    <div className="font-semibold">{exercise.name}</div>
                    <div className="text-sm text-white/60">{exercise.sets} • Descanso {exercise.rest}</div>
                  </div>
                </div>
                <ChevronRight className="w-5 h-5 text-white/40" />
              </div>
            </div>
          ))}
        </div>

        {/* Start Button */}
        <button className="w-full mt-6 py-4 rounded-2xl bg-gradient-to-r from-[#A4FF3D] to-[#14FFEC] text-[#0A0E27] font-bold text-lg flex items-center justify-center space-x-2 hover:shadow-lg hover:shadow-[#A4FF3D]/30 transition-all">
          <Play className="w-6 h-6" />
          <span>Continuar Treino</span>
        </button>
      </div>

      <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
    </div>
  )

  // Nutrition Screen
  const NutritionScreen = () => (
    <div className="min-h-screen bg-[#0A0E27] text-white pb-24">
      {/* Header */}
      <div className="p-6 bg-gradient-to-br from-[#0D7377] to-[#0A0E27]">
        <button onClick={() => setCurrentScreen('dashboard')} className="mb-4 text-white/60 hover:text-white">
          ← Voltar
        </button>
        <h1 className="text-2xl font-bold mb-2">Plano Alimentar</h1>
        <p className="text-white/60 text-sm">Personalizado pela IA • Atualizado semanalmente</p>
      </div>

      <div className="p-6 space-y-6">
        {/* Calorie Ring */}
        <div className="glass-effect rounded-3xl p-6 text-center">
          <div className="relative w-40 h-40 mx-auto mb-4">
            <svg className="w-full h-full transform -rotate-90">
              <circle cx="80" cy="80" r="70" stroke="rgba(255,255,255,0.1)" strokeWidth="12" fill="none" />
              <circle 
                cx="80" 
                cy="80" 
                r="70" 
                stroke="url(#gradient)" 
                strokeWidth="12" 
                fill="none"
                strokeDasharray="440"
                strokeDashoffset="70"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A4FF3D" />
                  <stop offset="100%" stopColor="#14FFEC" />
                </linearGradient>
              </defs>
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="text-3xl font-bold">1,847</div>
              <div className="text-sm text-white/60">de 2,200 kcal</div>
            </div>
          </div>
          <div className="text-sm text-[#A4FF3D] font-semibold">Faltam 353 kcal para o objetivo</div>
        </div>

        {/* Macros */}
        <div className="glass-effect rounded-3xl p-6">
          <h3 className="font-bold mb-4">Macronutrientes</h3>
          <div className="space-y-4">
            {[
              { name: 'Proteína', current: 89, target: 120, color: '#14FFEC', unit: 'g' },
              { name: 'Carboidratos', current: 156, target: 200, color: '#A4FF3D', unit: 'g' },
              { name: 'Gordura', current: 45, target: 60, color: '#FF6B6B', unit: 'g' }
            ].map((macro) => (
              <div key={macro.name}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold">{macro.name}</span>
                  <span className="text-sm text-white/60">{macro.current}{macro.unit} / {macro.target}{macro.unit}</span>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full transition-all duration-500"
                    style={{ 
                      width: `${(macro.current / macro.target) * 100}%`,
                      backgroundColor: macro.color
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Meals */}
        <div className="space-y-3">
          <h3 className="font-bold text-lg">Refeições de Hoje</h3>
          
          {[
            { meal: 'Pequeno-almoço', time: '08:00', kcal: 520, logged: true },
            { meal: 'Lanche da Manhã', time: '11:00', kcal: 180, logged: true },
            { meal: 'Almoço', time: '13:30', kcal: 680, logged: true },
            { meal: 'Lanche da Tarde', time: '17:00', kcal: 220, logged: false },
            { meal: 'Jantar', time: '20:00', kcal: 600, logged: false }
          ].map((meal, idx) => (
            <div 
              key={idx}
              className={`glass-effect rounded-2xl p-4 border ${meal.logged ? 'border-[#A4FF3D]/30 bg-[#A4FF3D]/5' : 'border-white/10'}`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${meal.logged ? 'bg-[#A4FF3D] text-[#0A0E27]' : 'bg-white/10'}`}>
                    <Apple className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="font-semibold">{meal.meal}</div>
                    <div className="text-sm text-white/60">{meal.time} • {meal.kcal} kcal</div>
                  </div>
                </div>
                {meal.logged ? (
                  <span className="text-[#A4FF3D] text-sm font-semibold">✓ Registado</span>
                ) : (
                  <button className="px-4 py-2 rounded-lg bg-white/10 text-sm font-semibold hover:bg-white/20 transition-all">
                    Adicionar
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Camera Scan */}
        <button className="w-full glass-effect rounded-2xl p-6 border border-[#14FFEC]/30 hover:border-[#14FFEC]/50 transition-all">
          <div className="flex items-center justify-center space-x-3">
            <Camera className="w-6 h-6 text-[#14FFEC]" />
            <div className="text-left">
              <div className="font-semibold">Escanear Alimento</div>
              <div className="text-sm text-white/60">Reconhecimento automático por foto</div>
            </div>
          </div>
        </button>
      </div>

      <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
    </div>
  )

  // Gamification Screen
  const GamificationScreen = () => (
    <div className="min-h-screen bg-[#0A0E27] text-white pb-24">
      {/* Header */}
      <div className="p-6 bg-gradient-to-br from-[#A4FF3D]/20 via-[#0D7377] to-[#0A0E27]">
        <button onClick={() => setCurrentScreen('dashboard')} className="mb-4 text-white/60 hover:text-white">
          ← Voltar
        </button>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold mb-1">Desafios & Ranking</h1>
            <p className="text-white/60 text-sm">Nível 12 • 8,450 XP</p>
          </div>
          <div className="text-center">
            <Trophy className="w-12 h-12 text-[#A4FF3D] mx-auto mb-1" />
            <div className="text-xs text-white/60">Posição</div>
            <div className="text-2xl font-bold text-[#A4FF3D]">#247</div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* XP Progress */}
        <div className="glass-effect rounded-3xl p-6 border border-[#A4FF3D]/20">
          <div className="flex items-center justify-between mb-3">
            <span className="font-semibold">Progresso para Nível 13</span>
            <span className="text-sm text-[#A4FF3D]">8,450 / 10,000 XP</span>
          </div>
          <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-[#A4FF3D] to-[#14FFEC]" style={{ width: '84.5%' }}></div>
          </div>
          <p className="text-xs text-white/60 mt-2">Faltam 1,550 XP para o próximo nível</p>
        </div>

        {/* Active Challenges */}
        <div>
          <h3 className="font-bold text-lg mb-4">Desafios Ativos</h3>
          <div className="space-y-3">
            {[
              { title: 'Guerreiro da Semana', desc: 'Treinar 5x esta semana', progress: 60, reward: '+500 XP', icon: Dumbbell },
              { title: 'Hidratação Master', desc: 'Beber 2L de água por 7 dias', progress: 85, reward: '+300 XP', icon: Droplet },
              { title: 'Cardio King', desc: 'Correr 20km esta semana', progress: 45, reward: '+400 XP', icon: Activity }
            ].map((challenge, idx) => (
              <div key={idx} className="glass-effect rounded-2xl p-4 border border-white/10">
                <div className="flex items-start space-x-3 mb-3">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#A4FF3D] to-[#14FFEC] flex items-center justify-center flex-shrink-0">
                    <challenge.icon className="w-6 h-6 text-[#0A0E27]" />
                  </div>
                  <div className="flex-1">
                    <div className="font-semibold mb-1">{challenge.title}</div>
                    <div className="text-sm text-white/60">{challenge.desc}</div>
                  </div>
                  <div className="text-[#A4FF3D] text-sm font-semibold">{challenge.reward}</div>
                </div>
                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-[#A4FF3D]"
                    style={{ width: `${challenge.progress}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div>
          <h3 className="font-bold text-lg mb-4">Conquistas Recentes</h3>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: '🔥', name: 'Sequência 7 dias', unlocked: true },
              { icon: '💪', name: 'Primeira Semana', unlocked: true },
              { icon: '🏆', name: 'Top 500', unlocked: true },
              { icon: '⭐', name: 'Nível 10', unlocked: true },
              { icon: '🎯', name: 'Meta Atingida', unlocked: false },
              { icon: '👑', name: 'Top 100', unlocked: false }
            ].map((badge, idx) => (
              <div 
                key={idx}
                className={`glass-effect rounded-2xl p-4 text-center ${badge.unlocked ? 'border-[#A4FF3D]/30' : 'border-white/10 opacity-40'}`}
              >
                <div className="text-3xl mb-2">{badge.icon}</div>
                <div className="text-xs font-semibold">{badge.name}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="glass-effect rounded-3xl p-6">
          <h3 className="font-bold text-lg mb-4">Top 10 Global</h3>
          <div className="space-y-3">
            {[
              { rank: 1, name: 'Maria Silva', xp: 45230, avatar: '👑' },
              { rank: 2, name: 'Pedro Costa', xp: 42180, avatar: '🥈' },
              { rank: 3, name: 'Ana Santos', xp: 39560, avatar: '🥉' },
              { rank: 4, name: 'João Pereira', xp: 35420, avatar: '💪' },
              { rank: 5, name: 'Sofia Alves', xp: 32890, avatar: '⚡' }
            ].map((user) => (
              <div key={user.rank} className="flex items-center justify-between p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-all">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#A4FF3D] to-[#14FFEC] flex items-center justify-center text-sm font-bold">
                    {user.rank}
                  </div>
                  <div className="text-2xl">{user.avatar}</div>
                  <div>
                    <div className="font-semibold text-sm">{user.name}</div>
                    <div className="text-xs text-white/60">{user.xp.toLocaleString()} XP</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
    </div>
  )

  // Community Screen
  const CommunityScreen = () => (
    <div className="min-h-screen bg-[#0A0E27] text-white pb-24">
      {/* Header */}
      <div className="p-6 bg-gradient-to-br from-[#0D7377] to-[#0A0E27]">
        <button onClick={() => setCurrentScreen('dashboard')} className="mb-4 text-white/60 hover:text-white">
          ← Voltar
        </button>
        <h1 className="text-2xl font-bold mb-4">Comunidade</h1>
        
        {/* Tabs */}
        <div className="flex space-x-2">
          <button className="px-4 py-2 rounded-xl bg-[#A4FF3D] text-[#0A0E27] font-semibold text-sm">
            Feed
          </button>
          <button className="px-4 py-2 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-all">
            Grupos
          </button>
          <button className="px-4 py-2 rounded-xl bg-white/10 text-white font-semibold text-sm hover:bg-white/20 transition-all">
            Lives
          </button>
        </div>
      </div>

      <div className="p-6 space-y-4">
        {/* Post 1 */}
        <div className="glass-effect rounded-3xl p-4 border border-white/10">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#A4FF3D] to-[#14FFEC]"></div>
            <div className="flex-1">
              <div className="font-semibold text-sm">Maria Silva</div>
              <div className="text-xs text-white/60">há 2 horas</div>
            </div>
            <button className="text-white/60 hover:text-white">•••</button>
          </div>
          
          <p className="text-sm mb-3">
            Finalmente consegui fazer 10 pull-ups seguidos! 💪 Há 3 meses não conseguia fazer nem 1. A consistência compensa! 🔥
          </p>
          
          <div className="w-full h-48 rounded-2xl bg-gradient-to-br from-[#0D7377] to-[#14FFEC]/20 mb-3 flex items-center justify-center">
            <Activity className="w-16 h-16 text-white/20" />
          </div>
          
          <div className="flex items-center justify-between pt-3 border-t border-white/10">
            <button className="flex items-center space-x-2 text-sm text-white/60 hover:text-[#A4FF3D] transition-colors">
              <Heart className="w-5 h-5" />
              <span>234</span>
            </button>
            <button className="flex items-center space-x-2 text-sm text-white/60 hover:text-[#14FFEC] transition-colors">
              <MessageCircle className="w-5 h-5" />
              <span>18</span>
            </button>
            <button className="flex items-center space-x-2 text-sm text-white/60 hover:text-white transition-colors">
              <Share2 className="w-5 h-5" />
              <span>Partilhar</span>
            </button>
          </div>
        </div>

        {/* Post 2 */}
        <div className="glass-effect rounded-3xl p-4 border border-white/10">
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#14FFEC] to-[#A4FF3D]"></div>
            <div className="flex-1">
              <div className="font-semibold text-sm">Pedro Costa</div>
              <div className="text-xs text-white/60">há 5 horas</div>
            </div>
            <button className="text-white/60 hover:text-white">•••</button>
          </div>
          
          <p className="text-sm mb-3">
            Alguém tem dicas para melhorar o sono? Tenho treinado pesado mas acordo cansado 😴
          </p>
          
          <div className="flex items-center space-x-2 mb-3">
            <div className="px-3 py-1 rounded-full bg-[#14FFEC]/20 text-[#14FFEC] text-xs font-semibold">
              #sono
            </div>
            <div className="px-3 py-1 rounded-full bg-[#A4FF3D]/20 text-[#A4FF3D] text-xs font-semibold">
              #recuperação
            </div>
          </div>
          
          <div className="flex items-center justify-between pt-3 border-t border-white/10">
            <button className="flex items-center space-x-2 text-sm text-white/60 hover:text-[#A4FF3D] transition-colors">
              <Heart className="w-5 h-5" />
              <span>89</span>
            </button>
            <button className="flex items-center space-x-2 text-sm text-white/60 hover:text-[#14FFEC] transition-colors">
              <MessageCircle className="w-5 h-5" />
              <span>42</span>
            </button>
            <button className="flex items-center space-x-2 text-sm text-white/60 hover:text-white transition-colors">
              <Share2 className="w-5 h-5" />
              <span>Partilhar</span>
            </button>
          </div>
        </div>

        {/* Live Event */}
        <div className="glass-effect rounded-3xl p-4 border border-[#A4FF3D]/30 bg-gradient-to-br from-[#A4FF3D]/10 to-transparent">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
              <span className="text-xs font-semibold text-red-500">AO VIVO</span>
            </div>
            <span className="text-xs text-white/60">1.2k a assistir</span>
          </div>
          
          <div className="flex items-center space-x-3 mb-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#A4FF3D] to-[#14FFEC]"></div>
            <div>
              <div className="font-semibold">Coach Ana Fitness</div>
              <div className="text-sm text-white/60">Treino HIIT de 20 minutos</div>
            </div>
          </div>
          
          <button className="w-full py-3 rounded-xl bg-gradient-to-r from-[#A4FF3D] to-[#14FFEC] text-[#0A0E27] font-bold flex items-center justify-center space-x-2">
            <Play className="w-5 h-5" />
            <span>Entrar na Live</span>
          </button>
        </div>
      </div>

      <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
    </div>
  )

  // Profile Screen
  const ProfileScreen = () => (
    <div className="min-h-screen bg-[#0A0E27] text-white pb-24">
      {/* Header */}
      <div className="p-6 bg-gradient-to-br from-[#0D7377] to-[#0A0E27]">
        <button onClick={() => setCurrentScreen('dashboard')} className="mb-4 text-white/60 hover:text-white">
          ← Voltar
        </button>
        
        {/* Profile Header */}
        <div className="text-center space-y-4">
          <div className="relative inline-block">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#A4FF3D] to-[#14FFEC] flex items-center justify-center text-3xl font-bold text-[#0A0E27]">
              J
            </div>
            <div className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-[#A4FF3D] border-4 border-[#0A0E27] flex items-center justify-center">
              <Star className="w-4 h-4 text-[#0A0E27]" />
            </div>
          </div>
          
          <div>
            <h1 className="text-2xl font-bold">João Silva</h1>
            <p className="text-white/60 text-sm">@joaosilva • Membro desde Jan 2024</p>
          </div>
          
          <div className="flex items-center justify-center space-x-6 pt-2">
            <div className="text-center">
              <div className="text-2xl font-bold text-[#A4FF3D]">12</div>
              <div className="text-xs text-white/60">Nível</div>
            </div>
            <div className="w-px h-8 bg-white/20"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#14FFEC]">8.4k</div>
              <div className="text-xs text-white/60">XP</div>
            </div>
            <div className="w-px h-8 bg-white/20"></div>
            <div className="text-center">
              <div className="text-2xl font-bold text-[#A4FF3D]">#247</div>
              <div className="text-xs text-white/60">Ranking</div>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* 3D Avatar Preview */}
        <div className="glass-effect rounded-3xl p-6 border border-[#A4FF3D]/20">
          <h3 className="font-bold mb-4 flex items-center space-x-2">
            <Sparkles className="w-5 h-5 text-[#A4FF3D]" />
            <span>Avatar 3D</span>
          </h3>
          <div className="aspect-square rounded-2xl bg-gradient-to-br from-[#0D7377] to-[#14FFEC]/20 flex items-center justify-center mb-4">
            <div className="text-center space-y-2">
              <div className="text-6xl">🏃‍♂️</div>
              <p className="text-sm text-white/60">Avatar evolui com o teu progresso</p>
            </div>
          </div>
          <button className="w-full py-3 rounded-xl bg-white/10 border border-white/20 font-semibold hover:bg-white/20 transition-all">
            Personalizar Avatar
          </button>
        </div>

        {/* Stats */}
        <div className="glass-effect rounded-3xl p-6">
          <h3 className="font-bold mb-4">Estatísticas</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 rounded-xl bg-white/5">
              <Dumbbell className="w-6 h-6 text-[#A4FF3D] mx-auto mb-2" />
              <div className="text-2xl font-bold">127</div>
              <div className="text-xs text-white/60">Treinos</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-white/5">
              <Flame className="w-6 h-6 text-orange-400 mx-auto mb-2" />
              <div className="text-2xl font-bold">45k</div>
              <div className="text-xs text-white/60">kcal queimadas</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-white/5">
              <Calendar className="w-6 h-6 text-[#14FFEC] mx-auto mb-2" />
              <div className="text-2xl font-bold">28</div>
              <div className="text-xs text-white/60">Dias seguidos</div>
            </div>
            <div className="text-center p-4 rounded-xl bg-white/5">
              <Trophy className="w-6 h-6 text-[#A4FF3D] mx-auto mb-2" />
              <div className="text-2xl font-bold">15</div>
              <div className="text-xs text-white/60">Conquistas</div>
            </div>
          </div>
        </div>

        {/* Goals */}
        <div className="glass-effect rounded-3xl p-6">
          <h3 className="font-bold mb-4">Objetivos Atuais</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
              <div className="flex items-center space-x-3">
                <Target className="w-5 h-5 text-[#A4FF3D]" />
                <span className="text-sm">Perder 5kg</span>
              </div>
              <span className="text-sm text-[#A4FF3D] font-semibold">-2.3kg</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-xl bg-white/5">
              <div className="flex items-center space-x-3">
                <Dumbbell className="w-5 h-5 text-[#14FFEC]" />
                <span className="text-sm">Ganhar massa muscular</span>
              </div>
              <span className="text-sm text-[#14FFEC] font-semibold">Em progresso</span>
            </div>
          </div>
        </div>

        {/* Settings */}
        <div className="space-y-2">
          <button className="w-full p-4 rounded-xl glass-effect border border-white/10 text-left flex items-center justify-between hover:border-white/20 transition-all">
            <span className="font-semibold">Definições</span>
            <ChevronRight className="w-5 h-5 text-white/40" />
          </button>
          <button className="w-full p-4 rounded-xl glass-effect border border-white/10 text-left flex items-center justify-between hover:border-white/20 transition-all">
            <span className="font-semibold">Subscrição Premium</span>
            <span className="text-xs px-2 py-1 rounded-full bg-[#A4FF3D] text-[#0A0E27] font-bold">PRO</span>
          </button>
          <button className="w-full p-4 rounded-xl glass-effect border border-white/10 text-left flex items-center justify-between hover:border-white/20 transition-all">
            <span className="font-semibold">Ajuda & Suporte</span>
            <ChevronRight className="w-5 h-5 text-white/40" />
          </button>
        </div>
      </div>

      <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
    </div>
  )

  // Reports Screen
  const ReportsScreen = () => (
    <div className="min-h-screen bg-[#0A0E27] text-white pb-24">
      {/* Header */}
      <div className="p-6 bg-gradient-to-br from-[#0D7377] to-[#0A0E27]">
        <button onClick={() => setCurrentScreen('dashboard')} className="mb-4 text-white/60 hover:text-white">
          ← Voltar
        </button>
        <h1 className="text-2xl font-bold mb-2">Relatórios IA</h1>
        <p className="text-white/60 text-sm">Análise semanal personalizada</p>
      </div>

      <div className="p-6 space-y-6">
        {/* AI Insights */}
        <div className="glass-effect rounded-3xl p-6 border border-[#A4FF3D]/20 bg-gradient-to-br from-[#A4FF3D]/10 to-transparent">
          <div className="flex items-start space-x-3 mb-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#A4FF3D] to-[#14FFEC] flex items-center justify-center flex-shrink-0">
              <Brain className="w-6 h-6 text-[#0A0E27]" />
            </div>
            <div>
              <h3 className="font-bold mb-1">Recomendação da IA</h3>
              <p className="text-sm text-white/80">
                Baseado na tua performance, recomendo aumentar a intensidade dos treinos de cardio em 15% e adicionar mais proteína ao pequeno-almoço.
              </p>
            </div>
          </div>
          <div className="flex items-center space-x-2 text-xs text-[#A4FF3D]">
            <Sparkles className="w-4 h-4" />
            <span>Atualizado há 2 horas</span>
          </div>
        </div>

        {/* Weekly Summary */}
        <div className="glass-effect rounded-3xl p-6">
          <h3 className="font-bold mb-4">Resumo Semanal</h3>
          <div className="space-y-4">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-white/60">Treinos Completados</span>
                <span className="font-bold text-[#A4FF3D]">5/5 ✓</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#A4FF3D]" style={{ width: '100%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-white/60">Meta Calórica</span>
                <span className="font-bold text-[#14FFEC]">6/7 dias</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-[#14FFEC]" style={{ width: '86%' }}></div>
              </div>
            </div>
            
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-white/60">Qualidade do Sono</span>
                <span className="font-bold">7.8/10</span>
              </div>
              <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-[#A4FF3D] to-[#14FFEC]" style={{ width: '78%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Progress Chart */}
        <div className="glass-effect rounded-3xl p-6">
          <h3 className="font-bold mb-4">Evolução do Peso</h3>
          <div className="h-48 rounded-xl bg-white/5 flex items-end justify-around p-4 space-x-2">
            {[65, 70, 68, 72, 69, 75, 73].map((height, idx) => (
              <div key={idx} className="flex-1 flex flex-col items-center space-y-2">
                <div 
                  className="w-full rounded-t-lg bg-gradient-to-t from-[#A4FF3D] to-[#14FFEC]"
                  style={{ height: `${height}%` }}
                ></div>
                <span className="text-xs text-white/40">
                  {['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'][idx]}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Body Metrics */}
        <div className="glass-effect rounded-3xl p-6">
          <h3 className="font-bold mb-4">Métricas Corporais</h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/5">
              <div className="text-sm text-white/60 mb-1">Peso</div>
              <div className="text-2xl font-bold">78.5 kg</div>
              <div className="text-xs text-[#A4FF3D] mt-1">-2.3kg este mês</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5">
              <div className="text-sm text-white/60 mb-1">IMC</div>
              <div className="text-2xl font-bold">24.2</div>
              <div className="text-xs text-[#14FFEC] mt-1">Normal</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5">
              <div className="text-sm text-white/60 mb-1">% Gordura</div>
              <div className="text-2xl font-bold">18.5%</div>
              <div className="text-xs text-[#A4FF3D] mt-1">-1.2% este mês</div>
            </div>
            <div className="p-4 rounded-xl bg-white/5">
              <div className="text-sm text-white/60 mb-1">Massa Muscular</div>
              <div className="text-2xl font-bold">63.9 kg</div>
              <div className="text-xs text-[#A4FF3D] mt-1">+0.8kg este mês</div>
            </div>
          </div>
        </div>

        {/* Fatigue Prediction */}
        <div className="glass-effect rounded-3xl p-6 border border-orange-500/20">
          <div className="flex items-start space-x-3">
            <Wind className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold mb-2">Previsão de Fadiga</h3>
              <p className="text-sm text-white/70 mb-3">
                A IA prevê que amanhã estarás com energia moderada. Recomendamos um treino de intensidade média.
              </p>
              <div className="flex items-center space-x-2">
                <div className="flex-1 h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-orange-500" style={{ width: '65%' }}></div>
                </div>
                <span className="text-sm font-semibold">65%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <BottomNav currentScreen={currentScreen} setCurrentScreen={setCurrentScreen} />
    </div>
  )

  // Bottom Navigation Component
  const BottomNav = ({ currentScreen, setCurrentScreen }: { currentScreen: string, setCurrentScreen: (screen: any) => void }) => (
    <div className="fixed bottom-0 left-0 right-0 bg-[#0A0E27]/95 backdrop-blur-xl border-t border-white/10 px-6 py-4">
      <div className="max-w-md mx-auto flex items-center justify-around">
        <button 
          onClick={() => setCurrentScreen('dashboard')}
          className={`flex flex-col items-center space-y-1 transition-colors ${currentScreen === 'dashboard' ? 'text-[#A4FF3D]' : 'text-white/40'}`}
        >
          <Activity className="w-6 h-6" />
          <span className="text-xs font-semibold">Início</span>
        </button>
        
        <button 
          onClick={() => setCurrentScreen('workout')}
          className={`flex flex-col items-center space-y-1 transition-colors ${currentScreen === 'workout' ? 'text-[#A4FF3D]' : 'text-white/40'}`}
        >
          <Dumbbell className="w-6 h-6" />
          <span className="text-xs font-semibold">Treino</span>
        </button>
        
        <button 
          onClick={() => setCurrentScreen('nutrition')}
          className={`flex flex-col items-center space-y-1 transition-colors ${currentScreen === 'nutrition' ? 'text-[#A4FF3D]' : 'text-white/40'}`}
        >
          <Apple className="w-6 h-6" />
          <span className="text-xs font-semibold">Nutrição</span>
        </button>
        
        <button 
          onClick={() => setCurrentScreen('gamification')}
          className={`flex flex-col items-center space-y-1 transition-colors ${currentScreen === 'gamification' ? 'text-[#A4FF3D]' : 'text-white/40'}`}
        >
          <Trophy className="w-6 h-6" />
          <span className="text-xs font-semibold">Desafios</span>
        </button>
        
        <button 
          onClick={() => setCurrentScreen('profile')}
          className={`flex flex-col items-center space-y-1 transition-colors ${currentScreen === 'profile' ? 'text-[#A4FF3D]' : 'text-white/40'}`}
        >
          <Users className="w-6 h-6" />
          <span className="text-xs font-semibold">Perfil</span>
        </button>
      </div>
    </div>
  )

  // Render current screen
  return (
    <>
      {currentScreen === 'welcome' && <WelcomeScreen />}
      {currentScreen === 'onboarding' && <OnboardingScreen />}
      {currentScreen === 'dashboard' && <DashboardScreen />}
      {currentScreen === 'workout' && <WorkoutScreen />}
      {currentScreen === 'nutrition' && <NutritionScreen />}
      {currentScreen === 'gamification' && <GamificationScreen />}
      {currentScreen === 'community' && <CommunityScreen />}
      {currentScreen === 'profile' && <ProfileScreen />}
      {currentScreen === 'reports' && <ReportsScreen />}
    </>
  )
}
