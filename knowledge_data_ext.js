var knowledgeDataExt={
// ===== 计算机导论 =====
csintro_overview:{title:'计算机发展史与系统层次',icon:'📜',course:'计算机导论',courseId:'csintro',
desc:'从算盘到图灵机,从冯·诺依曼架构到量子计算——计算机的发展是一部人类智慧的进化史。',
essenceDesc:'计算机导论就像给你一张"CS世界的地图"——不要求你成为大师,但让你知道每门课教的是哪个"大陆",它们之间怎么连接。',
summaryCard:'计算机导论=推开CS世界大门的钥匙——带你快速浏览整个计算机科学大厦的每一层,建立全局认知地图。',
whyLearn:'一句话本质：这是CS人的"入职说明书"——帮你建立对整个学科的全局认知地图,知道每门课在拼图的哪个位置。\n场景例子：学了导论你才知道"数据结构不是孤立存在的,它是给操作系统/数据库/编译器提供算法基础的"。先有全局观,再深入细节,事半功倍。',
keyPoints:[
{id:'csintro_evol',title:'计算机发展四代',desc:'第一代(电子管1946-57)→第二代(晶体管1958-64)→第三代(集成电路1965-71)→第四代(超大规模集成电路1972至今)。摩尔定律：芯片上晶体管数量每18-24个月翻一倍。ENIAC(1946)=第一台通用电子计算机,占地170平米,重30吨。'},
{id:'csintro_turing',title:'图灵机与可计算性',desc:'图灵机=无限长纸带+读写头+状态控制器——所有现代计算机的数学模型。丘奇-图灵论题：所有"可计算"的问题都能用图灵机计算。停机问题(Halting Problem)：不存在通用算法能判断任意程序是否会停机——图灵1936年证明,CS最重要的"不可能定理"。'},
{id:'csintro_von',title:'冯·诺依曼架构',desc:'五大部件：运算器+控制器+存储器+输入设备+输出设备。核心思想=存储程序(Stored Program)：程序和数据放在同一存储器中,CPU依次取指令→解码→执行。几乎所有现代计算机都基于此架构——冯·诺依曼瓶颈：CPU和内存之间的通道太窄,数据搬运速度跟不上CPU处理速度。'},
{id:'csintro_layers',title:'计算机系统层次结构',desc:'硬件层(CPU/内存/总线)→操作系统层(进程/内存/文件管理)→编译系统层(高级语言→机器码)→应用层(浏览器/游戏)。每一层为上一层提供抽象,隐藏底层复杂性——这是CS最伟大的"分层"设计哲学。'},
{id:'csintro_fields',title:'计算机科学主要分支',desc:'理论CS(算法/计算理论/形式语言)、系统(OS/网络/数据库/分布式)、AI/ML、软件工程、人机交互(HCI)、信息安全。CS不只是"写代码"——算法设计+系统架构+工程管理+人文关怀的交叉学科。'}
],relatedCourses:['程序设计基础(C语言)','数据结构','操作系统','计算机网络'],interviewQuestions:['冯·诺依曼架构的五大部件是什么？存储程序思想的核心价值？','为什么现代计算机会有"冯·诺依曼瓶颈"？如何缓解？']
},

// ===== 程序设计基础(C语言) 新增 =====
clang_memory:{title:'内存管理与指针进阶',icon:'💾',course:'程序设计基础（C语言）',courseId:'clang',
desc:'深入C语言的内存模型——栈、堆、静态区的分配和释放,指针的灵活运用和常见陷阱。',
summaryCard:'C语言内存分三块：栈(stack)=函数局部变量自动管理,堆(heap)=malloc/free手动管理,静态区(static)=全局变量和静态变量。野指针/内存泄漏/缓冲区溢出——C语言程序员的"三大噩梦"。',
keyPoints:[
{id:'clang_mem_model',title:'C程序内存布局',desc:'代码段(text)→已初始化数据段(data)→未初始化数据段BSS→堆(heap,向下生长)→栈(stack,向上生长)。栈帧=每次函数调用压入栈的一段空间(参数+返回地址+局部变量)。栈溢出=递归太深/局部数组太大撑爆栈。堆碎片化=频繁malloc/free导致可用内存变碎块。'},
{id:'clang_ptr_danger',title:'指针常见陷阱',desc:'①野指针(指向已释放的内存→未定义行为) ②悬空指针(局部变量地址返回给外部用→栈被回收) ③空指针解引用→segfault段错误 ④缓冲区溢出(数组越界写入→覆盖其他数据/返回地址→安全隐患)。防御：free后置NULL、开启编译器告警(-Wall -Wextra)、使用sanitizer。'},
{id:'clang_macro',title:'宏与预处理器',desc:'#define MAX(a,b) ((a)>(b)?(a):(b))——宏是纯文本替换,没有类型检查,括号要加足否则运算符优先级出bug。#ifdef DEBUG调试代码。条件编译实现跨平台。宏vs函数的取舍：宏无调用开销但代码膨胀,函数有调用开销但有类型安全。'}
],code:{c:'#include <stdio.h>\n#include <stdlib.h>\nint* createArray(int n) {\n    int* arr = (int*)malloc(n * sizeof(int));\n    for(int i=0; i<n; i++) arr[i]=i*2;\n    return arr;\n}\nint main() {\n    int* p = createArray(5);\n    for(int i=0; i<5; i++)\n        printf("%d ", p[i]);\n    free(p);\n    p = NULL;\n    return 0;\n}'},lineComments:{c:{1:'stdio和stdlib头文件',3:'createArray在堆上分配数组并返回指针',4:'malloc分配n*sizeof(int)字节',5:'堆上的数组和栈上一样用下标访问',6:'返回堆上的指针是安全的——堆不会自动回收',9:'接收堆上返回的指针',12:'free归还堆内存——忘了这行=内存泄漏',13:'free后置NULL防止野指针——好习惯'}},interviewQuestions:['栈和堆的区别？什么数据放在栈上什么放在堆上？','什么是内存泄漏？如何用工具检测(valgrind/sanitizer)？']
},

// ===== 高等数学A(一)已有math1_limit和math1_app,新增 =====
math1_integral:{title:'定积分及其应用',icon:'∫',course:'高等数学A（一）',courseId:'math1',
desc:'定积分=用无穷细分法求曲边梯形的面积,是微积分第二块基石(第一块是导数)。',
summaryCard:'定积分=把曲线下面切成无数超薄的矩形条,把它们面积全加起来。∫ₐᵇ f(x)dx的几何意义=f(x)下面从a到b的面积。牛顿-莱布尼茨公式把它和反导数(不定积分)联系起来——从此不需要每次都对矩形求和。',
keyPoints:[
{id:'math1_defint',title:'定积分的概念与性质',desc:'∫ₐᵇ f(x)dx=lim(n→∞)∑f(ξᵢ)Δxᵢ——分割越细,矩形和越接近真实面积。f可积的充分条件：连续/只有有限个间断点且有界。定积分性质：线性、区间可加性、积分中值定理∃ξ使∫ₐᵇ f(x)dx=f(ξ)(b-a)。'},
{id:'math1_nl',title:'牛顿-莱布尼茨公式',desc:'∫ₐᵇ f(x)dx=F(b)-F(a)其中F是f的任意一个原函数(F\'=f)。这个公式把积分(面积)和微分(切线斜率)联系起来——微积分基本定理。计算步骤：找f的不定积分(原函数)→代入上下限→相减。'},
{id:'math1_int_app',title:'定积分的几何应用',desc:'①平面图形面积：S=∫ₐᵇ [f(x)-g(x)]dx(曲线间面积用相减) ②旋转体体积：V=π∫ₐᵇ [f(x)]²dx绕x轴 ③曲线弧长：L=∫ₐᵇ √(1+[f\'(x)]²)dx ④旋转曲面面积。物理：变力做功W=∫F(x)dx,液体压力等。'}
],formula:{latex:'\\int_a^b f(x)dx = F(b)-F(a) \\\\ S = \\int_a^b [f_{\\text{上}}(x)-f_{\\text{下}}(x)]dx'},formulaExplanation:'牛顿-莱布尼茨公式=微积分核心桥梁——把"求面积"变成"找原函数代上下限"的简单操作。',interviewQuestions:['定积分和不定积分的本质区别是什么？牛顿-莱布尼茨公式为什么被称为微积分基本定理？','如何用定积分求旋转体体积？绕x轴和绕y轴的公式有什么不同？','广义积分(反常积分)的收敛性如何判断？有哪些判别法？']
},

// ===== 高等数学A(二)已有math2_series和math2_multi,补充 =====
math2_ode:{title:'常微分方程',icon:'📈',course:'高等数学A（二）',courseId:'math2',
desc:'微分方程=描述了"变化率之间关系"的方程——物理/工程/生物/经济最基本的建模工具。',
summaryCard:'微分方程=方程里含有导数。一阶dy/dx=f(x,y)。可分离变量(把x和y分别搬到等号两边然后积分)、一阶线性dy/dx+P(x)y=Q(x)(用积分因子法)。二阶常系数齐次→特征方程r²+pr+q=0。',
keyPoints:[
{id:'math2_ode1',title:'一阶微分方程',desc:'①可分离变量：dy/dx=g(x)h(y)→dy/h(y)=g(x)dx→两边积分。②一阶线性：dy/dx+P(x)y=Q(x)→积分因子μ=e^(∫Pdx)→通解y=(∫μQdx+C)/μ。③齐次方程：dy/dx=f(y/x)→令u=y/x化可分离。④伯努利方程：dy/dx+P(x)y=Q(x)yⁿ→令z=y^(1-n)化线性。'},
{id:'math2_ode2',title:'高阶线性微分方程',desc:'二阶常系数齐次：y\'\'+py\'+qy=0→特征方程r²+pr+q=0→①Δ>0两不等实根y=C₁e^(r₁x)+C₂e^(r₂x) ②Δ=0重根y=(C₁+C₂x)e^(rx) ③Δ<0共轭复根y=e^(αx)(C₁cosβx+C₂sinβx)。非齐次=齐次通解+特解(待定系数法/常数变易法)。'},
{id:'math2_ode_app',title:'微分方程建模实例',desc:'①牛顿冷却定律dT/dt=-k(T-Tₐ)→温度指数衰减。②人口增长dP/dt=kP(无限制指数)/dP/dt=kP(1-P/M)(Logistic有上限)。③弹簧振动my\'\'+cy\'+ky=F(t)→二阶常系数。④RC电路dq/dt+q/RC=V/R→一阶线性——微分方程是连接数学与物理的桥梁。'}
],formula:{latex:'y = e^{-\\int Pdx}\\left(\\int Q e^{\\int Pdx}dx + C\\right)'},formulaExplanation:'一阶线性微分方程的通解公式=积分因子法。先算出积分因子μ=e^(∫Pdx),然后公式一步给出通解。',interviewQuestions:['一阶线性微分方程的积分因子法原理是什么？为什么乘以积分因子后左边恰好是全微分？','二阶常系数齐次微分方程的特征方程法——三种判别式Δ对应哪三种通解形式？','微分方程在物理中有哪些经典应用？请举例说明建模过程。']
},
math2_lineint:{title:'曲线积分与曲面积分',icon:'🔁',course:'高等数学A（二）',courseId:'math2',
desc:'从一维积分扩展到曲线和曲面上的积分——物理学中功、环流、通量等概念的数学表达。',
summaryCard:'第一类曲线积分=对弧长积分(∫fds)=把曲线看成一根弯弯的绳子,上面每点有不同的"密度",积分求总质量。第二类曲线积分=对坐标积分(∫Pdx+Qdy)=力沿曲线做功。格林公式把第二类曲线积分变成二重积分——斯托克斯和高斯定理的三维推广是电磁学的基础。',
keyPoints:[
{id:'math2_curve_int',title:'两类曲线积分',desc:'第一类(对弧长)：∫_L f(x,y)ds。ds=√(dx²+dy²)。曲线用参数方程代入计算。结果与曲线方向无关。第二类(对坐标)：∫_L P(x,y)dx+Q(x,y)dy——力F=(P,Q)沿曲线做功。结果与曲线方向有关(反向改变正负号)。计算时用参数方程dx=x\'(t)dt代入。'},
{id:'math2_green',title:'格林公式',desc:'∮_L Pdx+Qdy=∬_D (∂Q/∂x-∂P/∂y)dxdy。把沿闭合曲线的第二类线积分=内部区域上的二重积分——"二维的牛顿-莱布尼茨公式"。应用：①简化计算(线积分难→二重积分) ②求面积(A=∮xdy=-∮ydx=½∮xdy-ydx) ③判断保守场(∂Q/∂x=∂P/∂y⇔积分与路径无关)。'}
],formula:{latex:'\\oint_L Pdx+Qdy = \\iint_D \\left(\\frac{\\partial Q}{\\partial x}-\\frac{\\partial P}{\\partial y}\\right)dxdy'},formulaExplanation:'格林公式=闭合曲线上的线积分=内部区域上的"旋度"的二重积分——把边界问题变成内部问题。',interviewQuestions:['格林公式的适用条件是什么？为什么要求曲线闭合且正向？','第一类曲线积分和第二类曲线积分的本质区别是什么？分别对应什么物理意义？','格林公式、斯托克斯公式、高斯公式三者之间有什么递进关系？']
},

// ===== 线性代数 已有linalg_matrix和linalg_vector,补充 =====
linalg_transform:{title:'线性变换与几何直观',icon:'🔄',course:'线性代数',courseId:'linalg',
desc:'用几何直觉理解线性变换——矩阵的本质是对空间进行扭曲、拉伸和旋转的规则。',
summaryCard:'线性变换=把一个向量"映射"到另一个向量,但遵循两条规则：T(u+v)=T(u)+T(v)(和的变换=变换的和)和T(cv)=cT(v)(伸缩的变换=变换的伸缩)。用矩阵表示：把原向量的分量按列线性组合。旋转矩阵[cosθ -sinθ; sinθ cosθ]、投影矩阵、反射矩阵——每一个矩阵都在对空间"做动作"。',
keyPoints:[
{id:'linalg_trans',title:'线性变换的矩阵表示',desc:'对任意线性变换T:Rⁿ→Rᵐ,存在唯一矩阵A,使T(x)=Ax。A的第j列=T(eⱼ)(把第j个标准基向量变换后变成A的第j列)。复合变换=矩阵相乘(T∘S的矩阵=AB,注意顺序B先作用然后A)。逆变换=A⁻¹存在当且仅当|A|≠0。'},
{id:'linalg_svd',title:'奇异值分解SVD简介',desc:'任意矩阵A=UΣVᵀ。U和V是正交矩阵,Σ是对角阵(对角元素=奇异值σ₁≥σ₂≥...≥0)。几何含义：Vᵀ旋转→Σ拉伸/压缩→U再旋转。SVD是数据科学最重要的矩阵分解——PCA(主成分分析)、图像压缩、推荐系统、LSI(潜在语义索引)全部基于SVD。'}
],formula:{latex:'A = U \\Sigma V^T'},formulaExplanation:'SVD=任何矩阵都可以分解成"旋转→缩放→旋转"三个操作——数据降维(取前k个最大奇异值)本质就是截断SVD。',interviewQuestions:['线性变换的矩阵表示：为什么矩阵的第j列恰好是T(eⱼ)的结果？','SVD奇异值分解和特征值分解有什么区别？为什么任意矩阵都能做SVD？','PCA主成分分析的数学本质和SVD有什么关系？']
},

// ===== 离散数学 已有discrete_logic/set/graph/algebra,补充 =====
discrete_combin:{title:'组合数学',icon:'🎯',course:'离散数学',courseId:'discrete',
desc:'组合数学研究"有多少种方式"——排列组合与组合恒等式是算法分析中计数的基础。',
summaryCard:'排列P(n,r)=n!/(n-r)!（有序选r个）。组合C(n,r)=n!/(r!(n-r)!)（无序选r个）。递推关系an=an-1+an-2→斐波那契数列。生成函数=把数列压缩成一个无穷级数,用代数操作解递推。',
keyPoints:[
{id:'discrete_perm',title:'排列与组合',desc:'乘法原理：做一件事分k步,n₁×n₂×...×nₖ种方式。加法原理：互斥方案选其一,n₁+n₂+...+nₖ种。P(n,r)=n!/(n-r)!有序排列。C(n,r)=n!/(r!(n-r)!)无序组合。C(n,r)=C(n,n-r)。二项式定理(x+y)ⁿ=∑C(n,k)xᵏyⁿ⁻ᵏ。'},
{id:'discrete_recurrence',title:'递推关系与生成函数',desc:'斐波那契Fₙ=Fₙ₋₁+Fₙ₋₂(兔子繁殖)。汉诺塔T(n)=2T(n-1)+1→T(n)=2ⁿ-1。生成函数G(x)=∑aₙxⁿ——把数列"编码"进级数,然后求解系数。递推→特征方程→通解(和ODE几乎一样的套路)。'}
],formula:{latex:'C(n,r)=\\frac{n!}{r!(n-r)!} \\\\ (x+y)^n=\\sum_{k=0}^n C(n,k)x^k y^{n-k}'},formulaExplanation:'组合数和二项式定理的数学表达——每个系数C(n,k)代表(x+y)ⁿ展开后xᵏyⁿ⁻ᵏ的项数。',interviewQuestions:['排列和组合的区别是什么？什么时候用P(n,r)什么时候用C(n,r)？','二项式定理和杨辉三角有什么关系？组合恒等式如何推导？','生成函数在算法分析中有哪些应用？如何用生成函数求斐波那契数列的闭式解？']
},
discrete_number:{title:'初等数论',icon:'🔢',course:'离散数学',courseId:'discrete',
desc:'数论研究整数的性质——素数与模运算是现代密码学(RSA/ECC)的数学根基。',
summaryCard:'素数=只能被1和自身整除的数(2,3,5,7,11,...)。欧几里得证明了素数有无穷多个。最大公约数gcd(a,b)=用欧几里得算法(a=bq+r,gcd(a,b)=gcd(b,r))高效计算。模运算(a mod m)≡取余数。RSA加密=大数分解的困难性→自己会算但别人算不了。',
keyPoints:[
{id:'discrete_prime',title:'素数',desc:'素数是整数的"原子"——算数基本定理：每个大于1的整数可以唯一分解为素数的乘积(不考虑顺序)。素数定理π(x)~x/ln(x)。素性测试：试除法(O(√n))到Miller-Rabin概率算法。大数分解是RSA安全性的基础(经典计算机需要亿万年,量子计算机Shor算法秒破)。'},
{id:'discrete_mod',title:'模运算与同余',desc:'a≡b(mod m)⇔m整除(a-b)。模运算下加减乘照常：((a mod m)+(b mod m))mod m。模逆：满足a·x≡1(mod m)的x存在当且仅当gcd(a,m)=1。欧拉定理a^φ(m)≡1(mod m)推广了费马小定理。RSA：选大素数p,q→n=pq→公钥(e,n)→加密c=m^e mod n→私钥d(ed≡1 mod φ(n))→解密m=c^d mod n。'}
],formula:{latex:'a^{\\varphi(m)} \\equiv 1 \\pmod{m} \\quad (\\gcd(a,m)=1)'},formulaExplanation:'欧拉定理=若a和m互素,则a的φ(m)次方除以m余数为1——RSA加密解密能互相撤销就靠它。',interviewQuestions:['欧拉定理和费马小定理的关系是什么？RSA加密算法如何利用这两个定理？','什么是模逆元？如何用扩展欧几里得算法求模逆？','RSA的安全性基于什么数学难题？量子计算机为什么能破解RSA？']
},

// ===== 数字逻辑设计 已有digitlogic_basic/combin/seq,补充 =====
digitlogic_verilog:{title:'Verilog硬件描述语言',icon:'📝',course:'数字逻辑设计',courseId:'digitlogic',
desc:'用代码描述数字电路——Verilog是芯片设计的行业标准语言。',
summaryCard:'Verilog≠C语言！Verilog描述的是"硬件结构"(电路怎么连)和"并行行为"(所有always块同时执行),而软件代码是顺序执行的。module=电路模块,input/output=引脚,wire=连线,reg=寄存器,assign=组合逻辑,always@(posedge clk)=时序逻辑。',
keyPoints:[
{id:'digitlogic_vlog_basic',title:'Verilog基本语法',desc:'module 模块名(input a, input b, output y); → 定义电路模块。wire=组合逻辑连线(连续赋值assign y=a&b;)。reg=时序逻辑中保持值的变量(always块内赋值)。always@(posedge clk) y<=d; → 上升沿触发D触发器行为。阻塞赋值=和非阻塞赋值<=的区别：阻塞顺序执行(组合逻辑用),非阻塞并行执行(时序逻辑用)。'},
{id:'digitlogic_vlog_design',title:'常用电路Verilog实现',desc:'加法器：assign sum=a^b^cin; assign cout=(a&b)|(a&cin)|(b&cin);。计数器：always@(posedge clk or negedge rst_n) if(!rst_n) cnt<=0; else cnt<=cnt+1;。状态机：三段式写法——状态跳转always块+次态逻辑always块+输出逻辑always块。'}
],interviewQuestions:['阻塞赋值=和非阻塞赋值<=的区别是什么？分别在什么场景下使用？','always@(posedge clk)和assign语句分别对应什么类型的电路？','Verilog中wire和reg的本质区别是什么？为什么时序逻辑必须用reg？']
},

// ===== 面向对象程序设计 已有oop_concept,补充 =====
oop_design:{title:'面向对象设计模式',icon:'🎨',course:'面向对象程序设计',courseId:'oop',
desc:'设计模式=面向对象编程中被反复验证有效的"代码设计模板"——GoF 23种经典设计模式。',
summaryCard:'设计模式=软件工程的"棋谱"——遇到某类问题,直接用已验证的最优解法,不需要自己从头踩坑。创建型(怎么造对象)、结构型(怎么组装对象)、行为型(对象怎么配合)。单例模式(全局唯一实例)、工厂模式(解耦对象创建)、观察者模式(发布订阅,事件驱动)、策略模式(算法可替换)。',
keyPoints:[
{id:'oop_singleton',title:'单例模式Singleton',desc:'确保一个类只有一个实例并提供全局访问点。实现：私有构造+静态自身指针+公有静态getInstance()。懒汉式(首次调用才创建)→线程不安全需加锁→双检锁(double-checked locking)。饿汉式(程序启动即创建)→线程安全但可能浪费资源。场景：数据库连接池、日志管理器、全局配置。'},
{id:'oop_observer',title:'观察者模式Observer',desc:'定义一对多依赖——当Subject状态改变时,所有Observer自动收到通知。核心：Subject维护observer列表+notify()遍历通知,Observer实现update()。前端最熟悉的事件监听addEventListener()就是观察者模式。解耦产生者和消费者——Subject不知道Observer具体是谁。'},
{id:'oop_strategy',title:'策略模式Strategy',desc:'定义一组算法,把它们各自封装起来,让它们可以互相替换。Context持有Strategy接口引用→运行时注入具体策略。场景：排序器(可选择快排/归并/冒泡)、支付方式(支付宝/微信/银行卡)、压缩算法(zip/rar/7z)。原则：组合优于继承——通过注入策略对象而非继承来改变行为。'}
],code:{cpp:'class Singleton {\nprivate:\n    static Singleton* instance;\n    Singleton() {}\npublic:\n    static Singleton* getInstance() {\n        if (!instance)\n            instance = new Singleton();\n        return instance;\n    }\n};'},lineComments:{cpp:{2:'私有静态指针——唯一实例的容器',3:'私有构造！阻止外部new——想拿实例只能走getInstance',6:'公有静态方法——全局访问点',7:'首次调用才创建实例(懒汉式)',10:'返回唯一实例指针'}},interviewQuestions:['单例模式的几种实现方式及线程安全性？','设计模式的六大原则(SOLID)是什么？']
},

// ===== 概率论与数理统计 已有prob_basic/stat,补充 =====
prob_ml:{title:'概率论与机器学习',icon:'🤖',course:'概率论与数理统计',courseId:'prob',
desc:'概率论是AI/ML的数学基础——从朴素贝叶斯分类器到深度学习的softmax输出,全在算概率。',
summaryCard:'机器学习=让计算机从数据中学习概率分布。朴素贝叶斯分类器=用贝叶斯公式做垃圾邮件识别。逻辑回归=把线性函数套进sigmoid变成0-1的概率。交叉熵损失=-∑y·log(p)——真实标签y和预测概率p的"距离"。最大似然估计(MLE)="哪个参数最可能产生这些数据"。',
keyPoints:[
{id:'prob_bayes_ml',title:'朴素贝叶斯分类器',desc:'基于贝叶斯公式+特征条件独立假设：P(类别|特征)∝P(类别)×∏P(特征ᵢ|类别)。尽管"特征独立"假设通常不成立(所以叫"朴素"),但在文本分类(垃圾邮件过滤)中效果出奇好——词频统计→计算每个词出现时属于各类的概率→乘积得最终分类。'},
{id:'prob_logreg',title:'逻辑回归=二分类概率模型',desc:'P(y=1|x)=σ(wᵀx+b)其中σ(z)=1/(1+e⁻ᶻ)是sigmoid函数→输出压缩到(0,1)。决策边界=wᵀx+b=0的平面。损失函数用交叉熵而非平方误差——因为平方误差对概率预测不友好(梯度在两端趋近0)。梯度下降：w=w-α·∂L/∂w更新参数。'},
{id:'prob_gaussian',title:'高斯分布与异常检测',desc:'正态分布N(μ,σ²)的概率密度f(x)=(1/(σ√2π))·exp(-(x-μ)²/(2σ²))。多元高斯分布→高维空间的"椭球"。异常检测=算p(x),远小于阈值的数据点=异常/欺诈/故障——工业界最常用的无监督异常检测方法,简单但效果好。'}
],formula:{latex:'P(y=1|x) = \\frac{1}{1+e^{-(w^Tx+b)}}'},formulaExplanation:'逻辑回归sigmoid函数：把任意实数压缩到0-1之间,输出就是"正类的概率"。',interviewQuestions:['朴素贝叶斯分类器为什么叫"朴素"？特征独立假设在什么场景下最不合理？','逻辑回归的损失函数为什么用交叉熵而不使用均方误差？','过拟合和欠拟合的区别是什么？如何通过正则化解决过拟合问题？']
},

// ===== 大学物理(上) 已有phys1_mech/em,补充 =====
phys1_thermo:{title:'热学',icon:'🔥',course:'大学物理（上）',courseId:'phys1',
desc:'热学分支研究热现象和温度相关的宏观规律——从内能到熵,热力学四大定律管理着能量的流动方向。',
summaryCard:'热力学第一定律ΔU=Q+W(内能增量=吸热+外界做功)——能量守恒的热学版。第二定律：热量不能自发从低温物体流向高温物体→熵只增不减→宇宙走向热寂。熵=无序度的度量：S=k·lnΩ(玻尔兹曼公式)。',
keyPoints:[
{id:'phys1_heat1',title:'热力学第一定律',desc:'ΔU=Q+W：系统内能增量=吸收的热量+外界对系统做的功。功W=pΔV(等压过程)。等体过程Q=nCᵥΔT(不做功,热量全变内能)。等压过程Q=nCₚΔT。等温过程ΔU=0→Q=-W。绝热过程Q=0→W=ΔU。PV图上的面积=气体做功。卡诺循环=效率最高的热机。'},
{id:'phys1_heat2',title:'热力学第二定律与熵',desc:'克劳修斯表述：热量不能自发从低温物体传到高温物体(冰箱能制冷是因为压缩机在做功——用外部能量换来的)。开尔文表述：无法从单一热源吸热100%变成功(必须有一部分排给低温热源)。熵S=Q_rev/T——孤立系统总熵永不减少(ΔS≥0)。这就是为什么碎杯子不会自己复原,墨水不会自发聚回一滴。'},
{id:'phys1_kinetic',title:'气体动理论',desc:'理想气体宏观表现(压力/温度/体积)的微观解释——大量分子的随机热运动。压强p=(1/3)nṁv²(分子撞击容器壁)。温度=分子平均动能的度量T=(2/3k)Ēₖ。麦克斯韦速度分布：速率不是统一的,而是满足一个固定分布。自由度均分原理：每个自由度平均能量=(1/2)kT。'}
],formula:{latex:'\\Delta U = Q + W \\\\ S = k \\ln \\Omega'},formulaExplanation:'热一律(能量守恒)→热二律(熵增决定方向)→玻尔兹曼熵公式S=k·lnΩ(熵=微观状态数的对数)——将宏观的"不可逆方向"和微观的"可能状态数"联系起来,物理学最深远的公式之一。',interviewQuestions:['热力学第一定律和第二定律的本质区别是什么？为什么第二定律决定了时间的方向？','熵的物理意义是什么？玻尔兹曼熵公式S=k·lnΩ如何把宏观和微观联系起来？','卡诺循环为什么是效率最高的热机？卡诺效率η=1-Tc/Th说明了什么？']
},

// ===== 大学物理(下) 已有phys2_wave/modern,补充 =====
phys2_optics:{title:'光学',icon:'🔬',course:'大学物理（下）',courseId:'phys2',
desc:'光的本质是什么？波动光学用干涉衍射证明光是波,量子光学用光电效应证明光是粒子——波粒二象性。',
summaryCard:'杨氏双缝干涉=光通过两个小孔后在屏幕上产生明暗条纹——证明光是一种波。薄膜干涉=肥皂泡/油膜上的彩色纹=反射光的光程差造成。单缝衍射=光绕过障碍物边缘进入几何阴影——光程差Δ=asinθ处为暗纹条件。',
keyPoints:[
{id:'phys2_interf',title:'光的干涉',desc:'①杨氏双缝：Δr=dsinθ→明纹条件dsinθ=mλ(同相叠加加强)→暗纹条件dsinθ=(m+1/2)λ(反相相消)。②薄膜干涉：光在薄膜上表面和下表面反射的两束光相遇→光程差Δ=2nd·cosθ+半波损失。等厚干涉→牛顿环(环形条纹),等倾干涉→同心圆环。'},
{id:'phys2_diff',title:'光的衍射',desc:'①单缝衍射：asinθ=mλ处为暗纹(m=0除外)。中央明纹最宽最亮,两侧明纹亮度递减。②光栅衍射：多缝→主极大dsinθ=mλ处极亮极细。光栅=精密光谱仪器的核心元件→可以把光的波长精确到纳米级别。③X射线衍射→布拉格公式2dsinθ=mλ→解析晶体结构(DNA双螺旋结构就这样发现的)。'},
{id:'phys2_polar',title:'光的偏振',desc:'自然光(太阳光)在所有方向振动→偏振光(只在一个方向振动)。偏振片：透一个方向的光,吸收垂直方向的光。马吕斯定律I=I₀cos²θ。布儒斯特角：反射光100%偏振。3D电影(左眼和右眼看不同偏振方向)、LCD屏幕(液晶+偏振片控光)都依赖偏振。'}
],formula:{latex:'d\\sin\\theta = m\\lambda \\quad (m=0,\\pm1,\\pm2,...)'},formulaExplanation:'光栅方程：dsinθ=mλ——光栅常数d(每缝隙间距)乘sinθ等于波长的整数倍时相干加强,产生极亮的衍射条纹。',interviewQuestions:['双缝干涉和单缝衍射的本质区别是什么？各自的明暗纹条件如何推导？','光的干涉现象如何证明光是一种波？光电效应又如何证明光是粒子？','什么是光的偏振？马吕斯定律I=I₀cos²θ在3D电影和LCD屏幕中如何应用？']
},

// ===== 软件工程 =====
softeng_process:{title:'软件过程与开发模型',icon:'🏗',course:'软件工程',courseId:'softeng',
desc:'软件工程=用工程化的方法高质量地开发大型软件系统——不只是一门技术,更是一种思维方式和管理哲学。',
essenceDesc:'软件工程的核心矛盾：客户不知道自己要什么→需求总变→工期永远不够→Bug永远修不完。软件工程的本质=用流程和规范降低不确定性,用人月神话的教训避免盲目加人。',
summaryCard:'软件工程=把"写代码"升级为"造软件"——需求分析→设计→编码→测试→部署→维护。就像建房子不能直接砌砖(要先画图纸算结构),大型软件也不能直接撸代码(要先做需求分析和架构设计)。',
whyLearn:'一句话本质：软件工程教你如何把10000行代码变成可控的工程而不是失控的灾难——需求变更怎么管理、团队协作怎么分工、测试怎么保证质量、部署怎么不出事故。\n场景例子：没学过软件工程的程序员写代码=想到哪写到哪→写完自己都不知道改一行会炸哪里。学过的写代码=先画UML→再写接口→再实现→再写单元测试→提交前跑CI。前者的代码是"能跑的屎山",后者的是"可维护的产品"。',
keyPoints:[
{id:'softeng_models',title:'软件开发模型',desc:'①瀑布模型：需求→设计→编码→测试→维护(线性,适合需求稳定的项目——航空航天/医疗设备)。②敏捷开发Scrum：短迭代Sprint(2-4周)→每日站会→每个Sprint交付可工作的增量。③DevOps：开发+运维一体→CI/CD自动化流水线→持续集成持续交付→一天部署几十次。④螺旋模型：每个迭代加入风险分析——适合大型高风险项目。'},
{id:'softeng_req',title:'需求工程',desc:'需求获取(访谈/问卷/用例)→需求分析(功能需求+非功能需求)→需求规格说明(SRS文档+UML图)→需求验证(评审/原型确认)。功能需求(系统做什么)→登录/注册/搜索。非功能需求(做得怎样)→性能(响应<200ms)/安全(加密)/可用性(99.9%)。需求变更是软件开发最大的成本来源——需求的二八定律：20%的功能占了80%的使用率。'},
{id:'softeng_design',title:'软件设计',desc:'概要设计(架构)：分层/微服务/事件驱动C4模型(Context→Container→Component→Code)。详细设计：类图UML(类名+属性+方法+关联/继承/组合关系)、序列图(时间线上对象间消息传递)、状态图。设计原则SOLID：单一职责/开闭原则/里氏替换/接口隔离/依赖倒置。高内聚低耦合=黄金法则。'}
],interviewQuestions:['敏捷开发和瀑布模型的区别和适用场景？','SOLID原则每个字母代表什么？','微服务和单体架构的优缺点对比？']
},
softeng_test:{title:'软件测试与质量保证',icon:'🧪',course:'软件工程',courseId:'softeng',
desc:'测试不是"证明程序没错"而是"尽可能多地发现错误"——每修复一个Bug都可能在系统中埋三个新Bug。',
summaryCard:'测试金字塔=单元测试(最底层最多)→集成测试→系统测试→手动探索(最顶层最少)。单元测试=测一个函数/类(用JUnit/pytest)。黑盒测试=不管内部只测输对输对。白盒测试=看代码覆盖率(语句/分支/路径)。TDD=先写测试再写代码→红→绿→重构循环。',
keyPoints:[
{id:'softeng_unittest',title:'单元测试与TDD',desc:'测试驱动开发TDD：写失败的测试(Red)→写最小代码让测试通过(Green)→重构代码使其干净(Refactor)。好处：①强迫你思考接口而非实现 ②重构时有安全网 ③测试即文档。断言Assert：assertEqual(expected, actual)。Mock/Stub模拟外部依赖(数据库/网络API)——隔离被测单元。'},
{id:'softeng_coverage',title:'代码覆盖率',desc:'语句覆盖(每行代码都执行过)、分支覆盖(每个if-else两边都走过)、路径覆盖(所有可能路径)——100%覆盖率≠没Bug,但覆盖率低一定有很多未测死角。圈复杂度=独立路径数=if/for/while数量+1——圈复杂度越高函数越复杂越容易出错(建议<10)。Mutation Testing注入"人为Bug"检查测试能否捕获——测试的测试。'}
],code:{python:'import unittest\nfrom calculator import add\n\nclass TestCalculator(unittest.TestCase):\n    def test_add_positive(self):\n        self.assertEqual(add(2, 3), 5)\n    def test_add_negative(self):\n        self.assertEqual(add(-1, -2), -3)\n    def test_add_zero(self):\n        self.assertEqual(add(0, 5), 5)\n\nif __name__ == "__main__":\n    unittest.main()'},lineComments:{python:{1:'导入unittest框架',2:'从被测模块导入add函数',4:'测试类继承TestCase',5:'测试正数相加',6:'断言add(2,3)==5',7:'测试负数相加',9:'测试零加正数',11:'运行所有测试'}},interviewQuestions:['单元测试和集成测试的区别？','什么是Mock？为什么需要Mock？']
},

// ===== Linux操作系统与应用 =====
linux_shell:{title:'Linux基础与Shell',icon:'🐧',course:'Linux操作系统与应用',courseId:'linux',
desc:'Linux是90%以上服务器/云平台/嵌入式设备的操作系统——程序员绕不开的生存技能。',
essenceDesc:'Linux哲学：一切皆文件(Everything is a file)。设备和进程都抽象为文件→/dev/sda(硬盘)、/proc/cpuinfo(CPU信息)。管道|把命令串起来→cmd1 | cmd2 | cmd3像流水线一样传递数据。',
summaryCard:'Linux=程序员必备的第二语言。命令行效率远超鼠标——你不是在"点菜单",而是在"直接下命令"。GUI让你一次操作一个文件,CLI让你一次操作一万个文件。Shell就是你的"编程化操作系统"。',
whyLearn:'一句话本质：Linux是服务器操作系统的事实标准——不会Linux,你的代码永远只能在自己的电脑上跑,永远接触不到真正的生产环境。\n场景例子：部署Web服务→ssh远程登录→vim编辑配置文件→systemctl重启服务→tail -f看日志——全在命令行完成。面试必考题：给你一个Linux服务器,查哪个进程占CPU最高、找某个文件在哪、统计日志里关键词出现次数。',
keyPoints:[
{id:'linux_fs',title:'Linux文件系统',desc:'目录结构：/(根)→/bin(基本命令)/etc(配置文件)/home(用户目录)/var(日志/可变数据)/tmp(临时文件)/proc(进程信息虚拟文件系统)。文件权限rwx=读4写2执行1→chmod 755 file→所有者rwx同组rx其他人rx。软链接ln -s(快捷方式,跨文件系统)vs硬链接ln(同一文件不同名字,不能跨文件系统)。'},
{id:'linux_shell_cmd',title:'常用Shell命令',desc:'①文件操作：ls -la查看/cp复制/mv移动/rm删除/find查找/grep文本搜索/chmod改权限。②进程管理：ps aux看所有进程/top实时监控/kill -9 PID强杀。③文本处理三剑客：grep(搜索)、sed(流编辑替换)、awk(数据提取格式化)——组合威力无穷。④管道和重定向：cmd > file输出到文件/cmd >> file追加/cmd1 | cmd2管道传递。'},
{id:'linux_vim',title:'Vim编辑器',desc:'vim是服务器上最常遇到的编辑器——不会vim,ssh进去连文件都改不了。模式：普通模式(移动/删除/复制)→插入模式(i/a/o进入)→命令模式(:w保存/:q退出/:wq保存退出)。光标准确移动：h左j下k上l右。dd删行/yy复制行/p粘贴。:set nu显示行号。:s/old/new/g全局替换。一定要学vim——它影响你在服务器上的编辑效率。'}
],code:{bash:'# 查找占用CPU最高的进程\ntop -bn1 | head -20\n# 统计某日志中ERROR出现次数\ngrep -c "ERROR" /var/log/app.log\n# 递归查找所有.py文件\nfind /home -name "*.py" -type f\n# 查看磁盘使用\n df -h'},lineComments:{bash:{1:'top命令显示实时进程信息,-b批处理模式-n1只显示一次',2:'grep -c统计匹配行数',4:'find递归搜索, -name按文件名, -type f只找文件',6:'df -h显示磁盘使用量,-h人类可读格式'}},interviewQuestions:['Linux中硬链接和软链接的区别？','如何查看端口占用？netstat -tlnp','Linux启动过程：BIOS→GRUB→Kernel→init→Runlevel']
},
linux_admin:{title:'Linux系统管理',icon:'⚙',course:'Linux操作系统与应用',courseId:'linux',
desc:'Linux系统管理=让一台服务器稳定/安全/高效地运行——性能调优与Shell脚本自动化。',
summaryCard:'Shell脚本=把多个命令写进.sh文件,bash执行。if/for/while控制流→自动化批量任务。systemd管理服务→systemctl start/stop/restart 服务名。用户管理→useradd添加/userdel删除/passwd改密码。日志管理→/var/log/下记录一切。',
keyPoints:[
{id:'linux_script',title:'Shell脚本编程',desc:'#!/bin/bash开头。变量：NAME="value"、$NAME引用。$1/$2参数,$?上条命令退出码,$#参数个数。条件：if [ "$a" -eq "$b" ]; then ... fi(注意[ ]内空格)。循环：for f in *.txt; do ... done。函数：funcname() { ... }。定时任务：crontab -e添加→分时日月周命令——0 3 * * * /backup.sh(每天凌晨3点备份)。'},
{id:'linux_perf',title:'性能监控与调优',desc:'CPU看load average(1/5/15分钟平均负载,超CPU核数=过载)。内存free看可用量。磁盘iostat看IO等待瓶颈。网络iftop/ss看连接数。strace追踪系统调用——看程序在等什么。lsof查看打开的文件/网络连接。/proc/sys下内核参数可调——sysctl vm.swappiness=10(少用swap)。'},
{id:'linux_docker',title:'Docker入门',desc:'容器=轻量虚拟化——共享宿主OS内核,启动秒级。Dockerfile→build成镜像→run成容器。docker run -d -p 8080:80 nginx→后台启动Nginx,映射端口。docker-compose编排多容器应用(数据库+后端+前端一键启动)。容器化=代码+依赖+配置全打包——"在我机器上能跑"的终极解药。'}
],interviewQuestions:['Shell脚本中$?、$#、$@分别代表什么含义？','硬链接和软链接的区别是什么？inode层面如何理解？','Docker镜像的分层结构原理是什么？为什么说容器比虚拟机更轻量？']
},

// ===== Web应用开发 =====
webdev_front:{title:'前端开发基础',icon:'🎨',course:'Web应用开发',courseId:'webdev',
desc:'HTML+CSS+JS是Web开发的三驾马车——HTML语义化骨架+CSS样式皮肤+JavaScript交互大脑。',
essenceDesc:'Web前端=浏览器里的世界。HTML定义"有什么"(按钮/文字/图片),CSS定义"长什么样"(颜色/大小/位置),JS定义"怎么动"(点击/动画/请求数据)。三者分工明确,缺一不可。',
summaryCard:'前端=把设计师的静态图变成活的网页。HTML是内容结构(骨头),CSS是视觉样式(皮肤/衣服),JS是交互行为(肌肉/神经)。浏览器=前端代码的运行环境,你的代码实际上是在用户的电脑上执行。',
whyLearn:'一句话本质：Web是用户和互联网交互的唯一入口——你写的每一种后端服务最终都是通过Web页面展示给用户的。不懂前端就做不出完整的互联网产品。\n场景例子：微信小程序/淘宝网页版/GitHub——全是前端技术栈。响应式设计让一个网站自动适配手机/平板/电脑三种屏幕。AJAX让页面无需刷新就能加载新数据。前端已从"切图仔"进化到"大前端工程师"。',
keyPoints:[
{id:'webdev_html',title:'HTML5核心',desc:'语义化标签：<header>头部/<nav>导航/<main>主体/<article>文章/<section>分区/<aside>侧栏/<footer>页脚——用正确标签让搜索引擎和屏幕阅读器理解页面结构。表单<form>+<input type="text/email/password/checkbox/radio/file">+<button>。Canvas画布画动画/游戏,Video/Audio多媒体。'},
{id:'webdev_css',title:'CSS3布局与动画',desc:'盒模型=content+padding+border+margin。布局三剑客：Flexbox(一维弹性布局,justify-content/align-items/flex-direction)、Grid(二维网格布局,grid-template-columns/rows)、Position(相对/绝对/固定/粘性)。CSS变量--primary-color: #333→统一管理主题色。关键帧动画@keyframes→在动画节点定义不同样式,实现复杂动画序列。Transition过渡：属性变化有渐变动画效果。'},
{id:'webdev_js',title:'JavaScript核心',desc:'变量：let(可变)/const(不可变)代替var。箭头函数()=>表达式——简洁+this继承外层。数组方法：map(转换)、filter(过滤)、reduce(聚合)、forEach(遍历)——告别for循环。Promise+async/await处理异步——then/catch链式调用vs写同步风格的代码。事件委托=在父元素上监听子元素事件——动态添加的子元素自动有事件响应。'}
],code:{html:'<!DOCTYPE html>\n<html>\n<head><style>.card{background:#fff;border-radius:1rem;padding:1rem;box-shadow:0 2px 8px rgba(0,0,0,.1);transition:transform .3s}.card:hover{transform:translateY(-4px)}</style></head>\n<body>\n<div class="card">\n  <h2>你好,Web开发</h2>\n  <p>这是一个响应式卡片</p>\n</div>\n</body>\n</html>'},lineComments:{html:{3:'card卡片样式：圆角+阴影+hover上移动画'}},interviewQuestions:['CSS盒模型是什么？box-sizing:border-box的作用？','事件冒泡和事件捕获的区别？如何阻止冒泡？']
},
webdev_back:{title:'后端与全栈开发',icon:'🖥',course:'Web应用开发',courseId:'webdev',
desc:'后端=服务器端的"幕后英雄"——处理数据/鉴权/业务逻辑,给前端返回JSON数据。',
summaryCard:'前后端分离：前端(浏览器)通过HTTP请求→后端(服务器)处理返回JSON→前端渲染展示。Node.js(JS写后端,全栈统一语言)/Express框架(路由+中间件)。数据库CRUD操作,MVC架构(Model数据层+View视图层+Controller控制层)。',
keyPoints:[
{id:'webdev_ajax',title:'HTTP与AJAX',desc:'HTTP方法：GET获取/POST创建/PUT更新/DELETE删除。状态码200成功/301重定向/400客户端错/401未授权/403禁止/404资源不存在/500服务器内部错。RESTful API：资源URL用名词→GET /users/123、POST /users、PUT /users/123、DELETE /users/123。跨域CORS=后端设Access-Control-Allow-Origin头才能允许跨域访问。JWT令牌鉴权取代Cookie/Session。'},
{id:'webdev_node',title:'Node.js + Express',desc:'Node.js=让JS在服务器端执行的运行时(基于Chrome V8引擎)事件驱动+非阻塞I/O→高并发处理能力强。Express=Node.js最流行的Web框架——app.get("/api/users", handler)定义路由,app.use(express.json())中间件解析JSON。中间件=请求/响应管道中可以插入的处理函数(鉴权→日志→压缩→路由)。'},
{id:'webdev_full',title:'全栈开发流程',desc:'需求→数据库设计(ER图→建表)→后端API开发(路由+Controller+Model)→前端页面开发(路由+组件+状态管理)→联调测试→部署上线(Vercel/Netlify前端+阿里云/腾讯云后端或VPS自建)。版本控制Git+GitHub协作,git flow分支管理。环境变量.env管理配置(数据库密码/API key不在代码中硬编码)。'}
],interviewQuestions:['RESTful API的设计原则是什么？GET和POST的区别除了语义还有什么？','JWT令牌的组成结构是什么？为什么JWT可以无状态鉴权？','MVC架构中Model、View、Controller各自的职责是什么？']
},

// ===== 人工智能导论 =====
aiintro_overview:{title:'人工智能概述',icon:'🤖',course:'人工智能导论',courseId:'aiintro',
desc:'AI=让机器展现智能行为——从符号推理到深度学习,从下棋到写代码,AI正在重新定义"可能"。',
essenceDesc:'AI的本质=在巨大搜索空间中找最优解。传统AI用逻辑推理和搜索(国际象棋就走这招赢面最大?);机器学习从数据中学模式(这封邮件和之前垃圾邮件相似就判为垃圾);深度学习用多层神经网络自动提取特征。',
summaryCard:'AI三大学派：符号主义(逻辑规则推理,像下棋)、连接主义(神经网络模仿人脑,深度学习)、行为主义(强化学习,环境反馈试错)。现代AI=深度学习+大数据+算力GPU的三位一体。弱AI=专用(AlphaGo只会下围棋),强AI=通用(人类水平的综合智能)——后者是终极目标但尚未实现。',
whyLearn:'一句话本质：AI是计算机科学皇冠上的明珠——它不仅是技术,更是人类试图理解"智能"本身是什么的终极追问。\n场景例子：你刷的抖音推荐=推荐算法AI;你搜Google=搜索引擎排序AI;你手机的人脸解锁=计算机视觉AI;你和ChatGPT聊天=大语言模型AI。AI已经不是未来,是现在的每一秒。',
keyPoints:[
{id:'aiintro_history',title:'AI发展三波浪潮',desc:'第一波(1950s-70s):符号主义黄金期——图灵测试(1950)、达特茅斯会议(1956命名AI)、逻辑理论家程序证明数学定理→AI的童年。第二波(1980s):专家系统热——把专家知识编码成if-then规则,医疗诊断/地质勘探→知识获取是瓶颈(专家说不清自己的推理过程)。第三波(2012至今):深度学习革命——AlexNet在ImageNet碾压传统方法→GPU算力+海量数据+反向传播→图像/语音/NLP全面突破→GPT大语言模型(2022至今)正在改变世界。'},
{id:'aiintro_search',title:'搜索与博弈',desc:'状态空间搜索=AI最基本的推理方式——把问题抽象成"状态→操作→新状态"的图,在其中找解路径。BFS广度优先(找最短路径)、DFS深度优先(省内存)、A*算法(启发式搜索,f(n)=g(n)+h(n),已走代价+预估剩余代价)。博弈搜索minimax：对手回合选最不利于我的(min),我的回合选最有利于我的(max)→Alpha-Beta剪枝大幅缩小搜索树。AlphaGo=MCTS蒙特卡洛树搜索+深度神经网络估值。'},
{id:'aiintro_ethics',title:'AI伦理与社会影响',desc:'算法偏见：训练数据有偏见→AI判断也有偏见(招聘/贷款审批中的性别/种族歧视)。隐私：人脸识别技术被滥用的风险。就业替代：自动驾驶替代司机、AI编程替代初级程序员。可解释性XAI："为什么AI判定这张CT是癌症"——医疗/金融/司法领域必须能解释AI决策(黑箱不可接受)。AI对齐问题(Alignment)：如何确保超级AI的目标与人类价值观一致——可能是21世纪最重要的技术问题。'}
],interviewQuestions:['A*搜索算法中启发函数h(n)必须满足什么条件才能保证找到最优解？','图灵测试的核心思想是什么？它有什么局限性？','什么是AI对齐问题(Alignment Problem)？为什么OpenAI和DeepMind把它列为最重要的研究课题？']
},
aiintro_ml:{title:'机器学习基础',icon:'🧠',course:'人工智能导论',courseId:'aiintro',
desc:'机器学习=从数据中学习规律而非手动编写规则——三种学习范式覆盖了绝大多数AI应用。',
summaryCard:'监督学习=带答案的习题(分类/回归——spam吃标签练/房价预测)。无监督学习=自己找规律(聚类——把相似商品分一组/降维——压缩数据/发现异常值)。强化学习=试错练级(吃豆人/自动驾驶/机器人走路——action+环境reward→学会策略)。',
keyPoints:[
{id:'aiintro_supervised',title:'监督学习',desc:'训练数据=(x特征, y标签)。回归问题(y连续值)：线性回归y=wx+b→找到使误差最小的w和b(最小二乘法/梯度下降)→预测房价/温度/销量。分类问题(y离散类)：逻辑回归→二分类,决策树(if-else树状结构可解释性强),KNN(K近邻投票,看离它最近的K个邻居属于哪类),SVM(找最大间隔超平面分隔两类),神经网络(万能函数逼近器)。过拟合(训练集满分/测试集不及格)↔欠拟合(两者都不及格)——正则化/交叉验证是解药。'},
{id:'aiintro_unsupervised',title:'无监督学习',desc:'K-Means聚类：随机K个中心→分配最近点→更新中心→重复直到收敛→把数据分成K簇(用户分群/图像分割)。PCA主成分分析：找数据方差最大的方向=第一主成分→投影降维→保留95%信息但维度从1000降到50。t-SNE/UMAP可视化高维数据降到2D/3D作图。异常检测：概率密度低的点=异常的/有问题的。'},
{id:'aiintro_deep',title:'神经网络与深度学习',desc:'神经元=加权求和+激活函数→输出。多层神经元(输入层→隐藏层→输出层)组成神经网络。激活函数：Sigmoid(0-1/老)/ReLU(max(0,x)/主流)/Softmax(多分类概率)。反向传播=链式法则算梯度→梯度下降更新权重→这个就是深度学习的核心训练算法。CNN卷积神经网络=图像识别的王者(卷积提取特征→池化降维→全连接分类)。RNN/LSTM=处理序列数据(文本/时间序列/语音)。Transformer=注意力机制→GPT/BERT的基础。'}
],interviewQuestions:['反向传播算法中梯度消失和梯度爆炸的原因是什么？如何解决？','CNN中卷积层、池化层、全连接层分别起什么作用？','Transformer的Self-Attention机制和RNN相比有什么优势？为什么GPT选择了Transformer？']
},

// ===== 大数据应用技术 =====
bigdata_intro:{title:'大数据技术栈',icon:'📊',course:'大数据应用技术',courseId:'bigdata',
desc:'大数据=数据量太大单机装不下/跑不动的场景——需要分布式集群并行处理。',
summaryCard:'大数据4V特征：Volume数据量(PB级)、Velocity速度(实时流)、Variety多样(结构化+非结构化文本/图像/视频)、Value价值(数据是石油,但需要提炼)。',
whyLearn:'一句话本质：互联网每天产生海量数据——淘宝用户行为/微信聊天/抖音视频——处理这些数据的能力就是公司的核心竞争力。\n场景例子：双十一淘宝实时大屏成交额背后=Spark Streaming流处理。抖音推荐算法=每天处理上亿用户行为数据的离线+实时计算。你能处理多大的数据=你能拿到多高的薪资。',
keyPoints:[
{id:'bigdata_hadoop',title:'Hadoop生态',desc:'HDFS(Hadoop分布式文件系统)=将大文件切成128MB的Block分布存到多节点,每个Block有3份冗余(容错——节点坏了数据不丢)。MapReduce编程模型=Map阶段(各节点并行处理)→Shuffle阶段(按Key分组传输)→Reduce阶段(聚合汇总)。YARN=集群资源调度器(CPU/内存分配)。Hive=把SQL转成MapReduce任务——懂SQL就能用大数据。HBase=列式NoSQL数据库——海量数据实时读写。'},
{id:'bigdata_spark',title:'Spark快速计算',desc:'Spark核心优势=内存计算(MapReduce中间结果写磁盘→Spark中间结果存内存)→比MapReduce快10-100倍。RDD弹性分布式数据集=不可变/可分区/可容错。Spark SQL=DataFrame操作(和pandas类似但分布式)。MLlib=分布式机器学习库(分类/回归/聚类/推荐)。Structured Streaming=实时流处理(用同样的DataFrame API处理实时数据和离线数据)。'},
{id:'bigdata_usage',title:'大数据应用场景',desc:'①推荐系统——协同过滤(与你相似的用户也喜欢...)+内容推荐(和你之前喜欢的物品特征相似)。②用户画像——给每个用户打几百个标签(年龄/性别/消费水平/兴趣偏好/活跃时间)。③实时风控——信用卡盗刷检测(短时间内异地大额消费→立即拦截)。④A/B测试——大量用户分流做对照实验,数据驱动产品决策(哪种按钮颜色转化率高)。'}
],interviewQuestions:['MapReduce的Shuffle阶段发生了什么？为什么是性能瓶颈？','Spark比MapReduce快10-100倍的核心原因是什么？','HDFS的NameNode单点故障问题如何解决？HA高可用架构的原理？']
},

// ===== 嵌入式系统开发与应用 =====
embedded_mcu:{title:'嵌入式系统基础',icon:'🔧',course:'嵌入式系统开发与应用',courseId:'embedded',
desc:'嵌入式系统=藏在设备里面的专用计算机——智能手环/汽车ECU/空调遥控器/智能家居全都在运行嵌入式代码。',
summaryCard:'嵌入式=资源受限(内存几十KB/CPU几十MHz)的小型系统。MCU单片机=CPU+内存+外设(GPIO/UART/SPI/I2C/Timer/ADC)全集成在指甲大小的芯片上。与PC的区别：没有图形界面(甚至没OS)、直接操作寄存器控制引脚高低电平、对实时响应要求极高(气囊必须在撞击后几毫秒内弹出)。',
keyPoints:[
{id:'embedded_arch',title:'MCU架构与外设',desc:'主流MCU：51单片机(入门经典)→STM32(ARM Cortex-M,企业主流)→ESP32(便宜+WiFi+蓝牙,IoT神器)。GPIO通用IO口——输出高低电平控制LED/继电器,输入检测按键/传感器。UART串口=两根线(TX/RX)点对点通信,波特率9600/115200。I2C=两根线(SCL/SDA)一根总线挂上百个设备。SPI=四根线高速全双工。PWM脉冲宽度调制=调节LED亮度/电机转速/舵机角度。ADC模数转换=把模拟电压→数字值(温度/光线传感器用)。'},
{id:'embedded_rtos',title:'RTOS实时操作系统',desc:'FreeRTOS=嵌入式最常用的RTOS——轻量(<10KB)开源。任务(task)=独立执行的函数,调度器按优先级和Tick时钟切换任务。信号量(semaphore)=多任务同步共享资源(浴室锁——一次一个人用)。消息队列(queue)=任务间异步通信(发送者不阻塞)。中断ISR=硬件事件发生时立刻执行的最短处理函数→然后通知任务处理数据(中断要短,耗时操作丢给任务)。'},
{id:'embedded_iot',title:'物联网IoT',desc:'ESP32/ESP8266→WiFi+蓝牙+低功耗→IoT首选。MQTT协议=发布/订阅模式,超级轻量(2字节头)→"万物互连"的标准协议(阿里云IoT/华为云IoT/AWS IoT都支持)。端侧→边缘(网关)→云(MQTT Broker)→应用。低功耗设计：睡眠模式→定时唤醒发数据→再睡(RTC唤醒),纽扣电池撑一年。智能家居=传感器(温湿度/门磁/人体红外)+执行器(继电器/电机)+MCU+云端。'}
],interviewQuestions:['I2C和SPI的区别是什么？分别适合什么场景？','FreeRTOS中任务切换的上下文包括哪些内容？为什么中断ISR要尽可能短？','MQTT协议的QoS三个等级(0/1/2)分别代表什么？各有什么适用场景？']
},

// ===== 网络安全技术 =====
netsec_basic:{title:'网络安全基础',icon:'🔒',course:'网络安全技术',courseId:'netsec',
desc:'网络安全=保护信息的机密性/完整性/可用性CIA三性——防窃取/防篡改/防服务中断。',
summaryCard:'网络安全=攻防对抗的博弈——攻击方找漏洞,防御方堵漏洞+监控+应急响应。典型攻击：DDoS(海量僵尸流量打瘫服务器)、SQL注入(伪造SQL偷数据库)、XSS(注入恶意JS偷用户cookie)、钓鱼邮件(伪装正经来源骗密码)、中间人攻击(窃听/篡改通信)。',
keyPoints:[
{id:'netsec_crypto',title:'密码学基础',desc:'对称加密(AES)：加密和解密用同一把钥匙→高效→密钥分发是问题(怎么安全地把钥匙给对方？)。非对称加密(RSA)：公钥加密+私钥解密→公钥可以公开→解决了密钥分发问题但计算慢→实际HTTPS=先用RSA交换AES密钥,后续用AES加密数据(各取所长)。哈希算法(SHA-256)：任意长输入→固定长256位输出→单向不可逆→存储密码用hash不用明文→彩虹表攻击→加盐(salt)。数字签名=私钥加密hash=用私钥给文件"盖章"→用公钥验证=文件没被改过。'},
{id:'netsec_attack',title:'常见攻击与防御',desc:'SQL注入：用户输入username=admin\' OR \'1\'=\'1\',纯拼接SQL变SELECT * FROM users WHERE username=\'admin\' OR \'1\'=\'1\'→返回所有用户→防御：参数化查询/预编译(用占位符?拼接)。XSS跨站脚本：评论区输入<script>偷cookie</script>→别人浏览时执行→防御：输出转义<>为&lt/&gt。CSRF跨站请求伪造：诱使用户点击恶意链接→用已登录的cookie发起转账→防御：SameSite Cookie+CSRF Token。DDoS缓解=CDN分流+流量清洗+IP黑名单+限流。'},
{id:'netsec_firewall',title:'防火墙与入侵检测',desc:'防火墙=网络边界的"门禁"——放行合法数据包,拦截恶意数据包。包过滤(检查IP/端口/protocol)→状态检测(记住连接状态:SYN→SYN-ACK→ACK,DDoS利用半连接攻击)。IDS入侵检测=网络"监控探头"→分析流量模式→发现异常告警。IPS入侵防御=检测+自动拦截。WAF Web应用防火墙=专门防Web层攻击(SQL注入/XSS/爬虫)。Wireshark抓包分析→实战网络问题排查和攻击复盘利器。'}
],interviewQuestions:['SQL注入的原理是什么？如何用参数化查询防范？','对称加密和非对称加密的区别？HTTPS是如何结合两者优势的？','XSS攻击有哪几种类型？如何防范？']
},

// ===== 计算机网络技术（大三下进阶课 不同于大二下的计算机网络）=====
nettech_adv:{title:'高级网络技术',icon:'🌐',course:'计算机网络技术',courseId:'nettech',
desc:'在基础计算机网络之上深入学习网络编程和协议实现——socket编程/TCP拥塞控制/高性能网络。',
summaryCard:'计算机网络技术=从"理解协议"到"实现协议"的进阶。TCP三次握手/四次挥手你会背了,现在你要用socket实现一个能处理1000并发连接的网络服务器。拥塞控制不是背8个字,而是理解慢启动/拥塞避免/快速重传/快速恢复的动态变化。',
keyPoints:[
{id:'nettech_socket',title:'Socket网络编程',desc:'TCP Socket流程：服务器socket()→bind(IP:端口)→listen(等连接)→accept(接受)→recv/send(收发)→close。客户端socket()→connect(连接服务器)→send/recv→close。并发服务器：①多进程fork(每个连接一个子进程,开销大) ②多线程(共享内存,需加锁) ③IO多路复用select/poll/epoll(单线程管理万级连接,Linux高性能服务器标配)——epoll_event驱动,有事件才通知。Nginx/Redis都用epoll实现超高性能。'},
{id:'nettech_tcpdeep',title:'TCP深度解析',desc:'拥塞控制不是"网络堵了就慢点"那么简单——慢启动(cwnd从1指数增长)→达到ssthresh→拥塞避免(cwnd线性增长)→丢包→ssthresh=cwnd/2,cwnd=1→重新慢启动。快重传(收3个重复ACK立即重传不等到超时)→快恢复(cwnd=ssthresh不重新慢启动)。为什么要有这些复杂机制？因为TCP的设计目标是"充分利用带宽但别把网络搞瘫痪"——公平性和效率的完美平衡。'},
{id:'nettech_vlan',title:'VLAN与SDN',desc:'VLAN虚拟局域网=把一个物理交换机分割成多个逻辑独立的广播域→不同VLAN间必须通过路由器才能通信→隔离/安全/灵活。SDN软件定义网络：控制平面(决定怎么转发)+数据平面(执行转发)分离→控制器(大脑)统一指挥所有交换机(手脚)→OpenFlow协议。网络功能虚拟化NFV=用软件(虚拟机/容器)代替专有硬件(防火墙/负载均衡等)→网络设备变成可编程的。'}
],interviewQuestions:['epoll为什么比select/poll更高效？LT和ET触发模式的区别？','TCP拥塞控制的慢启动和拥塞避免分别怎么运作？ssthresh阈值的作用？','VLAN的核心作用是什么？Trunk端口和Access端口的区别？']
},

// ===== 云计算技术及应用 =====
cloud_intro:{title:'云计算基础',icon:'☁',course:'云计算技术及应用',courseId:'cloud',
desc:'云计算=把计算资源(服务器/存储/网络)像水电一样按需使用——不用自己买机器,用多少付多少钱。',
summaryCard:'IaaS(PaaS下面的基础层)=买虚拟机(阿里云ECS/AWS EC2)——你管OS以上,云厂商管硬件。PaaS=买平台(阿里云函数计算/Heroku)——只上传代码不管OS。SaaS=买软件(钉钉/飞书/Gmail)——开浏览器即用。Serverless=连"服务器"概念都没有——写函数上传,自动扩容缩容,没用不花钱。',
keyPoints:[
{id:'cloud_model',title:'云服务模式与部署',desc:'公有云(阿里/腾讯/AWS,多租户共享)→私有云(企业专属,合规需求)→混合云(核心存私有+弹性用公有)。容器化+编排：Docker打包→Kubernetes K8s编排(自动部署/扩容/滚动更新/故障自愈)。微服务架构：大单体拆成几十个小服务→每个服务独立部署独立伸缩→K8s+Istio服务网格管理。DevOps文化=开发+运维融合→CI/CD自动化流水线→一天部署几十次。'},
{id:'cloud_virtual',title:'虚拟化技术',desc:'虚拟化=一台物理机运行多个虚拟机,每个VM有独立的OS。Hypervisor(虚拟机管理器)在硬件和VM之间。容器更轻量：共享宿主OS内核,只隔离进程/文件系统/网络→启动秒级vs VM分钟级。Docker镜像分层：每层只存差异→节省空间+复用层。KVM/QEMU=Linux内核的虚拟化方案→提升宿主机第二层到第一层(Hypervisor),被AWS/阿里云等云厂商广泛采用。'}
],interviewQuestions:['IaaS、PaaS、SaaS的区别是什么？各举一个实际产品例子。','Docker和虚拟机的本质区别是什么？为什么容器启动更快？','Kubernetes的核心组件有哪些？Pod和Container的关系是什么？']
},

// ===== JAVA程序设计 =====
javaprog_oop:{title:'Java面向对象编程',icon:'☕',course:'JAVA程序设计',courseId:'javaprog',
desc:'Java="写一次到处跑"的企业级语言——JVM虚拟机实现跨平台,Spring框架撑起电商/金融/政务的庞大系统。',
summaryCard:'Java和C++的灵魂区别：①没有指针(引用代替)②自动垃圾回收GC告别malloc/free③纯面向对象(一切皆对象,main都得放类里)④JVM虚拟机跨平台(编译成字节码.class→JVM解释执行,Windows/Linux/Mac都能跑)。Java是国内后端开发的绝对主力。',
whyLearn:'一句话本质：Java是后端开发的第一语言——阿里/美团/京东的服务器,十有八九是Java写的。学会了Java你就拿到了大厂后端开发的入场券。\n场景例子：双十一每秒几十万笔订单的处理=Java写的分布式系统+Spring框架+MySQL+Redis+Kafka消息队列。面试造火箭：JVM内存模型/垃圾回收机制/多线程并发/Spring IOC和AOP原理。',
keyPoints:[
{id:'javaprog_jvm',title:'JVM内存模型与GC',desc:'JVM运行时数据区：堆(所有new出来的对象+数组,GC管理)→方法区(类信息/静态变量/常量池)→虚拟机栈(每个线程一个,栈帧=局部变量表+操作数栈)→本地方法栈→程序计数器。垃圾回收GC：引用计数(循环引用死局)→GCRoot可达性分析(从GCRoot出发引不到的对象=死了)。分代回收：新生代(MinorGC频繁,Eden+Survivor,复制算法)→老年代(存活久的对象晋升上去,MajorGC,标记整理/清除)——HotSpot JVM的默认GC是G1。'},
{id:'javaprog_spring',title:'Spring框架核心',desc:'IOC控制反转=对象的创建/依赖注入都交给Spring容器管理→不用new对象了→降低耦合。DI依赖注入=@Autowired自动把需要的对象注入进来。AOP面向切面编程=把横切关注点(日志/事务/权限)从业务代码中抽离→像切三明治一样把"切片代码"插入业务外面→@Transactional一个注解就搞定事务管理。Spring Boot=一键启动(内嵌Tomcat)自动配置→告别繁琐XML→5分钟搭建一个REST API服务。'},
{id:'javaprog_concurrent',title:'Java并发编程',desc:'Thread创建线程→Runnable/Callable任务→ExecutorService线程池(复用线程避免反复创建销毁)。synchronized互斥锁→ReentrantLock可重入锁(比synchronized灵活)。volatile保证可见性(线程改了变量其他线程立刻看到)→不保证原子性(i++依然是三步操作→用AtomicInteger)。ConcurrentHashMap(分段锁高并发)→HashMap多线程死循环→用ConcurrentHashMap。wait/notify→Lock+Condition更安全。线程池参数：corePoolSize核心线程数/maxPoolSize最大/BlockingQueue任务队列/拒绝策略。'}
],interviewQuestions:['JVM内存模型中的堆和栈分别存储什么？垃圾回收GC如何判断对象可回收？','synchronized和ReentrantLock的区别是什么？各自适用什么场景？','Spring的IOC和AOP分别是什么？为什么要用控制反转？']
},

// ===== 移动应用程序开发 =====
mobiledev_basic:{title:'移动开发概览',icon:'📱',course:'移动应用程序开发',courseId:'mobiledev',
desc:'移动开发=为手机/iPad开发应用——原生vs跨平台的选择决定了技术栈和开发效率。',
summaryCard:'原生开发=iOS用Swift/OC(性能最好但需两套代码)→Android用Kotlin/Java。跨平台=一套代码编译到两个平台→Flutter(Dart+Skia自绘引擎)/React Native(JS+React→原生组件)。Flutter现在是跨平台首选(热重载秒看效果/丰富的MaterialDesign组件/Google亲儿子)。微信小程序=微信内置的轻量应用框架——开发快/获客成本低/用完即走。',
keyPoints:[
{id:'mobiledev_native',title:'原生开发',desc:'iOS：Xcode+Swift(Apple的现代编程语言,类型安全+Optional可选类型杜绝空指针)。生命周期=从启动到后台到销毁的完整状态管理。Android：Android Studio+Kotlin(JVM语言,Java的现代化升级但不啰嗦)。Activity=一个屏幕的活动容器, Intent=组件间通信信使。四大组件：Activity(界面)/Service(后台)/BroadcastReceiver(广播接收)/ContentProvider(数据共享)。'},
{id:'mobiledev_flutter',title:'Flutter跨平台开发',desc:'Flutter=Dart语言+自绘引擎(不依赖原生组件)——所有UI都是Flutter自己画的像素→iOS和Android上看起来一模一样。Widget=Flutter里的UI组件,一切皆Widget。StatelessWidget不可变(静态展示)→StatefulWidget可变(用setState触发重绘)。Hot Reload热重载=改代码→秒看效果(不用重新编译)。Material Design 3 + Cupertino(iOS风格)=两种设计语言。状态管理：Provider/Bloc/GetX。'}
],interviewQuestions:['原生开发和跨平台开发的优缺点对比？Flutter为什么选择Dart语言？','React Native和Flutter的渲染机制有什么本质区别？','微信小程序的架构原理是什么？为什么它比H5快但比原生慢？']
},

// ===== 大型数据库应用 =====
largedb_advanced:{title:'高级数据库技术',icon:'🗄',course:'大型数据库应用',courseId:'largedb',
desc:'在关系数据库基础上学习NoSQL/NewSQL/分布式数据库——大数据时代的数据存储多元化方案。',
summaryCard:'NoSQL=Not Only SQL——不是否定SQL,而是SQL不够用的场景用别的。MongoDB文档型(JSON存储,灵活多变——适合快速迭代的项目)。Redis内存KV(超高速缓存——用内存换速度,持久化靠RDB/AOF)。Elasticsearch全文搜索(日志分析/站内搜索——分词索引比你like推慢100倍)。',
keyPoints:[
{id:'largedb_nosql',title:'NoSQL数据库类型',desc:'①键值存储(Redis):超快内存操作,做缓存/排行榜/分布式锁/消息队列——数据结构丰富string/hash/list/set/zset。②文档型(MongoDB):JSON/BSON文档存数据——Schema灵活→适合需求频繁变的产品,嵌套文档减少JOIN。③列族(HBase):按列存储→海量数据实时读写→大数据的"表"。④图数据库(Neo4j):存储节点+边+属性→社交关系链/推荐/欺诈团伙检测。何时用NoSQL?高并发/海量数据/数据结构不确定/需要水平扩展。'},
{id:'largedb_shard',title:'数据库分库分表',desc:'单表千万级开始变慢——垂直拆分(按列分表,用户基本信息+用户扩展信息)→水平拆分(按行分表：用uid哈希%分表数分布到不同库不同表)。MyCat/ShardingSphere中间件做分片代理→应用层看起来还是一个数据库。全局ID生成：雪花算法Snowflake——时间戳+机器ID+序列号→全局唯一自增。跨分片查询困难(join/order by/group by)→数据路由设计要慎重。'}
],interviewQuestions:['Redis为什么这么快？单线程模型如何实现高并发？','MongoDB和MySQL的核心区别是什么？什么场景选MongoDB？','分库分表后跨分片查询怎么处理？全局唯一ID如何生成（雪花算法原理）？']
},

// ===== 新技概述 =====
newtech_overview:{title:'前沿技术纵览',icon:'🚀',course:'新技术专题',courseId:'newtech',
desc:'快速了解CS前沿领域——区块链/量子计算/边缘计算/数字孪生/元宇宙等新技术的核心思想。',
summaryCard:'区块链=去中心化的分布式账本——比特=点对点电子现金。量子计算=用量子比特叠加和纠缠态并行计算——Shor算法秒破RSA。边缘计算=计算靠近数据源(摄像头/工厂)减少云端延迟。Web 3.0=用户拥有自己数据的去中心化互联网。',
keyPoints:[
{id:'newtech_blockchain',title:'区块链与Web3',desc:'区块=打包一批交易+前区块hash→链=每个区块指向前一个→改一个全链都变=不可篡改。共识机制：PoW工作量证明(解难题抢记账权,耗电)→PoS权益证明(质押币抽记账权,节能)→DPoS委托。NFT=区块链上的"数字证书"→图片在别处,链上只存图片hash和URL→"数字房产证"。DeFi去中心化金融=智能合约自动执行借贷/交易→不需要银行。'},
{id:'newtech_quantum',title:'量子计算入门',desc:'经典比特夹是0或1→量子比特是|0⟩和|1⟩的叠加态(同时两个都有!)。量子纠缠=两个纠缠粒子不管相距多远,测一个另一个瞬间确定→"鬼魅般的超距作用"。Grover搜索算法→O(√N)优于经典的O(N)——二次加速。Shor大数分解算法→O(log³N),经典计算机指数量级——量子计算机来了RSA就没了,所以现在在搞后量子密码学。目前量子计算机还在演示阶段,通用大规模商用量子计算机还需10-20年。'}
],interviewQuestions:['区块链的共识机制PoW和PoS的核心区别是什么？各自优缺点？','量子计算中量子比特的叠加态和纠缠态分别是什么意思？','Web3.0和Web2.0的本质区别是什么？为什么说Web3是"用户拥有数据的互联网"？']
},

// ===== 网站设计与管理 =====
webdesign_ux:{title:'网站设计与用户体验',icon:'🎭',course:'网站设计与管理',courseId:'webdesign',
desc:'网站设计≠把东西放页面上——用户体验(UX)让用户用得爽,用户界面(UI)让页面看着美。',
summaryCard:'UX用户体验=用户用你的产品时的所有感觉的总和——好UX让用户"不知不觉完成目标",差UX让用户"想砸手机"。\nNielsen十大可用性原则：系统状态可见/系统与现实匹配/用户控制自由/一致性和标准/错误预防/识别优于回忆/灵活高效/简洁美观/帮助识别诊断和恢复错误/帮助文档。响应式设计=一个网站自动适配手机/平板/电脑。',
keyPoints:[
{id:'webdesign_principles',title:'设计原则',desc:'60-30-10配色法则=60%主色+30%辅色+10%强调色→视觉平衡不乱。Fitts定律=目标越大越近越容易点→把常用按钮做大放好找的位置。Hicks定律=选择越多决策越慢→别堆功能,核心流程控制在3步内。"少即是多"——每个多余的元素都增加用户的认知负荷。视差滚动=不同层不同速度滚动→创造深度感。阅读型内容让文字占60%-75字符宽一行——太宽视线跳跃累。'},
{id:'webdesign_seo',title:'SEO与网站管理',desc:'SEO搜索引擎优化=让Google/Baidu更喜欢你的网站——标题标签(60字符内含关键词)/meta描述(160字吸引点击)/结构化数据(JSON-LD告诉搜索引擎"这是产品/这是文章")/网站速度(GSP Core Web Vitals LCP/FID/CLS)。CDN内容分发=全球节点缓存→用户离最近的节点访问→快。HTTPS为排名加分。定期更新内容→搜索引擎喜欢"活的"网站。监控：Google Analytics看流量/来源/用户行为→Google Search Console看搜索排名/收录情况。'}
],interviewQuestions:['用户体验五要素（战略层、范围层、结构层、框架层、表现层）分别是什么？','Figma中的Auto Layout和CSS Flexbox有什么对应关系？','如何做A/B测试来验证UI改动的效果？']
},

// ===== 网络系统集成与管理 =====
netadmin_intro:{title:'网络系统集成与管理',icon:'🛠',course:'网络系统集成与管理',courseId:'netadmin',
desc:'网络系统集成=把路由器/交换机/防火墙/服务器/存储/布线组合成稳定可靠的企业IT基础设施。',
summaryCard:'网络集成="装机和拉网线"的专业版。局域网设计：VLAN子网划分→核心-汇聚-接入三层架构→冗余链路STP防环路→ACL访问控制列表做权限。网络运维保障的不仅仅是"上网通",更重要的是"安全+稳定+高效"。',
keyPoints:[
{id:'netadmin_design',title:'企业网络设计',desc:'三层架构：核心层(高速转发,冗余)+汇聚层(策略过滤, VLAN间路由)+接入层(用户终端接入/端口安全/MAC绑定)。IP地址规划：按部门/楼层划VLAN→每个VLAN对应一个子网。STP生成树防止交换机环路(因为有冗余链路就会环,BPDU选举根桥→阻塞冗余端口→链路故障时自动启用备用)。链路聚合LACP多个物理链路绑成一个逻辑链路→带宽叠加+冗余。'},
{id:'netadmin_monitor',title:'网络监控与故障排查',desc:'SNMP简单网络管理协议=网管站定时轮询设备的CPU/内存/流量/端口状态→Zabbix/PRTG开源监控系统→异常告警(短信/邮件/钉钉)。故障排查经典步骤：看物理连接(灯亮不亮)→ping通不通→traceroute跳到哪一步断了→抓包分析。水晶头T568B线序：橙白-橙-绿白-蓝-蓝白-绿-棕白-棕——拆网线必学。无线覆盖：AP接入点,信号穿透受墙和距离影响,高密度场景需频段规划和AP间隔设计。'}
],interviewQuestions:['STP生成树协议如何防止网络环路？根桥选举的规则是什么？','SNMP协议如何实现网络设备监控？v2和v3的主要区别是什么？','链路聚合LACP如何提升带宽和冗余？和普通端口绑定有什么区别？']
},

// ===== 毕业设计 =====
capstone_guide:{title:'毕业设计全流程',icon:'🎓',course:'毕业设计（论文）',courseId:'capstone',
desc:'毕业设计=大学四年所学知识的综合运用——选题/开题/设计/实现/论文/答辩,一个完整的项目实战。',
summaryCard:'毕设选好了题=成功一半。选题原则：①兴趣驱动(要有热情才能扛过熬夜)②有可行性(资料是否充足/技术能力能实现)③有创新点(要在别人的基础上有所改进)。本科毕设≠科研创新,可以是:系统开发(做个App/网站/工具)+算法改进(改进已有算法在小数据集上验证)+技术应用(新技术应用到传统场景)。',
keyPoints:[
{id:'capstone_topic',title:'选题与开题',desc:'选题来源：①老师给的题(保底~容易上手)②自己想的题(需要说服导师~做自己想做的东西)。开题报告=选题背景和意义+国内外研究现状(查CNKI/百度学术,知道别人做了啥)→研究内容和技术路线→预期成果→进度安排(Gantt图)。文献综述=不是罗列别人的论文标题,而是归纳分析："关于X问题,前人用A方法解决了Y,但Z缺陷尚未解决"→引出自己的切入点。'},
{id:'capstone_implementation',title:'系统实现与测试',desc:'从0到1搭建项目：需求分析→系统设计(架构图/ER图/流程图)→编码实现→测试(单元测试/功能测试/性能测试)→部署演示。Git管理代码——每次功能完成commit一次→有版本回退保护。每周和导师汇报进度→及时调整方向(别闷头做三个月发现跑偏)。出问题首先百度/Google/StackOverflow→其次问师兄师姐→最后找导师。截图和录Demo视频→论文展示用。'},
{id:'capstone_paper',title:'论文写作',desc:'论文结构：中文摘要300字+关键词3-5个→Abstract→第一章绪论→第二章相关技术介绍→第三章系统分析与设计→第四章系统实现→第五章测试与分析→第六章总结与展望→参考文献→致谢。图表要有图号图题表号表题→引用处说明。公式用公式编辑器居中→编号。参考文献格式：作者.文章名[J].期刊,年,卷(期):页码. 查重：知网/维普/大雅→引用别人的话要改写+标注出处→保持<20%查重率。答辩PPT：背景→问题→方法→结果→演示→总结→15分钟内讲完。'}
],interviewQuestions:['开题报告中"研究现状"应该怎么写？如何找到研究空白和创新点？','答辩时被问到"你的工作和已有研究相比有什么创新点"如何回答？','毕业设计论文查重率要求多少？如何降低查重率？']
},

// ===== 职业规划与就业指导 =====
careerplan_guidance:{title:'职业规划与就业指导',icon:'💼',course:'职业规划与就业指导',courseId:'careerplan',
desc:'职业规划=在大学就确定职业方向然后所有行动围绕它展开——不是大四再开始慌,而是大一就定目标。',
summaryCard:'职业规划三步走：①自我认知(我喜欢什么/擅长什么)→霍兰德职业兴趣测试RIASEC。②行业认知(这个行业前景怎么样/招聘要求是什么)→看招聘APP刷岗位JD→找学长学姐问。③差距分析(我现在缺什么)→列学习计划→毕业前补上。',
whyLearn:'一句话本质：大学四年不是用来"探索"的,是用来"定向积累"的。你大四拿到的offer质量=你大一到大三积累的简历竞争力。\n场景例子：想去大厂后端开发？→大一学好C语言+数据结构→大二刷LeetCode200题+做项目→大三去实习→大四秋招拿offer。没有规划=跟着学校上课→大四发现简历除了课程名什么也没得写。',
keyPoints:[
{id:'careerplan_resume',title:'简历怎么写',desc:'一页A4纸原则——HR看10秒。STAR法则描述项目：Situation情境→Task任务→Action行动→Result量化结果("用React+SpringBoot开发了校园二手交易平台,日活500人,交易额超2万元")。技术栈写精不写多——不要写"熟悉Java/Python/C/JS/Go/... ",这让HR觉得你什么都不精。GitHub链接放最上→代码证明一切。项目经历>获奖>社团——技术岗面试官只关心你能不能干活。'},
{id:'careerplan_interview',title:'面试准备',desc:'技术面三件套:手撕算法+项目深挖+基础知识。LeetCode简单题秒杀→中等题在30分钟内→困难题见思路。反问题库深挖：问简历上每个项目"为什么选这个技术栈?遇到什么困难怎么解决?如果重新做会怎么改进?"。系统设计面：设计一个短网址系统/微信朋友圈/秒杀系统→数据量估算→数据存储设计→接口设计→性能优化。HR面：不要太实在说"我就想攒经验跳槽"→说"我对这个领域有热情,想长期深耕/和公司共同成长"。'},
{id:'careerplan_paths',title:'CS就业方向概览',desc:'①后端开发(Java/Go/C++→需求最大最稳→Spring/微服务/分布式)②前端开发(React/Vue/TS→转全栈有优势)③算法工程师(AI/NLP/CV→需要硕士+论文+数学强)④数据分析/数据工程(Excel/SQL/Python→门槛相对低)⑤运维/DevOps(SRE→Linux+Docker+K8s→"越老越吃香")⑥产品经理(技术转产品有优势→懂技术+懂用户)⑦体制内(国企/银行/公务员→稳定但薪资天花板低)。不要被"35岁危机"恐吓住→持续学习/向上管理/选有技术壁垒的赛道——没人能淘汰持续成长的你。'}
],interviewQuestions:['请用STAR法则介绍一下你做过的最有挑战性的项目。','系统设计面试中"设计一个短网址系统"应该如何展开回答？','技术面试中遇到不会的问题应该如何应对？']
},

// ===== 体育(二)(三)(四) =====
sport2_fitness:{title:'体能综合训练',icon:'💪',course:'体育（二）',courseId:'sport2',
desc:'综合体能训练——力量和耐力结合,全面提升身体素质,为专项运动打基础。',
keyPoints:[
{id:'sport2_strength',title:'力量训练',desc:'核心力量：平板支撑(每次40-60秒×3组)、卷腹(腹肌)、俯卧撑(胸肌+三头肌)。腿部力量：深蹲(注意膝盖不超过脚尖)+弓步蹲。背部：引体向上(正手宽握拉背阔肌)+划船动作。力量训练基本原则：渐进超负荷(每次增加一点重量/次数)→充分休息(肌肉在休息时生长,每周2-3次)→动作标准比重量更重要→受伤代价远超收益。'},
{id:'sport2_endurance',title:'耐力训练',desc:'有氧耐力：3公里/5公里跑→配速稳定(不用很快,能边跑边聊天=心率在燃脂区)→每周3次。间歇训练HIIT：30秒高强冲刺+30秒慢跑→重复8轮→15分钟比慢跑1小时燃脂效果更好(后燃效应)。12分钟跑测试：男生2400m及格/2800m满分,女生2000m及格/2400m满分。跑前热身(动态拉伸)+跑后拉伸(静态拉伸)→避免受伤。'}
],actionCards:[{title:'标准俯卧撑',steps:'双手与肩同宽→身体成平板→慢下至胸离地面一拳→推起→每组15-20个'},{title:'标准深蹲',steps:'双脚与肩宽→挺胸→像坐椅子下蹲→大腿与地面平行→站起→每组15-20个'}],trainingPlan:'每周2次训练(周三/周五)：①10分钟动态拉伸→②徒手力量循环30分钟(俯卧撑/深蹲/卷腹/平板支撑各3组)→③有氧跑30分钟→④10分钟拉伸放松'
},
sport3_ball:{title:'球类运动',icon:'⚽',course:'体育（三）',courseId:'sport3',
desc:'学习至少一项球类运动的规则和基本技术——篮球/排球/足球/乒乓球/羽毛球任选。',
keyPoints:[
{id:'sport3_basketball',title:'篮球',desc:'基本技术：运球(手指控球不用掌心拍+眼睛看场不盯着球)→传球(胸前传球/击地传球/头上传球)→投篮(单手肩上BEEF法~平衡/眼睛/肘/跟随→出手后食指指向篮筐)→三步上篮(右脚起跳右手投篮→左脚踏地起跳)。防守站姿：屈膝重心低、双手张开防突破。团队配合：挡拆(一个队友站住挡住你的防守人让你突破)→无球跑位拉开空间。考试常测：罚球10中5→一分钟上篮8个→运球折返跑用时。'},
{id:'sport3_volleyball',title:'排球',desc:'发球：上手飘球(手掌击球中部不旋转飘忽难接),下手发球(新手易学)。垫球=手臂伸直+手腕下压→球击在手腕上方前臂→"像平板一样反弹出去"。传球=手指接触球→食指和大拇指形成心形→"像弹簧轻轻弹出去"。扣球=助跑→起跳→展腹→挥臂→手腕下压→四步节奏:左-右-左-跳。6人站位:前排3人(2/3/4号位、负责拦网/扣球),后排3人(1/6/5号位、负责接发球/防守)。'}
],actionCards:[{title:'三步上篮',steps:'①右脚第一步踩稳→②左脚第二步踏地起跳→③右膝上提带动身体→右手用手指把球轻轻放篮筐→落地保持平衡'},{title:'正手发球(排球)',steps:'①左手托球与头同高→②右手掌自然张开→③抛球(直上直下不旋转)→④用掌根击球中下部→⑤击球后随挥向目标方向'}],trainingPlan:'第1-4周篮球运球投篮→第5-8周排球垫球发球→第9-14周实战对抗配合→第15-16周测试'
},
sport4_choice:{title:'运动专项与体测',icon:'🏆',course:'体育（四）',courseId:'sport4',
desc:'体育最后一学期——选择一项运动专项深入,同时完成大学生体质健康测试。',
keyPoints:[
{id:'sport4_test',title:'体质健康测试',desc:'大学体测7项：①BMI体重指数(>=18.5且<=23.9满分)②肺活量(男3100女2000及格)③50米跑(男9s女10.2s及格)④坐位体前屈(柔韧性测试/手指推板子)⑤立定跳远(男208cm女151cm及格)⑥引体向上(男10个及格)/仰卧起坐(女26个/分钟及格)⑦1000米跑(男4\'32及格)/800米跑(女4\'34及格)。提前1个月开始练→体测及格才能毕业！最后一次测的机会,之前不过的补测一定要去过。'},
{id:'sport4_habit',title:'养成终身运动习惯',desc:'大学体育的终极目标=让你掌握1-2项能终身坚持的运动。选择原则：①自己真正喜欢的(不是为了考试)(兴趣是第一老师)②方便开展的(跑步随时能跑/游泳需场馆/自行车需装备→门槛不同)③有社交属性的更容易坚持(约朋友一起→互相监督)。每周150分钟中等强度运动=维持健康的最少运动量(WHO建议)。把运动融入生活：骑车通勤/走楼梯/饭后散步→碎片运动日积月累效果堪比专门训练。'}
],actionCards:[{title:'引体向上技巧',steps:'①正手握杠比肩略宽→②收缩肩胛下拉→③用背阔肌发力拉→④下巴过杠→⑤控制下放不摆动→每组尽力做→每天3组'},{title:'坐位体前屈提高',steps:'①坐姿双腿伸直→②深吸气→③呼气时缓慢前屈→④手向前推→⑤保持15-30秒→每天多次→进步最快'}],trainingPlan:'体测冲刺1个月计划：隔天跑1000m/800m→每天拉伸(坐位体前屈)→引体/仰卧隔天练→50米爆发力周一三五练冲刺跑→BMI超标的控制饮食'
},

// ===== 大学英语II新增 =====
english2_grammar:{title:'英语语法进阶',icon:'📖',course:'大学英语II',courseId:'english2',
desc:'系统梳理英语语法体系——从句与时态的灵活运用是读写水平的提升关键。',
keyPoints:[
{id:'english2_tense',title:'时态体系',desc:'16种时态的框架：时间(现在/过去/将来/过去将来)× 状态(一般/进行/完成/完成进行)=4×4矩阵。重点掌握：一般现在(do/does)、一般过去(did)、现在完成(have done→过去动作和现在有关系)、过去完成(had done→"过去的过去")、现在进行(am doing)。其他时态能识别即可。时间轴画图法理解——把各个时态按照时间先后画在一条线上,每个时态对应线上一个区间/一个点。'},
{id:'english2_clause',title:'三大从句',desc:'①定语从句=修饰名词→用who/that/which/whose/where/when→限定性(必不可少的信息,不加逗号)vs非限定性(附加信息,加逗号)——"My sister who lives in Beijing"(限定,我可能有好几个姐姐(住北京的哪个))vs"My sister, who lives in Beijing,"(非限定,我只有一个姐姐)。②名词性从句=把句子当名词用→that引导/server、wh-从句做主语/宾语/表语。③状语从句=描述动作发生的时间/地点/原因/条件/让步/结果→时间状语丛用的是"一般现在时表将来"(when he comes而非when he will come)。'}
],grammarPoints:[{title:'主语从句',rule:'That the earth is round is true → 从句在主语位置'},{title:'定语从句',rule:'先行词+who(人)/which(物)/that(任意)+谓语'},{title:'条件状语从句',rule:'If/unless + 一般现在时, 主句将来时 → 主将从现'}]
},

// ===== 大学英语III =====
english3_academic:{title:'学术英语',icon:'📝',course:'大学英语III',courseId:'english3',
desc:'学术英语=从"日常英语"到"专业英语"的转变——读论文/写摘要/做presentation/六级备考。',
keyPoints:[
{id:'english3_paper',title:'英文论文读写',desc:'论文结构：Abstract(摘要→研究背景/方法/结果/结论150-300词)→Introduction(引言→为什么研究/前人做了什么/本文做什么)→Method(方法→实验/算法描述需可复现)→Results(结果→客观数据用图表+文字描述)→Discussion(讨论→结果意味着什么/局限/未来方向)→Conclusion(结论→本文核心贡献总结)。阅读技巧：先看Abstract和Conclusion→把控全局→再翻Method看是否需要细节。写作：用简单句→被动语态→主语+谓语+宾语→避免过于复杂嵌套→先写对再写好。'},
{id:'english3_cet6',title:'六级备考策略',desc:'听力(35%)：改革后取消短对话→长对话+短文+讲座——重点练听前看题画出关键词→边听边记→注意转折词but/however。阅读(35%)：仔细阅读(先看题找定位词→回原文定位→同义替换是答案)→匹配题(先看10个句子把握内容→浏览段落)15选10(先标词性快速排除)。翻译(15%)：长句拆成短句→不会的词找近义词→句型多变提高分数。写作(15%)：背万能模板→第一段现象描述→第二段原因分析→第三段措施建议→多用高级词汇/倒装/强调/非谓语→控制时间30分钟。'}
],grammarPoints:[{title:'论文常用句式',rule:'It is argued that... 有人认为... / This paper aims to... 本文旨在... / The results indicate that... 结果表明...'},{title:'被动语态',rule:'be + 过去分词——学术写作中强调动作承受者而非执行者: The experiment was conducted (rather than "We conducted the experiment")'}]
},

// ===== 大学英语IV =====
english4_professional:{title:'职场英语与跨文化交际',icon:'🌍',course:'大学英语IV',courseId:'english4',
desc:'英语最终要落地到职场——英文简历/英文面试/商务邮件/国际交流,打通从"学英语"到"用英语"的最后一公里。',
keyPoints:[
{id:'english4_resume',title:'英文简历',desc:'CV=学术型(论文/项目详细描述/多页) vs Resume=求职型(一页精简)。结构：Contact Info→Summary(1-2句)→Education(学校/学位/专业/GPA如>3.5)→Experience(STAR法)→Skills→Projects→Languages。动词开头(Action Verbs)描述经历：Designed/Developed/Optimized/Implemented/Led——不要用I。量化：Increased efficiency by 30% →不是"I made things faster"。不要放照片/年龄/性别(文化差异)→不要贴表格→用标准简历模板(简约黑白)。'},
{id:'english4_interview',title:'英文面试',desc:'英文面试自信流畅比完美口音更重要。开场：Thank you for giving me this opportunity. My name is... 自我介绍：学历+专业技能+项目经历+为什么适合这个岗位→控制在2分钟。常见问题：Tell me about yourself/Why do you want this job/What are your strengths&weaknesses/Where do you see yourself in 5 years/Describe a challenge you faced and how you overcame it。不会的英语表达=换简单说法+不要卡壳沉默。结尾反问对方：Could you tell me about the team culture?/What does success look like in this role?'},
{id:'english4_email',title:'商务邮件',desc:'标题简明扼要→空一行→Dear Mr./Ms. LastName→空一行→正文简洁明了(Purpose第一句就说是什么事→Body分段说明→Call to Action结尾表明期望)→空一行→Best regards/Kind regards→你的全名。不要用语过简(Hi→Dear, Thx→Thank you, C u→See you)→商务邮件是正式的书面沟通。CC抄送(FYI信息)→BCC密送(保护收件人隐私)。附件→发邮前double check 别忘记加。Reply All谨慎→"本来只想回复一个人,结果全公司看到了"。'}
],sceneCards:[{title:'英文面试开场',content:'"Thank you for having me. I\'m excited about this opportunity to discuss how my skills align with your needs."'},{title:'商务邮件请求',content:'"Dear Mr. Li, I hope this email finds you well. I am writing to request..."'}],
grammarPoints:[{title:'邮件开头',rule:'Dear [Title] [LastName], 除非对方明确说可用first name,否则保持正式'},{title:'虚拟语气礼貌',rule:'Would you mind... / I was wondering if... / Could you possibly... 比Can you... 更礼貌'}]
},

// ===== 体育(一) 增强 =====
sport1_advanced:{title:'运动健康与营养',icon:'🥗',course:'体育（一）',courseId:'sport1',
desc:'科学运动+营养搭配+损伤预防——体育不只是体能训练,更要学会科学管理身体。',
keyPoints:[
{id:'sport1_nutrition',title:'运动营养学',desc:'三大产能营养素：碳水(主食/训练前吃供能→4kcal/g)、蛋白质(鸡蛋/肉/鱼→修复肌肉→4kcal/g)、脂肪(坚果/鱼油→维持激素→9kcal/g)。运动前2小时吃碳水为主+少量蛋白质(麦片+牛奶)。运动后半小时内补蛋白质+碳水(运动后营养"窗口期"→吸收效率最高)→喝蛋白质+香蕉。补水：运动前500ml+运动中每20分钟150-200ml+运动后体重每降1kg补1.5L。'},
{id:'sport1_injury',title:'运动损伤预防',desc:'最常见运动损伤：踝关节扭伤(90%外翻扭伤→RICE原则:Rest休息+Ice冰敷15-20min+Compression加压包扎+Elevation抬高)。肌肉拉伤：突然发力/热身不足→急性期冰敷+静养→2周后再慢慢恢复训练。膝关节痛(跑步膝)原因：跑姿不对+鞋子不合适+训练量增加太快。预防原则：热身10分钟(动态拉伸+轻度有氧)→力量训练保护关节(肌肉是骨骼的盔甲)→不过量(每周增幅<10%)→装备合适(跑鞋每800km更换)。'}
],actionCards:[{title:'RICE急救法',steps:'①Rest休息马上停下→②Ice用冰毛巾冰敷15-20分钟→③Compression用弹性绷带加压包扎→④Elevation抬高于心脏水平→48小时内不要热敷/按摩/涂药酒以加重肿胀'}],trainingPlan:'每周基本功训练：①周一热身慢跑+动态拉伸+50米跑训练→②周三角落训练(引体/俯卧撑/深蹲)+800m耐力跑→③周五柔韧性(瑜伽/拉伸)+核心力量(平板/卷腹)'
},

// ===== 思想道德与法治 增强 =====
moral_law:{title:'法律基础知识',icon:'⚖',course:'思想道德与法治',courseId:'moral',
desc:'大学生应该掌握的实用法律知识——从宪法到民法典,从合同法到知识产权,法律保护你的权利。',
keyPoints:[
{id:'moral_constitution',title:'宪法',desc:'宪法是根本大法→一切法律都以宪法为准绳。公民基本权利：平等权/政治权利与自由/人身自由/社会经济文化权/监督权5大项→人身自由是最基本的权利(任何人不受非法逮捕和非法拘留,非经法定程序不受人身自由限制)。人民主权=国家一切权力属于人民。法治国家的核心=法律面前人人平等→没有人能凌驾于法律之上。'},
{id:'moral_civil',title:'民法典',desc:'新中国第一部以法典命名的法律=社会生活的"百科全书"→7编1260条。合同编=电子合同/借款合同/租赁合同受保护——签合同先看条款(尤其是小字→格式条款提供方需对不利条款特别说明)。物权编=所有权/使用权/担保物权→房贷怎么操作。人格权编=隐私权/名誉权/肖像权——未经允许发布他人照片(尤其是盈利)侵权。侵权责任编=高空抛物(找不到是谁扔的全楼补偿→物业安保不到位也担责)+饲养动物伤人(饲养人无过错先担责)。'}
],keyConcepts:[{title:'基本权利',desc:'平等权、人身自由权、受教育权、言论自由、隐私权'},{title:'民法典核心',desc:'合同编=保护交易、人格权编=保护尊严、侵权责任编=保护权益'}],memoryCards:[{q:'中国宪法日',a:'12月4日'},{q:'民法典施行日',a:'2021年1月1日'},{q:'法定最低刑事责任年龄',a:'12周岁(特别恶劣致人死亡)'}]
},

// ===== 中国近现代史纲要 增强 =====
chinahistory_enhanced:{title:'改革开放与新时代',icon:'🚀',course:'中国近现代史纲要',courseId:'chinahistory',
desc:'改革开放(1978至今)——中国从站起来到富起来到强起来,人类历史上最壮观的经济增长奇迹。',
keyPoints:[
{id:'chinahistory_reform',title:'改革开放的伟大转折',desc:'1978年十一届三中全会：工作重心从"以阶级斗争为纲"转变为"以经济建设为中心"。农村改革：家庭联产承包责任制(安徽小岗村18户农民冒死签"包干到户"秘密协议)→农民丰收→全国推广。城市改革：国企放权让利→建立现代企业制度→民营经济从"补充"到"重要组成部分"。经济增长史：GDP从1978年约1500亿美元全球第11→2023年约17.7万亿美元跃至全球第2→人均GDP从156美元到1.25万美元——40年增长80倍！人类历史上规模最大持续时间最长的脱贫奇迹：中国过去40年让8.5亿人脱贫(占全球减贫的70%以上)。'},
{id:'chinahistory_belt',title:'一带一路与人类命运共同体',desc:'一带一路倡议(2013年提出)：丝绸之路经济带+21世纪海上丝绸之路→"五通":政策沟通/设施联通/贸易畅通/资金融通/民心相通→连接欧亚非60多国。人类命运共同体=在一个相互依存的世界里没有一个国家能独善其身——全球挑战(气候变化/传染病/恐怖主义/网络安全)没有国界、任何一个国家都无法独力解决——合作才能共赢。构建新型国际关系：相互尊重→公平正义→合作共赢→不是"你输我赢"而是"大家共赢"。'}
],timeline:[{year:1978,event:'十一届三中全会：改革开放开启'},{year:1992,event:'邓小平南巡：建立社会主义市场经济体制'},{year:2001,event:'中国加入WTO：接轨世界经济'},{year:2013,event:'一带一路倡议提出'},{year:2020,event:'全面打赢脱贫攻坚战'},{year:2022,event:'党的二十大：中国式现代化'},{year:2023,event:'国内生产总值超过126万亿人民币'}],keyConcepts:[{title:'四项基本原则',desc:'坚持社会主义道路、人民民主专政、中国共产党领导、马列主义毛泽东思想——立国之本'},{title:'四个自信',desc:'道路自信/理论自信/制度自信/文化自信'},{title:'中国梦',desc:'国家富强/民族振兴/人民幸福——2012年提出 核心=中华民族伟大复兴'},{title:'中国式现代化',desc:'人口规模巨大/全体人民共同富裕/物质文明和精神文明协调/人与自然和谐共生/走和平发展道路的现代化'}],
memoryCards:[{q:'十一届三中全会时间',a:'1978年12月(改革开放起点)'},{q:'中国GDP全球排名',a:'第2(仅次于美国,按2023年数据)'},{q:'中国梦核心内涵',a:'国家富强 民族振兴 人民幸福'},{q:'社会主义核心价值观',a:'富强民主文明和谐 自由平等公正法治 爱国敬业诚信友善'}]
},

// ===== 马克思主义基本原理 增强 =====
marxism_economics:{title:'马克思主义政治经济学',icon:'💰',course:'马克思主义基本原理',courseId:'marxism',
desc:'马克思主义政治经济学=揭示资本主义经济的运行规律——剩余价值理论是马克思最伟大的经济学发现。',
keyPoints:[
{id:'marxism_labortheory',title:'劳动价值论',desc:'商品二因素：使用价值(物的有用性,像面包能吃这个自然属性)+交换价值(一种使用价值换另一种使用价值的比例,本质是社会关系)。劳动二重性：具体劳动(创造使用价值~面包师烤面包具体技能)+抽象劳动(人类无差别体力/脑力耗费=创造价值~所有劳动都消耗人的精力)。价值量=社会必要劳动时间(在现有社会正常生产条件下,用社会平均劳动熟练度生产一个商品需要的平均时间而不是个别劳动时间)。劳动二重性原理 = 理解政治经济学的枢纽,为剩余价值理论奠定了科学基础。'},
{id:'marxism_surplus',title:'剩余价值理论',desc:'剩余价值经济学=资本的本质——资本家用货币(M-C-M\'=100元买棉花→工人纺成纱→纱卖120元→多的是"剩余价值")。劳动力成为商品是资本主义特有的——工人出卖的不是劳动而是"劳动力"这种特殊商品→劳动力使用价值=能创造价值→劳动力价值(养家糊口的花费)+超出部分=剩余价值被资本家无偿占有→这就是剥削的经济根源。绝对剩余价值(延长工作日,11小时→12小时的价值压榨)vs相对剩余价值(提高劳动生产率,电锯代替手锯→必要劳动时间缩短→剩余劳动时间相对延长)。不变的资本(不变资本c~机器/原材料→价值转移到产品中,资本家付出后不增殖)+可变的资本(可变资本v~劳动者工资→劳动者创造新价值 → 劳动力工资之外的劳动产生的剩余价值m被资本家占有)→剩余价值率m\'=m/v,剥削程度的量化指标。'}
],
keyConcepts:[{title:'剩余价值',desc:'雇佣工人剩余劳动创造的被资本家无偿占有的价值(这就是资本主义剥削的秘密所在)'},{title:'资本有机构成',desc:'不变资本c:可变资本v之比→技术越进步C/V越高→利润率越低→资本主义矛盾加深'}],
memoryCards:[{q:'剩余价值率m\'',a:'m\'=m/v=剩余价值÷可变资本(准确反映了剥削程度)'},{q:'不变资本vs可变资本',a:'不变C=机器原材料不增殖只是转移价值 | 可变V=劳动力工资 能创造超工资的新价值'}]
},

// ===== 毛泽东思想和中国特色社会主义理论体系概论 增强 =====
mao_thought_newera:{title:'新时代中国特色社会义思想',icon:'⭐',course:'毛泽东思想和中国特色社会主义理论体系概论',courseId:'maozedong',
desc:'习近平新时代中国特色社会主义思想——当代中国马克思主义/21世纪马克思主义,回答"新时代坚持和发展什么样的中国特色社会主义"这个时代课题。',
keyPoints:[
{id:'mao_newera_core',title:'核心内容',desc:'①"八个明确"是核心要义——明确总任务(实现中华民族伟大复兴);明确新时代主要矛盾(人民日益增长的美好生活需要vs不平衡不充分的发展);明确总体布局(五位一体)和战略布局(四个全面);明确全面深化改革总目标(完善发展中国特色社会主义制度/推进国家治理现代化);明确全面推进依法治国总目标(建设中国特色社会主义法治体系/社会主义法治国家);明确党在新时代的强军目标;明确大国外交推动构建新型国际关系和人类命运共同体;明确中国特色社会主义最本质的特征和最大优势是中国共产党领导。②"十四个坚持"是基本方略——坚持党对一切工作的领导/以人民为中心/全面深化改革/新发展理念→是8个明确在实践中的具体措施。核心领袖=领导核心习近平+思想核心习近平新时代中国特色社会主义思想=全党全国人民为实现中华民族伟大复兴而奋斗的行动指南。"两个确立"=确立习近平同志党中央/全党的核心地位+确立习近平新时代中国特色社会主义思想的指导地位。"两个维护"=坚决维护习近平总书记党中央/全党核心地位+坚决维护党中央权威和集中统一领导。'},
{id:'mao_newera_dev',title:'新发展理念与高质量发展',desc:'新发展理念(5个词):创新(第一动力→科技自立自强——把核心技术握在自己手里,卡脖子清单变攻坚清单)→协调(解决发展不平衡/城乡区域不协调)→绿色(绿水青山=金山银山→碳中和/碳达峰→人与自然和谐共生)→开放(更高水平开放→一带一路/自贸试验区→"国内国际双循环")→共享(共同富裕→不是均贫富而是分好蛋糕：教育就业收入社保医疗养老住房全方位保障)。高质量发展=从"有没有"到"好不好"的转型——不是追求GDP增长率而是质量/效率/动力三大变革——产业结构向中高端攀升+创新驱动替代要素驱动。"双循环"新发展格局=国内大循环为主体(扩大内需+自主可控产业链)+国内国际双循环相互促进(开放不脱钩,全球价值链的相互依赖)。'}
],keyConcepts:[{title:'新时代主要矛盾',desc:'人民日益增长的美好生活需要 与 不平衡不充分的发展之间的矛盾(和之前温饱阶段的物质文化vs生产落后的矛盾不同)'},{title:'五位一体',desc:'经济建设+政治建设+文化建设+社会建设+生态文明建设(全面布局)'},{title:'四个全面',desc:'全面建设社会主义现代化国家 全面深化改革 全面依法治国 全面从严治党'},{title:'四个意识',desc:'政治意识 大局意识 核心意识 看齐意识'},{title:'四个自信',desc:'道路自信 理论自信 制度自信 文化自信'},{title:'两个维护',desc:'坚决维护习近平总书记党中央全党核心地位 坚决维护党中央权威和集中统一领导'}],
memoryCards:[{q:'八个明确"的核心',a:'总任务=中华民族伟大复兴+主要矛盾+总体布局五位一体+战略布局四个全面+法治体系+强军+外交+党的领导'},{q:'五个新发展理念"',a:'创新(第一动力)协调(补短板)绿色(环境友好)开放(合作)共享(共同富裕)'},{q:'两个确立"',a:'确立习近平中央全党核心+确立习近平新时代中国特色思想指导地位'}]
},

// ===== 程序设计基础(C语言) 六大章节深入学习 =====
// 章节1：数据类型与表达式
clang_datatypes:{title:'数据类型与表达式',icon:'📊',course:'程序设计基础（C语言）',courseId:'clang',
desc:'C语言的数据类型是程序存储和操作数据的基石——整型、浮点、字符三大基本类型加上常量和变量的定义方式,决定了程序如何"记住"和"计算"信息。运算符和表达式则是数据加工的"配方"——每种运算符有明确的优先级和结合性,弄错顺序结果全乱。类型转换让你在不同类型间"翻译",但翻译有隐式和强制之分,一不小心就会信息丢失。',
essenceDesc:'数据有大小——就像你不能把大象塞进冰箱,int存不下的小数用float/双精度用double；运算符有尊卑——就像乘除优先级高于加减,不确定就用括号箍起来。',
summaryCard:'数据类型=箱子大小(整数箱/小数箱/字符箱)→运算符=加工工序(加减乘除比较位移)→表达式=工序配方→类型转换=换箱子装(可能溢出来)。这章就像在学"编程世界的算术法则"——算错了编译器报错,算对了程序就活。',
whyLearn:'一句话本质：这是C语言的"词汇表"——你写任何程序第一步都是声明变量,定义数据长什么样。如果连int和float都分不清,你就没法告诉计算机"我想要什么"。\n场景例子：写一个计算器程序,你要存用户输入的数字——存款用哪个类型？利率用哪个？如果把利率弄成int,3.5%直接被截成3%,错得离谱！面试官随便问个"类型转换的坑",你能答出隐式提升规则,直接赢在起跑线。',
keyPoints:[
{id:'clang_dt_basic',title:'基本数据类型',desc:'整型家族：int(2/4字节)、short(2字节)、long(4/8字节)、long long(8字节)。无符号unsigned使范围翻倍(没有负数位)。浮点家族：float(4字节,6-7位有效)、double(8字节,15-16位有效)。字符型：char(1字节,存ASCII码)。用sizeof()看内存大小——sizeof(int)在不同平台可能不同。',
code:{c:'#include <stdio.h>\nint main() {\n    int a = 42;\n    float b = 3.14f;\n    double c = 3.141592653589793;\n    char d = \'A\';\n    printf("int=%lu float=%lu double=%lu char=%lu\\n", sizeof(a),sizeof(b),sizeof(c),sizeof(d));\n    printf("int值=%d float值=%.2f double值=%.10f char值=%c\\n", a,b,c,d);\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件——printf就在里面',2:'main是C程序入口——程序从这里开始执行',3:'声明一个int变量a,在内存中占4字节(大部分平台)',4:'float末尾加f表示单精度浮点数——不加f默认是double类型让你误以为在存float',5:'double是双精度——比float多一倍内存但精确得多,科学计算首选',6:'char存单个字符,单引号括起来——实际上是存ASCII码65这个数字',7:'sizeof是关键字不是函数——在编译时就替换成字节数,所以用%lu(long unsigned)打印',8:'%.2f表示保留2位小数打印float,%.10f同理——printf的格式控制超级灵活'}},
animationType:'type-visualizer'},
{id:'clang_dt_constvar',title:'常量与变量',desc:'变量=值可以改变的存储空间(有点像便签纸可以擦了重写)。常量用const修饰后值不可改变(防手滑修改),编译期检查。注意const和#define的区别：const有类型检查有作用域,#define是纯文本无脑替换(不受作用域限制)。',
code:{c:'#include <stdio.h>\n#define PI 3.14159\nconst int MAX = 100;\nint main() {\n    int x = 10;\n    x = 20;\n    printf("x=%d PI=%.5f MAX=%d\\n", x, PI, MAX);\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件',2:'#define PI 3.14159——预处理器在编译前把代码中所有PI替换成3.14159,纯文本操作无类型检查无分号！',3:'const声明常量MAX=100——有int类型检查,在函数外是全局常量,编译器会保护它',5:'声明变量x并初始化——栈上分一块空间存10',6:'把x的值改成20——变量嘛,可以改',7:'打印三个值——注意#define的PI没有分号,用完也不会多出事'}},
animationType:'const-vs-define'},
{id:'clang_dt_operator',title:'运算符与表达式',desc:'算术(+ - * / %)、关系(== != > < >= <=)、逻辑(&& || !)、位操作(& | ^ ~ << >>)、赋值(= += -= *= /=)。优先级别：算术>关系>逻辑>赋值。有疑问就加括号——多打两个字符不会扣你绩效。',
code:{c:'#include <stdio.h>\nint main() {\n    int a=10,b=3,c;\n    c = a + b * 2;\n    printf("10+3*2=%d 加括号后(10+3)*2=%d\\n", c, (a+b)*2);\n    printf("逻辑: 1&&0=%d 1||0=%d !1=%d\\n", 1&&0, 1||0, !1);\n    printf("位运算: 5&3=%d 5|3=%d 5<<1=%d\\n", 5&3, 5|3, 5<<1);\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件',3:'声明a=10,b=3,c——一口气声明三个int',4:'c=10+3*2=16因为*优先级高于+——先算3*2再加10',5:'(10+3)*2=26——括号强行改变优先级,先加后乘',6:'1&&0=0(假) 1||0=1(真) !1=0(取反)——逻辑运算只看真假',7:'5(101)&3(011)=1(001)——按位与;5|3=7(111)——按位或;5<<1=10(1010)——左移1位=乘以2'}},
animationType:'operator-precedence-tree'},
{id:'clang_dt_typeconv',title:'类型转换',desc:'隐式转换(自动)：小类型→大类型(char→int→long→float→double)自动提升,不会丢精度。强制转换(手动)：(目标类型)表达式 //比如(int)3.14得到3,小数部分被无情截断。注意有符号vs无符号混合运算→可能有surprises！',
code:{c:'#include <stdio.h>\nint main() {\n    int x = 10;\n    double y = 3.14;\n    double z = x + y;\n    printf("隐式转换: int+double=double -> %.2f\\n", z);\n    printf("强制转换: (int)3.99 = %d\\n", (int)3.99);\n    char ch = 65;\n    printf("char存数字: ch=%c(ASCII%d)\\n", ch, ch);\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件',3:'x是int=10',4:'y是double=3.14',5:'x+y中x自动从int提成double再相加——平台偷偷帮你做了提升,这叫隐式转换',6:'打印结果——确实是13.14,精度没丢',7:'(int)3.99直接截掉小数部分得3,不是四舍五入——C的强制转换就是这么粗暴',9:'char ch=65——存的是数字65但打印时%c解释成字符A(ASCII码65就是大写A)'}},
animationType:'type-cast-visual'}
],interviewQuestions:['int和float在内存中是如何存储的？float为何不能精确表示0.1？','C语言的隐式类型转换规则是什么？什么时候会丢失精度？','sizeof(int)在不同平台上可能不同,写可移植代码时要注意什么？'],
relatedCourses:['计算机组成原理','数据结构','操作系统']
},

