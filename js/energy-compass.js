// ========== ⚡ 能量罗盘 · Energy Compass ==========
// 独立饮食决策与能量管理系统  数据前缀: ec_
(function() {
  var KEYS = {
    bodyStats: 'ec_body_stats', fitnessGoal: 'ec_fitness_goal', activityLevel: 'ec_activity_level',
    dietPrefs: 'ec_diet_preferences', recipeLib: 'ec_recipe_lib', dailyExercise: 'ec_daily_exercise',
    dailyFood: 'ec_daily_food_intake', foodFeedback: 'ec_daily_food_feedback', bodyHistory: 'ec_body_history'
  };
  var COLORS = { protein: '#6b7fd7', carb: '#ff9a76', fat: '#f5c842', calorie: '#4ecdc4', remaining: '#7bc67e', burned: '#e07b5a' };

  function getToday() { return new Date().toISOString().slice(0, 10); }
  function safeGet(key, fb) { try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fb; } catch(e) { return fb; } }
  function safeSet(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch(e) {} }
  function esc(text) { if (!text) return ''; return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;'); }

  // ========== 内置50种食物库 ==========
  var BUILTIN = [
    { name: '香煎鸡胸肉', cal: 280, protein: 45, carb: 3, fat: 8, category: '主菜', unit: '份(200g)' },
    { name: '清蒸鲈鱼', cal: 220, protein: 38, carb: 0, fat: 7, category: '主菜', unit: '份(200g)' },
    { name: '水煮虾仁', cal: 180, protein: 35, carb: 1, fat: 3, category: '主菜', unit: '份(150g)' },
    { name: '番茄炒蛋', cal: 260, protein: 16, carb: 10, fat: 16, category: '主菜', unit: '份' },
    { name: '西兰花炒牛肉', cal: 320, protein: 30, carb: 12, fat: 16, category: '主菜', unit: '份' },
    { name: '麻婆豆腐', cal: 300, protein: 18, carb: 15, fat: 18, category: '主菜', unit: '份' },
    { name: '红烧鸡腿', cal: 350, protein: 32, carb: 8, fat: 20, category: '主菜', unit: '只(150g)' },
    { name: '清炒时蔬', cal: 120, protein: 5, carb: 15, fat: 5, category: '主菜', unit: '份' },
    { name: '三文鱼刺身', cal: 200, protein: 22, carb: 0, fat: 12, category: '主菜', unit: '份(100g)' },
    { name: '宫保鸡丁', cal: 380, protein: 28, carb: 18, fat: 20, category: '主菜', unit: '份' },
    { name: '白米饭', cal: 230, protein: 4, carb: 50, fat: 0.5, category: '主食', unit: '碗(150g)' },
    { name: '全麦面包', cal: 160, protein: 7, carb: 28, fat: 2, category: '主食', unit: '片(60g)' },
    { name: '燕麦粥', cal: 180, protein: 6, carb: 32, fat: 3, category: '主食', unit: '碗(250g)' },
    { name: '紫薯', cal: 160, protein: 3, carb: 35, fat: 0.5, category: '主食', unit: '个(200g)' },
    { name: '玉米', cal: 170, protein: 5, carb: 35, fat: 2, category: '主食', unit: '根(200g)' },
    { name: '荞麦面', cal: 220, protein: 10, carb: 40, fat: 2, category: '主食', unit: '碗(200g)' },
    { name: '糙米饭', cal: 210, protein: 5, carb: 44, fat: 1.5, category: '主食', unit: '碗(150g)' },
    { name: '红薯', cal: 130, protein: 2, carb: 30, fat: 0.3, category: '主食', unit: '个(200g)' },
    { name: '水煮蛋', cal: 78, protein: 7, carb: 0.6, fat: 5, category: '配菜', unit: '个' },
    { name: '煎蛋', cal: 120, protein: 7, carb: 0.6, fat: 10, category: '配菜', unit: '个' },
    { name: '凉拌黄瓜', cal: 60, protein: 2, carb: 8, fat: 2, category: '配菜', unit: '份' },
    { name: '皮蛋豆腐', cal: 150, protein: 12, carb: 5, fat: 8, category: '配菜', unit: '份' },
    { name: '蒜蓉菠菜', cal: 80, protein: 5, carb: 8, fat: 3, category: '配菜', unit: '份' },
    { name: '海带汤', cal: 50, protein: 3, carb: 6, fat: 1, category: '汤品', unit: '碗' },
    { name: '紫菜蛋花汤', cal: 70, protein: 6, carb: 4, fat: 3, category: '汤品', unit: '碗' },
    { name: '西红柿鸡蛋汤', cal: 80, protein: 5, carb: 8, fat: 3, category: '汤品', unit: '碗' },
    { name: '蔬菜汤', cal: 60, protein: 3, carb: 8, fat: 1.5, category: '汤品', unit: '碗' },
    { name: '牛奶', cal: 135, protein: 6, carb: 10, fat: 7, category: '饮品', unit: '杯(250ml)' },
    { name: '无糖豆浆', cal: 80, protein: 8, carb: 4, fat: 3, category: '饮品', unit: '杯(250ml)' },
    { name: '酸奶', cal: 150, protein: 8, carb: 18, fat: 5, category: '饮品', unit: '杯(200g)' },
    { name: '豆浆(甜)', cal: 120, protein: 8, carb: 16, fat: 3, category: '饮品', unit: '杯(250ml)' },
    { name: '希腊酸奶', cal: 180, protein: 20, carb: 8, fat: 8, category: '饮品', unit: '杯(200g)' },
    { name: '香蕉', cal: 105, protein: 1.3, carb: 27, fat: 0.4, category: '水果', unit: '根' },
    { name: '苹果', cal: 95, protein: 0.5, carb: 25, fat: 0.3, category: '水果', unit: '个' },
    { name: '橙子', cal: 70, protein: 1, carb: 17, fat: 0.2, category: '水果', unit: '个' },
    { name: '蓝莓', cal: 57, protein: 0.7, carb: 14, fat: 0.3, category: '水果', unit: '份(100g)' },
    { name: '葡萄', cal: 90, protein: 0.6, carb: 23, fat: 0.2, category: '水果', unit: '份(150g)' },
    { name: '芒果', cal: 100, protein: 1, carb: 25, fat: 0.5, category: '水果', unit: '个' },
    { name: '坚果混合', cal: 180, protein: 6, carb: 8, fat: 15, category: '零食', unit: '份(30g)' },
    { name: '蛋白棒', cal: 200, protein: 25, carb: 15, fat: 6, category: '零食', unit: '根(60g)' },
    { name: '黑巧克力', cal: 150, protein: 3, carb: 12, fat: 10, category: '零食', unit: '份(30g)' },
    { name: '牛肉干', cal: 160, protein: 30, carb: 4, fat: 3, category: '零食', unit: '份(50g)' },
    { name: '三明治(鸡胸)', cal: 380, protein: 28, carb: 35, fat: 14, category: '快餐', unit: '个' },
    { name: '牛肉面', cal: 550, protein: 25, carb: 65, fat: 18, category: '快餐', unit: '碗' },
    { name: '黄焖鸡米饭', cal: 620, protein: 30, carb: 70, fat: 22, category: '快餐', unit: '份' },
    { name: '蒸饺(猪肉)', cal: 350, protein: 18, carb: 40, fat: 14, category: '快餐', unit: '份(10个)' },
    { name: '鸡肉卷', cal: 420, protein: 25, carb: 38, fat: 16, category: '快餐', unit: '个' },
    { name: '沙拉(鸡胸)', cal: 280, protein: 30, carb: 15, fat: 12, category: '轻食', unit: '份' },
    { name: '牛油果吐司', cal: 320, protein: 12, carb: 28, fat: 18, category: '轻食', unit: '份' },
    { name: '蛋白粉(乳清)', cal: 120, protein: 25, carb: 3, fat: 1.5, category: '补剂', unit: '勺(30g)' }
  ];

  function getLib() { var l = safeGet(KEYS.recipeLib, null); if (!l) { l = BUILTIN.slice(); safeSet(KEYS.recipeLib, l); } return l; }
  function saveLib(l) { safeSet(KEYS.recipeLib, l); }
  function getStats() { return safeGet(KEYS.bodyStats, { gender: 'male', height: 175, weight: 70, age: 20, bodyFat: null }); }
  function getGoal() { return safeGet(KEYS.fitnessGoal, 'maintain'); }
  function getActivity() { return safeGet(KEYS.activityLevel, 'moderate'); }
  function getPrefs() { return safeGet(KEYS.dietPrefs, []); }
  function getEx() { return safeGet(KEYS.dailyExercise + '_' + getToday(), { exerciseCal: 0, studyCal: 0 }); }
  function getFoods() { return safeGet(KEYS.dailyFood + '_' + getToday(), []); }
  function getHistory() { return safeGet(KEYS.bodyHistory, []); }
  function isSetup() { var s = getStats(); return s && s.height > 0 && s.weight > 0 && s.age > 0; }

  // ========== 计算引擎 ==========
  function bmr_Mifflin(g, w, h, a) { return g === 'female' ? 10 * w + 6.25 * h - 5 * a - 161 : 10 * w + 6.25 * h - 5 * a + 5; }
  function actMult(lv) { var m = { sedentary: 1.2, light: 1.375, moderate: 1.55, active: 1.725, athlete: 1.9 }; return m[lv] || 1.55; }
  function calcTDEE(bmr, lv) { return Math.round(bmr * actMult(lv)); }
  function calcMacro(tdee, goal) {
    var r = goal === 'cut' ? { p: 0.35, c: 0.35, f: 0.30 } : goal === 'bulk' ? { p: 0.25, c: 0.55, f: 0.20 } : { p: 0.25, c: 0.50, f: 0.25 };
    return { protein: Math.round(tdee * r.p / 4), carb: Math.round(tdee * r.c / 4), fat: Math.round(tdee * r.f / 9), cal: tdee };
  }
  function foodTotals() { var fs = getFoods(); var t = { cal: 0, protein: 0, carb: 0, fat: 0 }; fs.forEach(function(f) { t.cal += f.cal || 0; t.protein += f.protein || 0; t.carb += f.carb || 0; t.fat += f.fat || 0; }); return t; }

  // ========== 样式注入 ==========
  var _cssDone = false;
  function injectCSS() { if (_cssDone) return; _cssDone = true;
    var s = document.createElement('style'); s.id = 'ec-css'; s.textContent =
    '.ec-card{background:var(--bg-card);border:1px solid var(--border);border-radius:1.2rem;padding:1rem;margin-bottom:0.5rem;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);}'
    +'.ec-title{font-size:1rem;font-weight:700;color:var(--text-primary);margin-bottom:0.6rem;display:flex;align-items:center;gap:0.35rem;}'
    +'.ec-subtitle{font-size:0.72rem;color:var(--text-muted);margin-bottom:0.5rem;line-height:1.45;}'
    +'.ec-row{display:flex;gap:0.5rem;flex-wrap:wrap;align-items:center;}'
    +'.ec-stat{text-align:center;flex:1;min-width:65px;}'
    +'.ec-stat-val{font-size:1.4rem;font-weight:700;font-variant-numeric:tabular-nums;}'
    +'.ec-stat-lbl{font-size:0.68rem;color:var(--text-muted);margin-top:0.1rem;}'
    +'.ec-btn{padding:0.35rem 0.85rem;border-radius:999px;border:1px solid var(--border);background:var(--bg-glass);color:var(--text-primary);font-size:0.78rem;cursor:pointer;font-family:inherit;transition:all 0.25s;white-space:nowrap;}'
    +'.ec-btn:hover{border-color:var(--border-hover);background:color-mix(in srgb,var(--accent-primary)10%,var(--bg-glass));}'
    +'.ec-btn-primary{background:var(--accent-primary);color:#fff;border-color:var(--accent-primary);}'
    +'.ec-btn-primary:hover{opacity:0.9;}'
    +'.ec-btn-sm{padding:0.22rem 0.55rem;font-size:0.7rem;}'
    +'.ec-input,.ec-select{width:100%;padding:0.4rem 0.55rem;border:1px solid var(--border);border-radius:0.6rem;background:var(--bg-primary);color:var(--text-primary);font-size:0.78rem;font-family:inherit;transition:border-color 0.25s;}'
    +'.ec-input:focus{outline:none;border-color:var(--accent-primary);}'
    +'.ec-select{cursor:pointer;}'
    +'.ec-bar-wrap{height:5px;background:var(--bg-primary);border-radius:3px;margin-top:0.25rem;overflow:hidden;display:flex;}'
    +'.ec-bar-p{background:' + COLORS.protein + ';height:100%;transition:width 0.4s;}'
    +'.ec-bar-c{background:' + COLORS.carb + ';height:100%;transition:width 0.4s;}'
    +'.ec-bar-f{background:' + COLORS.fat + ';height:100%;transition:width 0.4s;}'
    +'.ec-chip{display:inline-flex;align-items:center;gap:0.15rem;padding:0.18rem 0.5rem;border-radius:999px;font-size:0.7rem;border:1px solid var(--border);cursor:pointer;transition:all 0.2s;user-select:none;}'
    +'.ec-chip.active{border-color:var(--accent-primary);background:color-mix(in srgb,var(--accent-primary)15%,transparent);color:var(--accent-primary);}'
    +'.ec-sec{margin-top:0.9rem;padding-top:0.9rem;border-top:1px solid var(--border);}'
    +'.ec-sec-title{font-size:0.85rem;font-weight:600;color:var(--text-secondary);margin-bottom:0.55rem;display:flex;align-items:center;gap:0.3rem;}'
    +'.ec-fb-btn{font-size:1.05rem;cursor:pointer;padding:0.15rem 0.3rem;border-radius:0.35rem;border:none;background:transparent;transition:all 0.2s;line-height:1;}'
    +'.ec-fb-btn:hover{transform:scale(1.2);}'
    +'.ec-fb-btn.on{background:color-mix(in srgb,var(--accent-primary)15%,transparent);}'
    +'.ec-explain{font-size:0.68rem;color:var(--text-muted);line-height:1.4;margin-top:0.25rem;cursor:pointer;border-bottom:1px dotted var(--text-muted);display:inline-block;}'
    +'.ec-explain-d{font-size:0.68rem;color:var(--text-muted);line-height:1.5;margin-top:0.15rem;display:none;padding:0.35rem 0.5rem;background:var(--bg-primary);border-radius:0.45rem;border-left:2px solid var(--accent-primary);}'
    +'.ec-explain-d.show{display:block;}'
    +'.ec-tooltip-icon{display:inline-block;width:14px;height:14px;border-radius:50%;border:1px solid var(--text-muted);color:var(--text-muted);font-size:0.6rem;line-height:14px;text-align:center;cursor:help;margin-left:2px;vertical-align:middle;}'
    +'.ec-calc-step{display:flex;gap:0.5rem;padding:0.5rem;border-radius:0.6rem;margin-bottom:0.4rem;background:var(--bg-primary);border-left:2px solid var(--border);}'
    +'.ec-calc-step-num{min-width:22px;height:22px;border-radius:50%;background:var(--bg-glass);border:1px solid var(--border);text-align:center;line-height:20px;font-size:0.7rem;font-weight:700;color:var(--text-muted);}'
    +'.ec-ex-table{display:flex;flex-direction:column;gap:0.25rem;}'
    +'.ec-ex-row{display:flex;align-items:center;justify-content:space-between;padding:0.4rem 0.5rem;border-radius:0.5rem;background:var(--bg-primary);cursor:pointer;transition:all 0.2s;font-size:0.76rem;gap:0.5rem;}'
    +'.ec-ex-row:hover{background:color-mix(in srgb,var(--accent-primary)10%,var(--bg-primary));}'
    +'.ec-recipe-item{display:flex;justify-content:space-between;align-items:center;padding:0.35rem 0.45rem;border-radius:0.45rem;background:var(--bg-primary);margin-bottom:0.25rem;font-size:0.76rem;cursor:pointer;transition:all 0.2s;}'
    +'.ec-recipe-item:hover{background:color-mix(in srgb,var(--accent-primary)8%,var(--bg-primary));}'
    +'.ec-recipe-meta{font-size:0.66rem;color:var(--text-muted);}'
    +'.ec-recipe-add{color:var(--accent-primary);font-size:1.05rem;font-weight:700;cursor:pointer;padding:0 0.25rem;}'
    +'.ec-overlay{position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.5);z-index:99990;display:flex;align-items:center;justify-content:center;}'
    +'.ec-modal{background:var(--bg-card);backdrop-filter:blur(24px);-webkit-backdrop-filter:blur(24px);border:1px solid var(--border);border-radius:1.1rem;padding:1.1rem;max-width:420px;width:92%;max-height:82vh;overflow-y:auto;box-shadow:var(--shadow-medium);}'
    +'.ec-modal-title{font-size:0.9rem;font-weight:700;margin-bottom:0.7rem;display:flex;justify-content:space-between;align-items:center;}'
    +'.ec-search{width:100%;padding:0.4rem 0.55rem;border:1px solid var(--border);border-radius:0.55rem;background:var(--bg-primary);color:var(--text-primary);font-size:0.76rem;margin-bottom:0.5rem;}'
    +'.ec-rec-list{max-height:240px;overflow-y:auto;}'
    +'.ec-tag{display:inline-block;padding:0.12rem 0.4rem;border-radius:999px;font-size:0.62rem;font-weight:600;}'
    +'.ec-tag-cut{background:color-mix(in srgb,#ef4444 16%,transparent);color:#ef4444;}'
    +'.ec-tag-maintain{background:color-mix(in srgb,#f59e0b 16%,transparent);color:#f59e0b;}'
    +'.ec-tag-bulk{background:color-mix(in srgb,#10b981 16%,transparent);color:#10b981;}'
    +'.ec-chart-wrap{width:100%;height:140px;position:relative;margin-top:0.4rem;}'
    +'.ec-chart-wrap canvas{width:100%!important;height:100%!important;}'
    +'.ec-note{font-size:0.7rem;color:var(--text-muted);text-align:center;padding:0.5rem;}';
    document.head.appendChild(s);
  }

  // ========== Toast ==========
  function toast(msg) { var t = document.createElement('div'); t.style.cssText = 'position:fixed;bottom:2rem;left:50%;transform:translateX(-50%);z-index:99999;background:var(--bg-card);backdrop-filter:blur(16px);border:1px solid var(--border);border-radius:999px;padding:0.5rem 1.2rem;font-size:0.82rem;color:var(--text-primary);box-shadow:var(--shadow-soft);animation:ecToastIn 0.3s ease-out;'; t.textContent = msg; document.body.appendChild(t); setTimeout(function() { if (t.parentNode) { t.style.opacity = '0'; t.style.transition = 'opacity 0.3s'; setTimeout(function() { if (t.parentNode) t.parentNode.removeChild(t); }, 300); } }, 2200); }
  var _ts = document.createElement('style'); _ts.textContent = '@keyframes ecToastIn{from{opacity:0;transform:translateX(-50%) translateY(10px)}to{opacity:1;transform:translateX(-50%) translateY(0)}}'; document.head.appendChild(_ts);

  // ========== 轻量卡片 ==========
  function renderLight(ct) {
    if (!isSetup()) { ct.innerHTML = '<div class="ec-card"><div class="ec-title">⚡ 能量罗盘</div><div class="ec-subtitle">基于公开营养学公式计算，仅供参考。如需精准方案，请咨询专业营养师。</div><p style="font-size:0.78rem;color:var(--text-muted);">请先设置身体数据以开始使用能量罗盘。</p><button class="ec-btn ec-btn-primary" onclick="EnergyCompass.openSetup()">⚙️ 开始设置</button></div>'; return; }
    var s = getStats(); var g = getGoal(); var a = getActivity(); var bmr = bmr_Mifflin(s.gender, s.weight, s.height, s.age);
    var tdee = calcTDEE(bmr, a); var mc = calcMacro(tdee, g); var tf = foodTotals(); var rem = tdee - tf.cal;
    var gl = { cut: '减脂', maintain: '保持', bulk: '增肌' }; var gc = { cut: 'ec-tag-cut', maintain: 'ec-tag-maintain', bulk: 'ec-tag-bulk' };
    ct.innerHTML = '<div class="ec-card">'
    + '<div class="ec-title">⚡ 能量罗盘 <span class="ec-tag ' + gc[g] + '">' + gl[g] + '</span></div>'
    + '<div class="ec-subtitle">基于公开营养学公式计算，仅供参考。如需精准方案，请咨询专业营养师。</div>'
    + '<div class="ec-row" style="margin-bottom:0.6rem;">'
      + '<div class="ec-stat"><div class="ec-stat-val" style="color:' + COLORS.calorie + '">' + tdee + '</div><div class="ec-stat-lbl">总消耗(千卡)</div><span class="ec-explain" onclick="EnergyCompass.openCalcDetail()">📐 计算详情</span></div>'
      + '<div class="ec-stat"><div class="ec-stat-val" style="color:' + (rem >= 0 ? COLORS.remaining : '#ef4444') + '">' + rem + '</div><div class="ec-stat-lbl">剩余(千卡)</div></div>'
      + '<div class="ec-stat"><div class="ec-stat-val" style="color:' + COLORS.burned + '">' + tf.cal + '</div><div class="ec-stat-lbl">已摄入(千卡)</div></div>'
    + '</div>'
    + '<div class="ec-row" style="margin-bottom:0.3rem;font-size:0.72rem;color:var(--text-muted);">'
      + '<span>🥩' + tf.protein + '/' + mc.protein + 'g</span><span>🍚' + tf.carb + '/' + mc.carb + 'g</span><span>🧈' + tf.fat + '/' + mc.fat + 'g</span>'
    + '</div>'
    + '<div class="ec-bar-wrap">'
      + '<div class="ec-bar-p" style="width:' + Math.min(100, mc.protein ? tf.protein / mc.protein * 100 : 0) + '%"></div>'
      + '<div class="ec-bar-c" style="width:' + Math.min(100, mc.carb ? tf.carb / mc.carb * 100 : 0) + '%"></div>'
      + '<div class="ec-bar-f" style="width:' + Math.min(100, mc.fat ? tf.fat / mc.fat * 100 : 0) + '%"></div>'
    + '</div>'
    + '<div style="text-align:center;margin-top:0.7rem;">'
      + '<button class="ec-btn ec-btn-primary" onclick="EnergyCompass.expand()">📋 展开完整面板</button>'
    + '</div></div>';
  }

  // ========== 完整面板 ==========
  function renderFull(ct) {
    injectCSS();
    if (!isSetup()) { renderLight(ct); return; }
    var s = getStats(); var g = getGoal(); var a = getActivity(); var bmr = bmr_Mifflin(s.gender, s.weight, s.height, s.age);
    var tdee = calcTDEE(bmr, a); var mc = calcMacro(tdee, g); var tf = foodTotals(); var rem = tdee - tf.cal;
    var gl = { cut: '减脂', maintain: '保持', bulk: '增肌' }; var gc = { cut: 'ec-tag-cut', maintain: 'ec-tag-maintain', bulk: 'ec-tag-bulk' };
    var h = '';
    h += '<div class="ec-card"><div class="ec-title">⚡ 能量罗盘 <span class="ec-tag ' + gc[g] + '">' + gl[g] + '</span></div>';
    h += '<div class="ec-subtitle">基于公开营养学公式计算，仅供参考。如需精准方案，请咨询专业营养师。</div>';
    h += '<div class="ec-row" style="margin-bottom:0.6rem;">'
      + '<div class="ec-stat"><div class="ec-stat-val" style="color:' + COLORS.calorie + '">' + tdee + '</div><div class="ec-stat-lbl">总消耗(千卡)</div><span class="ec-explain" onclick="EnergyCompass.openCalcDetail()">📐 计算详情</span></div>'
      + '<div class="ec-stat"><div class="ec-stat-val" style="color:' + (rem >= 0 ? COLORS.remaining : '#ef4444') + '">' + rem + '</div><div class="ec-stat-lbl">剩余(千卡)</div></div>'
      + '<div class="ec-stat"><div class="ec-stat-val" style="color:' + COLORS.burned + '">' + tf.cal + '</div><div class="ec-stat-lbl">已摄入(千卡)</div></div>'
    + '</div>';
    h += '<div class="ec-row" style="margin-bottom:0.25rem;font-size:0.74rem;">'
      + '<span style="color:' + COLORS.protein + '">🥩 ' + tf.protein + '/' + mc.protein + 'g</span>'
      + '<span style="color:' + COLORS.carb + '">🍚 ' + tf.carb + '/' + mc.carb + 'g</span>'
      + '<span style="color:' + COLORS.fat + '">🧈 ' + tf.fat + '/' + mc.fat + 'g</span>'
    + '</div>';
    h += '<div class="ec-bar-wrap" style="margin-bottom:0.5rem;">'
      + '<div class="ec-bar-p" style="width:' + Math.min(100, mc.protein ? tf.protein / mc.protein * 100 : 0) + '%"></div>'
      + '<div class="ec-bar-c" style="width:' + Math.min(100, mc.carb ? tf.carb / mc.carb * 100 : 0) + '%"></div>'
      + '<div class="ec-bar-f" style="width:' + Math.min(100, mc.fat ? tf.fat / mc.fat * 100 : 0) + '%"></div>'
    + '</div>';
    h += '<div class="ec-row" style="margin-bottom:0.7rem;">'
      + '<button class="ec-btn ec-btn-sm" onclick="EnergyCompass.openSetup()">⚙️ 数据</button>'
      + '<button class="ec-btn ec-btn-sm" onclick="EnergyCompass.openRecipeLib()">📖 食谱</button>'
      + '<button class="ec-btn ec-btn-sm" onclick="EnergyCompass.openAddFood()">➕ 饮食</button>'
      + '<button class="ec-btn ec-btn-sm ec-btn-primary" onclick="EnergyCompass.generateRec()">🎯 推荐</button>'
      + '<button class="ec-btn ec-btn-sm" onclick="EnergyCompass.collapse()">🔼 收起</button>'
    + '</div>';

    // 运动记录区
    try {
      var ex = getEx();
      var pomoData = getPomoToday();
      h += '<div class="ec-sec"><div class="ec-sec-title">🏃 运动记录</div>';
      h += '<div class="ec-row" style="gap:0.3rem;margin-bottom:0.25rem;">'
        + '<div class="ec-stat"><div class="ec-stat-val" style="font-size:1rem;">' + ex.exerciseCal + '</div><div class="ec-stat-lbl">运动消耗(千卡)</div></div>'
        + '<div class="ec-stat"><div class="ec-stat-val" style="font-size:1rem;">' + ex.studyCal + '</div><div class="ec-stat-lbl">学习消耗(千卡)<span class="ec-tooltip-icon" title="脑力劳动每小时消耗60-110千卡不等，具体取决于学习类型（阅读≈60，做题≈85，编程≈100）。每个番茄钟(25分钟)参照编程标准折合约42千卡。点击📋学习参考查看更多。">❓</span></div></div>'
      + '</div>';
      h += '<div class="ec-row" style="margin-top:0.35rem;gap:0.25rem;">'
        + '<input class="ec-input" id="ec_exIn" type="number" placeholder="运动 千卡" style="width:86px;" min="0" value="0">'
        + '<button class="ec-btn ec-btn-sm" onclick="EnergyCompass.openExRef()" title="运动消耗参考">📋 模板</button>'
        + '<input class="ec-input" id="ec_stMin" type="number" placeholder="学习 分钟" style="width:86px;" min="0" value="0">'
        + '<input type="hidden" id="ec_stRate" value="' + (ecStudyRate || 0) + '">'
        + '<button class="ec-btn ec-btn-sm" onclick="EnergyCompass.openStudyRef()" title="学习消耗参考">📋 学习参考</button>'
        + '<button class="ec-btn ec-btn-sm ec-btn-primary" onclick="EnergyCompass.addEx()">记录</button>'
      + '</div>';
      if (pomoData.count > 0) h += '<div style="font-size:0.68rem;color:var(--text-muted);margin-top:0.2rem;">📅 今日番茄钟: ' + pomoData.count + '次 (' + pomoData.totalMin + '分钟) ≈ ' + pomoData.estKcal + ' 千卡（参照编程脑力标准 100千卡/时×25分钟≈42千卡/个）</div>';
      h += '</div>';
    } catch(e) {}

    // 今日饮食
    try {
      var fs = getFoods();
      h += '<div class="ec-sec"><div class="ec-sec-title">🍽️ 今日饮食 (' + fs.length + '项)</div>';
      if (fs.length === 0) h += '<p style="font-size:0.74rem;color:var(--text-muted);">还没有记录，从食谱库选择或手动添加~</p>';
      else fs.forEach(function(f, i) {
        var fb = safeGet(KEYS.foodFeedback + '_' + getToday(), {});
        var ts = (fb['t_' + i] || ''); var fl = (fb['f_' + i] || '');
        h += '<div class="ec-recipe-item" style="cursor:default;">'
          + '<div><strong>' + esc(f.name) + '</strong> <span class="ec-recipe-meta">' + f.cal + 'kcal</span></div>'
          + '<div style="display:flex;gap:0.1rem;align-items:center;">'
            + '<button class="ec-fb-btn ' + (ts === 'good' ? 'on' : '') + '" onclick="EnergyCompass.fb(' + i + ',\'t\',\'good\')" title="好吃">😋</button>'
            + '<button class="ec-fb-btn ' + (ts === 'ok' ? 'on' : '') + '" onclick="EnergyCompass.fb(' + i + ',\'t\',\'ok\')" title="一般">😐</button>'
            + '<button class="ec-fb-btn ' + (ts === 'bad' ? 'on' : '') + '" onclick="EnergyCompass.fb(' + i + ',\'t\',\'bad\')" title="难吃">😖</button>'
            + '<span style="color:var(--text-muted);font-size:0.6rem;">|</span>'
            + '<button class="ec-fb-btn ' + (fl === 'full' ? 'on' : '') + '" onclick="EnergyCompass.fb(' + i + ',\'f\',\'full\')" title="很饱">🫃</button>'
            + '<button class="ec-fb-btn ' + (fl === 'ok' ? 'on' : '') + '" onclick="EnergyCompass.fb(' + i + ',\'f\',\'ok\')" title="刚好">👍</button>'
            + '<button class="ec-fb-btn ' + (fl === 'hungry' ? 'on' : '') + '" onclick="EnergyCompass.fb(' + i + ',\'f\',\'hungry\')" title="还饿">🫄</button>'
            + '<button class="ec-btn ec-btn-sm" style="color:#ef4444;border-color:transparent;" onclick="EnergyCompass.rmFood(' + i + ')">✕</button>'
          + '</div></div>';
        });
    } catch(e) {}

    // 推荐
    try {
      var rec = genRec(tdee, tf.cal, mc, tf, getPrefs());
      h += '<div class="ec-sec"><div class="ec-sec-title">💡 今日推荐</div>';
      if (rec.length === 1 && rec[0]._empty) h += '<div class="ec-note">📭 你还没有自己的食谱库。<br><span style="font-size:0.7rem;">可以先使用内置食物库手动搭配，或者去添加你的第一道菜。</span></div>';
      else if (rec.length === 1 && rec[0]._few) h += '<div class="ec-note">📖 你的食谱库菜品较少（当前' + rec[0].count + '道），推荐可能不够精准。<br><span style="font-size:0.7rem;">建议先添加更多菜品到食谱库（目标≥5道）。</span></div>';
      else if (rec.length > 0) {
      rec.forEach(function(p, pi) {
        h += '<div class="ec-card" style="margin-bottom:0.35rem;cursor:pointer;" onclick="EnergyCompass.qAddPlan(\'' + encodeURIComponent(JSON.stringify(p.dishes)) + '\')">'
          + '<div style="display:flex;justify-content:space-between;align-items:flex-start;">'
            + '<div><strong>方案' + (pi+1) + ': ' + esc(p.name) + '</strong>'
              + '<div style="font-size:0.68rem;color:var(--text-muted);">' + esc(p.reason) + '</div></div>'
            + '<span class="ec-recipe-meta">' + p.totalCal + 'kcal</span>'
          + '</div>'
          + '<div style="display:flex;gap:0.3rem;margin-top:0.2rem;flex-wrap:wrap;">';
        p.dishes.forEach(function(d) {
          h += '<span style="font-size:0.66rem;padding:0.1rem 0.4rem;background:color-mix(in srgb,var(--accent-primary)15%,transparent);border-radius:6px;white-space:nowrap;">'
            + esc(d.name) + ' ' + d.cal + 'kcal</span>';
        });
        h += '</div></div>';
      });
    } else h += '<div class="ec-note">🎉 已达标，无需额外推荐</div>';
      h += '</div>';
    } catch(e) {}

    // 身体追踪
    try {
      var hist = getHistory();
      h += '<div class="ec-sec"><div class="ec-sec-title">📈 身体追踪</div>';
      h += '<div class="ec-row" style="margin-bottom:0.4rem;gap:0.2rem;">'
        + '<input class="ec-input" id="ec_bd" type="date" value="' + getToday() + '" style="width:100px;">'
        + '<input class="ec-input" id="ec_bw" type="number" placeholder="体重(kg)" style="width:68px;" step="0.1" value="' + s.weight + '">'
        + '<input class="ec-input" id="ec_bf" type="number" placeholder="体脂率(%)" style="width:68px;" step="0.1" value="' + (s.bodyFat || '') + '">'
        + '<input class="ec-input" id="ec_w" type="number" placeholder="腰围(cm)" style="width:64px;" step="0.1">'
        + '<button class="ec-btn ec-btn-sm ec-btn-primary" onclick="EnergyCompass.recBody()">记录</button>'
      + '</div>';
      if (hist.length >= 2) h += '<div class="ec-chart-wrap"><canvas id="ecChart"></canvas></div>';
      else h += '<div class="ec-note">记录后显示4周趋势图</div>';
      h += '</div>';
    } catch(e) {}

    h += '</div>';
    ct.innerHTML = h;
    setTimeout(function() { var c = document.getElementById('ecChart'); if (c) drawChart(c); }, 120);
  }

  // ========== 推荐引擎 ==========
  function genRec(tdee, intake, mc, tf, prefs) {
    var rem = tdee - intake; if (rem <= 0) return [];
    var lib = getLib();
    if (lib.length === 0) return [{ _empty: true }];
    if (lib.length < 5) return [{ _few: true, count: lib.length }];

    var cand = lib.slice();
    if (prefs.length > 0) {
      var hasPref = false;
      cand = cand.filter(function(r) {
        if (prefs.indexOf('high_protein') !== -1 && r.protein < 20) return false;
        if (prefs.indexOf('low_carb') !== -1 && r.carb > 30) return false;
        if (prefs.indexOf('low_fat') !== -1 && r.fat > 15) return false;
        if (prefs.indexOf('vegetarian') !== -1 && /[鸡鱼牛虾猪]/.test(r.name)) return false;
        hasPref = true; return true;
      });
      if (cand.length < 2) cand = lib.slice();
    }

    var plans = [];
    var cfg = [
      { name: '高蛋白优先方案', sort: 'protein', maxItems: 3, strategy: 'protein' },
      { name: '均衡搭配方案', sort: 'balanced', maxItems: 3, strategy: 'balanced' },
      { name: '轻盈轻食方案', sort: 'cal', maxItems: 2, strategy: 'light' }
    ];

    cfg.forEach(function(c) {
      var sorted = cand.slice();
      if (c.sort === 'protein') sorted.sort(function(a, b) { return b.protein - a.protein; });
      else if (c.sort === 'cal') sorted.sort(function(a, b) { return a.cal - b.cal; });
      else sorted.sort(function(a, b) { return (b.protein - b.carb * 0.3) - (a.protein - a.carb * 0.3); });

      var plan = { name: c.name, dishes: [], totalCal: 0, totalP: 0, totalC: 0, totalF: 0 };
      var usedNames = {};
      for (var i = 0; i < sorted.length && plan.dishes.length < c.maxItems; i++) {
        var r = sorted[i];
        if (usedNames[r.name]) continue;
        var target = c.strategy === 'light' ? rem * 0.5 : rem;
        if (plan.totalCal + r.cal > target) continue;
        plan.dishes.push({ name: r.name, cal: r.cal, protein: r.protein, carb: r.carb, fat: r.fat });
        plan.totalCal += r.cal; plan.totalP += r.protein; plan.totalC += r.carb; plan.totalF += r.fat;
        usedNames[r.name] = true;
      }
      if (plan.dishes.length >= 1) plans.push(plan);
    });

    // deduplicate plans with same total cal
    var seen = {}; var deduped = [];
    plans.forEach(function(p) {
      var k = p.totalCal + '|' + p.dishes.length;
      if (!seen[k]) { seen[k] = true; deduped.push(p); }
    });

    deduped.forEach(function(p) { p.reason = mkPlanReason(p, rem, prefs, mc); });
    return deduped.slice(0, 3);
  }

  function mkPlanReason(plan, rem, prefs, mc) {
    var parts = [];
    parts.push('总热量' + plan.totalCal + '千卡（剩余可用' + rem + '千卡）');
    if (plan.totalP >= 30) parts.push('蛋白质' + plan.totalP + 'g，满足修复需求');
    else if (plan.totalP < 15) parts.push('蛋白质' + plan.totalP + 'g，偏少可补充');
    if (plan.totalC <= 30) parts.push('低碳水' + plan.totalC + 'g，控制糖分');
    if (plan.totalF <= 10) parts.push('低脂' + plan.totalF + 'g');

    var names = plan.dishes.map(function(d) { return d.name; });
    var first = plan.dishes[0];
    if (first && first.protein >= 25) parts.push(first.name + '提供优质蛋白');
    if (plan.dishes.length >= 2) parts.push('多种搭配营养更全面');

    return parts.join('。') + '。';
  }

  // ========== 图表 ==========
  function drawChart(cv) {
    var hist = getHistory(); if (hist.length < 2) return;
    var now = new Date(); var cutoff = new Date(now.getTime() - 28*86400000);
    var recent = hist.filter(function(h) { return new Date(h.date) >= cutoff; });
    if (recent.length < 2) return;
    var ctx = cv.getContext('2d'); var dpr = window.devicePixelRatio || 1;
    var r = cv.getBoundingClientRect(); cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.scale(dpr, dpr);
    var W = r.width, H = r.height, pad = { t: 8, r: 10, b: 22, l: 32 }, pw = W - pad.l - pad.r, ph = H - pad.t - pad.b;
    var ws = recent.map(function(h) { return h.weight; });
    var minW = Math.min.apply(null, ws) - 0.5, maxW = Math.max.apply(null, ws) + 0.5, rng = maxW - minW || 1;
    ctx.strokeStyle = 'rgba(155,149,144,0.25)'; ctx.lineWidth = 0.5;
    ctx.beginPath(); ctx.moveTo(pad.l, pad.t); ctx.lineTo(pad.l, H-pad.b); ctx.moveTo(pad.l, H-pad.b); ctx.lineTo(W-pad.r, H-pad.b); ctx.stroke();
    ctx.strokeStyle = '#6b7fd7'; ctx.lineWidth = 1.8; ctx.lineJoin = 'round'; ctx.beginPath();
    for (var i = 0; i < recent.length; i++) {
      var x = pad.l + pw * i / Math.max(1, recent.length - 1);
      var y = pad.t + ph * (1 - (recent[i].weight - minW) / rng);
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.stroke();
    for (var j = 0; j < recent.length; j++) {
      var px = pad.l + pw * j / Math.max(1, recent.length - 1), py = pad.t + ph * (1 - (recent[j].weight - minW) / rng);
      ctx.fillStyle = '#6b7fd7'; ctx.beginPath(); ctx.arc(px, py, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#9b9590'; ctx.font = '8px system-ui'; ctx.textAlign = 'center';
      ctx.fillText(recent[j].weight.toFixed(1), px, py - 6);
      var d = new Date(recent[j].date); ctx.fillText((d.getMonth()+1)+'/'+d.getDate(), px, H - pad.b + 12);
    }
    ctx.fillStyle = '#9b9590'; ctx.font = '8px system-ui'; ctx.textAlign = 'right';
    ctx.fillText(maxW.toFixed(1), pad.l - 4, pad.t + 6);
    ctx.fillText(minW.toFixed(1), pad.l - 4, H - pad.b);
  }

  // ========== 公共方法 ==========
  var _expanded = false;
  function refresh() { var ct = document.getElementById('cardBody_energy'); if (ct) renderFull(ct); }
  function expand() { _expanded = true; var ct = document.getElementById('cardBody_energy'); if (ct) renderFull(ct); }
  function collapse() { _expanded = false; var ct = document.getElementById('cardBody_energy'); if (ct) renderLight(ct); }
  function init() { injectCSS(); var ct = document.getElementById('cardBody_energy'); if (!ct) { setTimeout(init, 400); return; } _expanded ? renderFull(ct) : renderLight(ct); }
  function fb(idx, type, val) { var fb = safeGet(KEYS.foodFeedback + '_' + getToday(), {}); fb[(type === 't' ? 't_' : 'f_') + idx] = val; safeSet(KEYS.foodFeedback + '_' + getToday(), fb); refresh(); }
  function rmFood(idx) { var fs = getFoods(); if (idx < 0 || idx >= fs.length) return; fs.splice(idx, 1); safeSet(KEYS.dailyFood + '_' + getToday(), fs); refresh(); }
  function addEx() {
    var ec = parseFloat(document.getElementById('ec_exIn').value) || 0;
    var stMin = parseFloat(document.getElementById('ec_stMin').value) || 0;
    var rateEl = document.getElementById('ec_stRate'); var rate = parseFloat(rateEl ? rateEl.value : 0) || ecStudyRate || 70;
    var sc = stMin > 0 ? Math.round(stMin * rate / 60) : 0;
    var d = getEx(); d.exerciseCal += ec; d.studyCal += sc;
    var msg = '运动消耗 +' + ec + '千卡';
    if (sc > 0) msg += ', 学习消耗 +' + sc + '千卡（' + stMin + '分钟×' + rate + '千卡/时）';
    safeSet(KEYS.dailyExercise + '_' + getToday(), d); toast(msg + ' ✅'); refresh();
  }
  function recBody() {
    var w = parseFloat(document.getElementById('ec_bw').value) || 0;
    var bf = parseFloat(document.getElementById('ec_bf').value) || null;
    var wa = parseFloat(document.getElementById('ec_w').value) || null;
    var bd = document.getElementById('ec_bd').value || getToday();
    if (!w) { toast('请输入体重'); return; }
    var h = getHistory(); h.push({ date: bd, weight: w, bodyFat: bf, waist: wa });
    safeSet(KEYS.bodyHistory, h);
    var s = getStats(); s.weight = w; if (bf !== null) s.bodyFat = bf; safeSet(KEYS.bodyStats, s);
    toast('身体数据已记录 📈'); refresh();
  }
  function qAdd(name) { var lib = getLib(); var fd = lib.find(function(r) { return r.name === name; }); if (!fd) return; var fs = getFoods(); fs.push({ name: fd.name, cal: fd.cal, protein: fd.protein, carb: fd.carb, fat: fd.fat }); safeSet(KEYS.dailyFood + '_' + getToday(), fs); refresh(); }
  function qAddPlan(encodedDishes) { try { var dishes = JSON.parse(decodeURIComponent(encodedDishes)); var fs = getFoods(); dishes.forEach(function(d) { fs.push({ name: d.name, cal: d.cal, protein: d.protein, carb: d.carb, fat: d.fat }); }); safeSet(KEYS.dailyFood + '_' + getToday(), fs); toast('已添加整方案（' + dishes.length + '道菜）到今日饮食 ✅'); refresh(); } catch(e) { toast('添加失败，请重试'); } }

  // ========== 弹窗：身体设置 ==========
  function openSetup() {
    var s = getStats(); var g = getGoal(); var a = getActivity(); var pf = getPrefs();
    var ov = mkOverlay(); ov.innerHTML = '<div class="ec-modal">'
    + '<div class="ec-modal-title"><span>⚙️ 身体数据设置</span><button class="ec-btn ec-btn-sm" onclick="this.closest(\'.ec-overlay\').remove()">✕</button></div>'
    + '<div class="ec-row" style="margin-bottom:0.4rem;gap:0.3rem;">'
      + '<select class="ec-select" id="ec_s_g" style="width:56px;"><option value="male"' + (s.gender==='male'?' sel':'') + '>男</option><option value="female"' + (s.gender==='female'?' sel':'') + '>女</option></select>'
      + '<input class="ec-input" id="ec_s_h" type="number" placeholder="身高cm" value="' + s.height + '" style="width:68px;">'
      + '<input class="ec-input" id="ec_s_w" type="number" placeholder="体重kg" value="' + s.weight + '" style="width:68px;" step="0.1">'
    + '</div>'
    + '<div class="ec-row" style="margin-bottom:0.4rem;gap:0.3rem;">'
      + '<input class="ec-input" id="ec_s_a" type="number" placeholder="年龄" value="' + s.age + '" style="width:68px;">'
      + '<input class="ec-input" id="ec_s_bf" type="number" placeholder="体脂%(可选)" value="' + (s.bodyFat || '') + '" style="width:90px;" step="0.1">'
    + '</div>'
    + '<div style="margin-bottom:0.4rem;"><label style="font-size:0.74rem;color:var(--text-secondary);">活动系数</label>'
      + '<select class="ec-select" id="ec_s_act">'
        + '<option value="sedentary"' + (a==='sedentary'?' sel':'') + '>久坐不动 (×1.2)</option>'
        + '<option value="light"' + (a==='light'?' sel':'') + '>轻度活跃 (×1.375)</option>'
        + '<option value="moderate"' + (a==='moderate'?' sel':'') + '>中度活跃 (×1.55)</option>'
        + '<option value="active"' + (a==='active'?' sel':'') + '>高度活跃 (×1.725)</option>'
        + '<option value="athlete"' + (a==='athlete'?' sel':'') + '>运动员 (×1.9)</option>'
      + '</select></div>'
    + '<div style="margin-bottom:0.4rem;"><label style="font-size:0.74rem;color:var(--text-secondary);">健身目标</label>'
      + '<div class="ec-row" style="gap:0.25rem;margin-top:0.2rem;">'
        + '<span class="ec-chip ' + (g==='cut'?'active':'') + '" onclick="EnergyCompass.EcChip(this,\'cut\',\'ec_s_gl\')">🔥 减脂</span>'
        + '<span class="ec-chip ' + (g==='maintain'?'active':'') + '" onclick="EnergyCompass.EcChip(this,\'maintain\',\'ec_s_gl\')">⚖️ 保持</span>'
        + '<span class="ec-chip ' + (g==='bulk'?'active':'') + '" onclick="EnergyCompass.EcChip(this,\'bulk\',\'ec_s_gl\')">💪 增肌</span>'
      + '</div><input type="hidden" id="ec_s_gl" value="' + g + '">'
    + '</div>'
    + '<div style="margin-bottom:0.6rem;"><label style="font-size:0.74rem;color:var(--text-muted);">饮食偏好</label>'
      + '<div class="ec-row" style="gap:0.25rem;margin-top:0.2rem;">'
        + '<span class="ec-chip ' + (pf.indexOf('high_protein')!==-1?'active':'') + '" onclick="EnergyCompass.EcToggle(this,\'high_protein\',\'ec_s_pf\')">🥩 高蛋白</span>'
        + '<span class="ec-chip ' + (pf.indexOf('low_carb')!==-1?'active':'') + '" onclick="EnergyCompass.EcToggle(this,\'low_carb\',\'ec_s_pf\')">🍃 低碳水</span>'
        + '<span class="ec-chip ' + (pf.indexOf('low_fat')!==-1?'active':'') + '" onclick="EnergyCompass.EcToggle(this,\'low_fat\',\'ec_s_pf\')">🥑 低脂肪</span>'
        + '<span class="ec-chip ' + (pf.indexOf('vegetarian')!==-1?'active':'') + '" onclick="EnergyCompass.EcToggle(this,\'vegetarian\',\'ec_s_pf\')">🥬 素食</span>'
      + '</div><input type="hidden" id="ec_s_pf" value="' + esc(JSON.stringify(pf)) + '">'
    + '</div>'
    + '<button class="ec-btn ec-btn-primary" style="width:100%;" onclick="EnergyCompass.saveSetup()">💾 保存设置</button></div>';
    document.body.appendChild(ov);
  }
  function mkOverlay() { var ov = document.createElement('div'); ov.className = 'ec-overlay'; ov.onclick = function(e) { if (e.target === ov) ov.remove(); }; return ov; }
  function EcChip(el, val, hid) { el.parentElement.querySelectorAll('.ec-chip').forEach(function(c) { c.classList.remove('active'); }); el.classList.add('active'); document.getElementById(hid).value = val; }
  function EcToggle(el, val, hid) { el.classList.toggle('active'); var h = document.getElementById(hid); var a = []; try { a = JSON.parse(h.value); } catch(e) {} var idx = a.indexOf(val); if (idx === -1) a.push(val); else a.splice(idx, 1); h.value = JSON.stringify(a); }

  function saveSetup() {
    var gd = document.getElementById('ec_s_g').value;
    var ht = parseFloat(document.getElementById('ec_s_h').value) || 0;
    var wt = parseFloat(document.getElementById('ec_s_w').value) || 0;
    var ag = parseInt(document.getElementById('ec_s_a').value) || 0;
    var bf = parseFloat(document.getElementById('ec_s_bf').value) || null;
    var ac = document.getElementById('ec_s_act').value;
    var gl = document.getElementById('ec_s_gl').value;
    var pf_r = document.getElementById('ec_s_pf').value; var pf = []; try { pf = JSON.parse(pf_r); } catch(e) {}
    if (!ht || !wt || !ag) { toast('请填写身高、体重和年龄'); return; }
    safeSet(KEYS.bodyStats, { gender: gd, height: ht, weight: wt, age: ag, bodyFat: bf });
    safeSet(KEYS.fitnessGoal, gl); safeSet(KEYS.activityLevel, ac); safeSet(KEYS.dietPrefs, pf);
    document.querySelectorAll('.ec-overlay').forEach(function(el) { el.remove(); });
    toast('身体数据已保存 ✅'); refresh();
  }

  // ========== 弹窗：食谱库 ==========
  function openRecipeLib() {
    var lib = getLib(); var ov = mkOverlay(); var h = '<div class="ec-modal"><div class="ec-modal-title"><span>📖 食谱库 (' + lib.length + '项)</span><button class="ec-btn ec-btn-sm" onclick="this.closest(\'.ec-overlay\').remove()">✕</button></div>';
    h += '<input class="ec-search" oninput="var q=this.value.toLowerCase();document.querySelectorAll(\'.ec-rec-i\').forEach(function(el){el.style.display=q===\'\'||(el.dataset.n||\'\').indexOf(q)!==-1?\'\':\'none\';})" placeholder="🔍 搜索...">';
    h += '<div class="ec-rec-list">';
    lib.forEach(function(r, i) { h += '<div class="ec-recipe-item ec-rec-i" data-n="' + esc(r.name.toLowerCase()) + '" style="justify-content:space-between;">'
      + '<div><strong>' + esc(r.name) + '</strong> <span class="ec-recipe-meta">' + r.cal + 'kcal ' + esc(r.unit) + '</span></div>'
      + '<div><button class="ec-btn ec-btn-sm" onclick="EnergyCompass.addFLib(' + i + ')">➕</button>'
      + '<button class="ec-btn ec-btn-sm" style="color:#ef4444;border-color:transparent;" onclick="EnergyCompass.delRec(' + i + ')">🗑</button></div></div>'; });
    h += '</div>';
    h += '<div class="ec-sec"><div class="ec-sec-title">➕ 自定义菜品</div>'
      + '<div class="ec-row" style="gap:0.2rem;margin-bottom:0.25rem;">'
        + '<input class="ec-input" id="ec_r_n" placeholder="名称" style="width:80px;">'
        + '<input class="ec-input" id="ec_r_c" type="number" placeholder="热量kcal" style="width:72px;" min="0">'
      + '</div><div class="ec-row" style="gap:0.2rem;margin-bottom:0.25rem;">'
        + '<input class="ec-input" id="ec_r_p" type="number" placeholder="蛋白质g" style="width:62px;" min="0">'
        + '<input class="ec-input" id="ec_r_cb" type="number" placeholder="碳水g" style="width:62px;" min="0">'
        + '<input class="ec-input" id="ec_r_f" type="number" placeholder="脂肪g" style="width:62px;" min="0">'
      + '</div><div class="ec-row" style="gap:0.2rem;">'
        + '<input class="ec-input" id="ec_r_u" placeholder="单位" style="width:64px;">'
        + '<input class="ec-input" id="ec_r_ct" placeholder="类别" style="width:64px;">'
        + '<button class="ec-btn ec-btn-primary ec-btn-sm" onclick="EnergyCompass.addRec()">添加</button>'
      + '</div></div></div>';
    ov.innerHTML = h; document.body.appendChild(ov);
  }
  function addRec() {
    var n = document.getElementById('ec_r_n').value.trim(); var cal = parseFloat(document.getElementById('ec_r_c').value) || 0;
    var p = parseFloat(document.getElementById('ec_r_p').value) || 0; var cb = parseFloat(document.getElementById('ec_r_cb').value) || 0;
    var f = parseFloat(document.getElementById('ec_r_f').value) || 0; var u = document.getElementById('ec_r_u').value.trim() || '份';
    var ct = document.getElementById('ec_r_ct').value.trim() || '自定义';
    if (!n || !cal) { toast('请填写名称和热量'); return; }
    var lib = getLib(); lib.push({ name: n, cal: cal, protein: p, carb: cb, fat: f, category: ct, unit: u }); saveLib(lib);
    toast('✅ ' + n + ' 已添加'); document.querySelectorAll('.ec-overlay').forEach(function(el) { el.remove(); }); refresh();
  }
  function delRec(idx) { var lib = getLib(); if (idx < 0 || idx >= lib.length) return; var n = lib[idx].name; if (!confirm('删除"' + n + '"？')) return; lib.splice(idx, 1); saveLib(lib); toast('已删除'); document.querySelectorAll('.ec-overlay').forEach(function(el) { el.remove(); }); refresh(); }
  function addFLib(idx) { var lib = getLib(); if (idx < 0 || idx >= lib.length) return; var fd = lib[idx]; var fs = getFoods(); fs.push({ name: fd.name, cal: fd.cal, protein: fd.protein, carb: fd.carb, fat: fd.fat }); safeSet(KEYS.dailyFood + '_' + getToday(), fs); document.querySelectorAll('.ec-overlay').forEach(function(el) { el.remove(); }); refresh(); }

  // ========== 添加食物弹窗 ==========
  function openAddFood() {
    var lib = getLib(); var ov = mkOverlay(); var h = '<div class="ec-modal"><div class="ec-modal-title"><span>➕ 添加今日饮食</span><button class="ec-btn ec-btn-sm" onclick="this.closest(\'.ec-overlay\').remove()">✕</button></div>';
    h += '<input class="ec-search" oninput="var q=this.value.toLowerCase();document.querySelectorAll(\'.ec-food-i\').forEach(function(el){el.style.display=q===\'\'||(el.dataset.n||\'\').indexOf(q)!==-1?\'\':\'none\';})" placeholder="🔍 搜索...">';
    h += '<div class="ec-rec-list">';
    lib.forEach(function(r, i) { h += '<div class="ec-recipe-item ec-food-i" data-n="' + esc(r.name.toLowerCase()) + '" onclick="EnergyCompass.qAddF(' + i + ')">'
      + '<div><strong>' + esc(r.name) + '</strong> <span class="ec-recipe-meta">' + r.cal + 'kcal ' + esc(r.unit) + '</span></div>'
      + '<span class="ec-recipe-add">+</span></div>'; });
    h += '</div></div>'; ov.innerHTML = h; document.body.appendChild(ov);
  }
  function qAddF(idx) { var lib = getLib(); if (idx < 0 || idx >= lib.length) return; var fd = lib[idx]; var fs = getFoods(); fs.push({ name: fd.name, cal: fd.cal, protein: fd.protein, carb: fd.carb, fat: fd.fat }); safeSet(KEYS.dailyFood + '_' + getToday(), fs); document.querySelectorAll('.ec-overlay').forEach(function(el) { el.remove(); }); refresh(); }

  // ========== 智能推荐弹窗 ==========
  function generateRec() {
    var s = getStats(); var g = getGoal(); var a = getActivity(); var tdee = calcTDEE(bmr_Mifflin(s.gender, s.weight, s.height, s.age), a);
    var mc = calcMacro(tdee, g); var tf = foodTotals(); var prefs = getPrefs();
    var rec = genRec(tdee, tf.cal, mc, tf, prefs);
    var ov = mkOverlay(); var h = '<div class="ec-modal" style="max-height:85vh;overflow-y:auto;"><div class="ec-modal-title"><span>🎯 今日推荐方案</span><button class="ec-btn ec-btn-sm" onclick="this.closest(\'.ec-overlay\').remove()">✕</button></div>';
    var rem = tdee - tf.cal;
    h += '<p style="font-size:0.74rem;color:var(--text-muted);margin-bottom:0.5rem;">剩余可摄入: <strong>' + rem + ' kcal</strong></p>';

    if (rec.length === 1 && rec[0]._empty) {
      h += '<div class="ec-note" style="padding:1rem;">📭 你还没有自己的食谱库。<br><small>可以先手动搭配食谱库中的菜品，或去<a href="#" onclick="EnergyCompass.openRecipeLib();return false" style="color:var(--accent-primary);">添加你的第一道菜</a>。</small></div>';
    } else if (rec.length === 1 && rec[0]._few) {
      h += '<div class="ec-note" style="padding:1rem;">📖 你的食谱库仅有 <strong>' + rec[0].count + '</strong> 道菜，建议添加更多菜品（目标≥5道）以获得精准推荐。<br><small><a href="#" onclick="EnergyCompass.openRecipeLib();return false" style="color:var(--accent-primary);">去食谱库添加</a></small></div>';
    } else if (rec.length > 0) {
      rec.forEach(function(p, pi) {
        var alpha = String.fromCharCode(65 + pi);
        h += '<div class="ec-card" style="margin-bottom:0.6rem;">'
          + '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:0.35rem;">'
            + '<strong style="font-size:0.9rem;">方案' + alpha + ': ' + esc(p.name) + '</strong>'
            + '<button class="ec-btn ec-btn-sm ec-btn-primary" onclick="EnergyCompass.qAddPlan(\'' + encodeURIComponent(JSON.stringify(p.dishes)) + '\');this.closest(\'.ec-overlay\').remove();EnergyCompass.refresh();">添加全部</button>'
          + '</div>';
        h += '<div style="display:flex;flex-wrap:wrap;gap:0.3rem;margin-bottom:0.35rem;">';
        p.dishes.forEach(function(d) {
          h += '<div style="font-size:0.68rem;background:color-mix(in srgb,var(--accent-primary)12%,transparent);border-radius:8px;padding:0.2rem 0.5rem;line-height:1.3;">'
            + '<strong>' + esc(d.name) + '</strong><br>'
            + d.cal + 'kcal | P' + d.protein + 'g C' + d.carb + 'g F' + d.fat + 'g'
          + '</div>';
        });
        h += '</div>';
        h += '<div style="font-size:0.64rem;color:var(--text-muted);margin-bottom:0.3rem;">📊 合计: <strong>' + p.totalCal + 'kcal</strong> | 蛋白质' + p.totalP + 'g | 碳水' + p.totalC + 'g | 脂肪' + p.totalF + 'g</div>';
        h += '<div style="font-size:0.68rem;padding:0.35rem 0.5rem;background:color-mix(in srgb,var(--bg-warm)60%,transparent);border-radius:6px;font-style:italic;color:var(--text-secondary);">💡 ' + esc(p.reason) + '</div>';
        h += '</div>';
      });
    } else {
      h += '<div class="ec-note">🎉 已达标，无需额外推荐</div>';
    }
    h += '</div>'; ov.innerHTML = h; document.body.appendChild(ov);
  }

  // ========== 计算详情弹窗 ==========
  function openCalcDetail() {
    var s = getStats(); var g = getGoal(); var a = getActivity(); var bmr = bmr_Mifflin(s.gender, s.weight, s.height, s.age);
    var tdee = calcTDEE(bmr, a); var am = actMult(a); var ex = getEx();
    var ov = mkOverlay(); ov.innerHTML = '<div class="ec-modal">'
    + '<div class="ec-modal-title"><span>📐 计算详情</span><button class="ec-btn ec-btn-sm" onclick="this.closest(\'.ec-overlay\').remove()">✕</button></div>'
    + '<div class="ec-calc-step"><div class="ec-calc-step-num">1</div><div><strong>基础代谢率 BMR</strong><br>'
      + '<span style="font-size:0.72rem;color:var(--text-muted);">Mifflin-St Jeor 公式（1990年发表于《美国临床营养学杂志》）</span><br>'
      + '<span style="font-size:0.74rem;">' + (s.gender === 'male' ? '男: 10×' + s.weight + ' + 6.25×' + s.height + ' - 5×' + s.age + ' + 5' : '女: 10×' + s.weight + ' + 6.25×' + s.height + ' - 5×' + s.age + ' - 161') + '</span><br>'
      + '<strong>= ' + bmr + ' 千卡/天</strong></div></div>'
    + '<div class="ec-calc-step"><div class="ec-calc-step-num">2</div><div><strong>活动系数 × ' + am + '</strong><br>'
      + '<span style="font-size:0.72rem;color:var(--text-muted);">' + ({ sedentary: '久坐不动(几乎不运动)', light: '轻度活跃(每周1-3天)', moderate: '中度活跃(每周3-5天)', active: '高度活跃(每周6-7天)', athlete: '运动员级(高强度训练)' })[a] + '</span><br>'
      + '<span style="font-size:0.74rem;">' + bmr + ' × ' + am + ' = <strong>' + tdee + ' 千卡</strong></span></div></div>'
    + '<div class="ec-calc-step"><div class="ec-calc-step-num">3</div><div><strong>运动消耗</strong><br>'
      + '<span style="font-size:0.74rem;">+ ' + ex.exerciseCal + ' 千卡（今日手动录入）</span></div></div>'
    + '<div class="ec-calc-step"><div class="ec-calc-step-num">4</div><div><strong>学习消耗</strong><br>'
      + '<span style="font-size:0.72rem;color:var(--text-muted);">脑力劳动约60-80千卡/小时，番茄钟(25分钟)≈30千卡</span><br>'
      + '<span style="font-size:0.74rem;">+ ' + ex.studyCal + ' 千卡</span></div></div>'
    + '<div class="ec-calc-step" style="border-left:3px solid var(--accent-primary);background:color-mix(in srgb,var(--accent-primary)10%,transparent);"><div class="ec-calc-step-num" style="background:var(--accent-primary);color:#fff;">∑</div><div><strong>今日总消耗</strong><br>'
      + '<span style="font-size:0.74rem;">' + tdee + ' + ' + ex.exerciseCal + ' + ' + ex.studyCal + ' = <strong style="font-size:1rem;">' + (tdee + ex.exerciseCal + ex.studyCal) + ' 千卡</strong></span></div></div>'
    + '</div>'; document.body.appendChild(ov);
  }

  // ========== 运动参考模板 ==========
  var EX_TEMPLATES = [
    { name: '跑步(8km/h)', cal: 250, desc: '中等速度', icon: '🏃' },
    { name: '快走(6km/h)', cal: 150, desc: '匀速步行', icon: '🚶' },
    { name: '跳绳', cal: 300, desc: '中速跳跃', icon: '⭕' },
    { name: '力量训练', cal: 180, desc: '器械/自重', icon: '🏋️' },
    { name: '游泳(自由泳)', cal: 280, desc: '中等速度', icon: '🏊' },
    { name: '骑行(15km/h)', cal: 220, desc: '中等速度', icon: '🚴' }
  ];
  var ecStudyRate = 0;

  function openExRef() {
    var ov = mkOverlay(); var h = '<div class="ec-modal"><div class="ec-modal-title"><span>📋 运动消耗参考</span><button class="ec-btn ec-btn-sm" onclick="this.closest(\'.ec-overlay\').remove()">✕</button></div>';
    h += '<p style="font-size:0.7rem;color:var(--text-muted);margin-bottom:0.5rem;">以下为<strong>30分钟</strong>运动消耗参考值（实际消耗因体重和强度而异）</p>';
    h += '<div class="ec-ex-table">';
    EX_TEMPLATES.forEach(function(t) {
      h += '<div class="ec-ex-row" onclick="document.getElementById(\'ec_exIn\').value=' + t.cal + ';this.closest(\'.ec-overlay\').remove();toast(\'已选择: ' + t.name + ' (' + t.cal + '千卡)\')">'
        + '<span>' + t.icon + ' ' + t.name + '</span>'
        + '<span style="font-weight:700;">' + t.cal + ' 千卡</span>'
        + '<span style="font-size:0.64rem;color:var(--text-muted);">' + t.desc + '</span></div>';
    });
    h += '</div><p style="font-size:0.64rem;color:var(--text-muted);margin-top:0.4rem;">点击模板自动填入数值，可手动修改。</p></div>';
    ov.innerHTML = h; document.body.appendChild(ov);
  }

  var STUDY_TEMPLATES = [
    { name: '阅读/背诵', rate: 60, desc: '静坐阅读，大脑轻度运转', icon: '📖' },
    { name: '听课/看视频', rate: 70, desc: '被动接收信息', icon: '🎧' },
    { name: '做题/写作业', rate: 85, desc: '主动思考，中等脑力负荷', icon: '✏️' },
    { name: '编程/高强度脑力', rate: 100, desc: '深度专注，高脑力负荷', icon: '💻' },
    { name: '考试/限时答题', rate: 110, desc: '紧张+高脑力双重消耗', icon: '⏱️' }
  ];
  function openStudyRef() {
    var ov = mkOverlay(); var h = '<div class="ec-modal"><div class="ec-modal-title"><span>📋 学习消耗参考</span><button class="ec-btn ec-btn-sm" onclick="this.closest(\'.ec-overlay\').remove()">✕</button></div>';
    h += '<p style="font-size:0.7rem;color:var(--text-muted);margin-bottom:0.5rem;">以下为<strong>每小时</strong>脑力消耗参考值，选择后×输入的学习分钟数=总消耗</p>';
    h += '<div class="ec-ex-table">';
    STUDY_TEMPLATES.forEach(function(t) {
      h += '<div class="ec-ex-row" onclick="EnergyCompass.pickStudy(\'' + t.name + '\',' + t.rate + ')" style="display:flex;justify-content:space-between;align-items:center;">'
        + '<span>' + t.icon + ' ' + t.name + '</span>'
        + '<span style="font-weight:700;">' + t.rate + ' 千卡/时</span>'
        + '<span style="font-size:0.64rem;color:var(--text-muted);">' + t.desc + '</span></div>';
    });
    h += '</div>';
    h += '<p style="font-size:0.7rem;margin-top:0.5rem;padding:0.4rem 0.5rem;background:color-mix(in srgb,var(--accent-primary)10%,transparent);border-radius:8px;">'
      + '💡 选择了模板后，在"学习 分钟"输入框填入时长，系统自动计算 <strong>分钟 × 费率 ÷ 60</strong></p>';
    h += '<p style="font-size:0.64rem;color:var(--text-muted);margin-top:0.3rem;">点击模板选中类型后，关闭弹窗即可。当前选中：<span id="ec_stLabel" style="color:var(--accent-primary);font-weight:600;">' + (ecStudyRate ? '已选（' + ecStudyRate + '千卡/时）' : '未选择') + '</span></p>';
    ov.innerHTML = h; document.body.appendChild(ov);
  }
  function pickStudy(name, rate) {
    ecStudyRate = rate;
    var el = document.getElementById('ec_stRate'); if (el) el.value = rate;
    var lbl = document.getElementById('ec_stLabel');
    if (lbl) lbl.innerHTML = name + '（' + rate + '千卡/时）';
    toast('已选择: ' + name + '（' + rate + '千卡/时）');
  }

  // ========== 番茄钟联动 ==========
  function getPomoToday() {
    var result = { count: 0, totalMin: 0, estKcal: 0 };
    try {
      var pd = localStorage.getItem('pomodoro_sessions'); if (!pd) return result;
      var sessions = JSON.parse(pd); if (!Array.isArray(sessions)) return result;
      var today = getToday();
      sessions.forEach(function(s) { if (s.date === today || (s.date||'').slice(0,10) === today) { result.count++; result.totalMin += s.duration || 25; } });
      result.estKcal = Math.round(result.count * 42);
    } catch(e) {}
    return result;
  }
  window.EnergyCompass = {
    init: init, expand: expand, collapse: collapse, refresh: refresh,
    openSetup: openSetup, saveSetup: saveSetup,
    openRecipeLib: openRecipeLib, addRec: addRec, delRec: delRec, addFLib: addFLib,
    openAddFood: openAddFood, qAddF: qAddF, qAdd: qAdd, qAddPlan: qAddPlan,
    addEx: addEx, fb: fb, rmFood: rmFood,
    generateRec: generateRec, recBody: recBody,
    openCalcDetail: openCalcDetail, openExRef: openExRef, openStudyRef: openStudyRef, pickStudy: pickStudy,
    EcChip: EcChip, EcToggle: EcToggle
  };
})();