// 学途导航 完整翻译字典
const translations = {
  // ========== 导航栏 ==========
  'nav_home': { zh: '首页', en: 'Home' },
  'nav_courses': { zh: '课程', en: 'Courses' },
  'nav_career': { zh: '职业', en: 'Career' },
  'nav_discuss': { zh: '讨论区', en: 'Discuss' },
  'nav_chat': { zh: '聊天室', en: 'Chat' },
  'nav_profile': { zh: '个人中心', en: 'Profile' },

  // ========== 主题选择 ==========
  'theme_warm_dark': { zh: '🌙 暖深色治愈', en: '🌙 Warm Dark' },
  'theme_light': { zh: '☀️ 明亮浅色', en: '☀️ Light' },
  'theme_dark': { zh: '⚡ 深邃极客', en: '⚡ Dark Geek' },

  // ========== 语言选择 ==========
  'lang_zh': { zh: '中文', en: 'Chinese' },
  'lang_en': { zh: 'English', en: 'English' },

  // ========== 专业选择 ==========
  'major_selector': { zh: '💻 专业 ▾', en: '💻 Major ▾' },
  'major_title': { zh: '选择专业', en: 'Select Major' },
  'major_cs': { zh: '💻 计算机科学', en: '💻 Computer Science' },
  'major_ds': { zh: '📊 数据科学', en: '📊 Data Science' },
  'major_ee': { zh: '🔬 电子信息', en: '🔬 Electronics & Info' },
  'major_coming_soon': { zh: '（即将上线）', en: '(Coming Soon)' },

  // ========== 登录弹窗 ==========
  'login_title': { zh: '登录', en: 'Login' },
  'login_tab_sms': { zh: '手机号登录', en: 'Phone Login' },
  'login_tab_password': { zh: '密码登录', en: 'Password Login' },
  'login_sms_hint': { zh: '⚠️ 当前为模拟环境，真实短信需接入后端服务', en: '⚠️ This is a demo, real SMS requires backend' },
  'login_phone_placeholder': { zh: '手机号', en: 'Phone Number' },
  'login_sms_placeholder': { zh: '短信验证码', en: 'SMS Code' },
  'login_send_sms': { zh: '获取验证码', en: 'Get Code' },
  'login_user_placeholder': { zh: '手机号/邮箱/用户名', en: 'Phone/Email/Username' },
  'login_password_placeholder': { zh: '密码', en: 'Password' },
  'login_submit_btn': { zh: '登录', en: 'Login' },
  'login_other_methods': { zh: '其他登录方式', en: 'Other Methods' },
  'login_email_title': { zh: '邮箱登录', en: 'Email Login' },
  'login_wechat_title': { zh: '微信登录', en: 'WeChat Login' },
  'login_qq_title': { zh: 'QQ登录', en: 'QQ Login' },

  // ========== home.html 首页 ==========
  'home_badge': { zh: '📚 为大学生打造的学习与职业导航平台', en: '📚 Study and Career Platform for Students' },
  'home_hero_title_part1': { zh: '把', en: 'Turn ' },
  'home_hero_title_span1': { zh: '课程知识', en: 'Course Knowledge' },
  'home_hero_title_part2': { zh: '变成', en: ' into ' },
  'home_hero_title_span2': { zh: '职业能力', en: 'Career Skills' },
  'home_hero_desc': { zh: '学途导航帮助你构建结构化的学科知识体系，探索职业方向，与同伴实时交流。', en: 'StudyPath helps you build structured knowledge, explore careers, and connect with peers.' },
  'home_major_label': { zh: '选择你的专业', en: 'Select Your Major' },
  'home_core_tools_title': { zh: '两大核心工具', en: 'Two Core Tools' },
  'home_courses_card_title': { zh: '课程路线图', en: 'Course Roadmap' },
  'home_courses_card_desc': { zh: '按学期浏览全部专业课程，展开超详细思维导图。', en: 'Browse courses by semester with detailed mind maps.' },
  'home_courses_card_btn': { zh: '进入课程 →', en: 'Enter Courses →' },
  'home_career_card_title': { zh: '职业规划图', en: 'Career Roadmap' },
  'home_career_card_desc': { zh: '探索技术岗位的核心技能栈与推荐学习路径。', en: 'Explore skill stacks and learning paths for tech roles.' },
  'home_career_card_btn': { zh: '探索职业 →', en: 'Explore Career →' },
  'home_features_title': { zh: '为什么选择学途导航', en: 'Why StudyPath?' },
  'home_feature1_title': { zh: '🗺️ 结构化知识体系', en: '🗺️ Structured Knowledge' },
  'home_feature1_desc': { zh: '可交互的思维导图。', en: 'Interactive mind maps.' },
  'home_feature2_title': { zh: '💬 深度讨论社区', en: '💬 Discussion Community' },
  'home_feature2_desc': { zh: '论坛式讨论区，优质内容永久沉淀。', en: 'Forum-style discussions with quality content.' },
  'home_feature3_title': { zh: '⚡ 实时聊天室', en: '⚡ Live Chat' },
  'home_feature3_desc': { zh: '按课程分组的在线聊天。', en: 'Course-grouped online chat.' },
  'home_feature4_title': { zh: '🎯 职业导向学习', en: '🎯 Career-Oriented' },
  'home_feature4_desc': { zh: '从岗位需求反向推导学习路径。', en: 'Learning paths derived from job requirements.' },
  'home_stat1_label': { zh: '门核心课程', en: 'Core Courses' },
  'home_stat2_label': { zh: '个职业方向', en: 'Career Paths' },
  'home_stat3_label': { zh: '种交流方式', en: 'Communication Modes' },
  'home_footer': { zh: '© 学途导航 · 持续迭代中', en: '© StudyPath · Evolving' },

  // ========== index.html 课程页 ==========
  'courses_title': { zh: '📘 课程思维导图', en: '📘 Course Mind Map' },
  'courses_semester_title': { zh: '📚 学期与课程', en: '📚 Semesters & Courses' },
  'courses_semester_freshman1': { zh: '大一 · 上', en: 'Freshman · Fall' },
  'courses_semester_freshman2': { zh: '大一 · 下', en: 'Freshman · Spring' },
  'courses_semester_sophomore1': { zh: '大二 · 上', en: 'Sophomore · Fall' },
  'courses_semester_sophomore2': { zh: '大二 · 下', en: 'Sophomore · Spring' },
  'courses_semester_junior1': { zh: '大三 · 上', en: 'Junior · Fall' },
  'courses_semester_junior2': { zh: '大三 · 下', en: 'Junior · Spring' },
  'courses_semester_senior': { zh: '大四', en: 'Senior' },
  'courses_select_course': { zh: '← 点击左侧课程查看详细内容', en: '← Click a course on the left to view details' },
  'courses_favorite': { zh: '⭐ 收藏', en: '⭐ Favorite' },
  'courses_unfavorite': { zh: '⭐ 已收藏', en: '⭐ Favorited' },
  'courses_add_to_history': { zh: '📋 加入学习计划', en: '📋 Add to Plan' },
  'courses_ask_question': { zh: '💬 提问讨论', en: '💬 Discuss' },
  'courses_review_notes': { zh: '📝 查看笔记', en: '📝 View Notes' },
  'courses_related_resources': { zh: '📚 相关资源', en: '📚 Resources' },
  'courses_textbook': { zh: '教材', en: 'Textbook' },
  'courses_references': { zh: '参考资料', en: 'References' },
  'courses_websites': { zh: '学习网站', en: 'Websites' },
  'courses_video_courses': { zh: '视频课程', en: 'Video Courses' },
  'courses_exam_papers': { zh: '历年试题', en: 'Past Papers' },
  'courses_expand_node': { zh: '展开', en: 'Expand' },
  'courses_collapse_node': { zh: '收起', en: 'Collapse' },
  'courses_prerequisite': { zh: '先修', en: 'Pre' },

  // ========== career.html 职业页 ==========
  'career_title': { zh: '🧭 职业规划地图', en: '🧭 Career Roadmap' },
  'career_subtitle': { zh: '选择职业方向，查看所需技能与学习路径', en: 'Choose a career and see required skills & paths' },
  'career_backend_title': { zh: '🔧 后端开发', en: '🔧 Backend Dev' },
  'career_backend_desc': { zh: '构建稳定、高效的服务端应用', en: 'Build stable & efficient server apps' },
  'career_frontend_title': { zh: '🎨 前端开发', en: '🎨 Frontend Dev' },
  'career_frontend_desc': { zh: '打造美观、易用的用户界面', en: 'Create beautiful & usable UIs' },
  'career_fullstack_title': { zh: '🚀 全栈开发', en: '🚀 Full Stack' },
  'career_fullstack_desc': { zh: '前后端通吃，独立完成产品', en: 'Do it all, from frontend to backend' },
  'career_ai_title': { zh: '🤖 人工智能', en: '🤖 AI & ML' },
  'career_ai_desc': { zh: '探索智能算法与数据科学', en: 'Explore intelligent algorithms & data science' },
  'career_game_title': { zh: '🎮 游戏开发', en: '🎮 Game Dev' },
  'career_game_desc': { zh: '创造沉浸式的互动体验', en: 'Create immersive interactive experiences' },
  'career_data_title': { zh: '📊 数据分析', en: '📊 Data Analysis' },
  'career_data_desc': { zh: '从数据中发现价值与洞察', en: 'Discover insights and value from data' },
  'career_security_title': { zh: '🛡️ 网络安全', en: '🛡️ Cybersecurity' },
  'career_security_desc': { zh: '守护数字世界的安全边界', en: 'Protect the digital world\'s security' },
  'career_mobile_title': { zh: '📱 移动开发', en: '📱 Mobile Dev' },
  'career_mobile_desc': { zh: '开发跨平台的移动应用', en: 'Develop cross-platform mobile apps' },
  'career_cloud_title': { zh: '☁️ 云计算', en: '☁️ Cloud Computing' },
  'career_cloud_desc': { zh: '构建与管理云基础设施', en: 'Build & manage cloud infrastructure' },
  'career_test_title': { zh: '🧪 软件测试', en: '🧪 QA & Testing' },
  'career_test_desc': { zh: '保障软件质量与用户体验', en: 'Ensure software quality & UX' },
  'career_pm_title': { zh: '📋 产品经理', en: '📋 Product Manager' },
  'career_pm_desc': { zh: '定义产品愿景与发展路线', en: 'Define product vision & roadmap' },
  'career_design_title': { zh: '🎯 UI/UX设计', en: '🎯 UI/UX Design' },
  'career_design_desc': { zh: '设计美观与易用的产品体验', en: 'Design beautiful & usable experiences' },
  'career_operation_title': { zh: '⚙️ 运维工程师', en: '⚙️ DevOps' },
  'career_operation_desc': { zh: '保障系统稳定运行与优化', en: 'Ensure system stability & optimization' },
  'career_sales_title': { zh: '💼 技术销售', en: '💼 Tech Sales' },
  'career_sales_desc': { zh: '将技术产品转化为商业价值', en: 'Turn tech products into business value' },
  'career_consult_title': { zh: '📈 技术咨询', en: '📈 Tech Consulting' },
  'career_consult_desc': { zh: '为企业提供专业技术解决方案', en: 'Provide professional tech solutions' },
  'career_detail_title': { zh: '📊 职业详情', en: '📊 Career Details' },
  'career_detail_required_skills': { zh: '🎯 核心技能', en: '🎯 Core Skills' },
  'career_detail_learning_path': { zh: '📚 学习路径', en: '📚 Learning Path' },
  'career_detail_step1': { zh: '基础阶段：计算机基础', en: 'Phase 1: Computer Basics' },
  'career_detail_step2': { zh: '进阶阶段：专项深入', en: 'Phase 2: Specialization' },
  'career_detail_step3': { zh: '实践阶段：项目实战', en: 'Phase 3: Projects' },
  'career_detail_step4': { zh: '职业阶段：求职准备', en: 'Phase 4: Job Prep' },
  'career_detail_related_jobs': { zh: '🔗 相关岗位', en: '🔗 Related Jobs' },

  // ========== discussion.html 讨论区 ==========
  'discuss_title': { zh: '💬 学习讨论区', en: '💬 Discussion Forum' },
  'discuss_new_post': { zh: '➕ 发布新帖', en: '➕ New Post' },
  'discuss_filter_all': { zh: '全部', en: 'All' },
  'discuss_filter_csintro': { zh: '计算机导论', en: 'Intro to CS' },
  'discuss_filter_clang': { zh: '程序设计基础', en: 'Programming Basics' },
  'discuss_filter_datastruct': { zh: '数据结构', en: 'Data Structures' },
  'discuss_filter_algorithm': { zh: '算法设计', en: 'Algorithms' },
  'discuss_filter_os': { zh: '操作系统', en: 'Operating Systems' },
  'discuss_filter_other': { zh: '其他', en: 'Other' },
  'discuss_post_new_title': { zh: '📝 发布新话题', en: '📝 New Topic' },
  'discuss_post_title_placeholder': { zh: '输入话题标题...', en: 'Enter topic title...' },
  'discuss_post_course_label': { zh: '相关课程', en: 'Related Course' },
  'discuss_post_content_placeholder': { zh: '分享你的想法或问题...', en: 'Share your thoughts or questions...' },
  'discuss_post_submit': { zh: '发布', en: 'Post' },
  'discuss_post_cancel': { zh: '取消', en: 'Cancel' },
  'discuss_view_post_title': { zh: '📖 话题详情', en: '📖 Topic Details' },
  'discuss_back_to_list': { zh: '← 返回列表', en: '← Back to List' },
  'discuss_reply_label': { zh: '💬 回复', en: '💬 Reply' },
  'discuss_reply_placeholder': { zh: '写下你的回复...', en: 'Write your reply...' },
  'discuss_submit_reply': { zh: '发送', en: 'Send' },
  'discuss_empty_list': { zh: '暂无讨论话题，快来发布第一条吧！', en: 'No discussions yet. Start the first one!' },

  // ========== chat.html 聊天室 ==========
  'chat_title': { zh: '💬 课程聊天室', en: '💬 Course Chat' },
  'chat_select_room': { zh: '选择聊天房间', en: 'Select Chat Room' },
  'chat_room_general': { zh: '🏠 综合大厅', en: '🏠 General' },
  'chat_room_csintro': { zh: '📘 计算机导论', en: '📘 Intro to CS' },
  'chat_room_clang': { zh: '💻 C语言', en: '💻 C Language' },
  'chat_room_datastruct': { zh: '📊 数据结构', en: '📊 Data Structures' },
  'chat_room_algorithm': { zh: '🧠 算法', en: '🧠 Algorithms' },
  'chat_room_os': { zh: '⚙️ 操作系统', en: '⚙️ OS' },
  'chat_room_network': { zh: '🌐 计算机网络', en: '🌐 Networks' },
  'chat_room_database': { zh: '🗄️ 数据库', en: '🗄️ Database' },
  'chat_room_project': { zh: '🚀 项目实战', en: '🚀 Projects' },
  'chat_room_job': { zh: '💼 求职就业', en: '💼 Jobs' },
  'chat_room_feedback': { zh: '📝 建议反馈', en: '📝 Feedback' },
  'chat_current_room': { zh: '当前房间', en: 'Current Room' },
  'chat_online_users': { zh: '在线人数', en: 'Online' },
  'chat_input_placeholder': { zh: '输入消息...', en: 'Type a message...' },
  'chat_send': { zh: '发送', en: 'Send' },
  'chat_welcome': { zh: '欢迎来到', en: 'Welcome to' },
  'chat_welcome_suffix': { zh: '聊天室！', en: 'chat room!' },

  // ========== profile.html 个人中心 ==========
  'profile_title': { zh: '👤 个人中心', en: '👤 Profile' },
  'profile_not_logged_in': { zh: '请先登录', en: 'Please login first' },
  'profile_status_desc': { zh: '查看你的学习状态与收藏', en: 'View your study stats & favorites' },
  'profile_edit_nickname': { zh: '修改昵称', en: 'Edit Nickname' },
  'profile_stat_favorites': { zh: '收藏课程', en: 'Favorites' },
  'profile_stat_posts': { zh: '发布帖子', en: 'Posts' },
  'profile_stat_replies': { zh: '参与回复', en: 'Replies' },
  'profile_stat_days': { zh: '使用天数', en: 'Days Active' },
  'profile_favorites_title': { zh: '❤️ 我的收藏', en: '❤️ My Favorites' },
  'profile_no_favorites': { zh: '暂无收藏课程', en: 'No favorite courses yet' },
  'profile_history_title': { zh: '📚 浏览历史', en: '📚 History' },
  'profile_no_history': { zh: '暂无浏览历史', en: 'No browsing history' },

  // ========== 通用 ==========
  'common_close': { zh: '✕', en: '✕' },
  'common_ok': { zh: '确定', en: 'OK' },
  'common_cancel': { zh: '取消', en: 'Cancel' },
  'common_save': { zh: '保存', en: 'Save' },
  'common_loading': { zh: '加载中...', en: 'Loading...' }
};