// 章节2：顺序、选择与循环结构
clang_controlflow:{title:'顺序、选择与循环结构',icon:'🔀',course:'程序设计基础（C语言）',courseId:'clang',
desc:'程序的三种基本结构——顺序(从上到下一条条执行)、选择(if/else和switch分支——"如果...就...否则...")、循环(while/for/do-while——"重复做直到条件不满足")。这三者组合出所有程序逻辑,就像三原色可以调配出所有颜色。掌握break(跳出循环)和continue(跳过本次)的区别是关键分水岭。',
essenceDesc:'顺序=直行马路,从头开到尾；选择=岔路口,根据"红绿灯真假"决定走哪条路；循环=环形跑道,只要"裁判没喊停"就继续转圈。break=直接从圈里跑出来,continue=当前这圈不跑了但继续跑下一圈。',
summaryCard:'三种结构=编程的三个乐高积木块——任何复杂程序都是这三种块的排列组合。顺序是默认,选择靠if/switch做判断,循环靠while/for做重复,break/continue是循环里的急刹车和油门。',
whyLearn:'一句话本质：这章教你的不是语法规格,而是"如何指挥计算机做决策和重复劳动"——这是你从数学题算写出智能程序的转折点。\n场景例子：写一个登录系统——if(密码正确)→进主页else→提示错误,while(密码错误次数<3)→允许重试,超过3次锁定账户。面试必考题："break和continue有什么区别？"让你在纸上判断循环输出结果,错了就出局。',
keyPoints:[
{id:'clang_cf_ifelse',title:'if/else选择结构',desc:'if(条件){区块A}else{区块B}——条件为真执行A否则执行B。嵌套if=else和最近的if配对(坑！用大括号消除歧义)。if-else链：从第一个条件开始判断直到找到匹配。三元运算符——condition?val1:val2；=if/else的简洁版,但嵌套三层以上可读性爆炸。',
code:{c:'#include <stdio.h>\nint main() {\n    int score = 85;\n    if (score >= 90)\n        printf("优秀\\n");\n    else if (score >= 80)\n        printf("良好\\n");\n    else if (score >= 60)\n        printf("及格\\n");\n    else\n        printf("不及格\\n");\n    int max = (score > 60) ? score : 60;\n    printf("取大的值=%d\\n", max);\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件',3:'成绩变量score=85',4:'第一个条件:分≥90吗?85不满足,跳过',5:'注意不加花括号只有紧跟if的那一行归它管',6:'else if=第二个条件:分≥80?满足!',7:'打印"良好"后跳过剩余的else if和else',10:'三元运算符:条件?真值:假值——如果score>60取scroe否则取60',11:'打印结果'}},
animationType:'branch-flowchart'},
{id:'clang_cf_switch',title:'switch-case多分支',desc:'switch(表达式){case 值1:...break；case 值2:...break；default:...}——当分支很多且基于同一变量时比if-else链更清晰。没有break会发生"穿透"：执行完当前case继续执行下一个case直到遇到break或结束——这是面试高频陷阱题！',
code:{c:'#include <stdio.h>\nint main() {\n    int day = 3;\n    switch(day) {\n        case 1: printf("周一\\n"); break;\n        case 2: printf("周二\\n"); break;\n        case 3: printf("周三\\n"); break;\n        default: printf("未知\\n");\n    }\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件',3:'day=3表示周三',4:'switch(day)根据day的值跳转匹配的case',5:'day等于1吗?不等于,跳过',6:'day等于2吗?不等于,跳过',7:'day等于3!匹配到——打印"周三"然后break跳出switch结构——如果没有break会继续执行default哦！',9:'default是"兜底"分支——所有case都不匹配时执行,相当于else'}},
animationType:'switch-flowchart'},
{id:'clang_cf_loop',title:'三种循环结构',desc:'while(条件){循环体}——先检查再执行(可能一次都不做)。do{循环体}while(条件)；——先做一遍再检查(至少做一次)。for(初始化;条件;步进){循环体}——三合一紧凑型,最常用,适合明确次数的循环。for的括号里三个表达式都可以省略但分号不能少——for(；；)就是死循环。',
code:{c:'#include <stdio.h>\nint main() {\n    int i = 0;\n    while (i < 3) {\n        printf("while:%d\\n", i);\n        i++;\n    }\n    int j = 0;\n    do {\n        printf("do-while:%d\\n", j);\n        j++;\n    } while (j < 0);\n    for (int k = 0; k < 3; k++)\n        printf("for:%d\\n", k);\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件',3:'i初始化为0',4:'检查条件:i<3?0<3满足进入循环',5:'打印当前i的值',6:'i++让i增1后再次检查——0→1→2→3(不满足)退出',8:'j初始化为0',9:'do-while循环:先执行再检查',10:'打印0并j++——即使条件j<0为假也至少执行了一次！',13:'for循环:初始k=0,只要k<3就执行,每次执行后k++'}},
animationType:'loop-timeline'},
{id:'clang_cf_breakcontinue',title:'break与continue',desc:'break：立刻终止整个循环,跳到循环体后的第一条语句(用在嵌套循环中只跳出最内层一层——不像坐电梯直达顶楼而只是爬出当前这个房间)。continue：跳过本轮剩余的循环体,直接进入下一轮的条件检查(用在for循环中Continue还会执行步进部分)。',
code:{c:'#include <stdio.h>\nint main() {\n    for (int i = 0; i < 5; i++) {\n        if (i == 2) continue;\n        if (i == 4) break;\n        printf("i=%d\\n", i);\n    }\n    printf("循环结束\\n");\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件',3:'循环变量i从0到4',4:'i=2时continue——跳过本次打印,直接i++为3进入下一轮',5:'i=4时break——直接跳出整个for循环,不会走下面的printf',6:'只有i为0 1 3时会执行这条打印——i=2被跳过了',9:'break跳到这里打印"循环结束"'}},
animationType:'break-continue-demo'}
],interviewQuestions:['break和continue的本质区别是什么？在嵌套循环中break只跳出当前层怎么处理？','switch中如果不写break会发生什么(穿透效应)？利用穿透能写出什么代码？','for(;;)和while(1)有什么区别？在编译器优化层面哪个更好？'],
code:{c:'// C - 猜数字游戏(控制流综合)\n#include <stdio.h>\n#include <stdlib.h>\n#include <time.h>\nint main() {\n    srand((unsigned)time(NULL));\n    int target = rand() % 100 + 1;\n    int guess, attempts = 0;\n    printf("猜1-100之间的数字！\\n");\n    while (1) {\n        printf("请输入你的猜测: ");\n        scanf("%d", &guess);\n        attempts++;\n        if (guess > target)\n            printf("太大了！\\n");\n        else if (guess < target)\n            printf("太小了！\\n");\n        else {\n            printf("猜对了！你用了%d次\\n", attempts);\n            break;\n        }\n    }\n    return 0;\n}'},
lineComments:{c:{4:'srand用当前时间做随机数种子——让每次运行rand()产生不同序列',5:'rand()%100产生0-99范围的数,+1变成1-100',7:'初始猜测次数=0',8:'打印游戏开头提示',9:'while(1)死循环直到猜对break出去',11:'从键盘输入整数存到guess地址——&取地址',12:'每猜一次次数+1',13:'if判断猜大了还是猜小了',17:'exec else——两数相等猜对了！打印结果并break退出'}},
relatedCourses:['数据结构','算法设计与分析']
},

