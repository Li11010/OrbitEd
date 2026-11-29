require('dotenv').config();
const mongoose = require('mongoose');
const Course = require('./models/Course');
const Major = require('./models/Major');

// 连接数据库
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('已连接数据库'))
  .catch(err => console.error('连接失败:', err));

// 专业数据
const majors = [
  { id: 'cs', name: '计算机科学与技术', icon: '💻', available: true },
  { id: 'ds', name: '数据科学', icon: '📊', available: false },
  { id: 'ee', name: '电子信息', icon: '🔬', available: false }
];

// 完整的课程数据
const courses = [
  // 大一上
  { id: "csintro", name: "计算机导论", semester: "大一上", category: "core", major: "cs", description: "计算机科学发展、硬件/软件概述、数制与编码", tags: ["core"] },
  { id: "clang", name: "程序设计基础（C语言）", semester: "大一上", category: "core", major: "cs", description: "变量、控制结构、数组、指针、文件操作", tags: ["core","exam"] },
  { id: "math1", name: "高等数学A（一）", semester: "大一上", category: "foundation", major: "cs", description: "函数与极限、导数与微分、不定积分与定积分", tags: ["foundation","exam"] },
  { id: "eng1", name: "大学英语I", semester: "大一上", category: "general", major: "cs", description: "英语基础综合：听、说、读、写", tags: ["general"] },
  { id: "moral", name: "思想道德与法治", semester: "大一上", category: "general", major: "cs", description: "思想品德与法律基础教育", tags: ["general","water"] },
  { id: "military", name: "军事理论", semester: "大一上", category: "general", major: "cs", description: "国防教育与军事基础知识", tags: ["general","water"] },
  { id: "sport1", name: "体育（一）", semester: "大一上", category: "general", major: "cs", description: "基础体能训练与运动技能", tags: ["general"] },
  // 大一下
  { id: "math2", name: "高等数学A（二）", semester: "大一下", category: "foundation", major: "cs", description: "多元函数微积分、无穷级数、微分方程初步", tags: ["foundation","exam"] },
  { id: "linalg", name: "线性代数", semester: "大一下", category: "foundation", major: "cs", description: "行列式、矩阵、向量空间、特征值与二次型", tags: ["foundation","exam"] },
  { id: "discrete", name: "离散数学", semester: "大一下", category: "foundation", major: "cs", description: "命题逻辑、谓词逻辑、集合与关系、图论、代数系统", tags: ["foundation","exam"] },
  { id: "digitlogic", name: "数字逻辑设计", semester: "大一下", category: "core", major: "cs", description: "逻辑代数、组合逻辑电路、时序逻辑电路", tags: ["core"] },
  { id: "oop", name: "面向对象程序设计", semester: "大一下", category: "core", major: "cs", description: "类与对象、继承、多态、异常处理（Java/C++）", tags: ["core"] },
  { id: "eng2", name: "大学英语II", semester: "大一下", category: "general", major: "cs", description: "英语综合能力提升", tags: ["general"] },
  { id: "history", name: "中国近现代史纲要", semester: "大一下", category: "general", major: "cs", description: "中国近现代历史教育", tags: ["general","water"] },
  { id: "sport2", name: "体育（二）", semester: "大一下", category: "general", major: "cs", description: "专项运动技能学习", tags: ["general"] },
  // 大二上
  { id: "datastruct", name: "数据结构", semester: "大二上", category: "core", major: "cs", description: "线性表、栈与队列、树与二叉树、图、查找与排序", tags: ["core","exam"] },
  { id: "comporg", name: "计算机组成原理", semester: "大二上", category: "core", major: "cs", description: "冯·诺依曼结构、数据表示、存储系统、CPU、指令流水线", tags: ["core","exam"] },
  { id: "prob", name: "概率论与数理统计", semester: "大二上", category: "foundation", major: "cs", description: "随机事件、概率分布、参数估计、假设检验", tags: ["foundation","exam"] },
  { id: "phys1", name: "大学物理（上）", semester: "大二上", category: "foundation", major: "cs", description: "力学、热学基础", tags: ["foundation"] },
  { id: "marx", name: "马克思主义基本原理", semester: "大二上", category: "general", major: "cs", description: "马克思主义哲学、政治经济学", tags: ["general","water"] },
  { id: "sport3", name: "体育（三）", semester: "大二上", category: "general", major: "cs", description: "体育选修项目", tags: ["general"] },
  // 大二下
  { id: "os", name: "操作系统", semester: "大二下", category: "core", major: "cs", description: "进程管理、内存管理、文件系统、死锁与并发", tags: ["core","exam"] },
  { id: "network", name: "计算机网络", semester: "大二下", category: "core", major: "cs", description: "TCP/IP协议栈、应用层/传输层/网络层/链路层", tags: ["core","exam"] },
  { id: "database", name: "数据库原理与应用", semester: "大二下", category: "core", major: "cs", description: "关系模型、SQL、E-R图、事务与并发控制", tags: ["core","exam"] },
  { id: "algorithm", name: "算法设计与分析", semester: "大二下", category: "core", major: "cs", description: "分治、动态规划、贪心、回溯、NP完全性", tags: ["core","exam"] },
  { id: "phys2", name: "大学物理（下）", semester: "大二下", category: "foundation", major: "cs", description: "电磁学、光学基础", tags: ["foundation"] },
  { id: "mao", name: "毛泽东思想和中国特色社会主义理论体系概论", semester: "大二下", category: "general", major: "cs", description: "思政理论课", tags: ["general","water"] },
  { id: "sport4", name: "体育（四）", semester: "大二下", category: "general", major: "cs", description: "体育选修项目", tags: ["general"] },
  // 大三上
  { id: "compiler", name: "编译原理", semester: "大三上", category: "core", major: "cs", description: "词法分析、语法分析(LL/LR)、语义分析、代码优化与生成", tags: ["core"] },
  { id: "softeng", name: "软件工程", semester: "大三上", category: "core", major: "cs", description: "需求分析、系统设计、设计模式、测试与项目管理", tags: ["core"] },
  { id: "linux", name: "Linux操作系统与应用", semester: "大三上", category: "core", major: "cs", description: "Linux系统管理、Shell编程、内核定制", tags: ["core"] },
  { id: "webdev", name: "Web应用开发", semester: "大三上", category: "core", major: "cs", description: "HTML/CSS/JavaScript、前后端框架", tags: ["core"] },
  { id: "proeng", name: "专业英语", semester: "大三上", category: "general", major: "cs", description: "计算机专业英文文献阅读与翻译", tags: ["general"] },
  // 大三下（专业选修）
  { id: "aiintro", name: "人工智能导论", semester: "大三下", category: "elective", major: "cs", description: "搜索与推理、机器学习基础、神经网络入门", tags: ["elective"] },
  { id: "bigdata", name: "大数据应用技术", semester: "大三下", category: "elective", major: "cs", description: "Hadoop/Spark、数据清洗、数据可视化", tags: ["elective"] },
  { id: "embedded", name: "嵌入式系统开发与应用", semester: "大三下", category: "elective", major: "cs", description: "单片机、ARM、接口技术、实时操作系统", tags: ["elective"] },
  { id: "nettech", name: "计算机网络技术", semester: "大三下", category: "elective", major: "cs", description: "网络设备配置、VLAN、路由协议、网络管理", tags: ["elective"] },
  { id: "netsec", name: "网络安全技术", semester: "大三下", category: "elective", major: "cs", description: "密码学、认证协议、防火墙、入侵检测", tags: ["elective"] },
  { id: "netinteg", name: "网络系统集成与管理", semester: "大三下", category: "elective", major: "cs", description: "网络规划、综合布线、服务器运维", tags: ["elective"] },
  { id: "webmgt", name: "网站设计与管理", semester: "大三下", category: "elective", major: "cs", description: "CMS、域名与主机、SEO基础", tags: ["elective"] },
  { id: "cloud", name: "云计算技术及应用", semester: "大三下", category: "elective", major: "cs", description: "IaaS/PaaS/SaaS、Docker/K8s、云平台实践", tags: ["elective"] },
  { id: "javaprog", name: "JAVA程序设计", semester: "大三下", category: "elective", major: "cs", description: "Java SE/EE、Spring框架、企业级开发", tags: ["elective"] },
  { id: "mobiledev", name: "移动应用程序开发", semester: "大三下", category: "elective", major: "cs", description: "Android/iOS基础、React Native/Flutter", tags: ["elective"] },
  { id: "largedb", name: "大型数据库应用", semester: "大三下", category: "elective", major: "cs", description: "Oracle/MySQL高级、SQL优化、数据仓库", tags: ["elective"] },
  { id: "newtech", name: "新技术专题", semester: "大三下", category: "elective", major: "cs", description: "区块链、量子计算、边缘计算等前沿技术概述", tags: ["elective"] },
  // 大四
  { id: "capstone", name: "毕业设计（论文）", semester: "大四", category: "core", major: "cs", description: "综合项目与专业方向深入研究", tags: ["core"] },
  { id: "careerplan", name: "职业规划与就业指导", semester: "大四", category: "general", major: "cs", description: "简历撰写、面试技巧、职业素养培养", tags: ["general"] }
];

// 导入数据
async function seed() {
  try {
    // 先清空旧数据
    await Major.deleteMany({});
    await Course.deleteMany({});
    console.log('已清空旧数据');
    
    // 导入专业
    await Major.insertMany(majors);
    console.log(`✅ 成功导入 ${majors.length} 个专业`);
    
    // 导入课程
    await Course.insertMany(courses);
    console.log(`✅ 成功导入 ${courses.length} 门课程`);
    
    // 验证<a href="discussion.html" class="active" id="navDiscuss">讨论区</a><a href="discussion.html" class="active" id="navDiscuss">讨论区</a><a href="discussion.html" class="active" id="navDiscuss">讨论区</a><a href="discussion.html" class="active" id="navDiscuss">讨论区</a>
    const majorCount = await Major.countDocuments();
    const courseCount = await Course.countDocuments();
    console.log(`数据库中现有 ${majorCount} 个专业，${courseCount} 门课程`);
    
    process.exit(0);
  } catch (error) {
    console.error('❌ 导入失败:', error);
    process.exit(1);
  }
}

seed();