// ========== 语言设置 ==========
const LANG_KEY = 'cs_platform_language';
const DEFAULT_LANG = 'zh';

function getLanguage() {
  return localStorage.getItem(LANG_KEY) || DEFAULT_LANG;
}

function setLanguage(lang) {
  localStorage.setItem(LANG_KEY, lang);
  applyLanguage(lang);
  updateLanguageUI(lang);
}

function applyLanguage(lang) {
  const elements = document.querySelectorAll('[data-i18n]');
  elements.forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (translations[key] && translations[key][lang]) {
      el.textContent = translations[key][lang];
    }
  });

  const placeholderElements = document.querySelectorAll('[data-i18n-placeholder]');
  placeholderElements.forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    if (translations[key] && translations[key][lang]) {
      el.placeholder = translations[key][lang];
    }
  });
}

function updateLanguageUI(lang) {
  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.lang === lang);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const savedLang = getLanguage();
  applyLanguage(savedLang);
  updateLanguageUI(savedLang);

  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');

  if (langBtn && langDropdown) {
    langBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      langDropdown.classList.toggle('active');
    });

    document.querySelectorAll('.lang-option').forEach(opt => {
      opt.addEventListener('click', () => {
        setLanguage(opt.dataset.lang);
        langDropdown.classList.remove('active');
      });
    });

    document.addEventListener('click', () => {
      langDropdown.classList.remove('active');
    });
  }
});