// 章节3：数组与字符串
clang_arrays:{title:'数组与字符串',icon:'📚',course:'程序设计基础（C语言）',courseId:'clang',
desc:'数组=连续内存空间中存放的同类型数据集合——可以一次性声明100个int而不需要写100个变量名。一维数组是"一条线",二维数组是"一张表"。C语言没有专属的字符串类型,字符串靠字符数组存储——以\'\\0\'作为结束标志,这决定了字符串操作函数都依赖这个"哨兵"来判断结束。',
essenceDesc:'数组=带编号的连续快递柜——你按编号直接取第N个包裹O(1),但插入一个包裹进中间位置就要把所有后面的包裹往后挪O(n)。字符串=字符数组加上\\0这个门卫——门卫不在函数就继续往后找直到碰上,找了就可能越界。',
summaryCard:'数组=内存里一排贴着号的格子→下标=格子的门牌号→越界=你去隔壁不该进的格子拿了东西。字符串=char数组+\'\\0\'终结符→strlen用\\0计数→忘了\\0函数就会疯。',
whyLearn:'一句话本质：数组是你从"一个变量一个值"升级到"批量处理"的阶梯——这是数据结构的最原始形态,顺序表/矩阵/字符串全是数组的变种。\n场景例子：写一个学生成绩管理程序——你要存全班50人的成绩,没有数组你要声明50个独立变量？字符串处理更是基本功：读文件、解析CSV、处理用户输入,处处是字符数组。面试题"写个字符串反转"就是数组的变相考察。',
keyPoints:[
{id:'clang_arr_1d',title:'一维数组',desc:'定义：type arr[size]; //int a[10]开辟10个连续的int空间。初始化：int a[]={1,2,3}；//编译器自动算size=3。下标0到size-1,越界不报错C最危险的特性——因为C不检查边界,你越界写就悄悄破坏其他数据。sizeof(arr)是整个数组的字节数,不是元素个数。',
code:{c:'#include <stdio.h>\nint main() {\n    int arr[5] = {10, 20, 30, 40, 50};\n    for (int i = 0; i < 5; i++) {\n        printf("arr[%d] = %d\\n", i, arr[i]);\n    }\n    printf("数组总大小=%lu字节 每个元素=%lu字节\\n", sizeof(arr), sizeof(arr[0]));\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件',3:'声明一个有5个int的数组并一起初始化——声明和初始化的同时进行',4:'for循环遍历每个元素——注意下标从0到4不是1到5！',5:'%d打印int,\\n换行',7:'sizeof(arr)=5*4=20字节(sizeof(int)通常是4)——不是元素个数的5'}},
animationType:'array-memory-visual'},
{id:'clang_arr_2d',title:'二维数组',desc:'定义：type arr[rows][cols]；//int m[3][4]开辟3行4列=12个int。内存中按行优先存储——第一行的4个元素连续存放,然后第二行...可以想象成内存里拉直的一条线,但逻辑上按行列访问。sizeof(arr)=rows×cols×sizeof(type)。',
code:{c:'#include <stdio.h>\nint main() {\n    int matrix[2][3] = {{1,2,3},{4,5,6}};\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 3; j++){\n            printf("%d ", matrix[i][j]);\n        }\n        printf("\\n");\n    }\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件',3:'2×3的矩阵——花括号里嵌套花括号,每个内层花括号代表一行',4:'外层循环遍历每一行i',5:'内层循环遍历每一列j——注意是matrix[i][j]不是matrix[j][i]！',6:'打印每个元素后加空格',8:'每行结束换行'}},
animationType:'matrix-grid-visual'},
{id:'clang_arr_string',title:'字符串与字符数组',desc:'C语言无string类型——字符串存成字符数组,末尾必须用\'\\0\'(空字符=ASCII码0)标记结束。char str[6]="hello"——实际上是\'h\'\'e\'\'l\'\'l\'\'o\'\'\\0\'共6个字符。忘记了\'\\0\'会导致strlen这类函数一直往下读到内存中某个偶然的0才停,容易越界。strlen求长度不计\'\\0\',sizeof则算上。',
code:{c:'#include <stdio.h>\n#include <string.h>\nint main() {\n    char s1[] = "hello";\n    char s2[20];\n    strcpy(s2, s1);\n    printf("s1=%s 长度=%lu sizeof=%lu\\n", s1, strlen(s1), sizeof(s1));\n    printf("s2=%s 比较=%d\\n", s2, strcmp(s1, s2));\n    strcat(s2, " world");\n    printf("拼接后:%s\\n", s2);\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件',2:'引入字符串操作函数的头文件——strcpy/strcmp/strcat都在这里',4:'char s1[]="hello"——编译器自动加\\0,字符串长度5但sizeof是6',5:'声明20字节的缓冲空间准备装字符串——比源串大就安全',6:'strcpy(s2,s1)把s1的字符串包括末尾\\0一起拷到s2',7:'strlen(s1)=5(不含\\0),sizeof(s1)=6(包含\\0)——经验法则区分！',8:'strcmp(s1,s2)比较两个字符串——相同返回0,不同返回非0(按字典序)',9:'strcat(s2," world")拼接——把第二个串附在第一个后面,要求s2空间足够！'}},
animationType:'string-terminator-visual'}
],interviewQuestions:['数组名和指针有什么本质区别？sizeof(arr)和sizeof(ptr)分别返回什么？','如何用数组实现一个字符串反转函数？考虑\\0的位置。','strcpy和strncpy的区别？为什么strncpy更安全？'],
code:{c:'// C - 冒泡排序完整示例\n#include <stdio.h>\nvoid bubbleSort(int arr[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (arr[j] > arr[j + 1]) {\n                int temp = arr[j];\n                arr[j] = arr[j + 1];\n                arr[j + 1] = temp;\n            }\n        }\n    }\n}\nint main() {\n    int a[] = {64, 34, 25, 12, 22, 11, 90};\n    int n = sizeof(a) / sizeof(a[0]);\n    bubbleSort(a, n);\n    for (int i = 0; i < n; i++) printf("%d ", a[i]);\n    return 0;\n}'},
lineComments:{c:{3:'冒泡排序函数:arr是数组指针(数组名当参数退化成指针) n是元素个数',4:'外层循环:总共需要n-1趟——每趟把一个最大值"冒泡"到最后的位置',5:'内层循环:比较相邻元素——范围越来越小因为后面已经排好了',6:'如果前面比后面大就交换——把大的往后"推"',7:'temp临时存前值——交换必备的中间变量',12:'退出内层一趟结束——末尾多一个排好的元素',16:'主函数——测试冒泡排序',18:'sizeof(a)/sizeof(a[0])计算元素个数——总字节数/每个元素字节数',21:'打印排序后结果'}},
relatedCourses:['数据结构','算法设计与分析']
},

// 章节4：函数
clang_functions:{title:'函数',icon:'🔧',course:'程序设计基础（C语言）',courseId:'clang',
desc:'函数=完成特定任务的独立代码块——封装重复逻辑、分解复杂问题、"用过一次就定义好"随时调用的"代码利器"。C语言传参默认为值传递(传的是值的拷贝而非变量本身),改变形参不影响实参——这就是为什么要用指针来实现"类似引用传递"的效果。递归函数是编程思维的飞跃——函数自己调用自己,但必须设定终止条件否则栈溢出。',
essenceDesc:'函数=厨房里的菜谱——原材料(参数)进去,经过加工(函数体),产出结果(返回值)。值传递=给你原材料的照片让你做菜——你把照片上的食材改了,原食材毫发无伤。要真正改原食材你得知道它放哪个冰箱哪层(即传地址=指针)。递归=把大象放冰箱三步:①它好小不用放了(基准条件),②把大象分两半递归放每一半(递归条件),③把冰箱门一关(终止返回)。',
summaryCard:'函数=代码复用工具箱→把重复逻辑装进一个盒子→下次需要直接取用。值传递传副本安全但有限制,地址传递更灵活但要小心。递归=自调用的哲学——优雅但可能费栈空间。',
whyLearn:'一句话本质：没有函数的代码是"面条代码"——几百行if/while堆在main里谁也读不懂。函数是你把大问题分解成小问题的最小利器,是结构化编程的灵魂。\n场景例子：写一个成绩管理系统——"计算平均分"是一个函数,"排序成绩"是一个函数,"打印成绩单"又是一个函数。每个函数独立测试,再拼起来就是完整系统——这就是软件工程里的"分而治之"思想。面试经典题"写一个递归反转链表"——不懂函数传参和递归本质你卡死在那里。',
keyPoints:[
{id:'clang_func_def',title:'函数定义与声明',desc:'函数定义：返回值类型 函数名(形参列表){函数体}。函数声明(原型)：提前告诉编译器该函数的存在——放在头文件或文件开头,避免"未定义"错误。形参=定义时的占位变量,实参=调用时传进去的实际值。',
code:{c:'#include <stdio.h>\nint add(int x, int y);\nint main() {\n    int result = add(5, 3);\n    printf("5+3=%d\\n", result);\n    return 0;\n}\nint add(int x, int y) {\n    return x + y;\n}'},
lineComments:{c:{2:'函数声明(原型):告诉编译器有add这个函数,返回值int,参数两个int——你先声明,我后面再实现',4:'调用add函数并接收返回值',5:'打印结果',7:'函数定义(实现):int add(int x,int y)返回值int,参数列表x和y就是形参——传入5和3时x=5,y=3',8:'return把x+y算出来交出去'}},
animationType:'function-call-stack'},
{id:'clang_func_pass',title:'参数传递(值传递)',desc:'C语言只有值传递——实参的值被复制给形参,函数里改形参不会影响实参。想要"改原值"的效果必须传地址(指针),让函数通过地址直接写回原始内存。数组名作为实参时传递的是首元素地址,所以函数里对数组元素的修改会反映到外部的原数组——数组虽然在值传递框架下但效果类似引用传递。',
code:{c:'#include <stdio.h>\nvoid swap_val(int a, int b) {\n    int t = a; a = b; b = t;\n}\nvoid swap_ptr(int *a, int *b) {\n    int t = *a; *a = *b; *b = t;\n}\nint main() {\n    int x = 10, y = 20;\n    swap_val(x, y);\n    printf("值传递后: x=%d y=%d\\n", x, y);\n    swap_ptr(&x, &y);\n    printf("地址传递后: x=%d y=%d\\n", x, y);\n    return 0;\n}'},
lineComments:{c:{2:'值传递版本的swap——a和b是x和y的副本',3:'在函数里交换副本——x和y完全不受影响',5:'地址传递版本的swap——参数是int*指针类型,传x和y的地址',6:'*a解引用访问a指向的内存——直接改x的老家！交换有效',9:'x=10 y=20',10:'调用值传递swap——x,y不变！打印出来还是10 20',12:'调用地址传递swap——&x和&y获取x和y的地址传给函数,真正交换成功！'}},
animationType:'value-vs-address-pass'},
{id:'clang_func_recursion',title:'递归函数',desc:'递归三要素：①基准条件(递归出口——n==0时直接返回1停止套娃),②递归条件(缩小问题规模朝出口走——n!=0时调用自己去求更小的n-1的阶乘),③收敛(每次递归都让问题朝出口更近一步——n每次减1总有一轮会到0)。递归的代价：每层调用都会压入函数栈帧,递归太深超过栈大小就会"StackOverflow"——大一第一次见栈溢出往往因为写了个没有出口的无限递归。',
code:{c:'#include <stdio.h>\nint factorial(int n) {\n    if (n <= 1) return 1;\n    return n * factorial(n - 1);\n}\nint fibonacci(int n) {\n    if (n <= 1) return n;\n    return fibonacci(n - 1) + fibonacci(n - 2);\n}\nint main() {\n    printf("5阶乘=%d\\n", factorial(5));\n    printf("斐波那契第10个数=%d\\n", fibonacci(10));\n    return 0;\n}'},
lineComments:{c:{2:'阶乘函数——n! = n × (n-1)!',3:'基准条件:n≤1时阶乘=1,停止递归——这就是"出口"',4:'递归条件:n>1时返回n × factorial(n-1)',6:'斐波那契函数:第n项=前两项之和',7:'基准条件:n≤1返回n本身',8:'递归条件:返回前两项的斐波那契之和——调用两次函数,仔细画递归树才能trace明白'}},
animationType:'recursion-tree'},
{id:'clang_func_scope',title:'变量作用域与生命周期',desc:'局部变量=花括号{}内定义的变量(包括for循环里声明的),离开花括号就销毁——栈上自动管理。全局变量=在所有函数外定义的变量,整个程序存活——放在静态存储区,不同文件间共享需用extern声明。static关键字有三种用法:①修饰局部变量使之在函数调用间保持值(放入静态区不会销毁),②修饰全局变量限制只在当前文件可见(文件作用域),③修饰函数让函数只在当前文件可用。',
code:{c:'#include <stdio.h>\nint global = 100;\nvoid demo() {\n    static int count = 0;\n    int local = 10;\n    count++;\n    printf("第%d次调用: local=%d count=%d global=%d\\n", count, local, count, global);\n}\nint main() {\n    demo();\n    demo();\n    demo();\n    return 0;\n}'},
lineComments:{c:{2:'全局变量global——整个程序任何函数都能访问',4:'static局部变量count——首次调用时初始化=0,后续调用不再重新初始化而是保上次的值！',5:'普通局部变量local——每次调用都重新分配空间重新初始化',6:'count每次调用自增——因为它是静态的,所以值会累积！',7:'打印演示——你会看到local每次都10但count越来越大',12:'连续调用3次demo观察local和count的差异'}},
animationType:'scope-lifecycle'}
],interviewQuestions:['C语言传参是值传递还是引用传递？如何通过指针实现"类似引用传递"的效果？','递归和迭代各有什么优缺点？为什么递归可能栈溢出而迭代不会？','static关键字修饰局部变量、全局变量和函数分别有什么作用？'],
code:{c:'// C - 汉诺塔递归示例\n#include <stdio.h>\nvoid hanoi(int n, char from, char to, char aux) {\n    if (n == 1) {\n        printf("把盘1从 %c 移到 %c\\n", from, to);\n        return;\n    }\n    hanoi(n - 1, from, aux, to);\n    printf("把盘%d从 %c 移到 %c\\n", n, from, to);\n    hanoi(n - 1, aux, to, from);\n}\nint main() {\n    hanoi(3, \'A\', \'C\', \'B\');\n    return 0;\n}'},
lineComments:{c:{3:'汉诺塔递归函数:把n个盘从from移到to,aux是中转柱',4:'基准条件:只有一个盘直接移动——递归出口',5:'打印移动信息——盘1是最小的',8:'第一步:把上面n-1个盘从from移到aux(用to作为中转)——巧妙的"换个视角"',9:'第二步:把最大盘n从from直接移到to——可以大胆移它最下面没人挡着',10:'第三步:再把n-1个盘从aux移到to(用from中转)——拼上去'}},
relatedCourses:['数据结构','算法设计与分析']
},

// 章节5：指针
clang_pointers:{title:'指针',icon:'👉',course:'程序设计基础（C语言）',courseId:'clang',
desc:'指针是C语言的精髓与灵魂——它直接操作内存地址,让你能写出比Java/Python高效数十倍的代码。指针变量存储的是另一个变量的地址(不是值本身),通过*可以间接访问那个地址上的数据。指针运算(±)让遍历数组不再需下标,动态内存分配(malloc/free)让程序按需要多少内存就要多少——这些能力让C成为系统软件/嵌入式/高性能计算的首选语言,但也是C语言"搞死新手"的头号元凶。',
essenceDesc:'指针=你在图书馆找书的索书号——索书号本身不是书,但顺着它你一定找到书。int *p=&a——p是索书号,*p就是从书架上把书拿下来。数组名=这一层书架的头号——arr[3]等价于*(arr+3)都是去拿第4本书(下标0开始)。',
summaryCard:'指针=内存的门牌号→存储地址而非值→*门牌号去开门拿东西→&取地址用于获取门牌号。掌握指针你才能理解为什么C能直接操作硬件——它就是拿内存地址直接读写的能力。',
whyLearn:'一句话本质：指针是C语言和高级语言的分水岭——没有指针C就沦为最简单的普通语言,有了指针C拥有了直接和操作系统/硬件说话的超能力。\n场景例子：写一个动态数组——Java/Python直接用ArrayList/list就行,C要自己用malloc分配再用free释放,但C的效率比它们高3-5倍。嵌入式开发里写设备驱动,你需要用指针去读写外设寄存器(内存映射IO)——这不叫指针而是硬件交互的门。面试必考题"写个字符串反转"、"手写memcpy"全部考指针对内存的操作能力。',
keyPoints:[
{id:'clang_ptr_base',title:'指针变量基础',desc:'int *p=&a——声明指针变量p(指向int类型),把a的地址赋值给p。*p是解引用——读取p指向的那个地址上的值,相当于找到门牌号开门进去拿东西。指针的类型决定了*p取出来的字节数(int*取4字节,char*取1字节)——这是最重要的安全性机制。',
code:{c:'#include <stdio.h>\nint main() {\n    int a = 42;\n    int *p = &a;\n    printf("a的值=%d a的地址=%p\\n", a, (void*)&a);\n    printf("p存的内容(即a的地址)=%p\\n", (void*)p);\n    printf("*p解引用=取该地址的值=%d\\n", *p);\n    *p = 99;\n    printf("通过*p修改后a=%d\\n", a);\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件',3:'a初始化为42——栈上存储位置已确定',4:'声明int*指针p并初始化指向a——p存的是a的地址不是42这个数！',5:'%p打印指针(地址)——(void*)强制避免类型警告',6:'p的值就是a的地址——一模一样的门牌号',7:'*p=解引用操作——去门牌号指的那个房间看房里有什么=42',8:'通过指针间接修改a——*p=99写到a的地址上,把里面的42擦掉写成99',9:'验证通过指针间接修改成功——a的值也变99了！'}},
animationType:'pointer-dereference-visual'},
{id:'clang_ptr_array',title:'指针与数组',desc:'数组名在大多数表达式中被隐式转换为指向首元素的指针——arr等价于&arr[0]。arr[3]在底层就是*(arr+3)——指针+3不是加3字节而是跳过3个元素(每个sizeof(type)字节)！这就是为何sizeof(arr)是整个数组大小但sizeof(指针)总是指针变量本身的大小(8字节在64位系统)。',
code:{c:'#include <stdio.h>\nint main() {\n    int arr[] = {10, 20, 30, 40, 50};\n    int *p = arr;\n    for (int i = 0; i < 5; i++) {\n        printf("指针法: *(p+%d)=%d 下标法:arr[%d]=%d\\n", i, *(p+i), i, arr[i]);\n    }\n    printf("数组大小=%lu 指针大小=%lu\\n", sizeof(arr), sizeof(p));\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件',3:'声明arr并用大括号初始化5个整数——编译器安排连续内存',4:'p指向arr首元素——和p=&arr[0]完全等价',6:'*(p+i)就是arr[i]——指针+i跳过i个int元素(sizeof(int)=4所以真实位移是i×4字节)',8:'sizeof(arr)=5×4=20(整个数组) sizeof(p)=8(指针本身大小64位系统)'}},
animationType:'pointer-array-walk'},
{id:'clang_ptr_alloc',title:'动态内存分配',desc:'malloc(size)——从堆上要一块指定字节数的内存,返回void*的地址指针,可以赋给任何类型的指针但建议手动强转。calloc(n,size)——n个元素每个size字节并自动初始化为0。realloc(ptr,newsize)——调整已分配块的大小。free(ptr)——归还堆上的内存必须成对调用,忘记free=内存泄漏(程序越来越胖),在free后立刻将指针设为NULL防止后面误用(野指针)。',
code:{c:'#include <stdio.h>\n#include <stdlib.h>\nint main() {\n    int n = 5;\n    int *arr = (int*)malloc(n * sizeof(int));\n    if (arr == NULL) { printf("内存分配失败\\n"); return 1; }\n    for (int i = 0; i < n; i++) arr[i] = i * 10;\n    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\n    printf("\\n");\n    free(arr);\n    arr = NULL;\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件',2:'引入stdlib为malloc/free——动态内存分配必备',5:'malloc(n*sizeof(int))在堆上要5×4=20字节——返回首地址void*需强转为int*',6:'检查malloc返回——如果堆满了返回NULL(生产环境必查!)',7:'用下标访问堆上数组——和栈上数组完全一样的使用方式！',8:'打印验证堆上的数据',10:'free归还堆内存——如果不写这一行程序关后OS收回但长期运行的程序会产生内存泄漏',11:'free后立即置NULL——防御后续的野指针灾难,超重要习惯！'}},
animationType:'heap-alloc-visual'}
],interviewQuestions:['指针和引用的区别？C++的引用和C的指针有什么异同？','malloc和calloc的区别？free后为什么要将指针置为NULL？','数组名和指针在用到sizeof和取地址时分别有什么不同？'],
code:{c:'// C - 动态数组完整示例\n#include <stdio.h>\n#include <stdlib.h>\ntypedef struct {\n    int *data;\n    int size;\n    int capacity;\n} DynamicArray;\nDynamicArray* create(int cap) {\n    DynamicArray *da = (DynamicArray*)malloc(sizeof(DynamicArray));\n    da->data = (int*)malloc(cap * sizeof(int));\n    da->size = 0;\n    da->capacity = cap;\n    return da;\n}\nvoid push(DynamicArray *da, int val) {\n    if (da->size >= da->capacity) {\n        da->capacity *= 2;\n        da->data = (int*)realloc(da->data, da->capacity * sizeof(int));\n    }\n    da->data[da->size++] = val;\n}\nvoid destroy(DynamicArray *da) {\n    free(da->data);\n    free(da);\n}'},
lineComments:{c:{4:'动态数组结构体——把数组指针+大小+容量打包在一起管理',8:'创建动态数组——分配结构体本身+数据存储空间',12:'push操作——满了就realloc翻倍扩容然后再插入——就像餐桌坐不下就说"再加张桌子"',21:'destroy释放——先释放数据内层再释放结构体外层——顺序不能反！'}},
relatedCourses:['数据结构','操作系统','嵌入式系统开发与应用']
},

// 章节6：结构体与文件
clang_structfile:{title:'结构体与文件',icon:'📦',course:'程序设计基础（C语言）',courseId:'clang',
desc:'结构体(struct)让你把不同类型的数据"打包"成一个自定义复合类型——学生(姓名+学号+成绩)、点(x+y坐标)、日期(年月日)都可以用一个struct包起来。union(共用体)则让多个成员共享同一块内存(任一时刻只存一个成员的值)。文件操作让程序能读写外部文件持久保存数据——fopen打开,fprintf写入,fscanf读取,fclose关闭,实现"程序关了数据还在"。',
essenceDesc:'结构体=定制行李箱——你把要带的东西(不同类型)分区放在一个箱子里一起交给机场。union=单人沙发——你先坐男A一会坐女B一会但沙发同一时间只坐一个人。文件操作=计算机的笔记本——程序关了内存清空但文件保留,下次开还能读。',
summaryCard:'struct=自定义打包组合→不同数据类型的混装包→用.取出成员→用指针用→取出。union=共享空间的包袱→同一时间只一个人住→sizeof(union)=最大的成员大小。文件操作=硬盘上的持久化存储→fopen打开通道→用格式化读写→fclose关闭通道。',
whyLearn:'一句话本质：结构体是你从"单片机数据类型"迈入"面向对象思维"的桥梁——把相关数据打包成一个整体来处理,这已经是类的雏形；文件操作让你从"玩具程序"进化到"实用程序"——能保存数据的程序才有使用价值。\n场景例子：写一个图书管理系统——每本书用struct保存书名/作者/ISBN编号/借阅状态,所有书存成struct数组,退出时把数据写进文件,下次打开重新读取——这就是一个真实软件的数据持久化逻辑。面试题"文件打开模式"和"fwrite/fread二进制读写vs文本读写的区别"是系统编程基础。',
keyPoints:[
{id:'clang_sf_struct',title:'结构体定义与使用',desc:'struct 结构体名{成员类型 成员名；...}；定义变量时：struct 结构体名 变量名；//C语言里struct不能省略。用.访问普通结构体变量的成员,用->访问结构体指针的成员——p->name等价于(*p).name是个语法糖。结构体变量可以整体赋值(甚至作为函数参数整体传递),但注意传递的是副本(值传递)。',
code:{c:'#include <stdio.h>\n#include <string.h>\nstruct Student {\n    char name[20];\n    int id;\n    float score;\n};\nint main() {\n    struct Student s1 = {"张三", 1001, 85.5};\n    struct Student *p = &s1;\n    printf("姓名=%s 学号=%d 分数=%.1f\\n", s1.name, s1.id, s1.score);\n    printf("指针访问: 姓名=%s 学号=%d\\n", p->name, p->id);\n    return 0;\n}'},
lineComments:{c:{2:'引入字符串操作头文件',3:'struct Student定义——自定义类型把姓名+学号+成绩这三个本不同的东西打包在一起',7:'定义变量s1并初始化——花括号按成员顺序给出值',8:'p指向s1——存s1的地址',9:'用.直接访问s1的成员——s1.name就是"张三"',10:'用->通过指针访问——p->name就是(*p).name的简写'}},
animationType:'struct-memory-layout'},
{id:'clang_sf_union',title:'共用体与枚举',desc:'union——所有成员共用同一块内存,同一时刻只能存一个成员的值,内存大小=最大成员的大小。应用场景:判断大小端字节序(linux用union的int和char[0]比较判断CPU是小端还是大端)。enum——给整数序列起别名提高可读性：enum Color{RED=0,GREEN=1,BLUE=2}；',
code:{c:'#include <stdio.h>\nunion Data { int i; float f; char str[20]; };\nenum Weekday { MON=1, TUE, WED, THU, FRI };\nint main() {\n    union Data d;\n    d.i = 10;\n    printf("i=%d\\n", d.i);\n    d.f = 3.14;\n    printf("f=%.2f\\n", d.f);\n    printf("sizeof(union)=%lu bytes\\n", sizeof(union Data));\n    enum Weekday today = WED;\n    printf("今天是周%d\\n", today);\n    return 0;\n}'},
lineComments:{c:{2:'union Data——i/f/str三个成员共享同一块内存,2号位两次赋值互相覆盖前值',3:'enum Weekday——MON手动设1,TUE自动为2,WED自动为3...',5:'声明共用体变量d',6:'往共享内存里放int 10',7:'读出int 10——正常',8:'再把float 3.14覆写进去——之前i的值也被覆盖了！',10:'sizeof(union)=最长成员str[20]的大小=20字节',11:'enum直接用——today=WED(3)'}},
animationType:'union-memory-overlay'},
{id:'clang_sf_file',title:'文件操作',desc:'fopen(路径,模式)——打开文件返回FILE*指针。"r"只读(文件需存在)、"w"只写(创建或清空)、"a"追加(在末尾写)、"r+"读写、"w+"读写但先清空、"a+"读写在末尾。fprintf/fscanf格式化文本读写,fwrite/fread二进制读写(比文本快但不可读)。fclose——必须对称调用关闭文件释放资源！rewind把位置指针移回头,fseek定位到任意位置,ftell告诉当前位置。',
code:{c:'#include <stdio.h>\nint main() {\n    FILE *fp = fopen("data.txt", "w");\n    if (fp == NULL) { printf("无法打开文件\\n"); return 1; }\n    fprintf(fp, "姓名:%s 分数:%d\\n", "李四", 90);\n    fclose(fp);\n    fp = fopen("data.txt", "r");\n    char name[20]; int score;\n    fscanf(fp, "姓名:%s 分数:%d", name, &score);\n    printf("读取: 姓名=%s 分数=%d\\n", name, score);\n    fclose(fp);\n    return 0;\n}'},
lineComments:{c:{1:'引入标准输入输出头文件——fopen/fclose/fprintf/fscanf都在里面',3:'fopen("data.txt","w")以写模式打开——文件不存在会创建,存在会清空重写',4:'检查fopen——磁盘满/没权限/路径不对都会返回NULL',5:'fprintf像printf但输出方向是往文件而不是屏幕——格式字符串后跟输出参数',6:'fclose关闭文件——不关数据可能还在缓冲区没真正写出去！',7:'重新打开同一个文件但这次是"r"只读模式——》现在是读不是写了',9:'fscanf像scanf但从文件读而不是键盘——文件指针位置自动往后移',10:'打印读到的数据验证是否写入正确——看到屏幕上打印就说明写入和读回都对'}},
animationType:'file-pointer-visual'}
],interviewQuestions:['结构体和共用体(union)的区别？sizeof(union)等于多少？','fopen的不同模式(r/w/a/r+/w+/a+)分别是什么含义？','如何判断CPU是大端还是小端？(union中int和char[0]的技巧)'],
code:{c:'// C - 学生信息结构体数组+文件存储\n#include <stdio.h>\nstruct Student { char name[20]; int id; float score; };\nint main() {\n    struct Student stus[2] = {{\"张三\",1001,85.5},{\"李四\",1002,92.0}};\n    FILE *fp = fopen("students.txt", "w");\n    for (int i = 0; i < 2; i++)\n        fprintf(fp, "%s %d %.1f\\n", stus[i].name, stus[i].id, stus[i].score);\n    fclose(fp);\n    struct Student read[2];\n    fp = fopen("students.txt", "r");\n    for (int i = 0; i < 2; i++)\n        fscanf(fp, "%s %d %f", read[i].name, &read[i].id, &read[i].score);\n    fclose(fp);\n    for (int i = 0; i < 2; i++)\n        printf("读取:%s %d %.1f\\n", read[i].name, read[i].id, read[i].score);\n    return 0;\n}'},
lineComments:{c:{3:'定义Student结构体——包含姓名学号成绩三个字段',6:'结构体数组存两个学生的完整信息——用嵌套花括号初始化',7:'打开文件写',8:'fprintf结构化写入:格式化字符串接参数——每个学生一行',10:'关闭写通道——不关数据可能没刷到磁盘',12:'重新打开文件但模式为r——准备读回刚写的',13:'fscanf从文件格式化读回——格式字符串和写入时保持一致！',17:'打印读回结果和原始对比——数据持久化验证'}},
relatedCourses:['数据结构','数据库原理与应用']
}

};