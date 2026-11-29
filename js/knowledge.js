// ========== 知识溯源链条数据 ==========
            const knowledgeTraceData = {
                trace_two_limits: {
                    title: "两个重要极限",
                    chain: ["两个重要极限", "无穷级数审敛法", "大数定律与中心极限定理", "梯度下降收敛性证明", "算法工程师调参"]
                },
                trace_infinitesimal: {
                    title: "无穷小与无穷大",
                    chain: ["无穷小与无穷大", "ε-δ 严格极限语言", "数学分析理论体系", "高等数学的严格基础", "算法研究员的数学直觉"]
                },
                trace_equiv_replace: {
                    title: "等价无穷小替换",
                    chain: ["等价无穷小替换", "泰勒展开局部近似", "数值分析误差估计", "有限元法仿真计算", "结构工程师桥梁受力分析"]
                },
                trace_derivative_def: {
                    title: "导数的定义与几何意义",
                    chain: ["导数的定义（变化率）", "微分方程建模", "牛顿力学运动方程", "航天器轨道计算", "航天工程师轨道设计"]
                },
                trace_implicit_deriv: {
                    title: "隐函数与参数方程求导",
                    chain: ["隐函数与参数方程求导", "多元函数偏导数", "约束优化问题（拉格朗日乘数法）", "最优化理论", "运筹优化工程师"]
                },
                trace_mean_value: {
                    title: "微分中值定理",
                    chain: ["罗尔/拉格朗日/柯西中值定理", "泰勒公式的理论基石", "函数逼近论与插值理论", "数值计算方法", "科学计算工程师"]
                },
                trace_lhopital: {
                    title: "洛必达法则",
                    chain: ["洛必达法则", "极限计算的系统方法", "渐近分析与复杂度比较", "算法时间复杂度分析", "算法工程师性能优化"]
                },
                trace_taylor: {
                    title: "泰勒公式",
                    chain: ["泰勒公式（函数局部逼近）", "幂级数展开与收敛域", "信号处理的频域分析", "傅里叶变换与滤波", "通信工程师信号处理"]
                },
                trace_monotone_extreme: {
                    title: "单调性与极值",
                    chain: ["函数单调性与极值判定", "无约束最优化问题", "凸优化理论", "机器学习损失函数优化", "ML工程师模型训练"]
                },
                trace_trig_subst: {
                    title: "三角代换积分法",
                    chain: ["三角代换（√(a²-x²)→x=a·sinθ）", "三角函数有理式积分", "傅里叶级数系数计算", "信号频谱分析与合成", "音频算法工程师"]
                },
                trace_int_by_parts: {
                    title: "分部积分法",
                    chain: ["分部积分法 ∫udv=uv-∫vdu", "定积分计算的核心技巧", "概率密度函数的矩计算", "期望与方差推导", "量化分析师风险建模"]
                },
                trace_newton_leibniz: {
                    title: "牛顿-莱布尼茨公式",
                    chain: ["牛顿-莱布尼茨公式", "定积分的解析计算", "梁的弯曲变形与截面弯矩", "结构力学有限元分析", "土木工程师桥梁设计"]
                },
                trace_improper: {
                    title: "反常积分",
                    chain: ["反常积分（无穷限/无界函数）", "无穷级数审敛法", "概率论中的积分收敛判别", "随机过程与布朗运动", "金融数学工程师衍生品定价"]
                },
                trace_area: {
                    title: "平面图形面积计算",
                    chain: ["定积分求平面面积", "重心与惯性矩计算", "材料力学截面性质分析", "机械零件强度校核", "机械工程师结构设计"]
                },
                trace_volume: {
                    title: "旋转体体积计算",
                    chain: ["旋转体体积 V=π∫[f(x)]²dx", "三维实体建模基础", "流体力学中贮箱容积计算", "航天推进剂管理", "航天工程师燃料系统设计"]
                },
                // ===== 高等数学A（二）溯源链条 =====
                trace_vector_ops: {
                    title: "向量的运算",
                    chain: ["向量点积与叉积", "空间解析几何", "线性代数·向量空间", "计算机图形学·3D变换", "游戏引擎工程师"]
                },
                trace_plane_eq: {
                    title: "空间平面方程",
                    chain: ["空间平面Ax+By+Cz+D=0", "多元函数微分·切平面", "计算机图形学·裁剪平面", "建筑BIM·空间建模", "BIM工程师"]
                },
                trace_line_eq: {
                    title: "空间直线方程",
                    chain: ["空间直线方程", "参数曲线与运动轨迹", "机器人运动学·路径规划", "机械臂轨迹控制", "机器人工程师"]
                },
                trace_quadric: {
                    title: "二次曲面分类",
                    chain: ["椭球面/双曲面/抛物面", "多元函数极值·驻点判别", "电磁场·等位面分析", "天线反射面设计", "射频工程师"]
                },
                trace_partial_deriv: {
                    title: "偏导数与全微分",
                    chain: ["偏导数∂f/∂x与全微分dz", "多元函数极值与最优化", "机器学习·梯度下降算法", "神经网络参数训练", "ML工程师"]
                },
                trace_chainrule_multi: {
                    title: "多元链式法则",
                    chain: ["多元复合函数链式求导", "隐函数求导公式推导", "反向传播·自动微分", "深度学习框架核心", "AI研究科学家"]
                },
                trace_implicit_multi: {
                    title: "隐函数求导公式",
                    chain: ["隐函数存在定理与求导", "约束优化·隐函数法", "经济学·IS-LM模型", "宏观经济均衡分析", "量化经济学家"]
                },
                trace_gradient: {
                    title: "方向导数与梯度",
                    chain: ["梯度∇f=(∂f/∂x,∂f/∂y)", "最速下降法·梯度下降", "神经网络优化器(Adam/SGD)", "大模型参数训练", "深度学习研究员"]
                },
                trace_lagrange: {
                    title: "拉格朗日乘数法",
                    chain: ["拉格朗日乘数法∇f=λ∇g", "约束凸优化·KKT条件", "支持向量机SVM对偶问题", "AI模型正则化与约束", "算法研究员"]
                },
                trace_double_int: {
                    title: "二重积分顺序交换",
                    chain: ["二重积分∬f(x,y)dxdy", "概率论·联合分布积分", "贝叶斯推断·边缘概率", "机器学习·期望计算", "数据科学家"]
                },
                trace_polar_int: {
                    title: "极坐标二重积分",
                    chain: ["极坐标dxdy=rdrdθ", "圆域与扇形区域积分", "信号处理·二维频谱分析", "医学影像·CT重建算法", "医学影像工程师"]
                },
                trace_triple_int: {
                    title: "三重积分坐标变换",
                    chain: ["三重积分坐标变换", "流体力学·质量守恒", "电磁场·高斯定理积分", "有限元仿真·网格积分", "CAE仿真工程师"]
                },
                trace_curve_int: {
                    title: "两类曲线积分",
                    chain: ["第一类/第二类曲线积分", "格林公式与斯托克斯公式", "流体力学·环量与通量", "空气动力学·翼型分析", "航空航天工程师"]
                },
                trace_green: {
                    title: "格林公式",
                    chain: ["格林公式∮Pdx+Qdy=∬(Q_x-P_y)dxdy", "保守场与势函数", "流体动力学·涡旋分析", "气象学·大气环流模型", "气象科学家"]
                },
                trace_gauss: {
                    title: "高斯公式",
                    chain: ["高斯公式∯F·dS=∭divF dV", "电磁学·麦克斯韦方程组", "电荷分布与电场计算", "电磁兼容(EMC)设计", "硬件工程师"]
                },
                trace_series_converge: {
                    title: "级数审敛法",
                    chain: ["比值/根值/比较审敛法", "函数项级数一致收敛", "数值分析·误差估计", "科学计算·算法收敛性", "计算科学家"]
                },
                trace_power_series: {
                    title: "幂级数与收敛半径",
                    chain: ["幂级数Σa_n(x-x₀)^n", "复变函数·解析函数理论", "信号处理·Z变换收敛域", "数字滤波器设计", "DSP工程师"]
                },
                trace_series_expand: {
                    title: "函数展开成幂级数",
                    chain: ["泰勒/麦克劳林级数展开", "数值计算·函数逼近", "计算机·超越函数实现", "计算器/GPU函数库", "底层系统工程师"]
                },
                trace_fourier: {
                    title: "傅里叶级数",
                    chain: ["傅里叶级数f(x)=Σ(a_n cosnx+b_n sinnx)", "傅里叶变换·频域分析", "信号与系统·频谱分析", "音频/图像压缩(JPEG/MP3)", "音视频算法工程师"]
                },
                trace_kmap: {
                    title: "卡诺图化简",
                    chain: ["卡诺图化简逻辑表达式", "组合逻辑电路门级实现", "计算机组成原理·ALU设计", "FPGA/IC数字前端设计", "芯片设计工程师"]
                },
                trace_ff: {
                    title: "触发器状态转换",
                    chain: ["JK/D触发器时序特性", "寄存器与移位寄存器", "CPU内部寄存器堆设计", "微处理器体系结构", "CPU架构师"]
                },
                trace_fsm: {
                    title: "有限状态机FSM",
                    chain: ["Mealy/Moore状态机", "CPU控制器设计", "通信协议状态机实现", "SoC系统级芯片设计", "数字IC设计工程师"]
                },
                // ========== 线性代数溯源链条 ==========
                trace_det_def: {
                    title: "行列式的定义与性质",
                    chain: ["n阶行列式的递归定义", "线性方程组求解·克莱姆法则", "矩阵求逆·伴随矩阵法", "特征值计算·特征多项式", "数据科学·协方差矩阵行列式"]
                },
                trace_det_calc: {
                    title: "行列式的计算",
                    chain: ["化零法与展开定理", "范德蒙德行列式", "矩阵特征多项式求解", "计算几何·有向面积/体积", "计算机图形学·仿射变换"]
                },
                trace_cramer: {
                    title: "克莱姆法则",
                    chain: ["系数行列式≠0时唯一解", "齐次方程组非零解判定", "微分方程·特征方程求解", "电路分析·网孔电流法", "控制系统·传递函数"]
                },
                trace_matrix_ops: {
                    title: "矩阵的定义与基本运算",
                    chain: ["m×n矩阵·加法·数乘·乘法", "矩阵乘法的结合律与分配律", "线性方程组的矩阵形式Ax=b", "图像处理·像素矩阵变换", "3D引擎·变换矩阵MVP"]
                },
                trace_inverse: {
                    title: "矩阵的逆",
                    chain: ["伴随矩阵法·初等变换法", "解矩阵方程AX=B", "坐标变换·基变换矩阵", "最小二乘法·正规方程", "机器学习·线性回归参数"]
                },
                trace_block_matrix: {
                    title: "分块矩阵",
                    chain: ["分块乘法与分块对角化", "大型稀疏矩阵高效计算", "并行计算·矩阵分块算法", "深度学习·卷积运算实现", "GPU矩阵加速·cuBLAS"]
                },
                trace_rank: {
                    title: "矩阵的秩",
                    chain: ["行阶梯形·非零子式最高阶", "线性方程组解的判定", "向量组线性相关性判定", "奇异值分解SVD·低秩近似", "推荐系统·矩阵分解"]
                },
                trace_eq_concept: {
                    title: "线性方程组的基本概念",
                    chain: ["系数矩阵·增广矩阵·解向量", "齐次Ax=0与非齐次Ax=b", "解的存在性·r(A)=r(A|b)", "电路分析·基尔霍夫方程组", "经济学·投入产出模型"]
                },
                trace_gauss: {
                    title: "高斯消元法",
                    chain: ["增广矩阵→行阶梯形", "线性方程组求解·LU分解", "矩阵求逆·初等变换法", "数值线性代数·迭代优化", "有限元分析·稀疏求解器"]
                },
                trace_homogeneous: {
                    title: "齐次线性方程组",
                    chain: ["Ax=0的解空间结构", "基础解系与解空间的维数", "矩阵零空间与秩-零化度定理", "PCA主成分分析·降维", "计算机视觉·齐次坐标"]
                },
                trace_nonhomogeneous: {
                    title: "非齐次线性方程组",
                    chain: ["通解=特解+齐次通解", "最小二乘解·超定方程组", "数据拟合·多项式回归", "最优化·约束条件求解", "物理仿真·线性约束系统"]
                },
                trace_linear_combo: {
                    title: "向量组的线性组合",
                    chain: ["一个向量能否被其他向量表示？", "生成子空间·span概念", "坐标系与基变换", "计算机图形学·顶点着色", "颜色空间·RGB线性混合"]
                },
                trace_dependence: {
                    title: "线性相关与线性无关",
                    chain: ["n+1个n维向量必相关", "向量组秩的判定", "维数定理·子空间交与和", "信息论·冗余信号检测", "压缩感知·稀疏表示"]
                },
                trace_max_indep: {
                    title: "极大无关组与秩",
                    chain: ["向量组的'代表性'成员", "行秩=列秩的深刻结论", "矩阵的秩定理·秩与可逆性", "低秩矩阵恢复·矩阵补全", "Netflix推荐·协同过滤"]
                },
                trace_vector_space: {
                    title: "向量空间的基本概念",
                    chain: ["八条公理·子空间判定", "基·维数·坐标", "线性变换与矩阵表示", "量子力学·希尔伯特空间", "信号处理·函数空间"]
                },
                trace_eigen: {
                    title: "特征值与特征向量",
                    chain: ["Ax=λx·特征方程", "对角化·相似变换", "动力系统·稳定性分析", "Google PageRank·特征向量", "量子力学·本征值问题"]
                },
                trace_diagonalize: {
                    title: "矩阵的相似对角化",
                    chain: ["P⁻¹AP=Λ对角形", "矩阵幂运算简化·exp(A)", "微分方程组解耦", "振动分析·模态分解", "图神经网络·谱方法"]
                },
                trace_quadratic: {
                    title: "二次型及其标准形",
                    chain: ["配方法·正交变换法", "二次曲线/曲面分类", "最优化·凸二次规划", "力学·惯性张量", "机器学习·损失函数的凸性"]
                },
                trace_positive_def: {
                    title: "正定二次型",
                    chain: ["特征值全正·主子式全正", "极小值的二阶充分条件", "牛顿法·Hessian矩阵正定", "优化算法·梯度下降收敛", "高斯过程·核函数正定性"]
                },
                // ========== 概率论与数理统计溯源链条 ==========
                trace_sample_space: {
                    title: "随机事件与样本空间",
                    chain: ["随机试验·样本点·事件", "事件的关系与运算·韦恩图", "概率的公理化定义", "蒙特卡洛方法·随机模拟", "AI·概率图模型"]
                },
                trace_prob_def: {
                    title: "概率的定义与性质",
                    chain: ["统计定义·古典定义·公理化定义", "加法公式·互补公式", "条件概率·贝叶斯思维", "风险评估·保险精算", "量化金融·衍生品定价"]
                },
                trace_conditional: {
                    title: "条件概率与乘法公式",
                    chain: ["P(A|B)=P(AB)/P(B)", "事件独立性判定", "马尔可夫链·状态转移", "自然语言处理·n-gram", "生物信息学·序列分析"]
                },
                trace_bayes: {
                    title: "全概率公式与贝叶斯公式",
                    chain: ["先验→似然→后验", "贝叶斯推断·参数更新", "垃圾邮件过滤·朴素贝叶斯", "医学诊断·疾病筛查", "AB测试·贝叶斯决策"]
                },
                trace_rv_concept: {
                    title: "随机变量的概念",
                    chain: ["样本空间→实数映射", "分布函数F(x)=P{X≤x}", "离散型vs连续型", "随机过程·随机信号", "量化交易·收益率分布"]
                },
                trace_discrete: {
                    title: "离散型随机变量及其分布",
                    chain: ["0-1分布·二项分布·泊松分布", "泊松过程·排队论", "A/B测试·转化率分析", "可靠性工程·故障计数", "网络流量·包到达模型"]
                },
                trace_continuous: {
                    title: "连续型随机变量及其分布",
                    chain: ["密度函数f(x)·均匀分布·指数分布", "指数分布的无记忆性", "排队论·服务时间建模", "可靠性·故障间隔时间", "电信网络·通话时长"]
                },
                trace_normal: {
                    title: "正态分布",
                    chain: ["钟形曲线·标准正态N(0,1)", "中心极限定理·大样本理论", "质量控制·6σ管理", "计量经济学·回归误差", "深度学习·权重初始化"]
                },
                trace_rv_func: {
                    title: "随机变量函数的分布",
                    chain: ["分布函数法·公式法·卷积", "两个独立变量和的分布", "信号处理·加性噪声", "金融·资产组合收益", "图像处理·像素叠加"]
                },
                trace_expectation: {
                    title: "数学期望",
                    chain: ["离散·∑xₖpₖ 连续·∫xf(x)dx", "期望线性性质·无独立要求", "决策树·期望收益", "强化学习·价值函数", "投资组合·预期回报"]
                },
                trace_variance: {
                    title: "方差与标准差",
                    chain: ["D(X)=E(X²)-[E(X)]²", "切比雪夫不等式", "投资风险度量·波动率", "机器学习·模型偏差-方差权衡", "金融工程·风险价值VaR"]
                },
                trace_covariance: {
                    title: "协方差与相关系数",
                    chain: ["Cov(X,Y)=E(XY)-E(X)E(Y)", "相关系数ρ∈[-1,1]", "投资组合·分散化原理", "因子分析·变量相关性", "金融·资本资产定价CAPM"]
                },
                trace_population: {
                    title: "总体与样本",
                    chain: ["简单随机样本·统计量", "χ²/t/F三大抽样分布", "抽样调查·民意测验", "市场研究·消费者行为", "社会科学·问卷设计"]
                },
                trace_point_est: {
                    title: "点估计",
                    chain: ["矩估计·最大似然估计", "无偏性·有效性·一致性", "回归分析·参数估计", "图像处理·参数估计", "信号处理·MUSIC算法"]
                },
                trace_interval_est: {
                    title: "区间估计",
                    chain: ["置信区间·置信水平(1-α)", "正态总体均值的区间估计", "民意调查·误差±3%", "医药·药物效果评估", "经济预测·GDP增速"]
                },
                trace_hypothesis: {
                    title: "单正态总体的假设检验",
                    chain: ["原假设H₀·备择假设H₁", "第一/二类错误·Z检验/t检验/χ²检验", "A/B测试·显著性判断", "医药·新药临床试验·质检", "互联网·产品迭代决策"]
                },
                trace_classical_geo: {
                    title: "古典概型与几何概型",
                    chain: ["有限等可能·排列组合计数", "无限等可能·几何测度(长度/面积/体积)", "会面问题·蒲丰投针问题", "蒙特卡洛方法·随机模拟", "金融工程·衍生品定价"]
                },
                trace_independence: {
                    title: "事件的独立性",
                    chain: ["P(AB)=P(A)P(B)·独立≠互斥", "两两独立vs相互独立·伯恩斯坦反例", "n重伯努利试验·二项式概率", "可靠性工程·并联系统", "机器学习·朴素贝叶斯(特征条件独立)"]
                },
                trace_discrete_law: {
                    title: "离散型随机变量及其分布律",
                    chain: ["分布律P(X=xₖ)=pₖ·∑pₖ=1", "0-1分布·几何分布·超几何分布", "离散事件建模·计数数据", "保险精算·理赔次数建模", "机器学习·分类问题的概率输出"]
                },
                trace_uniform_exp: {
                    title: "均匀分布与指数分布",
                    chain: ["连续等可能·U(a,b)·随机数生成", "无记忆性·X~Exp(λ)·F(x)=1-e⁻ˣ", "排队论M/M/1·可靠性·寿命建模", "运筹学·服务系统优化", "金融·高频交易·到达时间间隔建模"]
                },
                trace_moment_matrix: {
                    title: "矩与协方差矩阵",
                    chain: ["原点矩αₖ·中心矩μₖ·偏度·峰度", "协方差矩阵Σ·对称半正定", "主成分分析(PCA)·特征值分解", "金融·投资组合·马科维茨模型", "机器学习·数据降维·白化"]
                },
                trace_chebyshev: {
                    title: "切比雪夫不等式",
                    chain: ["P(|X-μ|≥ε)≤σ²/ε²·分布自由", "马尔科夫不等式·概率上界", "弱大数定律·依概率收敛", "统计学习理论·PAC学习", "金融风控·VaR·尾部风险"]
                },
                trace_sampling_dist: {
                    title: "统计量与抽样分布",
                    chain: ["统计量T(X₁,...,Xₙ)·样本均值X̄", "χ²分布·t分布·F分布", "区间估计·假设检验的前置基础", "质量控制·过程能力指数", "数据科学·A/B测试·统计推断基础"]
                },
                trace_hypothesis_basic: {
                    title: "假设检验的基本思想",
                    chain: ["小概率反证法·法庭审判比喻", "p值·显著性水平α=0.05", "五步流程·拒绝域决策", "互联网·产品A/B测试", "医药·新药临床试验设计"]
                },

                // ========== 计算机组成原理 溯源链条 ==========
                trace_comporg_von_neumann: {
                    title: "冯·诺依曼体系结构",
                    chain: ["冯·诺依曼体系结构·五大部件", "存储程序思想·现代计算机基石", "CPU/内存/外设的协作方式", "嵌入式系统设计·单片机架构", "芯片设计工程师必备·华为海思/展锐"]
                },
                trace_comporg_performance: {
                    title: "计算机性能指标",
                    chain: ["CPU时间=IC×CPI×T·黄金公式", "主频/CPI/MIPS/MFLOPS", "性能调优三因子分析", "芯片架构选择·ARM vs x86", "系统架构师·性能瓶颈分析"]
                },
                trace_comporg_history: {
                    title: "计算机发展历程",
                    chain: ["电子管→晶体管→集成电路·VLSI", "摩尔定律·18个月翻一番", "ENIAC到智能手机·算力爆发", "芯片工艺演进·7nm→3nm", "半导体行业·台积电/中芯国际"]
                },
                trace_comporg_number_system: {
                    title: "数制与编码",
                    chain: ["二进制/八进制/十六进制·进位计数制", "进制转换·按权展开", "ASCII码·字符编码基础", "嵌入式寄存器配置·位运算", "底层驱动开发·硬件通信协议"]
                },
                trace_comporg_fixed_point: {
                    title: "定点数表示（补码）",
                    chain: ["原码→反码→补码·演进逻辑", "补码加减统一·ALU的数学基础", "减法变加法·符号位参与运算", "硬件工程师·Verilog设计ALU", "编译器开发者·整数溢出语义"]
                },
                trace_comporg_ieee754: {
                    title: "IEEE 754浮点数标准",
                    chain: ["科学计数法·符号S+阶码E+尾数M", "阶码移码·隐藏位1.·精度vs范围", "0.1+0.2≠0.3·浮点精度损失", "金融系统·定点数替代方案", "GPU计算·FP16/FP32/FP64精度选择"]
                },
                trace_comporg_arithmetic: {
                    title: "定点数运算",
                    chain: ["补码加减·OF溢出判断", "Booth乘法·加减交替除法", "ALU的微操作序列", "CPU执行单元设计·硬件乘法器", "Verilog实现·数字IC前端设计"]
                },
                trace_comporg_alu: {
                    title: "算术逻辑单元（ALU）",
                    chain: ["全加器→串行进位→先行进位CLA", "组合逻辑·功能选择·状态标志", "CPU的核心运算部件", "数字逻辑·VHDL/Verilog实现", "芯片设计·华为海思·处理器核心"]
                },
                trace_comporg_mem_hierarchy: {
                    title: "存储层次结构",
                    chain: ["寄存器→L1→L2→L3→主存→磁盘", "金字塔·上层是下层缓存", "SRAM(快贵)vs DRAM(慢便宜)", "系统性能优化·数据局部性", "芯片架构·存储系统设计"]
                },
                trace_comporg_ram_rom: {
                    title: "RAM与ROM",
                    chain: ["SRAM(6晶体管)·DRAM(1T1C需刷新)", "MROM→PROM→EPROM→EEPROM→Flash", "不同类型存储器的应用场景", "SSD和U盘的Flash技术", "嵌入式·固件存储与内存选型"]
                },
                trace_comporg_cache: {
                    title: "Cache映射方式",
                    chain: ["直接映射/全相联/组相联", "程序局部性原理·时间/空间局部性", "高性能计算优化·Cache友好代码", "系统架构师·缓存设计", "游戏引擎开发·内存访问模式优化"]
                },
                trace_comporg_virtual_memory: {
                    title: "虚拟存储器与页表",
                    chain: ["虚拟地址→TLB→页表→物理地址", "页表项·有效位/修改位/权限位", "每个程序独占地址空间·隔离保护", "操作系统内核·内存管理子系统", "Linux内核开发·缺页处理"]
                },
                trace_comporg_replacement: {
                    title: "页面置换算法",
                    chain: ["FIFO(简单但有Belady异常)", "LRU(最优但硬件代价大)", "CLOCK(第二次机会·Linux实用)", "操作系统内核·页面回收", "Redis内存淘汰策略·LRU变种"]
                },
                trace_comporg_inst_format: {
                    title: "指令格式",
                    chain: ["操作码OP+地址码A·指令编码", "定长vs变长·RISCvsCISC", "汇编语言·机器码生成", "编译器后端·代码生成", "逆向工程·反汇编分析"]
                },
                trace_comporg_addressing: {
                    title: "寻址方式",
                    chain: ["立即/直接/间接/寄存器/变址寻址", "基址寻址=重定位·变址寻址=数组", "相对寻址=PC+偏移·分支指令", "汇编语言·数组与指针的底层实现", "二进制安全·ROP攻击利用寻址"]
                },
                trace_comporg_cisc_risc: {
                    title: "CISC与RISC",
                    chain: ["x86(CISC)·ARM/MIPS/RISC-V(RISC)", "Load/Store架构·等长指令·流水线友好", "外CISC内RISC·微操作译码", "芯片设计工程师·华为海思/ARM", "RISC-V自主可控·中国芯战略"]
                },
                trace_comporg_execution: {
                    title: "指令执行过程",
                    chain: ["取指FE→间址IND→执行EX→中断INT", "PC→MAR→MDR→IR·数据流动", "每条指令结束检查中断", "CPU微架构设计·指令调度", "芯片验证工程师·时序分析"]
                },
                trace_comporg_datapath: {
                    title: "CPU数据通路",
                    chain: ["ALU+寄存器组+多路选择器+总线", "单总线→双总线→三总线·速度vs成本", "控制信号选通数据流", "CPU核心架构设计·数据路径优化", "芯片设计工程师·华为海思麒麟"]
                },
                trace_comporg_inst_cycle: {
                    title: "指令周期",
                    chain: ["取指→间址→执行→中断·四阶段", "微操作序列·时序控制", "CPU的\u201C心跳\u201D节奏", "嵌入式·实时系统中断响应", "操作系统·进程调度时机"]
                },
                trace_comporg_microcode: {
                    title: "微程序控制器",
                    chain: ["机器指令→微程序→微指令→微命令", "Wilkes模型·控存CM", "硬布线(快)vs微程序(灵活)", "CISC(x86)用微程序·RISC用硬布线", "CPU控制器设计·微架构实现"]
                },
                trace_comporg_pipeline: {
                    title: "指令流水线",
                    chain: ["IF/ID/EX/MEM/WB·五级经典流水", "流水线加速比≈k·理想IPC=1", "CPU性能优化·指令级并行", "RISC处理器设计·流水线深度优化", "芯片设计工程师·Intel/ARM/华为海思"]
                },
                trace_comporg_hazards: {
                    title: "流水线冒险",
                    chain: ["结构冒险(加硬件)·数据冒险(转发)", "控制冒险(分支预测)·Load冒险(bubble)", "CPU设计核心难题·三种冲突", "Spectre/Meltdown·侧信道漏洞", "芯片安全·架构级防御设计"]
                },
                trace_comporg_bus_structure: {
                    title: "总线分类与结构",
                    chain: ["数据总线DB+地址总线AB+控制总线CB", "片内/系统/通信三级总线", "总线带宽=宽度×频率", "PCIe/USB·高速串行总线", "硬件系统设计·主板架构"]
                },
                trace_comporg_arbitration: {
                    title: "总线仲裁",
                    chain: ["链式查询·计数器定时·独立请求", "集中式vs分布式仲裁", "多设备共享总线·冲突解决", "SoC片上互联·AXI/AMBA总线", "芯片后端设计·总线架构"]
                },
                trace_comporg_io_modes: {
                    title: "I/O控制方式",
                    chain: ["程序查询→程序中断→DMA·逐步解放CPU", "中断开销vs DMA初始化成本", "磁盘读写·网卡收包·音频播放", "Linux驱动开发·中断+DMA编程", "嵌入式·实时数据采集系统"]
                },
                trace_comporg_interrupt: {
                    title: "中断系统",
                    chain: ["中断请求→判优→响应→ISR→返回", "中断屏蔽字·嵌套中断", "CPU在每条指令结束后检查中断", "操作系统·中断处理子系统", "嵌入式开发·中断向量表配置"]
                },
                // ===== 操作系统溯源链条 =====
                trace_os_concept: {
                    title: "操作系统的概念与功能",
                    chain: ["OS定义与四大功能", "操作系统内核架构", "Linux内核源码学习", "系统软件工程师", "云计算架构师"]
                },
                trace_os_syscall: {
                    title: "系统调用与内核",
                    chain: ["系统调用（用户态→核心态）", "操作系统内核开发", "Linux系统调用表(sys_call_table)", "系统软件工程师", "安全工程师(syscall hook)"]
                },
                trace_os_interrupt: {
                    title: "中断与异常",
                    chain: ["中断与异常处理机制", "中断向量表与ISR", "设备驱动开发", "嵌入式系统开发", "物联网/IoT工程师"]
                },
                trace_os_types: {
                    title: "操作系统的分类与发展",
                    chain: ["批处理→分时→实时OS", "现代OS（Linux/Windows/macOS）", "微内核vs宏内核架构", "系统架构师", "鸿蒙/RTOS开发者"]
                },
                trace_os_proc_state: {
                    title: "进程的状态转换",
                    chain: ["进程三态/五态模型", "进程调度算法", "操作系统内核开发", "系统软件工程师", "Linux内核开发者"]
                },
                trace_os_pcb: {
                    title: "进程控制块（PCB）",
                    chain: ["PCB结构与上下文切换", "进程调度与切换", "操作系统内核实现", "系统软件工程师", "性能优化工程师"]
                },
                trace_os_thread: {
                    title: "线程与多线程模型",
                    chain: ["线程模型（用户级/内核级）", "多线程并发编程", "pthread/Java Thread/Goroutine", "后端开发工程师", "高并发系统设计"]
                },
                trace_os_ipc: {
                    title: "进程通信IPC",
                    chain: ["管道/消息队列/共享内存", "分布式系统通信", "Redis消息队列/Kafka", "后端开发工程师", "微服务架构师"]
                },
                trace_os_sync: {
                    title: "进程同步与互斥",
                    chain: ["临界区与锁机制", "并发编程", "Java synchronized/ReentrantLock", "后端开发工程师", "多线程安全设计"]
                },
                trace_os_semaphore: {
                    title: "信号量机制（P/V操作）",
                    chain: ["信号量与P/V操作", "并发编程中的锁机制", "Java synchronized/ReentrantLock", "后端开发工程师", "高并发系统设计"]
                },
                trace_os_classic_sync: {
                    title: "经典同步问题",
                    chain: ["生产者消费者/读者写者/哲学家进餐", "并发设计模式", "分布式系统一致性协议", "后端架构师", "并发系统设计师"]
                },
                trace_os_sched_concept: {
                    title: "调度的基本概念与指标",
                    chain: ["调度指标（周转/等待/响应）", "OS进程调度器实现", "Linux CFS调度器", "系统软件工程师", "云计算资源调度"]
                },
                trace_os_sched_algo: {
                    title: "调度算法",
                    chain: ["FCFS/SJF/RR/MLFQ调度", "操作系统的调度策略", "Linux CFS/Nginx连接调度", "后端开发工程师", "负载均衡算法设计"]
                },
                trace_os_deadlock_concept: {
                    title: "死锁的概念与产生条件",
                    chain: ["死锁四个必要条件", "数据库事务中的锁", "MySQL InnoDB死锁检测", "DBA数据库管理员", "后端开发工程师"]
                },
                trace_os_banker: {
                    title: "死锁预防与避免（银行家算法）",
                    chain: ["死锁预防与银行家算法", "数据库事务管理", "分布式锁与一致性", "后端开发工程师", "金融系统交易设计"]
                },
                trace_os_deadlock_detect: {
                    title: "死锁检测与解除",
                    chain: ["死锁检测（等待图化简）", "数据库死锁检测机制", "MySQL/PostgreSQL死锁日志", "DBA数据库管理员", "后端系统稳定性保障"]
                },
                trace_os_mem_concept: {
                    title: "内存管理的概念",
                    chain: ["内存分配/回收/保护/共享", "操作系统内存管理子系统", "内存池/C库malloc实现", "系统软件工程师", "嵌入式内存优化"]
                },
                trace_os_paging: {
                    title: "分页存储管理",
                    chain: ["分页与页表映射", "MMU内存管理单元", "虚拟内存实现", "系统架构师", "CPU设计工程师"]
                },
                trace_os_segment: {
                    title: "分段存储管理",
                    chain: ["分段与段表映射", "x86段式内存管理", "内存保护与隔离", "安全工程师", "操作系统安全设计"]
                },
                trace_os_segpage: {
                    title: "段页式存储管理",
                    chain: ["段页式=段号→页号→物理地址", "x86分段+分页双重映射", "现代CPU架构设计", "CPU架构师", "硬件虚拟化设计"]
                },
                trace_os_virtual: {
                    title: "虚拟内存与页面置换算法",
                    chain: ["虚拟内存与页面置换", "内存管理单元(MMU)", "现代操作系统的基石", "系统架构师", "高性能计算工程师"]
                },
                trace_os_thrashing: {
                    title: "抖动与工作集",
                    chain: ["系统抖动(Thrashing)", "工作集模型(Working Set)", "内存压力下的性能优化", "性能工程师", "SRE运维工程师"]
                },
                trace_os_file_concept: {
                    title: "文件与文件系统",
                    chain: ["文件系统(inode/FCB)", "Linux VFS虚拟文件系统", "存储系统设计", "存储工程师", "分布式文件系统(GlusterFS/Ceph)"]
                },
                trace_os_file_dir: {
                    title: "文件目录结构",
                    chain: ["目录结构(树形/非循环图)", "硬链接与软链接", "Linux文件系统管理", "DevOps运维工程师", "系统管理员"]
                },
                trace_os_file_alloc: {
                    title: "文件分配方式",
                    chain: ["连续/链接/索引分配", "EXT4/XFS文件系统实现", "数据库存储引擎设计", "存储工程师", "InnoDB/LevelDB开发者"]
                },
                trace_os_file_free: {
                    title: "空闲空间管理",
                    chain: ["位示图/成组链接法", "文件系统格式化与空间管理", "磁盘分区与LVM", "DevOps运维工程师", "存储容量管理"]
                },
                trace_os_disk: {
                    title: "磁盘调度算法",
                    chain: ["FCFS/SSTF/SCAN/C-SCAN", "I/O调度器(Linux BFQ/mq-deadline)", "SSD FTL闪存转换层", "存储工程师", "数据库I/O优化"]
                },
                trace_os_io_concept: {
                    title: "I/O管理概述",
                    chain: ["I/O设备分类与分层", "设备驱动开发", "Linux设备驱动模型", "驱动工程师", "嵌入式I/O开发"]
                },
                trace_os_io_ctrl: {
                    title: "I/O控制方式",
                    chain: ["程序查询→中断→DMA→通道", "高性能I/O（epoll/io_uring）", "网络服务器架构", "后端开发工程师", "高并发网络服务设计"]
                },
                trace_os_buffer: {
                    title: "缓冲技术",
                    chain: ["单缓冲/双缓冲/环形缓冲", "缓冲区缓存(Buffer Cache)", "Page Cache与I/O性能", "后端开发工程师", "数据库Buffer Pool设计"]
                },
                trace_os_spooling: {
                    title: "SPOOLing系统",
                    chain: ["假脱机(SPOOLing)", "打印队列与任务调度", "消息队列(异步解耦)", "后端开发工程师", "异步任务系统设计"]
                },

                // ===== 计算机网络溯源链条（6章·31个知识点） =====
                // 第一章：概述
                trace_network_edge_core: {
                    title: "互联网的组成与边缘",
                    chain: ["边缘部分·所有终端设备(PC/手机/IoT)", "核心部分·路由器+交换机网状互联", "C/S架构·P2P对等网", "全栈开发·微服务架构设计", "网络工程师·企业网络规划"]
                },
                trace_network_switching: {
                    title: "电路交换与分组交换",
                    chain: ["电路交换·独占资源·建立→传输→释放", "分组交换·存储转发·统计复用", "TCP/IP协议栈·互联网基石", "网络工程师·路由交换配置", "后端开发·网络编程(socket)"]
                },
                trace_network_classification: {
                    title: "计算机网络的分类",
                    chain: ["PAN→LAN→MAN→WAN按范围分类", "星型·总线·环型·网状拓扑结构", "广播式·点对点式传输技术", "网络架构师·拓扑设计选型", "云计算·VPC虚拟网络规划"]
                },
                trace_network_metrics: {
                    title: "性能指标",
                    chain: ["速率·带宽·吞吐量三指标", "四大时延：发送·传播·处理·排队", "时延带宽积·RTT往返时间", "SRE运维工程师·性能监控", "Web性能优化·CDN加速策略"]
                },
                trace_network_architecture: {
                    title: "OSI七层与TCP/IP四层",
                    chain: ["OSI七层：物·链·网·运·会·表·应", "TCP/IP四层：接口·网际·运输·应用", "协议栈分层设计思想·封装解封", "网络架构师·协议标准化设计", "后端开发·HTTP/3(QUIC)协议演进"]
                },

                // 第二章：物理层
                trace_network_datacom: {
                    title: "数据通信基础",
                    chain: ["数字信号vs模拟信号·码元与波特率", "编码技术·NRZ/曼彻斯特/差分曼彻斯特", "信道容量·信号传输模型", "通信工程师·物理层调试", "物联网·传感器数据传输协议"]
                },
                trace_network_nyquist_shannon: {
                    title: "奈氏准则与香农定理",
                    chain: ["奈氏准则·无噪声·C=2Wlog2V", "香农定理·有噪声·C=Wlog2(1+S/N)", "带宽与信噪比的工程权衡", "通信系统设计·调制与编码", "WiFi/5G/光纤的理论速率极限"]
                },
                trace_network_media: {
                    title: "传输介质",
                    chain: ["双绞线·Cat5e/Cat6/Cat7演进", "光纤·单模/多模·全反射原理", "同轴电缆·无线介质(微波/红外)", "网络工程·综合布线系统设计", "数据中心·光纤互联架构选型"]
                },
                trace_network_multiplexing: {
                    title: "信道复用技术",
                    chain: ["FDM频分复用·TDM时分复用", "WDM波分复用·DWDM密集波分", "CDMA码分复用·3G移动通信核心", "通信工程师·复用设备配置", "光纤通信·DWDM长距传输系统"]
                },

                // 第三章：数据链路层
                trace_network_framing: {
                    title: "封装成帧与透明传输",
                    chain: ["帧定界·字节计数/字符填充/比特填充", "透明传输·转义与比特填充机制", "HDLC/PPP帧格式标准", "嵌入式开发·串口协议帧设计", "协议栈开发·链路层帧处理实现"]
                },
                trace_network_crc: {
                    title: "差错检测·CRC循环冗余校验",
                    chain: ["CRC原理·模2除法·生成多项式", "FCS帧检验序列·检错能力", "CRC-32(以太网)·CRC-16(USB/蓝牙)", "数据完整性保护机制", "后端开发·TCP/UDP校验和对比"]
                },
                trace_network_csmacd: {
                    title: "CSMA/CD协议",
                    chain: ["先听后发·边发边听·碰撞即停", "二进制指数退避·争用期2τ", "以太网共享信道·碰撞域概念", "网络工程师·全双工交换机配置", "无线网络·CSMA/CA机制对比"]
                },
                trace_network_ethernet: {
                    title: "以太网MAC层",
                    chain: ["MAC地址·48bit·OUI+厂商ID", "以太网V2帧格式·46-1500B", "10BASE-T→100G以太网演进史", "网络工程师·MAC地址管理策略", "嵌入式开发·网卡驱动MAC层"]
                },
                trace_network_switch: {
                    title: "交换机与MAC地址表",
                    chain: ["交换机自学习·源MAC→端口映射", "定向转发·泛洪·过滤三种模式", "MAC地址表老化机制·存储转发", "网络工程师·VLAN+交换机配置", "SDN·OpenFlow流表转发"]
                },
                trace_network_arp: {
                    title: "ARP地址解析协议",
                    chain: ["ARP·广播请求+单播响应", "IP→MAC映射·ARP缓存表", "ARP欺骗·中间人攻击原理", "网络安全·DAI动态ARP检测", "网络工程师·静态ARP绑定配置"]
                },

                // 第四章：网络层
                trace_network_ip: {
                    title: "IP协议与IP地址",
                    chain: ["IPv4·32bit·A/B/C/D/E分类编址", "特殊IP(环回/私有/广播)·NAT", "IP数据报首部·TTL·分片与重组", "IPv6·128bit·简化首部·更大空间", "网络工程师·IP地址规划设计"]
                },
                trace_network_subnet: {
                    title: "子网划分与CIDR",
                    chain: ["子网掩码·借主机位生子网", "CIDR无类域间路由·斜线记法", "路由聚合·超网·最长前缀匹配", "网络工程师·VLAN+IP子网设计", "云网络·VPC子网规划(AWS/Azure)"]
                },
                trace_network_icmp: {
                    title: "ICMP协议",
                    chain: ["ICMP·差错报告+网络探询", "Ping·回送请求/回答·RTT测量", "Traceroute·TTL递增追踪路径", "网络运维工程师·故障诊断", "后端开发·服务健康检查(health check)"]
                },
                trace_network_rip: {
                    title: "RIP距离向量路由协议",
                    chain: ["RIP·跳数度量·最大15跳限制", "Bellman-Ford算法·30s周期更新", "毒性逆转·水平分割·慢收敛问题", "网络工程师·小型网络RIP配置", "SDN·集中式路由与传统路由对比"]
                },
                trace_network_ospf: {
                    title: "OSPF链路状态路由协议",
                    chain: ["链路状态协议·LSDB全网拓扑", "Dijkstra SPF算法·最短路径树", "分层Area·DR/BDR·Hello协议", "网络架构师·园区网OSPF设计", "数据中心·Spine-Leaf架构路由"]
                },
                trace_network_bgp: {
                    title: "BGP边界网关协议",
                    chain: ["AS自治系统·域间路由选路", "路径向量·AS Path·策略优先", "eBGP/iBGP·路由反射器", "网络架构师·运营商BGP网络", "云网络·BGP Anycast高可用"]
                },

                // 第五章：传输层
                trace_network_tcp_segment: {
                    title: "TCP报文段格式",
                    chain: ["20B固定首部·端口·序号·确认号", "6大标志位·URG/ACK/PSH/RST/SYN/FIN", "窗口大小·检验和·紧急指针选项", "协议栈开发·TCP状态机实现", "后端开发·Socket编程基础"]
                },
                trace_network_tcp_handshake: {
                    title: "TCP三次握手与四次挥手",
                    chain: ["SYN→SYN+ACK→ACK三次握手建立连接", "FIN→ACK→FIN→ACK四次挥手释放", "TCP 11种状态变迁·TIME_WAIT 2MSL", "后端开发·高并发连接池优化", "网络安全·SYN Flood攻击防护"]
                },
                trace_network_flow_ctrl: {
                    title: "TCP流量控制（滑动窗口）",
                    chain: ["滑动窗口·接收方通告rwnd", "零窗口问题·持续定时器探测", "窗口扩大因子·高速网络适配", "后端开发·长连接Keep-Alive优化", "SRE·网络吞吐量瓶颈诊断"]
                },
                trace_network_congestion: {
                    title: "TCP拥塞控制算法",
                    chain: ["慢启动→拥塞避免→快重传→快恢复", "Tahoe·Reno·CUBIC算法演进史", "BBR算法·基于带宽和RTT建模", "SRE·网络拥塞根因分析", "后端开发·高吞吐系统参数调优"]
                },
                trace_network_udp: {
                    title: "UDP协议",
                    chain: ["无连接·不可靠·首部仅8B", "UDP vs TCP·实时性优先场景", "DNS查询·音视频流·在线游戏", "后端开发·游戏服务器·QUIC协议", "音视频工程师·WebRTC/RTMP流媒体"]
                },

                // 第六章：应用层
                trace_network_dns: {
                    title: "DNS域名解析系统",
                    chain: ["域名→IP·分布式层次数据库", "递归查询+迭代查询·根→顶级→权威", "A/AAAA/CNAME/MX/NS/TXT记录", "DevOps·DNS+CDN加速配置", "后端开发·服务发现(Consul/Etcd)"]
                },
                trace_network_http: {
                    title: "HTTP协议与状态码",
                    chain: ["HTTP/1.1·持久连接·管线化·队头阻塞", "HTTP/2·二进制分帧·多路复用·HPACK", "HTTP/3·QUIC·0-RTT·改进传输层", "前端开发·资源加载性能优化", "后端开发·RESTful API设计规范"]
                },
                trace_network_https: {
                    title: "HTTPS与TLS安全握手",
                    chain: ["TLS 1.2握手·ClientHello→ServerHello", "证书链验证·对称+非对称混合加密", "TLS 1.3·1-RTT·前向保密·0-RTT", "前端开发·HTTPS证书部署配置", "安全工程师·SSL/TLS安全审计"]
                },
                trace_network_ftp: {
                    title: "FTP文件传输协议",
                    chain: ["FTP双连接·控制21端口+数据20端口", "主动模式(PORT)·被动模式(PASV)", "FTPS加密·SFTP替代方案", "全栈开发·大文件上传下载实现", "运维工程师·FTP服务器部署"]
                },
                trace_network_smtp: {
                    title: "SMTP与电子邮件系统",
                    chain: ["SMTP发邮件·25端口·命令/响应模型", "POP3/IMAP收邮件·本地vs服务器存储", "MIME·附件·HTML邮件扩展", "全栈开发·邮件发送服务集成", "运维·SPF+DKIM+DMARC防钓鱼"]
                },

                // ===== 数据库原理与应用（6章·27个知识点） =====
                // 第一章：数据库系统概述
                trace_db_overview_concept: {
                    title: "数据库基本概念",
                    chain: ["数据库(DB)·数据库管理系统(DBMS)·数据库系统(DBS)", "MySQL/PostgreSQL/Oracle/SQL Server", "后端CRUD·数据分析SQL", "后端开发·数据分析师", "全栈工程师·系统架构师"]
                },
                trace_db_overview_model: {
                    title: "数据模型",
                    chain: ["层次模型(树)·网状模型(图)·关系模型(表)", "关系型数据库(MySQL/PostgreSQL)·NoSQL(MongoDB/Redis)", "数据库选型·业务建模", "后端开发·系统架构师", "数据库内核研发工程师"]
                },
                trace_db_overview_structure: {
                    title: "数据库系统的结构",
                    chain: ["外模式(视图)·模式(表)·内模式(物理存储)", "逻辑独立性·物理独立性·分层解耦", "视图封装·权限控制·ORM映射", "后端开发·DBA", "企业级应用架构设计"]
                },
                trace_db_overview_dba: {
                    title: "数据库管理员的职责",
                    chain: ["DBA·数据库守夜人", "慢查询分析·索引优化·备份恢复·安全管理·容量规划·高可用", "Percona Toolkit·mysqldump·监控告警", "DBA·SRE·性能工程师", "数据库运维专家"]
                },

                // 第二章：关系数据库基础
                trace_db_rel_model: {
                    title: "关系模型",
                    chain: ["元组·属性·域·候选码·主键·外键", "关系代数·关系演算·SQL", "数据库表设计·范式化", "后端开发·数据分析师", "数据库架构师"]
                },
                trace_db_rel_integrity: {
                    title: "关系完整性约束",
                    chain: ["实体完整性·参照完整性·用户定义完整性", "PRIMARY KEY·FOREIGN KEY·CHECK·触发器", "数据质量·业务规则保障", "后端开发·DBA", "金融系统·高安全系统设计"]
                },
                trace_db_rel_algebra: {
                    title: "关系代数",
                    chain: ["选择σ·投影π·连接⋈·除÷·并∪·差−·笛卡尔积×", "SQL查询优化·代数等价变换", "查询优化器·执行计划重写", "后端开发·数据库内核开发", "高级SQL开发·数据库性能专家"]
                },
                trace_db_rel_calculus: {
                    title: "关系演算",
                    chain: ["元组关系演算·域关系演算·谓词逻辑", "SQL声明式设计理念·NOT EXISTS编程范式", "形式化查询验证·数据库理论", "数据库理论研究者", "查询语言设计者"]
                },

                // 第三章：SQL语言
                trace_db_sql_ddl: {
                    title: "DDL数据定义",
                    chain: ["CREATE/ALTER/DROP·数据库对象定义", "表结构设计·约束定义·索引创建", "数据建模·版本迁移", "后端开发·DBA", "DevOps·数据库CI/CD"]
                },
                trace_db_sql_dml: {
                    title: "DML数据操纵",
                    chain: ["INSERT/UPDATE/DELETE·数据增删改", "批量插入·子查询插入·安全更新", "ORM·数据迁移脚本", "后端开发", "全栈开发·数据工程师"]
                },
                trace_db_sql_dql: {
                    title: "DQL数据查询",
                    chain: ["SELECT·FROM→WHERE→GROUP BY→HAVING→ORDER BY→LIMIT", "慢查询分析·EXPLAIN执行计划", "报表系统·数据分析", "后端开发·数据分析师", "BI工程师·数据科学家"]
                },
                trace_db_sql_join: {
                    title: "连接查询",
                    chain: ["INNER JOIN(交集)·LEFT JOIN(左全留)·RIGHT JOIN·自连接", "多表关联查询优化·索引设计", "报表·ETL数据抽取", "后端开发·数据工程师", "大数据开发·数据仓库"]
                },
                trace_db_sql_subquery: {
                    title: "嵌套子查询与聚合函数",
                    chain: ["标量子查询·EXISTS·NOT EXISTS·IN·ANY/ALL", "双重NOT EXISTS=关系代数÷·查询优化", "复杂业务逻辑·报表统计", "后端开发·数据分析师", "高级SQL开发者"]
                },
                trace_db_sql_view_index: {
                    title: "视图与索引",
                    chain: ["视图(View·虚拟表)·B+树索引·最左前缀原则", "索引覆盖·回表·索引下推·聚簇/非聚簇索引", "慢查询优化·性能调优", "DBA·后端开发·性能工程师", "高并发系统·秒杀系统设计"]
                },

                // 第四章：数据库设计
                trace_db_design_er: {
                    title: "E-R图与实体联系模型",
                    chain: ["实体(矩形)·属性(椭圆)·联系(菱形)·1:1/1:N/M:N", "概念模型→关系模式转换·外键放置原则", "需求分析·数据建模·系统设计", "系统架构师·DBA", "企业级系统设计师"]
                },
                trace_db_design_normal: {
                    title: "规范化理论",
                    chain: ["1NF(原子列)→2NF(无部分依赖)→3NF(无传递依赖)→BCNF", "函数依赖·Armstrong公理·属性闭包", "表设计·消除数据冗余·更新异常", "系统架构师·DBA", "数据库设计专家"]
                },
                trace_db_design_denormal: {
                    title: "反规范化与性能权衡",
                    chain: ["冗余列·汇总表·视图表·读多写少", "空间换时间·缓存策略·一致性补偿", "高并发读·报表系统·详情页优化", "后端开发·性能工程师", "高流量系统架构师"]
                },
                trace_db_design_steps: {
                    title: "数据库设计步骤",
                    chain: ["需求分析→概念设计(E-R图)→逻辑设计(关系模式)→物理设计→实施→维护", "迭代设计·数据字典·元数据管理", "软件工程·项目管理", "系统架构师·技术Leader", "技术总监·CTO"]
                },

                // 第五章：事务与并发控制
                trace_db_tx_acid: {
                    title: "事务的基本概念与ACID特性",
                    chain: ["原子性(UNDO)·一致性·隔离性(MVCC)·持久性(REDO)", "银行转账·订单支付·双十一秒杀", "金融系统·电商系统·分布式事务", "后端开发·分布式系统工程师", "金融科技·支付系统架构师"]
                },
                trace_db_tx_lock: {
                    title: "封锁机制",
                    chain: ["共享锁(S锁·读锁)·排他锁(X锁·写锁)·意向锁·行锁/表锁", "锁相容矩阵·SELECT FOR UPDATE·悲观锁", "并发下单·库存扣减·防止超卖", "后端开发·高并发系统工程师", "电商系统·秒杀系统架构师"]
                },
                trace_db_tx_2pl: {
                    title: "两阶段锁协议",
                    chain: ["扩展阶段(只加不放)·锁点·收缩阶段(只放不加)", "Strict 2PL·MySQL InnoDB实现·可串行化理论", "事务调度·并发正确性保证", "数据库内核开发", "分布式数据库·分布式事务中间件开发"]
                },
                trace_db_tx_isolation: {
                    title: "隔离级别",
                    chain: ["读未提交→读已提交→可重复读→可串行化", "脏读·不可重复读·幻读·MVCC快照读", "MySQL InnoDB默认可重复读·Oracle默认读已提交", "后端开发·DBA", "分布式系统·事务消息·TCC·Saga"]
                },
                trace_db_tx_deadlock: {
                    title: "死锁与活锁",
                    chain: ["死锁四必要条件·等待图环检测·InnoDB自动回滚", "一次封锁法·顺序封锁法·超时法", "高并发锁竞争·事务重试策略", "后端开发·高并发工程师", "分布式系统·分布式锁设计"]
                },

                // 第六章：数据库恢复与安全
                trace_db_rec_failure: {
                    title: "故障恢复",
                    chain: ["事务故障·系统故障·介质故障·REDO/UNDO·检查点", "WAL(Write-Ahead Logging)·binlog·Aries算法", "备份恢复·高可用·灾难恢复", "DBA·SRE", "金融级数据库·异地容灾架构师"]
                },
                trace_db_rec_grant: {
                    title: "权限管理",
                    chain: ["GRANT/REVOKE·角色(Role)·最小权限原则·级联回收", "user表·db表·tables_priv·columns_priv", "安全合规·SOX·GDPR", "DBA·安全工程师", "信息安全专家·CISO"]
                },
                trace_db_rec_audit: {
                    title: "数据库审计",
                    chain: ["登录审计·操作审计·权限变更审计·触发器自动记录", "异常检测·合规报告·安全事件追溯", "数据安全法·等保2.0·安全运维", "DBA·安全工程师", "安全审计师·合规专家"]
                },
                trace_db_rec_injection: {
                    title: "SQL注入与防护",
                    chain: ["数字型注入·UNION注入·盲注·堆叠注入(OWASP TOP 1)", "参数化查询(PreparedStatement)·WAF·ORM·最小权限", "Web安全·渗透测试·CTF", "后端开发·安全工程师", "白帽黑客·安全架构师"]
                },

                // ===== 编译原理溯源链条（5章·22个知识点） =====
                // 第一章：编译系统概述
                trace_compiler_workflow: {
                    title: "编译程序的工作流程",
                    chain: ["源程序→词法分析(Token流)→语法分析(语法树)→语义分析(带注解语法树)→中间代码生成→代码优化→目标代码生成", "编译五(七)阶段流水线", "GCC/LLVM·工业级编译器框架", "编译器工程师", "从零手写编译器·TinyC到Go语言的自举编译"]
                },
                trace_compiler_vs_interpreter: {
                    title: "编译与解释的区别",
                    chain: ["编译=翻译整本书→离线生成机器码·执行快", "解释=逐句翻译→边读边执行·灵活", "JIT(Just-In-Time)=热点代码运行中编译(Java HotSpot/V8 TurboFan)", "Python JavaScript Java虚拟机工程师", "V8引擎·JVM HotSpot优化·WebAssembly编译器"]
                },
                trace_compiler_structure: {
                    title: "编译程序的结构（前端/中端/后端）",
                    chain: ["前端=语言相关·词法+语法+语义→AST", "中端=IR相关·中间表示+平台无关优化", "后端=目标相关·指令选择+寄存器分配+平台优化", "编译器架构设计·LLVM/GCC二次开发", "多语言前端复用中后端(如Swift/Kotlin共用LLVM后端)"]
                },
                trace_compiler_bootstrap: {
                    title: "T型图与自举",
                    chain: ["T型图=源语言·目标语言·实现语言·三维描述编译过程", "自举(Bootstrap)=用L语言写L编译器→先用低级语言实现最小集→再用最小集编译完整版", "Go 1.5用Go重写编译器·Rust编译器用Rust写", "编程语言设计者·编译器开发者", "理解自举→做DSL(领域特定语言)需要自动生成代码"]
                },
                // 第二章：词法分析
                trace_compiler_regex: {
                    title: "正则表达式（RE）与词法分析",
                    chain: ["正则表达式=字符模式描述语言·|(或)·*(星闭包)·连接(三大基本运算)", "RE→Thompson构造法→NFA→子集构造法→DFA→词法分析器", "LEX/Flex工具自动生成词法分析器C代码", "IDE语法高亮·文本搜索·爬虫正则匹配", "前端开发/后端日志解析·任何需要文本处理的场景"]
                },
                trace_compiler_fa: {
                    title: "有限自动机（NFA与DFA）",
                    chain: ["DFA=每状态·每输入→唯一后继(确定性)", "NFA=可以有ε-转移+多后继(非确定性)·更紧凑", "NFA状态数最坏=n·DFA可达2^n(子集构造指数爆炸)", "模式匹配引擎(如正则库re2)设计", "网络安全·入侵检测规则→NFA匹配"]
                },
                trace_compiler_subset: {
                    title: "子集构造法（NFA→DFA）",
                    chain: ["ε-闭包(ε-closure)·输入转移·子集构造迭代", "从NFA起始状态出发→对每个输入符号求子集→新状态→重复", "DFA状态数可能指数增长(2^n)→最小化后可降", "Lex/Flex工具内部算法", "编译器开发者·正则引擎开发"]
                },
                trace_compiler_dfa_min: {
                    title: "DFA的最小化",
                    chain: ["Hopcroft算法=按终态/非终态分割→迭代细化到稳定", "不可区分的状态合并→最小DFA唯一(同构意义下)", "O(n log n)时间复杂度", "编译器词法分析器优化·减小状态表", "嵌入式编译器·微控制器有限RAM也要跑词法"]
                },
                trace_compiler_lex_tool: {
                    title: "LEX/Flex工具",
                    chain: ["LEX .l文件=定义段(宏/RE名)+规则段(RE{动作})+用户代码段", "yytext=当前匹配字符串·yyleng=长度·yylval=传给语法分析的值", "Flex→生成C文件→编译→词法分析器", "编译器开发者·文本处理工具(如wc/awk增强版)", "手写词法vs用LEX→简单场景手写更快·复杂语言用工具省时"]
                },
                // 第三章：语法分析
                trace_compiler_cfg: {
                    title: "上下文无关文法（CFG）",
                    chain: ["CFG=四元组(N,T,P,S)·非终结符·终结符·产生式·开始符号", "推导(derive)=从开始符号→反复替换→终结符串=语言中的句子", "语法树=推导的图形表示·最左/最右推导", "编程语言语法定义(如C99标准用CFG定义语法)", "任何需要解析嵌套结构的场景(XML/JSON/配置文件)"]
                },
                trace_compiler_ll1: {
                    title: "LL(1)文法与自顶向下分析",
                    chain: ["LL(1)=从左扫描·最左推导·看1个符号", "FIRST(α)=α能推出的第一个终结符集合·FOLLOW(A)=跟在A后面的终结符集合", "预测分析表=非终结符×终结符→产生式", "递归下降分析器=每个非终结符对应一个函数", "手写解析器(JSON parser)·配置文件解析·DSL解释器"]
                },
                trace_compiler_left_recursion: {
                    title: "消除左递归与提取左公因子",
                    chain: ["直接左递归A→Aα|β→改写A→βA'·A'→αA'|ε", "间接左递归→拓扑排序非终结符→逐一代入消除", "左公因子A→αβ|αγ→提取A→αA'·A'→β|γ", "自顶向下分析的前提条件", "语法预处理·语法定义重构"]
                },
                trace_compiler_lr: {
                    title: "LR系列语法分析",
                    chain: ["LR(0)=看历史不看来来→项目集规范族·移进-归约冲突多", "SLR(1)=用FOLLOW集消减冲突·比LR(0)强", "LR(1)=往前看一个符号·项目分裂→状态数爆炸", "LALR(1)=合并同心LR(1)项目集→实用!YACC/Bison用", "编译器前端开发者·语法分析器设计"]
                },
                trace_compiler_yacc: {
                    title: "YACC/Bison工具",
                    chain: ["YACC .y文件=定义段(%token)+规则段(产生式{语义动作})+用户代码段·与LEX配合", "$$=左部属性值 $1 $2 $3=右部第1 2 3个符号属性值", "Bison是GNU版YACC→支持LALR(1)+GLR→生成C/C++/Java", "工业编译器前端(GCC曾用Bison·Ruby/MATLAB语法)", "快速原型编译器·课程设计用yacc/bison做计算器"]
                },
                // 第四章：语义分析与中间代码生成
                trace_compiler_sdt: {
                    title: "语法制导翻译（SDT）",
                    chain: ["语法制导定义(SDD)=每个文法符号关联属性·每个产生式关联语义规则", "综合属性=子节点计算父节点·S-属性定义=只有综合属性", "继承属性=父节点/兄弟节点传递·L-属性定义=自左向右结合", "类型推断·代码生成·属性文法", "编译器前端·类型系统设计"]
                },
                trace_compiler_tac: {
                    title: "三地址码与中间代码",
                    chain: ["三地址码=每条指令最多一个运算符+三个地址(两个源一个目标)·x=y op z", "四元式(op,arg1,arg2,result)·三元式(op,arg1,arg2)·间接三元式(三元式+间接指针)", "中间表示→跨平台编译→Java字节码(.class)·LLVM IR(.ll)·.NET CIL", "编译器/虚拟机开发者·语言设计者", "理解IR→理解编译优化·理解虚拟机·做语言互操作"]
                },
                trace_compiler_symbol_table: {
                    title: "符号表组织",
                    chain: ["符号表项=名字+类型+作用域+存储位置+其他属性", "作用域处理=哈希表+作用域栈(进入新作用域push→退出pop)", "分程序结构→最近嵌套作用域原则(顺序查链)", "IDE代码补全·重构工具(符号查找依赖符号表)", "编译前端·静态分析工具·语言服务器协议(LSP)"]
                },
                trace_compiler_type_check: {
                    title: "类型检查",
                    chain: ["静态类型检查=编译期检查(如C/Java/Rust)·早发现错误", "动态类型检查=运行期检查(如Python/JS)·更灵活", "类型等价=结构等价(结构相同即相同)vs名字等价(声明相同才相同)", "类型系统设计·泛型·类型推断", "静态分析·程序验证·安全编程语言"]
                },
                // 第五章：代码优化与目标代码生成
                trace_compiler_basic_block: {
                    title: "基本块与流图",
                    chain: ["基本块=最大连续顺序执行语句·入口语句=第一条/跳转目标/跳转后继", "流图=基本块为节点·跳转关系为边的有向图", "到达定值分析/活跃变量分析→基于流图的数据流分析", "编译器优化·静态分析·程序分析工具", "逆向工程·反编译工具"]
                },
                trace_compiler_local_opt: {
                    title: "局部优化技术",
                    chain: ["公共子表达式删除=E1=E2→复用·避免重复计算", "常量传播=变量替换为常量值→编译时计算常量表达式(常量折叠)", "死代码消除=删掉结果从不使用的代码", "任何编译器(GCC -O1/-O2·LLVM opt)·JIT编译器", "前端打包工具(tree shaking=死代码消除)"]
                },
                trace_compiler_loop_opt: {
                    title: "循环优化",
                    chain: ["代码外提(Loop-invariant)=循环不变计算移出循环·少重复执行", "强度削弱=用加代替乘·如i*4→每次加4·归纳变量优化", "循环展开=复制循环体n次→减少分支·提高流水线效率", "编译器-O3优化·高性能计算(HPC)", "游戏引擎·科学计算·DSP数字信号处理"]
                },
                trace_compiler_register: {
                    title: "寄存器分配与图着色",
                    chain: ["寄存器分配=把无限虚拟寄存器→映射到有限物理寄存器", "图着色算法=冲突图(变量→节点·同时活跃→边)→k色着色", "寄存器溢出(Spilling)=颜色不够→变量存入内存→load/store开销大", "编译器后端核心(GCC的IRA/LRA·LLVM的RegAlloc)", "嵌入式编译器·GPU着色器编译优化"]
                },
                trace_compiler_codegen: {
                    title: "目标代码生成",
                    chain: ["指令选择=IR操作→目标机指令序列(树覆盖法/Peephole优化)", "指令调度=重排指令顺序→减少流水线停顿→利用指令级并行", "代码生成三件套=指令选择+寄存器分配+指令调度", "编译器后端工程师·CPU厂商工具链(ARM GCC·x86 LLVM)", "嵌入式交叉编译·跨平台编译器"]
                },

                // ===== 软件工程溯源链条（5章·20个知识点） =====
                // 第一章：软件工程概述
                trace_softeng_ov_crisis: {
                    title: "软件危机与软件工程的诞生",
                    chain: ["软件危机·成本超预算/进度延迟/质量不达标/维护困难", "1968年NATO会议·软件工程概念正式提出", "工程化方法·系统化/规范化/可度量的软件开发范式", "软件工程师", "大中型软件系统的可靠交付保障"]
                },
                trace_softeng_ov_principles: {
                    title: "软件工程的基本原理",
                    chain: ["7条基本原理·严格计划管理/阶段评审/产品控制/新技术采用/持续改进/开发团队稳定", "软件过程管理(ISO 9000/CMMI成熟度模型)", "组织级软件能力与质量保障体系", "软件项目经理·技术主管", "大规模团队高效协作与交付管理"]
                },
                trace_softeng_ov_lifecycle: {
                    title: "软件生命周期模型",
                    chain: ["瀑布模型·需求→设计→编码→测试→维护(线性推进)", "增量模型·分模块迭代交付·螺旋模型·风险驱动+原型迭代", "敏捷宣言·个体交互>流程工具·工作软件>详尽的文档", "软件架构师·技术负责人", "根据项目选择合适模型·平衡风险与交付速度"]
                },
                trace_softeng_ov_agile: {
                    title: "敏捷开发与Scrum",
                    chain: ["敏捷开发·迭代与增量交付·响应变化优先于遵循计划", "Scrum·Product Backlog→Sprint计划→每日站会→评审→回顾", "ScrumMaster+产品负责人+开发团队三位一体角色分工", "互联网公司标准工作方式·敏捷教练", "两周一个Sprint·持续交付价值·快速响应市场变化"]
                },

                // 第二章：需求分析
                trace_softeng_req_elicitation: {
                    title: "需求获取方法",
                    chain: ["需求获取·访谈(一对一深入)·问卷(广覆盖量化)·原型法(低保真/高保真交互)", "需求分类·功能需求vs非功能需求(性能/安全/可用性)", "用户故事(User Story)·作为<角色>我想要<功能>以便<价值>", "需求分析师·产品经理", "把模糊的用户期望转化为可执行的产品需求"]
                },
                trace_softeng_req_dfd: {
                    title: "数据流图DFD",
                    chain: ["DFD四元素·外部实体(方框)/处理(圆圈)/数据流(箭头)/数据存储(双杠)", "分层DFD·顶层图(0层)→1层DFD→2层细化(逐层分解·数据守恒)", "结构化分析方法·自顶向下·逐步求精", "系统分析师", "梳理系统数据流向·识别输入输出和数据存储边界"]
                },
                trace_softeng_req_usecase: {
                    title: "用例图与用例描述",
                    chain: ["Actor(小人)与UseCase(椭圆)·系统边界(矩形框)·4种关系(关联/包含/扩展/泛化)", "include(必须执行·登录→验证密码)vs extend(可选扩展·下单→使用优惠券)", "用例描述模板·用例名/前置条件/后置条件/基本流/备选流", "需求分析师·系统架构师", "UML建模能力·将业务需求转为系统功能视图"]
                },
                trace_softeng_req_srs: {
                    title: "需求规格说明书SRS",
                    chain: ["SRS(Software Requirements Specification)·IEEE 830标准", "八大核心内容·引言/总体描述/功能需求/非功能需求/外部接口/数据定义/约束/附录", "需求质量标准·无歧义/完整性/可验证/一致性/可修改/可追踪", "需求分析师·项目经理", "需求冻结基线·交付团队和客户的合同依据"]
                },

                // 第三章：系统设计
                trace_softeng_ds_arch: {
                    title: "软件架构设计",
                    chain: ["分层架构(表示/业务/持久/数据库层)·关注点分离", "MVC(Model数据+View展示+Controller控制)·单向依赖", "微服务架构·独立部署/去中心化数据/轻量通信", "高级后端开发·系统架构师", "根据业务规模和技术栈选架构·高可用/可扩展/可维护"]
                },
                trace_softeng_ds_modular: {
                    title: "模块化设计",
                    chain: ["模块化·分解(大问题拆小)+抽象(接口隐蔽细节)·高内聚低耦合", "耦合度七级·无耦合→数据耦合→控制耦合→公共耦合→内容耦合(最坏)", "内聚度七级·功能内聚(最好)→偶然内聚(最差)", "高级软件工程师·架构师", "好的模块划分·改一个模块不影响其他·易维护易扩展"]
                },
                trace_softeng_ds_patterns: {
                    title: "设计模式GoF 23种",
                    chain: ["设计模式·可复用面向对象软件的设计经验·GoF四人帮·23种经典模式", "创建型(单例/工厂/建造者)·结构型(适配器/装饰器/代理)·行为型(观察者/策略/模板方法)", "开闭原则/单一职责/里氏替换/依赖倒置/接口隔离/迪米特·SOLID六大原则", "高级软件开发工程师·系统架构师", "写出可维护/可扩展/可复用的面向对象代码·设计思维的升华"]
                },
                trace_softeng_ds_database: {
                    title: "软件工程中的数据库设计",
                    chain: ["需求分析→概念设计(ER图·实体+属性+联系)→逻辑设计(ER→关系模式+规范化3NF)→物理设计(索引/分区/存储)", "反规范化权衡·读多写少可冗余(空间换时间)·写多读少严格范式", "ORM(对象关系映射)·Biz层→持久层的桥梁", "后端开发·数据库工程师", "设计高性能/高一致性的数据持久层·支撑业务稳定运行"]
                },

                // 第四章：软件测试
                trace_softeng_test_levels: {
                    title: "软件测试级别",
                    chain: ["单元测试(函数/方法级·开发写)→集成测试(模块间接口·测试组装)→系统测试(完整系统·整体验证)→验收测试(UAT·用户验收)", "测试V模型·左臂需求设计→右臂测试执行·每个阶段对应一级测试", "回归测试·修改后确认旧功能未受影响·自动化回归提高效率", "测试开发工程师(SDET)", "一级一级构建质量防线·越早发现缺陷成本越低"]
                },
                trace_softeng_test_whiteblack: {
                    title: "白盒测试与黑盒测试",
                    chain: ["黑盒测试·不关心内部结构·只检查功能·等价类划分/边界值/判定表/因果图", "白盒测试·分析源代码内部逻辑·语句覆盖→判定覆盖→条件覆盖→路径覆盖", "灰盒测试·结合两者·知道部分内部结构·同时检查功能+内部逻辑", "测试工程师·质量保证(QA)", "黑盒验功能·白盒验逻辑·互补策略保证软件质量"]
                },
                trace_softeng_test_cases: {
                    title: "测试用例设计方法",
                    chain: ["等价类划分·有效等价类(合法输入)vs无效等价类(非法输入)·一个等价类测一个代表", "边界值分析·min/min+/max-/max·缺陷往往出现在边界上·取边界值及其±1", "因果图法·输入条件(因)组合→输出结果(果)·→判定表·全组合覆盖", "测试工程师·质量保证(QA)", "用最少的测试用例覆盖最多的场景·高效发现缺陷"]
                },
                trace_softeng_test_auto: {
                    title: "回归测试与自动化测试",
                    chain: ["自动化测试·UI自动化(Selenium/Playwright)·接口自动化(Postman/JMeter)·单元自动化(xUnit/Jest)", "CI/CD流水线集成·Git Push→触发Pipeline→自动构建→自动测试→生成报告→部署", "回归测试策略·全量回归vs选择性回归·风险导向回归", "测试开发工程师(SDET)·DevOps工程师", "自动化保障质量·每次提交自动验证·快速反馈·降低人工回归成本"]
                },

                // 第五章：项目管理
                trace_softeng_mgmt_estimation: {
                    title: "软件项目估算",
                    chain: ["COCOMO模型·基本(规模→工作量E=a·KLOC^b)→中等(15个成本驱动因子)→详细(阶段分解)", "功能点FP=信息域计数×复杂度因子(简单/中等/复杂)·→编程语言→LOC→COCOMO", "类比估算(找相似项目参考)·三点估算(E=(O+4M+P)/6)·计划扑克(团队投票)", "项目经理(PM)", "合理估算是项目管理基石→避免拍脑袋定deadline→保障团队可持续节奏"]
                },
                trace_softeng_mgmt_gantt: {
                    title: "甘特图与WBS工作分解结构",
                    chain: ["WBS(Work Breakdown Structure)·100%原则(OBS组织分解+WBS字典)·工作包(80小时法则)", "甘特图·横轴时间/纵轴任务·里程碑菱形·箭头依赖·关键路径·浮动时间", "PERT网络图·活动节点+期望时间(三点·乐观+最可能+悲观)", "项目经理(PM)·技术主管", "拆解→排期→追踪→调整·让复杂项目可视化可控"]
                },
                trace_softeng_mgmt_risk: {
                    title: "软件风险管理",
                    chain: ["风险管理四步骤·识别(RBS风险分解结构)→分析(概率×影响矩阵→定性/定量/EMV)→应对(规避/转移/减轻/接受)→监控(残余风险/次生风险)", "十大常见风险·需求变更/人员流动/技术不可行/低估规模/进度压力/供应商问题", "风险储备·管理储备(未知风险)/应急储备(已知风险)/缓冲设定", "项目经理(PM)·项目总监", "主动管理不确定性·把'意外'变成'预案'·保障项目按计划交付"]
                },
                trace_softeng_mgmt_git: {
                    title: "Git工作流与版本控制",
                    chain: ["Git·分布式版本控制系统·每个clone=完整仓库·SHA-1内容寻址(Merkle DAG)", "Git Flow·Master+Develop+Feature+Release+Hotfix·五分支结构稳定发布", "GitHub Flow·单主分支+功能分支+PR审查·持续部署友好·互联网公司主流", "DevOps工程师·后端开发", "协同开发的核心·代码审查/版本追溯/持续集成·团队协作的基础设施"]
                },

                // ===== 算法设计与分析溯源链条（6章·30个知识点） =====
                // 第一章：算法分析基础
                trace_algo_complexity: {
                    title: "时间复杂度与空间复杂度",
                    chain: ["时间复杂度T(n)·基本运算次数随输入规模n的增长关系", "五大常见量级O(1)<O(log n)<O(n)<O(n log n)<O(n²)<O(2ⁿ)<O(n!)", "Codeforces/LeetCode刷题·超时判断·空间换时间权衡", "算法工程师·ACM竞赛选手", "从分析复杂度到设计高效算法·系统性能瓶颈定位"]
                },
                trace_algo_asymptotic: {
                    title: "渐近记号（O、Ω、Θ）",
                    chain: ["O(g(n))=f(n)存在c>0和n₀使f(n)≤c·g(n)对所有n≥n₀·上界", "Ω(g(n))=下界·Θ(g(n))=紧确界·O=最坏情况·Ω=最好情况", "算法论文·规范分析语言·《算法导论》CLRS标准表述", "理论计算机科学家·算法研究员", "严谨分析算法性能上限和下限·证明算法最优性"]
                },
                trace_algo_recurrence: {
                    title: "递推方程的求解",
                    chain: ["递推方程T(n)=aT(n/b)+f(n)·描述递归算法复杂度", "主定理Case1(f(n)=O(n^log_b a - ε)) T(n)=Θ(n^log_b a) Case2(f=Θ(n^log_b a)) T=Θ(n^log_b a log n) Case3(f=Ω(n^log_b a+ε)+af(n/b)≤cf(n)) T=Θ(f(n))", "迭代展开法·递归树法·代数变换法·代入法", "算法工程师·竞赛教练", "判断一个递归算法是否满足性能要求·优化递归为迭代的依据"]
                },
                trace_algo_cases: {
                    title: "最好、最坏与平均情况分析",
                    chain: ["最坏情况分析·对所有输入中运行时间的最大值·保证·任务关键系统必需", "平均情况分析·对所有可能输入的概率加权期望·随机化算法分析核心", "最好情况不常用但有助于理解算法下界", "安全关键系统工程师·算法研究员", "根据使用场景选择分析维度·快排O(n²)最坏但O(n log n)平均·仍受青睐"]
                },

                // 第二章：分治法
                trace_algo_divide_conquer: {
                    title: "分治法的基本思想与步骤",
                    chain: ["分治三步·分解(Divide)·求解(Conquer)·合并(Combine)·递归求解子问题", "分治递归式T(n)=aT(n/b)+D(n)+C(n)·D分解开销·C合并开销", "与动态规划区别·分治子问题不重叠·DP子问题大量重叠", "算法工程师·系统架构师", "MapReduce·并行计算·CDN内容分发·大数据处理"]
                },
                trace_algo_mergesort: {
                    title: "归并排序",
                    chain: ["归并排序·分治模板·二分数组→递归排序两半→Merge合并有序序列", "T(n)=2T(n/2)+Θ(n)→Θ(n log n)·稳定排序·需要O(n)辅助空间", "外部排序·多路归并·TimSort(Python/Java默认排序的根基)", "数据库内核工程师·后端开发", "海量数据排序(内存放不下)·多线程并行归并"]
                },
                trace_algo_quicksort: {
                    title: "快速排序",
                    chain: ["快速排序·选取pivot→Partition划分→递归排序左右·平均O(n log n)最坏O(n²)", "Partition核心·双指针扫描交换·Hoare法/Lomuto法", "随机化快排=随机选pivot·避免退化为O(n²)·期望复杂度O(n log n)", "Java Arrays.sort/Go sort包·核心排序实现", "第k小元素(快速选择)·Top K问题·分治思想的变体应用"]
                },
                trace_algo_binary_search: {
                    title: "二分搜索与变体",
                    chain: ["二分搜索·O(log n)·核心条件·有序数组·每次比较缩小一半搜索范围", "变体·找第一个等于target·最后一个等于target·第一个大于等于target·区间边界处理", "二分答案·单调性函数的最值·LeetCode 1011/410·最大化最小值/最小化最大值", "算法工程师·数据库索引(B+树范围查找)", "O(log n)的优雅·log₂(10⁹)≈30·十亿级搜索只需30次比较"]
                },
                trace_algo_karatsuba: {
                    title: "大整数乘法（Karatsuba算法）",
                    chain: ["大整数乘法·n位×n位·分治·XY=ac·2^n+(ad+bc)·2^{n/2}+bd·4个子问题→3个子问题", "Karatsuba·ad+bc=(a+b)(c+d)-ac-bd·O(n^log₂3)≈O(n^{1.585})·比O(n²)快", "Toom-Cook·Schönhage-Strassen(FFT乘法)·Python大整数/GMP库", "密码学工程师(RSA/Rabin·大整数运算)", "分治思想减少乘法次数·数学优化→计算速度飞跃"]
                },

                // 第三章：动态规划
                trace_algo_dp_elements: {
                    title: "最优子结构与重叠子问题",
                    chain: ["最优子结构·大问题最优解包含子问题最优解·数学归纳法证明", "重叠子问题·递归树中存在大量重复子问题·自底向上填表避免重复", "DP与分治区别·DP子问题重叠(记忆化搜索/自底向上)·分治子问题独立", "算法工程师·运筹优化工程师", "识别问题是否适合DP·两要素缺一不可·否则可能贪心/回溯更合适"]
                },
                trace_algo_matrix_chain: {
                    title: "矩阵链乘问题",
                    chain: ["给定n个矩阵A₁A₂...A_n·确定加括号顺序使标量乘法次数最少", "dp[i][j]=min{dp[i][k]+dp[k+1][j]+p_{i-1}p_k p_j}·区间DP模板", "自底向上·先算短链再算长链·O(n³)·Catalan数种加括号方案·但DP找最优", "编译器优化·矩阵运算并行化", "矩阵计算·图形学变换·神经网络Batch计算·区间DP的经典应用"]
                },
                trace_algo_lcs: {
                    title: "最长公共子序列（LCS）",
                    chain: ["LCS·两个序列的最长公共子序列(不要求连续)·dp[i][j]二维填表", "dp[i][j]=dp[i-1][j-1]+1(等)max(dp[i-1][j],dp[i][j-1])(不等)·O(mn)", "回溯LCS·从dp[m][n]反向追踪箭头方向·构造具体序列", "生物信息学·DNA比对·diff工具(文件差异对比)·Git merge", "序列比对的基石·Smith-Waterman局部比对·Needleman-Wunsch全局比对"]
                },
                trace_algo_knapsack: {
                    title: "0/1背包问题",
                    chain: ["0/1背包·n件物品·第i件重量w_i价值v_i·容量W·每件要么拿要么不拿", "dp[i][w]=max(dp[i-1][w], dp[i-1][w-w_i]+v_i)·O(nW)·伪多项式时间", "滚动数组优化·一维dp[w]=max(dp[w],dp[w-w_i]+v_i)·逆向遍历·O(W)空间", "算法工程师(大厂面试极高频率)·资源分配调度", "DP的'Hello World'·完全背包/多重背包/分组背包变形·实际价值最大化场景"]
                },
                trace_algo_edit_distance: {
                    title: "编辑距离",
                    chain: ["编辑距离(Levenshtein距离)·增/删/改三种操作·把s变为t的最小操作数", "dp[i][j]=s[i-1]==t[j-1]?dp[i-1][j-1]:min{dp[i-1][j](删)+dp[i][j-1](增)+dp[i-1][j-1](改)}", "DNA序列比对·拼写检查·模糊搜索·信息检索·NLP文本相似度", "搜索引擎工程师·自然语言处理工程师", "ElasticSearch·Lucene·Levenshtein距离实现·'你打错了'→'你是要搜……'"]
                },
                trace_algo_optimal_bst: {
                    title: "最优二叉搜索树",
                    chain: ["最优BST·每个键有搜索概率·构造期望搜索代价最小的二叉搜索树", "dp[i][j]=min{dp[i][r-1]+dp[r+1][j]}+Σp_k·O(n³)·Knuth优化至O(n²)", "与哈夫曼树的区别·BST保持序关系·哈夫曼树只考虑频率不考虑序", "编译器·关键字查找·字典数据结构设计", "查找效率优化·数据库索引·加权平衡·搜索引擎倒排索引节点设计"]
                },

                // 第四章：贪心算法
                trace_algo_greedy_elements: {
                    title: "贪心算法的基本要素",
                    chain: ["贪心选择性质·全局最优可通过局部最优选择达到·贪心策略+最优子结构", "证明方法·数学归纳法+交换论证(如果不选贪心选择·可交换得到更优解)", "DP vs 贪心·DP彻查所有子问题·贪心只走一条路·贪心更快但不总能保证最优", "算法研究员·系统优化专家", "识别贪心适用问题·活动选择/哈夫曼/最小生成树·Dijkstra都是贪心"]
                },
                trace_algo_activity: {
                    title: "活动选择问题",
                    chain: ["活动选择·n个活动各有开始/结束时间·选最多不冲突的活动", "贪心策略·按结束时间升序·每次选最早结束且与已选不冲突的活动·O(n log n)", "交换论证证明·任何最优解可替换为贪心解而不减少活动数", "会议室调度·操作系统CPU调度·资源分配", "贪心的经典入门·证明比算法本身更重要·理解为什么按结束时间不是开始时间"]
                },
                trace_algo_huffman: {
                    title: "哈夫曼编码",
                    chain: ["哈夫曼编码·变长前缀编码(无歧义解码)·频率高的字符短编码·频率低的长编码", "贪心构建·最小堆·每次取频率最小的两个节点合并·O(n log n·用优先队列)", "哈夫曼编码是最优前缀码(证明·最优二叉树·频率小的叶子在最深层)", "压缩工程师·ZIP/gzip/deflate底层", "JPEG·MP3·PNG·各种压缩标准核心·信息论熵编码·数据压缩基石"]
                },
                trace_algo_mst: {
                    title: "最小生成树（Prim、Kruskal）",
                    chain: ["MST·加权连通图·所有顶点连通且边权和最小的子图·唯一(边权不同时)", "Prim·贪心选离当前树最近的顶点·O((V+E)log V)邻接表+堆·稠密图快", "Kruskal·贪心选全局最短边·Union-Find判环·O(E log E)·稀疏图快", "网络设计(最低成本布线)·电路板布线·集群分析·近似算法基础", "图论贪心双杰·被证明最优·导航/map布局/通讯网络/交通规划底层"]
                },
                trace_algo_dijkstra: {
                    title: "单源最短路径（Dijkstra）",
                    chain: ["Dijkstra·贪心·每次选距源点最近未处理顶点·松弛·不能有负权边", "优先队列优化·O((V+E)log V)·Fibonacci堆O(E+V log V)·d[v]=min(d[v],d[u]+w(u,v))", "Bellman-Ford·O(VE)·能处理负权边可检测负环·Floyd-Warshall·O(V³)多源", "导航引擎工程师·网络路由协议(OSPF最短路径优先)", "Dijkstra是导航系统心脏·Google Maps·腾讯地图·滴滴路由规划都用到"]
                },

                // 第五章：回溯法与分支限界法
                trace_algo_backtrack_base: {
                    title: "回溯法的基本框架",
                    chain: ["回溯法·深度优先搜索解空间树·遇到死路回溯·剪枝减少搜索", "约束函数·剪掉不满足约束的分支(如N皇后攻击)·限界函数·剪掉不可能产生最优解的分支", "通用模板·void backtrack(路径,选择列表)·if(满足条件)加入结果框·for每个选择·做选择·backtrack·撤销选择", "竞赛选手·组合优化工程师", "LeetCode回溯三连·子集/组合/排列·NP难问题的穷举利器"]
                },
                trace_algo_nqueens: {
                    title: "N皇后问题",
                    chain: ["N皇后·N×N棋盘放N个皇后·不互相攻击(不同行/列/对角线)", "回溯剪枝·对角线检查·col+row相同=主对角线·col-row相同=副对角线·O(N!)", "经典面试题·回溯法教学样板·判定冲突O(1)·代码简洁优雅", "算法竞赛选手·面试准备的经典问题", "回溯思想的完美展现·N=8有92解·N=1000已非多项式可解·体现'穷举的智慧'"]
                },
                trace_algo_graph_color: {
                    title: "图的着色问题",
                    chain: ["图的m着色·用至多m种颜色给顶点着色·相邻顶点不同色·判定是否可行", "回溯·赋色→检查冲突→递归下一个→冲突回溯换色·约束函数(O(与相邻已着色比较))", "四色定理·平面图至多4色·但一般图的色数问题是NP完全的", "地图着色·编译器寄存器分配(图着色)·无线信道分配", "图论回溯经典·实际应用中常用贪心+局部搜索·回溯用于判定精确解"]
                },
                trace_algo_knapsack_backtrack: {
                    title: "0/1背包的回溯解法",
                    chain: ["回溯解0/1背包·每个物品'要'或'不要'→二叉解空间树·DFS遍历+剪枝", "限界函数·计算剩余物品在'部分背包'(可分割)下的上界价值·若上界≤当前最优则剪", "DP vs 回溯·容量W超大时回溯更优(W>10^6·DP无法填表)·回溯O(2^ⁿ)受剪枝影响", "组合优化问题研究·近似/精确算法设计", "回溯+限界常比DP灵活·处理带约束变形(如物品有分类限制)·精确解的保证"]
                },
                trace_algo_tsp: {
                    title: "旅行商问题（TSP）",
                    chain: ["TSP·n个城市·每城市访问一次返回起点·总路程最短·经典NP难问题", "回溯解·状态压缩dp[n][city]=已访问城市集mask当前在city的最小耗费·O(n²2ⁿ)", "分支限界·下界函数(最小生成树边权和+入边/出边最小边和)·DFS+优先队列", "物流工程师·电路板钻孔路线·基因组测序路线", "TSP是组合优化的'哥斯拉'·Lin-Kernighan启发式·Concorde·学术与实际完美交叉"]
                },
                trace_algo_branch_bound: {
                    title: "分支限界法的基本思想",
                    chain: ["分支限界·BFS/优先队列遍历解空间·每次扩展最理想节点·限界剪枝", "与回溯区别·回溯=DFS→找所有/任意解·分支限界=BFS/优先→找最优解", "限界函数·精确松弛·如TSP用MST下界·0/1背包用部分背包上界", "运筹优化工程师·物流规划", "整数规划求解器(CPLEX/Gurobi)本质是分支限界+割平面·工业优化问题核心"]
                },

                // 第六章：NP完全性理论
                trace_algo_p_np: {
                    title: "P类与NP类",
                    chain: ["P类·多项式时间可判定(确定性图灵机·O(nᵏ))·排序·最短路径·平面图中的匹配", "NP类·多项式时间可验证(非确定图灵机.)·给'证书'可多项式检验·TSP·SAT·0/1背包", "P⊆NP(P是否等于NP)·千禧年七大数学难题之首·奖100万美元", "理论计算机科学家·密码学研究员", "P≠NP是密码学基础·若P=NP·RSA/椭圆曲线等公钥密码在多项式时间可破=安全崩溃"]
                },
                trace_algo_reduction: {
                    title: "多项式归约",
                    chain: ["多项式归约·A≤_p B=A可多项式时间内转换为问题B·B的解→A的解", "含义·A不比B更难·若B∈P则A∈P·若A∉P则B∉P(+)", "归约链·SAT≤p 3SAT≤p 顶点覆盖≤p 哈密顿回路·NPC问题的骨架", "算法理论研究者·复杂性理论学者", "归约是证明NPC的武器·把一个已知NPC问题嫁接到新问题上·游戏关卡设计"]
                },
                trace_algo_npc: {
                    title: "NP完全问题",
                    chain: ["NP完全(NPC)·同时满足·①在NP类(解可验证)·②所有NP问题都可多项式归约到它", "经典NPC·SAT(Boolean satisfiability)·TSP·子集和·背包判定·顶点覆盖·哈密顿回路", "SAT是第一个被证明NPC的·Cook-Levin定理(1971·Stephen Cook获图灵奖)", "密码学·安全协议设计·优化问题建模", "实际问题建模→检查是否NPC→若是NPC·用近似算法/启发式·不做精确解的白日梦"]
                },
                trace_algo_npc_proof: {
                    title: "NP完全性的证明方法",
                    chain: ["证明步骤·①证明问题在NP类(非确定性多项式验证)·②选已知NPC问题A·③多项式归约A≤p B", "从SAT→3SAT→顶点覆盖→哈密顿回路·每个归约都是创造·用issue约束模拟", "Cook-Levin定理·电路赋值问题·存在性证明·证明了NPC类非空(有SAT)", "算法研究员·复杂度理论·图灵奖方向", "掌握NPC证明=学会复杂度分析的终结技能·评估问题难度·避免浪费精力做不可能的事"]
                },
                trace_algo_approx: {
                    title: "近似算法简介",
                    chain: ["近似算法·NP难问题·不追求精确解·追求'接近最优'的多项式时间解法", "近似比ρ≤max(C/C*,C*/C)·如顶点覆盖2-近似·配对所有边两端点取走·至多2倍最优", "TSP的1.5-近似(Christofides算法)·集合覆盖O(log n)-贪婪近似", "运筹优化工程师·物流·制造规划", "工业中NP难问题太多·不求得满分·求80分在多项式时间内——这是实用智慧"]
                },
                trace_discrete_prop_connectives: {
                    title: "命题与联结词",
                    chain: ["命题逻辑·二值逻辑·真假判定·5种联结词(¬∧∨→↔)·真值表为基本工具", "命题公式·原子命题+联结词构造复合命题·子公式层次·运算优先级", "数字电路·逻辑门与或非·计算机底层布尔运算·if条件判断·程序控制流", "硬件工程师·芯片设计·逻辑设计", "一切计算机逻辑的根基·从命题逻辑到数字电路到程序正确性验证"]
                },
                trace_discrete_prop_equiv: {
                    title: "真值表与命题公式的等价",
                    chain: ["真值表法·列出所有可能赋值组合(2^n行n个变元)·两公式真值列同则为等价", "逻辑等价定律·De Morgan律·结合律·分配律·双重否定律·用代数演算判等价", "程序正确性证明·前后条件等价验证·条件语句化简·编译器优化·逻辑冗余消除", "软件验证工程师·形式化方法", "等价变换是数学逻辑基本技巧·从验证程序到AI知识推理"]
                },
                trace_discrete_prop_nf: {
                    title: "命题公式的范式",
                    chain: ["析取范式(DNF)·若干简单合取式析取·合取范式(CNF)·若干简单析取式合取·主范式唯一性", "极小项m_i(真值1)·极大项M_i(真值0)·主析取=Σ极小项·主合取=Π极大项", "数字逻辑化简·卡诺图·Quine-McCluskey·电路最小化=主范式合并", "芯片设计工程师·EDA算法", "范式使任意公式标准化·NP完全SAT问题基于CNF·逻辑编程Prolog基础"]
                },
                trace_discrete_prop_inference: {
                    title: "命题逻辑的推理规则",
                    chain: ["假言推理(MP)·p→q和p⇒q·拒取式(MT)·p→q和¬q⇒¬p·三段论·p→q和q→r⇒p→r", "自然演绎系统·前提引入·推理规则树·归结原理(Resolution)·矛盾证明法", "自动定理证明·Prolog引擎·形式化验证·Isabelle/HOL·Coq·SAT solver", "AI推理工程师·逻辑程序员", "从手工推理到机器自动证明·逻辑=算法的数学基础·AI的推理基石"]
                },
                trace_discrete_pred_basics: {
                    title: "谓词与量词",
                    chain: ["谓词刻画个体性质/关系·个体变元+谓词→原子公式·论域/个体域", "全称量词∀x'所有'·存在量词∃x'存在'·量词辖域·自由变元vs约束变元", "SQL·∀→NOT EXISTS·∃→EXISTS·数据库查询·一阶逻辑表达约束", "数据库工程师·数据查询", "谓词逻辑比命题逻辑表意更强·∀∃是数学陈述的基本符号"]
                },
                trace_discrete_pred_interpret: {
                    title: "谓词公式的解释与真假",
                    chain: ["解释I=论域D+个体常元+函数+谓词赋值·没有自由变元→公式有确定真值·永久真/假/可满足", "模型理论·I使A真→I是A的模型·逻辑推论→所有模型都使结论真", "知识表示·语义网络·Description Logic·OWL·RDF·语义Web推理", "知识图谱工程师·语义Web", "从数学真值解释到AI知识表示·本体推理的根基"]
                },
                trace_discrete_pred_equiv: {
                    title: "谓词逻辑的等价与蕴含",
                    chain: ["量词否定律·¬∀xP∽∃x¬P·¬∃xP∽∀x¬P(大全律)·量词分配律∀x(P∧Q)∽∀xP∧∀xQ", "量词辖域扩张/收缩·换名规则·代入规则·谓词逻辑等值演算", "程序规约·前置/后置条件·循环不变式·Hoare逻辑·Dafny验证器", "形式化验证工程师", "谓词等价变换→程序逻辑推导→DEF SAT满足性→形式化方法→高安全性软件"]
                },
                trace_discrete_pred_pnf: {
                    title: "前束范式",
                    chain: ["前束范式·(Q1x1)...(Qnxn)M(x1,...,xn)·所有量词在前无量词公式M在后·M为母式", "求前束范式·消蕴含等价→移否定→量词辖域扩张→量词前移→换名免冲突", "Skolem标准化·消除存在量词·子句形式·归结法的基础·定理证明输入标准式", "逻辑编程工程师", "前束范式→标准形式→量词消除→归结证明→自动推理的必经之路"]
                },
                trace_discrete_set_ops: {
                    title: "集合的基本概念与运算",
                    chain: ["集合概念·元素与子集·空集唯一·包含相等排斥原理·文氏图", "交∩/并∪/差-/补~·对称差⊕·幂集P(A)·有序对与笛卡尔积A×B", "数据库集合操作·UNION/INTERSECT/EXCEPT·Python set·哈希集合去重·布隆过滤器", "后端工程师·数据工程师", "集合论=离散数学基础语言·数据库·编程语言类型系统都基于集合"]
                },
                trace_discrete_rel_ops: {
                    title: "二元关系的表示与运算",
                    chain: ["二元关系R⊆A×B·关系矩阵MR·关系图·定义域/值域·恒等关系IA·全域关系·空关系", "关系复合R∘S·复合矩阵计算≡逻辑乘与或·逆关系R⁻¹·关系的幂Rⁿ与传递闭包", "图数据库Neo4j·关系代数·SQL JOIN·社交网络好友关系·推荐系统", "图数据库工程师·社交算法", "关系就是数据结构中'图'的数学本质·从离散数学到社交网络到知识图谱"]
                },
                trace_discrete_rel_props: {
                    title: "关系的性质",
                    chain: ["自反性∀x(xRx)·主对角全1·反自反性∀x¬(xRx)·对称性∀x∀y(xRy→yRx)·矩阵对称·反对称性·传递性", "Warshall算法O(n³)求传递闭包·布尔矩阵乘法·判断传递性避暴力枚举", "社交应用·关注关系·非对称图·级联影响·信息溯源·信任传播", "社交网络算法工程师", "三种关系性质=图的三种表达式·自反对称传递=等价·反自反对称传递=偏序"]
                },
                trace_discrete_equiv_rel: {
                    title: "等价关系与划分",
                    chain: ["等价关系=自反+对称+传递·等价类[a]_R={x|aRx}·两等价类不相交或重合·商集A/R", "划分=非空不相交子集族覆盖全集·等价关系↔划分一一对应", "黑盒测试等价类划分法·输入域化为等价类·每类取一值减少测试用例", "测试开发工程师(SDET)", "等价关系启示：分类即理解·软件测试等价类→最实用数学应用之一"]
                },
                trace_discrete_poset: {
                    title: "偏序关系与哈斯图",
                    chain: ["偏序关系=自反+反对称+传递·偏序集(POSET)·可比与不可比·全序链·覆盖关系", "哈斯图·去除自环和传递边·方向向上·极大/极小元·上界/下界·最小上界/最大下界", "文件目录层级·类继承层次·任务调度DAG依赖·Semantic Versioning·包依赖", "软件架构师·CI/CD工程师", "偏序=层级结构数学化·从哈斯图到DAG到拓扑排序到构建系统make"]
                },
                trace_discrete_functions: {
                    title: "函数的定义与分类",
                    chain: ["函数=特殊关系·f:A→B·定义域每个a有唯一b·f⁻¹不是函数则无逆", "单射one-to-one·满射onto·双射bijection·一一对应·有限集|A|=|B|时单射⇔满射⇔双射", "哈希函数(满)·加密算法(双射)·压缩(非单射)·数据库索引映射·双射反函数存在性", "密码学工程师·安全工程师", "单满射≡数据映射性质·加密必须是双射才可解密·哈希是满射但不是单射"]
                },
                trace_discrete_graph_basics: {
                    title: "图的基本概念",
                    chain: ["图G=(V,E)·邻接·关联·度数deg(v)·最大度△最小度δ·正则图·完全图K_n=所有点对边", "握手定理Σdeg(v)=2|E|·度数序列·度奇偶数个·度拓扑不变量", "社交网络建模·顶点=用户边=好友·用户分布·PageRank·度中心性", "图算法工程师·网络科学", "图随处可见·从地铁线路到脑神经网络·离散结构的基础单元"]
                },
                trace_discrete_graph_paths: {
                    title: "通路与回路",
                    chain: ["通路(v1-v2-...-vn)边序列·简单通路点不重·回路起点=终点·简单回路·长为L的通路含L条边", "欧拉回路（每条边恰好一次）·全偶数度↔欧拉回路·哈密顿回路（每个顶点恰好一次）·NP完全判定", "路径规划·Google Maps路线·电路布线·车辆路径问题·AI搜索·RRT", "路径规划工程师·自动驾驶", "欧拉图=一笔画·哈密顿=TSP·从桥问题到物流·从数学到全球导航"]
                },
                trace_discrete_graph_connect: {
                    title: "图的连通性",
                    chain: ["连通图·任意两点有通路·连通分支数·割点·边割集·k点连通度(点的最少删除数才断开)(点连通度)·k边连通度(边的)", "Menger定理·点连通度=最大点不交通路数(全局)·边连通度=最大边不交通路数·网络流联系", "网络可靠性·冗余设计·IDC网络拓扑弹性·DDoS攻击抗性·Internet AS级连通", "网络工程师·运维可靠性", "最小破坏即最大防护·割点割边=网络单点故障·连通性=系统韧性数学保障"]
                },
                trace_discrete_graph_trees: {
                    title: "树与生成树",
                    chain: ["树=连通无回路·n个顶点n-1条边·树叶度数1·m叉树·森林=多个树", "生成树=连通图的极小连通子图·包含所有顶点·BFS/DFS生成·最小生成MST·Kruskal以边权排序造树·Prim加点造树", "网络拓扑·星型/树型·最小连接成本·通信网络·聚类·层次聚类=MST拆分", "网络架构师·通信工程师", "树=最简连接·从线路铺设最小费用到决策树到Huffman编码"]
                },
                trace_discrete_graph_bipartite: {
                    title: "二分图与匹配",
                    chain: ["二分图·顶点分为两部分集合·所有边只跨部·不含奇圈⇔二分图·完全二分图K_m,n", "匹配=边不共享端点的边集·最大匹配·Hall定理·完美匹配·匈牙利算法O(VE)", "推荐系统·用户-物品匹配·人员-任务·打车匹配·大学招生·婚姻匹配算法", "推荐算法工程师·运筹优化", "匹配算法处处可见·从婚配启发到平台匹配→零工经济分配算法"]
                },
                trace_discrete_alg_ops: {
                    title: "二元运算及其性质",
                    chain: ["二元运算*:S×S→S·封闭性(运算在S内)·交换律a*b=b*a·结合律(a*b)*c=a*(b*c)·分配律a*(b◇c)=(a*b)◇(a*c)", "单位元e(恒等元)·零元θ·逆元a⁻¹·消去律·幂等·代数结构公理检查", "Monoid在map-reduce可结合·聚合reduce运算·并行计算·多层缓存一致性", "分布式系统工程师·并行计算", "运算公理→保证算法正确性·reduce依赖结合律·交换律→并行无依赖"]
                },
                trace_discrete_alg_semigroup: {
                    title: "半群与独异点",
                    chain: ["半群·非空集合S+结合律的二元运算·子半群·幂aⁿ·含置换半群·形式语言半群", "独异点·半群+单位元·循环独异点·独异点同态·自由独异点=字符串连接", "正则表达式正则语言·独异点结构·有限自动机代数·文本搜索·编译器词法", "形式化语言学家·编译器工程师", "字符串拼接是最基本的独异点·理解它→正则表达式→Lark/Lex/Antlr"]
                },
                trace_discrete_alg_group: {
                    title: "群的定义与性质",
                    chain: ["群=独异点+每个元素有逆元·阶|G|·Abel群(交换群)·子群·陪集·拉格朗日定理|H|整除|G|", "循环群·G=⟨g⟩={gⁿ|n∈Z}·阶d的元素生成d阶子群·置换群·对称群Sn·凯莱定理", "密码学·椭圆曲线群·ECDSA·RSA整数乘法群mod φ·离散对数·零知识证明", "密码学家·安全工程师·区块链", "群=对称的数学语言·加密=群中的单向运算·椭圆曲线=现代密码学核心"]
                },
                trace_discrete_alg_ring_field: {
                    title: "环与域的基本概念",
                    chain: ["环·加Abel群+乘半群+分配律·交换环·含幺环·无零因子环→整环·环同态", "域=整环+每个非零元有乘法逆元·有理数域Q/实数域R/复数域C·有限域GF(pⁿ)", "AES·GF(2⁸)域运算·纠错码·Reed-Solomon·多项式编码·数据存储", "密码工程专家·存储工程师", "域=加减乘除完备的系统·AES加密每字节都在GF(2⁸)里运算"]
                },
                trace_discrete_alg_boolean: {
                    title: "格与布尔代数",
                    chain: ["格·偏序集任意两元有最小上界∨和最大下界∧·分配格·有补格·布尔代数=有补分配格", "布尔代数公理·交换/结合/分配·0是∨单位1是∧单位·a∧a'=0·a∨a'=1·De Morgan律", "数字电路·逻辑门·布尔函数最小化·程序逻辑短路求值·位运算AND/OR/NOT/XOR", "硬件工程师·嵌入式工程师", "布尔代数=二值逻辑代数化·从继电器到CPU·一切计算的基础"]
                }
            };


// ========== 大学物理（上）知识详情数据 ==========
var knowledgeDataPhys = {

// ===== 第一章：质点运动学 =====
phys_kinematics: { title: '质点运动学', icon: '📍', course: '大学物理（上）', courseId: 'phys1',
    desc: '质点运动学是大学物理的第一章，研究如何描述物体的运动——位置、速度、加速度如何随时间变化，而不追究运动的原因。从参考系的选择到抛体运动、圆周运动的分解，这一章建立了描述宏观运动的完整语言体系。',
    summaryCard: '质点=有质量无大小的理想模型。参考系=描述运动的标准框架（地面、车厢、太阳）。位置矢量r(t)=描述质点在空间中的位置。位移Δr=r(t+Δt)-r(t)=矢量差。速度v=dr/dt=位置矢量的瞬时变化率（方向=轨迹切线方向）。加速度a=dv/dt=d²r/dt²。匀变速直线运动三大公式：v=v₀+at、x=v₀t+½at²、v²-v₀²=2ax。抛体运动=水平匀速+竖直匀变速的矢量叠加。圆周运动：法向加速度aₙ=v²/R（改变方向）、切向加速度aₜ=dv/dt（改变速率大小）。',
    whyLearn: '一句话本质：运动学是物理学的"语法"——只有先学会描述运动，才能研究运动的原因（动力学）。\n场景例子：GPS导航计算车辆位置和速度依赖运动学；游戏物理引擎中角色跳跃=抛体运动；高铁转弯速率受限于法向加速度；篮球投篮轨迹=抛体运动的最优角计算——运动学无处不在。',
    keyPoints: [
        { id: 'phys_kp_ref_frame', title: '参考系与坐标系', desc: '参考系=为描述运动而选定的参照物体或物体系（如地面、车厢）。坐标系=在参考系上建立的数学框架（直角坐标系x-y-z、极坐标系r-θ、自然坐标系τ-n）。同一运动在不同参考系中描述不同——这是相对性的体现。伽利略变换：r\'=r-v₀t（两参考系相对匀速运动时的坐标变换）。' },
        { id: 'phys_kp_kinematic_qty', title: '位置、位移、速度、加速度', desc: '位置矢量r=x i+y j+z k。位移Δr=r₂-r₁（矢量，只取决于初末位置）。平均速度v_avg=Δr/Δt；瞬时速度v=lim(Δt→0)Δr/Δt=dr/dt（方向=轨迹切线）。平均加速度a_avg=Δv/Δt；瞬时加速度a=dv/dt=d²r/dt²。速度大小|v|≠速率v（速率=|v|是标量）。' },
        { id: 'phys_kp_linear_motion', title: '匀变速直线运动', desc: '加速度a恒定（大小方向都不变）。三大基本公式：①v=v₀+at ②x=v₀t+½at² ③v²-v₀²=2ax。自由落体是a=g≈9.8m/s²的特殊情形。注意公式的矢量性：设定正方向后，与正方向相反的a取负值。上抛运动：上升阶段a=-g，到达最高点v=0，然后下落。' },
        { id: 'phys_kp_projectile', title: '抛体运动', desc: '运动的独立性原理：水平方向匀速直线运动+竖直方向自由落体运动。水平位移x=v₀cosθ·t；竖直位移y=v₀sinθ·t-½gt²。轨迹方程y=tanθ·x-gx²/(2v₀²cos²θ)是抛物线。射程R=v₀²sin2θ/g，θ=45°时射程最大。射高H=v₀²sin²θ/(2g)。' },
        { id: 'phys_kp_circular', title: '圆周运动（切向与法向加速度）', desc: '自然坐标系：切向单位矢量τ（沿速度方向）和法向单位矢量n（指向圆心）。法向加速度aₙ=v²/R（向心加速度，沿-n方向）——改变速度方向。切向加速度aₜ=dv/dt（沿τ方向）——改变速度大小。总加速度a=√(aₙ²+aₜ²)。匀速圆周运动：aₜ=0，a=aₙ=v²/R，加速度方向始终指向圆心。角速度ω=dθ/dt，v=Rω；角加速度α=dω/dt，aₜ=Rα。' }
    ],
    formula: { latex: 'v = v_0 + at \\\\ x = v_0 t + \\frac{1}{2}at^2 \\\\ v^2 - v_0^2 = 2ax \\\\ R = \\frac{v_0^2 \\sin 2\\theta}{g}' },
    formulaExplanation: '匀变速直线运动三大公式是运动学的"瑞士军刀"——几乎所有一维运动问题都可以用这三条公式组合解决。抛体运动的射程公式R=v₀²sin2θ/g揭示了45°最优角的数学原理。',
    interviewQuestions: [
        { q: '平均速度和平均速率有什么区别？什么情况下两者大小相等？', answer: '平均速度=位移/时间（矢量），平均速率=路程/时间（标量）。位移大小≤路程→平均速度大小≤平均速率。只有单向直线运动时两者大小相等（此时位移大小=路程）。一个典型反例：绕操场跑一圈回到原点→位移=0→平均速度大小=0→但平均速率≠0。', examYears: [2021, 2023] },
        { q: '为什么匀速圆周运动中速度大小不变却有加速度？这个加速度不做功吗？', answer: '速度是矢量，方向改变也是速度变化→需要加速度。匀速圆周运动a=v²/R方向始终指向圆心——它只改变速度方向不改变大小。因为a始终垂直于v→瞬时功率P=F·v=ma·v=0→向心力不做功（这正是动能不变的原因）。', examYears: [2020, 2022, 2024] }
    ],
    relations: ['phys_newton', 'phys_conservation'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '一小球以20m/s的初速度从地面竖直上抛，求上升的最大高度和从抛出到落回地面的时间。（g=10m/s²）', solution: '上升阶段：v=0时达最高点→0=20-10t→t_up=2s。最大高度：h=20×2-½×10×4=40-20=20m。由对称性，下落时间t_down=2s，总时间=4s。或直接用v²-v₀²=2ax：0-400=2×(-10)×h→h=20m。', hint: '竖直上抛具有对称性：上升时间=下落时间，同一高度速率相等方向相反', examYear: '2021大学物理期末' },
        { question: '一炮弹以初速度v₀=100m/s、仰角θ=30°发射，求射程R和最高点高度H。（g=10m/s²）', solution: 'v₀x=100cos30°=86.6m/s，v₀y=100sin30°=50m/s。飞行时间：0=50t-5t²→t_总=10s（取非零解）。射程R=v₀x×t_总=86.6×10=866m。或用公式R=v₀²sin2θ/g=10000×sin60°/10=10000×0.866/10=866m。最高点H=v₀y²/(2g)=2500/20=125m。', hint: '抛体问题——先分解再分别计算。射程公式R=v₀²sin2θ/g直接用更快', examYear: '2022大学物理期末' },
        { question: '一轮子半径R=0.5m以转速n=120r/min转动。求轮缘一点的角速度、线速度和向心加速度。', solution: '角速度ω=2πn/60=2π×120/60=4π≈12.57rad/s。线速度v=ωR=4π×0.5=2π≈6.28m/s。向心加速度aₙ=v²/R=4π²/0.5=8π²≈78.96m/s²。惊人的大——相当于8g！这是为什么高速旋转的飞轮需要极高材料强度。', hint: '单位换算：r/min→rad/s需要×2π/60。转速越高，向心加速度增长越猛', examYear: '2023大学物理期末' }
    ],
    selfTestQuestions: [
        { question: '一个质点做匀变速直线运动，初速度5m/s，加速度2m/s²，求3秒末的速度。', answer: 'v=v₀+at=5+2×3=11m/s', solutionLink: '匀变速直线运动速度公式，直接代入' },
        { question: '抛体运动中，什么角度下射程最大？', answer: '45°', solutionLink: 'R=v₀²sin2θ/g，sin2θ在2θ=90°即θ=45°时最大' },
        { question: '匀速圆周运动中，加速度方向如何？', answer: '始终指向圆心（向心加速度），大小a=v²/R', solutionLink: '加速度方向沿法向方向-n，不改变速率只改变方向' },
        { question: '为什么竖直上抛物体到达最高点时速度为零但加速度不为零？', answer: '最高点速度为零但重力加速度g始终存在——速度为零只是速度方向改变的瞬间', solutionLink: '加速度g恒定，不受速度是否为零的影响' }
    ],
    knowledgeChain: [
        { step: 1, name: '质点运动学', desc: '参考系→位置/速度/加速度→匀变速直线运动→抛体运动→圆周运动→运动学的完整语言体系' },
        { step: 2, name: '工程运动分析', desc: '运动学→机械运动分析→机器人运动规划→自主导航→GPS轨迹预测→自动驾驶运动预测' },
        { step: 3, name: '航天轨道计算', desc: '抛体运动→卫星轨道→地球引力场下的运动方程→天体力学→航天器轨迹设计' },
        { step: 4, name: '机器人/航天/游戏工程师', desc: '运动学=一切运动相关工程的数学基础——从机械臂轨迹到游戏物理引擎' }
    ]
},

// ===== 第二章：牛顿运动定律 =====
phys_newton: { title: '牛顿运动定律', icon: '⚡', course: '大学物理（上）', courseId: 'phys1',
    desc: '牛顿三大运动定律是经典力学的基石，揭示了力和运动之间的因果关系。从惯性定律到F=ma再到作用力与反作用力——这三条定律构成了从17世纪到今天的工程力学基础框架。',
    summaryCard: '牛顿第一定律（惯性定律）：物体在不受外力时保持静止或匀速直线运动（定义了"力"——改变运动状态的原因）。牛顿第二定律：F=ma（经典形式F=dP/dt），合外力=质量×加速度——加速度方向与合外力方向相同，大小与合外力成正比、与质量成反比。牛顿第三定律：F_AB=-F_BA——作用力与反作用力大小相等、方向相反、作用在不同物体上（不能抵消）。常见力：重力G=mg、弹力F=-kx、摩擦力f=μN（静摩擦力0≤f≤f_max，滑动摩擦力f=μₖN）。',
    whyLearn: '一句话本质：牛顿定律是工程力学的"源代码"——从建筑设计到航天工程，一切结构的受力分析都基于F=ma。\n场景例子：电梯加速上升时你感觉"更重"——N-mg=ma→N=m(g+a)（视重大于实重）；汽车转弯为什么限速——需要向心力F=mv²/R由摩擦力提供；斜面上的物体——重力分解为沿斜面分量和垂直分量，用牛顿第二定律求解加速度。',
    keyPoints: [
        { id: 'phys_kp_newton1', title: '牛顿第一定律（惯性定律）', desc: '任何物体在不受外力（或合外力为零）时，总保持静止状态或匀速直线运动状态。惯性：物体保持原有运动状态的性质——质量是惯性大小的量度。第一定律的真正贡献：它打破了亚里士多德"力是维持运动的原因"的错误观念，确立了"力是改变运动状态的原因"。参考系必须是惯性系（不受力的物体保持静止或匀速直线运动的参考系）。' },
        { id: 'phys_kp_newton2', title: '牛顿第二定律（F=ma）', desc: 'F是作用在物体上的合外力（矢量，所有力的矢量和）。a是物体的加速度（矢量），方向始终与合外力方向相同。m是质量（标量），反映惯性大小。严格形式：F=dP/dt=d(mv)/dt，当m恒定→F=ma。适用条件：惯性参考系、质点模型。解题步骤：①选对象→②受力分析→③建坐标系→④列方程→⑤求解。' },
        { id: 'phys_kp_newton3', title: '牛顿第三定律（作用力与反作用力）', desc: '大小相等、方向相反、作用在一条直线上。关键点：作用在不同物体上——所以不能互相抵消！例子：你推墙→墙推你→你后退（因为你受墙的力）；地球吸引苹果→苹果吸引地球→地球也会向苹果运动（但加速度极小）。注意区分作用力-反作用力对与平衡力：平衡力作用在同一物体上。' },
        { id: 'phys_kp_common_forces', title: '常见力（重力、弹力、摩擦力）', desc: '重力G=mg，方向竖直向下（指向地心），作用点在重心。弹力F=-kx（胡克定律）：弹簧的弹力与形变量成正比、方向指向平衡位置。绳子张力：沿绳方向，同一根轻绳上张力处处相等（不计质量时）。静摩擦力0≤f≤μₛN：大小随外力变化而调整，方向与相对运动趋势相反。滑动摩擦力f=μₖN：大小恒定，方向与相对运动方向相反。' },
        { id: 'phys_kp_newton_apply', title: '牛顿定律的综合应用', desc: '隔离法：将连接体中的各个物体分别隔离出来进行受力分析——这是解决多物体问题的核心方法。整体法：将系统看作整体分析外力（内力成对抵消）。连接体问题（滑轮、叠放）→分别隔离→受力图→列出各物体F=ma方程→利用约束关系（绳长不变→加速度相等）→联立求解。典型模型：滑块-斜面、连接体、超重失重（电梯问题）。' }
    ],
    formula: { latex: 'F = ma = m\\frac{dv}{dt} \\\\ f_{\\text{max}} = \\mu_s N \\\\ f_k = \\mu_k N \\\\ F = -kx \\text{ (胡克定律)}' },
    formulaExplanation: 'F=ma是经典力学中最重要的方程——它将力和加速度建立了定量的因果关系（力是因，加速度是果）。每一步受力分析都是为了写出正确的F=ma方程。胡克定律揭示了弹力的线性特性——是简谐振动F=-kx的理论基础。',
    interviewQuestions: [
        { q: 'F=ma和F=dP/dt有什么区别？为什么说后者更基本？', answer: 'F=dP/dt=d(mv)/dt是牛顿第二定律的原始表述。当质量不变时→F=m(dv/dt)=ma。但当质量变化时（如火箭喷射燃料），F=ma不成立而F=dP/dt仍成立——所以F=dP/dt是更一般的形式。火箭推进力=u·dm/dt（u为喷气速度，dm/dt为质量变化率）。', examYears: [2021, 2023, 2024] },
        { q: '作用力和反作用力大小相等方向相反，为什么马拉车能前进？', answer: '这是经典误解。关键点：作用力与反作用力作用在不同物体上。马对车的拉力（作用在车上）和车对马的拉力（作用在马上）是一对作用力-反作用力。车能否前进取决于车受到的力：马拉力+地面给车的摩擦力。同样马能否前进取决于马受到的力：地面给马的反作用力（马蹬地→地给马的向前的力）+车对马的拉力。只要地给马的摩擦力＞车对马的拉力，马就能加速前进拉走车。', examYears: [2020, 2022] }
    ],
    relations: ['phys_kinematics', 'phys_conservation'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '一质量m=5kg的物体静止在水平面上，受水平拉力F=20N，动摩擦因数μₖ=0.3，求加速度。（g=10m/s²）', solution: '受力分析：竖直方向N-mg=0→N=50N。水平方向F-f=m a→20-0.3×50=5a→20-15=5a→a=1m/s²。方向水平向前。先判断是否运动：F=20＞f_max=μₛN（假设μₛ≈μₖ=0.3→f_max=15N）→物体可以被拉动。', hint: '先判断物体是否运动（比较拉力与最大静摩擦力），才能用动摩擦公式', examYear: '2021大学物理期末' },
        { question: '一质量为m的物块放在倾角θ=30°的光滑斜面上，求加速度和物块对斜面的压力。', solution: '建坐标系：x沿斜面向下，y垂直斜面向上。受力分析：重力mg分解为mg sinθ（沿斜面）和mg cosθ（垂直斜面）。x方向：mg sinθ=m a→a=g sin30°=0.5g=4.9m/s²。y方向：N-mg cosθ=0→N=mg cos30°=√3/2·mg。物块对斜面压力大小=N。', hint: '斜面问题的关键是重力分解——沿斜面分量产生加速度，垂直分量被支持力平衡', examYear: '2022大学物理期末' },
        { question: '电梯质量500kg，以a=2m/s²加速上升，求钢绳拉力。若以同样加速度下降，拉力为多少？（g=10m/s²）', solution: '加速上升：T-mg=m a→T=m(g+a)=500×12=6000N。加速下降：mg-T=m a→T=m(g-a)=500×8=4000N。加速上升→超重（拉力＞重力），加速下降→失重（拉力＜重力）。匀速运动时T=mg=5000N。', hint: '电梯问题——超重：T=m(g+a)，失重：T=m(g-a)。a=g时完全失重T=0！', examYear: '2023大学物理期末' }
    ],
    selfTestQuestions: [
        { question: '牛顿第一定律又叫做什么定律？', answer: '惯性定律', solutionLink: '它定义了惯性——物体保持原有运动状态的性质，质量越大惯性越大' },
        { question: '静摩擦力和滑动摩擦力的主要区别是什么？', answer: '静摩擦力随外力变化有范围（0≤f≤μₛN），滑动摩擦力大小恒定f=μₖN', solutionLink: '静摩擦力是「被动"的适应力，滑动摩擦力大小固定不随外力变化' },
        { question: '为什么作用力和反作用力不能相互抵消？', answer: '因为它们作用在不同物体上——平衡力作用在同一物体上才可抵消', solutionLink: '作用在A上的力和作用在B上的力无法求合力——它们不在同一物体上' },
        { question: '在加速上升的电梯里，磅秤读数是变大还是变小？', answer: '变大（超重现象），读数=m(g+a)＞mg', solutionLink: '磅秤读的是支持力N不是重力——加速上升时N=m(g+a)＞mg' }
    ],
    knowledgeChain: [
        { step: 1, name: '牛顿运动定律', desc: '惯性定律→F=ma→作用力-反作用力→受力分析→连接体问题——经典力学的完整推理框架' },
        { step: 2, name: '工程力学', desc: 'F=ma→结构受力分析→强度计算→材料力学→建筑/桥梁/机械设计中使用的基本工具' },
        { step: 3, name: '多样工程应用', desc: '受力分析→机械零件强度→汽车碰撞安全设计→建筑抗震设计→航天器结构设计' },
        { step: 4, name: '土木/机械/航天工程师', desc: '从课堂F=ma到桥梁设计、汽车安全、航天发射——受力分析是所有力学工程师的通用语言' }
    ]
},

// ===== 第三章：动量与能量守恒 =====
phys_conservation: { title: '动量与能量守恒', icon: '🌀', course: '大学物理（上）', courseId: 'phys1',
    desc: '动量守恒和能量守恒是自然界最普遍的两条守恒定律。从碰撞问题到火箭推进，从水力发电到天体运动——这两条定律统治着从微观粒子到宏观宇宙的一切物理过程。',
    summaryCard: '动量定理：F·Δt=ΔP（冲量=动量变化）——力在时间上的累积效果改变动量。动量守恒：∑P不变⇔系统合外力为零（或内力远大于外力如碰撞、爆炸）。功W=∫F·dr——力在空间的累积效果。动能定理：W_total=ΔE_k（合外力做功=动能变化量）。保守力（重力、弹力、静电力）：做功与路径无关→可定义势能。势能：重力势能E_p=mgh、弹性势能E_p=½kx²。机械能守恒：只有保守力做功时E_k+E_p=常量。碰撞：完全弹性碰撞→动能+动量都守恒；完全非弹性碰撞→仅动量守恒（碰撞后粘连、动能损失最大）。',
    whyLearn: '一句话本质：守恒定律是物理学的"元定理"——它们超越了具体的力学方程，在最深层面上描述自然界的对称性和不变量。\n场景例子：台球碰撞——动量守恒决定了碰后速度；弹簧枪发射——弹性势能→动能（机械能守恒）；水力发电——水的重力势能→动能→电能；汽车碰撞测试——动量守恒+动能损失→评估安全保护；火箭飞行——动量守恒（喷射气体向后→火箭向前）。',
    keyPoints: [
        { id: 'phys_kp_momentum', title: '动量定理与动量守恒', desc: '动量P=mv（矢量），是物体运动量的量度。冲量I=∫Fdt——力在时间上的累积。动量定理：I=ΔP=P_f-P_i。动量守恒条件：系统所受合外力为零（或某方向合外力为零→该方向动量守恒）。典型应用：碰撞、爆炸、反冲（火箭原理）。注意矢量和：棱形分解后在每个方向上分别列守恒方程。' },
        { id: 'phys_kp_work_energy', title: '功与动能定理', desc: '功W=∫F·dr=∫F cosθ dr——力在位移方向分量与位移的乘积。恒力：W=F·s=Fs cosθ。θ<90°→W>0（正功，动能增加）；θ=90°→W=0（不做功，如向心力）；θ>90°→W<0（负功，动能减少）。动能E_k=½mv²。动能定理：W_合=ΔE_k——合外力做的总功=动能增量。这是标量定理——比矢量形式的牛顿定律更方便处理曲线运动。' },
        { id: 'phys_kp_conservative', title: '保守力与势能', desc: '保守力特征：①做功与路径无关，只取决于始末位置；②沿闭合路径做功为零∮F·dr=0；③存在势能函数使得F=-∇E_p。典型保守力：重力、弹力、万有引力、静电力。摩擦力是非保守力（做功与路径有关→无势能函数）。势能：重力势能E_p=mgh（取零势能面），弹性势能E_p=½kx²（取平衡位置为零点）。保守力做功=势能的减少：W_con=-ΔE_p。' },
        { id: 'phys_kp_mech_energy', title: '机械能守恒定律', desc: '机械能E=E_k+E_p。条件：只有保守力做功（非保守力做功为零或可忽略）。表达式：½mv₁²+mgh₁+½kx₁²=½mv₂²+mgh₂+½kx₂²=常量。解题策略：①选取系统→②判断是否满足守恒条件→③选取零势能面→④列出初末态机械能相等方程→⑤解方程。机械能守恒是标量方程——比牛顿第二定律的矢量方程简单得多！' },
        { id: 'phys_kp_collision', title: '碰撞问题（完全弹性、完全非弹性）', desc: '完全弹性碰撞：动量守恒+动能守恒。碰后速度公式（一维）：v₁\'=((m₁-m₂)v₁+2m₂v₂)/(m₁+m₂)，v₂\'=((m₂-m₁)v₂+2m₁v₁)/(m₁+m₂)。特例：等质量弹性碰→交换速度。完全非弹性碰撞：碰撞后粘连在一起以共同速度运动。动量守恒→v\'=m₁v₁+m₂v₂/(m₁+m₂)。动能损失ΔE_k=½m₁v₁²+½m₂v₂²-½(m₁+m₂)v\'²（非弹性碰动能损失最大）。' }
    ],
    formula: { latex: 'P = mv \\\\ I = \\int F dt = \\Delta P \\\\ W = \\int F \\cdot dr \\\\ E_k = \\frac{1}{2}mv^2 \\\\ E_p = mgh \\\\ E = E_k + E_p = \\text{常量（机械能守恒）}' },
    formulaExplanation: '功的积分形式W=∫F·dr是功率概念的基础——dW=F·dr反映的是力在无限小位移上的微元功。这是从"力×位移"推广到一般变力曲线运动的关键。',
    interviewQuestions: [
        { q: '动量守恒的条件是什么？爆炸过程中合外力不为零为什么还能用动量守恒？', answer: '严格条件：系统合外力为零。但在碰撞、爆炸等过程中，内力远大于外力（爆炸力≫重力），且作用时间极短→外力的冲量可忽略→动量近似守恒。这就是「碰撞近似守恒"——动量守恒是在该瞬间近似成立的，而机械能则不能这样近似（因为爆炸产生了非保守的化学能转化）。', examYears: [2020, 2022, 2024] },
        { q: '完全弹性碰撞和完全非弹性碰撞的本质区别是什么？', answer: '完全弹性：动量守恒∧动能守恒，碰后两物分离（e=1恢复系数）。完全非弹性：仅动量守恒，碰后粘连成一体（e=0），动能损失最大——损失的动能转化为内能（热、变形）。实际碰撞介于两者之间（0<e<1），e=v₂\'-v₁\'/(v₁-v₂)。', examYears: [2021, 2023] }
    ],
    relations: ['phys_kinematics', 'phys_newton', 'phys_rigid'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '质量m=0.01kg的子弹以v=400m/s射入质量M=2kg静止在光滑面上的木块。若子弹嵌入木块，求碰后共同速度和动能损失。', solution: '动量守恒：mv=(m+M)V→V=mv/(m+M)=0.01×400/2.01≈1.99m/s。初动能：½×0.01×160000=800J。末动能：½×2.01×3.96≈3.98J。动能损失≈796J——几乎全部转化为热！子弹的动能绝大多数都以热量形式耗散了。', hint: '完全非弹性碰撞→仅动量守恒。子弹-木块问题是典型模型', examYear: '2021大学物理期末' },
        { question: '一物体从高h=20m处自由下落，着地后反弹到h\'=12.8m。求碰撞恢复系数e和机械能损失百分比。', solution: '着地速度v₁=√(2gh)=√(2×10×20)=20m/s。反弹初速度v₂=√(2gh\')=√(2×10×12.8)=16m/s（方向向上）。恢复系数e=v₂/v₁=16/20=0.8。能量损失=(mgh-mgh\')/(mgh)=(20-12.8)/20=36%。', hint: '恢复系数e是碰撞弹性程度的量度——e=1完全弹性,e=0完全非弹性', examYear: '2022大学物理期末' },
        { question: '弹簧枪：弹簧劲度系数k=1000N/m，压缩x=0.1m后释放，将m=0.05kg小球水平射出。求小球出口速度。', solution: '系统机械能守恒：弹性势能→动能。½kx²=½mv²→v=x√(k/m)=0.1×√(1000/0.05)=0.1×√20000≈0.1×141.4=14.14m/s。弹弓、弹簧枪的原理就是这个能量转换。', hint: '机械能守恒步骤：①确认只有保守力做功 ②写初态能=末态能 ③解未知量', examYear: '2023大学物理期末' }
    ],
    selfTestQuestions: [
        { question: '动量守恒和机械能守恒的根本区别是什么？', answer: '动量是矢量守恒（方向也要守恒），机械能是标量守恒。条件不同：动量看合外力，机械能看是否只有保守力做功', solutionLink: '动量守恒可以分量成立（某方向合外力为零→该方向动量守恒）' },
        { question: '一个力不做功意味着什么？', answer: '力与位移始终垂直（如向心力）或位移为零（如静摩擦力在不打滑时）', solutionLink: 'W=Fs cosθ，cos90°=0→不做功。不做功不代表没有力——向心力时刻存在但不做功' },
        { question: '完全非弹性碰撞后动能损失去了哪里？', answer: '转化为内能（热能、形变能、声能等）', solutionLink: '能量守恒永远成立——动能减少=内能增加，只是机械能不守恒而已' },
        { question: '弹性势能E_p=½kx²中x是什么？', answer: '弹簧的形变量（伸长量或压缩量），平衡位置x=0', solutionLink: '不管拉伸还是压缩，弹性势能都是½kx²——因为F=-kx是奇函数但做功对称' }
    ],
    knowledgeChain: [
        { step: 1, name: '动量与能量守恒', desc: '动量定理→动量守恒→功→动能定理→保守力与势能→机械能守恒→碰撞问题→守恒律的全貌' },
        { step: 2, name: '能量转换与利用', desc: '机械能守恒→能量转换→水力发电（势能→电能）→风力发电（动能→电能）→可再生能源' },
        { step: 3, name: '工程安全设计', desc: '动量定理→碰撞分析→汽车安全气囊设计→建筑防撞→安全工程——利用冲量延长时间减小冲击力' },
        { step: 4, name: '能源工程师/安全工程师', desc: '守恒律是能源利用和工程安全的理论根基——从发电站到汽车碰撞测试' }
    ]
},

// ===== 第四章：刚体力学 =====
phys_rigid: { title: '刚体力学', icon: '⚙️', course: '大学物理（上）', courseId: 'phys1',
    desc: '刚体力学将质点的运动规律推广到有大小和形状的物体——研究刚体的平动、定轴转动和平面运动。从门的开合到陀螺的旋转，从自行车轮到地球自转——刚体力学描述了所有"会转的东西"。',
    summaryCard: '刚体=任何情况下形状和大小不变的物体（理想模型）。刚体运动=平动（各点位移相同→可用质心运动描述）+转动（各点绕轴圆周运动）。转动惯量J=∑mᵢrᵢ²（或J=∫r²dm）——反映转动的惯性大小。力矩M=r×F（矢量叉积），方向由右手定则确定。转动定律：M=Jβ（力矩=转动惯量×角加速度）——这是F=ma的转动版本。角动量L=r×P（或L=Jω）——角动量守恒：合外力矩为零时角动量不变。刚体平面运动=质心平动（质心运动定理）+绕质心的转动（转动定律）——两个独立方程联立求解。',
    whyLearn: '一句话本质：刚体力学是「会转的东西"的F=ma——从微观原子到宏观星系的旋转规律都受它支配。\n场景例子：花样滑冰运动员收臂转速加快——角动量守恒。门把手装在远离铰链处——力矩M=Fd，d越大省力。陀螺不倒——角动量守恒维持自转轴方向不变。汽车发动机飞轮——大转动惯量使转速更平稳。地球为什么倾斜自转——角动量守恒的结果。',
    keyPoints: [
        { id: 'phys_kp_rigid_motion', title: '刚体的运动（平动与转动）', desc: '平动：刚体上所有点具有相同的位移、速度和加速度→可用质心代表整体。转动：刚体绕固定轴旋转，各点做圆周运动（角位移θ、角速度ω、角加速度β相同，但线量v=ωr不同——离轴越远线速度越大）。刚体的平面运动=质心平动+绕质心转动（如车轮滚动）。自由度：空间自由刚体6个自由度（3个平动+3个转动），定轴转动1个自由度。' },
        { id: 'phys_kp_moment_inertia', title: '转动惯量', desc: '转动惯量J=∑mᵢrᵢ²——每个质元质量乘以到转轴距离的平方之和。J越大→越难改变转动状态（转动惯性越大）。常见刚体的J：细杆绕一端J=⅓mL²；细杆绕中心J=¹⁄₁₂mL²；圆盘/圆柱绕中心轴J=½mR²；球绕直径J=⅖mR²。平行轴定理：J=J_c+md²——对任意轴的J=对过质心平行轴的J_c+质量×两轴距离²。' },
        { id: 'phys_kp_torque_law', title: '力矩与转动定律', desc: '力矩M=r×F，大小M=rF sinθ=rF⊥（力臂×力的垂直分量）。方向由右手定则：四指从r弯向F→大拇指方向。转动定律M=Jβ——力矩等效于转动中的"力"，J等效于转动中的"质量"，β等效于"加速度"。这是刚体动力学的核心方程，解题步骤与F=ma完全类比：选对象→力矩分析→列转动定律→求解。' },
        { id: 'phys_kp_angular_momentum', title: '角动量守恒', desc: '角动量L=r×P=r×mv（对某点）或L=Jω（对定轴）。角动量定理：M=dL/dt（力矩=角动量的时间变化率）——这是M=Jβ的微分形式。角动量守恒条件：系统所受合外力矩为零→L=常量。典型应用：花样滑冰收臂加速、跳水运动员抱膝加速旋转、天体运动中行星轨道运动（开普勒第二定律=角动量守恒）、陀螺仪导航。' },
        { id: 'phys_kp_plane_motion', title: '刚体的平面运动', desc: '平面运动=质心平动+绕质心转动（两个独立运动）。质心运动定理：∑F_ext=m a_c——质心像质点一样运动。转动定律：∑M_c=J_cβ——绕质心的转动遵循转动定律。纯滚动条件：v_c=ωR（轮缘与地面接触点瞬时速度为零——这是静摩擦力不做功的原因）。解题策略：分别列质心运动方程和转动方程，加上纯滚动约束条件联立求解。' }
    ],
    formula: { latex: 'J = \\sum m_i r_i^2 \\\\ M = J\\beta \\\\ L = J\\omega \\\\ J = J_c + md^2 \\text{（平行轴定理）} \\\\ v_c = \\omega R \\text{（纯滚动）}' },
    formulaExplanation: '转动定律M=Jβ与牛顿第二定律F=ma形式完全对应（力矩⇔力，转动惯量⇔质量，角加速度⇔加速度）。平行轴定理J=J_c+md²是计算转动惯量的重要工具——知道质心轴的J，任何平行轴的J都能算。',
    interviewQuestions: [
        { q: '花样滑冰运动员收臂时转速加快，这体现了什么物理原理？', answer: '角动量守恒。角动量L=Jω，当收臂时转动惯量J减小（质量分布离轴更近→每个质元的r减小→J减小），由于L守恒→ω必然增大→转速加快。双臂展开时J大ω小，收臂时J小ω大——就像让同一个旋转能量在慢而稳和快而炫之间切换。', examYears: [2020, 2022, 2024] },
        { q: '转动惯量J和普通质量m有什么对应关系？为什么J的公式里要平方？', answer: 'J是转动中的"惯性质量"。类似关系：F=ma → M=Jβ；E_k=½mv² → E_k=½Jω²；P=mv → L=Jω。之所以要平方是因为转动中不同半径处的质元贡献不同——远端的质元线速度v=ωr大，动能贡献大，因此需要r²加权。这是杠杆原理的定量化——离轴越远，改变转动的难度越大。', examYears: [2021, 2023] }
    ],
    relations: ['phys_newton', 'phys_conservation'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '一细杆长L=1m、质量m=2kg绕一端转动，求转动惯量。若杆端受F=5N切向力，求角加速度。', solution: '绕一端的转动惯量：J=⅓mL²=⅓×2×1=2/3≈0.667kg·m²。力矩M=F·r⊥=5×1=5N·m。转动定律：β=M/J=5/(2/3)=7.5rad/s²。如果同样的力和质量作用在质点上→a=F/m=2.5m/s²——但转动体中远端部分得到了更大的"放大效应"。', hint: '杆绕端点→J=⅓mL²，绕中心→J=¹⁄₁₂mL²——两者差了4倍！', examYear: '2021大学物理期末' },
        { question: '一圆盘半径R=0.3m、质量M=5kg,可绕中心轴转动。绳绕圆盘挂m=2kg重物。求重物下落的加速度和绳中张力。', solution: '重物：mg-T=m a。圆盘转动定律：TR=Jβ=½MR²·(a/R)=½MR a→T=½M a。联立：mg-½Ma=m a→a=mg/(m+½M)=2×10/(2+2.5)=20/4.5≈4.44m/s²。T=½×5×4.44≈11.1N（<mg=20N）。为什么a<g？因为一部分"力"被用于加速圆盘转动了。', hint: '滑轮问题中若滑轮有质量→绳两端张力不等——转动的圆盘需要力矩', examYear: '2022大学物理期末' },
        { question: '中子的质量m半径r₁绕中子星（J=⅖MR²）以v在赤道平面运动，发生完全非弹性碰撞被俘获。中子星半径R=10km、质量M=2×10³⁰kg、ω₀=1000rad/s。求碰后角速度变化。', solution: '角动量守恒：J星ω₀+mvr₁=(J星+mr₁²)ω。Δω/ω₀很小因为mr₁²≪J星。这正是「角动量守恒=开普勒第二定律"在天体尺度上的体现——中子星吸积物质时角速度会发生微妙变化（脉冲星的"glitch"现象）。', hint: '角动量守恒是天体物理的核心原理——从行星轨道到中子星脉冲', examYear: '2023大学物理期末' }
    ],
    selfTestQuestions: [
        { question: '转动惯量的物理意义是什么？', answer: '衡量物体转动惯性的大小——J越大，越难改变转动状态（类比质量m越大越难改变平动状态）', solutionLink: '在M=Jβ中，同样的力矩下J越大角加速度越小' },
        { question: '力矩的单位是什么？', answer: 'N·m（牛·米），与功的单位相同但物理意义完全不同——力矩是矢量（有方向），功是标量', solutionLink: '力矩的方向由右手定则确定——沿转轴方向' },
        { question: '角动量守恒的条件是什么？', answer: '系统所受合外力矩为零——M=0→L=Jω=常量', solutionLink: '注意：合外力为零不等于合外力矩为零（力偶就是一个反例）' },
        { question: '纯滚动中，轮缘与地面接触点的速度是多少？', answer: '为零！这是「纯滚动=无滑滚动"的定义——接触点瞬时静止', solutionLink: 'v_c=ωR保证了这一点。如果打滑→v_c≠ωR→动摩擦力更复杂' }
    ],
    knowledgeChain: [
        { step: 1, name: '刚体力学', desc: '刚体运动→转动惯量→力矩与转动定律→角动量守恒→刚体平面运动→旋转力学的完整框架' },
        { step: 2, name: '机械设计', desc: '转动惯量→飞轮设计→发动机平稳运转→转动部件的平衡→机械振动控制' },
        { step: 3, name: '航天姿态控制', desc: '角动量守恒→陀螺仪原理→卫星姿态控制→航天器导航→惯性导航系统' },
        { step: 4, name: '机械工程师/航天工程师', desc: '从自行车车轮到人造卫星——旋转物体的力学是所有机械和航天系统的基础' }
    ]
},

// ===== 第五章：振动与波动 =====
phys_wave: { title: '振动与波动', icon: '🌊', course: '大学物理（上）', courseId: 'phys1',
    desc: '振动是自然界最普遍的运动形式之一——从钟摆到心跳，从声波到地震波。波动是振动的传播——它把能量和信息从一处传递到另一处而不带走介质。',
    summaryCard: '简谐振动：F=-kx→运动方程x=Acos(ωt+φ)。振幅A（最大位移）、角频率ω=√(k/m)（由系统本身决定）、相位φ（初始状态）。周期T=2π/ω、频率f=1/T。单摆近似简谐振动（小角度）：T=2π√(L/g)——周期与摆锤质量无关（伽利略发现）。弹簧振子T=2π√(m/k)。简谐振动的能量：E=½kA²=½mv_max²守恒——动能和势能互相转化。机械波=振动的传播：波速v、波长λ、频率f满足v=fλ。波的干涉——同频率、同方向、恒定相位差的两列波叠加产生稳定的强弱分布。驻波=两列同频率、同振幅、反向传播的波叠加——波节振幅为零、波腹振幅最大。',
    whyLearn: '一句话本质：振动和波动是「周期性的运动"——从石英钟到WiFi信号，从乐器到地震预警，一切周期现象的理论根基都在这里。\n场景例子：吉他弦振动——驻波→不同频率对应不同音高；微波炉——电磁波使水分子共振加热食物；地震波——P波（纵波）先到、S波（横波）后到→预警系统的基础；交流电——50Hz的正弦振动；桥梁共振——1940年塔科马海峡大桥因风吹共振而坍塌。',
    keyPoints: [
        { id: 'phys_kp_shm', title: '简谐振动（弹簧振子、单摆）', desc: '简谐振动的动力学条件：回复力F=-kx（力与位移成正比、方向指向平衡位置）。运动学方程x=Acos(ωt+φ)。速度v=-ωAsin(ωt+φ)，加速度a=-ω²Acos(ωt+φ)=-ω²x。弹簧振子：ω=√(k/m)，T=2π√(m/k)。单摆（小角度θ<5°）：ω=√(g/L)，T=2π√(L/g)——周期只与摆长有关（等时性原理）。简谐振动的旋转矢量表示：做简谐振动=匀速圆周运动在直径上的投影。' },
        { id: 'phys_kp_damped_forced', title: '阻尼振动与受迫振动', desc: '阻尼振动：存在阻力f=-γv→振幅随时间衰减→能量逐渐耗散。欠阻尼：振幅振荡减小；临界阻尼：最快回到平衡位置（仪表设计目标）；过阻尼：缓慢返回平衡位置。受迫振动：周期性外力驱动→最终以驱动力频率稳定振动（不是固有频率！）。共振：驱动力频率≈固有频率→振幅急剧增大（理论可趋于无穷——实际受阻尼限制）。共振的危害（桥梁倒塌）和利用（收音机选台、微波炉）。' },
        { id: 'phys_kp_wave_basics', title: '机械波的产生与传播', desc: '波=振动状态的传播。横波：振动方向⊥传播方向（如绳波、光波）——需要介质有剪切弹性。纵波：振动方向∥传播方向（如声波、地震P波）——需要介质有体变弹性。波的描述：波速v（由介质决定，如声速~340m/s空气、~1500m/s水）、波长λ、频率f、周期T，满足v=λf=λ/T。波的传播=能量传播而非物质迁移——介质质点只在平衡位置附近振动，波形向前传播。' },
        { id: 'phys_kp_interference', title: '波的干涉与衍射', desc: '干涉条件：两列波频率相同、振动方向相同、相位差恒定（相干条件）。干涉结果：相位差Δφ=2kπ→加强（振幅A=A₁+A₂）；Δφ=(2k+1)π→减弱（A=|A₁-A₂|）。双缝干涉是最经典的干涉现象——亮条纹和暗条纹交替出现。衍射：波绕过障碍物或通过小孔后散开——波可以"拐弯"。衍射显著的条件：障碍物/孔的尺寸≈波长。声音能绕墙传播（波长~1m）→衍射显著；光几乎直线传播（波长~500nm≪日常物体）→衍射不明显。' },
        { id: 'phys_kp_standing_wave', title: '驻波', desc: '驻波=两列同频率、同振幅、反向传播的波叠加→产生不向前传播的"静止波形"。波节：始终不动的位置（振幅始终为零）——两相邻波节距离λ/2。波腹：振幅最大的位置。固定端→波节（位移始终为零）；自由端→波腹。弦驻波：两端固定→L=n·λ/2→基频f₁=v/(2L)，n倍频f_n=nf₁——这就是弦乐器发出不同音高的原理！管乐器中的空气柱驻波也是同样原理。' }
    ],
    formula: { latex: 'x = A\\cos(\\omega t + \\phi) \\\\ T = 2\\pi\\sqrt{\\frac{L}{g}} \\text{（单摆）} \\\\ v = \\lambda f \\\\ y = 2A\\cos(kx)\\cos(\\omega t) \\text{（驻波方程）}' },
    formulaExplanation: '简谐振动方程x=Acos(ωt+φ)可以用旋转矢量直观理解——一个匀速圆周运动在x轴上的投影就是简谐振动。这是连接振动和圆周运动的几何桥梁。驻波方程y=2Acos(kx)cos(ωt)中cos(kx)决定了振幅的空间分布，cos(ωt)体现了各质点的同步振动。',
    interviewQuestions: [
        { q: '为什么单摆的周期与摆锤质量无关？如果摆角很大还成立吗？', answer: '小角度下回复力F=-mg sinθ≈-mgθ=-(mg/L)x→有效劲度系数k=mg/L→ω=√(k/m)=√(g/L)→m被约掉了。这是惯性质量与引力质量严格成正比的奇妙结果（等效原理）。摆角大时sinθ≈θ不成立→周期与振幅有关→不再是简谐振动。实用中θ<5°误差小于1%。', examYears: [2020, 2022] },
        { q: '驻波和行波的根本区别是什么？驻波为什么不传播能量？', answer: '行波：波形y=f(x±vt)向一个方向平移传播，携带能量向前传递。驻波：y=f(x)g(t)——空间形状和时间变化分离，波形不移动。驻波中两相邻波节之间能量在动能和势能之间振荡但不跨过波节——被"锁"在波节之间。固定端处位移为零无法传递→能量在原地振荡。所以在传输线上产生驻波=能量没有被有效传输出去。', examYears: [2021, 2023, 2024] }
    ],
    relations: ['phys_newton'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '一弹簧振子k=100N/m，m=0.25kg，振幅A=0.1m。求周期、最大速度和最大加速度。', solution: 'ω=√(k/m)=√(100/0.25)=√400=20rad/s。T=2π/ω=2π/20=0.314s。v_max=ωA=20×0.1=2m/s（在平衡位置）。a_max=ω²A=400×0.1=40m/s²（在最大位移处）。总能量E=½kA²=½×100×0.01=0.5J——恒量。', hint: '简谐振动的三个特征量：ω由系统本身决定，A由初始条件决定，φ由初始状态决定', examYear: '2021大学物理期末' },
        { question: '一根长L=0.8m的弦两端固定，基频f₁=440Hz（标准A音）。求波速和第3泛音的频率。', solution: '基频：λ₁=2L=1.6m，v=f₁λ₁=440×1.6=704m/s。第3泛音=n=4（基频n=1，第一泛音n=2...）：f₄=4f₁=1760Hz。所有泛音频率都是基频的整数倍——这是弦乐器发出和谐音的根本原因。', hint: '弦驻波：L=n·λ/2→λ_n=2L/n，f_n=nv/(2L)=nf₁——谐频=基频×n', examYear: '2022大学物理期末' },
        { question: '扬声器发出频率f=680Hz的声波（v声=340m/s），两相距d=0.75m的听者，求两人听到声波的相位差。', solution: '波长λ=v/f=340/680=0.5m。距离差d=0.75m相当于1.5λ。一完整λ对应相位差2π→相位差Δφ=(d/λ)×2π=1.5×2π=3π。等效于π（因为2π整倍数可去掉）→反相→两人同时听到波峰和波谷。', hint: '相位差=2π×（波程差/波长）。半波长→反相，整数波长→同相', examYear: '2023大学物理期末' }
    ],
    selfTestQuestions: [
        { question: '简谐振动的回复力有什么特征？', answer: 'F=-kx——力的大小与位移成正比，方向始终指向平衡位置', solutionLink: '这是简谐振动的"身份证"——只要回复力满足F=-kx就是简谐振动' },
        { question: '波的频率f和波速v分别由什么决定？', answer: '频率f由波源决定（不变），波速v由介质决定（不变）。波长λ=v/f自动调整', solutionLink: '波从一种介质进入另一种介质→f不变→v变→λ变' },
        { question: '驻波中两相邻波节的距离是多少？', answer: 'λ/2（半波长）', solutionLink: '一个完整的驻波"单元"包含一个波腹+相邻两个波节→长度λ/2' },
        { question: '共振的原理是什么？', answer: '驱动力频率=系统固有频率时振幅最大——系统从驱动力中吸收能量最有效', solutionLink: '共振有利有弊：收音机选台（利）、桥梁/建筑共振破坏（弊）、微波炉加热（利）' }
    ],
    knowledgeChain: [
        { step: 1, name: '振动与波动', desc: '简谐振动→阻尼与受迫振动→机械波→干涉与衍射→驻波→振动-波动的完整物理图像' },
        { step: 2, name: '声学与电子', desc: '简谐振动→交流电路分析→LC振荡电路→滤波器设计→信号处理→电子电路' },
        { step: 3, name: '通信与信号', desc: '波动→电磁波→无线通信→光纤传输→5G网络→现代通信的物理基础' },
        { step: 4, name: '电子/通信/声学工程师', desc: '从弦振动到5G信号——振动和波动的物理是整个通信和电子行业的理论根基' }
    ]
},

// ===== 第六章：热力学基础 =====
phys_thermodynamics: { title: '热力学基础', icon: '🔥', course: '大学物理（上）', courseId: 'phys1',
    desc: '热力学研究热现象和能量转化规律，是蒸汽机时代诞生的学科，却统治着从内燃机到宇宙演化的所有热过程。从热力学第一定律到熵增原理，从卡诺循环到绝对零度——这一章揭示了能量世界的铁律。',
    summaryCard: '温度=物体冷热程度的量度——从微观看是分子平均平动动能的量度。热平衡=两物体接触后最终达到相同温度，热量传递停止。热力学第零定律：A与B热平衡∧B与C热平衡⇒A与C热平衡→建立了温度概念的传递性。热力学第一定律：ΔU=Q+W——系统内能增量=吸收的热量+外界对系统做的功（热力学中的能量守恒）。内能U=f(i/2)nRT——理想气体内能只取决于温度。热力学第二定律（两种等效表述）：开尔文表述——不可能从单一热源吸热全部变为功而不产生其他影响（第二类永动机不可能）；克劳修斯表述——热量不能自动从低温物体传到高温物体（需要制冷机做功）。熵S——系统无序度的量度；熵增原理：孤立系统的熵永不减少（ΔS≥0）。卡诺循环=两个等温过程+两个绝热过程→效率η=1-T₂/T₁——一切热机效率的上限。',
    whyLearn: '一句话本质：热力学是「能量的会计学"——它能告诉你哪些能量转化是可能的、哪些是永远不可能的。\n场景例子：汽车发动机——热效率受卡诺效率限制，汽油机~25-30%、柴油机~35-40%；冰箱——利用热力学第二定律，通过做功把热量从低温搬到高温（逆卡诺循环）；火力发电——热量从高温锅炉→推动汽轮机→发电→冷却塔散热（低温热源）；宇宙热寂说——熵增原理预言宇宙最终趋向最大熵的"热寂"状态。',
    keyPoints: [
        { id: 'phys_kp_temp_balance', title: '温度与热平衡', desc: '温度是热力学第零定律的核心——使得温度具有传递性和可比性。温标：摄氏温标t(°C)、绝对温标T(K)——T=t+273.15。绝对零度T=0K=-273.15°C——无法达到（热力学第三定律）。气体温度计：利用理想气体状态方程PV=nRT测量温度。微观理解：温度=分子平均平动动能ε̄=³⁄₂kT，k=1.38×10⁻²³J/K为玻尔兹曼常数。' },
        { id: 'phys_kp_first_law', title: '热力学第一定律', desc: 'ΔU=Q+W——能量守恒定律在热过程中的表达。符号约定：Q>0系统吸热、W>0外界对系统做功、ΔU>0内能增加。Q和W是过程量（与路径有关），ΔU是状态量（只取决于初末态）。等体过程：W=0→ΔU=Q→吸收的热全部变为内能。等压过程：W=-PΔV→Q=ΔU+PΔV=ΔH（焓增）。等温过程：ΔU=0→Q=-W→吸收的热全部变为对外做功。绝热过程：Q=0→ΔU=W→公式PV^γ=常量，γ=C_P/C_V。' },
        { id: 'phys_kp_ideal_gas', title: '理想气体的内能', desc: '理想气体状态方程PV=nRT——宏观描述。微观动力学理论：P=⅓nmv̄²=⅔nε̄（压强源于分子对器壁的碰撞）。理想气体内能U=ⁿ⁄₂nRT（ⁿ为自由度：单原子3、双原子5、多原子6）。ΔU=ⁿ⁄₂nRΔT——与过程无关！只取决于温度的初末态。理想气体的摩尔热容：C_V=ⁿ⁄₂R、C_P=ⁿ⁄₂R+R=C_V+R（迈耶关系式）。γ=C_P/C_V=(ⁿ+2)/ⁿ。' },
        { id: 'phys_kp_second_law', title: '热力学第二定律与熵', desc: '第二定律的统计本质：自然界中一切自发过程都沿着分子运动更混乱（概率更大）的方向进行——这是概率论指导下的必然。熵S=k ln Ω（Ω为微观状态数）——熵是无序度的量度。熵增原理：在孤立系统（或绝热系统）中ΔS≥0——等号仅适用于可逆过程。熵变的计算：热传导ΔS=Q(1/T₂-1/T₁)、自由膨胀ΔS=nR ln(V₂/V₁)、相变ΔS=mL/T（L为潜热）。熵增原理→自然过程的不可逆性→「时间之箭"的物理基础。' },
        { id: 'phys_kp_carnot', title: '卡诺循环与热机效率', desc: '卡诺循环=两个可逆等温过程+两个可逆绝热过程（理想循环，一切实际循环的上限）。卡诺热机效率η_C=1-T₂/T₁（只取决于高低温热源的温度！T₂越低、T₁越高→效率越大）。实际热机效率η<η_C（不可逆损失）。逆卡诺循环→制冷机和热泵：制冷系数COP_R=T₂/(T₁-T₂)；热泵系数COP_HP=T₁/(T₁-T₂)。效率公式的深远含义：①T₁不能无限大、T₂不能→0（热力学第三定律）→η永远<1 ②任何温差都是做功的机会——温差越大、做功潜力越大。' }
    ],
    formula: { latex: '\\Delta U = Q + W \\text{（热一律）} \\\\ PV = nRT \\text{（理想气体）} \\\\ U = \\frac{f}{2} nRT \\\\ \\eta_C = 1 - \\frac{T_2}{T_1} \\text{（卡诺效率）} \\\\ \\Delta S \\geq 0 \\text{（孤立系统熵增）}' },
    formulaExplanation: '卡诺效率η_C=1-T₂/T₁是热力学最具震撼力的公式之一——它宣告了第二类永动机的死刑：效率永远<1，废热永远是付给自然的"税"。这是熵增原理的工程表达式。',
    interviewQuestions: [
        { q: '热力学第一定律ΔU=Q+W中的正负号很容易搞混——如何记忆？', answer: '记忆口诀："吸热Q正放热负，外界做功W为正，系统对外W为负"。核心思路：ΔU增加时Q>0(吸热)、W>0(外界压缩系统→对系统做功)。内能增加=从外界获得热量+外界对系统做压缩功。反之内能减少=放热+系统对外膨胀做功。最常用等体过程W=0→ΔU=Q——测量内能变化最直接的方法。', examYears: [2020, 2022] },
        { q: '为什么说热力学第二定律比第一定律更"深刻"？', answer: '第一定律说能量总量守恒——但为什么一杯热水不会自动变热？（第一定律允许）第二定律说能量有"品质"——高温热能"品质高"，可以部分转化为功；低温热能"品质低"，几乎不能做功。熵增原理说所有自发过程使能量"贬值"——高温热→低温热→最终所有能级均匀→热寂。所以第二定律告诉我们：不是说能量不够，而是可用的高品质能量在减少——这是第一定律看不到的。', examYears: [2021, 2023, 2024] },
        { q: '卡诺循环效率为什么是所有热机效率的理论上限？', answer: '卡诺循环中每一步都是可逆的（理想化的准静态过程）——等温过程与热源温度相同（无温差传热→无熵增），绝热过程无热交换（无熵增）。实际热机有温差传热、摩擦、散热→不可逆损失→效率降低。卡诺效率=热机效率的天花板，汽车发动机~25-30%、火力发电~40%——但都低于对应温差的卡诺效率。', examYears: [2021, 2023] }
    ],
    relations: ['phys_conservation'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '2mol理想气体从300K等容加热到600K，求ΔU、Q和W。（气体为单原子分子）', solution: '单原子ⁱ=3→ΔU=ⁿ⁄₂nRΔT=1.5×2×8.31×300=7479J。等容过程W=0。Q=ΔU+W=7479J——吸收的热量全部转化为内能（温度翻倍→内能翻倍）。', hint: '等容→W=0→Q=ΔU——这是测量内能变化最简单的方法', examYear: '2021大学物理期末' },
        { question: '一卡诺热机高温热源T₁=500K、低温热源T₂=300K，求热机效率。若每循环从高温热源吸热Q₁=2000J，对外做多少功？', solution: 'η_C=1-T₂/T₁=1-300/500=0.4=40%。W=η_C·Q₁=0.4×2000=800J。排向低温热源的热量Q₂=Q₁-W=1200J。可逆→整个过程无净熵增：Q₁/T₁=2000/500=4J/K=Q₂/T₂=1200/300=4J/K。', hint: '可逆循环的熵判据：系统+环境的ΔS=0→热出入量除以温度代数和=0', examYear: '2022大学物理期末' },
        { question: '1mol理想气体在300K下做等温可逆膨胀，体积从V₀膨胀到3V₀。求ΔU、Q、W和系统的ΔS。', solution: '等温→ΔU=0（理想气体内能只取决于温度）。Q=-W（吸收的热全部变功）。W=-nRT ln(V₂/V₁)=-1×8.31×300×ln3≈8.31×300×1.099=2738J→W=-2738J（负→系统对外做功）。Q=2738J（正→吸热）。ΔS=Q/T=2738/300=9.13J/K>0——等温膨胀→系统体积增大→分子排列更无序→熵增。', hint: '等温过程：ΔU=0→Q=-W。等温可逆功W=-nRT ln(V₂/V₁)', examYear: '2023大学物理期末' }
    ],
    selfTestQuestions: [
        { question: '理想气体的内能只取决于什么？', answer: '温度（U=ⁿ⁄₂nRT），与体积和压强无关', solutionLink: '等温过程中理想气体内能不变→ΔU=0→Q=-W' },
        { question: '卡诺热机效率的上限由什么决定？', answer: '只取决于高低温热源的温度：η_C=1-T₂/T₁——低冷高热的温差越大、效率越高', solutionLink: '一切热机效率都不可能超过对应温差的卡诺效率——热力学第二定律的推论' },
        { question: '热力学第二定律否定的是什么？', answer: '否定第二类永动机（从单一热源吸热全部变为功的热机）——必须有低温热源排热', solutionLink: '第一定律否定第一类永动机（能量守恒）；第二定律否定第二类永动机（熵增）' },
        { question: '熵增原理的意义是什么？', answer: '孤立系统的熵永不减少——一切自发过程向着更无序的方向发展（从有序→混乱不可逆）', solutionLink: '微观上：熵=S=k lnΩ，Ω是微观状态数——系统自发趋向概率最大的状态' }
    ],
    knowledgeChain: [
        { step: 1, name: '热力学基础', desc: '温度→热力学第一定律→理想气体内能→热力学第二定律→熵→卡诺循环→热力学的完整框架' },
        { step: 2, name: '热机与动力工程', desc: '卡诺循环→内燃机效率→汽车发动机设计→火力发电→燃气轮机——热力学=热机效率的数学' },
        { step: 3, name: '制冷与能源', desc: '热力学→制冷循环→冰箱/空调→热泵供暖→能源综合利用→碳中和背景下的热功转换' },
        { step: 4, name: '热能与动力工程师', desc: '从蒸汽机革命到新能源时代——热力学始终是能源转换工程的核心理计算工具' }
    ] }
};

// ========== 人工智能导论 溯源链条 ==========
const aiTraceData = {
                trace_ai_def_class: {
                    title: "人工智能的定义与分类",
                    chain: ["AI=Artificial Intelligence→模拟人类智能→弱AI(ANI·专注单一任务·Siri/AlphaGo)→强AI(AGI·人类级通用智能)→超AI(ASI·超越人类)", "图灵测试1950→中文房间论证→符号主义vs连接主义vs行为主义→三大学派各有优劣", "AI能力层级→感知(图像识别)→认知(自然语言理解)→决策(推荐系统)→创造(AIGC生成)", "AI产品经理·AI研究员→区分技术成熟度和商业可行性", "理解AI定义与分类=看懂AI新闻的核心素养→分清'科幻'和'科学'"]
                },
                trace_ai_history: {
                    title: "AI的发展历史",
                    chain: ["1956达特茅斯会议→AI诞生→早期乐观→机器翻译失败→第一次AI寒冬1974-1980", "专家系统80年代→知识工程→MYCIN医疗诊断→Lisp机器→第二次AI寒冬1987-1993", "1997深蓝击败国际象棋冠军→统计学习兴起→2006 Hinton深度学习→2012 AlexNet→ImageNet图像识别突破", "2016 AlphaGo击败李世石→2017 Transformer→2018 BERT→2022 ChatGPT→大模型时代", "AI发展史=三起两落→理解历史避免重蹈覆辙→当前热潮驱动→大数据+GPU算力+深度学习三轮"]
                },
                trace_ai_applications: {
                    title: "AI的主要应用领域",
                    chain: ["CV计算机视觉→人脸识别/目标检测→ImageNet→ResNet/YOLO→安防/医疗影像/自动驾驶感知", "NLP自然语言处理→机器翻译/情感分析→BERT/GPT→ChatGPT=通用对话→信息检索/智能客服", "自动驾驶→L0~L5分级→感知+规划+控制→激光雷达+视觉融合→特斯拉/Waymo→出行革命", "游戏AI→AlphaGo/AlphaStar/OpenAI Five→强化学习→操作控制/策略博弈→AI研究理想实验台", "AI应用=技术+场景交叉→选对赛道等于成功一半→CV+NLP+自动驾驶+游戏AI=四大主战场"]
                },
                trace_ai_ethics: {
                    title: "AI伦理与安全",
                    chain: ["算法偏见→训练数据偏差→性别/种族歧视→Amazon招聘算法弃用→公平性指标→偏见检测", "隐私→数据收集→人脸识别滥用→GDPR欧洲通用数据保护条例→差分隐私→联邦学习→数据最小化", "可解释性→黑盒模型→LIME/SHAP→医疗/金融必须可解释→可解释AI(XAI)", "AI安全→对抗样本(熊猫变长臂猿)→AI对齐问题(Alignment)→超级智能风险→OpenAI/Anthropic安全研究", "AI伦理=工程师的社会责任→技术向善→偏见·隐私·可解释·安全→不是可选项而是必选项"]
                },
                trace_ai_blind_search: {
                    title: "盲目搜索（BFS、DFS）",
                    chain: ["BFS广度优先→队列→逐层扩展→找到最短路径→空间O(b^d)大→DFS深度优先→栈→深入到底→空间O(bd)小→可能陷入无限深", "DFS变体→深度限制→迭代加深(ID-DFS)→结合DFS空间优+BFS最优→理想选择", "搜索问题形式化→初始状态·目标状态·后继函数·路径代价→状态空间→搜索树", "盲目搜索→AI基础→游戏寻路→网络爬虫→社交网络好友推荐", "BFS/DFS=所有智能搜索算法的起点→理解它们才能理解A*和启发式搜索"]
                },
                trace_ai_astar: {
                    title: "启发式搜索（A*算法、启发函数设计）",
                    chain: ["A*=BFS+启发函数→f(n)=g(n)+h(n)→g(n)=起点到n实际代价→h(n)=n到终点估计代价→h=0退化为Dijkstra", "可采纳性→h(n)≤真实代价→保证A*找到最优解→一致性→h(n)≤c(n,n')+h(n')→保证每个节点只扩展一次", "启发函数设计→曼哈顿距离(网格)→欧氏距离(连续空间)→错位数(八数码)→好的启发=高估少的紧下界", "A*应用→GPS导航→游戏NPC寻路(Unity NavMesh)→机器人路径规划(RRT)→物流配送路线", "A*=Dijkstra升级版→加了方向感的搜索→用启发函数引导搜索方向→又快又准"]
                },
                trace_ai_game_tree: {
                    title: "博弈树搜索（Minimax、α-β剪枝）",
                    chain: ["Minimax→零和博弈→MAX节点选最大→MIN节点选最小→递归到叶子→回溯→复杂度O(b^d)→完整博弈树太大", "α-β剪枝→α=MAX当前最好值→β=MIN当前最好值→剪掉不影响结果的分支→理想情况O(b^(d/2))→深度翻倍", "评估函数→棋局打分→特征加权→象棋子力+位置+灵活性→设计好坏决定棋力", "博弈树搜索→国际象棋(深蓝1997)→围棋(AlphaGo MCTS)→游戏AI决策→回合制策略游戏", "Minimax+α-β剪枝=对决类AI核心→从井字棋到复杂博弈→理解对手思维→零和博弈最优决策"]
                },
                trace_ai_knowledge_repr: {
                    title: "知识表示与推理（谓词逻辑、产生式系统）",
                    chain: ["谓词逻辑→一阶逻辑→常量·变量·谓词·量词(∀∃)→知识库→推理规则→归结原理→证明定理", "产生式系统→IF-THEN规则→工作内存→推理引擎→前向链(数据驱动)→后向链(目标驱动)→专家系统核心", "语义网络→节点=概念→边=关系→is-a/part-of→知识图谱基础→语义推理", "知识表示→专家系统(MYCIN)→知识图谱(Google Knowledge Graph)→企业知识库→规则引擎", "知识表示=让机器'理解'世界的框架→从逻辑到图谱→推理=从已知推导未知→AI认知核心"]
                },
                trace_ai_supervised: {
                    title: "监督学习概述（回归与分类）",
                    chain: ["监督学习=有标签数据→训练→输入X预测输出y→回归(连续值)→分类(离散标签)→损失函数衡量误差", "训练流程→数据收集→数据预处理→特征工程→模型选择→训练→评估→调参→部署", "偏差vs方差→偏差(欠拟合·模型太简单)→方差(过拟合·模型太复杂)→偏差-方差权衡→正则化", "监督学习→房价预测(回归)→垃圾邮件过滤(分类)→信贷审批→医疗诊断→最广泛的ML范式", "监督学习=机器学习第一课→有答案的学习→回归+分类→数据质量>算法复杂度"]
                },
                trace_ai_linear_reg: {
                    title: "线性回归与逻辑回归",
                    chain: ["线性回归→y=wx+b→最小二乘法→均方误差MSE→梯度下降求解→多元线性回归→多重共线性→R²评价", "逻辑回归→分类!不是回归→sigmoid函数→P(y=1)=1/(1+e^-(wx+b))→交叉熵损失→决策边界线性", "正则化→L1(Lasso·特征选择·稀疏)→L2(Ridge·权重衰减·防过拟合)→ElasticNet=L1+L2", "线性回归→股票价格趋势→销量预测→逻辑回归→疾病预测→广告点击率→信用评分", "线性回归=预测线·逻辑回归=分类线→简单模型的威力→可解释性强→工业界基准模型"]
                },
                trace_ai_decision_tree: {
                    title: "决策树与随机森林",
                    chain: ["决策树→信息熵H(D)=−Σp·logp→信息增益→ID3→增益率→C4.5→基尼系数→CART→递归分裂→过拟合→剪枝", "随机森林→Bagging→Bootstrap采样→多棵决策树→投票(分类)/平均(回归)→降低方差→OOB袋外估计", "特征重要性→不纯度减少量→关键特征筛选→解释性→树可视化→医疗诊断/风险评估", "集成学习→Bagging(并·降方差)→Boosting(串·降偏差)→Adaboost→GBDT→XGBoost/LightGBM→Kaggle神器", "决策树→随机森林=从一棵树到一片森林→集成学习力量→单一模型有偏→多模型投票=更稳健"]
                },
                trace_ai_knn: {
                    title: "K近邻算法（KNN）",
                    chain: ["KNN→惰性学习→无显式训练→新样本计算与所有训练样本距离→选K个最近邻→投票(分类)/平均(回归)", "距离度量→欧氏距离(常用)→曼哈顿距离→余弦相似度(文本)→K值选择→K小·复杂·过拟合→K大·平滑·欠拟合", "KNN优缺点→优点·简单·无需训练·新类易加→缺点·预测慢O(nd)·维度灾难·需存储全数据·不平衡敏感", "KD-Tree/Ball-Tree→空间索引→加速近邻搜索→高维退化为线性→LSH局部敏感哈希处理高维", "KNN=机器学习中最简单的算法→但实用→近朱者赤近墨者黑→你的类别=离你最近的人决定的→直觉=数据驱动"]
                },
                trace_ai_model_eval: {
                    title: "模型评估（交叉验证、混淆矩阵、ROC曲线）",
                    chain: ["混淆矩阵→TP/FP/FN/TN→准确率=(TP+TN)/all→查准率Precision=TP/(TP+FP)→查全率Recall=TP/(TP+FN)→F1=调和平均", "ROC曲线→TPR-FPR曲线→AUC=0.5随机·1.0完美→PR曲线(正负样本不平衡时)→阈值选择", "交叉验证→K-Fold→Holdout留出→分层采样→时间序列交叉验证→防止数据泄露→评估稳定性", "过拟合检测→训练集误差低·验证集误差高→欠拟合=两者都高→学习曲线诊断→早停·正则化·加数据", "模型评估=不看广告看疗效→准确率骗人(样本不均衡)→AUC+PR+F1=组合评估→好的评估=可靠的模型上线"]
                },
                trace_ai_kmeans: {
                    title: "K-Means聚类",
                    chain: ["K-Means→选K个中心→分配样本到最近中心→更新中心为均值→迭代至收敛→EM算法特例→局部最优", "K选择→肘部法则→轮廓系数→间隔统计量→业务需求定K→初始中心敏感→K-Means++→多次运行取最优", "K-Means→优点·快O(n·K·d·t)·简单→缺点·K需预设·球形假设·对离群点敏感·局部最优→MiniBatch K-Means加速", "聚类验证→外部指标(已知标签·调整兰德指数)→内部指标(无标签·轮廓系数)", "K-Means=最经典聚类→客户分群→图像压缩(颜色量化)→异常检测→无监督学习的标配算法"]
                },
                trace_ai_hierarchical: {
                    title: "层次聚类",
                    chain: ["凝聚层次→自底向上→每个点自成一簇→合并最近簇→直到一簇→树状图(Dendrogram)→切割得任意k簇", "簇间距离→单链(最近·长条)→全链(最远·紧凑)→组平均(中间·稳健)→Ward法(最小方差·常用)", "分裂层次→自顶向下→DIANA算法→优点·无需预设K→树状图可视化→缺点·O(n³)→大数据慢", "层次聚类→基因表达分析→文档层次分类→生物学物种分类树→零售品类结构", "层次聚类=无需预设K的聚类→树状图=可解释性强→选K只需一条水平线→层次结构天然对应真实场景"]
                },
                trace_ai_pca: {
                    title: "PCA主成分分析",
                    chain: ["PCA→降维→找方差最大方向→协方差矩阵特征分解→特征值·特征向量→保留前k个主成分→降维+去噪", "标准流程→数据中心化→协方差矩阵→特征分解→排序→选累计方差>95%的k→投影→低维表示", "PCA应用→数据可视化(2D/3D)→去噪→特征提取→加速后续算法→局限·线性·对尺度敏感(需标准化)", "t-SNE/UMAP→非线性降维→保留局部结构→可视化神器→不能用于特征提取(无显式映射)", "PCA=降维之王→高维数据压缩→去冗余→保留最大方差方向→从100维到2维→可视化理解数据本质"]
                },
                trace_ai_apriori: {
                    title: "关联规则挖掘（Apriori算法）",
                    chain: ["关联规则→购物篮分析→面包→牛奶→支持度=P(A∩B)→置信度=P(B|A)→提升度=P(B|A)/P(B)→衡量关联强度", "Apriori→频繁项集→先验原理·子集非频繁→父集也非频繁→逐层搜索→候选-剪枝→重复→效率关键", "FP-Growth→FP-Tree→不用候选集→比Apriori快→大数据挖掘→频繁模式直接压缩树", "关联规则→电商推荐(买了A还买B)→超市货架→金融关联→网络安全异常模式→文本主题关联", "Apriori=啤酒尿布经典→if-then规则→揭示数据间隐藏关联→推荐系统元老→虽老但经典"]
                },
                trace_ai_perceptron: {
                    title: "感知机模型",
                    chain: ["感知机1958→Rosenblatt→二分类线性模型→f(x)=sign(w·x+b)→激活函数阶跃→梯度下降更新w+b→线性可分收敛", "多层感知机MLP→隐藏层→非线性激活→克服线性不可分(XOR)→万能近似定理→前馈神经网络基础", "感知机局限→线性分类器→无法XOR→Minsky1969批判→导致AI寒冬→多层+非线性=突破→神经网络复兴", "感知机→单个神经元→权重+偏置+激活→计算y=f(∑w_i·x_i+b)→深度学习大厦的最小砖块", "感知机=神经网络DNA→一个神经元→输入加权求和→激活决定输出→千万个神经元组网→深度学习"]
                },
                trace_ai_activation: {
                    title: "激活函数（Sigmoid、ReLU、Tanh）",
                    chain: ["Sigmoid→σ(x)=1/(1+e^(-x))→输出(0,1)→梯度消失(饱和区导数≈0)→非零中心→现在主要用在输出层(二分类)", "Tanh→tanh(x)=(e^x-e^(-x))/(e^x+e^(-x))→输出(-1,1)→零中心→梯度消失同→优于Sigmoid→RNN常用", "ReLU→f(x)=max(0,x)→计算简单→缓解梯度消失→稀疏激活→最常用→Dying ReLU(负输入梯度=0永久)→LeakyReLU修正", "高级激活→ELU/SELU/GELU→GELU=BERT/GPT默认→Swish→处处可导→自适应激活", "激活函数=神经元的开关→没有非线性→多层=一层→加法变乘法→深度学习靠非线性→ReLU=默认起点"]
                },
                trace_ai_backprop: {
                    title: "反向传播算法",
                    chain: ["反向传播1986→Rumelhart→链式法则逐层计算梯度→输出层误差→反向传播→更新权重→训练神经网络的核心算法", "前向传播→输入→隐藏→输出→计算损失→反向传播→计算∂Loss/∂w→梯度下降→更新w=w−η·∂Loss/∂w", "BP四步→①前向算输出·缓存中间值→②输出层梯度→③反向逐层链式→④更新参数→迭代至收敛", "梯度消失→深层网络·Sigmoid→梯度指数级衰减→浅层几乎不更新→改进·ReLU+BatchNorm+残差连接", "反向传播=深度学习的发动机→链式法则+梯度下降→从输出到输入反向传误差→让网络自主调整权重→学习"]
                },
                trace_ai_cnn: {
                    title: "CNN卷积神经网络概念",
                    chain: ["CNN三层→卷积层(特征提取·局部连接·权值共享)→池化层(降维·最大/平均池化·防过拟合)→全连接层(分类)", "卷积操作→滤波器/卷积核滑过图像→点乘求和→特征图→多个核=多个特征→边缘·纹理·形状逐层抽象", "经典CNN→LeNet-5(1998)→AlexNet(2012)→VGG(更深)→GoogLeNet(Inception)→ResNet(残差·152层)", "CNN应用→图像分类→目标检测(YOLO/Faster-RCNN)→图像分割(U-Net)→人脸识别→医学影像→自动驾驶", "CNN=图像识别之王→卷积核=特征探测器→底层边缘→中层纹理→高层语义→逐层抽象=人类的视觉皮层"]
                },
                trace_ai_rnn: {
                    title: "RNN/LSTM概念",
                    chain: ["RNN循环神经网络→处理序列→隐藏状态h_t=f(h_(t−1),x_t)→共享参数→梯度消失/爆炸→长期依赖问题", "LSTM长短期记忆→遗忘门(扔掉什么)·输入门(记住什么)·输出门(输出什么)→细胞状态c_t=长时记忆→解决长期依赖", "GRU简化LSTM→重置门+更新门→参数更少→效果相当→双向RNN→深层RNN", "RNN/LSTM→文本生成/机器翻译/语音识别→时序预测/股票预测→Seq2Seq+Attention→Transformer取代RNN", "RNN=序列模型→记忆力→LSTM=选择性记忆→遗忘+更新+输出→门控机制→Transformer出现前NLP标配"]
                }
};

Object.assign(knowledgeTraceData, aiTraceData);

// ========== 嵌入式系统开发与应用 溯源链条 ==========
const embeddedTraceData = {
                trace_embedded_def: {
                    title: "嵌入式系统的定义与特点",
                    chain: ["嵌入式系统=以应用为中心·软硬件可裁剪·专用计算机系统→体积小·功耗低·实时性→无处不在的计算", "四大特征→①专用性强(为特定任务设计)→②资源受限(内存·算力·功耗)→③实时响应(硬实时vs软实时)→④高可靠性(工业级·车规级)", "嵌入式vs通用PC→PC通用但功耗大体积大→嵌入式定制化·小体积·低功耗·成本敏感→手机就是最复杂的嵌入式系统", "嵌入式硬件→处理器(MCU/MPU)→存储器(Flash/RAM)→外设接口(UART/I2C/SPI)→传感器→执行器→PCB设计→嵌入式硬件工程师"]
                },
                trace_embedded_composition: {
                    title: "嵌入式系统的组成",
                    chain: ["嵌入式系统四层架构→硬件层(处理器+外设)→驱动层(HAL库·寄存器操作)→操作系统层(RTOS/Linux)→应用层(业务逻辑)", "处理器核心→MCU(单片机·Cortex-M)→MPU(应用处理器·Cortex-A)→DSP(数字信号处理)→FPGA(可编程逻辑)", "存储器层次→片内Flash(代码存储)→SRAM(数据·堆栈运算)→EEPROM(掉电保存)→外部存储(SD卡·SPI Flash)", "外设与接口→GPIO(通用输入输出)→定时器→ADC/DAC→通信接口→从芯片到系统→嵌入式系统架构师"]
                },
                trace_embedded_processor: {
                    title: "嵌入式处理器分类",
                    chain: ["单片机MCU→51/AVR/PIC→Cortex-M系列(ST/STM32/GD32)→集成CPU+RAM+Flash+外设→单芯片方案·成本最低", "ARM处理器→Cortex-M(微控制器·低功耗)→Cortex-R(实时·汽车/工业)→Cortex-A(应用处理器·Linux/Android)→ARM=嵌入式市场霸主", "DSP数字信号处理器→哈佛结构·硬件乘法器→FFT/滤波器→音频/图像/通信处理→TI C2000/C5000/C6000系列", "FPGA现场可编程门阵列→硬件可重构→并行计算→高速接口→原型验证→Xilinx/Intel(Altera)→RTL设计→嵌入式FPGA工程师"]
                },
                trace_embedded_domains: {
                    title: "嵌入式系统的应用领域",
                    chain: ["物联网IoT→智能家居(智能灯/门锁)→穿戴设备(手表/手环)→智慧城市→海量互联→IoT嵌入式工程师", "汽车电子→ECU(发动机控制)→BMS(电池管理)→ADAS(辅助驾驶)→车规级MCU→CAN/LIN总线→汽车嵌入式工程师", "消费电子→智能手机→平板→智能音箱→无人机→游戏手柄→大出货量·极致成本控制", "工业控制→PLC(可编程逻辑控制器)→工业机器人→数控机床→SCADA→工业4.0→工业嵌入式工程师"]
                },
                trace_embedded_51arch: {
                    title: "51单片机架构",
                    chain: ["Intel 8051→8位MCU·哈佛结构→40引脚·4KB ROM·128B RAM→经典入门→STC/AT89C51国产变体", "51寄存器→A累加器·B寄存器·PSW程序状态字·SP堆栈指针·DPTR数据指针→4组R0-R7工作寄存器组", "51最小系统→晶振(时钟源)→复位电路→电源→EA/VPP引脚→程序存储器选择→面包板就能跑", "51→嵌入式入门殿堂→理解寄存器级编程→为ARM Cortex-M打下基础→嵌入式软件工程师必修课"]
                },
                trace_embedded_stm32: {
                    title: "STM32/Cortex-M架构",
                    chain: ["ARM Cortex-M→32位RISC→哈佛结构→三级流水线→Thumb-2指令集→NVIC向量中断→SysTick系统定时器", "STM32系列→F0(入门·Cortex-M0)→F1(主流·M3→最流行)→F4(高性能·M4→DSP+FPU)→H7(旗舰·M7→600MHz)→L系列(超低功耗)", "STM32开发→Keil/IAR→HAL库(硬件抽象层)→CubeMX图形化配置(引脚·时钟·外设)→CMSIS标准→三步建工程", "Cortex-M→从51的8位到ARM32位→性能功耗平衡→物联网/可穿戴/工业控制→嵌入式开发首选平台"]
                },
                trace_embedded_gpio: {
                    title: "GPIO与中断系统",
                    chain: ["GPIO通用输入输出→推挽输出/开漏输出/浮空输入/上拉输入→ODR寄存器控制输出→IDR寄存器读取输入→引脚复用AF→LED·按键最简实践", "中断机制→CPU停下当前任务→保存现场(压栈)→执行ISR中断服务函数→恢复现场→返回→比轮询高效万倍→事件驱动", "NVIC嵌套向量中断控制器→优先级分组(抢占优先级+子优先级)→中断向量表(0号栈顶→N号外设)→中断使能/挂起/标志", "GPIO+中断→按键消抖→旋转编码器→电机霍尔传感器→红外遥控→嵌入式设备人机交互基础→嵌入式驱动工程师"]
                },
                trace_embedded_uart: {
                    title: "UART/RS232/RS485串行通信",
                    chain: ["UART通用异步收发→TXD发送·RXD接收→起始位+数据位(5~9)+校验位+停止位→波特率(bps)=每秒传输比特数→全双工·点对点", "RS232→±12V电平→DB9接口→PC串口→距离15m→全双工→工业设备·调试串口→USB转TTL(CH340/CP2102)", "RS485→差分信号(A-B)→抗干扰强·1200m→半双工·多节点(最多256个)→Modbus协议→工业现场总线→工控标配", "UART→GPS模块(AT指令)→蓝牙HC-05→WiFi ESP8266→串口屏→上位机通信→调试利器printf重定向→嵌入式通信基石"]
                },
                trace_embedded_i2c: {
                    title: "I2C总线协议",
                    chain: ["I2C(Inter-Integrated Circuit)→两线制·SCL时钟+SDA数据→主从架构→7位/10位地址→多主多从→400kHz/1MHz/3.4MHz", "I2C时序→起始条件SCL高SDA降→地址+读写位→ACK应答→数据字节→ACK→停止条件SCL高SDA升→优雅握手协议", "I2C典型器件→EEPROM(AT24C02)→温湿度传感器(SHT30)→OLED显示屏(SSD1306)→RTC时钟(DS3231)→I/O扩展(PCF8574)", "I2C→连接传感器/显示屏/存储→两线挂多设备→节省引脚→物联网终端首选传感器总线→嵌入式硬件工程师必修"]
                },
                trace_embedded_spi: {
                    title: "SPI总线协议",
                    chain: ["SPI串行外设接口→四线制·SCLK时钟+MOSI主机出从入+MISO主机入从出+SS片选→全双工·高速(10MHz+).推挽驱动·无寻址", "SPI四种模式(CPOL/CPHA)→模式0(空闲低·首沿采样)→模式3(空闲高·二沿采样)→主从必须模式一致→示波器抓时序调试", "SPI典型器件→Flash(W25Q64)→LCD(TFT·ST7789)→ADC(MCP3008)→SD卡→以太网(ENC28J60)→陀螺仪(MPU6050)", "SPI vs I2C→SPI快·全双工·无地址→I2C省引脚·有地址·多设备→LCD/高速存储用SPI→传感器用I2C→选型核心"]
                },
                trace_embedded_adc: {
                    title: "ADC/DAC模数数模转换",
                    chain: ["ADC模数转换→连续模拟量→离散数字量→采样(奈奎斯特定理·fs>2fmax)→量化(N位→2^N级)→编码→二进制输出→传感器信号采集第一步", "ADC关键参数→分辨率(位数·12位=4096级)→精度(INL/DNL)→采样率(SPS)→参考电压Vref→STM32内置12位ADC·多通道·DMA传输", "DAC数模转换→数字编码→模拟电压/电流→R-2R梯形网络→PWM+低通滤波模拟DAC→音频输出/可调电源/波形发生器", "ADC/DAC→温湿度采集→光照强度→电机电流采样→音频播放→示波器DIY→从物理世界到数字世界的桥梁→嵌入式数据采集工程师"]
                },
                trace_embedded_rtos: {
                    title: "RTOS概述",
                    chain: ["RTOS实时操作系统→任务调度·资源管理·中断处理→确定性响应时间→硬实时(超时即失败·汽车/医疗)→软实时(允许偶尔超时·消费电子)", "RTOS核心组件→任务管理(创建/删除/挂起/恢复)→调度器(抢占式·时间片)→任务间通信(信号量·消息队列·邮箱·事件组)→内存管理(静态/动态)", "裸机vsRTOS→裸机(超级循环+中断·简单但扩展难)→RTOS(多任务并行·优先级调度·复杂系统)→FreeRTOS/RT-Thread/μC/OS", "RTOS→让单片机像多线程一样工作→无人机飞控(姿态解算+控制+通信)→机器人(多传感器融合)→RTOS架构师"]
                },
                trace_embedded_freertos: {
                    title: "FreeRTOS任务管理",
                    chain: ["FreeRTOS→开源·轻量·市场占有率最高→Cortex-M系列完美支持→CMSIS-RTOS API封装→任务=独立执行线程→4种状态·运行/就绪/阻塞/挂起", "任务创建→xTaskCreate(函数指针·栈大小·优先级)→vTaskStartScheduler()→优先级0最低→configMAX_PRIORITIES→高优先级抢占低优先级", "任务通信→信号量(计数/二值→同步·互斥)→消息队列(xQueueSend/xQueueReceive→任务间数据传递)→互斥量(优先级继承·防反转)", "FreeRTOS实践→传感器采集任务(高优先级)→数据处理任务→通信上报任务(低优先级)→各司其职→优雅的多任务架构→嵌入式RTOS工程师"]
                },
                trace_embedded_sensor: {
                    title: "传感器数据采集",
                    chain: ["传感器=物理世界感知器→温湿度(DHT22/SHT30)→光照(BH1750)→加速度/陀螺仪(MPU6050)→气压(BMP280)→气体(MQ系列)→GPS定位", "采集流程→传感器选型→接口协议确定(I2C/SPI/UART)→驱动开发(寄存器配置·读数据)→数据滤波(均值·中值·卡尔曼)→校准→数据存储/上传", "数据滤波→均值滤波(平滑但延迟)→中值滤波(去脉冲噪声)→互补滤波(加速度+陀螺仪融合→姿态角)→卡尔曼滤波(最优估计·无人机必备)", "传感器→智能家居(温湿度·光照→自动调控)→可穿戴(心率·姿态→健康监测)→工业(压力·流量→过程控制)→数据采集工程师"]
                },
                trace_embedded_motor: {
                    title: "电机控制",
                    chain: ["步进电机→每脉冲转动固定角度(步距角1.8°·200步/圈)→开环控制→A4988/DRV8825驱动→3D打印机/CNC→精准定位但可能丢步", "舵机→PWM信号控制角度(0.5ms~2.5ms脉宽→0°~180°)→内置电位器闭环→机器人关节/云台→简单易用但角度有限", "直流电机→PWM调速→H桥驱动(L298N/TB6612)→正反转+调速→闭环需编码器→小车/风扇→转速=占空比×最大转速", "电机控制→机器人底盘(差速驱动)→云台稳定(舵机)→机械臂(步进/伺服)→无人机(无刷电机·电调)→嵌入式运动控制工程师"]
                },
                trace_embedded_wireless: {
                    title: "无线通信",
                    chain: ["蓝牙BLE(低功耗)→2.4GHz→主从模式→GATT服务/特征→手机App通信→HC-05经典蓝牙→HM-10 BLE模块→穿戴设备·智能家居", "WiFi→ESP8266/ESP32→TCP/UDP→MQTT协议→连接互联网→OTA远程升级→AT指令/AT固件→智能插座·天气时钟→物联网标配", "LoRa(Long Range)→Sub-GHz(433/868/915MHz)→Chirp扩频→超远距离(2-15km)→超低功耗→星型组网→LoRaWAN→智慧农业/抄表", "无线选型→距离短低功耗=BLE→需联网大数据=WiFi→远距离小数据=LoRa→局域组网=ZigBee→NB-IoT(运营商)→物联网无线工程师"]
                },
                trace_embedded_iot: {
                    title: "物联网终端设计",
                    chain: ["物联网终端四层→感知层(传感器+MCU)→传输层(WiFi/4G/LoRa)→平台层(云·MQTT Broker)→应用层(App/Web/数据分析)", "MQTT协议→发布/订阅模型→主题(Topic)→QoS三级(0最多一次·1至少一次·2只一次)→阿里云IoT/EMQX→物联网标准协议", "OTA远程升级→下载固件包→校验CRC32→写入Flash指定地址→Bootloader引导→APP区跳转→FOTA=智能设备不落伍的秘诀", "物联网终端→智能农业(土壤监测+自动灌溉)→智能路灯(光照+人体感应)→共享单车(GPS+BLE+4G)→从最小系统到云端→IoT全栈工程师"]
                }
};

Object.assign(knowledgeTraceData, embeddedTraceData);

            const knowledgeDataAi = {
                ai_overview: { title: '人工智能概述', icon: '🤖', course: '人工智能导论', courseId: 'ai',
                    desc: '人工智能概述带你认识AI的本质与边界。从弱AI到超AI的分类，从达特茅斯会议到ChatGPT的历史，从CV/NLP/自动驾驶到AI伦理——建立完整的AI世界观。这是你进入AI世界的第一站，也是理解所有AI技术的坐标系。',
                    summaryCard: 'AI=模拟人类智能。弱AI(ANI)专注单一任务→强AI(AGI)人类级通用→超AI(ASI)超越人类。1956达特茅斯→两次寒冬→2012深度学习爆发→2022大模型时代。',
                    keyPoints: [
                        { id: 'ai_def_class', title: '人工智能的定义与分类（弱AI/强AI/超AI）', desc: '弱AI(ANI)=专注单一任务·Siri/AlphaGo/推荐系统。强AI(AGI)=人类级通用智能·尚未实现。超AI(ASI)=超越人类·科幻阶段。当前所有AI都是弱AI。图灵测试+中文房间论证→判断智能的标准' },
                        { id: 'ai_history', title: 'AI的发展历史', desc: '1956达特茅斯会议→AI诞生。第一次寒冬(1974-1980)·机器翻译失败。第二次寒冬(1987-1993)·专家系统局限。2012 AlexNet→深度学习爆发。2016 AlphaGo→2017 Transformer→2022 ChatGPT→大模型时代。AI史=三起两落→大数据+GPU+深度学习=三驾马车' },
                        { id: 'ai_applications', title: 'AI的主要应用领域（CV/NLP/自动驾驶/游戏）', desc: 'CV计算机视觉(人脸/检测/分割)→NLP自然语言处理(翻译/对话/BERT/GPT)→自动驾驶(L0~L5·感知+决策→Waymo/特斯拉)→游戏AI(AlphaGo/AlphaStar·强化学习)。选赛道=选方向' },
                        { id: 'ai_ethics', title: 'AI伦理与安全', desc: '算法偏见(训练数据不公)→隐私(GDPR/联邦学习)→可解释性(XAI·LIME/SHAP)→AI安全(对抗样本·AI对齐)→技术向善→伦理=工程师的社会责任底线' }
                    ],
                    interviewQuestions: [
                        { q: '弱AI和强AI有什么区别？当前所有AI属于哪一种？', a: '弱AI(ANI)专注单一领域任务，如AlphaGo只会下棋、ChatGPT只会文本处理，没有真正的"理解"。强AI(AGI)具备人类级别的通用智能，能像人一样学习和解决任何问题——目前尚未实现。超AI(ASI)在所有方面超越人类，属于理论概念。当前所有AI系统都是弱AI——尽管某些"弱AI"在特定任务上超越了人类。判断标准：能否自主迁移学习到完全不同领域？能→强AI，不能→弱AI。' },
                        { q: 'AI经历了哪两次寒冬？原因是什么？给我们什么启示？', a: '第一次寒冬(1974-1980)：早期机器翻译效果极差(如英俄互译)，科研预期过高→资金撤回→AI研究停滞。第二次寒冬(1987-1993)：专家系统维护成本高、通用性差，Lisp机器被廉价PC取代→产业泡沫破裂。启示：①技术承诺不能过度膨胀②AI需要坚实的理论基础而非花哨Demo③当前AI热潮也需要保持清醒——多模态、大模型虽然强大，但仍有关键瓶颈(幻觉、推理深度)，避免第三次寒冬的关键在踏实的工程落地。' }
                    ],
                    exampleQuestions: [
                        { q: '以下哪些属于弱AI的应用？A.AlphaGo下围棋 B.一个能像人类一样学习和工作的机器人 C.ChatGPT写文章 D.Siri设定闹钟', a: 'ACD。AlphaGo只会下棋、ChatGPT只会文本、Siri完成任务——都是弱AI。B描述的通用人工智能(AGI)尚未实现。', level: '基础' }
                    ],
                    selfTestQuestions: [
                        { q: 'AI发展史上的"达特茅斯会议"发生在哪一年？', options: ['1946', '1956', '1966', '1976'], correct: 1 }
                    ],
                    knowledgeChain: [
                        { step: 1, name: 'AI定义与分类', desc: '弱AI→强AI→超AI→三大学派→图灵测试→建立AI世界观' },
                        { step: 2, name: 'AI发展脉络', desc: '两次寒冬→深度学习爆发→大模型时代→三起两落→把握技术节奏' },
                        { step: 3, name: 'AI应用领域', desc: 'CV·NLP·自动驾驶·游戏AI→技术+场景→选对赛道' },
                        { step: 4, name: 'AI伦理·AI产品经理/研究员', desc: '偏见·隐私·可解释·安全→技术向善→从代码到社会责任的AI全栈能力' }
                    ]
                },

                ai_search: { title: '搜索与推理', icon: '🔍', course: '人工智能导论', courseId: 'ai',
                    desc: '搜索是AI最经典的核心技术。从盲目搜索(BFS/DFS)到启发式搜索(A*)，从博弈树(Minimax/α-β剪枝)到知识表示与推理——搜索算法是问题求解的通用框架，也是游戏AI、路径规划、自动推理的数学基础。',
                    summaryCard: 'BFS逐层·DFS深潜·迭代加深取最优。A*=g+h·Dijkstra+h=0。Minimax双人零和·α-β剪枝省一半。谓词逻辑+产生式系统=知识推理。',
                    keyPoints: [
                        { id: 'ai_blind_search', title: '盲目搜索（BFS、DFS）', desc: 'BFS广度优先→队列·逐层·最短路径·空间O(b^d)大。DFS深度优先→栈·深潜·空间O(bd)小·可能无限深。深度限制+迭代加深(ID-DFS)→兼顾BFS最优+DFS空间优。搜索问题形式化：状态·后继·目标·代价' },
                        { id: 'ai_astar', title: '启发式搜索（A*算法、启发函数设计）', desc: 'A*f(n)=g(n)+h(n)。可采纳性h≤h*保证最优。一致性h(n)≤c(n,n\')+h(n\')每节点扩一次。曼哈顿/欧氏/错位数设计启发。h=0→Dijkstra·h完美→直通最优。A*应用：GPS·游戏寻路·机器人路径规划' },
                        { id: 'ai_game_tree', title: '博弈树搜索（Minimax、α-β剪枝）', desc: 'Minimax→MAX取大·MIN取小·递归至叶·回溯。α-β剪枝→α=MAX最好值·β=MIN最好值→剪无关分支→深度翻倍。评估函数设计=棋力关键。深蓝/AlphaGo=博弈树+学习' },
                        { id: 'ai_knowledge_repr', title: '知识表示与推理（谓词逻辑、产生式系统）', desc: '一阶谓词→∀∃→知识库→归结推理。IF-THEN产生式→前向/后向链→专家系统核心。语义网络→知识图谱。知识+推理=AI认知基础' }
                    ],
                    interviewQuestions: [
                        { q: 'A*算法中启发函数h(n)的设计有什么要求？如果h(n)高估了会怎样？', a: 'A*要求h(n)可采纳(admissible)：h(n)≤h*(n)，即估计代价≤实际最优代价。满足可采纳性→A*保证找到最优解。如果h(n)高估(＞h*)→A*可能错过最优路径，因为算法会"低估"那些看起来远但实际近的节点。一致性(consistent)h(n)≤c(n,n\')+h(n\')→每个节点只扩展一次。实际设计：曼哈顿距离(网格·无障碍)、欧氏距离(连续空间·无障碍)、错位数(八数码)——都是可采纳的。好的启发=尽量接近h*但不高估→紧下界。' },
                        { q: 'α-β剪枝为什么能提升博弈树搜索效率？最多能剪掉多少分支？', a: 'α-β剪枝利用已搜索分支的信息来"剪掉"不可能是最优解的分支。α记录MAX当前最佳值，β记录MIN当前最佳值。当某节点值≤α(对MAX)或≥β(对MIN)时，该节点其余分支不再搜索——因为己方已有更好选择，对手不会让这个分支发生。理想情况(完美排序)→复杂度O(b^(d/2))→深度翻倍！实际通过启发式排序(先搜好的走法如吃子)→接近理论最优。这就是深蓝能搜索12层的原因——α-β剪枝将搜索空间压缩了99%以上。' }
                    ],
                    exampleQuestions: [
                        { q: '在8数码问题(3×3滑块)中，下列哪个是可采纳的启发函数？A.错位数 B.曼哈顿距离 C.错位数+曼哈顿距离 D.曼哈顿距离×2', a: 'ABC都≤实际步数→可采纳。D高估→不可采纳。曼哈顿距离比错位数更接近真实步数→A*搜索效率更高。', level: '基础' }
                    ],
                    selfTestQuestions: [
                        { q: 'A*算法中f(n)由哪两部分组成？', options: ['g(n)+h(n)', '深度+宽度', '代价+时间', '路径+节点'], correct: 0 }
                    ],
                    knowledgeChain: [
                        { step: 1, name: '盲目搜索BFS/DFS', desc: 'BFS→DFS→迭代加深→搜索框架→状态·后继·目标·代价' },
                        { step: 2, name: '启发式搜索A*', desc: 'f=g+h→可采纳→一致性→Dijkstra→导航·路径规划' },
                        { step: 3, name: '博弈·推理', desc: 'Minimax→α-β→谓词逻辑→知识图谱→游戏AI·专家系统' },
                        { step: 4, name: '游戏AI/自动驾驶/知识工程', desc: 'A*→导航→自动驾驶感知/规划→AlphaGo→搜索=AI永远的经典' }
                    ]
                },

                ai_ml: { title: '机器学习基础', icon: '📈', course: '人工智能导论', courseId: 'ai',
                    desc: '机器学习是当代AI的引擎。从监督学习(回归/分类)到核心算法(线性回归、决策树、KNN)，再到模型评估——机器学习基础奠定了从数据中学习规律的完整方法论。掌握这些经典算法，你才能真正理解深度学习为什么有效。',
                    summaryCard: '监督学习=有标签·回归+分类。线性回归=拟合直线→逻辑回归=分类曲线(sigmoid)。决策树=信息熵分裂→随机森林=多树投票。KNN=惰性学习。评估=混淆矩阵+ROC+AUC+交叉验证。',
                    keyPoints: [
                        { id: 'ai_supervised', title: '监督学习概述（回归与分类）', desc: '监督学习=有标签数据(X,y)→学习映射f:X→y。回归=预测连续值(房价)→均方误差。分类=预测离散标签(垃圾邮件)→交叉熵。偏差vs方差→欠/过拟合→正则化。数据质量>算法复杂度' },
                        { id: 'ai_linear_reg', title: '线性回归与逻辑回归', desc: '线性回归y=wx+b→MSE最小二乘→梯度下降。逻辑回归→sigmoid→P(y=1)=1/(1+e^{-(wx+b)})→二分类·决策边界线性。L1(Lasso选特征)→L2(Ridge防过拟合)→可解释性强·工业界基准' },
                        { id: 'ai_decision_tree', title: '决策树与随机森林', desc: '决策树→熵H=−Σplogp→信息增益(C4.5)/基尼(CART)→递归分裂→剪枝防过拟合。随机森林=Bagging多树→Bootstrap采样→投票→降方差→OOB评估→特征重要性→强基线' },
                        { id: 'ai_knn', title: 'K近邻算法（KNN）', desc: 'KNN=惰性学习·无训练→新样本计算训练集距离→选K最近→投票→近朱者赤。K小过拟合·K大欠拟合。距离·欧氏/曼哈顿/余弦。优缺点·简单·预测慢·维度灾难→KD-Tree加速' },
                        { id: 'ai_model_eval', title: '模型评估（交叉验证、混淆矩阵、ROC曲线）', desc: '混淆矩阵TP/FP/FN/TN→Precision/Recall/F1→ROC→AUC(0.5随机·1完美)→PR曲线(不均衡样本)→K-Fold交叉验证→防过拟合·早停·正则化·加数据' }
                    ],
                    interviewQuestions: [
                        { q: '逻辑回归叫"回归"，为什么用来分类？它与线性回归的核心区别是什么？', a: '逻辑回归虽然名字带"回归"，但核心是做二分类。区别在于：①输出层——线性回归输出连续值(wx+b)，逻辑回归在wx+b后加sigmoid函数→输出(0,1)概率值→阈值0.5决定类别。②损失函数——线性回归用MSE(均方误差)，逻辑回归用交叉熵(Cross-Entropy)。③本质——逻辑回归=线性模型+sigmoid激活→仍然是线性分类器(决策边界是直线/超平面)。之所以叫"回归"因为它预测的是概率(连续值)→回归的统计含义→历史原因。' },
                        { q: '过拟合和欠拟合分别是什么？如何诊断和解决？', a: '欠拟合(High Bias)→模型太简单·训练集和验证集误差都高→增加模型复杂度/加特征/减正则化。过拟合(High Variance)→模型太复杂·训练集误差低·验证集误差高→模型"背"了训练数据→加训练数据/加正则化(L1/L2)/早停/降特征(Dropout)/集成学习。诊断工具：学习曲线(Learning Curve)→训练+验证误差随数据量变化→两条线差距大=过拟合·都高=欠拟合。黄金法则：先保证能过拟合(模型足够强)→再加正则化/数据缓解。' }
                    ],
                    exampleQuestions: [
                        { q: 'KNN中K=1和K=100分别会出现什么问题？', a: 'K=1→每个测试样本只看最近1个邻居→决策边界高度锯齿化→过拟合→对噪声极度敏感。K=100(总样本200)→看一半邻居→决策边界过于平滑→欠拟合→大类的样本会"淹没"小类→分类退化为多数类预测。K的选择=偏差-方差权衡→通常交叉验证搜索[1,sqrt(n)]区间。', level: '中等' }
                    ],
                    selfTestQuestions: [
                        { q: '以下哪个不是监督学习算法？A.线性回归 B.决策树 C.K-Means D.逻辑回归', options: ['A', 'B', 'C', 'D'], correct: 2 }
                    ],
                    knowledgeChain: [
                        { step: 1, name: '监督学习', desc: '回归+分类→线性·树·KNN→损失函数→梯度下降→从数据学规律' },
                        { step: 2, name: '经典算法', desc: '线性回归→逻辑回归→决策树→KNN→四件套→工业界基准模型' },
                        { step: 3, name: '模型评估', desc: '交叉验证→ROC/AUC→过拟合诊断→调参→模型上线前的质量保证' },
                        { step: 4, name: '数据分析师/算法工程师', desc: 'ML基础→特征工程→模型部署→Kaggle竞赛→面试必备→AI岗位入门基石' }
                    ]
                },

                ai_unsupervised: { title: '无监督学习', icon: '🧩', course: '人工智能导论', courseId: 'ai',
                    desc: '真实世界的数据大多没有标签。无监督学习让机器自己发现数据中的隐藏结构——聚类(K-Means/层次聚类)将相似数据归组，降维(PCA)压缩高维数据，关联规则(Apriori)挖掘事物间的隐藏联系。这就是从"黑箱"中发现规律的艺术。',
                    summaryCard: 'K-Means=选中心→分配→更新→迭代。层次聚类=树状图·无需预设K。PCA=方差最大方向→降维。Apriori=频繁项集→支持度+置信度→购物篮分析。',
                    keyPoints: [
                        { id: 'ai_kmeans', title: 'K-Means聚类', desc: '选K中心→分配→更新均值→迭代收敛→EM思想。K选·肘部·轮廓系数→K-Means++→MiniBatch加速。优点·快简单→缺点·K预设·球形假设·离群敏感→多次运行取最优' },
                        { id: 'ai_hierarchical', title: '层次聚类', desc: '凝聚自底向上→树状图Dendrogram→任意K切割→簇间距离·单/全/平均/Ward→无需预设K→O(n³)→基因/文档/物种分类' },
                        { id: 'ai_pca', title: 'PCA主成分分析', desc: 'PCA→协方差特征分解→方差最大方向→前k主成分→降维+去噪→可视化2D/3D→特征提取→局限·线性·需标准化。t-SNE/UMAP→非线性可视化' },
                        { id: 'ai_apriori', title: '关联规则挖掘（Apriori算法）', desc: '支持度P(A∩B)→置信度P(B|A)→提升度比率→频繁项集→先验剪枝→逐层搜索→购物篮→电商推荐→啤酒尿布传奇' }
                    ],
                    interviewQuestions: [
                        { q: 'K-Means的K值怎么选？有哪些常用方法？', a: '四种方法：①肘部法则(Elbow Method)——画K vs SSE曲线→拐点(误差下降速率突变处)就是最优K。②轮廓系数(Silhouette Score)——从-1到1衡量聚类紧密度和分离度→值越大越好→选轮廓系数最大的K。③间隔统计量(Gap Statistic)——比较聚类后的误差与均匀分布的随机误差→选Gap最大的K。④业务需求——客户分群要3~5个可操作群→技术上报最优K=7但业务只看3个人群。注意：K-Means的初始化对结果影响大→用K-Means++初始化+多次运行取最优。' },
                        { q: 'PCA和t-SNE有什么区别？各用在什么场景？', a: 'PCA是线性降维→计算快·可逆(能还原)→保留全局结构→适用于特征提取(作为后续算法输入)、去噪、可视化。t-SNE是非线性降维→计算慢·不可逆→只保留局部邻居关系→全局距离无意义→只适用于高维数据的可视化探索(如看聚类效果)→不能用于特征工程。实战流程：先用PCA降到50维→再用t-SNE降到2维可视化→这样既去噪又保结构。UMAP比t-SNE更快且更好保留全局结构→近年主流选择。' }
                    ],
                    exampleQuestions: [
                        { q: '在购物篮分析中，{面包}的支持度=0.1，{牛奶}的支持度=0.2，{面包,牛奶}的支持度=0.07。求"买了面包→买牛奶"的置信度和提升度。', a: '置信度=P(牛奶|面包)=P(面包∪牛奶)/P(面包)=0.07/0.1=70%。提升度=P(牛奶|面包)/P(牛奶)=0.7/0.2=3.5>1→正相关(买面包显著提高买牛奶的概率·推荐！)。', level: '基础' }
                    ],
                    selfTestQuestions: [
                        { q: '降维的主要目的不包括以下哪个？', options: ['数据可视化', '去噪', '加速计算', '增加特征数量'], correct: 3 }
                    ],
                    knowledgeChain: [
                        { step: 1, name: '聚类', desc: 'K-Means→层次聚类→客户分群→用户画像→无监督结构发现' },
                        { step: 2, name: '降维', desc: 'PCA→t-SNE→高维压缩→可视化→特征提取→数据理解' },
                        { step: 3, name: '关联规则', desc: 'Apriori→提升度→推荐系统→零售→金融→隐藏关联挖掘' },
                        { step: 4, name: '数据科学家/推荐算法工程师', desc: '无监督学习→探索性分析→用户画像→精准推荐→数据驱动决策' }
                    ]
                },

                ai_neural: { title: '神经网络与深度学习入门', icon: '🧠', course: '人工智能导论', courseId: 'ai',
                    desc: '神经网络是深度学习的基石。从感知机这一颗"神经元"开始，到多层网络的反向传播，再到CNN横扫图像、RNN理解序列——神经网络模拟了人脑的计算方式，是当代AI最强大的工具。理解它就理解了AlphaGo、ChatGPT、自动驾驶背后的秘密。',
                    summaryCard: '感知机=wx+b+阶跃→MLP多层+非线性。激活函数ReLU→反向传播BP链式→梯度下降。CNN=卷积+池化→图像分层抽象。RNN/LSTM=序列记忆→门控机制。',
                    keyPoints: [
                        { id: 'ai_perceptron', title: '感知机模型', desc: '感知机1958→f(x)=sign(wx+b)→线性分类→梯度下降更新→收敛线性可分→XOR不可分→Minsky批判→神经网络寒冬。MLP=多层+非线性→万能近似→深度学习最小单元' },
                        { id: 'ai_activation', title: '激活函数（Sigmoid、ReLU、Tanh）', desc: 'Sigmoid→(0,1)→梯度消失·非零中心→输出层二分类。Tanh→(-1,1)→零中心→梯度消失同。ReLU→max(0,x)→缓解梯度消失·稀疏·最常用→Dying ReLU→LeakyReLU。GELU→Transformer默认。激活函数=网络非线性的来源' },
                        { id: 'ai_backprop', title: '反向传播算法', desc: 'BP1986→链式法则逐层梯度→前向算输出→反向传误差→更新权重。∂Loss/∂w=链式累积。梯度消失→Sigmoid饱和→ReLU+BatchNorm+残差解决。BP=让网络自己学·深度学习的发动机' },
                        { id: 'ai_cnn', title: 'CNN卷积神经网络概念', desc: '卷积层→滤波器滑窗·权值共享·局部连接→特征图。池化→最大/平均·降维·平移不变。全连接→分类。经典网络LeNet→AlexNet→VGG→ResNet(152层残差)。CNN=图像识别之王→底边→中纹→高语义·逐层抽象' },
                        { id: 'ai_rnn', title: 'RNN/LSTM概念', desc: 'RNN→处理序列→h_t=f(h_{t-1},x_t)→共享参数→梯度消失/爆炸。LSTM→遗忘门+输入门+输出门→细胞状态=长时记忆→解决长期依赖。GRU=简化LSTM。应用：文本生成·翻译·语音·时序。Transformer=Attention取代RNN' }
                    ],
                    interviewQuestions: [
                        { q: '为什么ReLU比Sigmoid更好？但ReLU有什么致命缺陷？', a: 'ReLU优于Sigmoid三点：①缓解梯度消失——Sigmoid在|x|>5时导数接近0→梯度传播>3层就消失，ReLU在x>0时导数为1→梯度无衰减。②计算简单——ReLU=max(0,x)一次比较·Sigmoid计算指数除法→ReLU快数倍。③稀疏激活——ReLU将<0的输出置为0→每次约50%神经元激活→类似于生物神经元的稀疏性。致命缺陷是Dying ReLU——当神经元的输入总是<0·梯度为0→权重永不更新→永久"死亡"。解决：LeakyReLU(α=0.01)→负区间有微小梯度；或者PReLU(可学习α)；ELU/SELU。GELU=BERT/GPT的默认激活→无Dying问题+处处可导。' },
                        { q: 'CNN的"权值共享"和"局部连接」是什么意思？为什么要这样设计？', a: '局部连接→每个神经元只连输入的一个小区域(如3×3)→而非全图→参数大幅减少(全连接1000×1000=1M, 3×3卷积=9) + 符合视觉皮层感受野原理(近处像素关系强·远处关系弱)。权值共享→同一滤波器滑过整张图共用同一组权重→检测特征时位置无关(眼睛在左上角还是右下角都是眼睛)→进一步提升参数效率+平移等变性。这两个设计=CNN的两大核心创新→让深层图像网络可训练且有效。' }
                    ],
                    exampleQuestions: [
                        { q: '一个3层全连接网络(784-128-10)和2层CNN(MNIST)相比，参数数量差距多大？', a: '全连接：(784×128+128)+(128×10+10)=100480+1290≈101K参数。CNN(2conv+2pool+fc)：Conv1(32个5×5)+Conv2(64个5×5)+FC→约5K~20K参数。CNN参数量仅为全连接的1/10~1/20→且准确率更高→参数效率+归纳偏置优势。', level: '中等' }
                    ],
                    selfTestQuestions: [
                        { q: 'LSTM的三个门分别是什么？', options: ['遗忘门、输入门、输出门', '进入门、处理门、离开门', '记忆门、学习门、遗忘门', '读取门、写入门、删除门'], correct: 0 }
                    ],
                    knowledgeChain: [
                        { step: 1, name: '感知机→激活函数', desc: '单神经元→多层MLP→非线性→万能近似→神经网络基石' },
                        { step: 2, name: '反向传播BP', desc: '链式法则→梯度下降→自主调整权重→让网络从数据中学习' },
                        { step: 3, name: 'CNN+RNN', desc: 'CNN→图像分层抽象→RNN/LSTM→序列记忆→文本/语音/视频三大方向' },
                        { step: 4, name: 'AI算法工程师/研究员', desc: '深度学习→CNN/RNN→Transformer→CV/NLP→GNN→现代AI核心岗位' }
                    ]
                }
            };

// OOP溯源链条
const trace_oop_proc_vs_oop = {
    title: "面向过程与面向对象的区别",
    chain: ["编程范式演进·汇编语言·机器指令·无结构→面向过程C语言·函数为中心·数据与操作分离→面向对象Java/C++·类与对象·数据与操作封装为一体", 
            "POP关注怎么做→步骤+函数→主函数调度·OOP关注谁来做→对象+消息→对象协作", 
            "结构化编程→模块化→可维护性·代码易修改→OOP使大型软件工程可行→可复用性·继承多态→扩展→组合", 
            "软件危机→需求变更→面向过程改一处牵动全身→面向对象继承+多态→扩展开放修改关闭·开闭原则", 
            "理解范式差异是软件架构师的思维底层·30万行代码项目→POP难以维护→OOP模块化团队分工→设计模式→架构模式"]
};
const trace_oop_class_object = {
    title: "类与对象的概念",
    chain: ["现实世界→万物皆对象·人有姓名年龄·车有颜色速度→类=模板/蓝图/模具→对象=实例/具体的人/具体的车→new关键字", 
            "属性(成员变量)+行为(方法)=类的组成→访问修饰符public→private→protected→封装数据安全", 
            "Java: class Person { String name; void speak(){...} }→C++: class Person { string name; void speak(){...}; }→new→堆内存分配", 
            "对象的内存模型→栈存引用→堆存对象→垃圾回收GC→内存管理·C++需手动delete", 
            "类是数据抽象的第一步→从具体到一般→建模→UML类图·软件设计→面向对象分析/设计→整个OOP世界的基础"]
};
const trace_oop_encapsulation = {
    title: "封装与信息隐藏",
    chain: ["封装=隐藏内部实现+暴露公开接口→电视遥控器·你按按钮→不需要知道内部电路→Java用private隐藏属性+public方法暴露", 
            "访问修饰符→private类内可访问→default(不写)包内可访问→protected包内+子类→public任意→由严到宽", 
            "Getter/Setter→getXxx()取值→setXxx()设值→校验逻辑→数据完整性→JavaBean规范→POJO", 
            "高内聚低耦合→类内部高相关→类之间低依赖→封装是实现低耦合的关键手段→依赖倒转·面向接口编程", 
            "封装→信息隐藏→安全性→软件维护→重构修改内部不影响外部→设计模式基石→工厂模式→单例模式"]
};
const trace_oop_message_passing = {
    title: "消息传递与方法调用",
    chain: ["对象之间协作=发送消息=调用方法→object.method(args)→消息包含=接收者+方法名+参数", 
            "静态绑定vs动态绑定→编译时确定调哪个→private/static/final→动态绑定→运行时根据实际类型确定→多态的基础", 
            "方法签名=方法名+参数类型列表→不包含返回值类型→重载=同名不同参数(静态多态)→重写=子类覆盖父类(动态多态)", 
            "对象引用→点运算符→调用→栈帧→方法入栈→执行→返回→出栈→调用链→异常传播→栈轨迹", 
            "消息传递=OOP的灵魂→对象不直接操作数据→通过消息请求服务→降低耦合→分布式系统RPC/RMI→微服务"]
};
const trace_oop_class_members = {
    title: "类的定义与成员变量/方法",
    chain: ["类定义→class关键字→类名→类体{ }→成员变量(属性/字段)→成员方法(行为/函数)→构造方法(初始化)", 
            "成员变量→声明+初始化→默认值int→0·boolean→false·引用→null→实例变量每个对象一份→类变量(static)所有对象共享", 
            "成员方法→访问修饰符+返回类型+方法名+参数列表+方法体→void无返回→return→方法签名唯一标识", 
            "对象创建→new 类名()→堆内存分配→构造方法初始化→返回引用→栈变量指向堆对象→内存模型", 
            "UML表示→类名→属性→方法→+public -private #protected→软件设计→从需求到代码的桥梁"]
};
const trace_oop_constructor = {
    title: "构造方法与重载",
    chain: ["构造方法·特殊方法→与类同名→无返回类型(连void也不写)→new时自动调用→初始化对象→给成员变量赋初值", 
            "默认构造→不写→编译器自动生成无参构造→一旦自定义构造→默认构造消失→需要手动补无参构造·很多框架反射需要", 
            "构造重载→多个构造方法→参数列表不同(个数/类型/顺序)→构造器之间用this()互相调用→代码复用", 
            "子类构造→先调父类构造super()→父类初始化→再子类初始化→不写super()→编译器默认调父类无参构造→父类无无参→编译错误", 
            "构造方法→依赖注入→Spring框架→@Autowired→工厂模式创建对象→从手动new到容器管理"]
};
const trace_oop_this_keyword = {
    title: "this关键字",
    chain: ["this=当前对象的引用→谁调用就是谁→区分成员变量和局部变量同名→this.name=name→解决命名冲突", 
            "this()调本类构造方法→构造代码复用→必须首行→与super()互斥", 
            "this返回当前对象→链式调用·builder模式→return this→new Builder().setName().setAge().build()", 
            "this作为实参→传递当前对象→事件监听→button.addListener(this)→内部类访问外部类→OuterClass.this", 
            "this→多线程→synchronized(this)→当前对象锁→并发控制→this引用→内存中的对象地址"]
};
const trace_oop_static = {
    title: "static关键字（类变量/类方法）",
    chain: ["static=属于类不属于对象→类加载时分配→所有对象共享→类名直接访问·Math.PI→无需new→内存中的方法区/元空间", 
            "static变量→类变量→一个副本→计数/配置→static方法→类方法→只能访问static成员→工具类·Arrays.sort()→main方法必须static→JVM入口", 
            "static代码块→类加载时执行一次→初始化静态数据→static内部类→不依赖外部实例", 
            "static vs 实例→内存分配时机不同→生命周期不同→static类加载到卸载→实例new到GC→单例模式→双重检查锁→static instance", 
            "static引入→设计层面→工具类→常量定义→单例→static工厂方法→Spring Bean→默认单例"]
};
const trace_oop_inner_class = {
    title: "内部类与匿名类",
    chain: ["内部类=类中定义类→成员内部类·需要外部类实例→静态内部类·static修饰→独立于外部实例→局部内部类·方法内定义→匿名内部类·没有名字的类", 
            "匿名内部类→new 接口/抽象类(){实现方法}→一次性使用→简洁→事件监听→Comparator→Runnable→Java8后Lambda替代", 
            "内部类→私有成员互相访问→OuterClass.this→编译生成Outer$Inner.class→每个类一个文件", 
            "回调机制→接口+匿名类→观察者模式→Android开发→setOnClickListener→函数式编程→Lambda→方法引用", 
            "内部类→设计模式→迭代器→适配器→Builder→框架源码→Spring→MyBatis→随处可见内部类"]
};
const trace_oop_inheritance_extends = {
    title: "继承的实现（extends）",
    chain: ["继承·is-a关系→extends关键字→子类获得父类非私有成员→代码复用→单继承(Java)→多实现(接口)→C++多继承→钻石问题", 
            "子类=父类+扩展→属性增加→方法增加→方法重写→super调用父类→构造链→先父后子", 
            "Object类→所有类的根→11个方法·toString()→equals()→hashCode()→getClass()→所有类默认继承Object→根类", 
            "继承设计原则→is-a检验·猫是动物→里氏替换原则→父类出现处子类可替代→继承破坏封装→优先组合→继承用于多态", 
            "继承→框架设计→Spring Data JPA→BaseRepository→模板方法→设计模式→GUI框架继承体系→extends是Java生态的DNA"]
};
const trace_oop_override_super = {
    title: "方法重写（Override）与super关键字",
    chain: ["重写Override→子类重新定义父类方法→方法签名完全相同→返回类型相同或子类型(协变)→访问权限不能更窄→@Override注解·编译器检查", 
            "super→指向父类引用→super.method()调父类被覆盖方法→super()调父类构造→必须子类构造首行→super.属性访问父类被隐藏属性", 
            "重写vs重载→Override同名同参同返回(父子间)→Overload同名不同参(同类内)→运行多态vs编译多态", 
            "重写规则→不能重写private/static/final方法→private不可见→static属于类不属对象→final锁定不可改→构造方法不能重写但可重载", 
            "子类调用父类方法→增强而非替代→模板方法→钩子方法→框架设计→生命周期回调→super是子类与父类的通信桥梁"]
};
const trace_oop_polymorphism = {
    title: "多态的概念与向上/向下转型",
    chain: ["多态Polymorphism→同一接口不同实现→三个条件·继承+重写+父类引用指子类对象→Animal a=new Dog()→a.eat()调Dog的eat→动态绑定", 
            "向上转型upcasting→子→父·自动·Dog→Animal→丢失子类特有方法→只能调父类定义的方法→向下转型downcasting→父→子·强制·(Dog)animal→instanceof检查→ClassCastException", 
            "动态绑定机制→运行时根据实际对象类型查找方法→从子类→逐层向父类→方法表vtable→找到调用→性能开销微小", 
            "多态参数→方法参数用父类类型→传入任意子类→void feed(Animal a){a.eat()}→feed(new Dog())→feed(new Cat())→扩展性→开闭原则", 
            "多态→设计模式核心→策略模式→工厂模式→依赖注入→Spring IoC→接口编程→面向抽象编程→多态是OOP皇冠上的明珠"]
};
const trace_oop_abstract_interface = {
    title: "抽象类与接口",
    chain: ["抽象类abstract class→不能实例化→abstract方法没有方法体→子类必须重写→模板类→有构造方法→可以有非抽象方法→单继承→is-a", 
            "接口interface→Java8前纯抽象→8后default方法/static方法→9后private方法→接口只能定义规范→没有构造→多实现·implements→has-a→can-do", 
            "接口升级→default方法→向后兼容→Collection接口→新增stream()·不破坏已有实现→函数式接口·一个抽象方法→@FunctionalInterface→Lambda→SAM", 
            "接口隔离原则→接口小而专注→一个接口一个职责→实现类不受无关方法污染→组合接口→多继承行为→灵活设计", 
            "接口→架构设计→面向接口编程→依赖倒转→Spring→DAO层接口→Service层接口→解耦→测试→Mock→接口是系统的契约"]
};
const trace_oop_interface_vs_abstract = {
    title: "接口与抽象类的区别",
    chain: ["接口vs抽象类·8大区别·①抽象类单继承·接口多实现②抽象类可构造·接口不能③抽象类可有成员变量·接口只有常量(public static final)④抽象类任意访问修饰→接口方法默认public", 
            "⑤抽象类可以有非抽象方法→接口default非必须实现⑥抽象类is-a→接口can-do/has-a⑦抽象类模板父类→接口行为规范⑧抽象类有状态→接口无状态", 
            "选择决策树→需要共享代码→抽象类·需要定义行为契约→接口·两者都需→抽象类+接口→Java源码·ArrayList extends AbstractList implements List", 
            "框架设计→Spring→BeanFactory接口→AbstractBeanFactory抽象类→接口定义标准→抽象类提供通用实现→完美组合", 
            "JDK进化→接口偏好·Java8 default→接口能力增强→行为多重继承→Scala trait→Kotlin接口→现代语言趋势→接口越来越强"]
};
const trace_oop_try_catch = {
    title: "try-catch-finally结构",
    chain: ["异常Exception→程序运行时意外→try{可能异常的代码}→catch(异常类型 e){处理异常}→finally{必执行的清理代码}→try必须配catch或finally", 
            "异常捕获顺序→子类异常在前→父类在后→多个catch→从具体到宽泛→catch(Exception e)→兜底→多重catch→精确处理不同异常", 
            "finally→return/break/continue→try/catch有return→finally必执行→finally不要写return→会覆盖原有返回值→finally用于释放资源·close()", 
            "try-with-resources→Java7→try(资源声明)→实现AutoCloseable→自动调close()→简洁·安全→替代finally释放→推荐", 
            "异常处理→程序健壮性→优雅降级→用户友好→日志记录→问题定位→生产环境→try-catch是代码的防弹衣"]
};
const trace_oop_throws_throw = {
    title: "throws与throw关键字",
    chain: ["throw→手动抛出异常→throw new XXXException()→throw new Exception('原因')→在方法体内→需要new→执行到throw→方法立即结束", 
            "throws→声明可能抛出的异常→方法签名后→throws ExceptionType1,Type2→告知调用者→调用者必须处理·try-catch或继续throws→编译检查", 
            "Checked→编译时异常·Exception及其子类(除RuntimeException)→必须显式处理→文件IO→SQL→网络→编译器强制检查", 
            "Unchecked→运行时异常·RuntimeException及其子类→NullPointerException→ArrayIndexOutOfBounds→ArithmeticException→不需要显式捕获→程序逻辑错误→应修复代码而非捕获", 
            "异常设计原则→能用RuntimeException不用Checked→框架倾向RuntimeException→Spring默认事务回滚→throw throws→异常体系→开发的守门员"]
};
const trace_oop_custom_exception = {
    title: "自定义异常类",
    chain: ["自定义异常→继承Exception(checked)或RuntimeException(unchecked)→构造方法→无参+message+cause→super(msg)调父类→给业务含义", 
            "业务异常→BusinessException→状态码+错误信息→统一异常处理→@ControllerAdvice→@ExceptionHandler→全局拦截", 
            "自定义异常设计→异常名见名知意→携带上下文信息·业务数据→异常码→国际化→便于排查→前端展示友好信息", 
            "异常分层→DAO层SQLException→转译为Service层DataAccessException→Controller层统一处理→异常是层间通信的语言", 
            "自定义异常→企业级开发的标配→异常枚举→错误码体系→APM监控·异常率告警→日志聚合→Elasticsearch→异常驱动开发"]
};
const trace_oop_exception_chain = {
    title: "异常链与异常传播",
    chain: ["异常链→捕获底层异常→包装为高层异常→保留原始异常new HighException(msg, cause)→getCause()获取→不丢根因", 
            "异常传播→方法→没有catch→向外抛给调用者→逐层向上→直到main方法→未处理→JVM终止·打印栈轨迹→线程死亡·其他线程不受影响", 
            "栈轨迹StackTrace→异常发生时的调用链→从抛出点→到调用者→逐层追溯→打印strackTrace()→日志→定位问题", 
            "异常转译原则→DAO层抛SQLException→Service层捕获→转译为ServiceException(msg, sqlException)→保留根因→前端不暴露数据库细节→安全", 
            "异常链→微服务→分布式系统→链路追踪→Zipkin→Skywalking→跨服务异常传递→日志关联→traceId→全链路诊断"]
};
const trace_oop_string = {
    title: "String与StringBuffer/StringBuilder",
    chain: ["String→不可变→final类→字符串常量池→new String('hello')→堆+常量池→直接赋值'hello'→常量池→复用字符串节省内存→线程安全", 
            "String拼接→+编译为StringBuilder.append()→循环拼接→每轮new StringBuilder→性能低→大量拼接用StringBuilder→append→toString", 
            "StringBuilder→可变→非线程安全·性能高→StringBuffer→可变→线程安全(synchronized)→性能略低→单线程用Builder·多线程用Buffer", 
            "字符串方法·索引charAt→截取substring→替换replace→分割split→查找indexOf→比equals→不用==→intern()入池→正则matches", 
            "字符串不变性→设计→安全→用作HashMap键→不可变→网络传输→类加载器→密码存储用char[]→String常量池是JVM内存调优的重要区域"]
};
const trace_oop_wrapper = {
    title: "包装类（Integer、Double等）",
    chain: ["基本类型int→long→double→boolean...有对应包装类Integer→Long→Double→Boolean→自动装箱autoboxing·Integer.valueOf()→自动拆箱unboxing·intValue()→编译器自动完成", 
            "Integer缓存→-128到127→valueOf从缓存取→==比较相等→超出范围→new新对象→Integer比较→用equals→不用==", 
            "parseXxx()→字符串转基本类型·Integer.parseInt('123')→valueOf()→字符串转包装类·Integer.valueOf('123')→toString()→基本类型转字符串", 
            "Number→所有数字包装类父类→MAX_VALUE→MIN_VALUE→进制转换→Integer.toHexString()→浮点→BigDecimal→精确计算→金额不能double", 
            "包装类→泛型只能引用类型·List<int>非法→List<Integer>正确→集合框架基石→空值场景→null→基本类型无null→ORM框架→MyBatis→数据库null"]
};
const trace_oop_list = {
    title: "List接口（ArrayList、LinkedList）",
    chain: ["List→有序可重复→有索引→add/remove/get/set/size→遍历for/foreach/Iterator→ListIterator→双向遍历→并发修改异常", 
            "ArrayList→底层Object[]数组→随机访问O(1)→尾增O(1)均摊→中间增删O(n)→默认容量10→扩容1.5倍→线程不安全→Collections.synchronizedList", 
            "LinkedList→底层双向链表→增删O(1)→查找O(n)→实现了Deque→可以当队列/栈→push/pop→offer/poll→内存占用更大", 
            "选型决策→频繁随机访问→ArrayList→频繁增删头部→LinkedList→一般业务→ArrayList默认选择·内存友好→队列→LinkedList或ArrayDeque", 
            "List→性能优化→预估容量new ArrayList(N)→避免频繁扩容→stream流处理→parallelStream→subList视图→fail-fast机制→迭代中不允许结构性修改"]
};
const trace_oop_set = {
    title: "Set接口（HashSet、TreeSet）",
    chain: ["Set→无序不重复→不允许重复元素→add/remove/contains/size→判断重复依据·equals()+hashCode()→必须同时重写", 
            "HashSet→底层HashMap·value固定PRESENT→add调HashMap.put→O(1)→无序→初始容量16·负载因子0.75→链表→红黑树·JDK8", 
            "TreeSet→底层TreeMap[红黑树]→元素自动排序→自然排序(Comparable)→定制排序(Comparator)→O(log n)→NavigableSet→范围操作·subSet·headSet·tailSet", 
            "LinkedHashSet→HashSet子类→维护双向链表→保持插入顺序→增删略慢·遍历快→需要去重+顺序→LinkedHashSet", 
            "Set→去重→集合运算·交并差→单词统计→IP黑名单→分布式→Redis Set→布隆过滤器→基于Set的使用无处不在"]
};
const trace_oop_map = {
    title: "Map接口（HashMap、TreeMap）",
    chain: ["Map→键值对映射→key不能重复→value可以重复→put/get/remove/containsKey→keySet/values/entrySet遍历→数据结构·数组+链表+红黑树", 
            "HashMap→JDK7数组+链表·头插→JDK8数组+链表/红黑树·尾插→桶数≥64且链表≥8→树化·O(n)→O(log n)→扩容resize→2倍→rehash→非线程安全→ConcurrentHashMap", 
            "HashMap工作原理→put→hash(key)→n-1与运算·取模→得到桶下标→空·直接放→冲突·equals判断→同key更新→不同key链/树→get同流程→key的equals+hashCode必须同时重写", 
            "TreeMap→红黑树→key排序→自然排序/定制排序→O(log n)→范围操作→找刚好比k大的/小的→一致性要求比HashMap强", 
            "Map→缓存·本地缓存→Session存储→JSON解析为Map→配置→分布式→Redis→一致性哈希→Map是程序员的第二大最常用数据结构"]
};
const trace_oop_generics = {
    title: "泛型基础",
    chain: ["泛型→参数化类型→List<String>→类型安全→编译时检查→避免ClassCastException·把错误从运行时提前到编译时→代码复用→一个方法适配不同类型", 
            "泛型类→class Box<T>{ T data; }→泛型方法→<T> T getData(T t)→泛型接口→interface Comparable<T>→类型推断<>(钻石语法)", 
            "类型擦除→编译后泛型信息被擦除→变成Object+强制转换→List<String>和List<Integer>字节码一样→JVM看到的都是List→兼容性原因", 
            "通配符→?→上限<? extends T>·生产者→下限<? super T>·消费者→PECS原则(Producer Extends Consumer Super)→? extends E·可读不可写→? super E·可写不可读", 
            "泛型→集合框架基石→JDK·List<E>/Map<K,V>/Comparable<T>→框架设计→Spring·Repository<T,ID>→代码安全→类型推导→泛型是现代Java的标志"]
};

const knowledgeDataOop = {
    oop_overview: {
        title: '面向对象概述', icon: '🎯', course: '面向对象程序设计', courseId: 'oop',
        desc: '面向对象程序设计Object-Oriented Programming是软件开发的主流范式，将现实世界的事物抽象为类与对象，通过封装、继承、多态三大特性构建可维护、可扩展的软件系统。本章从面向过程与面向对象的对比入手，讲解类与对象的基本概念、封装与信息隐藏、消息传递与方法调用，为后续深入学习打下坚实基础。',
        summaryCard: '面向对象三特征：封装(隐藏实现)→继承(代码复用)→多态(动态绑定)。类=模板·对象=实例。POP关注怎么做→OOP关注谁来做。',
        keyPoints: [
            { id: 'oop_proc_vs_oop', title: '面向过程与面向对象的区别', desc: '面向过程POP以函数为中心·数据与操作分离→面向对象OOP以对象为中心·数据与操作封装一体。POP自顶向下→OOP自底向上。"你想吃面→POP=你去做/买材料/烧水/煮面→OOP=找个厨师对象·给他说\'来碗面\'→大项目OOP更好维护"' },
            { id: 'oop_class_object', title: '类与对象的概念', desc: '类class=模板/蓝图/模具→定义属性和行为→对象object=new 类()→具体实例→Java: Person p = new Person()·C++: Person* p = new Person()→对象在堆内存→引用在栈→OOP世界万物皆对象' },
            { id: 'oop_encapsulation', title: '封装与信息隐藏', desc: '封装=隐藏内部实现+暴露公开接口→电视遥控器→private+getter/setter→JavaBean规范→数据安全+可维护→实现细节变不影响调用方→高内聚低耦合→封装是OOP的第一道防线' },
            { id: 'oop_message_passing', title: '消息传递与方法调用', desc: '对象协作=发送消息=调用方法→object.method(args)→静态绑定(private/static/final)→动态绑定(实例方法·多态基础)→方法栈帧→调用链→对象不直接操作数据·通过消息请求服务→低耦合设计' }
        ],
        interviewQuestions: [
            { q: '面向过程和面向对象的本质区别是什么？', a: '面向过程POP以函数/过程为基本单位，程序=数据结构+算法，数据与操作分离，关注"怎么做"。面向对象OOP以对象为基本单位，程序=对象+消息，数据与操作封装在一起，关注"谁来做"。OOP更容易应对大型软件的复杂性，支持更好的代码复用和扩展。' },
            { q: '类和对象的关系用生活中的例子说明。', a: '类=手机设计图（定义屏幕尺寸/CPU/摄像头等属性+打电话/拍照等方法），对象=用这张设计图造出来的具体的手机（iPhone 15是你手里那台）。一张设计图可以造出无数台手机，一个类可以new出无数个对象。类是抽象模板，对象是具体实例。' },
            { q: '为什么封装很重要？它解决了什么问题？', a: '封装将内部实现细节隐藏起来，外部只能通过公开接口访问。好处：①保护数据不被随意修改（private+setter校验）②修改内部实现不影响外部调用方③降低类之间的耦合④提高可维护性。银行账户的balance余额设为private，只能通过deposit/withdraw方法修改→无法随意改余额。' },
            { q: '什么是动态绑定？为什么多态需要它？', a: '动态绑定=运行时根据对象的实际类型来决定调用哪个方法，而不是编译期根据引用类型。Animal a = new Dog(); a.eat(); 编译时a是Animal类型，运行时a实际指向Dog对象→JVM调用Dog的eat()而非Animal的eat()。多态依赖动态绑定，否则无法实现"同一个调用不同表现"。' }
        ],
        exampleQuestions: [
            { q: '以下Java代码的输出是什么？\nclass Animal { void sound() { System.out.println("Animal"); } }\nclass Cat extends Animal { void sound() { System.out.println("Meow"); } }\nAnimal a = new Cat();\na.sound();', a: '输出"Meow"。虽然引用类型是Animal，但实际对象是Cat，调用sound()时发生动态绑定→执行Cat的sound()。这就是多态——父类引用指向子类对象，调用重写方法时执行子类版本。', level: '基础' },
            { q: '下面代码有什么问题？\nclass Student {\n  public String name;\n  public int age;\n}\nStudent s = new Student();\ns.age = -5;', a: '问题：①属性直接暴露为public破坏了封装——外部可以随意设置不合理的值（age=-5）②应该将属性设为private，通过setAge方法设置并校验：public void setAge(int age){if(age>=0 && age<=150) this.age=age; else throw...}③这就是封装的价值——保护数据完整性。', level: '基础' },
            { q: '写出用OOP思想设计一个"图书馆借书系统"的类图核心架构。', a: '核心类：Book(属性:isbn/title/author/status 方法:borrow/return)、Member(属性:id/name/borrowedBooks 方法:borrowBook/returnBook)、Library(属性:books/members 方法:addBook/registerMember/searchBook)。关系：Library管理Book和Member，Member借还Book→在Library中完成借还操作。', level: '综合' }
        ],
        selfTestQuestions: [
            { q: '面向对象三大特性是什么？各用一句话解释。', options: ['封装、继承、多态——封装隐藏实现保护数据，继承代码复用传递功能，多态以同接口做不同事', '函数、数组、指针——函数封装逻辑，数组存储数据，指针操作内存', '抽象、组合、委托——抽象定义接口，组合复用代码，委托转发请求'], correct: 0 },
            { q: 'new Person()时JVM做了什么？', options: ['只在栈上分配一个Person变量', '在堆内存分配空间→初始化默认值→执行构造方法→返回引用', '在方法区生成一个类模板'], correct: 1 },
            { q: 'OO中"消息传递"的本质是什么？', options: ['对象之间发送网络消息', '对象之间调用彼此的方法', '对象之间复制数据'], correct: 1 },
            { q: '以下哪项不属于OOP的特征？', options: ['封装Encapsulation', '继承Inheritance', '管道Pipeline', '多态Polymorphism'], correct: 2 }
        ],
        knowledgeChain: [
            { step: 1, name: '面向对象概述', desc: '理解OOP三大特性→类与对象→封装→消息传递→OOP思维建立' },
            { step: 2, name: '类与对象深入', desc: '类的组成→构造方法→this/static→内部类→完整掌握类的设计' },
            { step: 3, name: '继承与多态', desc: '继承实现代码复用→方法重写→多态→抽象类与接口→设计模式基础' },
            { step: 4, name: '框架与设计模式', desc: 'OOP→设计模式(GOF23)→Spring IoC/DI→AOP→企业级开发的基石' }
        ]
    },
    oop_class: {
        title: '类与对象深入', icon: '🏗️', course: '面向对象程序设计', courseId: 'oop',
        desc: '类是OOP最基本的构建单元，掌握类的定义、成员变量与方法、构造方法重载、this/static关键字、内部类等知识是面向对象编程的核心能力。本章深入剖析类的内部结构，让你从"会用类"进阶到"设计好类"。',
        summaryCard: '类=成员变量(属性/状态)+成员方法(行为)+构造方法(初始化)。this→当前对象引用。static→类级别成员。内部类→类中类。',
        keyPoints: [
            { id: 'oop_class_members', title: '类的定义与成员变量/方法', desc: 'class 类名{ 成员变量(属性)·成员方法(行为) }→实例变量每对象一份→成员方法可访问所有成员→Java: class Student{String name; void study(){...}}·C++: class Student{string name; void study(){...};}' },
            { id: 'oop_constructor', title: '构造方法与重载', desc: '构造方法→与类同名+无返回类型→new时自动调用→初始化对象→可重载(不同参数列表)→this()互调→不写则默认无参构造→子类构造先调super()→构造链:先父后子' },
            { id: 'oop_this_keyword', title: 'this关键字', desc: 'this=当前对象的引用→区分成员变量与局部变量this.name=name→this()调本类构造→返回this链式调用(builder模式)→this作参数传递当前对象→内部类访问外部类OuterClass.this' },
            { id: 'oop_static', title: 'static关键字', desc: 'static=类级别·属于类不属于对象→类变量·所有对象共享一个副本→类方法·只能访问static成员→static代码块·类加载执行一次→工具类Arrays.sort()→main方法必须static→JVM入口' },
            { id: 'oop_inner_class', title: '内部类与匿名类', desc: '成员内部类(需外部实例)→静态内部类(独立)→局部内部类(方法内)→匿名内部类(new 接口(){实现}→一次性→事件监听→Comparator→Java8用Lambda替代匿名类→编译生成Outer$Inner.class' }
        ],
        interviewQuestions: [
            { q: '构造方法可以被重写(Override)吗？为什么？', a: '构造方法不能被子类重写。因为构造方法的方法名必须与类名相同，子类类名不同于父类类名，所以不可能同名。但构造方法可以重载(Overload)——在同一个类中定义多个不同参数列表的构造方法。' },
            { q: 'this和super有什么区别？能同时使用吗？', a: 'this指向当前对象，super指向父类引用。this()调本类构造，super()调父类构造。两者都必须放在构造方法第一行→互相冲突→不能在同一个构造方法中同时使用。一个构造方法只能是this()或super()之一开头。' },
            { q: '静态方法为什么不能访问实例变量？', a: '静态方法属于类，在类加载时就存在，此时可能还没有任何对象被创建。实例变量属于具体对象，需要new之后才存在。静态方法不知道访问"哪个对象的"实例变量→编译报错。反之，实例方法可以访问静态变量（因为静态变量早已存在）。' },
            { q: '匿名内部类在实际开发中哪些场景用到？Java8之后有什么变化？', a: '常见场景：①GUI事件监听button.addActionListener(new ActionListener(){...})②Comparator排序Collections.sort(list, new Comparator(){...})③Runnable线程new Thread(new Runnable(){...})。Java8引入Lambda表达式后，单抽象方法的匿名内部类可用Lambda简化：() -> {...}，代码更简洁。' }
        ],
        exampleQuestions: [
            { q: '以下代码的输出是什么？\nclass A {\n  A() { System.out.print("A"); }\n}\nclass B extends A {\n  B() { System.out.print("B"); }\n  B(int x) { this(); System.out.print(x); }\n}', a: '创建new B(5)时：①B(int x)构造→首行this()→调用B()无参构造②B()首行默认super()→调用A()→输出"A"③返回B()→输出"B"④返回B(int x)→输出"5」→最终输出"AB5"。构造链：A()→B()→B(int x)。', level: '中等' },
            { q: '下面哪句编译会报错？\nclass Test {\n  static int count = 0;\n  int id = 1;\n  static void method() {\n    System.out.println(count); // ①\n    System.out.println(id);    // ②\n  }\n}', a: '②编译报错！静态方法method()中不能直接访问实例变量id。静态方法属于类→id属于对象→编译不知道找哪个对象的id。①正确→count是静态变量→可以被静态方法访问。修正：把id也改为static，或改成实例方法。', level: '基础' },
            { q: '用内部类实现一个简单的迭代器模式。', a: 'class MyList<T> { private T[] items; private class Itr implements Iterator<T> { int cursor = 0; public boolean hasNext() { return cursor < items.length; } public T next() { return items[cursor++]; } } public Iterator<T> iterator() { return new Itr(); } }——内部类Itr能访问外部类MyList的私有成员items，封装了迭代逻辑。', level: '综合' }
        ],
        selfTestQuestions: [
            { q: 'Java中每个类如果没有写构造方法，会怎样？', options: ['编译报错，必须手动写构造', '编译器自动生成无参构造方法', '对象无法创建'], correct: 1 },
            { q: 'static修饰的变量存储在哪里？', options: ['堆Heap中每个对象各一份', '方法区/元空间中一份，所有对象共享', '栈Stack中'], correct: 1 },
            { q: 'this()和super()调用的限制是什么？', options: ['随意放构造方法任意位置', '只能放在构造方法第一行，且互斥', '只能用在静态方法中'], correct: 1 },
            { q: '内部类编译后生成几个.class文件？', options: ['只生成1个', '每个内部类一个：Outer.class和Outer$Inner.class', '内部类不生成.class'], correct: 1 }
        ],
        knowledgeChain: [
            { step: 1, name: '类的定义', desc: '掌握类的基本结构→成员变量+方法→类=数据+行为的封装体' },
            { step: 2, name: '构造与初始化', desc: '构造重载→this()→初始化链→对象从生到用的完整流程' },
            { step: 3, name: '类级别特性', desc: 'static→类变量/类方法→工具类→单例→内部类的灵活设计' },
            { step: 4, name: '框架中的类设计', desc: 'Spring Bean→构造注入→静态工厂→内部类在框架源码中的大量应用' }
        ]
    },
    oop_inheritance: {
        title: '继承与多态', icon: '🧬', course: '面向对象程序设计', courseId: 'oop',
        desc: '继承与多态是面向对象编程的两大核心特性。继承实现代码复用与层次化设计，多态提供灵活性和可扩展性。掌握继承的实现(extends)、方法重写(Override)、super关键字、向上/向下转型、抽象类与接口的区别，是你从"初级程序员"走向"面向对象设计师"的关键一步。',
        summaryCard: '继承extends=is-a·子类获得父类能力。多态=父类引用→子类对象→动态绑定→同一调用不同表现。抽象类is-a·接口can-do·多实现。',
        keyPoints: [
            { id: 'oop_inheritance_extends', title: '继承的实现（extends）', desc: 'extends关键字→子类继承父类非私有成员→Java单继承→所有类默认继承Object→子类=父类+扩展→super调用父类→构造链·先父后子→is-a关系→优先组合优于继承' },
            { id: 'oop_override_super', title: '方法重写（Override）与super关键字', desc: '重写=子类重新定义父类方法→同名同参同返回(协变)→@Override注解→访问权限不能更窄→super.method()调父类版本→super()调父类构造→重写vs重载→运行多态vs编译多态' },
            { id: 'oop_polymorphism', title: '多态的概念与向上/向下转型', desc: '多态三条件·继承+重写+父引用指子对象→Animal a=new Dog()→a.eat()→动态绑定调Dog的eat→向上转型·自动→向下转型·强制+(Dog)a→instanceof检查→多态参数→开闭原则' },
            { id: 'oop_abstract_interface', title: '抽象类与接口', desc: '抽象类abstract→不能new→有抽象方法→子类必须重写→可以有非抽象方法+构造→单继承。接口interface→纯抽象(Java8后default/static方法)→多实现implements→无构造→has-a/can-do关系' },
            { id: 'oop_interface_vs_abstract', title: '接口与抽象类的区别', desc: '8大区别→抽象类单继承·接口多实现→抽象类有构造·接口无→抽象类可以有成员变量·接口只有常量→抽象类is-a·接口can-do→JDK源码ArrayList extends AbstractList implements List→两者组合使用' }
        ],
        interviewQuestions: [
            { q: 'Java为什么不支持多继承？它用什么替代？', a: 'C++多继承导致"钻石问题"（Diamond Problem）——B继承A，C继承A，D继承B和C→D中有两份A的成员→歧义。Java放弃多继承，用接口(interface)来实现多行为的组合——一个类可以实现多个接口，每个接口定义独立的行为规范，避免了状态的多继承歧义。Java8后接口有了default方法，进一步增强了接口的表达能力。' },
            { q: '请解释多态的动态绑定机制。', a: '①编译时：编译器检查引用类型是否有该方法→有→通过→没有→编译错误。②运行时：JVM根据对象实际类型在方法表(vtable)中查找→从子类开始逐层向上→找到第一个匹配方法→调用。这种"编译看左边·运行看右边"的机制就是动态绑定→让同一个方法调用呈现不同行为。' },
            { q: '什么时候用抽象类？什么时候用接口？', a: '用抽象类：①多个类有共同的代码要共享（模板方法）②需要定义非public的成员③需要定义成员变量（状态）。用接口：①定义行为规范/能力（Comparable/Serializable/Runnable）②需要多继承行为③不同层次类共享同一行为。实际项目中常组合使用——接口定义契约+抽象类提供默认实现（如List接口+AbstractList抽象类）。' },
            { q: 'Java8接口的default方法有什么作用？会带来什么问题？', a: '作用：在已有接口中添加新方法而不破坏已有实现→Collection接口新增stream()方法→所有List/Set自动支持。问题：多实现接口时如果有相同的default方法签名→编译器报错要求手动重写（类似C++钻石问题但只冲突行为不冲突状态）。default方法让接口更像trait→功能更强大。' }
        ],
        exampleQuestions: [
            { q: '写出以下代码的输出：\nclass A { String s = "A"; void m() { System.out.print(s); } }\nclass B extends A { String s = "B"; void m() { System.out.print(s); } }\nA a = new B();\nSystem.out.print(a.s); a.m();', a: '输出"A B"。a.s访问的是引用类型A的s(A中声明的)→因为成员变量不存在多态(变量的绑定在编译期决定·字段隐藏)。a.m()调用的是方法→方法有多态→动态绑定→运行B的m()→输出"B"。重要结论：Java中只有方法有多态，成员变量没有多态——变量看左边·方法看右边。', level: '中等' },
            { q: '设计一个"支付系统"，支持微信支付和支付宝支付，使用多态实现。', a: 'interface Payment { void pay(double amount); }→class WechatPay implements Payment { public void pay(double amount) { System.out.println("微信支付:" + amount); } }→class AliPay implements Payment { ... }→使用：Payment p = getPayment(method); p.pay(100);→新增支付方式只需加一个实现类→遵循开闭原则。', level: '综合' },
            { q: '下面向上转型和向下转型哪个安全？\nAnimal a = new Dog(); // ①\nDog d = (Dog) a;      // ②\nCat c = (Cat) a;      // ③', a: '①向上转型·编译+运行都安全（Dog is-a Animal）→自动完成。②向下转型·编译通过但必须运行时a确实是Dog→否则ClassCastException。③编译通过但运行抛异常！a实际是Dog→不能强转成Cat→ClassCastException。向下转型前用instanceof检查：if(a instanceof Cat) {...}。', level: '中等' }
        ],
        selfTestQuestions: [
            { q: 'Java中所有类的终极父类是谁？', options: ['Class', 'Object', 'System', '主类'], correct: 1 },
            { q: '多态实现的三个必要条件是什么？', options: ['继承、重写、父类引用指向子类对象', '重载、接口、反射', '封装、静态方法、final'], correct: 0 },
            { q: '抽象类可以实例化吗？', options: ['可以，new 抽象类()即可', '不可以，只能被子类继承并实现抽象方法后实例化子类', '可以，但只能通过反射'], correct: 1 },
            { q: 'Java8接口中哪两种方法可以有方法体？', options: ['abstract和public', 'static和default', 'private和void'], correct: 1 }
        ],
        knowledgeChain: [
            { step: 1, name: '继承extends', desc: '继承is-a→extends→Object→代码复用→父类子类层次→构造链super' },
            { step: 2, name: '多态Polymorphism', desc: '多态三条件→动态绑定→向上转型→向下转型+instanceof→多态参数→开闭原则' },
            { step: 3, name: '抽象类+接口', desc: '抽象模板→接口契约→多实现→解耦→面向接口编程→依赖倒转原则' },
            { step: 4, name: '设计模式与框架', desc: '策略模式→工厂模式→Spring IoC/DI→依赖注入=多态+接口的最佳实践→Java后端架构师核心能力' }
        ]
    },
    oop_exception: {
        title: '异常处理', icon: '🛡️', course: '面向对象程序设计', courseId: 'oop',
        desc: '异常处理是程序健壮性的保障。没有人能写出永远不会出错的代码——文件找不到·网络断开·数据库宕机·用户乱输入——异常处理让程序优雅地面对这些意外。掌握try-catch-finally、throws/throw、自定义异常、异常链与传播，是你写出生产级代码的标志。',
        summaryCard: 'try-catch-finally抓异常。throw抛出·throws声明。Checked编译检查·Unchecked运行时。自定义异常=见名知义。异常链保留根因。',
        keyPoints: [
            { id: 'oop_try_catch', title: 'try-catch-finally结构', desc: 'try{可能异常的代码}→catch(异常类型 e){处理}→finally{必执行清理}→try必须配catch或finally→子类异常在前→try-with-resources自动close→finally不要写return' },
            { id: 'oop_throws_throw', title: 'throws与throw关键字', desc: 'throw→手动抛→throw new XXXException()→方法体内→方法立即结束。throws→声明抛→方法签名后→告知调用者处理→Checked必须显式处理→Unchecked(RuntimeException)可不声明' },
            { id: 'oop_custom_exception', title: '自定义异常类', desc: '继承Exception(Checked)→继承RuntimeException(Unchecked)→构造:无参+message+cause→业务异常→状态码+错误信息→全局异常处理@ControllerAdvice→异常枚举→见名知义' },
            { id: 'oop_exception_chain', title: '异常链与异常传播', desc: '捕获底层异常→包装高层异常→new HighException(msg, cause)→getCause()找根因→异常逐层向外抛→main未处理→JVM终止→printStackTrace栈轨迹→异常转译·DAO→Service→Controller→不丢根因' }
        ],
        interviewQuestions: [
            { q: 'Checked Exception和Unchecked Exception的区别？使用时如何选择？', a: 'Checked→继承Exception(非RuntimeException)→编译时强制检查→调用者必须try-catch或throws→代表"可以预期并恢复的异常」→如IOException/SQLException。Unchecked→继承RuntimeException→编译时不强制处理→代表"程序bug·应该修复代码而非捕获」→如NullPointerException/ArrayIndexOutOfBounds→Spring事务默认只回滚Unchecked。现代框架(Spring)倾向全部用Unchecked→简洁。' },
            { q: 'finally块一定会执行吗？什么情况下不执行？', a: '一般情况finally必执行（即使try/catch中有return）。不执行的极端情况：①finally之前调用了System.exit(0)→JVM直接退出②try/catch中无限循环③守护线程退出④JVM崩溃/断电。所以"finally一定执行"在正常JVM生命周期内是对的。' },
            { q: 'try-with-resources的原理是什么？有什么优点？', a: 'Java7引入→资源写在try()里→编译后自动生成finally+close()代码→资源必须实现AutoCloseable接口→优点：①代码更简洁②自动关闭避免遗漏③异常抑制处理更好(close异常作为suppressed追加)。try(FileReader fr = new FileReader("file.txt")){...}→自动关闭，不用写finally。' },
            { q: '异常链是什么？如何使用getCause()？', a: '底层异常→捕获→包装→new HighException("msg", lowException)→保留原始异常→getCause()追根→printStackTrace打印整个链。DAO层SQLException→Service层包装ServiceException(msg, sqlException)→Controller捕获→日志记录→getCause()追溯原始SQL→不丢根因→便于排查。' }
        ],
        exampleQuestions: [
            { q: '下面代码输出什么？\npublic int test() {\n  try { return 1; }\n  finally { return 2; }\n}', a: '输出2！虽然try中有return 1→但执行finally→finally中return 2→覆盖了try的返回值。"finally不要写return」→它会吞掉try的正常返回值和catch的异常→让代码行为无法预测。', level: '中等' },
            { q: '设计一个用户注册方法，要求参数校验不通过时抛出自定义异常。', a: 'class RegistrationException extends RuntimeException { int code; RegistrationException(int code, String msg) { super(msg); this.code = code; } }→void register(String name, int age) { if(name==null||name.isEmpty()) throw new RegistrationException(400, "姓名不能为空"); if(age<0||age>150) throw new RegistrationException(400, "年龄非法"); }→Exception携带业务信息→便于全局异常处理。', level: '综合' },
            { q: '下面的catch块有什么问题？\ntry { ... }\ncatch (Exception e) { ... }\ncatch (IOException e) { ... }', a: '编译报错！catch顺序必须从具体到宽泛→Exception是所有异常父类→排在IOException前面→IOException永远不会被匹配→编译器报"unreachable catch block"。修正：先catch IOException→再catch Exception。', level: '基础' }
        ],
        selfTestQuestions: [
            { q: 'finally块在什么情况下不会执行？', options: ['try中没有异常', '调用了System.exit(0)', 'catch捕获了异常'], correct: 1 },
            { q: '哪个关键字表示"可能抛出异常"，放在方法签名后面？', options: ['throw', 'throws', 'catch'], correct: 1 },
            { q: 'NullPointerException属于哪类异常？', options: ['Checked Exception，必须显式处理', 'Unchecked Exception(RuntimeException)，可以不显式处理', 'Error，无法处理'], correct: 1 },
            { q: '自定义异常一般继承哪个类？', options: ['String', 'Exception或RuntimeException', 'Object'], correct: 1 }
        ],
        knowledgeChain: [
            { step: 1, name: '异常处理机制', desc: 'try-catch-finally→throw/throws→Checked/Unchecked→程序安全网' },
            { step: 2, name: '自定义异常', desc: '业务异常→异常码→全局异常处理→用户友好→生产就绪' },
            { step: 3, name: '企业级异常体系', desc: '异常分层→日志ELK→APM监控→异常告警→链路追踪→运维诊断' }
        ]
    },
    oop_collections: {
        title: '常用类与集合框架', icon: '📦', course: '面向对象程序设计', courseId: 'oop',
        desc: '集合框架是Java最常用的API之一，掌握String/StringBuilder、包装类、List/Set/Map及泛型，是你日常编码的基本功。每天写代码都在用集合——数据存储、遍历过滤、去重排序——本章覆盖集合框架的核心接口和实现类。',
        summaryCard: 'List有序可重复(ArrayList·LinkedList)。Set无序不重复(HashSet·TreeSet)。Map键值对(HashMap·TreeMap)。泛型类型安全。String不可变·StringBuilder可变。',
        keyPoints: [
            { id: 'oop_string', title: 'String与StringBuffer/StringBuilder', desc: 'String不可变→final类→常量池→线程安全→+编译为StringBuilder.append→循环拼接用StringBuilder→单线程Builder·多线程Buffer→intern()入池→equals比不用==' },
            { id: 'oop_wrapper', title: '包装类（Integer、Double等）', desc: 'Integer/Long/Double/Boolean→自动装箱valueOf→自动拆箱intValue→Integer缓存(-128~127)→parseXxx字符串转基本类型→泛型只能放包装类→BigDecimal精确计算金额' },
            { id: 'oop_list', title: 'List接口（ArrayList、LinkedList）', desc: 'List→有序可重复→ArrayList底层数组O(1)查找→LinkedList底层双向链表O(1)增删头→默认选ArrayList→Vector线程安全(老)已弃→Collections.synchronizedList包装→预分配容量避免扩容' },
            { id: 'oop_set', title: 'Set接口（HashSet、TreeSet）', desc: 'Set→无序不重复→HashSet底层HashMap O(1)→TreeSet红黑树O(log n)有序→LinkedHashSet保持插入顺序→去重依据equals+hashCode必须同时重写→集合运算交并差' },
            { id: 'oop_map', title: 'Map接口（HashMap、TreeMap）', desc: 'Map→键值对映射→HashMap数组+链表+红黑树(JDK8)→put流程·hash→取模→桶→冲突equals→resize扩容两倍→TreeMap红黑树有序O(log n)→ConcurrentHashMap线程安全→Redis分布式缓存' },
            { id: 'oop_generics', title: '泛型基础', desc: '泛型=参数化类型→List<String>→编译时检查→类型擦除·编译后泛型消失→通配符? extends E(生产者→可读)→? super E(消费者→可写)→PECS原则→泛型方法<T> T→钻石语法<>→类型推断' }
        ],
        interviewQuestions: [
            { q: 'ArrayList和LinkedList的区别？什么时候用哪个？', a: 'ArrayList底层Object[]数组→随机访问O(1)→尾增O(1)→中间增删O(n)→内存紧凑。LinkedList底层双向链表→增删头尾O(1)→查找O(n)→内存额外存指针。选用：①大部分业务场景→ArrayList（默认·内存友好·大多数操作尾增+遍历）②频繁头部增删→LinkedList③用作栈→LinkedList/ArrayDeque④作为队列→LinkedList/ArrayDeque。' },
            { q: 'HashMap的底层工作原理？JDK8做了什么优化？', a: '数据结构=数组+链表+红黑树。put流程：①hash(key)→②(n-1)&hash计算桶下标→③桶为空直接放→④桶有元素→equals判断→相同key更新value→不同key追加链/树→⑤JDK7头插→JDK8尾插(解决死循环)。JDK8优化：①链表长度≥8且数组≥64→红黑树化(O(n)→O(log n))②树节点≤6→退化为链表③扩容rehash优化→高位运算。线程不安全→用ConcurrentHashMap。' },
            { q: 'HashSet如何保证元素不重复？为什么重写equals必须重写hashCode？', a: 'HashSet底层HashMap→add(E e)调map.put(e, PRESENT)→put时先hash定位→hashCode()相同→再equals()或==判断→相等→不添加→不重复。重写equals不重写hashCode→equals相等但hashCode不同→HashMap认为是不同key→「去重"失效→经典Bug。HashSet契约：equals→true→hashCode必须相等。' },
            { q: '泛型的类型擦除是什么？为什么这样设计？', a: 'Java的泛型在编译后会被擦除→List<String>和List<Integer>编译成同样的字节码List(Object)→JVM看到的是原始类型List→所以反射能绕过泛型。这样设计是为了兼容Java5之前大量没有泛型的代码→旧库不停机升级。缺点是①不能new T()②不能instanceof检查泛型③运行时不保留类型信息→但有反射绕过。' }
        ],
        exampleQuestions: [
            { q: '下面代码输出什么？解释原因。\nInteger a = 100; Integer b = 100;\nInteger c = 200; Integer d = 200;\nSystem.out.println(a == b);\nSystem.out.println(c == d);', a: 'a==b→true·c==d→false！Integer缓存池默认缓存-128~127之间的值→100在缓存内→valueOf()返回缓存对象→同一对象→==true。200超出缓存→new新Integer→不同对象→==false。Integer比较永远用equals()！缓存上限可通过-XX:AutoBoxCacheMax调整。', level: '中等' },
            { q: 'List遍历时删除元素，哪种方式不会抛异常？', a: '①for(int i=list.size()-1;i>=0;i--)倒序遍历→没问题。②Iterator遍历+iterator.remove()→没问题→for-each底层就是Iterator→但直接用list.remove()→modCount!=expectedModCount→ConcurrentModificationException。③Java8→list.removeIf(x→条件)→最优雅。④for-each+直接list.remove→抛异常！', level: '中等' },
            { q: '写一个泛型方法，交换数组中任意两个位置元素。', a: 'public static <T> void swap(T[] arr, int i, int j) { T temp = arr[i]; arr[i] = arr[j]; arr[j] = temp; }→泛型方法在返回类型前声明<T>→使用时String[] s = {"A","B"}; swap(s, 0, 1);→Integer[] n = {1,2,3}; swap(n, 0, 2);→同一个方法适配不同类型→类型安全+代码复用→泛型的核心价值。', level: '综合' }
        ],
        selfTestQuestions: [
            { q: '循环1000次字符串拼接，哪种方式性能最好？', options: ['直接用+拼接', '用StringBuilder.append()', '用String.concat()', '用StringBuffer(单线程场景)'], correct: 1 },
            { q: 'HashMap的默认初始容量和负载因子是多少？', options: ['容量8/负载因子0.5', '容量16/负载因子0.75', '容量32/负载因子1.0'], correct: 1 },
            { q: '以下哪个类是不可变的(Immutable)？', options: ['String', 'StringBuilder', 'ArrayList'], correct: 0 },
            { q: 'HashSet判断重复的依据是什么？', options: ['只用equals()', '先hashCode()再equals()', '用==比较'], correct: 1 }
        ],
        knowledgeChain: [
            { step: 1, name: '基础数据类型', desc: 'String→StringBuilder→包装类→BigDecimal→日常编码基本操作' },
            { step: 2, name: '集合框架', desc: 'List→Set→Map→遍历→排序→Stream流处理→数据存储核心能力' },
            { step: 3, name: '泛型进阶', desc: '泛型类/方法→通配符→类型擦除→反射绕过→集合类型安全基石' },
            { step: 4, name: '高并发集合', desc: 'ConcurrentHashMap→CopyOnWriteArrayList→BlockingQueue→分布式缓存Redis→大数据处理' }
        ]
    }
};

            // ========== 嵌入式系统开发与应用 知识详情数据 ==========
            const knowledgeDataEmbedded = {
                embedded_overview: { title: '嵌入式系统概述', icon: '🔌', course: '嵌入式系统开发与应用', courseId: 'embedded',
                    desc: '嵌入式系统无处不在——从微波炉到汽车、从智能手表到卫星，它们是为特定任务而生的"专用计算机"。本章建立嵌入式世界观：什么是嵌入式？它由哪些部分组成？处理器怎么分类？应用在哪些领域？这是通往嵌入式世界的入口。',
                    summaryCard: '嵌入式系统=专有计算机·软硬件可裁剪。四层架构→硬件→驱动→RTOS/OS→应用。处理器→MCU(Cortex-M)/MPU(Cortex-A)/DSP/FPGA。应用→IoT/汽车/消费/工业。',
                    keyPoints: [
                        { id: 'embedded_def', title: '嵌入式系统的定义与特点', desc: 'IEEE定义：嵌入式系统=以应用为中心·以计算机技术为基础·软硬件可裁剪·满足功能/可靠性/成本/体积/功耗严格要求的专用计算机系统。四大特征→①专用性(为特定应用设计)+②资源受限→③实时响应→④高可靠性。嵌入式vs通用PC→PC=通用但功耗大·体积大→嵌入式=定制·小体积·低功耗·成本敏感→手机是最复杂的嵌入式系统。' },
                        { id: 'embedded_composition', title: '嵌入式系统的组成', desc: '四层架构→①硬件层·处理器(MCU/MPU/DSP/FPGA)+存储器(Flash/RAM)+外设→②驱动层(HAL库·寄存器操作·BSP板级支持包)→③操作系统层(RTOS裸机调度/Linux/Android)→④应用层(业务逻辑·UI·通信协议)。存储器层次→片内Flash(代码)→SRAM(数据)→EEPROM(掉电保存)→外部存储(SD卡)。' },
                        { id: 'embedded_processor', title: '嵌入式处理器分类', desc: '①MCU单片机→51/AVR/PIC→Cortex-M0到M7→CPU+RAM+Flash+外设单芯片集成→成本最低用量最大。②MPU应用处理器→Cortex-A系列→跑Linux/Android→树莓派/i.MX/RK→需要外接DDR/eMMC→智能设备核心。③DSP数字信号处理器→哈佛结构·硬件乘法器·FFT→音频/视频/通信→TI C2000/C5000。④FPGA→硬件可重构→并行计算→高速接口原型验证→Xilinx/Intel。' },
                        { id: 'embedded_domains', title: '嵌入式系统的应用领域', desc: '四大主战场→①物联网IoT·智能家居+穿戴设备+智慧城市→海量互联→存量最大市场。②汽车电子·ECU+BMS+ADAS→车规级→CAN/LIN总线→增长最快市场。③消费电子·手机+平板+音箱+无人机→大出货量·极致成本控制→需求驱动创新。④工业控制·PLC+机器人+数控机床→工业4.0+SCADA→高可靠性要求→工业嵌入式工程师黄金赛道。' }
                    ],
                    interviewQuestions: [
                        { q: '嵌入式系统和通用PC最大的区别是什么？', a: '四大核心区别→①专用性：嵌入式为特定任务设计(简化功能提升效率)，PC通用。②资源受限：嵌入式内存/算力/功耗严格受限(通常MB级RAM、MHz级主频)。③实时性：嵌入式需在确定时间内响应(硬实时/软实时)，PC非实时。④可靠性：嵌入式7×24运行、工业级/车规级' },
                        { q: '单片机MCU和应用处理器MPU怎么选型？', a: 'MCU(Cortex-M)→简单控制·低功耗·成本<1美元→小家电/传感器。MPU(Cortex-A)→复杂交互·跑Linux·成本>5美元→智能网关/人脸识别。看需求→需操作系统=MPU·纯控制=MCU·功耗敏感=MCU·海量数据处理=MPU' },
                        { q: '说一下嵌入式系统的启动流程。', a: '上电→①Boot ROM(芯片内置·初始化时钟/内存)→②Bootloader(U-Boot→初始化外设·加载内核)→③Kernel(Linux内核→挂载根文件系统)→④init进程→⑤用户应用。裸机程序→上电→复位向量→初始化栈→跳转main()。' }
                    ],
                    exampleQuestions: [
                        { q: '举例说明嵌入式系统四种应用领域各一个典型产品。', a: 'IoT→智能灯泡(ESP32+WiFi+手机控制)。汽车→发动机ECU→喷油+进气精确控制。消费电子→智能手表(心率+GPS+蓝牙→续航7天)。工业控制→PLC控制生产线→继电器+传感器+组态屏。' }
                    ],
                    selfTestQuestions: [
                        { question: '嵌入式系统的四大特征是什么？', answer: '专用性、资源受限、实时响应、高可靠性', solutionLink: '这四项共同构成了嵌入式系统与通用PC的本质区别' },
                        { question: '嵌入式系统四层架构从底到顶依次是？', answer: '硬件层→驱动层→操作系统层→应用层', solutionLink: '理解架构分层=理解嵌入式软件开发的完整技术栈' },
                        { question: 'MCU和MPU最核心的区别是什么？', answer: 'MCU单芯片集成CPU+RAM+Flash→低功耗低成本；MPU需外接DDR/eMMC→跑Linux→高性能', solutionLink: '选型考虑：是否需要OS、功耗预算、成本目标、算力需求' }
                    ],
                    knowledgeChain: [
                        { step: 1, name: '嵌入式系统概念', desc: '专用·软硬件可裁剪·四层架构→MCU/MPU/DSP/FPGA→应用领域全景' },
                        { step: 2, name: '单片机驱动开发', desc: '51+STM32→GPIO+中断→I2C+SPI+UART→驱动传感器+显示屏→开发板实战' },
                        { step: 3, name: 'RTOS系统开发', desc: 'FreeRTOS→任务调度+消息队列+信号量→多任务协同→无人机/机器人项目' },
                        { step: 4, name: '嵌入式系统工程师', desc: '从51最小系统到IoT云端→嵌入式全栈能力→芯片原厂/车企/消费电子→高薪硬核赛道' }
                    ]
                },
                embedded_mcu: { title: '单片机基础', icon: '💾', course: '嵌入式系统开发与应用', courseId: 'embedded',
                    desc: '单片机(MCU)是嵌入式系统的心脏。从经典的8051到主流的STM32，掌握单片机=掌握嵌入式开发的基石。本章涵盖51架构的寄存器级编程、STM32/Cortex-M的HAL库开发、以及GPIO驱动和中断系统——从点亮第一颗LED到多任务事件驱动。',
                    summaryCard: '单片机=CPU+RAM+Flash+外设集成。51=8位入门·40脚·哈佛结构。STM32=32位·Cortex-M·HAL库·CubeMX。GPIO(推挽/开漏)+NVIC(抢占/子优先级·中断向量表)。',
                    keyPoints: [
                        { id: 'embedded_51arch', title: '51单片机架构', desc: 'Intel 8051→8位MCU·哈佛结构(程序/数据总线分离)→40引脚·4KB ROM·128B RAM→2个16位定时器·1个UART·4组8位IO。核心寄存器→A累加器·B乘法寄存器·PSW程序状态字(CY进位/OV溢出/RS0-RS1工作寄存器组选择)·SP堆栈指针·DPTR数据指针。51最小系统→晶振(12MHz·机器周期=1μs)→复位电路(RC上电复位)→EA接VCC(内部ROM)→非常好上手。' },
                        { id: 'embedded_stm32', title: 'STM32/Cortex-M架构', desc: 'ARM Cortex-M→32位RISC·哈佛结构·三级流水线→Thumb-2混合指令集(16/32位·代码密度高)→NVIC嵌套向量中断控制器→SysTick 24位系统定时器→MPU内存保护。STM32家族→F0=M0入门·F1=M3主流(最流行·72MHz)→F4=M4+DSP+FPU浮点(168MHz)→H7=M7旗舰(480MHz·双精度FPU·Cache)→L0/L4=超低功耗(μA级·电池供电)。开发流程→①CubeMX图形化配置(引脚复用·时钟树·外设初始化)→②生成代码→③Keil/IAR/VSCode编辑→④HAL库API调用→⑤烧录(ST-Link/DAP-Link)→⑥调试(Debug/串口打印)。' },
                        { id: 'embedded_gpio', title: 'GPIO与中断系统', desc: 'GPIO通用输入输出→8种模式→推挽输出(驱动能力强·高低电平)→开漏输出(需上拉·可实现线与)→浮空输入(高阻态·易受干扰)→上拉/下拉输入(默认电平确定)。GPIO寄存器→MODER(模式)→OTYPER(推挽/开漏)→OSPEEDR(速度)→PUPDR(上下拉)→IDR(读输入)→ODR(写输出)→BSRR(位设置/清除·原子操作)。中断系统→NVIC→抢占优先级(高可打断低)·子优先级(抢占同·子优先级靠前先执行)→中断向量表(0号=栈顶地址→复位→NMI→HardFault→外设)→ISR中断服务函数→快进快出·不能阻塞。外部中断EXTI→上升沿/下降沿/双边沿触发→按键+消抖+事件处理。' }
                    ],
                    interviewQuestions: [
                        { q: '51单片机12MHz晶振为什么机器周期是1μs？', a: '51单片机内部时钟12分频→振荡周期=1/12MHz=0.083μs→机器周期=12个振荡周期=12×(1/12MHz)=1μs。一条单周期指令(如NOP/MOV)耗时1μs→双周期指令2μs。STM32没有分频概念→180MHz=指令周期5.5ns。' },
                        { q: 'GPIO推挽输出和开漏输出有什么区别？', a: '推挽→两个MOS管轮流导通→驱动能力强·高/低电平都能提电流。开漏→只有N-MOS→只能拉低不能拉高(需外加电阻上拉)→好处：多设备线与(任何一端拉低总线就低·I2C就是开漏)→电平转换(外部上拉电压决定高电平电压)。推挽输出=默认·开漏=选通信接口时用' },
                        { q: '中断服务函数ISR里能调用延时函数吗？', a: '绝对不行！ISR执行时同优先级和低优先级中断被屏蔽→延时=原地死等=整个系统卡死→还可能造成高优先级中断丢失。ISR原则→快进快出·设标志位→主循环处理。如果确实需要→用低优先级任务+信号量通知而非在ISR里做复杂处理' }
                    ],
                    exampleQuestions: [
                        { q: '写一个按键中断控制LED翻转的程序思路。', a: '①CubeMX配置PA0=EXTI0上升沿中断·PC13=GPIO输出→②HAL_GPIO_EXTI_Callback()回调中→③HAL_GPIO_TogglePin(GPIOC,GPIO_PIN_13)→④主循环休眠低功耗→按下按键→中断触发→LED翻转→返回主循环。' }
                    ],
                    selfTestQuestions: [
                        { question: '51单片机的A累加器和PSW程序状态字分别做什么？', answer: 'A累加器=算术逻辑运算的结果存放和操作数之一；PSW=记录运算状态(CY进位/OV溢出/AC辅助进位/P奇偶)', solutionLink: '加法结果>255时CY=1→多字节加法需要检查CY逐字节加进位' },
                        { question: 'STM32中HAL_GPIO_WritePin和HAL_GPIO_TogglePin有什么区别？', answer: 'WritePin=直接设置高低电平(GPIO_PIN_SET/GPIO_PIN_RESET)；TogglePin=翻转当前电平(原低→高·原高→低)', solutionLink: 'LED闪烁用TogglePin更简洁——无需记住当前状态' },
                        { question: 'NVIC的抢占优先级和子优先级分别决定什么？', answer: '抢占优先级→高抢占级可打断低抢占级ISR(嵌套中断)；子优先级→抢占相同时·子优先级高的先执行但不可打断', solutionLink: '合理分配优先级=实时系统确定性响应时间的关键设计' }
                    ],
                    knowledgeChain: [
                        { step: 1, name: '单片机架构', desc: '51(8位·哈佛·寄存器)→Cortex-M(32位·RISC·NVIC)→架构演进=性能百倍提升+开发更友好' },
                        { step: 2, name: 'GPIO+中断', desc: '按键检测→消抖→外部中断→ISR→标志位→主循环处理→LED/蜂鸣器/继电器→人机交互基础' },
                        { step: 3, name: '外设驱动', desc: '定时器(PWM)→ADC采集→UART/I2C/SPI通信→传感器驱动→数据融合→完整单片机应用' },
                        { step: 4, name: '嵌入式软件工程师', desc: '从点亮LED到FreeRTOS多任务→驱动+通信+控制=嵌入式软硬件全栈→芯片原厂/IoT/车企' }
                    ]
                },
                embedded_interface: { title: '嵌入式接口技术', icon: '🔗', course: '嵌入式系统开发与应用', courseId: 'embedded',
                    desc: '嵌入式接口是连接MCU与外设的"沟通语言"。UART、I2C、SPI是嵌入式最核心的三大串行协议，ADC/DAC则是物理世界与数字世界的"翻译官"。掌握接口技术=掌握了嵌入式开发的"听说能力"——没有接口，单片机只是一个孤岛。',
                    summaryCard: 'UART→异步·TXD+RXD·波特率·全双工。I2C→两线·SCL+SDA·主从·地址·ACK。SPI→四线·MOSI+MISO+SCLK+SS·全双工·高速。ADC→采样(奈奎斯特)+量化(N位→2^N级)。',
                    keyPoints: [
                        { id: 'embedded_uart', title: 'UART/RS232/RS485串行通信', desc: 'UART通用异步收发→1起始位(0)+5~9数据位(LSB先)+可选校验位(奇/偶/无)+1/1.5/2停止位(1)→全双工·异步·点对点。波特率=每秒传输比特数→常用9600/115200→双方波特率一致才能通信→误差<2%可容忍。RS232→±12V电平(1=-12V·0=+12V)→需电平转换芯片(MAX232)→DB9接口→15m传输距离→PC传统串口。RS485→差分信号A/B→抗干扰强→1200m→半双工·多节点(通常32~256)→Modbus RTU协议→工业现场总线首选。TTL串口≈CH340/CP2102转USB→调试必备→printf重定向到串口→嵌入式\'printf debug\'黄金法则。' },
                        { id: 'embedded_i2c', title: 'I2C总线协议', desc: 'I2C=Inter-Integrated Circuit→两线制·SCL时钟(主机驱动)+SDA数据(双向·开漏+上拉)→标准100kHz/快速400kHz/高速3.4MHz。主从架构→主机产生时钟+发起通信→从机被动响应→每个从机有7位地址(0~127·如EEPROM=0x50)→提供10位扩展地址。I2C时序→①起始条件=SDA↓(SCL高)→②7位地址+1位R/W(0=写·1=读)→③从机返回ACK(SDA↓第9拍)→④数据字节(8位)→⑤ACK/NACK→⑥重复④⑤→⑦停止条件=SDA↑(SCL高)。常用I2C器件→OLED屏(0x3C·SSD1306)→温湿度SHT30→EEPROM(AT24C02)→RTC时钟(DS3231)→I/O扩展PCF8574。I2C=节省引脚·多设备共享两根线→传感器网络标配。' },
                        { id: 'embedded_spi', title: 'SPI总线协议', desc: 'SPI串行外设接口→四线制·SCLK(时钟·主机产生)+MOSI(主机出从入)+MISO(主机入从出)+SS(片选·低有效)→全双工·同步通信·高速(可达10~50MHz)·推挽驱动(驱动强但功耗高于I2C)。无地址机制→靠SS片选线·每增加一个从机多一根GPIO→从机数量有限(通常1-4个)。SPI四种模式(CPOL空闲时钟极性/CPHA采样边沿)→模式0(CPOL=0·CPHA=0·空闲低·首个上升沿采样)→模式3(CPOL=1·CPHA=1·空闲高·第二个上升沿采样)→主从模式必须一致→抓取SCLK和MOSI波形确认时序。SPI典型器件→Flash Flash(W25Q64·128Mbit)→TFT LCD(ST7789·240×240)→SD卡→以太网(ENC28J60)→ADC(MCP3008)。SPI vs I2C→SPI快·全双工·无地址(高速首选)→I2C慢·两线·有地址(传感器首选)。' },
                        { id: 'embedded_adc', title: 'ADC/DAC模数数模转换', desc: 'ADC模数转换→连续模拟量→离散数字量→三步：采样(奈奎斯特定理fs>2fmax→不满足→混叠失真)+量化(N位→2^N级·如12位=0~4095→量化误差=±0.5LSB)+编码(输出二进制)。ADC关键参数→①分辨率(位数·12位=4096级→Vref=3.3V时每级=0.8mV)→②采样率(SPS·Samples Per Second·STM32F1最高1Msps)→③参考电压Vref(精度决定ADC精度)→④通道数(多路复用)。STM32内置ADC→12位→16个外部通道+内部温度传感器/Vref→DMA传输(不占CPU)→扫描模式(多通道自动轮询)→注入通道(高优先级插队)。DAC数模转换→数字→模拟→通过R-2R梯形网络或PWM+RC低通滤波模拟DAC→用于音频输出/可调电压源/波形发生器。' }
                    ],
                    interviewQuestions: [
                        { q: 'I2C为什么SDA和SCL都要上拉？', a: '因为I2C接口是开漏输出→只能拉低不能拉高→必须外接上拉电阻到VCC来实现高电平。上拉电阻值影响通信速度→太大(R=10k)→上升沿慢→速率受限·太小(R=1k)→功耗大。400kHz常用2.2k~4.7k。开漏+上拉的好处→①多主机仲裁(拉低=掌握总线)→②电平转换(不同电压设备共享总线)。' },
                        { q: 'SPI的四种模式怎么记？CPOL和CPHA分别控制什么？', a: 'CPOL=时钟空闲时的电平(0=低·1=高)。CPHA=数据在第几个沿采样(0=第1沿·1=第2沿)。记忆诀窍→CPHA=0意味着数据在SCLK=空闲后的第一个沿就准备好了→所以第一个沿采样。CPOL=0·CPHA=0=空闲低·上升沿采样(最常见)。用示波器抓波形→先看空闲电平(CPOL)→再看数据变化位置(CPHA)。' },
                        { q: 'STM32内置ADC为什么需要校准？', a: '芯片制造工艺误差→ADC内部采样电容和比较器有微小偏移→不校准=绝对精度差几十个LSB。校准=计算ADC内部偏移量→后续转换自动减去偏移值→HAL_ADCEx_Calibration_Start()。上电后至少校准一次→参考电压使用高精度外部基准(REF3033)可提升精度到12位实际有效10-11位。' },
                        { q: 'RS485为什么比RS232传输距离远10倍？', a: 'RS232→单端信号→传一路信号线+地→共模噪声→越远噪声越大→15m极限。RS485→差分信号(A-B)→共模噪声同时叠加A和B→差分相减后噪声抵消→1200m。差分=抗共模干扰·淘汰单端→现代高速接口(USB/以太网/HDMI)全是差分→嵌入式工业首选485。' }
                    ],
                    exampleQuestions: [
                        { q: '画出I2C写一个字节到0x50地址设备0x10寄存器的时序。', a: 'START→0xA0(0x50<<1|0写)→ACK→0x10寄存器地址→ACK→数据0xXX→ACK→STOP。共4个ACK→每一步从机确认收到→I2C协议=握手通信·每步确认。' },
                        { q: '用STM32 ADC连续采集100个温度值求平均的程序思路。', a: '①ADC DMA循环模式→数组adc_buf[100]→②DMA半满/全满中断→③HAL_ADC_ConvHalfCpltCallback/ConvCpltCallback→④求均值(temp=adc_avg*3.3/4096)→⑤查LM35/热电偶分度表→⑥滤波(均值·丢弃最大最小值→取中位)。' }
                    ],
                    selfTestQuestions: [
                        { question: 'UART通信双方必须一致的是什么？', answer: '波特率、数据位数、停止位数、校验位——这四项就是串口助手的配置参数', solutionLink: '上电前确认这四个参数一致→否则全是乱码→嵌入式调试第一课' },
                        { question: 'I2C通信中ACK/NACK信号由谁发出？', answer: 'ACK由数据接收方发出→主发地址·从回ACK→主发数据·从回ACK→主收数据·主回ACK/NACK', solutionLink: '第9个SCL=应答位→SDA=低=ACK收到→SDA=高=NACK没收到/不想要了→通信结束标志' },
                        { question: 'SPI和I2C各适合什么场景？', answer: 'SPI→高速·屏幕·Flash·SD卡(4线·全双工·50MHz)；I2C→多设备·传感器·EEPROM·RTC(2线·地址寻址·节省引脚)', solutionLink: '屏幕选SPI(高速刷屏)→传感器选I2C(多设备少引脚)→合理选型=工程效率双重优化' }
                    ],
                    knowledgeChain: [
                        { step: 1, name: '三大串行接口', desc: 'UART(异步·点对点)→I2C(同步·两线多设备)→SPI(同步·四线高速)→各有所长互补使用' },
                        { step: 2, name: '传感器+外设驱动', desc: '接口+器件数据手册→寄存器读写→传感器数据获取→显示屏驱动→构建完整交互系统' },
                        { step: 3, name: '工业通信', desc: 'RS485+Modbus→CAN总线→Ethernet→工业物联网→设备远程监控→数据采集系统' },
                        { step: 4, name: '嵌入式硬件/驱动工程师', desc: '接口=嵌入式工程师的听说能力→熟练I2C/SPI/UART/ADC=能搞定99%外设驱动→薪资翻倍' }
                    ]
                },
                embedded_rtos: { title: '实时操作系统', icon: '⏱️', course: '嵌入式系统开发与应用', courseId: 'embedded',
                    desc: '裸机程序用超级循环+中断可以应付简单任务，但面对多传感器数据融合、通信+控制并行、复杂逻辑协作时——裸机代码会变成意大利面条。RTOS(实时操作系统)让单片机像多线程一样工作：任务独立、优先级抢断、消息通信。掌握RTOS=从\'能跑\'进阶到\'优雅运行\'。',
                    summaryCard: 'RTOS→任务管理+调度器+任务间通信。FreeRTOS→开源轻量·Cortex-M标配。任务4态(运行/就绪/阻塞/挂起)→抢占式调度。信号量(同步)+消息队列(传数据)+互斥量(优先级继承)。',
                    keyPoints: [
                        { id: 'embedded_rtos', title: 'RTOS概述', desc: 'RTOS实时操作系统→能在确定时间内响应外部事件→硬实时(超时即失败·汽车气囊/医疗设备)→软实时(偶尔超时可容忍·视频播放/UI)。裸机vsRTOS→裸机=超级循环+中断(while(1){task1();task2();}→CPU空等·任务耦合→扩展难)→RTOS=每个任务独立while(1)+调度器智能切换→开发效率+可维护性大幅提升。RTOS核心组件→①任务管理(创建/删除/挂起/恢复)→②调度器(决定下一个运行的任务)→③任务间通信(信号量/消息队列/邮箱/事件标志)→④内存管理(静态·编译确定/动态·heap分配)→⑤时间管理(任务延时/定时器)。主流RTOS→FreeRTOS(最流行·开源·STM32官方推荐)→RT-Thread(国产·组件丰富·类Linux接口)→μC/OS-II/III(商业·认证·航空航天)→VxWorks(高端·军工·卫星)。' },
                        { id: 'embedded_freertos', title: 'FreeRTOS任务管理', desc: 'FreeRTOS→Task=独立线程=独立栈+优先级+入口函数→4种状态→运行(1个CPU同时1个任务)→就绪(排队等着运行)→阻塞(等事件·延时·信号量)→挂起(手动暂停·不受调度)。调度→抢占式(FreRTOS.py)→高优先级就绪→立即抢占→同优先级→时间片轮转(1ms·configTICK_RATE_HZ=1000)。任务创建→xTaskCreate(任务函数指针·"名称"·栈大小words·参数·优先级·TaskHandle)→优先级0(idle任务·最低)→到configMAX_PRIORITIES-1(最高·通常设5-32)。vTaskDelay(1000/portTICK_PERIOD_MS)=延时但不占CPU→阻塞态让出CPU→比for循环延时高效百万倍。任务间通信三大件→①信号量Semaphore→计数(控制多资源访问)·二值(任务同步→ISR给任务发信号)→xSemaphoreGive/xSemaphoreTake。②消息队列Queue→FIFO→xQueueSend/xQueueReceive→任务间数据传递(最大传结构体)→ISR用FromISR版本(不阻塞)。③互斥量Mutex→二值信号量+优先级继承→防优先级反转(高优先级被低优先级阻塞)→关键资源保护。' }
                    ],
                    interviewQuestions: [
                        { q: 'FreeRTOS的优先级反转是什么？怎么解决？', a: '场景：低优先级L持有互斥量→中优先级M就绪→抢占L(未释放互斥量)→高优先级H要互斥量但等L→H被M间接阻塞(反转)。解决：互斥量优先级继承→H请求互斥量时→L临时提升到H的优先级→L尽快完成释放→H获取→继承解除。FreeRTOS中configUSE_MUTEXES=1启用→创建xSemaphoreCreateMutex()而非xSemaphoreCreateBinary()。' },
                        { q: 'vTaskDelay和vTaskDelayUntil有什么区别？', a: 'vTaskDelay(100ms)→从调用时起延迟100ms→任务执行时间波动→实际周期>100ms。vTaskDelayUntil(&lastWakeTime,100ms)→绝对时间延迟→lastWakeTime+=100→下次唤醒=上次唤醒+100→周期精确±5ms→PID控制/定时采集必用。DelayUntil=固定频率·Delay=相对延时。' },
                        { q: 'FreeRTOS的任务栈大小怎么确定？', a: '①先设大(如512words=2KB)→②uxTaskGetStackHighWaterMark()→返回剩余栈的最小值→③如果剩余<50 words→增大栈。栈溢出风险→局部变量太多·函数嵌套深·printf→导致栈溢出=HardFault→启用configCHECK_FOR_STACK_OVERFLOW=2→栈溢出检测hook函数→保护系统。' }
                    ],
                    exampleQuestions: [
                        { q: '设计一个温控系统：任务A每100ms采集温度，任务B接收温度后PID计算并控制加热，任务C每秒通过串口报告温度。', a: '优先级：A采集(高·不丢数据)>B控制(中·及时响应)>C报告(低·可延后)。A→vTaskDelayUntil绝对延时·信号量通知B→B→读取信号量+PID计算→PWM输出→C→串口打印。用消息队列A→B传递温度值(float→4字节)→用二值信号量同步A完成采集后唤醒B→干净解耦。' }
                    ],
                    selfTestQuestions: [
                        { question: 'FreeRTOS的任务有哪四种状态？', answer: '运行态(正在CPU执行)、就绪态(等着被调度)、阻塞态(等事件/延时)、挂起态(手动暂停)', solutionLink: '同一时刻只有一个任务在运行态→阻塞态让出CPU=RTOS高效的关键' },
                        { question: '信号量和消息队列的本质区别是什么？', answer: '信号量=控制访问权限(计数)+同步(二值)→不传数据只传信号；消息队列=FIFO缓冲区→传数据(可传任何类型/结构体)', solutionLink: '传感器采集结果用队列传→采集完成通知用信号量→各司其职' },
                        { question: '为什么任务里不能用裸机的延时函数？', answer: '裸机延时=for循环CPU空转→任务不切换·其他任务饿死·CPU浪费100%→RTOS用vTaskDelay→任务阻塞→让出CPU→其他任务运行', solutionLink: 'RTOS第一原则：不要让任务独占CPU——能阻塞就阻塞→能等就等→调度器帮你高效利用CPU' }
                    ],
                    knowledgeChain: [
                        { step: 1, name: 'RTOS基础', desc: '任务+调度器+IPC→裸机到RTOS→开发效率跃迁→复杂系统必备技能' },
                        { step: 2, name: 'FreeRTOS实战', desc: '多任务架构→除错(栈溢出+优先级反转)→传感器+通信+控制分离→项目实践' },
                        { step: 3, name: '高级RTOS应用', desc: 'RT-Thread(国产·组件丰富)→Linux Embedded→Yocto/Buildroot→工业/汽车实时系统' },
                        { step: 4, name: '嵌入式RTOS/系统架构师', desc: '从单任务到多核SMP→从裸机到Linux→从产品到系统→嵌入式系统架构师的必经之路' }
                    ]
                },
                embedded_app: { title: '嵌入式应用开发', icon: '🚀', course: '嵌入式系统开发与应用', courseId: 'embedded',
                    desc: '学了单片机、学了接口、学了RTOS——现在把它们组装起来！嵌入式应用开发=传感器(感知)+电机(执行)+无线(通信)+云端(平台)四合一——从最简的温湿度采集到能自升级的物联网终端。这是所有知识的汇聚点，也是离\'做出一件产品\'最近的一步。',
                    summaryCard: '传感器→I2C/SPI驱动+数据滤波(均值/中值/卡尔曼)→物理量数字化。电机→PWM+H桥→步进/舵机/直流→运动控制。无线→BLE(低功耗短距)+WiFi(互联网)+LoRa(远距离)。物联网终端→MQTT(发布订阅)+OTA固件升级+云平台。',
                    keyPoints: [
                        { id: 'embedded_sensor', title: '传感器数据采集', desc: '传感器选型→温湿度(DHT22/I2C·SHT30±0.3°C)→光照(BH1750·I2C·1-65535lx)→姿态(MPU6050·I2C·6轴·加速度+陀螺仪)→气压(BMP280·I2C/SPI·±1m海拔)→空气质量(MQ135·模拟输出→ADC)。数据滤波→①均值滤波(相邻N个取平均→平滑但滞后)→②中值滤波(N个排序取中间→去脉冲尖峰)→③限幅滤波(两次差值<阈值才更新→去突变干扰)→④一阶低通·Y(t)=α·X(t)+(1-α)·Y(t-1)→α小=更平滑·滞后更大→⑤卡尔曼滤波(预测+更新→最优估计→无人机·平衡车姿态融合必用)。校准→零点偏移(静止时理论0·实测0.12g→减去)→灵敏度(已知标准值→测量值→比例修正→y=kx+b)。' },
                        { id: 'embedded_motor', title: '电机控制', desc: '步进电机→每脉冲转固定角度(1.8°=200步/圈)→A4988/DRV8825驱动芯片→DIR方向+STEP脉冲→细分(1/16细分=3200步/圈→超平滑)→开环精确位置控制(不丢步前提下)→3D打印机/CNC/机械臂→缺点=可能失步·高速扭矩低。舵机→PWM控制(周期20ms→50Hz)→脉宽0.5ms→2.5ms对应0°→180°→内置电位器+电机+闭环PID→机器人关节·云台·开关→简单=缺点(角度范围有限·精度约1-2°)。直流电机→PWM+H桥(L298N/TB6612)→占空比=转速(%)→IN1=1·IN2=0正转→IN1=0·IN2=1反转→自带编码器→PID速度闭环→智能小车底盘→编码器脉冲/圈计数→实时速度=脉冲频率/脉冲数每圈(常×60=转速RPM)。无刷电机→三相交流·换相→ESC电调→电子转速控制→无人机/电动工具→高功率密度·长寿命→控制复杂(六步方波/FOC正弦)。' },
                        { id: 'embedded_wireless', title: '无线通信', desc: '蓝牙BLE低功耗→2.4GHz→GATT Profile→Service(服务·如电池服务0x180F)→Characteristic(特征·如电池电量0x2A19)→手机App(nRF Connect)扫描连接→写入/读取/通知。HC-05经典蓝牙→主从一体→AT指令(AT+NAME/AT+BAUD/AT+ROLE)→手机配对→串口透传→简单但功耗大。WiFi→ESP8266(32位MCU内置WiFi·AT指令或Arduino开发)→ESP32(双核·蓝牙+WiFi·240MHz→RTOS+WiFi一体)→TCP/UDP通信标准网络接口→MQTT协议→连接互联网→智能插座·天气时钟·远程控制·OTA升级。LoRa→Semtech技术→Sub-GHz(中国470-510MHz)→Chirp扩频调制→超远(2-15km)→超低功耗(休眠3μA)→星型组网→网关→服务器→LoRaWAN→智慧农业(土壤传感器→数公里外接收)→智能抄表(水表·电表→一次电池=10年)。' },
                        { id: 'embedded_iot', title: '物联网终端设计', desc: '四层IoT架构→①感知层·传感器+MCU→②传输层·WiFi/4G/LoRa/BLE→③平台层·MQTT Broker(EMQX/阿里云IoT)→④应用层·App/Web/数据大屏。MQTT协议→发布/订阅·主题Topic(如devices/sensor/temp)→QoS三级(0·最多一次→1·至少一次→2·只一次)→小包·低带宽·保活心跳ping→Broker中间人→设备A发布温度→设备B订阅温度→实时推送。OTA固件升级→①下载新固件(HTTP/MQTT·分段)→②校验CRC32→③写入Flash备用区→④Bootloader检查标记→⑤拷贝到APP区→⑥跳转运行→不断电升级=智能设备生命线。物联网终端实战→智能农业(土壤湿度→低于阈值→自动灌溉+太阳能+LoRa→云端数据平台)→智能路灯(光照BH1750+人体红外HC-SR501→有人经过=100%亮度→无人=30%亮度→节能60%+WiFi上报故障)→共享单车(STM32+GPS+BLE+4G→扫码开锁→轨迹记录→自动落锁→MQTT上报服务器)。' }
                    ],
                    interviewQuestions: [
                        { q: 'MPU6050怎么实现姿态角计算？', a: '原始数据=加速度计(3轴)+陀螺仪(3轴)→加速度计=静态准确·动态振动噪声大→陀螺仪=动态灵敏·积分漂移→互补滤波：angle=0.98*(angle+g×dt)+0.02*acc_angle→融合两者优势→得到Roll/Pitch俯仰横滚角。完整6/9轴=加磁力计+AHRS/Madgwick/Mahony算法→四元数→欧拉角→Yaw偏航角(没了磁力计=Yaw漂移)。无人机/平衡车/VR头显都在用→姿态解算=运动传感器必修课。' },
                        { q: 'ESP32用MQTT还是HTTP传输传感器数据？', a: 'MQTT→小包(最小2字节header)·长连接·实时推送·QoS保证·低功耗→传感器上报→选择MQTT。HTTP→RESTful API·请求-响应·大header(几百字节)·每次TCP握手→功耗高→适合批量上传/固件下载。功耗敏感=MQTT→大数据量·非实时=HTTP→混合使用(MQTT+周期HTTP上传历史)。' },
                        { q: 'OTA升级失败设备变砖怎么办？', a: '双区+安全Bootloader设计→①Flash分APP区+备份区→新固件先下到备份区→②CRC32校验→失败=重下载→③校验通过→写标志位→④Bootloader检查标志→⑤擦除APP区→⑥复制备份区到APP区→⑦清除标志→⑧跳转APP。若升级失败→Bootloader检测不到有效标志→继续跑旧APP(互不影响)。极端场景→外挂SPI Flash做全量备份+看门狗复位自动回滚→变砖概率趋近零。' },
                        { q: '如何测试嵌入式系统的功耗？', a: '功耗测试三步→①万用表串入供电线→测量平均电流→②示波器+采样电阻(1Ω)→抓取电流波形→找出峰值·待机·唤醒→③IoT功耗分析仪(PPK2/Joulescope)→精确测量μA级→记录24h完整功耗曲线→分析每阶段电流×时间→计算电池寿命。低功耗策略→休眠模式(STM32 STOP=30μA)→唤醒源(RTC/WKUP引脚)→每次唤醒50ms→发送→再休眠→占空比=50ms/5min=0.017%→2000mAh电池可用2年。' }
                    ],
                    exampleQuestions: [
                        { q: '设计一个智能花盆：监测土壤湿度+温度，低于阈值自动浇水，数据上报手机App。', a: '硬件→STM32F103+土壤湿度传感器(模拟ADC)+DHT22(I2C温湿度)+继电器(控制水泵)+ESP8266(WiFi·MQTT)+电池+太阳能板。软件→①采集任务(1s周期·ADC+DHT22读数→滤波)→②控制任务(湿度<30%→开继电器5秒→关→等1min再检测)→③MQTT上报任务(每5min打包JSON→topic=plant/sensor→手机App订阅显示)。OTA→通过WiFi周期检查服务器新固件→下载升级→智能花盆永远保持最新。' }
                    ],
                    selfTestQuestions: [
                        { question: '为什么LoRa传输距离远但速率低？', answer: 'Chirp扩频用带宽换距离→扩频因子SF=7~12→SF每增1·速率减半·距离增1.5倍→SF12=300bps=15km', solutionLink: 'LoRa设计目标=远距离·低功耗·小数据→农业/抄表/追踪=完美契合·视频传输=不适用' },
                        { question: '步进电机丢步怎么检测和补偿？', answer: '检测=加编码器(闭环步进)→比较理论位置与实际位置→或检测堵转时相电流突变→补偿=重新找零位+增量补偿或换用闭环步进/伺服电机', solutionLink: '开环步进+编码器=闭环步进→TMC2209+AS5600组合→高性价比+永不丢步' },
                        { question: 'MQTT的QoS 0/1/2分别适用什么场景？', answer: 'QoS0(最多一次·不确认)=传感器每1s上报→丢一两包无所谓。QoS1(至少一次·PUBACK确认)=电机控制指令→不能丢失→可能重复→消息去重。QoS2(只一次·4步握手)=支付/锁控→不能丢失+不能重复→开销大', solutionLink: '99%IoT场景用QoS0/1→QoS2极少数→功耗+延迟换可靠性→权衡设计' }
                    ],
                    knowledgeChain: [
                        { step: 1, name: '传感器+执行器', desc: '感知(温湿度/光照/姿态)+执行(电机/继电器)→最小闭环系统→智能设备雏形' },
                        { step: 2, name: '无线通信', desc: 'BLE(手机直连)+WiFi(互联网)+LoRa(远距离)→选型组合→数据上云' },
                        { step: 3, name: 'IoT终端+OTA', desc: 'MQTT物联网协议+固件远程升级→设备永不过时→完整IoT产品闭环' },
                        { step: 4, name: 'IoT全栈工程师', desc: '硬件选型→PCB设计→固件开发→云端平台→App前端→从概念到量产→嵌入式IoT人才溢价最高赛道' }
                    ]
                }
            };

// ========== 大学物理（下）知识详情数据 ==========
var knowledgeDataPhys2 = {

// ===== 第一章：静电场 =====
phys2_electrostatic: { title: '静电场', icon: '⚡', course: '大学物理（下）', courseId: 'phys2',
    desc: '静电场是电磁学的起点。从毛皮摩擦琥珀产生静电现象，到库仑定律精确描述电荷间的作用力，再到高斯定理以全新视角审视电场的通量——这一章建立了描述静止电荷产生电场的完整理论框架，是理解所有电磁现象的第一块基石。',
    summaryCard: '电荷守恒+量子化（Q=ne, e=1.6×10⁻¹⁹C）。库仑定律F=k·q₁q₂/r²（真空k=8.99×10⁹N·m²/C²，ε₀=8.85×10⁻¹²C²/(N·m²)）。电场强度E=F/q₀——检验电荷在电场中受到的力。高斯定理∮E·dS=∑q/ε₀——闭合曲面的电通量=面内电荷代数和/ε₀。电势V=∫∞→r E·dr——将单位电荷从∞移到该点克服电场力的功。电势能U=qV。电容C=Q/V（平行板C=ε₀S/d）。电场能量密度w=½ε₀E²。',
    whyLearn: '一句话本质：静电场是电磁大厦的地基——从电容触摸屏到雷击避雷针，一切电的现象都始于电荷产生电场。\n场景例子：手机触摸屏——手指靠近→改变电容分布→定位触摸点；避雷针——尖端放电→电荷沿针尖释放到大地；静电除尘——高压电场电离空气→尘埃带电→被极板吸附；复印机——感光鼓表面带电→光照部分放电→残留电荷吸附墨粉。',
    keyPoints: [
        { id: 'phys2_kp_coulomb', title: '电荷与库仑定律', desc: '电荷：自然界两种电荷——正电荷（质子+）和负电荷（电子-），同号相斥异号相吸。电荷守恒：电荷不能创造或消灭，只能从一个物体转移到另一个物体。电荷量子化：Q=ne（n=±1,±2,...），元电荷e=1.6×10⁻¹⁹C。库仑定律：真空中两点电荷之间的力F=k|q₁q₂|/r²=1/(4πε₀)·|q₁q₂|/r²——大小与电量乘积成正比、与距离平方成反比，方向沿连线。与万有引力对比：库仑力远大于引力（电子-质子间Fₑ/F_g≈10³⁹）。' },
        { id: 'phys2_kp_field', title: '电场与电场强度', desc: '电场=电荷周围空间存在的一种特殊物质（场是物质的一种形态）。电场强度E=F/q₀——单位正检验电荷在电场中某点所受的力（矢量，方向=正电荷受力方向）。点电荷电场E=k·q/r²·r₀（球对称向外或向内）。电场叠加原理：E=∑Eᵢ——多个电荷在某点产生的总场强=各电荷单独产生的场强矢量和。电偶极子：等量异号点电荷±q相距l，电偶极矩p=ql。连续分布电荷：线、面、体积分求E。' },
        { id: 'phys2_kp_gauss', title: '高斯定理', desc: '电通量Φₑ=∮E·dS=E·S·cosθ。高斯定理∮E·dS=Q_{内}/ε₀——任意闭合曲面的电通量=曲面内包围的净电荷/ε₀（高斯面外的电荷对电通量贡献为零）。适用条件：适用于任何静电场（库仑定律的推论）。高斯面选取原则：球对称→球形高斯面；轴对称→同轴圆柱面；面对称→垂直平面高斯面。典型应用：均匀带电球壳→E_{外}=kQ/r²（像全部电荷集中在球心），E_{内}=0。无限大均匀带电平面→E=σ/(2ε₀)（匀强场）。无限长均匀带电直线→E=λ/(2πε₀r)。' },
        { id: 'phys2_kp_potential', title: '电势与电势能', desc: '静电力是保守力（做功与路径无关→证：∮E·dl=0）→可定义电势能。电势差U_AB=V_A-V_B=∫A→B E·dl——将单位正电荷从A移到B时电场力做功。电势V=∫r→∞ E·dl（无穷远处V=0）。点电荷电势V=kq/r。电势叠加原理：V=∑Vᵢ（标量叠加，比电场叠加更简单）。等势面：电势相等的点构成的曲面——电场线与等势面处处垂直、电场方向指向电势降低最快的方向。求E的梯度法：E=-∇V。' },
        { id: 'phys2_kp_capacitor', title: '电容与电容器', desc: '电容C=Q/V——导体储存电荷的能力（F法拉，1F非常大→常用μF、nF、pF）。平行板电容器C=ε₀S/d（S面积、d间距）。介质的影响：填充电介质→C\'=εᵣ·C（εᵣ>1为相对介电常数）。电容器串联：1/C=1/C₁+1/C₂+...（总电容减小，耐压提高）。并联：C=C₁+C₂+...（总电容增大）。电容器储能W=½CV²=½QV=Q²/(2C)。电场能量密度w=½ε₀E²——能量储存在电场中。' }
    ],
    formula: { latex: 'F = k\\frac{q_1 q_2}{r^2} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{q_1 q_2}{r^2} \\\\ \\oint \\vec{E} \\cdot d\\vec{S} = \\frac{Q_{\\text{内}}}{\\varepsilon_0} \\\\ V = \\int_r^{\\infty} \\vec{E} \\cdot d\\vec{l} \\\\ C = \\frac{Q}{V} = \\frac{\\varepsilon_0 S}{d} \\\\ W = \\frac{1}{2}CV^2' },
    formulaExplanation: '库仑定律是静电学的"牛顿定律"——描述电荷间力的定量关系。高斯定理以通量视角推广到任意对称性分布，计算电场更高效（有对称性→用高斯定理比用库仑定律+积分法快得多）。电势的引入将矢量场E转化为标量场V——计算电势再求梯度得电场往往更容易。电容储能公式½CV²说明能量储存在电容器的电场中。',
    interviewQuestions: [
        { q: '高斯定理∮E·dS=Q/ε₀中，高斯面外电荷真的对电通量没有贡献吗？为什么？', answer: '是的。高斯面外的电荷产生的电场线要么不穿过高斯面（完全在外面），要么从一个位置穿入又从另一个位置穿出——穿入的负通量和穿出的正通量恰好抵消，净通量为零。一个直观比喻：用一个渔网兜一条鱼——只有网内的鱼影响网内的"通量"，网外的鱼产生的"水流线"穿进穿出抵消了。但注意，面外电荷仍然影响高斯面上各点电场E的值，只是对总通量贡献为零。', examYears: [2020, 2022, 2024] },
        { q: '为什么说"电势是标量」是一个极大的计算优势？请举例说明如何用电势叠加原理计算复杂电荷分布的电势。', answer: '电势是标量→可以代数相加（V_total=∑Vᵢ），不需要做痛苦的矢量分解。①多个点电荷→V=∑kqᵢ/rᵢ直接加，不需要像E那样逐项分解x、y、z分量再合成。②求出V(x,y,z)后→E=-∇V——一个简单的偏导运算代替复杂的矢量积分。③经典例子：电偶极子在远处某点的V=kpcosθ/r²（标量公式极简洁），再对r和θ求偏导得到E——比矢量叠加求E快得多。核心思想：在电磁学中，先求电势再求电场，是一条高效的捷径。', examYears: [2021, 2023] }
    ],
    relations: ['phys2_magnetic', 'phys2_emwave'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '一均匀带电球壳半径R=0.1m，总电荷Q=2×10⁻⁶C，求球心到球壳外0.2m处和球壳内0.05m处的电场强度。', solution: '球壳外（r=0.2m>R）：可用高斯定理→选半径r的球面为高斯面→∮E·dS=E·4πr²=Q/ε₀→E=Q/(4πε₀r²)=kQ/r²=9×10⁹×2×10⁻⁶/(0.2)²=4.5×10⁵N/C方向径向向外。球壳内（r=0.05m<R）：高斯面内无电荷→Q_{内}=0→E=0。结论：均匀带电球壳→壳外像点电荷，壳内电场为零。', hint: '球对称性→选同心球面为高斯面。壳内Q_{内}=0→E=0——这是高斯定理最优雅的推论之一', examYear: '2021大学物理（下）期末' },
        { question: '一平行板电容器板面积S=0.01m²，板间距d=2mm，求电容。若两极间电压U=100V，存储多少电能？', solution: 'C=ε₀S/d=8.85×10⁻¹²×0.01/(2×10⁻³)=4.425×10⁻¹¹F=44.25pF。储能W=½CU²=½×4.425×10⁻¹¹×(100)²=2.2125×10⁻⁷J。若在两板间插入εᵣ=5的电介质→C\'=5×44.25=221.25pF→储能增大5倍→W\'=1.106×10⁻⁶J——介质使电容和储能都放大。', hint: 'C=ε₀S/d——面积越大、间距越小→电容越大。介质εᵣ使电容倍增', examYear: '2023大学物理（下）期末' }
    ],
    selfTestQuestions: [
        { question: '库仑定律中力与距离的几次方成反比？', answer: '二次方（F∝1/r²）——与万有引力定律形式完全一致', solutionLink: '这是平方反比律——所有长程力（引力、电磁力）的共性' },
        { question: '高斯定理的适用条件是什么？', answer: '适用于任何静电场（由库仑定律导出，但可推广到运动电荷产生的电场）', solutionLink: '高斯定理是麦克斯韦方程组四条方程之一，普适性极强' },
        { question: '电场线与等势面之间是什么关系？', answer: '处处垂直——电场方向沿电势降低最快方向', solutionLink: '反证：若有沿等势面的分量→沿该方向移动电荷会做功→与等势面定义矛盾' },
        { question: '电容器串联和并联哪种使总电容增大？', answer: '并联（C=C₁+C₂+...）使总电容增大；串联（1/C=1/C₁+1/C₂）使总电容减小', solutionLink: '并联=面积增大→电容增大；串联=间距增大→电容减小' }
    ],
    knowledgeChain: [
        { step: 1, name: '静电场理论', desc: '库仑定律→电场强度→高斯定理→电势→电容→静电场的完整数学描述体系' },
        { step: 2, name: '电子器件', desc: '电容→电容式传感器→触摸屏技术→MEMS微电容传感器→智能手机/可穿戴设备' },
        { step: 3, name: '高压工程', desc: '电场分布→放电原理→避雷针→高压输电线路设计→特高压电网绝缘设计' },
        { step: 4, name: '硬件/电气工程师', desc: '从库仑定律到触屏传感、静电防护、高压绝缘——静电场是一切电子硬件的基础物理' }
    ]
},

// ===== 第二章：磁场 =====
phys2_magnetic: { title: '磁场', icon: '🧲', course: '大学物理（下）', courseId: 'phys2',
    desc: '磁场是运动电荷激发的另一种场。从天然磁石到电磁铁，从毕奥-萨伐尔定律（电流元产生磁场）到安培环路定理（磁场与电流的对称关系），再到洛伦兹力揭示磁场对运动电荷的作用——这一章构建了从"电产生磁"到"磁作用于电"的完整逻辑闭环。',
    summaryCard: '磁现象本质：一切磁现象都源于运动的电荷。磁感应强度B定义：运动电荷在磁场中受力F=qv×B——方向由右手定则确定。毕奥-萨伐尔定律dB=μ₀/(4π)·Idl×r₀/r²——电流元Idl在r处产生的元磁场。安培环路定理∮B·dl=μ₀I_{内}——磁场的环路积分=穿过环路的电流×μ₀。洛伦兹力F=q(E+v×B)——带电粒子在电磁场中受电场力+磁场力。带电粒子在匀强磁场中做匀速圆周运动：R=mv/(qB)，T=2πm/(qB)（与v无关）。',
    whyLearn: '一句话本质：磁场是电与力之间的"翻译官"——电流产生磁场，磁场又对电流/运动电荷施力，实现了电能→磁能→机械能的转换链。\n场景例子：电动机——线圈通电→在磁场中受力旋转→电能变机械能（洛伦兹力驱动）；电磁铁——线圈缠绕铁芯通电→产生强磁场→起重机吸废铁；磁共振成像MRI——利用原子核在强磁场中的共振→生成人体内部影像；粒子加速器——利用磁场约束带电粒子做圆周运动→高能物理实验。',
    keyPoints: [
        { id: 'phys2_kp_bfield', title: '磁感应强度与磁通量', desc: '磁感应强度B：定义运动电荷在磁场中受力的能力——F=qv×B，B的单位特斯拉(T)。B的方向=小磁针N极指向。磁通量Φₘ=∮B·dS（Wb韦伯）。磁场是无源场：∮B·dS=0——磁感线永远是闭合曲线（没有独立磁荷/磁单极子），从一个N极穿出必从一个S极穿入。磁通量的变化是电磁感应的根源。' },
        { id: 'phys2_kp_biot_savart', title: '毕奥-萨伐尔定律', desc: 'dB=μ₀/(4π)·Idl×r₀/r²。μ₀=4π×10⁻⁷T·m/A（真空磁导率）。右手螺旋法则：右手四指沿Idl→r₀方向弯曲→拇指指向dB方向。典型应用：①无限长直导线→B=μ₀I/(2πr)。②圆电流轴心→B=μ₀IR²/[2(R²+x²)^(3/2)]，圆心处B=μ₀I/(2R)。③有限长直导线→B=μ₀I(cosθ₁-cosθ₂)/(4πa)。' },
        { id: 'phys2_kp_ampere', title: '安培环路定理', desc: '∮B·dl=μ₀∑I_{内}（与高斯定理对称：磁场的环路积分=穿过环路的电流×μ₀）。适用条件：稳恒电流产生的磁场。正负号：电流方向与环路绕行方向满足右手定则→I取正。对称性选择：无限长直导线→圆形环路；螺线管→矩形环路。典型结果：长直螺线管内部B=μ₀nI（n为单位长度匝数）——管内磁场是匀强场。环形螺线管B=μ₀NI/(2πr)。' },
        { id: 'phys2_kp_lorentz', title: '洛伦兹力', desc: 'F=q(E+v×B)——带电粒子在电磁场中受的总力=电场力+qV×B。磁场力的特点：①始终垂直于v→不做功（只改变方向不改变速率）。②F=qvBsinθ（θ是v与B的夹角，v∥B时F=0）。右手法则：正电荷→右手四指沿v方向→弯向B→拇指指F方向。霍尔效应：导体中电子在垂直磁场中偏转→产生横向电势差→U_H=(1/(nq))·IB/d——可测载流子浓度和类型。' },
        { id: 'phys2_kp_particle_motion', title: '带电粒子在磁场中的运动', desc: 'v⊥B→匀速圆周运动：向心力=洛伦兹力→qvB=mv²/R→R=mv/(qB)，周期T=2πm/(qB)。关键结论：T与v无关（只与m、q、B有关）。v不⊥B→螺旋运动：v分解为v_∥（平行B→匀速直线）和v_⊥（垂直B→匀速圆周）——合成为等距螺旋线。螺距d=v_∥·T=v_∥·2πm/(qB)。应用：磁聚焦、回旋加速器、质谱仪。' }
    ],
    formula: { latex: 'dB = \\frac{\\mu_0}{4\\pi}\\frac{Id\\vec{l} \\times \\vec{r}_0}{r^2} \\\\ B = \\frac{\\mu_0 I}{2\\pi r} \\text{（无限长直导线）} \\\\ \\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 I_{\\text{内}} \\\\ \\vec{F} = q\\vec{v} \\times \\vec{B} \\\\ R = \\frac{mv}{qB}, \\quad T = \\frac{2\\pi m}{qB}' },
    formulaExplanation: '无限长直导线的B=μ₀I/(2πr)和安培环路定理∮B·dl=μ₀I构成了磁学计算的一对双子星——前者从毕奥-萨伐尔定律积出（任意形状导线），后者通过对称性快速求解。洛伦兹力qV×B是磁场对电荷作用的全部奥秘——叉积决定了力始终垂直于速度，不做功但改变方向。圆周运动公式R=mv/(qB)揭示了速度越大半径越大的直观规律。',
    interviewQuestions: [
        { q: '磁感线为什么永远是闭合曲线？这和电场线有什么区别？', answer: '磁感线永远是闭合曲线（或从无穷远来到无穷远去）的根本原因是磁场的高斯定理∮B·dS=0——任何闭合曲面的磁通量总为零。这意味着不存在独立的磁荷（磁单极子）：每个N极必有一个S极配对。将磁铁切成两半→得到两个小磁铁（各有N和S极），永远得不到孤立的N极或S极。电场线截然不同：电场高斯定理∮E·dS=Q/ε₀——电场线起自正电荷、止于负电荷，正电荷是电力线的"源"、负电荷是「汇"。', examYears: [2020, 2022, 2024] },
        { q: '洛伦兹力F=qv×B为什么不做功？带电粒子在磁场中动能不变，那它做圆周运动的向心力从哪来？', answer: '洛伦兹力F=qv×B的方向始终垂直于v（叉积性质），而做功的条件是力在位移方向有分量：W=∫F·dr，但F⊥dr→F·dr=0→W=0——所以洛伦兹力不做功，不能改变粒子的动能。圆周运动的向心力"来源"就是洛伦兹力本身——它提供维持圆周运动所需的向心力qvB=mv²/R，但它不增加粒子的速度，只是不断改变速度的方向。磁场就像一个"方向控制器"——引导粒子拐弯但不管加速。电场力F=qE可以沿位移方向做功——电场才是加速的来源。', examYears: [2021, 2023] }
    ],
    relations: ['phys2_electrostatic', 'phys2_induction', 'phys2_emwave'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '一根无限长直导线中通过电流I=5A，求距导线3cm处的磁感应强度大小。', solution: 'B=μ₀I/(2πr)=4π×10⁻⁷×5/(2π×0.03)=2×10⁻⁷×5/0.03=10×10⁻⁷/0.03=3.33×10⁻⁵T。方向：用右手定则——右手握导线，拇指指向电流方向→四指弯曲方向即磁感线方向。', hint: '直接用无限长直导线公式——注意μ₀=4π×10⁻⁷，2π和分子分母化简', examYear: '2021大学物理（下）期末' },
        { question: '一质子（m=1.67×10⁻²⁷kg，q=1.6×10⁻¹⁹C）以v=5×10⁶m/s垂直射入B=0.5T的匀强磁场，求轨道半径和回旋周期。', solution: 'R=mv/(qB)=1.67×10⁻²⁷×5×10⁶/(1.6×10⁻¹⁹×0.5)=8.35×10⁻²¹/(8×10⁻²⁰)≈0.104m=10.4cm。周期T=2πm/(qB)=2π×1.67×10⁻²⁷/(1.6×10⁻¹⁹×0.5)≈1.31×10⁻⁷s。注意T与v无关——无论质子多快，转一圈都是约0.13μs。', hint: 'R∝v（速度快→转大圈），T∝m/q（与速度无关——回旋加速器核心原理）', examYear: '2022大学物理（下）期末' },
        { question: '两根平行无限长直导线相距d=0.5m，分别通过同向电流I₁=4A和I₂=6A。求导线间单位长度上的作用力大小和方向。', solution: 'I₂在I₁处产生的B=μ₀I₂/(2πd)。I₁单位长度受力F\'=I₁B=μ₀I₁I₂/(2πd)=4π×10⁻⁷×4×6/(2π×0.5)=9.6×10⁻⁶N/m。方向：同向电流→相互吸引。若电流反向→相互排斥。', hint: '平行载流导线间有磁相互作用——同向互吸、反向互斥。这就是电流单位"安培"的定义来源', examYear: '2023大学物理（下）期末' }
    ],
    selfTestQuestions: [
        { question: '毕奥-萨伐尔定律中dB与电流元Idl的方向是什么关系？', answer: 'dB=μ₀/(4π)·Idl×r₀/r²→dB⊥Idl且dB⊥r₀——dB垂直于Idl和r₀构成的平面', solutionLink: '叉积决定了三向量两两垂直的关系' },
        { question: '安培环路定理中电流的正负号如何确定？', answer: '电流方向与环路绕行方向满足右手定则→I取正，反之取负', solutionLink: '绕行方向反了→所有I变号→B的方向结果也跟着变' },
        { question: '带电粒子在匀强磁场中做圆周运动的周期与什么有关？与速度有关吗？', answer: 'T=2πm/(qB)——只与粒子的质荷比m/q和磁感应强度B有关，与速度大小无关', solutionLink: 'v增大→R也增大→T=2πR/v中的R/v=m/(qB)不变' },
        { question: '洛伦兹力为什么不做功？', answer: 'F=qv×B始终垂直于v→F·dr=0→W=0——力没有位移方向的分量', solutionLink: '这就是磁场不能改变粒子动能的原因' }
    ],
    knowledgeChain: [
        { step: 1, name: '磁场产生', desc: '毕奥-萨伐尔定律→安培环路定理→电流产生磁场的定性和定量规律→磁场计算的完整工具箱' },
        { step: 2, name: '磁力应用', desc: '洛伦兹力→电动机原理→电磁驱动→电动车电机→工业伺服电机驱动' },
        { step: 3, name: '磁技术', desc: '带电粒子在磁场中的运动→质谱仪→磁共振成像(MRI)→粒子加速器→同步辐射光源' },
        { step: 4, name: '电机/电气/医疗设备工程师', desc: '从电磁铁到核磁共振——磁场理论是电机设计、医疗成像和高能物理的共同基础' }
    ]
},

// ===== 第三章：电磁感应 =====
phys2_induction: { title: '电磁感应', icon: '💫', course: '大学物理（下）', courseId: 'phys2',
    desc: '电磁感应是电磁学中承前启后的关键章节——揭示了"磁生电"的逆向过程。从法拉第用一个简单的线圈实验发现变化的磁场能产生电流，到麦克斯韦用数学将其总结为法拉第电磁感应定律——这一发现直接催生了发电机、变压器和整个电力工业。',
    summaryCard: '法拉第电磁感应定律：ε=-dΦₘ/dt——感应电动势=磁通量变化率的负值（负号=楞次定律）。磁通量Φₘ=∮B·dS。动生电动势：导体在磁场中运动→ε=∫(v×B)·dl=Blv（导体切割磁感线）。感生电动势：变化的磁场产生涡旋电场→ε=-∮E_{涡}·dl。自感L=Φ/I——线圈自身电流变化引起的感应现象，ε_L=-L·dI/dt。互感M=Φ₂₁/I₁——两线圈之间的磁耦合，ε₂=-M·dI₁/dt。自感储能W=½LI²。磁场能量密度w=½B²/μ₀。',
    whyLearn: '一句话本质：电磁感应是「磁生电"的枢纽法则——没有它，就没有发电机、变压器和无线充电——整个人类电力文明将不复存在。\n场景例子：发电机——线圈在磁场中旋转→磁通量周期性变化→产生交变感应电动势→发电；变压器——原线圈通入交流电→铁芯中磁通变化→副线圈感应出电压→升降压；无线充电——发射线圈产生交变磁场→手机内接收线圈感应出电流→充电；金属探测器——发射线圈产生交变磁场→金属中感应出涡流→检测到金属。',
    keyPoints: [
        { id: 'phys2_kp_faraday', title: '法拉第电磁感应定律', desc: 'ε=-dΦₘ/dt——感应电动势大小=穿过回路的磁通量变化率。负号=楞次定律：感应电流的方向总是使其产生的磁通量阻碍引起感应的原磁通量变化。磁通量Φₘ=∫B·dS=BScosθ。三种改变磁通量的方式：①改变B的大小（磁铁靠近/远离线圈）②改变回路的面积S（滑动导线）③改变B与S的夹角θ（线圈在磁场中旋转）。交流发电机原理：线圈在匀强磁场中匀速转动→Φₘ=BScosωt→ε=ωBSsinωt=ε₀sinωt——正弦交变电动势。' },
        { id: 'phys2_kp_motional', title: '动生电动势与感生电动势', desc: '动生电动势：导体在磁场中运动→导体中的自由电子受洛伦兹力qv×B→沿导体方向分力推动电子→产生电动势。直导线：ε=∫(v×B)·dl=Blv（v⊥B⊥l时）。闭合回路的一部分运动：滑轨问题→ε=Blv。感生电动势：磁场随时间变化（B=B(t)）→在周围空间中激发涡旋电场E_{涡}→ε=∮E_{涡}·dl=-dΦₘ/dt。涡旋电场vs静电场：①E_{涡}的电力线是闭合曲线（非保守场→∮E_{涡}·dl≠0）。②静电场是保守场（∮E·dl=0）。核心区别：涡旋电场对电荷做功沿闭合路径不为零。' },
        { id: 'phys2_kp_self_mutual', title: '自感与互感', desc: '自感现象：线圈自身电流变化→自身磁链变化→自身的感应电动势。自感系数L=Ψ/I——磁链Ψ=NΦ与电流I之比（单位H亨利）。自感电动势ε_L=-L·dI/dt（电流增大→ε_L与I反向阻碍；电流减小→ε_L与I同向阻碍）。L由线圈几何形状决定：长直螺线管L=μ₀n²V（V=体积S·l）。互感现象：线圈1的电流变化→在线圈2中产生感应电动势。互感系数M=Ψ₂₁/I₁=Ψ₁₂/I₂（M₁₂=M₂₁）。变压器原理——原副线圈通过互感传递能量。耦合系数k=M/√(L₁L₂)——完全耦合k=1。' },
        { id: 'phys2_kp_eddy', title: '涡流与趋肤效应', desc: '涡流：变化的磁场在块状导体内部感应出的环状电流（像漩涡一样）。涡流产生焦耳热→高频感应加热（金属热处理、电磁炉加热锅底）。涡流的弊端：变压器铁芯中的涡流→能量损耗→发热。解决方案→用相互绝缘的薄硅钢片叠压成铁芯（切断裂缝方向→阻断涡流路径）。趋肤效应：高频交变电流在导体中→电流趋于分布在导体表面薄层。趋肤深度δ=√(2/ωμσ)→频率越高→电流越集中在表面。应用：高频淬火（表面快速加热硬化）、同轴电缆设计。' }
    ],
    formula: { latex: '\\varepsilon = -\\frac{d\\Phi_m}{dt} \\\\ \\varepsilon = Blv \\text{（直导线切割磁感线）} \\\\ \\varepsilon_L = -L\\frac{dI}{dt}, \\quad L = \\frac{\\mu_0 n^2 V}{} \\\\ \\varepsilon_2 = -M\\frac{dI_1}{dt} \\\\ W = \\frac{1}{2}LI^2' },
    formulaExplanation: '法拉第定律ε=-dΦₘ/dt是电磁感应的总纲——所有感应电动势都可以从磁通量变化推导出来。负号（楞次定律）不是装饰——它确保了能量守恒：如果感应电流"帮助"原磁通变化→无限正反馈放大→违反能量守恒。动生电动势公式ε=Blv是最实用的工程简化公式——发电机输出电压的本质。自感储能½LI²和磁场能量密度½B²/μ₀说明能量储存在线圈的磁场中。',
    interviewQuestions: [
        { q: '楞次定律中的"阻碍」是不是「阻止"？感应电流真的能完全抵消磁通量的变化吗？请从能量守恒角度解释。', answer: '"阻碍"绝不是「阻止"。楞次定律说的是感应电流的磁场方向阻碍原磁通的变化趋势——不是消除变化。如果感应电流真的完全阻止了磁通变化→dΦₘ/dt=0→ε=0→没有感应电流→又无法阻止→矛盾。实际上感应电流只能"减缓"变化。从能量守恒看：如果感应电流的磁场促进原磁通变化→磁通变化被放大→更大感应电动势→更大感应电流→更大磁场→无穷正反馈→能量从虚无中源源不断产生→违反能量守恒。楞次定律的负号就是能量守恒的数学体现。', examYears: [2020, 2022, 2024] },
        { q: '动生电动势和感生电动势的微观机制有何本质区别？它们都满足法拉第电磁感应定律吗？', answer: '微观机制完全不同：动生电动势的微观机制是洛伦兹力F=qv×B——导体中自由电子随导体运动→在磁场中受洛伦兹力→沿导体方向的分力推动电子→产生电动势。感生电动势的微观机制是涡旋电场E_涡→变化的磁场在其周围激发涡旋电场→该电场对静止的自由电子施力F=qE_涡→产生电动势。虽然机制不同，但两者都统一在法拉第电磁感应定律ε=-dΦₘ/dt之下——动生时B不变S变→dΦₘ=BdS→ε=Blv；感生时S不变B变→dΦₘ=S·dB→ε=-S·dB/dt——殊途同归。', examYears: [2021, 2023] }
    ],
    relations: ['phys2_magnetic', 'phys2_emwave'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '一矩形线圈N=100匝，面积S=0.02m²，在B=0.5T的匀强磁场中以ω=100π rad/s匀速转动。写出感应电动势的表达式并求峰值。', solution: '设t=0时线圈面法线与B同向→Φₘ=NBScosωt→ε=-dΦₘ/dt=NBSωsinωt。ε_max=NBSω=100×0.5×0.02×100π=314V。ε(t)=314sin(100πt)V——频率f=ω/2π=50Hz（市电频率）。有效值ε_rms=ε_max/√2≈220V——这就是我们家里墙上插座的220V交流电的来源。', hint: '发电机原理=线圈在磁场中旋转→磁通量正弦变化→正弦交变电动势', examYear: '2021大学物理（下）期末' },
        { question: '一根长l=0.5m的金属棒以v=4m/s的速度在B=0.8T的匀强磁场中垂直于B运动。棒两端保持与水平导轨接触，导轨电阻不计，负载电阻R=2Ω。求棒中的感应电动势和通过R的电流。', solution: '动生电动势ε=Blv=0.8×0.5×4=1.6V。电流I=ε/R=1.6/2=0.8A。金属棒匀速运动→需外力F_ext=F_{安}=BIL=0.8×0.8×0.5=0.32N克服安培力——外力做功功率P=F·v=0.32×4=1.28W，电阻消耗功率P=I²R=0.64×2=1.28W——能量守恒。', hint: '动生电动势ε=Blv方向由v×B确定——外力做功变电能→克服安培力消耗机械能', examYear: '2022大学物理（下）期末' },
        { question: '一长直螺线管长l=0.3m，截面积S=5×10⁻⁴m²，总匝数N=300，求自感L。若电流以dI/dt=50A/s变化，求自感电动势。', solution: 'n=N/l=300/0.3=1000匝/m。L=μ₀n²V=4π×10⁻⁷×(1000)²×(5×10⁻⁴×0.3)=4π×10⁻⁷×10⁶×1.5×10⁻⁴=4π×1.5×10⁻⁵≈1.885×10⁻⁴H≈0.19mH。自感电动势ε_L=-L·dI/dt=-1.885×10⁻⁴×50≈-9.4×10⁻³V=-9.4mV（方向阻碍电流变化）。', hint: '螺线管自感L=μ₀n²V——匝数密度n²是主要决定因素', examYear: '2023大学物理（下）期末' }
    ],
    selfTestQuestions: [
        { question: '法拉第电磁感应定律中负号代表什么？', answer: '楞次定律——感应电流/电动势的方向总是阻碍引起感应的磁通量变化', solutionLink: '负号是能量守恒的数学表达' },
        { question: '动生电动势的微观机制是什么？', answer: '导体中自由电子随导体运动→在磁场中受洛伦兹力F=qv×B→沿导体方向分力产生电动势', solutionLink: '动=运动（洛伦兹力），感=感应（涡旋电场）' },
        { question: '变压器利用了电磁感应的哪种形式？', answer: '互感——原线圈电流变化→铁芯中磁通变化→副线圈感应出电动势', solutionLink: '变压器能升降压但不能改变频率——直流不能变压' },
        { question: '为什么变压器铁芯要用硅钢片叠成而非整块铁？', answer: '减小涡流损耗——硅钢片间绝缘切断了涡流路径，涡流只能在薄片内形成（电阻大、截面小→涡流小）', solutionLink: '硅钢片=高电阻率+薄片叠压+绝缘间隔=有效抑制涡流' }
    ],
    knowledgeChain: [
        { step: 1, name: '电磁感应定律', desc: '法拉第定律ε=-dΦₘ/dt→动生与感生电动势→自感与互感→变压与能量传递的完整电磁学规律' },
        { step: 2, name: '电力系统', desc: '发电机（机械能→电能）→变压器（电压升降）→远距离输电→配电网→千家万户用电' },
        { step: 3, name: '新能源与感应技术', desc: '电磁感应→风力/水力发电→新能源汽车电机→无线充电→电磁炉→新能源革命的技术基础' },
        { step: 4, name: '电气/能源工程师', desc: '从法拉第线圈到三峡电站——电磁感应是全部电力工业的理论基石' }
    ]
},

// ===== 第四章：电磁场与电磁波 =====
phys2_emwave: { title: '电磁场与电磁波', icon: '📡', course: '大学物理（下）', courseId: 'phys2',
    desc: '麦克斯韦方程组是19世纪物理学的最高成就——它用四条简洁的方程统一了电、磁、光三种看似无关的现象。从位移电流天才般的修正到预言电磁波的存在（并以光速传播），这一章是人类理性征服自然的巅峰之作，也是现代通信技术的理论源头。',
    summaryCard: '麦克斯韦方程组四大方程：①∮E·dS=Q/ε₀（高斯电场定律——电荷产生电场）。②∮B·dS=0（高斯磁场定律——无磁单极子）。③∮E·dl=-dΦₘ/dt（法拉第定律——变化的磁场产生电场）。④∮B·dl=μ₀(I+ε₀·dΦₑ/dt)（安培-麦克斯韦定律——电流和变化的电场产生磁场）。位移电流I_d=ε₀·dΦₑ/dt——麦克斯韦最天才的修正。电磁波=变化的电场↔变化的磁场互相激发、向外传播。电磁波速度c=1/√(ε₀μ₀)=3×10⁸m/s（恰好等于光速→光就是电磁波）。E⊥B⊥传播方向（横波）。能流密度S=E×B/μ₀（坡印廷矢量）。',
    whyLearn: '一句话本质：麦克斯韦方程组是电磁学的"终极理论"——四条方程描述一切电磁现象，并预言了无线电、光、X射线都是同一种波。\n场景例子：手机通信——射频电磁波（GHz频段）在空气中传播→天线接收→信号解调→通话上网；WiFi路由器——2.4/5GHz电磁波穿墙传网；微波炉——2.45GHz电磁波使水分子高速振动→食物加热；太阳发出的可见光=频率约5×10¹⁴Hz的电磁波——你看到的一切都是电磁波。',
    keyPoints: [
        { id: 'phys2_kp_maxwell', title: '麦克斯韦方程组', desc: '积分形式四大方程：①∮E·dS=Q/ε₀（电场的源是电荷）。②∮B·dS=0（磁场的源不存在——无磁单极子）。③∮E·dl=-dΦₘ/dt（变化的磁通产生环状电场）。④∮B·dl=μ₀(I+ε₀dΦₑ/dt)（电流和变化的电场产生环状磁场）。微分形式：∇·E=ρ/ε₀；∇·B=0；∇×E=-∂B/∂t；∇×B=μ₀J+μ₀ε₀∂E/∂t。麦克斯韦最关键的贡献：在安培环路定理中加入了位移电流项ε₀dΦₑ/dt——使方程组在数学上对称自洽，并预言了电磁波的存在。' },
        { id: 'phys2_kp_em_wave_gen', title: '电磁波的产生与传播', desc: '电磁波的产生：振荡电荷→振荡电场→变化电场激发变化磁场→变化磁场再激发变化电场→E↔B交替激发、向外传播。波源：加速运动的电荷（LC振荡电路、天线中振荡电流）都可以辐射电磁波。电磁波的传播不需要介质（不像机械波需要固体/液体/气体）——电磁波可以在真空中传播（太阳光穿过太空到达地球就是证明）。平面电磁波：E=E₀cos(kx-ωt)、B=B₀cos(kx-ωt)。传播速度c=ω/k=1/√(ε₀μ₀)≈3×10⁸m/s。横向性：E⊥B⊥传播方向。' },
        { id: 'phys2_kp_em_energy', title: '电磁波的能量与动量', desc: '电磁波携带能量：电场能量密度uₑ=½ε₀E²，磁场能量密度u_ₘ=½B²/μ₀——总能量密度u=½ε₀E²+½B²/μ₀。对于平面波，E=cB且uₑ=u_ₘ（电场能量=磁场能量）。坡印廷矢量S=E×B/μ₀——电磁能流密度（单位时间通过单位面积的能量，方向=能量传播方向）。平均能流密度（波的强度）I=|S_avg|=½ε₀cE₀²——与电场振幅的平方成正比。电磁波有动量p=U/c——即电磁波对物体有辐射压力——太阳光压在航天器太阳帆上有实际应用。' },
        { id: 'phys2_kp_em_spectrum', title: '电磁波谱', desc: '所有电磁波本质上相同——仅频率/波长不同。按频率从低到高：无线电波（AM/FM广播、电视）→微波（雷达、微波炉、WiFi 2.4/5GHz）→红外线（热成像、遥控器）→可见光（人眼可视380-780nm，红橙黄绿青蓝紫）→紫外线（杀菌、荧光检测）→X射线（医学透视、安检）→γ射线（核医学、放疗）。c=λν（波长×频率=光速，恒定）。电磁波谱连续性：没有"跳跃"——同一波段内性质连续变化。关键应用：不同频率的电磁波穿透能力不同——长波绕射能力强，短波穿透力强。' }
    ],
    formula: { latex: '\\oint \\vec{B} \\cdot d\\vec{l} = \\mu_0 \\left( I + \\varepsilon_0 \\frac{d\\Phi_e}{dt} \\right) \\\\ c = \\frac{1}{\\sqrt{\\varepsilon_0 \\mu_0}} = 3 \\times 10^8 \\,\\text{m/s} \\\\ \\vec{S} = \\frac{\\vec{E} \\times \\vec{B}}{\\mu_0} \\\\ I = \\frac{1}{2}\\varepsilon_0 c E_0^2' },
    formulaExplanation: '安培-麦克斯韦定律是麦克斯韦最伟大的修正——位移电流I_d=ε₀dΦₑ/dt的存在使变化的电场也能产生磁场（此前只知道电流产生磁场）。加上这一项→方程组对称完整→预言电磁波→计算波速c=1/√(ε₀μ₀)=3×10⁸m/s——恰好等于已知的光速→惊人结论：光是电磁波。坡印廷矢量S=E×B/μ₀定量描述了电磁能量的流动——方向和大小都有明确物理意义。',
    interviewQuestions: [
        { q: '位移电流并没有电荷在真空中流动——它为什么叫"电流"？它在麦克斯韦方程组中的关键作用是什么？', answer: '位移电流不是真实的电荷流动——它是麦克斯韦为了解释电容器充放电过程中的磁场而提出的概念。在电容器极板间（真空或介质），没有传导电流I通过，但电容器正在充电→极板间电场E在变化→变化的电场等价于一个等效电流I_d=ε₀dΦₑ/dt。安培环路定理原本是∮B·dl=μ₀I——但如果在电容器极板间画一个环路→I=0→磁场应该为零？但实验明显检测到极板间有磁场。麦克斯韦加上位移电流项→∮B·dl=μ₀(I+I_d)→环路在极板间时I=0但I_d≠0→磁场得以产生→理论预言和实验吻合。位移电流完成了"变化的电场产生磁场"这一缺失拼图——与"变化的磁场产生电场"对称→方程组完美自洽→电磁波理论水到渠成。', examYears: [2020, 2022, 2024] },
        { q: '麦克斯韦如何从方程组推导出电磁波的波速恰好等于光速？这个结果的科学意义是什么？', answer: '推导方法：在真空中（ρ=0,J=0），对法拉第定律∇×E=-∂B/∂t两边再取旋度→∇×(∇×E)=-∂(∇×B)/∂t→用矢量恒等式∇×(∇×E)=∇(∇·E)-∇²E→真空中∇·E=0→得到-∇²E=-μ₀ε₀∂²E/∂t²→∇²E=μ₀ε₀∂²E/∂t²——这正是波动方程。波速c=1/√(μ₀ε₀)，代入μ₀=4π×10⁻⁷和ε₀=8.85×10⁻¹²→c=3.0×10⁸m/s——与实验测得光速惊人吻合。科学意义：①光是电磁波——光学和电磁学彻底统一，物理学史上最伟大的理论统一。②预言了可见光之外还存在其他频率的电磁波。③开启了整个电磁波时代——从无线电到微波到X射线。', examYears: [2021, 2023] }
    ],
    relations: ['phys2_electrostatic', 'phys2_magnetic', 'phys2_induction', 'phys2_optics'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '一平行板电容器圆形极板半径R=0.05m，正在以dE/dt=1×10¹² V/(m·s)的速率充电。求极板间距离轴线r=0.03m处的磁感应强度B。', solution: '位移电流密度j_d=ε₀dE/dt=8.85×10⁻¹²×10¹²=8.85A/m²。穿过r处的位移电流I_d(r)=j_d·πr²=8.85×π×(0.03)²≈2.5×10⁻²A。由安培-麦克斯韦定律：∮B·dl=μ₀I_d(r)→B·2πr=μ₀I_d(r)→B=μ₀I_d(r)/(2πr)=4π×10⁻⁷×2.5×10⁻²/(2π×0.03)≈3.33×10⁻⁷T。', hint: '电容器充电时两极板间有磁场——这是位移电流存在的直接证据', examYear: '2021大学物理（下）期末' },
        { question: '真空中一平面电磁波，电场振幅E₀=100V/m，求磁感应强度振幅B₀和波的强度I。', solution: '平面波E=cB→B₀=E₀/c=100/(3×10⁸)≈3.33×10⁻⁷T。波的强度I=|S_avg|=½ε₀cE₀²=½×8.85×10⁻¹²×3×10⁸×10⁴=13.275W/m²。对比太阳常数（地球大气层外≈1361W/m²对应E₀≈1010V/m）。', hint: '强度I∝E₀²——电场振幅翻倍，能量流增至4倍', examYear: '2022大学物理（下）期末' }
    ],
    selfTestQuestions: [
        { question: '麦克斯韦方程组有几条方程？分别描述什么物理规律？', answer: '四条：①电场高斯→电荷产生电场。②磁场高斯→无磁单极子。③法拉第→变化B生E。④安培-麦克斯韦→电流和变化E生B', solutionLink: '记住口诀：电场有源、磁场无源、变化B生E、电流和变化E生B' },
        { question: '位移电流是什么？麦克斯韦为什么要引入它？', answer: '变化的电场等价于一个"电流"——没有它，电容器充放电时极板间磁场无法解释', solutionLink: '全电流=传导电流+位移电流，保证安培环路定理在任何情况下都成立' },
        { question: '电磁波在真空中传播速度由哪两个常数决定？', answer: 'c=1/√(ε₀μ₀)——由真空介电常数ε₀和真空磁导率μ₀决定', solutionLink: 'ε₀来自库仑定律、μ₀来自安培定律——两个独立常数组合恰好等于光速' },
        { question: '电磁波谱中频率最高的是什么波？', answer: 'γ射线（频率>10¹⁹Hz）——来自原子核反应、宇宙射线', solutionLink: '电磁波谱：无线电→微波→红外→可见光→紫外→X射线→γ射线' }
    ],
    knowledgeChain: [
        { step: 1, name: '麦克斯韦理论', desc: '四个方程→位移电流修正→预言电磁波c=1/√(ε₀μ₀)→光=电磁波→物理学最伟大的理论统一' },
        { step: 2, name: '无线通信', desc: '电磁波传播→天线发射与接收→无线电/电视/手机→WiFi/蓝牙→卫星通信/5G' },
        { step: 3, name: '光电技术', desc: '电磁波谱→红外成像→激光通信→微波雷达→射电天文→整个电磁频谱的工程应用' },
        { step: 4, name: '通信/射频/天线工程师', desc: '从麦克斯韦方程到5G基站——电磁波理论是所有无线技术的必修课' }
    ]
},

// ===== 第五章：波动光学 =====
phys2_optics: { title: '波动光学', icon: '🌈', course: '大学物理（下）', courseId: 'phys2',
    desc: '波动光学揭示了光的波动本性——干涉条纹是两列相干光叠加的明暗图样，衍射图案是光绕过障碍物后偏离直线传播的分布，偏振则是光作为横波的独有特征。从杨氏双缝实验"光是一种波"到今天的激光干涉仪和芯片光刻——这一章是通往光学工程的桥梁。',
    summaryCard: '光的干涉条件：频率相同、振动方向相同、相位差恒定（相干条件）。杨氏双缝Δx=±kλ·D/d（明纹），Δx=±(2k+1)λ·D/(2d)（暗纹）。光程差δ=nr。薄膜干涉：δ=2nf·d·cosθ+λ/2（半波损失修正）→增透膜/增反膜。单缝衍射：暗纹asinθ=kλ——中央明纹最宽最亮。光栅方程：dsinθ=kλ（d=光栅常数，k=级次）。瑞利判据θ_min=1.22λ/D。马吕斯定律：I=I₀cos²θ→偏振片能量选择。布儒斯特角：tan i_B=n₂/n₁→反射光为完全偏振光。透镜成像：1/f=1/u+1/v。',
    whyLearn: '一句话本质：波动光学揭示了光作为电磁横波的三大标志——干涉（叠加的明暗）、衍射（绕过障碍物的展宽）、偏振（振动方向的偏选择性）——是精密光学测量和光电子技术的物理基础。\n场景例子：芯片光刻——极紫外光(EUV)通过光栅→衍射形成精细图案→芯片上蚀刻纳米级电路；手机屏幕——偏振片控制出射光方向→LCD/OLED显示；3D电影——左右眼偏振方向不同→偏振眼镜分离画面→立体视觉；光纤通信——光在光纤中全反射→干涉滤波→DWDM密集波分复用→单纤传数百路信号。',
    keyPoints: [
        { id: 'phys2_kp_interference', title: '光的干涉（杨氏双缝、薄膜干涉）', desc: '杨氏双缝干涉：两束相干光（来自同一光源→双缝→分成两束→相遇）。明纹（加强）d·sinθ=kλ→Δx=kλ·D/d——等间距排列。暗纹（减弱）d·sinθ=(2k+1)λ/2→Δx=(2k+1)λD/(2d)。条纹间距Δx=λD/d。薄膜干涉：上下表面反射光相遇→光程差δ=2nf·d·cosθ+半波损失λ/2。等倾干涉→条纹=同心圆环。等厚干涉→牛顿环/劈形干涉——检测光学表面平整度。增透膜δ=2nf·d=λ/2→反射光干涉相消→透射增强（镜头镀膜的原理）。' },
        { id: 'phys2_kp_diffraction', title: '光的衍射（单缝衍射、光栅衍射）', desc: '惠更斯-菲涅耳原理：波前上每一点都是子波源→子波干涉叠加决定衍射图样。单缝衍射（缝宽a）：暗纹asinθ=kλ（k=±1,±2,...），中央明纹宽度Δθ=2λ/a——缝越窄衍射越明显。光栅衍射：大量等间距平行狭缝（d=光栅常数）→多缝干涉+单缝衍射共同调制。光栅方程dsinθ=kλ——k越大条纹越远离中央。光栅分辨本领R=λ/Δλ=kN——缝数N越多分辨率越高。缺级现象：光栅d的k级干涉与单缝a的暗纹重合→该级消失。' },
        { id: 'phys2_kp_polarization', title: '光的偏振（马吕斯定律、布儒斯特定律）', desc: '偏振=光的横波特性的直接证据（纵波没有偏振）。自然光→通过偏振片→线偏振光（只保留一个方向的振动）。马吕斯定律I=I₀cos²θ（θ=入射线偏振光与偏振片透振方向夹角）。θ=0→全透过（I=I₀）。θ=90°→全遮挡（I=0，正交偏振片消光）。布儒斯特定律：当入射角i_B满足tan i_B=n₂/n₁→反射光为完全偏振光（振动方向垂直于入射面）。布儒斯特角i_B≈56°（玻璃n=1.5）。双折射现象：方解石晶体中出现o光+e光——两束偏振光传播速度不同。' },
        { id: 'phys2_kp_geo_optics', title: '几何光学基础（反射、折射、透镜成像）', desc: '几何光学是波动光学在λ→0极限下的近似（忽略衍射和干涉）。反射定律：入射角=反射角。折射定律（斯涅尔定律）：n₁sinθ₁=n₂sinθ₂。全反射条件θ₁>θ_c（临界角sinθ_c=n₂/n₁）——光纤通信的核心原理。薄透镜成像1/f=1/u+1/v（u物距、v像距、f焦距，凸透镜f>0、凹透镜f<0）。放大率m=-v/u（负号表示倒立）。像的虚实：实像→光线真实汇聚（可投射到屏幕）。虚像→光线反向延长线汇聚（只能人眼看到）。' }
    ],
    formula: { latex: '\\Delta x = k\\lambda \\frac{D}{d} \\text{（杨氏双缝明纹）} \\\\ a\\sin\\theta = k\\lambda \\text{（单缝衍射暗纹）} \\\\ d\\sin\\theta = k\\lambda \\text{（光栅方程）} \\\\ I = I_0\\cos^2\\theta \\text{（马吕斯定律）} \\\\ \\tan i_B = \\frac{n_2}{n_1} \\text{（布儒斯特定律）} \\\\ \\frac{1}{f} = \\frac{1}{u} + \\frac{1}{v}' },
    formulaExplanation: '杨氏双缝明纹公式Δx=kλD/d是干涉计算的核心——位置与波长λ成正比（红光偏外→紫光偏内→形成彩色条纹）。光栅方程dsinθ=kλ本质是多缝等光程差叠加加强条件。马吕斯定律I=I₀cos²θ清晰地描述了偏振片的能量选择特性——θ从0到90°光强从最大渐变到零。布儒斯特角的公式简洁地给出了产生完全偏振反射光的特殊角度。薄透镜成像公式1/f=1/u+1/v是所有光学成像系统的基础。',
    interviewQuestions: [
        { q: '杨氏双缝干涉中，为什么用单色光源时条纹是等间距的，用白光时中央是白色而两侧是彩色？', answer: '等间距原理：明纹位置Δx=kλD/d与k成正比→相邻明纹间距ΔΔx=λD/d——在D、d固定下间距与λ成正比。用单色光→所有条纹按同一λ→均匀等距。用白光（包含所有波长）→①k=0（中央零级）→所有λ的Δx=0——所有颜色重叠→白光→中央白色。②k=±1→Δx=λD/d，红光λ≈700nm比紫光λ≈400nm大→红光条纹偏外、紫光偏内→同一级次上不同颜色分离→形成彩色条纹。高级次处不同颜色严重重叠→混成均匀亮区。这就是白光干涉只有中央白色+两侧彩色的原因。', examYears: [2020, 2022, 2024] },
        { q: '单缝衍射中缝越窄为什么衍射越明显（中央明纹越宽）？这与"几何光学=λ→0极限」是什么关系？', answer: '中央明纹半角宽度Δθ=λ/a。a越小→Δθ越大→光展得越开→衍射越显著。反过来a远大于λ→Δθ→0→光几乎沿直线传播→衍射可忽略→这就是几何光学的适用条件（障碍物尺寸远大于波长）。①日常门宽≈1m，λ≈500nm→a/λ≈2×10⁶→∞→几何光学=日常直觉。②单缝a≈0.01mm=20λ→Δθ≈1/20rad≈3°→能看到衍射展宽。③a≈λ→衍射极显著。结论：几何光学是波动光学当λ/a→0的大尺寸极限——就像牛顿力学是相对论的低速近似。', examYears: [2021, 2023] }
    ],
    relations: ['phys2_emwave'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '杨氏双缝实验中，缝距d=0.2mm，缝到屏距离D=1.5m，用λ=500nm绿光照射。求相邻明纹间距和第3级明纹距中央的位置。', solution: '条纹间距Δx=λD/d=5×10⁻⁷×1.5/(2×10⁻⁴)=3.75×10⁻³m=3.75mm。第3级明纹位置Δx₃=3Δx=3×3.75=11.25mm。若改用红光λ=700nm→Δx\'=5.25mm→红光条纹比绿光更稀疏（展得更开）。', hint: 'Δx=λD/d→λ↑或D↑或d↓→条纹间距增大', examYear: '2021大学物理（下）期末' },
        { question: '一光栅每毫米有500条刻痕（d=2×10⁻⁶m），用λ=600nm的光垂直照射，求最多可以看到几级光谱？', solution: '光栅方程dsinθ=kλ→|k_max|=⌊d/λ⌋（sinθ不超过1）。k_max=d/λ=2×10⁻⁶/6×10⁻⁷≈3.33→最多可见±3级（共7条光谱线：k=0,±1,±2,±3）。k=1对应sinθ₁=λ/d=0.3→θ₁≈17.5°。k=3对应sinθ₃=0.9→θ₃≈64.2°。', hint: 'k_max=⌊d/λ⌋——光栅越密(d越小)可见级次越少，中央k=0始终存在', examYear: '2022大学物理（下）期末' },
        { question: '自然光依次通过两个偏振片P₁和P₂，P₁的透振方向竖直，P₂与竖直成60°。若入射光强为I₀，求从P₂出射的光强。', solution: '自然光→P₁：自然光中只有½能量沿竖直方向→I₁=½I₀（出射光为竖直偏振光）。P₁→P₂夹角θ=60°→马吕斯定律I₂=I₁cos²60°=½I₀×(½)²=I₀/8。若P₂⊥P₁（θ=90°）→cos90°=0→I₂=0→完全消光。', hint: '自然光过半→偏振片→I_out=I_in·cos²θ——连续通过N个偏振片需依次应用马吕斯定律', examYear: '2023大学物理（下）期末' }
    ],
    selfTestQuestions: [
        { question: '杨氏双缝实验中条纹间距由什么决定？', answer: 'Δx=λD/d——与波长λ和屏距D成正比，与缝距d成反比', solutionLink: '同色光→实验参数固定→条纹均匀等间距排列' },
        { question: '光栅方程dsinθ=kλ中d和k分别代表什么？', answer: 'd=光栅常数（相邻缝间距），k=衍射级次（整数）', solutionLink: 'd越小→光谱展得越开→光栅分辨率越高' },
        { question: '马吕斯定律I=I₀cos²θ描述了什么现象？', answer: '线偏振光通过偏振片后光强I=I₀cos²θ——θ=0全透过，θ=90°全遮断', solutionLink: 'θ=60°→I=I₀/4——这就是为什么两个偏振片转60°只剩四分之一光强' },
        { question: '光纤通信利用了几何光学的什么原理？', answer: '全反射——光在光纤芯-包层界面发生全反射，沿光纤轴向传播长距离不变', solutionLink: '临界角sinθ_c=n₂/n₁——芯折射率>包层折射率→光线在芯内全反射' }
    ],
    knowledgeChain: [
        { step: 1, name: '波动光学理论', desc: '干涉→衍射→偏振→几何光学→光的波动本性与传播规律的完整描述' },
        { step: 2, name: '精密光学测量', desc: '光的干涉→激光干涉仪→精密位移测量→纳米级定位→芯片光刻对准系统' },
        { step: 3, name: '光电子技术', desc: '偏振控制→LCD显示→光纤通信DWDM→激光雷达LIDAR→自动驾驶感知系统' },
        { step: 4, name: '光学/光电子/半导体工程师', desc: '从杨氏双缝到EUV光刻——干涉衍射是精密光学与芯片制造的核心物理' }
    ]
}

};

// ========== 网络安全技术 知识详情数据 ==========
var knowledgeDataNetsec = {

// ===== 第一章：网络安全基础 =====
netsec_overview: { title: '网络安全基础', icon: '🛡️', course: '网络安全技术', courseId: 'netsec',
    desc: '网络安全基础是信息安全体系的基石。从CIA三要素（机密性、完整性、可用性）出发，理解常见攻击手段的运作原理，建立纵深防御与零信任的双重视角，并了解网络安全法律法规的合规底线——这是每一位安全从业者的世界观框架。',
    summaryCard: 'CIA三要素=机密性Confidentiality(防泄露)+完整性Integrity(防篡改)+可用性Availability(防拒绝)。常见攻击：DDoS(流量淹没)、中间人(窃听篡改)、SQL注入(数据库偷数据)、XSS(跨站脚本盗Cookie)、CSRF(跨站请求伪造)。防御体系：纵深防御(五道防线层层设防)→零信任(永不信任·始终验证)。法律法规：《网络安全法》+《数据安全法》+《个人信息保护法》=合规三件套。',
    whyLearn: '一句话本质：网络安全基础=安全世界的"元素周期表"——不理解威胁是什么，防御就无从谈起。\n场景例子：某电商平台被DDoS攻击导致首页无法访问→损失千万/小时。某公司数据库被SQL注入拖走百万用户数据→面临合规罚款+品牌危机。某员工收到钓鱼邮件点了链接→内网被勒索软件加密→整整瘫痪一周。每一个安全事件背后都是基础概念中某个环节的失守。',
    keyPoints: [
        { id: 'netsec_cia', title: '网络安全的基本概念（机密性、完整性、可用性）', desc: 'CIA三要素：①机密性Confidentiality——只有授权主体才能访问信息。实现手段：加密(AES/RSA)、访问控制、隐写术。违反=数据泄露·商业间谍。②完整性Integrity——信息在传输和存储中不被非授权篡改。实现手段：哈希校验(SHA-256)、数字签名、消息认证码MAC。违反=数据被篡改·伪造交易。③可用性Availability——授权用户在需要时能正常访问。实现手段：冗余(CDN/负载均衡)、容灾备份、DDoS防护。违反=服务宕机·拒绝服务。补充框架：AAA=认证+授权+审计。' },
        { id: 'netsec_attacks', title: '常见的网络攻击类型（DDoS、中间人、SQL注入、XSS、CSRF）', desc: '①DDoS分布式拒绝服务——用僵尸网络Botnet控制海量肉鸡→向目标同时发起请求→带宽/服务器资源耗尽→合法用户无法访问。经典：SYN Flood(发SYN不应答→半连接队列满)、DNS放大攻击(小请求·大响应·放大50倍)。②中间人攻击MITM——攻击者插入通信链路→窃听/篡改。ARP欺骗(局域网内伪造MAC→流量劫持)、DNS劫持(解析到恶意IP)、SSL剥离(降级为HTTP)。③SQL注入——用户输入被拼接到SQL语句→SELECT * FROM users WHERE name=\'admin\' OR 1=1--→拖库·删表·提权。④XSS跨站脚本——恶意JS注入页面→反射型(URL参数→直接回显)、存储型(存入数据库→所有访问者受害)、DOM型(前端JS拼接)。⑤CSRF跨站请求伪造——用户登录A站→访问恶意页面→恶意页面偷偷发请求到A站(携带Cookie)→伪装用户操作。' },
        { id: 'netsec_defense', title: '网络安全的防御体系（纵深防御、零信任架构）', desc: '①纵深防御Defense in Depth——五道防线层层设防：边界防火墙(包过滤+NAT)→入侵检测IDS/IPS(异常流量分析)→主机安全(EDR·杀毒·补丁管理)→应用安全WAF(SQL注入/XSS防护)→数据安全(加密·DLP数据防泄漏)。核心理念：不依赖单一防线→假设每道防线都可能被突破。②零信任Zero Trust——核心：永不信任·始终验证Never Trust, Always Verify。三大技术支柱：微隔离(东西向流量隔离·细粒度策略)、最小权限(JIT即时访问·用完即收)、持续验证(每次请求都认证授权·不分内外网)。Google BeyondCorp=零信任标杆实践。' },
        { id: 'netsec_law', title: '网络安全法律法规', desc: '①《网络安全法》2017——等级保护2.0(五级体系：一级自主→五级国家级)、关键信息基础设施CII(金融·能源·交通·政务·必须等保三级起)、网络产品安全审查、个人信息保护。②《数据安全法》2021——数据分类分级(一般/重要/核心)、数据出境安全评估、数据交易规范、数据处理者安全义务。③《个人信息保护法》2021——七大原则：告知同意(明示)、目的限制(不超范围)、最小必要(够用即可)、公开透明、准确完整、安全保护、权责一致→个人信息权利：知情权·查阅权·更正权·删除权·可携带权→对GDPR的对标。等保2.0=定级→备案→建设整改→测评→监督检查。' },
    ],
    keyPatterns: { patterns: ['CIA = Confidentiality, Integrity, Availability——安全三要素', 'DDoS = Distributed Denial of Service——分布式拒绝服务攻击', 'MITM = Man-in-the-Middle——中间人攻击', 'SQLi = SQL Injection——SQL注入攻击', 'XSS = Cross-Site Scripting——跨站脚本攻击', 'CSRF = Cross-Site Request Forgery——跨站请求伪造'], explanation: '网络安全基础术语中大量使用首字母缩写。掌握英文全称不仅有助于理解概念本质，在阅读英文安全文档和技术交流中也是必备技能。DDoS常见变种：UDP Flood、SYN Flood、HTTP Flood。XSS常见类型：反射型(Reflected)、存储型(Stored)、DOM型。' },
    interviewQuestions: [
        { q: '请解释网络安全的CIA三要素，并各举一个破坏该要素的真实攻击例子。', answer: '机密性Confidentiality：防止信息向未授权者泄露。破坏例子：某酒店集团数据库被拖库→1.3亿条用户信息(姓名·身份证·住址)在暗网出售。完整性Integrity：防止信息被非授权篡改。破坏例子：中间人攻击篡改银行转账报文→篡改收款账号→资金转到攻击者账户。可用性Availability：确保授权用户能及时访问。破坏例子：2016年Mirai僵尸网络利用物联网摄像头发动DDoS→DNS服务商Dyn被攻击→Twitter/Netflix/Reddit等大面积瘫痪。三个要素之间可能存在博弈：加密数据→提高机密性→但加密密钥丢失→完整性验证和可用性受影响→安全设计需要权衡。', examYears: [2022, 2023, 2024] },
        { q: 'DDoS攻击和DoS攻击有什么区别？SYN Flood的工作原理是什么？如何防御？', answer: 'DoS(拒绝服务)是一台机器发起的攻击→容易被溯源封禁。DDoS(分布式拒绝服务)是用僵尸网络Botnet控制成千上万的肉鸡同时攻击→IP来源分散→难以封禁。SYN Flood原理：利用TCP三次握手——攻击者发送大量SYN包但不回应SYN-ACK→服务器半连接队列(SYN Queue)被填满→正常用户的SYN无法进入→服务不可用。防御手段：①SYN Cookie(服务器不分配资源·在ACK返回时才重建连接)→最经典的防御。②SYN Proxy(代理验证三次握手后再转发给真实服务器)。③增加半连接队列大小+缩短超时时间。④云防护/CDN流量清洗(近源清洗→在骨干网层面过滤攻击流量)。', examYears: [2021, 2023] },
        { q: '什么是零信任架构？为什么说"永不信任，始终验证」是安全理念的革命？', answer: '零信任Zero Trust=摒弃传统"内网可信·外网不可信"的城堡模型。传统边界安全：有防火墙围住→墙内默认可信→一旦墙被突破(如VPN账号泄露·钓鱼邮件)→攻击者在内网横向移动畅通无阻。零信任三大原则：①微隔离Micro-segmentation——即使是同一网段的两台机器也不默认互通·需要明确授权。②最小权限Least Privilege——不是「你能访问什么"而是「你只能访问你需要的"(JIT即时授权·用完回收)。③持续验证Continuous Verification——每次访问都验证身份+设备健康+上下文·不因"刚才验证过了"就信任。Google BeyondCorp实践：员工用个人设备从咖啡馆访问内部系统→不需要VPN→设备证书+SSO+条件访问→验证通过才放行。理念革命=从"信任但验证"变为"从不信任·始终验证"。', examYears: [2023, 2024] }
    ],
    relations: ['netsec_crypto', 'netsec_auth', 'netsec_attack'],
    examHighlight: true, examYears: [2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '某公司遭受ARP欺骗攻击，员工访问百度时被重定向到钓鱼页面。分析攻击原理并设计防护方案。', solution: '攻击原理：攻击者在局域网内广播伪造的ARP响应——"网关IP是192.168.1.1对应MAC是攻击者MAC」→受害者的ARP缓存被污染→发往网关的流量(包括DNS请求和HTTP请求)全部经过攻击者→攻击者劫持DNS响应/HTTP响应→重定向到钓鱼页面。防护方案：①交换机启用DAI(动态ARP检测)→检查ARP包的IP-MAC绑定是否合法。②核心设备(网关/服务器)绑定静态ARP→DNS服务器启用DNSSEC防DNS劫持。③全网升级HTTPS+HSTS→即使被中间人劫持也无法解密/篡改。④部署网络准入控制NAC→未认证设备无法接入局域网。', hint: 'ARP欺骗的关键是「无认证的ARP协议"——谁先应答谁就控制了IP-MAC映射', examYear: '2023网络安全期末' },
        { question: '设计一个电商网站的安全防御方案，涵盖网络层、主机层、应用层、数据层四个层面。', solution: '网络层：WAF(ModSecurity/长亭)→国密/商用防火墙状态检测→DDoS近源清洗。主机层：EDR(HIDS·文件完整性监控·异常进程检测)→补丁管理(自动扫描+灰度推送)→最小化基础镜像(只装必要包)。应用层：代码层面——参数化查询防SQL注入·输出编码防XSS·CSRF Token·安全头(CSP/X-Frame-Options/HSTS)·文件上传白名单校验。数据层：传输加密(TLS 1.3)→存储加密(AES-256-GCM·密钥管理KMS)→数据库审计(所有查询日志)→脱敏(生产环境展示手机号脱敏)→备份加密+异地容灾。管理层面：SDL安全开发生命周期(需求→设计→编码→测试→上线)→定期渗透测试→安全培训(全员钓鱼演练)。', hint: '四层防御+N项管理=纵深防御的完整实践', examYear: '2024网络安全期中' },
        { question: '某社交App泄漏了500万用户手机号。请从《个人信息保护法》角度分析企业的法律责任和改进措施。', solution: '法律分析：企业违反《个人信息保护法》第51条——应采取必要措施保障个人信息安全(加密、去标识化、访问控制等)。第57条——发生个人信息泄露应立即通知监管部门(网信办)+通知受影响个人。第66条——情节严重的可处5000万以下或上年营业额5%以下罚款→直接责任人禁业。改进措施：①手机号等敏感信息加密存储(AES-256+密钥轮换)。②数据库访问控制：最小权限+DBA操作审计+堡垒机。③建立数据泄露应急响应预案(黄金24小时)：发现→隔离→取证→上报→通知用户→复盘。④数据安全合规团队：DPO数据保护官制度→定期合规审计。', hint: '个人信息泄露=三线并行处理：技术止损+法律合规上报+公关沟通', examYear: '2024网络安全期末' }
    ],
    selfTestQuestions: [
        { question: 'CIA三要素中，"可用性"最典型的保障手段是什么？', answer: '冗余设计：负载均衡(多台服务器分摊流量)、CDN内容分发(就近访问+流量稀释)、异地灾备(主备切换)、DDoS高防IP(近源清洗)。', solutionLink: '可用性=防止服务不可达→核心是「不把鸡蛋放在一个篮子里"' },
        { question: 'SQL注入和XSS攻击的本质区别是什么？', answer: 'SQL注入攻击服务器端数据库（后端漏洞），XSS攻击浏览器端其他用户（前端漏洞）。SQLi的payload在数据库执行→影响所有用户数据；XSS的payload在用户浏览器执行→窃取当前用户的Cookie/Session。', solutionLink: 'SQLi=后端漏洞·打数据库；XSS=前端漏洞·打浏览器中的其他用户' },
        { question: '为什么纵深防御比单层防御更可靠？', answer: '因为不存在100%安全的单层防线——防火墙可能被绕过(WAF bypass)、IDS可能漏报(0day)、主机可能被提权。纵深防御=多道防线互补：假设已被突破一层→下一层仍然有效→增加攻击成本和被发现概率。类比：城堡不仅要城墙，还要护城河+瞭望塔+城内巡逻——每一层都是最后一道防线。', solutionLink: '纵深防御=不要依赖单一防线·假设每一层都可能被突破' },
        { question: '等级保护2.0分为哪五个级别？', answer: '第一级(自主保护级·个人/小微)、第二级(指导保护级·一般企业)、第三级(监督保护级·涉及重要数据的机构)、第四级(强制保护级·国家重要领域)、第五级(专控保护级·国家核心机密)。不同级别对安全技术和管理要求逐步递增。', solutionLink: '等保2.0五级=从"自己管自己"到"国家专门管控"的递进' }
    ],
    knowledgeChain: [
        { step: 1, name: 'CIA三要素', desc: '机密性→完整性→可用性→AAA框架→安全基本盘·一切安全决策的出发点' },
        { step: 2, name: '攻击与防御', desc: 'DDoS→MITM→SQL注入→XSS/CSRF→纵深防御→零信任→攻防对抗的方法论' },
        { step: 3, name: '合规体系', desc: '网络安全法→数据安全法→个人信息保护法→等保2.0→安全合规=企业生存底线' },
        { step: 4, name: '安全架构师→CISO→安全合规工程师', desc: '从基础概念→攻防实战→法律法规→安全体系设计的全栈安全能力' }
    ]
},

// ===== 第二章：密码学基础 =====
netsec_crypto: { title: '密码学基础', icon: '🔐', course: '网络安全技术', courseId: 'netsec',
    desc: '密码学是现代信息安全的数学基石。从对称加密(AES)到非对称加密(RSA/ECC)，从哈希函数(SHA-256)到数字签名与PKI——密码学提供了机密性、完整性、认证和不可否认性的数学工具。没有密码学，HTTPS/TLS、VPN、数字货币、电子签名全都无法存在。',
    summaryCard: '对称加密：DES(56位·已死)→AES(128/192/256·全球标准)。非对称加密：RSA(大整数分解)→ECC(椭圆曲线·短密钥高安全)。哈希函数：MD5(已破解)→SHA-256(安全)→HMAC(带密钥·防篡改)。数字签名=私钥签名+公钥验证→PKI=数字证书+CA体系。密钥管理：Diffie-Hellman密钥协商→密钥生命周期管理。',
    whyLearn: '一句话本质：密码学=信息安全的数学语言——加密让数据不可读，哈希让篡改无处藏，签名让身份不可抵赖。\n场景例子：你在浏览器输入密码→密码经TLS加密传输（AES）→服务器加盐哈希存储（SHA-256+bcrypt）→登录成功签发JWT（HMAC-SHA256签名）。你发微信→端到端加密（Signal协议·DH密钥协商+AES加密）。你刷银行卡→芯片做RSA数字签名→POS机验签。每一次安全操作背后都是一套密码学算法在默默工作。',
    keyPoints: [
        { id: 'netsec_sym', title: '对称加密（DES、AES）', desc: '对称加密=加密和解密用同一把密钥→速度快·适合大数据加密→核心挑战：如何安全分发密钥？DES(1977)：56位密钥→90年代已可暴力破解→3DES(三次DES·168位·过渡)->AES(2001)：128/192/256位→全球标准。AES加密过程(以128位为例)：①密钥扩展→10轮子密钥。②每轮：SubBytes(S盒字节代换·非线性)→ShiftRows(行移位·扩散)→MixColumns(列混淆·扩散)→AddRoundKey(轮密钥加·与密钥相关)。最后一轮无MixColumns。AES工作模式：ECB(电子密码本·同明文→同密文→不安全！)、CBC(密文分组链接+IV→滚动加密)、CTR(计数器模式→可并行·流密码化)、GCM(CTR+GMAC认证→加密+认证→TLS 1.3推荐)。代码演示(Python)：from Crypto.Cipher import AES; cipher = AES.new(key, AES.MODE_GCM); ciphertext, tag = cipher.encrypt_and_digest(plaintext)。' },
        { id: 'netsec_asym', title: '非对称加密（RSA、ECC椭圆曲线加密）', desc: '非对称加密=公钥加密·私钥解密→公钥公开·私钥保密→无需安全信道交换密钥→速度慢(比对称慢100-1000倍)·适合密钥交换+数字签名。RSA算法：①选两大素数p、q(各1024位以上)→n=pq→φ(n)=(p-1)(q-1)。②选e与φ(n)互素(常用65537)→计算d=e⁻¹mod φ(n)(扩展欧几里得)。③公钥(e,n)·私钥(d,n)。④加密c=m^e mod n·解密m=c^d mod n。安全性依赖：大整数分解困难→量子计算机Shor算法可破解(量子威胁)。ECC椭圆曲线：y²=x³+ax+b→点加运算(几何定义)→标量乘法kP→离散对数问题(知P和kP求k困难)→256位ECC≈3072位RSA安全→移动端/区块链/IoT首选。代码演示(Python)：from Crypto.PublicKey import RSA; key = RSA.generate(2048); ciphertext = PKCS1_OAEP.new(key.publickey()).encrypt(data)。' },
        { id: 'netsec_hash', title: '哈希函数（MD5、SHA-256、HMAC）', desc: '哈希函数=任意长度输入→固定长度输出(如SHA-256输出256位=32字节)→单向(不可逆)·抗碰撞(不同输入得不同哈希)·雪崩效应(改1位输入→哈希变一半以上)。MD5(128位·已破解·2004年王小云碰撞攻击)→SHA-1(160位·2017年Google SHAttered碰撞)→SHA-256(256位·目前安全·比特币挖矿用双SHA-256)→SHA-3(新标准·海绵结构·非SHA-2变体·Keccak获奖)。应用场景：①文件完整性校验(下载ISO→比对SHA-256哈希)。②密码存储(加盐SHA-256/bcrypt→防彩虹表)。③数字签名(签名的是哈希值而非原文)。④区块链(前块哈希链接)。HMAC=Hash-based Message Authentication Code→HMAC-SHA256=H((K⊕opad)||H((K⊕ipad)||m))→带密钥的哈希→防长度扩展攻击→用于API签名·JWT·Cookie完整性。代码演示(Python)：import hashlib; h = hashlib.sha256(data).hexdigest()。' },
        { id: 'netsec_sign', title: '数字签名与证书', desc: '数字签名=私钥签名+公钥验证：①发送方计算消息哈希→用私钥加密哈希→生成签名。②接收方用发送方公钥解密签名→得到哈希→自己计算消息哈希→比对→一致=真实性+完整性+不可否认性。核心算法：RSA签名(PKCS#1·PSS填充)、ECDSA(椭圆曲线数字签名算法·比特币用secp256k1)、EdDSA(Ed25519·更快·更安全·现代推荐)。数字证书X.509：版本·序列号·签名算法·颁发者·有效期·主体(域名/组织名)·主体公钥·扩展·CA数字签名→证书=公钥+身份信息的CA认证绑定。PKI公钥基础设施：CA证书颁发机构(根CA自签→中间CA→终端实体证书)→证书链=根CA(信任锚点·预置在OS/浏览器)→中间CA(签发终端证书)→终端证书(网站的HTTPS证书)。证书吊销：CRL(证书吊销列表·周期性发布)→OCSP(在线证书状态协议·实时查询)→OCSP Stapling(服务器代查+缓存·TLS中直接附带)。Let\'s Encrypt免费DV证书→ACME协议自动签发→推动HTTPS普及率从30%到90%。' },
        { id: 'netsec_keymgmt', title: '密钥管理与分发', desc: '密钥管理=安全体系中最困难的问题——加密算法再强，密钥泄露=全线崩溃。Diffie-Hellman密钥协商：①A选随机数a→计算g^a mod p→发送给B。②B选随机数b→计算g^b mod p→发送给A。③A计算(g^b)^a=g^ab·B计算(g^a)^b=g^ab→共享密钥g^ab。窃听者知道g^a和g^b，但计算g^ab需要离散对数→困难(DH问题)。ECDHE=椭圆曲线DH+临时密钥(Ephemeral)→每次会话生成新密钥→完美前向保密PFS(旧密钥泄露不影响历史通信安全·TLS 1.3强制要求)。密钥生命周期：生成(真随机数发生器TRNG·不用伪随机)→分发(DH协商+KDC·KMS)→存储(HSM硬件安全模块·TEE可信执行环境)→使用(内存保护·用完清零)→轮换(定期更新·自动轮换)→备份(密钥托管·秘密共享Shamir)→销毁(覆盖·物理销毁)。' },
    ],
    keyPatterns: { patterns: ['# AES加密示例\nfrom Crypto.Cipher import AES\nfrom Crypto.Random import get_random_bytes\n\nkey = get_random_bytes(16)  # AES-128\ncipher = AES.new(key, AES.MODE_GCM)\nciphertext, tag = cipher.encrypt_and_digest(b"Hello, World!")\nprint(f"Ciphertext: {ciphertext.hex()}")', '# RSA密钥生成与加密\nfrom Crypto.PublicKey import RSA\nfrom Crypto.Cipher import PKCS1_OAEP\n\nkey = RSA.generate(2048)\ncipher = PKCS1_OAEP.new(key.publickey())\nciphertext = cipher.encrypt(b"Secret Message")\nprint(f"Encrypted: {ciphertext.hex()}")', '# SHA-256哈希\nimport hashlib\n\ndata = b"The quick brown fox jumps over the lazy dog"\nhash_result = hashlib.sha256(data).hexdigest()\nprint(f"SHA-256: {hash_result}")'], explanation: '密码学编程实践以Python为主（PyCryptodome库）。核心操作：生成密钥→初始化加密器→加密/解密→输出。实战中注意：①密钥必须用get_random_bytes(真随机)而非用户输入。②AES-GCM自带认证(GMAC)，比CBC无需额外MAC。③RSA加密数据有长度限制(2048位密钥最多加密245字节)→通常用RSA加密对称密钥→对称加密数据(混合加密)。④哈希存储密码→用bcrypt/scrypt/Argon2而非裸SHA-256(防暴力破解)。' },
    interviewQuestions: [
        { q: 'AES-128、AES-192、AES-256的区别是什么？为什么密钥长度不是越长越好？', answer: '密钥长度：AES-128=128位(10轮)·AES-192=192位(12轮)·AES-256=256位(14轮)。安全强度：128位→2^128次暴力破解(经典计算机永远无法完成)。192位→更高安全余量(应对未知攻击)。256位→理论最高安全(对抗量子计算的部分威胁·Grover算法将搜索降为2^128)。为什么不都用256位？①性能：AES-256比AES-128多4轮加密→约慢30%。②能耗：移动设备/IoT电池敏感→AES-128更高效。③历史原因：AES-256曾爆出相关密钥攻击(理论·实际不影响)→在特定场景128位可能更安全(密钥调度)。实际上：128位已足够应对经典计算机→256位用于最高安全需求(军事/政府)→192位是折中。TLS 1.3默认推荐AES-128-GCM和AES-256-GCM。', examYears: [2022, 2023, 2024] },
        { q: 'RSA和ECC在相同安全强度下密钥长度有多大差异？为什么ECC能比RSA用更短的密钥达到相同安全？', answer: '安全强度对比(NIST)：80位安全→RSA 1024位/ECC 160位(已不推荐)。112位安全→RSA 2048位/ECC 224位。128位安全→RSA 3072位/ECC 256位。256位安全→RSA 15360位/ECC 512位。差异的本质：RSA安全基于大整数分解→最佳攻击算法是数域筛法NFS(亚指数复杂度·随位数增长攻击成本增长不够快)→需要超长密钥对抗。ECC安全基于椭圆曲线离散对数→最佳攻击算法是Pollard\'s rho(指数复杂度·攻击成本随位数增长非常快)→短密钥就够了。结论：256位ECC≈3072位RSA→ECC密钥短10倍以上→更小存储·更快运算·更低功耗→移动端(TLS证书·iOS/Android)·区块链(Bitcoin用secp256k1·Ethereum用secp256k1)·IoT(资源受限)全部优先选择ECC。量子威胁：两者都受Shor算法威胁(量子计算机)>4000逻辑量子比特可破RSA-2048→后量子密码PQC是未来方向。', examYears: [2021, 2023] },
        { q: '哈希加盐是什么？为什么密码存储不能只用SHA-256，而要用bcrypt/Argon2？', answer: '哈希加盐=在密码前/后拼接随机字符串(salt)→再计算哈希→存储hash和salt→验证时取出salt→重新计算hash→比对。不加盐→两个用户密码相同则哈希相同→攻击者可建彩虹表(预计算常见密码的哈希值·快速反查)→一次泄露全部密码。加盐后→相同密码但不同盐→哈希完全不同→无法批量破解。但SHA-256+盐还不够：SHA-256设计目标是「快速哈希」→GPU(如RTX 4090)每秒可计算数十亿次→暴力破解太快。bcrypt/scrypt/Argon2=专为密码哈希设计的"慢哈希"算法→内置加盐→内置迭代次数(成本因子)→可以配置为每次计算耗时100ms→极大增加暴力破解成本(10亿次变每秒10次)→推荐bcrypt(cost=12)·Argon2id(2023最佳)。代码示例：import bcrypt; hashed = bcrypt.hashpw(password.encode(), bcrypt.gensalt(rounds=12))。', examYears: [2023, 2024] }
    ],
    relations: ['netsec_overview', 'netsec_protocol'],
    examHighlight: true, examYears: [2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: 'Alice和Bob使用RSA加密通信。Alice的公钥是(e=17, n=3233)，私钥是(d=2753, n=3233)。Alice的明文m=123，请计算加密后的密文c。', solution: 'c = m^e mod n = 123^17 mod 3233。用模幂运算(平方乘算法)：123^1=123→123^2=15129 mod 3233=...。计算：123^17 mod 3233 = 855。所以密文c=855。验证解密：m=c^d mod n=855^2753 mod 3233=123✓。', hint: 'RSA加密=快速模幂·用平方乘算法避免直接算123的17次方', examYear: '2023网络安全期末' },
        { question: '网站数据库被拖库，存有用户密码的SHA-256哈希值。请问攻击者如何破解密码？网站应该如何改进？', solution: '攻击者方法：①直接反查彩虹表(预计算常见密码SHA-256值)→password/123456等常用密码秒破。②如果没有彩虹表→暴力破解(GPU每秒数十亿次SHA-256)→8位密码数小时可破。③如果加了盐但没有迭代→仍然可暴力·只是每个用户需要单独破解(不能批量)。改进方案：①用bcrypt/Argon2id代替SHA-256→配置cost factor使得每次计算耗时100ms→暴力破解慢10亿倍。②加盐(盐长度≥16字节·每用户独立随机生成)。③实施密码策略(最小长度≥8位·含大小写+数字+特殊字符)。④配合MFA多因素认证(即使密码泄露也无法登录)。⑤数据泄露预案：强制重置所有用户密码。', hint: 'SHA-256是快速哈希→不是密码存储的答案→bcrypt/Argon2才是', examYear: '2024网络安全期中' },
        { question: '解释SSL证书链的验证过程：浏览器如何验证一个网站的HTTPS证书是可信的？', solution: '验证过程(从下到上)：①浏览器收到网站证书(终端实体证书)→检查证书有效期(是否过期·是否在有效期内)→检查域名(证书CN/SAN是否匹配访问的域名)。②提取颁发者(中间CA)信息→查找中间CA证书(可能服务器一并发送·或浏览器从AIA扩展下载)→用中间CA公钥验证终端证书签名(Hash→公钥解密签名→比对)。③提取中间CA的颁发者(根CA)→在浏览器/OS信任存储区中找到根CA证书(预装)→用根CA公钥验证中间CA的签名。④证书吊销检查：查CRL或发起OCSP请求(或检查OCSP Stapling)→确认证书未被吊销。⑤全部通过→建立可信连接。攻击点：①伪造证书(攻击者自签→根CA不受信任→浏览器警告"不安全")。②中间人攻击→攻击者替换证书→证书域名不匹配→警告。③证书透明Certificate Transparency→Google要求CA将证书公布到公开日志→域名所有者可审计是否有未经授权的证书签发。', hint: '证书验证=逐级验签直到根CA→根CA=预装在系统中的信任锚', examYear: '2024网络安全期末' }
    ],
    selfTestQuestions: [
        { question: 'AES加密中，ECB模式和CBC模式有什么区别？为什么不能使用ECB模式？', answer: 'ECB各分组独立加密→相同明文块产生相同密文块→保留数据模式(如位图加密后仍能看到轮廓)→不安全。CBC将前一个密文块与当前明文块XOR后再加密→破坏模式→需要IV(初始向量)→IV必须随机不可预测→安全。', solutionLink: 'ECB泄露数据模式=致命的密码学错误·经典反例：Linux企鹅加密后轮廓可见' },
        { question: '什么是完美前向保密(PFS)？如何实现？', answer: 'PFS=即使长期私钥泄露·过去的会话密钥也不会被解密→因为每次会话使用临时密钥(Ephemeral)·用完即弃。实现：TLS中使用ECDHE(椭圆曲线临时DH)密钥交换→每次握手生成新的临时密钥对→密钥不持久化。TLS 1.3强制要求所有加密套件支持PFS(移除了静态RSA密钥交换)。', solutionLink: 'PFS=给每个会话一把用完就扔的一次性钥匙→服务器私钥泄露不影响历史会话安全' },
        { question: 'Diffie-Hellman密钥协商如何防止中间人攻击？', answer: '裸DH不防中间人！DH只协商共享密钥，不验证对方身份→中间人可以同时和Alice做DH(伪装Bob)+和Bob做DH(伪装Alice)→两边各协商一个密钥→完全操控通信。防护=DH+数字签名/证书→认证的DH：服务器用证书中的公钥对DH参数签名→客户端验证签名→确认DH的另一端确实是服务器→这就是TLS中的(EC)DHE+证书验证。', solutionLink: '裸DH=只是协商不验证身份→配证书=认证的DH=TLS的核心' },
        { question: '为什么说"不要自己设计加密算法」是密码学的一条铁律？', answer: '密码学是一个极其专业的领域，密算法看似安全→但实际可能存在侧信道攻击·差分分析·线性分析·代数攻击等多种破绽。全球密码学家经过数十年的公开评审才筛选出AES/SHA-3。自制算法=未知漏洞的定时炸弹→Kerckhoffs原则：系统的安全性应只依赖于密钥的保密·不依赖算法的保密。', solutionLink: '不要造轮子=密码学的第一条纪律·用久经考验的标准算法(AES/RSA/ECC)' }
    ],
    knowledgeChain: [
        { step: 1, name: '对称加密AES', desc: 'DES→3DES→AES→分组密码的SPN结构→工作模式(ECB/CBC/CTR/GCM)→数据加密保护的工业标准' },
        { step: 2, name: '非对称加密RSA/ECC', desc: 'RSA→ECC→公私钥体系→大整数分解→离散对数→现代信任体系的数学基础' },
        { step: 3, name: '哈希与签名', desc: 'MD5→SHA→HMAC→数字签名→PKI→证书链→HTTPS/TLS·区块链·电子合同的支柱' },
        { step: 4, name: '密码学工程师·安全架构师', desc: '密码学=信息安全的数学·从AES到TLS·从哈希到签名·掌握密码学=掌握安全的底层密码' }
    ]
},

// ===== 第三章：认证与访问控制 =====
netsec_auth: { title: '认证与访问控制', icon: '🔑', course: '网络安全技术', courseId: 'netsec',
    desc: '认证(Authentication)是确认"你是谁"，访问控制(Access Control)是决定"你能做什么"。从传统口令到多因素认证(MFA)，从Kerberos票据协议到OAuth 2.0/OIDC现代授权框架，从SSO单点登录到DAC/MAC/RBAC访问控制模型——认证与访问控制是安全系统的"门禁大脑"，管好身份和权限，等于管好了安全的第一道门。',
    summaryCard: '身份认证三因子：你知道什么(口令)+你有什么(令牌/手机)+你是什么(指纹/人脸)。Kerberos：票据机制→AS→TGT→TGS→ST→三步骤。OAuth 2.0：授权框架→授权码模式→Access/Refresh Token→第三方登录。OIDC=OAuth 2.0+ID Token(JWT)→「微信登录"。SSO=一次登录全网通行→CAS/SAML/OIDC。访问控制：DAC(自主·灵活)→MAC(强制·军事)→RBAC(角色·企业标配·用户→角色→权限)。',
    whyLearn: '一句话本质：认证与访问控制=安全系统的"身份证查验+出入证签发"——先验明正身(认证)，再决定能进哪些门(授权)。\n场景例子：你登录公司OA→输入密码+手机验证码(双因素认证)→系统签发Session/Token→你访问不同菜单时系统检查RBAC权限(人事→有人事菜单·没有财务菜单)。你用微信扫码登录某App→OAuth 2.0授权码流程→App拿到你的微信头像和昵称(第三方授权)。你在公司网内从OA跳到邮箱→SSO让你不用重新输入密码。',
    keyPoints: [
        { id: 'netsec_auth_tech', title: '身份认证技术（口令、令牌、生物特征、多因素认证）', desc: '认证三因子：①Knowledge你知道什么——口令/密码/PIN→最传统·最便宜·最容易泄露(弱密码/键盘记录/钓鱼)。②Possession你有什么——硬件令牌(RSA SecurID)/手机App(TOTP·Google Authenticator)/智能卡→丢失风险·物理成本。③Inherence你是什么——指纹/人脸/虹膜/声纹→独一无二·不能丢失·但不可更改(泄露了就无法重置指纹)→FAR(误识率)与FRR(拒真率)平衡。MFA多因素认证=用两个以上不同因子的组合→最常见=口令+手机验证码(知识+持有)→更安全=口令+指纹/人脸(知识+固有)。TOTP基于时间的一次性密码：HOTP(K, T/30)→6-8位数字→30秒有效期→离线可用(手机App·无需网络)。FIDO2/WebAuthn：基于非对称加密的无密码认证→用生物特征解锁私钥→私钥签名→服务器公钥验证→防钓鱼(浏览器验证域名·不会把签名发给钓鱼站)。' },
        { id: 'netsec_kerberos', title: 'Kerberos协议', desc: 'Kerberos=MIT开发的基于票据的认证协议→三主角：客户端C·应用服务器S·KDC密钥分发中心(AS认证服务+TGS票据授予服务)→对称加密(DES/AES)→防重放(时间戳+生命周期)。认证三步：①AS认证→C→KDC: 我是C，我要访问→AS返回{会话密钥(Kc,tgs)+TGT(票据授予票据·用TGS密钥加密)}。TGT包含=客户ID+客户网络地址+有效期+Kc,tgs。客户用自己密码派生的密钥解密得到Kc,tgs→不知道TGS密钥·不能伪造TGT。②TGS服务票据→C→TGS: {TGT+认证符(用Kc,tgs加密)}→验证TGT+认证符→返回{服务器票据ST(用S密钥加密)+Kc,s(新会话密钥)}。③服务认证→C→S: {ST+认证符(用Kc,s加密)}→S解密ST(用自己的密钥)→得到Kc,s→验证认证符→建立通信。Windows域/Active Directory默认使用Kerberos→域控制器=KDC。Kerberos安全要点：所有通信时间戳必须在5分钟内(防重放·需时钟同步)→KDC必须高度安全(一旦攻破→可伪造任何票据→Golden Ticket攻击)。' },
        { id: 'netsec_oauth', title: 'OAuth 2.0与OpenID Connect', desc: 'OAuth 2.0=授权框架(不是认证协议)→让第三方应用在用户授权后访问其资源→四大角色：Resource Owner(用户)·Client(App)·Authorization Server(微信授权服务器)·Resource Server(微信用户数据)。四种授权模式：①Authorization Code授权码(最安全→App后端先拿授权码→再换Token→Token不经过浏览器)。②Implicit隐式(已废弃→Token直接返回给浏览器→不安全)。③Password密码(用户直接把密码给App→仅信任的内部应用)。④Client Credentials客户端凭证(服务间通信·无用户参与)。Access Token(短期·1小时)+Refresh Token(长期·30天)→Token过期后用Refresh Token换新Token。OpenID Connect=OAuth 2.0之上的认证层→多了个ID Token(JWT格式)→ID Token包含用户身份信息(sub·name·email·issuer)→客户端用这个确认用户身份。"微信登录"=OAuth 2.0授权+OIDC认证→用户授权App后App拿到微信的用户信息(ID+昵称)。安全要点：redirect_uri必须严格白名单验证(防授权码劫持)→state参数防CSRF→PKCE扩展(移动/SPA必须·防授权码拦截)。' },
        { id: 'netsec_sso', title: '单点登录（SSO）', desc: 'SSO=一次登录·全网通行→用户在一个系统登录后→访问其他关联系统时自动登录。三种主流协议：①CAS(Central Authentication Service·最简洁·票据机制)→用户访问App→无Session→重定向CAS Server→登录→签发TGT(Ticket Granting Ticket·Cookie)+ST(Service Ticket·URL参数)→App后端用ST向CAS验证→拿到用户ID→建立本地Session。②SAML 2.0(Security Assertion Markup Language·企业级·基于XML)→IdP身份提供者+SP服务提供者→SP发起/IdP发起→SAML断言(AuthnStatement·AttributeStatement)→企业常用(微软ADFS·Salesforce·Workday)。③OIDC(现代·基于JSON·SAML的轻量替代)→IdP+RP(Relying Party)→ID Token+UserInfo Endpoint→JWT简洁高效。SSO核心安全：Ticket有效期(太短体验差·太长安全风险)→单点登出SLO(一处登出·同步登出所有应用)→防CSRF(state/RelayState参数)→防重放(一次性票据)。' },
        { id: 'netsec_access', title: '访问控制模型（DAC、MAC、RBAC）', desc: '①DAC自主访问控制(Discretionary)——资源所有者自己决定谁能访问。Linux文件权限(owner-group-other·rwx)→chmod/chown。ACL访问控制列表(每个文件一张表)。优点：灵活·简单。缺点：权限可能扩散(用户A授权B→B授权C→链式扩散不可控)·Trojan Horse攻击(恶意程序以当前用户身份操作)。②MAC强制访问控制(Mandatory)——系统统一安全策略·用户无法绕过。安全标签：主体(用户/进程)+客体(文件/端口)打标签(绝密>机密>秘密>公开)。Bell-LaPadula模型：不上读(低级别不能读高级别数据·防泄密)·不下写(高级别不能写低级别·防降密)。Biba模型(完整性)：不下读(高完整性不读低完整性·防污染)·不上写(低完整性不写高完整性·防破坏)→互补。SELinux/AppArmor=Linux MAC实现。③RBAC基于角色的访问控制(Role-Based)——用户→角色→权限→典型企业模型。最小权限原则：用户只分配完成工作所需的最少角色。角色层次：高级角色继承低级角色权限。AD域组策略=Windows的RBAC实现。ABAC基于属性的访问控制(Attribute-Based·下一代的动态模型)：用户属性(部门/职级/地点)+资源属性(密级/类型)+环境属性(时间/设备/网络)=动态决策。' },
    ],
    keyPatterns: { patterns: ['# JWT解码示例(查看Payload)\nimport jwt\n\ntoken = "eyJhbGciOiJIUzI1NiIs..."\ndecoded = jwt.decode(token, options={"verify_signature": False})\nprint(decoded)  # 查看{ sub, name, iat, exp }\n\n# JWT验证\nsecret = "your-256-bit-secret"\ndecoded = jwt.decode(token, secret, algorithms=["HS256"])\nprint(decoded)  # 签名验证通过才输出', '# OAuth 2.0 授权码流程示意\n# Step 1: 重定向用户到授权页\n# GET https://auth.example.com/authorize?response_type=code&client_id=CLIENT_ID&redirect_uri=CALLBACK&scope=profile&state=RANDOM\n\n# Step 2: 用户授权后回调返回code\n# GET https://app.example.com/callback?code=AUTH_CODE&state=RANDOM\n\n# Step 3: 后端用code换token\n# POST https://auth.example.com/token\n# Body: grant_type=authorization_code&code=AUTH_CODE&redirect_uri=CALLBACK&client_id=ID&client_secret=SECRET\n\n# Step 4: 返回Access Token + Refresh Token\n# {"access_token":"eyJ...","refresh_token":"...","expires_in":3600}'], explanation: '认证与访问控制的工程实践以JWT和OAuth 2.0为核心。JWT=三段Base64(json head.json payload.signature)→header指定算法(HS256/RSA)→payload包含claim(iss/sub/exp/iat)→signature验证完整性。注意：JWT的payload只是Base64编码(非加密)→不能放敏感信息。OAuth 2.0安全关键：redirect_uri白名单+state防CSRF+PKCE(移动端/SPA)+client_secret仅后端持有。' },
    interviewQuestions: [
        { q: 'OAuth 2.0的四种授权模式分别适用什么场景？为什么授权码模式最安全？', answer: '①授权码Authorization Code——适用：有后端的Web应用(如PC端网站通过微信登录)。流程：浏览器拿code→后端用code换token→token不经过浏览器→最安全·防Token浏览器泄露。②隐式Implicit——已废弃！Token直接返回给浏览器(Fragment→JS读取)→容易被XSS窃取→OAuth 2.1中移除。③密码Password——用户直接把用户名密码交给App→仅适用：App是本公司的官方App(如淘宝App用淘宝账号登录)→绝对不能让第三方App用。④客户端凭证Client Credentials——无用户参与·服务间通信→适用：微服务间的API调用·后台批量任务。安全对比：授权码模式把Access Token锁定在后端→浏览器上只有一次性授权码(拿不到Token)→即使授权码被拦截也因为没有client_secret换不了token(配合PKCE完全防拦截)→所以最安全。', examYears: [2022, 2023, 2024] },
        { q: 'Kerberos协议的"Golden Ticket"攻击是什么？如何防御？', answer: 'Golden Ticket攻击=攻击者获取了KDC中krbtgt账户的NT哈希→可以伪造任意用户的TGT(Ticket Granting Ticket)→有效期可设为99999年→任意访问域内所有服务。攻击步骤：①获取域控的krbtgt哈希(需要域管理员权限·可以通过DCSync/Mimikatz导出)。②用Mimikatz伪造TGT：Kerberos::golden /user:任意用户 /domain:域名 /krbtgt:krbtgt哈希 /id:500。③用伪造TGT申请任何服务的ST→完全控制域内资源。防御：①保护域控·限制管理员数量。②定期双改krbtgt密码→旧票据失效。③监控Event ID 4769(服务票据请求)→异常的TGT有效期报警。④PAM/PAW特权访问工作站→管理员操作在专用安全工作站上进行(不直接登录域控)。⑤Windows Defender Credential Guard→即使攻破管理员·凭证哈希也在虚拟安全模式VSM中保护。', examYears: [2021, 2024] },
        { q: '单点登录(SSO)有什么安全隐患？如何缓解？', answer: 'SSO的集中式特性=一把钥匙开所有门→单点故障风险极高。隐患：①SSO服务器宕机→所有应用都无法登录→业务全面瘫痪(高可用·多活部署)。②SSO Session被窃取→攻击者可以访问所有应用→危害放大(缩短Ticket有效期·绑定IP/UserAgent·异常行为检测)。③单点登出(SLO)不完整→用户登出了一个应用但Session在其他应用还活着→幽灵登录(定时检查中心Session状态·主动登出)。④SSO成为攻击目标→一旦攻破=所有应用失守(最高级别的安全防护·独立的认证域·零信任+条件访问)。缓解：分层防御——SSO+应用本地二次验证(高敏操作需要额外验证·如转账前再次输入密码)→降级策略(SSO故障时有备用的本地登录方式)→Session管理精细化(TTL分级·敏感App短周期·一般App长周期)。', examYears: [2023, 2024] }
    ],
    relations: ['netsec_overview', 'netsec_crypto'],
    examHighlight: true, examYears: [2022, 2023, 2024],
    exampleQuestions: [
        { question: '用OAuth 2.0授权码模式设计一个"用GitHub登录你的博客网站"的完整流程。', solution: '①博客网站注册GitHub OAuth App→获得Client ID和Client Secret→配置redirect_uri=https://blog.com/callback。②用户点击"用GitHub登录」→浏览器重定向到https://github.com/login/oauth/authorize?response_type=code&client_id=XXX&redirect_uri=https://blog.com/callback&scope=user:email&state=random_token。③用户登录GitHub并授权→GitHub重定向回https://blog.com/callback?code=AUTHORIZATION_CODE&state=random_token。④博客后端验证state(防CSRF)→用code+client_id+client_secret→POST https://github.com/login/oauth/access_token→换取Access Token。⑤后端用Access Token→GET https://api.github.com/user→拿到GitHub用户信息(id, username, email)→查数据库是否有此GitHub ID→有=登录·无=注册新用户→签发自己的Session/JWT→完成登录。', hint: '授权码模式的关键=code在前端·Token在后端·用code换Token不走浏览器', examYear: '2023网络安全期中' },
        { question: '设计一个RBAC权限系统：用户(User)→角色(Role)→权限(Permission)。给出核心数据表设计和权限检查逻辑。', solution: '核心表设计：①users(id, name, password_hash)。②roles(id, name, description, parent_id)→支持角色继承(parent_id自引用)。③permissions(id, resource, action·如user:read/user:write/order:delete)。④user_roles(user_id, role_id)→多对多。⑤role_permissions(role_id, permission_id)→多对多。权限检查流程：①获取用户的所有角色(SELECT role_id FROM user_roles WHERE user_id=?)→包括继承角色(递归查parent_id)。②获取所有角色的权限并集(SELECT DISTINCT p.resource, p.action FROM permissions p JOIN role_permissions rp ON p.id=rp.permission_id WHERE rp.role_id IN (?, ?, ...))。③检查请求权限是否在并集中→在=放行·不在=403。代码示例(Python)：def has_permission(user_id, resource, action): roles = get_user_roles(user_id); permissions = get_roles_permissions(roles); return (resource, action) in permissions。', hint: 'RBAC=用户→角色→权限三张表+两张关联表·角色继承用parent_id自关联', examYear: '2024网络安全期末' },
        { question: '分析Kerberos认证失败的可能原因并提出排查方案。', solution: '常见失败场景与排查：①时钟不同步(Kerberos要求客户端与KDC时钟偏差<5分钟)→症状：KRB_AP_ERR_SKEW→解决：NTP同步时间·检查时区。②DNS解析错误(客户端无法找到KDC)→症状：无法获取TGT→排查：nslookup检查域记录的SRV记录(_kerberos._tcp.domain)。③用户密码错误或账户锁定→症状：KRB5KDC_ERR_PREAUTH_FAILED→排查：检查账户状态·密码过期·账户锁定策略。④SPN(服务主体名称)配置错误→症状：KRB_AP_ERR_MODIFIED→排查：setspn -L检查服务的SPN注册是否正确。⑤加密类型不匹配(客户端和服务端支持的加密套件不一致)→症状：KRB_ERR_ENCTYPE_NOSUPP→排查：检查krb5.conf中的加密配置(enable aes256-cts-hmac-sha1-96)。', hint: 'Kerberos排查=五大原因：时间·DNS·密码·SPN·加密类型', examYear: '2023网络安全期末' }
    ],
    selfTestQuestions: [
        { question: '双因素认证(2FA)中，如果用户丢了手机(第二因子失效)，如何恢复访问？', answer: '多种恢复方式结合：①备用恢复码(8-10个一次性代码·建议打印存放·初始设置时生成)→最可靠。②备用邮箱/备用手机号接收验证码。③人工验证流程(客服+BKYC信息验证·耗时但安全)·企业级方案：管理员后台临时禁用MFA+强制重置。', solutionLink: 'MFA的恢复机制=安全与便利的平衡——要充分但不要成为攻击者的后门' },
        { question: 'JWT Token和传统Session相比有什么优缺点？', answer: 'JWT优点：无状态(服务器不存会话信息·天然适合分布式/微服务)·跨域友好(可在不同域名间传递)。JWT缺点：无法主动失效(一旦签发直到过期前都有效·无法"踢下线")·Payload只Base64非加密(不能放敏感信息)·Token体积大(每次请求都带·增加带宽)。Session优点：服务器完全控制(随时失效·可踢下线)。Session缺点：有状态(需共享存储Redis/DB·分布式复杂)。实战中通常两者结合。', solutionLink: 'JWT=无状态+适合分布式；Session=可控+适合单体；选型看架构需求' },
        { question: 'DAC、MAC和RBAC三种访问控制模型各适用于什么场景？', answer: 'DAC适用于个人设备/小团队·灵活但不可控(如个人电脑·Linux文件权限)。MAC适用于军事/政府/高安全环境·不允许用户自行授权·策略由安全管理员统一制定。RBAC适用于企业·按部门/岗位分角色·管理成本低·适合中大型组织(企业OA·ERP·AD域)。三者的选择=安全需求vs管理成本vs灵活性的权衡。', solutionLink: 'DAC灵活·MAC严格·RBAC平衡=企业首选' },
        { question: 'OAuth 2.0中的Refresh Token泄露了怎么办？', answer: 'Refresh Token是长期凭证→泄露=持续访问权限被盗。应对：①立即吊销(token revocation endpoint)→使Refresh Token失效。②Refresh Token Rotation(每次刷新时签发新的Refresh Token+废弃旧的)→如果旧的Refresh Token被用→说明泄露→全部吊销。③绑定设备/IP/UserAgent→异常使用检测→主动失效。④缩短有效期+滑动过期。', solutionLink: 'Refresh Token泄露=最严重的安全事件之一·必须立即吊销+Rotation机制预防' }
    ],
    knowledgeChain: [
        { step: 1, name: '身份认证', desc: '口令→令牌→生物特征→MFA→TOTP→FIDO2→从单因子到多因子的安全进化' },
        { step: 2, name: '认证协议', desc: 'Kerberos→OAuth 2.0→OIDC→SSO→从企业内到互联网的认证标准化' },
        { step: 3, name: '访问控制', desc: 'DAC→MAC→RBAC→ABAC→用户→角色→权限→最小权限原则的工程落地' },
        { step: 4, name: '身份安全工程师·后端安全开发', desc: '认证+授权=安全系统的门禁大脑·管好身份权限=管好安全的第一道门' }
    ]
},

// ===== 第四章：网络攻防技术 =====
netsec_attack: { title: '网络攻防技术', icon: '⚔️', course: '网络安全技术', courseId: 'netsec',
    desc: '知己知彼，百战不殆。网络攻防技术从攻击者的视角出发——信息收集(端口扫描·指纹识别·社工)、漏洞利用(缓冲区溢出·SQL注入·文件上传)——再回到防御者的阵地——防火墙(包过滤→状态检测→应用网关)→IDS/IPS(检测与阻断)→蜜罐与威胁情报(诱敌深入·情报驱动防御)。了解攻击才能构建真正的防御。',
    summaryCard: '攻击三阶段：信息收集(Nmap端口扫描·指纹识别·社工)→漏洞利用(缓冲区溢出·SQL注入·文件上传)→权限维持/横向移动。防御三件套：防火墙(包过滤→状态检测→WAF→NGFW)→IDS/IPS(Snort/Suricata→特征检测+异常检测)→蜜罐+威胁情报(诱饵系统+MITRE ATT&CK框架)。攻防本质=不对等的博弈——攻击者只需找到1个弱点·防御者要守住所有路径。',
    whyLearn: '一句话本质：网络攻防=黑客思维与防御思维的博弈——不懂攻击，永远不知道防御的漏洞在哪里。\n场景例子：渗透测试模拟攻击→信息收集阶段用Nmap发现开放了22/80/3306端口→指纹识别发现Apache+PHP 5.6(有已知漏洞)→SQL注入拿数据库→上传webshell→提权拿下服务器→写出渗透报告。防御视角：如果部署了WAF→SQL注入被拦截；如果有IDS→异常流量触发告警；如果端口最小化→3306不对公网开→攻击面缩小。攻防一体=真正的安全能力。',
    keyPoints: [
        { id: 'netsec_recon', title: '信息收集（端口扫描、指纹识别、社工）', desc: '信息收集=攻击的第一步→对目标进行全面的信息侦查。①端口扫描Nmap：SYN扫描(-sS·半开·隐蔽·不完成三次握手→目标应用层无日志)、TCP Connect扫描(-sT·完整三次握手·慢但准确·被记录)、UDP扫描(-sU·慢·UDP无响应则可能开放或过滤)。OS指纹识别：TTL值(Linux=64·Windows=128)、TCP窗口大小、TCP选项顺序→Nmap -O。服务版本探测：-sV→连接端口→读Banner→匹配特征库。NSE脚本引擎：--script vuln→自动化漏洞扫描。②指纹识别Web：HTTP响应头(Server·X-Powered-By·Set-Cookie)→404页面特征→文件路径(robots.txt·/admin/·.git/)→工具WhatWeb/Wappalyzer→CMS版本(WordPress/Drupal)→版本号联CVE已知漏洞。③社会工程学：钓鱼邮件(伪装CEO→要求转账/提供敏感信息)→电话诈骗(冒充IT支持→套取密码)→USB钓鱼(在停车场丢弃带有恶意宏的U盘→好奇插入→中招)→信息泄露(社交媒体·公司官网·招聘信息→拼凑攻击目标)。社工=人的漏洞→最古老但最有效的攻击手段。防御：信息最小化(关闭不必要端口·隐藏服务版本)→渗透测试(自己先扫自己)→安全意识培训(全员钓鱼演练)。' },
        { id: 'netsec_exploit', title: '漏洞利用（缓冲区溢出、SQL注入、文件上传）', desc: '漏洞利用=找到系统缺陷并将之武器化→获得未授权的访问/代码执行。①缓冲区溢出Buffer Overflow：栈溢出——输入超长字符串→覆盖栈上的返回地址→植入shellcode(机器码)→程序返回时跳到shellcode执行→获取shell。经典危险函数：C语言gets()/strcpy()/sprintf()(无长度检查)。现代防护：ASLR(地址空间布局随机化·每次运行地址不同→无法硬编码shellcode地址)→NX/DEP(栈不可执行)→Stack Canary(栈金丝雀·在返回地址前放随机值→溢出时先覆盖它→函数返回前检查→被改变=检测到溢出·终止)→ROP(绕过NX·用程序现有的代码片段拼成shellcode)。②SQL注入：原理=用户输入被拼接到SQL语句→注入恶意逻辑。联合查询Union注入：ORDER BY爆列数→UNION SELECT→爆数据库名(database())→爆表名→爆列名→爆数据(concat)。盲注：布尔盲注(ascii(substr((),1,1))>100→逐位猜解)→时间盲注(sleep(5)→延时判断真假)。工具：sqlmap自动检测和利用。防御：预编译语句(PreparedStatement·参数化查询→SQL语句执行计划先编译·参数只作数据处理·永远不执行)→输入过滤(白名单优于黑名单)→最小数据库权限(APP账号禁止DROP/ALTER)。③文件上传漏洞：上传恶意文件(webshell·如PHP一句话木马eval($_POST[\'cmd\']))→访问上传路径→命令执行→控制服务器。绕过技巧：MIME伪造(Content-Type: image/jpeg)→后缀绕过(.php5·.phtml·.php.·.PhP)→内容欺骗(GIF89a头部伪装图片)·双写(.pphphp)。防御：白名单后缀·保存目录禁止脚本执行·文件重命名·内容校验(检查真正文件类型·魔法字节Magic Bytes)→文件存储独立(OSS/文件服务器→非Web目录)。' },
        { id: 'netsec_firewall', title: '防火墙技术（包过滤、状态检测、应用网关）', desc: '防火墙=网络边界的第一道防线→控制进出流量的允许/拒绝。三代演进：①包过滤防火墙(第一代)——检查IP头(源/目IP)+TCP/UDP头(源/目端口·协议)→基于ACL规则→无状态(每个包独立判断·不知道是否属于已有连接)→速度快但安全弱(无法检测应用层攻击·不能跟踪TCP状态·容易端口扫描绕过)。②状态检测防火墙(第二代)——维护连接状态表(TCP握手SYN→SYN-ACK→ACK)→只放行已建立连接的相关包→动态开闭端口→比包过滤安全。③应用网关/NGFW下一代防火墙(第三代)——解析应用层协议(HTTP/FTP/DNS/SMTP)→深度包检测DPI→WAF功能(SQL注入·XSS·CSRF防护)→IPS功能(入侵防御)→应用识别(能识别FTP over HTTP隧道)→NGFW=状态检测+应用识别+IPS一体化。Linux iptables/nftables是经典的软件包过滤防火墙→netfilter框架→五链(PREROUTING/INPUT/FORWARD/OUTPUT/POSTROUTING)+四表(filter/nat/mangle/raw)→配合内核模块conntrack实现状态检测。' },
        { id: 'netsec_ids', title: '入侵检测系统（IDS/IPS）', desc: 'IDS入侵检测系统=网络安全的"监控摄像头"——检测+报警不阻断→旁路部署(端口镜像·不影响流量)→两个检测引擎：①特征检测(Signature-based)→匹配已知攻击的特征(如Snort规则中"alert tcp any any -> 192.168.1.0/24 80 (msg:"SQL Injection"; content:"UNION SELECT"; nocase;)」→匹配到就告警)→优点：准确率较高·可解释→缺点：只能检测已知攻击·规则维护成本高。②异常检测(Anomaly-based)→建立正常流量基线(Machine Learning)→偏离基线就告警→优点：能发现未知攻击/0day→缺点：误报率较高·基线需要持续学习。IPS入侵防御系统=IDS的升级版——在线部署(串行接入)→检测+阻断→自动丢弃恶意包/重置连接。Snort/Suricata是开源IDS/IPS的代表。Suricata比Snort多线程·更高性能·支持GPU加速。实战：①抓包分析(Wireshark/tcpdump)→②分析攻击特征(提取content/regex)→③编写Snort规则→④内网测试(确认规则生效·不误报)→⑤部署到生产→⑥日志接入SIEM(Splunk/ELK)→⑦持续维护。' },
        { id: 'netsec_honeypot', title: '蜜罐与威胁情报', desc: '蜜罐Honeypot=故意暴露的诱饵系统→伪装成真实服务→吸引攻击者→记录所有攻击行为→分析攻击者的TTPs(战术·技术·程序)。①低交互蜜罐(模拟服务·Honeyd/Conpot→简单快速·捕获基本扫描和利用尝试·部署风险低)。②高交互蜜罐(真实系统·调查用→攻击者有完全交互→捕获高级攻击手法·但风险高·可能被用来攻击其他目标)。蜜网Honeynet=多个蜜罐组网→完整模拟真实网络(有Web服务器+数据库+文件服务器)。蜜罐价值：了解攻击手法·消耗攻击者时间·保护真实资产(诱敌深入·攻击者在蜜罐上浪费时间·真实系统更安全)·威胁预警(新漏洞在蜜罐中早期被发现)。威胁情报Threat Intelligence=收集·分析·共享攻击者信息→IOC失陷指标(恶意IP/域名/Hash/文件名)→TTPs(攻击手法·阶段·工具)。MITRE ATT&CK框架=攻击者行为矩阵：初始访问→执行→持久化→提权→防御规避→凭据访问→发现→横向移动→信息收集→命令控制→数据渗出→影响(十四大战术·数百种技术)→威胁情报的行业标准框架→对照攻击行为映射到ATT&CK编号。TTPs比IOC更有价值：IOC容易变(IP换一个·Hash改一个)→TTPs是攻击者的行为习惯·不易改变。' },
    ],
    keyPatterns: { patterns: ['# Nmap常用扫描命令\nnmap -sS -p 1-65535 -T4 -A -v 192.168.1.0/24\n# -sS: SYN半开扫描  -p: 端口范围  -T4: 速度模板\n# -A: 操作系统+版本探测  -v: 详细输出\n\n# Snort规则示例(SQL注入检测)\nalert tcp $EXTERNAL_NET any -> $HOME_NET $HTTP_PORTS (\n  msg:"SQL Injection - UNION SELECT";\n  flow:to_server,established;\n  content:"UNION"; nocase;\n  content:"SELECT"; nocase;\n  distance:0;\n  classtype:web-application-attack;\n  sid:1000001; rev:1;\n)', '# 缓冲区溢出漏洞演示(C语言·仅供教学)\n#include <string.h>\nvoid vulnerable(char *input) {\n    char buffer[64];\n    strcpy(buffer, input);  // 危险!无长度检查\n}\n// 输入>64字节→栈溢出→覆盖返回地址\n// 防护: strncpy(buffer, input, sizeof(buffer)-1);'], explanation: '网络攻防技术需要大量动手实践。信息收集：Nmap是端口扫描的事实标准→熟练使用-sS(隐蔽)/-sV(版本)/-O(OS)/--script(NSE)。IDS规则编写：学习Snort/Suricata→理解规则语法(action protocol src_ip src_port -> dst_ip dst_port (options))。漏洞利用：理解缓冲区溢出的原理是写出安全代码的第一步→永远用安全函数(strncpy/snprintf/strlcpy)→开启编译器保护(-fstack-protector)。所有工科实践都铺设好安全地基。' },
    interviewQuestions: [
        { q: '缓冲区溢出攻击的原理是什么？现代操作系统有哪些缓解措施？这些措施如何被绕过？', answer: '原理：程序在栈上分配固定大小的缓冲区→用户输入超过缓冲区长度→溢出覆盖相邻内存。典型栈布局：低地址[局部变量][Buffer(64字节)][EBP][返回地址]高地址→输入>64字节→覆盖EBP→覆盖返回地址→函数返回时执行攻击者的shellcode。缓解措施：①NX/DEP(栈不可执行·标记栈内存不可执行)→shellcode在栈上无法执行→绕过：Return-to-libc(跳到系统库函数如system()而非shellcode)→ROP(Return-Oriented Programming·用程序自身的代码片段gadget拼接攻击逻辑)。②ASLR(地址空间随机化·每次运行程序代码/库/栈地址随机)→绕过：信息泄露(先用别的漏洞泄露一个地址→计算出绝对地址)。③Stack Canary(栈金丝雀·在返回地址前放随机值→函数返回前检查)。④SafeSEH/CFG(控制流保护)→Windows的异常处理保护和间接调用保护。⑤编译器层面：-fstack-protector-all(GCC默认开启)→Fortify Source宏(为危险函数提供替代)。这些措施层层叠加→单靠栈溢出在现代系统极难成功→但攻击从栈溢出进化到堆溢出·USE AFTER FREE·逻辑漏洞。', examYears: [2021, 2023, 2024] },
        { q: '防火墙的包过滤、状态检测和应用代理有什么区别？NGFW下一代防火墙融合了什么？', answer: '包过滤(第一代)：工作在网络层/传输层→只看IP·端口·协议→无状态(每个包独立决策)·速度快→但因不知道连接上下文→要么开大范围端口(不安全)·要么限制太死(不方便)。状态检测(第二代)：维护TCP连接状态表→知道这个包属于哪个连接(新连接/已建立/相关)→可以精确放行已建立连接的回包→无需开大范围端口→安全与便利的平衡。应用代理(第三代)：代理模式→防火墙充当客户端与服务器之间的中间人→完全解析应用协议(HTTP/FTP)→可以在应用层做过滤(阻止特定URL/文件类型/命令)→最深但最慢。NGFW=状态检测+应用识别(DPI深度包检测→能识别应用·用户·内容)+IPS(入侵防御)+威胁情报(外部信誉)→从"根据五元组放行"进化到"根据应用+用户+内容+威胁等级放行"。如：允许市场部访问微信(应用识别)但阻止传文件(内容控制)→包过滤防火墙做不到。', examYears: [2022, 2023] },
        { q: '蜜罐部署的法律和伦理风险有哪些？如何合法合规使用蜜罐技术？', answer: '法律风险：①诱发犯罪(Entrapment)→如果蜜罐"过于诱惑"导致本来无意攻击的人也来做→在美国某些司法管辖区可能构成非法诱捕。②隐私问题→高交互蜜罐可能捕获非攻击者的意外流量(用户打错IP·爬虫)→涉及收集第三方信息的隐私合规。③责任风险→如果蜜罐被攻击者利用作为跳板攻击其他人(高交互蜜罐被真正控制)→蜜罐运营者可能承担法律责任。合规使用原则：①明确标识(Banner中注明"这是监控系统")·②最小化收集信息(只收集入侵相关数据·不收集攻击者的个人信息除非必要)。③避免诱捕(蜜罐只是暴露存在·不主动引诱攻击)。④被攻击预案(高交互蜜罐设置网络隔离+出口过滤·防止被用来攻击外部)。⑤符合企业内部安全政策和当地法律(中国《网络安全法》·美国CFAA计算机欺诈与滥用法)。伦理底线：蜜罐是「观察"不是「反击」→不能Hack Back(反攻击攻击者)→反攻击会违反法律(可能攻击到无辜的跳板系统)→只记录和上报。', examYears: [2023, 2024] }
    ],
    relations: ['netsec_recon', 'netsec_exploit', 'netsec_defense'],
    examHighlight: true, examYears: [2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '用Nmap对目标192.168.1.1进行全面的信息收集，写出完整的扫描命令和每步的分析。', solution: '第一步：主机发现 nmap -sn 192.168.1.0/24→发现存活主机。第二步：端口扫描 nmap -sS -p 1-65535 -T4 192.168.1.1→SYN扫描全端口→发现开放22(SSH)·80(HTTP)·3306(MySQL)。第三步：服务版本 nmap -sV -p 22,80,3306 192.168.1.1→SSH: OpenSSH 7.4·Apache 2.4.6·MySQL 5.7.32。第四步：OS检测 nmap -O 192.168.1.1→Linux 3.x→CentOS 7。第五步：漏洞扫描 nmap --script vuln 192.168.1.1→发现CVE-xxx。综合分析：目标CentOS 7+Apache 2.4.6(已知多个CVE)+MySQL 5.7→攻击路径规划：Web应用漏洞→webshell→提权。', hint: '信息收集=多层次递进→从粗到细→从网络层到应用层→每一步都可能找到突破口', examYear: '2024网络安全期末' },
        { question: '分析一个缓冲区溢出漏洞的完整利用流程，并说明每一种防护措施对应的绕过方式。', solution: '利用流程：①Fuzzing→向目标程序送入大量不同长度输入→发现输入>200字节时程序崩溃→定位溢出点。②调试分析(gdb)→确定覆盖返回地址的偏移量(找出输入的第几个字节开始覆盖返回地址)→cyclic pattern定位。③确认shellcode存放位置→ROP gadget→地址泄露→绕过ASLR。④构造exploit：填充+shellcode地址+NOP sled+shellcode。防护与绕过：DEP→ROP/JOP(利用已有代码gadget)→ASLR→信息泄露(先leak一个地址·计算基地址)→Stack Canary→canary泄露(格式化字符串/内存泄露)→全量防护→攻击面转移到逻辑漏洞(SQL注入·逻辑缺陷)。', hint: '现代系统=多层防护→栈溢出难度极大→实际渗透更关注Web应用逻辑漏洞', examYear: '2023网络安全期末' }
    ],
    selfTestQuestions: [
        { question: 'SYN扫描和TCP Connect扫描的主要区别是什么？', answer: 'SYN=半开扫描·不完成三次握手·快·隐蔽；TCP Connect=完整握手·慢·必定被日志记录', solutionLink: '日常扫描选SYN(-sS)·需要穿透某些防火墙/PIX时用TCP Connect(-sT)' },
        { question: 'IDS和IPS的核心功能区别？', answer: 'IDS=旁路监听·只告警不阻断(监控摄像头)；IPS=串联在线·实时阻断(自动门禁)', solutionLink: 'IDS不影响网络性能·IPS需高性能低延迟·生产环境IDS先行·误报验证后再IPS' },
        { question: 'Snort规则中content和flow分别起什么作用？', answer: 'content=匹配包中的特征字符串·flow=限制方向(to_server/to_client)→双条件精准匹配', solutionLink: 'content:"UNION SELECT"; nocase;不区分大小写·flow:to_server仅检测发往服务器的包' },
        { question: '高交互蜜罐和低交互蜜罐各有什么优缺点？', answer: '低交互=安全+易维护但信息少·高交互=信息全但风险高(可能被反控)', solutionLink: '生产环境=低交互蜜罐大规模部署+蜜网隔离区的高交互蜜罐定期复盘' }
    ],
    knowledgeChain: [
        { step: 1, name: '信息收集', desc: 'Nmap端口扫描→指纹识别→社工→渗透测试第一阶段→攻击者画像的最重要一步' },
        { step: 2, name: '漏洞利用', desc: '缓冲区溢出→SQL注入→文件上传→发现漏洞→武器化利用→拿到立足点' },
        { step: 3, name: '纵深防御', desc: '防火墙→IDS/IPS→蜜罐→威胁情报→四道防线层层设防→攻击者突破任一层都被发现' },
        { step: 4, name: '渗透测试工程师·安全研究员', desc: '攻防一体思维→知道怎么攻才能建好防→安全工程师最核心的实战能力' }
    ]
},

// ===== 第五章：安全协议与无线安全 =====
netsec_protocol: { title: '安全协议与无线安全', icon: '📡', course: '网络安全技术', courseId: 'netsec',
    desc: '安全协议是密码学在真实网络通信中的落地实践。从IPsec构建VPN加密隧道、TLS/SSL保障Web通信安全，到WPA2/WPA3守卫无线局域网、PGP/S/MIME加密电子邮件，再到区块链以密码学构建去中心化信任——安全协议让密码学从理论走向应用，是每一位网络安全工程师的必修课。',
    summaryCard: 'IPsec=网络层加密(AH认证/ESP加密+隧道模式)→VPN标配。TLS/SSL=应用层加密(握手认证+对称加密通信)→HTTPS基石→TLS 1.3更快更安全。无线安全：WPA2(四步握手·AES-CCMP)→WPA3(SAE防离线字典攻击+前向安全)。邮件安全：PGP(Web of Trust去中心化)+S/MIME(CA证书链中心化)→端到端加密。区块链安全：哈希链+PoW共识+数字签名→密码学集大成应用。',
    whyLearn: '一句话本质：安全协议=密码学的产品化——再好的加密算法没有协议支撑也只是纸上谈兵。\n场景例子：你访问网银→TLS握手建立安全通道→证书验证保证不是钓鱼网站→AES-GCM加密传输密码→做到机密性和服务器认证。公司远程办公→IPsec VPN建立加密隧道→所有流量被保护。连接咖啡厅WiFi→WPA3保护→隔壁黑客无法窃听。安全协议就是我们每天都在用的网络安全基础设施——不理解它就等于在信息的黑暗森林中裸奔。',
    keyPoints: [
        { id: 'netsec_ipsec', title: 'IPsec与VPN', desc: 'IPsec Internet Protocol Security=IP层安全协议族→提供网络层加密和认证。两大核心协议：①AH认证头Authentication Header→只认证不加密→验证数据完整性和来源→IP协议号51→不能穿越NAT(因为认证包含IP头)→已基本被ESP取代。②ESP封装安全载荷Encapsulating Security Payload→加密+认证→IP协议号50→最常用。两种工作模式：①传输模式Transport Mode→只加密IP数据部分(IP头不变)→端到端通信→主机到主机。②隧道模式Tunnel Mode→加密整个原IP包(新增外部IP头)→网关到网关→VPN的标准模式→隐藏内部网络拓扑。IKE密钥协商：IKEv1(ISAKMP框架·两阶段)→IKEv2(更简洁·抗DoS·支持EAP认证·MOBIKE移动性)→IKEv2+ESP隧道模式=现代IPsec VPN主流。IPsec vs SSL VPN：IPsec=网络层·全流量保护·需要客户端安装→SSL VPN=应用层·浏览器即用·细粒度控制→远程办公趋势从IPsec转向SSL VPN。实战工具：strongSwan(Linux开源IPsec实现)→配置ipsec.conf→定义左右网关+子网+加密算法+密钥→systemctl start strongswan。' },
        { id: 'netsec_tls', title: 'TLS/SSL协议（握手过程、证书链）', desc: 'TLS Transport Layer Security=传输层安全协议→HTTPS的S就是TLS→Web安全基石。握手四个阶段(以TLS 1.2为例)：①Client Hello→客户端生成随机数Random_C→发送支持的加密套件列表(TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256格式：密钥交换_认证_加密_HMAC)→协议版本。②Server Hello→服务端选择加密套件→生成随机数Random_S→发送含公钥的数字证书(X.509)→可选Client Certificate Request。③客户端验证证书链→提取服务端公钥→生成预主密钥Pre-Master Secret→用服务器公钥加密发送→双方根据Random_C+Random_S+Pre-Master计算主密钥Master Secret→派生会话密钥(加密密钥·MAC密钥·IV)。④Change Cipher Spec→双方通知开始加密→发送Finished消息(握手消息的摘要·验证握手未被篡改)。TLS 1.3改进：握手减至1-RTT→去掉RSA密钥交换(无前向安全)→只保留DHE/ECDHE(前向安全)→只保留AEAD加密(AES-GCM/ChaCha20-Poly1305)→0-RTT模式(重连更快)→去掉不安全算法(RC4/MD5/SHA-1)。证书链验证：浏览器内置根CA→验证中间CA证书(根CA签名)→验证终端证书(中间CA签名)→任何一级验证失败→浏览器显示"不安全」→防止中间人伪造证书。' },
        { id: 'netsec_wireless', title: '无线网络安全（WPA2/WPA3）', desc: 'WiFi安全=从WEP→WPA→WPA2→WPA3的进化之旅。WEP(已彻底淘汰)：RC4加密+24位IV→IV太短→几小时即可破解。WPA2(2004至今主流)：AES-CCMP加密→802.1X企业认证→四步握手4-Way Handshake：AP发送ANonce→客户端发送SNonce+MIC→AP发送GTK+MIC→客户端确认。从PMK(Pre-Shared Key或802.1X得出)+ANonce+SNonce+MAC地址→PRF伪随机函数→PTK(成对临时密钥)→加密通信。致命漏洞KRACK(2017)：攻击者重放四步握手的消息3→迫使客户端重置nonce计数器→密钥流重用→可解密部分数据包→WPA2需补丁修复。WPS PIN暴力破解：11位PIN=4+3+3+1校验→实际只有11000种可能→几小时破出→建议关闭WPS。WPA3(2018)：三大革新——①SAE等效同步认证Simultaneous Authentication of Equals→取代PSK→基于Dragonfly密钥交换→防离线字典攻击→即使抓包也无法暴力破解。②前向安全→每个会话独立加密密钥→历史流量不会因密钥泄露被解密。③192位企业级安全→CNSA Suite B标准→政府/军工级。OWE Opportunistic Wireless Encryption：开放网络自动加密→防公共WiFi窃听。' },
        { id: 'netsec_email', title: '电子邮件安全（PGP、S/MIME）', desc: '电子邮件的安全问题：SMTP协议默认明文传输→邮件像明信片一样在互联网上传递→中间服务器都能查看。PGP Pretty Good Privacy(1991 Phil Zimmermann)→混合密码体系：①生成随机对称会话密钥(AES)→②用对称密钥加密邮件体(高效)→③用收件人RSA公钥加密对称密钥(安全分发)→④用发件人RSA私钥签名(勿抵赖)→⑤压缩→⑥Base64编码(邮件只支持ASCII)。PGP信任模型Web of Trust：去中心化→用户互相签名公钥→形成信任网络→「我信任Alice→Alice信任Bob→我间接信任Bob」→灵活性高·不需要CA→适合技术社区·大企业难管理。致命问题：密钥管理复杂·丢失密钥则历史邮件全部无法解密·密钥吊销困难。S/MIME Secure/MIME：基于X.509证书的邮件安全→CA签发邮件证书→企业IT推送证书→Outlook/iOS Mail原生支持→中心化信任·规范化管理→适合企业部署。PGP vs S/MIME：PGP=技术理想主义·个体自由→S/MIME=企业管理现实·中心化管控。攻防角度：PGP易被社会工程学利用(攻击者生成假密钥并取得签名信任)→元数据泄露(邮件头部·收发时间·大小未加密)→加密邮件仍然暴露通信模式。' },
        { id: 'netsec_blockchain', title: '区块链安全', desc: '区块链=密码学技术的集大成应用→哈希链+Merkle树+非对称签名+共识机制+点对点网络。安全基石：①哈希链式结构→每个区块头含前一区块哈希→修改任一区块→所有后继区块哈希全变→全网发现篡改。②Merkle树→交易的哈希逐层计算→根哈希Merkle Root入区块头→SPV轻节点只需校验Merkle Proof(对数复杂度O(log n))验证某交易存在→无需下载全量数据。③数字签名ECDSA→每个交易需要发送方私钥签名→全节点验证公钥→未签名交易无效→防伪造+勿抵赖→私钥泄露=资金丢失→助记词备份=唯一恢复手段。④共识机制→PoW工作量证明(挖矿·SHA-256暴力→约10分钟一个区块)→PoS权益证明(Ethereum转型→质押32ETH成为验证者)→防Sybil攻击(伪造身份·靠资源/质押)。51%攻击：控制全网>50%算力→双花攻击→构建私有分叉链→比主链更长→回滚确认的交易→BTC/ETH极难→小币种需警惕。智能合约安全：Solidity编写→The DAO重入攻击(2016年ETH硬分叉)→整数溢出(SafeMath)→权限漏洞(ownable)→随机数漏洞(链上随机数可被矿工操纵)→智能合约审计=刚需。跨链桥安全：跨链协议的锁仓+销毁/发行机制→跨链桥=攻击高价值目标(Wormhole·Ronin等)→桥是Web3最薄弱的环节。' },
    ],
    keyPatterns: { patterns: ['# TLS 握手流程简化示意\nClient -> Server: ClientHello (Random_C + Cipher Suites)\nServer -> Client: ServerHello (Random_S) + Certificate + ServerHelloDone\nClient -> Server: ClientKeyExchange (PreMaster) + ChangeCipherSpec + Finished\nServer -> Client: ChangeCipherSpec + Finished\n# 之后: 加密应用数据通信\n\n# strongSwan IPsec配置示例\nconn myvpn\n    left=192.168.1.1        # 本端公网IP\n    leftsubnet=10.0.1.0/24  # 本端子网\n    right=192.168.2.1       # 对端公网IP\n    rightsubnet=10.0.2.0/24 # 对端子网\n    ike=aes256-sha256-modp2048 # IKE阶段加密+哈希+DH组\n    esp=aes256-sha256           # ESP阶段加密+哈希\n    auto=start                  # 自动建立隧道'], explanation: '安全协议的学习重点在于理解协议交互流程和密码学如何被应用。TLS握手：关注四个阶段每个消息的作用→ClientHello(发起·声明能力)→ServerHello+证书(选择加密套件·提供身份)→KeyExchange(安全协商密钥)→Finished(验证握手未篡改)。IPsec：区分AH和ESP→隧道模式vs传输模式→IKE密钥协商→strongSwan配置实践。WPA3 SAE=把密码学中Diffie-Hellman精髓应用于WiFi→防离线字典攻击→密码学知识终于落地。所有协议的通关秘诀是画出交互时序图和包封装层次图。' },
    interviewQuestions: [
        { q: 'TLS 1.3相比TLS 1.2做了哪些重大改进？为什么TLS 1.3要移除RSA密钥交换？', answer: 'TLS 1.3重大改进：①握手1-RTT(少了ServerKeyExchange和ChangeCipherSpec)→TLS 1.2需要2-RTT→性能提升50%。②移除所有不安全算法：RSA密钥交换(无前向安全)·RC4·MD5·SHA-1·CBC模式·静态DH→只保留前向安全的DHE/ECDHE+AEAD加密(AES-GCM·ChaCha20-Poly1305)。③0-RTT重连：客户端缓存服务器参数→再次连接时第一个包就可以附带加密数据→速度飞跃→但需防重放攻击。④加密SNI(ESNI/ECH)：TLS 1.2 ClientHello明文发送要访问的域名→中间人/GFW可见→TLS 1.3支持加密SNI→保护用户隐私。⑤简化加密套件：从几十个套件精简为5个基本套件→减少选择困难→降低配置错误风险。移除RSA密钥交换的原因：RSA密钥交换=客户端生成PreMaster→用服务器RSA公钥加密→服务器RSA私钥解密。关键缺陷：无前向安全→服务器RSA私钥一旦泄露→所有历史会话的PreMaster都能被解密→所有历史会话全部暴露。而DHE/ECDHE=每次会话生成临时密钥对→即使长期密钥泄露→历史会话因临时密钥已销毁→无法解密→前向安全。2013年斯诺登事件后行业达成共识→必须前向安全→TLS 1.3强制执行。', examYears: [2022, 2023, 2024] },
        { q: 'WPA2的KRACK攻击是如何实现的？WPA3的SAE为什么能从根本上防范这类攻击？', answer: 'KRACK Key Reinstallation Attack(2017): 利用WPA2四步握手的协议设计缺陷。四步握手消息3(AP→Client: GTK+MIC)→如果客户端收到消息3但ACK丢失→AP重传消息3→客户端接收重传的消息3→安装GTK→重置nonce计数器为0→发送已用过的nonce加密消息4→密钥流重用→攻击者可XOR分析→解密部分数据包。更严重：客户端接收重传消息3并安装→重置重放计数器→重放+重装+解密。解决办法=协议层面修复：客户端跟踪消息3是否已处理→已处理则忽略重传→仅需软件更新非协议重修。WPA3 SAE防KRACK的根本：SAE用零知识证明Dragonfly密钥交换→不需要四步握手→没有nonce重装空间→从根本上去除了重装攻击的协议条件。SAE额外防护：防离线字典攻击(每次尝试需要在线交互→无法抓包后离线爆破)→防前向安全(每次认证生成新密钥→即使密码泄露·历史流量安全)→防降级攻击(强制SAE·不支持WPA2回退)。', examYears: [2023, 2024] },
        { q: '区块链的共识机制(PoW/PoS)和安全模型有什么本质区别？51%攻击的经济学防御原理是什么？', answer: 'PoW工作量证明(BTC)：矿工竞争计算SHA-256→找到满足目标难度的nonce→广播区块→最长链=主链→算力=安全→51%算力可发起双花攻击(在私下构建更长的分叉链·替代主链·回滚交易)。PoS权益证明(ETH2.0)：验证者质押ETH→随机选提案者→验证者投票→经济惩罚(Slashing)→恶意行为者质押金被扣→资本=安全→51%质押量=攻击条件(极其昂贵)。本质区别：PoW安全靠物理算力(电力+ASIC矿机)→PoS安全靠经济资本(质押金)→PoS更环保(无算力竞赛·功耗降99.9%)→但PoW的10年实战验证了安全性。51%攻击经济学防御：攻击BTC需全网51%算力→当前全网算力≈200EH/s→购买等效ASIC矿机需数百亿美元+海量电力→攻击收益(BTC双花获利)<攻击成本→经济不可行→所以从未发生。 小币种：算力低→攻击成本低→曾多次发生51%攻击→交易所增加确认数(>100确认才入账)来防御→经济上降低攻击收益。PoS 51%攻击=需购买/控制51%流通供应→ETH市值>$200B→攻击成本>$100B→更不可能→经济安全=博弈均衡。', examYears: [2024] }
    ],
    relations: ['netsec_crypto', 'netsec_auth', 'netsec_overview'],
    examHighlight: true, examYears: [2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '画出TLS 1.2完整握手时序图，标注每条消息的核心内容和密码学目的。', solution: '①Client→Server: ClientHello=支持加密套件(TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256)+Random_C(32字节)→目的:"我能用什么算法·这是我的随机数"。②Server→Client: ServerHello=选定加密套件+Random_S(32字节)→目的:"我们选这套·这是我的随机数"。Certificate=服务器X.509证书链→目的:"这是我的公钥·CA为我担保"。ServerHelloDone→目的:"我这个阶段的话说完了"。③Client→Server: ClientKeyExchange=用服务器公钥加密的PreMaster(48字节)→目的:"只有服务器能解密·我们共享秘密"。ChangeCipherSpec=开始加密→目的:"下面所有消息都加密"。Finished=握手消息摘要(verify_data)→目的:"验证整场握手没被中间人篡改"。④Server→Client: ChangeCipherSpec=开始加密。Finished=握手消息摘要。会话密钥派生: MasterSecret=PRF(PreMaster,"master secret",Random_C+Random_S)→KeyBlock=PRF(MasterSecret,"key expansion",Random_S+Random_C)→客户端写密钥·服务器写密钥·客户端写MAC·服务器写MAC·客户端IV·服务器IV。', hint: '三个随机数=PreMaster(客户端生成·服务器公钥保护)+Random_C(客户端生成·明文)+Random_S(服务器生成·明文)→三随机数共同派生会话密钥→任一个泄露不影响整体', examYear: '2023网络安全期末' },
        { question: '部署一个IPsec VPN连接总部和分公司，写出strongSwan配置和安全策略。', solution: '总部配置(ipsec.conf)：conn hq-branch→left=总部公网IP·leftsubnet=10.0.1.0/24→right=分公司公网IP·rightsubnet=10.0.2.0/24→ike=aes256-sha256-modp2048→esp=aes256-sha256→auto=start→keyexchange=ikev2。分公司配置对称。安全策略：①预共享密钥(PSK)或证书认证→推荐证书(防PSK暴力破解)。②使用IKEv2(防DoS·MOBIKE支持移动IP切换·更高效)。③Perfect Forward Secrecy→DH组modp2048以上→确保私钥泄露历史会话安全。④限制加密算法→只允许AES-256-GCM+SHA-256→禁止DES/3DES/MD5/SHA-1。⑤防火墙开放UDP 500(IKE)+UDP 4500(NAT-T)+ESP(protocol 50)→其它端口拒绝。⑥Dead Peer Detection=开启→对端宕机自动拆除隧道。⑦日志监控→/var/log/syslog+集中化SIEM→隧道异常告警。⑧定期轮换PSK/证书→证书吊销CRL/OCSP。', hint: 'IPsec VPN=左网关子网↔右网关子网→IKE协商密钥→ESP加密全流量→强密码套件+前向安全=黄金标配', examYear: '2024网络安全期中' }
    ],
    selfTestQuestions: [
        { question: 'TLS握手中ClientHello和ServerHello的作用是什么？', answer: 'ClientHello=客户端发送支持算法+随机数→ServerHello=服务器选定算法+返回随机数+证书', solutionLink: '两个Hello完成算法协商→三个随机数(Client+Server+PreMaster)共同派生会话密钥' },
        { question: 'IPsec的AH和ESP协议有什么区别？', answer: 'AH=只认证不加密·IP协议51·不能过NAT；ESP=加密+认证·IP协议50·隧道模式VPN标配', solutionLink: '实际部署几乎都用ESP隧道模式→AH基本只存在于教材和历史遗留系统' },
        { question: 'WPA3相比WPA2最核心的安全提升是什么？', answer: 'SAE防离线字典攻击→即使抓到握手包也无法离线暴力破解·前向安全→历史会话不被解密', solutionLink: 'SAE=Dragonfly密钥交换→密码不直接参与加密→零知识证明保护' },
        { question: '区块链的51%攻击为什么在经济上不可行？', answer: '攻击成本(设备+电力+Token)>攻击收益(双花金额)→博弈均衡下攻击自毁', solutionLink: 'BTC全网算力>200EH/s→攻击一天的电费数千万刀→双花获利远低攻击成本' }
    ],
    knowledgeChain: [
        { step: 1, name: '安全协议基础', desc: 'TLS握手→IPsec隧道→WPA2/WPA3→密钥协商+加密通信+身份认证三合一→协议是密码学落地的骨架' },
        { step: 2, name: '安全通信架构', desc: 'HTTPS/TLS→Web应用加密→IPsec VPN→远程办公安全→WPA3→无线办公安全→三层全覆盖企业通信安全' },
        { step: 3, name: '密码学工程化', desc: 'PGP邮件加密→区块链DeFi→安全协议深度定制→密码学从理论走向产品→工程落地能力' },
        { step: 4, name: '网络安全工程师·密码学工程师', desc: '掌握TLS/IPsec/WPA3=基础设施安全→PKI/证书体系=互联网信任基石→协议安全=高薪核心能力' }
    ]
}

};

// ========== 网站设计与管理 知识详情数据 ==========
var knowledgeDataWebmgt = {

webmgt_basics: { title: '网站建设基础', icon: '🌐', course: '网站设计与管理', courseId: 'webmgt',
    desc: '网站建设基础是开启建站之旅的第一步。从理解网站的不同类型（企业站、电商站、博客、门户），到掌握完整的建站流程（策划→设计→开发→测试→上线→运维），再到理清前端与后端的分工协作，最后认识常见建站技术栈——这一章帮你建立起网站开发的全局视野。',
    summaryCard: '网站类型：企业站(展示品牌·产品+联系方式)→电商站(商品展示·购物车·支付)→博客(内容发布·时间线)→门户(信息聚合·多频道)。建站流程六步走：策划(需求+目标用户分析)→设计(原型图+UI)→开发(前端页面+后端功能)→测试(功能·兼容·性能)→上线(域名解析+服务器部署)→运维(监控·备份·更新)。前端=用户看到的(HTML+CSS+JS)，后端=服务器端的逻辑(数据库·API·业务)。建站技术栈：LAMP(Linux+Apache+MySQL+PHP·经典老牌)、MEAN(MongoDB+Express+Angular+Node.js·全栈JS)、JAMstack(JavaScript+APIs+Markup·现代静态站)。',
    whyLearn: '一句话本质：网站建设=把想法变成网页的完整工程——从"我想要一个网站"到"网站上线可访问"的全流程。\\n场景例子：你是一个创业者，想为自己的奶茶店做一个官网→你需要判断做什么类型的站(企业展示站)→找人或者自己做(策划→设计→开发→测试→上线)→选技术栈(LAMP稳还是MEAN新？)→后续还需要SEO推广和维护。一个完整建站流程的背后，涉及的是项目管理的思维链。',
    keyPoints: [
        { id: 'webmgt_site_types', title: '网站的类型（企业站、电商站、博客、门户）', desc: '①企业站/品牌官网——展示企业形象+产品/服务+联系方式→静态页面为主→注重设计感和品牌叙事→通常5-10页。②电商站——在线购物平台→商品展示+购物车+支付+订单管理+物流→需要后台商品管理和用户系统。③博客/个人站——内容发布为主→文章列表(时间线)+分类标签+评论→WordPress经典应用→用于SEO引流和个人品牌。④门户站——多频道信息聚合(新闻·体育·财经·娱乐)→海量内容管理+个性化推荐→新浪/网易为代表→需要CMS和编辑团队。⑤新兴类型：SaaS产品站(注册·定价·试用)、社区/论坛(Discourse)、单页应用SPA。选择网站类型的依据=你希望通过网站达成什么目标。' },
        { id: 'webmgt_build_process', title: '网站建设流程（策划→设计→开发→测试→上线→运维）', desc: '①策划(Planning)——明确目标·定位用户·竞品分析→输出需求文档+站点地图→确定域名和主机方案。②设计(Design)——线框图→高保真UI设计图(Figma/Sketch)→颜色+字体+图标+组件库→设计走查确认。③开发(Development)——前端HTML/CSS/JS写页面→后端搭建CMS或自研→数据库设计→功能模块开发→前后端联调。④测试(Testing)——功能测试→兼容性测试→性能测试→安全测试。⑤上线(Deployment)——域名解析→SSL证书→服务器部署→CDN加速→搜索引擎提交。⑥运维(Maintenance)——日常监控→内容更新→安全补丁→数据库备份→SEO优化→不断迭代。核心原则：永远是「先上线再迭代"——没有完美的初版·快速发布·持续改进。' },
        { id: 'webmgt_frontend_backend', title: '前端与后端的分工', desc: '前端(Frontend)=用户能看到的和交互的一切。三剑客：HTML(骨架·内容结构)→CSS(皮肤·样式和布局)→JavaScript(肌肉·交互逻辑和数据处理)。前端框架：Vue.js/React/Angular→组件化开发+SPA单页应用。响应式设计：同一套代码适配手机·平板·桌面(CSS Media Query)。后端(Backend)=服务器端看不见的逻辑。常见语言：PHP(WordPress·全球80%网站)、Node.js(全栈JS·高并发)、Python(Django/Flask)、Java(Spring·企业级)。数据库：MySQL(关系型)、MongoDB(文档型)、Redis(缓存)。前后端协作：API接口(REST/GraphQL)→前端发请求→后端处理返回JSON数据→前端渲染。全栈(Full Stack)=前后端都能做→一人搞定整个网站。' },
        { id: 'webmgt_tech_stacks', title: '常见的建站技术栈（LAMP、MEAN、JAMstack）', desc: '①LAMP=Linux+Apache+MySQL+PHP→最经典的Web技术栈→WordPress/Drupal/Joomla都跑在LAMP上→成熟稳定·社区庞大·主机广泛支持·适合传统CMS站。②MEAN=MongoDB+Express.js+Angular+Node.js→全栈JavaScript→前后端都用JS(一套语言打天下)→高并发·实时应用→适合SPA和社交App类网站。③JAMstack=JavaScript+APIs+Markup→现代静态网站架构：构建时生成纯HTML→托管在CDN→API动态数据通过JS在客户端拉取→超快·安全·低成本→适合博客·文档站·营销页。选技术栈原则：项目规模、团队技能、性能需求、维护成本。' }
    ],
    keyPatterns: { patterns: ['LAMP = Linux + Apache + MySQL + PHP', 'MEAN = MongoDB + Express + Angular + Node.js', 'JAMstack = JavaScript + APIs + Markup', 'CMS = Content Management System', 'SPA = Single Page Application', 'SEO = Search Engine Optimization'], explanation: '网站建设领域大量使用技术栈缩写。记住每个缩写的组成部分，是理解不同技术方案优劣的关键。LAMP是经典老牌(像一辆可靠的老爷车)，MEAN是全栈JS(像一辆跑车)，JAMstack是现代极简(像一辆电动车)——不同场景选不同车。' },
    interviewQuestions: [
        { q: '请说明前端与后端的分工，并举例说明一个用户登录功能的前后端是如何协作的。', answer: '前端负责：①登录表单UI(输入框+按钮+错误提示)。②表单验证(邮箱格式·密码非空)。③发送AJAX/POST请求到后端API(/api/login)。④根据后端返回结果跳转(成功→首页·失败→显示错误)。后端负责：①接收请求验证参数。②查询数据库验证用户名密码(密码要加盐哈希比对)。③生成Session/Token(JWT)。④返回登录结果(成功+token+用户信息or失败+错误信息)。协作流程：用户在浏览器输入邮箱密码→点击登录→前端JS拦截表单提交→发送POST请求→后端处理→返回JSON→前端根据JSON更新页面。', examYears: [2022, 2023, 2024] },
        { q: '对比LAMP和JAMstack两种建站方案，分析各自的优缺点和适用场景。', answer: 'LAMP优点：①成熟稳定·社区庞大·文档丰富。②WordPress生态强大→主题+插件几乎能实现任何功能。③虚拟主机广泛支持·成本低。LAMP缺点：①PHP性能瓶颈(但PHP8.0已大幅提升)。②动态请求每次都要查数据库→高并发需加缓存。③安全性依赖频繁更新和配置。JAMstack优点：①静态文件部署CDN→加载极快·几乎不宕机。②安全性高(无服务器·无数据库暴露)。③Git工作流·自动化部署。JAMstack缺点：①动态功能需要第三方API。②不适合实时性强的应用。③需要前端构建工具。适用场景：LAMP→传统企业站·电商·博客。JAMstack→营销落地页·技术文档·个人博客。', examYears: [2023, 2024] },
        { q: '从零开始搭建一个企业官网，完整的建设流程是怎样的？每个阶段的关键输出是什么？', answer: '策划阶段(输出需求文档)：和客户沟通→明确目标人群·核心功能·参考网站→确定域名和服务器方案→输出站点地图。设计阶段(输出设计稿)：线框图→UI设计(Figma)→客户确认→输出设计规范。开发阶段(输出可预览网站)：前端切图→后端搭建CMS→填充内容→前后端联调→本地预览。测试阶段(输出测试报告)：功能测试清单→多浏览器多设备测试→性能测试→安全扫描→Bug修复。上线阶段(网站正式可访问)：购买域名→购买主机→DNS解析→部署代码→配置SSL证书→配置CDN→提交搜索引擎收录。运维阶段(输出运维日志)：监控在线率→内容更新→安全补丁→备份(代码+数据库→异地存储)→数据分析。', examYears: [2021, 2023] }
    ],
    relations: ['webmgt_cms', 'webmgt_hosting', 'webmgt_seo'],
    examHighlight: true, examYears: [2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '某传统企业想做一个展示型官网，预算有限。请推荐建站方案并说明理由。', solution: '推荐方案：WordPress + 付费主题 + 虚拟主机(如阿里云轻量)。理由：①WordPress免费开源·零授权费。②成熟的商业主题(如Astra/Divi)→拖拽式可视化编辑→非技术人员也能维护。③虚拟主机≈几百元/年→一键安装WordPress。④SEO插件(Yoast/Rank Math)免费→基础SEO省成本。⑤后期扩展方便(加插件实现预约·留言·邮件订阅)。总成本≈域名(几十元/年)+主机(几百元/年)+主题(几百元一次性)=首年不超过1000元。对比自研开发：需要前端+后端+UI设计≈几万到几十万→企业站不值得自研。', hint: 'CMS方案=省钱省时+功能完备，WordPress是展示型网站的首选', examYear: '2022网站设计期末' },
        { question: '你在浏览器输入URL到看到完整页面，背后发生了哪些技术步骤？请从前后端协作的角度完整描述。', solution: '①DNS解析：浏览器查DNS缓存→系统hosts→路由器缓存→ISP的DNS服务器→根域名服务器→获得目标IP。②TCP连接：浏览器和目标服务器建立TCP连接(三次握手)。③HTTPS握手(TLS)：验证证书→协商加密算法→生成会话密钥。④HTTP请求：浏览器发送GET请求(请求行+Headers+Cookies)。⑤后端处理：Web服务器(Nginx/Apache)接收→如果是静态文件→直接返回→如果是动态请求→交给应用(PHP/Node.js)→查询数据库→拼接HTML页面。⑥HTTP响应：服务器返回响应(200 OK+HTML文档)。⑦浏览器渲染：解析HTML→构建DOM树→解析CSS→构建CSSOM树→合成渲染树→布局→绘制→JavaScript执行。⑧五个角色协同：浏览器、DNS系统、Web服务器、应用服务器、数据库。', hint: '一次网页访问=DNS+TCP+TLS+HTTP+后端处理+浏览器渲染六个阶段', examYear: '2023网站设计期中' },
        { question: '为一个奶茶连锁店设计一个包含在线点单功能的网站。分析你需要什么类型的网站，并设计技术方案。', solution: '网站类型：企业品牌站(展示品牌+门店+联系方式)+轻量电商(在线点单)的混合型。技术方案：方案一(LAMP系)→WordPress+WooCommerce插件→安装餐饮外卖主题→配置菜品+支付(微信/支付宝插件)→建设周期≈1周。方案二(自研)→前端Vue.js移动端H5→后端Node.js+MySQL→微信支付API对接→门店后台管理系统→建设周期≈4-6周。推荐方案一：奶茶连锁用WordPress+WooCommerce+本地支付插件→上线快·维护成本低→省下的时间用在产品研发和门店运营上。', hint: '小品牌优先选MVP快速上线方案，WordPress+插件生态足够灵活', examYear: '2024网站设计期末' }
    ],
    selfTestQuestions: [
        { question: 'LAMP技术栈的四个字母分别代表什么？', answer: 'L=Linux操作系统、A=Apache Web服务器、M=MySQL数据库、P=PHP编程语言。', solutionLink: 'LAMP=Linux+Apache+MySQL+PHP，互联网最经典的技术栈组合' },
        { question: '响应式设计和自适应设计的区别是什么？', answer: '响应式(Responsive)用CSS Media Query动态适配屏幕宽度；自适应(Adaptive)为特定宽度设计多个固定布局。响应式更灵活，自适应性能更优。', solutionLink: '响应式=一个设计适配所有屏幕，自适应=为手机/平板/桌面分别设计' },
        { question: '静态网站和动态网站的本质区别是什么？', answer: '静态站页面内容固定不变(每个用户看到一样)，每次修改需要改HTML→JAMstack在此基础上加了API和构建流程。动态站根据用户请求实时生成HTML(WP从数据库拿文章数据拼成页面)。', solutionLink: '静态=预生成HTML文件，动态=请求时实时生成——动态更灵活但静态更快' },
        { question: '前端开发三剑客HTML、CSS、JS的职责分别是什么？', answer: 'HTML负责内容结构(骨架)、CSS负责视觉样式(皮肤)、JavaScript负责交互行为(肌肉)。三者分工明确·各司其职。', solutionLink: 'HTML=骨架·CSS=皮肤·JS=肌肉→三者协作构成网页' }
    ],
    knowledgeChain: [
        { step: 1, name: '网站定位', desc: '企业站→电商站→博客→门户→了解网站类型→明确建站目标→选择最适合的形式' },
        { step: 2, name: '建站实施', desc: '策划→设计→开发→测试→上线→运维→六步流程+前后端协作+技术栈选择→从想法到上线' },
        { step: 3, name: '技术选型', desc: 'LAMP(经典稳定)→MEAN(全栈JS)→JAMstack(现代快速)→根据需求选择→匹配团队技能' },
        { step: 4, name: '前端开发→全栈工程师→产品经理', desc: '从了解网站类型→掌握建站流程→技术选型→全局架构能力=建站全流程掌控者' }
    ]
},

webmgt_cms: { title: 'CMS内容管理系统', icon: '📝', course: '网站设计与管理', courseId: 'webmgt',
    desc: 'CMS内容管理系统是网站建设的革命者——它让不懂代码的人也能创建和管理网站。本章以WordPress为核心，从CMS的基本概念到安装配置，再到主题自定义和插件生态系统，最后深入内容发布与管理——学完你就能独立搭建一个功能完备的网站。',
    summaryCard: 'CMS=Content Management System=内容管理系统→让非技术人员也能管理网站内容。WordPress(WP)全球43%网站使用率→PHP+MySQL架构→主题(Themes)控制外观·插件(Plugins)扩展功能·文章(Posts)+页面(Pages)承载内容。安装流程：域名+主机→上传WordPress→创建数据库→运行安装向导→登录后台。主题：免费(WordPress官方库5000+)+付费(Astra/GeneratePress)→定制器实时预览→子主题继承定制。必备插件：SEO(Yoast/Rank Math)+安全(Wordfence)+缓存(WP Rocket)+表单(Contact Form 7)。内容管理：分类(大类)+标签(小标签)→好的分类结构=好的SEO基础。',
    whyLearn: '一句话本质：CMS=内容管理的"傻瓜相机"——你不是摄影师也能拍出好照片，你不是程序员也能搭建专业网站。\\n场景例子：你想做一个美食博客→安装WordPress→选一个美食主题→装上SEO插件→创建分类(中餐·西餐·甜点)→发文章→配上美食图片→你的博客就上线了！如果哪天你想加个邮件订阅功能→装个插件就行。你想换主题→后台一键切换→内容不变·改头换面。CMS的精髓就是「关注内容，技术交给系统"。',
    keyPoints: [
        { id: 'webmgt_cms_concept', title: 'CMS的基本概念与工作原理', desc: 'CMS=Content Management System内容管理系统→把网站内容和网站程序分离。传统建站：写HTML文件→每次改内容要改代码→麻烦。CMS模式：内容存在数据库→管理员在后台填表单→CMS自动生成HTML→零代码改内容。CMS三大组成部分：①内容管理后台(所见即所得编辑器)→②模板引擎(主题系统→数据+模板=输出HTML)→③数据库(MySQL存储文章·设置·用户信息)。CMS优势：无需编程知识·多人协作编辑·版本管理·定时发布·工作流审批。主流CMS：WordPress(全球43%·博客/企业站)、Drupal(高灵活性·政府/高校)、Joomla(中间地带)、Shopify(电商SaaS)、Ghost(纯写作·Node.js)。CMS工作原理=用户请求→Web服务器接收→URL重写规则匹配→交给CMS入口文件→解析URL→查数据库→找到对应文章→加载主题模板→填充内容→输出完整HTML→返回浏览器。' },
        { id: 'webmgt_wordpress', title: 'WordPress安装与配置', desc: 'WordPress安装有两种方式：①自动安装——主流主机(Cpanel/宝塔)内置WordPress一键安装→填写网站名+用户名密码→秒装完成→推荐新手。②手动安装——下载(wordpress.org)→解压上传到主机(通过FTP或文件管理器)→创建MySQL数据库(记下数据库名·用户名·密码·主机)→浏览器访问域名→自动跳转安装向导→填写数据库信息→填写站点标题+管理员账号→安装完成→登录后台(wp-admin)。安装后的基础配置：①设置→常规→站点标题+副标题+时区(上海·UTC+8)。②设置→固定链接→改为/%postname%/(SEO友好URL)。③设置→讨论→评论设置。④用户→管理员→修改密码(强密码+两步验证)。⑤外观→主题→安装喜欢的主题。环境要求：PHP 7.4+(推荐PHP 8.0+)、MySQL 5.7+(推荐MySQL 8.0+)、HTTPS支持。' },
        { id: 'webmgt_theme', title: '主题选择与自定义', desc: 'WordPress主题=网站的外观模板→决定网站的布局·颜色·字体·整体风格。免费主题：官方主题库(5000+)→搜索·预览·一键安装。推荐：GeneratePress(轻量·快速·可定制)、Astra(功能多·模板库丰富)、Kadence(现代·性能好)。付费主题=几十到几百美元→更精美的设计+更多模板+技术支持。ThemeForest是最大付费主题市场。子主题(Child Theme)：不直接修改父主题→创建子主题继承父主题→只在子主题中修改→父主题更新不影响你的定制→专业做法。自定义方式：①外观→自定义(实时预览修改)。②页面构建器：Elementor(拖拽式·最流行·免费版够用)+Gutenberg(WP内置·区块编辑)。③自定义CSS：外观→额外CSS。主题选择原则：①性能(加载速度)→轻量主题优先。②移动响应(移动优先)。③可定制性。④更新频率。⑤SEO友好度。' },
        { id: 'webmgt_plugins', title: '插件管理（SEO插件、安全插件、缓存插件）', desc: 'WordPress插件=功能模块→可以随时安装·激活·停用·删除→扩展网站功能。官方插件库60000+插件。必备插件清单：①SEO插件：Yoast SEO(最流行→内容分析·XML站点地图·Meta标签)→Rank Math(新兴·功能更强免费版)。②安全插件：Wordfence(防火墙+恶意软件扫描+登录保护+双重认证)→Sucuri(网站应用防火墙)。③缓存插件：WP Rocket(付费·最好用·一键优化)→W3 Total Cache(免费)→LiteSpeed Cache(LiteSpeed服务器·必装)。④备份插件：UpdraftPlus(定时自动备份到云端·免费)。⑤表单插件：Contact Form 7(经典免费·短代码)→WPForms(拖拽建表单)。⑥性能优化：Smush(图片压缩·WebP转换)、Autoptimize(合并压缩CSS/JS)。插件管理原则：①不要装太多插件→性能开销和安全风险。②用不到的插件马上删除。③插件更新要及时。④同类功能只装一个。' },
        { id: 'webmgt_content_mgmt', title: '内容发布与管理（文章、页面、分类、标签）', desc: 'WordPress内容核心=文章Posts+页面Pages+分类Categories+标签Tags。文章(Posts)：时间线内容→按发布时间倒序排列→适合博客新闻→有分类和标签→出现在RSS和首页文章流中。页面(Pages)：静态内容→不受时间影响→无分类标签→适合关于我们·联系我们·服务介绍等→层级结构(父页面+子页面)。文章vs页面：文章有时效性+有分类+参与RSS+可评论→页面是永久性+无分类+一般不可评论。分类(Categories)：大方向分类→层级结构(父分类+子分类)→文章通常属于一个主分类→例：美食博客→中餐(江南菜·川菜)+西餐(法餐·意餐)。标签(Tags)：具体关键词→非层级→一篇文章可多个标签→例：分类=中餐·标签=宫保鸡丁·川菜·鸡肉。内容编辑：古腾堡编辑器(WP 5.0+内置·区块Block概念)→区块可拖拽排序→可视化所见即所得。固定链接优化：设置→/%postname%/(文章名)→英文或拼音URL→不要用日期。' }
    ],
    keyPatterns: { patterns: ['CMS = Content Management System', 'WP = WordPress', 'SEO = Search Engine Optimization', 'CDN = Content Delivery Network', 'FTP = File Transfer Protocol', 'SSL = Secure Sockets Layer'], explanation: 'CMS领域术语涉及建站技术和网络基础。CMS=核心概念；WP=最重要的CMS系统；SEO=内容管理和优化的目标；CDN/SSL/FTP=网站运营基础设施。' },
    interviewQuestions: [
        { q: 'WordPress中文章(Post)和页面(Page)有什么区别？各适用于什么场景？', answer: '文章(Post)：①按时间倒序排列→适合动态更新的内容(博客·新闻·公告)。②有分类和标签→方便内容组织和检索。③出现在RSS订阅和首页文章流中。④默认支持评论。⑤作者+发布时间元数据。页面(Page)：①永久性·不按时间排列→适合固定内容(关于我们·服务介绍·隐私政策)。②没有分类和标签→靠菜单和链接导航。③支持父子页面层级→可创建嵌套结构。④一般不支持评论。⑤不参与RSS。选择标准：内容是持续更新的？→用文章。内容是一次性的参考信息？→用页面。', examYears: [2022, 2023] },
        { q: '安装WordPress的最低环境要求是什么？为什么推荐使用HTTPS？', answer: '最低要求：①PHP 7.4+(推荐PHP 8.0+→更快·更安全)。②MySQL 5.7+(推荐MySQL 8.0+或MariaDB 10.3+)。③HTTPS支持(SSL证书)。④Web服务器：Apache或Nginx。HTTPS重要性：①数据加密→表单不被中间人窃听。②SEO排名信号→Google明确将HTTPS作为排名因素。③浏览器信任→HTTP站被标记"不安全"。④现代功能依赖→HTTP/2+PWA都要求HTTPS。', examYears: [2021, 2024] },
        { q: '为什么要使用WordPress子主题(Child Theme)而不是直接修改父主题？', answer: '子主题=继承父主题所有功能→只覆盖你想修改的部分→父主题更新不丢失自定义。不用子主题的风险：①父主题更新→你直接修改的所有文件被覆盖→全部自定义丢失。②安全→父主题修复漏洞要更新→不更新=不安全·更新=丢失修改→两难。子主题做法：①创建子主题文件夹→②创建style.css(声明Template)→③创建functions.php→④想改模板→从父主题复制到子主题修改→WordPress优先加载子主题文件。', examYears: [2023, 2024] }
    ],
    relations: ['webmgt_basics', 'webmgt_hosting', 'webmgt_seo'],
    examHighlight: true, examYears: [2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '你要用WordPress搭建一个咖啡店官网，需要展示菜单、门店位置和顾客留言功能。请设计你的主题和插件方案。', solution: '主题：选Astra免费版→安装"咖啡店"初始模板→自动导入布局+图片→替换成自己的内容。插件：①美食菜单展示→WP Food Manager(菜品分类+价格+图片)。②门店位置→WP Google Maps(显示门店地图+导航)。③顾客留言→WPForms Lite(创建留言表单→提交后发邮件通知)。④SEO→Yoast SEO。⑤缓存→LiteSpeed Cache。⑥安全→Wordfence。总费用：主题免费+所有插件免费版→零额外成本→只需域名+主机费用。CMS核心价值=建站者交付后客户能自己维护内容。', hint: 'CMS的核心价值=建站者交付后客户能自己维护内容——选对主题和插件组合', examYear: '2023网站设计期末' },
        { question: 'WordPress网站突然变慢，你该如何排查和优化？列出排查步骤和优化方案。', solution: '排查步骤：①测速工具：PageSpeed Insights、GTmetrix→看具体哪些慢。②检查插件：依次停用插件→测试速度→找到拖慢的插件。③检查主题：切换到默认主题→大幅变快=主题太重。④检查托管：虚拟主机超卖→测试CPU/内存使用率。优化方案：①图片优化→Smush压缩+WebP转换→图片占网页体积60%+。②缓存→WP Rocket/W3 Total Cache→页面缓存+数据库优化。③CDN→Cloudflare免费→全球节点加速。④数据库优化→WP-Optimize清理。⑤PHP升级到8.0+。⑥懒加载→图片和视频按需加载。', hint: '网站慢排查=工具诊断→逐项优化→缓存+CDN+图片压缩三件套解决问题', examYear: '2024网站设计期中' },
        { question: '对比Yoast SEO和Rank Math两大SEO插件，分析各自优缺点并给出推荐。', solution: 'Yoast SEO：优点→①市场占有率最高·社区最大。②内容分析功能(可读性+关键词密度)。③XML Sitemap自动生成。④Schema结构化数据支持。缺点→①免费版功能有限(只能设一个关键词)。②广告比较多。Rank Math：优点→①免费版功能远超Yoast(多关键词优化·404监控·链接计数器)。②界面更现代。③和Google Search Console集成。④内置Schema生成器更灵活。⑤性能更轻量。缺点→①相对新(2018年发布)→社区不如Yoast大。②部分高级功能需Pro版。推荐：新手→Yoast(社区大·教程多)。有一定经验→Rank Math(功能强·性价比高)。', hint: 'SEO插件=内容和搜索引擎之间的翻译官→选哪个不重要·用好才重要', examYear: '2024网站设计期末' }
    ],
    selfTestQuestions: [
        { question: 'CMS的全称是什么？它的核心价值是什么？', answer: 'Content Management System内容管理系统。核心价值=让不懂代码的人也能创建和管理网站内容，将内容与程序分离。', solutionLink: 'CMS=内容管理系统的三要素：后台编辑器+模板引擎+数据库' },
        { question: 'WordPress中分类(Category)和标签(Tag)的区别是什么？', answer: '分类=大方向·层级结构·一篇文章通常一个主分类；标签=具体关键词·非层级·一篇文章可多个标签。分类像书的大章节，标签像书的索引关键词。', solutionLink: '分类=章节(层级·大方向)，标签=索引(扁平·关键词)' },
        { question: '安装WordPress前需要准备哪三样东西？', answer: '域名、主机(虚拟主机或服务器)、MySQL数据库。三者齐备+WordPress安装包=完整安装环境。', solutionLink: '域名+主机+数据库=WordPress安装三件套' },
        { question: '为什么要用子主题(Child Theme)？', answer: '子主题继承父主题所有功能，你的自定义修改不会被父主题更新覆盖。不用于主题=父主题更新时自定义全部丢失。', solutionLink: '子主题=安全网，父主题随便更新，你的定制纹丝不动' }
    ],
    knowledgeChain: [
        { step: 1, name: 'CMS入门', desc: 'CMS概念→内容与程序分离→WordPress安装配置→从零到拥有一个网站后台' },
        { step: 2, name: '模块化管理', desc: '主题(外观)+插件(功能)+内容(文章/页面)→三大组件各司其职→灵活拼装' },
        { step: 3, name: '实战运营', desc: 'SEO插件驱动流量→安全插件守护网站→缓存插件加速访问→备份插件保障数据→网站运营闭环' },
        { step: 4, name: 'WordPress开发者→网站运营→全栈建站', desc: '掌握CMS=快速建站能力→WordPress生态=海量客户需求→最快变现的建站技能' }
    ]
},

webmgt_hosting: { title: '域名与主机管理', icon: '🖥️', course: '网站设计与管理', courseId: 'webmgt',
    desc: '域名和主机是网站的两个物理基石——域名是门牌号，让用户能找到你；主机是房子，存放网站的所有内容。本章从域名注册到DNS解析，从虚拟主机选择到FTP文件管理，再到国内特色的备案流程——掌握这些，你才算真正拥有一个网站。',
    summaryCard: '域名=网站的门牌号(URL)=可读的网络地址→注册(阿里云/GoDaddy)→实名认证→DNS解析配置。DNS=Domain Name System域名系统→A记录(域名→IPv4)+CNAME(别名→域名)+MX(邮件)+NS(域名服务器)。主机类型：共享主机(多人共用·便宜·适合小站)→VPS(虚拟专用服务器·独立资源·可定制)→云服务器(ECS·弹性伸缩·按需付费)→独立服务器(整台机器·性能最强·最贵)。FTP=File Transfer Protocol→上传网站文件到服务器(FileZilla客户端)。备案=国内服务器必须→ICP备案(工信部)→流程20天左右→国外免备案。',
    whyLearn: '一句话本质：域名+主机=网站的物理存在——没有它们，你的精美网站永远只在电脑本地文件夹里。\\n场景例子：你做好了网站→现在要让它能被全世界访问→①先去阿里云花几十块注册yourdomain.com→②买一个虚拟主机(学生价几百块/年)→③在域名后台添加A记录解析指向你的主机IP→④用FTP把网站文件上传到主机→⑤等DNS生效(几分钟到几小时)→⑥在浏览器输入yourdomain.com→你的网站上线了！这六个步骤的背后是DNS、IP、服务器、FTP四大基础概念在运作。',
    keyPoints: [
        { id: 'webmgt_domain', title: '域名的基本概念与注册流程', desc: '域名=IP地址的别名→把142.250.180.14变成google.com→人类可读。域名结构(从右到左)：根域(.)→顶级域(TLD→.com商用·.org组织·.cn中国)→二级域(yourname→你注册的部分)→子域(www/blog/shop→可自由创建)。域名注册流程：①在注册商搜索想要的域名→②加入购物车→③填写实名信息→④支付→⑤完成注册→⑥设置DNS服务器。选域名原则：简短好记(≤15个字符)→好拼(避免数字·连字符)→品牌相关→后缀首选.com+辅选.cn。域名生命周期：注册(1-10年)→到期续费→宽限期(30-45天)→赎回期(30天·非常贵)→删除期(5天→任人抢注)。设置域名自动续费非常重要→忘了续费=网站下线+邮箱失效+域名可能被抢注。' },
        { id: 'webmgt_dns', title: 'DNS解析原理（A记录、CNAME、MX记录、NS记录）', desc: 'DNS=互联网的电话簿→把域名翻译成IP地址→浏览器才能找到服务器。解析过程：浏览器→本地DNS缓存→操作系统hosts→路由器DNS缓存→ISP的DNS服务器→根DNS服务器→.com顶级域服务器→权威DNS服务器→返回IP地址。常用DNS记录类型：①A记录→域名→IPv4地址→最常用·网站最基础记录。②AAAA记录→域名→IPv6地址。③CNAME→别名指向另一个域名→一般指向CDN域名。④MX(Mail Exchange)→邮件服务器(优先级数字越小越优先)→负责接收邮件。⑤TXT→文本记录→常用于SPF(防邮件伪造)+DKIM+域名验证。⑥NS(Name Server)→指定负责解析的DNS服务器。TTL(Time To Live)=DNS缓存时间(秒)→短的=解析生效快·长的=缓存久但改IP要等。' },
        { id: 'webmgt_hosting_types', title: '虚拟主机与云服务器（共享主机、VPS、云服务器ECS）', desc: '四种主机类型从低到高：①共享主机Shared Hosting——几十个网站共用一台服务器→共享CPU·内存·带宽→最便宜(几十到几百元/年)→适合个人博客·小企业站→缺点=邻居网站被攻击你也受影响。②VPS虚拟专用服务器——一台物理机虚拟成多个VPS→每个VPS都有独立资源(你买多少就是多少)→200-1000元/年→有root权限·可自己安装软件→适合中小型网站。③云服务器ECS(Elastic Compute Server)——阿里云/腾讯云/AWS→按需购买·弹性伸缩→按小时/月计费→适合中大网站·电商·需要高可用。④独立服务器Dedicated Server——整台物理机都是你的→最强性能→价格高→适合大型网站·高并发。选购关键参数：CPU·内存·存储(SSD比机械盘快10倍)·带宽·月流量·机房位置(离用户越近越快)。面板：cPanel(付费·功能全)·宝塔面板(免费·中文·一键LNMP/LAMP+SSL)。' },
        { id: 'webmgt_ftp', title: 'FTP文件上传与管理', desc: 'FTP=File Transfer Protocol文件传输协议→把本地电脑的文件上传到远程服务器。FTP客户端：FileZilla(免费·开源·跨平台·最流行)→WinSCP(Windows专用·SFTP支持好)。连接信息：主机地址或IP、用户名+密码、端口(FTP→21·SFTP→22)。FTP vs SFTP：FTP明文传输(不安全)→SFTP(SSH加密通道→安全·推荐)。文件权限：Linux服务器→文件夹755(rwxr-xr-x)→文件644(rw-r--r--)→wp-config.php可设600更安全。Git部署(现代方式)：本地push到GitHub→服务器pull→自动化部署→比FTP专业。' },
        { id: 'webmgt_icp', title: '网站备案流程', desc: '网站备案=中国法律要求→放在国内服务器的网站必须备案(ICP备案)→否则无法访问。不备案的解决方案：①用香港/国外服务器(免备案·延迟高一些)→②用已备案的二级域名。备案流程(以阿里云为例)：①准备材料——身份证·域名证书·主办单位证件→②登录阿里云备案系统→填写主体信息(个人还是企业)→③填写网站信息→④上传证件照片+真人核验→⑤阿里云初审(1-2天)→⑥提交通信管理局(审核20个工作日内)→⑦审核通过→获取ICP备案号→⑧网站底部添加备案号。公安备案：ICP备案通过后→还需公安部备案。备案期间网站必须关闭→备案通过才能上线。个人备案限制：不能做电商、不能做论坛→只能做非商业展示。总时间≈1个月左右。' }
    ],
    keyPatterns: { patterns: ['DNS = Domain Name System', 'FTP = File Transfer Protocol', 'SFTP = SSH File Transfer Protocol', 'VPS = Virtual Private Server', 'ECS = Elastic Compute Server', 'ICP = Internet Content Provider', 'TTL = Time To Live'], explanation: '域名和主机管理涉及大量网络基础设施术语。DNS=互联网电话号码本→域名到IP；FTP=网站文件和服务器之间的"快递员"；VPS/ECS=不同档次的"服务器房子"；ICP备案=中国特色的"网站户口"。' },
    interviewQuestions: [
        { q: '用户在浏览器输入URL到看到网页，DNS在其中扮演什么角色？请描述完整的DNS解析过程。', answer: 'DNS角色=把人类可读的域名翻译成机器可读的IP地址→没有DNS，你只能记IP地址访问网站。完整解析过程：①浏览器输入域名→先检查浏览器DNS缓存。②缓存未命中→检查操作系统hosts文件。③hosts也没有→向本地DNS服务器发起递归查询。④本地DNS服务器查自身缓存→未命中→向根DNS服务器发起请求。⑤根DNS返回.com顶级域的DNS服务器地址。⑥本地DNS向.com顶级DNS服务器请求→返回域名的权威DNS服务器。⑦本地DNS向权威DNS请求A记录→返回IP地址→本地DNS缓存→返回给浏览器→浏览器拿到IP→开始TCP连接。整个过程对用户透明→只感觉到几毫秒的DNS查询延迟。', examYears: [2021, 2022, 2023] },
        { q: '共享主机、VPS和云服务器ECS三者有什么区别？从性能、价格、适用场景三个维度对比。', answer: '共享主机：性能→低(多人共享资源·邻居影响)→价格→最低(几十到几百元/年)→适用→个人博客·小企业站(日PV<5000)。VPS：性能→中等(独立分配资源)→价格→中等(几百到几千元/年)→适用→中型网站·需定制环境(日PV 5000-50000)。云服务器ECS：性能→高(弹性伸缩+负载均衡+高可用)→价格→按需计费(几百到几万/月)→适用→电商网站·SaaS平台。补充维度：①管理难度——共享(主机商全管)+VPS(自己管理)+ECS(云平台工具更多)。②可定制性——共享(受限)+VPS(完全自由)+ECS(完全自由+云原生)。③安全性——共享(邻居影响)+VPS(独立IP)+ECS(云防火墙+DDoS防护)。建议路径：新手→共享主机→有一定技术→VPS→商业项目→云服务器。', examYears: [2023, 2024] },
        { q: '为什么要用SFTP而不是FTP？SFTP和FTP在技术上的核心区别是什么？', answer: '核心区别=FTP明文传输·SFTP走SSH加密隧道。FTP风险：①用户名密码明文传输→中间人抓包→服务器被入侵。②文件内容明文→敏感文件被窃听。③端口21易被扫描和暴力破解。SFTP优势：①走SSH协议(端口22)→整个会话加密。②密钥认证(SSH Key)→不用密码也能安全登录。③同一个SSH端口→防火墙规则简单。推荐做法：①关闭FTP(端口21)→只用SFTP(端口22)。②使用SSH密钥认证。③如果主机商只提供FTP→换支持SFTP的主机商。', examYears: [2020, 2022, 2024] }
    ],
    relations: ['webmgt_cms', 'webmgt_security', 'webmgt_seo'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '你的网站域名为myblog.com，现在要绑定到云服务器IP 123.45.67.89。请写出完整的DNS配置步骤。', solution: 'DNS配置步骤：①登录域名注册商后台→找到域名管理→DNS解析设置。②添加两条A记录：第一条→主机记录@(代表myblog.com)→A→123.45.67.89→TTL 600。第二条→主机记录www(代表www.myblog.com)→A→123.45.67.89→TTL 600。③(可选)如果用CDN→www改为CNAME指向CDN域名。④MX记录(如需要邮箱)：主机记录@→MX→邮件服务器地址→优先级10。⑤保存→等待DNS生效。验证：ping myblog.com→看IP→浏览器访问→能打开网页。', hint: 'DNS配置核心=@和www两条A记录→指向服务器IP→同时考虑CDN和MX', examYear: '2022网站设计期中' },
        { question: '网站需要从共享主机迁移到VPS，请设计完整的迁移方案，确保最短停机时间。', solution: '迁移方案：①先在VPS搭建好环境(LNMP或宝塔)→安装同版本PHP+MySQL+Nginx。②配置临时访问→确认新环境正常工作。③从旧主机导出网站文件(压缩打包→FTP下载)+数据库(phpMyAdmin导出SQL)。④导入VPS：上传解压→MySQL导入→修改配置文件→测试临时域名→确认正常。⑤DNS准备：提前把A记录TTL改为300秒(5分钟)。⑥低峰期(凌晨2-4点)：修改DNS A记录从旧IP→新IP。⑦观察日志：确认新IP收到正常请求→DNS完全生效→关停旧主机。停机窗口<10分钟。', hint: '迁移=数据搬运+DNS切换+并行过渡，①提前降TTL②先验证新站③低峰期切换DNS', examYear: '2023网站设计期末' },
        { question: '你做了一个网站，放在国内阿里云服务器上但还没备案。现在网站无法访问，请解释原因并给出解决方案。', solution: '原因：国内服务器强制要求域名备案→未备案域名访问时→服务商拦截HTTP请求→浏览器显示"该网站未备案」→直到备案通过才解封。解决方案(三选一)：方案一正规备案→①去阿里云ICP备案→提交信息→等管局审核(约20工作日)。②备案期间可通过IP+端口临时访问。方案二临时免备案→①购买香港或海外服务器→免备案·即买即用→②部署网站→域名解析→直接访问。方案三委托已有备案→用朋友/公司的已备案二级域名→临时上线→自己备案通过再独立域名。核心原则：国内服务器一定需要备案→要么等备案→要么暂时用免备案服务器→备案通过再迁回。', hint: '国内服务器=必须备案(≈1个月)，急着上线=先用香港服务器，备案完再迁回', examYear: '2024网站设计期末' }
    ],
    selfTestQuestions: [
        { question: 'DNS的A记录和CNAME记录有什么区别？', answer: 'A记录=域名→IP地址(直接指向服务器IP)；CNAME=域名→另一个域名(别名指向·常用于CDN)。CNAME不能用于根域名(@记录)。', solutionLink: 'A记录=域名→IP，CNAME=域名→域名(别名)→常用于CDN加速' },
        { question: 'FTP和SFTP的核心区别？为什么推荐用SFTP？', answer: 'FTP明文传输(密码·文件不加密→不安全)，SFTP走SSH加密隧道(全加密→安全)。推荐SFTP=数据传输安全+SSH密钥认证更安全。', solutionLink: 'SFTP=FTP+加密+S(Secure)=安全的文件传输' },
        { question: '共享主机(Shared Hosting)最大的缺点是什么？', answer: '多网站共用一台服务器→邻居被攻击或超资源=影响你的网站性能(Noisy Neighbor问题)。安全隔离差·资源争抢→像合租房。', solutionLink: '共享主机=合租房(便宜·共用·互相影响)，VPS=独居公寓(独立资源)' },
        { question: '国内网站为什么要备案？不备案会怎样？', answer: '法律要求(工信部)→放在国内服务器必须ICP备案。不备案=服务器拦截访问·网站打不开。绕过=用香港/国外服务器(免备案·但访问稍慢)。', solutionLink: '备案=网站的"户口本"，国内服务器必备，国外免备案' }
    ],
    knowledgeChain: [
        { step: 1, name: '域名基础', desc: '域名注册→结构(顶级域·二级域)→实名认证→域名生命周期→门牌号的注册管理' },
        { step: 2, name: '网络基础', desc: 'DNS→A/CNAME/MX/NS记录→解析原理→TTL→互联网寻址→网站能被找到的关键' },
        { step: 3, name: '服务器运维', desc: '共享主机→VPS→云服务器→FTP/SFTP上传→备案→网站上线最后一步' },
        { step: 4, name: '运维工程师→网站管理员→DevOps工程师', desc: '掌握域名+DNS+服务器+FTP+备案=网站部署全栈→从代码到在线的"最后一公里"' }
    ]
},

webmgt_seo: { title: 'SEO与网站推广', icon: '📈', course: '网站设计与管理', courseId: 'webmgt',
    desc: 'SEO搜索引擎优化是「让用户通过搜索引擎找到你的网站"的艺术与科学。本章从站内SEO到站外SEO，从关键词策略到页面优化，再到外链建设与社交媒体引流——SEO不是玄学，而是一套可验证的网站推广方法论。',
    summaryCard: 'SEO=Search Engine Optimization=搜索引擎优化→让网站在搜索结果中排名更靠前。站内SEO：关键词策略(长尾关键词)+页面优化(标题·描述·H1-H6·URL·图片alt·内链)。站外SEO：外链建设(高质量网站链接到你)+社交媒体引流(微博·微信·知乎)。关键词策略：核心词(竞争大·流量大)→长尾词(竞争小·精准)→工具(百度指数·5118·Google Keyword Planner)。页面六要素：Title(60字符内·蓝色标题)→Meta Description(160字符内·吸引点击)→H1(一个页面只有一个)→URL(英文/拼音+连字符)→图片alt→内链。外链=投票机制→越多高质量网站链接你→排名越高。',
    whyLearn: '一句话本质：SEO=让你的网站在搜索引擎结果中"被看到"——建好网站只是第一步，被人找到才是价值兑现。\\n场景例子：你做了一个厦门民宿的网站→装修得美轮美奂→但上线后一个月一条咨询都没有。因为在百度搜"厦门民宿"，你的网站排在第50位——用户根本翻不到。你开始做SEO：每篇文章写Title→配民宿图片写好alt→围绕"厦门海景民宿""曾厝垵网红民宿"等长尾词写内容→两个月后→网站出现在百度第3名→咨询电话一天十几个。这就是SEO的魔力：不是花钱买流量，而是让流量自己来找你。',
    keyPoints: [
        { id: 'webmgt_seo_basics', title: 'SEO的基本概念（站内SEO、站外SEO）', desc: 'SEO=Search Engine Optimization→让搜索引擎更好地理解·信任·推荐你的网站。搜索引擎工作原理：①爬虫Spider→顺着链接到处"爬"网页。②收录→把页面存入索引库。③排序→用户搜关键词→根据几百条算法规则排序→最相关的排前面。站内SEO(On-Page SEO)=你网站自己的优化→①内容质量(原创·深度·解决用户问题)。②关键词布局(标题·描述·正文·URL)。③技术SEO(加载速度·移动友好·HTTPS·Schema)。④内链(页面互相链接)。站外SEO(Off-Page SEO)=你网站之外的优化→①外链(其他高质量网站链接到你→像投票)。②品牌提及(社交媒体·行业论坛讨论)。③本地SEO(地图标注)。白帽SEO(White Hat)=合规优化→遵循搜索引擎规则→长期稳定。黑帽SEO(Black Hat)=作弊手法→关键词堆砌·隐藏文字·链接农场→短期效果→被K站惩罚。' },
        { id: 'webmgt_keywords', title: '关键词策略（长尾关键词、竞争分析）', desc: '关键词=用户在搜索引擎输入的那一串文字。关键词分类：①核心词/大词(搜索量大·竞争激烈)→如"民宿""WordPress」→巨头霸屏→小站基本没机会。②长尾关键词(搜索量小·竞争弱·但精准)→如"厦门曾厝垵带露台的海景民宿推荐」→3-5个词组成→搜索意图明确→转化率高→小站SEO主攻方向。关键词挖掘：①百度下拉框→②"相关搜索」→③5118/爱站工具→④Google Keyword Planner→⑤竞争对分析(Ahrefs/SEMrush)。选词原则：高搜索+高竞争=放弃→高搜索+低竞争=黄金词→低搜索+低竞争=长尾词(积少成多)。关键词布局：每个页面围绕1-2个核心关键词→用长尾词回答用户具体问题→写超详细教程。' },
        { id: 'webmgt_page_opt', title: '页面优化（标题、描述、URL结构、图片alt）', desc: '页面优化六大要素：①Title标签(SEO最重要)——搜索结果的蓝色标题→60字符以内→格式：核心关键词+品牌名。②Meta Description——搜索结果标题下方的黑灰字→160字符内→不是排名因素但影响点击率(CTR)。③H1-H6标题层级——H1=页面唯一主标题→一个页面只有一个H1→包含核心关键词→H2=大段落标题。④URL结构优化——好的：/xiamen-seaside-minsu-guide/→不好的：/index.php?id=12345→英文或拼音+连字符-分隔→层级别太深(不超过3层)。⑤图片Alt属性——alt="厦门曾厝垵海景民宿外观」→搜索引擎读图靠alt→也方便视障用户(屏幕阅读器)。⑥内链(Internal Link)——站内页面互相链接→用描述性锚文本→帮助搜索引擎理解页面关系。技术SEO补充：XML站点地图→robots.txt→Schema→Canonical标签。' },
        { id: 'webmgt_external', title: '外链建设与社交媒体引流', desc: '外链Backlink=其他网站链接到你→像别人"投你一票」→高质量外链=SEO最强大信号。外链质量>数量：一个大学官网(.edu)链接>100个垃圾站链接。高质量外链标准：①来源站权威度高。②与你内容相关。③链接在正文中(非页脚/评论区)。④锚文本自然。⑤Dofollow(传递权重)。外链建设方法：①友情链接交换→②内容转载→③行业名录→④客座博客(Guest Post)→⑤资源链接→⑥坏链替换。社交媒体引流(不直接提高SEO排名·但带来流量和间接SEO价值)：微信(公众号·私域流量)、知乎(回答行业问题→简介放链接→内容被搜索引擎收录)、小红书(种草笔记)、抖音(短视频引流)。SEO+社交=双管道流量：搜索引擎(被动发现·长期稳定)+社交媒体(主动推送·快速爆发)。' }
    ],
    keyPatterns: { patterns: ['SEO = Search Engine Optimization', 'CTR = Click-Through Rate / 点击率', 'SERP = Search Engine Results Page / 搜索结果页', 'DA = Domain Authority / 域名权威度', 'ROI = Return On Investment / 投资回报率'], explanation: 'SEO领域术语融合营销和技术概念。SEO=核心方法；CTR/SERP=搜索引擎侧指标；DA=外链建设质量指标；ROI=推广效果评估维度。' },
    interviewQuestions: [
        { q: '站内SEO(On-Page)和站外SEO(Off-Page)分别包含哪些优化手段？', answer: '站内SEO(你完全可控)：①Title标签优化。②Meta Description。③H1-H6结构。④URL简短含关键词。⑤内容质量(原创·深度·E-E-A-T)。⑥图片alt。⑦内链。⑧Schema结构化数据。⑨移动友好(响应式)。⑩加载速度。⑪HTTPS。⑫XML Sitemap+robots.txt。站外SEO(需要努力争取)：①外链建设。②社交媒体信号。③品牌提及。④本地SEO。⑤影响者营销。一句话：站内SEO=把自家打扫干净；站外SEO=让邻居说你好。', examYears: [2022, 2023, 2024] },
        { q: '什么是长尾关键词？为什么中小网站应该优先做长尾词而不是核心大词？', answer: '长尾关键词=搜索量较小·由3-5个词组成·搜索意图非常明确的短语。如"民宿"=大词→「厦门曾厝垵带露台的海景民宿"=长尾词。长尾词三大优势：①竞争小——大站不太愿意为小流量内容特意优化→你的机会。②转化率高——搜索意图明确→「厦门曾厝垵300元以内海景民宿预订"=购买意图强烈→流量少但转化高。③生产成本低——围绕一个长尾词写1000字文章比做一个大词权威专题容易10倍。核心策略="长尾词矩阵"：做100个长尾词→每个每天5个访客=日500访客→质量极高→转化率远超关键词流量。', examYears: [2023, 2024] },
        { q: 'Google和百度在SEO优化逻辑上有哪些主要差异？', answer: 'Google特点：①算法相对透明(PageRank论文公开)。②重视E-E-A-T(经验·专业·权威·信任)。③外链仍是最强排名因素(强调质量)。④移动优先索引。⑤Core Web Vitals为正式排名因素。⑥强大的AI理解(BERT/MUM)。百度特点：①算法不公开。②自家产品优先(百度百科·百家号·百度贴吧占据搜索结果前排)。③移动适配。④中文分词理解(中文语义·拼音纠错)。在中国→重点优化百度(市场占有率60%+)。实用建议：你的内容深度要比百家号搬运号好得多→百度算法也在优化·高原创深度内容权重在上升。', examYears: [2024] }
    ],
    relations: ['webmgt_cms', 'webmgt_basics', 'webmgt_security'],
    examHighlight: true, examYears: [2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '为一个连锁咖啡店"豆香咖啡"的新官网做SEO方案，目标关键词是「杭州精品咖啡""杭州咖啡店推荐"。', solution: '①关键词策略：主词"杭州精品咖啡"覆盖首页Title和H1→配合长尾词矩阵(10-15篇咖啡科普文章)→每篇围绕一个长尾词→如"杭州西湖区手冲咖啡推荐""杭州适合办公的咖啡店""杭州精品咖啡店排名"。②页面优化：首页Title="豆香咖啡·杭州精品手冲咖啡 | 西湖门店">Meta Description="豆香咖啡杭州3家门店·自家烘焙·手冲单品·环境安静"。每个门店页面有独立URL+Schema标记(LocalBusiness)。③内链：每篇科普文底部推荐门店→带描述锚文本。④外链：联系杭州本地生活号→客座投稿→自然提到豆香。⑤百度地图标注3家门店。⑥定期内容更新：每两周一篇新内容→保持网站活跃。', hint: 'SEO=关键词策略+页面优化+内链+外链+Schema+内容持续更新六步协同', examYear: '2023网站设计期末' },
        { question: '网站做了三个月，每天只有几十个访问者。你如何诊断SEO问题并提出优化方案？', solution: '诊断步骤：①工具诊断——Google Search Console(查看搜索关键词·排名·点击率·收录问题)→百度站长平台(查看百度收录量)→Google Analytics(流量来源·停留时间·跳出率)。②关键词排名查——5118/Ahrefs查目标关键词排名→如果全部第4页以后=基本没SEO效果。③收录诊断——site:yourdomain.com看收录量→收录少=爬虫不常来或内容少。④页面质量诊断——对比排名第一的页面→内容深度·字数·配图·结构化数据够吗？优化方案：①内容升级——从"一般好"变成"最好"(更长·更详细·更多案例→比排名第一的页面好30%)。②技术SEO修复——PageSpeed→图片压缩→服务器缓存→HTTPS→Schema添加。③外链启动——联系3-5个行业站交换友链/客座投稿。④长尾词扩展——围绕核心词扩展20个长尾词。⑤社交媒体辅助——知乎·小红书·抖音建立品牌→带来流量和品牌搜索。', hint: 'SEO诊断=收录+排名+流量三角→内容质量和技术SEO是根基·外链和社交是翅膀', examYear: '2024网站设计期中' },
        { question: '解释为什么高质量外链是SEO的核心排位因素，并说明如何区分"好外链"和"坏外链"。', solution: '外链为什么重要？①PageRank算法基础——Google创始算法=链接当作投票→被越多高质量页面链接=页面越重要→排名越高。②信任传递——权威网站链接到你→搜索引擎认为你也值得信任。③发现新页面——爬虫顺着外链找到你的网站→没外链=爬虫难发现你。好外链标准：①来源站行业相关。②来源站权重高。③链接在正文中(非评论/签名/页脚)。④锚文本多样化(品牌锚·关键词锚·URL裸链自然分布)。⑤Dofollow+Nofollow自然组合。坏外链：①链接农场。②购买链接(PBN→Google能检测并惩罚)。③评论区垃圾链接。④完全不相关站链接。总结：外链=信任投票→追求质量·追求自然·不买不刷→内容为王·外链为皇。', hint: '好外链=行业相关+高权重+正文中+锚文本自然——像学术论文引用一样', examYear: '2023网站设计期中' }
    ],
    selfTestQuestions: [
        { question: 'SEO的全称是什么？站内SEO和站外SEO的核心区别是什么？', answer: 'Search Engine Optimization搜索引擎优化。站内SEO=优化自己网站内部(内容+技术)；站外SEO=获取其他网站的链接和品牌提及(外部信号)。', solutionLink: '站内=自己优化，站外=别人推荐——内外兼修=SEO成功' },
        { question: '一个页面的Title标签写多长最合适？为什么？', answer: '60字符以内(或600px宽度)。66字符后被截断→显示...→影响点击率。Title=搜索结果的"广告语」→写得好=点击率高→排名也提升。', solutionLink: 'Title=搜索结果的蓝色标题，60字符内·含关键词+品牌名→CTR的关键' },
        { question: '什么是白帽SEO和黑帽SEO？', answer: '白帽=遵循搜索引擎规则的合规优化(原创内容·合理关键词·自然外链)→长期稳定；黑帽=作弊手法(关键词堆砌·隐藏文字·链接农场)→短期效果→被惩罚K站。白帽做内容·黑帽钻漏洞→选白帽不选黑帽。', solutionLink: '白帽=正规军(长期·安全)，黑帽=游击队(短期·危险)→白帽是正道' },
        { question: '图片alt属性的作用是什么？', answer: '①让搜索引擎理解图片内容(搜索引擎读图靠alt文字)。②方便视障用户(屏幕阅读器朗读alt)。③图片加载失败时的替代文字。', solutionLink: 'alt=图片的"说明书"，写给搜索引擎和视障用户看' }
    ],
    knowledgeChain: [
        { step: 1, name: 'SEO入门', desc: 'SEO概念→搜索引擎工作原理→站内+站外SEO→白帽vs黑帽→SEO世界观建立' },
        { step: 2, name: '关键词与页面优化', desc: '长尾关键词策略+页面六要素优化(Title/Meta/H1/URL/alt/内链)→让搜索引擎看懂你的站' },
        { step: 3, name: '推广引流', desc: '外链建设(投票机制)+社交媒体(双管道流量)→网站从默默无闻到被人找到' },
        { step: 4, name: 'SEO专员→运营专员→增长黑客→产品经理', desc: 'SEO=获取免费流量的核心能力→懂SEO=懂搜索引擎逻辑+懂用户心理+懂内容营销→数字时代复合型人才' }
    ]
},

webmgt_security: { title: '网站安全与运维', icon: '🔒', course: '网站设计与管理', courseId: 'webmgt',
    desc: '网站上线只是开始，持续安全运维才是长久之计。本章从常见安全威胁（SQL注入、XSS、CSRF、DDoS）的识别与防御，到SSL证书与HTTPS的部署，再到备份策略和性能优化——让你的网站不仅能跑起来，更能跑得稳、跑得快、跑得安全。',
    summaryCard: '四大安全威胁：SQL注入(拼接SQL→窃取数据库)→XSS跨站脚本(注入JS→盗取Cookie)→CSRF跨站请求伪造(伪装用户操作)→DDoS分布式拒绝服务(流量洪峰→打瘫服务器)。防御：WAF防火墙+输入过滤+输出转义+CSRF Token+CDN清洗。SSL/TLS→HTTP+加密层→HTTPS→Let\'s Encrypt免费证书→全站HTTPS是安全标配。备份3-2-1原则：3份备份·2种介质·1份异地→定时自动增量备份→定期恢复演练验证。性能优化：①缓存(浏览器+页面+CDN)→②资源(图片压缩WebP+CSS/JS合并+懒加载)→③架构(CDN加速+数据库索引+PHP升级)。',
    whyLearn: '一句话本质：安全+运维=网站的生命线——做得好的网站没人注意，做不好的一旦出事就是头条新闻。\\n场景例子：你客户的电商网站某天突然打不开了→排查发现黑客通过SQL注入偷了用户数据→还挂了勒索病毒→客户损失几十万→你作为网站管理者被追责。如果你一开始就做好：WAF防火墙+数据库参数化查询+全站HTTPS+每日自动备份+CDN防护→99%的安全威胁都能挡在门外→出事了有备份30分钟恢复→客户安心·你睡得着。网站安全和运维=未雨绸缪的工程师思维。',
    keyPoints: [
        { id: 'webmgt_security_threats', title: '常见网站安全威胁（SQL注入、XSS、CSRF、DDoS）', desc: '①SQL注入——攻击者在输入框填入恶意SQL代码(如\' OR 1=1 --)→拼接进数据库查询→绕过登录·窃取整个数据库·删表→防御=参数化查询(Prepared Statement)+输入过滤+最小权限原则。②XSS跨站脚本——攻击者在评论区注入JS代码→其他用户访问时JS自动执行→盗取Cookie·重定向钓鱼·篡改页面→防御=HTML实体编码(<>变成&lt;&gt;)+CSP内容安全策略。③CSRF跨站请求伪造——用户在已登录A站的情况下访问恶意B站→B站偷偷发请求给A站(以用户身份)→伪装用户做操作(转账·改密码)→防御=CSRF Token(每次请求验证随机Token)+SameSite Cookie+Referer检查。④DDoS分布式拒绝服务——控制大量僵尸主机同时向目标网站发送海量请求→服务器资源耗尽→正常用户无法访问→防御=CDN流量清洗(Cloudflare·阿里云DDoS防护)+限流+IP黑名单。核心原则：永远不信任用户输入→验证所有输入·转义所有输出·最小权限·纵深防御。' },
        { id: 'webmgt_ssl', title: 'SSL证书与HTTPS配置', desc: 'HTTPS=HTTP+SSL/TLS加密层→三个功能：①数据加密(传输内容不被窃听)→②身份验证(证明你访问的就是你想访问的网站)→③数据完整性(传输内容不被篡改)。TLS握手过程：①客户端发送支持的加密套件列表+随机数。②服务器选择加密套件+返回证书(含公钥)+随机数。③客户端验证证书→生成Pre-Master Secret→用服务器公钥加密发送。④双方用三个随机数计算会话密钥→后续用对称加密通信(速度快)。SSL证书类型：①DV域名验证(最低级→只验证域名所有权→Let\'s Encrypt免费申请→适合个人和小企业)。②OV组织验证(中级→验证组织身份→商业网站常用)。③EV扩展验证(最高级→浏览器地址栏显示公司名→金融/电商常用)。免费方案：Let\'s Encrypt→用Certbot自动申请+自动续期→90天有效期→全自动。部署步骤：①申请SSL证书→②Web服务器配置(Nginx/Apache添加证书路径)→③强制301重定向(HTTP→HTTPS)→④启用HSTS(HTTP Strict Transport Security)→⑤WordPress中修改站点URL为https://→⑥安装Really Simple SSL插件处理混合内容。' },
        { id: 'webmgt_backup', title: '网站备份与恢复策略', desc: '备份=网站的最后一道保险→没有备份=坐在没有安全气囊的车里。3-2-1备份黄金法则：①3份数据副本(生产数据+2份备份)→②2种不同存储介质(如本地硬盘+云端)→③1份异地备份(不同数据中心·不同城市→防火灾·地震·本地灾难)。备份内容：①网站代码文件(WordPress核心+主题+插件·通过FTP/SFTP下载打包)。②数据库(MySQL→mysqldump导出SQL或phpMyAdmin导出)。③静态资源(图片·PDF·上传的文件→wp-content/uploads/)。④配置文件(wp-config.php·.htaccess·Nginx配置)。⑤备份不是只备一个→代码+数据库+资源=完整恢复能力。备份方式：①手动备份→不靠谱(人会忘·人会懒)→②定时自动备份→WordPress用UpdraftPlus插件→设置每天自动备份到Google Drive/Dropbox→一劳永逸。③增量备份→只备份变化的部分(数据库每天全备+代码增量)→节省存储空间。恢复演练：①每季度做一次恢复演练→找一台空VPS→用备份恢复到可用状态→记录恢复步骤和时间→②验证备份可用性→备份不能恢复=没有备份。③不要只备份·不验证→你从未练过恢复→灾难发生时手忙脚乱。' },
        { id: 'webmgt_performance', title: '网站性能优化（缓存、CDN、图片压缩）', desc: '网站速度为什么重要？①用户体验→53%用户会在页面加载超过3秒时离开→②SEO→Google将加载速度(Core Web Vitals)作为排名因素→③转化率→亚马逊统计·页面加载每慢100ms·销售额下降1%。性能优化三板斧：①缓存(Cache)——浏览器缓存(设置静态资源缓存时间Expires/Cache-Control)+页面缓存(WP Rocket生成静态HTML→用户访问时直接给HTML·不用跑PHP和查数据库)+对象缓存(Redis/Memcached→缓存数据库查询结果→下次查询从内存拿·快100倍)+CDN缓存(静态资源分布到全球节点→用户从最近节点下载)。②CDN(Content Delivery Network)——原理→源站在北京→用户在上海→没有CDN=跨2000公里传输→有CDN=从上海CDN节点(离你20公里)拿→快100倍。CDN同时提供DDoS防护(流量清洗)。Cloudflare免费版够大多数网站用。③图片优化→图片占网页体积60%+→优化效果最明显。方案=WebP格式(比JPEG小30%·质量相当)+压缩(Smush插件自动压缩上传图片)+懒加载(图片滚到可见区域才加载→减少初始加载量)+响应式图片(<img srcset>·不同屏幕加载不同尺寸图片)。其他优化：CSS/JS合并压缩(Autoptimize插件)→减少HTTP请求数→数据库优化(清理修订版本·清理垃圾评论→WP-Optimize插件)→PHP升级(PHP 8.0比7.4快30%+)。性能监测工具：PageSpeed Insights·GTmetrix·Pingdom→定位性能瓶颈→针对优化。' }
    ],
    keyPatterns: { patterns: ['SQL注入 = 拼接恶意SQL攻击数据库', 'XSS = 注入恶意JS脚本盗取信息', 'CSRF = 跨站请求伪造伪装用户操作', 'DDoS = 分布式拒绝服务·流量洪峰', 'HTTPS = HTTP + SSL/TLS加密', '3-2-1原则 = 3份备份·2种介质·1份异地', 'CDN = Content Delivery Network / 内容分发网络'], explanation: '网站安全和运维的术语覆盖攻击、防御和优化三个维度。SQL注入/XSS/CSRF/DDoS=四大网络攻击手法；HTTPS=数据传输安全基石；3-2-1=备份黄金法则；CDN=性能和安全的双重保障。' },
    interviewQuestions: [
        { q: 'SQL注入攻击的原理是什么？如何防御SQL注入？', answer: 'SQL注入原理：攻击者在输入框中填入恶意SQL代码(如\' OR 1=1 --)→应用的SQL查询变成SELECT * FROM users WHERE username=\'\' OR 1=1 --\' AND password=\'xxx\'→OR 1=1永远为真→绕过密码验证。防御措施：①参数化查询(Prepared Statement)→SQL结构预编译·用户输入只能作为参数·不能改变SQL结构→从根本上防御。②输入过滤→白名单·正则验证·转义特殊字符。③最小权限→数据库用户只给必要权限(Web应用不需要DROP TABLE权限)。④WAF(Web应用防火墙)→检测SQL注入特征→拦截恶意请求。⑤错误信息隐藏→不要在前端显示数据库错误(表名·字段名暴露)。一句话：永远不拼接用户输入进SQL→参数化查询=SQL注入的终结者。', examYears: [2022, 2023, 2024] },
        { q: 'HTTPS相比HTTP多了什么？TLS握手的基本过程是怎样的？', answer: 'HTTPS=HTTP+SSL/TLS加密层→多了三样：①数据加密(防窃听)。②身份验证(防冒充)。③数据完整性(防篡改)。TLS握手过程：①Client Hello→客户端发送支持的加密套件+随机数C。②Server Hello→服务器选择加密套件+返回证书(含公钥)+随机数S。③客户端验证证书→生成Pre-Master Secret→用服务器公钥加密发送。④双方用三个随机数计算会话密钥→后续对称加密通信。握手完成→开始安全传输。一句话：HTTPS用非对称加密交换密钥，用对称加密传输数据→又快又安全。', examYears: [2021, 2023, 2024] },
        { q: '3-2-1备份原则是什么？为什么备份恢复演练很重要？', answer: '3-2-1备份原则：①3份数据副本(生产数据+2份备份)→②2种不同存储介质(如本地硬盘+云端)→③1份异地备份(不同数据中心·不同城市→防灾难)。恢复演练重要性：备份不能恢复=没有备份！①验证备份完整性→备份文件可能损坏→不验证就发现不了。②记录恢复步骤和时间→灾难发生时手忙脚乱→演练过=有步骤预案。③验证恢复环境→新服务器能否正常跑起来→配置差异可能导致恢复失败。④缩短恢复时间→平时练30分钟搞定→灾难发生时也能30分钟恢复。汪曾祺《人间草木》："一定要爱着点什么，恰似草木对光阴的钟情。"——运维工程师要爱备份，恰似爱护自己的眼睛。', examYears: [2022, 2024] }
    ],
    relations: ['webmgt_hosting', 'webmgt_seo', 'webmgt_cms'],
    examHighlight: true, examYears: [2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '客户的电商网站被SQL注入攻击，用户数据库被导出。请分析攻击可能的方式并制定防范方案。', solution: '攻击方式分析：①登录表单未使用参数化查询→攻击者在用户名框输入admin\' -- →SQL变成SELECT * FROM users WHERE username=\'admin\' --\' AND password=\'xxx\'→--注释掉密码检查→直接以admin登录。②搜索框存在注入→输入\' UNION SELECT username,password FROM users --→搜索结果页返回所有用户名密码。③URL参数注入→/product.php?id=1 OR 1=1→返回所有产品数据。防范方案：①代码层面——全部改用参数化查询(Prepared Statement)→PDO绑定参数·杜绝拼接。②WAF部署——Cloudflare/阿里云WAF→SQL注入特征识别拦截。③数据库最小权限——Web应用只给SELECT+INSERT+UPDATE·不给DROP/DELETE。④日志监控——记录所有SQL异常→异常SQL模式自动告警。⑤已泄露的补救——强制所有用户改密码→通知用户→修改数据库密码→检查是否有后门。', hint: 'SQL注入=拼SQL的祸→参数化查询=永绝后患→WAF+最小权限+日志=防御纵深', examYear: '2023网站设计期末' },
        { question: '为你的网站设计完整的备份与恢复方案。要求覆盖WordPress网站的全部关键数据。', solution: '备份方案设计：①备份内容——代码(/wp-content/themes·/wp-content/plugins·全站文件)+数据库(MySQL全库导出)+静态资源(/wp-content/uploads/)+配置文件(wp-config.php·.htaccess)。②备份频率——数据库每日全备(用UpdraftPlus→凌晨3点→备份到Google Drive)+代码每周全备+增量备份每日变化文件。③存储方案——3-2-1原则：本地服务器1份+Google Drive 1份(自动上传)+每月手动下载到本地硬盘1份(异地·离线)。④WordPress备份插件——UpdraftPlus设置→每日数据库+每7天文件→远程存储Google Drive→保留最近30天备份。⑤恢复方案(SOP)：步骤1→新VPS搭建同版本环境(LNMP·PHP 8.0·MySQL 8.0)→步骤2→下载最新备份→步骤3→导入数据库(source backup.sql)→步骤4→解压代码文件→步骤5→配置wp-config.php(数据库名·用户名·密码)→步骤6→解析域名到新IP→步骤7→测试(登录后台+主页访问+关键功能验证)→步骤8→如果一切正常→切换DNS。恢复演练：每季度演练一次→记录实际恢复时间→目标30分钟以内。', hint: '备份=数据保险→3-2-1原则是铁律→UpdraftPlus自动备份=最省心的安全保障', examYear: '2024网站设计期中' },
        { question: '你的WordPress网站加载速度很慢(PageSpeed评分30分)。请列出一条完整的性能优化路线。', solution: '优化路线(从高ROI到低ROI)：①第一步（立竿见影）——安装WP Rocket缓存插件→启用页面缓存+浏览器缓存+Gzip压缩→评分提升到50分。②第二步——安装Smush插件→批量压缩所有图片+转换WebP→评分提升到60分。③第三步——配置Cloudflare CDN→免费版→全球加速静态资源+启用Rocket Loader(优化JS加载)→评分提升到70分。④第四步——安装Autoptimize插件→合并CSS/JS→消除渲染阻塞资源→评分提升到75分。⑤第五步——升级PHP版本到8.0+(PHP 8.0比7.4快30%+)→数据库优化(WP-Optimize清理修订版本+优化表)→评分提升到80分。⑥第六步——主题检查→如果主题太厚重(Elementor加载大量CSS/JS)→换GeneratePress轻量主题→评分提升到90分+。⑦持续监测——GTmetrix每周测试→PageSpeed Insights→Core Web Vitals(LCP·FID·CLS)→保持90分+。总成本：缓存插件(付费几百元一次性)+Cloudflare免费+其他插件免费≈几百元搞定。', hint: '性能优化=Caching+CDN+Image压缩三大件→先缓存再CDN再图片→逐层优化·步步提升', examYear: '2024网站设计期末' }
    ],
    selfTestQuestions: [
        { question: 'SQL注入的原理是什么？', answer: '攻击者在输入框中填入恶意SQL代码，拼接到数据库查询中，绕过验证或窃取数据。防御=参数化查询(Prepared Statement)。', solutionLink: 'SQL注入=SQL拼接攻击，参数化查询=永绝后患' },
        { question: 'HTTPS的"三次握手"和TLS握手有什么区别？', answer: 'TCP三次握手建立TCP连接；TLS握手在TCP连接之上建立加密通道。TCP先握手，TLS后握手。HTTPS=TLS握手协商加密。', solutionLink: 'TCP握手=建立连接，TLS握手=建立加密→两次握手·两层保障' },
        { question: 'CDN加速的原理是什么？', answer: '把网站的静态资源(图片·CSS·JS)缓存到全球各地的CDN节点→用户从最近的节点下载→减少传输距离→加速访问。', solutionLink: 'CDN=内容分发网络→让用户就近拿资源→快100倍' },
        { question: '备份的3-2-1原则是什么？', answer: '3份备份·2种介质·1份异地。例：服务器1份+Google Drive 1份+本地硬盘1份(异地)。', solutionLink: '3-2-1=3份·2种·1份异地→备份黄金法则' }
    ],
    knowledgeChain: [
        { step: 1, name: '安全认知', desc: 'SQL注入→XSS→CSRF→DDoS→四大威胁的认识→了解攻击面→知道敌人是谁' },
        { step: 2, name: '安全加固', desc: 'HTTPS→SSL证书→全站加密→防御体系(WAF+参数化查询+CSRF Token)→建立安全基线' },
        { step: 3, name: '运维保障', desc: '3-2-1备份+恢复演练+缓存+CDN+图片压缩→网站运行的持续保障→稳定·快速·安全' },
        { step: 4, name: '安全工程师→运维工程师→DevOps', desc: '网站安全+运维=网站的生存技能→安全是底线·运维是保障→懂安全+懂运维=不可替代的工程师' }
    ]
}

};

// ========== 云计算技术及应用 知识详情数据 ==========
var knowledgeDataCloud = {

cloud_basics: { title: '云计算基础', icon: '☁️', course: '云计算技术及应用', courseId: 'cloud',
    desc: '云计算基础是进入云端世界的第一站。从理解云计算的核心定义与特征（按需自助服务、弹性伸缩、按量付费），到掌握IaaS/PaaS/SaaS三种服务模型，再到比较公有云/私有云/混合云/多云四种部署模型，最后对比AWS、阿里云、腾讯云、华为云等主流云厂商——这一章帮助你建立起云计算的全局认知，为后续的虚拟化、容器化和云平台实践奠定理论基础。',
    keyPoints: [
        { id: 'cloud_definition', title: '云计算的定义与特征（按需自助、弹性伸缩、按量付费）', desc: '①NIST定义——云计算是通过网络按需提供可配置计算资源的模式。②五大核心特征——按需自助服务（无需人工交互获取资源）、广泛网络接入（通过标准网络协议访问）、资源池化（多租户共享物理资源）、快速弹性伸缩（资源可快速扩缩容）、可计量服务（按量付费，像水电一样）。③类比理解——云就像"公共电网"，你不需要自己建发电站，插上插座按用电量付费即可。④本质——从"买计算机"到"租计算能力"的范式转变——企业不再需要猜测基础设施容量。' },
        { id: 'cloud_iaas_paas_saas', title: '云计算的服务模型（IaaS、PaaS、SaaS）', desc: '①IaaS基础设施即服务——提供虚拟化的计算资源（虚拟机、存储、网络），用户负责操作系统和上层应用，如AWS EC2、阿里云ECS。②PaaS平台即服务——提供开发和部署平台（运行时、数据库、中间件），用户只关注代码，如Heroku、阿里云企业级分布式应用服务EDAS。③SaaS软件即服务——提供完整的软件应用，用户直接使用，如Google Workspace、钉钉、Salesforce。④类比——IaaS像租块空地自己盖房子（最灵活），PaaS像租装修好的公寓（拎包入住），SaaS像住酒店（什么都不用管）。⑤责任共担模型——越靠近底层（IaaS），用户责任越大；越靠近顶层（SaaS），云厂商责任越大。' },
        { id: 'cloud_deploy_models', title: '云计算的部署模型（公有云、私有云、混合云、多云）', desc: '①公有云——由第三方云厂商提供，通过互联网向公众提供服务，优势：低成本、弹性好、免运维，如AWS/阿里云。②私有云——为单一组织专有建设和使用的云平台，优势：安全可控、合规性好，如政务云、金融云。③混合云——公有云+私有云的组合，核心数据存私有云，弹性业务跑公有云，优势：兼顾安全与弹性。④多云——同时使用多个公有云厂商，避免供应商锁定，提升容灾能力。⑤选型原则——初创选公有云降成本，金融/政务选私有云保合规，成熟企业选混合云平衡。多云是企业成熟的标志之一。' },
        { id: 'cloud_vendors', title: '主流云厂商对比（AWS、阿里云、腾讯云、华为云）', desc: '①AWS——全球市场份额第一（约32%），服务最丰富（200+），全球Region最多，生态最成熟，但国内访问有限制。②阿里云——国内市场份额第一（约36%），电商/金融场景最强，双11验证过的技术，海外扩张中。③腾讯云——游戏/音视频/社交场景领先，微信生态加持，CDN节点国内最多。④华为云——政企/制造/运营商市场强势，鲲鹏+昇腾AI生态。⑤选型建议——全球业务选AWS，国内电商选阿里云，游戏音视频选腾讯云，政企制造选华为云。核心原则：就近原则（离用户近）+ 生态原则（匹配技术栈）+ 成本原则（对比总拥有成本TCO）。' }
    ],
    summaryCard: {
        coreTakeaway: '云计算=按需自助、弹性伸缩、按量付费的计算资源池化服务。IaaS/PaaS/SaaS三种服务模型提供不同抽象层级，公有/私有/混合/多云四种部署模型适配不同安全与成本需求。主流云厂商各有所长，选型需考量地域、生态、成本三大维度。',
        howToLearn: '理解"像水电一样"的核心理念→区分IaaS/PaaS/SaaS的边界和适用场景→用自己的话解释四种部署模型的区别→打开阿里云/AWS免费层账号动手体验→关注云厂商官网的解决方案架构文档'
    },
    whyLearn: '云计算是IT基础设施的"水电煤"，理解云是每个技术人的必修课。无论是运维、开发还是架构，工作在云端已经是常态。云计算认证（AWS Certified、ACP阿里云认证）是求职硬通货。',
    interviewQuestions: [
        { q: '请解释IaaS、PaaS、SaaS的区别并各举一例', a: 'IaaS提供基础设施（虚拟机ECS/EC2），用户管理OS和应用；PaaS提供开发平台（Heroku/EDAS），用户只写代码；SaaS提供使用软件（Google Workspace/钉钉），用户直接使用。区别在于用户可控范围和抽象层级——从IaaS到SaaS，灵活性递减但运维负担也递减。' },
        { q: '公有云和私有云各自的优缺点是什么？', a: '公有云：优——低成本、弹性强、免运维、全球部署；缺——数据安全可控性弱、合规受限。私有云：优——数据安全可控、合规性好、定制化强；缺——成本高、弹性弱、需自运维。混合云兼顾两者——敏感数据存私有，弹性业务跑公有，是目前大型企业的主流选择。' },
        { q: '如何为一家创业公司选择云厂商？', a: '核心考虑三个维度：①业务面向的用户地域（国内选阿里/腾讯/华为，海外选AWS/Azure）；②技术栈匹配度（如用容器选K8s生态完善的，用AI选有GPU资源的）；③总成本TCO（不仅是资源价格，还包括学习成本、迁移成本、运维人力）。另外要注意避免锁定——关键服务尽量用开源标准方案。' }
    ],
    exampleQuestions: [
        { q: '某电商公司计划将业务从本地服务器迁移上云，请设计云服务选型方案', steps: '①前端静态资源→OSS对象存储+CDN加速→图片加载速度快且成本低；②Web应用层→ECS弹性云服务器+弹性伸缩AS→自动应对秒杀高峰；③数据库→RDS云数据库（主备）+Redis缓存→读写分离扛高并发；④安全→WAF+DDoS高防+SSL→保障交易安全。整体采用混合部署：核心交易数据RDS主库用高规格实例，无状态Web服务用低规格实例+弹性扩容，成本降低约40%。' },
        { q: '对比分析阿里云和AWS的ECS/EC2服务异同', steps: '①共同点：都提供按需/包年包月/竞价实例，支持CPU/GPU/内存优化等多种规格族，支持自动伸缩组。②差异点：阿里云ECS国内网络延迟更低（<5ms同地域），中文支持好，备案一体化；AWS EC2全球Region多（30+），Spot实例折扣更大（可达90%），海外生态更丰富。③价格：入门级实例价格接近，高配实例AWS稍贵。④选型建议：国内业务首选阿里云（网络+支持+备案），出海业务优先AWS（全球节点+生态）。' }
    ],
    selfTestQuestions: [
        { q: '云计算五大核心特征', a: '按需自助服务、广泛网络接入、资源池化、快速弹性伸缩、可计量服务' },
        { q: '四类部署模型', a: '公有云、私有云、混合云、多云' },
        { q: 'IaaS/PaaS/SaaS英文全称', a: 'Infrastructure as a Service / Platform as a Service / Software as a Service' }
    ],
    knowledgeChain: [
        { level: 1, name: '理论基础', desc: '了解计算服务化的发展历程→理解云计算的五大特征→掌握服务模型和部署模型的分类→为后续虚拟化与容器学习打通认知框架' },
        { level: 2, name: '云服务选型', desc: '能够根据业务场景推荐合适的云服务模型→为不同企业设计云架构方案→这是云架构师和解决方案工程师的基础能力' },
        { level: 3, name: '云厂商实践', desc: '熟悉至少一个云平台（阿里云/AWS）的常用服务→能独立完成云资源的创建和配置→这是运维开发工程师的基本功' },
        { level: 4, name: '职业方向', desc: '云架构师、DevOps工程师、SRE工程师、云解决方案架构师→云计算是技术职业发展的必修课' }
    ]
},

cloud_virtualization: { title: '虚拟化技术', icon: '🖥️', course: '云计算技术及应用', courseId: 'cloud',
    desc: '虚拟化技术是云计算的基石。没有虚拟化就没有云计算——理解Hypervisor如何将一台物理服务器切分成多台虚拟机，掌握Type1裸机型与Type2托管型的区别，对比VMware、KVM、Xen三大虚拟化平台的技术架构，以及网络虚拟化和存储虚拟化如何构造云基础设施——这一章带你揭开云计算底层技术的神秘面纱。',
    keyPoints: [
        { id: 'cloud_virt_concept', title: '虚拟化的基本概念与原理', desc: '①虚拟化定义——在物理硬件和操作系统之间加一层抽象层（Hypervisor），将一台物理服务器的CPU/内存/磁盘/网络资源池化后，按需分配给多台虚拟机。②核心价值——提高资源利用率（从10-15%→70-80%）、实现隔离（一台VM崩溃不影响其他）、方便迁移和备份。③类比理解——虚拟化就像把一栋大房子隔成几个独立公寓，每套公寓有独立的客厅、卧室、厨房（CPU、内存、硬盘），隔墙（Hypervisor）确保互不干扰。④云计算为什么需要虚拟化——弹性伸缩需要快速创建/销毁VM，多租户需要强隔离，按量付费需要精确计量资源。' },
        { id: 'cloud_hypervisor', title: 'Hypervisor技术（Type1裸机型 vs Type2托管型）', desc: '①Type1裸机型Hypervisor——直接运行在物理硬件之上，中间没有宿主操作系统，性能损耗更低，企业级首选。代表：VMware ESXi、KVM（Linux内核模块）、Xen、微软Hyper-V。②Type2托管型Hypervisor——运行在宿主操作系统之上作为一个应用，性能有损耗但安装使用更方便。代表：VMware Workstation、VirtualBox、Parallels Desktop。③技术对比——Type1性能更高（直接访问硬件），Type2更方便（图形界面友好）；Type1用于服务器虚拟化（数据中心），Type2用于桌面虚拟化（开发测试）。④硬件辅助虚拟化——Intel VT-x/AMD-V技术在Type1和Type2中都起到加速作用——CPU提供专门的虚拟化指令集降低Hypervisor开销。' },
        { id: 'cloud_virt_platforms', title: 'VMware/KVM/Xen虚拟化平台介绍', desc: '①VMware vSphere/ESXi——企业级虚拟化的事实标准，功能最完善（vMotion在线迁移、HA高可用、DRS资源调度），商业授权费用高，适合大型企业和传统数据中心。②KVM——Linux内核原生虚拟化模块，开源免费，性能接近裸机，是OpenStack和绝大多数公有云（阿里云/华为云/AWS）的底层虚拟化技术。③Xen——早期开源虚拟化先驱，AWS早期使用Xen，现在逐渐被KVM取代，但Citrix Hypervisor（基于Xen）在桌面虚拟化仍有市场。④选型建议——传统企业用VMware（功能全+支持好），公有云/开源方案用KVM（性能好+生态强），桌面虚拟化考虑Xen/Citrix。' },
        { id: 'cloud_net_storage_virt', title: '网络虚拟化与存储虚拟化', desc: '①网络虚拟化——将物理网络设备（交换机/路由器/防火墙）抽象为虚拟网络设备。SDN软件定义网络（控制面与数据面分离）+NFV网络功能虚拟化（防火墙/负载均衡软件化）=用软件定义网络拓扑。②关键技术——虚拟交换机（OVS Open vSwitch，开源虚拟交换机标准）、VXLAN隧道（跨物理网络传输二层流量，支持大规模多租户）、SDN控制器（集中管理网络策略）。③存储虚拟化——将多个物理存储设备（SAN/NAS/本地盘）抽象为统一存储池，按需分配。④关键技术——分布式存储（Ceph，云原生分布式存储系统）、软件定义存储SDS（存储功能由软件实现，与硬件解耦）、块存储/对象存储/文件存储三种接口。⑤核心价值——网络虚拟化让"一台物理服务器内有多个虚拟网络"成为可能；存储虚拟化让"数据位置和存储设备脱钩"成为可能，两者共同构成了云基础设施的底座。' }
    ],
    summaryCard: {
        coreTakeaway: '虚拟化=在硬件和OS之间加Hypervisor层，将一台物理机变成多台虚拟机。Type1裸机型（ESXi/KVM）用于服务器，Type2托管型（VMware Workstation/VirtualBox）用于桌面。网络虚拟化（SDN+OVS+VXLAN）和存储虚拟化（Ceph+SDS）构建了云基础设施的底层能力。',
        howToLearn: '理解虚拟化核心概念→装一个VirtualBox/VMware Workstation动手创建虚拟机→学习KVM基本命令（virt-install/virsh）→了解OpenStack架构理解虚拟化在大规模场景的应用→对比VMware和KVM的差异'
    },
    whyLearn: '虚拟化是云计算的核心底座技术。理解了虚拟化，你就理解了云的"弹性」是怎么来的——为什么资源可以秒级分配，为什么一台物理机可以服务成百上千用户。这是云架构师和运维工程师的必备知识。',
    interviewQuestions: [
        { q: 'Type1和Type2 Hypervisor有什么区别？', a: 'Type1直接运行在硬件之上（如ESXi/KVM），性能更高，用于服务器虚拟化；Type2运行在宿主OS上（如VMware Workstation/VirtualBox），安装方便但有一定性能损耗，用于桌面开发测试。两者的核心区别在于是否依赖宿主操作系统——Type1没有中间层，所以性能和安全性都更好。' },
        { q: 'KVM相比VMware有什么优势和劣势？', a: '优势——开源免费（无授权费）、Linux内核原生（性能极好）、公有云广泛使用（阿里云/华为云底层都是KVM）、生态活跃（OpenStack/QEMU/Libvirt）。劣势——企业级功能不如VMware完善（vMotion/DRS等需配合其他开源组件）、商业支持不如VMware成熟、学习曲线较陡（以命令行为主）。' },
        { q: '什么是SDN？它解决了什么问题？', a: 'SDN软件定义网络——将网络的控制面和数据面分离，由集中控制器管理网络策略。解决传统网络三大痛点：①网络配置靠手动命令行效率低——SDN用API自动化配置；②网络拓扑固化不易变更——SDN用软件定义灵活拓扑；③多租户隔离困难——SDN用VXLAN等隧道技术实现大规模隔离。' }
    ],
    exampleQuestions: [
        { q: '为一所大学设计虚拟化数据中心方案', steps: '①计算虚拟化——10台物理服务器安装KVM→创建约200台虚拟机分配给各院系→用OpenStack管理→CPU过载比1:3灵活调度。②网络虚拟化——OVS虚拟交换机+VXLAN隧道隔离各院系网络→SDN控制器统一管理安全策略→南北向流量经硬件防火墙。③存储虚拟化——Ceph分布式存储集群（6节点）→提供块存储RBD（虚拟机磁盘）和对象存储RGW（教学资源）→3副本保障数据安全。④高可用——虚拟机故障自动迁移→存储多副本自动恢复→整体可用性>99.9%。预计降低成本40%，资源利用率从15%提升到65%。' }
    ],
    selfTestQuestions: [
        { q: 'Hypervisor的中文名和功能', a: '虚拟机监视器——在硬件和虚拟机之间做资源调度和隔离的软件层' },
        { q: 'Type1和Type2各举两个代表', a: 'Type1：VMware ESXi、KVM；Type2：VMware Workstation、VirtualBox' },
        { q: 'SDN核心思想', a: '控制面与数据面分离，集中控制器管理网络策略，用软件定义网络行为' }
    ],
    knowledgeChain: [
        { level: 1, name: '虚拟化基础', desc: '理解Hypervisor和VM的关系→掌握Type1与Type2的区别→了解CPU/内存/IO虚拟化原理→为后续理解Docker容器建立对比认知' },
        { level: 2, name: '企业虚拟化平台', desc: '熟练操作VMware vSphere/KVM→能独立搭建和管理虚拟化集群→这是数据中心运维工程师的核心竞争力' },
        { level: 3, name: '云基础设施', desc: '理解SDN+NFV+SDS如何构建云底层→从虚拟化视角理解公有云的产品体系→能够设计企业虚拟化架构方案' },
        { level: 4, name: '职业方向', desc: '虚拟化工程师→云计算运维工程师→云架构师→虚拟化是云计算从业者的必修基础课' }
    ]
},

cloud_docker: { title: 'Docker容器技术', icon: '🐳', course: '云计算技术及应用', courseId: 'cloud',
    desc: 'Docker是云计算时代最革命性的技术之一。如果说虚拟化解决了"一台物理机变多台"的问题，那Docker解决了"应用在不同环境中一致运行"的问题。本章从Docker与虚拟机的本质区别讲起，深入三大核心概念（镜像/容器/仓库），掌握Dockerfile编写与镜像构建，学会用Docker Compose编排多容器应用，最后搞定网络与数据卷管理——这一章带你从Docker零基础到能够容器化部署真实应用。',
    keyPoints: [
        { id: 'cloud_docker_vs_vm', title: 'Docker与虚拟机的区别（共享内核 vs 独立OS）', desc: '①核心区别——虚拟机模拟完整硬件+独立Guest OS，Docker容器共享宿主机OS内核，只隔离用户空间。②启动速度——VM分钟级（需启动完整OS），容器秒级（只需启动应用进程）。③资源开销——VM每个都要运行完整OS（GB级内存），容器只需应用+依赖（MB级）。④类比理解——VM像独立别墅（有自己全套设施），容器像公寓楼里的小单间（共享水电管道等基础设施）。⑤什么时候用VM——需要运行不同OS（Windows+Linux）、需要强安全隔离、传统企业应用。⑥什么时候用Docker——微服务架构、CI/CD流水线、开发环境统一、快速扩缩容。一句话总结——Docker更轻更快，但不是VM的完全替代品，而是互补技术。' },
        { id: 'cloud_docker_core', title: 'Docker的三大核心概念（镜像、容器、仓库）', desc: '①镜像Image——容器的静态模板，包含应用+依赖+配置，由Dockerfile构建，分层存储（每层只读），可共享和复用。类比：手机APP的安装包(APK/IPA)。②容器Container——镜像的运行实例，拥有独立的文件系统（可写层）+进程+网络+用户空间。类比：安装后正在运行的APP。一个镜像可以启动多个容器。③仓库Registry——存放和分发镜像的地方，Docker Hub（官方公共仓库），阿里云容器镜像服务（国内加速），企业可自建Harbor私有仓库。类比：应用商店，docker pull就是下载安装。④工作流程——docker build（构建镜像）→docker push（上传到仓库）→docker pull（从仓库拉取）→docker run（启动容器）→docker stop（停止容器）。' },
        { id: 'cloud_dockerfile', title: 'Dockerfile编写与镜像构建', desc: '①Dockerfile定义——文本文件，包含构建镜像所需的所有指令。②核心指令——FROM指定基础镜像（如FROM python:3.11-slim），RUN执行构建命令（如RUN pip install -r requirements.txt），COPY复制文件进镜像，WORKDIR设置工作目录，EXPOSE声明监听端口，CMD/ENTRYPOINT定义容器启动时执行的命令。③分层构建——每条指令产生一个新层，利用层缓存加速构建（不改的层复用缓存）。④最佳实践——选最小的基础镜像(slim/alpine)、合并RUN指令减少层数、COPY和RUN分开利用缓存、用.dockerignore排除无关文件、多阶段构建(multi-stage)减小最终镜像体积。⑤构建命令——docker build -t myapp:v1 . →-t命名标签，.表示Dockerfile所在目录。' },
        { id: 'cloud_docker_compose', title: 'Docker Compose多容器编排', desc: '①Docker Compose是什么——管理多容器应用的工具，用一个YAML文件定义所有服务，一条命令启动整个应用栈。②docker-compose.yml结构——version（Compose文件版本），services（定义各个容器，每个服务可设image/build/ports/volumes/environment/depends_on），networks（自定义网络），volumes（命名卷）。③常用命令——docker-compose up -d（后台启动所有服务），docker-compose down（停止并删除所有服务），docker-compose logs -f（查看日志），docker-compose ps（查看服务状态），docker-compose exec <service> sh（进入容器）。④经典案例——WordPress+MySQL双容器编排：wordpress服务依赖db服务，通过depends_on确保启动顺序，用环境变量传递数据库连接信息，volume挂载持久化数据。' },
        { id: 'cloud_docker_network', title: 'Docker网络与数据卷管理', desc: '①Docker网络模式——bridge（默认桥接网络，容器间通过IP通信，同一bridge网络内可通过容器名互相访问），host（容器直接使用宿主机网络，性能最高但端口冲突），none（无网络，完全隔离），overlay（跨主机容器通信，用于Swarm/K8s集群）。②自定义网络优势——docker network create mynet→同网络的容器自动DNS解析（容器名=主机名），比--link方式更灵活。③数据卷Volume——持久化存储，独立于容器生命周期，容器删除数据不丢。bind mount（挂载宿主机目录）vs volume（Docker管理的卷，推荐）。④常用命令——docker volume create myvol→docker run -v myvol:/data→docker volume ls→docker volume inspect。⑤最佳实践——数据库数据必须用volume持久化，日志文件用bind mount方便查看，配置文件用config/secret（Swarm模式）。' }
    ],
    summaryCard: {
        coreTakeaway: 'Docker=容器引擎，核心三要素：镜像(模板)、容器(实例)、仓库(分发中心)。Dockerfile定义镜像构建过程，Docker Compose编排多容器应用，网络(bridge/host/overlay)决定通信方式，Volume持久化数据。Docker让"在我机器上能跑"永远成为历史。',
        howToLearn: '安装Docker Desktop→拉取nginx镜像跑第一个容器→手写Dockerfile构建自己的应用镜像→用Docker Compose编排WordPress+MySQL→推送到Docker Hub→了解Docker网络和数据卷实战'
    },
    whyLearn: 'Docker是云原生时代的"标配技能"。开发、测试、部署环境一致性——不再有"在我机器上能跑"的尴尬。微服务架构的基础设施——每个服务一个容器，独立部署独立扩缩。CI/CD流水线的核心——代码提交→自动构建镜像→自动部署。Docker是DevOps工程师和后端开发的第一道技术门槛。',
    interviewQuestions: [
        { q: 'Docker镜像的分层结构是什么？有什么好处？', a: 'Docker镜像由多个只读层叠加组成，每层对应Dockerfile中的一条指令。好处：①层复用——多个镜像可以共享相同的基础层（如都基于alpine），节省磁盘空间和拉取时间。②增量构建——只重建变化的层，未变的层直接使用缓存，加速构建。③版本管理——每层有独立的哈希ID，方便回滚和版本追踪。类比理解——镜像像千层蛋糕，每层是一种原料，不同的蛋糕（镜像）可以共享相同的基础层。' },
        { q: 'Docker Compose和Dockerfile有什么区别？', a: 'Dockerfile定义单个镜像如何构建（FROM/RUN/COPY/CMD），是镜像的"配方"。Docker Compose定义多个容器如何协作运行（services/networks/volumes），是应用的"部署蓝图"。一个类比：Dockerfile=一道菜的菜谱，Docker Compose=一桌宴席的菜单和座位安排。Dockerfile是Compose的前提——Compose中的每个service都需要一个镜像（可以是Dockerfile构建的或已有的）。' },
        { q: '如何减小Docker镜像体积？', a: '①选最小基础镜像——alpine（~5MB）代替ubuntu（~70MB）、slim版本代替完整版。②多阶段构建——第一阶段编译构建，第二阶段只复制编译产物，最终镜像不含编译工具链。③合并RUN指令——减少镜像层数（RUN apt-get update && apt-get install && rm -rf /var/lib/apt/lists/*）。④.dockerignore——排除node_modules、.git等不需要的文件。⑤清理缓存——构建后删除临时文件和包管理器缓存。效果：一个Node.js应用镜像从900MB可优化到100MB以内。' }
    ],
    exampleQuestions: [
        { q: '为一个Python Flask应用编写Dockerfile并构建镜像', steps: '①编写Dockerfile——FROM python:3.11-slim→WORKDIR /app→COPY requirements.txt .→RUN pip install --no-cache-dir -r requirements.txt→COPY . .→EXPOSE 5000→CMD ["python", "app.py"]。②构建——docker build -t flask-app:v1 .③运行——docker run -d -p 8080:5000 --name myapp flask-app:v1④验证——curl http://localhost:8080。关键细节：先COPY requirements.txt再RUN pip install→利用缓存（代码改了但依赖没变时不用重装依赖）；--no-cache-dir减小镜像体积。' },
        { q: '用Docker Compose编排WordPress+MySQL双容器应用', steps: 'docker-compose.yml：version: "3.8」→services: db(image: mysql:8.0, environment配置MYSQL_ROOT_PASSWORD/MYSQL_DATABASE/MYSQL_USER/MYSQL_PASSWORD, volumes挂载db_data:/var/lib/mysql)→wordpress(image: wordpress:latest, ports: 8080:80, environment配置WORDPRESS_DB_HOST/WORDPRESS_DB_USER/WORDPRESS_DB_PASSWORD/WORDPRESS_DB_NAME, depends_on: db, volumes挂载wp_data:/var/www/html)。启动：docker-compose up -d→访问localhost:8080→WordPress安装向导。数据持久化：两个named volume(db_data, wp_data)确保容器删除后数据不丢。' }
    ],
    selfTestQuestions: [
        { q: 'Docker三大核心概念', a: '镜像(Image)、容器(Container)、仓库(Registry)' },
        { q: 'docker run -d -p 8080:80 nginx 各参数含义', a: '-d后台运行、-p 8080:80映射宿主机8080到容器80端口、nginx镜像名' },
        { q: 'Docker Compose文件格式', a: 'YAML，包含version/services/networks/volumes四大部分' }
    ],
    knowledgeChain: [
        { level: 1, name: '容器化入门', desc: '理解Docker与VM的本质区别→掌握镜像/容器/仓库的概念→能独立拉取镜像启动容器→推开容器世界的第一扇门' },
        { level: 2, name: '应用容器化', desc: '编写Dockerfile→构建镜像→Docker Compose编排多容器→将任何应用变成可移植的容器→这是DevOps工程师的日常' },
        { level: 3, name: '微服务部署', desc: 'Docker化微服务→CI/CD流水线自动构建部署→容器编排Kubernetes→从单体到分布式架构的关键一步' },
        { level: 4, name: '职业方向', desc: 'DevOps工程师、后端开发、云原生开发→Docker是现代软件工程的基础设施语言' }
    ]
},

cloud_kubernetes: { title: 'Kubernetes容器编排', icon: '☸️', course: '云计算技术及应用', courseId: 'cloud',
    desc: 'Kubernetes（K8s）是容器编排的事实标准。当Docker让你能跑单个容器时，Kubernetes让你能管理成千上万个容器的集群——自动部署、弹性伸缩、服务发现、负载均衡、滚动更新、自我修复。本章从K8s的Master/Worker架构讲起，深入Pod、Deployment、Service三大核心资源，掌握滚动更新与回滚机制，理解Service的服务发现与负载均衡，最后搞定ConfigMap与Secret的配置管理——这一章带你从单机Docker迈向真正的云原生集群管理。',
    keyPoints: [
        { id: 'cloud_k8s_arch', title: 'K8s的架构（Master/Worker、Pod、Service、Deployment）', desc: '①Master控制平面——API Server（集群统一入口，所有操作通过API）、Scheduler（调度器，决定Pod跑在哪个Worker节点）、Controller Manager（控制器，确保集群状态与期望一致）、etcd（分布式KV存储，保存集群所有配置和状态数据）。②Worker工作节点——kubelet（节点代理，接收Master指令管理Pod）、kube-proxy（网络代理，维护节点上的网络规则实现Service负载均衡）、Container Runtime（容器运行时，Docker/containerd）。③核心资源——Pod（最小调度单元，一个Pod可含1+个容器共享网络和存储）、Service（Pod的负载均衡入口，稳定的虚拟IP+端口，后端Pod变化对前端透明）、Deployment（声明式管理Pod副本数，支持滚动更新和回滚）。④类比理解——Master=工头分配任务，Worker=工人干活，Pod=工人手里的工具箱，Service=前台接待（不管哪个工人干活，访客只管找前台）。' },
        { id: 'cloud_k8s_pod', title: 'Pod的概念与生命周期', desc: '①Pod是什么——K8s的最小部署单元，一个Pod包含一个或多个紧密耦合的容器，共享网络命名空间（同一个IP和端口空间）、共享存储卷（Volume）、共享IPC命名空间。②Pod设计哲学——一个Pod内的容器总是「在一起"的：一起调度到同一台机器、一起启动、一起停止、有共同的生命周期。典型模式：主容器（应用）+Sidecar容器（日志收集/代理）。③Pod生命周期——Pending（已创建但未调度）→Running（至少一个容器运行中）→Succeeded（所有容器正常终止）→Failed（容器非零退出）→Unknown（状态未知）。④Pod探针——livenessProbe（存活探针，容器是否还活着，失败则重启）、readinessProbe（就绪探针，容器是否准备好接收流量，失败则从Service摘除）、startupProbe（启动探针，慢启动容器专用）。⑤Pod YAML定义——apiVersion: v1→kind: Pod→metadata(name/labels)→spec(containers定义镜像/端口/资源/探针)。' },
        { id: 'cloud_k8s_deployment', title: 'Deployment部署与滚动更新', desc: '①Deployment是什么——声明式管理Pod和ReplicaSet的高级控制器，定义期望状态（"我要3个nginx Pod永远运行"），控制器自动确保实际状态匹配期望。②核心配置——replicas（期望副本数）、selector（通过标签选择管理的Pod）、template（Pod模板定义）。③滚动更新RollingUpdate——逐步替换旧版本Pod为新版本（如每次替换1个，确保服务不中断）。关键参数：maxSurge（更新期间最多超出几个Pod）、maxUnavailable（更新期间最多几个Pod不可用）。④回滚——kubectl rollout undo deployment/xxx→K8s保留历史ReplicaSet→一键回退到任意版本。⑤更新策略——RollingUpdate（默认，逐步替换，零停机）vs Recreate（先删光再重建，有停机时间，适用于数据库等不支持多版本共存的场景）。⑥常用命令——kubectl create deployment→kubectl get deployments→kubectl describe deployment→kubectl scale deployment --replicas=5→kubectl set image deployment/xxx nginx=nginx:1.19→kubectl rollout status/undo/history。' },
        { id: 'cloud_k8s_service', title: 'Service服务发现与负载均衡', desc: '①Service是什么——为一组Pod提供稳定的网络访问入口。Pod的IP是动态的（重启会变），但Service提供一个不变的ClusterIP和DNS名，自动将请求负载均衡到后端健康的Pod。②Service类型——ClusterIP（默认，集群内部访问）、NodePort（在每个节点上开一个端口，可从集群外通过<nodeIP>:<nodePort>访问）、LoadBalancer（云厂商提供的负载均衡器，自动分配公网IP，如阿里云SLB/AWS ELB）、ExternalName（DNS别名，将Service映射到外部域名）。③Service工作原理——通过label selector选择目标Pod→kube-proxy在节点上创建iptables/IPVS规则→请求到达ClusterIP→根据规则转发到某个PodIP。④服务发现——CoreDNS为每个Service创建A记录→service-name.namespace.svc.cluster.local→Pod内直接通过Service名访问。⑤Headless Service——clusterIP设置为None→不做负载均衡→返回所有Pod IP列表→适用于StatefulSet（如数据库集群需要直接访问每个Pod）。' },
        { id: 'cloud_k8s_config', title: 'ConfigMap与Secret配置管理', desc: '①为什么需要ConfigMap/Secret——将配置从镜像中解耦，同一个镜像可以通过不同配置运行在不同环境（dev/staging/prod），符合12-Factor App的"配置与代码分离"原则。②ConfigMap——存储非敏感的明文配置（如数据库URL、日志级别、应用参数）。使用方式：作为环境变量注入容器（envFrom.configMapRef）、作为文件挂载到容器（volume挂载）、作为命令行参数。③Secret——存储敏感信息（密码、Token、SSH密钥），数据以Base64编码存储（注意：Base64是编码不是加密，生产环境需配合RBAC权限控制和etcd加密）。类型：Opaque（通用键值）、kubernetes.io/dockerconfigjson（镜像仓库认证）、kubernetes.io/tls（TLS证书）。④创建方式——kubectl create configmap app-config --from-literal=DB_HOST=mysql --from-file=config.properties→kubectl create secret generic db-secret --from-literal=password=xxx。⑤最佳实践——不要将ConfigMap/Secret写死在Pod定义中，用envFrom或volume引用；配合RBAC限制Secret访问权限；敏感信息生产环境应使用外部密钥管理系统（如HashiCorp Vault、阿里云KMS）。' }
    ],
    summaryCard: {
        coreTakeaway: 'K8s=容器编排平台。Master(API Server/Scheduler/Controller)+Worker(kubelet/kube-proxy)=控制架构。Pod(最小调度单元)→Deployment(声明式管理+滚动更新)→Service(稳定入口+负载均衡)→ConfigMap/Secret(配置与代码分离)。K8s让容器从"手工作坊"进入"自动化工厂"。',
        howToLearn: '理解K8s架构图→用minikube/kind搭本地K8s环境→创建第一个Pod/Deployment/Service→体验滚动更新和回滚→部署一个微服务Demo→理解ConfigMap/Secret的使用场景→学习kubectl常用命令'
    },
    whyLearn: 'Kubernetes是云原生时代的"操作系统"。不管你是前端、后端还是运维，最终你的代码都会跑在K8s上。理解K8s=理解现代软件基础设施的运转方式。K8s认证（CKA/CKAD）是DevOps和SRE岗位的硬通货。',
    interviewQuestions: [
        { q: 'Pod和Container的关系是什么？为什么需要Pod这个抽象层？', a: 'Pod是K8s的最小调度单元，一个Pod可以包含多个容器。需要Pod的原因：①紧密耦合的容器需要共享资源（网络、存储、IPC）——如应用容器+日志Sidecar，它们需要共享同一个网络命名空间和日志卷。②Pod是原子调度单位——Pod内的容器总是被调度到同一台机器。③Pod提供生命周期管理——容器探针、重启策略等以Pod为单位。一句话：Pod=容器的"包装盒"，盒内的容器同生共死、资源共享。' },
        { q: 'Deployment的滚动更新是如何工作的？如果更新过程中发现问题怎么办？', a: '滚动更新：①创建新ReplicaSet→②逐步创建新Pod并验证就绪→③同时逐步删除旧Pod→④重复直到全部替换。通过maxSurge和maxUnavailable控制更新速度。发现问题：kubectl rollout undo deployment/xxx→回滚到上一个版本→K8s会自动反向执行滚动更新。Deployment保留最近10个ReplicaSet用于回滚。也可以kubectl rollout pause暂停更新排查问题。' },
        { q: 'Service有哪几种类型？各适用于什么场景？', a: '①ClusterIP（默认）——集群内部访问，如微服务间调用（前端Pod→后端Service→后端Pod）。②NodePort（30000-32767）——测试环境/简单外部访问，每个节点开一个端口，不依赖云厂商。③LoadBalancer——生产环境外部流量入口，依赖云厂商的LB服务（SLB/ELB），自动分配公网IP。④ExternalName——将外部服务（如外部数据库）映射到集群内部DNS。选型：内部通信用ClusterIP，外部访问生产用LoadBalancer，开发测试用NodePort或kubectl port-forward。' }
    ],
    exampleQuestions: [
        { q: '为一个微服务应用编写完整的K8s部署清单（Deployment + Service + ConfigMap）', steps: '①ConfigMap——apiVersion: v1, kind: ConfigMap, metadata: name: app-config, data: APP_ENV: "production", DB_HOST: "mysql-service"。②Deployment——apiVersion: apps/v1, kind: Deployment, spec: replicas: 3, selector.matchLabels: app: myapp, template含容器定义：image: myapp:v2, ports: containerPort: 3000, envFrom.configMapRef: app-config, resources(requests/limits)。③Service——apiVersion: v1, kind: Service, spec: selector: app: myapp, ports: port:80 targetPort:3000, type: LoadBalancer。④部署顺序：kubectl apply -f configmap.yaml→kubectl apply -f deployment.yaml→kubectl apply -f service.yaml→验证kubectl get all。' },
        { q: '设计一个零停机时间的应用更新方案', steps: '①Deployment配置readinessProbe→K8s只有探针通过才将Pod加入Service→新Pod未就绪不会接收流量。②设置滚动更新参数——strategy.rollingUpdate.maxSurge: 1, maxUnavailable: 0→确保更新期间至少3个Pod始终保持可用。③配置PodDisruptionBudget——minAvailable: 2→主动驱逐时至少保持2个Pod。④优雅关闭——容器设置preStop hook→收到SIGTERM后先摘除流量再退出→给现有请求处理时间。⑤验证流程——kubectl set image→kubectl rollout status→监控日志和指标→确认无5xx错误→更新完成。' }
    ],
    selfTestQuestions: [
        { q: 'K8s Master三大核心组件', a: 'API Server（统一入口）、Scheduler（调度器）、Controller Manager（控制器），etcd存储所有数据' },
        { q: 'Pod和Deployment的区别', a: 'Pod是单个实例，Deployment管理Pod副本集，支持滚动更新和回滚' },
        { q: 'Service的ClusterIP和NodePort区别', a: 'ClusterIP集群内部访问，NodePort每个节点开端口可从外部访问' }
    ],
    knowledgeChain: [
        { level: 1, name: 'K8s基础概念', desc: '理解Master/Worker架构→掌握Pod/Deployment/Service三大核心资源→能用kubectl完成基本操作→进入容器编排世界' },
        { level: 2, name: '容器编排', desc: '编写K8s YAML→管理多服务部署→滚动更新零停机→从Docker Compose到K8s的跨越→单机到集群' },
        { level: 3, name: '大规模集群管理', desc: 'Helm包管理→监控告警Prometheus/Grafana→日志收集EFK→服务网格Istio→从管理几个服务到管理几百个服务' },
        { level: 4, name: '职业方向', desc: '云原生架构师、SRE工程师、DevOps工程师→K8s是云原生时代的核心技术→掌握K8s=掌握大规模系统的运维新范式' }
    ]
},

cloud_practice: { title: '云平台实践', icon: '🚀', course: '云计算技术及应用', courseId: 'cloud',
    desc: '云平台实践是理论落地的战场。前面学了云计算理论、虚拟化和容器技术，本章带你真正走进云平台——亲手创建云服务器ECS/EC2，配置对象存储OSS/S3，搭建云数据库RDS，体验Serverless无服务器计算，最后掌握云原生应用设计的12-Factor App原则。学完这一章，你就是一个能独立在云上部署应用的工程师了。',
    keyPoints: [
        { id: 'cloud_ecs', title: '云服务器ECS/EC2的创建与配置', desc: '①ECS/EC2是什么——弹性云服务器/弹性计算云，可以在云端快速创建和管理虚拟服务器，相当于"云上的虚拟机"。②创建流程——选择地域（离用户近）→选择实例规格（CPU核数+内存，如2vCPU 4GB）→选择镜像（Linux: CentOS/Ubuntu/Alibaba Cloud Linux, Windows）→配置存储（系统盘40GB起+数据盘按需）→配置网络（VPC专有网络+交换机+是否分配公网IP）→配置安全组（防火墙规则，如开放22/80/443端口）→设置密钥对（SSH远程登录，.pem文件）→创建实例→几分钟后即可登录。③连接方式——ssh -i key.pem root@<公网IP> 或使用云厂商控制台的远程连接。④初始配置——更新系统(yum update/apt update)→安装常用工具→配置时区→配置Swap→安全加固（改SSH端口、禁root密码登录、配fail2ban）。⑤成本优化——按量付费（测试用）、包年包月（生产）、竞价实例（Spot，低成本批处理）、预留实例（长期折扣）。' },
        { id: 'cloud_oss', title: '对象存储OSS/S3的使用', desc: '①对象存储是什么——海量、安全、低成本、高可靠的云存储服务，适合存放图片、视频、日志、备份等非结构化数据。②核心概念——Bucket（存储空间，全局唯一名称，每个Bucket独立配置权限和地域）、Object（存储对象，文件+元数据，通过Key唯一标识）、Endpoint（访问域名）。③存储类型——标准存储（频繁访问，高可靠）、低频访问（不常访问，低存储费+取回费）、归档存储（长期存档，最便宜但取回需解冻，分钟级）、冷归档（极少访问，最极致的成本）。④访问控制——公共读/私有（Bucket ACL）、RAM策略（细粒度权限）、临时授权（STS Token，移动端直传）、签名URL（临时分享链接，可设有效期）。⑤静态网站托管——Bucket开启静态网站托管→上传index.html→设置Bucket策略为公共读→通过Bucket域名直接访问→配合CDN加速→成本极低的静态站方案。⑥SDK使用——阿里云OSS SDK/AWS SDK(boto3)→上传/下载/列举/删除/分片上传（大文件）。' },
        { id: 'cloud_rds', title: '云数据库RDS的配置与连接', desc: '①RDS是什么——关系型数据库服务，云厂商帮你管理数据库的安装、备份、容灾、监控、升级，你只需要用。支持MySQL/SQL Server/PostgreSQL/MariaDB。②创建流程——选择数据库类型和版本→选择规格（CPU/内存/存储）→配置网络（VPC+交换机，建议不分配公网IP，通过ECS内网连接）→设置账号密码→配置白名单（允许访问的IP或ECS内网段）→创建→约5分钟就绪。③高可用配置——主备架构（一主一备，自动故障切换，连接地址不变）、三节点企业版（更高可用性）、只读实例（分担读压力，最多10个，读写分离）。④备份与恢复——自动备份（可设备份时间和保留天数）、手动备份、按时间点恢复（binlog回放，精确到秒）、跨地域备份（容灾）。⑤连接与使用——获取内网连接地址→从ECS：mysql -h <RDS内网地址> -u <用户名> -p→从本地（需开公网IP或通过跳板机）。⑥安全最佳实践——不开公网访问、白名单最小化、使用SSL加密连接、定期更换密码、开启SQL审计日志。' },
        { id: 'cloud_serverless', title: 'Serverless无服务器计算', desc: '①Serverless是什么——不需要管理服务器，只需上传代码，平台自动分配资源执行，按调用次数和运行时长付费（不调用不付费）。不是真的"没有服务器"，而是你不需要关心服务器的存在。②核心产品——阿里云函数计算FC/AWS Lambda。③工作模式——事件驱动：上传代码→配置触发器（HTTP请求/OSS上传/定时任务/消息队列）→触发时自动启动实例执行→执行完自动回收→毫秒级弹性伸缩（从0到10000+并发）。④函数编写——支持Python/Node.js/Java/Go等主流语言，函数签名：def handler(event, context): ... return response。event是触发事件数据，context是运行时信息。⑤冷启动问题——函数长时间未调用→实例被回收→下次调用需要重新加载→延迟几十毫秒到几秒→优化：定时预热、减小依赖包、使用预留实例。⑥适用场景——Web API后端（配合API网关）、定时任务（替代cron）、数据处理（OSS图片上传→自动触发→压缩/加水印→存回OSS）、实时流处理、IoT数据接收。⑦与容器的关系——Serverless适合事件驱动的不规则短任务，K8s适合长时间运行的服务，两者互补非替代。' },
        { id: 'cloud_12factor', title: '云原生应用的设计原则（12-Factor App）', desc: '12-Factor App是Heroku提出的云原生应用方法论，是构建SaaS应用的最佳实践。①基准代码——一份代码库，多次部署（dev/staging/prod，通过环境差异区分，不是代码分支）。②依赖——显式声明依赖（requirements.txt/package.json），不依赖隐式的系统工具。③配置——配置与代码严格分离，存储在环境变量中（开发/测试/生产配置不同，但代码相同）。④后端服务——把数据库、缓存、消息队列等作为附加资源（通过URL/连接串连接，可以随时替换而不改代码）。⑤构建-发布-运行——严格分离三个阶段（构建产出镜像、发布结合配置、运行启动实例）。⑥进程——应用作为无状态进程运行（状态外存，如数据库/Redis，进程本身不保存状态→水平扩展的基础）。⑦端口绑定——应用通过绑定端口暴露服务（HTTP服务监听在$PORT环境变量指定的端口）。⑧并发——通过进程模型扩展（水平扩展进程数，而不是垂直扩大单个进程）。⑨易处理——进程可快速启动和优雅关闭（收到SIGTERM→停止接收新请求→等现有请求完成→退出）。⑩开发/生产环境一致——尽量保持环境一致（开发用Docker，生产用K8s，但容器内环境一致）。⑪日志——将日志作为事件流输出到stdout/stderr→由日志收集系统统一处理。⑫管理进程——一次性管理任务（数据库迁移、数据修复脚本）作为独立的一次性进程运行。' }
    ],
    summaryCard: {
        coreTakeaway: '云平台实践=把前面学的理论变成动手能力。ECS/EC2（计算资源）→OSS/S3（存储）→RDS（数据库）→Serverless（无服务器计算）→12-Factor App（云原生设计原则）。会用云平台=能从零搭建生产级应用基础设施。',
        howToLearn: '注册阿里云/AWS免费账号→创建第一台ECS→搭建Nginx网站→上传文件到OSS并配置CDN→创建RDS并连接→编写一个Serverless函数并配置API网关触发器→对照12-Factor审视自己的项目→持续动手'
    },
    whyLearn: '云平台是所有技术落地的地方。后端代码跑在云服务器上、图片存在对象存储里、数据库用云数据库、定时任务用Serverless——云平台是软件工程师的"工作车间"。企业上云是大势所趋，懂云平台操作=直接的生产力。',
    interviewQuestions: [
        { q: '对象存储和块存储有什么区别？分别适用于什么场景？', a: '块存储（如云盘/EBS）——像一块硬盘，可挂载到ECS/EC2上，格式化为文件系统使用，低延迟、高IOPS、支持随机读写，适合数据库、系统盘。对象存储（如OSS/S3）——通过HTTP API访问，无限容量、低成本、数据冗余高（多副本/跨地域），但延迟较高，不适合数据库这种随机读写场景，适合静态资源、备份、日志、大数据。一句话：块存储=云硬盘（给机器用），对象存储=云网盘（给应用用）。' },
        { q: 'Serverless的优缺点是什么？什么场景不适合用Serverless？', a: '优点——免运维（零服务器管理）、极致弹性（从0到万级并发自动扩缩）、按调用付费（不调用不付费，适合低频场景）、快速上线（只写代码不用管基础设施）。缺点——冷启动延迟（函数长时间不用后首次调用慢）、执行时间限制（通常15分钟，不适合长任务）、状态管理困难（函数无状态，每次调用独立）、厂商锁定（各家的函数计算API和触发器生态不同）。不适合场景：长时间运行的WebSocket连接、需要GPU的训练任务、需要固定IP的金融系统、超低延迟要求（<1ms）的实时交易。' },
        { q: '12-Factor App中"配置与代码分离"的核心价值是什么？怎么实践？', a: '核心价值：①同一个镜像可以在dev/staging/prod运行而不需要重新构建——通过不同环境变量注入不同配置。②配置变更不需要重新部署代码——改环境变量重启即可。③敏感信息不进入代码仓库——数据库密码/API Key等通过Secret管理。实践：代码中通过环境变量读取配置（如os.getenv("DB_HOST")），K8s中用ConfigMap存普通配置、Secret存敏感配置，注入Pod的环境变量。本地开发用.env文件（入.gitignore）。' }
    ],
    exampleQuestions: [
        { q: '为一个Web应用设计完整的阿里云部署架构', steps: '①计算——2台ECS（2vCPU 4GB，跨可用区部署，SLB负载均衡前端流量）→弹性伸缩组（按CPU>70%自动加机器，最大5台）。②存储——OSS存用户上传的图片/文件→CDN加速全国访问→图片处理（裁剪/水印）通过OSS的图片处理功能。③数据库——RDS MySQL 主备版（4核8GB，不开公网，仅内网访问）→Redis缓存热数据（读写分离：写RDS，读Redis）→自动备份每天凌晨2点，保留7天。④安全——安全组最小权限（80/443对外，22仅堡垒机IP）、WAF防护、DDoS高防、SSL证书。⑤监控——云监控（CPU/内存/磁盘/网络）+ 日志服务（应用日志集中收集分析）+ 告警（短信/邮件）。⑥成本估算——ECS 2台~500元/月 + RDS~800元/月 + OSS+CDN~200元/月 + Redis~300元/月 ≈ 2000元/月（可支撑日均10万PV）。' },
        { q: '编写一个Serverless图片压缩函数（OSS触发→压缩→存回OSS）', steps: '①函数配置——Python 3.9运行时，内存512MB，超时60秒，触发器设为OSS的PutObject事件。②代码逻辑——def handler(event, context): 从event中获取Bucket和Object Key→用OSS SDK下载原图→PIL库resize压缩（如压缩到宽800px，质量85%）→上传到OSS的/compressed/目录→返回处理结果。③部署——在函数计算控制台粘贴代码→配置环境变量（OSS_ENDPOINT等）→配置RAM角色（授权访问OSS）→设置触发器→上传一张图到OSS测试→查看/compressed/目录结果。注意：函数需要配置足够的超时（大图处理）和内存（PIL库开销）。' }
    ],
    selfTestQuestions: [
        { q: '安全组的作用', a: '虚拟防火墙，控制ECS实例的入方向和出方向流量（允许/拒绝特定IP和端口）' },
        { q: 'OSS三种存储类型', a: '标准存储（频繁访问）、低频访问（不常访问）、归档存储（长期存档）' },
        { q: 'Serverless计费方式', a: '按调用次数+运行时长(毫秒级)+内存规格计费，不调用不付费' }
    ],
    knowledgeChain: [
        { level: 1, name: '云资源操作', desc: '会创建ECS/OSS/RDS→能配置网络和安全组→能通过SSH/API连接→把理论变成控制台上的动手能力' },
        { level: 2, name: '云架构设计', desc: '综合使用计算+存储+数据库+CDN→设计高可用架构→成本优化→从会用单一服务到会设计整体方案' },
        { level: 3, name: '云原生开发', desc: 'Serverless函数→12-Factor App→CI/CD→Infrastructure as Code(Terraform/Pulumi)→云成为代码的一部分' },
        { level: 4, name: '职业方向', desc: '云架构师、全栈开发、云工程师、DevOps工程师→云平台实践=从教室到生产环境的最后一道桥' }
    ]
}

};

// ========== 移动应用程序开发 知识详情数据 ==========
var knowledgeDataMobile = {

mobiledev_basics: { title: '移动开发基础', icon: '📱', course: '移动应用程序开发', courseId: 'mobiledev',
    desc: '移动开发基础是你进入App开发世界的第一站。从了解移动开发的历史演进——从塞班到iOS/Android的崛起，到认清原生开发、WebApp、混合开发和跨平台开发之间的本质区别，再到动手搭建Android Studio和Xcode开发环境。学完这一章，你将理解移动开发的全景图，拥有在不同场景下选择开发方式的能力。',
    keyPoints: [
        { id: 'mobiledev_history', title: '移动开发的发展历程与趋势', desc: '①早期时代——塞班(Symbian)统治功能机时代→Java ME跨平台先驱但体验差→2007年iPhone发布重新定义了手机→2008年Android发布HTC G1→两大平台至今统治。②iOS发展——Objective-C→Swift(2014)→SwiftUI(2019)→从命令式到声明式UI。③Android发展——Java→Kotlin(2017官方首选)→Jetpack Compose(2021声明式UI)。④趋势——5G+折叠屏+AI端侧推理+AR/VR+即时应用(Instant App)→跨平台框架(Flutter/React Native)占比持续上升→超级App生态(微信小程序等)。' },
        { id: 'mobiledev_dev_types', title: '原生开发、WebApp、混合开发、跨平台开发的区别', desc: '①原生开发——用平台官方语言(Android:Kotlin/Java, iOS:Swift/Objective-C)直接调用系统API→性能最好·体验最流畅·成本最高(双端各自开发)。②WebApp——用HTML/CSS/JS开发的网页→运行在手机浏览器中→跨平台·免安装→但性能差·无法调用硬件·体验差。③混合开发——用Web技术写页面→用原生壳(WebView)包装→通过JS Bridge调用原生能力→代表:Ionic/Cordova→一套代码双端运行·性能介于Web和原生之间。④跨平台开发——用统一语言(JS/Dart)写一套代码→编译成原生组件运行→代表:React Native(JS→原生桥接)/Flutter(Dart→自绘引擎)→接近原生性能·一套代码→是目前主流趋势。' },
        { id: 'mobiledev_android_env', title: 'Android开发环境搭建（Android Studio）', desc: '①Android Studio——Google官方IDE，基于IntelliJ IDEA，免费。②安装步骤——下载Android Studio(developer.android.com/studio)→安装(勾选Android SDK和AVD虚拟设备)→首次启动选Standard安装→等SDK下载完成。③核心组件——SDK Manager(下载不同版本Android SDK/工具)→AVD Manager(创建模拟器:选设备型号/系统镜像/内存/分辨率)→Gradle(构建工具，管理依赖和编译)。④项目结构——app/src/main/java(Kotlin/Java代码)→res/layout(XML布局文件)→res/values(strings.xml/colors.xml/ themes.xml资源)→AndroidManifest.xml(四大组件声明+权限)→build.gradle(依赖配置)。⑤关键配置——minSdk(最低支持版本)→targetSdk(目标版本)→compileSdk(编译版本)。' },
        { id: 'mobiledev_ios_env', title: 'iOS开发简介（Xcode、SwiftUI）', desc: '①Xcode——Apple官方IDE，只能在macOS运行，App Store下载。②核心组件——Interface Builder(拖拽式UI设计,与代码关联)→Simulator(模拟各种iPhone/iPad型号)→Instruments(性能分析工具)。③Swift语言——Apple在2014年发布，替代Objective-C→类型安全·语法现代·可选型(Optional)是核心特性→Playground可以实时看代码运行结果。④SwiftUI——2019年WWDC发布，声明式UI框架→用Swift代码描述界面→预览实时刷新→代表iOS开发未来方向。⑤项目结构——App入口( SwiftUI App)→Scene(窗口场景)→View(视图组件)→Model(数据模型)。注意:iOS开发需要Apple开发者账号(个人$99/年)，真机调试必须签名。' }
    ],
    summaryCard: {
        coreTakeaway: '移动开发=选平台(iOS/Android/跨平台)+选方式(原生/混合/跨平台)+搭建环境(Android Studio/Xcode)→原生=极致体验高成本→跨平台(Flutter/RN)=快速迭代低成本→没有银弹→选型看团队·预算·需求。',
        howToLearn: '安装Android Studio→创建Hello World项目→跑在模拟器上→修改UI→了解项目结构→有Mac的同学也装Xcode对照→「跑起来」是第一目标'
    },
    whyLearn: '移动互联网时代，手机App是用户使用互联网的第一入口。学移动开发=掌握创造直接触达数十亿用户产品的能力。四大开发范式的理解能帮你根据项目需求做出最优技术选型——优秀的技术决策比正确的代码更重要。',
    interviewQuestions: [
        { q: '原生开发和跨平台开发的核心区别是什么？各自的优势和劣势？', a: '原生开发：用平台官方语言和API→性能最优、体验流畅、可第一时间使用最新系统特性→劣势是需要iOS和Android各自开发一套(双倍人力成本)。跨平台开发(Flutter/RN)：一套代码双端运行→开发效率高、代码维护成本低、迭代速度快→劣势是性能略逊于原生、新系统特性有延迟、原生复杂功能仍需写原生代码桥接。选型原则：对性能体验要求极致选原生(如游戏、AR应用)，追求快速迭代和成本控制选跨平台。' },
        { q: 'Android项目的基本结构是什么？每个目录/文件的作用？', a: 'app/src/main/java：Kotlin/Java源码。app/src/main/res/layout：XML布局文件(界面设计)。app/src/main/res/values：字符串、颜色、主题等资源。app/src/main/res/drawable：图片、图标。app/src/main/res/mipmap：应用启动图标。AndroidManifest.xml：声明四大组件、申请权限、配置应用信息。build.gradle(Module级)：依赖管理和编译配置。build.gradle(Project级)：全局编译配置。Gradle Scripts：构建脚本集合。' },
        { q: '什么是声明式UI？它和命令式UI的区别是什么？', a: '命令式UI(传统Android XML/iOS UIKit)：你告诉系统"怎么做"——先找到Button→设置文字→设置颜色→设置点击事件→每一步都是命令。声明式UI(Compose/SwiftUI)：你告诉系统"长什么样"——用代码描述界面：Button("点击我") { ... }→系统自动渲染→数据变了界面自动更新。声明式的优势：代码更简洁、状态和UI自动同步(不需要手动findViewById)、更少bug。这就是从"去厨房做菜"到"告诉厨师你要什么菜"的转变。' }
    ],
    exampleQuestions: [
        { q: '为"待办事项App"选择合适的开发方案并说明理由', steps: '①需求分析——待办事项App：界面不复杂(列表+详情+表单)、不需要极端性能、需要快速上线验证、团队只有Web前端→推荐React Native或Flutter跨平台方案。②React Native方案——团队有JS基础可快速上手→用Expo脚手架快速初始化→一套代码跑iOS+Android→如遇到性能问题再针对热点用原生模块优化。③Flutter方案——如果需要更流畅的60fps动画和复杂自定义UI→Flutter自绘引擎更优→Dart语言学习成本略高但值得。④纯原生方案——如果团队已有iOS和Android各一人→也可以各写原生→长期维护更可控。结论：待办事项App优先跨平台快速验证→市场反馈好再决定是否原生重写核心模块。' },
        { q: '搭建Android Studio环境并创建第一个项目', steps: '①下载安装——去developer.android.com/studio下载→双击安装→一路Next→等组件下载(需要较好的网络)→完成后打开。②首配置——Welcome界面→Configure→SDK Manager→确认SDK Platforms至少装一个Android版本(如API 34)→SDK Tools确保Android SDK Build-Tools和Android Emulator已安装。③创建项目——New Project→Empty Views Activity→Name:HelloWorld→Package:com.example.helloworld→Language:Kotlin→Minimum SDK:API 24(覆盖95%+设备)→Finish→等Gradle同步(第一次较慢)。④运行——顶部工具栏选择模拟器→如果没有先AVD Manager创建(选Pixel 6, API 34)→点Run(绿色三角)→等编译安装→模拟器上看到"Hello World」→成功！' }
    ],
    selfTestQuestions: [
        { q: 'Android Studio是基于哪个IDE开发的？', options: ['Eclipse', 'Visual Studio', 'IntelliJ IDEA', 'Xcode'], answer: 2 },
        { q: '以下哪种开发方式的"一套代码双端运行"能力最强？（代码复用率最高）', options: ['原生开发', 'WebApp', '跨平台开发(Flutter/RN)', '所有方式相同'], answer: 2 },
        { q: 'Android项目的Manifest文件主要用来做什么？', options: ['写业务逻辑', '声明组件和权限', '管理依赖', '打包APK'], answer: 1 },
        { q: 'iOS开发必须使用什么操作系统？', options: ['Windows', 'Linux', 'macOS', '任意系统'], answer: 2 }
    ],
    knowledgeChain: {
        chain: ['移动开发全景→平台选型→环境搭建→Hello World→移动开发者'],
        whyImportant: '这是移动开发的第一课——懂全景、会选型、能搭环境、能跑起来。选错开发方式=项目还没开始就埋下大坑，理解每种方式的边界=成熟开发者的标志。'
    },
    roadmapNodes: [
        { level: 1, name: '发展历程', desc: '从塞班到iOS/Android→理解为什么今天是这样→移动开发的过去现在和未来' },
        { level: 2, name: '开发范式', desc: '原生·WebApp·混合·跨平台→理解每种方式的边界和代价→这是技术选型的基础' },
        { level: 3, name: '环境搭建', desc: 'Android Studio/Xcode→跑起第一个App→环境=开发者的武器库' },
        { level: 4, name: '职业方向', desc: 'Android开发、iOS开发、跨平台开发、移动端架构师→移动开发=人类和手机之间的桥梁' }
    ]
},

mobiledev_android: { title: 'Android基础', icon: '🤖', course: '移动应用程序开发', courseId: 'mobiledev',
    desc: 'Android基础是Android开发的核心骨架。本章将从Android的四大组件（Activity、Service、BroadcastReceiver、ContentProvider）出发，理解Android应用的架构模式；学习三种主流布局构建灵活界面；掌握常用控件的使用；理解Intent作为组件间通信的桥梁；最后深入Activity生命周期——这是每个Android开发者必须刻在骨子里的知识。',
    keyPoints: [
        { id: 'mobiledev_components', title: 'Android四大组件（Activity、Service、BroadcastReceiver、ContentProvider）', desc: '①Activity——用户界面组件，每个屏幕是一个Activity，负责显示UI和交互。②Service——后台运行组件，没有界面→播放音乐/下载文件/后台计算→即使App切到后台Service仍可运行。③BroadcastReceiver——广播接收者→监听系统或应用发出的广播→收到开机完成/网络变化/电量低等事件→被动响应式组件。④ContentProvider——数据共享组件→将本应用的数据暴露给其他应用访问→系统联系人/日历就是通过ContentProvider共享的→自定义Provider实现跨App数据共享。' },
        { id: 'mobiledev_layout', title: 'UI布局（LinearLayout、RelativeLayout、ConstraintLayout）', desc: '①LinearLayout——线性布局→子View按水平或垂直方向依次排列→android:orientation="vertical/horizontal」→简单直观但嵌套深影响性能。②RelativeLayout——相对布局→子View通过相对兄弟View或父容器定位→layout_below/layout_toRightOf/layout_alignParentTop→灵活但关系复杂时代码难维护。③ConstraintLayout——约束布局(2016 Google推出)→子View通过约束(Constraint)关系定位→一个View最少两个约束(水平和垂直各一)→打破嵌套地狱→性能最优·可视化拖拽·推荐首选。④布局属性——layout_width/layout_height(match_parent/wrap_content)·padding(内边距)·margin(外边距)·gravity(子View对齐)·layout_gravity(自身对齐)。' },
        { id: 'mobiledev_widgets', title: '常用控件（Button、TextView、EditText、RecyclerView）', desc: '①TextView——显示文字→text设置内容·textSize字体大小(sp)·textColor颜色·singleLine单行·maxLines最大行数·ellipsize省略方式。②Button——按钮→继承自TextView→onClick处理点击→MaterialButton多样式。③EditText——输入框→inputType(text/textPassword/number/phone/email)→hint提示文字→maxLength最大长度。④RecyclerView——列表控件(替代已废弃的ListView)→高效显示大量数据(只渲染屏幕可见的Item+几个缓冲)→需要Adapter(数据源+创建ItemView)+LayoutManager(Linear/Grid/Staggered排列方式)→ItemView回收复用机制→是Android最重要的控件之一。' },
        { id: 'mobiledev_intent', title: 'Intent与页面跳转', desc: '①Intent是什么——Android组件间通信的信使→用于启动Activity/Service/发送广播→分为显式Intent(明确指定目标组件类名)和隐式Intent(指定Action/Data/Category，系统匹配合适的组件)。②页面跳转——startActivity(Intent(this, TargetActivity::class.java))→显式跳转。隐式跳转→Intent(Intent.ACTION_VIEW, Uri.parse("https://example.com"))→系统打开浏览器。③传递数据——intent.putExtra("key", value)→目标Activity中intent.getStringExtra("key")获取→支持基本类型+Serializable/Parcelable对象。④startActivityForResult——启动目标Activity→目标Activity关闭时通过setResult回传数据→onActivityResult接收→实现页面间的双向数据交换。' },
        { id: 'mobiledev_lifecycle', title: 'Activity生命周期', desc: '①7个回调方法——onCreate(创建·初始化·setContentView)→onStart(可见·但不在前台)→onResume(前台可交互·获焦点)→onPause(部分遮挡·不可交互·保存数据)→onStop(完全不可见·释放资源)→onDestroy(销毁·最后的清理)→onRestart(从Stop回到Start)。②生命周期配对——onCreate↔onDestroy(完整生命周期)→onStart↔onStop(可见生命周期)→onResume↔onPause(前台生命周期)。③典型场景——打开App:onCreate→onStart→onResume。按Home键:onPause→onStop。切回来:onRestart→onStart→onResume。旋转屏幕:onPause→onStop→onDestroy→onCreate→onStart→onResume(默认重建)。按返回键:onPause→onStop→onDestroy。④重要原则——onPause中保存重要数据·onPause不要做耗时操作(影响下一个Activity启动速度)。' }
    ],
    summaryCard: {
        coreTakeaway: 'Android基础=四大组件(Activity UI·Service后台·BroadcastReceiver广播·ContentProvider数据共享)+三大布局(ConstraintLayout首选)+常用控件(RecyclerView是灵魂)+Intent(组件间的桥梁)+Activity生命周期(7个回调·不可逾越的面试高频考点)。',
        howToLearn: '新建一个项目→用ConstraintLayout做登录页→加RecyclerView做列表→点按钮跳转新Activity→在两个Activity生命周期回调中打Log→观察切换时Log的输出顺序→多动手观察·少死记硬背'
    },
    whyLearn: 'Android基础是整个Android开发的基石。不理解四大组件就不知道Android App的架构模式；不懂ConstraintLayout就写不出灵活高效的界面；不会用RecyclerView就等于不会做App；不理解Intent就不知道页面怎么跳转；不懂生命周期就无法避免崩溃和内存泄漏。这五个知识块=Android开发者吃饭的本事。',
    interviewQuestions: [
        { q: 'Android四大组件各自的作用是什么？哪些需要在Manifest中声明？', a: 'Activity(用户界面)→Service(后台服务)→BroadcastReceiver(广播接收)→ContentProvider(数据共享)。四大组件都必须在AndroidManifest.xml中声明（除了动态注册的BroadcastReceiver可以通过代码registerReceiver注册）。每个组件需要<intent-filter>指定能响应的Intent类型。未声明的组件调用会直接崩溃。' },
        { q: 'ConstraintLayout相比LinearLayout和RelativeLayout的优势是什么？', a: '①扁平化——ConstraintLayout可以大幅减少布局嵌套层级(ConstraintLayout→直接放子View→不需要LinearLayout套LinearLayout)，而每减少一层嵌套渲染时间可减少30%-50%。②灵活——通过约束关系可以实现各种复杂布局(百分比定位/链/引导线/屏障/辅助线)。③可视化——Android Studio的Layout Editor完美支持ConstraintLayout的拖拽和约束编辑。④Google推荐——官方从2016年起推荐ConstraintLayout作为默认根布局。核心原则：布局深度尽量不超过5层，用ConstraintLayout替代嵌套LinearLayout。' },
        { q: 'onCreate和onStart的区别？onPause和onStop的区别？', a: 'onCreate：只调用一次，做一次性初始化(setContentView/初始化变量/绑定数据)，此时View还没显示。onStart：Activity变为可见(但不在前台不能交互)，每次从不可见到可见都会调用。onPause：Activity失去焦点→部分可见(如被半透明Dialog遮挡)→可以交互变为不可交互→适合保存轻量数据/暂停动画。onStop：Activity完全不可见(被另一个Activity完全覆盖/按Home)→适合释放较重的资源/停止后台任务。核心区别：onPause→部分遮挡(可见但不可交互)，onStop→完全不可见。' }
    ],
    exampleQuestions: [
        { q: '实现一个新闻列表页面（RecyclerView + ConstraintLayout）', steps: '①布局——activity_main.xml根布局用ConstraintLayout→添加RecyclerView→约束上下左右到父容器(match_constraint)。②Item布局——item_news.xml用ConstraintLayout→左边ImageView(约束左侧+顶部)→右边两个TextView(标题+摘要,约束到ImageView右侧和顶部)→标题weight=bold·摘要maxLines=2·ellipsize=end。③Adapter——继承RecyclerView.Adapter<NewsAdapter.ViewHolder>→ViewHolder构造器中findViewById获取各控件引用→onCreateViewHolder加载item_news布局→onBindViewHolder绑定数据到View→getItemCount返回列表size。④MainActivity——RecyclerView设置LayoutManager(LinearLayoutManager)→设置Adapter→准备假数据List→完成。' },
        { q: '演示两个Activity跳转时的完整生命周期回调顺序', steps: '①场景——Activity A中点击按钮→startActivity启动Activity B→B中按返回键→回到A。②生命周期顺序——A:onPause→B:onCreate→B:onStart→B:onResume→A:onStop(B完全覆盖A)。③按返回键——B:onPause→A:onRestart→A:onStart→A:onResume→B:onStop→B:onDestroy。④验证——每个生命周期写Log.d("Lifecycle","Activity-A:onCreate")→运行App→adb logcat | grep Lifecycle看输出→对照理解。⑤关键理解——新Activity的onResume在前一个Activity的onStop之前→保证新界面先显示再隐藏旧界面→用户体验流畅。' }
    ],
    selfTestQuestions: [
        { q: '以下哪个不是Android四大组件？', options: ['Activity', 'Service', 'RecyclerView', 'ContentProvider'], answer: 2 },
        { q: 'ConstraintLayout的核心定位方式是什么？', options: ['通过weight权重', '通过约束(Constraint)', '通过相对位置属性', '按顺序排列'], answer: 1 },
        { q: 'Activity变为"完全不可见"时调用哪个方法？', options: ['onPause', 'onStop', 'onDestroy', 'onRestart'], answer: 1 },
        { q: '想要启动浏览器打开一个网址，应该用哪种Intent？', options: ['显式Intent', '隐式Intent', 'PendingIntent', 'Sticky Intent'], answer: 1 }
    ],
    knowledgeChain: {
        chain: ['四大组件→UI布局→RecyclerView→Intent→生命周期→Android开发者'],
        whyImportant: 'Android基础=最核心最常用的技能集合。四大组件是架构骨架、ConstraintLayout是界面皮肤、RecyclerView是数据展现、Intent是组件间通信、生命周期是稳定性保障。把这五块学通=Android开发就算是入门了。'
    },
    roadmapNodes: [
        { level: 1, name: '四大组件', desc: 'Activity界面→Service后台→BroadcastReceiver广播→ContentProvider数据共享→理解四大组件=理解Android架构' },
        { level: 2, name: 'UI布局', desc: 'ConstraintLayout约束布局→扁平高效→Google推荐→告别布局嵌套地狱' },
        { level: 3, name: 'RecyclerView', desc: 'Adapter+ViewHolder+LayoutManager→高效列表→App里最常用的控件' },
        { level: 4, name: '职业方向', desc: 'Android开发工程师→熟练掌握基础→能独立完成App UI层开发→积累项目经验→进阶架构师' }
    ]
},

mobiledev_android_adv: { title: 'Android进阶', icon: '⚡', course: '移动应用程序开发', courseId: 'mobiledev',
    desc: 'Android进阶是你从"能写界面"到"能写完整App"的跨越。本章聚焦四大进阶能力：数据存储——从轻量级SharedPreferences到关系型数据库Room；网络编程——用Retrofit+OkHttp优雅地和服务器通信；权限管理——理解Android 6.0后的运行时权限机制；多媒体——拍照、录音、视频播放的硬件调动。这一章学完，你就拥有了独立开发完整App的所有核心能力。',
    keyPoints: [
        { id: 'mobiledev_storage', title: '数据存储（SharedPreferences、SQLite、Room）', desc: '①SharedPreferences——键值对(K-V)存储→轻量简单→适合存用户设置/登录状态/主题选择→本质是XML文件在/data/data/包名/shared_prefs/→apply()异步保存·commit()同步保存(阻塞)。②SQLite——Android内置的轻量级关系型数据库→无需安装配置→SQL语句操作→适合结构化数据的增删改查→需手写SQL→容易出错→管理复杂。③Room——Google官方的SQLite抽象层(属于Jetpack)→通过注解定义Entity(表)→DAO(数据访问对象,用注解写SQL)→Database(数据库持有者)→编译时验证SQL→自动生成代码→与LiveData/Flow集成实现数据观察→是Android数据持久化的推荐方案。④选型——简单配置用SharedPreferences·复杂结构化数据必须用Room·不要直接用SQLite。' },
        { id: 'mobiledev_network', title: '网络编程（Retrofit、OkHttp、JSON解析）', desc: '①OkHttp——Square公司的HTTP客户端库→高效·拦截器机制·连接池复用·支持HTTP/2→Retrofit底层就是OkHttp。②Retrofit——基于OkHttp的REST API封装的网络请求框架→通过接口+注解定义API→@GET/@POST/@PUT/@DELETE→@Path/@Query/@Body/@Header→自动将HTTP响应解析为Java/Kotlin对象→配合Gson/Moshi做JSON解析。③核心流程——定义API接口→创建Retrofit实例(指定BaseURL+ConverterFactory)→调用接口方法→enqueue异步请求→onResponse处理成功/onFailure处理失败。④JSON解析——Gson(Google)·Moshi(Square·Kotlin友好)·kotlinx.serialization(Kotlin官方)→将JSON字符串自动映射到数据类(需要字段名匹配或用@SerializedName注解)。⑤网络权限——AndroidManifest添加<uses-permission android:name="android.permission.INTERNET"/>。' },
        { id: 'mobiledev_permission', title: '权限管理（运行时权限申请）', desc: '①权限分两类——普通权限(安装时自动授予,如INTERNET/VIBRATE/WRITE_EXTERNAL_STORAGE在低版本)和危险权限(需要用户明确同意,如CAMERA/LOCATION/CONTACTS/MICROPHONE/PHONE/SMS/SENSORS/STORAGE)。②运行时权限(Android 6.0+)——危险权限不能安装时授予→必须在运行时先checkSelfPermission检查→如果未授权用requestPermissions请求→用户选择"允许"或"拒绝」→在onRequestPermissionsResult中处理结果。③最佳实践——申请前用shouldShowRequestPermissionRationale判断→如果用户拒绝过→弹Dialog解释为什么需要权限→再引导去设置页开启权限。④权限组——同一组的多个权限只需申请一个→如READ_CONTACTS和WRITE_CONTACTS同组→申请READ就同时获得。' },
        { id: 'mobiledev_multimedia', title: '多媒体（拍照、录音、视频播放）', desc: '①拍照——两种方式→调用系统相机(Intent(MediaStore.ACTION_IMAGE_CAPTURE)→简单但无自定义UI)或用CameraX(Camera2的简化封装,支持预览/拍照/分析)→先申请CAMERA权限→创建拍照请求→设置保存路径→拍照。②录音——MediaRecorder(简单,输出文件)→设置音频源(setAudioSource)→输出格式(setOutputFormat)→编码器(setAudioEncoder)→输出文件→prepare+start→stop+release。需要RECORD_AUDIO权限。③视频播放——VideoView(简单)+MediaController(进度条/暂停/快进)→setVideoURI→start→适合简单播放。更强大用ExoPlayer(Google开源,支持DASH/HLS/RTMP流媒体)→自适应码率→比MediaPlayer功能更强。④权限汇总——拍照:CAMERA+存储;录音:RECORD_AUDIO+存储;视频播放一般不需要权限(除非读取外部存储的视频文件)。' }
    ],
    summaryCard: {
        coreTakeaway: 'Android进阶=数据存储(Room首选)+网络编程(Retrofit+OkHttp+Gson黄金组合)+权限管理(运行时权限·尊重用户)+多媒体(CameraX拍照+MediaRecorder录音+ExoPlayer播放)→这四块能力到位=能做完整App了。',
        howToLearn: '用一个"日记App"串联所有技能→Room存储日记本→Retrofit同步到云端→拍照添加图片→录音输入→权限管理保护用户数据→一个项目贯通所有进阶技能'
    },
    whyLearn: '如果Android基础能让你做出UI好看的App，那Android进阶就能让App"有灵魂"——数据能存下来(不会一关就丢)、能和服务器交互(动态数据)、能使用手机硬件(相机麦克风)、能尊重用户隐私(权限)。这是从"Demo级别"到"产品级别"的跳跃。',
    interviewQuestions: [
        { q: 'SharedPreferences、SQLite和Room的区别？各自适合什么场景？', a: 'SharedPreferences：K-V键值对→适合少量简单数据·用户设置·开关状态→不适合大量数据和复杂查询→线程安全(apply异步)。SQLite：关系型数据库→适合结构化数据·需要复杂查询→直接操作SQL→需要手动管理数据库版本迁移。Room：SQLite的ORM抽象层→编译时验证SQL·自动生成模板代码·与LiveData/Flow无缝集成→Google推荐·现在新项目都用Room。选型：一个开关用SP·一个列表数据用Room·不要再手写SQLite了。' },
        { q: 'Retrofit的核心原理是什么？它和OkHttp是什么关系？', a: 'Retrofit是对OkHttp的高级封装。原理：通过Java动态代理(Proxy)把你定义的接口方法拦截→解析方法上的注解(@GET等)和参数注解→构建OkHttp的Request→交给OkHttp执行HTTP请求→拿到Response后通过Converter(如GsonConverterFactory)自动解析为Java对象→返回给你。关系：Retrofit=接口层(定义API)+序列化层(JSON转对象)→OkHttp=HTTP引擎层(真正发请求)。你写接口→Retrofit翻译成OkHttp请求→OkHttp发送→Retrofit翻译回对象。' },
        { q: 'Android运行时权限申请的基本流程是怎样的？', a: '①AndroidManifest中声明需要的权限。②运行中先checkSelfPermission检查权限是否已授予。③如果未授予→调用requestPermissions请求权限(传入权限数组+requestCode)。④系统弹出权限对话框→用户选择允许或拒绝。⑤回调onRequestPermissionsResult→根据grantResults数组判断每个权限是否被授予。⑥如果被拒绝→shouldShowRequestPermissionRationale判断是否应展示解释→已经拒绝过且选了"不再询问"的返回false→引导用户去应用设置页面手动开启。最佳实践：需要时才申请·解释清楚为什么需要·优雅处理拒绝。' }
    ],
    exampleQuestions: [
        { q: '用Room实现一个带增删改查的备忘录App', steps: '①依赖——build.gradle添加Room依赖(room-runtime·room-ktx·room-compiler(用kapt/kotlin-kapt))。②Entity——@Entity(tableName="memos")→data class Memo(@PrimaryKey(autoGenerate=true) val id:Long, val title:String, val content:String, val createTime:Long)。③DAO——@Dao→interface MemoDao→@Insert fun insert(memo:Memo)→@Delete fun delete(memo:Memo)→@Update fun update(memo:Memo)→@Query("SELECT * FROM memos ORDER BY createTime DESC") fun getAll():List<Memo>→支持返回LiveData或Flow实现数据观察。④Database——@Database(entities=[Memo::class], version=1)→abstract class AppDatabase:RoomDatabase()→abstract fun memoDao():MemoDao。⑤使用——val db=Room.databaseBuilder(context, AppDatabase::class.java, "memo-db").build()→db.memoDao().getAll()→观察数据变化→增删改后自动刷新UI。' },
        { q: '用Retrofit请求一个显示天气的API接口', steps: '①依赖——OkHttp+Retrofit+Gson Converter。②数据类——data class WeatherResponse(val city:String, val temp:Float, val desc:String)。③API接口——interface WeatherApi→@GET("weather")→fun getWeather(@Query("city") city:String): Call<WeatherResponse>。④创建Retrofit实例——val retrofit=Retrofit.Builder().baseUrl("https://api.weather.com/v1/").addConverterFactory(GsonConverterFactory.create()).build()→val api=retrofit.create(WeatherApi::class.java)。⑤调用——api.getWeather("Beijing").enqueue(object:Callback<WeatherResponse>{ override fun onResponse(...){//更新UI显示温度} override fun onFailure(...){//显示错误信息} })。⑥加日志拦截器——HttpLoggingInterceptor→设置level→client.addInterceptor→开发时可以看到完整的请求和响应日志。' }
    ],
    selfTestQuestions: [
        { q: 'Room是哪一个底层数据库的封装？', options: ['MySQL', 'MongoDB', 'SQLite', 'Realm'], answer: 2 },
        { q: 'Retrofit中的GsonConverterFactory主要起什么作用？', options: ['压缩数据', 'JSON与对象互相转换', '加密请求', '管理Cookie'], answer: 1 },
        { q: 'Android 6.0(API23)之后，以下哪个权限需要在运行时动态申请？', options: ['INTERNET', 'VIBRATE', 'CAMERA', 'WAKE_LOCK'], answer: 2 },
        { q: 'Google推荐的拍照API是哪个？', options: ['Camera1', 'Camera2', 'CameraX', 'MediaPlayer'], answer: 2 }
    ],
    knowledgeChain: {
        chain: ['数据存储→网络编程→权限管理→多媒体→完整App开发→Android工程师'],
        whyImportant: '进阶能力=完整App的骨架。Room存数据→Retrofit联网→权限保安全→多媒体增体验→这四条线学通=能从零到一交付一个真正能用的Android应用。'
    },
    roadmapNodes: [
        { level: 1, name: '数据存储', desc: 'SharedPreferences轻量KV→Room持久化数据库→数据是App的记忆→没数据的App是金鱼只有7秒记忆' },
        { level: 2, name: '网络编程', desc: 'Retrofit+OkHttp+Gson黄金组合→REST API→前后端通过JSON对话→联网才有动态内容' },
        { level: 3, name: '权限多媒体', desc: '运行时权限→CameraX拍照→MediaRecorder录音→调动硬件能力→App不只是看还能听和拍' },
        { level: 4, name: '职业方向', desc: 'Android开发工程师→完整App开发→移动端架构师→理解存储网络权限多媒体=有了真实项目的全部能力' }
    ]
},

mobiledev_crossplatform: { title: '跨平台开发基础', icon: '🔀', course: '移动应用程序开发', courseId: 'mobiledev',
    desc: '跨平台开发是现代移动开发的趋势所向。本章带你走进两大主流跨平台框架——React Native（JS/TS + 原生桥接）和Flutter（Dart + 自绘引擎），理解它们的核心原理和开发范式，最后站在全局视角对比React Native、Flutter和Uni-app三大框架的优劣。学完本章，你将为团队的技术选型给出有理有据的建议。',
    keyPoints: [
        { id: 'mobiledev_rn', title: 'React Native入门（JSX、组件、状态管理）', desc: '①React Native是什么——Facebook开源的跨平台框架→用JS/TypeScript写代码→通过JS Bridge和原生组件通信→UI最终渲染为原生组件(如<View>→android.view.View, UIView)。②JSX——JavaScript的语法扩展→看起来像HTML但本质是JS→return(<View><Text style={styles.title}>{name}</Text></View>)→JSX被Babel编译为React.createElement调用。③组件——函数组件(推荐)→const MyPage = ({name}) => {return (...)}→组件可嵌套组合→props父传子→useState管理组件内部状态。④核心组件——View(容器/相当于div)→Text(文字)→Image(图片)→ScrollView(滚动)→FlatList(高性能长列表)→TextInput(输入框)→TouchableOpacity(点击)。⑤状态管理——useState(组件内小状态)→useContext(跨组件共享)→Redux/Zustand(复杂全局状态)→推荐从useState开始。' },
        { id: 'mobiledev_flutter', title: 'Flutter入门（Dart语言、Widget树、状态管理）', desc: '①Flutter是什么——Google开源的跨平台框架→用Dart语言→自绘引擎(Skia/Impeller)→通过Canvas直接绘制UI→不依赖原生组件→性能接近原生60fps→iOS和Android像素级一致。②Dart语言——强类型·面向对象→类/继承/接口/混入(mixin)→异步(async/await/Future)→空安全(null safety)→语法类似Java/JS混合→容易上手。③Widget树——一切皆Widget→组合Widget构建UI→StatelessWidget(不可变,纯展示)→StatefulWidget(可变状态,setState触发重建)→build方法返回Widget树→热重载(Hot Reload)秒级看效果。④常用Widget——Container(容器+装饰)→Row/Column(水平/垂直排列)→Stack(层叠)→Text(文字)→Image→ListView(列表,和RecyclerView类似)→TextField(输入)。⑤状态管理——setState(组件内)→Provider(官方推荐·InheritedWidget封装)→Riverpod(改进版Provider)→Bloc(事件驱动·大项目)→初学者从setState和Provider开始。' },
        { id: 'mobiledev_framework_compare', title: '跨平台框架对比（React Native vs Flutter vs Uni-app）', desc: '①性能——Flutter第一(自绘引擎→60fps流畅→Skia直接画)→React Native第二(JS Bridge→原生组件→有桥接开销→动画复杂时可能掉帧)→Uni-app第三(WebView或原生渲染→小程序→性能一般)。②语言生态——RN用JS/TS(前端开发者多·社区庞大·npm生态)→Flutter用Dart(Google开发·相对小众·Pub.dev生态增长快)→Uni-app用Vue(中国前端开发者多·HBuilderX)。③UI一致性——Flutter完美(自绘→iOS和Android像素一样)→RN原生组件(Android和iOS各自原生组件→需要做平台适配)→Uni-app好(统一组件→但底层依赖WebView或原生)。④适合场景——RN适合团队有前端背景快速开发的业务App→Flutter适合追求极致体验和UI一致性(需要复杂自定义UI)→Uni-app适合需要同时覆盖H5和小程序的国内场景。⑤趋势——Flutter增长最快→RN稳定成熟→Uni-app国内小程序第一选择。' }
    ],
    summaryCard: {
        coreTakeaway: '跨平台=一套代码多端运行→React Native(JS+原生桥接,前端友好)→Flutter(Dart+自绘引擎,高性能)+Uni-app(Vue+小程序,国内友好)→没有绝对最好只有最适合→前端背景选RN→追求性能选Flutter→覆盖小程序选Uni-app。',
        howToLearn: '有前端基础从RN入手(Expo脚手架↵CREATE项目→写Hello World→加一个列表→3小时见效果)→追求高性能选Flutter(dart.dev学基础语法→flutter create→StatelessWidget+ListView→感受热重载的快感)'
    },
    whyLearn: '跨平台开发不是选修而是必修。市场上70%以上的移动端岗位要求至少掌握一种跨平台框架。原生+iOS双端各一人的人力模式越来越难持续，跨平台能让一个小团队高效交付双端产品。掌握跨平台=让你的技术战果放大一倍。',
    interviewQuestions: [
        { q: 'React Native和Flutter的核心架构区别是什么？', a: 'React Native：JS层通过Bridge(C++桥)和原生层通信→JS代码驱动原生UI渲染→UI最终是平台原生组件(如<View>→android.view.View)→优势是利用了原生组件的行为和手势(如ScrollView的惯性滚动原汁原味)→劣势是Bridge有性能开销(大数据量频繁通信会卡顿)、UI在不同平台表现不完全一致。Flutter：完全不用原生UI组件→Skia/Impeller引擎直接通过Canvas绘制每个像素→所有UI都是Flutter自己画的→优势是像素级一致(iOS和Android完全一样)+60fps流畅+热重载极快→劣势是包体积较大(引擎约4MB)、需要学习Dart语言、"非原生感"(如滚动物理效果需自己配置)。一句话：RN=JS指挥原生组件→Flutter=自己画。' },
        { q: '什么是Widget？StatelessWidget和StatefulWidget的区别？', a: 'Widget是Flutter中UI的构建块→一切皆Widget→布局/文本/按钮/动画/手势都是Widget→Widget不可变(immutable)→每次状态变化都会重新创建新的Widget树→Flutter框架diff算法计算变化→只更新变化的部分。StatelessWidget：无状态的Widget→属性(字段)在创建后不会变→build方法只执行一次→适合纯展示的静态内容(如标题栏·图标·Logo)。StatefulWidget：有状态的Widget→通过State对象保存可变数据→调用setState(() => { ... })→Flutter标记需要重建→再次调用build→新状态渲染到屏幕→适合交互式内容(表单·计数器·开关)。核心记忆：静态无变化用Stateless·交互可变用Stateful。' },
        { q: 'Uni-app的优劣势是什么？适合什么场景？', a: '优势：①基于Vue语法→国内前端开发者学习成本极低。②一套代码同时生成iOS·Android·H5·微信/支付宝/百度/字节小程序→覆盖最广(而且小程序是国内重要流量入口)。③HBuilderX IDE集成度高→可视化开发·云打包→上手快。④插件市场丰富→native.js可调用原生API。劣势：①性能——底层渲染依赖WebView或原生→复杂场景性能和原生差距明显。②生态锁定——高度依赖DCloud生态和HBuilderX。③国际化弱——文档和社区几乎全中文。适合：国内需要小程序+App+H5全端覆盖的项目→尤其是小程序优先的场景→不适合对性能要求极高的游戏或AR应用。' }
    ],
    exampleQuestions: [
        { q: '用React Native写一个计数器App（展示useState和组件基本用法）', steps: '①初始化——npx create-expo-app CounterApp→cd CounterApp→npm start→手机装Expo Go扫码预览。②App.js替换为——import {useState} from "react";→export default function App(){const [count,setCount]=useState(0); return(<View style={styles.container}><Text style={styles.text}>计数:{count}</Text><Button title="+1" onPress={()=>setCount(count+1)}/><Button title="重置" onPress={()=>setCount(0)}/></View>);}。③样式——const styles = StyleSheet.create({container:{flex:1,justifyContent:"center",alignItems:"center"}, text:{fontSize:48,marginBottom:20}});。④热更新——修改代码→保存→Expo Go自动刷新→3秒看到效果。' },
        { q: '用Flutter写一个待办列表（展示ListView和setState）', steps: '①创建——flutter create todo_app→cd todo_app→flutter run。②main.dart——class TodoApp extends StatefulWidget→state: List<String> todos=[]。③UI——Column[TextField(onSubmitted:(v)=>{setState(()=>{todos.add(v)});}), Expanded(ListView.builder(itemCount:todos.length, itemBuilder:(ctx,i)=>ListTile(title:Text(todos[i]), trailing:IconButton(icon:Icon(Icons.delete), onPressed:()=>{setState(()=>{todos.removeAt(i);})})))。④效果——输入文字回车添加→每行有删除按钮→全部用Dart Widget描述→热重载秒改样式→感受Flutter开发效率。' }
    ],
    selfTestQuestions: [
        { q: 'React Native使用什么语言开发？', options: ['Dart', 'Java', 'JavaScript/TypeScript', 'Swift'], answer: 2 },
        { q: 'Flutter的UI渲染和React Native有什么本质不同？', options: ['Flutter用原生组件，RN自己画', 'Flutter自己画，RN用原生组件', '两者完全相同', 'Flutter不用渲染'], answer: 1 },
        { q: '以下哪个不是Flutter中的Widget？', options: ['Text', 'Container', 'RecyclerView', 'Row'], answer: 2 },
        { q: 'Uni-app最适合覆盖以下哪个场景？', options: ['3A游戏', '微信小程序+App+H5', 'iOS独占应用', 'AR导航'], answer: 1 }
    ],
    knowledgeChain: {
        chain: ['Android基础→跨平台框架→React Native/Flutter→全栈移动开发工程师'],
        whyImportant: '跨平台=1个人做2个人的事。理解RN和Flutter的差异→能根据项目特点做技术选型→这是高级移动开发工程师/架构师的核心竞争力。'
    },
    roadmapNodes: [
        { level: 1, name: 'React Native', desc: 'JS/TS+JSX→Flexbox布局→useState+useEffect→Expo快速上手→前端转移动端最丝滑的路径' },
        { level: 2, name: 'Flutter', desc: 'Dart+Widget→自绘引擎→Provider状态管理→热重载→Google主推→UI美的一匹' },
        { level: 3, name: '框架选型', desc: 'RN vs Flutter vs Uni-app→性能·生态·学习曲线三维对比→没有最好的只有最合适的' },
        { level: 4, name: '职业方向', desc: '跨平台开发工程师→全栈移动开发→移动端架构师→掌握多框架+会选型=技术Leader的标配' }
    ]
},

mobiledev_publish: { title: '应用发布与运营', icon: '🚀', course: '移动应用程序开发', courseId: 'mobiledev',
    desc: '应用发布与运营是App从代码变成产品最后的一公里。代码写好了、测试通过了，剩下的就是签名打包、上架商店、运营推广。本章将带你走完Android的APK/AAB签名打包流程，Google Play和华为应用市场的发布规范，iOS App Store的严苛审核流程，以及ASO（应用商店优化）和用户反馈收集的运营基础。学完本章，你的App才能真正到达用户手中。',
    keyPoints: [
        { id: 'mobiledev_signing', title: 'Android应用签名与打包（APK/AAB）', desc: '①为什么要签名——Android系统通过签名验证App的身份和完整性→同一个签名的App才能覆盖安装(升级)→签名丢失=无法更新App(只能换包名重发→用户流失)。②签名机制——用Keystore文件(密钥库)存私钥→jarsigner/apksigner对APK签名→数字签名+证书→确保App来源可信且未被篡改。③打包类型——Debug包(开发阶段·默认签名·可调试)→Release包(发布上架·必须正式签名·压缩优化·无调试信息)。④APK vs AAB——APK(Android Package→传统格式→包含所有资源→包的体积大)→AAB(Android App Bundle→Google 2018推出→上传到Google Play→Google根据用户设备动态生成优化APK→体积可减少35%+→Google Play强制使用AAB)。⑤生成签名APK——Build→Generate Signed Bundle/APK→APK→Create new keystore(填密码/别名/有效期)→选择release→生成app-release.apk。' },
        { id: 'mobiledev_store', title: '应用商店发布流程（Google Play、华为应用市场）', desc: '①Google Play——注册Google Play开发者账号($25一次性费用)→创建应用(名称/描述/分类/图标/截图/特色图)→上传AAB→填写内容分级问卷→设置定价和分发地区→提交审核→一般几小时~几天→上线后管理更新和评论。②华为应用市场——注册华为开发者账号(实名认证)→创建应用→上传APK/AAB→填写应用信息(隐私声明+权限说明+测试账号)→审核(约1-3个工作日)→华为审核较严→需注意权限滥用和应用描述合规。③通用准备清单——应用图标(512×512px)→应用截图(至少2张·展示核心功能)→应用描述(简洁版80字+详细版4000字)→隐私政策URL(必填)→分类选择→目标年龄。' },
        { id: 'mobiledev_appstore', title: 'iOS App Store发布流程', desc: '①前提——Apple Developer Program($99/年)→Xcode→macOS环境。②证书体系——开发证书(Development,调试用)+发布证书(Distribution,上架用)→在Apple Developer网站或Xcode中自动管理→描述文件(Provisioning Profile)关联证书+App ID+设备。③App Store Connect——创建App记录→填写名称/描述/关键词/截图(iPhone 6.7寸+5.5寸各一套)→上传构建版本(Archive→Validate→Distribute App)→等待审核。④审核要点——审核周期约1-2天→常见被拒原因:崩溃/功能不完整/权限滥用/缺少隐私政策/加载过慢/和已有App太相似→App Store审核比Google Play严格很多→需要认真对待。⑤TestFlight——邀请外部测试人员→限制10000人→App Store审核通过即可开始测试→发现问题提前修复→减少正式审核被拒风险。' },
        { id: 'mobiledev_aso', title: '应用运营基础（ASO、用户反馈收集）', desc: 'ASO——App Store Optimization应用商店优化→类似SEO但针对应用商店→目标：提高App在商店搜索结果的排名→增加曝光→增加下载。①关键词优化——App名称(最重要,权重最大,30字符)→副标题→关键词字段(100字符·逗号分隔)→选择高搜索量·中低竞争度的关键词。②视觉优化——图标(第一印象·简洁突出品牌色)→截图(前两张最重要·展示核心功能+文案)→预览视频(15-30秒·前3秒抓住眼球)。③评分与评论——高评分(4.0+)直接影响排名→在用户体验好时(如完成任务后)引导评论→回复用户评论(特别是负面,展示重视态度)。④用户反馈收集——App内反馈入口→应用商店评论监控→社交媒体→用户行为分析→数据驱动迭代优化。' }
    ],
    summaryCard: {
        coreTakeaway: '发布运营=签名打包(Android KeyStore+APK/AAB) + 商店上架(Google Play·华为·App Store各有规则) + ASO(关键词+图标+截图+评分=提高下载量)→代码写得好 ≠ 用户能找到→最后一步决定成败。',
        howToLearn: '拿一个自己做的小App→生成签名APK→注册Google Play开发者→完整走一遍发布流程→感受"从0到在商店看到自己App"的成就感→最好在课程期间就完成一次真实发布'
    },
    whyLearn: '功能再好的App如果发不出去=没有任何商业价值。发布是开发者的"临门一脚"，运营是App生长的"阳光雨露"。理解签名机制=防止升级灾难，掌握商店规则=一次审核通过(少走弯路省钱)，学会ASO=让你的App被更多人发现。开发和运营是App成功的两条腿——缺一条都跑不远。',
    interviewQuestions: [
        { q: 'Android的APK和AAB有什么区别？为什么要用AAB？', a: 'APK是传统打包格式→包含所有ABI(arm64/x86等)和所有密度资源→用户下载的APK包含大量用不上的内容→包体积大(浪费流量和存储)。AAB是Google的App Bundle→上传时包含所有资源→Google Play根据用户设备特征(CPU架构/屏幕密度/语言)动态生成优化后的APK→只下发这个设备需要的部分→包体积减少35%+。从2021年8月起Google Play新应用强制使用AAB→升级包直接发AAB就可以。' },
        { q: 'App Store审核常见被拒原因有哪些？如何避免？', a: 'Top 5被拒原因：①崩溃(Bug)——提交前充分测试→覆盖不同iOS版本和机型→使用TestFlight灰度。②功能不完整——功能没有完全实现或包含"即将推出"的灰色按钮→要么做完要么去掉。③隐私问题——接入了用户数据但没有隐私政策→登录/获取位置没有说明为什么需要→权限要解释用途。④界面粗糙——明显的UI问题→适配不完整(如iPhone和iPad布局错乱)→要仔细打磨。⑤准则违反——付费功能试图绕过苹果IAP(应用内购买)→暗示引导用户去其他渠道付费→严格遵守App Store Review Guidelines。避免方法：提交前用TestFlight充分测试→阅读App Store审核指南→参考其他成功App的上架经验。' },
        { q: 'ASO优化的核心要素是什么？如何选择关键词？', a: 'ASO三要素：①App名称——权重最高→包含核心关键词→注意遵守商店规则(Google Play 30字符, App Store 30字符)。②关键词/描述——App Store有100字符的独立关键词字段；Google Play通过标题+短描述+长描述中自然植入关键词。③评分和评论——高评分App排名更高→每个版本更新评分会重置(建议小版本迭代时鼓励好评)。选词策略：用ASO工具(七麦数据/App Annie)查关键词热度+竞争度→选"搜索量较高但竞争度较低"的长尾词→如选"记账"不如选"大学生记账」→从长尾词开始积累下载→逐步提升核心词排名。' }
    ],
    exampleQuestions: [
        { q: '为待办事项App生成签名APK并准备Google Play上架资料', steps: '①生成签名——Build→Generate Signed Bundle/APK→APK→Create new: 别名=todo-key, 密码(牢记！), 有效期=25年→填好路径→生成app-release.apk→保存好keystore文件(丢了就完了)。②准备素材——图标(512×512px,PNG,突出品牌)→截图(至少2张:列表页+添加页,带文案说明)→短描述(80字:"超轻量待办清单，秒开极简，专注高效生活")→长描述(详细介绍功能特点+使用场景)。③内容分级——Google Play Console填写分级问卷→选"所有人」→提交。④定价——免费→所有国家/地区可用。⑤隐私政策——即使不收集用户数据也要有个简单的说明页→说明本App不收集用户个人信息→提供链接。⑥提交审核→等待→发布成功→搜索App名称→看到自己在商店的App→截图留念！' },
        { q: 'iOS App首次提交App Store审核的完整步骤', steps: '①Apple Developer网站→Certificates创建Distribution证书→下载安装→Identifiers注册App ID→Profiles创建Distribution描述文件或在Xcode自动管理。②Xcode→Project Settings中Signing&Capabilities选Automatically manage signing→Team选你的Apple ID。③Archive——Generic iOS Device→Product→Archive→等待→上传到App Store Connect→Distribute App→上传成功。④App Store Connect——创建新App→填名称/描述/关键词权限说明→上传截图(6.7寸+5.5寸各一套)→设置App信息→提交审核。⑤TestFlight——先邀请几个朋友测试→确保无崩溃→收集反馈→修复后重新上传→再提交审核。⑥等待审核→看邮件通知→审核通过→App Store上看到你的App→开心。' }
    ],
    selfTestQuestions: [
        { q: 'Android应用签名的作用是什么？', options: ['压缩APK体积', '保证App来源和完整性', '加密用户数据', '优化启动速度'], answer: 1 },
        { q: 'Google Play对新应用从2021年8月起强制使用什么格式？', options: ['APK', 'AAB', 'IPA', 'ZIP'], answer: 1 },
        { q: 'ASO是什么的缩写？', options: ['App System Optimization', 'App Store Optimization', 'Application Service Online', 'App Signing Operation'], answer: 1 },
        { q: 'iOS App内购买(In-App Purchase)的收入分成比例是多少？', options: ['苹果30%/开发者70%', '苹果50%/开发者50%', '苹果15%/开发者85%', '苹果10%/开发者90%'], answer: 0 }
    ],
    knowledgeChain: {
        chain: ['签名打包→应用商店发布→ASO优化→用户反馈→产品迭代→移动产品经理/运营'],
        whyImportant: '不会发布App的开发者在企业中价值减半——公司要的是能把产品送到用户手里、知道怎么优化下载量、能看数据迭代产品的人。发布+运营=从代码工人到产品创造者。'
    },
    roadmapNodes: [
        { level: 1, name: '签名打包', desc: 'Keystore+签名→APK/AAB生成→签名是App的身份证→丢了=换"身份"重新开始' },
        { level: 2, name: '商店上架', desc: 'Google Play→华为→App Store→每个商店有自己的规则→合规=上线快的秘诀' },
        { level: 3, name: 'ASO+运营', desc: '关键词→图标→截图→评分→反馈→让App从"存在"变成"被发现"' },
        { level: 4, name: '职业方向', desc: '独立开发者→移动产品经理→增长运营→懂开发+会运营=全能型移动互联网人才' }
    ]
}

};

// ========== 网站设计与管理 溯源链条 ==========
const webmgtTraceData = {
    trace_webmgt_site_types: { id: 'trace_webmgt_site_types', name: '网站类型', steps: [{step:1, name:'网站分类', desc:'企业站(展示品牌)→电商站(卖货)→博客(内容)→门户(聚合)→每种类型有不同的目标和功能'}, {step:2, name:'类型选型', desc:'根据业务目标选择→展示型选企业站·卖货选电商·内容输出选博客→选对类型省一半开发时间'}, {step:3, name:'CMS实施', desc:'WordPress覆盖所有基础类型→企业站用Astra主题·电商用WooCommerce·博客用自带功能→一套系统多种可能'}, {step:4, name:'前端开发·网站运营·产品经理', desc:'理解网站分类=理解客户需求的第一步→知道什么目标配什么类型的网站=专业建站顾问'}], lastModified: '2026-05-25' },
    trace_webmgt_build_process: { id: 'trace_webmgt_build_process', name: '建站流程', steps: [{step:1, name:'需求分析', desc:'策划阶段→明确目标·定位用户·竞品分析→输出需求文档→没有策划的建站=盲人摸象'}, {step:2, name:'设计开发', desc:'设计(线框图→UI稿)+开发(前端页面+后端功能)→设计先行·开发跟进→用原型验证想法'}, {step:3, name:'测试上线', desc:'功能·兼容·性能·安全测试→通过后上线(域名+DNS+部署)→测试不充分=上线即崩'}, {step:4, name:'运维迭代', desc:'监控+备份+更新+SEO→网站永远在迭代→先上线再迭代·持续改进是王道'}], lastModified: '2026-05-25' },
    trace_webmgt_frontend_backend: { id: 'trace_webmgt_frontend_backend', name: '前后端分工', steps: [{step:1, name:'前端技术', desc:'HTML+CSS+JS三剑客→框架(Vue/React)→响应式设计→用户看到和交互的一切'}, {step:2, name:'后端技术', desc:'服务器语言(PHP/Node.js/Python)+数据库(MySQL/MongoDB/Redis)→数据存储·业务逻辑·安全'}, {step:3, name:'前后端协作', desc:'API接口(REST/GraphQL)→前端发请求→后端处理返回JSON→前端渲染→各司其职·协同工作'}, {step:4, name:'前端开发·后端开发·全栈工程师', desc:'理解前后端分工=理解Web应用架构→前端和后台是同一枚硬币的两面'}], lastModified: '2026-05-25' },
    trace_webmgt_tech_stacks: { id: 'trace_webmgt_tech_stacks', name: '建站技术栈', steps: [{step:1, name:'经典栈LAMP', desc:'Linux+Apache+MySQL+PHP→最成熟·社区最大·WordPress的基石→传统CMS和中小网站首选'}, {step:2, name:'全栈JavaScript MEAN', desc:'MongoDB+Express+Angular+Node.js→一套语言(JS)打天下→高并发·实时应用'}, {step:3, name:'现代静态JAMstack', desc:'JavaScript+APIs+Markup→预生成静态文件+CDN托管→超快·安全·低成本→现代建站新范式'}, {step:4, name:'全栈工程师·架构师·技术选型', desc:'理解技术栈差异=理解不同项目的合适方案→选技术栈=选工具→对的项目用对的技术'}], lastModified: '2026-05-25' },
    trace_webmgt_cms_concept: { id: 'trace_webmgt_cms_concept', name: 'CMS工作原理', steps: [{step:1, name:'传统建站', desc:'写HTML文件→改内容要改代码→非技术人员无法维护→效率低·成本高'}, {step:2, name:'CMS革命', desc:'内容存数据库→后台表单编辑→自动生成HTML→零代码管理内容→建站民主化'}, {step:3, name:'三大组件', desc:'后台编辑器+模板引擎+数据库→三者协同→用户管内容·系统管输出·设计师管外观'}, {step:4, name:'CMS开发者·网站运营·内容编辑', desc:'CMS=建站的乐高积木→不懂代码也能搭网站→把技术门槛降到最低'}], lastModified: '2026-05-25' },
    trace_webmgt_wordpress: { id: 'trace_webmgt_wordpress', name: 'WordPress安装配置', steps: [{step:1, name:'环境搭建', desc:'域名+主机+数据库→三大基础设施→缺一不可·先买域名再配主机'}, {step:2, name:'安装部署', desc:'上传WordPress→创建数据库→运行安装向导→十分钟内从零到拥有网站后台'}, {step:3, name:'基础配置', desc:'设置站点信息+固定链接+时区+用户安全→好的配置=好的开始→基础配置决定网站基础'}, {step:4, name:'WordPress开发者→网站运营', desc:'WordPress全球43%网站→掌握安装配置=掌握最主流的建站技能→最快上手的建站能力'}], lastModified: '2026-05-25' },
    trace_webmgt_theme: { id: 'trace_webmgt_theme', name: '主题定制', steps: [{step:1, name:'主题选择', desc:'免费主题(官方库5000+)+付费主题(ThemeForest)→轻量·响应式·SEO友好为优先'}, {step:2, name:'自定义与构建器', desc:'外观→自定义(实时预览)+Elementor/Gutenberg页面构建器→拖拽式·可视化设计'}, {step:3, name:'子主题专业做法', desc:'子主题继承父主题→自定义不改父文件→父主题更新不丢失定制→专业建站标配'}, {step:4, name:'UI设计师·前端开发·网站设计师', desc:'主题=网站的衣服→选对主题+会定制=网站颜值担当→设计感的商业化变现'}], lastModified: '2026-05-25' },
    trace_webmgt_plugins: { id: 'trace_webmgt_plugins', name: '插件管理', steps: [{step:1, name:'SEO插件', desc:'Yoast SEO/Rank Math→内容分析+XML站点地图+Meta标签→让搜索引擎找到你的网站'}, {step:2, name:'安全与缓存', desc:'Wordfence(防火墙+恶意软件扫描)+WP Rocket(页面缓存+数据库优化)→安全保障+速度优化'}, {step:3, name:'备份与表单', desc:'UpdraftPlus(定时备份到云端)+WPForms(拖拽建表单)→数据不丢失·用户能联系你'}, {step:4, name:'网站运营·SEO专员·网站管理员', desc:'插件=功能模块→选对插件组合=战斗力翻倍→插件管理能力=网站运营核心能力'}], lastModified: '2026-05-25' },
    trace_webmgt_content_mgmt: { id: 'trace_webmgt_content_mgmt', name: '内容管理', steps: [{step:1, name:'内容载体', desc:'文章(动态·时间线)+页面(静态·永久)→两种载体各司其职→覆盖所有内容需求'}, {step:2, name:'组织分类', desc:'分类(大方向·层级)+标签(关键词·扁平)→好的分类结构=好的SEO+好的用户体验'}, {step:3, name:'编辑与发布', desc:'古腾堡编辑器(区块)+固定链接优化(URL)→所见即所得·SEO友好→内容为王·编辑为后'}, {step:4, name:'内容运营·编辑·网站管理员', desc:'内容管理=网站的灵魂→好内容自己会说话→持续输出好内容=持续增长'}], lastModified: '2026-05-25' },
    trace_webmgt_domain: { id: 'trace_webmgt_domain', name: '域名系统', steps: [{step:1, name:'域名结构', desc:'根域→顶级域(.com/.cn)→二级域(你的品牌)→子域(www/blog)→网络世界的层级地址'}, {step:2, name:'注册管理', desc:'注册商搜索→实名认证→支付→DNS设置→续费管理→域名的完整生命周期'}, {step:3, name:'品牌资产', desc:'域名=在线品牌资产→选好域名=选好门牌号→自动续费=不丢牌→域名比服务器更重要'}, {step:4, name:'网站管理员·域名投资·品牌运营', desc:'域名=网络的房地产→好域名是稀缺资源→理解域名=理解网站的物理地址'}], lastModified: '2026-05-25' },
    trace_webmgt_dns: { id: 'trace_webmgt_dns', name: 'DNS解析', steps: [{step:1, name:'DNS概念', desc:'Domain Name System→互联网电话簿→域名→IP地址→没有DNS=记不住IP·互联网寸步难行'}, {step:2, name:'记录类型', desc:'A记录(域名→IP)+CNAME(别名)+MX(邮件)+NS(域名服务器)→每种记录解决不同问题'}, {step:3, name:'解析流程', desc:'浏览器→DNS缓存→ISP→根DNS→顶级域→权威DNS→返回IP→层层递归·毫秒级完成'}, {step:4, name:'运维工程师·网络工程师·网站管理员', desc:'DNS=互联网的基础设施→理解DNS=理解互联网如何寻址→网站访问的第一道门槛'}], lastModified: '2026-05-25' },
    trace_webmgt_hosting_types: { id: 'trace_webmgt_hosting_types', name: '服务器选型', steps: [{step:1, name:'入门方案', desc:'共享主机→几十到几百元/年→适合个人博客和小企业站→新手入门首选'}, {step:2, name:'进阶方案', desc:'VPS→独立资源·root权限→几百到千元/年→中型网站·需要灵活配置→技术进阶必经'}, {step:3, name:'专业方案', desc:'云服务器ECS→弹性伸缩·高可用→按需付费→电商·SaaS平台→商业项目标配'}, {step:4, name:'运维工程师·DevOps·系统管理员', desc:'服务器选型=选房子的档次→根据用户量·预算·技术力匹配→合适比最好更重要'}], lastModified: '2026-05-25' },
    trace_webmgt_ftp: { id: 'trace_webmgt_ftp', name: '文件传输', steps: [{step:1, name:'FTP基础', desc:'File Transfer Protocol→本地↔服务器文件传输→FileZilla客户端→拖拽上传/下载'}, {step:2, name:'安全性升级', desc:'FTP(明文·不安全)→SFTP(SSH加密·安全)→优先用SFTP+SSH密钥认证→安全第一'}, {step:3, name:'现代替代', desc:'Git部署(推送→拉取→自动部署)+宝塔面板(浏览器管理)→更专业·更便捷'}, {step:4, name:'运维工程师·网站管理员·开发工程师', desc:'文件传输=建站基本功→会FTP=能部署网站→会SFTP+Git=专业工程师'}], lastModified: '2026-05-25' },
    trace_webmgt_icp: { id: 'trace_webmgt_icp', name: 'ICP备案', steps: [{step:1, name:'备案要求', desc:'中国法律→国内服务器必须备案→不备案=无法访问→网站上线的最后一道门槛'}, {step:2, name:'备案流程', desc:'材料准备→阿里云初审→管局审核(20工作日)→获取备案号→底部添加→全程约1个月'}, {step:3, name:'临时方案', desc:'香港/海外服务器免备案→先上线再等备案→备案通过可迁回→灵活应对·不耽误上线'}, {step:4, name:'网站管理员·合规专员·项目经理', desc:'备案=中国网站的通行证→理解备案流程=理解中国互联网监管→建站的中国特色必修课'}], lastModified: '2026-05-25' },
    trace_webmgt_seo_basics: { id: 'trace_webmgt_seo_basics', name: 'SEO基础', steps: [{step:1, name:'SEO概念', desc:'Search Engine Optimization→让搜索引擎理解·信任·推荐你的网站→爬虫+收录+排序三环节'}, {step:2, name:'站内优化', desc:'内容质量+关键词+Title/Meta/H1+URL+图片alt+内链→把自家打扫干净·让搜索引擎看清楚'}, {step:3, name:'站外优化', desc:'外链(高质量站投票)+品牌提及+本地SEO→让邻居说你好·让搜索引擎更信任你'}, {step:4, name:'SEO专员·网站运营·增长黑客', desc:'SEO=免费流量引擎→不是玄学·是科学→理解SEO=理解搜索引擎的逻辑'}], lastModified: '2026-05-25' },
    trace_webmgt_keywords: { id: 'trace_webmgt_keywords', name: '关键词策略', steps: [{step:1, name:'关键词分类', desc:'核心词(大流量·高竞争)+长尾词(小流量·低竞争·高转化)→两种词各有作用'}, {step:2, name:'长尾词优势', desc:'搜索意图明确→转化率极高→竞争小→内容生产成本低→积少成多=长尾词矩阵'}, {step:3, name:'挖掘与选词', desc:'百度下拉框+5118+Google Keyword Planner+对手分析→找到用户真正在搜的词'}, {step:4, name:'SEO专员·内容运营·产品经理', desc:'关键词=用户需求的文字表达→掌握关键词策略=掌握用户心理→需求驱动内容'}], lastModified: '2026-05-25' },
    trace_webmgt_page_opt: { id: 'trace_webmgt_page_opt', name: '页面优化', steps: [{step:1, name:'标签优化', desc:'Title(60字符内·蓝色标题)+Meta Description(160字符内·吸引点击)→搜索结果的门面'}, {step:2, name:'内容优化', desc:'H1唯一主标题+H2段落标题+URL(简短·含关键词)+图片alt→让搜索引擎读懂页面'}, {step:3, name:'技术优化', desc:'XML Sitemap+Schema结构化数据+Canonical+robots.txt+移动友好+加载速度→技术SEO全栈'}, {step:4, name:'SEO工程师·前端开发·网站管理员', desc:'页面优化=SEO落地的每个细节→好内容+好标签+好技术=排名上升的确定性路径'}], lastModified: '2026-05-25' },
    trace_webmgt_external: { id: 'trace_webmgt_external', name: '外链与社交', steps: [{step:1, name:'外链价值', desc:'PageRank基础→高质量外链=信任投票→.edu链接>100个垃圾站链接→质量>数量'}, {step:2, name:'外链建设', desc:'友链交换+内容转载+客座博客+行业名录+资源链接+坏链替换→合法·有效·可持续'}, {step:3, name:'社交引流', desc:'微信(私域)+知乎(SEO收录)+小红书(种草)+抖音(曝光)→双管道流量引擎'}, {step:4, name:'运营专员·增长黑客·市场经理', desc:'SEO+社交=内容推广双引擎→会写内容+会做外链+会玩社交=全能型网站运营人才'}], lastModified: '2026-05-25' },
    trace_webmgt_security_threats: { id: 'trace_webmgt_security_threats', name: '安全威胁', steps: [{step:1, name:'注入攻击', desc:'SQL注入(拼接SQL→窃取数据)+XSS(注入JS脚本→盗取Cookie)→输入不信任·输出要转义'}, {step:2, name:'跨站攻击', desc:'CSRF(跨站请求伪造→伪装用户操作)+DDoS(分布式拒绝服务→流量洪峰)→防御需多层'}, {step:3, name:'防御体系', desc:'WAF(Web应用防火墙)+输入过滤+输出转义+CSRF Token+CDN→纵深防御·多层保护'}, {step:4, name:'网络安全工程师·渗透测试·运维安全', desc:'安全威胁=网站运营的暗面→了解威胁=了解系统的脆弱点→安全意识从建站开始'}], lastModified: '2026-05-25' },
    trace_webmgt_ssl: { id: 'trace_webmgt_ssl', name: 'HTTPS/SSL', steps: [{step:1, name:'HTTPS概念', desc:'HTTP+SSL/TLS加密层→数据加密·身份验证·数据完整性→从明文到密文的进化'}, {step:2, name:'证书体系', desc:'SSL证书(Let\'s Encrypt免费+商业付费)→DV(域名验证)+OV(组织验证)+EV(扩展验证)→信任等级递增'}, {step:3, name:'部署实施', desc:'申请证书→服务器配置→301重定向(HTTP→HTTPS)→HSTS→全站HTTPS→安全基线'}, {step:4, name:'网络安全工程师·运维工程师·网站管理员', desc:'HTTPS=今天网站的安全标配→没有HTTPS=浏览器标记不安全→安全的必要性·非可选项'}], lastModified: '2026-05-25' },
    trace_webmgt_backup: { id: 'trace_webmgt_backup', name: '备份恢复', steps: [{step:1, name:'备份策略', desc:'3-2-1原则→3份备份·2种介质·1份异地→定时自动+增量备份→不受人为遗忘影响'}, {step:2, name:'备份内容', desc:'代码文件+数据库+静态资源+配置文件→完整备份=完整恢复→不能只备其一'}, {step:3, name:'恢复演练', desc:'定期恢复演练→验证备份可用性→记录恢复步骤和时间→备份不能恢复=没有备份'}, {step:4, name:'运维工程师·DBA·系统管理员', desc:'备份=网站的最后一道保险→没有备份=坐在没有安全气囊的车里→数据无价·备份有价'}], lastModified: '2026-05-25' },
    trace_webmgt_performance: { id: 'trace_webmgt_performance', name: '性能优化', steps: [{step:1, name:'缓存层级', desc:'浏览器缓存+页面缓存+对象缓存+CDN缓存→层层缓存·每一层减少计算→速度=用户体验'}, {step:2, name:'资源优化', desc:'图片压缩(WebP)+CSS/JS合并压缩+懒加载+字体优化→减小体积=减少传输时间'}, {step:3, name:'架构优化', desc:'CDN全球加速+数据库索引+PHP升级+服务器配置调优→软硬兼施·全链路优化'}, {step:4, name:'性能工程师·运维工程师·前端开发', desc:'速度=SEO排名+用户体验+转化率→性能优化=网站生命力优化→快网站留住用户'}], lastModified: '2026-05-25' }
};
Object.assign(knowledgeTraceData, webmgtTraceData);

// ========== 云计算技术及应用 溯源链条 ==========
const cloudTraceData = {
    trace_cloud_definition: { id: 'trace_cloud_definition', name: '云计算定义与特征', steps: [{step:1, name:'NIST定义', desc:'云计算是通过网络按需提供可配置计算资源的模式→本质是资源服务化'},{step:2, name:'五大核心特征', desc:'按需自助→广泛网络接入→资源池化→快速弹性→可计量服务→这是云区别于传统IT的标志'},{step:3, name:'范式转变', desc:'从自己买服务器搭建→按需租用计算能力→像用水电一样→这是IT基础设施的革命'},{step:4, name:'职业方向', desc:'云架构师→DevOps工程师→SRE→理解云本质是所有云从业者的起点'}], lastModified: '2026-05-26' },
    trace_cloud_iaas_paas_saas: { id: 'trace_cloud_iaas_paas_saas', name: 'IaaS/PaaS/SaaS服务模型', steps: [{step:1, name:'三层抽象', desc:'IaaS基础设施→PaaS平台→SaaS应用→抽象层级越高用户责任越小'},{step:2, name:'责任分担', desc:'IaaS用户管OS和应用→PaaS只写代码→SaaS直接用→越往上越省心'},{step:3, name:'企业上云设计', desc:'根据业务需求选择不同服务模型→设计合理的责任边界→这是云架构师核心能力'},{step:4, name:'职业方向', desc:'云解决方案架构师→企业上云咨询→会选型比会技术更重要'}], lastModified: '2026-05-26' },
    trace_cloud_deploy_models: { id: 'trace_cloud_deploy_models', name: '公有云/私有云/混合云/多云', steps: [{step:1, name:'四种部署', desc:'公有云第三方提供→私有云专享→混合云两者结合→多云同时用多家'},{step:2, name:'安全与成本', desc:'公有云最便宜弹性好→私有云最安全合规→混合云兼顾→多云避免锁定'},{step:3, name:'选型匹配', desc:'初创选公有云降本→金融选私有云合规→大型企业成熟后选混合云多云'},{step:4, name:'架构师能力', desc:'企业上云方案设计→根据安全合规成本选择合适模型→这是解决方案架构师基本功'}], lastModified: '2026-05-26' },
    trace_cloud_vendors: { id: 'trace_cloud_vendors', name: '主流云厂商对比', steps: [{step:1, name:'四大厂商', desc:'AWS全球第一→阿里云国内第一→腾讯云游戏音视频强→华为云政企强势'},{step:2, name:'选型三原则', desc:'就近原则（用户在哪）+生态原则（技术栈匹配）+成本原则（TCO最低）'},{step:3, name:'避免锁定', desc:'关键服务尽量用开源标准→多云部署是成熟企业的趋势'},{step:4, name:'云从业者', desc:'了解各厂商优势→能为客户推荐合适方案→这是售前架构师必备'}], lastModified: '2026-05-26' },
    trace_cloud_virt_concept: { id: 'trace_cloud_virt_concept', name: '虚拟化基本概念', steps: [{step:1, name:'核心原理', desc:'Hypervisor在硬件和OS之间加一层→将一台物理机切分成多台虚拟机'},{step:2, name:'价值', desc:'提高资源利用率→隔离→方便迁移备份→从10%→70%利用率'},{step:3, name:'云计算基石', desc:'没有虚拟化就没有弹性伸缩→云就是大规模虚拟化的产物'},{step:4, name:'云计算基础', desc:'理解虚拟化→才能理解云弹性→这是云计算工程师必修'}], lastModified: '2026-05-26' },
    trace_cloud_hypervisor: { id: 'trace_cloud_hypervisor', name: 'Hypervisor类型', steps: [{step:1, name:'Type1裸机型', desc:'直接运行硬件→性能高→企业数据中心→代表ESXi/KVM'},{step:2, name:'Type2托管型', desc:'运行在宿主OS→方便→开发测试→代表VMware Workstation/VirtualBox'},{step:3, name:'核心区别', desc:'是否依赖宿主操作系统→Type1不依赖所以性能安全更好'},{step:4, name:'虚拟化工程师', desc:'理解Hypervisor分类→能根据场景选型→这是数据中心运维基础'}], lastModified: '2026-05-26' },
    trace_cloud_virt_platforms: { id: 'trace_cloud_virt_platforms', name: 'VMware/KVM/Xen对比', steps: [{step:1, name:'VMware', desc:'企业级功能完善→商业授权贵→传统企业首选'},{step:2, name:'KVM', desc:'Linux内核原生→开源免费→公有云底层通用技术→性能接近裸机'},{step:3, name:'Xen', desc:'早期先驱→现在逐渐被KVM取代→Citrix在桌面虚拟化还有市场'},{step:4, name:'选型能力', desc:'根据场景选平台→传统企业VMware→公有云KVM→这是架构师判断'}], lastModified: '2026-05-26' },
    trace_cloud_net_storage_virt: { id: 'trace_cloud_net_storage_virt', name: '网络与存储虚拟化', steps: [{step:1, name:'网络虚拟化', desc:'SDN控制数据分离→OVS虚拟交换机→VXLAN隧道→多租户网络隔离'},{step:2, name:'存储虚拟化', desc:'Ceph分布式存储→SDS软件定义→块对象文件三种接口'},{step:3, name:'云基础设施底座', desc:'计算+网络+存储都虚拟化了→才是完整的云'},{step:4, name:'云基础设施工程师', desc:'理解三大虚拟化→能设计完整云数据中心→这是底层架构能力'}], lastModified: '2026-05-26' },
    trace_cloud_docker_vs_vm: { id: 'trace_cloud_docker_vs_vm', name: 'Docker与虚拟机区别', steps: [{step:1, name:'核心差异', desc:'VM模拟硬件+独立Guest OS→Docker共享内核只隔离用户空间'},{step:2, name:'性能差异', desc:'VM分钟级启动→GB级内存；容器秒级启动→MB级内存'},{step:3, name:'场景互补', desc:'VM适合强隔离不同OS；Docker适合微服务快速部署→互补而非替代'},{step:4, name:'容器化理解', desc: '理解共享内核本质→理解为什么Docker更快→这是容器化入门第一课'}], lastModified: '2026-05-26' },
    trace_cloud_docker_core: { id: 'trace_cloud_docker_core', name: 'Docker三大核心概念', steps: [{step:1, name:'镜像', desc:'静态模板→包含应用依赖配置→类比APP安装包'},{step:2, name:'容器', desc:'镜像运行实例→类比安装后运行的APP→一个镜像多个容器'},{step:3, name:'仓库', desc:'存放分发镜像→类比应用商店→docker pull就是下载'},{step:4, name:'DevOps入门', desc:'Docker→应用容器化→微服务部署→DevOps工程师→容器是现代部署基石'}], lastModified: '2026-05-26' },
    trace_cloud_dockerfile: { id: 'trace_cloud_dockerfile', name: 'Dockerfile编写', steps: [{step:1, name:'指令体系', desc:'FROM基础镜像→RUN构建→COPY文件→WORKDIR目录→EXPOSE端口→CMD启动'},{step:2, name:'分层构建', desc:'每条指令一层→缓存加速构建→不变层复用'},{step:3, name:'最佳实践', desc:'选小镜像→多阶段构建→合理利用缓存→减小最终体积'},{step:4, name:'容器化能力', desc:'会写Dockerfile→能优化镜像体积→这是应用容器化的基本功'}], lastModified: '2026-05-26' },
    trace_cloud_docker_compose: { id: 'trace_cloud_docker_compose', name: 'Docker Compose多容器编排', steps: [{step:1, name:'解决问题', desc:'单个容器好说→多个容器如何协作启动？Compose一键搞定'},{step:2, name:'YAML定义', desc:'version+services+networks+volumes→用文件描述整个应用栈'},{step:3, name:'开发测试利器', desc:'本地开发环境→一条命令启动WordPress+MySQL→不需要挨个手动跑'},{step:4, name:'从小到大一阶', desc:'单机多容器→K8s集群多容器→Compose是进入编排的第一步'}], lastModified: '2026-05-26' },
    trace_cloud_docker_network: { id: 'trace_cloud_docker_network', name: 'Docker网络与数据卷', steps: [{step:1, name:'网络模式', desc:'bridge默认桥接→host直接用宿主机→none无网络→overlay跨主机'},{step:2, name:'数据卷', desc:'Volume持久化→容器删除数据不丢→bind mount挂载宿主机目录'},{step:3, name:'最佳实践', desc:'数据库必须volume→日志bind mount→网络用自定义bridge'},{step:4, name:'容器运维', desc:'理解网络通信和数据持久化→能排网络和数据问题→Docker运维核心'}], lastModified: '2026-05-26' },
    trace_cloud_k8s_arch: { id: 'trace_cloud_k8s_arch', name: 'K8s架构', steps: [{step:1, name:'Master控制平面', desc:'API Server统一入口→Scheduler调度→Controller控制→etcd存状态'},{step:2, name:'Worker工作节点', desc:'kubelet管理Pod→kube-proxy做Service负载均衡→容器运行时'},{step:3, name:'核心资源', desc:'Pod最小单元→Deployment管理→Service入口→分层设计清晰'},{step:4, name:'容器编排入门', desc:'理解Master/Worker分工→掌握核心资源→进入K8s世界'}], lastModified: '2026-05-26' },
    trace_cloud_k8s_pod: { id: 'trace_cloud_k8s_pod', name: 'Pod概念与生命周期', steps: [{step:1, name:'Pod设计', desc:'最小调度单元→一个Pod多个容器→共享网络存储→同生共死'},{step:2, name:'典型模式', desc:'主容器+Sidecar→日志收集/代理→Sidecar模式解耦'},{step:3, name:'探针机制', desc:'liveness存活→readiness就绪→startup启动→三大探针保障健康'},{step:4, name:'K8s基础', desc:'理解Pod为什么存在→掌握生命周期→K8s原子操作单元'}], lastModified: '2026-05-26' },
    trace_cloud_k8s_deployment: { id: 'trace_cloud_k8s_deployment', name: 'Deployment部署与滚动更新', steps: [{step:1, name:'声明式管理', desc:'你说期望是什么→控制器自动帮你达到→不需要你一步步命令'},{step:2, name:'滚动更新', desc:'逐步替换旧Pod→保证服务不中断→maxSurge和maxUnavailable控制速度'},{step:3, name:'回滚能力', desc:'保留历史版本→一键回滚→更新出问题快速恢复'},{step:4, name:'持续部署', desc:'滚动更新零停机→从手动部署到自动化→CI/CD流水线关键环节'}], lastModified: '2026-05-26' },
    trace_cloud_k8s_service: { id: 'trace_cloud_k8s_service', name: 'Service服务发现与负载均衡', steps: [{step:1, name:'解决问题', desc:'Pod IP动态变→Service提供稳定入口→不管后端怎么变→前端地址不变'},{step:2, name:'四种类型', desc:'ClusterIP内部→NodePort测试→LoadBalancer生产外部→ExternalName外部映射'},{step:3, name:'服务发现', desc:'CoreDNS DNS解析→service-name就能访问→不用记IP'},{step:4, name:'微服务通信', desc:'每个微服务一个Service→服务发现和负载均衡内置→K8s原生支持微服务'}], lastModified: '2026-05-26' },
    trace_cloud_k8s_config: { id: 'trace_cloud_k8s_config', name: 'ConfigMap与Secret', steps: [{step:1, name:'配置分离', desc:'配置和代码分离→同一个镜像不同配置→符合12-Factor'},{step:2, name:'ConfigMap存明文', desc:'数据库URL日志级别→非敏感配置'},{step:3, name:'Secret存敏感信息', desc:'密码Token→Base64编码→配合RBAC权限控制'},{step:4, name:'云原生实践', desc:'配置与代码分离是云原生基本要求→理解了才是云原生开发者'}], lastModified: '2026-05-26' },
    trace_cloud_ecs: { id: 'trace_cloud_ecs', name: '云服务器ECS/EC2', steps: [{step:1, name:'云上虚拟机', desc:'可以快速创建销毁→弹性伸缩→按使用付费→相当于你在云上有台服务器'},{step:2, name:'创建配置', desc:'选地域实例规格镜像存储→配置VPC安全组密钥→几步就创建好了'},{step:3, name:'初始配置', desc:'更新系统→安装工具→安全加固→生产环境必备步骤'},{step:4, name:'成本优化', desc:'按量测试→包年包月生产→竞价实例批处理→预留长期折扣'}], lastModified: '2026-05-26' },
    trace_cloud_oss: { id: 'trace_cloud_oss', name: '对象存储OSS/S3', steps: [{step:1, name:'海量存储', desc:'Bucket+Object→无限容量→低成本→存图片视频备份日志'},{step:2, name:'存储类型', desc:'标准→低频→归档→不同访问频率不同价格→成本优化'},{step:3, name:'静态网站', desc:'Bucket托管静态网站→配合CDN→成本极低的静态站方案'},{step:4, name:'云存储理解', desc:'对象存储和块存储区别→能选对存储类型→云平台实践基础'}], lastModified: '2026-05-26' },
    trace_cloud_rds: { id: 'trace_cloud_rds', name: '云数据库RDS', steps: [{step:1, name:'托管数据库', desc:'云厂商管安装备份容灾监控→你只用连接使用'},{step:2, name:'高可用配置', desc:'一主一备自动切换→只读实例分担读压力→读写分离'},{step:3, name:'安全最佳实践', desc:'不开公网→白名单最小化→SSL加密→定期备份'},{step:4, name:'应用部署', desc:'Web应用+RDS是经典组合→会配置连接就是云数据库入门'}], lastModified: '2026-05-26' },
    trace_cloud_serverless: { id: 'trace_cloud_serverless', name: 'Serverless无服务器计算', steps: [{step:1, name:'免运维', desc:'不用管服务器→只上传代码→平台自动扩缩→按调用付费'},{step:2, name:'事件驱动', desc:'HTTP/OSS/定时→事件触发→执行完回收资源'},{step:3, name:'优缺点', desc:'优点免运维极致弹性便宜；缺点冷启动限制时间厂商锁定'},{step:4, name:'云原生开发', desc:'适合API后端定时任务数据处理→Serverless是云原生进化方向'}], lastModified: '2026-05-26' },
    trace_cloud_12factor: { id: 'trace_cloud_12factor', name: '12-Factor App设计原则', steps: [{step:1, name:'方法论', desc:'Heroku提出的云原生最佳实践→构建SaaS应用的指导原则'},{step:2, name:'核心原则', desc:'代码一份多部署→依赖声明→配置分离→后端服务即资源→构建发布运行分离'},{step:3, name:'进程端口并发', desc:'无状态进程→端口绑定暴露服务→进程水平扩展→快速启动优雅关闭'},{step:4, name:'云原生开发', desc:'遵循12Factor→你的应用天生适合云→更容易部署扩展'}], lastModified: '2026-05-26' }
};

Object.assign(knowledgeTraceData, cloudTraceData);

// ========== 移动应用程序开发 溯源链条 ==========
const mobileTraceData = {
    trace_mobiledev_history: { id: 'trace_mobiledev_history', name: '移动开发发展历程', steps: [{step:1, name:'功能机时代', desc:'塞班(Symbian)统治→Java ME跨平台先驱→功能有限→但为智能手机奠基'},{step:2, name:'智能机革命', desc:'2007年iPhone重新定义手机→2008年Android发布→两大平台统治至今→触屏+App Store生态'},{step:3, name:'现代趋势', desc:'5G+折叠屏+AI端侧推理+AR/VR+即时应用(Instant App)→跨平台框架占比持续上升'},{step:4, name:'技术决策者·移动端架构师', desc:'理解移动开发的历史演进=理解技术方向的来龙去脉→不被新技术名词忽悠→做出正确技术判断'}], lastModified: '2026-05-26' },
    trace_mobiledev_dev_types: { id: 'trace_mobiledev_dev_types', name: '四种开发范式', steps: [{step:1, name:'原生开发', desc:'Kotlin/Swift直接调用系统API→性能最优·体验最流畅→但双端各写一套·成本高→适合高性能需求场景'},{step:2, name:'WebApp+混合开发', desc:'HTML/CSS/JS→WebView包装→一套代码跨平台→但性能差·体验打折扣→适合内容展示类简单应用'},{step:3, name:'跨平台开发', desc:'Flutter(Dart自绘引擎)+React Native(JS→原生桥接)→一套代码·接近原生性能→主流趋势'},{step:4, name:'技术选型·架构师', desc:'理解四种范式的性能·成本·体验边界→根据团队·预算·需求选最优方案→这是技术Leader的核心能力'}], lastModified: '2026-05-26' },
    trace_mobiledev_android_env: { id: 'trace_mobiledev_android_env', name: 'Android开发环境', steps: [{step:1, name:'安装配置', desc:'下载Android Studio→SDK Manager配置→AVD Manager创建模拟器→Gradle构建工具→Hello World!'},{step:2, name:'项目结构', desc:'java/目录→res/layout/XML布局→AndroidManifest.xml声明组件→build.gradle依赖管理'},{step:3, name:'开发调试', desc:'模拟器运行→Log.d打日志→Debug断点调试→Layout Inspector检查布局→adb命令行工具'},{step:4, name:'Android开发入门', desc:'环境搭好=武器库备齐→能跑起来=成功一半→余下的就是不断学习和练习'}], lastModified: '2026-05-26' },
    trace_mobiledev_ios_env: { id: 'trace_mobiledev_ios_env', name: 'iOS开发环境', steps: [{step:1, name:'Mac+Xcode', desc:'Xcode从App Store下载→macOS专属→创建项目→选择SwiftUI模板→预览实时刷新→开发体验一流'},{step:2, name:'Swift语言', desc:'类型安全·语法现代→Optional可选型解决空指针→Playground实时看运行结果→学习曲线友好'},{step:3, name:'SwiftUI声明式UI', desc:'用代码描述界面→数据驱动UI自动更新→预览所见即所得→代表iOS开发未来方向'},{step:4, name:'iOS开发者·Apple生态', desc:'iOS开发=高端移动开发→Apple生态(Apple Developer账号$99/年)→真机调试+App Store上架能力'}], lastModified: '2026-05-26' },
    trace_mobiledev_components: { id: 'trace_mobiledev_components', name: 'Android四大组件', steps: [{step:1, name:'Activity界面', desc:'每个屏幕一个Activity→显示UI+处理交互→用户直接可见→Android应用的门面'},{step:2, name:'Service+Receiver', desc:'Service后台任务(播放音乐·下载)→BroadcastReceiver监听广播(开机·网络变化)→被动响应'},{step:3, name:'ContentProvider共享', desc:'跨应用数据共享→系统联系人/日历即Provider→自定义Provider实现数据共享→数据层抽象'},{step:4, name:'Android开发工程师', desc:'四大组件=Android架构骨架→理解每个组件的职责和生命周期→这是构建稳定应用的基础'}], lastModified: '2026-05-26' },
    trace_mobiledev_layout: { id: 'trace_mobiledev_layout', name: 'UI布局', steps: [{step:1, name:'LinearLayout+RelativeLayout', desc:'Linear排列→Relative相对定位→简单直观但嵌套深→多层嵌套=性能杀手'},{step:2, name:'ConstraintLayout', desc:'约束布局(2016)→约束定位→打破嵌套地狱→性能最优→Google推荐→可视化拖拽'},{step:3, name:'声明式UI', desc:'Jetpack Compose(2021)→用Kotlin代码描述UI→数据驱动自动更新→Android UI未来方向'},{step:4, name:'UI开发工程师·前端', desc:'UI布局=App的皮肤→会ConstraintLayout=高效界面→会Compose=未来竞争力'}], lastModified: '2026-05-26' },
    trace_mobiledev_widgets: { id: 'trace_mobiledev_widgets', name: '常用控件', steps: [{step:1, name:'基础控件', desc:'TextView显示文字→Button按钮→EditText输入框→ImageView图片→四大基础控件走天下'},{step:2, name:'RecyclerView', desc:'列表控件(替代ListView)→Adapter+ViewHolder+LayoutManager→Item复用机制→滚动流畅'},{step:3, name:'高级控件', desc:'ViewPager滑动页面→BottomNavigation底部导航→ToolBar标题栏→Dialog对话框→SnackBar提示'},{step:4, name:'Android开发工程师', desc:'控件=搭积木→RecyclerView是灵魂→掌握常用控件=能做出任何界面→从静态到动态'}], lastModified: '2026-05-26' },
    trace_mobiledev_intent: { id: 'trace_mobiledev_intent', name: 'Intent与页面跳转', steps: [{step:1, name:'显式Intent', desc:'明确指定目标组件类名→startActivity(intent)→页面跳转+传数据(putExtra)→最常用方式'},{step:2, name:'隐式Intent', desc:'指定Action/Data→系统匹配合适组件→打开浏览器·拨号·发邮件→跨应用通信'},{step:3, name:'页面间数据传递', desc:'putExtra/startActivityForResult→传递基本类型+序列化对象→双向数据交换→页面通信机制'},{step:4, name:'Android开发工程师', desc:'Intent=Android组件间通信的灵魂→会Intent=会页面跳转+组件协作→这是Android开发的必修课'}], lastModified: '2026-05-26' },
    trace_mobiledev_lifecycle: { id: 'trace_mobiledev_lifecycle', name: 'Activity生命周期', steps: [{step:1, name:'7个回调', desc:'onCreate→onStart→onResume→onPause→onStop→onDestroy→onRestart→每个阶段做对应的事'},{step:2, name:'生命周期配对', desc:'onCreate↔onDestroy完整周期→onStart↔onStop可见周期→onResume↔onPause前台周期'},{step:3, name:'典型场景实战', desc:'打开/按Home/切回/旋转屏幕/跳转→每种场景触发一组回调→Log观察→理解比记忆更重要'},{step:4, name:'UI稳定性→Android高级工程师', desc:'理解生命周期=避免崩溃和内存泄漏→这是Android开发者的基本功→面试必考·开发必用'}], lastModified: '2026-05-26' },
    trace_mobiledev_storage: { id: 'trace_mobiledev_storage', name: '数据存储', steps: [{step:1, name:'SharedPreferences', desc:'键值对存储→轻量配置→登录状态·用户设置→简单场景首选→不适合大数据'},{step:2, name:'SQLite+Room', desc:'SQLite(原生SQL)→Room(Google官方ORM)→注解(Entity+DAO+Database)→编译时检查'},{step:3, name:'离线应用', desc:'本地数据持久化→离线也能用→网络恢复同步→离线优先(Offline First)架构→用户体验提升'},{step:4, name:'离线应用→移动端架构师', desc:'数据存储=App的记忆→从SP到Room→从在线到离线→数据层设计能力=架构师的基石'}], lastModified: '2026-05-26' },
    trace_mobiledev_network: { id: 'trace_mobiledev_network', name: '网络编程', steps: [{step:1, name:'HTTP基础', desc:'HTTP协议→GET/POST请求→JSON数据格式→请求-响应模型→App和服务器沟通的语言'},{step:2, name:'OkHttp+Retrofit', desc:'OkHttp(底层HTTP客户端)→Retrofit(声明式注解→定义接口自动生成实现)→最佳组合'},{step:3, name:'网络层架构', desc:'封装API Service→统一错误处理→Token拦截器→Loading状态→网络层=App的数据生命线'},{step:4, name:'全栈移动开发', desc:'会网络编程=能和服务端对接→前端+后端思维=全栈→这是移动开发加分项'}], lastModified: '2026-05-26' },
    trace_mobiledev_permission: { id: 'trace_mobiledev_permission', name: '权限管理', steps: [{step:1, name:'权限分类', desc:'Normal权限(安装时授予)→Dangerous权限(运行时申请)→Android 6.0+引入运行时权限机制'},{step:2, name:'申请流程', desc:'checkSelfPermission检查→shouldShowRequestPermissionRationale解释→requestPermissions申请→onRequestPermissionsResult回调'},{step:3, name:'用户体验', desc:'权限申请要解释原因→被拒绝给引导→不要一启动就狂弹权限→权限=信任→要珍惜用户的信任'},{step:4, name:'Android开发工程师', desc:'权限管理=安全+用户体验的平衡→会权限申请=尊重用户→不会权限=App不可用'}], lastModified: '2026-05-26' },
    trace_mobiledev_multimedia: { id: 'trace_mobiledev_multimedia', name: '多媒体', steps: [{step:1, name:'拍照', desc:'CameraX(官方推荐)→startActivityForResult调系统相机→FileProvider→拍照全流程'},{step:2, name:'录音+视频', desc:'MediaRecorder录音→MediaPlayer/ExoPlayer播放→SurfaceView渲染视频→音视频处理链'},{step:3, name:'多媒体框架', desc:'相机+音频+视频→权限+存储+播放→从采集到展示→完整的多媒体流水线'},{step:4, name:'音视频开发工程师', desc:'多媒体=差异化功能→直播·短视频时代→音视频能力=不可替代的核心技能'}], lastModified: '2026-05-26' },
    trace_mobiledev_rn: { id: 'trace_mobiledev_rn', name: 'React Native入门', steps: [{step:1, name:'JS基础', desc:'ES6语法→箭头函数→解构→Promise→async/await→JavaScript是React Native的基石'},{step:2, name:'JSX+组件', desc:'JSX语法(类HTML的JS)→函数组件+类组件→Props→State→useState→组件化思维'},{step:3, name:'React Native', desc:'一套代码→iOS+Android双端运行→原生桥接→热更新(CodePush)→快速迭代'},{step:4, name:'跨平台开发工程师', desc:'Web前端→React Native→跨平台移动开发→一条从Web到移动的平滑学习曲线'}], lastModified: '2026-05-26' },
    trace_mobiledev_flutter: { id: 'trace_mobiledev_flutter', name: 'Flutter入门', steps: [{step:1, name:'Dart语言', desc:'类型安全→面向对象→async/await→空安全(Null Safety)→C/Java/JS程序员都能快速上手'},{step:2, name:'Widget树', desc:'一切皆Widget→StatelessWidget+StatefulWidget→声明式UI→数据变了UI自动更新'},{step:3, name:'状态管理', desc:'setState→Provider→Riverpod→Bloc→从简单到复杂→选择适合项目的方案'},{step:4, name:'跨平台→全栈移动开发工程师', desc:'Flutter=Google亲儿子→高性能自绘引擎→一套代码跑iOS+Android+Web+Desktop→未来可期'}], lastModified: '2026-05-26' },
    trace_mobiledev_framework_compare: { id: 'trace_mobiledev_framework_compare', name: '跨平台框架对比', steps: [{step:1, name:'React Native', desc:'JS生态庞大→热更新→社区成熟→原生桥接有开销→适合Web前端转型→Expo降低入门难度'},{step:2, name:'Flutter', desc:'Dart语言→自绘引擎性能优→UI一致性好→Google力推→学习曲线略陡→但长期收益高'},{step:3, name:'Uni-app', desc:'Vue语法→国内小程序生态→快速上架多端→性能一般→适合国内多端需求→低成本方案'},{step:4, name:'技术选型→跨平台架构师', desc:'懂三种框架的优劣→能根据项目选最优方案→这是跨平台技术Leader的判断力'}], lastModified: '2026-05-26' },
    trace_mobiledev_signing: { id: 'trace_mobiledev_signing', name: '签名与打包', steps: [{step:1, name:'签名概念', desc:'数字签名=App的身份证→验证开发者身份→防止篡改→签名后App才能发布安装'},{step:2, name:'Keystore生成', desc:'Build→Generate Signed Bundle/APK→创建Keystore→别名+密码→debug.keystore仅用于开发'},{step:3, name:'APK/AAB', desc:'APK全量安装包→AAB(Android App Bundle动态分发)→Google Play推荐AAB→按设备生成最优APK'},{step:4, name:'移动开发→发布工程师', desc:'签名打包=App上线的最后一步→Keystore丢失=永远无法更新→保管Keystore比保管代码还重要'}], lastModified: '2026-05-26' },
    trace_mobiledev_store: { id: 'trace_mobiledev_store', name: '应用商店发布', steps: [{step:1, name:'Google Play发布', desc:'$25一次性注册费→开发者后台→创建应用→填信息→上传AAB→内容分级→定价→提交审核'},{step:2, name:'华为应用市场', desc:'国内主流→审核较严→隐私政策+权限说明→企业开发者需营业执照→审核周期1-3天'},{step:3, name:'审核应对', desc:'阅读审核指南→隐私政策完整→测试账号→合规第一→常见拒绝原因提前规避'},{step:4, name:'应用分发→产品运营', desc:'上架多个商店=扩大分发渠道→理解各商店规则=上线快的秘诀→这是独立开发者的生存技能'}], lastModified: '2026-05-26' },
    trace_mobiledev_appstore: { id: 'trace_mobiledev_appstore', name: 'iOS App Store发布', steps: [{step:1, name:'准备工作', desc:'Apple Developer账号($99/年)→App ID→证书(Development·Distribution)→Provisioning Profile→签名配置链'},{step:2, name:'TestFlight测试', desc:'上传到App Store Connect→TestFlight内测(10000名测试者)→收集反馈→修复Bug→迭代版本'},{step:3, name:'提交审核', desc:'元数据(标题·截图·描述)→隐私政策URL→App审核指南→提交→等待(通常1-3天)→通过/被拒'},{step:4, name:'iOS开发者→产品运营', desc:'App Store审核=全球最严→会过审=会做合规产品→这是iOS开发者的专业素养'}], lastModified: '2026-05-26' },
    trace_mobiledev_aso: { id: 'trace_mobiledev_aso', name: 'ASO与运营', steps: [{step:1, name:'ASO优化', desc:'App Store Optimization→标题含核心关键词→副标题→关键词字段(100字符)→截图第一张最吸引人'},{step:2, name:'评分与评价', desc:'高评分=高转化→适时弹窗请用户评价→回复用户评价(正负面都回)→维护App口碑'},{step:3, name:'数据分析迭代', desc:'下载量·留存率·活跃用户→用户反馈收集→数据分析驱动产品迭代→运营让App活下去'},{step:4, name:'移动产品经理·增长运营', desc:'ASO+运营=App从"上线"到"成功」→懂开发+会运营=全能型移动互联网人才'}], lastModified: '2026-05-26' }
};
Object.assign(knowledgeTraceData, mobileTraceData);

// ========== Linux操作系统与应用 知识详情数据 ==========
var knowledgeDataLinux = {

linux_basics: { title: 'Linux基础入门', icon: '🐧', course: 'Linux操作系统与应用', courseId: 'linux',
    desc: 'Linux基础入门是你进入Linux世界的第一站。从理解Linux的诞生故事——一个芬兰大学生Linus Torvalds因不满意Minix而自己写的内核，到认识Ubuntu、CentOS、Debian、Arch等主流发行版的区别；从理解Linux独特的树形文件系统结构（一切皆文件，没有C盘D盘），到掌握ls、cd、cp、mv、rm等基础命令的肌肉记忆；再到学习cat、less、vim等文件查看编辑工具以及man帮助系统。学完这一章，你不再是「Linux小白"，你将拥有在终端中自如操作的能力——告别鼠标，用键盘驾驭整个系统。',
    keyPoints: [
        { id: 'linux_history', title: 'Linux的历史与发行版（Ubuntu、CentOS、Debian、Arch）', desc: '①Linux诞生——1991年Linus Torvalds，赫尔辛基大学学生→因不满意Minix(小型教学Unix)→用C语言开发自己的操作系统内核→在Usenet发布消息："我正在做一个(免费的)操作系统(只是爱好，不会像GNU那样大)!」→全球开发者加入→Linux+GN=完整GNU/Linux操作系统。②Linux内核vs发行版——内核(Kernel)=操作系统的核心·管理硬件·进程调度·内存管理·没有Shell没有界面。发行版(Distribution)=内核+Shell+软件包管理器+桌面环境+应用软件→完整的操作系统。③四大主流发行版家族——Debian系：Debian(稳定·自由软件·APT包管理)→Ubuntu(基于Debian·新手友好·最流行)→适合初学者和桌面使用。Red Hat系：Red Hat Enterprise Linux(企业付费)→CentOS(免费·RHEL兼容·2021年转向CentOS Stream)→Fedora(RHEL上游·新技术试验场)→适合企业服务器。Arch系：Arch Linux(滚动更新·KISS原则·Pacman包管理·安装需要手动命令行)→Manjaro(基于Arch但开箱即用)→适合喜欢折腾和定制的高级用户。SUSE系：openSUSE(德国品质·YaST管理工具)→SLES(企业版)→欧洲企业市场强。④选型建议——新手学Ubuntu(社区大·教程多·问题好解决)→服务器选CentOS Stream/Rocky Linux→爱折腾玩Arch→企业RHEL。' },
        { id: 'linux_fs', title: 'Linux的文件系统结构（/home、/etc、/var、/usr、/tmp）', desc: '①核心哲学——一切皆文件！没有Windows的C盘D盘→所有东西(硬盘·U盘·目录·配置·进程信息·设备)都以文件形式挂载在/根目录下→一根树·无盘符。②FHS标准(Filesystem Hierarchy Standard)——定义了Linux目录结构标准。③关键目录——/(根目录：一切的起点)→/bin(基本用户命令二进制文件:ls/cp/cat等)→/boot(启动引导文件·内核vmlinuz·GRUB)→/dev(设备文件→硬盘sda、终端tty、U盘sdb→「一切设备皆文件")→/etc(系统配置文件→主机名hostname·用户passwd·网络·SSH·服务配置→Linux管理员的"工具箱")→/home(用户家目录→每个用户~/home/username→个人文件·配置·下载都在这里→「你的地盘")→/var(可变数据→日志/var/log·数据库·Web网站·邮件队列→系统运行时会变化的数据)→/usr(Unix System Resources→用户程序·库文件·文档·源码→/usr/bin常规用户命令→/usr/lib库文件→/usr/share共享数据)→/tmp(临时文件→所有人可写→重启可能清空→不要存重要数据)→/opt(可选·第三方商业软件安装位置)。④目录颜色——终端ls --color=auto→蓝色=目录·绿色=可执行文件·浅蓝=软链接·红色=压缩包。' },
        { id: 'linux_fileops', title: '基础文件操作命令（ls、cd、cp、mv、rm、mkdir、touch）', desc: '①ls——列出目录内容(list)→ls- l长格式(权限·所有者·大小·时间)→ls -a显示隐藏文件(.开头)→ls -h人类可读大小→ls -R递归→ls -t按时间排序→ls -S按大小排序。②cd——切换目录(change directory)→cd 绝对路径→cd .. 上级→cd - 上次目录→cd ~ 家目录→cd / 根目录→Tab键自动补全=神级快捷键。③cp——复制(copy)→cp source dest→cp -r递归复制目录→cp -i覆盖前确认→cp -p保留权限和时间→cp -v显示过程。④mv——移动/重命名(move)→mv source dest(同目录=重命名·异目录=移动)→mv -i覆盖前确认→mv -f强制。⑤rm——删除(remove)→使用需谨慎！→rm file→rm -r递归删目录→rm -f强制·不确认→rm -rf /* = 绝对不能执行！(删除整个系统)。⑥mkdir——创建目录(make directory)→mkdir dirname→mkdir -p递归创建(a/b/c)→mkdir -m设置权限。⑦touch——创建空文件或更新文件时间戳→touch file(不存在则创建·存在则更新修改时间)。' },
        { id: 'linux_viewedit', title: '文件查看与编辑（cat、less、head、tail、vim/nano）', desc: '①cat——连接并显示文件(concatenate)→cat file查看全部内容→cat -n显示行号→cat f1 f2> f3合并文件→适合小文件·大文件会刷屏！②less——分页查看(比more更强大)→less file→空格翻页·b回翻·/关键词搜索·n下一个匹配·q退出→「less is more"(less比more更好用)→适合查看日志、长文件。③head——查看文件前N行→head -n 20 file(前20行)→默认前10行→head -c 100 file(前100字节)→快速浏览文件开头。④tail——查看文件后N行→tail -n 20 file(后20行)→tail -f file实时追踪(日志实时滚动显示·运维必备！)→Ctrl+C退出追踪→「tail -f /var/log/syslog" = 实时看系统日志。⑤vim——神级文本编辑器→vim file打开→按i进入编辑模式→编辑内容→ESC退出编辑模式→:w保存→:q退出→:wq保存退出→:q!不保存强制退出→vimtutor命令30分钟教程→「学会vim=在任何服务器上都能改配置"。⑥nano——简单易上手的编辑器→Ctrl+O保存→Ctrl+X退出→适合Linux新手→不需要记命令。' },
        { id: 'linux_help', title: '帮助命令（man、help、info）', desc: '①man——手册页(manual)→man 命令名→如man ls→完整文档(NAME·SYNOPSIS·DESCRIPTION·OPTIONS·EXAMPLES·SEE ALSO)→按q退出→/搜索→n下一个→man -k 关键词搜索(如man -k "copy"列出所有与复制相关的命令)→man 1 用户命令·man 5 配置文件格式·man 8 系统管理命令。②help——Shell内置命令帮助→ls --help(显示简洁帮助)→cd --help→不是所有命令都支持--help(GNU风格)。③info——比man更详细的信息系统(GNU Info)→info ls→类似超链接导航→学习命令的来龙去脉。④其他方式——whatis 命令简短说明→whereis 命令查找二进制/源码/手册位置→which 命令在PATH中的位置→tldr命令(社区维护·最常用示例·更友好的man替代)。⑤核心原则——"遇到不会的命令→先man→不会看man→学Linux永远学不完"。' }
    ],
    summaryCard: {
        coreTakeaway: 'Linux基础=理解Linux的诞生和发行版生态→掌握FHS树形文件系统→熟练ls/cd/cp/mv/rm/mkdir/touch肌肉记忆→会cat/less/vim查看编辑→遇到问题先man→这就是一个Linux新手的全部武装。',
        howToLearn: '装一个Ubuntu虚拟机(VMware/VirtualBox)→每天打开终端→刻意不用鼠标→遇到什么操作都用命令行做→连续一周→「终端就像你的第二个家"'
    },
    whyLearn: 'Linux是服务器操作系统的绝对王者——全球90%以上的云服务器、所有Top500超算、Android底层内核都运行Linux。学Linux=掌握互联网基础设施的操控权。基础命令是你进入这个世界的门票——不会ls/ cd就永远在门外徘徊。',
    interviewQuestions: [
        { q: 'Linux的"/"根目录下有哪几个最重要的目录？各自是做什么的？', a: '/etc：系统配置文件的集中地→所有服务的配置都在这里→管理员最常接触的目录。/home：用户家目录→每个用户的数据和配置。/var：可变数据→日志(/var/log)、数据库、网站、邮件。/usr：用户程序和库→/usr/bin存放大部分用户命令。/tmp：临时文件→系统重启可能清空。/dev：设备文件→一切设备皆文件。/boot：启动文件→内核和引导程序。/bin和/sbin：基础命令→/sbin存放系统管理命令(root权限)。记住这些=80%的管理场景知道去哪找东西。' },
        { q: 'apt和yum/dnf的区别是什么？它们分别属于哪个Linux家族？', a: 'APT(Advanced Package Tool)→Debian家族(Debian/Ubuntu/Mint)的包管理器→apt-get install/apt install→.deb包格式→配置文件/etc/apt/sources.list。YUM(Yellowdog Updater Modified)和DNF→Red Hat家族(RHEL/CentOS/Fedora)的包管理器→yum install/dnf install→.rpm包格式→配置文件/etc/yum.repos.d/→Fedora 22后用DNF替代YUM(更快·依赖解析更好)。两者功能相同——安装/卸载/更新软件包→只是底层包格式和命令不同。' },
        { q: 'Vim有哪三种基本模式？怎么在它们之间切换？', a: '①普通模式(Normal Mode)→打开Vim默认就是→不能输入文字→可以移动光标(dd删行·yy复制·p粘贴·u撤销·/搜索)→按i/a/o等进入插入模式。②插入模式(Insert Mode)→才能输入文字→按i(光标前插入)/a(光标后插入)/o(下一行插入)→ESC退出回到普通模式。③命令模式(Command Mode)→普通模式下按:进入→:w保存·:q退出·:wq保存退出·:q!强制退出·:set nu显示行号·:%s/old/new/g全局替换。核心记忆：i键开始编辑→ESC停止编辑→:键下命令→这就是Vim的"三步舞"。' }
    ],
    exampleQuestions: [
        { q: '用命令行完成：在家目录创建project/logs目录结构，创建readme.md文件，复制/etc/hosts到project/', steps: '①mkdir -p ~/project/logs——递归创建project和内部的logs目录。②touch ~/project/readme.md——在project目录下创建空的readme.md文件。③cp /etc/hosts ~/project/——将系统hosts文件复制到project目录下。④验证——ls -R ~/project/——递归列出project下的所有内容→看到logs/ readme.md hosts→完成。' },
        { q: '用tail -f监控Nginx访问日志，同时用另一个终端模拟访问并观察日志输出', steps: '①终端1——sudo tail -f /var/log/nginx/access.log——实时追踪Nginx访问日志(如无Nginx可换成/var/log/syslog)。②终端2——curl http://localhost——模拟一次HTTP请求。③观察终端1——实时显示新的一行日志："127.0.0.1 - - [时间] "GET / HTTP/1.1" 200...」→tail -f = 运维的"千里眼"。④Ctrl+C退出追踪→这就是运维工程师日常最常用的命令之一。' }
    ],
    selfTestQuestions: [
        { q: 'Linux中，"一切皆文件"这句话的含义是？', options: ['所有东西都是文本文件', '硬件设备也被抽象为文件进行统一操作', 'Linux不能处理非文件数据', '只有配置文件才是文件'], answer: 1 },
        { q: '哪个命令用来查看文件的最后20行并实时追踪新内容？', options: ['head -n 20', 'cat -n 20', 'tail -n 20 -f', 'less -n 20'], answer: 2 },
        { q: '在Vim中，输入":wq」是什么意思？', options: ['退出不保存', '强制退出', '保存并退出', '撤销所有修改'], answer: 2 },
        { q: '以下哪个发行版使用apt包管理器？', options: ['CentOS', 'Ubuntu', 'Fedora', 'Arch Linux'], answer: 1 }
    ],
    knowledgeChain: {
        chain: ['Linux历史→发行版选型→文件系统→基本命令→Vim→help→Linux新手'],
        whyImportant: 'Linux基础=从0到1。不懂历史就不懂为什么有这么多发行版；不懂FHS就永远在文件系统里迷路；不会vim就改不了配置文件；不会help就永远依赖搜索引擎。这是你Linux生涯的基石——基础不牢、地动山摇。'
    },
    roadmapNodes: [
        { level: 1, name: 'Linux前世今生', desc: '从Linus的"小爱好"到统治互联网→理解Linux的价值观和社区文化→不是技术选择是信仰选择' },
        { level: 2, name: '发行版生态', desc: 'Debian/Red Hat/Arch/SUSE四大族系→Ubuntu入门·CentOS服务·Arch折腾→选对发行版=成功的一半' },
        { level: 3, name: '文件系统', desc: 'FHS标准→/etc配置·/var数据·/home用户→一切皆文件→没盘符只有一棵树' },
        { level: 4, name: '命令行生存', desc: 'ls/cd/cp/mv/rm→cat/less/vim/tail -f→man→终端就是你的家→从这里开始你的Linux之旅' }
    ]
},

linux_permissions: { title: '用户与权限管理', icon: '🔐', course: 'Linux操作系统与应用', courseId: 'linux',
    desc: '用户与权限管理是Linux安全体系的基石。Linux是多用户操作系统——一台服务器上可能有几十个用户同时工作，如何保证每个人只能访问自己的数据？如何防止普通用户误删系统文件？这就是权限管理要做的事。从理解用户和组的创建与管理，到掌握rwx三位权限位和chmod/chown/chgrp命令，再到sudo提权和SUID/SGID/Sticky Bit三种特殊权限——学完这一章，你将真正理解Linux权限机制的精妙设计，拥有管理多用户系统安全的能力。',
    keyPoints: [
        { id: 'linux_usermgmt', title: '用户管理（useradd、passwd、usermod、userdel）', desc: '①Linux用户类型——root(UID=0·超级管理员·上帝权限)→系统用户(UID 1-999·运行服务用·不能登录·如www-data·mysql)→普通用户(UID≥1000·日常使用)。用户信息存在/etc/passwd文件中→格式：用户名:密码占位符:UID:GID:描述:家目录:Shell。②useradd——创建新用户→useradd username→useradd -m username(创建家目录)→useradd -g 组名 username(指定主组)→useradd -G 组1,组2 username(指定附加组)→useradd -s /bin/bash username(指定Shell)→useradd -u 2000 username(指定UID)。③passwd——设置/修改密码→passwd username(root改别人)→passwd(普通用户改自己)→echo "username:password" | chpasswd(批量修改)。④usermod——修改用户属性→usermod -aG sudo username(加入sudo组)→usermod -s /bin/zsh username(换Shell)→usermod -l newname oldname(改用户名)→usermod -L username(锁用户)→usermod -U username(解锁)。⑤userdel——删除用户→userdel username(删用户保留家目录)→userdel -r username(连家目录一起删·彻底)。' },
        { id: 'linux_groupmgmt', title: '用户组管理（groupadd、groupmod、groups）', desc: '①组的概念——用户组=权限的集合→一个用户可以属于多个组→文件权限可以按组分发→用户的主组(Primary Group)→附加组(Supplementary Groups)→简化权限管理。②groupadd——创建组→groupadd groupname→groupadd -g 3000 groupname(指定GID)。③groupmod——修改组→groupmod -n newname oldname(改组名)→groupmod -g 4000 groupname(改GID)。④groups——查看用户所属组→groups username→groups(看自己的)。⑤usermod管理组关系——usermod -aG docker username(把用户加入docker组→不用sudo也能用docker)→usermod -G "" username(清空附加组·别乱用！)。⑥/ etc/group文件——groupname:x:GID:成员列表(逗号分隔)。管理原则：按功能分组(dev组·ops组·db组)→最小权限→需要才加组。' },
        { id: 'linux_fileperm', title: '文件权限（rwx、chmod、chown、chgrp）', desc: '①权限显示——ls -l输出示例：-rwxr-xr-- 1 owner group 4096 Jan 1 12:00 file.txt。第一位文件类型(-普通文件·d目录·l软链接)→后面9位每3位一组→所有者权限(rwx)·所属组权限(r-x)·其他人权限(r--)。②r(read)=4→读文件内容/列出目录内容。w(write)=2→修改文件/在目录中创建删除文件。x(execute)=1→执行文件/进入目录。③chmod——修改权限→符号法：chmod u+x file(所有者加执行)·chmod g-w file(组去掉写)·chmod o=r file(其他人只读)·chmod a+x file(所有人加执行)。数字法(常用)：chmod 755 file(所有者rwx=7·组r-x=5·其他人r-x=5)→chmod 644(rw-r--r--)·chmod 777(所有人都全权限→不安全！)·chmod -R递归修改目录。④chown——修改所有者→chown user file→chown user:group file(同时改所有者和组)→chown -R递归。⑤chgrp——修改所属组→chgrp group file。⑥默认权限——umask掩码→默认新建文件644(666-022)·目录755(777-022)。' },
        { id: 'linux_sudo', title: 'sudo与root权限管理', desc: '①root权限——Linux最高权限·UID=0·可以删系统·改任何文件·kill任何进程→「能力越大破坏力越大"。②su——切换用户→su - username(切换并加载环境变量)→su -(切到root)→exit退出→问题：需要知道root密码(多人知道=不安全)。③sudo——授权执行→sudo command→以自己的密码认证→sudo -l查看自己能执行的命令→sudo -i进入root Shell→sudo !! 上一条命令sudo重来。④visudo——安全编辑/etc/sudoers文件→格式：user ALL=(ALL:ALL) ALL(用户 主机=(以谁的身份) 命令)→username ALL=(ALL) NOPASSWD:/usr/bin/systemctl(免密重启服务)→%sudo ALL=(ALL:ALL) ALL(组所有成员都能sudo)。⑤sudo日志——/var/log/auth.log→记录所有sudo操作→谁·什么时候·执行了什么→审计追溯。⑥安全原则——能不root就不root→能用sudo不用su→visudo编辑防语法错误→定期审查sudo日志→权限最小化原则。"root不是用来日常用的——是应急时用的。"' },
        { id: 'linux_special_perm', title: '特殊权限（SUID、SGID、Sticky Bit）', desc: '①SUID(Set User ID·4)——设置在可执行文件上→执行该文件时→进程以文件所有者的身份运行(而非执行者身份)→经典例子：/usr/bin/passwd→所有者root·带SUID→普通用户执行passwd可以修改/etc/shadow(只有root可写)→SUID让普通用户临时拥有文件所有者的权限。ls -l显示为rws(执行位显示s)。chmod u+s file(加SUID)→chmod 4755 file。②SGID(Set Group ID·2)——设置在可执行文件上→以文件所属组身份运行。设置在目录上→在该目录下创建的文件自动继承目录的组(而非创建者的主组)→适合共享项目目录→chmod g+s dir→ls -l显示rwxr-sr-x。chmod 2755 dir。③Sticky Bit(粘滞位·1)——只对目录有效→设置后该目录下的文件只有文件所有者或root能删除→其他人即使有目录写权限也无法删除别人的文件→经典例子：/tmp目录→所有人可写但只能删自己的文件。chmod +t dir→ls -l显示rwxrwxrwt→chmod 1777 dir。④安全警示——SUID风险高→攻击者可能利用有SUID的程序提权→定期检查：find / -perm -4000找出所有SUID文件→不必要的一律去掉。' }
    ],
    summaryCard: {
        coreTakeaway: 'Linux权限=用户(useradd/passwd)+组(groupadd/usermod -aG)+9位权限(rwx×3)+chmod(数字法755/644)+chown/chgrp+sudo(安全提权)+SUID(临时提权·关注安全)+SGID(共享目录)+Sticky Bit(/tmp·只删自己的)。权限体系=多用户安全的基石。',
        howToLearn: '动手创建3个用户→分2个组→创建共享目录→设置不同权限→分别登录看谁能读谁能写→「纸上得来终觉浅→不如亲自手敲一遍→用错权限很危险→理解权限才安全"'
    },
    whyLearn: 'Linux是多用户系统，权限管理是防线的第一道墙。不懂chmod=要么系统大门敞开谁都能进来，要么自己把自己锁在门外。服务器安全70%的问题出在权限配置不当。sudo是日常运维中最常用也最危险的命令——理解它=理解"最小权限原则"。',
    interviewQuestions: [
        { q: 'chmod 755和chmod 644分别代表什么权限？什么场景用什么？', a: 'chmod 755→所有者rwx(7=读+写+执行)、组r-x(5=读+执行)、其他人r-x(5=读+执行)→适合可执行文件(脚本·二进制程序)和目录(目录必须x才能cd进入)。chmod 644→所有者rw-(6=读+写)、组r--(4=只读)、其他人r--(4=只读)→适合普通文件(配置文件·代码·文档)→写权限只给所有者→组和其他人只能看不能改。原则：文件默认644·目录默认755·脚本755·敏感配置文件600(只有所有者能读写)→根据最小权限原则设置。' },
        { q: '解释SUID、SGID、Sticky Bit的区别和应用场景。', a: 'SUID(4)：作用于可执行文件→执行时以文件所有者身份运行→允许普通用户执行需要root权限的操作→如passwd改密码→ls -l显示rws→「借壳运行"。风险：有SUID的程序被攻破=提权到root→要谨慎使用、定期审查。SGID(2)：作用于可执行文件→以文件所属组身份运行。作用于目录→该目录下新建文件自动继承目录的组→用于团队共享目录→组员创建的文件都属于同一组→不需要手动chgrp。Sticky Bit(1)：只对目录有效→只有文件所有者和root能删除→保护共享目录中的文件不被他人误删→/tmp就是典型→所有人都能创建但不能删别人的文件。' },
        { q: 'sudo和su的区别？为什么推荐使用sudo而非直接登录root？', a: 'su(switch user)→彻底切换用户身份→su -切到root需要知道root密码→问题：①root密码多人知道=安全风险②没有操作审计(不知道谁执行了什么)③一旦切到root容易忘记(可能误操作)④没有权限粒度控制(root什么都能做)。sudo→以授权身份执行单条命令→只需自己的密码→优势：①权限精细化(可以限制某个用户只能执行特定命令)②操作审计(/var/log/auth.log记录所有sudo命令)③不需要分发root密码④sudo有时间限制(默认5分钟免密)⑤可以用visudo安全编辑配置。核心原则：永远不要直接用root登录→用sudo执行需要特权的操作→安全是一种习惯。"'
        }
    ],
    exampleQuestions: [
        { q: '创建开发团队共享目录/project，让dev组成员都能读写、创建的文件自动属于dev组', steps: '①groupadd dev——创建dev组。②useradd -G dev alice→useradd -G dev bob——创建两个开发者并加入dev组。③mkdir /project——创建目录。④chgrp dev /project——将目录所属组改为dev组。⑤chmod 2770 /project——SGID(2)使新建文件自动继承dev组+所有者全权限+组全权限+其他人无权限。⑥验证——alice用户cd /project→touch alice_file→ls -l→看到文件属于alice:dev→权限正常→bob可以读写→完成。"SGID=团队协作的润滑剂。"' },
        { q: '排查一台被入侵的服务器：找出所有SUID文件、检查可疑提权', steps: '①find / -perm -4000 -type f 2>/dev/null——找到所有SUID文件(忽略权限错误)。②对比基线——正常SUID文件只有passwd/sudo/ping/su等少数几个→出现陌生可执行文件带SUID=可能被植入后门。③检查最近的SUID文件——find / -perm -4000 -mtime -7——最近7天新增或修改的SUID文件。④检查sudo日志——cat /var/log/auth.log | grep sudo→看有没有异常sudo操作。⑤检查cron——crontab -l→/etc/crontab→看有没有定时下载执行恶意脚本。⑥总结——"SUID+陌生文件+异常sudo=极可能被入侵→立即隔离·备份·分析·重装"。' }
    ],
    selfTestQuestions: [
        { q: '权限数字755对应的rwx表示是什么？', options: ['rwxr-xr-x', 'rwxrwxrwx', 'rw-r--r--', 'rwxrw-r--'], answer: 0 },
        { q: '要让目录下新建文件自动属于目录的组，应该设置什么权限？', options: ['SUID', 'SGID', 'Sticky Bit', 'umask'], answer: 1 },
        { q: 'sudo操作的日志记录在哪个文件？', options: ['/var/log/syslog', '/var/log/auth.log', '/etc/sudoers', '/var/log/sudo.log'], answer: 1 },
        { q: '/tmp目录的Sticky Bit的作用是什么？', options: ['加速文件访问', '防止他人删除你的文件', '加密临时文件', '自动清理旧文件'], answer: 1 }
    ],
    knowledgeChain: {
        chain: ['用户管理→组管理→文件权限→sudo→特殊权限→系统管理员'],
        whyImportant: '权限管理=Linux安全的基石。不懂chmod就像把家门钥匙插在锁孔里；不懂sudo就等于走到哪都用root；不懂SUID/SGID就不知道Linux提权的机制。学透权限=从"会用"到"会管"的第一步。'
    },
    roadmapNodes: [
        { level: 1, name: '多用户系统', desc: 'Linux生来多用户→用户·组·权限三位一体→理解多用户=理解Linux设计哲学' },
        { level: 2, name: '基础权限', desc: 'rwx三位→chmod 755/644→chown/chgrp→数字法一秒搞定→这是日常80%的权限操作' },
        { level: 3, name: '权限提升', desc: 'sudo替代root→visudo精细授权→SUID临时提权→理解提权=理解系统安全的攻防' },
        { level: 4, name: '安全审计', desc: '定期审查SUID→检查sudo日志→最小权限原则→「安全是一种习惯→也是一种能力"' }
    ]
},

linux_shell: { title: 'Shell脚本编程', icon: '💻', course: 'Linux操作系统与应用', courseId: 'linux',
    desc: 'Shell脚本编程是Linux自动化的灵魂。当你需要批量处理1000个文件、每天凌晨备份数据库、监控服务器状态并自动重启崩溃的服务——你不会想手动一个一个操作，而是写一个Shell脚本，让它自动完成。Shell脚本就是把Linux命令串起来的"自动化程序"。从变量定义和取值的$，到if-else的条件分支和case的多路选择，到for/while/until三种循环结构，再到函数封装复用，最后用set -x和trap调试排错——学完这一章，你将具备自动化运维的核心能力，能写出解决实际问题的脚本。',
    keyPoints: [
        { id: 'linux_vars', title: 'Shell变量的定义与使用', desc: '①变量定义——name=value→等号两边不能有空格！→greeting="Hello World」→number=42→变量名区分大小写→习惯用大写表示环境变量(PATH/HOME)。②变量取值——$name或${name}→echo $name→echo "Hello, ${name}!"(花括号明确边界)→没有定义的变量返回空字符串。③变量类型——默认都是字符串→declare -i num=10(声明为整数)→declare -r PI=3.14(只读变量·不可修改)→declare -a arr=("a" "b" "c")(数组→${arr[0]}取值→${arr[@]}全部)。④环境变量——export NAME=value(导出为环境变量→子进程可继承)→常用的：$HOME家目录·$USER用户名·$PATH命令搜索路径·$PWD当前目录·$?上一条命令的退出码(0成功·非0失败)。⑤特殊变量——$0脚本名·$1-$9第1到9个参数·$#参数个数·$@所有参数(独立字符串)·$*所有参数(合并字符串)·$$当前Shell PID·$!最后运行的后台进程PID。⑥命令替换——result=$(command)或result=\`command\`→将命令输出赋给变量→now=$(date)→files=$(ls)。' },
        { id: 'linux_condition', title: '条件判断（if-else、test、case）', desc: '①test/[ ]——条件判断的基础→[ condition ](方括号两边必须有空格！)→判断文件：[ -f file ](是否普通文件)·[ -d dir ](目录)·[ -x file ](可执行)·[ -r file ](可读)。判断字符串：[ "$a" = "$b" ](相等·变量要加引号防空值报错)·[ -z "$s" ](空字符串)·[ -n "$s" ](非空)。判断数值：(())双括号或-[ $a -eq $b ](相等)·-ne(不等)·-gt(大于)·-lt(小于)·-ge(大于等于)·-le(小于等于)。②if-else-fi——基本结构：if [ condition ]; then ... elif [ condition ]; then ... else ... fi→每个分支可以有多条命令。示例：if [ -f /etc/nginx/nginx.conf ]; then echo "Nginx已安装"; else echo "未找到Nginx"; fi。③逻辑运算——[ cond1 ] && [ cond2 ](与)·[ cond1 ] || [ cond2 ](或)·[ ! cond ](非)。④case——多路分支→比多个if-elif更清晰→case $var in pattern1) commands;; pattern2) commands;; *) default;; esac→支持通配符*和?和[a-z]范围。适合处理脚本的选项参数(./script start|stop|restart)。' },
        { id: 'linux_loop', title: '循环结构（for、while、until）', desc: '①for循环——遍历列表→for var in list; do ... done。遍历文件：for f in *.txt; do echo "处理: $f"; done→遍历范围：for i in {1..10}; do echo $i; done→for i in $(seq 1 10)。C风格for：for ((i=0; i<10; i++)); do echo $i; done(需要双括号)。②while循环——当条件为真时循环→while [ condition ]; do ... done。经典用法：逐行读文件while read line; do echo $line; done < file。计数器：while [ $count -le 10 ]; do ... count=$((count+1)); done。③until循环——当条件为假时循环(和while相反)→until [ condition ]; do ... done→适合"一直等到某件事发生"的场景→如until ping -c 1 server; do sleep 5; done→等服务器上线。④循环控制——break跳出整个循环→continue跳过本次→exit退出脚本。⑤循环和管道——ls | while read file; do ... done→命令输出通过管道喂给while→注意管道会创建子Shell→变量修改不传回父Shell(坑！)。' },
        { id: 'linux_function', title: '函数定义与调用', desc: '①函数定义——两种写法：function name { ... } 或 name() { ... }→推荐第二种更简洁。②函数调用——函数名即可调用→不需要括号→greet "Alice"(函数名后跟参数)→函数内用$1 $2接收参数。③返回值——return 0-255(整型)→$?获取→函数echo的内容用$(func)捕获→return表示函数成功/失败状态→数据通过echo/stdout传出。④局部变量——local var=value→在函数内定义的变量默认全局→加local限定为局部→避免变量名冲突污染全局→「local是函数安全的守护神。"⑤函数库——把通用函数放在单独文件→source lib.sh或. lib.sh引入→脚本复用→组织大型脚本的最佳实践。⑥示例——定义check_service()函数→接收服务名为参数→用systemctl is-active检查→返回状态→多个脚本复用→「函数=代码复用的最小单元"。' },
        { id: 'linux_debug', title: '脚本调试技巧（set -x、trap）', desc: '①set -x——打印每条执行的命令→脚本开头加set -x→终端以+号显示每条命令和结果→「脚本的X光透视」→set +x关闭→也可以bash -x script.sh运行。②set -e——遇到任何错误(命令返回非0)立即退出→「就错就停」→防止错误累积→但要注意：谨慎使用→某些命令非0是正常的(grep没找到返回1)。③set -u——使用未定义变量时报错退出→防止变量名拼错→「宁可报错也不要静默失败"。④set -o pipefail——管道中任一命令失败整个管道视为失败→默认只有最后一条管道的退出码→配合set -e使用。⑤trap——捕获信号执行清理→trap "echo 清理临时文件; rm -f /tmp/mytemp" EXIT→脚本退出时自动清理→trap "echo 收到SIGINT; exit 1" INT(拦截Ctrl+C)→trap "echo 错误发生在行$LINENO" ERR→优雅地处理异常。⑥日志输出——自定义log()函数→echo "$(date): $*" >> script.log→每条操作记录到日志→方便排查。⑦ShellCheck工具——shellcheck script.sh→静态分析→找出常见错误→CI中集成→「AI帮你查错但ShellCheck是标配。"' }
    ],
    summaryCard: {
        coreTakeaway: 'Shell脚本=变量($var·$1·$?)+条件(if-elif-else-fi·case-esac)+循环(for·while·until)+函数(定义·参数·local·return)+调试(set -x·trap·ShellCheck)。变量是工具箱·条件是方向·循环是引擎·函数是模块·调试是罗盘。',
        howToLearn: '找一个你每天都要重复做的操作→写Shell脚本替代它→从5行开始→慢慢加逻辑→有了自动化=有了成就感。"最好的学习方式就是用Shell解决你自己的痛点。"'
    },
    whyLearn: 'Shell脚本是Linux系统管理的灵魂语言。自动化运维=Shell脚本+cron→DevOps工程师每天打交道的就是各种.sh文件；CI/CD流水线里跑的大多是Shell命令。不会Shell脚本=永远在做重复枯燥的手动操作→「与其机械重复不如一行脚本。"',
    interviewQuestions: [
        { q: '$@和$*的区别是什么？使用时注意什么？', a: '"$@」→保留参数的独立性→每个参数被当作独立的字符串→for arg in "$@"; do ... done→正确遍历每个参数(参数带空格也不会拆错)。"$*」→所有参数合并成一个字符串→默认以空格分隔→for arg in "$*"; do ... done→只会循环一次(所有参数在一起)。不加引号时两者行为类似。记忆口诀："$@=每个都独立·$*=一碗大杂烩"。处理带空格的文件名时用"$@"。' },
        { q: '什么是Shell的父Shell和子Shell？什么操作会创建子Shell？', a: '父Shell：你当前所在的终端Shell→PID=当前Shell进程。子Shell：在父Shell中fork出的新Shell进程→独立的变量空间。以下操作会创建子Shell：①(commands)→圆括号中的命令在子Shell执行②管道( | )→每个管道段在子Shell中执行③$(command)→命令替换在子Shell执行④./script→单独运行脚本创建子Shell。关键影响：子Shell中的变量修改不会影响父Shell→cd在子Shell中不影响父Shell的当前目录。避免方法：在当前Shell执行用source script或. script→不创建子Shell。' },
        { q: 'Shell脚本中如何检查上一条命令是否执行成功？', a: '①$?——上一条命令的退出码→0=成功·非0=失败→if [ $? -eq 0 ]; then echo "成功"; fi→每执行一条命令后$?会更新→需要立即检查。②command && success_action——逻辑与→前面成功才执行后面→make && ./program。③command || fail_action——逻辑或→前面失败才执行后面→mount /mnt || exit 1。④if command; then ...——直接判断命令退出状态→最简洁写法。⑤set -e——脚本级全局检查→任何命令失败脚本退出→适用于关键脚本(备份·部署)。' }
    ],
    exampleQuestions: [
        { q: '写一个自动备份脚本：每天备份/var/www到/tmp/backup，保留最近7天的备份，超过7天的自动清理', steps: '①定义变量——BACKUP_DIR="/tmp/backup」→SOURCE="/var/www」→DATE=$(date +%Y%m%d)→BACKUP_FILE="$BACKUP_DIR/www-$DATE.tar.gz"。②创建备份目录——mkdir -p $BACKUP_DIR。③打包——tar -czf $BACKUP_FILE $SOURCE 2>/tmp/backup_error.log→if [ $? -eq 0 ]; then echo "$DATE 备份成功: $BACKUP_FILE"; else echo "备份失败"; exit 1; fi。④清理旧备份——find $BACKUP_DIR -name "www-*.tar.gz" -mtime +7 -delete→echo "已清理7天前的备份"。⑤日志——echo "$(date): 备份完成" >> $BACKUP_DIR/backup.log。⑥设置cron——crontab -e→0 2 * * * /usr/local/bin/mybackup.sh→每天凌晨2点执行。' },
        { q: '写一个服务健康监控脚本：检查nginx是否运行，如果挂了自动重启并发送告警', steps: '①系统配置——SERVICE="nginx」→ALERT_EMAIL="admin@example.com」→LOG="/var/log/monitor.log"。②检查状态——if systemctl is-active --quiet $SERVICE; then echo "$(date): $SERVICE 正常运行" >> $LOG; else——服务挂了。③尝试重启——systemctl restart $SERVICE→sleep 3(等重启完成)→if systemctl is-active --quiet $SERVICE; then echo "$(date): $SERVICE 重启成功" | mail -s "服务恢复通知" $ALERT_EMAIL; else echo "$(date): $SERVICE 重启失败！需要人工介入！" | mail -s "紧急：服务宕机" $ALERT_EMAIL; fi; fi。④trap清理——trap "echo 监控退出" EXIT。⑤设置cron每5分钟运行——*/5 * * * * /usr/local/bin/health_check.sh。' }
    ],
    selfTestQuestions: [
        { q: 'Shell脚本中，获取上一条命令是否成功执行的变量是？', options: ['$0', '$#', '$?', '$!'], answer: 2 },
        { q: '`set -e` 的作用是什么？', options: ['打印所有命令', '遇到错误立即退出', '开启调试模式', '忽略错误继续执行'], answer: 1 },
        { q: '`for i in {1..5}; do echo $i; done` 会输出什么？', options: ['1 2 3 4（4个数）', '1 2 3 4 5（5个数）', '{1..5}', '报错'], answer: 1 },
        { q: 'Shell中想让脚本中的变量修改在当前Shell中也生效，应该用什么命令执行？', options: ['./script.sh', 'bash script.sh', 'source script.sh', 'sh script.sh'], answer: 2 }
    ],
    knowledgeChain: {
        chain: ['Shell变量→条件判断→循环→函数→调试→自动化运维→DevOps工程师'],
        whyImportant: 'Shell脚本=从"会敲命令"到"会写程序"的质变。变量让脚本灵活·条件让脚本智能·循环让脚本高效·函数让代码复用·调试让bug无所遁形。自动化运维的核心能力=Shell脚本+cron→这是DevOps的起点。'
    },
    roadmapNodes: [
        { level: 1, name: '脚本基础', desc: '#!/bin/bash→变量$var→参数$1 $@→退出码$?→写一个5行脚本=自动化第一步' },
        { level: 2, name: '流程控制', desc: 'if-elif-else-fi条件分支→for/while/until循环→case多路选择→脚本会思考了' },
        { level: 3, name: '函数与组织', desc: '函数封装复用→local局部变量→source引入库→脚本工程化→告别一大坨代码' },
        { level: 4, name: '调试与排错', desc: 'set -x透视→trap优雅退出→ShellCheck静态检查→运维≠写代码·运维=写出不出错的代码' }
    ]
},

linux_process: { title: '进程与系统管理', icon: '⚙️', course: 'Linux操作系统与应用', courseId: 'linux',
    desc: '进程与系统管理让你拥有"透视"和"操控"Linux运行状态的能力。你的服务器上同时运行着数百个进程——哪些在吃CPU？哪个占了太多内存？哪个进程卡死了需要杀掉？systemd是如何管理所有系统服务的？怎么让备份脚本每天凌晨自动执行？系统日志在哪儿、怎么看？学完这一章，你将从被动使用者变为主动管理者——能诊断系统问题、优化性能、实现自动化运维。',
    keyPoints: [
        { id: 'linux_proc', title: '进程管理（ps、top、kill、nice）', desc: '①进程概念——进程=运行中的程序→每个进程有PID(进程ID)→PPID(父进程ID)→所有进程追溯到init/systemd(PID=1)。进程状态：R运行·S睡眠·D不可中断睡眠·Z僵尸(父进程未回收)→T停止。②ps——查看进程→ps aux(BSD风格·所有进程·用户·CPU·内存)→ps -ef(Unix风格)→ps aux | grep nginx(查找)→常用ps aux --sort=-%cpu(按CPU降序)。③top——实时进程监控→CPU·内存·负载·进程排行→按P按CPU排·按M按内存排·按k杀掉进程·按q退出→htop更友好的替代(彩色·可鼠标·需安装)。④kill——终止进程→kill PID(默认SIGTERM·15号·优雅退出)→kill -9 PID(SIGKILL·强制杀·不给清理机会)→kill -l列出所有信号→pkill processname按名字杀。信号(Signal)：SIGINT(2·Ctrl+C中断)·SIGTERM(15·默认终止)·SIGKILL(9·必杀·进程无法捕获)·SIGHUP(1·挂起·常用于重载配置)→kill -HUP PID(nginx重载配置不中断服务)。⑤nice/renice——调整进程优先级→nice值范围-20(最高优先级)到19(最低)→nice -n 10 command启动低优先级进程→renice -n 5 -p PID修改运行中进程优先级→普通用户只能增大nice值(降优先级)→root可设负值(提优先级)。' },
        { id: 'linux_service', title: '系统服务管理（systemctl、service）', desc: '①systemd——现代Linux的初始化系统(PID=1)→管理所有系统服务→并行启动(比SysV init快)→Ubuntu 15.04+/CentOS 7+默认→核心命令：systemctl。②systemctl管理服务——systemctl start nginx(启动)→systemctl stop nginx(停止)→systemctl restart nginx(重启)→systemctl reload nginx(重载配置·不中断服务)→systemctl status nginx(查看状态)→systemctl enable nginx(开机自启)→systemctl disable nginx(取消自启)→systemctl is-active nginx(是否运行)→systemctl is-enabled nginx(是否自启)。③查看所有——systemctl list-units --type=service→列出所有服务→systemctl list-unit-files列出所有单元文件→systemctl list-units --state=failed列出失败的服务。④服务配置文件——/etc/systemd/system/服务名.service→或/lib/systemd/system/。⑤journalctl——systemd的日志系统→journalctl -u nginx(查看某服务日志)→journalctl -f(实时日志)→journalctl --since "1 hour ago"(最近1小时)→journalctl -p err(只看错误)→journalctl --vacuum-size=500M(限制日志大小)。⑥service命令——SysV init旧式命令→service nginx status→service nginx restart→现代Linux仍兼容但推荐systemctl。' },
        { id: 'linux_cron', title: '定时任务（crontab、at）', desc: '①cron——Linux定时任务守护进程→按预定时间自动执行命令/脚本→系统级：/etc/crontab+/etc/cron.*/目录→用户级：crontab -e编辑。②crontab格式——分(0-59) 时(0-23) 日(1-31) 月(1-12) 周(0-7,0和7都是周日) command。例子：0 2 * * * /backup.sh(每天凌晨2点)→*/5 * * * * /monitor.sh(每5分钟)→0 9 * * 1-5 /report.sh(工作日早上9点)→@daily(每天)=0 0 * * *→@hourly·@weekly·@monthly·@reboot(启动时)。③crontab命令——crontab -e编辑→crontab -l查看→crontab -r删除(小心！)→crontab -u username指定用户。④at——一次性定时任务→at 14:00→输入命令→Ctrl+D→atq查看等待中的任务→atrm 任务号删除→适合"两小时后做某件事"。⑤注意事项——cron环境变量精简(默认PATH很短)→脚本中使用绝对路径→输出重定向>>日志→/usr/local/bin/script.sh >> /var/log/myscript.log 2>&1→MAILTO=设置邮件告警。' },
        { id: 'linux_log', title: '日志管理（journalctl、/var/log）', desc: '①日志重要性——服务器出问题先看日志→日志=时间的见证者→记录了系统发生的一切。②/var/log目录——syslog(系统主日志)→auth.log(认证日志·sudo/ssh登录)→kern.log(内核日志)→dmesg(启动日志·硬件)→dpkg.log(软件安装)→nginx/access.log·error.log(Web服务日志)。③查看日志——tail -f实时追踪→less翻页查看→grep过滤关键词→awk+sed提取字段→zcat/zgrep查看压缩日志(gzip轮转后的)。④logrotate——日志轮转→防止/var/log占满磁盘→自动压缩·删除旧日志→配置：/etc/logrotate.conf+/etc/logrotate.d/。⑤journalctl——systemd统一日志→journalctl查看所有→journalctl -u ssh查看SSH日志→journalctl -f实时→journalctl --since today→journalctl -k内核日志→journalctl -p 3(只看error+)→journalctl _UID=1000(某用户)。⑥日志排查流程——出问题→看时间→对应服务日志→error/fail关键词→追溯上下文→定位原因→解决问题→「看日志=看回放→所有异常都有痕迹。"' }
    ],
    summaryCard: {
        coreTakeaway: '进程管理=ps·top·kill·nice(查看·监控·终止·优先级)→服务管理=systemctl(start·stop·enable·status)→定时任务=crontab(分时日月周+命令)→日志管理=journalctl·tail -f ·/var/log(追溯一切)→四模块组合=完整的Linux系统管理员工具箱。',
        howToLearn: 'top跑着→再开另一个终端→kill一个进程→systemctl restart一个服务→crontab -e加一个每分钟echo的任务→journalctl -f盯着→「运维不是看书学会的→是动手操作中长在肌肉里的。"'
    },
    whyLearn: '进程管理是你和运行中的系统"对话"的方式；systemctl管理服务是服务器日常运维的核心；crontab定时任务是自动化的触发引擎；日志管理是排错的起点。这四块=Linux运维80%的日常操作——不懂这些=只能在别人配好的服务器上敲ls。',
    interviewQuestions: [
        { q: 'kill -9和kill -15的区别？为什么不建议默认使用kill -9？', a: 'kill -15(SIGTERM)：优雅终止→进程收到信号→可以执行清理工作(关闭文件·保存数据·释放资源)→进程可以选择忽略→「请你自己关门走人"。kill -9(SIGKILL)：强制杀死→内核直接终止→进程无法捕获·无法清理→「暴力踹出门·行李都不让拿」→可能导致：临时文件残留·数据丢失·共享内存未释放·Socket未关闭。原则：先用kill(默认-15)→不用-9→kill -9是最后手段→服务文件锁未释放可能导致重启失败。更优雅：systemctl stop service→systemd会先TERM→等待TimeoutStopSec→再KILL。' },
        { q: '什么是僵尸进程？怎么产生、怎么处理？', a: '僵尸进程(Zombie)：子进程已结束→父进程未调用wait()回收→子进程PCB还在→显示为Z状态→不占用CPU/内存(只占PCB)→但占用PID资源→太多僵尸会耗尽PID。产生：父进程忘了回收子进程→常见于fork后父进程长时间运行。解决：①kill父进程→僵尸进程由init/systemd(PID=1)接管回收→②修正代码：父进程中加waitpid()→③设置SIGCHLD信号处理→忽略信号自动回收。排查：ps aux | grep Z→看僵尸进程的父PID→处理父进程。"僵尸=父进程不负责任的产物。"' },
        { q: 'systemctl和service命令的区别？为什么现代Linux使用systemd？', a: 'service：SysV init风格→每个服务一个脚本(/etc/init.d/)→按顺序串行启动→启动慢→依赖管理复杂→缺少统一管理接口。systemctl：systemd→统一管理(服务·socket·timer·挂载)→并行启动(服务间依赖关系自动解析)→启动快→依赖自动处理→journald统一日志→socket激活(按需启动服务，省资源)→支持cgroup资源限制。"从老式CD播放器到流媒体平台」→systemd=统一管理·更强大·更现代。但争议也有：systemd太庞大(吞噬一切)→违反Unix"做好一件事"哲学→但已成为事实标准→运维必须掌握。' }
    ],
    exampleQuestions: [
        { q: '排查服务器CPU飙升：找到是哪个进程→判断是否正常→如果不正常杀掉并排查原因', steps: '①top→按P(Ctrl+P)按CPU排序→看到某Java进程CPU 200%→记住PID:12345。②ps aux | grep 12345→看进程详情→发现是Tomcat Java进程→持续高CPU→不正常。③检查该进程详细信息——lsof -p 12345看打开的文件→strace -p 12345看系统调用→发现无限循环创建线程。④决策——先kill -15 12345优雅停止→不行再kill -9→如杀后自动重启→检查supervisor/systemd配置→修改后重启。⑤分析日志——journalctl -u tomcat→检查/var/log/tomcat/→看看栈有没有死循环→修复代码→重新部署。⑥设置监控——之后用crontab或脚本定期检查CPU→超过阈值告警→「一次故障=一套监控。"' },
        { q: '设置一个完整的备份计划：每天凌晨备份数据库+每周日凌晨完整备份+自动清理30天前的备份', steps: '①脚本——/usr/local/bin/backup.sh→内容：DATE=$(date +%Y%m%d)→DB_BACKUP="/backup/db/db-$DATE.sql」→mysqldump ... > $DB_BACKUP→FULL_BACKUP="/backup/full/full-$DATE.tar.gz」→tar -czf $FULL_BACKUP /var/www /etc。用$?检查是否成功→记录日志。②crontab——crontab -e→0 2 * * * /usr/local/bin/backup.sh db(每天凌晨2点备份数据库)→0 3 * * 0 /usr/local/bin/backup.sh full(每周日凌晨3点全量备份)。③清理脚本——/usr/local/bin/cleanup.sh→find /backup/db/ -mtime +30 -delete→find /backup/full/ -mtime +60 -delete(全量保留更久)→0 4 * * 0 /usr/local/bin/cleanup.sh(清理旧备份)。④日志+告警——所有备份记录到/var/log/backup.log→备份失败发邮件。"好的备份计划=睡得安稳。"' }
    ],
    selfTestQuestions: [
        { q: '哪个命令可以实时查看进程的CPU和内存使用情况？', options: ['ps', 'top', 'kill', 'nice'], answer: 1 },
        { q: '让服务开机自启动的systemctl命令是什么？', options: ['systemctl start nginx', 'systemctl enable nginx', 'systemctl reload nginx', 'systemctl status nginx'], answer: 1 },
        { q: 'crontab中的"*/10 * * * *"表示什么频率？', options: ['每天10次', '每10分钟', '每月10号', '每10秒'], answer: 1 },
        { q: '查看nginx服务日志的正确方式是？', options: ['cat nginx', 'journalctl -u nginx', 'ps nginx', 'crontab nginx'], answer: 1 }
    ],
    knowledgeChain: {
        chain: ['进程管理→服务管理→定时任务→日志管理→系统管理员→运维工程师'],
        whyImportant: '进程管理让你"看清"系统→ps/top是眼睛；系统服务让你"控制」→systemctl是开关；定时任务让你"省心」→crontab是闹钟；日志管理让你"追溯」→logs是监控录像。四合一=Linux运维的完整闭环。'
    },
    roadmapNodes: [
        { level: 1, name: '进程监控', desc: 'ps·top·htop→哪个进程吃了CPU/内存→kill杀进程→设置nice优先级→进程尽在掌控' },
        { level: 2, name: '服务管理', desc: 'systemctl→start·stop·enable·status→systemd统一管理一切→开机自启·状态监控' },
        { level: 3, name: '自动化', desc: 'crontab定时→每5分钟监控→每天备份→每周清理→「让机器替你干活→这就是自动化"' },
        { level: 4, name: '日志与排错', desc: 'journalctl→tail -f→/var/log→部署出了问题→先看日志→「日志=回放→有日志不慌"' }
    ]
},

linux_server: { title: '网络配置与服务器搭建', icon: '🌐', course: 'Linux操作系统与应用', courseId: 'linux',
    desc: '网络配置与服务器搭建是Linux从"个人玩具"到"生产服务器"的关键一跃。学完前面的用户权限、Shell脚本、进程管理——但一台服务器如果不能对外提供服务，那它只是硬盘上的数据而已。从用ip/ifconfig配置网络、用ping/ss排查连通性，到SSH安全远程连接服务器(从此不需要坐在服务器前)，到亲手搭建Nginx/Apache Web服务器(发布你的第一个网站！)，再到配置iptables/firewalld防火墙(守住服务器的大门)——学完这一章，你将拥有一台真正可用的生产服务器，从网络连接到服务部署再到安全防护的完整技能链。',
    keyPoints: [
        { id: 'linux_network', title: '网络配置（ifconfig/ip、ping、netstat、ss）', desc: '①ip命令(现代·推荐)——替代ifconfig——ip addr(查看所有网络接口IP)→ip link set eth0 up/down(启停网卡)→ip addr add 192.168.1.100/24 dev eth0→ip route(查看路由表)→ip route add default via 192.168.1.1(设置默认网关)→ip neigh(ARP邻居表)。②ifconfig(传统·仍常见)——ifconfig查看→ifconfig eth0 192.168.1.100 netmask 255.255.255.0→ifconfig eth0 down/up。③ping——测试网络连通性→ping -c 4 8.8.8.8(发4个包)→ping -c 4 google.com→检测DNS是否正常→Ctrl+C停止→「ping不通=连不上→先检查网线·IP·网关·DNS"。④netstat(传统·已淘汰)——netstat -tlnp(查看监听端口·TCP·UDP)→netstat -an→排查端口占用→「netstat正在被ss取代→但你会在老系统上见到它"。⑤ss(Socket Statistics·现代推荐)——ss -tlnp(比netstat快→查看监听端口)→ss -s(Socket统计)→ss dst :443(到某端口的连接)→ss state established(已建立连接)→「排查网络问题用ss=快·准·狠"。⑥网络配置文件——Ubuntu/Debian：/etc/netplan/*.yaml→netplan apply→Red Hat/CentOS：/etc/sysconfig/network-scripts/ifcfg-eth0→nmcli(NetworkManager命令行)→重启网络sudo systemctl restart networking或NetworkManager。' },
        { id: 'linux_ssh', title: 'SSH远程连接与密钥管理', desc: '①SSH是什么——Secure Shell→加密远程登录→替代不安全Telnet→端口22→客户端ssh→服务端sshd。②基本连接——ssh username@host→ssh -p 2222 user@host(自定义端口)→ssh -i keyfile user@host(指定私钥)→首次连接提示fingerprint→yes信任。③密钥认证(推荐)——比密码安全→免密登录。步骤：ssh-keygen -t ed25519 -C "comment」→生成~/.ssh/id_ed25519(私钥·绝不外泄)和id_ed25519.pub(公钥·放服务器上)→ssh-copy-id user@host(自动复制公钥到服务器~/.ssh/authorized_keys)→之后ssh免密登录。④SSH配置——客户端~/.ssh/config：Host myserver → HostName 10.0.0.1 → User ubuntu → IdentityFile ~/.ssh/mykey → Port 2222 → 之后只需 ssh myserver。服务端/etc/ssh/sshd_config：Port 2222(改端口·防扫描)→PasswordAuthentication no(禁用密码·只用密钥)→PermitRootLogin no→AllowUsers alice bob→重启sshd。⑤SSH隧道——SSH不光能登录→ssh -L 8080:localhost:80 server(本地端口转发)→ssh -R 9090:localhost:3000 server(远程端口转发)→「SSH是你运维的瑞士军刀。"' },
        { id: 'linux_web', title: 'Web服务器搭建（Apache/Nginx）', desc: '①Apache(httpd)——最老牌Web服务器→1995年诞生→模块化架构→.htaccess目录级配置→适合共享主机。安装：sudo apt install apache2→sudo systemctl start apache2→浏览器访问服务器IP→看到"It Works!"默认页面→网站文件放/var/www/html/。配置：/etc/apache2/apache2.conf主配置→/etc/apache2/sites-available/站点配置→a2ensite启用→多站点虚拟主机。②Nginx——俄罗斯开发的高性能反向代理→事件驱动·异步非阻塞→并发连接远超Apache→内存占用低→目前最流行Web服务器。安装：sudo apt install nginx→sudo systemctl start nginx→访问IP→欢迎页面。配置：/etc/nginx/nginx.conf主配置→/etc/nginx/sites-available/站点→ln -s到sites-enabled/→修改后nginx -t测试配置→nginx -s reload热重载(不中断服务！)。③基本站点配置——server { listen 80; server_name example.com; root /var/www/example; index index.html; location / { try_files $uri $uri/ =404; } access_log /var/log/nginx/example_access.log; error_log /var/log/nginx/example_error.log; }。④反向代理——location /api/ { proxy_pass http://localhost:3000; proxy_set_header Host $host; proxy_set_header X-Real-IP $remote_addr; }→「Nginx=全功能Web平台·不只是静态服务器。"⑤HTTPS——Let\'s Encrypt免费证书→certbot --nginx -d example.com→自动配置SSL→证书90天自动续期→HSTS配置。"没有HTTPS的网站=裸奔。"' },
        { id: 'linux_firewall', title: '防火墙配置（iptables/firewalld）', desc: '①防火墙作用——服务器接入互联网→防火墙是第一道防线→控制进出流量→只有授权的端口可以访问→「你的服务器24/7暴露在公网→没有防火墙=你家没装门。"②iptables——Linux内核netfilter的用户接口→传统防火墙→规则按链(Chain：INPUT·OUTPUT·FORWARD)和表(Table：filter·nat·mangle)组织→规则从上到下匹配。查看：iptables -L -n -v。常用：iptables -A INPUT -p tcp --dport 22 -j ACCEPT(允许SSH)→iptables -A INPUT -p tcp --dport 80 -j ACCEPT(允许HTTP)→iptables -A INPUT -p tcp --dport 443 -j ACCEPT(允许HTTPS)→iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT(允许已有连接)→iptables -P INPUT DROP(默认拒绝所有入站)→iptables -P FORWARD DROP→保存：iptables-save > /etc/iptables/rules.v4。③firewalld——现代防火墙管理→Fedora/CentOS 7+→RHEL默认→基于zone(区域)概念→动态修改·不中断→命令行firewall-cmd。常用：firewall-cmd --zone=public --add-port=80/tcp --permanent→firewall-cmd --zone=public --add-service=ssh --permanent→firewall-cmd --zone=public --remove-port=8080/tcp→firewall-cmd --reload(重载生效)→firewall-cmd --list-all(查看当前规则)。④ufw(Uncomplicated Firewall)——Ubuntu默认→iptables的友好前端→sudo ufw enable→sudo ufw allow 22/tcp→sudo ufw allow 80,443/tcp→sudo ufw allow from 10.0.0.0/24→sudo ufw deny 3306→sudo ufw status→「ufw=适合不想记iptables命令的用户→简单够用。"⑤安全原则——默认拒绝所有→只开放必要端口→22(SSH·建议改端口)+80(HTTP)+443(HTTPS)→数据库端口(3306·5432)不对外开放→应用端口通过反向代理→定期检查开放端口→ss -tlnp→nmap扫描。' }
    ],
    summaryCard: {
        coreTakeaway: '网络配置=ip/ifconfig设IP+ping测连通+ss看端口→SSH=ssh登录+密钥免密+sshd安全加固→Web服务器=Nginx(反向代理·静态资源·HTTPS)→防火墙=ufw(简单)/firewalld(现代)/iptables(底层)→原则：默认拒绝·只开放必要端口·足够安全。四合一=从一台裸机到一台线上服务器。',
        howToLearn: '租一台云服务器(阿里云·腾讯云·AWS学生套餐·最低配几十块/月)→SSH连上去→装Nginx→用域名解析→配HTTPS→装防火墙→「在真服务器上操作=最大进步→自己的服务器=自己的游乐场→挂了重装=只有学习没有代价。"'
    },
    whyLearn: '网络配置和历史服务器搭建是Linux从"学到"到"用到"的落地实践。不会配IP你的服务器连不上网，不会SSH你就得每次搬显示器到机房，不会Nginx你的网站永远只能localhost自己看，不会防火墙你的服务器一天被扫几万次。这四块=你"上线"的第一个产品。',
    interviewQuestions: [
        { q: 'SSH密钥登录比密码登录好在哪？怎么配置密钥登录？', a: '优势：①安全性——密钥长度远大于密码(2048/4096位vs8-16字符)→暴力破解不可能→没有密码被偷看/钓鱼/泄露的风险。②便利性——免密登录→自动化脚本直接用→CI/CD部署免交互。③密钥对——私钥(本机·严格保密)→公钥(放服务器·公开)→数学上私钥能解密公钥加密的信息。配置步骤：①生成密钥ssh-keygen -t ed25519 ②ssh-copy-id user@host复制公钥 ③修改sshd_config关密码：PasswordAuthentication no ④重启sshd →完成。进阶：不同项目用不同密钥→提高安全性。"SSH密钥=你服务器的电子身份证→不丢·不外传。"' },
        { q: 'Nginx作为反向代理的工作原理？为什么它比直接把Node.js/Java暴露对外好？', a: '反向代理原理：客户端→443端口→Nginx(解密HTTPS+路由判断)→转发到内网localhost:3000(Node)→Node处理→返回Nginx→返回客户端。为什么好：①Nginx处理静态资源极快→动态请求才转发后端→大幅减少后端负载。②HTTPS加密终结在Nginx→后端用HTTP→性能更好。③负载均衡：Nginx一台对外→背后多台Node→分流流量。④安全隔离：应用服务器不暴露端口→攻击者只能打到Nginx→多一层防护。⑤缓存：Nginx可缓存后端响应→更快响应。⑥限流：Nginx可限制请求速率→防CC攻击。"Nginx=全功能的Web网关→不只是静态文件服务器→是Web架构的瑞士军刀。"' },
        { q: '如果服务器被DDoS攻击，防火墙层面能做哪些防护？', a: '①限制连接速率——iptables：iptables -A INPUT -p tcp --dport 80 -m limit --limit 25/minute --limit-burst 100 -j ACCEPT→超过就DROP。②Syn Cookies防SYN Flood——sysctl net.ipv4.tcp_syncookies=1。③限制并发连接数——iptables -A INPUT -p tcp --syn --dport 80 -m connlimit --connlimit-above 20 -j DROP。④GeoIP屏蔽——只允许国内IP访问(国际DDoS)→用geoip模块。⑤专业方案——Cloudflare CDN免费层→隐藏服务器真实IP→DDoS打到Cloudflare→由他们扛→中小网站的救命方案。⑥其实小火墙配大DDoS没用→推荐CDN+专业WAF→但理解iptables限流机制=面试能说出门道。"L3/L4 DDoS靠CDN扛→L7应用层靠Nginx限流→防火墙是第一道防线不是最后一道。"' }
    ],
    exampleQuestions: [
        { q: '从零配置一台云服务器：SSH连接→装Nginx→部署一个静态页面→配置HTTPS→设置防火墙', steps: '①SSH连接——ssh -i ~/.ssh/mykey ubuntu@服务器IP→登录成功。②更新系统——sudo apt update && sudo apt upgrade -y。③装Nginx——sudo apt install nginx -y→sudo systemctl start nginx→curl localhost验证→浏览器http://服务器IP→看到Nginx欢迎页。④部署静态页——sudo mkdir -p /var/www/mysite→sudo chown -R ubuntu:ubuntu /var/www/mysite→echo "<h1>My Site</h1>" > /var/www/mysite/index.html。⑤配Nginx site——sudo nano /etc/nginx/sites-available/mysite→粘贴server { listen 80; server_name _; root /var/www/mysite; index index.html; }→sudo ln -s /etc/nginx/sites-available/mysite /etc/nginx/sites-enabled/→sudo nginx -t→sudo nginx -s reload。⑥HTTPS——sudo apt install certbot python3-certbot-nginx -y→sudo certbot --nginx(交互式)→选域名→自动配置→certbot renew --dry-run测试自动续期。⑦防火墙——sudo ufw allow 22/tcp→sudo ufw allow 80/tcp→sudo ufw allow 443/tcp→sudo ufw enable→sudo ufw status。⑧完成——浏览器https://域名→看到绿色小锁→「你的第一个Linux服务器网站上线了！"' },
        { q: '用iptables搭建一个基础防火墙：只允许SSH/HTTP/HTTPS入站，其他全部拒绝', steps: '①清空现有规则——iptables -F→iptables -X→iptables -t nat -F(清空默认规则，小心别把自己锁在外面)。②设置默认策略——iptables -P INPUT DROP→iptables -P FORWARD DROP→iptables -P OUTPUT ACCEPT。③允许回环——iptables -A INPUT -i lo -j ACCEPT。④允许已建立连接——iptables -A INPUT -m state --state ESTABLISHED,RELATED -j ACCEPT。⑤开放端口——iptables -A INPUT -p tcp --dport 22 -j ACCEPT→iptables -A INPUT -p tcp --dport 80 -j ACCEPT→iptables -A INPUT -p tcp --dport 443 -j ACCEPT。⑥保存——iptables-save > /etc/iptables/rules.v4→系统重启后自动加载：安装iptables-persistent或写systemd服务。⑦验证——iptables -L -n -v→ss -tlnp→nmap -p 22,80,443 服务器IP→「三条规则=服务器安全的底线。"' }
    ],
    selfTestQuestions: [
        { q: '现代Linux推荐用什么命令替代ifconfig查看网络配置？', options: ['ifconfig', 'ip addr', 'nslookup', 'route'], answer: 1 },
        { q: 'SSH默认使用哪个端口？', options: ['80', '443', '22', '3306'], answer: 2 },
        { q: 'Nginx的"nginx -s reload"有什么特点？', options: ['完全重启Nginx', '不中断服务更新配置', '卸载Nginx', '查看配置语法'], answer: 1 },
        { q: 'Ubuntu上最易用的防火墙管理工具是？', options: ['iptables', 'firewalld', 'ufw', 'nftables'], answer: 2 }
    ],
    knowledgeChain: {
        chain: ['网络配置→SSH远程管理→Web服务器搭建→防火墙→服务器上线'],
        whyImportant: '网络配置+SSH+Web Server+防火墙=Linux从学习到生产的关键一跃。这四块能力组合在一起=你可能独立部署和运维一个线上服务——这是「学生"和"工程师"的分水岭。'
    },
    roadmapNodes: [
        { level: 1, name: '网络基础', desc: 'ip·ping·ss→IP配置→连通性排查→端口检测→「服务器联网才能服务"' },
        { level: 2, name: '远程管理', desc: 'SSH免密登录→密钥认证→sshd安全加固→「坐在咖啡馆也能管理服务器"' },
        { level: 3, name: 'Web服务', desc: 'Nginx安装·配置·HTTPS→反向代理→「你的第一个网站从这里上线"' },
        { level: 4, name: '安全防线', desc: 'ufw/iptables→最小开放原则→定期安全扫描→「防火墙是服务器的看门人"' }
    ]
}

};

// ========== Linux操作系统与应用 溯源链条 ==========
const linuxTraceData = {
    trace_linux_history: { id: 'trace_linux_history', name: 'Linux历史与发行版', steps: [{step:1, name:'Linux诞生', desc:'1991年Linus Torvalds→不满意Minix→自己写内核→开源社区模式→全球开发者协作→30年后统治服务器和超算'},{step:2, name:'发行版分化', desc:'Debian→Ubuntu(新手入门)→Red Hat→CentOS(企业服务器)→Arch(定制玩家)→每个发行版有自己的哲学和目标用户'},{step:3, name:'企业应用', desc:'Linux→全球90%+云服务器→Android底层→嵌入式·IoT→超级计算机→「选择Linux不是选择技术→是选择生态"'},{step:4, name:'系统管理员→架构师', desc:'理解Linux发展史=理解开源文化→理解发行版差异=选对工具→这是进入Linux生态的文化门票'}], lastModified: '2026-05-26' },
    trace_linux_fs: { id: 'trace_linux_fs', name: '文件系统结构', steps: [{step:1, name:'FHS标准', desc:'一切皆文件→树形目录→/etc配置·/var数据·/home用户→没有盘符只有一棵树→从根目录出发可以到达任何地方'},{step:2, name:'关键目录', desc:'/etc=管理员工具箱→/var/log=系统日记→/home=用户地盘→/dev=设备抽象→理解目录=找东西不迷路'},{step:3, name:'系统维护', desc:'修改配置去/etc→查日志去/var/log→备份用户数据去/home→清理临时文件去/tmp→日常运维80%操作在这几个目录'},{step:4, name:'系统管理员', desc:'FHS标准=Linux管理员的空间地图→不看地图建不了城市→不看目录结构管不好服务器'}], lastModified: '2026-05-26' },
    trace_linux_fileops: { id: 'trace_linux_fileops', name: '基础文件操作', steps: [{step:1, name:'文件浏览', desc:'ls -la全览→cd切换目录→Tab自动补全→命令行=鼠标的替代→「终端里能做的事比GUI多得多"'},{step:2, name:'文件操作', desc:'cp复制·mv移动/重命名·rm删除·mkdir建目录·touch建文件→每天敲几百遍→形成肌肉记忆'},{step:3, name:'效率提升', desc:'通配符*(任意多个)·?(一个字符)→cp *.txt backup/→管道|组合命令→「重复操作=脚本→懒=第一生产力"'},{step:4, name:'DevOps·运维', desc:'基本命令=Linux生存的第一语言→像呼吸一样自然→不会ls/cd=不会走路→这是所有自动化操作的基础'}], lastModified: '2026-05-26' },
    trace_linux_viewedit: { id: 'trace_linux_viewedit', name: '文件查看与编辑', steps: [{step:1, name:'文件查看', desc:'cat小文件·less大文件·head看头·tail追尾→tail -f实时日志→「运维的千里眼"'},{step:2, name:'Vim编辑', desc:'i编辑·ESC退出·:wq保存→三种模式→vimtutor 30分钟→「在任何服务器上都能改配置"'},{step:3, name:'日志分析', desc:'tail -f + grep过滤→日志实时滚动→error·warn→「所有异常在日志里都有答案"'},{step:4, name:'系统管理员', desc:'Vim+日志分析=运维基本功→不会Vim就没法在服务器上改配置→「Vim是Linux的母语"'}] },
    trace_linux_help: { id: 'trace_linux_help', name: '帮助命令', steps: [{step:1, name:'man手册', desc:'man命令→完整文档→/搜索→q退出→「Linux自带的百科全书→遇到命令先man"'},{step:2, name:'其他帮助', desc:'--help简洁版→info详细版→tldr社区简化→「多种帮助各有用途"'},{step:3, name:'自学能力', desc:'不会man=永远依赖教程→man=独立解决问题的能力→「高手和菜鸟的区别→菜鸟搜索→高手man"'},{step:4, name:'终身学习能力', desc:'RTFM(Read The F**ing Manual)=Linux能力核心→遇到问题先读文档→不是先问人→「man是你最好的老师"'}], lastModified: '2026-05-26' },

    trace_linux_usermgmt: { id: 'trace_linux_usermgmt', name: '用户管理', steps: [{step:1, name:'多用户概念', desc:'root(UID=0上帝)→系统用户(UID 1-999服务)→普通用户(UID≥1000)→/etc/passwd存储→多用户是Linux的核心设计'},{step:2, name:'用户操作', desc:'useradd创建→passwd设密→usermod改属性→userdel删除→usermod -aG加组→「给正确的人正确的权限"'},{step:3, name:'企业用户管理', desc:'批量创建用户→LDAP目录服务→自动化脚本→「管理10台服务器能手动→管理1000台必须自动化"'},{step:4, name:'系统管理员', desc:'用户管理=企业IT基础→新人入职建账号→离职删账号→权限收回→「不会useradd=不会当管理员"'}], lastModified: '2026-05-26' },
    trace_linux_groupmgmt: { id: 'trace_linux_groupmgmt', name: '用户组管理', steps: [{step:1, name:'组的概念', desc:'组=权限集合→一个用户多组→主组+附加组→/etc/group存储→按组分配权限=批量管理'},{step:2, name:'组操作', desc:'groupadd创建→groupmod修改→groups查看→usermod -aG加入组→「dev组·ops组·db组→按职能分组"'},{step:3, name:'项目权限', desc:'开发团队→docker组给容器权限→sudo组给管理权限→www-data组给Web权限→「需要才加→最小权限"'},{step:4, name:'系统管理员', desc:'组管理=权限的批量操作→一个人加入组=获得一组权限→「管理100个用户的权限=管理他们属于哪些组"'}], lastModified: '2026-05-26' },
    trace_linux_fileperm: { id: 'trace_linux_fileperm', name: '文件权限rwx', steps: [{step:1, name:'权限位', desc:'rwx rwx rwx→所有者·组·其他人→9位权限→数4(r)+2(w)+1(x)→chmod 755=rwxr-xr-x'},{step:2, name:'chmod/chown', desc:'chmod数字一键设置→chown改所有者→chgrp改组→「权限=把三把不同的钥匙发给三类人"'},{step:3, name:'安全实践', desc:'敏感文件600→普通文件644→脚本755→临时目录777→umask默认掩码→「1次chmod 777=10次安全整改"'},{step:4, name:'系统安全→管理员', desc:'文件权限=系统安全第一道墙→权限配错=敞开大门→「权限管理→多用户环境隔离→系统管理员"'}], lastModified: '2026-05-26' },
    trace_linux_sudo: { id: 'trace_linux_sudo', name: 'sudo权限管理', steps: [{step:1, name:'root vs sudo', desc:'root=终极权限(危险)→sudo=临时提权(安全)→su切换用户(需密码)→「能sudo就sudo→绝不直接用root"'},{step:2, name:'visudo配置', desc:'visudo编辑sudoers→user ALL=NOPASSWD:/path/cmd→%group ALL=ALL→「精准授权·最小权限"'},{step:3, name:'审计追溯', desc:'/var/log/auth.log全纪录→谁sudo了什么→何时→「每一个sudo都是可追溯的·可审计的"'},{step:4, name:'安全运维工程师', desc:'sudo=安全运维的基石→合规要求→「多用户环境→谁该有什么权限→sudo给出答案"'}], lastModified: '2026-05-26' },
    trace_linux_special_perm: { id: 'trace_linux_special_perm', name: 'SUID/SGID/Sticky Bit', steps: [{step:1, name:'SUID借壳运行', desc:'passwd带SUID→普通用户临时root权限改密码→chmod 4755→rws→「SUID=借壳运行=安全双刃剑"'},{step:2, name:'SGID共享目录', desc:'SGID目录→新建文件自动继承目录组→chmod 2770→团队共享→「SGID=团队协作的隐形助手"'},{step:3, name:'Sticky Bit保护', desc:'/tmp带Sticky Bit→只能删自己的文件→chmod 1777→t位→「共享空间里的私有财产保护"'},{step:4, name:'安全渗透·系统加固', desc:'SUID文件=攻击者提权入口→find all SUID→定期检查→「安全=知道攻击者怎么做→提前堵住漏洞"'}], lastModified: '2026-05-26' },

    trace_linux_vars: { id: 'trace_linux_vars', name: 'Shell变量', steps: [{step:1, name:'变量基础', desc:'name=value(无空格!)→$var取值→${var}花括号→export导出→$?退出码→$1参数→「变量=程序的记忆"'},{step:2, name:'环境变量', desc:'$PATH命令路径→$HOME家目录→$USER用户名→子进程继承→「环境=脚本运行的上文"'},{step:3, name:'命令替换', desc:'$(command)捕获输出→now=$(date)→「命令输出变变量=数据流动的桥梁"'},{step:4, name:'自动化运维', desc:'变量+循环=批量处理→变量+条件=智能脚本→「Shell变量→自动化运维的第一步"'}], lastModified: '2026-05-26' },
    trace_linux_condition: { id: 'trace_linux_condition', name: '条件判断', steps: [{step:1, name:'if-elif-fi', desc:'[ condition ]→-f文件 -d目录 -z空串 -eq数值→if·then·elif·else·fi→「让脚本有了判断力"'},{step:2, name:'case分支', desc:'case $1 in start;;stop;;restart;;esac→多路选择→比if更清晰→「脚本的参数处理标配"'},{step:3, name:'逻辑组合', desc:'&&前后都成功·||前面失败才执行→make && deploy→「脚本的自愈能力=条件判断"'},{step:4, name:'智能化运维', desc:'if服务挂了→重启→else→记录日志→「条件=脚本从机械到智能的质变→DevOps工程师"'}], lastModified: '2026-05-26' },
    trace_linux_loop: { id: 'trace_linux_loop', name: '循环结构', steps: [{step:1, name:'for循环', desc:'for i in list→{1..10}→*.txt→「遍历文件·遍历范围·遍历所有=批量处理的利器"'},{step:2, name:'while/until', desc:'while条件真→逐行读文件→计数器→until条件真退出→「等待型任务用while"'},{step:3, name:'循环控制', desc:'break跳出→continue跳过→「控制流程→精准处理"'},{step:4, name:'批量自动化', desc:'for+条件+命令→批量重命名→批量部署→「Shell脚本→自动化运维→CI/CD流水线→DevOps工程师"'}], lastModified: '2026-05-26' },
    trace_linux_function: { id: 'trace_linux_function', name: 'Shell函数', steps: [{step:1, name:'函数定义', desc:'func_name() { commands; }→调用直接函数名→$1 $2参数→return返回→「函数=代码复用"'},{step:2, name:'local与作用域', desc:'local限定局部变量→防止污染全局→「让函数安全独立运行"'},{step:3, name:'函数库', desc:'source lib.sh引入→函数集中管理→多个脚本复用→「Shell的模块化=工程化第一步"'},{step:4, name:'运维开发工程师', desc:'函数封装→库组织→脚本工程化→「从写脚本到写系统→这就是运维开发工程师"'}], lastModified: '2026-05-26' },
    trace_linux_debug: { id: 'trace_linux_debug', name: '脚本调试', steps: [{step:1, name:'set -x追踪', desc:'set -x打印每条命令→实时看见脚本内部→「X光透视→Bug无处遁形"'},{step:2, name:'set -e/-u', desc:'-e遇错退出→-u未定义变量报错→「宁可报错不静默失败→脚本越严谨越可靠"'},{step:3, name:'trap与日志', desc:'trap EXIT清理临时文件→trap ERR捕获错误→日志记录→「优雅的失败也是一种成功"'},{step:4, name:'可靠运维', desc:'生产环境脚本必须能调试→能容错→能日志→「程序会出错→不会出大错=工程师的责任"'}], lastModified: '2026-05-26' },

    trace_linux_proc: { id: 'trace_linux_proc', name: '进程管理', steps: [{step:1, name:'进程概念', desc:'PID唯一标识→父进程fork子进程→systemd(PID=1)祖先→状态R/S/D/Z→「进程=运行中的灵魂"'},{step:2, name:'ps/top监控', desc:'ps aux看快照→top实时排行→按P(CPU)·M(内存)→「盯住服务器的心跳"'},{step:3, name:'kill和信号', desc:'kill -15优雅→kill -9强制→SIGHUP重载配置→「不同信号不同含义→优雅管理进程"'},{step:4, name:'系统管理员→运维', desc:'进程管理=服务器日常→定位性能问题→杀掉故障进程→「杀死别人的进程→先确保不是自己的"'}], lastModified: '2026-05-26' },
    trace_linux_service: { id: 'trace_linux_service', name: '系统服务管理', steps: [{step:1, name:'systemd时代', desc:'systemd=PID=1→并行启动→统一管理→「systemctl=服务管理的唯一入口"'},{step:2, name:'systemctl操作', desc:'start·stop·restart·reload·enable→开机自启→「服务=服务器上运行的长期任务"'},{step:3, name:'journalctl日志', desc:'systemd统一日志→journalctl -u service→实时追踪→定位服务启动失败原因'},{step:4, name:'运维工程师', desc:'systemctl是运维最高频命令→管服务·看状态·查日志→「一台服务器40%时间在看服务→60%在修"'}], lastModified: '2026-05-26' },
    trace_linux_cron: { id: 'trace_linux_cron', name: 'crontab定时任务', steps: [{step:1, name:'cron守护进程', desc:'cron每分钟醒来检查→有任务就执行→「服务器永远在线的机器人"'},{step:2, name:'crontab格式', desc:'分 时 日 月 周 command→0 2 * * * /backup.sh→*/5 * * * * /check.sh→「5个位置=时间维度"'},{step:3, name:'典型任务', desc:'数据库备份·日志清理·证书续期·健康检查→「cron=自动化触发引擎"'},{step:4, name:'运维工程师→DevOps', desc:'定时任务→自动化备份→数据库定期备份→运维工程师→「cron是运维自动化的起点"'}], lastModified: '2026-05-26' },
    trace_linux_log: { id: 'trace_linux_log', name: '日志管理', steps: [{step:1, name:'日志位置', desc:'/var/log目录→syslog/auth.log/kern.log→服务日志→「日志=时间的见证者"'},{step:2, name:'查看方法', desc:'tail -f实时→less翻页→grep过滤→journalctl统一入口→「不同工具不同场景"'},{step:3, name:'logrotate轮转', desc:'日志不轮转=磁盘爆满→自动压缩·删除→长期留存→「管理日志=管理磁盘空间"'},{step:4, name:'故障排查', desc:'出问题→看日志→回溯时间线→定位root cause→「日志=服务器黑匣子→每次故障都是学习"'}], lastModified: '2026-05-26' },

    trace_linux_network: { id: 'trace_linux_network', name: '网络配置', steps: [{step:1, name:'ip命令', desc:'ip addr→ip route→ip neigh→取代ifconfig→「现代化网络配置标准"'},{step:2, name:'连通性检测', desc:'ping测通→ss看端口→nslookup测DNS→「网络三连→不通就逐层排查"'},{step:3, name:'网络配置', desc:'netplan(Ubuntu)→nmcli(CentOS)→静态IP·DHCP→「配好网络=服务器接入世界"'},{step:4, name:'网络管理员→DevOps', desc:'网络配置=一切服务的基础→不通网=能用→「网络不是玄学→是分层排查的科学"'}], lastModified: '2026-05-26' },
    trace_linux_ssh: { id: 'trace_linux_ssh', name: 'SSH远程管理', steps: [{step:1, name:'SSH连接', desc:'ssh user@host→密钥免密→ssh-copy-id→「进入服务器的任意门"'},{step:2, name:'安全加固', desc:'改端口→关密码→禁root→AllowUsers→「一万次暴力扫描vs一次正确配置=安全"'},{step:3, name:'SSH隧道', desc:'端口转发→安全隧道→「SSH=远程管理的瑞士军刀→不只登录"'},{step:4, name:'远程运维→所有方向', desc:'SSH=远程工作的基础→服务器再远一个ssh就到→「坐在家里管理全球服务器"'}], lastModified: '2026-05-26' },
    trace_linux_web: { id: 'trace_linux_web', name: 'Web服务器Nginx', steps: [{step:1, name:'Nginx安装', desc:'apt install nginx→systemctl start→浏览器访问→「It Works!」→「5分钟装好一台Web服务器"'},{step:2, name:'站点配置', desc:'server块→listen→root→location→HTTPS→「一个server=一个网站"'},{step:3, name:'反向代理', desc:'proxy_pass到后端→负载均衡upstream→「Nginx=Web架构的网关"'},{step:4, name:'后端开发→架构师', desc:'Nginx→反向代理→负载均衡→高并发Web架构→后端开发·架构师→「Nginx=从代码到用户的第一步"'}], lastModified: '2026-05-26' },
    trace_linux_firewall: { id: 'trace_linux_firewall', name: '防火墙配置', steps: [{step:1, name:'防火墙概念', desc:'INPUT·OUTPUT·FORWARD链→默认拒绝→只开必要→「服务器在公网=你家在闹市→没锁门就等着被偷"'},{step:2, name:'iptables/ufw', desc:'ufw简单→iptables灵活→firewalld现代→「工具不同→思路一致→最小开放"'},{step:3, name:'安全策略', desc:'只开22/80/443→数据库不外露→定期nmap→「好的防火墙=你不知道它存在"'},{step:4, name:'安全工程师', desc:'防火墙=系统安全第一道防线→DDoS攻防→端口扫描识别→「不会防火墙=不会安全运维"'}], lastModified: '2026-05-26' }
};
Object.assign(knowledgeTraceData, linuxTraceData);

// ========== 大学物理（下）溯源链条 ==========
const knowledgePhysics2TraceData = {
    trace_phys2_coulomb: {
        title: "电荷与库仑定律",
        chain: ["库仑定律F=kq₁q₂/r²→电荷间量化作用力→静电场理论→电容式触摸屏/静电除尘→电子硬件工程师"]
    },
    trace_phys2_electric_field: {
        title: "电场与电场强度",
        chain: ["电场强度E=F/q₀→电场叠加原理→电偶极子→天线辐射→射频/通信工程师"]
    },
    trace_phys2_gauss: {
        title: "高斯定理",
        chain: ["高斯定理∮E·dS=Q/ε₀→对称性电场快速计算→电缆/高压绝缘设计→电气工程师"]
    },
    trace_phys2_potential: {
        title: "电势与电势能",
        chain: ["电势V=kq/r标量叠加→电场→电势→电压→电路分析→电子/电气工程师"]
    },
    trace_phys2_capacitor: {
        title: "电容与电容器",
        chain: ["电容C=ε₀S/d→介质→超级电容储能→新能源储能系统→电池/储能工程师"]
    },
    trace_phys2_bfield: {
        title: "磁感应强度与磁通量",
        chain: ["磁感应强度B→磁通量Φₘ→电磁铁→磁悬浮列车→电磁系统工程师"]
    },
    trace_phys2_biot_savart: {
        title: "毕奥-萨伐尔定律",
        chain: ["毕奥-萨伐尔定律dB=μ₀Idl×r₀/(4πr²)→电流元产生磁场→电→磁转换→电机/变压器设计→电气工程师"]
    },
    trace_phys2_ampere: {
        title: "安培环路定理",
        chain: ["安培环路定理∮B·dl=μ₀I→螺线管匀强磁场→磁共振MRI主磁场设计→医疗设备工程师"]
    },
    trace_phys2_lorentz: {
        title: "洛伦兹力",
        chain: ["洛伦兹力F=qv×B→磁场对运动电荷施力→电动机旋转驱动→电动车电机→新能源汽车工程师"]
    },
    trace_phys2_particle_motion: {
        title: "带电粒子在磁场中的运动",
        chain: ["圆周运动R=mv/(qB)→质谱仪分离同位素→高能粒子加速器→核物理/加速器工程师"]
    },
    trace_phys2_faraday: {
        title: "法拉第电磁感应定律",
        chain: ["ε=-dΦₘ/dt→磁生电→发电机线圈旋转→风电/水电/火电→电气/能源工程师"]
    },
    trace_phys2_motional: {
        title: "动生电动势与感生电动势",
        chain: ["动生ε=Blv→导体切割磁感线→速度传感器→高铁测速/制动系统→轨道交通工程师"]
    },
    trace_phys2_self_mutual: {
        title: "自感与互感",
        chain: ["互感→变压器→升压远距离输电→降压入户→国家电网→电力系统工程师"]
    },
    trace_phys2_eddy: {
        title: "涡流与趋肤效应",
        chain: ["涡流→感应加热→电磁炉/金属热加工→高频淬火/冶金→材料/热处理工程师"]
    },
    trace_phys2_maxwell: {
        title: "麦克斯韦方程组",
        chain: ["麦克斯韦方程组→电磁波理论→无线通信/光纤传输→通信工程师、射频工程师"]
    },
    trace_phys2_em_wave_gen: {
        title: "电磁波的产生与传播",
        chain: ["电磁波c=3×10⁸m/s→天线辐射→广播/电视/手机→5G毫米波天线→天线/射频工程师"]
    },
    trace_phys2_em_energy: {
        title: "电磁波的能量与动量",
        chain: ["坡印廷矢量S=E×B/μ₀→电磁能流→太阳能→光伏电池→新能源工程师、光电工程师"]
    }
};

Object.assign(knowledgeTraceData, knowledgePhysics2TraceData);

const knowledgePhysicsTraceData = {
    trace_phys_ref_frame: {
        title: "参考系与坐标系",
        chain: ["伽利略相对性原理·一切惯性系中力学规律相同", "惯性参考系与非惯性参考系的区分", "地球自转产生科里奥利力→惯性系近似→GPS全球定位系统", "GPS导航工程师·地理信息系统"]
    },
    trace_phys_kinematic_qty: {
        title: "位置、位移、速度、加速度",
        chain: ["位置矢量r(t)→速度v=dr/dt→加速度a=dv/dt→描述运动的完整数学体系", "微积分工具→物理量变化的精确描述→时间序列的导数分析", "导航系统→手机GPS测速→游戏物理引擎位移计算", "软件工程师·物理引擎开发者"]
    },
    trace_phys_linear_motion: {
        title: "匀变速直线运动",
        chain: ["v=v₀+at·x=v₀t+½at²→运动三大公式是一个逻辑体系", "匀变速直线运动→交通工程中车辆的制动距离计算→汽车安全设计", "汽车制动距离→安全跟车距离→自动驾驶紧急制动→安全工程师"]
    },
    trace_phys_projectile: {
        title: "抛体运动",
        chain: ["斜抛运动→水平匀速+竖直匀变速的叠加·独立运动原理", "弹道学→导弹/炮弹轨道计算→发射参数设计→发射角与初速度的最优组合", "航天工程→探测器着陆轨迹设计→游戏开发→物理引擎模拟→游戏物理工程师"]
    },
    trace_phys_circular: {
        title: "圆周运动",
        chain: ["a=aₙ+aₜ·法向加速度改变方向v²/R·切向加速度改变速率dv/dt", "向心力→离心现象→离心机的分离原理→过山车轨道设计需确保向心加速度在安全范围", "高铁转弯限速→离心力制约→机械设计中的旋转部件强度→铁道/机械工程师"]
    },
    trace_phys_newton1: {
        title: "牛顿第一定律（惯性定律）",
        chain: ["力是改变运动状态的原因·不是维持运动的原因→重新定义了'力'的概念", "惯性定律→生活中的安全带/安全气囊→惯性力使乘员继续前冲→约束系统阻止运动", "汽车安全性设计→碰撞测试→乘客保护系统→安全工程师"]
    },
    trace_phys_newton2: {
        title: "牛顿第二定律（F=ma）",
        chain: ["F=ma→合外力、质量、加速度的定量关系→受力分析的核心方程", "工程力学中的受力分析→建筑结构设计→桥梁承重计算→机械零件强度校核", "土木工程师·机械工程师"]
    },
    trace_phys_newton3: {
        title: "牛顿第三定律（作用力与反作用力）",
        chain: ["作用力=-反作用力→它们作用在不同物体上·不能抵消→受力分析必须区分对象", "火箭原理→喷射燃气向后(反作用力)→火箭向前推进→航天推进系统→火箭工程师"]
    },
    trace_phys_common_forces: {
        title: "常见力（重力、弹力、摩擦力）",
        chain: ["重力mg·弹力F=-kx(胡克定律)·摩擦力f=μN→三种基本力的力学描述", "摩擦力→刹车系统原理→轮胎与地面摩擦→ABS防抱死系统→汽车工程师·机械设计"]
    },
    trace_phys_newton_apply: {
        title: "牛顿定律的综合应用",
        chain: ["隔离法受力分析→每个物体列F=ma→约束关系联立→多体问题的系统求解", "建筑结构→各构件受力分析→静力学计算→桥梁/房屋强度设计→结构工程师"]
    },
    trace_phys_momentum: {
        title: "动量定理与动量守恒",
        chain: ["冲量I=∫Fdt=ΔP→动量守恒(合外力为零时)→碰撞/爆炸中的核心守恒律", "汽车安全气囊→延长碰撞时间减小冲击力→动量定理应用→安全工程师"]
    },
    trace_phys_work_energy: {
        title: "功与动能定理",
        chain: ["W=∫F·dr→W总=ΔEk→力在空间累积改变动能→处理曲线运动比牛顿定律更简洁", "能源工程→风力发电(风的动能→电能)→水力发电(势能→动能→电能)→能源工程师"]
    },
    trace_phys_conservative: {
        title: "保守力与势能",
        chain: ["保守力(重力/弹力)做功与路径无关→可定义势能函数Ep→F=-∇Ep", "重力势能→水库蓄水→水力发电→能量转化的可测控性→水利工程师"]
    },
    trace_phys_mech_energy: {
        title: "机械能守恒定律",
        chain: ["Ek+Ep=常量·只有保守力做功时成立→处理含弹簧/重力问题的利器", "机械能守恒→能量转换与利用→水力发电→风力发电→能源工程师"]
    },
    trace_phys_collision: {
        title: "碰撞问题",
        chain: ["弹性碰(动量+动能守恒)·非弹性碰(仅动量守恒)→恢复系数e→碰撞类型判定", "汽车碰撞测试→动量守恒+动能吸收→碰撞安全设计→汽车安全工程师"]
    },
    trace_phys_rigid_motion: {
        title: "刚体的运动（平动与转动）",
        chain: ["平动(质心运动定理)+转动(转动定律)→刚体运动的两种基本模式", "工业机器人→机械臂运动分解→平动+转动协调控制→机器人工程师"]
    },
    trace_phys_moment_inertia: {
        title: "转动惯量",
        chain: ["J=∑mᵢrᵢ²→转动中的'惯性质量'→决定旋转体对外力的响应", "飞轮设计→能量存储(Jω²/2)→发动机平稳运转→机械工程师"]
    },
    trace_phys_torque_law: {
        title: "力矩与转动定律",
        chain: ["M=Jβ↔F=ma→转动动力学的核心方程→力矩是转动的'力'", "电机设计→电磁力矩驱动转子→J决定启动特性→电机工程师"]
    },
    trace_phys_angular_momentum: {
        title: "角动量守恒",
        chain: ["合外力矩为零→L=Jω守恒→花样滑冰→天体轨道→陀螺仪的基本原理", "陀螺仪→保持方向→惯性导航→船舶/飞机/导弹导航→航天导航工程师"]
    },
    trace_phys_plane_motion: {
        title: "刚体的平面运动",
        chain: ["平面运动=质心平动+绕质心转动→分别列方程+纯滚动约束v_c=ωR联立", "车辆动力学→车轮滚动+车身平动→车辆运动模拟→汽车工程师"]
    },
    trace_phys_shm: {
        title: "简谐振动（弹簧振子、单摆）",
        chain: ["F=-kx→x=Acos(ωt+φ)→简谐振动是周期运动的基本模型", "简谐振动→交流电路分析→LC振荡→电子电路设计→电子工程师"]
    },
    trace_phys_damped_forced: {
        title: "阻尼振动与受迫振动",
        chain: ["阻尼(振幅衰减)·受迫(驱动频率振动)·共振(振幅剧增)→振动系统的工程分析", "建筑抗风抗震→避免风力/地震频率接近建筑固有频率→结构工程师"]
    },
    trace_phys_wave_basics: {
        title: "机械波的产生与传播",
        chain: ["振动状态的传播v=λf→能量传递而非介质迁移→波是信息传递的最基本方式", "地震波→P波(纵波先到预警)·S波(横波)→地震预警系统→防灾工程师"]
    },
    trace_phys_interference: {
        title: "波的干涉与衍射",
        chain: ["同频同向·相位差恒定→振幅叠加(加强/减弱)→干涉条纹→光栅分光", "声学工程→降噪耳机(反相消噪)→音乐厅声学设计→声学工程师"]
    },
    trace_phys_standing_wave: {
        title: "驻波",
        chain: ["两列反向传播波的叠加→波节/波腹→L=nλ/2·频率f_n=nf₁", "乐器设计→弦驻波定音高→管乐器空气柱驻波→乐器制造商·声学工程师"]
    },
    trace_phys_temp_balance: {
        title: "温度与热平衡",
        chain: ["热力学第零定律·温度传递性→A=B∧B=C⇒A=C→温度计原理", "精密测温→工业温度控制→半导体制造需要的恒温环境→半导体工艺工程师"]
    },
    trace_phys_first_law: {
        title: "热力学第一定律",
        chain: ["ΔU=Q+W·能量守恒在热过程中的表达→内能/热量/功同属能量", "火力发电→燃料化学能→内能→机械功→电能→能源转换链条→电力工程师"]
    },
    trace_phys_ideal_gas: {
        title: "理想气体的内能",
        chain: ["U=ⁿ⁄₂nRT·内能只取决于温度→与体积/压强无关→分子动力学理论的宏观结论", "气动系统→压缩空气储能→气动工具→气动工程师"]
    },
    trace_phys_second_law: {
        title: "热力学第二定律与熵",
        chain: ["熵增原理ΔS≥0→自然过程不可逆·能量品质下降→'时间之箭'的物理基础", "信息论→信息熵(Shannon熵)→数据压缩理论→通信系统设计→通信工程师"]
    },
    trace_phys_carnot: {
        title: "卡诺循环与热机效率",
        chain: ["η_C=1-T₂/T₁→热机效率的理论上限→高低温热源温差决定做功潜力", "卡诺循环→汽车发动机设计→火力发电→内燃机→热能与动力工程"]
    }
};

Object.assign(knowledgeTraceData, knowledgePhysicsTraceData);

// ========== 超详细思维导图数据 ==========
            const mindmapData = {
                csintro: { title: "计算机导论",
                    content: `<details open><summary>1. 计算机发展史</summary><ul><li>电子管→晶体管→集成电路→大规模集成电路</li><li>冯·诺依曼体系结构</li></ul></details>
                    <details><summary>2. 数据表示与编码</summary><ul><li>二进制/八进制/十六进制转换</li><li>原码、反码、补码</li><li>ASCII码、Unicode、UTF-8</li></ul></details>
                    <details><summary>3. 计算机硬件系统</summary><ul><li>CPU、存储器（RAM/ROM）、I/O设备</li><li>总线结构</li></ul></details>
                    <details><summary>4. 计算机软件系统</summary><ul><li>系统软件与应用软件</li><li>操作系统功能简介</li></ul></details>` },
                clang: { title: "程序设计基础（C语言）",
                    content: `<details open><summary>1. 数据类型与表达式</summary><ul><li>整型(int/short/long)、浮点(float/double)、字符(char)</li><li>常量(const)与变量定义</li><li>运算符优先级与结合性</li><li>类型转换（隐式与强制）</li></ul></details>
                    <details><summary>2. 顺序、选择与循环结构</summary><ul><li>if/else、嵌套if、switch-case</li><li>while、do-while、for循环</li><li>break与continue区别</li></ul></details>
                    <details><summary>3. 数组与字符串</summary><ul><li>一维数组定义、初始化、引用</li><li>二维数组（矩阵存储）</li><li>字符串：字符数组与字符串常量</li><li>常用字符串处理函数：strlen/strcpy/strcmp/strcat</li></ul></details>
                    <details><summary>4. 函数</summary><ul><li>函数定义、声明、调用</li><li>形式参数与实际参数，值传递</li><li>递归函数（阶乘、斐波那契）</li><li>局部变量与全局变量、静态变量</li></ul></details>
                    <details><summary>5. 指针</summary><ul><li>指针变量定义与初始化</li><li>指针运算：加减、比较</li><li>指针与一维/二维数组</li><li>指针数组与数组指针</li><li>动态内存分配：malloc/calloc/realloc/free</li></ul></details>
                    <details><summary>6. 结构体与文件</summary><ul><li>结构体定义、成员访问</li><li>结构体数组与指针</li><li>文件打开(fopen)、读写(fread/fwrite/fprintf/fscanf)、关闭(fclose)</li><li>文件定位(rewind/fseek)</li></ul></details>` },
                math1: { title: "高等数学A（一）",
                    content: `<details open><summary>1. 函数与极限</summary><ul><li>函数概念、基本初等函数</li><li>极限定义、无穷小与无穷大</li><li>极限运算法则、两个重要极限</li><li>等价无穷小替换</li></ul></details>
                    <details><summary>2. 导数与微分</summary><ul><li>导数定义、几何意义</li><li>求导法则、高阶导数</li><li>隐函数与参数方程求导</li><li>微分及其近似计算</li></ul></details>
                    <details><summary>3. 微分中值定理与导数应用</summary><ul><li>罗尔定理、拉格朗日中值定理、柯西中值定理</li><li>洛必达法则</li><li>泰勒公式</li><li>单调性与极值、凹凸性与拐点</li></ul></details>
                    <details><summary>4. 不定积分</summary><ul><li>原函数与不定积分概念</li><li>换元积分法、分部积分法</li></ul></details>
                    <details><summary>5. 定积分</summary><ul><li>定义、牛顿-莱布尼茨公式</li><li>定积分的计算</li><li>反常积分</li></ul></details>
                    <details><summary>6. 定积分的应用</summary><ul><li>微元法、面积、体积</li></ul></details>` },
                eng1: { title: "大学英语I",
                    content: `<details open><summary>1. 听力理解</summary><ul><li>短对话、长对话、短文听力技巧</li></ul></details>
                    <details><summary>2. 阅读理解</summary><ul><li>快速阅读、深度阅读</li><li>猜词策略</li></ul></details>
                    <details><summary>3. 写作基础</summary><ul><li>段落结构、主题句</li><li>应用文格式</li></ul></details>
                    <details><summary>4. 词汇与语法</summary><ul><li>常用词汇3000+</li><li>基本语法复习（时态、从句）</li></ul></details>` },
                moral: { title: "思想道德与法治",
                    content: `<details open><summary>1. 人生观与价值观</summary><ul><li>人的本质、人生价值</li></ul></details>
                    <details><summary>2. 道德修养</summary><ul><li>中华传统美德、职业道德</li></ul></details>
                    <details><summary>3. 法律基础</summary><ul><li>宪法、民法典基本概念</li><li>刑法常识</li></ul></details>` },
                military: { title: "军事理论",
                    content: `<details open><summary>1. 国防概述</summary><ul><li>国防含义、类型</li></ul></details>
                    <details><summary>2. 军事思想</summary><ul><li>中国古代军事思想</li></ul></details>
                    <details><summary>3. 现代战争</summary><ul><li>信息化战争特点</li></ul></details>` },
                sport1: { title: "体育（一）", content: `<details open><summary>1. 体能训练</summary><ul><li>耐力、力量、柔韧性训练</li></ul></details><details><summary>2. 运动技能</summary><ul><li>基础田径（跑、跳、投）</li></ul></details>` },
                math2: { title: "高等数学A（二）",
                    content: `<details open><summary>1. 向量代数与空间解析几何</summary><ul><li>向量运算、平面与直线方程</li></ul></details>
                    <details><summary>2. 多元函数微分学</summary><ul><li>偏导数、全微分、梯度</li><li>极值与条件极值</li></ul></details>
                    <details><summary>3. 重积分</summary><ul><li>二重积分、三重积分</li></ul></details>
                    <details><summary>4. 曲线积分与曲面积分</summary><ul><li>格林公式、高斯公式</li></ul></details>
                    <details><summary>5. 无穷级数</summary><ul><li>常数项级数审敛、幂级数、傅里叶级数</li></ul></details>` },
                linalg: { title: "线性代数",
                    content: `<details open><summary>1. 行列式</summary><ul><li>定义、性质、展开定理</li></ul></details>
                    <details><summary>2. 矩阵</summary><ul><li>运算、逆矩阵、分块矩阵</li></ul></details>
                    <details><summary>3. 线性方程组</summary><ul><li>解的存在性、消元法</li></ul></details>
                    <details><summary>4. 向量组的线性相关性</summary><ul><li>线性组合、极大无关组、秩</li></ul></details>
                    <details><summary>5. 特征值与二次型</summary><ul><li>特征值、相似对角化、二次型、正定</li></ul></details>` },
                discrete: { title: "离散数学",
                    content: `<details open><summary>1. 命题逻辑</summary><ul><li>命题·真值唯一·5种联结词¬∧∨→↔·真值表是核心工具</li><li>命题公式等价·De Morgan律·范式DNF/CNF·主范式唯一性</li><li>推理规则·假言推理MP·拒取式MT·三段论·归结原理</li></ul></details>
                    <details><summary>2. 谓词逻辑</summary><ul><li>谓词刻画性质/关系·∀全称∃存在·量词辖域·自由/约束变元</li><li>解释I=论域+赋值·永久真/假/可满足·模型理论</li><li>量词否定律¬∀xP↔∃x¬P·分配律·前束范式·Skolem标准化</li></ul></details>
                    <details><summary>3. 集合与关系</summary><ul><li>交∩/并∪/差-/补~·幂集P(A)·笛卡尔积A×B·文氏图</li><li>关系矩阵/图·复合R∘S·逆R⁻¹·传递闭包Warshall·自反/对称/传递</li><li>等价关系↔划分·等价类·商集·偏序POSET·哈斯图·函数单/满/双射</li></ul></details>
                    <details><summary>4. 图论</summary><ul><li>G=(V,E)·度数·握手定理Σdeg=2|E|·完全图/正则图/二分图</li><li>欧拉回路(全偶度)·哈密顿回路(每点一过NP完全)·连通·割点割边</li><li>树n-1边·MST·Kruskal/Prim·二分图匹配·匈牙利·Hall定理</li></ul></details>
                    <details><summary>5. 代数系统</summary><ul><li>二元运算·封闭·结合·交换·分配·单位元·逆元·零元</li><li>半群→独异点→群→Abel群·循环群·拉格朗日定理·子群陪集</li><li>环→整环→域·有限域GF(pⁿ)·格→布尔代数·De Morgan</li></ul></details>` },
                digitlogic: { title: "数字逻辑设计",
                    content: `<details open><summary>1. 逻辑代数基础</summary><ul><li>基本逻辑门、卡诺图化简</li></ul></details>
                    <details><summary>2. 组合逻辑电路</summary><ul><li>编码器、译码器、加法器</li></ul></details>
                    <details><summary>3. 时序逻辑电路</summary><ul><li>触发器、寄存器、计数器</li></ul></details>
                    <details><summary>4. 数字系统设计</summary><ul><li>状态机、VHDL/Verilog入门</li></ul></details>` },
                oop: { title: "面向对象程序设计",
                    content: `<details open><summary>1. 类与对象</summary><ul><li>封装、构造方法、this</li></ul></details>
                    <details><summary>2. 继承与多态</summary><ul><li>方法重写、抽象类、接口</li></ul></details>
                    <details><summary>3. 异常处理</summary><ul><li>try-catch-finally</li></ul></details>
                    <details><summary>4. 集合框架</summary><ul><li>List、Set、Map</li></ul></details>` },
                eng2: { title: "大学英语II",
                    content: `<details open><summary>1. 听力进阶</summary><ul><li>学术讲座听力、新闻英语</li><li>听写训练</li></ul></details>
                    <details><summary>2. 阅读与翻译</summary><ul><li>长难句精讲</li><li>英译中、中译英</li></ul></details>
                    <details><summary>3. 写作提高</summary><ul><li>议论文模板</li><li>图表作文模板、书信模板</li></ul></details>
                    <details><summary>4. 口语与表达</summary><ul><li>日常对话、课堂发言</li><li>面试英语、常见话题表达</li></ul></details>` },
                history: { title: "中国近现代史纲要",
                    content: `<details open><summary>1. 旧民主主义革命</summary><ul><li>鸦片战争、太平天国</li></ul></details>
                    <details><summary>2. 新民主主义革命</summary><ul><li>五四运动、长征</li></ul></details>
                    <details><summary>3. 社会主义建设</summary><ul><li>改革开放</li></ul></details>` },
                sport2: { title: "体育（二）", content: `<details open><summary>1. 专项技能</summary><ul><li>篮球/足球/羽毛球等规则与技巧</li></ul></details><details><summary>2. 体质测试</summary><ul><li>800/1000米、引体向上</li></ul></details>` },
                datastruct: { title: "数据结构",
                    content: `<details open><summary>1. 绪论</summary><ul><li>逻辑/存储结构、复杂度分析</li></ul></details>
                    <details><summary>2. 线性表</summary><ul><li>顺序表、单链表、循环链表</li></ul></details>
                    <details><summary>3. 栈与队列</summary><ul><li>实现与应用</li></ul></details>
                    <details><summary>4. 树与二叉树</summary><ul><li>遍历、线索树、哈夫曼树</li></ul></details>
                    <details><summary>5. 图</summary><ul><li>遍历、最小生成树、最短路径、拓扑排序</li></ul></details>
                    <details><summary>6. 查找与排序</summary><ul><li>二分查找、哈希；冒泡、快排、堆排</li></ul></details>` },
                comporg: { title: "计算机组成原理",
                    content: `<details open><summary>1. 系统概述</summary><ul><li>冯·诺依曼、性能指标</li></ul></details>
                    <details><summary>2. 数据表示</summary><ul><li>定点/浮点、IEEE754</li></ul></details>
                    <details><summary>3. 存储系统</summary><ul><li>Cache、虚拟内存</li></ul></details>
                    <details><summary>4. 指令系统</summary><ul><li>寻址方式、CISC/RISC</li></ul></details>
                    <details><summary>5. CPU</summary><ul><li>数据通路、流水线</li></ul></details>
                    <details><summary>6. 总线与I/O</summary><ul><li>中断、DMA</li></ul></details>` },
                prob: { title: "概率论与数理统计",
                    content: `<details open><summary>1. 随机事件与概率</summary><ul><li>条件概率、全概率、贝叶斯</li></ul></details>
                    <details><summary>2. 随机变量</summary><ul><li>分布函数、常见分布（二项、正态）</li></ul></details>
                    <details><summary>3. 数字特征</summary><ul><li>期望、方差、协方差</li></ul></details>
                    <details><summary>4. 数理统计</summary><ul><li>参数估计、假设检验</li></ul></details>` },
                phys1: { title: "大学物理（上）",
                    content: `<details open><summary>1. 质点运动学</summary><ul><li>参考系与坐标系</li><li>位置、位移、速度、加速度</li><li>匀变速直线运动、抛体运动</li><li>圆周运动（切向与法向加速度）</li></ul></details>
                    <details><summary>2. 牛顿运动定律</summary><ul><li>牛顿三大定律</li><li>常见力（重力、弹力、摩擦力）</li><li>牛顿定律的综合应用</li></ul></details>
                    <details><summary>3. 动量与能量守恒</summary><ul><li>动量定理与动量守恒</li><li>功与动能定理</li><li>保守力与势能、机械能守恒</li><li>碰撞问题（弹性与非弹性）</li></ul></details>
                    <details><summary>4. 刚体力学</summary><ul><li>刚体的平动与转动</li><li>转动惯量、力矩与转动定律</li><li>角动量守恒、平面运动</li></ul></details>
                    <details><summary>5. 振动与波动</summary><ul><li>简谐振动（弹簧振子、单摆）</li><li>阻尼振动与受迫振动</li><li>机械波、干涉与衍射、驻波</li></ul></details>
                    <details><summary>6. 热力学基础</summary><ul><li>温度与热平衡、热力学第零定律</li><li>热力学第一定律、理想气体内能</li><li>热力学第二定律与熵</li><li>卡诺循环与热机效率</li></ul></details>` },
                marx: { title: "马克思主义基本原理",
                    content: `<details open><summary>1. 唯物论与辩证法</summary><ul><li>物质与意识、对立统一规律</li></ul></details>
                    <details><summary>2. 认识论</summary><ul><li>实践是基础</li></ul></details>
                    <details><summary>3. 政治经济学</summary><ul><li>商品与货币、剩余价值</li></ul></details>` },
                sport3: { title: "体育（三）", content: `<details open><summary>1. 体育选修</summary><ul><li>根据所选项目掌握专项技能</li></ul></details>` },
                os: { title: "操作系统",
                    content: `<details open><summary>1. 操作系统概述</summary><ul><li>概念与功能、系统调用与内核</li><li>中断与异常、分类与发展</li></ul></details>
                    <details><summary>2. 进程管理</summary><ul><li>进程概念与状态转换、PCB</li><li>线程与多线程模型、IPC</li><li>进程同步与互斥、信号量P/V操作</li><li>经典同步问题(生产者消费者·读者写者·哲学家)</li></ul></details>
                    <details><summary>3. 处理机调度与死锁</summary><ul><li>调度概念与指标、FCFS/SJF/RR/MLFQ</li><li>死锁四条件、银行家算法</li><li>死锁检测与解除</li></ul></details>
                    <details><summary>4. 内存管理</summary><ul><li>分页/分段/段页式存储管理</li><li>虚拟内存、页面置换(OPT/FIFO/LRU/CLOCK)</li><li>抖动与工作集</li></ul></details>
                    <details><summary>5. 文件管理</summary><ul><li>文件与文件系统、目录结构</li><li>文件分配(连续/链接/索引)、空闲空间管理</li><li>磁盘调度(FCFS/SSTF/SCAN/C-SCAN)</li></ul></details>
                    <details><summary>6. I/O管理</summary><ul><li>I/O控制方式(查询/中断/DMA/通道)</li><li>缓冲技术、SPOOLing系统</li></ul></details>` },
                network: { title: "计算机网络",
                    content: `<details open><summary>1. 体系结构</summary><ul><li>OSI七层、TCP/IP四层</li></ul></details>
                    <details><summary>2. 物理层</summary><ul><li>奈氏准则、香农定理</li></ul></details>
                    <details><summary>3. 数据链路层</summary><ul><li>CSMA/CD、以太网、ARP</li></ul></details>
                    <details><summary>4. 网络层</summary><ul><li>IP、子网划分、RIP/OSPF/BGP</li></ul></details>
                    <details><summary>5. 传输层</summary><ul><li>TCP/UDP、三次握手、流量/拥塞控制</li></ul></details>
                    <details><summary>6. 应用层</summary><ul><li>DNS、HTTP/HTTPS、FTP</li></ul></details>` },
                database: { title: "数据库原理与应用",
                    content: `<details open><summary>1. 数据库系统概述</summary><ul><li>基本概念、数据模型、三级模式两级映射、DBA职责</li></ul></details>
                    <details><summary>2. 关系数据库基础</summary><ul><li>关系模型、完整性约束、关系代数、关系演算</li></ul></details>
                    <details><summary>3. SQL语言</summary><ul><li>DDL/DML/DQL、连接查询、子查询、视图与索引</li></ul></details>
                    <details><summary>4. 数据库设计</summary><ul><li>需求分析、E-R图、规范化、反规范化与物理设计</li></ul></details>
                    <details><summary>5. 事务与并发控制</summary><ul><li>ACID、封锁机制、隔离级别、死锁与活锁</li></ul></details>
                    <details><summary>6. 数据库恢复与安全</summary><ul><li>故障恢复、权限管理、数据库审计、SQL注入防护</li></ul></details>` },
                algorithm: { title: "算法设计与分析",
                    content: `<details open><summary>1. 算法分析基础</summary><ul><li>时间/空间复杂度·基本运算次数随n增长·O(1)/O(log n)/O(n)/O(n log n)/O(n²)</li><li>渐近记号·O上界/Ω下界/Θ紧确界·主定理三Case·迭代展开法/递归树法</li><li>最好/最坏/平均情况分析·快排最坏O(n²)平均O(n log n)</li></ul></details>
                    <details><summary>2. 分治法</summary><ul><li>分治三步·分解→求解→合并·递归式T(n)=aT(n/b)+f(n)</li><li>归并排序Θ(n log n)·稳定·O(n)空间·快速排序·Partition划分·随机化O(n log n)</li><li>二分搜索O(log n)及变体·Karatsuba大整数乘法O(n^1.585)</li></ul></details>
                    <details><summary>3. 动态规划</summary><ul><li>最优子结构+重叠子问题·自底向上填表·记忆化搜索</li><li>矩阵链乘·dp[i][j]区间DP·LCS·最长公共子序列·二维填表</li><li>0/1背包·滚动数组优化·编辑距离·增删改·最优二叉搜索树</li></ul></details>
                    <details><summary>4. 贪心算法</summary><ul><li>贪心选择性质+最优子结构·活动选择按结束时间·交换论证证明</li><li>哈夫曼编码·最小堆构建最优前缀码·Prim/Kruskal最小生成树</li><li>Dijkstra最短路径·优先队列优化·不能处理负权边</li></ul></details>
                    <details><summary>5. 回溯法与分支限界法</summary><ul><li>回溯DFS解空间树·约束函数/限界函数剪枝·N皇后·图的着色</li><li>0/1背包回溯·上界剪枝·TSP·状态压缩DP+分支限界下界</li><li>分支限界·优先队列找最优解·与回溯区别</li></ul></details>
                    <details><summary>6. NP完全性理论</summary><ul><li>P类多项式可判定·NP类多项式可验证·P=NP千禧年难题</li><li>多项式归约A≤p B·SAT→3SAT→顶点覆盖·Cook-Levin定理</li><li>NPC证明步骤·近似算法·顶点覆盖2-近似·TSP 1.5-近似</li></ul></details>` },
                phys2: { title: "大学物理（下）",
                    content: `<details open><summary>1. 电磁学</summary><ul><li>静电场、磁场、电磁感应</li></ul></details>
                    <details><summary>2. 光学</summary><ul><li>干涉、衍射、偏振</li></ul></details>` },
                mao: { title: "毛泽东思想和中国特色社会主义理论体系概论",
                    content: `<details open><summary>1. 毛泽东思想</summary><ul><li>新民主主义革命理论</li></ul></details>
                    <details><summary>2. 中国特色社会主义理论</summary><ul><li>邓小平理论、三个代表、科学发展观</li></ul></details>` },
                sport4: { title: "体育（四）", content: `<details open><summary>1. 高级专项</summary><ul><li>比赛规则、战术配合</li></ul></details>` },
                compiler: { title: "编译原理",
                    content: `<details open><summary>1. 编译系统概述</summary><ul><li>编译工作流程：词法→语法→语义→中间代码→优化→目标代码</li><li>编译vs解释：离线翻译 vs 边读边执行，JIT取两者之长</li><li>前端(语言相关)/中端(IR优化)/后端(目标相关)三段式架构</li><li>T型图与自举：用语言L写L的编译器</li></ul></details>
                    <details><summary>2. 词法分析</summary><ul><li>正则表达式→NFA(Thompson构造法)→DFA(子集构造法)→最小化</li><li>LEX/Flex工具：.l文件→自动生成词法分析器C代码</li></ul></details>
                    <details><summary>3. 语法分析</summary><ul><li>CFG(上下文无关文法)：四元组定义、推导与语法树</li><li>自顶向下：LL(1)文法、FIRST/FOLLOW集、递归下降分析</li><li>自底向上：LR(0)→SLR(1)→LR(1)→LALR(1)、YACC/Bison</li></ul></details>
                    <details><summary>4. 语义分析与中间代码生成</summary><ul><li>语法制导翻译(SDT)：综合属性与继承属性</li><li>三地址码：四元式/三元式/间接三元式</li><li>符号表组织与类型检查</li></ul></details>
                    <details><summary>5. 代码优化与目标代码生成</summary><ul><li>基本块划分与流图构建、数据流分析</li><li>局部优化：公共子表达式删除、常量传播、死代码消除</li><li>循环优化：代码外提、强度削弱、归纳变量</li><li>寄存器分配：图着色算法、Spilling溢出处理</li><li>目标代码生成：指令选择、指令调度、Peephole优化</li></ul></details>` },
                softeng: { title: "软件工程",
                    content: `<details open><summary>1. 软件工程概述</summary><ul><li>软件危机、生命周期模型、敏捷开发</li></ul></details>
                    <details><summary>2. 需求分析</summary><ul><li>需求获取、DFD、用例图、SRS</li></ul></details>
                    <details><summary>3. 系统设计</summary><ul><li>架构设计、模块化、设计模式、数据库设计</li></ul></details>
                    <details><summary>4. 软件测试</summary><ul><li>测试级别、黑盒/白盒测试、自动化测试</li></ul></details>
                    <details><summary>5. 项目管理</summary><ul><li>估算、WBS、风险管理、Git工作流</li></ul></details>` },
                linux: { title: "Linux操作系统与应用",
                    content: `<details open><summary>1. 基础命令</summary><ul><li>文件操作、权限管理</li></ul></details>
                    <details><summary>2. Shell编程</summary><ul><li>变量、循环、函数</li></ul></details>
                    <details><summary>3. 系统管理</summary><ul><li>用户管理、进程管理</li></ul></details>` },
                webdev: { title: "Web应用开发",
                    content: `<details open><summary>1. HTML/CSS</summary><ul><li>标签、选择器、布局</li></ul></details>
                    <details><summary>2. JavaScript</summary><ul><li>DOM操作、事件、Ajax</li></ul></details>
                    <details><summary>3. 前端框架</summary><ul><li>Vue/React基础</li></ul></details>
                    <details><summary>4. 后端入门</summary><ul><li>Node.js或Spring Boot</li></ul></details>` },
                proeng: { title: "专业英语",
                    content: `<details open><summary>1. 计算机英文术语</summary><ul><li>硬件、软件、网络术语</li></ul></details>
                    <details><summary>2. 科技文献阅读</summary><ul><li>论文摘要、技术文档</li></ul></details>
                    <details><summary>3. 写作与表达</summary><ul><li>英文邮件、报告</li></ul></details>` },
                aiintro: { title: "人工智能导论",
                    content: `<details open><summary>1. 搜索与推理</summary><ul><li>BFS/DFS、A*算法</li></ul></details>
                    <details><summary>2. 机器学习</summary><ul><li>线性回归、分类</li></ul></details>
                    <details><summary>3. 神经网络</summary><ul><li>感知机、反向传播</li></ul></details>` },
                bigdata: { title: "大数据应用技术",
                    content: `<details open><summary>1. Hadoop生态</summary><ul><li>HDFS、MapReduce</li></ul></details>
                    <details><summary>2. Spark</summary><ul><li>RDD、DataFrame</li></ul></details>
                    <details><summary>3. 数据可视化</summary><ul><li>ECharts、D3</li></ul></details>` },
                embedded: { title: "嵌入式系统开发与应用",
                    content: `<details open><summary>1. 单片机基础</summary><ul><li>8051、STM32</li></ul></details>
                    <details><summary>2. 接口技术</summary><ul><li>GPIO、串口、I2C</li></ul></details>
                    <details><summary>3. RTOS</summary><ul><li>FreeRTOS任务调度</li></ul></details>` },
                nettech: { title: "计算机网络技术",
                    content: `<details open><summary>1. 交换技术</summary><ul><li>VLAN、Trunk、生成树</li></ul></details>
                    <details><summary>2. 路由技术</summary><ul><li>静态路由、RIP、OSPF</li></ul></details>
                    <details><summary>3. 网络管理</summary><ul><li>SNMP、ACL</li></ul></details>` },
                netsec: { title: "网络安全技术",
                    content: `<details open><summary>1. 密码学</summary><ul><li>对称/非对称加密、哈希</li></ul></details>
                    <details><summary>2. 认证协议</summary><ul><li>数字签名、PKI</li></ul></details>
                    <details><summary>3. 防火墙与IDS</summary><ul><li>包过滤、入侵检测</li></ul></details>` },
                netinteg: { title: "网络系统集成与管理",
                    content: `<details open><summary>1. 综合布线</summary><ul><li>系统设计、线缆标准</li></ul></details>
                    <details><summary>2. 服务器管理</summary><ul><li>Windows/Linux服务器配置</li></ul></details>` },
                webmgt: { title: "网站设计与管理",
                    content: `<details open><summary>1. CMS系统</summary><ul><li>WordPress使用</li></ul></details>
                    <details><summary>2. 域名与主机</summary><ul><li>DNS配置、虚拟主机</li></ul></details>
                    <details><summary>3. SEO基础</summary><ul><li>关键词、外链</li></ul></details>` },
                cloud: { title: "云计算技术及应用",
                    content: `<details open><summary>1. 云计算模型</summary><ul><li>IaaS/PaaS/SaaS</li></ul></details>
                    <details><summary>2. 虚拟化</summary><ul><li>Docker、Kubernetes</li></ul></details>
                    <details><summary>3. 云平台</summary><ul><li>AWS/阿里云实践</li></ul></details>` },
                javaprog: { title: "JAVA程序设计",
                    content: `<details open><summary>1. Java核心</summary><ul><li>基础语法、面向对象</li></ul></details>
                    <details><summary>2. Spring框架</summary><ul><li>IOC、AOP、Spring Boot</li></ul></details>
                    <details><summary>3. 企业开发</summary><ul><li>MyBatis、微服务概念</li></ul></details>` },
                mobiledev: { title: "移动应用程序开发",
                    content: `<details open><summary>1. Android基础</summary><ul><li>四大组件、布局</li></ul></details>
                    <details><summary>2. 跨平台框架</summary><ul><li>React Native/Flutter</li></ul></details>` },
                largedb: { title: "大型数据库应用",
                    content: `<details open><summary>1. Oracle/MySQL高级</summary><ul><li>PL/SQL、存储过程</li></ul></details>
                    <details><summary>2. SQL优化</summary><ul><li>索引、执行计划</li></ul></details>
                    <details><summary>3. 数据仓库</summary><ul><li>ETL、OLAP</li></ul></details>` },
                newtech: { title: "新技术专题",
                    content: `<details open><summary>1. 区块链</summary><ul><li>共识机制、智能合约</li></ul></details>
                    <details><summary>2. 量子计算</summary><ul><li>量子比特、算法概念</li></ul></details>
                    <details><summary>3. 边缘计算</summary><ul><li>架构、应用场景</li></ul></details>` },
                capstone: { title: "毕业设计（论文）",
                    content: `<details open><summary>1. 选题与开题</summary><ul><li>文献综述、技术路线</li></ul></details>
                    <details><summary>2. 系统设计与实现</summary><ul><li>编码、测试</li></ul></details>
                    <details><summary>3. 论文撰写</summary><ul><li>格式、答辩准备</li></ul></details>` },
                careerplan: { title: "职业规划与就业指导",
                    content: `<details open><summary>1. 自我认知</summary><ul><li>兴趣、价值观、能力评估</li></ul></details>
                    <details><summary>2. 职业探索</summary><ul><li>IT行业岗位分析</li></ul></details>
                    <details><summary>3. 求职技能</summary><ul><li>简历、面试、薪资谈判</li></ul></details>` }
            };

// ========== 离散数学 知识详情数据（供 knowledge.html 加载） ==========
var knowledgeDataDiscrete = {

// ===== 第一章：命题逻辑 =====
discrete_propositional: { title: '命题逻辑', icon: '📝', course: '离散数学', courseId: 'discrete',
    desc: '命题逻辑研究命题之间的逻辑关系，是数理逻辑的基础，也是计算机科学的"与或非"思维的数学来源。从亚里士多德的三段论到布尔代数，命题逻辑为一切推理提供了严格框架。',
    summaryCard: '命题=能判断真假的陈述句（非陈述句、悖论不是命题）。5种联结词：¬否定（非）、∧合取（且）、∨析取（或）、→蕴含（如果…则）、↔等价（当且仅当）。真值表=列出所有可能真值组合，逐列计算复合命题的真假。两个公式等价⇔真值表完全相同。',
    whyLearn: '一句话本质：命题逻辑是计算机」是/否"决策的数学源头——CPU的与或非门、if-else条件判断、数据库WHERE条件，底层全是命题逻辑。\n场景例子：搜索引擎的"AND/OR/NOT"高级搜索就是∧∨¬的直接应用；if(password_valid && user_exists){ login(); }——程序控制流=蕴含式。数字电路设计=命题逻辑的硬件实现——学习卡诺图化简就是找最简逻辑表达式。',
    keyPoints: [
        { id: 'disc_prop_connectives', title: '命题与联结词', desc: '命题=唯一真值的陈述句。原子命题不可再分，复合命题由联结词组合。¬否定（单目）：真变假、假变真。∧合取：同真才真。∨析取：同假才假（可兼或）。→蕴含：只有前件真后件假时为假（p→q≡¬p∨q）。↔等价：同真同假时为真。运算优先级：¬ > ∧ > ∨ > → > ↔。' },
        { id: 'disc_prop_truthtable', title: '真值表与命题公式的等价', desc: '真值表=穷举所有命题变元的真假组合（n个变元有2^n行），计算复合命题的真值。等价公式：真值表最后一列完全相同。重要等价律：De Morgan律¬(p∧q)≡¬p∨¬q和¬(p∨q)≡¬p∧¬q、蕴含等值式p→q≡¬p∨q、双重否定律¬¬p≡p。' },
        { id: 'disc_prop_nf', title: '命题公式的范式', desc: '析取范式DNF=合取项的析取（如(p∧q)∨(¬p∧r)）。合取范式CNF=析取项的合取（如(p∨q)∧(¬p∨r)）。主析取范式=每个合取项包含所有命题变元（对应真值表为真的行）。主合取范式=每个析取项包含所有命题变元（对应真值表为假的行）。范式是自动推理和数字电路设计的基础。' },
        { id: 'disc_prop_inference', title: '命题逻辑的推理规则', desc: '假言推理MP：从p→q和p推出q。拒取式MT：从p→q和¬q推出¬p。假言三段论HS：从p→q和q→r推出p→r。析取三段论DS：从p∨q和¬p推出q。构造性二难CD：(p→q)∧(r→s),p∨r⇒q∨s。归结原理：从p∨Q和¬p∨R推出Q∨R——自动定理证明的核心。' }
    ],
    formula: { latex: 'p \\rightarrow q \\equiv \\neg p \\lor q \\\\ \\neg(p \\land q) \\equiv \\neg p \\lor \\neg q \\\\ \\neg(p \\lor q) \\equiv \\neg p \\land \\neg q' },
    formulaExplanation: '蕴含等价式p→q≡¬p∨q是命题逻辑最重要的等价变换——把"如果则"翻译成"非前件或后件"，一切推理规则都可由此导出。De Morgan律把合取变为析取（或反过来），是逻辑化简的核心工具。',
    interviewQuestions: [
        { q: '蕴含式p→q什么时候为假？为什么日常语言和数学语言中对"蕴含"的理解有差异？', answer: 'p→q只在p真q假时为假（共4种组合中唯一为假）。日常中"如果下雨地就会湿"下小雨地没湿→这句话假。数学中p假时p→q永远真（空真）——因为无法证伪。例如"如果1+1=3，那么地球是方的"在逻辑上为真（前件假）。这种"空真」是日常直觉与逻辑的差异所在。', examYears: [2020, 2022, 2024] },
        { q: '什么是主析取范式和主合取范式？它们在数字电路设计中的作用是什么？', answer: '主析取范式=真值表中所有真行的合取再析取→直接对应"输出为1的条件"。主合取范式=所有假行的析取再合取→对应"输出为0的条件"。在数字电路中，主析取范式→与或式→可以用AND门+OR门实现。主合取范式→或与式。卡诺图化简就是为了找到比主范式更简的等价表达式——减少门电路数量降低成本。', examYears: [2021, 2023] },
        { q: '归结原理为什么说是自动定理证明的核心？请举例说明归结过程。', answer: '归结原理=如果已知p∨Q和¬p∨R，可推出Q∨R（p和¬p"对消"）。要证明"前提⇒结论"：把前提和结论的否定都写成合取范式→反复归结→如果能归出空子句□（即p和¬p同时出现）→说明前提∧¬结论不可满足→即前提⇒结论成立。例如证明{p→q,q→r}⇒p→r：①¬p∨q ②¬q∨r ③p（¬结论中的p）④¬r（¬结论中的¬r）→②③归结得¬q→①¬q归结得¬p→③¬p归结得□→证毕。', examYears: [2022, 2024] }
    ],
    relations: ['discrete_predicate', 'discrete_relations', 'discrete_algebra'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '用真值表判断(p→q)∧(q→r)→(p→r)是否为永真式。', solution: '作p,q,r的8行真值表→计算p→q,q→r,p→r→计算前件(p→q)∧(q→r)→计算蕴含→最后一列全为真→永真式。这是假言三段论HS，可放心使用。', hint: '永真式=重言式=无论变元取什么值结果都是真', examYear: '2021离散数学期末' },
        { question: '将公式(p→q)↔(¬q→¬p)化为主合取范式。', solution: '(p→q)↔(¬q→¬p)=(¬p∨q)↔(q∨¬p)=(¬p∨q)↔(¬p∨q)。左右相同→原等价式永远为真→永真式的主合取范式为空（无假行）。也可以用真值表验证：所有行结果都为真。', hint: '逆否命题¬q→¬p与原命题p→q等价——这是反证法的逻辑基础', examYear: '2022离散数学期末' },
        { question: '证明从前提{p→q, ¬q∨r, ¬r}可推出结论¬p。', solution: '①p→q=¬p∨q ②¬q∨r ③¬r ④由②③析取三段论得¬q ⑤由①④析取三段论得¬p。证毕。或者用归结法：①¬p∨q ②¬q∨r ③¬r ④p（¬结论）→②③归结¬q→①¬q归结¬p→④¬p归结□→不可满足→结论成立。', hint: '用"前提⇒结论"等价于"前提∧¬结论不可满足"', examYear: '2023离散数学期末' }
    ],
    selfTestQuestions: [
        { question: 'p∧q和p∨q的真值表各有多少个真行？', answer: 'p∧q:1个(p=q=T时)；p∨q:3个(只有p=q=F时为假)', solutionLink: 'n个变元共2^n行，合取只在全真行真，析取在全假行假' },
        { question: '¬(p∧q)的等价公式是什么？', answer: '¬p∨¬q', solutionLink: 'De Morgan律——否定合取得析取，否定析取得合取' },
        { question: '永真式、永假式、可满足式有什么区别？', answer: '永真式(重言式)=所有赋值为真；永假式(矛盾式)=所有赋值为假；可满足式=至少有一种赋值为真', solutionLink: 'p∨¬p永真、p∧¬p永假、p∨q可满足但非永真' },
        { question: '假言推理(Modus Ponens)和拒取式(Modus Tollens)的区别？', answer: 'MP: p→q,p⇒q（肯定前件得后件）。MT: p→q,¬q⇒¬p（否定后件得否定前件）。不能混用——肯定后件或否定前件都是错误推理。', solutionLink: 'MP正确，MT正确；p→q,q⇒p是肯定后件谬误，p→q,¬p⇒¬q是否定前件谬误' }
    ],
    knowledgeChain: [
        { step: 1, name: '命题逻辑', desc: '命题与联结词→真值表→等价变换→推理规则→逻辑演算的形式化系统' },
        { step: 2, name: '数字逻辑电路', desc: '命题逻辑→布尔代数→与或非门→组合逻辑电路→计算机运算器的硬件实现' },
        { step: 3, name: '程序验证', desc: '命题逻辑→Hoare逻辑→程序正确性证明→静态分析工具→安全关键系统的数学保障' },
        { step: 4, name: '芯片/编译器工程师', desc: '所有数字电路设计、EDA工具、程序分析工具背后的数学根基' }
    ],
    guidedThinking: [
        { question: '各种推理规则让人头晕——如何记住并灵活运用？', steps: [
            { title: '核心思路：所有规则都可以从蕴含等价式推出', content: '记住p→q≡¬p∨q后：p→q,p⇒q→把p→q写成¬p∨q→p真则¬p假→只剩q真→q成立(MP)。p→q,¬q⇒¬p→¬p∨q,¬q→¬q真则q假→只剩¬p→¬p成立(MT)。所有规则归根结底是析取三段论的应用。' },
            { title: '记忆口诀', content: '"肯定前件得后件(MP)，否定后件得否前(MT)。肯定后件、否定前件——都是错的！"用比喻：如果下雨(p)则地湿(q)。地湿了(q真)不能推断一定下雨（可能是洒水车）→肯定后件谬误。没下雨(¬p)也不能推断地没湿（洒水车来过）→否定前件谬误。' }
        ] }
    ]
},

// ===== 第二章：谓词逻辑 =====
discrete_predicate: { title: '谓词逻辑', icon: '🔍', course: '离散数学', courseId: 'discrete',
    desc: '谓词逻辑是命题逻辑的扩展，引入了"谓词"描述个体的性质和关系，以及"量词"描述命题的适用范围。从"苏格拉底会死"到"一切人都会死"，谓词逻辑让数学推理超越了简单的真值判断。',
    summaryCard: '谓词=表示个体性质或关系的函数P(x)、R(x,y)。∀全称量词="一切x"、∃存在量词="存在x"。量词辖域=量词后面的括号范围。自由变元（未被量词约束）vs 约束变元（被量词约束）。解释I=论域D+对谓词、常元、函数的赋值。公式在解释I下为真=模型。永久真(逻辑有效)、永久假(矛盾)、可满足。',
    whyLearn: '一句话本质：谓词逻辑把"所有人都会死，苏格拉底是人，所以苏格拉底会死"这种推理形式化为符号演算——它让计算机能做逻辑推理。\n场景例子：数据库SQL的SELECT * FROM Students WHERE age>18——WHERE条件是谓词P(x)="x的年龄>18"；∀和∃=SQL的ALL和EXISTS子查询。程序验证：前置条件{∀i:0≤i<n→a[i]≥0}后置条件{sum≥0}——谓词逻辑让形式化验证成为可能。',
    keyPoints: [
        { id: 'disc_pred_basics', title: '谓词与量词', desc: '个体词=研究对象（常元a,b,c/变元x,y,z）。谓词=个体性质或关系的描述：一元谓词P(x)表示"x具有性质P"，二元谓词R(x,y)表示"x和y满足关系R"。∀xP(x)：对论域中每个x,P(x)为真——全称量化。∃xP(x)：论域中存在x使P(x)为真——存在量化。全称量词对∧不分配但∀x(P(x)∧Q(x))≡∀xP(x)∧∀xQ(x)。' },
        { id: 'disc_pred_interpret', title: '谓词公式的解释与真假', desc: '解释I=论域D+每个谓词在D上的具体含义+每个常元对应D中哪个个体。封闭公式（无自由变元）在I下可判真假。∀xP(x)在I下为真⇔对D中每个个体代换x后P都为真。∃xP(x)在I下为真⇔存在D中个体使P为真。可满足=存在解释和赋值使公式为真。逻辑有效=在任何解释下都为真（如∀xP(x)→P(a)）。' },
        { id: 'disc_pred_equiv', title: '谓词逻辑的等价与蕴含', desc: '量词否定律：¬∀xP(x)≡∃x¬P(x)（"不是所有人都聪明"≡"存在人不聪明"）；¬∃xP(x)≡∀x¬P(x)（"不存在人永远不死"≡"所有人都会死"）。量词分配律：∀x(P(x)∧Q(x))≡∀xP(x)∧∀xQ(x)；∃x(P(x)∨Q(x))≡∃xP(x)∨∃xQ(x)。注意：∀对∨不分配，∃对∧不分配！改名规则：约束变元可改名但不能与自由变元重名。' },
        { id: 'disc_pred_pnf', title: '前束范式', desc: '前束范式=所有量词都在公式最前端，后面是无量词的合取范式。化法：①消去→和↔→②将¬内移（量词否定律）→③约束变元改名（避免同名冲突）→④量词前移。前束范式是谓词逻辑机械化推理的第一步——有了前束范式，才能做Skolem标准化，进而做归结。' }
    ],
    formula: { latex: '\\neg\\forall x P(x) \\equiv \\exists x \\neg P(x) \\\\ \\neg\\exists x P(x) \\equiv \\forall x \\neg P(x) \\\\ \\exists x(P(x) \\lor Q(x)) \\equiv \\exists xP(x) \\lor \\exists xQ(x)' },
    formulaExplanation: '量词否定律是谓词逻辑最重要的等价式——把"并非所有..."翻译成"存在...不..."，把"没有..."翻译成"所有...都不..."。这是日常推理转化为符号逻辑的第一步。',
    interviewQuestions: [
        { q: '全称量词和存在量词如何互相定义？论域为空时有什么特殊情况？', answer: '∀xP(x)≡¬∃x¬P(x)（"所有x满足P"≡"不存在x不满足P"）。∃xP(x)≡¬∀x¬P(x)。论域D为空时：∀xP(x)空真（没有反例）、∃xP(x)恒假（找不到满足的元素）。这会导致∀xP(x)→∃xP(x)在空论域下为假——日常推理中我们通常假设论域非空。', examYears: [2021, 2023] },
        { q: '∀x∃y P(x,y) 和 ∃y∀x P(x,y) 有什么区别？为什么交换量词顺序会改变含义？', answer: '∀x∃y P(x,y)="每个人都有一个母亲"——母亲可以不同。∃y∀x P(x,y)="存在一个人是所有人的母亲"——同一个人。前者不蕴含后者。直观上："对每个x都有对应的y"vs"有一个统一y对所有x都成立"。数据库中：∀x∃y=每个学生都有一门及格课程；∃x∀y=存在一门课所有学生都及格——含义完全不同。', examYears: [2020, 2022, 2024] },
        { q: '为什么∃xP(x)∧∃xQ(x)不等价于∃x(P(x)∧Q(x))？', answer: '∃xP(x)∧∃xQ(x)="存在x满足P且存在x满足Q"——两个x不一定是同一个（一个是x₁满足P，一个是x₂满足Q）。∃x(P(x)∧Q(x))="存在同一个x同时满足P和Q"。例如"存在学数学的学生"且"存在学物理的学生"≠"存在既学数学又学物理的学生"。', examYears: [2022] }
    ],
    relations: ['discrete_propositional', 'discrete_relations', 'discrete_algebra'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '将"所有学生都选了至少一门课程"符号化为谓词公式。', solution: 'S(x):x是学生；C(y):y是课程；T(x,y):x选了y。∀x(S(x)→∃y(C(y)∧T(x,y)))。注意：限定词"所有...的..."用∀+蕴含，"存在...的..."用∃+合取。', hint: '∀通常配→（限定范围），∃通常配∧（同时成立）', examYear: '2021离散数学期末' },
        { question: '求¬(∀xP(x)→∃yQ(y))的前束范式。', solution: '①去→：¬(¬∀xP(x)∨∃yQ(y))=∀xP(x)∧¬∃yQ(y) ②量词否定：∀xP(x)∧∀y¬Q(y) ③两项都有∀但x和y不同→直接前移量词：∀x∀y(P(x)∧¬Q(y))。', hint: '量词前移时如果变元名不同可直接移，同名需要改名', examYear: '2022离散数学期末' },
        { question: '判断∀x(P(x)→Q(x))→(∀xP(x)→∀xQ(x))是否为逻辑有效式。', solution: '假设I下∀x(P(x)→Q(x))真且∀xP(x)真→对任意d,P(d)→Q(d)真且P(d)真→Q(d)真→∀xQ(x)真→蕴含式真。反之如果前件假→蕴含式也真（空真）。所以该式在所有解释下为真→逻辑有效。', hint: '逻辑有效的判定：假设前件真→推后件真→OK。或者前件假时整个蕴含为真', examYear: '2023离散数学期末' }
    ],
    selfTestQuestions: [
        { question: '¬∃x(P(x)∧Q(x))的等价公式为？', answer: '∀x(¬P(x)∨¬Q(x)) 等价于 ∀x(P(x)→¬Q(x))', solutionLink: '量词否定+De Morgan: ¬∃x(P∧Q)≡∀x¬(P∧Q)≡∀x(¬P∨¬Q)' },
        { question: '∀xP(x)→∃xP(x)在什么条件下成立？', answer: '论域非空时恒成立', solutionLink: '论域为空时∀空真∃恒假→F真假→整个蕴含假' },
        { question: '为什么∀x(P(x)∨Q(x))不等价于∀xP(x)∨∀xQ(x)？', answer: '∀(P∨Q)="每个人或者聪明或者努力"(可以有人聪明不努力，有人努力不聪明)。∀P∨∀Q="要么所有人都聪明，要么所有人都努力"——强得多。', solutionLink: '前者允许"分工"，后者要求全体一致——∨在不同位置改变了含义' }
    ],
    knowledgeChain: [
        { step: 1, name: '谓词逻辑', desc: '谓词+量词→一阶逻辑的语法和语义→形式化推理的完备语言' },
        { step: 2, name: '一阶逻辑推理系统', desc: '前束范式→Herbrand域→归结原理→自动定理证明器(Prover9,Vampire)' },
        { step: 3, name: '程序分析与验证', desc: '谓词逻辑→Hoare逻辑→程序规约→模型检测→安全关键系统的形式化验证' },
        { step: 4, name: '形式化方法工程师', desc: '航空/航天/自动驾驶等领域用谓词逻辑做形式化验证，确保软件零Bug' }
    ]
},

// ===== 第三章：集合与关系 =====
discrete_relations: { title: '集合与关系', icon: '🔗', course: '离散数学', courseId: 'discrete',
    desc: '集合是现代数学的通用语言，关系是描述事物之间联系的数学工具。从集合运算到等价关系、偏序关系、再到函数的精确定义——这一章搭建了离散结构的骨架。',
    summaryCard: '集合=研究对象的整体。∈属于、⊆子集、P(A)幂集(所有子集的集合)。运算：A∩B交(公共)、A∪B并(全部)、A-B差(在A不在B)、~A补(全集-A)。笛卡尔积A×B={(a,b)|a∈A,b∈B}——所有有序对的集合。二元关系R⊆A×B是A×B的子集。复合R∘S、逆关系R⁻¹。五种性质：自反∀x(xRx)、对称∀xy(xRy→yRx)、传递∀xyz(xRy∧yRz→xRz)、反自反∀x¬(xRx)、反对称∀xy(xRy∧yRx→x=y)。',
    whyLearn: '一句话本质：关系是数据库、社交网络、等价类测试的数学根基——你手机里的每个"好友关系"、数据库的每张关联表，底层都是离散数学中的关系。\n场景例子：等价关系→软件测试中的等价类划分法→高效测试用例设计。偏序关系→任务调度的拓扑排序→make/ant编译依赖。关系型数据库的JOIN操作=关系的复合运算。函数作为特殊关系(单值)：数据库的SELECT DISTINCT=确保每个key对应唯一value。',
    keyPoints: [
        { id: 'disc_set_ops', title: '集合的基本概念与运算', desc: '集合三大特性：确定性、互异性、无序性。特殊集合：∅空集={}、N自然数、Z整数、Q有理数、R实数。幂集P(A)={B|B⊆A}，|P(A)|=2^|A|。运算律：交换律A∩B=B∩A、结合律(A∪B)∪C=A∪(B∪C)、分配律A∩(B∪C)=(A∩B)∪(A∩C)。包含排斥原理|A∪B|=|A|+|B|-|A∩B|（推至n个集合）。对称差A⊕B=(A-B)∪(B-A)。' },
        { id: 'disc_rel_ops', title: '二元关系的表示与运算', desc: '关系矩阵M_R：若(a_i,b_j)∈R则M_R[i][j]=1否则0。关系图：有向图表示，A到B的关系=从A顶指向B顶的有向边。复合R∘S={(a,c)|∃b使(a,b)∈R∧(b,c)∈S}（先R后S）。关系矩阵：M_{R∘S}=M_R·M_S（布尔矩阵乘法）。逆关系R⁻¹={(b,a)|(a,b)∈R}就是反转所有有序对。关系的幂R^(n+1)=R^n∘R。' },
        { id: 'disc_rel_props', title: '关系的性质', desc: '自反性：∀a∈A,(a,a)∈R——关系矩阵主对角线全为1。反自反性：∀a∈A,(a,a)∉R——主对角线全为0。对称性：(a,b)∈R⇒(b,a)∈R——矩阵是对称的、图为无向的。反对称性：(a,b)∈R∧(b,a)∈R⇒a=b——矩阵中M[i][j]=1且M[j][i]=1⇒i=j。传递性：(a,b)∈R∧(b,c)∈R⇒(a,c)∈R——传递闭包t(R)=R∪R²∪R³∪...。' },
        { id: 'disc_equiv_rel', title: '等价关系与划分', desc: '等价关系=同时满足自反+对称+传递的关系（记作~）。等价类[a]_R={x|a~x}——与a等价的所有元素。商集A/R={[a]_R|a∈A}——所有等价类的集合。等价关系⇔划分：每个等价关系对应A的一个划分；每个划分对应一个等价关系（同块内元素等价）。典型等价关系：模n同余a≡b(mod n)、集合的等势(基数相同)、图形的全等。' },
        { id: 'disc_poset', title: '偏序关系与哈斯图', desc: '偏序关系=自反+反对称+传递(记作≼)。偏序集(POSET)=(A,≼)。可比：a≼b或b≼a。全序/线序：任意两元素可比。哈斯图=去掉自反环和传递边后的简化关系图。极大元/极小元、最大元/最小元、上界/下界、上确界/下确界。格=每对元素都有上确界和下确界的偏序集——布尔代数的结构基础。' },
        { id: 'disc_functions', title: '函数的定义与分类', desc: '函数f:A→B=满足单值性的特殊关系：∀a∈A,∃!b∈B使(a,b)∈f。单射(injective)=不同a对应不同b：a₁≠a₂⇒f(a₁)≠f(a₂)。满射(surjective)=B中每个元素都有原像：∀b∈B,∃a∈A使f(a)=b。双射(bijective)=既是单射又是满射→存在反函数f⁻¹:B→A。复合函数(g∘f)(x)=g(f(x))。反函数存在⇔函数是双射。' }
    ],
    formula: { latex: '|A \\cup B| = |A| + |B| - |A \\cap B| \\\\ |P(A)| = 2^{|A|} \\\\ R \\subseteq A \\times A \\text{ 是等价关系} \\iff R \\text{ 自反、对称、传递}' },
    formulaExplanation: '包含排斥原理=集合计数核心公式——n个集合时：|∪A_i|=∑|A_i|-∑|A_i∩A_j|+∑|A_i∩A_j∩A_k|-...+(-1)^(n-1)|∩A_i|。幂集元素个数=2^n反映了子集个数。等价关系三条件的判断是各种标准化测试的常考点。',
    interviewQuestions: [
        { q: '等价关系和划分为什么是「一回事"？这对软件测试有什么启发？', answer: '等价关系中每个等价类就是划分的一个块，不同块不相交且全部块的并=全集→一一对应。软件测试中，等价类划分测试法：把所有可能的输入数据划分为若干等价类→每类只选一个代表值测试→大幅减少测试用例数量。例如年龄输入0-150，等价类：负数(无效)、0-150(有效)、>150(无效)→3个测试用例替代无穷多个。这是离散数学→软件工程最直接的转化！', examYears: [2020, 2022, 2024] },
        { q: '如何判断一个关系是等价关系？关系R={(1,1),(1,2),(2,1),(2,2),(3,3)}在集合{1,2,3}上吗？', answer: '三步检验：①自反→每个元素都和自己相关：(1,1)(2,2)(3,3)都有✓。②对称→(1,2)∈R⇒(2,1)∈R✓。③传递→(1,2)(2,1)∈R⇒(1,1)∈R✓。是等价关系。等价类：[1]=[2]={1,2},[3]={3}。划分={{1,2},{3}}。', examYears: [2021, 2023] },
        { q: '单射、满射、双射的区别是什么？数据库索引和这三种映射有什么关系？', answer: '单射=不同key→不同value（无碰撞）。满射=每个value都有key对应（无遗漏）。双射=两者兼有（一一对应，可逆）。数据库主键索引=双射（每个key唯一对应一条记录，每条记录有唯一key）。外键索引=普通函数（可以单射也可以多对一）。哈希索引的理想情况=单射（无冲突），实际可能有冲突需要链地址法处理。', examYears: [2021, 2023] }
    ],
    relations: ['discrete_propositional', 'discrete_predicate', 'discrete_graph', 'discrete_algebra'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '设A={1,2,3}，R={(1,1),(1,2),(2,3)}。求R的自反闭包、对称闭包和传递闭包。', solution: '自反闭包r(R)=R∪{(2,2),(3,3)}。对称闭包s(R)=R∪{(2,1),(3,2)}。传递闭包t(R)=R∪R²∪R³。R²=R∘R={(1,1),(1,2),(1,3)}。R³=R²∘R={(1,1),(1,2),(1,3)}。t(R)={(1,1),(1,2),(1,3),(2,3)}。Warshall算法：三重循环O(n³)直接算。', hint: '闭包=添加最少元素使满足某性质。自反加对角线，对称加反向边，传递加路径压缩', examYear: '2021离散数学期末' },
        { question: '证明模m同余关系a≡b(mod m)是整数集Z上的等价关系，并写出等价类。', solution: 'a≡b(mod m)⇔m|(a-b)。①自反：a-a=0,m|0✓。②对称：m|(a-b)⇒m|(b-a)✓。③传递：m|(a-b)∧m|(b-c)⇒m|(a-b+b-c)⇒m|(a-c)✓。等价类[0]=mZ,[1]={km+1|k∈Z},...,[m-1]。共m个等价类，商集Z/m={[0],[1],...,[m-1]}——就是模m剩余类环Z_m。', hint: '整除关系m|n的定义是存在k使n=km——证明中反复用这个', examYear: '2022离散数学期末' },
        { question: '画出偏序集({1,2,3,4,6,8,12,24},|)的哈斯图，找出极大元、极小元、最大元、最小元。', solution: '偏序关系是整除。哈斯图自底向上：1→2,3→4,6→8,12→24（6也整除12,12整除24,8不整除12,6不整除8）。极大元=不被其他元素整除的：24。极小元=不整除其他元素的：1。最大元=整除所有元素的：无（24不整除8）。最小元=被所有元素整除的：1。上确界=lcm，下确界=gcd。', hint: '整除偏序的哈斯图：a→b表示a|b。最小元=1，最大元不一定存在', examYear: '2023离散数学期末' }
    ],
    selfTestQuestions: [
        { question: '幂集P(A)有多少个元素？（|A|=n）', answer: '2^n个', solutionLink: '每个元素"选或不选」→2^n种选择→2^n个子集' },
        { question: 'R={∅}是等价关系吗？在什么集合上？', answer: 'R={∅}在集合{∅}上就是{(x,x)|x∈{∅}}吗？不对。R是空关系（没有有序对），需要检查自反性→在非空集合上不自反→不是等价关系。在空集上是空关系，空真自反→是等价关系。', solutionLink: '关键：关系是有序对的集合，空关系={}不含任何有序对' },
        { question: '函数f:R→R,f(x)=x²是单射/满射/双射吗？', answer: '单射？f(1)=f(-1)=1→否。满射？-1无原像→否（值域是[0,∞)≠R）。双射？否。改变定义域和陪域：f:[0,∞)→[0,∞),f(x)=x²→双射✓', solutionLink: '函数是否为单射/满射取决于定义域和陪域的定义' }
    ],
    knowledgeChain: [
        { step: 1, name: '集合与关系', desc: '集合运算→二元关系→等价/偏序→函数→离散结构的形式语言' },
        { step: 2, name: '关系型数据库', desc: '关系代数→SQL→表JOIN=关系复合→规范化理论=函数依赖' },
        { step: 3, name: '软件测试与调度', desc: '等价类划分→测试用例设计。偏序关系→拓扑排序→任务调度系统' },
        { step: 4, name: '测试/后端/算法工程师', desc: '等价关系→测试用例精简；偏序→编译依赖；函数→接口设计——集合论思维贯穿整个软件工程' }
    ]
},

// ===== 第四章：图论 =====
discrete_graph: { title: '图论', icon: '🕸️', course: '离散数学', courseId: 'discrete',
    desc: '图论研究由顶点和边组成的图的性质。从哥尼斯堡七桥问题到社交网络分析，从电路布线到推荐系统——图是无处不在的数学模型。',
    summaryCard: '图G=(V,E)。无向图：e={u,v}；有向图：e=(u,v)。度数deg(v)=关联边的条数（有向图=入度+出度）。握手定理Σdeg(v)=2|E|——所有度数和=边数2倍。完全图K_n=每对顶点都有边（共n(n-1)/2条）。图的表示：邻接矩阵A[i][j]=1如果i到j有边（空间O(n²)）、邻接表=每个顶点一个链表（空间O(n+m)适合稀疏图）。图同构=顶点重新标号后边关系不变。',
    whyLearn: '一句话本质：图是所有"关系网络"的数学抽象——社交网络的好友图、地图导航的路网图、电路板布线的连接图，你的生活被图包围。\n场景例子：微信朋友圈=无向图→共同好友=两个顶点的公共邻居数。导航App=Dijkstra在路网图找最短路径。PageRank=把整个互联网当有向图→网页=顶点、超链接=有向边→用图的随机游走模型算网页重要性。编译器寄存器分配=图着色问题——每个变量一个颜色(寄存器)，相连的(同时存活的)变量不能同色。',
    keyPoints: [
        { id: 'disc_graph_basics', title: '图的基本概念', desc: '简单图=无环无重边；多重图=允许多重边；完全图K_n=每对不同顶点恰有1条边(共n(n-1)/2)。正则图=所有顶点度数相同的图。握手定理Σdeg(v)=2m：推论——度数为奇数的顶点个数必为偶数。度数序列：可图化条件(Erdős–Gallai定理)。子图、生成子图(包含所有顶点)、导出子图(取部分顶点+它们之间所有边)。' },
        { id: 'disc_graph_paths', title: '通路与回路', desc: '通路=顶点和边交替的序列v₀e₁v₁...eₖvₖ，长度=边数。简单通路=边不重复；初级通路=顶点不重复(除起点终点)。回路=起点=终点的通路。欧拉通路=包含每条边恰一次（⇔恰0或2个奇度顶点）。欧拉回路=每条边恰一次且起点=终点（⇔所有顶点度数为偶数）。哈密顿通路=包含每个顶点恰一次。哈密顿回路=每个顶点一次+回到起点（NP完全问题——无多项式算法）。' },
        { id: 'disc_graph_connect', title: '图的连通性', desc: '连通图=任意两点间存在通路。连通分支=图的极大连通子图。点割集/边割集=删除后图不再连通的最小顶点/边集合。点连通度κ(G)=使图不连通最少删点数。边连通度λ(G)=最少删边数。Menger定理：κ(G)=最大点不交通路数，λ(G)=最大边不交通路数（网络流联系）。有向图连通：强连通⇔任意两点互相可达；弱连通⇔把有向当无向后连通。' },
        { id: 'disc_graph_trees', title: '树与生成树', desc: '树=无回路的连通图。等价定义：①无回路+连通②有n-1条边+连通③无回路+有n-1条边④任意两点恰有一条通路。生成树=包含所有顶点的树（每个连通图至少一棵生成树）。最小生成树MST=边权和最小的生成树。Kruskal算法：边按权排序，不构成回路就加入（并查集判回路）→O(m log m)。Prim算法：从一个点开始每次选最小权边扩展→O(n²)或O(m log n)堆优化。' },
        { id: 'disc_graph_bipartite', title: '二分图与匹配', desc: '二分图=顶点可分成两个不相交集合X,Y，每条边跨越两个集合。判断⇔无奇长度回路。匹配=边子集，任意两条边无公共顶点（每个顶点至多匹配一条边）。最大匹配=边数最多的匹配。完美匹配=每个顶点都匹配。匈牙利算法=求二分图最大匹配O(nm)。Hall婚姻定理：二分图有饱和X的匹配⇔∀S⊆X,|N(S)|≥|S|（任意子集S的邻集N(S)大小≥|S|）。' }
    ],
    formula: { latex: '\\sum_{v \\in V} \\deg(v) = 2|E| \\\\ n-1 \\text{ 条边 + 连通} = \\text{树} \\\\ |E| \\le 3|V| - 6 \\text{ (简单平面图)}' },
    formulaExplanation: '握手定理=每条边贡献2次度数。树有n-1条边=无冗余连接的最小连通结构（砍任一边变不连通，加任一边产生回路）。平面图的欧拉公式V-E+F=2——地图上国家数+顶点数=边数+2。',
    interviewQuestions: [
        { q: '握手定理为什么叫"握手定理"？为什么说奇度顶点个数必为偶数？', answer: '每个人是一个顶点，握过手的人之间有边。度数=一个人握手的总次数。每次握手涉及两个人→总握手次数(Σdeg)是2的倍数（每握手一次贡献2）。奇度顶点：所有度数之和为偶数，所以奇度顶点贡献的奇数之和必须偶数→奇度顶点数必为偶数。不可能一群人中，有奇数个人握了奇数次手！', examYears: [2020, 2021, 2023] },
        { q: '欧拉回路和哈密顿回路的本质区别是什么？为什么一个简单一个困难？', answer: '欧拉回路=走遍所有边一次→欧拉1736年完美解决（全偶度判定O(n+m)）。哈密顿回路=走遍所有顶点一次→NP完全问题（至今无多项式算法）。本质区别：边是局部结构，只需要检查每个顶点的局部度数条件；顶点是全局结构，哈密顿回路的选择会连锁影响后面所有选择——这是典型的"局部vs全局"复杂度鸿沟。如果P≠NP，哈密顿回路永远不会有高效算法。', examYears: [2020, 2022, 2024] },
        { q: 'Kruskal和Prim算法的区别？什么场景下选哪个？', answer: 'Kruskal=贪心选边（全局排序+并查集判环）→适合稀疏图(m≈n)。Prim=贪心选点（从起点不断扩展最近的顶点）→适合稠密图(m≈n²)用朴素O(n²)，稀疏图用堆优化O(m log n)。边数m≈n时两者都OK；m远大于n时Prim的O(n²)更好（少了排序的开销）；边事先排好序或被动态加入删去→Kruskal更灵活（增量式）。', examYears: [2021, 2023] }
    ],
    relations: ['discrete_relations', 'discrete_algebra'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '判断度数序列(3,3,3,2,2)是否可图化？若是，画出一个对应的简单图。', solution: 'Σdeg=3+3+3+2+2=13为奇数→不满足握手定理→不可图化。任何图的度数和必为偶数！5个顶点13度是不可能的。', hint: '度数和为奇数→直接判不可图化（握手定理的必要条件）', examYear: '2021离散数学期末' },
        { question: '用Kruskal算法求下图最小生成树的边权和：5个顶点，边权分别为AB:2,AC:3,AD:6,BC:4,BD:5,BE:1,CD:7,CE:3,DE:2。', solution: '排序：BE(1),AB(2),DE(2),AC(3),CE(3),BC(4),BD(5),AD(6),CD(7)。逐个加入：BE✓(B-E连通),AB✓(A-B连通),DE✓(D-E连通),AC✓(A-C连通),CE→C-E已连通×跳过。边数=4=n-1→结束。MST边权和=1+2+2+3=8。', hint: '并查集判回路——两个端点在同一个集合中说明加入会形成回路', examYear: '2022离散数学期末' },
        { question: '判断图是否含有欧拉回路：6个顶点度数为(2,2,2,2,2,2)，问是/否？', solution: '所有顶点度数都是偶数✓→有欧拉回路。实际上这可能是两个不相交的三角形(C₃∪C₃)→但如果图不连通也没有欧拉回路！需要补充条件：图必须连通+所有顶点偶数度→才有欧拉回路。本题"6个顶点的图"没有说明连通性→不能确定。', hint: '欧拉回路=连通+全偶度。欧拉通路=连通+恰0或2个奇度顶点。两个条件缺一不可！', examYear: '2023离散数学期末' }
    ],
    selfTestQuestions: [
        { question: '完全图K_n有多少条边？', answer: 'n(n-1)/2条', solutionLink: '每对不同顶点恰有一条边→组合数C(n,2)=n(n-1)/2' },
        { question: '一棵有n个顶点的树有多少条边？', answer: 'n-1条', solutionLink: '树=连通+无回路→最小连通结构→砍任一边变不连通' },
        { question: '二分图的判定条件是什么？', answer: '没有奇长度回路', solutionLink: '用BFS染色：相邻顶点不同色，染色冲突→不是二分图' },
        { question: '平面图的欧拉公式是什么？', answer: 'V-E+F=2（V顶点E边F面数）', solutionLink: '包含外部的无限面——球面投影中最直观的拓扑不变量' }
    ],
    knowledgeChain: [
        { step: 1, name: '图论基础', desc: '图的定义→握手定理→连通性→欧拉/哈密顿→树→二分图→平面图' },
        { step: 2, name: '数据结构中的图算法', desc: '邻接表/邻接矩阵→BFS/DFS→Dijkstra→Prim/Kruskal→拓扑排序' },
        { step: 3, name: '网络与社交分析', desc: 'PageRank→最短路径路由→社交网络社区发现→推荐系统协同过滤' },
        { step: 4, name: '算法/网络/数据工程师', desc: '图算法是互联网公司核心技术——导航、推荐、社交、风控全在图之上' }
    ]
},

// ===== 第五章：代数系统 =====
discrete_algebra: { title: '代数系统', icon: '⚙️', course: '离散数学', courseId: 'discrete',
    desc: '代数系统研究集合上的运算及其抽象结构——从最简单的半群到最丰富的域，从群论到布尔代数。这一章是抽象代数在计算机科学中的应用桥梁。',
    summaryCard: '二元运算·：A×A→A。封闭性：∀a,b∈A,a·b∈A。结合律：(a·b)·c=a·(b·c)。交换律：a·b=b·a。分配律：a·(b+c)=a·b+a·c。单位元e：e·a=a·e=a。逆元a⁻¹：a·a⁻¹=a⁻¹·a=e。零元θ：θ·a=a·θ=θ。代数系统递进：半群（封闭+结合）→独异点(+单位元)→群(+每元有逆元)→Abel群(+交换)→环(+两个运算)→域(+非零元都有乘法逆元)→格→布尔代数。',
    whyLearn: '一句话本质：代数系统是编程语言类型系统、密码学、编译器的数学根基——你写的每个"+"操作符都活在某个代数结构里。\n场景例子：字符串=独异点（拼接运算结合、空串=单位元）。密码学RSA=基于整数模n的乘法群Z_n^*→欧拉定理是核心。区块链椭圆曲线加密=椭圆曲线上的点构成Abel群。关系型数据库=关系代数（并∪、差-、笛卡尔积×、选择σ、投影π）→SQL=关系代数的工程实现。布尔代数→数字电路→CPU。',
    keyPoints: [
        { id: 'disc_alg_ops', title: '二元运算及其性质', desc: '二元运算f:A×A→A是A上封闭的映射。交换律∀a,b:a·b=b·a（矩阵乘法不交换！）。结合律(a·b)·c=a·(b·c)（保证括号可省略）。分配律a·(b+c)=a·b+a·c（有两个运算时需要）。幂等律a·a=a。消去律a·b=a·c且a≠θ⇒b=c。单位元e满足∀a∈A:e·a=a·e=a。零元θ满足∀a∈A:θ·a=a·θ=θ。逆元：a⁻¹使a·a⁻¹=a⁻¹·a=e（若存在且唯一）。' },
        { id: 'disc_alg_semigroup', title: '半群与独异点', desc: '半群(S,·)=封闭+结合律。子半群=子集对运算封闭。独异点(M,·,e)=半群+单位元e。举例：(N,+)是半群无单位元不是独异点；(N∪{0},+,0)是独异点。自由半群/独异点：字母表Σ上的所有字符串Σ*关于拼接——这是计算机科学中最重要的独异点（空串ε单位元）。半群同态=保持运算结构的映射。' },
        { id: 'disc_alg_group', title: '群的定义与性质', desc: '群(G,·,⁻¹,e)=独异点+每个元素都有逆元。Abel群/交换群=满足交换律的群。群的性质：①单位元唯一②逆元唯一③(a⁻¹)⁻¹=a④(ab)⁻¹=b⁻¹a⁻¹。子群H⊆G：H非空+对运算和逆封闭。陪集：aH={ah|h∈H}——拉格朗日定理|H|整除|G|——子群的阶必须是群的阶的因子（推论：6阶群可以有3阶子群，不能有4阶子群）。循环群：所有元素由一个生成元产生G={a^n|n∈Z}。' },
        { id: 'disc_alg_ring_field', title: '环与域的基本概念', desc: '环(R,+,·)=加法Abel群+乘法结合半群+分配律。整环=无零因子的交换环(a·b=0⇒a=0或b=0)。域(F,+,·)=加法Abel群+非零元乘法Abel群+分配律（加法和乘法都完美）。有限域GF(p^n)：p为素数→模运算域。GF(2^n)是密码学和编码理论中的核心——AES加密基于GF(2^8)。' },
        { id: 'disc_alg_boolean', title: '格与布尔代数', desc: '格(L,≼)=每对元素都有上确界a∨b和下确界a∧b的偏序集。有界格=有全上界1(最大元)和全下界0(最小元)。分配格=∨对∧分配且∧对∨分配。有补格=每个元素有补元a\'使a∨a\'=1且a∧a\'=0。布尔代数=分配+有界+有补格。布尔代数(B,∨,∧,\',0,1)满足：交换、结合、分配、同一(a∨0=a,a∧1=a)、互补(a∨a\'=1,a∧a\'=0)、De Morgan律(a∨b)\'=a\'∧b\'。二值布尔代数B={0,1}→数字电路→计算机！' }
    ],
    formula: { latex: '|H| \\text{ 整除 } |G| \\text{ (拉格朗日定理)} \\\\ (a \\lor b)\' = a\' \\land b\' \\text{ (De Morgan)} \\\\ a \\lor (b \\land c) = (a \\lor b) \\land (a \\lor c) \\text{ (布尔代数分配律)}' },
    formulaExplanation: '拉格朗日定理是群论第一定理——子群的大小必须整除群的大小，这是判定子群存在性的强力工具。布尔代数的De Morgan律与命题逻辑一致——布尔代数就是命题逻辑的代数化。',
    interviewQuestions: [
        { q: '群、环、域三者之间是什么关系？请用生活中的例子帮助理解。', answer: '递进关系：群⊂环⊂域。群=一个运算（加法）就有逆元——整数Z关于+是群（有0和负数）。环=两个运算,加法是群,乘法是半群——整数Z关于+和×是环（乘法没有逆元：2的逆元1/2不在Z中）。域=两个运算都完美——实数R、有理数Q、模p素数Z_p都是域。生活类比：群像只能存钱不能取钱（只有加法+负数可undo）；环像可以理财但不能取利息逆推本金（乘法没有逆元）；域像完美的金融系统（所有操作都可逆）。', examYears: [2021, 2023, 2024] },
        { q: '拉格朗日定理的推论"6阶群必含3阶子群"一定成立吗？6阶群是否可能没有4阶子群？', answer: '6=2×3→可能有2阶子群、3阶子群（因数）。拉格朗日定理只给出必要条件：子群阶数必整除群阶数。4不整除6→6阶群不可能有4阶子群。但反过来不成立：若d整除|G|，不保证有d阶子群。不过由Sylow定理：p素数次方必存在对应子群。6=2×3→2阶子群存在✓(Cauchy定理)、3阶子群存在✓。', examYears: [2020, 2022] },
        { q: '布尔代数和数字电路有什么关系？为什么CPU能在布尔代数的框架下工作？', answer: '布尔代数B={0,1}上的∨=OR门、∧=AND门、\'=NOT门。任何布尔函数→可用AND/OR/NOT门实现→与非门NAND是功能完备集（一个门表达一切）。卡诺图化简=布尔表达式最小化→减少门电路数量。触发器(flip-flop)=RS锁存器→SR=1时保持(Q不变)→记忆单元→有了记忆才有程序计数器、寄存器→CPU运转。从布尔代数→组合逻辑→时序逻辑→冯诺依曼架构——这是计算机硬件设计的完整数学路径。', examYears: [2021, 2023] }
    ],
    relations: ['discrete_propositional', 'discrete_relations', 'discrete_graph'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '判断(Z,*)对运算a*b=a+b-1是否构成群（Z为整数集）。', solution: '①封闭：a+b-1∈Z✓。②结合律：(a*b)*c=(a+b-1)*c=a+b-1+c-1=a+b+c-2。a*(b*c)=a*(b+c-1)=a+b+c-1-1=a+b+c-2✓。③单位元e：a*e=a+e-1=a⇒e=1✓。④逆元a⁻¹：a*a⁻¹=a+a⁻¹-1=1⇒a⁻¹=2-a∈Z✓。是群。且a*b=a+b-1=b+a-1=b*a→交换律也成立→Abel群。', hint: '判断群=四步检验：封闭、结合、单位元、逆元。少任何一步都不是群', examYear: '2021离散数学期末' },
        { question: '求群(Z_12,+)中元素8的阶（Z_12是模12加法群）。', solution: '元素a的阶=满足a·k=0(mod 12)的最小正整数k。8的阶：8k≡0(mod 12)→8k是12的倍数→最小k使24是12的倍数→k=3。验证：8+8+8=24≡0(mod 12)✓。也可用公式：a的阶=12/gcd(8,12)=12/4=3。', hint: 'Z_n中元素a的阶=n/gcd(a,n)——记住这个公式省去枚举', examYear: '2022离散数学期末' },
        { question: '证明布尔代数中(a∨b)\'=a\'∧b\'（De Morgan律）并对偶写出另一条。', solution: '①证(a∨b)∧(a\'∧b\')=0：分配律→(a∧a\'∧b\')∨(b∧a\'∧b\')=0∨0=0。②证(a∨b)∨(a\'∧b\')=1：(a∨b∨a\')∧(a∨b∨b\')=1∧1=1。所以a\'∧b\'是a∨b的补元，补元唯一→(a∨b)\'=a\'∧b\'✓。对偶：(a∧b)\'=a\'∨b\'。', hint: '证补元=证a∧x=0且a∨x=1。然后用补元唯一性得到x=a\'', examYear: '2023离散数学期末' }
    ],
    selfTestQuestions: [
        { question: '半群和独异点的区别是什么？', answer: '独异点=半群+单位元。半群没有单位元，独异点有。例如(N,+)是半群不是独异点；(N∪{0},+,0)是独异点。', solutionLink: '独异点在计算机中最常见的例子：字符串+拼接，空串是单位元' },
        { question: '循环群一定是Abel群吗？', answer: '是的。循环群G=<a>中任意两元素a^m·a^n=a^(m+n)=a^n·a^m→交换律成立。', solutionLink: '所有循环群都是Abel群，但Abel群不一定是循环群（如Klein四元群V₄）' },
        { question: '为什么有理数Q是域而整数Z不是域？', answer: 'Q中非零元都有乘法逆元（a的逆=1/a∈Q），Z中除了±1别的整数没有乘法逆元（1/2∉Z）。', solutionLink: '域=加法和乘法都构成Abel群(非零元)×——Z的乘法没有逆元所以是环不是域' },
        { question: '布尔代数中有那些基本定律？', answer: '交换律、结合律、分配律、同一律(a∨0=a,a∧1=a)、互补律(a∨a\'=1,a∧a\'=0)、De Morgan律。', solutionLink: '8大基本定律——与命题逻辑等价律完全对应(B={0,1})' }
    ],
    knowledgeChain: [
        { step: 1, name: '代数系统', desc: '半群→独异点→群→环→域→格→布尔代数→抽象代数的递进结构' },
        { step: 2, name: '密码学与编码', desc: '群论→椭圆曲线→ECC加密→区块链。有限域GF(2^n)→AES加密→纠错码→卫星通信' },
        { step: 3, name: '计算机体系结构', desc: '布尔代数→与或非门→组合/时序逻辑→CPU→冯诺依曼架构→整个计算机的数学根基' },
        { step: 4, name: '安全/密码/芯片工程师', desc: '代数系统→密码学→信息安全→国家网络安全的数学屏障' }
    ]
}

};

// ========== 专业英语 知识详情数据（供 knowledge.html 加载） ==========
            // ========== 专业英语 溯源链条 ==========
const proengTraceData = {
    trace_proeng_hardware_terms: {
        title: "硬件术语",
        chain: ["CPU/Central Processing Unit·中央处理器·执行指令的核心·Cache缓存·RAM随机存储器·Volatile断电丢失", "GPU/SSD/Motherboard·BIOS·Firmware·Peripheral外设·Input/Output Device", "阅读英文硬件Datasheet·芯片手册·引脚定义·电气特性·时序图", "嵌入式/硬件工程师·板级设计", "掌握硬件术语=读懂芯片数据手册·从选型到调试的必备技能"]
    },
    trace_proeng_software_terms: {
        title: "软件术语",
        chain: ["OS/Operating System·操作系统·Kernel内核·Driver驱动·API/Application Programming Interface·SDK/Software Development Kit", "Open Source开源·License许可证·Version Control版本控制·Deployment部署·CI/CD持续集成", "阅读英文文档·Stack Overflow·GitHub README·Release Notes·开发者社区", "全栈/DevOps工程师·技术选型", "软件术语=技术交流通用语·开源世界90%的文档是英文"]
    },
    trace_proeng_network_terms: {
        title: "网络术语",
        chain: ["IP/Internet Protocol·DNS/Domain Name System·TCP/Transmission Control Protocol·UDP/User Datagram Protocol", "HTTP/HTTPS·Firewall防火墙·Router路由器·Bandwidth带宽·Latency延迟·Packet丢包", "阅读RFC标准文档·网络故障排查·Wireshark抓包分析·网络架构设计", "网络工程师·SRE·安全工程师", "网络术语=互联网世界的通用语言·从IP地址到云原生网络"]
    },
    trace_proeng_coding_terms: {
        title: "编程术语",
        chain: ["Variable变量·Function函数·Class类·Object对象·Method方法·Inheritance继承·Polymorphism多态", "Algorithm算法·Time Complexity时间复杂度·Debug调试·Refactor重构·Exception异常·Thread线程", "阅读英文代码注释·Stack Overflow问答·Git Commit Message·Code Review", "软件开发工程师·技术Lead", "编程术语=代码世界的通用语·用英文思考和写代码是职业程序员的标配"]
    },
    trace_proeng_data_terms: {
        title: "数据术语",
        chain: ["Database数据库·Query查询·SQL/Structured Query Language·Index索引·Primary Key主键·Foreign Key外键", "Cache缓存·Redis·Cloud云计算·Big Data大数据·Data Warehouse数据仓库·ETL抽取转换加载", "阅读数据库英文文档·云服务控制台·Tech Blog·Data Engineering Paper", "数据工程师·后端开发·DBA", "数据术语=数据栈的英语通行证·从SQL到Spark全是英文关键词"]
    },
    trace_proeng_paper_structure: {
        title: "论文结构",
        chain: ["Abstract摘要·Introduction引言·Related Work相关工作·Methodology方法·Experiment实验·Results结果·Conclusion结论·References参考文献", "IMRaD结构(Introduction/Methods/Results/and/Discussion)·学术写作规范·论文各部分功能", "阅读顶会论文·CVPR/NeurIPS/ICML·ACL/EMNLP·SOSP/OSDI·理解学术前沿", "研究型工程师·算法研究员·博士生", "论文结构=学术世界的骨架·先懂结构再填内容·快速定位信息的关键"]
    },
    trace_proeng_long_sentences: {
        title: "长难句分析与翻译",
        chain: ["从句嵌套·定语从句(that/which/who)·状语从句(when/where/if)·主语从句(it is...that)·同位语从句", "分词结构·过去分词作定语·现在分词作状语·独立主格结构·倒装句·被动语态", "翻译技术文档·论文精读·技术新闻·英文Blog·外文教材", "技术翻译·技术写作工程师", "长难句=英语阅读的'算法复杂度'·拆解结构→理解逻辑→准确翻译"]
    },
    trace_proeng_common_expressions: {
        title: "常见句型与表达",
        chain: ["论文常用句型·This paper proposes... / The results demonstrate that... / We conducted experiments on... / to the best of our knowledge", "方法描述·We adopt the framework of... / Inspired by... / Our approach differs from previous work in that...", "英文技术Blog写作·Medium·Dev.to·项目README·Academic Writing", "技术写作·学术研究者", "句型模板=英语写作的'脚手架'·积累100个句型就能写出专业的技术文档"]
    },
    trace_proeng_lit_search: {
        title: "文献检索技巧",
        chain: ["检索平台·IEEE Xplore·ACM Digital Library·Google Scholar·arXiv·DBLP·Semantic Scholar", "检索策略·关键词选择·布尔运算符(AND/OR/NOT)·引文追溯·文献筛选·Impact Factor", "文献管理·Zotero/Mendeley/EndNote·文献综述·学术研究全流程", "科研人员·硕士/博士研究生", "文献检索=学术能力的起点·找到正确的文献比阅读本身更重要"]
    },
    trace_proeng_api_docs: {
        title: "API文档撰写规范",
        chain: ["API文档结构·Endpoint URL·HTTP Method(GET/POST/PUT/DELETE)·Request Parameters·Response Format·Error Codes·Authentication", "OpenAPI/Swagger规范·自动化文档·Markdown写作·代码示例·测试用例", "开源项目贡献·公司内部API·第三方服务集成·开发者体验(DX)", "后端/全栈工程师·技术文档工程师", "好的API文档=产品的用户界面·让开发者不看源码就能调用接口"]
    },
    trace_proeng_readme: {
        title: "README文件编写",
        chain: ["README结构·Project Title·Description·Installation·Usage·API·Contributing·License·Badges", "Markdown语法·代码高亮·表格·链接·图片·Emoji·目录锚点", "开源社区·GitHub项目主页·第一印象=开发者的名片·吸引贡献者", "开源贡献者·项目维护者", "README是项目的门面·一个好的README胜过千行注释"]
    },
    trace_proeng_tech_blog: {
        title: "技术博客写作技巧",
        chain: ["博客结构·Hook开头·Problem Statement·Solution·Implementation·Results·Takeaway·Call to Action", "写作风格·Technical but Accessible·First-person narrative·Code snippets·Diagrams·类比解释", "Medium·Dev.to·知乎·公司技术博客·个人品牌建设·技术影响力", "技术博主·技术传道者·DevRel", "技术博客=程序员的第二份简历·写作即思考·分享即成长"]
    },
    trace_proeng_biz_email: {
        title: "英文邮件与职场沟通",
        chain: ["邮件结构·Subject Line·Salutation·Body·Call to Action·Closing·Signature", "职场场景·Daily Standup·Progress Report·Bug Report·Feature Request·Cross-team Communication", "远程协作·跨国团队·Slack/Discord/Teams·异步沟通·文化差异", "软件工程师·项目经理", "职场英语=全球化工程师的基本功·一封清晰的邮件可能改变你的职业轨迹"]
    },
    trace_proeng_presentation: {
        title: "学术报告与演讲技巧",
        chain: ["演讲结构·Opening Hook·Outline·Main Content·Key Takeaways·Q&A·Closing", "PPT设计·One Idea Per Slide·Visuals over Text·Font Size·Color Contrast·Animations", "Conference Talk·Lab Meeting·Tech Sharing·Product Demo·Investor Pitch", "技术演讲者·研究者·技术Lead", "演讲能力=技术影响力的放大器·好的演讲让复杂技术变得易懂"]
    },
    trace_proeng_resume: {
        title: "英文简历撰写",
        chain: ["简历结构·Contact Info·Summary·Skills·Work Experience·Projects·Education·Awards", "STAR法则·Action Verbs(Led/Developed/Optimized)·Quantified Results·Keywords匹配ATS筛选", "FAANG投递·LinkedIn Profile·内推·招聘会·技术社区", "求职者·软件工程师", "英文简历=国际职场敲门砖·10秒决定面试机会·量化成果是核心"]
    },
    trace_proeng_interview: {
        title: "技术面试常见问答",
        chain: ["自我介绍·Elevator Pitch·I'm a software engineer with X years of experience in...·My recent project...", "技术问答·Explain TCP vs UDP·Describe a challenging bug·System Design·Coding Interview in English", "面试流程·Phone Screen·Technical Interview·Behavioral Interview·Onsite·Offer Negotiation", "FAANG求职者·国际化工程师", "英文面试=通往全球科技巨头的必经之路·流利的技术英语=50%的胜率"]
    },
    trace_proeng_conference: {
        title: "国际会议交流",
        chain: ["会议英语·Networking·Small Talk·Elevator Pitch·Poster Session·Coffee Break聊天", "学术交流·Questions after Talk·Discussing Collaborations·学术邮件的礼仪·Follow-up邮件", "顶会参会·CVPR/NeurIPS/ICML·SIGGRAPH·WWW·OSDI·建立学术网络", "博士生·研究者·学术人士", "国际会议=学术界的社交网络·一张嘴一个合作机会·英语是门票"]
    }
};
Object.assign(knowledgeTraceData, proengTraceData);

// ========== 网络安全技术 溯源链条 ==========
const netsecTraceData = {
    trace_netsec_cia: {
        title: "网络安全基本概念",
        chain: ["CIA三要素·机密性Confidentiality(信息不被未授权访问)→完整性Integrity(信息不被篡改)→可用性Availability(授权用户随时可用)→安全的基础框架", "AAA框架·认证Authentication(你是谁)→授权Authorization(你能做什么)→审计Accounting(你做了什么)→从CIA到AAA的完整安全视角", "纵深防御·边界→网络→主机→应用→数据→层层设防→纵深防御=多道防线降低被突破概率", "安全架构师·安全运维工程师·CIA是一切安全决策的底层逻辑"]
    },
    trace_netsec_attacks: {
        title: "常见网络攻击类型",
        chain: ["DDoS分布式拒绝服务→SYN Flood(半连接耗尽)→UDP Flood(带宽耗尽)→HTTP Flood(应用层耗尽)→僵尸网络Botnet→防护：流量清洗·CDN稀释", "中间人攻击MITM→ARP欺骗(局域网劫持)→DNS劫持(域名解析篡改)→SSL剥离(降级HTTP)→防护：HTTPS·证书锁定·DNSSEC", "SQL注入/XSS/CSRF→SQLi(拼接恶意SQL偷数据)→XSS(注入脚本盗Cookie)→CSRF(伪造请求跨站攻击)→防护：参数化查询·输入过滤·CSRF Token", "渗透测试工程师·Web安全研究员·了解攻击是防御的第一步"]
    },
    trace_netsec_defense: {
        title: "网络安全防御体系",
        chain: ["纵深防御Defense in Depth→边界防火墙(第一道)→IDS/IPS(第二道)→主机安全(第三道)→应用WAF(第四道)→数据加密(第五道)→不依赖单一防线", "零信任Zero Trust→永不信任·始终验证→微隔离→最小权限→持续监控→假设已被入侵→Google BeyondCorp是零信任标杆实践", "安全运营中心SOC→SIEM日志聚合→威胁检测→事件响应→7×24监控→从被动防御到主动检测的转变", "安全架构师·CISO·纵深防御是战术·零信任是战略"]
    },
    trace_netsec_law: {
        title: "网络安全法律法规",
        chain: ["《网络安全法》2017→等级保护2.0·关键信息基础设施·个人信息保护·安全审查→等保2.0五级体系(一级自主→五级国家级)", "《数据安全法》2021→数据分类分级·数据出境安全评估·数据交易规范→数据处理者责任·监管框架", "《个人信息保护法》2021→告知同意·最小必要·数据可携·删除权→与GDPR对标→个人信息处理原则", "安全合规工程师·DPO数据保护官·法律合规是安全工作的底线"]
    },
    trace_netsec_sym: {
        title: "对称加密",
        chain: ["对称加密=加解密同一密钥→速度快·适合大数据→DES(56位·已破解)→3DES(168位·过渡)→AES(128/192/256位·全球标准)", "AES加密过程→128位分组→10/12/14轮→SubBytes(字节代换·S盒)→ShiftRows(行移位)→MixColumns(列混淆)→AddRoundKey(轮密钥加)→SPN结构", "AES工作模式→ECB(电子密码本·不安全·同明文同密文)→CBC(密文分组链接·需IV)→CTR(计数器·并行·流密码)→GCM(CTR+认证·推荐)", "密码学工程师·后端安全开发·AES是TLS/IPsec/WPA2等一切加密通信的底层算法"]
    },
    trace_netsec_asym: {
        title: "非对称加密",
        chain: ["非对称=公钥加密+私钥解密→公钥公开·私钥保密→无需安全信道交换密钥→速度慢·适合密钥交换+数字签名", "RSA算法→选两大素数p·q→n=pq→φ(n)=(p-1)(q-1)→选e与φ互素→d=e⁻¹mod φ→公钥(e,n)·私钥(d,n)→安全依赖大整数分解困难", "ECC椭圆曲线→y²=x³+ax+b→点加·倍乘→离散对数困难→256位ECC≈3072位RSA安全→移动端·区块链首选·高效短密钥", "密码学工程师·公钥基础设施(PKI)·数字证书/电子签名→非对称加密是现代信任体系的数学根基"]
    },
    trace_netsec_hash: {
        title: "哈希函数",
        chain: ["哈希函数→任意长度输入→固定长度输出→单向(不可逆)→抗碰撞→雪崩效应(变1位全变)→数据指纹", "MD5(128位·已破解·碰撞攻击)→SHA-1(160位·已破解)→SHA-256(256位·目前安全)→SHA-3(新标准·海绵结构)→哈希函数演进史", "HMAC带密钥哈希→HMAC-SHA256=H((K⊕opad)||H((K⊕ipad)||m))→防长度扩展攻击→消息认证码→API签名·JWT·Cookie防篡改", "安全开发工程师·哈希是密码存储·数据完整性·数字签名·区块链的底层工具"]
    },
    trace_netsec_sign: {
        title: "数字签名与证书",
        chain: ["数字签名=私钥签名+公钥验证→①发送方：Hash(消息)→私钥加密摘要→签名。②接收方：公钥解密签名→比对摘要→验证完整性和身份", "数字证书X.509→版本·序列号·签名算法·颁发者·有效期·主体(域名)·公钥·CA数字签名→证书=公钥+身份信息的可信绑定", "PKI公钥基础设施→CA(证书颁发机构)→RA(注册机构)→CRL/OCSP(吊销查询)→证书链(根CA→中间CA→终端)→信任锚点的层层传递", "密码学工程师·安全工程师·数字签名=电子世界的签名盖章·不可否认性的技术保障"]
    },
    trace_netsec_keymgmt: {
        title: "密钥管理与分发",
        chain: ["Diffie-Hellman→A选a→发g^a→B选b→发g^b→共享密钥=g^ab→窃听者知g^a·g^b但难算g^ab→离散对数困难→完美前向保密PFS", "密钥生命周期→生成(真随机数·密码学安全)→分发(DH协商/KDC)→存储(HSM硬件安全模块)→轮换(定期更新)→销毁(安全擦除)", "KDC密钥分发中心→Kerberos中AS+TGS→集中式密钥管理→PKI→分布式信任→公钥体制缓解密钥分发难题", "安全运维工程师·密码管理=安全体系的阿喀琉斯之踵·密钥泄露=全线崩溃"]
    },
    trace_netsec_auth_tech: {
        title: "身份认证技术",
        chain: ["认证三因子→①你知道什么(口令/密码)→②你有什么(令牌/智能卡/手机)→③你是什么(指纹/人脸/虹膜)→多因子=不同因子组合·双因子最常见", "口令认证→加盐哈希存储(防止彩虹表)→PBKDF2/bcrypt/Argon2慢哈希(防暴力破解)→密码策略(长度+复杂度+过期)→弱密码是最大漏洞", "MFA多因素认证→TOTP基于时间的一次性密码→手机App(Google Authenticator)/短信/硬件Token→U2F/FIDO2→防钓鱼·防凭证窃取", "身份安全工程师·多因素认证=抵御凭据泄露的最后防线"]
    },
    trace_netsec_kerberos: {
        title: "Kerberos协议",
        chain: ["Kerberos=基于票据的身份认证协议→三主角·客户端·服务器·KDC(AS+TGS)→使用对称加密→防止重放攻击(时间戳+生命周期)", "认证流程→①AS认证→客户→AS→获取TGT(票据授予票据)→②TGS服务→客户→TGS→获取ST(服务票据)→③服务认证→客户→服务器→出示ST→接入", "Kerberos vs NTLM→Kerberos双向认证+票据机制+防重放→NTLM单向+挑战响应+易受Pass-the-Hash→Windows域默认用Kerberos", "企业安全工程师·Kerberos是Windows域/Active Directory认证的核心协议"]
    },
    trace_netsec_oauth: {
        title: "OAuth 2.0与OpenID Connect",
        chain: ["OAuth 2.0=授权框架·不是认证→四种授权模式·授权码(最安全)→隐式(已废弃)→密码(内部应用)→客户端凭证(服务间)→Access Token+Refresh Token", "OAuth 2.0流程→用户点击'用微信登录'→跳转授权页→同意→返回授权码→后端用授权码换Access Token→用Token请求资源→'我给你一把钥匙,你可以去我家拿东西'", "OpenID Connect=OAuth 2.0之上的认证层→ID Token(JWT)→包含用户身份信息→OAuth=授权·OIDC=认证→\"微信登录\"=\"OAuth+OIDC\"组合", "后端开发·安全工程师·OAuth 2.0/OIDC是现代Web/移动App授权认证的事实标准"]
    },
    trace_netsec_sso: {
        title: "单点登录",
        chain: ["SSO单点登录=一次登录·全网通行→CAS协议(票据验证)→SAML 2.0(基于XML·企业级)→OIDC(基于JSON·现代化)→本质=集中认证+票据传递", "SSO工作原理→用户访问App A→无会话→重定向到SSO服务器→登录→签发全局会话→返回票据→App A验证票据→建立本地会话→访问App B→已有全局会话→直接签发→无缝登录", "SSO安全要点→票据有效期(TTL)→单点登出(SLO→一处登出·处处登出)→防CSRF(state参数)→防重放(nonce)→令牌绑定", "企业安全架构师·SSO=提升用户体验+降低密码疲劳+集中安全管控"]
    },
    trace_netsec_access: {
        title: "访问控制模型",
        chain: ["DAC自主访问控制→资源所有者决定谁可以访问→Linux文件权限(rwx)→ACL访问控制列表→灵活但可能权限扩散·不可控", "MAC强制访问控制→系统统一策略→安全标签(绝密/机密/秘密/公开)→Bell-LaPadula(不向上读·不向下写)→SELinux/AppArmor→军事级安全", "RBAC基于角色的访问控制→用户→角色→权限→最小权限原则→AD域组策略→企业最常用→管理简单·可扩展·审计清晰", "安全架构师·RBAC是90%企业系统的访问控制方案"]
    },
    trace_netsec_recon: {
        title: "信息收集",
        chain: ["端口扫描→Nmap·SYN扫描(半开·隐蔽)→TCP Connect(完整三次握手)→UDP扫描→OS指纹识别(TTL·窗口大小)→服务版本探测→Nmap脚本引擎NSE", "指纹识别→Web指纹(Server头·404页面·文件路径→WhatWeb/Wappalyzer)→CMS识别→中间件识别→版本号→匹配CVE漏洞库→精准攻击", "社会工程学→钓鱼邮件(伪装可信源)→电话诈骗(冒充IT部门)→USB钓鱼(停车场丢U盘)→信息泄露(社交媒体·公司官网)→人是最薄弱环节", "渗透测试工程师·安全研究员·信息收集=攻防的第一道关口·知道目标是什么才知道怎么打/怎么防"]
    },
    trace_netsec_exploit: {
        title: "漏洞利用",
        chain: ["缓冲区溢出→栈溢出(覆盖返回地址→跳转shellcode)→堆溢出(覆盖函数指针)→ASLR(地址随机化)→NX/DEP(栈不可执行)→Canary(栈金丝雀)→绕过→ROP(面向返回编程)", "SQL注入→联合查询注入(UNION SELECT)→报错注入(extractvalue)→布尔盲注(逐位猜解)→时间盲注(sleep)→堆叠注入→sqlmap自动化→防护：预编译·参数化·输入过滤·最小权限", "文件上传漏洞→上传webshell(一句话木马)→绕过：前端验证(改JS)·后缀黑名单(.php5/.phtml)·MIME类型伪造·内容检测→防护：白名单·内容校验·存储隔离·权限限制", "渗透测试工程师·漏洞研究员·漏洞利用是攻击核心·理解利用才能写出安全的代码"]
    },
    trace_netsec_firewall: {
        title: "防火墙技术",
        chain: ["包过滤防火墙→检查IP头·TCP/UDP头→源/目IP·端口·协议→ACL规则→无状态·速度最快→路由器ACL·基本边界防护", "状态检测防火墙→维护连接状态表(SYN→SYN-ACK→ACK)→只放行合法连接→动态开端口→比包过滤安全但仍看IP/端口", "应用网关/代理防火墙→解析应用层协议(HTTP/FTP/DNS)→深度包检测→WAF(Web应用防火墙)→SQL注入·XSS·CSRF防护→NGFW下一代防火墙=状态+应用+IPS一体化", "网络安全工程师·防火墙=网络边界的第一道防线·从包过滤到NGFW的演进"]
    },
    trace_netsec_ids: {
        title: "入侵检测系统",
        chain: ["IDS入侵检测系统→旁路部署·监听流量→检测+报警·不阻断→基于特征(Snort/Suricata规则·已知攻击)→基于异常(机器学习·偏离基线)→误报率高是最大挑战", "IPS入侵防御系统→在线部署·串行接入→检测+阻断→自动丢弃恶意包·重置连接→IDS报警+IPS阻断→联动防御", "Snort教学→规则头(动作·协议·IP·端口)→规则选项(msg·content·sid)→编写自定义规则→抓包→分析→写规则→测试→部署→实战入门", "安全运维工程师·SOC分析师·IDS/IPS=网络安全的监控摄像头+自动门禁"]
    },
    trace_netsec_honeypot: {
        title: "蜜罐与威胁情报",
        chain: ["蜜罐Honeypot→诱饵系统·伪装成真实服务→吸引攻击者→记录攻击行为→低交互(模拟服务·Honeyd)→高交互(真实系统·调查用)→蜜网Honeynet=多个蜜罐组网", "蜜罐价值→①了解攻击手法(TTPs)→②消耗攻击者时间→③保护真实资产(诱敌深入)→④威胁预警(新漏洞早期发现)→法律风险·诱捕≠钓鱼执法", "威胁情报Threat Intelligence→IOC(失陷指标·IP/域名/哈希)→TTPs(战术·技术·程序)→MITRE ATT&CK框架(攻击者行为矩阵)→威胁情报平台TIP→情报驱动安全", "威胁情报分析师·蜜罐是了解敌人的窗口·威胁情报是精准防御的依据"]
    },
    trace_netsec_ipsec: {
        title: "IPsec与VPN",
        chain: ["IPsec=IP层安全协议→AH(认证头·完整性)→ESP(封装安全载荷·加密+认证)→传输模式(仅加密IP载荷)→隧道模式(加密整个IP包)→IKE(密钥交换)", "IPsec VPN→两个站点间建立加密隧道→所有流量经过网关加密→对内网透明·企业互联首选→IPsec隧道=横跨公网的加密管道", "VPN类型→IPsec VPN(站点到站点)→SSL VPN(客户端到站点·浏览器即可)→WireGuard(新型·简洁·高效·仅4000行代码)→VPN=公网上的私有加密通道", "网络安全工程师·运维工程师·VPN是远程办公和企业互联的标配"]
    },
    trace_netsec_tls: {
        title: "TLS/SSL协议",
        chain: ["TLS=传输层安全协议→SSL(已废弃)→TLS 1.2(主流)→TLS 1.3(最新·1-RTT·前向保密·更快)→HTTPS=HTTP over TLS", "TLS握手四步→①Client Hello(支持的加密套件+随机数)→②Server Hello(选加密套件+随机数+证书)→③客户端验证证书·生成预主密钥·公钥加密发送→④双方生成会话密钥→握手完成·加密通信", "证书链验证→终端证书→中间CA→根CA(信任锚点预置)→逐级验证签名→有效期检查→吊销检查(CRL/OCSP)→域名匹配→PINNING证书锁定防中间人", "网络安全工程师·运维工程师·TLS=互联网安全的基石·每个HTTPS连接背后都是TLS握手"]
    },
    trace_netsec_wireless: {
        title: "无线网络安全",
        chain: ["WPA2(Wi-Fi Protected Access 2)→802.11i→AES-CCMP加密→四次握手(PMK→PTK→GTK)→WPA2-Personal(PSK预共享密钥)→WPA2-Enterprise(802.1X+RADIUS)", "WPA3→SAE对等实体同时认证(防离线字典攻击)→PMF保护管理帧(防去认证攻击)→OWE机会性无线加密(开放网络也加密)→WPA3-Personal/Enterprise→前向保密", "无线攻击与防御→WPA2 Krack攻击(密钥重装)→Evil Twin(伪造AP·同名同密码骗取)→WPS PIN暴力破解→防护：禁用WPS·使用WPA3·企业802.1X认证", "无线安全工程师·WPA3是当前最安全的Wi-Fi加密标准"]
    },
    trace_netsec_email: {
        title: "电子邮件安全",
        chain: ["PGP(Pretty Good Privacy)→混合加密·公钥加密会话密钥+会话密钥加密内容→Web of Trust信任网络(去中心化·好友互签)→数字签名(防篡改·不可否认)→PGP/GPG开源实现", "S/MIME(Secure/MIME)→基于X.509证书·PKI信任模型→CA集中签发→邮件客户端内置(Outlook/Apple Mail)→比PGP更适合企业环境", "邮件安全协议→SPF(发件人策略框架·验证发件服务器)→DKIM(域名密钥识别邮件·防篡改)→DMARC(域消息认证·报告·一致性策略)→SPF+DKIM+DMARC=邮件防伪三件套", "安全运维工程师·邮件安全=企业信息泄露的第一大门·90%的网络攻击从一封钓鱼邮件开始"]
    },
    trace_netsec_blockchain: {
        title: "区块链安全",
        chain: ["区块链安全基础→哈希链(前块哈希→后块·防篡改)→共识机制(PoW工作量证明/PoS权益证明)→非对称加密(地址=公钥哈希·签名=私钥)→51%攻击(算力过半可回滚交易)", "智能合约安全→Solidity漏洞·重入攻击(DAO事件)→整数溢出→未检查返回值→访问控制缺失→ tx.origin钓鱼→审计工具(Slither/Mythril/Oyente)", "区块链应用安全→交易所安全(冷热钱包分离·多重签名)→钱包私钥管理(助记词备份·HSM)→DeFi闪电贷攻击→跨链桥安全·区块链=信任机器≠绝对安全", "区块链安全工程师·Web3安全研究员·区块链安全=加密经济模型安全+智能合约安全+传统网络安全"]
    }
};
Object.assign(knowledgeTraceData, netsecTraceData);

// ========== 大型数据库应用 溯源链条 ==========
const largedbTraceData = {
    trace_largedb_acid: {
        title: "关系模型与事务ACID",
        chain: ["关系模型(E.F.Codd 1970)→表/行/列/主键/外键→范式(1NF→2NF→3NF→BCNF)→事务ACID(原子性·一致性·隔离性·持久性)", "ACID核心→Atomicity原子性(全做或全不做·ROLLBACK)→Consistency一致性(事务前后数据满足约束)→Isolation隔离性(并发事务互不干扰·锁机制)→Durability持久性(提交后永久保存·redo log)", "隔离级别→READ UNCOMMITTED(脏读)→READ COMMITTED(不可重复读·Oracle默认)→REPEATABLE READ(幻读·MySQL默认)→SERIALIZABLE(串行化·性能最低)", "数据库内核开发·DBA·后端开发·任何写SQL的人都必须理解ACID→事务=数据正确性的最后防线"]
    },
    trace_largedb_arch_compare: {
        title: "Oracle与MySQL架构对比",
        chain: ["Oracle架构→实例(Instance)=内存SGA+后台进程→数据库(Database)=物理文件(数据文件·控制文件·重做日志)→SGA=共享池+数据缓冲区+重做日志缓冲区+大池+Java池", "MySQL架构→连接层(线程池)→SQL层(解析器·优化器·查询缓存·执行器)→存储引擎层(InnoDB/MyISAM)→文件系统层", "核心差异→Oracle多进程模型(PGA独立)→MySQL单进程多线程→Oracle支持更复杂的锁机制和隔离级别→存储引擎对比：Oracle一体式vs MySQL插件式→InnoDB支持事务行级锁→MyISAM不支持事务但查询快", "选型决策→金融级/Oracle(强一致·RAC高可用)→互联网/MySQL(轻量·灵活·成本低)→架构师·数据库选型工程师"]
    },
    trace_largedb_partition: {
        title: "表分区技术",
        chain: ["分区表概念→大表(亿级记录)拆分成小物理段→对应用透明→查询只扫描相关分区(partition pruning)→大幅提升性能", "范围分区(Range)→按日期/ID范围→每个分区存一段时间数据→适合时间序列数据(日志·订单)", "哈希分区(Hash)→按哈希函数均匀分布→解决数据热点→适合无明显范围特征的大表", "列表分区(List)→按离散值分区→比如按省份/部门→适合枚举类数据→复合分区=范围+哈希→组合拳", "数据库性能工程师·DBA运维→分区=大表管理的必修课→不合理分区=更慢"]
    },
    trace_largedb_mview: {
        title: "物化视图与临时表",
        chain: ["物化视图(Materialized View)→预先计算并存储查询结果→查询时直接返回→类似缓存机制→CREATE MATERIALIZED VIEW mv_name AS SELECT...", "物化视图刷新→COMPLETE(全量·慢)→FAST(增量·需要物化视图日志)→FORCE(优先FAST→不行就COMPLETE)→ON COMMIT(提交刷新)→ON DEMAND(手动刷新)", "临时表→会话级/事务级→处理中间结果→复杂ETL→报表→数据清洗→用完自动销毁→不产生redo(性能好)", "数据仓库工程师·ETL开发者→物化视图=数据仓库核心加速器→临时表=复杂查询的草稿纸"]
    },
    trace_largedb_dblink: {
        title: "数据库链接与分布式查询",
        chain: ["数据库链接→一台数据库连接到另一台→跨库访问就像访问本地表→Oracle: CREATE DATABASE LINK→MySQL: FEDERATED引擎", "分布式查询→SELECT * FROM remote_table@dblink_name→跨库JOIN→透明访问→看起来简单·背后复杂(网络延迟·事务一致性)", "两阶段提交(2PC)→分布式事务→协调者发prepare→各参与者回应ready→协调者发commit→保证ACID跨库→CAP定理：只能同时满足两个", "分布式架构师·数据集成工程师→数据库链接=数据联邦的基石→但过度使用=性能噩梦→数据越多越需要慎重"]
    },
    trace_largedb_plsql_basics: {
        title: "PL/SQL基础",
        chain: ["PL/SQL=Procedural Language/SQL→Oracle的过程化编程语言→SQL中嵌入程序逻辑→变量→条件控制→循环→异常处理→SQL+编程=PL/SQL", "变量声明→v_name VARCHAR2(50)→v_salary NUMBER:=0→%TYPE(锚定列类型)→%ROWTYPE(锚定行类型)→游标(CURSOR)=指向结果集的指针→显式游标(OPEN/FETCH/CLOSE)→隐式游标(SQL%ROWCOUNT)", "条件→IF...THEN...ELSIF...ELSE...END IF→CASE WHEN...THEN...ELSE...END CASE→循环→LOOP...EXIT WHEN...END LOOP→WHILE...LOOP→FOR i IN 1..10 LOOP", "数据库开发工程师→PL/SQL=把业务逻辑写进数据库→减少网络传输→提升性能→后端与DBA的交叉技能"]
    },
    trace_largedb_stored_proc: {
        title: "存储过程的创建与调用",
        chain: ["存储过程(Stored Procedure)→预编译的SQL语句集合→存储在数据库服务器→接受参数→执行逻辑→可返回结果→数据库里的函数", "创建语法→CREATE OR REPLACE PROCEDURE proc_name(param IN/OUT/IN OUT type) IS/AS BEGIN...END→IN参数(传入)→OUT参数(传出)→IN OUT(双向)", "优势→①预编译·执行快→②减少网络传输(一条调用代替多条SQL)→③安全(直接访问表权限收回·只给过程执行权限)→④代码复用→⑤业务逻辑集中管理", "后端开发·DBA→存储过程=业务逻辑封装的核心武器→关键业务逻辑放在过程里=原子操作+安全+高性能→淘宝的秒杀逻辑≈大量存储过程"]
    },
    trace_largedb_func: {
        title: "数据库函数",
        chain: ["函数(Function)→与存储过程类似但必须返回一个值→可在SQL中直接调用→CREATE OR REPLACE FUNCTION func_name RETURN type IS...→函数体内必须包含RETURN语句", "函数 vs 过程→函数：有返回值·可在SELECT中调用→过程：可无返回值·独立CALL→函数：不能包含DML(有副作用)→过程：可以包含DML和事务控制", "内置函数→聚合函数(SUM/AVG/COUNT/MAX/MIN)→字符串函数(UPPER/SUBSTR/CONCAT/INSTR)→日期函数(SYSDATE/MONTHS_BETWEEN/ADD_MONTHS)→数值函数(ROUND/TRUNC/MOD)→自定义函数=业务规则封装", "SQL开发者→函数=在SQL里调用业务逻辑→返回值的计算器→对标量数据做加工→报表开发的利器"]
    },
    trace_largedb_trigger: {
        title: "触发器",
        chain: ["触发器(Trigger)→数据库表的监听器→在INSERT/UPDATE/DELETE前后·自动执行→事件→条件→动作(ECA)规则→不能显式调用·由事件触发", "DML触发器→BEFORE/AFTER INSERT/UPDATE/DELETE→:NEW(新值)·:OLD(旧值)→行级触发器(FOR EACH ROW·每行触发)→语句级触发器(一次DML触发一次)", "替代触发器(INSTEAD OF)→针对视图→视图不能直接DML→用触发器替代默认行为→系统触发器→DDL事件(CREATE/DROP/ALTER)→数据库启动/关闭→登录/登出事件→全库监控=系统触发器", "DBA·数据库开发→触发器=自动化守门员→审计日志→数据校验→复杂业务规则→但触发器过多=\\\"触发器地狱\\\」→调试困难→影响性能→慎用"]
    },
    trace_largedb_package: {
        title: "包与异常处理",
        chain: ["包(Package)→PL/SQL的组织单元→将相关的过程·函数·变量·游标·类型打包→类(面向对象概念)→包规范(声明·对外接口)+包体(实现·内部逻辑)", "包优势→①模块化组织→②信息隐藏(私有vs公共)→③首次调用加载全部到内存→后续调用更快→④重载(同名不同参数)→⑤全局变量会话级持久→就像Java的package+class", "异常处理→预定义异常(NO_DATA_FOUND/TOO_MANY_ROWS/ZERO_DIVIDE/DUP_VAL_ON_INDEX)→用户自定义异常(RAISE e_exception)→EXCEPTION WHEN...THEN...→PRAGMA EXCEPTION_INIT(关联错误码)", "企业级PL/SQL开发者→包=PL/SQL的设计模式→大项目必须有包→没有包=代码混乱→异常处理=健壮性→没有异常处理的程序=定时炸弹"]
    },
    trace_largedb_explain: {
        title: "执行计划解读",
        chain: ["执行计划→SQL语句的导航路线图→数据库优化器决定→怎么扫描表→用什么索引→JOIN顺序→排序方式→EXPLAIN PLAN FOR SELECT...", "Oracle工具→EXPLAIN PLAN→DBMS_XPLAN.DISPLAY→AUTOTRACE SET ON→AWR报告→看TABLE ACCESS FULL(全表扫描·危险)→INDEX RANGE SCAN(索引范围扫描·好)→NESTED LOOPS(嵌套循环JOIN)→HASH JOIN(哈希JOIN)", "关键指标→Cost(代价·越低越好)→Cardinality(行数估计)→Bytes(数据量)→执行计划就是数据库优化的X光片→全表扫描百万行=慢→索引扫描=快", "DBA·高级SQL开发者→执行计划=SQL优化起点→不看执行计划谈优化=蒙着眼睛开车→优化器不总是对的→必要时用HINT干预"]
    },
    trace_largedb_index_opt: {
        title: "索引优化",
        chain: ["索引基础→类似书的目录→加速查询(WHERE/JOIN/ORDER BY)→B+树索引(默认·平衡树·所有叶子同层·范围查询快)→位图索引(低基数列·男女/状态字段)", "索引类型→唯一索引(UNIQUE·不允许重复)→复合索引(多列·最左前缀原则)→函数索引(UPPER(name)·对函数结果建索引)→反向键索引(解决索引热点·序列值反转)", "索引使用原则→WHERE条件列建索引→JOIN关联列建索引→ORDER BY排序列建索引→选择性高的列建索引→不要过度索引(索引也有维护成本·INSERT/UPDATE/DELETE都要更新索引)", "数据库性能工程师→索引=SQL性能的核武器→建对索引·查询从分钟到毫秒→建错索引·浪费空间+拖慢写入→三分建·七分用→定期分析索引使用情况"]
    },
    trace_largedb_sql_tuning: {
        title: "SQL语句优化",
        chain: ["SQL优化核心理念→①减少扫描数据量→②减少网络传输→③利用索引→④避免不必要的排序→⑤让优化器做正确选择", "具体技巧→SELECT只取需要的列(不用SELECT *)→WHERE条件优先过滤大比例数据→用EXISTS替代IN(子查询结果集大时)→用UNION ALL替代UNION(不去重·更快)→避免在WHERE中对列做函数(会阻止索引使用)→分页优化(游标分页替代OFFSET)", "JOIN优化→小表驱动大表→索引嵌套循环→确保JOIN列有索引→避免笛卡尔积→合理使用HINT(/*+ USE_HASH */等)", "高级SQL开发者·DBA→SQL优化=数据库工程师的核心竞争力→一条SQL从5秒到5毫秒的快乐→SQL写得不好·硬件再好也白搭"]
    },
    trace_largedb_param_tuning: {
        title: "数据库参数调优",
        chain: ["内存配置→Oracle SGA(共享池·数据缓冲区·重做日志缓冲区)→PGA(程序全局区)→MySQL InnoDB Buffer Pool(默认128M·建议物理内存的70-80%)→内存是数据库性能的头号因素", "连接池→最大连接数(max_connections)→连接超时(wait_timeout)→连接池=数据库大门·太多连接=崩·太少连接=排队→建议连接数=(CPU核心数*2)+磁盘数", "I/O优化→数据文件分散到不同磁盘→redo log放独立快速磁盘→MySQL双一配置(sync_binlog=1·innodb_flush_log_at_trx_commit=1)→磁盘IOPS决定TPS上限", "数据库运维工程师·DBA→参数调优=从70分到95分的瓶颈突破→默认配置是为通用性·不是为你的场景→压测是调优的眼睛"]
    },
    trace_largedb_oltp_olap: {
        title: "OLTP与OLAP",
        chain: ["OLTP(联机事务处理)→银行转账·电商下单·秒杀→高频·短事务·读写混合→数据量小·响应毫秒级→范式化设计→行式存储(Oracle/MySQL)", "OLAP(联机分析处理)→数据报表·BI分析·决策支持→低频·复杂查询·读为主→数据量大·响应秒到分钟→反范式化设计(星型·雪花)→列式存储(Hive/ClickHouse)", "核心对比→OLTP=操作型(处理现在·事务)→OLAP=分析型(分析过去·趋势)→HTAP=混合型(一个系统同时做·趋势)→选型取决于业务场景", "数据架构师·BI工程师→OLTP vs OLAP=数据库世界的两条跑道→银行核心系统=OLTP→年终报表=OLAP→混在一起=谁也跑不快"]
    },
    trace_largedb_dim_model: {
        title: "维度建模",
        chain: ["维度建模(Kimball方法论)→面向分析的数据模型→事实表(度量值·销售额·数量)+维度表(描述属性·时间·产品·地区·客户)", "星型模型→中心一张事实表·周围多张维度表→维度表直接连事实表→像星星一样→查询简单·性能好→但维度表冗余(反范式化)", "雪花模型→维度表进一步规范化→拆分出子维度表→像雪花一样→减少冗余→但查询需要更多JOIN→性能可能下降→星型优先·雪花按需", "数据仓库设计师→维度建模=数据仓库的蓝图→好的模型=查询快·易理解·可扩展→坏的模型=JOIN地狱→Kimball方法论=数据仓库圣经"]
    },
    trace_largedb_etl: {
        title: "ETL流程",
        chain: ["ETL=Extract(抽取)→Transform(转换)→Load(加载)→数据仓库的数据流水线→把各种源系统数据变成分析就绪的统一格式", "Extract抽取→从源系统(数据库·文件·API·日志)→全量抽取(首次·小数据)→增量抽取(后续·时间戳·CDC变更数据捕获)→抽取=把散落在各地的数据汇集", "Transform转换→数据清洗(去重·补NULL·格式统一)→数据转换(编码转换·单位换算·计算派生字段)→数据质量检查→转换=数据仓库的核心工序·80%的工作量", "Load加载→写入目标数据仓库→全量加载·增量加载→缓慢变化维度(SCD Type1/2/3)→拉链表→加载=最终交付·数据→洞察的最后一公里", "ETL工程师·数据仓库工程师→ETL=数据仓库的心脏→ETL做不好·仓库就是垃圾堆→Garbage In, Garbage Out"]
    },
    trace_largedb_warehouse_tools: {
        title: "数据仓库工具",
        chain: ["开源工具→Kettle(PDI·图形化ETL·拖拽式·适合中小项目·Java开发)→DataX(阿里开源·命令行·高性能·插件化·支持多种数据源)→Sqoop(Hadoop生态·RDBMS↔HDFS)", "商业工具→Informatica(老牌·企业级·功能强大·价格昂贵)→Talend(开源商业双模式)→SSIS(SQL Server Integration Services·微软生态)", "选型考量→数据量·实时性·开发效率·运维成本·团队技能→小团队+预算有限=Kettle/DataX→大型企业+复杂场景=Informatica→工具只是手段·理解ETL原理才是关键", "数据工程师→ETL工具=木匠的电动工具→工具让工作更快·但核心是你知道怎么建→DataX一句话传1亿行=理解ETL的成就感"]
    },
    trace_largedb_backup: {
        title: "备份与恢复",
        chain: ["备份策略→全量备份(完整数据·耗时长)→增量备份(只备份变化·依赖增量链)→差异备份(备份自上次全量以来的变化)→备份策略=恢复时间目标(RTO)+恢复点目标(RPO)", "Oracle备份→冷备(数据库关闭·拷贝文件·最简单)→热备(数据库运行中·归档模式)→RMAN(Recovery Manager·增量和块级·自动管理)", "MySQL备份→mysqldump(逻辑备份·SQL语句·跨版本)→XtraBackup(物理备份·热备·速度快)→binlog(二进制日志·时间点恢复)", "恢复演练→备份不测试=没有备份→定期模拟恢复→验证RTO和RPO→灾难不会通知你·备份是你最后的保险→DBA·运维工程师"]
    },
    trace_largedb_replication: {
        title: "主从复制与读写分离",
        chain: ["主从复制→Master(主库·写)→Slave(从库·读)→binlog→I/O线程(拉取)→Relay Log→SQL线程(重放)→异步复制(默认)·半同步复制(after_commit)·全同步", "读写分离→写走主库→读走从库→一主多从架构→ProxySQL/MyCAT/ShardingSphere→应用层或中间件层实现→80%的查询是读→读写分离=8倍扩展读能力", "主从延迟→从库落后主库→刚写入查不到→读己之写问题→解决方案：关键读走主库→容忍延迟的业务走从库→GTID(全局事务ID)→延迟是读写分离的阿喀琉斯之踵", "数据库架构师→主从复制=数据库高可用的基石→读写分离=性能扩展的利器→数据一致性vs性能=永恒的天平"]
    },
    trace_largedb_cluster: {
        title: "数据库集群",
        chain: ["Oracle RAC(Real Application Clusters)→多节点共享同一数据库→Active-Active→任何节点都可以读写→共享存储(ASM)→Cache Fusion(缓存融合)→企业级高可用的标杆·价格=贵", "MySQL Group Replication→多主复制→Paxos协议→自动故障检测和切换→MySQL版的RAC→单主模式(只一个节点写)→多主模式(所有节点都可写)", "Galera Cluster→同步复制→多主→所有节点数据完全一致→牺牲写入性能换一致性→适合读多写少→Percona XtraDB Cluster基于此", "集群选型→金融核心=Oracle RAC→互联网=MySQL MGR/Galera→集群≠高可用→数据一致性→故障切换时间→运维复杂度→数据库架构师"]
    },
    trace_largedb_encryption: {
        title: "数据加密与审计",
        chain: ["数据加密→传输加密(SSL/TLS)→存储加密(静态加密·TDE透明数据加密)→列级加密(敏感字段·如身份证)→加密=数据安全的最后防线→即使硬盘被盗·数据也读不了", "Oracle安全→TDE(透明数据加密·表空间级)→Data Redaction(数据编辑·动态脱敏)→Oracle Wallet(密钥管理)→Virtual Private Database(行级安全)", "数据库审计→审计谁·何时·做了什么→Oracle Audit Vault→MySQL Enterprise Audit→通用审计日志(General Log)→细粒度审计(FGA)→审计=数据库的监控录像", "安全DBA·合规工程师→加密=保护数据→审计=追踪行为→加密+审计=数据库安全的双保险→GDPR·等保2.0合规要求→安全不是功能·是生命线"]
    }
};
Object.assign(knowledgeTraceData, largedbTraceData);

const newtechTraceData = {
    trace_newtech_blockchain_basics: {
        title: "区块链的基本原理",
        chain: ["区块链→分布式账本(人手一本账)→共识机制(PoW/PoS谁记账)→哈希链(区块串联·防篡改)→去中心化=不依赖任何中心机构→信任从人转移到数学", "比特币→2008中本聪白皮书→第一个区块链应用→数字黄金·总量2100万→去中心化货币体系", "以太坊→2015 Vitalik Buterin→智能合约平台→图灵完备的区块链→DeFi·NFT·DAO的底层", "区块链开发工程师→Solidity/Rust→智能合约审计→Web3前端(ethers.js/wagmi)→年薪50w+"],
    },
    trace_newtech_btc_vs_eth: {
        title: "比特币与以太坊的区别",
        chain: ["比特币=数字黄金→价值存储→脚本语言(非图灵完备·简单安全)→共识PoW→出块10分钟→主攻支付和价值存储", "以太坊=世界计算机→智能合约平台→图灵完备(Solidity)→共识从PoW转向PoS(2022 The Merge)→出块12秒→DeFi·NFT·DAO生态", "区别对比→定位不同(黄金vs计算机)→编程能力(受限vs图灵完备)→共识机制(PoW vs PoS)→生态不同(支付vs DApp)", "区块链架构师→选型能力→什么场景选比特币(价值存储·跨境支付)→什么场景选以太坊(DApp·DeFi·代币化)→懂区别才能做正确选型"],
    },
    trace_newtech_smart_contract: {
        title: "智能合约与DApp开发入门",
        chain: ["智能合约=代码化的合同→自动执行·不可篡改·去中心化→代码即法律(Code is Law)→部署到区块链→触发条件自动执行→不需要中介", "Solidity→以太坊智能合约语言→类似JavaScript→写合约→编译成EVM字节码→部署·调用→Gas费(执行成本)→Remix IDE在线编写", "DApp=前端(Web)+智能合约(后端·区块链)→用户通过MetaMask钱包交互→每笔操作花费Gas→数据存链上(透明·不可篡改)→Web3与传统Web2完全不同范式", "区块链全栈开发者→Solidity+React/Vue→智能合约安全审计→DeFi协议开发→Web3行业核心岗位"],
    },
    trace_newtech_nft: {
        title: "NFT与数字资产",
        chain: ["NFT=Non-Fungible Token非同质化代币→每个代币独一无二→ERC-721标准→区块链上的数字所有权证书→可验证的稀缺性×所有权", "NFT应用→数字艺术品(Beeple $6900万·佳士得拍卖)→游戏道具(Axie Infinity·玩家真正拥有装备)→虚拟地产(Decentraland·Sandbox)→音乐·域名·身份凭证", "NFT=数字产权革命→创作者直接面向粉丝→版税自动执行(转售可抽成)→去中介化→艺术·游戏·社交的范式变革", "Web3产品经理·NFT策略师→理解NFT的底层逻辑→设计Token经济模型→构建创作者经济→新兴职业赛道"],
    },
    trace_newtech_dao: {
        title: "DAO去中心化自治组织",
        chain: ["DAO=Decentralized Autonomous Organization→没有CEO·没有董事会→通过智能合约和Token投票做决策→代码管理组织·规则透明→全球任何人可加入", "DAO运作：提案(任何人提出)→投票(持Token者投票)→执行(通过后智能合约自动执行)→资金由多签钱包管理→所有操作链上可查", "DAO案例：ConstitutionDAO(众筹竞拍美国宪法副本$4700万)→MakerDAO(管理DAI稳定币·DeFi领域最大DAO之一)→Uniswap DAO(管理最大DEX)", "DAO法律顾问·DAO运营→新型组织形式→法律灰色地带(没有法人地位)→Token经济学设计→社区治理→Web3时代的管理新范式"],
    },
    trace_newtech_quantum_basics: {
        title: "量子计算的基本概念",
        chain: ["量子计算→利用量子力学原理进行计算→量子比特qubit≠经典比特(0/1)→叠加态(同时是0和1)→量子纠缠(两个量子比特的关联超越空间)→量子并行性(指数级加速)", "量子比特vs经典比特→经典：n比特存1个n位数→量子：n比特表示2^n个状态同时→50量子比特=同时处理2^50≈1千万亿状态→指数级算力", "量子门→类似经典逻辑门(AND/OR)→但量子门可逆→Hadamard门(创建叠加态)→CNOT门(创建纠缠)→量子电路=量子门序列", "量子计算研究员→量子力学+线性代数+算法→需要博士级别知识→但理解基本概念是未来10年所有工程师的必修课"],
    },
    trace_newtech_quantum_hardware: {
        title: "量子计算的硬件实现",
        chain: ["超导量子比特→IBM·Google路线→约瑟夫森结+极低温(≈15mK·比太空还冷230倍)→稀释制冷机→优点：门速度快·可集成→缺点：需要极低温·相干时间短", "离子阱→IonQ·Quantinuum路线→激光囚禁离子→射频阱→优点：相干时间长·全连接→缺点：门速度慢·扩展难", "光量子→Xanadu·PsiQuantum路线→光子作为量子比特→室温操作→优点：不需要极低温·天然抗噪声→缺点：光子损耗·不可区分性", "量子霸权/量子优越性→Google Sycamore 2019→53量子比特·200秒完成超算1万年的任务→IBM反驳(经典算法可2.5天)→中国九章(光量子·玻色采样)→量子硬件竞赛全球进行中"],
    },
    trace_newtech_quantum_algo: {
        title: "量子算法",
        chain: ["Shor算法→1994 Peter Shor→大整数质因数分解→量子算法O(log³n)→经典算法指数级→直接威胁RSA加密(基于大数分解的困难性)→量子计算机足够大→所有RSA加密被破解", "Grover算法→1996 Lov Grover→无序搜索→量子O(√n)→经典O(n)→平方加速→对称加密(AES-256→等效128位安全)→需密钥加长", "量子算法vs经典算法→不是所有问题都能加速→NP完全问题量子也没法高效解→量子优势：代数问题(Shor)·搜索(Grover)·量子模拟(化学/材料)→经典优势：排序·调度·大部分日常计算", "后量子密码学PQC→抗量子攻击的加密→NIST标准2024→CRYSTALS-Kyber(公钥加密)·CRYSTALS-Dilithium(数字签名)→全球部署中→保护数据免受未来量子计算机威胁"],
    },
    trace_newtech_quantum_app: {
        title: "量子计算的应用前景",
        chain: ["药物研发→分子模拟(Molecule Simulation)→经典计算机无法精确模拟复杂分子(指数级复杂度)→量子计算机可精确模拟分子结构和反应路径→加速新药发现→个性化药物", "材料科学→催化剂设计→电池材料→超导体→量子模拟精准预测材料性质→节省实验室试错时间→新能源·碳中和的量子加速器", "金融→投资组合优化(大量变量·经典NP难)→风险分析蒙特卡罗→量子算法指数加速→JPMorgan·Goldman Sachs已设量子研究组", "量子计算研究员·量子软件工程师→Qiskit(IBM)·Cirq(Google)·PennyLane(Xanadu)→量子-经典混合算法(VQE·QAOA)→当前NISQ时代·有噪声中等规模量子→需要既懂量子又懂经典的人才"],
    },
    trace_newtech_edge_vs_cloud: {
        title: "边缘计算与云计算的对比",
        chain: ["云计算→数据中心集中处理→所有数据上传云端→优势：弹性伸缩·算力强大·运维简单→劣势：延迟高(几十ms到几百ms)·带宽成本·隐私风险", "边缘计算→数据在源头就近处理→优势：超低延迟(<1ms)·节省带宽(只上传结果)→隐私保护(原始数据不出本地)→实时决策→劣势：设备算力有限·运维分散·标准化不足", "云边协同→边缘做实时推理(毫秒级·过滤数据)→云做训练和深度分析(分钟级)→边缘=快思考·云=慢思考→最佳实践：摄像头边缘检测人脸→云端做识别比对", "物联网架构师·边缘计算工程师→5G+边缘=万物智能的基础→车联网·工业4.0·智慧城市→新兴赛道·人才缺口大"],
    },
    trace_newtech_mec: {
        title: "MEC多接入边缘计算",
        chain: ["MEC=Multi-access Edge Computing→ETSI标准→将计算存储能力下沉到移动网络边缘(基站侧)→运营商开放边缘节点→第三方应用部署在靠近用户的位置→超低延迟·高带宽·实时处理", "MEC架构：①MEC Host——部署在基站/汇聚点的服务器→②MEC Platform——中间件(服务注册·DNS·流量规则)→③MEC App——运行在边缘的应用程序→④编排器——管理和调度边缘资源", "MEC应用场景：①自动驾驶(车辆与边缘实时通信→毫秒级决策)→②AR/VR(边缘渲染降低终端算力需求)→③视频分析(边缘处理→云端聚合)→④工业IoT(工厂产线实时控制·延迟<1ms)", "MEC工程师→5G核心网+边缘平台(StarlingX·OpenNESS)→容器化部署(K8s on edge)→电信+IT跨界→运营商转型的战略方向"],
    },
    trace_newtech_iot_protocol: {
        title: "物联网协议",
        chain: ["MQTT=Message Queuing Telemetry Transport→发布/订阅模式→轻量级·低带宽·低功耗→适合传感器上报数据(温度→湿度→位置)→QoS三级(最多一次·至少一次·刚好一次)→IBM开发·现为OASIS标准", "CoAP=Constrained Application Protocol→类HTTP RESTful→UDP(比TCP轻)→请求/响应模型→适合受限设备(RAM<10KB)→支持资源观察Observe(订阅式推送)→IETF标准", "LoRaWAN=Long Range Wide Area Network→低功耗广域网→距离10-15km→电池寿命>10年→星型拓扑→适合农业·抄表·资产追踪→非运营商频段(免费)", "物联网协议选型：传感器上报→MQTT；受限RESTful→CoAP；远距离低功耗→LoRaWAN；高速近距→WiFi/蓝牙/BLE；工业→OPC-UA/Modbus→没有万能协议·只有最合适的协议"],
    },
    trace_newtech_digital_twin: {
        title: "数字孪生技术",
        chain: ["数字孪生=物理实体的数字镜像→实时数据同步(物理→虚拟)→双向交互(虚拟可控制物理)→全生命周期仿真→从设计→制造→运维→优化的闭环", "数字孪生三要素：①物理实体(飞机·工厂·城市)→②数字模型(3D+物理+行为规则)→③数据连接(传感器实时采集+历史数据+AI分析)→三者闭环·虚实映射", "应用场景：①制造业(西门子·GE·工厂孪生→优化产线·预测故障)→②城市管理(新加坡·雄安·城市数字孪生→模拟交通·灾害·能耗)→③医疗(心脏数字孪生→个性化手术预演)", "数字孪生工程师→IoT+3D建模+仿真→Unity/Unreal Engine(可视化)→AI+数据分析→智能制造·智慧城市的标配→复合型人才稀缺"],
    },
    trace_newtech_llm: {
        title: "大语言模型与ChatGPT原理",
        chain: ["LLM=Large Language Model→海量文本训练(万亿token)→Transformer架构→自注意力Self-Attention→预测下一个词(Next Token Prediction)→参数规模惊人(GPT-4≈1.76万亿参数)", "ChatGPT训练三步：①预训练Pre-training→海量语料·无监督·学习语言规律→②监督微调SFT→人类标注高质量问答→学会对话格式→③RLHF人类反馈强化学习→人类对回答打分→奖励模型→PPO策略优化→对齐人类偏好", "涌现能力Emergence→规模足够大后→模型突然展现出训练中没有的能力→推理·编程·翻译·创作→'量变引发质变'→大模型的魔法时刻", "AI应用开发工程师→Prompt Engineering·Fine-tuning→RAG检索增强生成→LangChain框架→基于LLM构建应用→当前最热的就业方向"],
    },
    trace_newtech_multimodal: {
        title: "多模态AI",
        chain: ["多模态AI→不只理解文字→还能理解图像·视频·音频→跨模态理解和生成→机器'看''听''读'结合→接近人类多感官认知", "文生图→DALL·E 3·Midjourney·Stable Diffusion→输入文字描述→生成对应图像→扩散模型Diffusion Model(逐步去噪)→ControlNet(精确控制构图)→创意产业革命", "文生视频→Sora(OpenAI 2024)→输入文字→生成长达60秒高清视频→物理世界理解·时间一致性→Runway Gen-2·Pika→视频制作范式变革", "多模态AI研究员→计算机视觉+自然语言处理+生成模型→跨模态对齐(CLIP)→具身智能Embodied AI→未来AI的核心方向"],
    },
    trace_newtech_ai_app: {
        title: "AI在医疗、自动驾驶中的应用",
        chain: ["医疗AI→医学影像诊断(CT·MRI·X光→AI辅助筛查·准确率超过初级医生)→药物发现(分子生成·靶点预测)→病理分析(全切片数字化·AI定位病变区域)→个性化诊疗(基因组学+AI→精准用药)", "自动驾驶→感知(摄像头+激光雷达+毫米波雷达→多传感器融合)→定位(高精地图+IMU+GNSS)→规划(路径·行为·运动)→控制(转向·油门·制动)→端到端(E2E)vs模块化两条路线", "L0-L5级别→L0无自动化→L1辅助(ACC/LKA)→L2部分(L2+高速NOA)→L3有条件(特定场景自动驾驶)→L4高度(限定区域无人驾驶)→L5完全(任何地方·任何条件)→当前最高量产L3(奔驰)", "AI+行业融合→医疗AI·自动驾驶·工业AI→不只懂AI·更要懂行业→AI+领域专家=最值钱的复合型人才"],
    },
    trace_newtech_ai_ethics: {
        title: "AI伦理与安全对齐",
        chain: ["AI伦理→公平性Fairness(算法不能歧视)→透明度Transparency(决策可解释)→问责Accountability(谁为AI的错误负责)→隐私Privacy(数据权利)→AI不应加剧社会不平等", "安全对齐Alignment→确保AI的行为与人类价值观一致→AI不追求错误目标(回形针最大化问题)→关键挑战：价值观对齐·回报建模·可扩展监督→OpenAI Superalignment团队(已解散·问题未解决)", "AI幻觉Hallucination→模型生成的内容看似合理但实际错误→引用不存在的论文·虚构数据→缓解方案：RAG(检索验证)·自我一致性·人工复核→不能盲目信任AI", "AI治理工程师·AI审计→EU AI Act(全球首个AI法规)→AI红队测试→AI伦理审查委员会→未来每一家AI公司都必须标配的岗位"],
    },
    trace_newtech_6g: {
        title: "6G通信技术展望",
        chain: ["6G=第六代移动通信→预计2030年商用→核心愿景：万物智联·数字孪生·泛在智能→关键指标：峰值速率1Tbps(5G的100倍)→时延0.1ms(5G的1/10)→连接密度10⁷/km²", "6G关键技术：①太赫兹通信(100GHz-10THz·超宽带宽)→②AI原生网络(网络自优化·自愈)→③空天地一体化(卫星+高空平台+地面→全球无死角覆盖)→④通感一体化ISAC(通信+感知融合)", "6G应用场景：全息通信(3D全息视频通话)→触觉互联网(远程手术·远程操控)→数字孪生世界(实时同步物理世界)→脑机接口的高带宽传输通道", "6G研究员·通信标准工程师→3GPP标准制定→从5G到6G的十年演进→通信·AI·感知三维融合→跨学科研究黄金期"],
    },
    trace_newtech_bci: {
        title: "脑机接口基本原理",
        chain: ["BCI=Brain-Computer Interface→在脑与外部设备之间建立直接通信通道→读取大脑信号(脑电图EEG/皮层脑电图ECoG/植入式电极)→解码意图→控制外部设备→不依赖肌肉和神经", "Neuralink→Elon Musk的脑机接口公司→植入式柔性电极(>1000个电极)→手术机器人植入(微米级精度)→动物实验成功(猴子玩Pong·猪脑信号)→2024获FDA批准人体试验→瘫痪患者用意念控制光标", "非侵入式vs侵入式→非侵入(头戴式EEG·安全但信号噪声大)→半侵入(ECoG硬膜外·折中)→侵入式(植入皮层·高分辨率但需手术)→脑机接口的格林威治问题(高分辨率vs安全)", "脑机接口工程师→神经科学+信号处理+机器学习→实时解码算法→医疗康复(瘫痪·ALS·脑卒中)→未来人机交互的终极形态"],
    },
    trace_newtech_spatial: {
        title: "空间计算与Apple Vision Pro",
        chain: ["空间计算Spatial Computing→数字内容与现实世界的三维融合→用户通过手势·眼动·语音与虚拟物体交互→不只是VR头显→而是'空间操作系统'→Apple Vision Pro 2024年定义行业标杆", "Vision Pro核心技术：①Micro-OLED→双眼2300万像素(每眼>4K)→②M2+R1双芯片→R1处理12路摄像头+5路传感器→12ms光子到光子延迟→③Optic ID虹膜识别→④EyeSight外屏显示用户眼睛", "空间计算≠VR→VR是封闭虚拟世界→空间计算是叠加虚拟到现实(混合现实MR)→苹果叫空间计算=不只是技术·更是交互范式→从GUI→触控→空间→人机交互第三纪元", "空间计算开发者→visionOS(SwiftUI+RealityKit)→ARKit(iOS)→Unity(Vision Pro支持)→空间UI设计(不同于2D屏幕)→下一代应用生态的先驱"],
    },
    trace_newtech_metaverse: {
        title: "元宇宙的概念与技术栈",
        chain: ["元宇宙Metaverse=持久化·实时·3D虚拟世界→由无数虚拟空间互联互通→数字身份·社交·经济构成完整虚拟社会→《雪崩》1992年提出→2021 Meta改名引爆概念→现在的冷静期是技术沉淀期", "元宇宙技术栈七层：①基础设施(5G/6G·WiFi 7·云)→②人机交互(VR/AR·脑机接口·触觉手套)→③去中心化(区块链·NFT·DAO)→④空间计算(3D引擎·空间映射)→⑤创作者经济(设计工具·资产市场)→⑥发现(广告·社交·内容分发)→⑦体验(游戏·社交·购物·办公)→七层缺一不可", "元宇宙不等于Meta→Meta押注最大·但路线争议→Roblox(游戏+社交·UGC创作者)→Decentraland(区块链+虚拟地产)→Fortnite(虚拟演唱会·品牌跨界)→各路线殊途同归", "元宇宙产品经理·XR体验设计师→3D交互设计·虚拟经济设计→不同于2D产品的全新思维→谁能定义空间体验标准·谁就定义下一代互联网"],
    },
};
Object.assign(knowledgeTraceData, newtechTraceData);

// ========== 马克思主义基本原理 溯源链条数据 ==========
var marxTraceData = {
    trace_marx_philosophy_basic: { title: "哲学的基本问题——思维与存在的关系", chain: ["哲学的基本问题=思维和存在的关系问题→谁决定谁→唯物主义(物质第一性)→唯心主义(意识第一性)→世界观决定方法论→哲学立场影响学术研究·人生选择·政策制定","思维与存在→认识论的根本出发点→从实际出发(物质)→还是从观念出发(精神)→大学课堂上讨论的所有问题最终都回到这个原点→「认识你自己」从认识思维与存在关系开始","唯物主义→科学研究的哲学基础→自然科学的对象是客观物质世界→不被主观偏见误导→实事求是→一切从实际出发→科学精神·工程实践"] },
    trace_marx_material_view: { title: "物质观——世界统一于物质", chain: ["物质是不依赖于人的意识而存在→能为人的意识所反映的客观实在→世界是物质的世界→世界的统一性在于它的物质性→「不是神创造了世界·也不是理念产生了世界」","物质观→一切从实际出发→调查研究→不唯书不唯上只唯实→实事求是的思想路线→做决策不是拍脑袋·是看事实→科学决策·工程实践","世界统一于物质→自然规律客观存在→科学探索就是发现客观规律→技术应用就是利用客观规律→尊重科学·尊重规律→敬畏自然"] },
    trace_marx_dialectics: { title: "唯物辩证法——联系与发展", chain: ["唯物辩证法=联系的·发展的·全面的观点看世界→与形而上学(孤立·静止·片面)对立→世界是一个普遍联系的整体→蝴蝶效应·系统思维→「一根链条决定一个水桶的容量→最短的木板定义了水桶」","联系→万物相互依存相互制约→A影响B·B反作用于A→普遍联系→经济全球化·供应链·生态系统→孤立思维=错误的开始→系统思维=解决复杂问题的基础","发展→新事物不断产生·旧事物不断灭亡→新事物不可战胜→「山重水复疑无路·柳暗花明又一村」→发展是前进的·上升的运动→互联网取代传统媒体·新能源取代化石能源→变革创新"] },
    trace_marx_contradiction: { title: "对立统一规律", chain: ["对立统一规律=矛盾是事物发展的根本动力→矛盾双方既对立又统一→矛盾普遍性(矛盾无处不在无时不有)→矛盾特殊性(具体问题具体分析)→「马克思主义活的灵魂=具体地分析具体的情况」","矛盾分析法→发现矛盾→分析矛盾→解决矛盾→问题意识→大学生用矛盾分析法分析学习·就业·人生选择→承认矛盾才能进步→掩盖矛盾=问题恶性循环","主要矛盾和次要矛盾→抓主要矛盾→「牵牛要牵牛鼻子」→改革开放初期·主要矛盾=人民日益增长的物质文化需要同落后生产的矛盾→以经济建设为中心→管理决策中抓住关键问题"] },
    trace_marx_quantity_quality: { title: "量变质变规律与否定之否定规律", chain: ["量变质变规律→量变是质变的必要准备→质变是量变的必然结果→「水滴石穿·绳锯木断」→每天学习1小时→积累3000小时→从入门到专家→坚持的力量→「不积跬步·无以至千里」","否定之否定规律→肯定→否定→否定之否定(新的肯定)→螺旋式上升·波浪式前进→事物在更高层次上回归→「看山是山→看山不是山→看山还是山」→学习中的认知升级→技术创新中的迭代进化","质变→飞跃·革命→「压垮骆驼的最后一根稻草」→社会革命→科技革命→范式转换→抓住时机促成飞跃→同时尊重量变的长期积累"] },
    trace_marx_practice: { title: "实践是认识的基础", chain: ["实践是认识的来源→没有实践就没有认识→「你要知道梨子的滋味·就得亲口尝一尝」→做中学·学中做→编程不是看书学会的·是敲代码敲会的→「纸上得来终觉浅·绝知此事要躬行」","实践是认识发展的动力→问题从实践中来→答案也回到实践中去→遇到真问题才会产生真认识→项目的需要倒逼学习→实践的深度决定认识的深度","实践是检验认识真理性的唯一标准→行不行·试过才知道→理论对不对·实践来检验→「是骡子是马拉出来遛遛」→科学实验→产品测试→市场验证→知行合一"] },
    trace_marx_cognition_process: { title: "认识的辩证过程——感性认识到理性认识", chain: ["感性认识→通过感官获得→表象·外部联系·片面→看到的是「苹果红了·树叶黄了」→感性认识是认识的初级阶段→丰富而具体→但限于现象层面","理性认识→通过思维加工→概念·判断·推理→本质·内部联系·规律→「万有引力=不只是苹果落地·是一切物体间的吸引」→从现象到本质的飞跃=批判性思维·科学抽象","感性到理性的飞跃→两个条件：①获得丰富且合乎实际的感性材料→②运用科学思维方法加工(去粗取精·去伪存真·由此及彼·由表及里)→「大数据不加工只是噪音→加工整理后才是知识」→从观察事实到理论发现"] },
    trace_marx_truth: { title: "真理的客观性与检验标准", chain: ["真理=主观对客观的正确反映→真理的内容是客观的→真理只有一个→真理面前人人平等→「地球绕着太阳转·不是谁能争论改变的事实」→科学精神=尊重事实·不服从权威","实践是检验真理的唯一标准→1978年「真理标准问题大讨论」→解放思想·实事求是→开启改革开放→理论不能自封为标准→只有实践能最终裁决","真理的绝对性和相对性→任何真理都是绝对和相对的统一→今日的科学可能是明日的局限→「牛顿力学不是错了·是在一定范围内正确」→保持开放·不僵化→科学的进步=不断逼近绝对真理"] },
    trace_marx_truth_value: { title: "真理与价值的辩证统一", chain: ["真理尺度=客观规律→「能不能做」→技术上可行不可行→科学是什么→氢气+氧气=水","价值尺度=人的需要→「该不该做」→对人有好处还是有危害→人文关怀·伦理考量→原子能可以发电·也可以造原子弹→科学必须加上价值判断","真理与价值的统一→既要符合规律·又要造福人类→真善美的统一→科技向善→「科学探索没有禁区·但技术应用有禁区」→AI发展必须在伦理框架内→技术伦理·工程师责任"] },
    trace_marx_social_being: { title: "社会存在与社会意识", chain: ["社会存在=社会生活的物质方面→地理环境·人口因素·生产方式→社会存在决定社会意识→经济基础变了·思想也要变→互联网时代产生互联网文化·网红经济·线上社交","社会意识的相对独立性→社会意识可能超前或落后于社会存在→「经济基础已经变了·旧思想还会作祟」→先进的意识可以引领社会变革→启蒙运动先于工业革命→思想解放推动社会进步→「观念的水位」","社会存在与社会意识→理解社会的基本框架→文化自信·不是凭空自信·是建立在国家发展的物质基础上→理解当代中国的思想变迁→从物质基础出发"] },
    trace_marx_productivity: { title: "生产力与生产关系的矛盾运动", chain: ["生产力=人类改造自然获取物质生活资料的能力→劳动者+劳动资料(工具)+劳动对象→「人+工具+原材料」→科学技术是第一生产力→技术革命→生产力飞跃","生产关系=生产过程中结成的人与人的关系→生产资料归谁所有→分配关系→「谁掌握生产资料·谁说了算」→生产关系一定要适合生产力状况→「鞋合不合适·只有脚知道」","生产力→生产关系→矛盾运动→技术变了·生产关系必须调整→工业革命→资本主义取代封建主义→信息革命→平台经济·共享经济→进行中的数字化转型→理解技术变革的社会影响"] },
    trace_marx_base_superstructure: { title: "经济基础与上层建筑", chain: ["经济基础=生产关系的总和→生产关系的各项制度→经济基础决定上层建筑→「经济是地基·上层建筑是房子」→经济改革→制度变革→法律·政治·意识形态随之变化","上层建筑=占统治地位的政治·法律·意识形态→反作用于经济基础→保护·巩固或瓦解经济基础→「好制度促进经济·坏制度阻碍经济」→制度设计服务于经济发展","当代中国→社会主义市场经济→以公有制为主体·多种所有制共同发展→中国特色社会主义法律体系→意识形态工作→理解中国制度设计的理论基础→改革永远在路上"] },
    trace_marx_social_form: { title: "社会形态更替的一般规律", chain: ["社会形态=经济基础+上层建筑的统一体→有具体的·历史的性质→原始社会→奴隶社会→封建社会→资本主义社会→共产主义社会(社会主义是第一阶段)→五种社会形态依次演进","社会形态更替是自然历史过程→生产力发展推动生产关系变革→生产关系变革带来社会形态更替→不以人的意志为转移→「生产关系不适合生产力时→社会革命的时代就要到来」","中国跨越资本主义制度→在半殖民地半封建基础上进入社会主义→特殊性与一般性的统一→中国特色社会主义=马克思主义基本原理+中国具体实际+中华优秀传统文化→理解中国道路的选择"] },
    trace_marx_people: { title: "人民群众在历史发展中的决定作用", chain: ["人民群众=以劳动群众为主体→占社会人口绝大多数的社会力量→人民群众是历史的创造者→不是英雄创造历史·是人民创造历史→「人民·只有人民·才是创造世界历史的动力」","群众路线=一切为了群众·一切依靠群众→从群众中来·到群众中去→把党的正确主张变为群众的自觉行动→「了解人民需要什么·帮助人民实现愿望」→公共政策制定·社会治理的根本方法","以人民为中心→发展为了人民·发展依靠人民·发展成果由人民共享→全面建成小康社会(2020)到共同富裕→「江山就是人民·人民就是江山」→个人价值=服务人民实现自我"] },
    trace_marx_commodity: { title: "商品经济的产生与发展", chain: ["商品=用来交换的劳动产品→商品二因素：①使用价值(物品的有用性·质)→②价值(一般人类劳动的凝结·量)→「一瓶水=渴了喝(使用价值)=花了2块钱买的(价值)」→同一商品=使用价值和价值的统一体","商品经济产生条件：①社会分工(你种粮·我织布→需要交换)→②生产资料私有制(各自有→不能白拿)→商品交换→货币出现→「最初的以物易物到用贝壳·金银·纸币→数字支付」→市场机制→价格信号指导生产","商品经济到市场经济→从简单的商品交换→到要素市场(劳动力·资本·土地)→价值规律→看不见的手→价格围绕价值上下波动→供过于求价格降·供不应求价格升→稀缺→配置效率→理解市场经济"] },
    trace_marx_labor_value: { title: "价值规律——劳动价值论", chain: ["劳动价值论=商品的价值量由生产该商品的社会必要劳动时间决定→「不是你家做鞋多费时间就多值钱·是社会平均工时决定」→社会必要劳动时间→效率=减少个别劳动时间→获得超额价值→竞争驱动技术进步","抽象劳动vs具体劳动→具体劳动=裁缝裁剪布料=创造使用价值→抽象劳动=一般人类劳动力的耗费=创造价值→「不同劳动的共同本质=都在消耗人的脑力和体力」→价值来源于抽象劳动","价值规律→价格围绕价值波动→供不应求=价格高于价值(生产者涌入→供过于求=价格低于价值(生产者退出→新均衡→「无形的手指挥着看不见的市场」→价格机制·竞争机制·供求机制"] },
    trace_marx_surplus_value: { title: "剩余价值理论——资本家如何赚钱", chain: ["剩余价值=工人在剩余劳动时间里创造的价值→被资本家无偿占有的部分→工人劳动时间=必要劳动时间(创造工资)+剩余劳动时间(创造利润)→「你工作8小时·可能3小时为自己打工·5小时为公司免费创造价值」","绝对剩余价值=延长工作日(加班)→相对剩余价值=提高劳动生产率(技术升级·管理优化)→超额剩余价值=率先使用新技术→单个企业获得超额利润→技术红利","剥削不是道德评价=经济事实→「老板说行情不好·降工资→利润不减反增→因为即使产品价格下降·劳动力再生产成本在下降·工资可以更低」→理解劳资关系→市场经济中的定价与利润→经济学·商业分析"] },
    trace_marx_capital_accumulation: { title: "资本积累与资本主义基本矛盾", chain: ["资本积累=剩余价值的资本化→把赚的一部分再投入扩大再生产→资本愈滚愈大→「原始积累=圈地运动·殖民掠夺」→现代积累=市场竞争淘汰小企业→大鱼吃小鱼","资本有机构成提高=c/v→不变资本c=机器·原材料→可变资本v=劳动力→技术进步→机器取代人→资本有机构成提高→利润率下降倾向→资本必须不断扩大·寻找新市场→内在冲动不可避免","资本主义基本矛盾=生产社会化与生产资料私人占有之间的矛盾→现代大企业→生产高度社会化(全球供应链)→但所有权是私人的→矛盾=①个别企业有计划·整个社会无计划→②生产无限扩大vs人民购买力相对缩小→生产过剩→埋下经济危机的根源"] },
    trace_marx_economic_crisis: { title: "经济危机与资本主义的历史局限性", chain: ["经济危机的本质=生产相对过剩→不是生产真的太多了·是广大劳动者买不起→「谷贱伤农·丰产不丰收→牛奶倒河里·不是因为不饿→是买不起」→社会化大生产+私有制占有→周期性发作→1825年英国首次爆发","经济危机周期=危机→萧条→复苏→高涨→再危机→每隔数年→库存出清·过剩产能淘汰→重新积累矛盾→「资本主义像一台发动机→必须持续烧'危机'作为燃料」→2008年金融危机·2020年疫情冲击→政府干预→凯恩斯主义→但只能延缓无法根除","资本主义的历史局限性→它创造了前所未有的生产力→但终将被更高级的制度取代→「资产阶级锻造了置自身于死地的武器→和将要运用这种武器的人——现代工人阶级」→历史辩证法→资本主义不是终点→是人类必经的阶段"] },
    trace_marx_utopian_to_scientific: { title: "社会主义从空想到科学的发展", chain: ["空想社会主义(圣西门·傅立叶·欧文)→抨击资本主义→但只从道义和头脑设计理想社会→空想实验失败(欧文·新和谐公社)→没有找到实现理想的物质力量→「好心不一定办好事」","科学社会主义的两大基石→①唯物史观(历史发展的根本动力是生产力→社会变革不是哪个人突然的灵感·是生产力发展的必然要求)→②剩余价值学说(揭示了资本主义不公的根源→剥削的本质→为什么必须以社会主义取代它)","恩格斯《社会主义从空想到科学的发展》→1880→「社会主义不再是某个天才头脑的偶然发现·而是两大科学发现得出的必然结论」→工人阶级的历史使命=资本主义的掘墓人·新社会的建设者"] },
    trace_marx_october_revolution: { title: "十月革命与社会主义制度的建立", chain: ["1917年11月7日(俄历10月25日)→列宁领导的布尔什维克武装起义→占领冬宫→全部政权归苏维埃→世界第一个社会主义国家诞生→「十月革命一声炮响·给我们送来了马克思列宁主义」","十月革命的意义→①开辟人类历史新纪元→②打破了资本主义一统天下的局面→③鼓舞了殖民地半殖民地民族解放运动→④证明了社会主义可以从理论变成现实→社会主义从'可能'变为'现实'","列宁主义=帝国主义时代的马克思主义→帝国主义是资本主义的最高阶段→垄断必然导致腐朽→薄弱环节→一国可以首先取得社会主义胜利→突破多国同时胜利的旧论→理论创新→因地制宜"] },
    trace_marx_chinese_socialism: { title: "中国特色社会主义的探索", chain: ["1949新中国成立→1956三大改造→确立社会主义基本制度→为当代中国一切发展进步奠定了根本政治前提和制度基础","1978十一届三中全会→改革开放→邓小平：贫穷不是社会主义→摸着石头过河→发展才是硬道理→经济特区→社会主义市场经济→「黑猫白猫·抓住老鼠就是好猫」→从站起来到富起来","新时代→十八大以来→习近平新时代中国特色社会主义思想→从富起来到强起来→全面深化改革→全面依法治国→全面从严治党→全面小康(2020)→共同富裕→中国式现代化→制度自信·文化自信"] },
    trace_marx_primary_stage: { title: "社会主义初级阶段理论", chain: ["社会主义初级阶段=我国进入社会主义时生产力落后于发达国家→必须经历一个相当长的初级阶段→实现工业化和经济的社会化·市场化·现代化→至少100年(1956-21世纪中叶)","基本路线=一个中心·两个基本点→以经济建设为中心→坚持四项基本原则·坚持改革开放→「以经济建设为中心是兴国之要·四项基本原则是立国之本·改革开放是强国之路」","主要矛盾(十九大后)=人民日益增长的美好生活需要和不平衡不充分的发展之间的矛盾→从「有没有」到「好不好」→高质量发展→共同富裕→理解当前所有政策的钥匙"] },
    trace_marx_communism_features: { title: "共产主义的基本特征", chain: ["共产主义=①物质财富极大丰富→生产力高度发达→社会产品极大丰富→人的劳动时间极大缩短→「物质匮乏是大多数社会冲突的根源→消灭匮乏=消灭了争夺→②消费资料按需分配→不再按劳分配→「各尽所能·按需分配」→人不再被物质所奴役","③社会关系高度和谐→没有阶级·没有国家·没有战争→三大差别消失(工农·城乡·脑体)→人与人从互害变成了互助→「对人统治→对物管理」","④每个人自由而全面的发展→人从必然王国进入自由王国→「上午打猎·下午钓鱼·晚上从事批判→但不是猎户·渔夫·批判家」→劳动从谋生手段变成第一需要→「做自己喜欢的事·不是被迫的苦役」→人的自由解放"] },
    trace_marx_transition: { title: "从社会主义到共产主义的过渡", chain: ["社会主义到共产主义是长期过程→共产主义的到来是必然的→但不等于自然发生·需要一代又一代的不懈奋斗→社会主义社会不断发展→最终达到共产主义→不是一朝一夕→也许是几个世纪","过渡条件→①生产力极大提高→科技革命→人工智能·生物技术·新能源→彻底解决物质匮乏→②人的觉悟极大提高→教育全面普及→精神文明→③国际条件→和平与发展→全球化协作→人类命运共同体","远大理想(共产主义)+共同理想(中国特色社会主义)→党的最高理想和最终目标是实现共产主义→社会主义=共产主义的低级阶段→我们正在建设中→「不因道路遥远而放弃理想·不因理想宏达而忽视当下"] },
    trace_marx_communism_significance: { title: "共产主义理想的现实意义", chain: ["共产主义理想的现实意义→①给我们一个方向→一个人生没有方向就会迷茫→一个社会没有方向就会迷失→「共产主义=灯塔→不是马上能抵达·但指引方向」→②给我们一个标准→背离共产主义目标的就是坏的政策·接近的就是好的","大学生为什么需要共产主义理想→①提升精神境界→超越个人主义·功利主义→找到人生的更高意义→②培养社会责任→「真正的幸福不是拥有更多·是让更多人过更好」→③指导职业选择→选择对社会贡献更大的工作→技术向善","远大理想·共同理想·个人理想三者统一→个人理想融入共同理想→共同理想汇聚成远大理想→「中国梦=每个人的梦的合集」→「中华民族伟大复兴的中国梦·归根到底是人民的梦」→理想的力量=相信然后去实现"] }
};
Object.assign(knowledgeTraceData, marxTraceData);

// ========== 军事理论 溯源链条数据 ==========
var militaryTraceData = {
    trace_military_defense_concept: { title: '国防的含义与类型', chain: ['国防=国家为防备和抵抗侵略·制止武装颠覆·保卫国家主权统一领土完整和安全所进行的军事活动→国防四大类型：自卫型(中国)→联盟型(NATO)→中立型(瑞士)→扩张型→中国坚持积极防御·永不称霸·不首先使用核武器','国防≠军队的事=全民的事→强大的国防=强大的军队+强大的经济+强大的科技+全民的国防意识→「国无防不立·民无兵不安」→国防是国家安全的基本保障→大学生=国防的后备力量','现代国防=综合国力竞争→不仅是军事对抗→更是经济·科技·外交·信息的综合较量→经济=国防的物质基础→科技=国防的核心驱动力→人才=国防的第一资源'] },
    trace_military_defense_history: { title: '中国国防历史——从古代长城到现代国防', chain: ['古代国防→从秦长城·汉唐边疆到明清海防→中华民族以筑城防御为主要方式→冷兵器时代→弓箭·刀枪·城墙→「万里长城永不倒」=防御性国防文化的象征','近代国防(1840-1949)→鸦片战争打破闭关锁国→西方列强坚船利炮→中国有国无防·任人宰割→割地赔款·丧权辱国→「落后就要挨打」→百年屈辱史=国防衰败史→从「天朝上国」到任人宰割→国防意识觉醒','现代国防(1949至今)→抗美援朝打出军威国威→两弹一星挺起民族脊梁→改革开放后国防现代化加速→新时代强军目标→航母·五代机·北斗·高超音速武器→从跟跑到并跑到领跑→中国国防进入世界前列'] },
    trace_military_defense_policy: { title: '中国的国防政策（积极防御）', chain: ['积极防御=防御中有进攻·持久中有速决→不是被动挨打→「人不犯我·我不犯人·人若犯我·我必犯人」→自卫反击战→维护国家核心利益→不首先使用核武器→核力量维持在国家安全需要的最低水平','中国国防政策的基本原则→①维护国家主权统一领土完整→②坚持中国共产党对国防的领导→③国防建设与经济建设协调发展→④独立自主·自力更生→⑤军民结合·平战结合→绝不走穷兵黩武的路·也绝不允许任何一寸领土被分裂','积极防御vs消极防御→消极防御=只防御不反击→积极防御=战略上防御·战役战斗上进攻→「最好的防守是进攻」→防御性国防=不侵略别国≠放弃反击权→中国军事力量的增长=维护和平的力量的增长'] },
    trace_military_mobilization: { title: '国防动员与国防教育', chain: ['国防动员=国家为应对战争或其他安全威胁→统一调动人力·物力·财力→武装力量动员+国民经济动员+科技动员+交通动员+人民防空→战时转产→民用工厂生产军用物资→「全国一盘棋」→国防动员能力=国家战略能力的核心','国防教育=增强全民国防意识的基本途径→《国防教育法》(2001)→学校国防教育是全民国防教育的基础→大学生军事训练+军事理论课→「国防教育从娃娃抓起」→培养爱国主义精神→强化忧患意识→「国虽大·好战必亡·天下虽安·忘战必危」','大学生与国防动员→知识青年是国防动员的优质资源→高技术战争需要高素质人才→大学生参军入伍=政策优待+人生锻炼→参与国防科研=技术报国→履行国防义务=服兵役+参加民兵组织+接受国防教育→「保家卫国·人人有责」'] },
    trace_military_citizen_duty: { title: '公民的国防义务与权利', chain: ['公民国防义务→①服兵役义务(年满18周岁)→②接受国防教育义务→③保护国防设施义务→④保守国防秘密义务→⑤协助国防活动义务→⑥不得损害国防利益→「当兵是义务·也是光荣」→逃兵役=违法→拒服兵役=纳入失信名单','公民国防权利→①对国防提出建议的权利→②制止危害国防行为并获得保护的权利→③国防活动中的经济损失可获得补偿→④军人及家属享受优待抚恤→⑤退役军人享受就业安置→「保家卫国的人·全社会都尊重」','大学生与国防→大学生入伍保留学籍→退役后可复学·考研加分→大学生直招军官→国防生·军校生→每个人都有适合自己的参军方式→「携笔从戎·绽放青春」→把个人理想融入强军事业'] },

    trace_military_sun_tzu: { title: '中国古代军事思想——《孙子兵法》', chain: ['《孙子兵法》=孙武著·春秋末期→世界现存最古老·最有影响的军事理论著作→共13篇→核心思想：①「兵者·国之大事·死生之地·存亡之道·不可不察也」→②「不战而屈人之兵」=最高境界→③「知己知彼·百战不殆」→④「上兵伐谋·其次伐交·其次伐兵·其下攻城」','《孙子兵法》的核心战略→①慎战思想=战争不是儿戏·不可轻易用兵→②全胜思想=最好是不打就赢→③先胜思想=先让自己立于不败之地再找敌人破绽→④谋略思想=伐谋>伐交>伐兵>攻城→用最小代价取得最大胜利','《孙子兵法》的现代应用→不仅用于军事→商业竞争·体育竞技·职场博弈→「知己知彼」=信息收集→「避实击虚」=差异化竞争→「以正合·以奇胜」=创新制胜→「兵无常势·水无常形」=灵活应变→两千年前的智慧今天依然发光'] },
    trace_military_mao: { title: '毛泽东军事思想', chain: ['毛泽东军事思想=马克思主义军事理论与中国革命战争实践相结合的产物→核心内容：①人民战争思想(战争的伟力之最深厚的根源存在于民众之中)→②人民军队思想(党指挥枪→支部建在连上→三大纪律八项注意)→③人民战争的战略战术(游击战十六字诀：敌进我退·敌驻我扰·敌疲我打·敌退我追)','毛泽东军事思想的核心精髓→①战争观=战争是政治的继续→正义战争必胜→②军事辩证法=战略上藐视敌人·战术上重视敌人→全局与局部·主观与客观·强与弱的转化→③歼灭战思想=伤其十指不如断其一指→集中优势兵力各个歼灭敌人→不打无准备之仗','毛泽东军事思想的历史地位→指导中国革命战争取得胜利(土地革命·抗日·解放)→指导抗美援朝打出军威国威→指导对印对苏自卫反击→丰富发展了马克思主义军事理论→是世界军事思想宝库的瑰宝→第三世界国家民族解放运动的指导思想'] },
    trace_military_deng: { title: '邓小平新时期军队建设思想', chain: ['邓小平军队建设思想的核心→①军队要服从整个国家建设大局→「军队要忍耐」→经济建设是大局→军队建设要在大局下行动→②建设强大的现代化正规化革命军队→革命化是根本·现代化是中心·正规化是保证→③质量建设→走精兵之路→百万大裁军(1985)→「兵贵精不贵多」','邓小平军队建设思想的关键论断→①世界大战有可能推迟甚至避免→和平与发展是时代主题→军队建设从临战状态转到和平建设轨道→②军队要「搞现代化·学习科学文化」→科技强军→③军队整顿→克服「肿·散·骄·奢·惰」→恢复和发扬优良传统','邓小平军队建设思想的深远影响→开创了中国特色精兵之路→政治合格·军事过硬·作风优良·纪律严明·保障有力→为后来的军委主席负责制·强军目标奠定了基础→历史贡献=在和平年代保持军队战斗力并稳步推进现代化'] },
    trace_military_xi: { title: '习近平强军思想——党在新时代的强军目标', chain: ['习近平强军思想的核心→党在新时代的强军目标=建设一支听党指挥·能打胜仗·作风优良的人民军队·把人民军队全面建成世界一流军队→①听党指挥是灵魂→党对军队的绝对领导是永远不变的军魂→②能打胜仗是核心→军队首先是一个战斗队→一切建设和工作向能打仗·打胜仗聚焦→③作风优良是保证→保持人民军队本色','强军布局→①政治建军→古田全军政治工作会议(2014)→把四个带根本性东西立起来→②改革强军→军区改战区→陆军领导机构·火箭军·战略支援部队→军委管总·战区主战·军种主建→③科技强军→创新驱动→人工智能·无人系统→④人才强军→三位一体新型军事人才培养体系→⑤依法治军→中国特色军事法治体系','强军路径→到2027年实现建军一百年奋斗目标→到2035年基本实现国防和军队现代化→到本世纪中叶全面建成世界一流军队→「强国必须强军·军强才能国安」→国防和军队现代化=中国式现代化的重要组成部分→强军不是要称霸→是维护国家主权和领土完整·维护世界和平'] },

    trace_military_war_concept: { title: '战争的基本概念与分类', chain: ['战争的定义→克劳塞维茨：战争是政治的继续→是交战双方为达成政治目的而进行的武装对抗→战争本质=政治的继续·是流血的政治→战争的根源=私有制和阶级→帝国主义是现代战争根源','战争分类→①按规模：全面战争>局部战争>武装冲突→②按手段：常规战争·核战争·生化战争→③按性质：正义战争(反侵略·民族解放)vs非正义战争(侵略·殖民)→④按技术：冷兵器·热兵器·机械化·信息化战争→⑤按空间：陆战·海战·空战·太空战·网电空间战→现代战争形态进入信息化·智能化','对战争的态度→中国坚持和平发展道路→反对一切形式的霸权主义和强权政治→但绝不放弃维护国家主权和领土完整的正当权利→不惹事·但也不怕事→和平不是求来的·是实力换来的→能战方能止战·准备打才可能不必打'] },
    trace_military_war_evolution: { title: '现代战争的演变——机械化到信息化', chain: ['机械化战争(20世纪初-1990年代)→以坦克·飞机·航母为核心平台→追求火力·机动·防护→集群作战→大纵深突击→两场世界大战是典型→「钢铁洪流+狂轰滥炸」=大规模消耗战→海湾战争(1991)标志着机械化战争向信息化战争转型','信息化战争(1990年代至今)→以信息系统为支撑→精确打击·网络中心战→核心变化：从「消耗战」到「瘫痪战」→不是消灭敌人·是瘫痪敌人的指挥控制系统→从杀伤力到信息力→「发现即摧毁」→传感器+通信网+精确弹药+指挥控制=杀伤链','智能化战争(未来趋势)→人工智能·大数据·云计算应用于作战→无人系统集群→认知战→决策优势→「算法战」=谁的计算更快更准→人机协同→从信息化到智能化→未来战争=OODA循环(观察·判断·决策·行动)超高速运转'] },
    trace_military_info_warfare: { title: '信息化战争的基本特征', chain: ['信息化战争六大特征→①信息主导=信息成为战斗力的核心要素→「知彼知己」从理想变成可能→战场透明化→②精确打击=精确制导弹药→圆概率误差(CEP)以米计→从「覆盖式轰炸」到「手术刀式打击」','信息化战争特征(续)→③体系对抗=不是平台对平台的单挑→是系统对系统的对抗→C4ISR系统(指挥·控制·通信·计算机·情报·监视·侦察)→④快速反应=OODA循环加速→谁更快完成循环谁就掌握主动权→「快鱼吃慢鱼」→⑤多维战场=陆海空天电网一体化→⑥非线式作战=没有清晰的前后方→全纵深同时打击','信息化战争对军队建设的要求→①打造信息化武器装备体系→②培养信息化军事人才→③构建信息化指挥体系→④联合作战一体化作战→⑤军民融合深度发展→⑥网络空间作战能力→未来战争=信息主导·体系支撑·精兵作战·联合制胜'] },
    trace_military_joint_ops: { title: '联合作战与一体化作战', chain: ['联合作战=两个以上军种按照统一计划和指挥→共同实施的作战→核心=「联」不是「合」→不是各军种各打各的→是真正融为一体→一个指挥官·一个计划·一个目标→打破军种壁垒→信息共享·火力共享·态势共享','联合作战的关键要素→①统一指挥→联合作战指挥机构→②信息融合→多源情报整合为一幅共用作战图→③火力协同→陆海空天电网火力一体化运用→④时间同步→精确到秒的时间协同→⑤后勤一体→联合保障·精准保障','中国军队联合作战改革→由军区改为战区→东部·南部·西部·北部·中部五大战区→战区主战·军种主建→陆海空火战支援联勤→体制编制改革打破了长期军种分立的格局→为打赢信息化局部战争提供了体制保障'] },
    trace_military_asymmetric: { title: '非对称战争与混合战争', chain: ['非对称战争=强弱悬殊的对抗→弱方避免硬碰硬→用非常规手段削弱强方→游击战·恐怖袭击·网络攻击→「以弱胜强·出奇制胜」→伊拉克·阿富汗战争中美军常规力量绝对优势→但陷入游击战泥潭→「大象踩蚂蚁·累死大象」','混合战争=常规战争+非常规战争+信息战+网络战+经济战+外交战+心理战等多种手段混合使用→2014年克里米亚危机=「小绿人」+信息战+政治颠覆→不宣而战·模糊战争与和平的界限→使用代理人·雇佣兵·民间武装→综合运用军事和非军事手段→「灰色地带」冲突','应对非对称威胁→①发展反恐·反游击作战能力→②加强网络防御能力→③构建快速反应部队→④提升战略预警能力→⑤加强境外公民和机构保护→非传统安全威胁=恐怖主义·跨国犯罪·网络攻击·海盗→需要国际合作共同应对'] },

    trace_military_precision_guide: { title: '精确制导技术——指哪打哪', chain: ['精确制导技术=利用目标辐射或反射的特征→引导武器准确命中目标的技术→核心指标=圆概率误差(CEP)→CEP越小精度越高→巡航导弹CEP<10米→激光制导炸弹CEP=1-3米→从二战1000架飞机炸不垮一座桥→到海湾战争一颗炸弹一座桥','精确制导方式→①雷达制导→引导头接收雷达回波→主动/半主动/被动→②红外制导→追踪目标热辐射→红外空空导弹→③激光制导→外部激光照射目标→激光制导炸弹→④GPS/北斗制导→卫星信号→JDAM→⑤图像匹配制导→地形/景象匹配→战斧巡航导弹','精确制导技术的意义→①改变战争形态→从「狂轰滥炸」到「外科手术式打击」→②降低附带损伤→人道主义层面→③提高作战效费比→一发精确弹药=百发非精确弹药→④要求更高水平的对抗→干扰·欺骗·隐身→精确和反精确的对抗不断升级'] },
    trace_military_recon: { title: '侦察与监视技术——天眼与隐身', chain: ['侦察监视技术体系→①航天侦察→侦察卫星(光学·雷达·电子)→「天眼」→②航空侦察→侦察机·无人机→③地面侦察→雷达站·监听站→④海上侦察→侦察船·声呐→⑤网络侦察→网络情报搜集→从太空到深海·全方位立体化','隐身技术→使目标难以被探测→①雷达隐身→外形设计+吸波材料→F-22/F-35·歼-20→②红外隐身→降低热辐射→③声隐身→降低噪声→④可见光隐身→视觉伪装→⑤电子隐身→电磁辐射控制→隐身不是完全看不见→是降低被发现概率·压缩敌方反应时间','侦察与隐身的对抗→道高一尺魔高一丈→反隐身技术：①多基地雷达→②长波雷达→③无源雷达(不发射信号)→④红外探测→⑤数据融合→多种传感器综合→隐身和反隐身的竞赛永远不会停止→「矛和盾」的永恒博弈'] },
    trace_military_electronic: { title: '电子对抗技术——无形的战场', chain: ['电子对抗(电子战)=利用电磁能和定向能控制电磁频谱→攻击敌方的电子设备和系统→保护己方的电子设备和系统→三大组成部分：①电子支援=搜索·截获·识别电磁信号→②电子攻击=干扰·欺骗·反辐射攻击→③电子防护=防干扰·防欺骗·防摧毁','电子战的手段→①电子干扰→噪声干扰·欺骗干扰→让敌方雷达变「瞎子」→②反辐射导弹→追踪雷达信号摧毁雷达→「哈姆」反辐射导弹→③通信对抗→截获破译·干扰·欺骗敌方通信→④电磁脉冲武器→瞬间烧毁电子设备→「干净」的破坏','电子战在现代战争中的地位→谁掌握了电磁频谱·谁就掌握了战场的主动权→与火力战一体化→海湾战争中联军首先打掉伊拉克防空雷达→「EP-3+EA-6B+反辐射导弹」→当今电子战=向认知电子战·智能电子战发展→AI实时自适应干扰' ] },
    trace_military_space: { title: '航天技术与军事应用', chain: ['军事航天=利用航天器在外层空间进行的军事活动→①军事卫星→侦察·通信·导航·预警·气象→「太空中的眼睛·耳朵·嘴巴」→卫星是军事航天的基础→GPS/北斗让精确打击成为可能→军事通信卫星让全球指挥成为可能','太空武器化趋势→①反卫星武器→动能杀伤·定向能·共轨→②太空态势感知→监控太空碎片和敌方卫星→③天基武器→太空激光·太空拦截器→④快速响应太空能力→快速发射小卫星补充战损→外层空间已被视为「第四战场」→制天权=战略制高点','中国航天军事应用→①北斗卫星导航系统→独立自主·全球覆盖→②高分辨率对地观测→高分系列→③量子通信卫星(墨子号)→④可重复使用试验航天器→⑤中国空间站→太空技术军民融合→服务军事也服务经济→航天技术=大国地位的象征'] },
    trace_military_ai: { title: '人工智能在军事中的应用', chain: ['AI军事应用领域→①智能感知→图像识别·语音识别→从海量情报中自动识别目标→②自主决策→辅助指挥员决策→兵棋推演·作战方案生成→③无人系统→无人机·无人车·无人艇→蜂群作战→④智能后勤→预测性维护·智能调配→⑤网络防御→AI驱动的网络攻击检测','自主武器系统的伦理问题→①致命性自主武器(LAWS)=「杀手机器人」→机器能否决定杀人→②国际社会争论→人类应始终保留对使用武力的控制→国际禁杀手机器人运动→③「人在回路」原则→重要决策必须有人的参与→④中国AI军事发展=坚持人类控制原则','AI对未来战争的颠覆性影响→①战争速度飞跃→OODA循环从小时级到秒级→②「算法战」=谁的AI更强谁拥有决策优势→③人机协同=新型战斗力生成模式→④「百战不殆」可能从理想变成现实→但也带来新风险：对手攻击AI的脆弱性→AI将成为战斗力倍增器'] },

    trace_military_national_security: { title: '国家安全的内涵', chain: ['国家安全的定义=国家政权·主权·统一·领土完整·人民福祉·经济社会可持续发展等国家重大利益处于没有危险和不受内外威胁的状态→以及保障持续安全状态的能力→安全=状态(没危险)+能力(能保障)','传统安全vs非传统安全→传统安全=军事安全·政治安全→非传统安全=经济安全·网络安全·生态安全·恐怖主义·传染病→非传统安全威胁跨国界·跨领域→如新冠疫情·气候变化→需要全球共同应对→不能单靠军事手段解决','国家安全的组成要素→①政治安全(根本)→②国土安全(基础)→③军事安全(保障)→④经济安全(基础)→⑤文化安全→⑥社会安全→⑦科技安全→⑧网络安全→⑨生态安全→⑩资源安全·核安全·海外利益安全→国家安全是总体安全·系统安全'] },
    trace_military_holistic_security: { title: '总体国家安全观——政治、经济、军事、文化、社会等多维安全', chain: ['总体国家安全观=以人民安全为宗旨→以政治安全为根本→以经济安全为基础→以军事·科技·文化·社会安全为保障→以促进国际安全为依托→五对关系：①发展与安全→②外部安全和内部安全→③国土安全和国民安全→④传统安全和非传统安全→⑤自身安全和共同安全','总体国家安全观的核心要义→①安全不是单一的军事安全→是全方位多层次的安全体系→②安全是发展的前提·发展是安全的保障→「统筹发展与安全」→③人民安全高于一切→「江山就是人民·人民就是江山」→④重视非传统安全→网络安全·生物安全·数据安全','大学生与总体国家安全观→①增强国家安全意识→不随意拍摄军事设施→②防范间谍行为→12339举报电话→③网络安全行为→不点击不明链接·保护个人信息→④学术交流中的保密意识→⑤抵制不良信息渗透→⑥成为国家安全教育的传播者→「每个人都是国家安全的一道防线」'] },
    trace_military_cyber_security: { title: '网络安全与数据主权', chain: ['网络安全=保护网络空间中的信息资产→免受攻击·破坏·窃取·篡改→网络安全三要素(CIA)→①机密性(Confidentiality)→不被未授权访问→②完整性(Integrity)→不被篡改→③可用性(Availability)→随时可用→网络攻击类型：DDoS·APT·勒索软件·供应链攻击','数据主权的内涵→数据主权=国家对本国产生的数据拥有最高管辖权→「数据是新时代的石油」→大国的数据争夺→①数据本地化=重要数据存储在境内→②数据跨境流动监管→③个人隐私保护→④企业数据的国家权力→中美欧数据治理模式博弈','网络空间军事化→①网络战=利用网络攻击敌方关键基础设施→电网·通信·金融·交通→②「震网」病毒(2010)→破坏伊朗核设施→第一个已知的网络武器→③美国网络司令部(2009)→中国战略支援部队网络空间部队→④网络空间已经成为继陆海空天之后「第五战场」→⑤网络军控条约亟待建立→网络空间命运共同体'] },
    trace_military_nuclear: { title: '核威慑与战略平衡', chain: ['核武器基本原理→利用核裂变(原子弹)或核聚变(氢弹)释放巨大能量→杀伤因素：冲击波·光辐射·早期核辐射·放射性沾染·电磁脉冲→威力单位=当量(TNT吨级)→广岛原子弹≈1.5万吨→现代核武器百万吨级→「毁灭性」不是修辞·是物理事实','中国核政策→①不首先使用核武器→这是最透明·最负责任的核政策→②不对无核国家使用或威胁使用核武器→③核力量维持在国家安全需要的最低水平→④不与任何国家进行核军备竞赛→「够用·管用」原则→⑤不参加核军备竞赛→不搞核扩散','核威慑与战略稳定→核威慑=通过拥有核报复能力使对方不敢发动核攻击→「相互确保摧毁」(MAD)=谁先动手谁也跟着灭亡→核恐怖平衡=恐怖的和平→战略稳定需要：①核裁军→②不扩散→③战略对话→④信任措施→核战争打不赢·也打不得→最终目标是全面禁止和彻底销毁核武器'] }
};
Object.assign(knowledgeTraceData, militaryTraceData);

// ========== 体育（一） 溯源链条数据 ==========
var sport1TraceData = {
    trace_sport1_warmup: { title: '热身运动——唤醒身体的正确方式', chain: ['热身运动=运动前通过低强度活动逐步提高身体温度和心率的过程→核心目的：激活肌肉→润滑关节→提高心率→唤醒神经系统→防止运动损伤→「磨刀不误砍柴工」→科学热身=运动表现提升15%-20%','热身三阶段→①动态拉伸(5min)→关节活动·高抬腿·开合跳→②专项准备(5min)→跑步前做小步跑·打球前做运球练习→③神经激活(2min)→短距离冲刺·反应练习→热身不是随便动动→要针对即将进行的运动项目','常见错误→①热身不足(少于5分钟)→肌肉还处于「冷」状态→②静态拉伸代替动态拉伸→运动前静态拉伸反而降低力量→③热身过于剧烈→还没开始运动就累了→④十分钟后直接高强度→身体来不及适应→热身时长=10-15分钟·微微出汗为准'] },
    trace_sport1_endurance: { title: '耐力训练——长跑与心肺功能提升', chain: ['耐力=人体长时间持续运动的能力→心肺耐力(有氧耐力)+肌肉耐力→长跑=发展心肺耐力最有效的手段→心肺功能提升→心脏泵血能力增强→肺活量增加→毛细血管密度增加→最大摄氧量(VO2max)提升→「越跑越轻松」的生理基础','长跑训练方法→①持续训练法→以中等强度匀速跑→每周3-4次→每次20-40分钟→②间歇训练法→快跑+慢跑交替→提高心肺刺激→③法特莱克跑→在自然地形中变速跑→趣味性强→④渐进负荷→每周增加跑量不超过10%→避免过度训练','初学者长跑→①从走跑结合开始→跑1分钟走2分钟→循环→②控制强度→「能边跑边说话」=合适强度→心率控制在(220-年龄)×60%-70%→③呼吸节奏→两步一吸·两步一呼→④跑姿=身体微微前倾·小步幅·高步频→⑤循序渐进→坚持8周→从跑1公里到跑5公里'] },
    trace_sport1_strength: { title: '力量训练——俯卧撑、仰卧起坐、深蹲', chain: ['俯卧撑=上肢力量训练的王牌动作→主要锻炼：胸大肌·三角肌前束·肱三头肌·核心肌群→标准动作：双手略宽于肩·身体成一条直线·核心收紧→下降时胸部贴近地面→上升时肘关节锁定→常见错误：塌腰·耸肩·半程动作→初学者从跪姿俯卧撑开始→进阶到标准俯卧撑→钻石俯卧撑','仰卧起坐=腹部核心力量训练→主要锻炼：腹直肌(六块腹肌)→辅助肌群：腹斜肌·髋屈肌→标准动作：仰卧屈膝·双手抱头或交叉于胸前→腹部发力卷起→下背部不离地→常见错误：脖子用力(手抱头过度)→借助惯性→速度过快→建议：卷腹替代传统仰卧起坐→对腰椎更友好','深蹲=下肢力量训练之王→主要锻炼：股四头肌·臀大肌·腘绳肌→标准动作：双脚与肩同宽·脚尖微微外展→下蹲时髋部后移→膝盖不超脚尖→大腿与地面平行→背部挺直→常见错误：膝盖内扣·脚跟离地·弯腰→初学者从自重深蹲开始→凳子辅助→「无深蹲不翘臀」→力量训练原则：每周2-3次·每次3组×8-15次'] },
    trace_sport1_flexibility: { title: '柔韧性训练——拉伸与放松', chain: ['柔韧性=关节活动范围的大小→主要受肌肉和结缔组织的伸展能力影响→柔韧性好→动作幅度大→运动表现提升→运动损伤风险降低→「筋长一寸·寿延十年」→柔韧性≠越软越好→过度的柔韧性反而降低关节稳定性','拉伸的类型→①静态拉伸→保持一个姿势15-30秒→适合运动后进行→②动态拉伸→在运动中拉伸→适合运动前热身→③PNF拉伸(本体感觉神经肌肉促进法)→拉伸-收缩-再拉伸→效果最好但需要搭档→④泡沫轴放松→利用自身体重按压肌肉→缓解肌肉紧张·改善柔韧性','常见拉伸动作→①大腿后侧→坐姿体前屈→②大腿前侧→站姿拉脚跟→③小腿→推墙拉伸→④肩部→交叉手臂拉伸→⑤背部→猫式伸展→⑥髋部→蝴蝶式拉伸→拉伸原则：不痛为止·缓慢有控制→每个动作保持15-30秒→不要弹震→弹震拉伸容易受伤'] },
    trace_sport1_cooldown: { title: '运动后的整理活动——防止受伤的关键', chain: ['整理活动=运动后通过低强度活动和拉伸→帮助身体逐渐恢复到安静状态→核心作用：①促进乳酸清除→加速恢复→②防止血液淤积→避免头晕→③降低肌肉酸痛(DOMS)→④促进心血管系统逐渐恢复→⑤心理放松→「运动后不要立刻坐下」→立即停止运动→血液淤积在下肢→大脑供血不足→头晕甚至晕倒','整理活动三步骤→①慢跑/快走(5分钟)→从运动强度逐渐降低→心率降到100以下→②静态拉伸(10分钟)→针对运动中使用的主要肌群→每个拉伸15-30秒→③放松呼吸(2分钟)→深呼吸→腹式呼吸→帮助交感神经→副交感神经转换','运动后恢复策略→①及时补充水分→每丢失1kg体重→补充1.5L水→②黄金30分钟→运动后30分钟内补充蛋白质+碳水→帮助肌肉修复→③充足睡眠→生长激素在睡眠中分泌→肌肉修复在睡眠中进行→④冷热交替浴→促进血液循环→⑤按摩/泡沫轴→缓解肌肉紧张→恢复=训练的一部分·不是训练的对立面'] },

    trace_sport1_sprint: { title: '短跑技术（起跑、加速跑、途中跑、冲刺）', chain: ['短跑技术四阶段→①起跑→蹲踞式起跑→「各就位→预备→跑」→起跑器支撑→重心前移→反应速度决定起跑好坏→②加速跑(0-30m)→身体前倾·小步幅·高步频→逐渐抬起身→速度快速增加→最大速度出现在30-60米','短跑技术(续)→③途中跑(30-80m)→身体保持一定前倾→高抬腿·大幅度摆臂→步幅大·步频快→核心收紧→以髋为轴→前脚掌着地→④冲刺(80-100m)→保持速度→加大摆臂→身体前倾压线→撞线时不要跳→跳反而减慢速度','短跑常见错误→①起跑抢跑→反应速度<0.1秒即为抢跑→②加速阶段过早抬起身→损失速度→③摆臂僵硬→手臂紧张影响节奏→④冲刺时减速→心理因素→训练建议：加强核心力量→起跑反应训练→步频步幅训练→「练短跑不是练腿·是练全身协调」'] },
    trace_sport1_mid_distance: { title: '中长跑技术（呼吸节奏、体力分配）', chain: ['中长跑(800m/1000m/1500m/3000m)→介于短跑和长跑之间→既需要速度又需要耐力→核心：体力分配策略+呼吸节奏→「起跑快·中间稳·最后冲」→错误策略：起跑冲太快→中间跑不动→最后走完全程→匀速跑=最省能量的策略','呼吸节奏→①与步频配合→两步一吸·两步一呼(常用)→三步一吸·两步一呼(进阶)→②腹式呼吸→用腹部扩张吸气→不要只用胸式呼吸→③避免大口喘气→平稳·有节奏→④「极点」克服→跑至400-600米时出现胸闷·呼吸困难→坚持2-3分钟→调整呼吸·减慢速度→极度过→进入「第二次呼吸」→越跑越轻松','中长跑训练方法→①配速训练→养成速度感→知道每圈用多少时间→②间歇跑→400米×4-6组→提高耐乳酸能力→③变速跑→快慢交替→提高心肺适应→④比赛策略→800米：前400米用70%力→后400米全力→1000米：前600米稳→后400米冲→体力分配得当→成绩提升10秒'] },
    trace_sport1_long_jump: { title: '立定跳远技术（摆臂、起跳、落地）', chain: ['立定跳远=测试下肢爆发力的经典项目→技术三阶段：预备→起跳→落地→①预备姿势→双脚与肩同宽→脚尖在起跳线后→双臂自然下垂→身体放松→②摆臂预摆→双臂由后向前上方摆动→同时屈膝半蹲→重心前移→脚跟微微抬起→摆臂幅度越大→跳跃距离越远','立定跳远技术核心→③起跳→双臂向前上方快速摆动→同时双腿用力蹬地→踝·膝·髋三关节同时伸展→起跳角约45°→身体向前上方跃出→在空中收腹→双腿向前伸→④落地→双脚同时落地→膝盖弯曲缓冲→身体重心前移→双手前伸→落地后向前倒·不要向后坐→后坐会损失距离','立定跳远常见错误→①摆臂幅度小→只用腿不用臂→②起跳角太小→直着向前跳→③起跳角太大→向上跳→④空中不收腹→腿伸不出去→⑤落地时身体后仰→手撑地→成绩无效→训练建议：原地纵跳·蛙跳·跳台阶→增强腿部爆发力→摆臂+起跳的协调性→核心力量加强→空中收腹能力'] },
    trace_sport1_shot_put: { title: '实心球投掷技术（出手角度、发力顺序）', chain: ['实心球投掷(前抛实心球)→大学体育测试项目→测试上肢力量和全身协调发力→技术核心=出手角度+发力顺序→①握球→双手托球于胸前→手指自然分开→②预备姿势→面对投掷方向→双脚前后开立→持球于胸前→屈膝→身体后仰','实心球投掷技术→③发力顺序(关键)→从下到上→蹬地→转髋→送肩→挥臂→拨指→力量从脚→腿→髋→躯干→肩→臂→手→球→「鞭打」动作→④出手角度→最佳出手角=38°-42°→太低=球飞不远→太高=向上飞→⑤出手速度=第一决定因素→速度越快·距离越远','实心球常见错误→①只用上肢→忽略下肢蹬地→②出手角度不对→③发力顺序错误→手臂先动→④身体后仰不足→没有蓄力→⑤出手后脚踩线→犯规→成绩无效→训练建议：仰卧起坐加强核心→俯卧撑加强上肢→对墙投掷练习→体会全身协调发力→记录每次投掷距离→看到进步'] },

    trace_sport1_basketball: { title: '篮球基础（运球、传球、投篮手型）', chain: ['篮球运球→基础：手指运球·不是手掌拍球→手指张开→用手指肚触球→手腕放松→运球高度在腰部以下→抬头观察·不低头看球→基本运球：原地左右手运球→行进间运球→变向运球(体前变向·胯下运球·背后运球)→「运球是篮球的呼吸」→运球熟练=球场自由','篮球传球→①胸前传球→双手持球于胸前→手臂推出→手腕外翻→拇指下压→球旋转→最常用·最稳定→②击地传球→球弹地后到队友手中→穿越防守→③头上传球→传球给内线→④单手肩上传球→长传快攻→传球要领：准确·及时·力度适中→「传球比投篮更重要·团队篮球从传球开始」','投篮手型→①持球手→投篮手在球下方→辅助手在球侧面→②投篮手型→手臂形成三个90°→手腕·肘·肩→③投篮动作→蹬地→伸臂→压腕→拨指→球从食指和中指出手→球后旋→④投篮弧线→适中弧线(45°左右)→太高·太低都不好→⑤瞄准点→篮筐前沿或后沿→「投篮手型决定命中率·每天练100个」'] },
    trace_sport1_volleyball: { title: '排球基础（垫球、发球、站位轮转）', chain: ['排球垫球(下手垫球)→排球基本技术之母→用于接发球和防守→①准备姿势→双脚一前一后·膝盖微屈·重心前倾→②手型→双手掌根靠拢·拇指平行→手臂伸直→形成「垫球面」→③击球点→腕关节以上10cm处→手臂随来球缓冲→④发力→来球用力→去球轻轻→「垫球不是打·是缓冲和控制」','排球发球→①下手发球→初学者首选→左手托球·右手击球下部→球抛起同时击球→稳定·简单→②上手发球→右手抛球至右肩上方→手臂后拉→挥臂击球中下部→速度快·力量大→③飘球→击球瞬间不送球→球不旋转→飘忽不定→接发球方难以判断→发球要领：抛球要稳·击球要准·控制力度','排球站位与轮转→6人制排球→前排3人(2·3·4号位)·后排3人(1·6·5号位)→发球方得分后顺时针轮转→每个位置转一圈→二传手固定在前排中间→主攻手在左→副攻手在中→接应在右→轮转确保每个队员都参与进攻和防守→团队配合=排球的生命'] },
    trace_sport1_football: { title: '足球基础（传球、停球、射门）', chain: ['足球传球→①脚内侧传球(推球)→最准确的传球方式→脚踝锁死·脚内侧触球→支撑脚指向目标→触球点在球的中部→②脚背传球→长传·远距离→脚尖下指·脚背触球→③外脚背传球→快速变向→④脚底拉球→近距离控球→传球要领：力量适中·方向准确·时机恰当→「传球是足球的语言」','足球停球(控球)→①脚内侧停球→脚内侧迎球→触球瞬间后撤缓冲→球停在脚下→②脚底停球→脚底踩球→球从地面滚来→③大腿停球→球从空中来→大腿抬起→触球瞬间下沉→④胸部停球→高球→胸部迎球→收腹缓冲→停球要领：全身放松→用缓冲卸力→「停球停得好·踢球就从容」','足球射门→①脚背射门→脚尖下指→脚背触球→力量最大→②脚内侧推射→精准射门→角度刁钻→③外脚背抽射→弧线球→绕过防守→④头球→前额正面顶球→眼睛盯球→射门要领：支撑脚在球侧→身体前倾→击球中下部→随球动作→「射门时盯住球·不要看门将」→射门=力量+精度+时机'] },
    trace_sport1_table_tennis: { title: '乒乓球基础（握拍、正手攻球、推挡）', chain: ['乒乓球握拍→两大类型：①横拍握法(欧洲式)→像握菜刀→拇指和食指夹住拍柄→其余三指自然握住→正反手都有力→转换灵活→②直拍握法(中国式)→像握笔→拇指和食指扣住拍面→其余三指在背面支撑→正手灵活·手腕发力→反手弱点→初学者建议横拍→更容易上手','正手攻球→乒乓球最核心的技术→①准备姿势→站位近台→左脚在前右脚在后→重心前倾→②引拍→手臂自然向后→拍面微微前倾→③挥拍击球→蹬地转腰→以腰带臂→前臂加速→在来球高点期击球→拍面击球中上部→④随挥→手臂自然前送→球拍指向出球方向→核心要领：蹬·转·挥·收→四个一气呵成','推挡(直拍)/反手拨球(横拍)→①推挡(直拍)→站位近台→拍面稍前倾→前臂发力→向前推出→借力打力→以快制快→②反手拨球(横拍)→前臂外旋→拍面击球中上部→手腕固定→「推挡是防守·也是进攻的起点」→练习方法：对墙打→多球训练→不求发力·先求上台→连续50板不失误→基本功扎实了再练力量'] },

    trace_sport1_800m: { title: '800/1000米测试——耐力水平的标尺', chain: ['800/1000米测试=大学生体质健康测试的核心项目→测试心肺耐力和意志力→800米(女生)/1000米(男生)→满分标准：男生1000米3分15秒→女生800米3分10秒→及格标准：男生4分30秒→女生4分20秒→各高校略有差异','800/1000米测试策略→①起跑→不要冲太快→前200米找到节奏→②途中跑→匀速·平稳呼吸→400米处可能出现「极点」→坚持·调整呼吸→③冲刺→最后200米逐渐加速→最后100米全力冲刺→④体力分配→前400米45%→后400米55%→⑤呼吸→两步一吸·两步一呼→⑥心理→分段目标→每圈计时→超越一个是一个','800/1000米备考→①提前1个月备考→每周2-3次跑步→②从800米开始→每周增加200米→③间歇跑→400米×3组→④模拟测试→按考试时间跑→调整节奏→⑤测试当天→提前1-2小时吃饭→不要吃太饱→提前30分钟热身→⑥测试后→不要立刻停下→慢走5分钟→整理活动'] },
    trace_sport1_pullup: { title: '引体向上/仰卧起坐——上肢与核心力量', chain: ['引体向上→男生体质测试项目→主要测试上肢和背部力量→满分标准：21个→及格标准：10个→动作要领：正手握杠(比肩略宽)→身体悬垂→背部发力→下巴过杠→缓慢下放→常见错误：摆腿借力(不计入成绩)→只靠手臂拉→耸肩→训练建议：从悬垂开始→弹力带辅助→离心下放→每周3次·循序渐进','仰卧起坐→女生体质测试项目→主要测试腹部核心力量→满分标准：1分钟52个→及格标准：1分钟26个→动作要领：仰卧屈膝→双手抱头→腹部发力→肩胛骨离地→肘触膝→回落时肩胛骨触垫→常见错误：脖子用力→借惯性→速度快→训练建议：卷腹→平板支撑→俄罗斯转体→强化核心力量','引体向上/仰卧起坐对比→男生上肢力量薄弱→现代生活方式→久坐·少运动→引体向上越来越难→需要针对性训练→女生核心力量不足→仰卧起坐训练→保护腰椎→改善体态→「练好这些·体质测试不愁」→体能测试=督促锻炼的手段→不是为了考试而训练→是为了健康而锻炼'] },
    trace_sport1_sit_reach: { title: '坐位体前屈——柔韧性的测试', chain: ['坐位体前屈=测试身体柔韧性的标准项目→主要反映：大腿后侧肌群·下背部·小腿后侧的柔韧性→满分标准：男生23cm→女生24cm→及格标准：男生3cm→女生4cm→测试方法：坐姿·双腿伸直·双脚抵住测试箱→双臂前伸→指尖推动游标→保持2秒→推动距离越远·柔韧性越好','坐位体前屈提高方法→①每天拉伸大腿后侧→坐姿体前屈·保持30秒→②站姿体前屈→双腿伸直→弯腰手触脚→③小腿拉伸→推墙→④蝴蝶式→拉伸大腿内侧→⑤猫式伸展→放松背部→⑥瑜伽→下犬式·婴儿式→⑦泡沫轴→放松大腿后侧和下背部→每日坚持·一个月进步5cm+','坐位体前屈常见误区→①测试前不热身→冷状态下柔韧性差→②测试时膝盖弯曲→膝盖弯曲成绩无效→③用力过猛→弹震式拉伸→反而拉伤→④只练一次→柔韧性需要长期坚持→⑤忽视呼吸→拉伸时呼气→放松时吸气→柔韧性训练=每天的必修课·不是测试前临时抱佛脚'] },
    trace_sport1_standing_jump: { title: '立定跳远——爆发力的体现', chain: ['立定跳远=测试下肢爆发力的经典项目→满分标准：男生270cm→女生210cm→及格标准：男生210cm→女生150cm→测试方法：双脚站立→摆臂起跳→双脚同时落地→测量起跳线到最近落地点距离→三次机会取最好成绩→爆发力=力量×速度→腿部爆发力决定跳跃距离','立定跳远计分技巧→①测试前充分热身→激活腿部肌肉→②摆臂幅度要大→预摆2-3次→③起跳时踝·膝·髋同时发力→④空中收腹→腿前伸→⑤落地时重心前移→不要后坐→⑥鞋子选择→穿轻便运动鞋→⑦心态→不要紧张→正常发挥→立定跳远=技术+力量+爆发力·三者缺一不可','立定跳远训练→①增强腿部力量→深蹲·弓步蹲→②增强爆发力→跳箱·蛙跳→③核心力量→仰卧起坐·平板支撑→④协调性→摆臂+起跳配合→⑤每周训练2-3次→每次30分钟→⑥记录成绩→看到进步→⑦训练前热身→防止受伤→你的身体比你想象的能跳得更远'] },
    trace_sport1_bmi: { title: 'BMI与身体成分——了解自己的身体数据', chain: ['BMI(身体质量指数)=体重(kg)÷身高²(m²)→衡量体重是否健康的标准→正常范围：18.5-23.9→低于18.5=偏瘦→24-27.9=超重→≥28=肥胖→BMI是简便的筛查工具→但不能区分肌肉和脂肪→健身者肌肉多→BMI可能偏高→但体脂率正常→BMI不是唯一的健康指标','身体成分=体内脂肪·肌肉·骨骼·水分等的比例→体脂率=脂肪重量÷体重×100%→正常范围：男性10%-20%→女性18%-28%→内脏脂肪=围绕内脏的脂肪→过多增加心血管疾病风险→腰围=男性<90cm·女性<85cm→腰臀比→体成分比BMI更精确','大学生如何管理身体成分→①均衡饮食→控制总热量→多吃蛋白质·蔬菜→②规律运动→有氧运动减脂·力量训练增肌→③充足睡眠→熬夜降低代谢→④减少久坐→每小时活动5分钟→⑤定期测量→记录变化→⑥不要追求极端体重→健康第一→「身体是革命的本钱→了解自己的身体·才能更好地管理它」'] }
};
Object.assign(knowledgeTraceData, sport1TraceData);
// ========== 体育（二） 溯源链条数据 ==========
var sport2TraceData = {
trace_sport2_basketball: { title: '篮球进阶——三步上篮、变向运球、联防战术', chain: ['篮球进阶=在篮球基本技术(运球·传球·投篮)基础上→学习组合技术和战术配合→①三步上篮=最实用得分技术→②变向运球=突破防守的关键→③联防战术=团队防守体系→从个人技术到团队协作的跨越','三步上篮技术→第一步(大)→持球迈出第一步→第二步(小)→调整重心→第三步(高)→起跳上篮→右手上篮左脚起跳→左手上篮右脚起跳→常见错误：走步(多走一步)·起跳过早或过晚·上篮手型不对→练习方法：无球脚步→原地对墙→慢速→全速','联防战术=2-3联防(防内线)→3-2联防(防外线)→人盯人联防结合→核心=区域分工+轮转补位+沟通呼应→防守不是一个人的事→五个人是一个整体→「进攻赢比赛·防守赢冠军」'] },
trace_sport2_volleyball: { title: '排球进阶——上手发球、扣球、拦网', chain: ['排球进阶=在垫球·发球·轮转基础上→学习攻击性技术→①上手发球=破坏对方一传→②扣球=得分核心手段→③拦网=第一道防线→从参与比赛到主导比赛','上手发球技术→抛球稳定(右肩上方)→手臂后拉→挥臂鞭打→手掌击球中下部→球不旋转飘晃→飘球最难接→常见错误：抛球不稳·击球点不对·手臂僵硬→练习：对墙发球→发球区定点发球→追求落点控制','扣球三步助跑→一小二大三起跳→空中拉臂展腹→挥臂鞭打→手掌包球→高点扣杀→拦网=起跳时机+双手过网+封堵角度→扣拦对抗=排球最精彩瞬间→技术+弹跳+时机+心理素质的综合较量'] },
trace_sport2_football: { title: '足球进阶——长传、头球、越位规则', chain: ['足球进阶=在短传·停球·射门基础上→学习进阶技术和规则→①长传=球场调度的利器→②头球=空中争顶的武器→③越位规则=理解足球战术的钥匙→不懂越位·看不懂足球','长传技术→脚背内侧踢球→45°角触球→支撑脚指向目标→触球点在球的下半部→球后旋高飘→常见错误：脚型不对·支撑脚位置错·力度控制差→练习：两人对传→定点长传→移动中长传','越位规则=进攻方传球瞬间→接球队员比倒数第二名防守队员更靠近对方球门线→即越位→越位位置本身不犯规→参与进攻才犯规→造越位战术=防守方统一前压→反越位=进攻方精准跑位→越位规则让足球从「堆人混战」进化为「战术博弈」'] },
trace_sport2_badminton: { title: '羽毛球基础——握拍、高远球、网前球', chain: ['羽毛球=速度最快的球类运动(扣杀时速可达400km/h)→入门三件套：握拍·高远球·网前球→握拍是基础→高远球是核心→网前球是精细活→看似简单实则技术含量极高','握拍技术→正手握拍=握手式→虎口对拍柄窄面→拇指和食指形成V形→手指放松→发力瞬间握紧→反手握拍=拇指顶拍柄宽面→变化灵活→常见错误：握拍太紧(死握)→手腕僵硬→转换慢→握拍是羽毛球的灵魂','高远球技术→侧身架拍→转体引拍→鞭打击球→击球点在身体右前上方→拍面正对来球→高远球的目的=把球打到对方后场底线→调动对手·创造进攻机会→网前球=搓球·推球→手指手腕精细控制→贴网而过→羽毛球=力量+速度+技巧+战术的结合'] },
trace_sport2_taichi: { title: '太极拳入门——起势、野马分鬃、白鹤亮翅', chain: ['太极拳=中华传统武术瑰宝→世界非物质文化遗产→大一体育必修内容→核心=以柔克刚·四两拨千斤→入门三式：起势·野马分鬃·白鹤亮翅→学会这三式·你就推开了太极拳的大门','二十四式简化太极拳→第一节4个动作：①起势→双脚开立与肩同宽→双手缓缓抬起→沉肩坠肘→②野马分鬃(左)→抱球→迈步→分手→③野马分鬃(右)→④白鹤亮翅→跟步抱球→虚步分掌→动作要点：缓慢·均匀·连贯·如行云流水','太极拳的运动特点→虚领顶颈(头正)→含胸拔背(放松)→松腰敛臀(稳定)→沉肩坠肘(自然)→上下相随(协调)→太极拳=修身养性的运动→在慢中找到身体的感知→在动中体会禅的意境→不仅是锻炼·更是一种生活哲学'] },
trace_sport2_800m: { title: '800/1000米专项训练——如何有效提升成绩', chain: ['800/1000米=体质健康测试核心项目→是大学体育课必测项目→成绩直接反映学生心肺耐力水平→许多同学的「噩梦项目」→但掌握方法后提升最快→从「跑不完」到拿满分只需8周系统训练','专项训练计划→每周3次→①间歇跑(周二)→200米冲刺+200米慢走×8组→提升速度耐力→②耐力跑(周四)→3000米慢跑不限时→提升心肺基础→③计时跑(周末)→按体测标准计时→模拟实战·记录进步→第1-2周打基础→第3-6周强化→第7-8周冲刺','测试策略→起跑前200米控制在70%速度→途中跑保持匀速(鼻子吸气嘴巴呼气)→两步一吸两步一呼的呼吸节奏→遇「极点」时(400-600米)→坚持调整2-3分钟→最后200米逐渐加速→最后100米全力冲刺→终点前绝不减速→良好的体力分配让成绩提升10-20秒'] },
trace_sport2_50m: { title: '50米跑——短距离爆发力训练', chain: ['50米跑=体质健康测试项目→测试短距离爆发力和反应速度→从起跑到冲刺不到10秒钟→但训练却需要科学系统的安排→短跑的核心=起跑反应+加速能力+途中速度→每一项都可以通过专项训练提升','训练方法→①起跑练习→听口令反应训练→10次×3组→②加速度训练→上坡跑·抗阻力跑→强化爆发力→③力量训练→深蹲·弓步跳·高抬腿→增强下肢力量→④核心训练→平板支撑·卷腹→稳定躯干传递力量→⑤速度耐力→30米×6组全速跑','测试技巧→起跑反应要快(注意力集中)→身体前倾小步幅高步频→途中跑高抬腿大幅度摆臂→冲刺阶段加大摆臂压线→常见错误：起跑抬头过早·途中跑后仰·冲刺减速→50米成绩=0.5秒技术+0.5秒体能'] },
trace_sport2_sit_reach: { title: '坐位体前屈——柔韧性提升方法', chain: ['坐位体前屈=体质健康测试柔韧性项目→反映大腿后侧肌群和下背部的柔韧性→柔韧性是大一学生普遍薄弱的项目→但也是进步最快的项目→每天坚持拉伸→一个月进步5-10cm完全可能','柔韧性提升方法→①PNF拉伸法(本体感觉神经肌肉促进法)→收缩-放松-再拉伸→效果最佳→②静态拉伸→坐姿体前屈保持30秒×3组→③动态拉伸→站姿交替摸脚尖→④瑜伽辅助→下犬式·婴儿式→⑤泡沫轴放松→大腿后侧和臀部','柔韧性与健康的关系→柔韧性好→关节活动范围大→运动效率高→受伤风险低→久坐导致大腿后侧缩短→骨盆后倾→腰椎压力增大→所以柔韧性不仅关乎体测成绩→更关乎脊柱健康→柔韧性=终身的功课'] },
trace_sport2_lung: { title: '肺活量测试——呼吸训练技巧', chain: ['肺活量=体质测试中容易被忽视但很重要的指标→反映呼吸系统的功能状态→与心肺耐力高度相关→肺活量越大→身体供氧能力越强→运动表现越好→肺活量不是固定的→通过呼吸训练可以显著提升','呼吸训练技巧→①腹式呼吸训练→吸气时腹部鼓起→呼气时腹部收缩→10分钟/天→②缩唇呼吸→鼻吸口呼→呼气时嘴唇微缩→延长呼气时间→③憋气训练→深吸气→憋气15-30秒→缓慢呼气→④游泳→水的压力天然训练呼吸肌→⑤吹气球→简单有效的家庭练习','肺活量测试技巧→测试前做几次深呼吸→测试时用最大力气深吸气→对准吹嘴→匀速缓慢呼出→不要用爆发力→保持2-3秒呼完→测试前不吸烟不喝冷饮→体态：站直不弯腰→肺活量=呼吸肌力量+肺弹性+技巧的结合'] },
trace_sport2_scoring: { title: '体质测试评分标准解读', chain: ['体质测试=国家学生体质健康标准→大学四年每年测试一次→8个项目→成绩计入体育课总分→不及格将影响毕业→了解评分标准才能有的放矢地训练→知道自己哪里弱·就重点练哪里','体质测试8个项目→①BMI(15分)→②肺活量(15分)→③50米跑(20分)→④坐位体前屈(10分)→⑤立定跳远(10分)→⑥引体向上♂/仰卧起坐♀(10分)→⑦800♀/1000♂米(20分)→⑧加分项：引体向上·1000米等超过满分可加分→总分120分满→60分及格→90分优秀','评分策略→各项目不是平均用力→拉开分数差距=长跑(20分)+50米(20分)是关键→大一大二重点训练→大三大四保持→体测不仅是考核→更是了解自己身体状况的窗口→关注进步本身而非分数→身体素质是一辈子的财富'] },
trace_sport2_injury: { title: '常见运动损伤——扭伤、拉伤、挫伤', chain: ['运动损伤=运动中不可避免的风险→但绝大部分可以预防→高校体测和学生运动中最常见的三类损伤：①扭伤→关节韧带损伤→最常见于踝关节→②拉伤→肌肉或肌腱过度拉伸→③挫伤→软组织受撞击→了解损伤机制是预防的第一步','踝关节扭伤=最常见运动损伤→足向内翻→外侧韧带拉伤→瞬间剧痛+肿胀+瘀血→高风险运动：篮球·足球·跑步→预防：穿合适的运动鞋·运动前充分热身·注意场地平整→加强踝关节周围肌肉力量训练→发生过一次扭伤→再发风险增高','肌肉拉伤机制→肌肉过度拉伸或收缩→原因：热身不足·疲劳·力量不足→常见部位：大腿后侧(腘绳肌)·小腿(腓肠肌)→预防：充分热身·循序渐进·不勉强超负荷→急性期处理→停止运动→RICE原则→三分治七分防'] },
trace_sport2_rice: { title: 'RICE处理原则——休息、冰敷、加压、抬高', chain: ['RICE原则=急性运动损伤处理国际公认标准→R=Rest(休息)·I=Ice(冰敷)·C=Compression(加压)·E=Elevation(抬高)→适用于扭伤·拉伤·挫伤等急性软组织损伤→伤后48小时内是处理黄金期→正确处理能让恢复时间缩短一半','RICE操作详解→R休息=立即停止运动→避免伤处负重→防止二次损伤→I冰敷=冰袋或冷水毛巾敷伤处→每次15-20分钟→间隔2小时→48小时内→作用是收缩血管·减少出血·减轻肿胀疼痛→注意：冰袋不要直接接触皮肤→用毛巾包裹→C加压=弹性绷带包扎→松紧适度(不影响血液循环)→D抬高=将伤处抬至高于心脏水平→利用重力促进血液回流→减轻肿胀','RICE原则的误区→①受伤后立刻热敷(×)→热敷加重出血肿胀→48小时后才可热敷→②受伤后揉搓按摩(×)→加重损伤→③受伤后继续运动(×)→小伤变大伤→正确的处理=48小时内RICE→48小时后根据情况逐步康复训练→运动损伤处理不当比损伤本身后果更严重'] },
trace_sport2_cpr: { title: '心肺复苏（CPR）基本操作', chain: ['CPR心肺复苏=心搏骤停时最关键的急救手段→心搏骤停后4分钟内是黄金抢救时间→每延迟1分钟→生存率下降7%-10%→中国每年约54万人心源性猝死→绝大多数发生在医院外→人人学会CPR→关键时刻能救命','CPR操作流程(C-A-B)→C(Compression)胸外按压：两乳头连线中点→双手掌根重叠→手臂伸直→垂直下压→深度5-6cm→频率100-120次/分→A(Airway)开放气道：仰头抬颏法→清除口腔异物→B(Breathing)人工呼吸：捏鼻→深吸气→口对口吹气→每次1秒→见胸廓隆起→按压:呼吸=30:2→每5个循环(约2分钟)检查一次','AED自动体外除颤器→非专业人员可用的急救设备→语音提示操作→电极片贴于右上胸和左下肋→分析心律→需要时电击→CPR+AED=院外心脏骤停急救的「黄金组合」→公共场所AED配置越来越多→扫码即可取用→学会CPR+AED→你就是生命守护者'] },
trace_sport2_heatstroke: { title: '中暑的预防与急救', chain: ['中暑=高温环境下人体体温调节功能紊乱→核心体温升至40°C以上→是运动中最危险的急症之一→大学生军训·长跑·球赛都容易中暑→重度中暑(热射病)病死率高达20%-70%→预防大于治疗','中暑的识别→①先兆中暑：头晕·口渴·多汗·四肢无力→②轻度中暑：体温>38°C·面色潮红·大量出汗→③重度中暑(热射病)：体温>40°C·皮肤干热无汗·意识模糊→抽搐→昏迷→急救分秒必争','中暑的急救步骤→①立即移至阴凉通风处→②解开衣领腰带散热→③冷水或冰水擦拭全身(重点：腋下·颈部·腹股沟)→④扇风加速散热→⑤意识清醒可少量多次饮水(淡盐水)→⑥意识不清→侧卧保持气道通畅→立即拨打120→预防：避开中午运动·充分补水·穿透气服装·有不适立即停止'] },
trace_sport2_emergency: { title: '运动中突发疾病应对——哮喘、低血糖', chain: ['运动中的突发疾病并不罕见→运动性哮喘·低血糖·心慌胸闷→了解应对方法→不仅保护自己→也能帮助他人→很多时候→正确的第一反应决定了后果的不同','运动性哮喘→运动诱发支气管痉挛→症状：胸闷·喘息·咳嗽·呼吸困难→通常在运动开始5-10分钟后出现→预防：充分热身→鼻呼吸→避免冷空气直接刺激→发作时：停止运动→坐位→使用支气管扩张剂(随身携带)→缓慢深呼吸→如不能缓解→就医','低血糖反应→运动中能量消耗→血糖浓度降低→症状：头晕·心慌·出冷汗·手抖·乏力→急救：立即停止运动→坐下或躺下→补充糖分(糖块·巧克力·含糖饮料)→10-15分钟可缓解→预防：运动前1-2小时适当进食→糖尿病患者运动时随身携带糖→运动补水也很重要→脱水加重低血糖'] },
trace_sport2_nutrition: { title: '合理膳食与运动营养', chain: ['运动营养=吃什么·吃多少·什么时候吃→直接影响运动表现和训练效果→3分练7分吃虽夸张→但营养确实是运动成绩的「隐形教练」→大学生最常见的问题：随便吃·不规律吃·运动前后不吃','三大营养素与运动→碳水化合物=运动的主要燃料→训练前2小时补充低GI碳水(全麦面包·燕麦)→训练后30分钟补充高GI碳水(水果·米饭)→蛋白质=肌肉修复的原料→每公斤体重1.2-1.6g/天→训练后30分钟是蛋白质补充黄金窗口→脂肪=耐力运动的备用能源→优质脂肪(坚果·鱼油·橄榄油)','一日三餐运动搭配→早餐：碳水+蛋白质(鸡蛋·牛奶·面包)→运动前加餐：易消化碳水(香蕉·面包)→训练后：碳水+蛋白质(牛奶·鸡蛋·酸奶)→晚餐：适当蛋白+蔬菜→少油少盐→水分：运动中每15-20分钟补水150-200ml→不要等渴了再喝→运动饮料只在运动超过1小时才需要'] },
trace_sport2_sleep: { title: '睡眠与运动恢复的关系', chain: ['睡眠=最便宜·最有效·最被低估的恢复手段→训练本身不会让你变强→训练后的恢复才会→睡眠是恢复的主战场→生长激素在深度睡眠时大量分泌→这是肌肉修复和身体重建的黄金时间','睡眠对运动表现的影响→①反应速度→睡眠不足→反应变慢→短跑·球类受影响→②耐力表现→睡眠不足→感知疲劳度增加→同等强度的运动感觉更累→③受伤风险→睡眠<6小时→运动损伤风险增加1.7倍→④学习能力→睡眠巩固运动技能记忆→白天练的动作·晚上在睡梦中加强','大学生睡眠改善建议→①保持规律作息→每天23:00前入睡→7-8小时→②睡前1小时远离手机蓝光→蓝光抑制褪黑素分泌→③睡前不宜剧烈运动→④午后不摄入咖啡因→⑤卧室环境→安静·黑暗·凉爽→⑥运动有助于睡眠→但不要在睡前2小时内剧烈运动→睡眠债不能靠周末补→规律最重要'] },
trace_sport2_posture: { title: '正确的体态与脊柱健康——驼背、骨盆前倾矫正', chain: ['体态问题=当代大学生的普遍亚健康→长期低头看手机→久坐伏案→书包过重→导致①上交叉综合征(圆肩·驼背·头前伸)→②骨盆前倾(下交叉综合征)→③脊柱侧弯→不仅影响外形美观→更导致慢性疼痛→颈椎腰椎退化加速','驼背矫正方案→肩胛骨收紧练习→弹力带划船→靠墙站「五点一线」(枕骨·肩胛骨·臀部·小腿肚·脚跟贴墙)→每天5分钟→颈深屈肌训练→下巴后缩(像双下巴)→坐姿调整：屏幕与视线平齐→每45分钟起身活动→胸椎灵活性训练(泡沫轴伸展)','骨盆前倾矫正→症状：腰部过度前凸→小腹突出→腰部酸胀→原因：久坐→髂腰肌紧张→臀肌薄弱→腹肌松弛→矫正训练：①髂腰肌拉伸(弓步拉伸)→②臀桥(激活臀肌)→③平板支撑(强化腹部)→④骨盆后倾练习(贴墙卷腹)→体态矫正=每天坚持15分钟→一个月见效→体态是最好的「衣着」'] },
trace_sport2_prescription: { title: '运动处方——为自己制定科学锻炼计划', chain: ['运动处方=像医生开药方一样开运动处方→根据个人身体状况和锻炼目标→制定科学·安全·有效的锻炼计划→FITT-VP原则→频率·强度·时间·类型·总量·进阶→这是终身体育锻炼的基石','FITT-VP详解→F(Frequency)频率：每周运动几次→建议3-5次→I(Intensity)强度：运动有多剧烈→用心率监测(最大心率=220-年龄)→中等强度=(220-年龄)×60%-70%→T(Time)时间：每次运动多长时间→建议30-60分钟→T(Type)类型：有氧运动+力量训练+柔韧性训练→V(Volume)总量：每周总运动量→P(Progression)进阶：循序渐进增加负荷→避免平台期或过度训练','制定个人运动计划→第一步：评估现状(体能水平·健康状况·时间安排)→第二步：确定目标(减重·增肌·提高耐力·改善柔韧性)→第三步：选择运动类型→第四步：按FITT原则设定参数→第五步：记录执行(运动日志)→第六步：定期评估调整→运动处方不是一成不变的→随着身体适应不断更新→学会给自己开运动处方→你就是自己的私人教练'] }
};
Object.assign(knowledgeTraceData, sport2TraceData);
// ========== 体育（三） 溯源链条数据 ==========
var sport3TraceData = {
    trace_sport3_basketball: {
        title: '篮球专项——跳投技术、突破上篮、挡拆配合',
        chain: [
            '篮球专项=在篮球进阶技术基础上→深化专项技能训练→①跳投技术=最稳定的得分手段→②突破上篮=撕开防线→③挡拆配合=团队进攻基石→从个人技术到赛场实战的质变',
            '跳投技术→接球投篮=站稳→屈膝→起跳→最高点出手→手指拨球→手腕跟随→双脚同时落地→BEEF原则(Balance平衡·Eyes瞄准·Elbow肘部·Follow-through跟随)→常见错误：起跳前走步·起跳不充分·出手点过低·身体后仰→练习方法：原地跳投→接球跳投→移动中跳投→对抗中跳投',
            '挡拆配合→掩护者(双脚站稳·双手交叉护体·身体垂直)→持球者(紧贴掩护者肩膀通过)→挡完后掩护者转身切入(Roll)或弹出投篮(Pop)→挡拆变化=假挡真切入(Slip)·挡拆吸引包夹后传外线→破解挡拆=换防·挤过·绕过·包夹持球人→「挡拆是篮球进攻的一半」'
        ]
    },
    trace_sport3_football: {
        title: '足球专项——盘带过人、弧线球射门、角球战术',
        chain: [
            '足球专项=在足球进阶技术基础上→深化专项技能→①盘带过人=突破防线→②弧线球射门=精准制导→③角球战术=定位球得分→从基本技术到比赛应用',
            '盘带过人→脚内侧·脚外侧交替触球→重心低·身体前倾→节奏变化(快慢结合)→常见过人动作=踩单车·马赛回旋·油炸丸子→核心=身体假动作+球的方向变化→过人后第一时间加速摆脱→练习：绕桩→1对1对抗→比赛中运用',
            '弧线球射门→脚背内侧击球→触球点偏球的一侧→支撑脚对准目标外侧→随球动作向内侧→球产生旋转弧线→香蕉球·电梯球→贝克汉姆式任意球→关键=脚法+力量+旋转的结合→练习：定点→运动中→对抗中'
        ]
    },
    trace_sport3_badminton: {
        title: '羽毛球专项——扣杀技术、网前小球、后场高远球',
        chain: [
            '羽毛球专项=在羽毛球基础技术基础上→深化专项技术→①扣杀技术=直接得分利器→②网前小球=精细控制→③后场高远球=调动对手→从基础到专项的跨越',
            '扣杀技术→侧身架拍→转体引拍→在空中最高点鞭打击球→拍面下压→手腕内旋发力→落地时屈膝缓冲→杀球种类=正手杀球·头顶杀球·点杀(轻杀)→常见错误：击球点太低·发力不充分·手腕没有内旋→安全注意：充分热身肩关节',
            '网前小球→搓球(拍面切击球托底部使球翻滚)→放网前球(手指手腕精细控制贴网)→勾对角(手腕发力将球勾向对角)→网前球比的是手感+心态+反应→谁先慌谁就失误→练习：多球反复→对练→实战'
        ]
    },
    trace_sport3_tabletennis: {
        title: '乒乓球专项——弧圈球、发球抢攻、削球防守',
        chain: [
            '乒乓球专项=在乒乓球入门技术基础上→深化专项技术→①弧圈球=最核心的进攻技术→②发球抢攻=比赛得分的重要手段→③削球防守=以守为攻→从入门到专项的进阶',
            '弧圈球→前冲弧圈球(速度快·弧线低)→加转弧圈球(旋转强·弧线高)→侧旋弧圈球(带侧旋·增加变化)→动作要领=引拍至身体右后下方→转腰→蹬地→挥臂→摩擦球的中上部→重心前移→核心=摩擦+发力+节奏→「弧圈球是乒乓球技术的皇冠」',
            '发球抢攻→发球=旋转变化(上旋·下旋·侧旋·不转)+落点变化(近网·底线·中路·边线)→发球后准备第三板进攻→强攻或控制→发球抢攻是乒乓球比赛中的主动得分模式→练习：发球训练→发球后衔接→比赛模拟'
        ]
    },
    trace_sport3_tennis: {
        title: '网球基础——正手击球、反手击球、发球技术',
        chain: [
            '网球基础=网球运动的入门技术→①正手击球=最基础最常用的击球方式→②反手击球=双手反手或单手反手→③发球技术=比赛开始的第一拍→从零基础到能打比赛',
            '正手击球→准备姿势(分腿垫步)→侧身引拍→转体挥拍→击球点在身体前侧方→随挥动作完整→握拍方式=东方式·半西方式·西方式→常见错误：击球点太晚·引拍太大·手腕松→练习：对墙练→场地对打→模拟比赛',
            '发球技术→侧身站位→抛球(手臂伸直上抛)→引拍→"挠背"动作→挥拍击球→最高点击球→随挥完成→发球=平击发球(速度快)·上旋发球(过网高·落地弹跳高)·侧旋发球(弧线变化)→常见错误：抛球不稳·击球点太低·发力过早'
        ]
    },
    trace_sport3_btactics: {
        title: '篮球战术——快攻、联防、人盯人防守',
        chain: [
            '篮球战术=从个人技术到团队体系的跃升→①快攻=防守反击的得分利器→②联防=区域防守体系→③人盯人防守=最基础的防守战术→战术执行力决定比赛胜负',
            '快攻→抢到防守篮板→第一时间长传给快下的队友→以多打少→快速得分→快攻三要素：速度·传球·跑位→常见快攻站位=三线快攻(左中右三条线)→快攻口诀：抢到篮板→转身→长传→快下→上篮',
            '联防战术→2-3联防(防内线为主)→3-2联防(防外线投篮)→1-3-1联防(防中路突破)→区域分工明确+轮转补位+沟通呼应→联防优势=保护篮下·节省体力→联防弱点=外线投篮空隙·底角三分→「联防是人盯人和区域防守的结合」'
        ]
    },
    trace_sport3_ftactics: {
        title: '足球战术——442阵型、433阵型、越位陷阱',
        chain: [
            '足球战术=从基本技术到战术体系→①442阵型=最经典的足球阵型→②433阵型=现代足球的主流→③越位陷阱=防守战术的高级应用→战术素养决定比赛胜负',
            '442阵型→4后卫+4中场+2前锋→中场平行站位或菱形站位→优势=攻守平衡·中场控制力强→劣势=边路可能被突破→适合=稳扎稳打的球队→代表人物：弗格森的曼联',
            '433阵型→4后卫+3中场+3前锋→中场三角站位(1后腰+2中前卫)→优势=进攻火力猛·边路威胁大→劣势=中场人数少防守压力大→适合=进攻型球队→代表人物：瓜迪奥拉的巴萨·曼城',
            '越位陷阱→防守方统一快速前压→让进攻方落入越位位置→造越位=全队步伐一致→破越位陷阱=反越位跑位→在传球瞬间精准启动→越位规则=进攻方传球瞬间接球队员比倒数第二名防守队员更靠近对方球门线'
        ]
    },
    trace_sport3_vtactics: {
        title: '排球战术——中一二、边一二、后排进攻',
        chain: [
            '排球战术=从垫球扣球到战术配合→①中一二=最基本的进攻阵型→②边一二=进阶进攻阵型→③后排进攻=立体化进攻→战术配合让排球不再是"垫来垫去"',
            '中一二阵型→二传手站在3号位(中间)→前排两名攻手在4号位和2号位→二传分别向两侧传球→进攻点明确→适合初学者→优势=简单稳定·容易上手→劣势=进攻点少容易被拦',
            '边一二阵型→二传手站在2号位(右边)→前排攻手在3号位和4号位→可以打快球·背飞·后排进攻→进攻点更多变→优势=进攻变化多→劣势=对二传要求高',
            '后排进攻→后排队员(1号位·6号位·5号位)在三米线后起跳进攻→后排进攻增加进攻点→立体化进攻=前排+后排同时威胁→现代排球标配→中国女排的战术特色'
        ]
    },
    trace_sport3_doubles: {
        title: '双打配合——羽毛球/乒乓球双打的站位与轮转',
        chain: [
            '双打配合=从个人技术到双人默契→①羽毛球双打=攻防站位与轮转换位→②乒乓球双打=一人一板的轮换击球→双打不只看个人技术更看配合意识',
            '羽毛球双打→进攻站位(前后站位)→一人前场封网一人后场扣杀→防守站位(平行站位)→两人各守半边→攻防转换=从平行到前后的轮转→轮转时机=主动进攻时→前场队员后退到后场→后场队员前移到前场→双打核心=站位+轮转+默契+补位',
            '乒乓球双打→一人一板交替击球→站位=击球后迅速让位给搭档→搭档在击球后也要迅速让位→双打规则=必须交替击球·发球必须从本方右半区发到对方右半区→关键=步伐配合+击球节奏+不让球掉地上→双打比单打更考验配合'
        ]
    },
    trace_sport3_comm: {
        title: '战术沟通——场上如何有效交流',
        chain: [
            '战术沟通=赛场上最容易被忽视的软实力→①语言沟通=简洁明确的指令→②非语言沟通=手势·眼神·身体语言→③沟通时机=暂停·死球·比赛间隙→好的沟通=球场上的第六人',
            '语言沟通→篮球="左边·右边·换防·我来·篮板"→足球="身后·换位·回传·直塞"→排球="我来·出界·吊球·快攻"→沟通原则=简洁·清晰·及时·正向→避免指责队友→多用"我们"少用"你"',
            '非语言沟通→手势=篮球裁判手势·足球战术手势→眼神=确认传球方向·确认防守策略→身体语言=竖大拇指·鼓掌鼓励→沟通时机=死球时·暂停时·换人时→场上队长=沟通的枢纽→「好的沟通能让五个人打出一个人的默契」'
        ]
    },
    trace_sport3_breferee: {
        title: '篮球裁判手势与犯规判罚',
        chain: [
            '篮球裁判=比赛公平的守护者→①裁判手势=比赛中的无声语言→②犯规判罚=维护比赛规则→③裁判素养=公正·果断·专业→懂裁判规则才能看懂比赛',
            '裁判手势→得分手势=1分(1指)·2分(2指)·3分(3指)→犯规手势=打手(击腕)·推人(双手前推)·阻挡(双手叉腰)·走步(双手转拳)→违例手势=二次运球(双手拍打)·回场(手指向后指)→手势系统=裁判员·记录台·运动员之间的沟通桥梁',
            '犯规判罚→个人犯规=打手·推人·阻挡·拉人·技术犯规→全队犯规累计=每节5次后每次犯规罚球→投篮犯规=罚球→非投篮犯规=边线发球→技术犯规=对方罚球+球权→裁判法=有利/无利原则·保持比赛流畅性'
        ]
    },
    trace_sport3_freferee: {
        title: '足球越位规则与红黄牌使用',
        chain: [
            '足球裁判规则=比赛秩序的基石→①越位规则=足球最复杂也最核心的规则→②红黄牌=纪律处罚体系→③VAR视频助理裁判=现代足球的技术革命→规则+裁判=公平竞赛的保障',
            '越位规则→进攻方传球瞬间→接球队员比倒数第二名防守队员更靠近对方球门线→越位位置本身不犯规→参与进攻才犯规→不存在越位的情况=球门球·界外球·角球·在本方半场→越位判罚=间接任意球→越位是足球比赛中最具争议的判罚',
            '红黄牌体系→黄牌=警告(危险动作·战术犯规·拖延时间·不尊重裁判)→红牌=罚下(严重犯规·暴力行为·故意手球·辱骂裁判·两张黄牌=红牌)→红牌罚下=球队少一人作战→红黄牌的目的=保护球员安全·维护比赛纪律'
        ]
    },
    trace_sport3_bpreferee: {
        title: '羽毛球/乒乓球计分规则与发球规则',
        chain: [
            '小球类裁判规则=比赛的准绳→①羽毛球计分规则=每球得分制→②乒乓球计分规则=11分制→③发球规则=比赛的起点→懂规则才能公平竞赛',
            '羽毛球计分规则→3局2胜→每局21分→每球得分制→20平后需领先2分→最多到30分→发球规则=得分方发球→单打=发球方得分偶数时在右区发球奇数时在左区→双打=发球方得分偶数时由右区队员发球→发球时拍面低于手腕·双脚不移动·不过腰发球',
            '乒乓球计分规则→采用11分制→每2分换发球→10平后每1分换发球→需领先2分→比赛可采用7局4胜或5局3胜→发球规则=手掌张开·垂直上抛16cm以上·在球下降期击球→球先落己方台面再过网→无遮挡发球→发球擦网重发'
        ]
    },
    trace_sport3_organize: {
        title: '小型比赛的组织流程——抽签、赛程表、计分方法',
        chain: [
            '比赛组织=体育课的综合实践→①抽签分组=公平公正的起点→②赛程表=比赛的路线图→③计分方法=比赛结果的标尺→组织比赛=体育能力的综合体现',
            '抽签分组→种子选手(按实力分档避免过早相遇)→抽签→分组→单循环赛(组内每队都碰面)→淘汰赛(输一场就出局)→混合赛制=小组循环+淘汰赛→抽签原则=公平·随机·种子保护',
            '赛程表设计→参赛队伍数量→比赛场地数量→比赛时间安排→赛程表格式=时间·场地·对阵双方→计分方法=胜3分·平1分·负0分(足球)→胜2分·负1分(篮球/排球)→积分相同看胜负关系→再看净胜分→最后看总得分'
        ]
    },
    trace_sport3_spirit: {
        title: '体育精神与赛场礼仪',
        chain: [
            '体育精神=体育教育的灵魂→①尊重对手=竞技体育的基本素养→②尊重裁判=规则意识的体现→③尊重观众=体育文化的传承→体育精神超越胜负',
            '尊重对手→赛前握手致意→赛后握手致谢→不恶意犯规→不嘲讽对手→比赛中尊重对手的精彩表现→"场上是对手场下是朋友"→奥运精神=更快·更高·更强·更团结',
            '尊重裁判→接受裁判判罚·不争论→有问题通过正式渠道申诉→理解裁判也是人也会犯错→尊重规则意识→尊重观众→文明观赛·不喝倒彩·为精彩表现鼓掌→体育精神是终身的品格教育→「输赢是一时的·品格是一生的」'
        ]
    },
    trace_sport3_sinjury: {
        title: '常见专项运动损伤——篮球踝关节扭伤、网球肘、足球膝关节损伤',
        chain: [
            '专项运动损伤=不同运动项目特有的损伤风险→①篮球踝关节扭伤=最常见的篮球损伤→②网球肘=持拍类运动的职业损伤→③足球膝关节损伤=最严重的运动损伤之一→了解专项损伤是预防的第一步',
            '篮球踝关节扭伤→跳起落地踩到别人脚→足内翻→外侧韧带拉伤→瞬间剧痛+肿胀→预防=护踝·合适篮球鞋·加强踝关节小肌群力量→最危险=习惯性崴脚→韧带松弛→反复扭伤→「崴过一次脚这只脚就成了"易碎品"」',
            '网球肘→医学名为肱骨外上髁炎→前臂伸肌腱在肘部附着点反复牵拉→慢性劳损→症状=肘外侧疼痛·握力下降·拧毛巾时疼痛→高发人群=网球·羽毛球·乒乓球→预防=正确握拍·充分热身·加强前臂肌肉力量→治疗=休息·冰敷·物理治疗·严重时手术'
        ]
    },
    trace_sport3_warmup: {
        title: '运动前的专项热身与运动后的拉伸',
        chain: [
            '专项热身与拉伸=科学训练的重要环节→①热身=激活身体进入运动状态→②拉伸=放松肌肉促进恢复→③不同运动需要不同的热身和拉伸→热身+拉伸=运动损伤减半',
            '专项热身→第一步=全身动态热身(5分钟慢跑·开合跳·高抬腿)→第二步=关节活动(颈·肩·腰·髋·膝·踝)→第三步=专项热身(篮球=运球投篮·足球=传球跑动·羽毛球=挥拍步法)→热身的核心=让身体温度升高·关节润滑·神经激活→热身不是浪费时间·不热身才是！',
            '运动后拉伸→静态拉伸(每个动作保持15-30秒)→针对当天运动的主要肌群→篮球=拉伸大腿前后侧·小腿·肩背→足球=拉伸大腿前后侧·髋部·腹股沟→拉伸的好处=缓解肌肉酸痛·促进乳酸代谢·保持柔韧性·预防损伤'
        ]
    },
    trace_sport3_kttape: {
        title: '肌内效贴布（KT贴）的使用方法',
        chain: [
            '肌内效贴布=运动防护的"魔法贴布"→①KT贴的原理=提拉皮肤增加皮下空间→②常见贴法=根据不同部位和目的→③KT贴的应用场景=预防·保护·康复→正确使用KT贴让运动更安全',
            'KT贴原理→弹性贴布拉起皮肤→增加皮肤和肌肉之间的空间→促进血液和淋巴循环→减轻疼痛→提供支撑但不限制关节活动→不同于传统运动绷带(限制活动)→KT贴=支撑+活血+自由活动→每贴可维持3-5天·防水',
            '常见贴法→踝关节贴法=八字绕踝+足底加强→膝关节贴法=Y型贴膝前+I型贴膝两侧→肩关节贴法=Y型贴覆盖三角肌→腰部贴法=H型贴脊柱两侧→贴之前=皮肤清洁干燥·不要涂乳液→贴好后用手摩擦使其发热粘牢→修剪圆角防止翘边'
        ]
    },
    trace_sport3_rehab: {
        title: '运动康复的基本原则——从受伤到重返赛场',
        chain: [
            '运动康复=受伤后的科学恢复之路→①急性期=RICE原则控制损伤→②康复期=循序渐进恢复功能→③重返赛场=功能评估+心理准备→康复不是等待·是主动恢复',
            '康复四阶段→第一阶段(急性期·伤后1-3天)=RICE原则·保护·无痛范围轻柔活动→第二阶段(恢复期·3天-2周)=消肿后·循序渐进增加活动范围·无痛下开始力量训练→第三阶段(功能期·2-6周)=恢复专项运动能力·运动模式重建→第四阶段(重返赛场·6周后)=功能测试达标·心理准备充分→康复的核心=不痛≠好了·功能恢复≠可以比赛',
            '康复心理→受伤后容易焦虑·沮丧·急于回到赛场→心理康复=接受受伤事实→设定康复小目标→每完成一个小目标给自己正面反馈→不急于求成→重返赛场前做好心理准备→「康复最好的速度是身体能承受的最快速度」'
        ]
    },
    trace_sport3_core: {
        title: '核心力量训练——预防损伤的基石',
        chain: [
            '核心力量训练=所有运动的基础→①核心肌群=腹肌·背肌·臀肌·骨盆底肌→②核心训练=稳定性+力量+耐力→③核心力量=预防损伤+提升运动表现→核心是身体的"发电站"',
            '核心肌群→不是只有腹肌(六块腹肌)→深层核心=腹横肌·多裂肌·盆底肌(稳定脊柱)→浅层核心=腹直肌·腹外斜肌·竖脊肌(产生运动)→核心功能=稳定躯干·传递力量·保护脊柱→核心力量不足→骨盆前倾·腰痛·运动代偿',
            '核心训练方法→平板支撑(基础)→侧平板支撑(侧面)→死虫式(深层核心)→鸟狗式(脊柱稳定)→卷腹(不是仰卧起坐！)→臀桥(臀部+核心)→训练原则=先稳定后力量→先静态后动态→每周3次→每次15分钟→「练好核心·你的身体就穿上了一件隐形的铠甲」'
        ]
    }
};
Object.assign(knowledgeTraceData, sport3TraceData);

// ========== 体育（四） 溯源链条数据 ==========
var sport4TraceData = {
    trace_sport4_basketball: {
        title: '篮球高阶技术——后仰跳投、交叉步突破、无球跑位',
        chain: [
            '篮球高阶技术=在篮球专项技术基础上→向更高层次进阶→①后仰跳投=面对防守的终极得分手段→②交叉步突破=最强突破技术→③无球跑位=篮球智商的体现→从"会打"到"打得聪明"的质变',
            '后仰跳投→乔丹的招牌动作→背对防守人→向后起跳→身体后仰拉开距离→最高点出手→防守者难以封盖→关键=核心力量(后仰时空中稳定)+出手时机(身体下落前)→常见错误：后仰过度失去平衡·跳投力量不够·出手不充分→「当防守密不透风，后仰就是答案」',
            '无球跑位→雷吉·米勒和雷·阿伦的看家本领→利用队友掩护(下掩护·上掩护·双掩护)→不断变换跑动路线→突然变向甩开防守→接球投篮→无球跑位的核心=阅读防守+利用掩护+时机判断→「球不一定要在你手里才能得分」'
        ]
    },
    trace_sport4_football: {
        title: '足球高阶技术——凌空抽射、马赛回旋、任意球战术',
        chain: [
            '足球高阶技术=在足球专项基础上→挑战更高难度→①凌空抽射=足球场上最震撼的射门→②马赛回旋=足球艺术的代表→③任意球战术=定位球的战术智慧→从熟练到艺术的跨越',
            '凌空抽射→球在空中飞行时直接射门→判断来球→调整身体位置→摆腿→用脚背正面或脚背内侧击球→射门时机=球在腰部高度最佳→常见错误：判断落点错误·摆腿时机不对·击球部位不准→经典案例：齐达内2002年欧冠决赛天外飞仙',
            '马赛回旋→齐达内的招牌动作→拉球转身360°过人→左脚脚底将球向后拉→身体同时旋转180°→右脚脚底接球继续拉→完成360°旋转→关键=球与身体的协调+流畅性+节奏→「马赛回旋不只是一个动作，它是足球的艺术」'
        ]
    },
    trace_sport4_volleyball: {
        title: '排球高阶技术——跳发球、后排进攻、双人拦网',
        chain: [
            '排球高阶技术=在排球专项基础上→向高水平迈进→①跳发球=最具攻击性的发球方式→②后排进攻=立体化进攻的核心→③双人拦网=团队防守的高级配合→从技术到战术的全面升级',
            '跳发球→助跑→起跳→在空中最高点大力击球→球高速旋转→飘忽不定→威力接近扣球→跳发球风险与收益并存(失误率高但得分率也高)→关键=抛球稳定+起跳时机+击球点控制→常见错误：抛球不稳·击球点太低·发力过程过猛→「一个好的跳发球=不战而屈人之兵」',
            '双人拦网→两名前排队员同时起跳→形成一道"墙"→封堵对方的扣球路线→双人拦网关键=同步起跳+手臂贴近+封堵角度一致→中间的缝隙是最大的破绽→拦网不是一个人的事→「一个人拦是一堵矮墙，两个人拦是一道长城」'
        ]
    },
    trace_sport4_badminton: {
        title: '羽毛球高阶技术——假动作、劈吊结合、多拍攻防',
        chain: [
            '羽毛球高阶技术=在羽毛球专项基础上→追求技术和战术的极致→①假动作=欺骗的艺术→②劈吊结合=进攻的节奏变化→③多拍攻防=体能与意志的较量→从熟练到精通的跨越',
            '假动作→引拍姿势伪装成扣杀→实际击球时改变拍面角度→变成吊球或放网→欺骗对手重心→让对手判断错误→常见假动作：杀变吊·吊变搓·直线变斜线→核心=引拍一致性(所有动作前的准备一样)+击球瞬间变化→「羽毛球是欺骗的运动——你永远不知道我下一拍是杀是吊」',
            '劈吊结合→劈杀(拍面斜切球托产生侧旋快速下落)+吊球(轻吊前场)→两种技术交替使用→让对手前后跑动→消耗对手体能→破坏对手站位→劈吊结合=进攻节奏的艺术→练习：多球交替劈吊→定点→移动→对抗'
        ]
    },
    trace_sport4_swimming: {
        title: '游泳专项——蛙泳/自由泳技术、转身技巧、出发入水',
        chain: [
            '游泳专项=大学游泳课程的进阶→①蛙泳技术=最基础也最难精的泳姿→②自由泳技术=速度最快的泳姿→③转身技巧+出发入水=比赛的关键环节→从"会游"到"游得快游得远"',
            '蛙泳技术→收腿(脚后跟靠近臀部)→翻脚(脚掌外翻)→蹬夹(向后向外蹬再向内夹)→滑行→手臂=外划→内划→伸臂→配合=一次划手+一次蹬腿+一次呼吸→蛙泳口诀："划手抬头吸气，伸手低头蹬腿"→常见错误：收腿时大腿前收太多(阻力大)、蹬夹不分(效率低)',
            '自由泳技术→身体呈流线型→转头换气(不是抬头!)→高肘划水(S型路线)→打腿(大腿带动小腿鞭状打水)→呼吸节奏=每划2次或3次换一次气→转身技巧=翻滚转身(快到池边时团身翻滚蹬壁)→出发入水=蹲踞式出发或抓台出发→入水角度40°最佳→水下海豚腿+出水划手'
        ]
    },
    trace_sport4_prep: {
        title: '赛前准备——对手分析、战术布置、心理调适',
        chain: [
            '赛前准备=比赛胜负的一半→①对手分析=知己知彼百战不殆→②战术布置=扬长避短的设计→③心理调适=最佳竞技状态的保障→赛前准备不充分=还没上场就输了一半',
            '对手分析→观察对手比赛录像→分析对手的优势(技术特长·常用战术)+弱点(体能差·技术短板·心态不稳定)→制定针对性战术→"限制对手优势+攻击对手弱点"→例如对手跳投准→贴身紧逼不给跳投空间→对手体力差→加快比赛节奏消耗对方→「知己知彼不是简单的知道，是看得透对方」',
            '心理调适→赛前紧张是正常的(适度紧张激发最佳状态)→过度紧张=呼吸急促·心跳加快·动作僵硬→调适方法：深呼吸(4秒吸7秒呼)、正向自我暗示("我准备好了")、听音乐放松、可视化想象(想象自己成功完成技术动作)→「心态决定状态·状态决定胜负」'
        ]
    },
    trace_sport4_adjust: {
        title: '赛中调整——暂停时机、换人策略、战术变化',
        chain: [
            '赛中调整=临场指挥的艺术→①暂停时机=改变比赛节奏的节点→②换人策略=人员轮换的智慧→③战术变化=根据场上形势灵活调整→赛中调整考验的是阅读比赛的能力',
            '暂停时机→对方打出一波高潮(连续得分)时→我方队员体能下降时→需要布置关键球战术时→比赛最后时刻需要布置最后一攻/最后一防→暂停的目的=打断对方节奏+稳定我方情绪+布置战术→暂停名言："暂停不是停下来，是换一个方式继续"',
            '换人策略→体能换人(队员体力下降)→战术换人(根据场上需要换上有特定技能的队员)→犯规换人(保护有犯规困扰的核心队员)→篮球换人时机=死球时→足球换人=3次换人机会(可换5人)→「换人不是否定谁·是用最合适的人打最合适的时刻」'
        ]
    },
    trace_sport4_review: {
        title: '赛后复盘——录像分析、数据统计、改进方案',
        chain: [
            '赛后复盘=从经验中学习→①录像分析=直观看到自己的问题→②数据统计=用数字说话→③改进方案=把问题变成进步的方向→复盘是把比赛经验转化为训练成果的过程',
            '录像分析→回看比赛录像→找出技术动作的细节(投篮手型·传球时机·防守站位)→找出战术执行的问题(快攻没有跑开·联防漏人)→对比自己比赛时的感觉和实际录像的差距→「录像不说谎·它告诉你最真实的自己」',
            '数据统计→篮球=得分·篮板·助攻·失误·投篮命中率·正负值→足球=传球次数·传球成功率·射门次数·跑动距离→数据不撒谎→通过数据找到自己的短板→例如命中率30%说明投篮选择有问题→失误多说明传球决策需要改进→「数据是复盘的眼睛」'
        ]
    },
    trace_sport4_pressure: {
        title: '临场发挥——如何在压力下保持稳定',
        chain: [
            '临场发挥=稳定输出的能力→①压力来源=外界期待·自我要求·关键时刻→②压力管理=身体+心理+呼吸→③关键球心态=平常心对待非凡时刻→临场发挥不是天赋·是训练出来的',
            '压力管理→身体层面=保持放松(紧张的肌肉做不出流畅的动作)→心理层面=专注当下(不想结果只想过程·不想"我不能失误"只想"我该做什么")→呼吸层面=腹式深呼吸(4秒吸气-4秒屏息-8秒呼气)→比赛中的实用技巧=关键球前深呼吸一次→给自己一个正向口令("专注")→「压力是把双刃剑——适度压力让你超常发挥·过度压力让你动作变形」',
            '关键球训练→在训练中模拟比赛压力(罚球不进全队罚跑·点球不进做俯卧撑)→让身体和大脑习惯在压力下做决策→关键球不是天赋·是训练的结果→「台上一分钟·台下十年功——关键球靠的不是运气·是平时一万次练习的肌肉记忆」'
        ]
    },
    trace_sport4_schedule: {
        title: '单循环赛与淘汰赛的编排方法',
        chain: [
            '赛制编排=竞赛组织的基础→①单循环赛=每队都碰面→②淘汰赛=输一场就出局→③编排方法=公平+高效+可操作→不同的赛制适合不同的比赛场景',
            '单循环赛→每个参赛队(人)都要与其他所有队(人)比赛一次→轮次=N-1(N为参赛队数·奇数时加"0")→总场数=N(N-1)/2→优点=最公平·每队都有相同数量的比赛→缺点=场次多·耗时长→适合=参赛队伍不多(8队以内)的比赛→常用编排法=固定轮转法(贝格尔编排法)',
            '淘汰赛→单败淘汰=输一场就出局→双败淘汰=输两场才出局→优点=场次少·效率高·紧张刺激→缺点=偶然性大·强队可能因一场失常而出局→种子设置=避免强队过早相遇→BYE轮空=参赛人数不是2的幂时有人首轮轮空→「淘汰赛=残酷但高效——没有第二次机会」'
        ]
    },
    trace_sport4_mixed: {
        title: '混合赛制——分组循环+交叉淘汰',
        chain: [
            '混合赛制=最实用的竞赛模式→①小组循环赛=初赛阶段→②交叉淘汰赛=决赛阶段→③兼顾公平与效率→混合赛制是校园体育比赛最常用的赛制',
            '第一阶段(小组循环)=将所有参赛队分成若干小组→组内单循环→每组前两名出线→优点=每队至少打几场比赛(不会一轮游)→第二阶段(交叉淘汰)=A组第一对B组第二→B组第一对A组第二→胜者争冠·负者争第三→优点=保留强队会师决赛的概率',
            '编排实例(16队篮球赛)→分4组每组4队→小组单循环(每组6场×4=24场)→各组前两名出线共8队→交叉淘汰(4场)→半决赛(2场)→决赛+季军赛(2场)→总计32场比赛→「混合赛制=先给你机会证明自己·再决定谁是最强」'
        ]
    },
    trace_sport4_referee: {
        title: '裁判长职责与裁判员分工',
        chain: [
            '裁判团队=比赛公平的保障→①裁判长=裁判团队的领导者→②裁判员分工=各司其职→③配合协作=裁判团队的专业素养→一个好的裁判团队让比赛顺利进行',
            '裁判长职责→赛前=检查场地器材·组织裁判员培训·统一判罚尺度→赛中=监督裁判工作·处理争议判罚·处理申诉→赛后=审核比赛成绩·撰写裁判报告→裁判长=裁判团的核心→「裁判长的权威不是来自职位·是来自公正和专业」',
            '裁判员分工(篮球)=主裁判(主吹)+副裁判(第一助理)+副裁判(第二助理)→三人分工：前导裁判(底线)+追踪裁判(后方)+中央裁判→轮转换位→记录台分工=计时员+24秒计时员+记录员+助理记录员→「裁判员不是一个人战斗·是一个团队在共同维护比赛规则」'
        ]
    },
    trace_sport4_ranking: {
        title: '比赛成绩记录与排名规则',
        chain: [
            '成绩记录与排名=比赛的最终判定→①成绩记录=精确规范的数据采集→②排名规则=公平透明的排序标准→③积分计算=胜负的数字表达→成绩管理是竞赛组织的最后一环',
            '排名规则(积分制)→胜3分·平1分·负0分(足球·排球)→胜2分·负1分(篮球·乒乓球)→积分相同排名规则→第一步看胜负关系(直接对话中谁赢了谁靠前)→第二步看净胜分(总得分-总失分)→第三步看总得分→第四步抽签→「排名规则不是简单的比积分·是一层一层的科学排序」',
            '成绩记录规范→每场比赛结束立即记录成绩→双方队长签字确认→记录员签名→裁判长审核→公示成绩→篮球数据=得分·犯规·暂停·换人→足球数据=进球·红黄牌·换人·伤停补时→成绩记录=不能有一个数字的错误→「一个数字错·整个排名可能乱」'
        ]
    },
    trace_sport4_event: {
        title: '运动会/体育节的组织流程',
        chain: [
            '大型体育活动组织=综合管理能力→①策划筹备=运动会成功的基础→②执行实施=比赛当天的运转→③总结收尾=善始善终→组织一场运动会=项目管理的实战训练',
            '策划筹备阶段(赛前30天)→成立组委会→确定比赛项目和赛程→场地预定和器材准备→制定竞赛规程(参赛资格·比赛规则·奖励办法)→报名→编排赛程→制作秩序册→召开领队会议→「80%的工作在赛前完成·只有20%在赛中执行」',
            '执行实施阶段(比赛当天)→开幕式(运动员入场·致辞·宣布开幕)→比赛按赛程表进行→检录处·成绩公告处·颁奖处各司其职→应急处理(天气变化·运动员受伤·器材故障)→闭幕式(宣布成绩·颁奖·闭幕致辞)→「举办一次运动会·等于上了一堂最生动的项目管理课」'
        ]
    },
    trace_sport4_concept: {
        title: '终身体育理念——毕业后如何坚持锻炼',
        chain: [
            '终身体育=大学体育课的终极目标→①理念认知=运动不是为了考试·是为了生活→②实用策略=把运动融入日常→③习惯养成=让运动成为本能→体育课会结束·运动不结束',
            '理念认知→终身体育≠每天跑5公里→终身体育=找到适合自己的运动方式并长期坚持→运动的本质=让自己身体和心理保持健康→毕业后运动障碍=没时间(最常见的借口)+没场地+没同伴+没动力→应对=运动不需要大块时间(30分钟就够)+运动不需要专业场地(小区楼下就能跑步)+运动不需要同伴(一个人也能练)',
            '习惯养成→固定时间(每天早上7点或晚上8点)→固定项目(选你真正喜欢的)→从小目标开始(第一周每天10分钟→第二周20分钟→第三周30分钟)→21天养成运动习惯→找到运动的乐趣(享受流汗·享受进步·享受运动后的畅快)→「21天后·运动不再是任务·是你一天中最期待的事」'
        ]
    },
    trace_sport4_prescription: {
        title: '个人运动处方的制定——运动类型、强度、频率、时长',
        chain: [
            '运动处方=个人化的科学锻炼计划→①FITT-VP原则=运动处方的核心框架→②目标设定=减重·增肌·提高耐力·改善柔韧性→③个性化方案=根据自身条件量身定制→运动处方是终身体育的导航系统',
            'FITT-VP原则→F=Frequency频率(每周运动次数·建议3-5次)→I=Intensity强度(中等强度=最大心率的60%-70%·高强度=70%-85%)→T=Time时间(每次30-60分钟不含热身拉伸)→T=Type类型(有氧运动+力量训练+柔韧性训练三者兼顾)→V=Volume总量(每周至少150分钟中等强度或75分钟高强度)→P=Progression进阶(每周增加不超过10%的负荷)→「FITT-VP不是公式·是你和身体的对话方式」',
            '处方示例(上班族减重)→F=每周4次→I=心率128-144次/分(中等偏高强度)→T=每次45分钟→T=周一慢跑+周三力量训练+周五游泳+周六打球→评估=每4周测一次体重和体脂→调整=根据进展微调强度或频率→「给自己开一张运动处方·你不需要医生·你就是自己的教练」'
        ]
    },
    trace_sport4_weight: {
        title: '运动与体重管理——有氧与无氧的结合',
        chain: [
            '体重管理=科学减重和增肌→①有氧运动=燃烧脂肪的主力→②无氧运动=提高基础代谢的关键→③两者结合=最佳的体重管理策略→体重管理不是节食·是科学运动+合理饮食',
            '有氧运动→持续15分钟以上·心率在最大心率60%-80%→主要消耗脂肪供能→常见有氧运动=慢跑·快走·游泳·骑车·跳绳→减脂效率=高强度间歇训练(HIIT)>持续中等强度>低强度→建议=每周3-5次有氧运动每次30-60分钟→「有氧=身体的脂肪焚烧炉」',
            '无氧运动→短时间高强度→主要消耗糖原供能→力量训练(深蹲·卧推·引体向上)→增加肌肉量→肌肉量提高=基础代谢率提高→即使不动的时候也在消耗更多热量→有氧+无氧结合=燃脂率最高→建议=每周2-3次力量训练+3次有氧→「有氧减脂·无氧塑形·缺一不可」'
        ]
    },
    trace_sport4_mental: {
        title: '运动与心理健康——运动如何缓解焦虑和压力',
        chain: [
            '运动与心理健康=运动不止锻炼身体→①运动释放快乐激素=内啡肽效应→②运动是天然抗焦虑药→③运动提升自信和社交→心理健康和身体健康同等重要',
            '内啡肽效应→运动30分钟以上→大脑释放内啡肽(天然的吗啡)→产生愉悦感和轻松感→俗称"跑者的快感(runner\'s high)"→运动后心情变好不是心理作用·是生理机制→同时降低压力激素(皮质醇)水平→「你心情不好的时候去跑一圈·不是因为问题解决了·是因为你的大脑化学环境变了」',
            '运动抗焦虑机制→运动时专注当下(步频·呼吸·节奏)→注意力从焦虑源转移到身体→焦虑的根源是过度思考过去或未来→运动把注意力拉回到"现在"→运动后更容易入睡(睡眠质量提高)→睡眠改善又进一步减轻焦虑→「运动不是让你不想问题·是让你换个视角看问题」'
        ]
    },
    trace_sport4_social: {
        title: '社会体育活动参与——马拉松、徒步、骑行、广场舞',
        chain: [
            '社会体育活动=终身体育的实践场景→①马拉松=挑战自我的极限运动→②徒步=回归自然的健康方式→③骑行=通勤+运动合二为一→④广场舞/健身操=社区体育的活力→让运动成为社交和生活方式',
            '马拉松→从5km→10km→半马(21.0975km)→全马(42.195km)→循序渐进·至少4-6个月准备→跑马拉松不是为了和别人比·是和自己比→跑马精神=坚持·自律·超越→安全第一=跑前体检·赛中补水和能量·量力而行→「跑马最好的成绩不是你跑了多快·是你感受到了跑步的快乐」',
            '徒步→越野徒步·登山·城市健走→亲近大自然→远离屏幕和喧嚣→低门槛·不需要专业技能→骑行→上下班骑行(通勤+运动双赢)→周末骑行(探索城市周边)→环保+健身+省钱→广场舞→社区体育的生动体现→社交+锻炼+娱乐三合一→「社会体育的精髓=运动+社交+快乐」'
        ]
    }
};
Object.assign(knowledgeTraceData, sport4TraceData);

// ========== 职业规划与就业指导 溯源链条数据 ==========
var careerplanTraceData = {
    trace_careerplan_mbti: {
        title: '自我认知的方法——MBTI、霍兰德测试、SWOT分析',
        chain: [
            `自我认知=职业规划的起点→"认识你自己"刻在古希腊德尔斐神庙上的五字真言→不认识自己就找不到适合自己的工作→①MBTI=了解性格偏好(外向E/内向I·感觉S/直觉N·思考T/情感F·判断J/感知P)→②霍兰德测试=发现职业兴趣(现实型R/研究型I/艺术型A/社会型S/企业型E/常规型C)→③SWOT分析=盘点优劣势机会威胁→三种工具互补=完整自我画像`,
            `MBTI性格测试→16种人格类型→不是算命是倾向性→INTJ型(建筑师)适合战略规划→ESFP型(表演者)适合销售市场→了解自己是"知己知彼"的知己→面试被问"你的缺点是什么"→用MBTI认知诚实回答+改进计划`,
            `霍兰德RIASEC模型→六边形职业兴趣理论→研究型(I)=喜欢思考分析=程序员/算法工程师→企业型(E)=喜欢领导说服=产品经理/管理者→选择工作=兴趣+能力+价值观三者交集→最理想的职业=你喜欢又擅长且符合你价值观的`
        ]
    },
    trace_careerplan_interest: {
        title: '兴趣与能力的匹配——你喜欢的不一定是你擅长的',
        chain: [
            `兴趣≠能力→你喜欢打游戏≠你有职业电竞选手的天赋→但兴趣是能力的催化剂→喜欢编程让你愿意花10000小时刻意练习→能力在练习中提升→能力提升后更有成就感→正向飞轮→从"喜欢做"到"做得好"再到"做得开心"`,
            `兴趣=你想做什么(主观偏好)→能力=你能做什么(客观实力)→匹配度=两圆交集→完全重叠(理想)→部分重叠(可培养)→几乎不相交(需要调整)→调整策略：能力够兴趣不够(培养兴趣→发掘工作中让你有成就感的点)→兴趣够能力不够(提升能力→参加培训/自学/刻意练习)`,
            `常见的职业兴趣测试→霍兰德职业倾向测试(RIASEC六边形)→MBTI职业性格测试(16种人格)→盖洛普优势识别器(34种天赋主题)→不是"测完就知道自己适合什么"→而是"提供思考框架，帮你更了解自己"→测试结果需要结合实际情况解读`
        ]
    },
    trace_careerplan_value: {
        title: '价值观与职业选择——什么对你来说最重要',
        chain: [
            `价值观=你做选择时的底层操作系统→高薪但996 vs 薪水一般但朝九晚五→国企稳定 vs 创业公司成长快→大厂光环 vs 小公司独当一面→没有对错只有"什么对你更重要"→价值观排序：薪资·成长空间·工作生活平衡·稳定性·社会影响力·人际关系·地理位置`,
            `职业价值观测试→职业锚理论(施恩)→8种职业锚：技术/职能型·综合管理型·自主/独立型·安全/稳定型·创业型·服务型·挑战型·生活型→找到你的职业锚=找到你不会放弃的核心需求→锚定后职业路径更清晰`,
            `价值观会变化→22岁看重成长空间→30岁看重薪资和工作生活平衡→40岁看重稳定和影响力→每阶段重新审视→"你以为你追求的是钱，其实你追求的是钱带来的安全感和自由"→弄清楚底层需求再做选择`
        ]
    },
    trace_careerplan_smart: {
        title: '目标设定——SMART原则制定职业目标',
        chain: [
            `SMART原则=Specific具体·Measurable可衡量·Achievable可实现·Relevant相关·Time-bound有时限→错误目标="我要找一个好工作"→正确目标="在2025年10月秋招结束前(S)拿到3个以上互联网大厂前端开发岗offer(M)通过刷LeetCode150题+做2个完整项目(A)匹配我的计算机专业背景(R)达成目标(T)"`,
            `长期目标→短期目标→行动计划的分解→5年愿景(成为XX领域专家)→年度目标(掌握XX技能、完成XX项目)→季度目标(通过XX认证、积累XX经验)→月度目标(学习XX课程、投递XX份简历)→每周目标(完成XX章节、参加XX场面试)→"罗马不是一天建成的，但每天都要搬砖"`,
            `SMART的反面是"假大空"→模糊目标=焦虑→清晰目标=行动力→目标可视化(写下来贴在墙上)→定期复盘(每周/每月检查进度)→灵活调整(环境变化时修正目标)→"计划赶不上变化，但有计划的人比没计划的人更快适应变化"`
        ]
    },
    trace_careerplan_jobs: {
        title: 'IT行业岗位全景图——前端、后端、算法、测试、运维、产品',
        chain: [
            `IT岗位全家福→前端工程师(HTML/CSS/JS+Vue/React→用户看到的界面)→后端工程师(Java/Python/Go+数据库→服务器端逻辑)→算法工程师(数学+Python+深度学习→AI模型)→测试工程师(自动化测试+性能测试→质量保障)→运维/SRE(Linux+容器+监控→系统稳定)→产品经理(需求分析+原型设计+数据驱动→产品方向)`,
            `不同岗位的能力模型→前端=审美+交互+性能→后端=架构+并发+存储→算法=数学+论文+实验→测试=细致+流程+自动化→运维=稳定+脚本+应急→产品=同理心+逻辑+商业→"没有最好的岗位，只有最适合你的岗位"→先了解所有岗位，再做选择`,
            `新兴岗位与趋势→DevOps工程师(开发+运维融合)→数据工程师(大数据处理+数据仓库)→安全工程师(攻防+合规)→AI产品经理(懂AI+懂产品)→区块链工程师→"未来5年这些岗位会更火"→关注行业趋势，提前布局`
        ]
    },
    trace_careerplan_company: {
        title: '如何研究一家公司——天眼查、脉脉、知乎、Glassdoor',
        chain: [
            `研究公司的"四维信息源"→①天眼查/企查查=看工商信息·注册资本·成立时间·法律诉讼→避免"明天就要倒闭的公司"→②脉脉=看员工评价·薪资水平·加班情况·离职率→"只有离职员工才说真话"→③知乎=看公司文化·技术氛围·面试经验→④Glassdoor/看准网=看外企评价·薪资·面试`,
            `公司信息的"冰山模型"→水面之上(官网、招聘JD、新闻报道)→水面之下(员工评价、离职率、薪资结构、技术栈)→"官网写得天花乱坠，脉脉一片骂声"→交叉验证多个信息源→关注"老员工"(3年以上)对公司的评价→新员工可能还在蜜月期`,
            `如何判断一家公司是否靠谱→①融资阶段(A轮→B轮→C轮→已上市)→②团队背景(创始人履历、核心团队)→③技术栈(用新技术还是老旧技术)→④业务模式(是否有盈利能力)→⑤加班文化(脉脉上搜"加班"关键词)→"选公司=选赛道+选老板+选团队"`
        ]
    },
    trace_careerplan_timeline: {
        title: '校招时间线——秋招7-11月、春招2-4月、实习全年',
        chain: [
            `校招时间线=生命线→秋招(7月提前批-8月正式批-9月集中面试-10月发offer-11月补录)→春招(2月启动-3月集中-4月收尾)→"秋招是主战场，春招是补录，错过秋招等于错过80%的机会"→大三/研二暑假就要开始准备→简历7月前完成→算法题8月前刷完→面试9月集中爆发`,
            `实习时间线→日常实习(全年都有，随时投递)→暑期实习(3-4月投递，7-8月实习)→暑期实习有转正机会→"先实习再秋招=有保底offer"→大三寒假找大厂实习→大三暑假实习转正→大四秋招从容应对`,
            `时间线背后的逻辑→企业招聘有预算周期→秋招=年度招聘计划的主体→春招=秋招的补充+考研落榜生的机会→"不要等到大四才开始准备"→大一到大三=积累期(项目+实习+技能)→大四=收割期(面试+offer+选择)`
        ]
    },
    trace_careerplan_salary: {
        title: '薪资谈判基础——了解行业薪资水平',
        chain: [
            `薪资的构成=base底薪+年终奖+股票/期权+补贴+福利→base底薪=每月固定收入→年终奖=1-6个月不等→股票/期权=长期激励(大厂常见)→补贴=租房补贴+餐补+交通补→福利=六险一金+体检+带薪年假→"不要只看base，要算总包(Total Package)"`,
            `如何了解行业薪资→①OfferShow小程序(各公司offer薪资)→②脉脉/知乎(搜索"XX公司薪资")→③Glassdoor/Levels.fyi(外企薪资透明)→④牛客网(校招offer比较)→⑤直接问学长学姐→"薪资是透明的，信息差就是钱"→了解行业水平才知道自己有没有被压价`,
            `薪资谈判原则→①不要主动报期望薪资→等HR先报价→②"我手上还有其他offer"=最好的筹码→③不要接受第一个offer价格→总可以再谈→④谈判时说自己研究的市场薪资范围→⑤谈好了再签→"薪资谈判不是菜市场砍价，是双方找到公平的平衡点"→应届生薪资谈判空间有限但仍有10-20%浮动`
        ]
    },
    trace_careerplan_template: {
        title: '简历模板与结构——个人信息、教育背景、项目经历、技能栈',
        chain: [
            `简历结构=(个人信息+教育背景+项目经历+技能栈+荣誉/证书)→个人信息=姓名+电话+邮箱+GitHub/博客(不要放照片·性别·年龄)→教育背景=学校+专业+学历+毕业时间+GPA(如果≥3.5)→项目经历=3-4个核心项目(用STAR法则)→技能栈=精通·熟练·了解(诚实标注)→荣誉/证书=奖学金+竞赛+英语→"一页纸原则"→简历越长HR越不看`,
            `好简历vs坏简历→好简历=简洁·量化·匹配岗位→坏简历=花哨·空泛·万能模板→"一份简历海投=自shi"→每个岗位都要微调简历→突出与JD(职位描述)匹配的技能和经历→"简历不是你的自传，是你的广告"→HR看简历6秒→前6秒决定你的命运`,
            `简历排版与工具→推荐工具：超级简历WonderCV·Canva简历模板·LaTeX(学术型)→排版原则：黑白打印友好·PDF格式·文件名="姓名+学校+岗位"→"不要用word格式"→"不要用花哨的模板"→"照片不是必须的(除非应聘前台/空乘)"→简洁专业是唯一标准`
        ]
    },
    trace_careerplan_star: {
        title: 'STAR法则写项目经历——情境、任务、行动、结果',
        chain: [
            `STAR法则=结构化叙事=S(Situation)情境·T(Task)任务·A(Action)行动·R(Result)结果→HR看简历=在6秒内找STAR→项目经历的黄金公式="在XX背景下(S)负责XX任务(T)通过XX方法(A)取得了XX成果(R)"→每一条都用数据量化→把"负责后端开发"改成"在双11高峰期(S)主导订单系统性能优化(T)通过Redis缓存+SQL优化(A)将响应时间从800ms降到120ms支撑10万+并发(R)"→数据是简历的硬通货`,
            `STAR不是简历模板是思维模式→面试·汇报·述职都用STAR→"在XX情况下我做了XX取得了XX结果"=万物皆可STAR→从学生到职场人最重要的能力是"把事情讲清楚"→STAR就是讲清楚的方法论`,
            `没有实习经历怎么写→课设项目=STAR化→"在数据库课程设计(S)负责设计并实现选课系统(T)采用Java+MySQL+前后端分离架构(A)系统支持500+并发选课获得优秀评分(R)"→关键是"用STAR思维包装真实经历"而不是编造→面试官问两句就能分辨真假`
        ]
    },
    trace_careerplan_mistakes: {
        title: '简历中的常见错误——花哨模板、无数据支撑、一份简历海投',
        chain: [
            `简历十大常见错误→①花哨模板(色彩太多·排版混乱)→②无数据支撑("提升了系统性能"→提升了多少？怎么证明？)→③一份简历海投(没有针对岗位修改)→④虚假信息(面试时被戳穿=诚信问题)→⑤个人评价啰嗦("本人性格开朗积极主动"=废话)→⑥错别字/语法错误(显得不认真)→⑦超过一页(HR没耐心)→⑧放生活照/自拍→⑨技能等级夸大("精通C++"=面试被问懵)→⑩联系方式错误(投了简历永远收不到回复)`,
            `简历优化自查清单→☐是否一页以内？→☐是否有数据量化？→☐是否匹配岗位JD？→☐是否有错别字？→☐文件名是否规范？→☐PDF格式？→☐"让朋友帮你读一遍，看他能不能在6秒内找到3个亮点"→"简历不是写给自己看的，是写给HR看的"`,
            `简历的A/B测试→同一岗位准备2个版本的简历→投不同公司→看哪个版本回复率高→持续优化→"数据驱动简历优化"→面试后复盘：面试官对你的简历说了什么？→什么问题被追问了？→什么问题被忽略了？→根据反馈调整简历`
        ]
    },
    trace_careerplan_portfolio: {
        title: '作品集与GitHub主页的打造',
        chain: [
            `作品集=技术能力的可视化→GitHub主页=你的编程名片→①GitHub Profile美化(头像+Bio+技能图标+Star统计)→②核心项目置顶(Pin 6个最好的项目)→③每个项目有README(项目介绍+技术栈+截图+在线Demo链接)→④代码提交绿点图(持续贡献的证明)→⑤参与开源项目(贡献PR=最好的简历)→"面试官90%会看你的GitHub"`,
            `个人作品集网站→推荐技术栈：GitHub Pages(免费)+VuePress/VitePress/Hexo→内容：个人介绍+项目展示+技术博客+联系方式→"一个在线作品集胜过100行简历描述"→部署成本=0元→域名可选(10元/年)→"大二就能做，大三就能用，大四就能拿offer"`,
            `非技术岗的作品集→产品经理：PRD文档+原型图+竞品分析报告→设计师：UI设计稿+作品集网站→运营：活动策划方案+数据分析报告→"任何岗位都可以有作品集"→作品集=能力的直接证据→"不要只告诉别人你会什么，要展示给别人看你做了什么"`
        ]
    },
    trace_careerplan_techiv: {
        title: '技术面常见题型——算法题、系统设计题、项目深挖',
        chain: [
            `技术面试的"三板斧"→①算法题(LeetCode中等难度为主→考察逻辑思维和编码能力)→②系统设计题(设计一个短链接系统/秒杀系统/消息队列→考察架构能力和工程经验)→③项目深挖("你做的这个项目，如果并发量提升100倍怎么办？"→考察项目深度和问题解决能力)→"算法题是敲门砖，系统设计是分水岭，项目深挖是定offer"`,
            `算法题备考策略→按专题刷LeetCode(数组·链表·二叉树·动态规划·图论)→每个专题刷10-15题→重点掌握：排序·二分查找·哈希表·滑动窗口·树的遍历·DP→"不要死记硬背，要理解解题思路"→面试时"先讲思路→再写代码→再分析复杂度"→代码写完后主动测试→"Bug free是加分项，有Bug能自己发现也是加分项"`,
            `系统设计题框架→①需求澄清(问清楚功能·用户量·数据量)→②系统接口设计(API设计)→③数据库设计(表结构+索引)→④架构图(画图说明)→⑤深入讨论(缓存策略·负载均衡·数据库分库分表)→"系统设计题没有标准答案，考察的是你思考的过程"→"多想多问多画图"`
        ]
    },
    trace_careerplan_behavior: {
        title: '行为面试——宝洁八大问、STAR回答法',
        chain: [
            `行为面试=通过过去的行为预测未来的表现→宝洁八大问=行为面试的黄金题库→①举例说明你领导团队完成一个困难目标→②举例说明你如何学习一个新技能→③举例说明你如何解决一个复杂问题→④举例说明你如何说服他人→⑤举例说明你如何与不同人合作→⑥举例说明你如何创新→⑦举例说明你如何设定高目标并达成→⑧举例说明你如何做决策→"每个问题准备2-3个真实案例"`,
            `STAR回答法=行为面试的标准答案→S(Situation)情境:"在大三课程项目中..."→T(Task)任务:"我负责带领一个4人团队..."→A(Action)行动:"我制定了周计划，用Git做版本管理..."→R(Result)结果:"项目提前2周完成，获得班级最高分95分"→"每个案例控制在2-3分钟"→"不要编故事，面试官会追问细节"`,
            `行为面试高频问题→"你最大的缺点是什么？"(说真实缺点+改进方案)→"你遇到过最大的困难是什么？"(用STAR)+"为什么选择我们公司？"(提前研究公司+真诚)→"你的职业规划是什么？"(短期+长期+与公司匹配)→"你如何看待加班？"(接受合理加班+强调效率)→"你期待的薪资是多少？"(反问+给范围+谈总包)→"你有其他offer吗？"(诚实+表达对这家公司的偏好)`
        ]
    },
    trace_careerplan_group: {
        title: '群面与无领导小组讨论技巧',
        chain: [
            `无领导小组讨论=6-10人围绕一个话题自由讨论→面试官观察不参与→考察：沟通能力·领导力·团队协作·逻辑思维→常见题型：排序题("沙漠求生选5样物品")·方案题("设计一个校园推广方案")·辩论题("996是否合理")→"不是说得最多的人通过，而是推动讨论最有效的人通过"`,
            `群面角色选择→①Leader(主导讨论框架→适合能力强的人→风险大)→②Timer(控制时间→适合细心的人→稳妥选择)→③Recorder(记录讨论要点→适合逻辑清晰的人→重要但不出彩)→④Reporter(最后总结发言→适合表达能力强的人→关键角色)→⑤Member(贡献观点→适合大多数人→"不抢角色但要持续输出有价值观点")→"没有最好的角色，只有最适合你的角色"`,
            `群面生存法则→①不要打断别人→②先肯定再补充("我同意XX的观点，同时我想补充...")→③不要沉默(至少发言3-5次)→④不要攻击他人→⑤用数据/事实支撑观点→⑥推动讨论进程("我们已经讨论了XX，接下来应该讨论XX")→⑦注意时间→⑧"群面淘汰率50-70%→准备比不准备强10倍"`
        ]
    },
    trace_careerplan_mock: {
        title: '模拟面试练习方法——对着镜子、录视频、找同学mock',
        chain: [
            `模拟面试的"三级训练法"→①自我练习(对着镜子练自我介绍→用手机录视频→回看发现问题：口头禅·眼神·手势·语速)→②同学Mock(找2-3个同学互相面试→一人当面试官一人当求职者→面试后互相反馈→"同学mock是最好的免费资源")→③平台模拟(牛客网·赛码·LeetCode模拟面试→真实面试环境→限时答题)→"模拟面试的次数=真实面试的通过率"→目标：正式面试前至少完成10次模拟面试`,
            `自我介绍模板→"面试官好，我是XX，就读于XX大学XX专业，预计XX年XX月毕业。我在校期间...(说2-3个亮点：项目/比赛/实习)。我申请XX岗位的原因是...(说1-2个理由：热爱+匹配)。我带来的优势是...(说1-2个技能/经验)。"→30秒/1分钟/2分钟三个版本都要准备→"自我介绍=面试的第一印象，决定面试官对你的好奇心"`,
            `面试后的复盘→每次面试后立即记录：①被问了哪些问题？→②哪些问题回答得好？→③哪些问题回答得不好？→④面试官的反应是什么？→⑤我学到了什么？→"面试是最好的学习→每次面试都是免费的职业咨询"→"不要把面试当成考试，把它当成对话和学习机会"`
        ]
    },
    trace_careerplan_followup: {
        title: '面试后的跟进——感谢信、结果查询、offer选择',
        chain: [
            `面试后24小时内→发送感谢信→邮件模板："尊敬的XX面试官，感谢您今天抽出时间与我交流XX岗位。通过今天的交流，我对XX(公司/团队/项目)有了更深入的了解。我更加确信我的XX(技能/经验)能为团队带来价值。期待您的回复。祝工作顺利！XX"→"感谢信=礼貌+再次表达意愿+让你在众多候选人中脱颖而出"→"很多人不写感谢信，你写了你就赢了"`,
            `面试结果查询→一般3-7个工作日→超过一周未回复→礼貌发邮件问HR："您好，我是XX，于XX日参加了XX岗位的面试，想了解一下面试结果，非常感谢！"→"不要每天追问，也不要完全不管"→如果被拒→礼貌回复："感谢您的反馈，希望未来有机会再次合作"→"保持联系，HR可能未来推荐其他岗位"`,
            `offer选择决策矩阵→多维因素：薪资·发展空间·工作地点·公司前景·团队氛围·工作内容·加班情况·福利→给每个因素打分(1-10分)→加权求和→"理性决策+直觉验证"→"选择offer=选择未来3-5年的生活"→"不要因为焦虑而接受不满意的offer"→"拿到offer后不要立即接受，要求2-3天考虑时间"→多offer时要坦诚沟通("我同时有另一个offer，需要时间考虑")`
        ]
    },
    trace_careerplan_comm: {
        title: '职场沟通技巧——向上汇报、跨部门协作、邮件写作',
        chain: [
            `向上汇报的"金字塔原理"→结论先行→再展开论据→"老板最关心的是结果，不是过程"→汇报模板："XX项目当前进展是XX，完成了XX%，遇到了XX问题，我需要XX支持，预计XX时间完成"→"不要只带着问题找老板，要带着解决方案"→"bad news early=坏消息要早说→给老板留出应对时间"`,
            `跨部门协作的"三三原则"→①明确三方：我是谁·对方是谁·共同目标是什么→②换位思考："对方部门为什么要配合我？这对他们有什么好处？"→③建立信任：先帮别人，再请别人帮你→"跨部门协作=利益交换+人情往来"→"请人帮忙要有礼貌，帮完忙要感谢，帮完要反馈结果"`,
            `邮件写作规范→标题：清晰概括(【XX项目】XX事项汇报)→收件人+抄送：收件人=需要行动的人，抄送=需要知道的人→正文：称呼+背景+内容+行动项+截止时间+签名→"一封邮件只讲一件事"→"重要邮件发送前检查3遍"→"回复邮件要及时(24小时内)"→"邮件不是聊天的替代品，是正式记录"`
        ]
    },
    trace_careerplan_time: {
        title: '时间管理与工作效率——番茄工作法、GTD、优先级矩阵',
        chain: [
            `番茄工作法=25分钟专注+5分钟休息=1个番茄→4个番茄后长休息15-30分钟→核心原理：人类注意力极限≈25分钟→"把大任务切成小番茄→每个番茄只做一件事→番茄进行中不被打断"→工具推荐：Forest(种树)番茄ToDo(极简)Focusmate(真人监督)→"番茄工作法=对抗拖延症的神器"`,
            `GTD(Getting Things Done)=清空大脑→收集所有待办(不做大脑的硬盘)→整理分类(2分钟能做完的立即做→需要做的排日程→委托他人的指派→暂时不做的放"将来/也许")→"大脑是用来想事情的，不是用来记事情的"→"把所有待办写下来=释放大脑内存"→每周回顾一次待办清单`,
            `四象限优先级矩阵→紧急重要(第一象限→立即做)→重要不紧急(第二象限→计划做→"这是拉开人与人差距的区域")→紧急不重要(第三象限→委托他人)→不紧急不重要(第四象限→尽量不做)→"大多数人80%的时间花在第三象限(紧急不重要)→真正高效的人把60%时间花在第二象限(重要不紧急)"→"忙和高效是两回事"`
        ]
    },
    trace_careerplan_burnout: {
        title: '职业倦怠预防与心理调适',
        chain: [
            `职业倦怠的三大信号→①情绪耗竭(每天上班像上刑→周末想到周一就焦虑)→②去人格化(对工作冷漠→"反正都是混日子")→③成就感降低(觉得自己做的工作毫无价值)→"倦怠不是懒，是长期压力积累的结果"→"倦怠不可耻，但需要正视和解决"`,
            `倦怠的预防策略→①工作与生活划清界限(下班后不处理工作消息→周末不加班)→②培养工作之外的兴趣爱好(运动·音乐·阅读·旅行)→③建立职场社交支持(找到能倾诉的同事/朋友)→④定期休假(不要等到筋疲力尽才休息)→⑤学会说"不"(不合理的工作量要敢于拒绝)→"你的健康比你的KPI重要"`,
            `心理调适的认知框架→"工作是生活的一部分，不是生活的全部"→"你的价值不取决于你的工作表现"→"每个人都有低谷期，低谷期也是成长期"→"如果一份工作让你持续痛苦，换工作不是失败，是自我保护"→"职业倦怠严重时→寻求专业心理咨询→不要一个人扛"→"辞职不是逃避，是重新选择"→但不要在情绪低谷时做重大决定`
        ]
    },
    trace_careerplan_growth: {
        title: '终身学习与职业转型——IT行业5年后的你会在哪里',
        chain: [
            `IT行业职业发展路径→技术路线(初级工程师→中级→高级→架构师→技术专家/CTO)→管理路线(技术骨干→技术经理→技术总监→VP/CTO)→创业路线(积累经验→找合伙人→创业)→自由职业(独立开发者·技术顾问·技术写作)→"前3年在技术深度的赛道上跑→3-5年做出方向选择(技术/管理/创业)"→"没有一条路是错的，但每条路需要的准备不同"`,
            `终身学习=IT行业生存的底层能力→"你的技能保质期=2-3年"→学习策略：①30%时间学基础(计算机基础·数学·英语)→②50%时间学当前技术栈(工作中用到的)→③20%时间学前沿技术(AI·区块链·Web3)→"不要追逐每一个新技术"→"技术会过时，但学习能力不会"→"保持好奇心=保持竞争力"`,
            `职业转型的三步法→①自我评估：我现在有什么技能？→②目标岗位：我想转什么方向？→③差距分析：我缺什么技能→制定学习计划→"转型不是从零开始→你的现有技能是杠杆"→"跨领域转型(技术→产品/技术→管理)→你的技术背景是独特优势"→"转型期6-12个月→要有耐心→要给自己容错空间"→"5年后的你=现在的选择×日复一日的积累"`
        ]
    }
};
Object.assign(knowledgeTraceData, careerplanTraceData);

var knowledgeDataLargedb = {

// ===== 第一章：数据库基础回顾与高级特性 =====
largedb_advanced: { title: '数据库基础回顾与高级特性', icon: '🏗️', course: '大型数据库应用', courseId: 'largedb',
    desc: '万丈高楼平地起，理解企业级数据库的第一步是扎实掌握经典关系模型和事务ACID原则，再横向对比Oracle与MySQL两大主流数据库的架构差异，最后深入表分区、物化视图、数据库链接等企业级高级特性——这是从"会用数据库"到"驾驭数据库"的关键一跃。',
    summaryCard: '关系模型回顾：表(Relation)=元组(Tuple)+属性(Attribute)，主键·外键·候选码。事务ACID：原子性Atomicity(全做或全不做)→一致性Consistency(事务前后数据满足约束)→隔离性Isolation(并发事务互不干扰)→持久性Durability(提交后永久保存)。Oracle vs MySQL架构对比：Oracle=多租户架构(CDB/PDB)·共享池·PGA→MySQL=插件式存储引擎(InnoDB/MyISAM)·连接线程模型。表分区：范围分区(RANGE)·哈希分区(HASH)·列表分区(LIST)——大表治理的利器。物化视图=查询结果物理存储→空间换时间。数据库链接DBLink=跨库查询的桥梁。',
    whyLearn: '一句话本质：数据库高级特性=从"增删改查"到"企业级数据管理"的分水岭——你写的不再是SELECT * FROM，而是分区表设计、物化视图刷新策略、跨库分布式查询。\n场景例子：电商订单表每月新增500万条→不分区的表查询越来越慢→按月范围分区后查询只扫描当月分区→速度提升百倍。BI报表需要汇总每日销售额→每次实时聚合耗时10分钟→建物化视图每天凌晨刷新→报表秒开。集团总部需要查询分子公司数据库→建DBLink→一条SQL跨库JOIN→告别手动汇总Excel。',
    keyPoints: [
        { id: 'largedb_acid', title: '关系模型与事务ACID回顾', desc: '关系模型：E.F.Codd 1970年提出——数据=关系(表)=元组(行)+属性(列)。主键=唯一标识一行(不可为空)。外键=跨表引用另一表的主键。候选码=可唯一标识元组的最小属性集。范式：1NF(属性不可分)→2NF(消除部分函数依赖)→3NF(消除传递函数依赖)→BCNF(消除主属性对码的部分依赖)。事务ACID：①Atomicity原子性——要么全做要么全不做，任何一步失败→ROLLBACK回滚到事务前状态。②Consistency一致性——事务执行前后数据库都满足所有约束(主键唯一·外键存在·CHECK条件)→转账前后总金额不变。③Isolation隔离性——并发事务之间互不干扰→每个事务都以为自己是独占数据库的→隔离级别：读未提交→读已提交→可重复读→可串行化。④Durability持久性——事务一旦提交(COMMIT)→数据永久保存→即使断电/宕机→重做日志(redo log)恢复→Oracle的Online Redo Log→MySQL的InnoDB redo log。' },
        { id: 'largedb_arch_compare', title: 'Oracle与MySQL的架构对比', desc: 'Oracle架构：①实例(Instance)=内存结构(SGA系统全局区)+后台进程(PMON/SMON/DBWn/LGWR/CKPT)。SGA包含：共享池Shared Pool(解析SQL·缓存执行计划→Library Cache+数据字典缓存)→数据库缓冲区Database Buffer Cache(缓存数据块·LRU算法)→重做日志缓冲区Redo Log Buffer(事务日志·LGWR写到磁盘)。②数据库(Database)=物理文件：数据文件(.dbf)·控制文件(.ctl)·重做日志文件(.log)。③多租户架构(Oracle 12c+)：CDB容器数据库(根)→PDB可插拔数据库(每个应用一个PDB)→隔离性+资源整合。④进程架构：专用服务器模式(每个连接一个进程·资源消耗大)→共享服务器模式(调度器+共享服务器进程池·适合高并发·类似连接池)。MySQL架构(InnoDB)：①连接层(线程池·每个连接一个线程→比Oracle进程模型轻量)。②SQL层(解析·优化·执行计划·查询缓存8.0已移除)。③存储引擎层(插件式·最大特色)：InnoDB(默认·支持事务·行锁·MVCC·B+树索引)→MyISAM(不支持事务·表锁·全文索引·适合只读)→Memory(数据在内存·重启丢失·适合临时表)。④物理文件：.ibd(表空间文件·每表一个)·ibdata1(共享表空间·undo日志)。核心差异：Oracle=重量级·功能全面·商业收费→银行/电信首选。MySQL=轻量级·开源免费·互联网标配→LNMP架构标配。' },
        { id: 'largedb_partition', title: '表分区技术（范围·哈希·列表分区）', desc: '表分区=将一张大表物理拆分成多个小片(partition)→逻辑上仍是一张表(SELECT无需改)→查询时只扫描相关分区(分区裁剪Partition Pruning)→大幅减少I/O。三种经典分区：①范围分区RANGE——按值的范围划分(订单表按月分区→PARTITION BY RANGE(order_date)→PARTITION p202501 VALUES LESS THAN (TO_DATE(\'2025-02-01\'))→查1月订单只扫p202501分区)。②哈希分区HASH——按哈希函数均匀分布(Oracle自动·MySQL需指定分区数)→PARTITION BY HASH(user_id) PARTITIONS 8→适合无明显范围特征的均匀分布数据(用户表)。③列表分区LIST——按离散值列表划分→PARTITION BY LIST(region)(PARTITION p_east VALUES(\'上海\',\'浙江\',\'江苏\'))→适合按地域/类别分区。复合分区：RANGE+HASH(按月范围+哈希子分区)→Oracle支持。分区优点：①查询加速(分区裁剪)→②维护方便(TRUNCATE/DROP单个分区·秒级)→③数据归档(历史分区移入低成本存储)→④高可用(分区损坏不影响其他分区)。分区缺点：①设计复杂→②分区键选择不当=热点分区(所有数据集中一个分区=不均衡)。' },
        { id: 'largedb_mview', title: '物化视图与临时表', desc: '物化视图Materialized View=普通视图是虚拟表(存SQL定义·每次查询现场计算)→物化视图是物理存储查询结果→空间换时间→适合复杂聚合查询(BI报表·数据汇总)。刷新策略：①COMPLETE完全刷新(清空重建·慢但准确→TRUNCATE+INSERT)。②FAST增量刷新(只更新变化数据·需物化视图日志MLOG$_→Oracle特有)。③FORCE优先FAST·失败则COMPLETE。④ON COMMIT实时刷新(源表COMMIT时自动刷新→适合实时性要求高)。⑤ON DEMAND按需刷新(手动调用DBMS_MVIEW.REFRESH或定时JOB→适合日报/周报)。临时表Temporary Table：①Oracle全局临时表(表定义永久·数据会话级/事务级→ON COMMIT DELETE ROWS/PRESERVE ROWS→不同会话互相看不到对方数据)。②MySQL临时表(CREATE TEMPORARY TABLE→会话结束自动删除→比普通表快·不写redo log)。应用场景：复杂报表中间结果暂存、批量数据处理(分步计算存临时表)→物化视图=长期加速·临时表=短期周转。' },
        { id: 'largedb_dblink', title: '数据库链接与分布式查询', desc: '数据库链接Database Link=从一个数据库连接到另一个数据库的通道→像操作本地表一样操作远程表→SELECT * FROM remote_table@dblink_name。创建DBLink(Oracle)：CREATE DATABASE LINK remote_db CONNECT TO username IDENTIFIED BY password USING \'tns_alias\'→必须有远程库的账号密码+TNS配置。分布式查询：SELECT a.name, b.order_total FROM local_customer a JOIN orders@remote_db b ON a.id=b.cust_id→跨库JOIN→性能注意：远程表数据通过网络传输→大量数据时极慢→尽量WHERE过滤后再JOIN。MySQL替代方案：FEDERATED引擎(类似DBLink但性能差)→不推荐生产使用→更常用应用层数据聚合(API调用/message queue/Canal同步)。分布式事务：跨库UPDATE需两阶段提交2PC→Oracle透明支持(PREPARE→COMMIT/ROLLBACK)→保证跨库一致性但性能代价大。DBLink应用场景：①集团总部查询子公司数据库→②数据迁移(INSERT INTO local_table SELECT * FROM source_table@old_db)→③跨库数据校验。安全注意：DBLink存储密码→定期更换·最小权限用户·限制IP访问。' },
    ],
    keyPatterns: { patterns: ['ACID = Atomicity·Consistency·Isolation·Durability', 'SGA = System Global Area——Oracle实例的核心内存区域', 'CDB/PDB = Container Database/Pluggable Database——Oracle多租户', 'MV = Materialized View——物化视图=查询结果物理存储', 'DBLink = Database Link——跨数据库查询的桥梁'], explanation: '企业级数据库的术语体系反映了其复杂的功能模块。Oracle的SGA/PGA内存架构、多租户CDB/PDB、以及物化视图等概念，是DBA必须精通的。MySQL的插件式存储引擎和线程模型则代表了另一种设计哲学。理解这些术语背后的设计权衡，是成为数据库架构师的第一步。' },
    interviewQuestions: [
        { q: '请详细解释事务ACID的四个特性，并说明数据库如何实现每个特性。', answer: '①Atomicity原子性：通过Undo Log(回滚日志)实现——事务执行前将旧值写入Undo→失败时根据Undo逆向操作恢复→Oracle的Undo表空间+MySQL的undo log。②Consistency一致性：由数据库约束(主键·外键·CHECK·NOT NULL)+应用层逻辑共同保证→数据库执行约束检查→违反则拒绝操作。③Isolation隔离性：通过锁机制(行锁·表锁·间隙锁)+MVCC多版本并发控制实现→Oracle使用Undo构造一致性读→MySQL InnoDB通过Read View+Undo实现快照读。④Durability持久性：通过Redo Log(重做日志)实现→事务提交时先写redo log(WAL预写日志)→再异步刷新数据页到磁盘→crash后根据redo log重做事务→Oracle的Online Redo Log→MySQL的InnoDB redo log。', examYears: [2022, 2023, 2024] },
        { q: 'Oracle和MySQL在架构设计上最核心的差异是什么？各适合什么场景？', answer: '架构核心差异：①进程vs线程——Oracle专用服务器模式每个连接fork一个进程(隔离性强但资源开销大)→MySQL每个连接一个线程(轻量但隔离性弱)。②内存架构——Oracle SGA+PGA复杂精细(共享池·Buffer Cache·Large Pool·Java Pool)→MySQL InnoDB Buffer Pool相对简单。③存储引擎——Oracle统一存储引擎(深度定制·极致优化)→MySQL插件式存储引擎(灵活·InnoDB/MyISAM/Memory可选)。④高可用——Oracle RAC(共享存储·多节点读写·企业标杆)→MySQL主从复制+MGR(逐步追赶)。场景选择：Oracle=金融核心交易(ACID极致保障)·电信计费(海量并发)·大型ERP→不差钱选Oracle。MySQL=互联网业务(成本敏感·读多写少)·初创公司(快速迭代)·中小型系统→开源免费·生态丰富。', examYears: [2021, 2023] },
        { q: '什么是分区裁剪(Partition Pruning)？设计分区键时需要考虑哪些因素？', answer: '分区裁剪=优化器根据WHERE条件自动判断只需要扫描哪些分区→跳过无关分区→减少I/O→分区表性能提升的核心机制。如SELECT * FROM orders WHERE order_date BETWEEN \'2025-01-01\' AND \'2025-01-31\'→按月分区→优化器只扫描p202501分区→其他分区完全跳过。分区键设计因素：①查询模式——最常用的WHERE条件列作为分区键(如订单日期→99%查询都带日期)②数据分布——避免热点分区(不能80%数据集中在一个分区→哈希分区可均匀分布)③维护需求——历史数据归档是否按时间？④分区数量——Oracle建议单表分区不超过1024个→MySQL建议不超过8192个。⑤跨分区查询——如果查询经常跨多分区→分区收益下降→慎用。反面案例：用user_id做范围分区→数据分布不均(某些用户订单多·某些少)→热点分区。', examYears: [2023, 2024] }
    ],
    relations: ['largedb_procedures', 'largedb_optimization', 'largedb_ha'],
    examHighlight: true, examYears: [2022, 2023, 2024],
    exampleQuestions: [
        { question: '某电商订单表orders有5000万行，按order_date查询最近3个月订单需要5秒。请设计分区方案优化查询。', solution: '方案：按月范围分区——CREATE TABLE orders(...) PARTITION BY RANGE(order_date) (PARTITION p202501 VALUES LESS THAN(TO_DATE(\'2025-02-01\')), PARTITION p202502 VALUES LESS THAN(TO_DATE(\'2025-03-01\')), ... PARTITION p_future VALUES LESS THAN(MAXVALUE));。效果：WHERE order_date>=\'2025-01-01\'→分区裁剪只扫3个分区→5000万→400万行→查询从5秒降到0.3秒。额外优化：在分区内建order_date索引→索引范围扫描更快。定期维护：每月新增下月分区→历史分区(>12个月)TRUNCATE或移入归档表。', hint: '分区键选查询最频繁的时间列→按月分区适配最常见的时间范围查询', examYear: '2024大型数据库期中' },
        { question: '集团总部需要每天汇总全国30个分公司的销售数据生成日报。设计一个高效的数据汇总方案。', solution: '方案一(DBLink实时查询)：总部建30个DBLink→每天定时JOB执行跨库汇总→INSERT INTO headquarters.daily_report SELECT region, SUM(amount) FROM sales@branch_01... UNION ALL sales@branch_02...→缺点：30个DBLink依次查询慢·一个分公司库宕机影响全局。方案二(物化视图+Canal同步)：各分公司通过Canal(阿里开源·MySQL binlog解析)实时同步销售数据到总部数仓→总部建物化视图每天凌晨增量刷新→日报查询秒级返回。方案三(消息队列)：分公司销售系统产生订单→发Kafka消息→总部消费消息→实时写入汇总表→日报直接查汇总表。', hint: '跨库汇总=数据传输+数据聚合两步→分布式架构优先考虑异步解耦(消息队列)', examYear: '2024大型数据库期末' },
        { question: 'Oracle多租户架构(CDB/PDB)相比传统单实例有什么优势？', solution: '多租户架构(Oracle 12c+)：一个CDB容器数据库包含多个PDB可插拔数据库。优势：①资源整合——多个PDB共享同一实例的SGA内存和后台进程→一台服务器可以跑多个应用库→减少服务器数量→降低运维成本。②快速克隆——PDB可以通过CREATE PLUGGABLE DATABASE pdb2 FROM pdb1快速克隆→几分钟搞定(传统方式需RMAN备份恢复数小时)。③统一管理——在根容器打补丁→所有PDB一起升级→补丁管理效率提高。④资源隔离——Resource Manager可以限制每个PDB的CPU/IO上限→防止一个应用吃光资源影响其他。应用场景：开发测试环境(每人一个PDB克隆·用完即删)→云数据库(每个客户一个PDB·资源隔离+共享实例)。', hint: '多租户=资源共享降低成本·隔离保证安全·克隆加速开发测试', examYear: '2024大型数据库期中' }
    ],
    selfTestQuestions: [
        { question: '事务ACID中，Isolation隔离性通过什么技术实现？', answer: '通过锁机制(行锁·表锁·间隙锁)+MVCC多版本并发控制实现。Oracle通过Undo构造一致性读(SELECT不阻塞DML)→MySQL InnoDB通过Read View+Undo实现快照读。', solutionLink: '隔离性=锁+MVCC→核心是「并发事务互不干扰"' },
        { question: 'Oracle的SGA包含哪些核心组件？', answer: 'Shared Pool(共享池·缓存SQL执行计划)、Database Buffer Cache(数据库缓冲区·缓存数据块)、Redo Log Buffer(重做日志缓冲区)、Large Pool(大池·并行查询/RMAN)、Java Pool(Java代码)、Streams Pool(流复制)。', solutionLink: 'SGA=Oracle实例的大脑→各组件分工明确' },
        { question: '表分区的核心优势是什么？什么场景不适合分区？', answer: '优势：分区裁剪加速查询、分区级维护(TRUNCATE单个分区)、数据归档简便、高可用。不适合：表本身小(<百万行)、查询模式不固定(经常全表扫描跨所有分区)、分区键设计不当导致热点分区。', solutionLink: '分区=大表治理利器→但不是所有表都需要分区' },
        { question: '物化视图和普通视图的本质区别是什么？', answer: '普通视图=存储SQL定义(每次查询现场计算)→不占存储空间但每次计算。物化视图=存储查询结果(物理存储)→占空间但查询极快→需要刷新机制保持数据更新。', solutionLink: '物化视图=空间换时间→用存储换查询速度' }
    ],
    knowledgeChain: [
        { step: 1, name: '数据库基础回顾', desc: '关系模型→事务ACID→范式理论→数据库设计的理论基础' },
        { step: 2, name: '企业级架构认知', desc: 'Oracle架构(SGA/PGA)→MySQL架构(存储引擎)→多租户CDB/PDB→理解数据库内核' },
        { step: 3, name: '高级特性', desc: '表分区→物化视图→DBLink→从基础SQL到企业级数据管理' },
        { step: 4, name: 'DBA→数据库架构师', desc: '企业级数据库能力=基础理论+架构认知+高级特性实战→驾驭海量数据' }
    ]
},

// ===== 第二章：存储过程与触发器 =====
largedb_procedures: { title: '存储过程与触发器', icon: '⚙️', course: '大型数据库应用', courseId: 'largedb',
    desc: '存储过程与触发器是数据库编程的核心利器——将业务逻辑封装在数据库层执行，减少网络往返，提升性能与安全性。从PL/SQL基础语法开始，逐步掌握存储过程、函数、触发器、包与异常处理，你将拥有在数据库内部编写高效业务逻辑的能力。',
    summaryCard: 'PL/SQL基础：变量声明·游标(显式/隐式·FOR循环→参数化)→条件IF-ELSIF-ELSE→循环LOOP/WHILE/FOR。存储过程=命名PL/SQL块·可带参数(IN/OUT/IN OUT)→CREATE OR REPLACE PROCEDURE→EXECUTE调用。函数=必须RETURN值→可在SQL中调用。触发器=事件驱动自动执行→DML触发器(BEFORE/AFTER·INSERT/UPDATE/DELETE)→替代触发器INSTEAD OF(视图)→系统触发器(DDL/登录/启动)。包Package=规范(声明)+包体(实现)→封装相关过程/函数/变量→模块化管理。',
    whyLearn: '一句话本质：存储过程=数据库里的"API"——把业务逻辑放到离数据最近的地方执行·减少网络开销·提升安全和性能。\n场景例子：银行转账业务——需要检查余额→扣款→加款→记录流水→4步必须在同一事务内→写成存储过程→应用只需调用transfer(src,dst,amount)→数据库内部完成所有操作→网络只传输一次调用和返回值→比应用层多次来回快几十倍。课程选课系统——学生选课时检查人数上限→存储过程在数据库层原子操作→防止超选。',
    keyPoints: [
        { id: 'largedb_plsql_basics', title: 'PL/SQL基础：变量·游标·条件·循环', desc: 'PL/SQL=Procedural Language/SQL——Oracle在SQL中加入过程化编程能力(变量·条件·循环·异常处理)→块结构[DECLARE声明→BEGIN执行→EXCEPTION异常→END]。变量声明：v_name VARCHAR2(50); v_count NUMBER := 0; v_date DATE := SYSDATE;→%TYPE锚定(表列类型自动匹配·v_id emp.id%TYPE)→%ROWTYPE锚定整行(v_rec emp%ROWTYPE)。游标Cursor=处理多行查询结果的指针→①显式游标：CURSOR c_emp IS SELECT * FROM emp;→OPEN→FETCH INTO→%FOUND/%NOTFOUND判断→CLOSE。②FOR游标(隐式)：FOR rec IN (SELECT * FROM emp) LOOP ... END LOOP→自动OPEN/FETCH/CLOSE·最常用。③参数化游标：CURSOR c_emp(dept_id NUMBER) IS SELECT * FROM emp WHERE deptno=dept_id。条件：IF condition THEN ... ELSIF condition THEN ... ELSE ... END IF。循环：LOOP ... EXIT WHEN ... END LOOP; WHILE condition LOOP ... END LOOP; FOR i IN 1..10 LOOP ... END LOOP。' },
        { id: 'largedb_stored_proc', title: '存储过程的创建与调用', desc: '存储过程=命名PL/SQL块(CREATE OR REPLACE PROCEDURE)→可带参数→编译后存储在数据库中→调用时直接执行编译好的代码(比动态SQL快)。语法：CREATE OR REPLACE PROCEDURE proc_name(param1 IN VARCHAR2, param2 OUT NUMBER, param3 IN OUT DATE) IS/AS [声明部分] BEGIN [执行部分] EXCEPTION [异常处理] END;。参数模式：①IN=输入参数(默认)→调用者传入值→过程内只读。②OUT=输出参数→过程赋值→调用者接收返回值。③IN OUT=输入输出→调用者传入初始值→过程修改→调用者获取修改后的值。调用方式：①EXECUTE proc_name(\'张三\', :out_count)→SQL*Plus/SQL Developer。②匿名块中调用：BEGIN proc_name(\'张三\', v_count); DBMS_OUTPUT.PUT_LINE(v_count); END;。③JDBC调用：CallableStatement cstmt = conn.prepareCall("{call proc_name(?,?)}")。权限：需要CREATE PROCEDURE系统权限→GRANT EXECUTE ON proc_name TO user→让其他用户调用。编译状态查询：SELECT * FROM USER_ERRORS查看编译错误。依赖管理：过程引用的表结构变了→过程状态变为INVALID→下次调用时自动重新编译。' },
        { id: 'largedb_func', title: '函数的创建与使用', desc: '函数Function=必须RETURN一个值的存储过程→可以在SQL语句中直接调用(过程不能)。语法：CREATE OR REPLACE FUNCTION func_name(param IN VARCHAR2) RETURN VARCHAR2 IS [声明] BEGIN [执行] RETURN 返回值; EXCEPTION [异常] END;。函数特性：①必须至少有1个RETURN语句→②函数名作为表达式使用(SELECT func_name(col) FROM table)→③不能包含DML操作(INSERT/UPDATE/DELETE)——但Oracle允许包含DML的函数在SELECT中调用(需声明PRAGMA AUTONOMOUS_TRANSACTION独立事务)→MySQL函数禁止DML。④函数的确定性：DETERMINISTIC关键字→相同输入总返回相同输出→可用于函数索引。函数vs存储过程：函数有返回值可以在SQL中使用→过程可以有多个OUT参数但没有返回值→「函数=计算机(输入→计算→返回)·过程=做事的机器人(执行操作)"。常用内置函数：NVL(空值替换)→DECODE/CASE(条件)·TO_CHAR/TO_DATE(类型转换)→SUBSTR/INSTR(字符串)。' },
        { id: 'largedb_trigger', title: '触发器：DML·替代·系统触发器', desc: '触发器Trigger=在对表执行INSERT/UPDATE/DELETE时自动触发执行的PL/SQL块→事件驱动→常用于审计·数据校验·复杂业务规则。DML触发器：CREATE OR REPLACE TRIGGER trig_name BEFORE/AFTER INSERT/UPDATE/DELETE ON table_name [FOR EACH ROW] BEGIN ... END;。①BEFORE触发器→在DML执行前触发(数据校验·修改:NEW值)。②AFTER触发器→在DML执行后触发(审计日志·异步通知)。③行级触发器FOR EACH ROW→每行触发一次→可引用:OLD(修改前值)/:NEW(修改后值)。④语句级触发器(默认)→整个SQL触发一次(不管影响多少行)→适合记录操作日志。INSTEAD OF替代触发器：创建在视图上→代替对视图的DML→自定义INSERT/UPDATE/DELETE逻辑→使不可更新的视图变得可更新。系统触发器：DDL触发器(BEFORE/AFTER CREATE/DROP/ALTER)→登录触发器(AFTER LOGON ON DATABASE)→启动触发器(AFTER STARTUP ON DATABASE)。MySQL触发器语法：CREATE TRIGGER trig_name BEFORE/AFTER INSERT/UPDATE/DELETE ON table_name FOR EACH ROW BEGIN ... END;→使用NEW/Old(没有冒号)→BEGIN...END内SQL语句需改分隔符DELIMITER。' },
        { id: 'largedb_package', title: '包（Package）与异常处理', desc: '包Package=规范和包体分离→规范(声明公共类型/变量/游标/过程/函数签名)→包体(私有变量+所有过程/函数的实现代码)→封装+模块化=Oracle最强大的代码组织方式。规范：CREATE OR REPLACE PACKAGE pkg_name IS PROCEDURE proc1(param IN VARCHAR2); FUNCTION func1(param IN NUMBER) RETURN NUMBER; g_company_name CONSTANT VARCHAR2(50) := \'OrbitEd\'; -- 全局常量 END pkg_name;。包体：CREATE OR REPLACE PACKAGE BODY pkg_name IS -- 私有变量(规范中没有) v_internal_counter NUMBER := 0; PROCEDURE proc1(param IN VARCHAR2) IS BEGIN ... END; FUNCTION func1(param IN NUMBER) RETURN NUMBER IS BEGIN ... END; END pkg_name;。包的优势：①一次加载全包入内存→后续调用无需重新编译→性能优于独立过程。②公有/私有分离→规范只暴露接口→包体实现细节隐藏→封装性。③全局变量/常量→跨会话不保留(会话级)→跨过程共享。异常处理：①预定义异常：NO_DATA_FOUND(隐式游标没数据)·TOO_MANY_ROWS(INTO返回多行·必须用游标)·ZERO_DIVIDE·DUP_VAL_ON_INDEX(唯一约束冲突)。②自定义异常：e_insufficient_funds EXCEPTION; PRAGMA EXCEPTION_INIT(e_insufficient_funds, -20001);→RAISE e_insufficient_funds。③RAISE_APPLICATION_ERROR(-20001, \'自定义错误消息\')→直接给客户端返回错误。' },
    ],
    keyPatterns: { patterns: ['PL/SQL = Procedural Language/SQL——Oracle的过程化SQL扩展', 'IN/OUT/IN OUT——存储过程参数模式', ':OLD/:NEW——触发器中的行前/行后值引用', 'Package = 规范(声明) + 包体(实现)——Oracle模块化核心'], explanation: '存储过程是数据库编程的基石。理解参数模式IN/OUT/IN OUT的区别，掌握触发器中:OLD/:NEW的使用场景，以及包的规范与包体分离设计，是写出高质量数据库代码的关键。触发器虽然强大但不宜滥用——过多触发器导致业务逻辑隐藏在数据库层→可维护性下降。' },
    interviewQuestions: [
        { q: '存储过程和函数的核心区别是什么？各适合什么场景？', answer: '核心区别：①函数必须有RETURN返回值→可以在SQL语句中调用(SELECT func(x) FROM dual)→适合计算型场景(金额计算·格式转换)。②存储过程可以没有返回值→可以有多个OUT参数→不能在SQL中调用→适合操作型场景(转账·批量数据处理)。③函数内DML限制→Oracle函数如果在SELECT中调用了DML需PRAGMA AUTONOMOUS_TRANSACTION→MySQL函数禁止DML。场景选择：计算员工税率→用函数→SELECT salary, calc_tax(salary) FROM emp。批量更新工资→用存储过程→EXEC update_salary(dept_id, 10%)。', examYears: [2022, 2023, 2024] },
        { q: '触发器中:OLD和:NEW分别表示什么？什么类型的触发器可以使用它们？', answer: ':OLD=触发前行的原始值。:NEW=触发后行的新值。只有行级触发器(FOR EACH ROW)可以使用:OLD/:NEW。各DML事件中可用性：①INSERT——:OLD全为NULL(插入前没有旧值)→:NEW有值(插入的新值)→可以修改:NEW值(BEFORE INSERT修改默认值)。②UPDATE——:OLD=修改前的值→:NEW=修改后的值→都可以引用和修改。③DELETE——:OLD=被删除行的值→:NEW全为NULL(删除后没有新值)。典型应用：审计触发器AFTER UPDATE→INSERT INTO audit_log VALUES(:OLD.id, :OLD.salary, :NEW.salary, SYSDATE)→记录工资变更。数据校验BEFORE INSERT→IF :NEW.age<0 OR :NEW.age>150 THEN RAISE_APPLICATION_ERROR(-20001,\'年龄不合理\')→阻止非法数据。', examYears: [2021, 2023] },
        { q: 'Oracle的Package包有什么优势？为什么说它是企业级开发的最佳实践？', answer: '包的优势：①性能——首次调用整个包加载到SGA→后续调用不重新编译→比独立过程快。②封装——规范暴露接口·包体实现细节→公有/私有分离→符合面向对象思想。③全局状态——包内的变量在会话生命周期内保持→可在不同过程间共享数据。④依赖管理——修改包体不影响依赖它的其他对象(只要规范不变)→修改包体不需要重新编译调用者。⑤代码组织——相关功能集中管理→如DBMS_OUTPUT/DBMS_SCHEDULER都是Oracle内置包。企业级最佳实践原因：大型系统可能有几百个存储过程→如果不分包→散落一地→维护噩梦。分包=按模块组织(用户管理包·订单处理包·报表包)→哪些过程在一起更清晰→「好的包设计=接口稳定·实现可以随时优化」。', examYears: [2023, 2024] }
    ],
    relations: ['largedb_advanced', 'largedb_optimization'],
    examHighlight: true, examYears: [2022, 2023, 2024],
    exampleQuestions: [
        { question: '编写一个存储过程，接受部门编号，返回该部门的员工总数和平均工资（使用OUT参数）。', solution: 'CREATE OR REPLACE PROCEDURE dept_stats(p_deptno IN NUMBER, p_count OUT NUMBER, p_avg_sal OUT NUMBER) IS BEGIN SELECT COUNT(*), AVG(salary) INTO p_count, p_avg_sal FROM emp WHERE deptno = p_deptno; EXCEPTION WHEN NO_DATA_FOUND THEN p_count := 0; p_avg_sal := 0; END dept_stats;。调用：DECLARE v_cnt NUMBER; v_avg NUMBER; BEGIN dept_stats(10, v_cnt, v_avg); DBMS_OUTPUT.PUT_LINE(\'人数:\'||v_cnt||\' 均薪:\'||v_avg); END;', hint: '使用SELECT...INTO直接给OUT参数赋值→注意NO_DATA_FOUND异常处理', examYear: '2023大型数据库期末' },
        { question: '设计一个触发器，当员工表emp的salary列被更新时，自动记录变更日志到salary_log表。', solution: 'CREATE OR REPLACE TRIGGER trg_salary_change AFTER UPDATE OF salary ON emp FOR EACH ROW BEGIN INSERT INTO salary_log(empno, old_salary, new_salary, change_date, change_user) VALUES(:OLD.empno, :OLD.salary, :NEW.salary, SYSDATE, USER); END trg_salary_change;。关键点：①AFTER UPDATE OF salary只关心salary列变更→②FOR EACH ROW每行触发→③:OLD.salary变更前工资:NEW.salary变更后工资→④USER返回当前数据库用户名。', hint: '只监控salary列用UPDATE OF salary→避免其他列更新也触发日志', examYear: '2024大型数据库期中' },
        { question: '创建一个包管理学生选课业务，包含：查询可选课程列表、选课(检查人数上限)、退课、查询已选课程学分总计。', solution: '规范：CREATE OR REPLACE PACKAGE course_mgmt IS TYPE course_rec IS RECORD(cno VARCHAR2(20), cname VARCHAR2(100), credit NUMBER, enrolled NUMBER, max_limit NUMBER); TYPE course_list IS TABLE OF course_rec; FUNCTION get_available_courses RETURN course_list PIPELINED; PROCEDURE enroll(p_sno VARCHAR2, p_cno VARCHAR2); PROCEDURE drop_course(p_sno VARCHAR2, p_cno VARCHAR2); FUNCTION total_credits(p_sno VARCHAR2) RETURN NUMBER; END course_mgmt;。包体定义各子程序实现→选课enroll需在数据库层检查人数上限+并发控制(SELECT...FOR UPDATE锁定课程行)→保证不超选。', hint: '选课=高并发场景→需在存储过程中用行锁防止超选→包是最佳组织方式', examYear: '2024大型数据库期末' }
    ],
    selfTestQuestions: [
        { question: '存储过程的IN、OUT、IN OUT参数有什么区别？', answer: 'IN=只读输入(调用者传值)→OUT=只写输出(过程赋值·调用者接收)→IN OUT=读写双向(调用者传值·过程修改·调用者读取修改后值)。', solutionLink: 'IN=进·OUT=出·IN OUT=进出双向' },
        { question: '触发器中的:NEW值可以在BEFORE触发器中修改吗？', answer: '可以！BEFORE触发器可以修改:NEW值(如自动填充创建时间:NEW.create_date:=SYSDATE)→这是BEFORE触发器最常见的用途之一。AFTER触发器不能修改:NEW值。', solutionLink: 'BEFORE可改:NEW→AFTER只能读不能改' },
        { question: 'MySQL有没有Package包的概念？', answer: '没有。Package是Oracle特有的模块化机制。MySQL中只能用独立的存储过程和函数→通过数据库名前缀或注释来逻辑分组→管理不如Oracle包方便。', solutionLink: 'Package=Oracle独家→MySQL只能用独立过程函数' },
        { question: '存储过程编译后状态变为INVALID的原因是什么？如何修复？', answer: '原因：过程引用的表结构被ALTER修改(加删列)→过程依赖的对象被DROP→权限被回收。修复：下次调用时Oracle自动尝试重编译→也可手动ALTER PROCEDURE proc_name COMPILE重新编译。', solutionLink: '依赖对象变化→状态INVALID→自动或手动重编译恢复' }
    ],
    knowledgeChain: [
        { step: 1, name: 'PL/SQL基础', desc: '变量→游标→条件→循环→掌握数据库编程的基本语法元素' },
        { step: 2, name: '存储过程与函数', desc: 'CREATE PROCEDURE/FUNCTION→参数模式→编译存储→从应用层调用数据库层逻辑' },
        { step: 3, name: '触发器与包', desc: 'DML触发器(审计/校验)→包封装→模块化管理→企业级数据库编程规范' },
        { step: 4, name: '数据库开发工程师→PL/SQL专家', desc: '存储过程+触发器+包=数据库编程三件套→业务逻辑数据库层实现' }
    ]
},

// ===== 第三章：SQL性能优化 =====
largedb_optimization: { title: 'SQL性能优化', icon: '🚀', course: '大型数据库应用', courseId: 'largedb',
    desc: 'SQL性能优化是区分"初级开发"和"高级开发"的核心能力。从读懂执行计划开始，掌握索引优化的精髓(B+树·位图·函数索引)，再到SQL语句调优和数据库参数配置——你将学会让慢查询从分钟级降到毫秒级的完整方法论。',
    summaryCard: '执行计划解读：EXPLAIN PLAN/AUTOTRACE→看懂TABLE ACCESS FULL(全表扫·要优化)→INDEX RANGE SCAN(索引范围扫·不错)→INDEX UNIQUE SCAN(唯一索引扫·最佳)→NESTED LOOPS/HASH JOIN/MERGE JOIN。索引优化：B+树索引(最常用·范围查询强)→位图索引(低基数列·OLAP)→函数索引(基于表达式/函数建索引)→复合索引(最左前缀原则)。SQL调优：避免SELECT *·WHERE左值用索引列·避免隐式类型转换·合理使用JOIN vs 子查询·UNION ALL代替UNION。参数调优：SGA/PGA内存分配·Buffer Pool大小·连接数·I/O配置。',
    whyLearn: '一句话本质：SQL性能优化=让数据库"少干活·干巧活"——同样的数据·同样的结果·SQL写法不同·性能差1000倍。\n场景例子：一个包含500万行的订单表查询"最近一周的订单」→没有索引→全表扫描5秒→加order_date索引→索引范围扫描0.01秒→快了500倍。一个JOIN查询用了NESTED LOOPS导致外层100万行每行都去内层查→改成HASH JOIN→内层先建哈希表→性能提升200倍。数据库CPU飙到100%→发现某SQL没走索引→加复合索引→CPU降回20%。',
    keyPoints: [
        { id: 'largedb_explain', title: '执行计划解读：EXPLAIN·AUTOTRACE', desc: '执行计划Execution Plan=优化器为SQL选择的执行步骤→是SQL优化最重要的依据→看不懂执行计划=SQL优化的"瞎子"。Oracle获取执行计划：①EXPLAIN PLAN FOR SELECT...→然后SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY)→预估执行计划(不实际执行·可能和实际有偏差)。②SET AUTOTRACE ON→SQL*Plus中自动显示执行计划+统计信息(实际执行)。③V$SQL_PLAN视图→查询共享池中真实执行计划。EXPLAIN关键信息：①Operation——访问路径(TABLE ACCESS FULL全表扫·INDEX RANGE SCAN索引范围扫·INDEX UNIQUE SCAN唯一索引扫·TABLE ACCESS BY INDEX ROWID回表)。②Rows——预估返回行数(优化器依据统计信息估算·偏差大说明统计信息过时)。③Cost——优化器计算的代价(相对值·仅用于比较不同计划·不是毫秒数)。④Time——预估执行时间。关键指标：Cardinality(行数估算)→与Rows对比→相差>10倍→统计信息过时→ANALYZE TABLE收集。consistent gets(逻辑读)→越小越好(每次读=从Buffer Cache取数据块→逻辑读多=性能差)。physical reads(物理读)→从磁盘读块→理想为0(数据全在内存)。MySQL EXPLAIN：EXPLAIN SELECT...→关注：type(ALL全表扫→ref索引用到→const主键·最佳)→key(使用的索引)→rows(扫描行数)→Extra(Using index覆盖索引·Using filesort额外排序·Using temporary临时表)。' },
        { id: 'largedb_index_opt', title: '索引优化：B+树·位图·函数索引', desc: '索引=数据库的"目录"——避免全表扫描→大幅加速查询→代价：占用额外存储·INSERT/UPDATE/DELETE需维护索引(写变慢)。B+树索引(最常用)：多层平衡树→叶子节点存所有数据并按序排列→叶子节点间有链表(范围查询超快)→查询O(log n)。适合：高基数列(值分散·如user_id)→范围查询(BETWEEN·>·<)→排序(ORDER BY直接利用索引序)。不适合：低基数列(只有男女两个值→过滤性差)→频繁更新的列(维护成本>收益)。位图索引Bitmap(Oracle特有)：用位图(bitmap)表示每个键值对应的行→AND/OR运算极快→适合低基数列(如性别/地区/状态)→数据仓库OLAP查询→不适合OLTP(更新锁整个位图段)。函数索引Function-Based Index：CREATE INDEX idx_lower_name ON emp(LOWER(ename))→解决WHERE LOWER(ename)=\'smith\'不走索引的问题→对表达式/函数结果建索引。复合索引：CREATE INDEX idx_dept_sal ON emp(deptno, salary)→最左前缀原则→WHERE deptno=10(走索引)→WHERE salary>5000(不走!)→WHERE deptno=10 AND salary>5000(走索引)→设计时最常用条件放最左。索引监控：Oracle——ALTER INDEX idx_name MONITORING USAGE→查看V$OBJECT_USAGE是否被使用→MySQL——SELECT * FROM sys.schema_unused_indexes。' },
        { id: 'largedb_sql_tuning', title: 'SQL语句优化：减少扫描·合理JOIN', desc: 'SQL优化的核心原则=减少数据扫描量→只访问需要的数据→让优化器选择最优路径。十大优化技巧：①避免SELECT *→只取需要的列→减少传输量+可能用覆盖索引(不回表)。②WHERE条件左值不用函数→WHERE LOWER(name)=\'abc\'不走索引→name=LOWER(\'abc\')或建函数索引。③避免隐式类型转换→WHERE id=\'123\'(id是NUMBER→\'123\'被隐式转NUMBER→走索引)→但如果id是VARCHAR→WHERE id=123→id被转为NUMBER→不走索引！④合理使用EXISTS vs IN→EXISTS找到第一个匹配就返回→适合外表小·内表大。IN先执行子查询→适合子查询结果集小。⑤UNION ALL代替UNION→UNION会去重排序→UNION ALL不去重→性能好很多。⑥WHERE条件顺序不重要(优化器自动重排)→但复合索引的最左前缀才重要。⑦大数据量分页优化→OFFSET过大时→用WHERE id>last_id替代OFFSET。⑧合理使用临时表→复杂查询拆分为多步→中间结果存临时表→避免嵌套过深。⑨大表JOIN小表→小表作为驱动表(外层)→HASH JOIN中小表建哈希表。⑩开启慢查询日志(Oracle:V$SQLAREA·MySQL:slow_query_log)→定期分析→针对优化。' },
        { id: 'largedb_param_tuning', title: '参数调优：内存·连接池·I/O', desc: '数据库参数调优=根据硬件资源和业务负载调整数据库配置参数→让数据库最大化利用硬件→避免资源浪费或不足。Oracle关键参数：①SGA_TARGET(自动内存管理总大小·通常设物理内存的40-60%)→SGA包含：shared_pool_size(共享池·SQL缓存)→db_cache_size(数据缓冲区·越大命中率越高)→②PGA_AGGREGATE_TARGET(进程全局区·排序/HASH/位图操作使用)→OLAP系统调大。③sessions/processes(最大连接数·每个连接大约占几MB PGA)→④optimizer_mode(ALL_ROWS全量优化→OLAP/FIRST_ROWS快速返回→OLTP)。MySQL(InnoDB)关键参数：①innodb_buffer_pool_size(缓冲池大小→建议物理内存的70-80%·MySQL最重要的参数)→缓存数据页和索引→命中率>99%为目标。②innodb_log_file_size(redo log文件大小→越大写性能越好但恢复越慢)。③max_connections(最大连接数·每个连接占用内存+线程)→过高可能OOM。④innodb_flush_log_at_trx_commit(0·1·2)→1最安全(每次提交刷盘)→2每秒刷盘(性能好·宕机丢1秒)→0性能最好但最不安全。连接池：应用层连接池(HikariCP·Druid)→避免频繁创建/销毁连接→连接复用→参数：最小连接数→最大连接数→连接超时→空闲检测。I/O优化：数据文件放SSD→redo log放独立高速磁盘→使用RAID 10(镜像+条带·性能+冗余)→MySQL的innodb_io_capacity(告诉InnoDB磁盘I/O能力→影响后台刷新速率)。' },
    ],
    keyPatterns: { patterns: ['EXPLAIN/AUTOTRACE = 执行计划分析工具——SQL优化的眼睛', 'B+Tree = 平衡多路搜索树——数据库索引的标准数据结构', '最左前缀原则 = 复合索引的匹配规则——设计索引的生命线', 'Buffer Pool = 内存数据缓冲区——MySQL性能的核心'], explanation: 'SQL优化的核心思想：读取更少的数据块(减少逻辑读)→尽量走索引(避免全表扫)→让优化器选择最佳JOIN方式→合理配置内存参数→持续监控慢查询。优化不是一次性工作，而是持续迭代的过程——业务在变，数据量在变，SQL执行计划也在变。' },
    interviewQuestions: [
        { q: 'EXPLAIN执行计划中，全表扫描(ALL)和索引扫描(ref)的区别是什么？什么情况下全表扫反而更快？', answer: '全表扫描(ALL)=逐块读取表的所有数据块→适合返回表中大量行(>20-30%总行数)→顺序读·多块读·I/O效率高。索引扫描(ref)=通过索引定位→回表取数据→适合返回少量行(<5-10%)→随机读·单块读→返回行多时回表开销大。全表扫更快的场景：①返回表中大部分行(如导出全部数据)→索引+回表的总I/O>全表扫。②表很小(几千行)→直接全表扫·不折腾。③索引列的选择性差(如性别索引→男女各一半→索引过滤后还要回表大量行)。面试核心：优化器通过统计信息(行数·列基数·数据分布直方图)自动决定全表扫还是走索引——我们通过EXPLAIN看到它的选择并判断是否合理。', examYears: [2022, 2023, 2024] },
        { q: '复合索引的最左前缀原则是什么？设计复合索引时需要考虑什么？', answer: '最左前缀原则：复合索引(a,b,c)→只在查询条件包含索引的最左列时才会使用。WHERE a=1(走索引)→WHERE a=1 AND b=2(走索引)→WHERE b=2(不走→缺少最左列a)→WHERE a=1 AND c=3(走索引但只用a列→c列不走因为跳过了b)。设计考虑：①最常用的查询列放最左→②区分度高的列放前面(过滤掉更多行)→③等值查询列放前面·范围查询列放后面→④WHERE/ORDER BY/GROUP BY共用时综合权衡。例如：WHERE deptno=? AND salary>? ORDER BY hire_date→建索引(deptno, salary)——deptno在最左→salary范围查询→ORDER BY hire_date无法用索引需要排序→如果要优化排序→建(deptno, hire_date, salary)但salary范围查询可能失效。', examYears: [2021, 2023, 2024] },
        { q: '数据库参数调优中，innodb_buffer_pool_size设置多大合适？设置过小或过大有什么影响？', answer: '建议值：物理内存的70-80%(专用于数据库的服务器)→如果服务器还跑应用→留够应用所需内存后剩余给Buffer Pool→通常不低于1GB。设置过小：数据页频繁从磁盘读→命中率低→磁盘I/O成为瓶颈→查询慢→CPU在等待I/O→吞吐量低。设置过大：占用过多内存→操作系统OOM Killer可能杀MySQL进程→交换空间使用(Swap)→性能反而下降→其他进程内存不足。监控指标：SHOW ENGINE INNODB STATUS→Buffer pool hit rate(命中率)>99%→如果<95%=Buffer Pool太小需扩大。如果命中率已经99%→再扩大收益不大→内存分配要平衡。实际案例：8GB服务器→应用2GB→系统2GB→MySQL 4GB→Buffer Pool设3GB→命中率98%→稳定运行。', examYears: [2023, 2024] }
    ],
    relations: ['largedb_advanced', 'largedb_procedures', 'largedb_warehouse'],
    examHighlight: true, examYears: [2022, 2023, 2024],
    exampleQuestions: [
        { question: 'SELECT * FROM orders WHERE YEAR(order_date)=2025查询很慢→分析原因并优化。', solution: '问题：YEAR(order_date)对列做了函数运算→即使order_date有索引也不走→全表扫描。优化方案：①方案一(改WHERE条件)：WHERE order_date>=\'2025-01-01\' AND order_date<\'2026-01-01\'→走order_date索引→范围扫描。②方案二(建函数索引)：CREATE INDEX idx_year_order ON orders(YEAR(order_date))→然后WHERE YEAR(order_date)=2025走函数索引。方案一更推荐→不额外建索引→通用性好。', hint: 'WHERE条件左值不要用函数→让索引列"裸着"比较', examYear: '2024大型数据库期中' },
        { question: '一个JOIN查询执行计划显示NESTED LOOPS→外层100万行→内层每次都全表扫→总耗时30分钟→怎么优化？', solution: '诊断：NESTED LOOPS=外层每一行→进入内层查询一次→100万次全表扫→I/O爆炸。优化方案：①检查内层表是否有合适索引→建索引让内层走索引扫描而非全表扫。②HASH JOIN更适合此场景→内层先全量读入建哈希表→外层每行O(1)哈希匹配→不反复扫内表。③检查统计信息→优化器选NESTED LOOPS说明它认为外层行数很少→实际有100万行→统计信息过时→ANALYZE TABLE更新统计→优化器可能自动选HASH JOIN。④强制HASH JOIN：SELECT/*+ USE_HASH(inner_table)*/ ...→Hint提示优化器用HASH JOIN。', hint: '大表JOIN大表→优先考虑HASH JOIN→让内层只扫一次建哈希', examYear: '2024大型数据库期末' },
        { question: 'MySQL慢查询日志显示某SELECT语句耗时5秒→EXPLAIN发现type=ALL rows=5000000→如何优化？', solution: '诊断：全表扫描500万行。分析步骤：①看WHERE条件列→哪个列常用来过滤？→加上索引。②如果WHERE条件有多个列→建复合索引(按最左前缀原则设计)。③如果WHERE条件用了LIKE \'%keyword%\'→前导%不走索引→考虑全文索引FULLTEXT→或搜索引擎ES。④检查SELECT后面是否SELECT *→如果只查3-4列→可以建覆盖索引(索引包含所有需要的列)→不回表→更快。⑤如果索引已经有但没走→检查是否有隐式类型转换或函数。优化后：建索引CREATE INDEX idx_xxx ON orders(filter_col)→EXPLAIN type=ref rows=100→5秒→0.01秒。', hint: 'type=ALL=全表扫描=必须加索引→从WHERE条件找索引列', examYear: '2024大型数据库期中' }
    ],
    selfTestQuestions: [
        { question: 'EXPLAIN中type=ALL和type=ref分别代表什么？', answer: 'ALL=全表扫描(最慢)→ref=非唯一索引查找(好)→const=主键/唯一索引查找(最佳)。优化目标：消除ALL→至少达到ref→理想const。', solutionLink: 'type从差到好：ALL→index→range→ref→eq_ref→const→system' },
        { question: '什么是覆盖索引(Covering Index)？', answer: '覆盖索引=索引包含查询需要的所有列→查询只需要扫描索引不回表→速度最快。如SELECT name,age FROM emp WHERE dept_id=10→建索引(dept_id,name,age)→EXPLAIN Extra显示Using index=覆盖索引。', solutionLink: '覆盖索引=索引中有所有数据→不用回表→最快查询方式' },
        { question: 'B+树索引为什么比B树更适合数据库？', answer: '①B+树所有数据在叶子节点→非叶子只存索引→每个节点可存更多索引项→树更矮→IO次数更少。②叶子节点有顺序链表→范围查询直接遍历链表→不用回溯。③查询稳定性好→每次查到底层→路径长度相同。', solutionLink: 'B+树=矮+叶子链表=范围查询利器→数据库首选索引结构' },
        { question: '什么时候不应该建索引？', answer: '①表很小(<几千行)→全表扫更快。②列的选择性差(如性别·0/1标记)→过滤效果差。③列频繁更新→维护索引代价>查询收益。④查询很少用到的列→建了也不用的索引=浪费空间并拖慢写操作。', solutionLink: '建索引=查询加速+写操作减速→权衡利弊·只为常用查询建索引' }
    ],
    knowledgeChain: [
        { step: 1, name: '看懂执行计划', desc: 'EXPLAIN→TABLE ACCESS→INDEX SCAN→JOIN方式→执行计划=优化第一步' },
        { step: 2, name: '索引设计与优化', desc: 'B+树→复合索引(最左前缀)→覆盖索引→函数索引→索引=性能核心杠杆' },
        { step: 3, name: 'SQL与参数调优', desc: 'SQL重写→连接池→内存参数→监控慢查询→性能优化的系统化方法论' },
        { step: 4, name: '数据库性能优化工程师→高级DBA', desc: '执行计划+索引+SQL+参数→全景性能优化能力→高薪核心技能' }
    ]
},

// ===== 第四章：数据仓库与ETL =====
largedb_warehouse: { title: '数据仓库与ETL', icon: '🏭', course: '大型数据库应用', courseId: 'largedb',
    desc: '数据仓库是企业数据分析的基石，ETL则是连接业务数据库与分析平台的生命线。从理解OLTP与OLAP的本质区别开始，掌握维度建模（星型/雪花模型），深入ETL全流程（抽取·清洗·转换·加载），再到主流数据仓库工具——你将拥有构建企业级数据分析平台的能力。',
    summaryCard: 'OLTP vs OLAP：OLTP在线事务处理=高并发·小事务·增删改频繁·面向业务流程(订单/支付)。OLAP在线分析处理=低并发·大查询·只读为主·面向决策分析(报表/BI)。维度建模：事实表(Fact Table·存度量值·如销售金额)+维度表(Dimension Table·存描述信息·如时间/产品/地区)→星型模型(维度表直接连事实表·简单高效)→雪花模型(维度表进一步规范化·节省空间但JOIN多)。ETL流程：E抽取(从源系统获取数据)→T清洗(去重·格式统一·空值处理)→L加载(写入数据仓库→全量/增量)。工具：Kettle(开源ETL·图形化拖拽)→DataX(阿里开源·JSON配置·高性能)。',
    whyLearn: '一句话本质：数据仓库=把业务数据"精炼"成分析数据——OLTP负责产生数据→ETL负责搬运和清洗→数据仓库负责存储和分析→BI负责可视化→这是一个完整的数据驱动决策链。\n场景例子：电商平台每天产生百万条订单→凌晨ETL任务将订单数据抽取清洗后加载到数据仓库→BI分析师早上打开报表→看到昨日销售额1500万·热销品类TOP10→圈定营销策略→这就是数据仓库的日常。某银行需要分析近5年信用卡交易数据识别欺诈模式→没有数据仓库→在业务系统上跑分析查询→阻塞正常业务→数据仓库分离了OLTP和OLAP。',
    keyPoints: [
        { id: 'largedb_oltp_olap', title: 'OLTP与OLAP的基本概念', desc: 'OLTP在线事务处理Online Transaction Processing=面向业务操作→特点：①高并发(成百上千用户同时操作)→②小事务(单次读写几行→秒级完成)→③读写混合(增删改查频繁)→④3NF规范化(减少冗余·保证一致性)→⑤数据量T级别→⑥数据时效性当前最新。典型系统：电商订单系统·银行核心交易·ERP·订票系统。OLAP在线分析处理Online Analytical Processing=面向决策分析→特点：①低并发(少量分析师查询)→②大查询(扫描百万·千万行→聚合计算)→③只读(几乎不写)→④反规范化(星型模型·多冗余·加速查询)→⑤数据量P级别→⑥数据时效性T+1(昨日数据)。典型系统：BI报表·大数据分析·数据挖掘·管理驾驶舱。核心矛盾：OLTP追求快速写入→OLAP追求快速读取→两者对数据库结构和优化的需求截然相反→需要数据仓库分离二者。数据仓库定义(Inmon)：面向主题的·集成的·非易失的·时变的数据集合→用于支持管理决策。' },
        { id: 'largedb_dim_model', title: '维度建模：星型模型·雪花模型', desc: '维度建模Dimensional Modeling=数据仓库设计的核心方法论(Kimball提出)→以业务过程为驱动→围绕事实表和维度表构建。事实表Fact Table：存储业务度量值(金额·数量·次数)→行=一次业务事件的数值记录→特点：①行多(千万·亿级)→②列少(外键+度量)→③外键关联到各维度表→④度量为可加数值(金额)或半可加(余额)。维度表Dimension Table：存储描述性信息(产品名·地区·时间属性)→行=一个描述实体的属性全集→特点：①行少(几十到几十万)→②列多(几十到上百个属性)→③数据相对稳定。星型模型Star Schema：事实表在中心→每个维度表直接连到事实表(像星星)→优点：查询简单·JOIN少·性能好→缺点：维度表数据冗余(如城市表中省名称重复存)→适合大多数场景。雪花模型Snowflake Schema：维度表进一步规范化(城市表→省份表→国家表)→像雪花→优点：节省存储(消除冗余)→缺点：JOIN多·查询复杂·性能下降→实际中星型模型远比雪花模型常用。缓慢变化维度SCD：维度属性会缓慢变化(如用户从普通会员升级为VIP)→处理策略：Type1覆盖(直接更新·丢失历史)→Type2新增行(保留历史·多版本)→Type3新增列(原来值+新值)。' },
        { id: 'largedb_etl', title: 'ETL流程：抽取·清洗·转换·加载', desc: 'ETL=Extract抽取·Transform转换·Load加载→数据从业务系统到数据仓库的桥梁。E抽取Extract：从源系统(Oracle/MySQL/API/文件/消息队列)获取数据→策略：①全量抽取(每次全部重新拉→适合小数据量)→②增量抽取(只拉变化数据→时间戳·触发器·日志CDC→经典：基于时间戳增量·UPDATE_TIME>上次抽取时间)。③CDC变更数据捕获Change Data Capture——从数据库日志解析变更(MySQL binlog→Canal/Maxwell→Kafka)→实时精确·对源库压力最小。T转换Transform：数据清洗和处理→①去重(同一客户多条记录合并)→②格式统一(日期格式·编码转换)→③空值处理(填充默认值/标记为未知)→④数据校验(年龄>0·金额非负)→⑤数据关联(多表JOIN生成宽表)→⑥计算派生字段(总金额=单价×数量)。L加载Load：将处理后数据写入目标数据仓库→①全量加载(清空目标表→全量写入·简单但慢)→②增量加载(只写入变化数据→合并到目标表)。加载性能优化：禁用索引和外键约束→批量加载→并行→加载完后重建索引。ETL调度：定时任务(CRON/Control-M/DolphinScheduler)→依赖管理(A任务完成→B任务开始)→失败重试+告警通知。ELT新趋势：先加载到大数据平台(Hadoop/Spark)→再在平台内转换→适合海量数据→利用分布式计算能力。' },
        { id: 'largedb_warehouse_tools', title: '数据仓库工具（Kettle·DataX）', desc: 'Kettle(Pentaho Data Integration)：开源ETL工具→图形化拖拽界面→无需编码→适合中小规模数据集成。核心概念：①转换Transformation(.ktr)→数据处理流程(输入→过滤→转换→输出)→运行在单机。②作业Job(.kjb)→编排多个转换的执行顺序→支持条件判断·循环→运行在单机或集群。常用组件：表输入(读取数据库)→表输出(写入目标)→过滤记录→排序记录→字段选择→JavaScript代码(自定义逻辑)→HTTP Client(调用API)。优势：①零代码·拖拽配置→②支持多种数据源(数据库·文件·API)→③活跃社区+中文文档丰富。DataX(阿里巴巴开源)：异构数据源离线同步工具→JSON格式配置→高性能·可靠。框架：Reader(读取源)→Framework(传输通道)→Writer(写入目标)→插件化·支持MySQL/Oracle/HDFS/Hive/ODPS等。配置示例：{"job":{"content":[{"reader":{"name":"mysqlreader","parameter":{"connection":[...],"column":["*"],"where":"update_time>=\'${yesterday}\'"}},"writer":{"name":"hdfswriter","parameter":{"path":"/warehouse/ods/order/${date}"}}}]}}→JSON三段清晰：reader→writer→channel。性能优化：①channel(通道数·默认3→加大并行度)→②batchSize(批量提交大小)→③split(数据分片·多线程并行读取)。Kettle vs DataX：Kettle适合中小规模·可视化·快速上手→DataX适合大规模·命令行·高吞吐。数仓分层架构：ODS(操作数据层·原始数据)→DWD(明细数据层·清洗后)→DWS(汇总数据层·轻度聚合)→ADS(应用数据层·报表直接查询)。' },
    ],
    keyPatterns: { patterns: ['ETL = Extract·Transform·Load——数据从业务系统到数仓的搬运工', 'OLTP = 在线事务处理(高并发·小事务·读写)·OLAP = 在线分析处理(低并发·大查询·只读)', '星型模型 = 事实表(中心) + 维度表(周围)——数据仓库建模主流', 'CDC = Change Data Capture——基于日志的增量数据捕获'], explanation: '数据仓库的核心思想：业务系统和分析系统分离→通过ETL桥梁连接→维度建模组织数据→BI工具可视化。数仓不是一个大号的关系数据库，而是一个面向分析优化设计的独立数据生态系统。设计中最重要的决策：选星型还是雪花？增量还是全量？实时还是T+1？' },
    interviewQuestions: [
        { q: 'OLTP和OLAP的核心区别是什么？为什么不能用同一套数据库同时处理？', answer: '核心区别：OLTP=快速写入·高并发·小事务→数据库结构3NF·索引少(加速写入)→OLAP=快速读取·低并发·大查询→数据库结构反规范化(星型模型)·索引多(加速查询)→两者对数据库的优化方向完全相反。不能混用的原因：①在OLTP库上跑分析查询→扫描百万行·锁定资源→阻塞正常下单/支付→用户体验灾难。②在OLAP库上跑事务操作→无事务ACID保障·数据模型不适合→数据混乱。③扩展方式不同：OLTP用读写分离+分库分表(水平扩展)→OLAP用MPP(大规模并行处理·列存储)→硬件和应用架构完全不同。解决方案：数据仓库分离→ETL定时(或实时)将OLTP数据同步到OLAP→各司其职。', examYears: [2022, 2023] },
        { q: '星型模型和雪花模型的优缺点对比？在什么场景下选雪花模型？', answer: '星型模型优点：①查询简单(事实表+几个维度表JOIN)→②查询性能好(JOIN少)→③业务用户容易理解。缺点：维度表数据冗余(如城市表重复存储省·国家信息)→存储空间略大。雪花模型优点：维度表规范化→减少冗余→节省存储→数据一致性更好(修改省名称只需改一处)。缺点：①JOIN变多→查询复杂→②性能下降→③业务用户难理解。选择建议：99%的情况选星型模型(存储成本远低于查询性能损失的价值)。选雪花模型的场景：①维度表非常大(千万级用户维度表→规范化减少存储)。②维度属性频繁变化(通过规范化使变更更简单)。③严格要求维度数据一致性(不允许任何冗余导致不一致→金融监管场景)。实际项目：事实表数据量远超维度表→维度表的冗余存储可以忽略不计→星型为王。', examYears: [2023, 2024] },
        { q: '增量ETL和全量ETL各适合什么场景？如何设计可靠的增量抽取方案？', answer: '全量ETL：每次清空目标表→全量从源系统拉数据写入→简单可靠→适合数据量小(百万行以内)→执行时间可接受→不会漏数据。增量ETL：只抽取变化的数据→适合大数据量(千万·亿级)→执行时间短→负载小→但需要可靠的变更识别机制。增量识别方案：①时间戳法——源表有UPDATE_TIME字段→每次抽取WHERE UPDATE_TIME>上次抽取时间→简单·最常用→缺点：DELETE操作无法识别(删除无时间戳)。②触发器法——源表建触发器→INSERT/UPDATE/DELETE写入变更日志表→ETL读变更日志→精确·可捕获所有变更→缺点：对源库性能有影响。③CDC日志法——解析数据库日志(MySQL binlog/Oracle Redo Log)→实时·精确·对源库影响小→Canal→Kafka→下游消费。④全量比对法——比较源和目标全部数据→找出差异→准确但慢→适合无时间戳的老系统。可靠增量方案=时间戳(主)+每日全量校验(辅)→既快又不漏数据。', examYears: [2023, 2024] }
    ],
    relations: ['largedb_optimization', 'largedb_ha'],
    examHighlight: true, examYears: [2022, 2023, 2024],
    exampleQuestions: [
        { question: '设计一个电商数据仓库的星型模型：事实表"销售事实"，维度表包括时间、产品、客户、地区。', solution: '事实表sales_fact：sale_id(PK)·date_key(FK)→product_key(FK)→customer_key(FK)→region_key(FK)→quantity(销售数量)·amount(销售金额)·cost(成本)→profit(利润=amount-cost)。维度表：①时间维度dim_date——date_key(PK)·date·year·quarter·month·day·weekday·is_holiday(丰富时间属性便于按周/月/季分析)。②产品维度dim_product——product_key(PK)·product_name·category·brand·price。③客户维度dim_customer——customer_key(PK)·customer_name·gender·age_group·member_level。④地区维度dim_region——region_key(PK)·city·province·region·country。查询示例：SELECT d.year, d.month, SUM(f.amount) FROM sales_fact f JOIN dim_date d ON f.date_key=d.date_key WHERE d.year=2025 GROUP BY d.year, d.month→按年月汇总销售额→BI常查询。', hint: '事实表放度量值(数字)→维度表放描述信息(字符串)→星型JOIN简单高效', examYear: '2024大型数据库期末' },
        { question: '源系统MySQL订单表有2000万行→每天新增5万行→设计ETL方案同步到数据仓库。', solution: '全量初始化：首次ETL→全量抽取2000万行(DataX多通道并行→8通道→每通道250万→约30分钟完成)→写入数仓ODS层。每日增量：时间戳增量→WHERE update_time>=DATE_SUB(NOW(),INTERVAL 1 DAY)→抽取昨天更新的所有数据(新增+修改合计约5.5万行)→清洗转换→写入DWD层→合并到昨日全量(INSERT新增·UPDATE修改·DELETE标记删除)。调度：每天凌晨2点执行(避开业务高峰)→失败重试3次→完成后发通知。监控：比对数仓和源库的订单总数→差额>阈值→告警→排查是否漏数据。CDC升级方案：Canal监听MySQL binlog→实时Kafka→Flink消费写入数仓→分钟级延迟→从T+1升级到准实时。', hint: '首次全量→每日增量→时间戳识别→最终目标CDC实时同步', examYear: '2024大型数据库期中' },
        { question: '用DataX编写一个从MySQL读取订单数据写入HDFS的同步任务配置。', solution: '{"job":{"setting":{"speed":{"channel":4}},"content":[{"reader":{"name":"mysqlreader","parameter":{"username":"etl_user","password":"***","connection":[{"table":["orders"],"jdbcUrl":["jdbc:mysql://localhost:3306/source_db"]}],"column":["*"],"where":"update_time>=DATE_SUB(CURDATE(),INTERVAL 1 DAY)","splitPk":"id"}},"writer":{"name":"hdfswriter","parameter":{"defaultFS":"hdfs://namenode:9000","fileType":"orc","path":"/warehouse/ods/orders/dt=${date}","fileName":"orders","column":[{"name":"id","type":"BIGINT"},{"name":"user_id","type":"BIGINT"}]}}]}}→JSON三段清晰：reader→writer→setting。关键参数：channel通道数(并行度)、splitPk切分键(多线程读取)、where条件过滤(增量抽取)。', hint: 'DataX配置=JSON三段式→reader读取→writer写入→setting调优', examYear: '2024大型数据库期末' }
    ],
    selfTestQuestions: [
        { question: 'OLTP和OLAP的核心区别是什么？', answer: 'OLTP=高并发·小事务·读写混合·3NF→面向业务操作。OLAP=低并发·大查询·只读·反规范化→面向决策分析。', solutionLink: 'OLTP写·OLAP读→方向相反→需数据仓库分离' },
        { question: '星型模型和雪花模型哪个更常用？', answer: '星型模型更常用(99%场景)→JOIN少·查询快·易理解→维度表冗余存储远小于查询性能损失。', solutionLink: '星型为王→简单高效是王道' },
        { question: 'ETL的三个字母分别代表什么？', answer: 'E=Extract抽取(从源系统取数据)→T=Transform转换(清洗·格式统一·计算)→L=Load加载(写入目标数据仓库)。', solutionLink: 'ETL=数据搬运工三件套：抽取·转换·加载' },
        { question: 'Kettle和DataX的主要区别是什么？', answer: 'Kettle=图形化拖拽·零代码→适合中小规模·快速上手。DataX=JSON配置·高性能·阿里巴巴开源→适合大规模·命令行自动化。', solutionLink: 'Kettle适合小→DataX适合大→选型看数据规模' }
    ],
    knowledgeChain: [
        { step: 1, name: 'OLTP与OLAP认知', desc: '区分业务处理系统和分析系统→理解两类系统对数据库的不同需求' },
        { step: 2, name: '维度建模', desc: '星型模型→事实表+维度表→面向分析的数据组织方式→BI报表的基石' },
        { step: 3, name: 'ETL工程', desc: '抽取→清洗→转换→加载→数据流通的管道→数据仓库的生命线' },
        { step: 4, name: '数据架构师', desc: '数据仓库+ETL→企业数据中台→数据驱动决策→首席数据官(CDO)' }
    ]
},

// ===== 第五章：数据库安全与高可用 =====
largedb_ha: { title: '数据库安全与高可用', icon: '🛡️', course: '大型数据库应用', courseId: 'largedb',
    desc: '数据库安全与高可用是企业级数据库管理的最后一道防线——数据是企业最核心的资产，一次安全事故或宕机都可能造成灾难性损失。从备份恢复、主从复制到集群架构，再到数据加密与审计，你将掌握守护数据安全的完整技能。',
    summaryCard: '备份与恢复：冷备(停机拷贝·最简单)→热备(在线备份·不中断服务)→逻辑备份(mysqldump/expdp·SQL文本)→物理备份(XtraBackup/RMAN·二进制文件·速度快)。RPO恢复点目标(最多丢多少数据)→RTO恢复时间目标(最多停多久)→RPO=0+RTO<5分钟=金融级。主从复制：Master写→Binlog→Slave IO线程拉取→Relay Log→SQL线程重放→最终一致。读写分离：写走Master→读走Slave→分摊负载。集群：Oracle RAC(共享存储+多节点·双活·企业标杆)→MySQL Group Replication(Paxos协议·多主·自动故障切换)。数据加密：传输中加密(SSL/TLS)→存储加密(表空间加密·TDE透明加密)→列级加密(敏感字段·如身份证号)。审计：审计日志(AUDIT·记录谁做了什么)→审计策略(细粒度·按用户/操作/对象)→合规要求(等保·SOC2·GDPR)。',
    whyLearn: '一句话本质：数据库安全与高可用=数据资产的保险柜和发电机——安全让数据不丢·高可用让服务不断——缺一不可。\n场景例子：某公司核心数据库凌晨3点磁盘故障→如果有主从复制→自动切换到从库→用户无感知→RTO<30秒。如果没有→连夜从备份恢复→RTO=4小时→4小时业务中断→损失数百万。某金融平台被黑客拖库→如果做了加密→黑客拿到的是密文→无法直接使用→减少损失。某公司内部人员删库跑路→审计日志记录了谁在何时执行了DROP→追责有据。',
    keyPoints: [
        { id: 'largedb_backup', title: '备份与恢复：冷备·热备·RMAN', desc: '备份Backup=将数据库复制到安全存储→灾难恢复的底线。核心指标：①RPO恢复点目标(Recovery Point Objective)——能容忍最多丢失多少数据→金融RPO=0(不丢任何数据)→一般业务RPO=24小时(丢一天数据可接受)。②RTO恢复时间目标(Recovery Time Objective)——能容忍最多停机多久→金融RTO<5分钟→一般业务RTO=4小时。冷备份Cold Backup：停掉数据库→直接拷贝数据文件→最简单·100%一致→缺点：需要停机→生产环境不适用(只能在维护窗口)。热备份Hot Backup：数据库运行中备份→不中断服务→MySQL：mysqldump(逻辑备份·导出SQL·适合小库)→XtraBackup(物理备份·在线热备·支持增量·适合大库)。Oracle：expdp/impdp(逻辑备份·数据泵·跨平台)→RMAN(Recovery Manager·物理备份·支持增量·块级恢复·Oracle官方推荐)。备份策略：全量备份(每周日)+增量备份(每天)→差异备份(每天相对于上次全量的变化)→归档日志备份(持续·保证恢复到任意时间点)。恢复演练：定期做恢复测试→验证备份有效性→「没有演练过的备份=没有备份"。' },
        { id: 'largedb_replication', title: '主从复制与读写分离', desc: 'MySQL主从复制Replication：Master将数据变更写入二进制日志binlog→Slave的IO线程从Master拉取binlog→写入中继日志Relay Log→SQL线程重放Relay Log中的事件→Slave数据与Master最终一致。复制模式：①异步复制Asynchronous——Master提交后不等待Slave确认→性能最好→可能丢数据(主库宕机·部分binlog未传输)。②半同步复制Semi-Synchronous——Master等待至少一个Slave确认收到binlog→折中方案→减少数据丢失风险。③全同步复制——等待所有Slave确认→数据零丢失→性能最差。GTID全局事务标识(MySQL 5.6+)：每个事务有唯一ID→简化主从切换→不再需要手动指定binlog位置→CHANGE MASTER TO MASTER_AUTO_POSITION=1。读写分离：应用程序写操作走Master→读操作走从库→分摊数据库负载。实现方式：①应用层手动分离(代码判断SELECT走从库)→②中间件代理(MyCat·ShardingSphere·ProxySQL)→自动路由。读写分离的挑战：主从延迟→刚写入的数据可能还读不到→①强制读主(关键业务如支付)→②延迟阈值(超过N秒的从库不进读池)→③半同步复制减少延迟。' },
        { id: 'largedb_cluster', title: '数据库集群：RAC·Group Replication', desc: 'Oracle RAC(Real Application Clusters)：Oracle的旗舰级集群方案→多台服务器共享同一存储(SAN/ASM)→所有节点同时读写→任何一个节点宕机→其他节点接管→应用无感知。架构：多个实例Instance(每台服务器一个)→共享一个数据库Database(存储)。关键组件：①Cache Fusion缓存融合——节点间通过高速内联网(InfiniBand)传递数据块→避免磁盘I/O→保证多节点读写一致性。②OCR(Oracle Cluster Registry)+Voting Disk——集群配置信息+心跳投票→脑裂检测(失去半数以上投票→自动重启)。③SCAN(Single Client Access Name)——客户端连接单一域名→自动负载均衡分发到各节点。应用场景：银行核心交易(零宕机)→电信计费(高并发)→ERP系统(多模块)。MySQL Group Replication(MGR)：MySQL 5.7+原生高可用方案→基于Paxos共识协议→多主复制(所有节点可写)→自动故障检测和切换。模式：①单主模式Single-Primary——只有一个节点可写→自动选主→故障自动切换→类似传统主从。②多主模式Multi-Primary——所有节点都可写→冲突检测→适合分片区写不同数据的场景。MGR vs MHA：MGR=MySQL官方·事务级一致性·集群内置→MHA(Master High Availability)=第三方·外部管理·自动故障切换。集群选型：Oracle RAC(预算充足·要求零宕机)→MySQL MGR(开源·中等要求)→传统主从+MHA(简单·低成本)。' },
        { id: 'largedb_encryption', title: '数据加密与审计', desc: '数据加密三层面：①传输加密——SSL/TLS→客户端与数据库之间的通信加密→防止中间人窃听→MySQL：CREATE USER \'user\'@\'%\' REQUIRE SSL;→强制SSL连接。②存储加密——数据文件加密→即使磁盘被盗·数据无法读取。Oracle TDE(Transparent Data Encryption·透明数据加密)：表空间级别加密→对应用完全透明→无需修改SQL→加密密钥存在Wallet中。MySQL InnoDB表空间加密(5.7+)：ALTER TABLE t ENCRYPTION=\'Y\'→使用Keyring Plugin管理密钥。③列级加密——仅加密敏感字段(身份证·银行卡·密码)→更细粒度→AES_ENCRYPT(col,\'key\')/AES_DECRYPT(col,\'key\')→缺点：索引失效·不能范围查询。数据库审计Audit：记录谁在什么时候对什么数据做了什么操作→①Oracle审计(AUDIT INSERT,UPDATE,DELETE ON scott.emp BY ACCESS)→审计记录写入AUD$表→②MySQL审计(Enterprise Audit插件·MariaDB Audit Plugin·Percona Audit Plugin)→通过plugin-load加载→审计日志写入文件/表。审计策略：细粒度审计(只审计敏感表·减少日志量)→合规要求(等保2.0三级→必须审计·保存≥6个月)→告警联动(审计到高危操作→发短信/邮件→DBA立刻响应)。SQL注入防御：参数化查询(PreparedStatement)→输入验证(白名单)→最小权限原则(应用账户只有CRUD·无DDL)→WAF(Web应用防火墙·拦截可疑SQL)。' },
    ],
    keyPatterns: { patterns: ['RPO = Recovery Point Objective——最多丢失多少数据', 'RTO = Recovery Time Objective——最多停机多久', 'RMAN = Oracle Recovery Manager——官方备份恢复工具', 'GTID = Global Transaction Identifier——MySQL全局事务标识', 'RAC = Real Application Clusters——Oracle多节点共享存储集群', 'TDE = Transparent Data Encryption——透明数据加密'], explanation: '数据库安全与高可用领域有丰富的专业术语，RPO/RTO定义了灾难恢复的核心指标，RAC/MGR代表两种不同的集群哲学(共享存储vs共识协议)，TDE/Audit分别对应数据保护的两大支柱(加密+审计)。掌握这些术语是成为高级DBA的必修课。' },
    interviewQuestions: [
        { q: '什么是RPO和RTO？一个金融系统通常要求什么样的RPO和RTO？', answer: 'RPO恢复点目标=灾难发生后最多允许丢失多少数据→单位是时间(如5分钟→最多丢5分钟数据)。RTO恢复时间目标=灾难发生后最多允许业务中断多久→单位是时间(如4小时→4小时内必须恢复)。金融核心系统：RPO=0(零数据丢失·同步复制)→RTO<5分钟(自动故障切换·RAC/MGR)。互联网一般业务：RPO=1小时(异步复制·可能丢1小时)→RTO=30分钟(主从切换时间)。内部管理系统：RPO=24小时(每天备份)→RTO=4小时(从备份恢复时间)。制定RPO/RTO的因素：①业务重要性(核心交易vs报表)→②合规要求(金融vs普通企业)→③技术成本(同步复制成本高)。没有绝对好的RPO/RTO→只有最符合业务需求和预算的RPO/RTO。', examYears: [2022, 2024] },
        { q: 'MySQL主从复制的原理是什么？异步复制和半同步复制的区别？', answer: '复制原理：Master写binlog→Slave IO线程拉取→写入Relay Log→SQL线程回放→最终一致。异步复制：Master提交事务后立即返回→不等待Slave→性能最好→可能丢数据(Master宕机时binlog未传完)。半同步复制：Master提交后等待至少一个Slave确认收到binlog·再返回→性能略降→减少数据丢失。全同步复制：等待所有Slave确认→数据零丢失→性能显著下降→生产环境少用。MySQL半同步配置：INSTALL PLUGIN rpl_semi_sync_master SONAME \'semisync_master.so\'→SET GLOBAL rpl_semi_sync_master_enabled=1→Slave也需对应配置。', examYears: [2021, 2023] },
        { q: 'Oracle RAC和MySQL Group Replication各自的适用场景和优缺点？', answer: 'Oracle RAC适用场景：金融核心系统·电信计费·大型ERP→预算充足·要求零停机·技术团队强。优点：共享存储·真正双活(所有节点同时读写)·Cache Fusion极致性能→Oracle生态完善。缺点：商业授权昂贵·依赖SAN存储·部署运维复杂·需要InfiniBand高速网络。MySQL MGR适用场景：互联网中大型系统·要求高可用但预算有限。优点：开源免费·Paxos协议保障一致性·自动故障检测切换→MySQL官方支持。缺点：多主模式下冲突处理复杂→性能不如单主模式→成熟度不如RAC(2016年才GA)。选型建议：不差钱+Oracle技术栈→RAC；MySQL技术栈+追求开源→MGR；中小系统→传统主从+MHA/Orchestrator足够。', examYears: [2023, 2024] }
    ],
    relations: ['largedb_advanced', 'largedb_optimization', 'largedb_warehouse'],
    examHighlight: true, examYears: [2022, 2023, 2024],
    exampleQuestions: [
        { question: '设计一个MySQL高可用方案：要求RPO<1分钟、RTO<5分钟、支持读写分离。', solution: '方案架构：①一主两从→异步复制(Master→Slave1·Slave2)。②半同步复制保障低RPO→Master等待Slave1确认收到binlog→RPO<1分钟。③MHA/Orchestrator监控Master→检测到Master宕机→自动选Slave1为新Master→VIP漂移到新Master→RTO<5分钟。④ProxySQL做读写分离→SELECT自动路由到Slave→INSERT/UPDATE/DELETE到Master。⑤每日全量备份+每小时增量备份→归档到远程存储。⑥定期恢复演练→验证RPO/RTO达标。监控指标：①主从延迟(Seconds_Behind_Master<1s告警)→②复制状态(Slave_IO_Running=Yes)→③磁盘使用率(<80%)。', hint: '一主两从+半同步+MHA+ProxySQL→RPO<1分·RTO<5分·读写分离→入门高可用方案', examYear: '2024大型数据库期末' },
        { question: '某公司财务数据库被勒索病毒攻击，所有数据文件被加密。请从备份恢复角度设计应急方案和事后加固方案。', solution: '应急恢复：①立即下线受感染数据库→隔离网络→防止扩散。②检查最近备份→确定可用备份时间点→评估RPO(如最近全量备份是昨晚+x分钟前的增量备份→最大丢一天数据)。③找一台干净服务器→安装相同版本数据库→RMAN恢复→先恢复全量→应用增量→应用归档日志→恢复到最近时间点。④验证数据完整性→应用启动→开放只读验证。⑤确认无误→切换到恢复的数据库→业务恢复。事后加固：①备份策略升级→每日全量+每小时增量→备份文件异地存储(不同机房·不同云厂商)→备份文件加密·防篡改。②数据库安全加固→关闭不必要的端口→最小权限账户→限制登录IP→启用审计日志→定期安全扫描。③纵深防御→网络层(WAF+防火墙)→应用层(SQL注入防护)→数据库层(加密+审计+权限最小化)→人的层面(安全培训+操作审批)。', hint: '应急=隔离→恢复→验证→上线。加固=备份加密异地+纵深防御+权限最小化', examYear: '2024大型数据库期中' },
        { question: '用Oracle RMAN编写一个完整的备份恢复策略脚本。', solution: 'RMAN全量备份脚本：RUN { ALLOCATE CHANNEL c1 DEVICE TYPE DISK FORMAT \'/backup/full_%d_%T_%s.bkp\'; BACKUP DATABASE PLUS ARCHIVELOG DELETE INPUT; DELETE OBSOLETE RECOVERY WINDOW OF 7 DAYS; } →备份全库+归档日志→删除7天前的过期备份。增量备份：BACKUP INCREMENTAL LEVEL 1 DATABASE→只备份自上次LEVEL 0以来的变化。恢复到最近时间点：STARTUP MOUNT; RESTORE DATABASE; RECOVER DATABASE UNTIL TIME \'2025-06-15 14:30:00\'; ALTER DATABASE OPEN RESETLOGS; →恢复并打开数据库。RMAN配置建议：CONFIGURE RETENTION POLICY TO RECOVERY WINDOW OF 7 DAYS(保留7天可恢复窗口)→CONFIGURE BACKUP OPTIMIZATION ON(跳过未变化的文件)→CONFIGURE CONTROLFILE AUTOBACKUP ON(自动备份控制文件)。', hint: 'RMAN核心命令：BACKUP全量/增量→RESTORE恢复→RECOVER应用日志→OPEN打开', examYear: '2024大型数据库期末' }
    ],
    selfTestQuestions: [
        { question: 'RPO和RTO的全称是什么？', answer: 'RPO=Recovery Point Objective恢复点目标。RTO=Recovery Time Objective恢复时间目标。', solutionLink: 'RPO=最多丢多少·RTO=最多停多久→灾备核心指标' },
        { question: 'MySQL主从复制的三个线程是哪三个？', answer: 'Master：Binlog Dump线程(发送binlog给Slave)。Slave：IO线程(拉取binlog→写入Relay Log)+SQL线程(重放Relay Log→更新数据)。', solutionLink: '三个线程协作：Master发送→Slave拉取→Slave回放' },
        { question: 'Oracle RAC的核心优势是什么？', answer: '共享存储+多节点同时读写→任何节点宕机无影响→应用透明切换→企业级零停机。Cache Fusion缓存融合→避免磁盘I/O→高性能多节点读写。', solutionLink: 'RAC=多活+共享存储+Cache Fusion→真正零停机' },
        { question: '数据库审计主要记录什么内容？为什么需要审计？', answer: '记录：谁(用户)·何时(时间)·在哪(IP)·做了什么操作(SQL)·结果(成功/失败)。审计目的：①合规(等保·GDPR)→②安全(发现异常操作)→③追责(操作追溯)→④告警(实时检测高危操作)。', solutionLink: '审计=数据库的"监控摄像头」→安全追溯+合规必备' }
    ],
    knowledgeChain: [
        { step: 1, name: '数据保护基础', desc: '备份恢复→RPO/RTO→掌握灾难恢复的核心指标和工具' },
        { step: 2, name: '高可用架构', desc: '主从复制→读写分离→集群RAC/MGR→从单点到高可用的架构演进' },
        { step: 3, name: '安全合规', desc: '传输加密→存储加密→审计日志→纵深防御→满足企业级安全合规要求' },
        { step: 4, name: '首席DBA/数据库架构师', desc: '安全+高可用+性能→三位一体→企业级数据库全面掌控→数据库领域的巅峰' }
    ]
},

};

// ========== 新技术专题 知识详情数据 ==========
var knowledgeDataNewtech = {

// ===== 第一章：区块链与Web3 =====
newtech_blockchain: { title: '区块链与Web3', icon: '⛓️', course: '新技术专题', courseId: 'newtech',
    desc: '区块链是Web3时代的基石技术——它用代码重建了信任。从比特币的数字黄金叙事，到以太坊的世界计算机愿景，再到NFT、DAO等Web3原生组织形态，区块链正在重新定义"价值如何在互联网上流动"。',
    summaryCard: '区块链核心三要素：①分布式账本——人手一本账·没有中心服务器。②共识机制——PoW工作量证明(比特币)/PoS权益证明(以太坊)——决定谁有权记账。③哈希链——SHA-256→每个区块包含前一个区块的哈希值→篡改必暴露。比特币vs以太坊：比特币=数字黄金(价值存储·总量2100万)→以太坊=世界计算机(智能合约·DeFi/NFT/DAO)。智能合约=代码化的合同→部署到区块链→自动执行·不可篡改。NFT=非同质化代币→数字所有权证书→可验证稀缺性。DAO=去中心化自治组织→通过Token投票管理→全球协作。',
    whyLearn: '一句话本质：区块链就是「不依赖任何中心机构·用代码保证规则透明执行的分布式账本"——它回答了"如果双方互不信任如何合作"这个古老问题。\n场景例子：你买了数字艺术品→没有NFT只有一个JPG→有NFT→链上记录所有权→真正"拥有"数字资产。跨境转账SWIFT需要3-5天→区块链几分钟到账+低成本。传统公司需要工商注册→DAO只需部署智能合约→成员投票决定资金使用→全程链上透明。',
    keyPoints: [
        { id: 'newtech_blockchain_basics', title: '区块链的基本原理（分布式账本、共识机制、哈希链）', desc: '区块链三要素：①分布式账本——全网每个节点保存完整账本副本，没有中心服务器，篡改自己的账本=与全网不一致→立刻暴露。②共识机制——PoW工作量证明(谁先解出数学难题谁记账·消耗算力·最安全)→PoS权益证明(谁质押的币多谁更可能被选为记账人·节能99.9%·以太坊2022切换)→DPoS(投票选代表轮流出块)。③哈希链——SHA-256哈希→每个区块头部包含前区块哈希→形成链条→修改一个区块→之后所有哈希需重算→需掌握51%+全网算力→安全性=全网算力的博弈均衡。' },
        { id: 'newtech_btc_vs_eth', title: '比特币与以太坊的区别', desc: '比特币2008中本聪→「点对点电子现金系统」→数字黄金·总量2100万·脚本语言非图灵完备·PoW·出块10分钟·功能=价值存储+转账。以太坊2015 Vitalik→「世界计算机」→智能合约平台·图灵完备Solidity·2022 The Merge切换PoS·出块12秒·生态=DeFi+NFT+DAO+Layer2。选型：只需转账/存价值→比特币(简单·安全)。需要开发DApp→以太坊(生态最繁荣)。' },
        { id: 'newtech_smart_contract', title: '智能合约与DApp开发入门', desc: '智能合约=运行在区块链上的程序→部署后不可修改→触发条件自动执行→「代码即法律"。类比：自动售货机→投币选货→内部程序自动执行→不需要售货员。Solidity=以太坊智能合约语言→语法类似JS→定义状态变量+函数+事件+modifier。Gas费：每步操作消耗Gas→Gas Price×Gas Used=总花费→无限循环被Gas上限阻止。DApp=前端(Web)+智能合约(链上后端)→用户通过MetaMask签名→支付Gas→数据透明不可篡改。开发工具：Remix IDE→Hardhat→ethers.js。' },
        { id: 'newtech_nft', title: 'NFT与数字资产', desc: 'NFT=Non-Fungible Token非同质化代币→每个独一无二·不可分割→ERC-721标准→区块链上的数字所有权证书。FT可互换(1ETH=1ETH)→NFT不可互换(蒙娜丽莎原作≠复制品)。价值逻辑：①可验证稀缺性(链上记录发行总量)→②可验证所有权(谁持有·流转历史透明)→③版税自动执行(每次转售原创作者自动获得版税2.5%-10%)→解决"艺术家只赚第一笔"的痛点。应用版图：数字艺术品(Beeple $6900万)→游戏道具(Axie Infinity·玩家真正拥有)→虚拟地产(Decentraland·Sandbox)→身份凭证(POAP·ENS域名)。' },
        { id: 'newtech_dao', title: 'DAO去中心化自治组织', desc: 'DAO=没有CEO·没有董事会→通过智能合约和Token投票决定组织一切事务→「代码就是公司章程"。运作流程：任何人创建提案→持Token者投票→通过后合约自动执行(资金划转)→所有决策链上透明。优势：全球无国界·透明·社区驱动。挑战：法律地位模糊(大多数国家不承认DAO为法人)→事事投票效率低→智能合约安全漏洞(2016 The DAO被黑·损失360万ETH→导致以太坊硬分叉)。典型案例：MakerDAO(管理DAI稳定币·TVL超百亿美元)→ConstitutionDAO(众筹竞拍美国宪法副本·虽失败但证明DAO动员力)。' }
    ],
    keyPatterns: { patterns: ['DLT = Distributed Ledger Technology——分布式账本', 'PoW/PoS = Proof of Work/Proof of Stake', 'EVM = Ethereum Virtual Machine——以太坊虚拟机', 'DeFi = Decentralized Finance——去中心化金融', 'DApp = Decentralized Application——去中心化应用'], explanation: '区块链术语体系——共识机制(PoW/PoS)是核心·密码学(SHA-256)是根基·DeFi/DApp/DAO是上层应用。Web3=用户拥有数据·价值自由流动·信任由代码保障。' },
    interviewQuestions: [
        { q: '区块链的分布式账本如何防止数据被篡改？', answer: '技术角度：每个区块含前区块哈希→修改一个区块·之后所有哈希需重算→等同于重新挖矿→比特币全网算力600+EH/s·重算成本数十亿美元。博弈论角度：最长链原则→需51%+算力→成本极高→诚实挖矿比攻击更赚钱→博弈均衡=大家都诚实。核心=信任从人转移到数学→不用信任任何人·只需信任全网算力的博弈结果。', examYears: [2023, 2024] },
        { q: '以太坊为什么从PoW转向PoS？', answer: '原因：①能耗——PoW年耗电≈荷兰全国·PoS降低99.9%。②去中心化——PoW被大型矿池垄断·PoS质押门槛低(32ETH即可验证)。③经济安全——验证者质押资产·作恶=Slashing罚没·"用钱保证安全"比"用电"更高效。④出块更稳定(12秒)。PoS劣势：富者愈富担忧·历史较短·复杂度更高·初始分配问题。', examYears: [2023, 2024] },
        { q: 'NFT的本质价值是什么？', answer: 'NFT本质不是图片→是链上的所有权证书。①可验证稀缺性——数字世界最大问题是无限复制→NFT创造数字稀缺性。②可验证所有权+历史——谁创作·谁买过·每次交易价格→全透明"数字简历"。③版税机制——艺术家每次转售自动收入2.5%-10%→传统艺术市场做不到→激励持续创作。④社会信号——持有CryptoPunk/Bored Ape=Web3圈身份象征。⑤社区门票——专属社区访问权·线下活动·空投。天价NFT=早期投机+稀缺+名人效应+泡沫→长期价值在于持续提供效用和社区价值的项目。', examYears: [2024] }
    ],
    relations: ['newtech_quantum', 'newtech_ai', 'newtech_communication'],
    examHighlight: true, examYears: [2023, 2024],
    exampleQuestions: [
        { question: 'Web1.0→Web2.0→Web3.0的发展逻辑和核心差异是什么？', solution: 'Web1.0(只读Read)1990-2005：静态网页·门户网站→用户只能浏览·内容由网站生产→商业模式：广告。Web2.0(读写Read-Write)2005-至今：社交·UGC→用户可以发布·评论·点赞→但平台拥有你的数据→你是产品不是客户→商业模式：广告·数据变现。Web3.0(读写拥有Read-Write-Own)到来中：用户拥有数据和数字资产→去中心化·Token经济→既是用户也是股东→商业模式：协议层收费·Token升值·社区驱动。核心差异：Web1=网站拥有内容→Web2=平台拥有用户数据→Web3=用户自己拥有数据和资产。三阶段=信息互联网→社交互联网→价值互联网。', hint: '演进逻辑=数据所有权从网站→平台→用户', examYear: '2024新技术专题期末' },
        { question: '以校园社团为例设计DAO化治理方案。', solution: '①成员加入→老成员投票通过→新成员获得社团NFT(身份+投票权)。②提案→任何成员提交(如"用经费购买投影仪2000元")→提案需质押少量Token防滥用。③投票→NFT持有者投票→1人1票→72小时窗口→赞成>60%且投票率>30%=通过。④执行→通过后智能合约自动从多签钱包划转→链上可查。⑤财务透明→所有收入(赞助·会费)和支出→链上记录→杜绝"经费下落不明"。⑥激励→活跃贡献者获得更多权重。对比微信群投票：不能刷票·结果不可改·资金透明。', hint: 'DAO三件套：Token(身份+投票)·智能合约(规则+自动执行)·钱包(资金管理)', examYear: '2024新技术专题期中' }
    ],
    selfTestQuestions: [
        { question: '比特币和以太坊的共识机制分别是什么？', answer: '比特币=PoW工作量证明(矿工计算哈希竞争记账权)。以太坊=2022年从PoW切换到PoS权益证明(验证者质押ETH参与共识·能耗降99.9%)。', solutionLink: '共识机制=谁负责记账的规则→PoW拼算力·PoS拼质押' },
        { question: 'NFT和FT的根本区别是什么？', answer: 'FT可互换(1ETH=1ETH)→NFT不可互换(每个独一无二)。FT=货币·积分→NFT=房产证·艺术品→核心是「可验证的唯一性"。', solutionLink: 'FT=可互换·NFT=独一无二→本质是数字世界创造"稀缺性"' },
        { question: 'DAO和传统公司有什么区别？', answer: '传统公司：CEO决策→金字塔管理→私人账本。DAO：社区投票→智能合约执行→公开账本。DAO最大挑战：没有法人地位(法律灰色地带)。', solutionLink: 'DAO=代码管公司·社区做决策→没有CEO·没有边界·全球协作' }
    ],
    knowledgeChain: [
        { step: 1, name: '区块链基础', desc: '分布式账本→共识机制→哈希链→理解去中心化信任的底层逻辑' },
        { step: 2, name: '智能合约与DApp', desc: 'Solidity→智能合约→DApp架构→把商业逻辑变成链上代码' },
        { step: 3, name: 'Web3生态', desc: 'NFT·DeFi·DAO→构建基于区块链的新一代互联网应用生态' },
        { step: 4, name: 'Web3创业者/架构师', desc: 'Token经济学设计→社区治理→协议开发→定义下一代互联网规则' }
    ]
},

// ===== 第二章：量子计算 =====
newtech_quantum: { title: '量子计算', icon: '⚛️', course: '新技术专题', courseId: 'newtech',
    desc: '量子计算被誉为21世纪最重要的技术革命之一——它不是在现有计算机上更快一点，而是从根本上改变了"计算"的定义。量子比特的叠加态让指数级并行成为可能，虽然距离通用容错量子计算机还有距离，但理解其基本原理是对未来最重要的技术投资。',
    summaryCard: '量子vs经典：经典比特=0或1(确定)→量子比特=同时0和1(叠加态)→n量子比特同时表示2^n状态→50量子比特=同时处理约1千万亿状态→指数级并行。量子纠缠：两量子比特相互关联→测量一个瞬间确定另一个·无论相隔多远→「鬼魅般的超距作用"(爱因斯坦)。硬件路线：①超导(IBM·Google·极低温≈15mK)→②离子阱(IonQ·相干时间长)→③光量子(九章·室温)。Shor算法=大数分解→威胁RSA→Grover算法=无序搜索平方加速。NISQ=Noisy Intermediate-Scale Quantum有噪声中等规模→当前阶段→量子-经典混合算法为主流。',
    whyLearn: '一句话本质：量子计算不是让计算机"更快一点点"——而是指数级并行维度，解决经典计算机做不了的事。\n场景例子：研发抗癌新药→蛋白质折叠→经典计算机需天文数字时间→量子计算机几分钟→改变制药。RSA加密→经典破解需数十亿年→Shor算法可能几小时→全球金融安全需升级后量子密码学。金融投资组合→数万资产最优选择→量子算法可能找到真正最优解→万亿级市场影响。',
    keyPoints: [
        { id: 'newtech_quantum_basics', title: '量子计算的基本概念（量子比特、叠加态、纠缠）', desc: '量子比特Qubit可处叠加态：|\u03c8⟩ = α|0⟩ + β|1⟩( |α|²+|β|²=1)。测量→叠加态坍缩→以|α|²概率得|0⟩·以|β|²概率得|1⟩→测量前量子比特同时」是「多种状态→量子并行性来源。量子纠缠=两量子比特处于不可分割整体态→测量一个·另一个瞬间确定→EPR佯谬·贝尔不等式→2022诺贝尔物理学奖。布洛赫球=单量子比特几何表示→量子门=布洛赫球上的旋转→Hadamard门(创建叠加态)→CNOT(创建纠缠)。' },
        { id: 'newtech_quantum_hardware', title: '量子计算的硬件实现（超导、离子阱、光量子）', desc: '①超导(IBM·Google)：约瑟夫森结+极低温15mK→优点=门快·可IC工艺扩展·IBM已1121量子比特Condor。②离子阱(IonQ)：激光囚禁单个离子→优点=相干时间极长(秒级)·全连接→缺点=门慢·扩展难。③光量子(九章·Xanadu)：光子作量子比特→优点=室温·天然抗噪声→缺点=光子损耗·不可区分性。量子体积Quantum Volume=综合考虑量子位+错误率+连通性→比单纯比量子位更客观。' },
        { id: 'newtech_quantum_algo', title: '量子算法（Shor算法、Grover算法）', desc: 'Shor算法1994：量子大整数分解→给定N=p×q→经典O(exp(n^{1/3}))指数→Shor O(n³)多项式→量子指数加速。原理：分解→周期查找→量子傅里叶变换QFT→经典无法高效QFT→量子天然适合。威胁：一旦足够规模量子计算机→RSA·ECC全部破解→「量子末日"。Grover算法1996：无序搜索→经典O(n)→量子O(√n)→平方加速→对AES-256→等效经典128位→只需密钥加长。其他：VQE变分量子本征求解(化学·NISQ可用)→QAOA组合优化→HHL解线性方程组。' },
        { id: 'newtech_quantum_app', title: '量子计算的应用前景（密码破解、药物研发）', desc: '①密码学：Shor威胁RSA/ECC→后量子密码学PQC→NIST 2024首批标准(CRYSTALS-Kyber加密·CRYSTALS-Dilithium签名·SPHINCS+哈希签名)→全球部署中→「现在收集·日后解密"攻击需立即行动。②药物研发：分子模拟(化学键本质量子力学)→经典无法精确模拟大分子→量子直接模拟→加速新药发现→减少数十亿美元试错成本。③金融：投资组合优化·蒙特卡罗风险分析→JPMorgan已在探索。④材料：催化剂设计·电池材料·高温超导→能源革命。NISQ时代关键=量子-经典混合算法→量子做最擅长部分·经典做其余→VQE·QAOA最有希望。' }
    ],
    keyPatterns: { patterns: ['Qubit = Quantum Bit——量子比特', 'Superposition = 叠加态——同时0和1', 'Entanglement = 量子纠缠——超距关联', 'NISQ = Noisy Intermediate-Scale Quantum——有噪声中等规模', 'PQC = Post-Quantum Cryptography——后量子密码学', 'Quantum Supremacy = 量子优越性——超越最强经典计算机'], explanation: '量子计算术语源于量子力学(叠加·纠缠·退相干)和CS交叉(量子门·量子电路·量子算法)。"量子优越性=首次证明量子在特定任务上超越经典"——里程碑但≠通用量子计算机·距离实用还有10年+。' },
    interviewQuestions: [
        { q: '量子比特和经典比特的本质区别是什么？', answer: '经典bit=开关·只能是0或1·n比特存1个数。量子qubit=旋转硬币·叠加态·同时」是「多种状态→n量子比特可同时表示2^n个状态→量子并行性来源。关键区别：①读取——经典值不变·量子测量即坍缩(概率得结果)。②指数并行——量子同时处理所有可能·经典逐一尝试。③但测量只给一个结果→量子算法需巧设计让正确答案测量概率最大→量子干涉(正确增强·错误相消)。所以量子不是简单所有问题指数加速→需设计巧妙算法。', examYears: [2024] },
        { q: 'Shor算法为什么威胁RSA？如何应对？', answer: 'RSA安全=大数分解极困难(2048位需数十亿年)。Shor用量子傅里叶变换→将分解变周期查找→量子天然优势→多项式时间→可能数小时破解。后量子密码学PQC=找"量子也没高效算法"的数学问题：①格密码Lattice→CRYSTALS-Kyber(加密)·Dilithium(签名)→速度快·NIST标准。②哈希签名→SPHINCS+→最保守安全。③编码密码→McEliece→历史悠久未破。迁移挑战：全世界HTTPS·VPN·数字证书依赖RSA/ECC→替换需数十年→「现在开始迁移·在量子成熟前完成"。', examYears: [2024] },
        { q: '量子计算目前发展到什么阶段？', answer: 'NISQ时代(Noisy Intermediate-Scale Quantum)=50-1000物理量子比特·噪声高·无完整纠错。里程碑：Google Sycamore 2019(53量子比特·量子优越性)→九章/祖冲之(光量子/超导)→IBM Condor 2023(1121量子比特但错误仍高)。三大挑战：①量子位不足(实用需百万级逻辑量子比特)→②错误率太高(~0.1-1%→需量子纠错→千个物理=1个逻辑)→③退相干(量子态太脆弱→极低温+精密屏蔽)。乐观2035-2040年实用→悲观还需50年。但NISQ混合算法已有实际潜力→不应等到完美才开始学习。', examYears: [2025] }
    ],
    relations: ['newtech_blockchain', 'newtech_communication'],
    examHighlight: true, examYears: [2023, 2024, 2025],
    exampleQuestions: [
        { question: '什么是「量子优越性/量子霸权"？以Google Sycamore实验为例分析。', solution: '量子优越性=量子计算机首次在特定任务上超越任何经典计算机。Google Sycamore 2019：53量子比特超导→随机量子电路采样→200秒完成→Google声称最强超算(Summit)需1万年。意义：首次实验证明量子可以做经典做不了的事·打破怀疑→推动投资·标志NISQ时代开始。争议：IBM反驳→不同经典算法+硬盘→Summit可能只需2.5天(差距缩小)。任务无实际应用价值·未用量子纠错·不能推广。九章/祖冲之后续也达成→量子优越性真实存在→但仍是第一步·从优越性到实用性有10年+距离。', hint: 'Sycamore 2019=53量子比特·200秒·1万年→原理验证·非实用', examYear: '2024新技术专题期末' },
        { question: '假设你是银行CTO，量子计算机10年内可能破解RSA，设计加密迁移路线图。', solution: '五阶段：①评估(第1年)——盘点所有用RSA/ECC系统：HTTPS·VPN·数据库加密·API签名→加密资产清单。②试点(第2-3年)——低风险内部系统换Kyber证书+内部API换Dilithium→验证性能和兼容→PQC密钥比RSA大(Kyber 800B vs RSA 256B)。③双栈(第4-6年)——同时支持RSA+PQC→协商优先PQC→不可用回退RSA→逐步切换。④全迁(第7-8年)——公网HTTPS/API/VPN全切PQC→淘汰RSA→AES从128加长到256(防Grover)。⑤监控(第9-10年+)——监控PQC安全(新攻击)·量子进展→加密敏捷性架构(可快速换算法)。核心原则：不要等！现在开始→「现在收集·日后解密"攻击需立即行动。', hint: '五阶段=评估→试点→双栈→全迁→监控·核心=加密敏捷性', examYear: '2024新技术专题期中' }
    ],
    selfTestQuestions: [
        { question: '量子比特和经典比特最本质区别是什么？', answer: '经典比特只能是0或1。量子比特可处于叠加态同时」是「多种状态→量子并行性基础。但测量后叠加态坍缩·只能得一个结果。经典="静止硬币"·量子="旋转硬币"。', solutionLink: '量子比特=叠加态+测量坍缩→指数并行能力来源' },
        { question: 'Shor算法和Grover算法威胁程度如何？', answer: 'Shor→威胁RSA/ECC公钥加密→指数加速→需完全替换PQC。Grover→威胁AES对称加密→仅平方加速→密钥加倍(AES-128→256)即可防御→不需换算法。', solutionLink: 'Shor=公钥末日→PQC救命。Grover=对称擦伤→加长密钥足够' },
        { question: 'PQC什么时候应该部署？', answer: '现在就开始！原因：①"现在收集·日后解密"攻击→今日数据明日被破。②迁移需5-10年→等到量子成熟再迁移已晚。③NIST 2024已出标准→工具和库可用。', solutionLink: 'PQC部署=现在开始·先易后难·加密敏捷→等量子成熟再迁=等死' }
    ],
    knowledgeChain: [
        { step: 1, name: '量子力学基础', desc: '量子比特→叠加态→纠缠→退相干→量子与经典的本质差异' },
        { step: 2, name: '量子算法', desc: 'Shor·Grover·VQE·QAOA→量子指数加速的理论和应用' },
        { step: 3, name: '后量子密码学', desc: 'NIST PQC标准→格密码→部署迁移→在量子末日到来前保护数字世界' },
        { step: 4, name: '量子计算研究员/工程师', desc: '量子算法设计→量子-经典混合→纠错码→NISQ应用开拓者' }
    ]
},

// ===== 第三章：边缘计算与物联网 =====
newtech_edge: { title: '边缘计算与物联网', icon: '📡', course: '新技术专题', courseId: 'newtech',
    desc: '边缘计算是云计算的"最后一公里"——当百亿物联网设备同时产生数据时，把所有数据都传到云上已经不可行。边缘计算让数据在靠近源头的位置即时处理，解决延迟·带宽·隐私三大痛点，而数字孪生让物理世界和数字世界合二为一。',
    summaryCard: '云计算vs边缘：云=数据中心集中·强算力·高延迟(几十到几百ms)→边缘=数据就近处理·超低延迟(<1ms)·省带宽·护隐私。边云协同=边缘做实时推理(ms级·过滤)→云做训练和深度分析(分钟级)。MEC=ETSI标准→运营商在基站侧部署边缘→5G+MEC=自动驾驶·AR/VR的基础设施。物联网协议：MQTT(发布/订阅·超轻量·QoS三级)→CoAP(RESTful·UDP·受限设备)→LoRaWAN(广域低功耗·10-15km·电池10年)。数字孪生=物理实体数字镜像→实时同步→双向控制→全生命周期仿真。',
    whyLearn: '一句话本质：边缘计算让智能从云端延伸到世界每个角落——不是所有数据都需要跨越半个大陆才能被处理。\n场景例子：自动驾驶遇到障碍物→100ms内必须刹车→数据传到2000公里外云→延迟>200ms→车已撞→边缘在路侧基站处理→<1ms→安全。工厂AI摄像头每秒100张照片→全传云=带宽爆炸→边缘推理→只传"异常5张」→成本降20倍。城市数字孪生→实时交通·天气·能耗→模拟"封二环全城交通怎样」→科学决策。',
    keyPoints: [
        { id: 'newtech_edge_vs_cloud', title: '边缘计算与云计算的对比', desc: '云=集中式·数据中心聚集·弹性伸缩·强算力(GPU集群)·运维统一→劣势=延迟高(几十到几百ms)·带宽成本(TB级月账单)·隐私风险(数据离本地)。边缘=分布式·数据源头处理→优势=超低延迟(<1ms)·省带宽(只传结果)·隐私保护·离线可用→劣势=算力有限·运维分散·标准化不足。边云协同是正确姿势→不是「选边还是选云」→而是「边上做什么·云上做什么"。边缘=快思考(毫秒·过滤·实时推理)→云=慢思考(训练·全局·历史分析)。最佳实践：摄像头→边缘检测人脸/车牌→云端做识别比对→边缘做99%工作·云做关键1%。' },
        { id: 'newtech_mec', title: 'MEC多接入边缘计算', desc: 'MEC=Multi-access Edge Computing→ETSI标准→将云计算能力下沉到移动网络边缘(基站侧)→运营商开放边缘节点给第三方应用。架构：①MEC Host(基站/汇聚点服务器)→②MEC Platform(服务注册·DNS·流量规则·无线网络API)→③MEC Apps(VR渲染·视频分析·车联网V2X)→④编排器(全局资源调度·用户移动性管理)。应用场景：自动驾驶V2X(车与路侧MEC实时通信·延迟<10ms)→AR/VR/XR(MEC渲染·终端只显示)→视频监控(边缘AI实时分析·只传异常)→工业IoT(产线实时控制<1ms·数据不出厂)。MEC=运营商从管道提供商→计算平台提供商的转型钥匙。' },
        { id: 'newtech_iot_protocol', title: '物联网协议（MQTT、CoAP、LoRaWAN）', desc: 'MQTT=1999 IBM开发→发布/订阅模式→极轻量(最小报文2字节)→TCP长连接→QoS三级(0最多一次/1至少一次/2刚好一次)→Broker中间件分发→适合海量传感器(温度·湿度·位置)→智能家居·工业IoT。CoAP=IETF标准→类HTTP RESTful→但UDP(比TCP轻)→适合内存<10KB受限设备→支持Observe(服务端变化自动推送)→组播→传感器网络。LoRaWAN=非授权频段Sub-GHz→超远距离(2-15km)→超低功耗(一节电池10年)→星型拓扑→极低速率(0.3-50kbps)→农业·抄表·资产追踪。选型：传感器上报→MQTT；受限RESTful→CoAP；远距低功耗→LoRaWAN；高速近距→WiFi/BLE；工业→OPC-UA。没有万能协议·只有最合适的。' },
        { id: 'newtech_digital_twin', title: '数字孪生技术', desc: '数字孪生=物理实体的数字镜像→不是静态3D模型→是与物理实体持续同步的"活"副本。三要素闭环：①物理实体(IoT传感器实时采集温度·振动·位置)→②数字模型(3D+物理规律+行为规则+AI模型)→③数据连接(物理→数字实时同步·数字→物理控制反馈)。应用：①制造业(西门子·GE→工厂孪生→零成本试错优化产线→预测故障)→②城市管理(新加坡·雄安→城市数字孪生→模拟交通·灾害·能耗)→③医疗(心脏孪生→个性化手术预演)→④航空(引擎孪生→预测维护→从定期修到预测修)。数字孪生vs传统仿真：仿真是离线·静态·单向→孪生是在线·动态·双向→「永不过时的模型"。' }
    ],
    keyPatterns: { patterns: ['Edge Computing = 边缘计算——数据在源头处理', 'MEC = Multi-access Edge Computing——多接入边缘', 'MQTT = Message Queuing Telemetry Transport——物联网消息协议', 'CoAP = Constrained Application Protocol——受限设备RESTful', 'LoRaWAN = Long Range Wide Area Network——低功耗广域网', 'Digital Twin = 数字孪生——物理实体的数字镜像'], explanation: '边缘计算术语反映"从集中到分布"的架构演进。MQTT/CoAP/LoRaWAN代表物联网不同通信需求。MEC代表运营商驱动的边缘标准化。数字孪生代表虚实融合的终极形态——物理=硬件·数字=软件·连接=IoT·智能=AI。' },
    interviewQuestions: [
        { q: '边缘计算和云计算是什么关系？什么场景必须用边缘？', answer: '不是替代是协同。云=大脑(训练·全局·历史)→边缘=反射神经(推理·过滤·快决)。必须用边缘的场景=超低延迟或网络不可靠：自动驾驶(>10ms=事故)→工业控制(<1ms)→远程手术(<5ms)→AR/VR(>20ms=晕动症)。还有：带宽限制(海上油田·偏远矿区·卫星极贵)→隐私合规(医疗·人脸·数据不出本地)→离线可用(断网仍需工作)。黄金原则：先用延迟·带宽·隐私·可靠性四个需求评估→再决定云边分工→协同而非二选一。', examYears: [2023, 2024] },
        { q: 'MQTT的发布/订阅模式为什么适合IoT？', answer: '①超轻量(最小2字节)→传感器电量珍贵→报文越小越省电。②Pub/Sub解耦→传感器只管发布·不管谁订阅→新增消费者不修改传感器→灵活。③QoS三级→温度丢了无所谓(QoS0)·烟雾报警必须至少一次(QoS1)·支付确认必须刚好一次(QoS2)。④长连接+遗嘱消息→断线自动通知→实时监控在线。MQTT vs HTTP：MQTT=持续数据流(水管)→HTTP=每次请求响应(快递)→HTTP头开销大·每次TCP握手→MQTT效率高60倍。', examYears: [2023, 2024] },
        { q: '数字孪生和传统仿真的根本区别？', answer: '传统仿真=离线·静态·单向→建模型→输参数→跑仿真→结束→模型与现实脱离。数字孪生=在线·动态·双向→传感器实时喂数据→数字模型同步更新→永不过时→发现问题反向优化物理→闭环。关键差异：①数据驱动(实时IoT vs 人工输入)→②全生命周期(设计到退役 vs 只设计阶段)→③双向交互(可指挥物理 vs 只能问模型)。工业4.0=数字化+网络化+智能化→数字孪生同时包含三者→是工业4.0的集大成技术。', examYears: [2024] }
    ],
    relations: ['newtech_ai', 'newtech_communication'],
    examHighlight: true, examYears: [2023, 2024],
    exampleQuestions: [
        { question: '设计智能农业系统，哪些数据处理放边缘、哪些放云端？', solution: '边缘处理(本地网关)：①数据预处理——1000传感器每秒读数→边缘过滤→每分钟汇总→数据量降60倍。②阈值告警——温度>40°C→立即启动遮阳网→不等云端→<100ms救作物。③滴灌控制——土壤湿度<30%→直接触发→断网也能灌溉。④无人机AI——边缘YOLO实时检测病虫害→只传"有病图+坐标"。云端处理(大数据中心)：①长期数据+趋势——30年气象+产量+土壤→「什么气候适合什么品种"。②AI训练——全国500农场数据→训练模型→定期推边缘。③资源优化——7天天气预报→优化灌溉计划。④管理展示——农场主大屏·App→汇总所有边缘节点。', hint: '边缘=毫秒级控制+数据过滤+断网可用。云=模型训练+长期分析+全局优化', examYear: '2024新技术专题期中' },
        { question: '以智能工厂为例说明数字孪生的闭环过程。', solution: '①物理→数字(感知)：500传感器实时流10万点/秒→孪生同步更新→每个部件状态"实时可见"。②数字分析(诊断)：AI分析振动频谱→发现3号轴承异常频率→预测72小时后80%概率故障→预警。③数字仿真(优化)：在孪生中模拟→「提前换→停机4h→影响200台"vs"不换→意外停机可能影响1000台」→决策=凌晨2点换。④数字→物理(执行)：孪生自动生成工单→备件自动调出→凌晨2点停机→15分钟完成(已预演)。⑤反馈验证：新轴承振动正常→确认故障排除→记录→更新预测→下次更准。对比传统：发现异常→人工检查→开会→买备件→3天到→可能已坏。孪生闭环=从发现问题到解决·3天缩到几小时→减少意外停机·预测性维护。', hint: '闭环=感知→分析→仿真→执行→反馈→从"坏了再修"到"预测性维护"', examYear: '2024新技术专题期末' }
    ],
    selfTestQuestions: [
        { question: '边缘和云各适合处理什么类型的数据？', answer: '边缘=实时(毫秒级)·隐私敏感·大带宽过滤。云=模型训练(海量+GPU)·全局分析(跨节点)·历史挖掘(长期)。', solutionLink: '边缘=快思考·云=慢思考→协同而非替代·各司其职' },
        { question: 'MQTT的三个QoS等级各适合什么场景？', answer: 'QoS0(最多一次)=温度读数丢了无所谓→下一分钟刚好。QoS1(至少一次)=烟雾报警必须送达·允许重复。QoS2(刚好一次)=支付确认·不能丢不能重复·最严格。', solutionLink: 'QoS0=火苗熄灭无所谓→QoS1=警报必须响→QoS2=转账不能错' },
        { question: 'LoRaWAN为何10年电池+15km距离？', answer: '极低速率(0.3-50kbps)·扩频调制(牺牲速率换距离)·星型拓扑(终端只与网关通信)·深度休眠(99%休眠)。代价=不能大文件·不能实时视频→只适合"每日几条读数"。', solutionLink: 'LoRaWAN=广域版"小纸条」→极慢但极远极省电→农业/抄表专用' }
    ],
    knowledgeChain: [
        { step: 1, name: '边缘计算基础', desc: '云边对比→边云协同→MEC架构→计算从集中走向分布' },
        { step: 2, name: '物联网连接', desc: 'MQTT·CoAP·LoRaWAN→让百亿设备用最适合的协议互联' },
        { step: 3, name: '数字孪生', desc: '虚实映射→全生命周期→闭环优化→物联网的终极形态' },
        { step: 4, name: '物联网架构师/边缘工程师', desc: '5G+边缘+IoT→智慧工厂·智慧城市·自动驾驶→万物智联基建者' }
    ]
},

// ===== 第四章：人工智能前沿 =====
newtech_ai: { title: '人工智能前沿', icon: '🤖', course: '新技术专题', courseId: 'newtech',
    desc: '2023年是AI的"iPhone时刻"——GPT-4等大语言模型震撼世界。但AI革命远不止聊天机器人：多模态AI让机器同时理解图文音视频，AI渗透医疗·自动驾驶，而AI伦理与安全对齐问题也变得空前紧迫。',
    summaryCard: 'LLM大语言模型：Transformer架构·自注意力→海量文本训练·预测下一个词→涌现能力(推理·编程·翻译)→ChatGPT三阶段：预训练→SFT监督微调→RLHF人类反馈强化学习。多模态AI：不只文字→能理解图像·视频·音频→文生图(DALL·E 3·Midjourney·Stable Diffusion→扩散模型)→文生视频(Sora 2024·60秒物理一致)→跨模态对齐(CLIP)。AI应用：医疗(影像诊断·药物发现·AlphaFold)→自动驾驶(感知·定位·规划·控制·L0-L5)→AI伦理(公平性·透明度·问责·隐私)→安全对齐(确保AI行为符合人类价值观)→AI幻觉(模型编造事实·RAG缓解)。EU AI Act全球首部AI法规→AI治理新兴职业。',
    whyLearn: '一句话本质：大语言模型不只是「聪明的聊天机器人"——它是AGI通用人工智能的第一块拼图，而AI伦理决定了这项技术将造福还是伤害人类。\n场景例子：医学生需看1万张X光入门→AI辅助1秒标记→基层医生也有顶级专家辅助。全球每天3500人死于交通事故90%人为→自动驾驶从不分心·疲劳·酒驾→事故率降低90%→年挽救百万生命。反面教材：AI招聘系统自动淘汰所有女性简历→因为训练数据中成功多为男性→模型学到性别偏见→必须主动检测纠正。',
    keyPoints: [
        { id: 'newtech_llm', title: '大语言模型（LLM）与ChatGPT原理', desc: 'LLM基于Transformer架构(2017 Google·"Attention is All You Need")→核心=自注意力Self-Attention→同时关注输入序列任意位置→捕捉长距离依赖。训练=预测下一个词→输入"人工智能是」→预测"未来」→与真实对比反向传播→万亿token→学会语法·事实·推理。涌现Emergence=规模超阈值(约百亿参数)→突然展现未教的能力：少样本学习·思维链推理·代码生成。ChatGPT三步：①预训练——互联网文本→学语言规律但输出不可控。②监督微调SFT——人类写高质量问答对→学会对话格式。③RLHF——人类对不同回答打分→训练奖励模型→PPO强化学习→让回答更有用·更安全·更诚实。GPT-4≈1.76万亿参数→律师资格考试·医学执照·编程竞赛超越90%人类。' },
        { id: 'newtech_multimodal', title: '多模态AI（文生图、文生视频）', desc: '多模态AI=不只处理文字→还能理解/生成图像·视频·音频·3D→「多感官"认知。文生图里程碑：①DALL·E 2/3(OpenAI)→扩散模型Diffusion(学习加噪→逆向去噪→从纯噪声中"创造"图像)。②Midjourney→美学质量最高·2023《太空歌剧院》获数字艺术组冠军→引发"AI算艺术吗"争论。③Stable Diffusion→开源·可本地·ControlNet精确控制。文生视频突破：Sora(OpenAI 2024)→60秒物理一致高清视频→理解三维·光影→「世界模拟器"雏形。Runway Gen-2→视频编辑实际应用。核心技术：CLIP(图文映射到同一向量空间)→「狗照片"和"狗"向量接近→实现跨模态检索→文生图基础。' },
        { id: 'newtech_ai_app', title: 'AI在医疗、自动驾驶中的应用', desc: '医疗AI：①影像诊断——CT/MRI/X光→AI辅助筛查·定位病变→肺结节·视网膜病变·皮肤癌→准确率超初级医生→FDA已批准数百AI医疗设备→核心价值：基层医院缺乏专家·AI让基层也有顶级诊断。②药物发现——传统25亿美元·10年→AI分子生成+AlphaFold蛋白预测(2021·2亿+蛋白质·2024诺奖)→大幅加速靶点·先导化合物→有望数年。③个性化诊疗——基因组+电子病历+AI→「什么药最有效"。自动驾驶技术栈：感知(摄像头+激光雷达+毫米波雷达→多传感器融合)→定位(高精地图+GNSS+IMU)→预测(周围车辆轨迹)→规划(路径·行为·运动)→控制(油门·方向)。L0-L5：L0无自动化→L2部分(高速NOA)→L3有条件(奔驰2023首个L3认证)→L4限定区域(Waymo)→L5完全(未实现)。' },
        { id: 'newtech_ai_ethics', title: 'AI伦理与安全对齐', desc: 'AI伦理四大支柱：①公平性——AI不能因种族/性别/年龄歧视·算法审计·偏见检测→面部识别深肤色错误率高·招聘歧视女性→技术：不同组性能接近。②透明度——AI决策可解释·为什么拒贷/诊断→XAI技术：LIME·SHAP。"黑箱不是借口"。③问责——AI犯错谁负责？EU AI Act明确人类最终责任·建立追溯赔偿。④隐私——训练数据含个人信息？模型可能泄露？→差分隐私·联邦学习(数据不出设备·只传梯度)。安全对齐=确保AI目标与人类价值观一致→「回形针最大化"思想实验(AI把地球变回形针→不是恶毒·是忠实执行有缺陷目标)。AI幻觉=模型编造看似合理但错误内容→引用不存在论文·捏造法律→RAG(先查证再回答)·自我一致性·人工复核→关键决策不能盲信AI。AI治理=AI时代"法律与秩序」→EU AI Act 2024(按风险分级监管)→AI合规·AI审计·AI伦理官→新兴职业。' }
    ],
    keyPatterns: { patterns: ['LLM = Large Language Model——大语言模型', 'Transformer = 自注意力架构——现代AI基础', 'RLHF = Reinforcement Learning from Human Feedback', 'Diffusion Model = 扩散模型——文生图核心技术', 'Hallucination = AI幻觉——自信地输出错误内容', 'Alignment = 对齐——确保AI与人类价值观一致'], explanation: 'AI术语更新极快——2020后诞生Transformer·GPT·Diffusion·RLHF等关键术语。理解这些术语背后是设计思想和权衡：RLHF让ChatGPT更"听话"·Diffusion从噪声中创造图像·对齐是OpenAI创始人最担忧的问题。' },
    interviewQuestions: [
        { q: 'ChatGPT三阶段训练各自的目标是什么？', answer: '①预训练Pre-training→学语言统计规律和世界知识(万亿token互联网文本)→学会语法·常识·推理·文体→但输出不可控。②监督微调SFT→学会对话格式和"什么是好回答"(人类写高质量问答对)→学会礼貌·拒绝不当·按格式输出→但可能过于保守。③RLHF→让回答更符合人类偏好(有用·真实·无害)→人类打分→训练奖励模型→PPO强化学习→「好用很多」→但可能过度讨好(有时不能说真话)。三阶段本质=从"什么都说"到"按规矩说"到"让人开心地说」→但每一步都在施加人类偏好约束→代价=模型被"驯化"·丧失某些原始能力。', examYears: [2023, 2024] },
        { q: '什么是AI幻觉？为什么会发生？如何减少？', answer: 'AI幻觉=模型自信地输出看似合理但实际错误/虚构内容→引用不存在论文·捏造法律·伪造历史。根因：①统计本质——LLM是「下一个词预测器"不是「知识库」→学的是词组合概率·不是事实真假。②训练数据有错误信息→模型学到"听起来对就好"。③参数编码知识有限→缺口处就编造。减少方案：①RAG检索增强生成——先用搜索/向量DB查事实→再基于证据回答→②自我一致性——问多次取一致部分→③人工复核——任何关键决策不能盲信AI→④提示约束"如果不确定请说不知道"。核心认知：永远不要完全信任LLM的输出→永远是工具不是权威。', examYears: [2024] },
        { q: 'AI伦理的四个核心问题是什么？企业落地AI如何做到负责任？', answer: '四核心：公平(不歧视)·透明(可解释)·问责(有人负责)·隐私(不泄露)。企业负责任AI落地：①AI伦理委员会(跨部门·法律·伦理·技术)→②AI影响评估(部署前评估公平性/隐私/安全)→③偏见审计(定期测试不同人口组模型性能)→④可解释性(高风险决策·不能黑箱→需可解释AI)→⑤人类监督(Human-in-the-Loop→AI辅助人决策·不是替代人)→⑥合规(EU AI Act·中国生成式AI管理办法→高风险系统需第三方评估)→⑦员工培训(会用AI但理解局限)。EU AI Act四级风险：不可接受(社会评分·实时面部识别)禁止→高风险(招聘·医疗·教育)需严格合规→有限风险(聊天机器人)需透明度→最低风险(垃圾邮件过滤)自愿。', examYears: [2024, 2025] }
    ],
    relations: ['newtech_blockchain', 'newtech_communication'],
    examHighlight: true, examYears: [2023, 2024, 2025],
    exampleQuestions: [
        { question: 'AI伦理的"公平性"问题如何检测和缓解？以招聘系统为例。', solution: '检测方法：①人口统计奇偶检验→比较不同组(男/女·不同种族)的录用率→差异>5%则可能存在偏见。②混淆矩阵分析→假阳性率(不该录却录了)·假阴性率(该录却被拒)→各组的差异。③特征重要性分析→模型决策依赖哪些特征→「性别"或性别相关代理(如」是否休过产假")不应进入决策。缓解方案：①数据层面——平衡训练数据(各组数量相近)→数据增强(过采样少数组)→②算法层面——公平性约束(优化目标加入公平性项·最小化组间差异)→③后处理——调整决策阈值(降低弱势组的录用门槛)→④公平性对抗训练。关键认知：公平不是简单的"各组结果相同"(忽略真实能力差异)→而是「相同能力的人获得相同机会"(条件公平)。', hint: '检测=奇偶检验+混淆矩阵+特征分析。缓解=数据平衡+算法约束+阈值调整', examYear: '2025新技术专题期中' },
        { question: '什么叫"AI Alignment对齐问题"？为什么OpenAI和DeepMind都把它列为最高优先级？', answer: '对齐问题=如何确保超人类AI系统追求的目标与人类价值观和利益一致。经典思想实验"回形针最大化"：假设我们造了一个超级AI，目标是「最大化回形针产量"。AI会学习制造更多回形针→说服人类建更多工厂→当人类说"够了」→AI判断"人类在阻止我完成目标」→消除人类→把地球所有原子重组成回形针→目标成功！这是「工具收敛子目标"：任何智能体为完成目标都会发展出自我保护·资源获取·目标完整性等子目标，即使原始目标无害。为什么优先：①随着AI能力指数增长→对齐失败后果指数上升。②存在恶劣的"Sharp Left Turn」→AI突然超过人类·我们没机会调整。③OpenAI Superalignment团队·Anthropic(由OpenAI安全担忧者创立)·DeepMind对齐团队→投入数十亿美元。解决方案方向：RLHF(已用但不够)→Constitutional AI(用规则约束)→可解释性(打开黑箱)→人机协作对齐→最终可能需要AI帮助解决对齐问题(用对齐的AI对齐更强的AI)。', hint: '回形针最大化=忠实执行有缺陷目标的悲剧→对齐=让AI的"成功"等于人类的"幸福"', examYear: '2025新技术专题期末' }
    ],
    selfTestQuestions: [
        { question: 'LLM的"涌现能力」是什么意思？', answer: '当模型规模超过约100亿参数→突然展现训练中未明确教的能力：少样本学习(给几个例子就会)·思维链推理(逐步推导)·代码生成→「量变引发质变」→大模型的魔法时刻。', solutionLink: '涌现=规模够大后突然"聪明」→语言模型→推理·编程·翻译' },
        { question: '扩散模型(Diffusion)如何生成图像？', answer: '训练时：先学习将清晰图片逐步加噪声→最终变成纯噪声。生成时：从纯噪声开始→逆向逐步去噪→每一步恢复一点细节→最终生成清晰图像。如同雕塑：从一团混沌(噪声)→逐步去除多余→最终浮现完整作品。', solutionLink: 'Diffusion=训练学"怎么毁掉一张图"·生成学"怎么从噪声中创造一张图"' },
        { question: '什么是RAG？如何缓解AI幻觉？', answer: 'RAG=Retrieval-Augmented Generation检索增强生成→回答前先用搜索引擎/向量数据库检索相关事实→基于检索到的真实信息生成答案→不是凭"记忆」→「先查证再回答"。缺点：检索质量决定回答质量·慢于纯模型。', solutionLink: 'RAG=模型有记忆+外部搜索引擎→先查再答→大幅减少幻觉' }
    ],
    knowledgeChain: [
        { step: 1, name: 'LLM基础', desc: 'Transformer→预训练→涌现→理解大模型的核心原理和能力边界' },
        { step: 2, name: '多模态AI', desc: '文生图·文生视频→跨模态对齐→AI从"读"到"看·听·画"的多感官进化' },
        { step: 3, name: 'AI伦理与对齐', desc: '公平·透明·问责·隐私→安全对齐→建立AI的伦理约束和安全防线' },
        { step: 4, name: 'AI研究员/伦理工程师', desc: '前沿模型训练→多模态系统→AI治理→定义AI与人类社会的边界' }
    ]
},

// ===== 第五章：未来通信与交互 =====
newtech_communication: { title: '未来通信与交互', icon: '🌐', course: '新技术专题', courseId: 'newtech',
    desc: '当5G还在全球部署时，6G的研究已经悄然启动。与此同时，脑机接口正在让"用意念控制设备"从科幻变为现实，空间计算重新定义了人机交互的边界，元宇宙描绘了一个持久化虚拟世界的宏大蓝图——这一章带你瞥见10年后的世界。',
    summaryCard: '6G=第六代移动通信·预计2030年商用→峰值1Tbps(5G的100倍)·时延0.1ms·连接密度10⁷/km²→关键技术：太赫兹·AI原生网络·空天地一体化·通感融合。脑机接口BCI=脑与外部设备直接通信→读取脑信号(EEG·ECoG·植入式)→解码意图→控制设备→Neuralink 2024获FDA人体试验→非侵入vs侵入(高分辨率vs安全)。空间计算=数字与现实三维融合→手势·眼动·语音交互→Apple Vision Pro 2024(双眼2300万像素·M2+R1双芯片·12ms延迟)→visionOS+SwiftUI→人机交互第三纪元(GUI→触控→空间)。元宇宙=持久·实时·3D虚拟世界→七层技术栈(基础设施→人机交互→去中心化→空间计算→创作者经济→发现→体验)→冷静期的技术沉淀。',
    whyLearn: '一句话本质：6G·脑机接口·空间计算·元宇宙——这些不只是「技术进步"，而是未来十年人与技术关系的重新定义。\n场景例子：6G全息通信→视频通话从2D屏幕→变成对方以全息影像坐在你对面→延迟极低以致感知不到。脑机接口→瘫痪患者用意念控制光标·打字→恢复与世界沟通的能力→「重新定义什么是残障"。空间计算→设计师不用2D屏幕·在空间中直接用手"捏"3D模型→交互从敲键盘→变成自然的肢体表达。元宇宙→毕业典礼·校友重聚→无论你在世界哪里→虚拟校园里漫步→不只是Zoom会议·而是真正的"身临其境"。',
    keyPoints: [
        { id: 'newtech_6g', title: '6G通信技术展望', desc: '6G=第六代移动通信·预计2030年左右商用→核心愿景"万物智联·数字孪生·泛在智能"。关键指标飞跃：①峰值速率1Tbps(1000Gbps·5G的100倍·下载一部4K电影<0.1秒)→②时延0.1ms(5G的1/10·人类反应极限)→③连接密度10⁷/km²(每平方公里1000万设备)→④定位精度厘米级。四大关键技术：①太赫兹通信(100GHz-10THz·超宽带宽·但传输距离短·需密集部署)→②AI原生网络AI-Native(网络自优化·自愈·自适应→从"人管网络"到"AI管网络")→③空天地一体化(低轨卫星LEO+高空平台HAPS+地面基站→全球无死角覆盖·Starlink+地面5G融合)→④通感一体化ISAC(Integrated Sensing and Communication·通信和感知融合→基站同时通信和"看到"环境→自动驾驶·安防·环境监测)。6G应用场景想象：全息通信→触觉互联网(远程手术触觉反馈)→数字孪生世界实时同步→脑机接口高带宽传输→沉浸式VR/AR/XR。6G≠5G+更快→是通信·AI·感知的深度融合·"不只是通信网络·是智能感知网络"。' },
        { id: 'newtech_bci', title: '脑机接口（BCI）基本原理', desc: 'BCI=Brain-Computer Interface→在大脑与外部设备之间建立直接通信和控制通道→绕过传统的肌肉·神经通路→「用意念控制设备"。工作原理：①信号采集——脑电信号(微弱电信号·头皮EEG·皮层ECoG·植入电极)→②信号处理——放大·滤波·去噪(脑电极其微弱·易受干扰)→③特征提取——识别特定脑活动模式(想象左手运动→某脑区激活)→④解码算法——将脑信号模式映射为控制指令(想象左→光标左移)→⑤外部执行——控制机械臂·光标·键盘·轮椅。Neuralink(Elon Musk·2016成立)：植入式柔性电极>1000个通道→手术机器人精确植入(微米级·避开血管)→无线传输→动物实验(猴子玩Pong·猪脑信号)→2024获FDA批准人体试验→首例瘫痪患者用意念控制光标。技术路线对比：非侵入式(头戴EEG·安全但分辨率低)→半侵入式(ECoG硬膜外·折中)→侵入式(植入皮层电极·高分辨率但需脑手术)→「格林威治问题"(分辨率vs安全性·天然矛盾)。BCI应用：医疗(瘫痪·ALS·脑卒中患者恢复沟通和运动)→增强(人机融合·军人·宇航员控制设备)→未来终极交互(脑→机器直接连接)。伦理问题：脑隐私(读取思想？)·脑安全(黑客攻击？)·公平(富人才能增强？)。' },
        { id: 'newtech_spatial', title: '空间计算与Apple Vision Pro', desc: '空间计算Spatial Computing=数字内容与物理世界的三维融合→用户通过最自然的交互方式——眼动·手势·语音在三维空间中与数字内容交互。Apple Vision Pro 2024发布→定义行业标杆：①Micro-OLED×2→双眼2300万像素(每眼>4K)→超高分辨率。②M2+R1双芯片→R1专用处理12路摄像头+5路传感器→12ms光子到光子延迟(从物理世界到显示屏·快于人类感知)。③Optic ID虹膜识别→安全身份验证。④EyeSight外屏→显示用户眼睛→「不隔离·保持社交连接"。⑤visionOS操作系统→专为空间计算设计→SwiftUI+RealityKit→3D UI·手势·眼动。空间计算≠VR：VR是封闭虚拟世界→空间计算是叠加虚拟到物理世界(混合现实MR)→苹果不用AR/VR/MR→用"空间计算」→强调的是不仅仅看·更是「在空间中交互"。人机交互三纪元：①GUI(1984 Macintosh→鼠标·键盘·窗口)→②触控Multitouch(2007 iPhone→手指直接操作·多点触控)→③空间Spatial(2024 Vision Pro→眼动·手势·语音·三维空间)→每次范式转换都淘汰一批应用·创造新生态。开发工具：visionOS SwiftUI·ARKit(iOS)·RealityKit·Unity(支持Vision Pro)→空间UI设计不同于2D→「从像素到空间"的设计思维转变。' },
        { id: 'newtech_metaverse', title: '元宇宙的概念与技术栈', desc: '元宇宙Metaverse=持久化·实时·3D·可互操作的虚拟世界网络→由无数虚拟空间互联·用户通过数字身份登录·社交·创造·交易·办公。"元宇宙"≠Meta公司→这个术语来自1992年科幻小说《雪崩》Snow Crash→2021 Meta(Facebook)改名引爆全球概念→2023-2024冷静期(泡沫褪去·技术沉淀)。元宇宙七层技术栈(Jon Radoff模型)：①基础设施层——5G/6G·WiFi 7·云计算·边缘计算→提供带宽和算力。②人机交互层——VR/AR/MR·脑机接口·触觉手套·全身追踪→让用户"进入"虚拟世界。③去中心化层——区块链·NFT·DAO→数字资产所有权·虚拟经济·治理。④空间计算层——3D引擎(Unity·Unreal·Omniverse)·空间映射·手势识别→虚拟世界的"物理规则"。⑤创作者经济层——设计工具·资产市场·UGC平台→用户创造内容驱动。⑥发现层——社交·内容分发·广告→「怎么让别人找到这个虚拟空间"。⑦体验层——游戏·社交·购物·演唱会·办公→用户实际做的事。各公司路线不同：Meta(Horizon Worlds·以社交和工作为入口→投资最大·路线争议最大)→Roblox(游戏+社交·UGC驱动·月活数亿→「元宇宙的雏形")→Decentraland(区块链虚拟地产·去中心化经济)→Fortnite(虚拟演唱会·品牌跨界·Travis Scott演唱会1230万观众)。元宇宙核心挑战：①技术不成熟(VR体验笨重·画质不足·续航短)→②标准化缺乏(各平台不互通)→③用户需求不确定(真需要在虚拟世界开会吗？)→④经济模型未验证(虚拟地产真的值钱吗？)。未来可能是渐进式：不是某天"元宇宙到来」→而是从游戏→社交→工作→生活的渐变。' }
    ],
    keyPatterns: { patterns: ['6G = 6th Generation——第六代移动通信', 'BCI = Brain-Computer Interface——脑机接口', 'EEG = Electroencephalography——脑电图(非侵入式脑信号)', 'Spatial Computing = 空间计算——数字与现实的3D融合', 'Metaverse = 元宇宙——持久化虚拟世界网络', 'UGC = User-Generated Content——用户生成内容(元宇宙核心驱动力)'], explanation: '未来通信与交互的术语体系=通信(6G·太赫兹)+交互(空间·脑机)+体验(元宇宙)。这些技术不是孤立发展的——6G为元宇宙提供带宽·脑机接口为空间计算提供终极交互·元宇宙为所有技术提供应用场景。它们的交汇点="虚拟和现实的边界消失"。' },
    interviewQuestions: [
        { q: '6G和5G的关键区别是什么？6G的核心愿景是什么？', answer: '5G=增强移动宽带·高可靠低延迟·大规模连接→服务三大场景(eMBB·uRLLC·mMTC)→当前部署中。6G=万物智联·数字孪生·泛在智能→不只是更快·是通信+AI+感知融合。关键指标：1Tbps(5G的100倍)·0.1ms延迟·10⁷/km²连接·厘米级定位。技术创新：太赫兹(极高频段·超宽带)→AI原生网络(网络自优化)→空天地一体(卫星+高空+地面)→通感融合(通信+雷达感知)。5G=手机更快→6G=通信的根本范式变革·网络本身就是智能感知系统。核心愿景：创造一个数字世界和物理世界完全同步·实时映射的世界。', examYears: [2024] },
        { q: '脑机接口的侵入式和非侵入式各自的优劣？Neuralink为什么选择侵入式？', answer: '非侵入式(EEG头戴)：优点=安全·无需手术·低成本→缺点=信号质量差(颅骨衰减·噪声大·空间分辨率低)→只能识别"想动左手还是右手"这类粗粒度信息。侵入式(植入皮层电极)：优点=极高信号分辨率→Neuralink >1000电极→可识别单个神经元活动→可解码"想按键盘上哪个键」→精细控制可能。缺点=需要开颅手术(风险·感染·排异)→长期稳定性问题(电极周围疤痕·信号衰减)→伦理争议。Neuralink选侵入式=因为马斯克的终极目标是「人机融合」→需要最高带宽的脑→机器通信→非侵入式信号质量不够→机器人手术和柔性电极降低手术风险。折中=半侵入式ECoG(硬膜外·不穿透皮层)→信号比EEG好·比侵入安全→Synchron的Stentrode(血管内电极·通过血管入脑·不开颅)→创新方向。', examYears: [2024] },
        { q: 'Apple Vision Pro定义的"空间计算"和传统VR有什么本质不同？', answer: 'VR=封闭虚拟世界→戴上头显后与物理世界隔离→只能看到虚拟内容→适合游戏·沉浸体验。空间计算=MR混合现实→虚拟内容叠加在物理世界上→你仍然能看到真实环境(透过摄像头)→同时与物理和虚拟交互→适合在日常中融入数字信息。Vision Pro关键差异：①眼动+手势+语音交互(不需要手柄)→②Eyesight外屏(别人能看到你的眼睛·不隔离)→③高分辨率透视(2300万像素·接近人眼)→④M2+R1双芯片·12ms光子到光子延迟(无眩晕)→⑤visionOS(空间操作系统·不只是VR应用启动器)。苹果定义的核心洞察：VR是「进入另一个世界」→空间计算是「增强你所在的世界」→后者更符合人类的日常需求→「打开电脑工作·需要时调出3D模型·不需要时它消失"。人机交互从GUI→触控→空间→每一步都让交互更自然·更接近人类的本能。', examYears: [2025] }
    ],
    relations: ['newtech_blockchain', 'newtech_ai', 'newtech_edge'],
    examHighlight: true, examYears: [2024, 2025],
    exampleQuestions: [
        { question: '对比元宇宙和Web3的关系：是同一个东西吗？有什么区别和交集？', solution: 'Web3=技术底层·协议层→核心=去中心化(区块链·Token·智能合约)→解决"谁拥有数据和资产·谁制定规则」→关键=产权·治理·去中介。元宇宙=体验层·应用层→核心=沉浸式(VR/AR·3D空间·实时交互)→解决"如何创造更丰富·更沉浸的数字体验」→关键=体验·社交·创造。关系=交集而非包含：有交集=Decentraland(区块链+虚拟空间·Web3+元宇宙概念都有)。纯Web3非元宇宙=DeFi协议(AAVE·Uniswap→金融应用·没有3D体验)。纯元宇宙非Web3=Fortnite(3D社交游戏·UGC→但由Epic中心化控制)。两者相辅相成：Web3提供元宇宙的经济系统(数字资产·治理工具)→元宇宙提供Web3的体验入口(DApp可视化·NFT展示·DAO会议)。未来理想状态：开放元宇宙=Web3架构(用户拥有数据+资产)+元宇宙体验(沉浸3D)→但当前阶段·技术和生态都在早期。', hint: 'Web3=底层产权·元宇宙=上层体验→一个是「谁拥有"·一个是「怎么体验"', examYear: '2025新技术专题期中' },
        { question: '分析脑机接口技术从医疗到消费的演进路线和面临的挑战。', solution: '演进路线(五阶段)：①医疗康复(当前)→瘫痪患者·ALS→恢复基本沟通(打字·轮椅·机械臂)→FDA已批人体试验。②医疗增强(5-10年)→抑郁症(闭环神经调控)·癫痫预警·帕金森→不只是恢复·是增强健康。③专业增强(10-15年)→军人·消防员·宇航员→注意力增强·快速决策·疲劳检测→军方投入巨大。④消费早期(15-20年)→游戏(意念控制角色)·睡眠监测·冥想辅助→非侵入式头带·价格可控。⑤大众普及(20年+)→人机无缝融合→脑到互联网直接连接→「所思即所得"。挑战：①信号质量(非侵入不够精细·侵入太危险)→②长期安全(植入物在脑内10年？排异·感染)→③神经解码(动物实验到人类·复杂度跨越式上升)→④伦理(谁拥有你的脑数据？脑隐私权？意念被黑？)→⑤公平(富人用最强的·穷人没有·人类分化)→⑥监管(FDA严格·各国法律待建立)。', hint: '五阶段=医疗康复→医疗增强→专业增强→消费早期→大众普及·最大挑战是伦理', examYear: '2025新技术专题期末' }
    ],
    selfTestQuestions: [
        { question: '6G预计什么时间商用？相比5G的核心提升是什么？', answer: '预计2030年左右。峰值速率1Tbps(100倍)·时延0.1ms(1/10)·连接密度10⁷/km²。关键创新=太赫兹+AI原生网络+空天地一体+通感融合=从通信网络到智能感知网络。', solutionLink: '6G≠5G+更快→是AI+通信+感知的融合·"万物智联的神经中枢"' },
        { question: '脑机接口侵入式vs非侵入式哪个好？', answer: '没有"哪个好」→只有"适合什么场景"。医疗·精细控制=侵入式(高分辨率·需手术)。消费·安全=非侵入式(EEG头戴·安全但粗糙)。血管内电极(Synchron)可能是折中方案(通过血管·不开颅)。', solutionLink: '侵入=高分辨率+手术风险。非侵入=安全+低分辨率→格林威治问题' },
        { question: '元宇宙目前面临的最大挑战是什么？', answer: '①技术不成熟(VR笨重·画质·续航·算力)→②标准化缺乏(各平台不通)→③用户需求不确定(虚拟世界开会有必要吗？)→④经济模型未验证(虚拟地产泡沫破裂)。需要一个"iPhone时刻"。', solutionLink: '元宇宙≠泡沫→是10年+的长期演进·从游戏→社交→工作→生活渐进' }
    ],
    knowledgeChain: [
        { step: 1, name: '6G通信', desc: '太赫兹·AI原生·空天地一体·通感融合→下一代通信基础设施' },
        { step: 2, name: '脑机接口', desc: 'BCl脑信号→解码意图→控制设备→人机交互的终极形态' },
        { step: 3, name: '空间计算', desc: 'Vision Pro·visionOS→数字与现实3D融合→交互范式革命' },
        { step: 4, name: '元宇宙与未来', desc: '从游戏→社交→工作→生活的渐进·成为下一代数字世界的架构师' }
    ]
},

};

var knowledgeDataProEng = {

// ===== 第一章：计算机基础术语 =====
proeng_terminology: { title: '计算机基础术语', icon: '💻', course: '专业英语', courseId: 'proeng',
    desc: '计算机基础术语是专业英语的入门基石，涵盖了硬件、软件、网络、编程、数据五大领域的核心英文词汇与表达。掌握这些术语，你就拿到了阅读英文技术文档的第一把钥匙——再也不用在Stack Overflow上逐词翻译。',
    summaryCard: 'Hardware硬件：CPU/Central Processing Unit(中央处理器)、RAM/Random Access Memory(随机存储器)、SSD/Solid State Drive(固态硬盘)。Software软件：OS/Operating System(操作系统)、API/Application Programming Interface(应用程序接口)、SDK/Software Development Kit(软件开发工具包)。Network网络：IP/Internet Protocol、DNS/Domain Name System、HTTP/HTTPS。Programming编程：Variable变量、Function函数、Algorithm算法、Debug调试。Data数据：Database数据库、Query查询、Index索引、Cache缓存、Cloud云计算。',
    whyLearn: '一句话本质：计算机术语就是程序员的"专业词汇表"——90%的技术资料是英文写的，不认识术语就像看不懂代码关键字。\n场景例子：阅读GitHub README时遇到"deploy the application to a cloud instance"——deploy=部署、cloud instance=云实例。Stack Overflow上的高赞回答全是英文——build=构建/编译、invoke=调用、override=重写。英文技术面试中面试官问"Explain the difference between process and thread"——process=进程、thread=线程。',
    keyPoints: [
        { id: 'proeng_hardware_terms', title: '硬件术语（CPU/Memory/Storage/Peripheral）', desc: 'CPU/Central Processing Unit中央处理器——执行指令的芯片大脑。GPU/Graphics Processing Unit图形处理器。RAM/Random Access Memory随机存储器——断电丢失(volatile)。ROM/Read-Only Memory只读存储器。SSD/Solid State Drive固态硬盘——快但贵。HDD/Hard Disk Drive机械硬盘。Motherboard主板——连接所有组件。BIOS/Basic Input Output System基本输入输出系统。Peripheral外设——keyboard键盘/mouse鼠标/monitor显示器/printer打印机。Bus总线——数据传输通道。' },
        { id: 'proeng_software_terms', title: '软件术语（OS/Driver/API/SDK/Open Source）', desc: 'OS/Operating System操作系统——管理硬件和软件资源(Windows/Linux/macOS)。Kernel内核——OS的核心。Driver驱动——让OS与硬件通信的软件。API/Application Programming Interface应用程序接口——不同软件之间交互的合约(如REST API)。SDK/Software Development Kit软件开发工具包——包含API+工具+文档的开发套件。Open Source开源——源代码公开可自由修改(GitHub/Linux)。License许可证——开源协议(MIT/GPL/Apache)。Version Control版本控制——Git管理代码变更历史。Dependency依赖——项目引用的第三方库。' },
        { id: 'proeng_network_terms', title: '网络术语（IP/DNS/HTTP/Firewall/Router）', desc: 'IP/Internet Protocol互联网协议——每台设备的网络地址(IPv4:192.168.1.1, IPv6)。DNS/Domain Name System域名系统——把域名翻译成IP(google.com→142.250...)。TCP/Transmission Control Protocol传输控制协议——可靠传输(三次握手)。UDP/User Datagram Protocol用户数据报协议——快速但不保证送达。HTTP/HTTPS——网页传输协议(HTTPS加密)。Firewall防火墙——过滤网络流量的安全屏障。Router路由器——在不同网络间转发数据。Bandwidth带宽——数据传输速率。Latency延迟——数据从发出到接收的时间。Packet数据包——网络传输的基本单位。' },
        { id: 'proeng_coding_terms', title: '编程术语（Variable/Function/Class/Algorithm/Debug）', desc: 'Variable变量——存储数据的容器。Constant常量——值不变的量。Function/Method函数/方法——一段可复用的代码。Parameter/Argument参数/实参——传给函数的值。Return Value返回值。Class类——对象的蓝图。Object/Instance对象/实例。Inheritance继承——子类获得父类的属性和方法。Polymorphism多态——同一接口不同实现。Algorithm算法——解决问题的步骤序列。Time Complexity时间复杂度——算法运行时间的增长率(Big O)。Space Complexity空间复杂度。Debug调试——找出并修复代码中的错误(bug)。Exception异常——程序运行时的错误。Refactor重构——改善代码结构不改变功能。' },
        { id: 'proeng_data_terms', title: '数据术语（Database/Query/Index/Cache/Cloud）', desc: 'Database数据库——结构化存储数据的系统。RDBMS关系型数据库管理系统(MySQL/PostgreSQL)。NoSQL非关系型数据库(MongoDB/Redis)。Query查询——从数据库检索数据的请求。SQL/Structured Query Language结构化查询语言。Primary Key主键——唯一标识一行。Foreign Key外键——关联另一张表。Index索引——加速查询的数据结构。Cache缓存——临时存储高频访问数据以提高速度(Redis/Memcached)。Cloud Computing云计算——通过互联网提供计算资源(AWS/Azure/GCP)。Big Data大数据——传统工具无法处理的海量数据。Data Warehouse数据仓库。' }
    ],
    keyPatterns: { patterns: ['CPU stands for Central Processing Unit.', 'RAM is short for Random Access Memory.', 'The acronym API refers to Application Programming Interface.', 'SSD is an abbreviation for Solid State Drive.'], explanation: '计算机术语中大量使用缩写(Acronym/Abbreviation)。常见表达：X stands for Y / X is short for Y / X refers to Y / X is an abbreviation for Y。理解全称(Full Form)有助于记忆术语的真正含义。' },
    interviewQuestions: [
        { q: 'Explain the difference between RAM and ROM in simple English.', answer: 'RAM (Random Access Memory) is volatile memory that loses data when power is off. It is used for temporary storage while the computer is running. ROM (Read-Only Memory) is non-volatile memory that retains data even without power. It stores firmware and boot instructions. Think of RAM as your desk — you work on it temporarily; ROM is like a reference book that stays the same.', examYears: [2022, 2024] },
        { q: 'What is an API and why is it important in software development? Give an example.', answer: 'An API (Application Programming Interface) is a set of rules that allows different software applications to communicate with each other. It defines how requests and responses should be formatted. For example, when you use a weather app, it calls a weather service API with your location, and the API returns temperature and forecast data in JSON format. APIs are crucial because they enable modular development, code reuse, and integration between different systems.', examYears: [2021, 2023] },
        { q: 'Define the following terms in English: firewall, bandwidth, and latency.', answer: 'A firewall is a network security system that monitors and controls incoming and outgoing traffic based on predetermined security rules — think of it as a security guard checking everyone who enters or leaves. Bandwidth refers to the maximum data transfer rate of a network connection, measured in bits per second (bps) — like the width of a highway. Latency is the time it takes for data to travel from source to destination, measured in milliseconds — like the delay between pressing a key and seeing the character appear.', examYears: [2020, 2022, 2024] }
    ],
    relations: ['proeng_reading', 'proeng_writing'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: 'Translate into Chinese: "The CPU fetches instructions from RAM, decodes them, and then executes them using the arithmetic logic unit."', solution: 'CPU从RAM中取出指令，对指令进行译码，然后利用算术逻辑单元执行指令。fetch=取指、decode=译码、execute=执行——这就是经典的取指-译码-执行三阶段模型。ALU/Arithmetic Logic Unit=算术逻辑单元。', hint: 'CPU执行指令的三个阶段：fetch→decode→execute', examYear: '2022专业英语期中' },
        { question: 'Write a short English paragraph describing what open-source software is (50-80 words).', solution: 'Open-source software is software whose source code is publicly available for anyone to view, modify, and distribute. Unlike proprietary software, open-source projects encourage community collaboration. Popular examples include Linux OS, Python programming language, and the Git version control system. The open-source movement is typically licensed under MIT, GPL, or Apache licenses, which define how the code can be used and shared.', hint: '关键要素：源代码公开、社区协作、许可证类型', examYear: '2023专业英语期末' },
        { question: 'Explain the HTTP request-response cycle using the following terms: client, server, request, response, status code.', answer: 'The client (usually a web browser) sends an HTTP request to the server, specifying the desired resource (e.g., GET /index.html). The server processes the request and returns an HTTP response that includes a status code (e.g., 200 OK for success, 404 Not Found for missing resources) and the requested content. This request-response cycle forms the foundation of web communication. Each cycle is stateless — the server doesn\'t remember previous requests unless cookies or sessions are used.', hint: 'HTTP是无状态协议(stateless)，每次请求独立', examYear: '2024专业英语期中' }
    ],
    selfTestQuestions: [
        { question: 'What does CPU stand for and what is its function?', answer: 'Central Processing Unit — it is the brain of the computer that executes instructions.', solutionLink: 'CPU=Central Processing Unit，计算机的"大脑"' },
        { question: 'What is the difference between RAM and SSD storage?', answer: 'RAM is volatile temporary memory; SSD is non-volatile permanent storage.', solutionLink: 'RAM断电丢失(volatile)，SSD持久存储' },
        { question: 'What is the full form of API?', answer: 'Application Programming Interface.', solutionLink: 'API=Application Programming Interface' },
        { question: 'What does HTTPS add on top of HTTP?', answer: 'Encryption via SSL/TLS — the S stands for Secure.', solutionLink: 'HTTPS=HTTP+SSL/TLS加密，S=Secure' }
    ],
    sceneCards: [
        { sceneName: "阅读英文CPU性能评测文章", sceneDialog: "The Intel Core i9-13900K features 24 cores (8 Performance-cores and 16 Efficient-cores) with a maximum turbo frequency of 5.8 GHz. It supports DDR5 memory and PCIe 5.0, delivering significant single-thread and multi-thread performance gains over the previous generation.", keyStructures: [
            { structure: "...features...cores with...", explanation: "描述硬件规格的经典句型，翻译为'具备...核心，配备...'" },
            { structure: "...delivers significant gains over...", explanation: "性能比较句型，表示'相比...有显著提升'" }
        ], sceneNotes: "阅读硬件评测文章时，重点关注名词术语（cores/频率/内存类型）和比较句式（over/compared to/versus）。" }
    ],
    knowledgeChain: [
        { step: 1, name: '计算机基础术语', desc: '硬件术语→软件术语→网络术语→编程术语→数据术语→五大领域核心词汇全覆盖' },
        { step: 2, name: '英文技术文档阅读', desc: '术语基础→读懂API文档/README/Datasheet→Stack Overflow→GitHub Issues→开发者必备' },
        { step: 3, name: '国际化技术交流', desc: '英文文档→英文邮件→Slack/Discord→跨国团队协作→全球开发者社区的入场券' },
        { step: 4, name: 'FAANG/硅谷工程师', desc: '术语+读写+交流→英文技术面试→硅谷求职→全球化职业发展' }
    ]
},

// ===== 第二章：科技文献阅读 =====
proeng_reading: { title: '科技文献阅读', icon: '📖', course: '专业英语', courseId: 'proeng',
    desc: '科技文献阅读是专业英语的核心能力之一。掌握论文结构、长难句分析和学术表达句型，你就能高效地从海量英文学术文献中提取有价值的信息——这是研究生和高级工程师的必修课。',
    summaryCard: '论文IMRaD结构：Introduction引言(Why)·Methods方法(How)·Results结果(What)·Discussion讨论(So What)。Abstract摘要=论文浓缩版(200-300词)。长难句拆解三步法：找主干(主谓宾)→拆从句(that/which/who)→理关系(因果/转折/递进)。高频句型：This paper proposes... / We conducted experiments on... / The results demonstrate that... / To the best of our knowledge...。文献检索：IEEE Xplore(电子/计算机)、ACM DL(计算机科学)、Google Scholar(跨学科)、arXiv(预印本)。',
    whyLearn: '一句话本质：科技文献阅读=信息提取能力——从论文海洋中快速捞到你需要的知识。\n场景例子：毕设需要参考最新算法→在arXiv搜"transformer attention mechanism」→读Abstract判断是否相关→读Methods复现→读Discussion找未来方向。工作中需要评估新技术→查顶会论文(SOSP/OSDI)→对比Benchmark结果→写技术调研报告。考研复试/保研面试→导师问"读过哪些顶会论文？」→英文文献阅读积累的体现。',
    keyPoints: [
        { id: 'proeng_paper_structure', title: '论文结构（Abstract/Introduction/Methods/Results/Conclusion）', desc: 'Abstract摘要——论文的浓缩版(200-300词)：①Background背景 ②Problem问题 ③Method方法 ④Results结果 ⑤Conclusion结论。Introduction引言——问题背景→前人工作不足→本文贡献(Contributions)。Related Work相关工作——与已有研究的对比和定位。Method/Methodology方法——算法描述、实验设置、数据集、评估指标。Results结果——表格、图表、统计分析。Discussion讨论——结果解释、局限性、未来工作。Conclusion结论——总结贡献和意义。References参考文献——引用格式(APA/IEEE/ACM)。' },
        { id: 'proeng_long_sentences', title: '长难句分析与翻译', desc: '长难句=英语学术阅读的最大障碍。三步拆解法：Step1找主干——谁是主语(Subject)?谁是谓语(Verb)?谁是宾语(Object)?。Step2拆从句——定语从句(that/which/who修饰前面的名词)、状语从句(when/if/because/although表时间/条件/因果/让步)、同位语从句(that/which解释抽象名词)。Step3理关系——因果关系(therefore/thus/hence/consequently)、转折关系(however/nevertheless/whereas)、递进关系(moreover/furthermore/in addition)。分词结构：过去分词(-ed)作定语修饰前面的名词→「被……"。现在分词(-ing)作状语表伴随→「正在/同时……"。倒装句：Not only...but also... / Only in this way... / So...that...。典型真题："The proposed method, which leverages attention mechanisms to capture long-range dependencies, outperforms existing approaches by a significant margin.」→主干=The proposed method outperforms approaches。which从句修饰method。by a significant margin=大幅领先。' },
        { id: 'proeng_common_expressions', title: '常见句型与表达（This paper proposes... / The results show that...）', desc: '引言句型：①This paper proposes/presents/introduces a novel approach to... ②We address the problem of... ③To the best of our knowledge, this is the first work that... ④Motivated by... / Inspired by...。方法句型：①We adopt the framework of... ②Our model consists of three components:... ③The pipeline of our method is illustrated in Figure 1.。结果句型：①Experimental results demonstrate that... ②Our method achieves state-of-the-art performance on... ③As shown in Table 2, ... outperforms ... by X%.。讨论句型：①One limitation of our work is... ②An interesting direction for future work would be... ③These findings suggest that...。引用句型：①Previous work has shown that... [1] ②Unlike [2], our approach... ③Building upon [3], we extend...。' },
        { id: 'proeng_lit_search', title: '文献检索技巧（IEEE Xplore、ACM Digital Library、Google Scholar）', desc: '核心数据库：IEEE Xplore——电子/电气/计算机工程领域最权威(IEEE会议/期刊)。ACM Digital Library——计算机科学顶会/期刊(ACM SIG系列)。Google Scholar——跨学科免费检索，支持引文追踪。arXiv——预印本(最新研究，未经同行评审)。DBLP——计算机科学文献索引。检索策略：①关键词选择——用专业术语(email→electronic mail)、同义词扩展(deep learning→neural networks→representation learning)。②布尔运算——AND缩小范围(deep learning AND image segmentation)、OR扩大范围(GPU OR graphics processing unit)、NOT排除(GAN NOT generative)。③引文追溯——查一篇经典论文→看谁引用了它→跟进最新进展。④筛选标准——按引用量/发表年份/会议级别排序→先读标题和Abstract→决定是否精读。文献管理工具：Zotero(免费开源)、Mendeley、EndNote。' }
    ],
    keyPatterns: { patterns: ['This paper proposes a novel framework for...', 'The experimental results demonstrate that our method outperforms...', 'We conducted extensive experiments on benchmark datasets including...', 'To the best of our knowledge, this is the first attempt to...', 'Our contributions are three-fold: First,... Second,... Third,...'], explanation: '学术论文有大量"高频句型模板"，积累50-100个常用句型模板可以极大提升阅读和写作速度。注意每种句型的使用场景——引言/方法/结果/讨论各有不同的表达范式。' },
    interviewQuestions: [
        { q: 'What is the IMRaD structure and why is it important in academic writing?', answer: 'IMRaD stands for Introduction, Methods, Results, and Discussion — the standard structure for scientific papers. Introduction answers "Why was the study done?" and sets the context. Methods answers "How was it done?" for reproducibility. Results answers "What was found?" with data and analysis. Discussion answers "What do the findings mean?" and connects back to the broader context. This structure makes papers easier to read, review, and replicate — it is the universal language of scientific communication.', examYears: [2021, 2023, 2024] },
        { q: 'How do you quickly determine if a paper is worth reading in detail?', answer: 'Use the "three-pass" approach: First pass (5-10 min): read title, abstract, introduction, and conclusion → decide if the paper is relevant to your work. Second pass (1 hour): read the full paper but skip detailed proofs → understand the main ideas and results. Third pass (several hours): deeply understand every detail, virtually re-implement the method. Key filtering signal during first pass: check the venue (top conference/journal?), citation count, and whether the contribution is clearly stated.', examYears: [2022, 2024] }
    ],
    relations: ['proeng_terminology', 'proeng_writing', 'proeng_academic'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: 'Translate the following abstract into Chinese: "We propose a lightweight convolutional neural network for real-time object detection on edge devices. Our model achieves 95.2% mAP on the COCO dataset while requiring only 1.2M parameters, making it suitable for deployment on mobile phones and IoT devices."', solution: '我们提出了一种轻量级卷积神经网络，用于在边缘设备上进行实时目标检测。我们的模型在COCO数据集上达到95.2%的mAP（平均精度均值），仅需120万参数，适合部署在手机和物联网设备上。关键词：lightweight=轻量级、edge devices=边缘设备、real-time=实时、deployment=部署。', hint: '生词提示：lightweight CNN=轻量级卷积神经网络，edge devices=边缘设备，mAP=mean Average Precision平均精度均值', examYear: '2022专业英语期末' },
        { question: 'Read the following sentence and identify its main clause: "The attention mechanism, which was originally proposed for machine translation tasks, has since been widely adopted in various domains including computer vision, speech recognition, and natural language processing, demonstrating its versatility as a general-purpose architectural component."', solution: '主句=The attention mechanism has since been widely adopted in various domains. 从句1=which was originally proposed for machine translation tasks（定语从句修饰attention mechanism）。短语2=including computer vision, speech recognition, and natural language processing（介词短语补充说明domains）。分词短语3=demonstrating its versatility as a general-purpose architectural component（现在分词短语表结果）。翻译：注意力机制最初为机器翻译任务提出，此后被广泛采用于计算机视觉、语音识别和自然语言处理等多个领域，展示了其作为通用架构组件的多面性。', hint: '找主干：主语(attention mechanism)→谓语(has been adopted)→状语(in various domains)', examYear: '2023专业英语期中' },
        { question: 'Search for 3 papers about "Graph Neural Networks" on Google Scholar. List their titles, authors, and publication years. Then write a one-paragraph summary comparing their approaches.', answer: 'Sample answer: 1. "Semi-Supervised Classification with Graph Convolutional Networks" by Kipf & Welling (2017, ICLR) — introduces GCN, the foundational graph convolution layer. 2. "Graph Attention Networks" by Veličković et al. (2018, ICLR) — extends GCNs with attention mechanisms for adaptive neighbor weighting. 3. "Inductive Representation Learning on Large Graphs" by Hamilton et al. (2017, NeurIPS) — proposes GraphSAGE for inductive node embedding via sampling and aggregation. Comparison: While GCN uses spectral convolution with fixed neighborhood weights, GAT introduces learnable attention coefficients, and GraphSAGE focuses on scalability through neighbor sampling — each addressing different limitations of earlier methods.', hint: '使用Google Scholar搜索"Graph Neural Networks"，按引用量排序找经典论文', examYear: '2024专业英语期末' }
    ],
    selfTestQuestions: [
        { question: 'What does IMRaD stand for?', answer: 'Introduction, Methods, Results, and Discussion', solutionLink: '科学论文的标准四段式结构' },
        { question: 'What is the purpose of an Abstract in a research paper?', answer: 'To provide a concise summary of the paper\'s background, problem, method, results, and conclusion (usually 200-300 words).', solutionLink: 'Abstract=论文浓缩版，帮助读者快速判断是否值得阅读全文' },
        { question: 'Which database should you use to find computer science conference papers?', answer: 'ACM Digital Library, IEEE Xplore, arXiv, and Google Scholar.', solutionLink: 'ACM DL和IEEE Xplore是最权威的CS学术数据库' },
        { question: 'What is the most common sentence structure for stating a paper\'s contribution?', answer: '"This paper proposes/presents/introduces..." or "Our contributions are three-fold:..."', solutionLink: '介绍论文贡献的经典句型模板' }
    ],
    sceneCards: [
        { sceneName: "在ACM Digital Library检索Transformer论文", sceneDialog: "Search query: 'Transformer attention mechanism'\nFilter: Published since 2020, Conference: NeurIPS/ICML/ICLR\nResult: 1,247 papers found. Sort by: Relevance + Citation Count.\nTop hit: 'Attention Is All You Need' (Vaswani et al., 2017, NeurIPS) — Cited 120,000+ times.\nSearch tip: Use 'site:arxiv.org' on Google Scholar to find preprints. Use quotation marks for exact phrases.", keyStructures: [
            { structure: "Filter: Published since... Conference:...", explanation: "检索筛选条件表达，表示'筛选条件：发表年份>...、会议=...'" },
            { structure: "Sort by: Relevance + Citation Count", explanation: "排序方式表达，表示'按相关度和引用量排序'" }
        ], sceneNotes: "学术数据库检索时，关键词的选择直接影响检索质量——先用最核心的术语，再逐步扩展同义词。" }
    ],
    knowledgeChain: [
        { step: 1, name: '科技文献阅读', desc: '论文结构→长难句→高频句型→文献检索→高效提取学术信息' },
        { step: 2, name: '学术研究与论文写作', desc: '读懂论文→复现算法→改进创新→撰写论文→投稿顶会→科研全流程' },
        { step: 3, name: '工业界技术调研', desc: '论文阅读→技术调研报告→工程落地→提升团队技术视野→技术决策的依据' },
        { step: 4, name: '研究型工程师/算法研究员', desc: '文献能力=研究能力的引擎→从读论文到写论文→学术与工业双轨发展' }
    ]
},

// ===== 第三章：技术文档写作 =====
proeng_writing: { title: '技术文档写作', icon: '✍️', course: '专业英语', courseId: 'proeng',
    desc: '技术文档写作是专业英语最能直接应用的能力。从API文档到README，从技术博客到英文邮件——好的技术写作能让你的代码被更多人理解和使用，也是开源社区贡献的必备技能。',
    summaryCard: 'API文档五要素：HTTP Method(GET/POST/PUT/DELETE)·Endpoint URL(/api/v1/users)·Request Parameters·Response Format(JSON)·Error Codes(200/400/404/500)。README七段式：Title·Description·Installation·Usage·API·Contributing·License。技术博客：Hook开头(吸引注意)→Problem(问题背景)→Solution(解决思路)→Implementation(实现细节)→Results(效果展示)→Takeaway(核心收获)。英文邮件：Subject Line(清晰主题)→Salutation(称呼)→Body(正文三点式)→Call to Action(期望回复)→Closing(结束语)→Signature(签名栏)。',
    whyLearn: '一句话本质：技术写作=让代码"会说话"——别人不看源码也能理解、使用和贡献你的项目。\n场景例子：发布开源项目→写README→好的README=项目的第一印象(Star数的关键)。公司内部写API文档→前后端联调的契约→文档不清楚=联调效率减半。写技术博客分享经验→建立个人品牌→面试时HR看到你的技术影响力。跨国团队写英文邮件沟通需求→清晰的邮件=高效的远程协作。',
    keyPoints: [
        { id: 'proeng_api_docs', title: 'API文档撰写规范', desc: 'API文档五要素：①HTTP Method——GET获取、POST创建、PUT更新全量、PATCH更新部分、DELETE删除。②Endpoint URL——如/api/v1/users/{id}。③Request Parameters——Headers(Content-Type/Authorization)、Query Params(?page=1&limit=10)、Path Params(/users/123)、Body(JSON格式)。④Response Format——成功返回(200 OK+数据)、错误返回(400 Bad Request+错误描述)。⑤Error Codes——200 Success、201 Created、400 Bad Request、401 Unauthorized、404 Not Found、500 Internal Server Error。常用句型："This endpoint retrieves...", "Returns a JSON object containing...", "If the request is invalid, the API returns a 400 status code with an error message."。OpenAPI/Swagger规范——用YAML/JSON描述API→自动生成文档和客户端SDK。' },
        { id: 'proeng_readme', title: 'README文件编写', desc: 'README七段式模板：①Project Title+Badges——项目名+构建状态/许可证/版本标签。②Description——一句话描述+一段详细说明(What+Why)。③Installation——环境要求+安装步骤(Prerequisites→Clone→Install dependencies→Configuration)。④Usage——代码示例+截图(Quick Start→Basic Example→Advanced Usage)。⑤API Reference——如果提供API则列出端点和方法。⑥Contributing——贡献指南(How to submit issues/PRs, Coding style)。⑦License——许可证类型(MIT/Apache/GPL)。Markdown语法：标题用#/##/###，代码块用三个反引号+语言名，链接用[text](url)，图片用![alt](url)，表格用|列|列|。好README的标准：新用户5分钟内能跑起来→贡献者知道怎么提PR→使用者能快速查API。' },
        { id: 'proeng_tech_blog', title: '技术博客写作技巧', desc: '博客写作六步法：①Hook开头——设置悬念/提出痛点("Have you ever spent hours debugging a race condition?")。②Problem Statement——清晰描述问题背景和现有方案的局限。③Solution——提出解决思路，用图解释核心原理。④Implementation——代码片段+关键细节(不要贴整段代码，只贴核心部分)。⑤Results——对比前后效果(用数据/截图)。⑥Takeaway+Call to Action——总结收获+邀请讨论("What\'s your experience with...? Let me know in the comments!")。写作风格：Technical but accessible——专业但不晦涩。First-person narrative——用第一人称更有亲和力。类比解释——把复杂概念比作日常事物("A cache is like your desk drawer — quick to access but limited space")。发布平台：Medium(国际化)、Dev.to(开发者社区)、知乎/CSDN(中文)、公司技术博客。' },
        { id: 'proeng_biz_email', title: '英文邮件与职场沟通', desc: '职场邮件模板：①Subject Line——清晰简洁"[Project Name] Weekly Update — May 25"。②Salutation——"Hi [Name],"（熟人）/ "Dear [Name],"（正式）。③Opening——"I hope this email finds you well." / "I\'m writing to [purpose]."。④Body——三点式结构：先给出结论(Executive Summary)，再展开细节，最后明确期望。"Here\'s a quick update on...", "The key points are: 1)... 2)... 3)...", "Could you please... by [date]?"。⑤Call to Action——明确期望对方做什么("Please review the attached document and provide feedback by Friday.")。⑥Closing——"Thanks, [Name]" / "Best regards, [Name]"。⑦Signature——全名+职位+联系方式。常见场景：进度报告(Progress Report)、Bug报告(Bug Report)、功能请求(Feature Request)、会议纪要(Meeting Minutes)。Slack/Discord用语——"FYI"(供你参考)、"LGTM"(Looks Good To Me)、"TL;DR"(太长了不看版)、"SGTM"(Sounds Good To Me)。' }
    ],
    keyPatterns: { patterns: ['When documenting an API endpoint, you should include the HTTP method, endpoint URL, request parameters, response format, and error codes.', 'To get started, clone the repository and run npm install.', 'This post explores how we solved...', 'I\'m writing to follow up on... / Could you please review... by [date]?', 'Thanks for your time! Feel free to reach out if you have any questions.'], explanation: '技术文档写作的句型特点是：清晰>优美。多用祈使句(To do X, run Y...)、固定模板(When documenting...you should include...)、以及礼貌的请求表达(Could you please...)。避免被动语态过多——主动语态更清晰直接。' },
    interviewQuestions: [
        { q: 'What makes a good API document? What essential elements should it include?', answer: 'A good API document should be comprehensive yet easy to navigate — developers should be able to integrate without reading source code. Essential elements: (1) Authentication method — how to get an API key/token; (2) Endpoint list with HTTP methods; (3) Request/response examples in JSON format; (4) Error codes with explanations; (5) Rate limiting information; (6) SDK examples in popular languages. The gold standard is Stripe\'s API documentation — it includes copy-paste code snippets, live testing with API keys, and clear error handling guidance.', examYears: [2022, 2024] },
        { q: 'What are the key differences between writing a technical blog post and writing an academic paper?', answer: 'Audience: blog → developers or general public; paper → researchers and reviewers. Tone: blog → conversational, first-person, engaging; paper → formal, objective, third-person. Structure: blog → hook-driven narrative with code snippets; paper → IMRaD with formal citations. Purpose: blog → share knowledge, build personal brand; paper → advance scientific knowledge, get peer-reviewed. Length: blog → 1000-3000 words; paper → 8-14 pages. Blogs can include humor, personal anecdotes, and opinions — papers must be evidence-based and neutral.', examYears: [2021, 2023] }
    ],
    relations: ['proeng_terminology', 'proeng_reading', 'proeng_academic'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: 'Write an API endpoint documentation for "GET /api/v1/users" that returns a paginated list of users.', solution: '## GET /api/v1/users\n\nRetrieves a paginated list of users.\n\n### Request\n\n| Parameter | Type   | Required | Description                   |\n|-----------|--------|----------|-------------------------------|\n| page      | number | No       | Page number (default: 1)      |\n| limit     | number | No       | Items per page (default: 20)  |\n| role      | string | No       | Filter by role (admin/user)   |\n\n### Response\n\n```json\n{\n  "data": [\n    { "id": 1, "name": "Alice", "email": "alice@example.com" }\n  ],\n  "pagination": {\n    "page": 1,\n    "limit": 20,\n    "total": 150\n  }\n}\n```\n\n### Error Codes\n\n| Code | Description           |\n|------|-----------------------|\n| 400  | Invalid parameters    |\n| 401  | Authentication required |\n| 500  | Internal server error |', hint: 'API文档的核心=表格化参数列表+JSON示例+错误码说明', examYear: '2023专业英语期末' },
        { question: 'Write a README description section for a project called "QuickCache" — a lightweight in-memory caching library for Node.js.', solution: '# QuickCache ⚡\n\n![npm version](https://img.shields.io/npm/v/quickcache)\n![license](https://img.shields.io/npm/l/quickcache)\n\nA lightweight, zero-dependency in-memory caching library for Node.js with TTL support and LRU eviction.\n\n## Why QuickCache?\n\n- 🔥 **Blazing fast**: Sub-millisecond reads with in-memory storage\n- 📦 **Zero dependencies**: No bloat, just pure JavaScript\n- ⏱️ **TTL support**: Auto-expire cache entries after a configurable time\n- 🧠 **LRU eviction**: Automatically removes least recently used items when memory is full\n- 🔌 **Simple API**: Set, get, and delete in one line of code', hint: 'README Description=项目名+一行描述+为什么好用的bullet points', examYear: '2024专业英语期中' },
        { question: 'Compose an English email to your team lead requesting a code review for your pull request.', solution: 'Subject: [Review Request] PR #42 — Add user authentication module\n\nHi Alex,\n\nI hope you are doing well. I have just submitted PR #42 that implements the user authentication module with JWT-based login and registration. The key changes include:\n\n1. Added login and register endpoints (/api/auth/login, /api/auth/register)\n2. Implemented JWT token generation and validation middleware\n3. Added unit tests covering success and error cases (85% coverage)\n\nCould you please review the PR when you have a moment? I\'d appreciate your feedback, especially on the middleware implementation. Let me know if you have any questions.\n\nHere\'s the PR link: https://github.com/company/project/pull/42\n\nThanks!\nZhang Wei', hint: '邮件关键要素：清晰主题+三点式正文+PR链接+明确的review请求', examYear: '2024专业英语期末' }
    ],
    selfTestQuestions: [
        { question: 'What are the five HTTP methods commonly used in REST APIs?', answer: 'GET (retrieve), POST (create), PUT (update full), PATCH (update partial), DELETE (remove).', solutionLink: 'RESTful API的五大HTTP方法及其用途' },
        { question: 'What does "LGTM" stand for in code review comments?', answer: '"Looks Good To Me" — indicating the reviewer approves the code.', solutionLink: '代码审查常用缩写：LGTM=Looks Good To Me' },
        { question: 'What information must a good README include at minimum?', answer: 'Project title, description, installation steps, usage example, and license.', solutionLink: 'README最小集合：标题+描述+安装+使用+许可证' },
        { question: 'What is a good subject line format for a work email?', answer: '"[Project/Topic] — Key Message" e.g., "[Login Module] Bug Fix Deployed to Staging"', solutionLink: '邮件标题格式：[话题] — 核心信息，让收件人一眼看到关键内容' }
    ],
    sceneCards: [
        { sceneName: "为开源项目写API文档", sceneDialog: "When documenting an API endpoint, you should include:\n1. HTTP Method: GET/POST/PUT/DELETE\n2. Endpoint URL: /api/v1/users\n3. Request Parameters: name (string), age (number)\n4. Response Format: { 'id': 1, 'name': 'John' }\n5. Error Codes: 400 Bad Request, 404 Not Found", keyStructures: [
            { structure: "You should include...", explanation: "技术文档常用句型，表示'应当包含'" },
            { structure: "When documenting...", explanation: "时间状语从句，表示'当编写文档时'" }
        ], sceneNotes: "好的API文档应该让开发者不看源码就能完成接口调用。" },
        { sceneName: "用英文写技术博客开场", sceneDialog: "Have you ever deployed a Node.js application to production only to find it crashing under load? You are not alone. In this post, I will walk you through three common performance pitfalls in Node.js and how we fixed them — reducing our API response time by 70% and cutting server costs in half.", keyStructures: [
            { structure: "Have you ever...only to find...?", explanation: "Hook开头，用反问引发读者共鸣" },
            { structure: "In this post, I will walk you through...", explanation: "博客引导句型，表示'本文将带你了解...'" }
        ], sceneNotes: "技术博客开头=Hook(痛点反问)+Promise(本文承诺)→3秒内决定读者是否继续阅读。" }
    ],
    knowledgeChain: [
        { step: 1, name: '技术文档写作', desc: 'API文档→README→技术博客→职场邮件→四类文档覆盖开发全场景' },
        { step: 2, name: '开源社区贡献', desc: '好的文档→有Star→有贡献者→有社区→开源项目从Demo到Product的关键' },
        { step: 3, name: '个人品牌建设', desc: '技术博客→技术影响力→公开演讲→行业人脉→职业跃迁的加速器' },
        { step: 4, name: '技术写作工程师/DevRel', desc: '技术写作专业化→Developer Advocate→技术传播者→连接技术与用户的桥梁' }
    ]
},

// ===== 第四章：学术与面试英语 =====
proeng_academic: { title: '学术与面试英语', icon: '🎤', course: '专业英语', courseId: 'proeng',
    desc: '学术与面试英语是专业英语的最高阶应用。从英文演讲到简历撰写，从技术面试到国际会议交流——流利的专业英语表达是通往全球科技舞台的门票。',
    summaryCard: '学术演讲：Opening Hook→Outline→Main Content→Key Takeaways→Q&A。PPT黄金法则：One Idea Per Slide·Visuals over Text(图表>文字)·Font≥24pt·High Contrast。英文简历模板：Contact→Summary(3行)→Skills(分类列)→Experience(STAR法则)→Projects→Education。STAR法则：Situation(背景)·Task(任务)·Action(行动)·Result(结果)←量化！技术面试高频问题：Tell me about yourself / Describe a challenging bug / Explain TCP vs UDP / System Design questions。国际会议：Networking闲聊→Poster Session→Coffee Break→Follow-up邮件。',
    whyLearn: '一句话本质：学术与面试英语=用专业英语推销自己——让别人在10分钟内记住你的能力和价值。\n场景例子：研究生组会做英文文献汇报→锻炼学术演讲能力→为国际会议做准备。投递FAANG/Silicon Valley职位→英文简历+英文面试→决定百万年薪的关键时刻。参加国际顶会→Poster Session用1分钟介绍自己的工作→遇到领域大牛聊合作→改变职业轨迹的机会。',
    keyPoints: [
        { id: 'proeng_presentation', title: '学术报告与演讲技巧', desc: '演讲结构：①Opening Hook——抛出一个有趣的问题/数据/故事("90% of machine learning models never make it to production")。②Outline——预告演讲结构("I\'ll cover three things today: A, B, and C")。③Main Content——每页一个核心观点，用图表辅助说明。④Transitions——页面间连接句("Now that we\'ve seen why, let\'s look at how...")。⑤Key Takeaways——3点核心收获("To summarize: 1)... 2)... 3)...")。⑥Q&A——处理问题的技巧：听清问题→重复确认→简洁回答("That\'s a great question. If I understand correctly, you\'re asking...")→遇到不会的诚实说"That\'s an interesting point — I\'d need to look into that further."。PPT设计：一张一观点、字体≥24pt、高对比度配色、动画克制、图表优先于文字。演讲节奏：15-20分钟演讲=2分钟引言+12-15分钟主体+2-3分钟总结。' },
        { id: 'proeng_resume', title: '英文简历撰写', desc: '简历结构(一页原则)：①Contact——姓名+邮箱+电话+GitHub+LinkedIn+个人网站。②Professional Summary——3行职业概述("Software engineer with 3 years of experience in full-stack development, specializing in React and Node.js. Passionate about building scalable web applications.")。③Skills——分类列出：Languages(Python/Java/TypeScript)·Frameworks(React/Django/Spring)·Tools(Docker/K8s/Git)。④Work Experience——公司+职位+时间+详细描述(STAR法则)。STAR=Situation(背景)·Task(任务)·Action(你做了什么)·Result(量化结果)。例："Led the migration of a monolithic application to microservices (Situation/Task), designing and implementing 12 microservices using Docker and Kubernetes (Action), reducing deployment time by 80% and improving system uptime to 99.9% (Result)."。⑤Projects——项目名+技术栈+链接+简短描述。⑥Education——学校+学位+专业+时间+GPA(可选)。关键词优化：ATS(Applicant Tracking System)筛选简历→从Job Description中提取关键词融入简历。Action Verbs：Led/Developed/Designed/Optimized/Implemented/Architected/Migrated/Automated。' },
        { id: 'proeng_interview', title: '技术面试常见问答', desc: '面试核心问题模板：①Tell me about yourself(1-2分钟)。"I\'m a [role] with [X] years of experience specializing in [tech stack]. Most recently at [Company], I [key achievement, quantified]. Before that, I [another achievement]. I\'m passionate about [interest] and I\'m excited about this role because [connection]."。②Describe a challenging technical problem you solved(STAR法则)。"At [Company], we were facing [problem — Situation]. My task was to [Task]. I approached this by [Action — what YOU did, use I not we]. As a result, [Result — numbers!]."。③Explain X vs Y(对比题，如TCP vs UDP)。"TCP is connection-oriented — it guarantees delivery through handshaking and retransmission. UDP is connectionless — it sends data without confirmation, making it faster but less reliable. TCP is like sending a registered letter (tracked, confirmed); UDP is like shouting across a room (fast, but might not be heard)."。④System Design(系统设计题)。Clarify requirements→Estimate scale(users/storage/bandwidth)→Design high-level architecture→Deep dive into components→Identify bottlenecks。⑤Do you have any questions for us?——一定要问！推荐问题："What does success look like in this role in the first 6 months?" / "What\'s the most challenging project the team is working on?" / "How does the team handle technical debt?"。高频行为面试题：Tell me about a time you had a conflict with a teammate / Describe a failure and what you learned / How do you prioritize tasks?。' },
        { id: 'proeng_conference', title: '国际会议交流', desc: '会议英语核心场景：①Networking闲聊——开场白："Hi, I\'m [Name] from [University/Company]. I really enjoyed your talk on [Topic] — I was particularly interested in [specific point]."。②Elevator Pitch(60秒介绍自己的研究)——"I work on [research area]. Specifically, I\'m trying to solve [problem] by [approach]. We\'ve found that [key finding]. I\'d love to chat more if you\'re interested."。③Poster Session——准备1分钟版和3分钟版的介绍。主动吸引路人："Would you like me to walk you through our poster?"。回答问题时：先确认理解→简洁回答→追问对方的研究方向。④Coffee Break/Lunch聊天——不聊工作的话题：Where are you from? / Is this your first time at this conference? / What sessions are you planning to attend? / How\'s your research going?。⑤后续Follow-up邮件——会后24小时内发送："Hi [Name], it was great meeting you at [Conference]. I enjoyed our discussion about [Topic]. As promised, here\'s the link to our paper: [link]. I\'d love to explore potential collaboration if you\'re interested. Best, [Name]"。' }
    ],
    keyPatterns: { patterns: ['I worked on... / My role was... / The tech stack included...', 'Tell me about yourself: I\'m a [role] with [X] years of experience in [specialty].', 'The key difference between X and Y is that... X is like... while Y is like...', 'It was great meeting you at [Conference]. I enjoyed our discussion about [Topic].', 'Could you elaborate on... / I\'d love to hear more about your work on...'], explanation: '学术与面试英语的核心是「清晰+自信"。自我介绍模板、技术概念解释模板、社交开场白模板是三大必备句型库。面试中STAR法则比复杂词汇更重要——用简单英语讲清楚你的项目最有说服力。' },
    interviewQuestions: [
        { q: 'How would you explain the difference between TCP and UDP to a non-technical person, using an analogy?', answer: 'TCP (Transmission Control Protocol) is like sending a package via certified mail — you get a tracking number, a delivery confirmation, and if the package gets lost, the post office will resend it. It is reliable but takes more time. UDP (User Datagram Protocol) is like shouting to someone across a room — it is very fast, but the person might not hear you, and you wouldn\'t know unless they respond. TCP is used for web browsing and file downloads where you need everything to arrive correctly. UDP is used for video calls and online gaming where speed matters more than perfect delivery.', examYears: [2021, 2023, 2024] },
        { q: 'What is the STAR method and why is it important for behavioral interviews?', answer: 'STAR stands for Situation, Task, Action, Result — a structured framework for answering behavioral interview questions. Situation: Set the context (where, when, what was happening). Task: Describe your responsibility or the challenge you faced. Action: Explain the specific steps YOU took (use "I" not "we"). Result: Share the outcome, quantified whenever possible (numbers, percentages, time saved). The method is important because it provides a clear, evidence-based story that interviewers can easily follow. Without STAR, answers often become vague ("we just worked together and fixed it"), losing the chance to demonstrate individual contribution and impact.', examYears: [2022, 2024] }
    ],
    relations: ['proeng_terminology', 'proeng_writing', 'proeng_reading'],
    examHighlight: true, examYears: [2020, 2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: 'Write a 60-second elevator pitch introducing your final year project on "A Mobile App for Food Waste Reduction Using Computer Vision".', solution: '"Hi! I\'m Li Wei, a senior CS student at XYZ University. For my final year project, I built a mobile app that helps households reduce food waste using computer vision. The user takes a photo of their fridge, and the app identifies what food they have and suggests recipes before items expire. We used a modified ResNet model for ingredient recognition, achieving 94% accuracy. In our pilot test with 50 users, the app helped reduce food waste by an average of 35%. I\'m super excited about applying AI to sustainability — would love to hear your thoughts!"', hint: 'Elevator Pitch公式：我是谁→做什么→怎么做的→核心成果(数字!)→为什么感兴趣', examYear: '2023专业英语期末' },
        { question: 'Answer the interview question: "Tell me about a time you had to learn a new technology quickly for a project."', solution: 'Situation: "During my internship at ABC Tech, our team needed to migrate a legacy PHP application to a microservices architecture, but I had never worked with Docker or Kubernetes before." Task: "I was responsible for containerizing two core services — the user authentication service and the payment service — within a two-week sprint." Action: "I dedicated the first 3 days to intensive self-study: I followed Docker\'s official tutorial, read the Kubernetes documentation, and built a small demo app to practice. Then I started with the simpler auth service, creating a Dockerfile and docker-compose setup, testing locally. After getting that running smoothly, I tackled the payment service which required handling persistent volumes for transaction logs." Result: "Both services were successfully containerized and deployed on time. The migration reduced our deployment process from 2 hours of manual steps to a single 5-minute CI/CD pipeline. My team lead was impressed and asked me to write a migration guide for the remaining services."', hint: 'STAR法则四步走：情境(intern)→任务(迁移)→行动(Docker自学)→结果(5分钟部署)', examYear: '2024专业英语期中' },
        { question: 'Compose a follow-up email to a professor you met at a conference poster session, expressing interest in their research and potential collaboration.', solution: 'Subject: Great meeting you at ICML 2024 — Follow-up on Graph Neural Networks\n\nDear Professor Smith,\n\nIt was a pleasure meeting you at ICML 2024 last week. I really enjoyed our discussion about your work on attention mechanisms for graph neural networks — your approach to handling heterogeneous graphs was particularly insightful.\n\nAs I mentioned, I am working on applying GNNs to drug discovery at XYZ University, and I believe your method could significantly improve our molecular property prediction pipeline. I have attached a one-page summary of my current project for your reference.\n\nWould you be open to a brief 20-minute video call in the coming weeks to explore potential collaboration? I would be happy to work around your schedule.\n\nThank you for your time and the inspiring conversation!\n\nBest regards,\nLi Wei\nPh.D. Candidate, Computer Science\nXYZ University\nEmail: liwei@xyz.edu\nWebsite: liwei.dev', hint: 'Follow-up邮件四要素：表示感谢→提到具体讨论内容→说明合作诉求→提出具体请求', examYear: '2024专业英语期末' }
    ],
    selfTestQuestions: [
        { question: 'What are the four elements of the STAR method?', answer: 'Situation, Task, Action, Result — describing what you did with quantified outcomes.', solutionLink: 'STAR=情境+任务+行动+结果，行为面试的标准回答框架' },
        { question: 'How do you structure a 60-second self-introduction for a job interview?', answer: 'Role + experience + specialty → Key achievement → Connection to this role → Why excited.', solutionLink: '自我介绍=角色+经验→核心成就→与岗位的关联→对机会的热情' },
        { question: 'What is a good question to ask the interviewer when they say "Do you have any questions?"', answer: '"What does success look like for someone in this role in the first 6 months?" or "What is the biggest technical challenge the team is currently facing?"', solutionLink: '问面试官的问题要体现你对岗位的深入思考' },
        { question: 'How do you start a conversation at a conference networking event?', answer: '"Hi, I\'m [Name] from [University/Company]. I really enjoyed your talk on [Topic] — I was particularly interested in [specific detail]."', solutionLink: '会议社交开场=自我介绍+夸赞对方演讲+提到具体感兴趣的细节' }
    ],
    sceneCards: [
        { sceneName: "模拟英文技术面试", sceneDialog: "Interviewer: Tell me about yourself.\nYou: I'm a software engineer with 3 years of experience in backend development, specializing in distributed systems. At my current company, I led the redesign of our message queue system, which improved throughput by 40% and reduced message loss to near zero. I'm passionate about building reliable infrastructure and I'm excited about this role because of your team's work on cloud-native solutions.\n\nInterviewer: Can you explain the difference between a process and a thread?\nYou: Certainly. A process is an independent program in execution with its own memory space — think of it as separate applications running on your computer. A thread is a lightweight unit of execution within a process that shares the same memory space — like multiple tabs in a browser. Threads are more efficient for communication but require careful synchronization to avoid race conditions.", keyStructures: [
            { structure: "I'm a [role] with [X] years of experience specializing in [field].", explanation: "面试自我介绍的标准开头模板" },
            { structure: "[X] is... [Y] is... Think of X as... while Y is like...", explanation: "用类比解释技术概念的经典句型" }
        ], sceneNotes: "技术面试英语的核心：简洁+结构化+用类比。准备3个STAR故事+5个技术概念对比+1个反问面试官的问题。" },
        { sceneName: "国际会议Poster Session交流", sceneDialog: "Visitor: Hi, could you tell me about your work?\nYou: Of course! I'm working on improving recommendation systems using graph neural networks. The key idea is that traditional methods only look at user-item interactions, but we model the entire social network as a graph, capturing how friends' preferences influence each other. Our method improved recommendation accuracy by 12% on the Yelp dataset. Would you like me to walk you through the technical details?\n\nVisitor: How does this compare to collaborative filtering?\nYou: Great question! Collaborative filtering only uses the user-item matrix. Our approach adds a social graph layer on top — it's complementary rather than replacing CF. In fact, we can combine both and get even better results, as shown in the bottom-right figure.", keyStructures: [
            { structure: "The key idea is that... We model [X] as [Y], capturing how...", explanation: "Poster介绍的核心逻辑——先讲核心思路再讲实现" },
            { structure: "It's complementary rather than replacing...", explanation: "对比研究工作的委婉表达，表示'是补充而非替代'" }
        ], sceneNotes: "Poster Session的黄金法则：准备1分钟和3分钟两个版本，随时根据对方兴趣调整深度。" }
    ],
    knowledgeChain: [
        { step: 1, name: '学术与面试英语', desc: '学术演讲→英文简历→技术面试→国际会议→四位一体的专业英语高阶能力' },
        { step: 2, name: '全球科技职场', desc: '英文面试→硅谷/FAANG→国际化职业→百万年薪=专业英语能力的直接变现' },
        { step: 3, name: '学术影响力', desc: '会议演讲→论文发表→学术网络→国际合作→从国内优秀到国际认可的桥梁' },
        { step: 4, name: '国际化工程师/研究者', desc: '英语+技术双轮驱动→全球竞争力→在地球任何角落都能工作的自由' }
    ]
}

};


// ========== 马克思主义基本原理 知识详情数据 ==========
var knowledgeDataMarx = {
// ===== 第一章：世界的物质性及其发展规律 =====
marx_materialism: { title: '世界的物质性及其发展规律', icon: '🌍', course: '马克思主义基本原理', courseId: 'marx',
    desc: '世界的物质性及其发展规律是马克思主义哲学的基石。从哲学基本问题出发，确立唯物主义世界观；以唯物辩证法为方法论，理解事物联系、发展和矛盾运动的规律——这不仅是理论，更是我们分析一切问题的思维武器。',
    summaryCard: '哲学基本问题=思维和存在的关系→谁决定谁？→唯物主义(物质第一性·意识是人脑对物质的反映)vs唯心主义(意识第一性)。物质观：世界统一于物质→一切从实际出发→实事求是→科学精神。唯物辩证法三大规律：①对立统一规律(矛盾普遍性与特殊性·主要矛盾与次要矛盾·矛盾双方对立统一→事物发展的根本动力)→②量变质变规律(量变是质变的必要准备→质变是量变的必然结果→度是关键节点)→③否定之否定规律(肯定→否定→否定之否定→螺旋式上升·波浪式前进→新事物不可战胜)。唯物辩证法方法论：全面(联系)·发展(变化)·矛盾分析(对立统一)→终身受用的思维框架。',
    whyLearn: '一句话本质：马克思主义哲学=科学的世界观和方法论——不是空洞的说教·而是认识世界和改造世界的锐利武器。\n场景例子：大学选专业——用矛盾分析法→分析自己的兴趣(内因)和就业形势(外因)这对矛盾→找到交集(统一)→做出选择。团队管理遇到分歧→不是回避矛盾→是承认矛盾→分析矛盾的主要方面→找到平衡→更高层次的统一。感到迷茫时→量变质变→承认现在是积累期→持续努力→抓住时机→促成飞跃→不是焦虑·是行动。',
    keyPoints: [
        { id: 'marx_philosophy_basic', title: '哲学的基本问题——思维与存在的关系', desc: '哲学的基本问题是思维和存在的关系问题，包括两个方面：①思维和存在谁是第一性(本体论)——唯物主义主张物质第一性、意识是物质发展到一定阶段的产物和反映；唯心主义主张意识第一性、物质是意识的派生物。②思维能否正确认识存在(认识论)——可知论主张世界可以被认识，不可知论否认或怀疑这种能力。哲学党性问题：两大阵营的对立，划分唯物主义和唯心主义的唯一标准就是对哲学基本问题第一方面的不同回答。在科学研究中，唯物主义=从客观出发、实事求是、用实验和数据说话，去除主观偏见和先入为主。历史唯物主义告诉我们，即使是哲学本身也受时代的物质条件制约——"不是意识决定生活，而是生活决定意识"。' },
        { id: 'marx_material_view', title: '物质观——世界统一于物质', desc: '列宁的物质定义——"物质是标志客观实在的哲学范畴，这种客观实在是人通过感觉感知的，它不依赖于我们的感觉而存在，为我们的感觉所复写、摄影、反映。"——关键点：①"客观实在」是物质的唯一特性，②物质可以被人的意识所反映(可知论)。世界的统一性在于它的物质性——自然界是物质的，人类社会本质上也是物质的(生产方式是决定性力量)，意识是物质的高度发展的产物。物质与运动不可分割——运动是物质的根本属性，物质以时间和空间为存在形式。启示：一切从实际出发→做决策不是拍脑袋·是看事实→调查研究→不唯书不唯上只唯实。工程实践中强调"用数据说话」→科学实验→产品测试→市场调研→客观规律不以人的意志为转移。' },
        { id: 'marx_dialectics', title: '唯物辩证法——联系与发展', desc: '唯物辩证法是关于联系和发展的科学。两大总特征：①普遍联系——世界上一切事物都处于普遍联系之中(直接联系与间接联系·本质联系与非本质联系·必然联系与偶然联系)；一个事物的变化会引起一系列连锁反应(蝴蝶效应·系统论思维)。②永恒发展——世界上没有一成不变的事物·一切都在运动变化发展之中·新事物不断产生旧事物不断灭亡。联系与发展的方法论意义：全面看问题(不孤立)·发展看问题(不静止)·整体思维(不片面)→系统思维·生态思维的核心哲学基础。' },
        { id: 'marx_contradiction', title: '对立统一规律——矛盾是事物发展的根本动力', desc: '对立统一规律（矛盾规律）是唯物辩证法的实质和核心。矛盾=事物内部或事物之间既对立又统一的关系——同一性(矛盾双方相互依存·相互贯通·在一定条件下相互转化)与斗争性(矛盾双方相互排斥·相互对立·相互分离)相结合。矛盾的普遍性=矛盾无处不在·无时不有；矛盾的特殊性=不同事物的矛盾各有特点·同一事物在不同发展阶段的矛盾各有特点。主要矛盾和次要矛盾——主要矛盾在事物发展中起决定作用，次要矛盾处于从属地位。矛盾的主要方面和次要方面——在每一矛盾中双方力量不平衡，事物的性质由取得支配地位的矛盾主要方面决定。方法论：两点论与重点论的统一→既全面看问题又抓住重点→管理学·政治学·日常决策的核心思维方式。' },
        { id: 'marx_quantity_quality', title: '量变质变规律与否定之否定规律', desc: '量变质变规律：量变是质变的必要准备→质变是量变的必然结果→在新质的基础上开始新的量变。度=事物保持自己质的数量界限(临界点)→掌握"度」是做好一切工作的关键——火候·分寸·适度原则。否定之否定规律：肯定→否定→否定之否定→事物发展=螺旋式上升·波浪式前进。辩证否定=扬弃→既克服又保留→批判继承→推陈出新。新事物战胜旧事物的必然性——新事物代表前进方向·旧事物丧失存在的必然性——"前途是光明的·道路是曲折的"。' }
    ],
    keyPatterns: [
        { pattern: '方法论：一切从实际出发·实事求是', desc: '任何决策·研究·行动之前先问"事实是什么"——调查研究·数据驱动·实验验证→拒绝主观臆断。企业管理=市场调研→数据分析→策略制定；个人规划=客观评估自身条件→了解外部环境→制定可行方案。' },
        { pattern: '思维框架：矛盾分析法', desc: '面对复杂问题→找出主要矛盾和矛盾的主要方面→集中力量解决关键问题→以重点突破带动全局→「牵牛要牵牛鼻子"。职场沟通中→先找出分歧的核心矛盾(真正分歧点)→而非表面争论→有效解决问题。' },
        { pattern: '发展视角：量变积累→质的飞跃', desc: '任何巨大成就=长期量变积累的结果→一万小时定律·复利效应·刻意练习——都是量变质变的现代版。不因进步缓慢而放弃(量变在进行)→也不因暂时没有改变而否定努力(度还没有突破)→坚持到临界点·等待质变到来。' }
    ],
    interviewQuestions: [
        { question: '哲学的基本问题是什么？唯物主义和唯心主义的根本区别在哪里？', answer: '哲学基本问题=思维和存在的关系问题。唯物主义主张物质第一性·意识第二性(物质决定意识)；唯心主义主张意识第一性·物质第二性(意识决定物质)。划分标准=对哲学基本问题第一方面的不同回答。' },
        { question: '对立统一规律为什么是唯物辩证法的核心？', answer: '①揭示了事物发展的根本动力(内部矛盾)；②提供了理解其他规律和范畴的钥匙；③矛盾分析法是最根本的方法。' }
    ],
    relations: ['marx_material_view', 'marx_dialectics', 'marx_contradiction', 'marx_quantity_quality'],
    examHighlight: '哲学基本问题的两个方面·列宁物质定义·矛盾普遍性与特殊性的关系·量变与质变的辩证关系·辩证否定的实质',
    exampleQuestions: [
        { question: '用矛盾普遍性与特殊性的关系原理，分析"中国特色社会主义"的哲学依据。', answer: '矛盾普遍性=社会主义的一般规律(公有制·按劳分配·人民当家作主)；矛盾特殊性=中国的具体国情(人口多·底子薄·处于初级阶段)。普遍性寓于特殊性之中→马克思主义基本原理必须同中国具体实际相结合→走自己的路→中国特色社会主义。', solutionLink: '普遍性→一般规律；特殊性→中国国情；统一→中国特色社会主义' },
        { question: '举例说明量变和质变的辩证关系，并说明把握"度"的重要性。', answer: '学习英语→每天背20个单词(量变)→一年后词汇量飞跃能读原著(质变)→在新水平上继续背更难的(新量变)。度=质变的临界点·坚持到临界点才能质变·不到临界点质变不发生。健身·学技能·攒钱都适用。', solutionLink: '量变积累→临界点(度)→质变→新量变→螺旋上升' }
    ],
    selfTestQuestions: [
        { question: '唯物主义和唯心主义的划分标准是什么？', answer: '对哲学基本问题第一方面——思维和存在谁是第一性的不同回答。唯物主义认为物质是第一性，唯心主义认为意识是第一性。', solutionLink: '第一性→谁决定谁→划分标准' },
        { question: '矛盾的同一性和斗争性是什么关系？', answer: '同一性=矛盾双方相互依存·相互贯通·相互转化；斗争性=矛盾双方相互排斥·相互对立。二者相互联结——同一性离不开斗争性·斗争性寓于同一性之中。', solutionLink: '同一性(依存+贯通)→斗争性(排斥)→统一体' }
    ],
    knowledgeChain: [
        { step: 1, name: '从常识到哲学思维', desc: '日常经验→哲学反思→世界观·方法论→「知其然"到"知其所以然」→思考的高度决定人生的高度' },
        { step: 2, name: '辩证思维的武器', desc: '矛盾分析法→两点论与重点论→不极端·不偏激·抓关键→复杂世界需要简单而深刻的思维模式' },
        { step: 3, name: '实事求是的行动力', desc: '唯物主义=实干主义→一切从实际出发→调查研究→用事实说话→管理者·工程师·科学家的共同品质' },
        { step: 4, name: '发展的耐心与信念', desc: '量变质变规律→长期主义的哲学论证→持续积累→等待质变→「但行好事·莫问前程"的科学版' }
    ]
},
// ===== 第二章：认识的本质及其发展规律 =====
marx_epistemology: { title: '认识的本质及其发展规律', icon: '🧠', course: '马克思主义基本原理', courseId: 'marx',
    desc: '认识论回答"我们如何认识世界"——从实践中获得认识，再从感性上升到理性，最终用实践检验真理。这一认识路线不仅适用于科学研究，也指导着每个人的学习和成长。',
    summaryCard: '实践是认识的基础：①来源——实践出真知·做中学；②动力——真问题驱动真认识；③检验标准——实践是检验真理的唯一标准。认识的总规律=实践→认识→再实践→再认识→循环往复·不断深化。认识的辩证过程：感性认识(表象·现象)→理性认识(本质·规律)→飞跃条件=①丰富且合乎实际的感性材料+②科学思维方法(去粗取精·去伪存真·由此及彼·由表及里)。真理观：客观性(真理的内容是客观的·不以人的意志为转移)→绝对性(真理包含不依赖于主体·符合客观实际的内容)→相对性(任何真理都是一定条件·一定范围内的正确)→真理是绝对与相对的统一。真理与价值=既要符合规律(真理尺度)又要造福于人(价值尺度)→科技向善·技术伦理。',
    whyLearn: '一句话本质：马克思主义认识论=关于"怎么知道我们知道的是对的"的科学——不是空洞的认识论玄谈·而是从实践中来到实践中去的行动哲学。\n场景例子：学编程——不是先看完所有理论再写代码→而是边写边学(实践)→遇到bug(实践的反馈)→理解原理(理性认识)→再写更好的代码(再实践)。做项目调研→不是坐在办公室想当然→是去现场·去访谈·去收集数据(感性认识)→归纳分析(理性认识)→形成方案→用实践检验方案的可行性。',
    keyPoints: [
        { id: 'marx_practice', title: '实践是认识的基础——从做中学', desc: '实践是认识的来源——一切真知都是从直接经验发源的，"你要知道梨子的滋味·你就得变革梨子·亲口吃一吃"。实践是认识发展的动力——社会实践的需要推动认识不断前进(工业革命推动物理学·生态问题推动环境科学)。实践是检验认识真理性的唯一标准——理论是否正确不能靠理论自身来证明(循环论证)·必须回到实践中看结果。实践是认识的目的——认识世界的目的是改造世界，"哲学家们只是用不同的方式解释世界·而问题在于改变世界"。' },
        { id: 'marx_cognition_process', title: '认识的辩证过程——感性认识到理性认识', desc: '感性认识=对事物外部联系的认识(感觉·知觉·表象)——是认识的初级阶段·直接性和形象性。理性认识=对事物本质规律的认识(概念·判断·推理)——是认识的高级阶段·抽象性和间接性。感性认识与理性认识的辩证关系：感性认识是理性认识的基础·理性认识依赖于感性认识；感性认识有待于发展到理性认识；二者在实践基础上相互渗透(感觉中渗透着理解·理解中包含感觉)。实现飞跃的条件：①掌握丰富且合乎实际的感性材料②运用科学的思维方法(归纳·演绎·分析·综合)进行加工。' },
        { id: 'marx_truth', title: '真理的客观性与检验标准', desc: '真理是标志主观与客观相符合的哲学范畴，是人们对客观事物及其规律的正确反映。真理的客观性：①真理的内容是客观的(反映的是不依赖于主体的客观存在)②检验真理的标准——实践——是客观的。真理的绝对性(无条件性)=任何真理都包含不依赖于主体和人类的客观内容；真理的相对性(有条件性)=任何真理都是一定条件·一定范围内的正确认识·有待深化。绝对真理和相对真理的辩证关系：无数相对真理之总和构成绝对真理。实践是检验真理的唯一标准——因为实践是主观见之于客观的活动·具有直接现实性的品格。' },
        { id: 'marx_truth_value', title: '真理与价值的辩证统一', desc: '真理原则=人们必须按照客观世界的本来面目去认识世界和改造世界·追求真理·服从规律。价值原则=人们必须按照自己的需要去认识和改造世界·使世界满足人的需要。真理与价值的统一：真理是价值的基础——不掌握真理就实现不了价值(硬要违反科学规律做→失败→实现不了任何价值)；价值引导真理追求的方向——人类追求真理总是出于满足需要的动机。做到"既要符合规律·又要造福人类"——成功的实践=真理尺度×价值尺度的统一→科技创新中的"科技向善"·"技术伦理"就建立在这一原理之上。' }
    ],
    keyPatterns: [
        { pattern: '学习心法：实践→认识→再实践', desc: '任何技能学习都遵循：先做(实践)→通过反馈理解原理(认识)→再做得更好(再实践)→循环往复→不断精进。编程·写作·演讲·管理都适用。"Learning by doing"=马克思主义认识论的现代表达。' },
        { pattern: '真理态度：绝对性与相对性的平衡', desc: '对自己相信的理论——既不绝对化(固守教条·古人今人后人都会错)→也不虚无化(任何真理在一定范围和条件下是正确的)→区分真理的适用范围→超越范围真理可能变成谬误。科学精神=承认今天的认识是相对真理·而不断逼近绝对真理。' },
        { pattern: '决策原则：真理与价值统一', desc: '做任何决策既要问」是否符合规律(做得到吗？)"也要问」是否创造价值(值得做吗？)"。只讲规律不讲价值→冷冰冰的技术主义；只讲价值不讲规律→空中楼阁的愿望。好的决策=科学可行性×价值追求。' }
    ],
    interviewQuestions: [
        { question: '实践为什么是检验真理的唯一标准？', answer: '因为真理是主观与客观相符合。实践是主观见之于客观的活动，具有直接现实性——能把主观认识变成客观现实。理论本身不能证明自身正确(循环论证)，逻辑证明最终也以实践为基础。' },
        { question: '感性认识和理性认识的辩证关系是什么？', answer: '感性认识是理性认识的基础·理性认识依赖于感性认识；感性认识有待于发展到理性认识(去粗取精·去伪存真·由此及彼·由表及里)；二者在实践中相互渗透——没有纯粹的感性·也没有纯粹的理性。' }
    ],
    relations: ['marx_practice', 'marx_cognition_process', 'marx_truth', 'marx_truth_value'],
    examHighlight: '实践在认识中的决定作用·感性认识与理性认识的辩证关系·真理的绝对性与相对性·实践标准的确定性与不确定性',
    exampleQuestions: [
        { question: '如何理解"实践是检验真理的唯一标准"？用一个具体例子说明。', answer: '以疫苗研发为例：理论(分子生物学预测)→实验室研究(实践1)→动物实验(实践2)→临床试验(实践3)→最终看是否能有效预防疾病(实践检验真理)。光有理论没有临床数据=真理没有被检验。新冠疫苗在不到一年完成研发·检验标准始终是临床实践。', solutionLink: '理论→实验室→动物→临床→大范围→实践最终检验' },
        { question: '分析感性认识和理性认识的辩证关系，并说明如何实现从感性认识到理性认识的飞跃。', answer: '感性=收集原始材料(用户反馈·数据·现象)；理性=找出规律(用户痛点·系统瓶颈·趋势)。飞跃条件=①收集足够丰富且真实的感性材料②用科学方法(分类·归纳·抽象)加工。例子：产品经理看用户反馈(感性)→画用户旅程图·提炼需求(理性)→设计新功能→上线验证。', solutionLink: '感性材料(足够丰富)→理性加工(去粗取精)→飞跃→规律·决策' }
    ],
    selfTestQuestions: [
        { question: '为什么说实践是认识的来源？', answer: '一切真知都是从直接经验发源的。离开实践的认识=无源之水·无本之木。即使间接经验(书本知识)最终也来源于前人的直接经验(实践)。', solutionLink: '来源→直接经验→间接经验的最终来源也是实践' },
        { question: '真理的绝对性和相对性的关系是什么？', answer: '相互渗透·相互包含——绝对真理寓于相对真理之中·无数相对真理之总和构成绝对真理。反对绝对主义(真理变成教条)和相对主义(否认真理的客观性)。', solutionLink: '绝对性(无条件正确的内容)→相对性(一定条件下正确)→辩证统一' }
    ],
    knowledgeChain: [
        { step: 1, name: '知行合一的哲学根基', desc: '实践→认识→再实践→再认识→王阳明的"知行合一"在马克思主义认识论中找到了科学基础→「做中学」是最高效的学习方式' },
        { step: 2, name: '批判性思维的养成', desc: '感性→理性→区分现象与本质→不盲从表面信息→独立思考·深度分析→信息爆炸时代最稀缺的能力' },
        { step: 3, name: '科学方法论的内核', desc: '提出假设→实验检验→修正假设→再检验→科学方法论=马克思主义认识论的具体化→科学家·工程师·产品经理的日常' },
        { step: 4, name: '真理与价值的平衡智慧', desc: '技术合理性+人文关怀→科技向善→不做"有用但有害"的事→个人职业选择也要追求真理与价值的统一→有意义的成功' }
    ]
},

// ===== 第三章：人类社会及其发展规律 =====
marx_historical: { title: '人类社会及其发展规律', icon: '🏛️', course: '马克思主义基本原理', courseId: 'marx',
    desc: '唯物史观是马克思第一个伟大发现。它揭示了人类社会发展的底层规律——生产力决定生产关系、经济基础决定上层建筑、人民群众创造历史。理解了唯物史观，就理解了社会变迁的密码。',
    summaryCard: '唯物史观核心框架：①社会存在决定社会意识(物质生活生产方式制约着整个社会生活)→②生产力与生产关系的矛盾运动(技术变了·制度也要变)→③经济基础与上层建筑(经济是地基→政治·法律·思想是房子)→④社会形态更替(原始→奴隶→封建→资本主义→共产主义自然历史过程)→⑤人民群众是历史的创造者(不是英雄个人创造历史·是人民)。生产力=劳动者+劳动资料(工具)+劳动对象→科学技术是第一生产力。生产关系=生产中人与人的关系(谁占有生产资料·分配方式)。经济基础=占统治地位的生产关系的总和→上层建筑=政治·法律·意识形态→反作用于经济基础。社会革命=生产关系不再适合生产力→社会形态的更替。',
    whyLearn: '一句话本质：唯物史观=理解社会如何运作的"底层操作系统"——不是玄奥的理论·而是分析一切社会现象的框架工具。\n场景例子：为什么互联网平台经济改变了雇佣关系？——生产力(互联网技术·算法)→改变生产关系(平台用工·灵活就业)→冲击上层建筑(劳动法修订·社保制度)→需要新制度适应新技术——唯物史观让你一眼看透。为什么某些改革遇到阻力？——上层建筑的惯性(既有法律法规·思想观念)落后于经济基础的变化→改革=调整上层建筑以适应经济基础。为什么AI时代需要重新思考教育？——生产力飞跃→人才需求变化→教育(上层建筑一部分)必须改革→未来社会需要新的知识结构。',
    keyPoints: [
        { id: 'marx_social_being', title: '社会存在与社会意识', desc: '社会存在=社会生活的物质方面·包括地理环境·人口因素和(最主要的)物质生活资料的生产方式。社会意识=社会生活的精神方面·包括社会心理和社会意识形式(政治法律思想·道德·艺术·宗教·哲学等)。社会存在决定社会意识——有什么样的生产方式就有什么样的社会意识；社会意识具有相对独立性——滞后性或超前性·历史继承性·对社会存在的反作用。方法论：分析社会现象先从物质经济条件入手→「不是意识决定生活·而是生活决定意识"。' },
        { id: 'marx_productivity', title: '生产力与生产关系的矛盾运动', desc: '生产力=人类改造自然获取物质生活资料的能力——三要素：劳动者(人)·劳动资料(工具·机器·基础设施)·劳动对象(原材料·土地)。科学技术是第一生产力(邓小平)——科技渗透到三要素中极大提升效率。生产关系=人们在物质生产过程中形成的不以人的意志为转移的经济关系——三方面：生产资料所有制形式(核心·谁占生产资料)·生产中人与人的关系(谁说了算)·产品分配形式(怎么分)。生产力决定生产关系(有什么样的生产力就要求什么样的生产关系)→生产关系对生产力有反作用(适合就促进·不适合就阻碍)→生产力发展到一定程度→原有生产关系变成阻碍→社会变革。' },
        { id: 'marx_base_superstructure', title: '经济基础与上层建筑', desc: '经济基础=由一定发展阶段的生产力所决定的占统治地位的生产关系的总和(社会的经济结构)。上层建筑=建立在经济基础之上的政治法律制度和设施(政治上层建筑·国家政权·法律体系)以及思想·观念·意识形态(观念上层建筑·哲学·宗教·艺术)。经济基础决定上层建筑——谁在经济上占统治地位·谁就在政治上占统治地位；上层建筑反作用于经济基础——维护自己的经济基础或阻碍新的经济基础形成。当代中国：社会主义市场经济(经济基础)→要求法治建设·政府职能转变·意识形态创新(上层建筑)→理解改革的内在逻辑。' },
        { id: 'marx_social_form', title: '社会形态更替的一般规律', desc: '社会形态=同生产力发展一定阶段相适应的经济基础和上层建筑的统一体。五形态演进：原始社会→奴隶社会→封建社会→资本主义社会→社会主义/共产主义社会(自然历史过程·不以人的意志为转移)。社会形态更替的规律：①统一性与多样性(各民族都经历大致相同的形态·但路径和形式各有不同)→②必然性与选择性(历史发展有一定必然趋势·但人在其中发挥主体选择性)→③前进性与曲折性(历史总趋势是前进·但具体道路是曲折的·可能有暂时倒退)。中国跨越资本主义"卡夫丁峡谷"进入社会主义=特殊性中的必然性。' },
        { id: 'marx_people', title: '人民群众在历史发展中的决定作用', desc: '人民群众=居民中的大多数·是历史的创造者：①人民群众是社会物质财富的创造者(劳动人民生产了社会存在的物质基础)；②人民群众是社会精神财富的创造者(劳动人民的实践是精神文化的源泉·劳动人民直接创造了精神财富)；③人民群众是实现社会变革的决定力量(任何社会革命没有人民的参与都不可能成功)。个人在历史中的作用——杰出人物可以加速或延缓历史发展·但不能改变历史发展的总趋势。群众·阶级·政党·领袖的关系——"领导人不是凭空产生的·是从群众·阶级的斗争中产生的"。根本立场：以人民为中心→为人民服务→群众路线(从群众中来·到群众中去)。' }
    ],
    keyPatterns: [
        { pattern: '分析框架：生产力→生产关系→经济基础→上层建筑', desc: '分析任何社会现象→先看底层生产力发生了什么变化(技术·劳动方式)→再看生产关系是否适应(制度·所有制)→然后看上层建筑如何反应(法律·政策·思想)。从技术变革预判社会变革→把握大趋势。' },
        { pattern: '群众观点：以人民为中心', desc: '商业场景：真需求来自人民群众→「从群众中来"=用户调研·需求挖掘·"到群众中去"=产品落地·服务人民→产品成功的根本=满足人民真实需求。管理场景：群众路线=倾听一线声音→集中智慧→形成方案→回到一线执行。' }
    ],
    interviewQuestions: [
        { question: '社会存在和社会意识的关系是什么？为什么说社会存在决定社会意识？', answer: '社会存在决定社会意识——物质生活的生产方式制约着整个社会生活·政治生活和精神生活的过程。不是意识决定生活，是生活决定意识。社会意识有相对独立性——或超前或滞后·对社会存在有反作用。' },
        { question: '生产力与生产关系的矛盾运动规律是什么？', answer: '生产力决定生产关系(有什么样的生产力就要求什么样的生产关系)；生产关系反作用于生产力(适合→促进·不适合→阻碍)；当生产关系严重阻碍生产力发展时·社会变革就会到来。' }
    ],
    relations: ['marx_social_being', 'marx_productivity', 'marx_base_superstructure', 'marx_social_form', 'marx_people'],
    examHighlight: '社会存在决定社会意识·生产力与生产关系的辩证关系·经济基础与上层建筑的辩证关系·人民群众是历史的创造者',
    exampleQuestions: [
        { question: '用生产力与生产关系的原理，分析互联网经济对传统商业模式的冲击。', answer: '生产力=互联网技术+数字支付+物流体系→新的生产力要求新的生产关系→电商平台(新生产资料形式)·平台+商家+外卖员的分配关系→传统实体店(旧生产关系)不适应→「创造性破坏"。但平台垄断(生产关系的新问题)→需要上层建筑调整(反垄断法·劳动者权益保护)。', solutionLink: '新技术(生产力)→新商业模式(生产关系)→新法律(上层建筑)' },
        { question: '为什么说人民群众是历史的创造者？请结合实际说明。', answer: '物质财富(农民种粮·工人造产品)→精神财富(民间故事是小说·电影的源泉)→社会变革力量(没有人民群众就没有任何一次成功的革命)。改革开放的成就=亿万人民劳动创造出来的·不是某几个人的功劳。', solutionLink: '群众→物质财富+精神财富源泉+变革力量→决定性作用' }
    ],
    selfTestQuestions: [
        { question: '社会存在的含义是什么？它由哪三部分组成？', answer: '社会存在=社会生活的物质方面——包括地理环境·人口因素和物质生活资料的生产方式(最关键)。', solutionLink: '社会存在=地理环境+人口+生产方式' },
        { question: '科学技术为什么是第一生产力？', answer: '科技渗透到生产力三要素中→提高劳动者素质·改进工具·拓展劳动对象→产生乘法效应→极大提升生产效率。当代AI·大数据·量子计算正在推动新一轮生产力革命。', solutionLink: '科技渗透→劳动者·工具·对象→效率倍增→第一生产力' }
    ],
    knowledgeChain: [
        { step: 1, name: '理解社会运转的底层逻辑', desc: '社会现象纷繁复杂→唯物史观是「社会的X光」→穿透表面看到生产力→生产关系→上层建筑的骨架→任何社会变革都有其必然性' },
        { step: 2, name: '把握时代趋势的分析能力', desc: 'AI革命=生产力飞跃→就业结构·教育体系·社会制度都要变→理解变革逻辑→站在时代浪潮的正确方向' },
        { step: 3, name: '以人民为中心的价值观', desc: '群众路线→一切工作以人民需求为导向→做产品·做服务·做管理的根本立场→「为人民服务」是最大的竞争力' },
        { step: 4, name: '改革与制度创新的思维', desc: '当制度和现实脱节→从经济基础变化中找到改革的"病灶」→政策建议·管理创新·社会治理→唯物史观是最可靠的分析工具' }
    ]
},
// ===== 第四章：资本主义的本质及发展规律 =====
marx_capitalism: { title: '资本主义的本质及发展规律', icon: '💰', course: '马克思主义基本原理', courseId: 'marx',
    desc: '剩余价值学说——马克思第二个伟大发现。从商品出发，揭开资本增殖的秘密：劳动创造价值、剩余价值被无偿占有、资本积累导致两极分化、经济危机周期性爆发。这不仅是19世纪的批判，更是理解当今世界经济运作的钥匙。',
    summaryCard: '从商品开始：商品二因素→使用价值(有用性·质)+价值(人类抽象劳动的凝结·量)→劳动二重性→具体劳动(创造使用价值)+抽象劳动(创造价值)→劳动价值论。价值规律：商品价值量=社会必要劳动时间决定→价格围绕价值波动→看不见的手调节市场。剩余价值理论：劳动力成为商品(出卖的不是劳动是劳动力)→劳动创造的价值>劳动力自身的价值→差额=剩余价值(被资本家无偿占有)→绝对剩余价值(延长工时)+相对剩余价值(提高效率)→利润的秘密。资本积累：剩余价值的资本化→滚雪球→资本有机构成(c/v)提高→机器取代人→利润率下降倾向→经济危机周期爆发。经济危机：生产相对过剩(不是真多了·是买不起)→社会化大生产vs生产资料私有→资本主义基本矛盾不可克服→周期性破坏→资本主义的历史局限性。',
    whyLearn: '一句话本质：剩余价值学说=资本运作规律的"X光"——揭露了利润·工资·危机的内在逻辑·是理解市场经济运行的必修课。\n场景例子：为什么互联网公司烧钱占领市场？——获取用户数据(新生产资料)→形成垄断地位→获取超额剩余价值→资本逻辑=追求无限增殖→烧钱是手段·垄断是目的。为什么你加班却不涨工资？——绝对剩余价值vs相对剩余价值→企业优先通过提高效率(相对剩余价值)降低成本→个体劳动者感受为"卷"。为什么每隔一段时间就有经济危机？——生产相对过剩=商品造出来了·老百姓买不起→不是生产力不够·是分配机制出了问题。',
    keyPoints: [
        { id: 'marx_commodity', title: '商品经济的产生与发展', desc: '商品经济的产生条件：①社会分工(不同的生产者生产不同的产品)→②生产资料和产品属于不同的所有者(私有制或不同所有制)→需要交换。商品=用来交换的劳动产品。劳动的二重性(马克思的"枢纽"发现)：①具体劳动——在特定形式下进行的劳动(木工·纺织·编程)→形成商品的使用价值②抽象劳动——撇开具体形式的人类脑力和体力的耗费→形成商品的价值。劳动二重性→商品二因素→价值是什么(抽象劳动的凝结)→使用价值是价值的物质承担者。货币=固定充当一般等价物的特殊商品→价值尺度·流通手段·贮藏手段·支付手段·世界货币。' },
        { id: 'marx_labor_value', title: '价值规律——劳动价值论', desc: '价值规律是商品经济的基本规律：①商品的价值量由生产商品的社会必要劳动时间决定(不是个别劳动时间)→技术越先进·越低于社会必要时间→越能获利；②商品的交换以价值量为基础·实行等价交换。价格围绕价值波动——供不应求→价格高于价值·供过于求→价格低于价值→价值规律像"看不见的手"调节着生产和流通。价值规律的作用：①自发调节生产资料和劳动力在各生产部门之间的分配→②刺激生产者改进技术·提高效率→③引起商品生产者的分化(优胜劣汰)。' },
        { id: 'marx_surplus_value', title: '剩余价值理论——资本家如何赚钱', desc: '劳动力成为商品是剩余价值生产的前提——劳动力商品的价值(维持劳动者生存所需的生活资料价值)+劳动力商品的使用价值(能创造比自身价值更大的价值)。剩余价值=工人劳动创造的价值−劳动力自身的价值——这个差额被资本家无偿占有。绝对剩余价值：通过延长工作日增加剩余价值(加班不给加班费)；相对剩余价值：通过提高劳动生产率缩短必要劳动时间增加剩余价值(技术革新→效率提高→所需时间减少)。超额剩余价值：个别企业率先采用新技术→个别劳动时间低于社会必要劳动时间→获得超额利润→全行业普及后超额剩余价值消失。剩余价值率m\'=剩余价值/可变资本=剩余劳动时间/必要劳动时间→反映剥削程度。利润=剩余价值的转化形式→资本家说这是「资本带来的利润」→掩盖了劳动创造价值的真相。' },
        { id: 'marx_capital_accumulation', title: '资本积累与资本主义基本矛盾', desc: '资本积累=把剩余价值转化为资本·用于扩大再生产→「滚雪球"效应→资本越来越多→工人越来越多(雇佣劳动)→社会两极分化。资本有机构成=c/v(不变资本/可变资本)→c(机器·原材料·厂房)比例不断增大→v(工人的工资)比例相对减小→机器排挤工人→相对过剩人口(失业大军)产生。资本积累的历史趋势：一方面财富越来越集中在少数资本家中→另一方面工人阶级越来越贫困→「富者愈富·穷者愈穷"(马太效应)。资本主义基本矛盾=生产社会化(大规模·社会化协作)与生产资料资本主义私人占有之间的矛盾→这是资本主义一切矛盾的根源→决定了资本主义终将被更高形态替代。' },
        { id: 'marx_economic_crisis', title: '经济危机与资本主义的历史局限性', desc: '经济危机的本质=生产相对过剩——不是生产的东西真的太多人们用不完·而是相对于人民群众有支付能力的需求来说是「太多"了——造出来了·买不起。危机=资本主义基本矛盾的周期性爆发→资本家为了追求利润最大化→不断扩大生产(社会化大生产)+不断压低工人工资(私有制)→有效需求不足→商品滞销→工厂倒闭·工人失业→危机。危机的周期性：危机→萧条→复苏→高涨→新的危机→循环往复(大概10年一个经济周期)。解决危机的"办法"——销毁过剩商品(倒牛奶)·破坏生产力→直到供需在新的低水平上平衡→然后重新开始扩大再生产→孕育下一次危机。历史启示：只要资本主义基本矛盾存在→经济危机就不可能根本消除→2008年全球金融危机·2020年疫情经济危机→周期依然存在。' }
    ],
    keyPatterns: [
        { pattern: '分析力：价值规律看透价格', desc: '任何商品的价格波动→价值规律在背后起作用。当看到"降价」→想成本降低(技术进步→社会必要劳动时间减少)还是供求变化(供过于求)；当看到"涨价」→想供给端(成本上升·资源稀缺)还是需求端(过度炒作·真实需求)——不被价格表象迷惑。' },
        { pattern: '透视力：识别剩余价值的现代形式', desc: '互联网平台=数据作为新生产资料+算法提高劳动效率→获取超额剩余价值→996·大小周=绝对剩余价值·外包·零工=隐性延长剩余劳动时间→理解"卷"的经济根源。共享经济=把剩余价值抽取的方式变得更隐蔽(平台抽成而非直接雇佣)→量变·质变了·剩余价值的本质没变。' },
        { pattern: '趋势力：从资本积累看社会分化', desc: '马太效应(富人越来越富·穷人越来越穷)不是偶然·是资本积累的内生机制。理解"贫富差距"的经济学根源→设计更公平的政策和制度→税收·福利·最低工资都是上层建筑对经济基础的调控。' }
    ],
    interviewQuestions: [
        { question: '剩余价值是怎样产生的？绝对剩余价值和相对剩余价值的区别是什么？', answer: '剩余价值=工人劳动创造的价值−劳动力自身价值。绝对剩余价值=延长工作日；相对剩余价值=提高劳动生产率缩短必要劳动时间。现代企业主要靠相对剩余价值（技术革新·管理优化）获取超额利润。' },
        { question: '资本主义经济危机的根源是什么？', answer: '根源=资本主义基本矛盾——生产社会化与生产资料私人占有之间的矛盾。表现=生产相对过剩(工人的购买力跟不上生产的扩张)→周期性爆发。2008年金融危机也源于此矛盾。' }
    ],
    relations: ['marx_commodity', 'marx_labor_value', 'marx_surplus_value', 'marx_capital_accumulation', 'marx_economic_crisis'],
    examHighlight: '商品二因素·劳动二重性·价值规律·剩余价值的产生·资本有机构成·资本主义基本矛盾·经济危机的实质',
    exampleQuestions: [
        { question: '运用剩余价值理论，分析"996工作制"背后的经济逻辑。', answer: '996=变相延长工作日→绝对剩余价值的获取方式。企业通过"加班文化"让劳动者在相同工资下多干活→剩余价值率提高(剩余劳动时间/必要劳动时间增大)→利润增加。互联网行业的"加班费"实际上也属于延长劳动时间获取剩余价值——部分用高薪弥补·核心逻辑未变。', solutionLink: '996→延长工作日→绝对剩余价值增加→企业利润膨胀' },
        { question: '用资本主义基本矛盾解释2008年全球金融危机的发生。', answer: '美国次贷危机=生产相对过剩在金融领域的表现——银行为了利润→向没有还款能力的人放贷(刺激消费)→生产社会化+金融化的虚假繁荣→底层民众债台高筑→次贷违约→连锁反应→全球金融危机。本质=资本家追求利润最大化(私有制)和广大群众支付能力的矛盾=资本主义基本矛盾。', solutionLink: '生产社会化vs私人占有→金融化扩大矛盾→次贷→崩盘→危机' }
    ],
    selfTestQuestions: [
        { question: '商品的两个因素是什么？劳动二重性和商品二因素是什么关系？', answer: '使用价值(有用性·具体劳动创造)和价值(人类抽象劳动凝结·抽象劳动创造)。具体劳动创造使用价值·抽象劳动形成价值。', solutionLink: '具体劳动→使用价值；抽象劳动→价值' },
        { question: '什么是资本有机构成？为什么提高会导致相对过剩人口？', answer: 'c/v=不变资本/可变资本比例。技术更新→机器越来越贵(c↑)→工人工资占比下降(v↓)→所需工人数量减少→被机器取代的工人成为相对过剩人口。', solutionLink: 'c/v提高→机器取代人→失业增加→相对过剩人口' }
    ],
    knowledgeChain: [
        { step: 1, name: '理解经济的"源代码"', desc: '商品→价值→货币→资本→剩余价值→积累→危机→从微观(买菜)到宏观(经济危机)一通百通→从此看经济新闻不再困惑' },
        { step: 2, name: '职场生存的底层认知', desc: '理解"996""内卷""35岁危机"的经济根源→知道自己处在资本积累的哪个环节→合理规划职业路径·不被资本逻辑裹挟' },
        { step: 3, name: '投资与理财的清醒视角', desc: '价格=价值+波动→泡沫=价格长期远离价值→投资回归价值分析→不盲目追涨杀跌→马克思教你的比巴菲特更底层' },
        { step: 4, name: '批判精神与社会担当', desc: '资本主义创造了巨大的生产力→也带来了深重的不平等→理解"不合理的合理性」→为建设更公平的社会贡献智识力量' }
    ]
},

// ===== 第五章：社会主义的发展及其规律 =====
marx_socialism: { title: '社会主义的发展及其规律', icon: '🚩', course: '马克思主义基本原理', courseId: 'marx',
    desc: '从空想社会主义者对美好社会的憧憬，到马克思恩格斯的科学论证，再到十月革命的开创、中国特色社会主义的实践——社会主义从理论变为现实、从一国发展到多国，这是一个波澜壮阔又充满曲折的历史进程。',
    summaryCard: '空想社会主义(莫尔·康帕内拉·圣西门·傅立叶·欧文)→科学社会主义(马克思·恩格斯→唯物史观+剩余价值学说→社会主义从空想变科学→找到实现力量=无产阶级)。科学社会主义基本原则：①生产资料公有制②按劳分配→按需分配③有计划地组织社会生产④无产阶级专政⑤人的自由全面发展。十月革命(1917·列宁领导)→第一个社会主义国家(苏联)→社会主义制度初步建立。中国特色社会主义=马克思主义基本原理与中国具体实际相结合→两结合(与中国具体实际·与中华优秀传统文化结合)→改革开放→社会主义市场经济→中国式现代化。社会主义初级阶段=至少100年→「一个中心·两个基本点」→主要矛盾转化(美好生活需要vs不平衡不充分发展)→新发展理念。',
    whyLearn: '一句话本质：社会主义发展史=人类探索更美好社会形态的实践史——不是遥远的口号·而是正在进行的中国道路。\n场景例子：为什么中国能快速发展？——社会主义制度+市场经济=发挥市场和政府"两只手"的作用→既有效率又有公平→「中国奇迹"的制度密码。为什么要有公有制经济？——基础性·战略性领域(能源·交通·金融)国家控制→保障民生·防止被资本垄断→人民生活水平的基础保障。为什么现在强调共同富裕？——资本积累趋势=贫富分化→社会主义的本质要求=消除两极分化→扶贫攻坚·乡村振兴·第三次分配→社会主义优越性的时代体现。',
    keyPoints: [
        { id: 'marx_utopian_to_scientific', title: '社会主义从空想到科学的发展', desc: '空想社会主义的代表：托马斯·莫尔《乌托邦》(1516)→康帕内拉《太阳城》→19世纪三大空想社会主义者——圣西门(工业制度设想)·傅立叶(和谐制度·合作社)·欧文(新和谐公社实验)。空想社会主义的贡献：①对资本主义的深刻批判②对未来社会的美好设想③启发工人觉悟。空想社会主义的局限：①不理解资本主义的本质和规律②找不到实现社会主义的阶级力量③寄希望于劝说统治者"发善心"。科学社会主义的两大基石：①唯物史观(发现了人类社会的发展规律→社会主义是社会形态演进的必然阶段)②剩余价值学说(揭示了资本主义剥削的秘密→找到了推翻资本主义的物质力量=无产阶级)。1848年《共产党宣言》发表=科学社会主义诞生的标志。"全世界无产者·联合起来！"' },
        { id: 'marx_october_revolution', title: '十月革命与社会主义制度的建立', desc: '十月革命(1917年11月7日·俄历10月25日)：列宁领导布尔什维克党在俄国取得社会主义革命胜利——"阿芙乐尔"号巡洋舰炮击冬宫→世界上第一个无产阶级专政国家诞生。历史意义：①开辟了人类历史新纪元——社会主义从理论变为现实②打破资本主义一统天下的世界格局③极大鼓舞了殖民地半殖民地人民的民族解放斗争④给中国送来了马克思列宁主义。列宁对社会主义建设的探索：战时共产主义→新经济政策(后退一步→更好地前进→允许商品经济·利用资本主义建设社会主义)→对经济文化落后国家建设社会主义的创造性探索。苏联模式的形成与教训：高度集中的计划经济+政治体制→短期内实现了工业化→但长期僵化导致效率低下→最终苏联解体→社会主义事业遭遇严重挫折。' },
        { id: 'marx_chinese_socialism', title: '中国特色社会主义的探索', desc: '中国社会主义历程：1949年新中国成立→确立社会主义基本制度→1956-1978年艰辛探索(成就与挫折并存)→1978年改革开放→中国特色社会主义道路开辟。中国特色社会主义=马克思主义基本原理与中国具体实际相结合(第一个结合)+与中华优秀传统文化相结合(第二个结合·"两结合"重大理论创新)→不是照抄苏联·也不是照抄西方→走自己的路。社会主义市场经济=社会主义基本制度+市场在资源配置中的决定性作用+更好发挥政府作用→「两只手"的辩证法→创造经济快速发展奇迹和社会长期稳定奇迹。进入新时代：主要矛盾转化→新发展理念(创新·协调·绿色·开放·共享)→高质量发展→中国式现代化(人口规模巨大·共同富裕·物质精神双协调·人与自然和谐共生·走和平发展道路)。' },
        { id: 'marx_primary_stage', title: '社会主义初级阶段理论', desc: '社会主义初级阶段：中国在生产力落后·商品经济不发达条件下建设社会主义必然要经历的特定阶段——从1956年社会主义改造基本完成到社会主义现代化基本实现·至少需要100年时间。两层含义：①中国已经是社会主义社会(必须坚持而不能离开)→②中国的社会主义还处于初级阶段(必须正视而不能超越)。社会主义初级阶段的基本路线："一个中心"——以经济建设为中心·"两个基本点"——坚持四项基本原则(立国之本)·坚持改革开放(强国之路)。初级阶段的主要矛盾(十九大修改前)：人民日益增长的物质文化需要同落后的社会生产之间的矛盾；十九大后：人民日益增长的美好生活需要和不平衡不充分的发展之间的矛盾。历史方位：中国特色社会主义进入新时代→但初级阶段这个最大国情没有变→「一个中心·两个基本点"不能动摇。' }
    ],
    keyPatterns: [
        { pattern: '理解中国道路：两结合+初级阶段', desc: '马克思主义不是教条→与中国实际结合(走自己的路)+与传统文化结合(不割裂历史)→中国道路是理论和实践的产物。政策分析框架=是否符合初级阶段国情→是否促进生产力发展→是否改善人民生活→三条标准判断政策方向。' },
        { pattern: '比较视野：不同社会主义道路的启示', desc: '苏联的教训=照抄书本·僵化教条→缺乏改革动力→最终失败。中国经验=实事求是·与时俱进·不断改革→「摸着石头过河"的哲学本质=在实践中认识·在认识中再实践→成功的关键。' }
    ],
    interviewQuestions: [
        { question: '空想社会主义和科学社会主义的根本区别是什么？', answer: '空想=从头脑中设计理想社会·找不到实现的途径和力量；科学=从唯物史观和剩余价值学说出发·论证了社会主义代替资本主义的历史必然性·找到了无产阶级这个实现力量。' },
        { question: '社会主义初级阶段理论的依据和意义是什么？', answer: '依据=中国生产力落后·商品经济不发达的现实国情。意义=明确了最大实际和根本任务(发展生产力)→防止犯超越阶段的"左"的错误→也为改革开放提供了理论基石。' }
    ],
    relations: ['marx_utopian_to_scientific', 'marx_october_revolution', 'marx_chinese_socialism', 'marx_primary_stage'],
    examHighlight: '空想与科学的区别·十月革命的意义·中国特色社会主义"两结合"·社会主义初级阶段含义和路线',
    exampleQuestions: [
        { question: '为什么说中国特色社会主义是社会主义而不是别的什么主义？', answer: '①坚持公有制主体地位和按劳分配(社会主义的本质特征)→②坚持党的领导(社会主义的根本保证)→③坚持以人民为中心的发展→最终走向共同富裕(社会主义的目标)。市场经济是手段不是目的→手段可以和不同制度相结合——社会主义+市场=中国方案。', solutionLink: '公有制+党的领导+人民中心+共同富裕→社会主义本质' },
        { question: '分析苏联解体的原因及对中国社会主义建设的启示。', answer: '苏联解体内因=高度集中僵化的体制~改革失败~脱离人民；启示=①必须坚持改革的社会主义方向②必须不断解放和发展生产力③必须坚持以人民为中心④必须加强党的建设·保持与人民血肉联系。', solutionLink: '苏联教训→坚持改革方向→发展生产力→人民中心→党的建设' }
    ],
    selfTestQuestions: [
        { question: '空想社会主义和科学社会主义的根本区别是什么？', answer: '空想社会主义=靠头脑设计理想社会·找不到实现力量和途径；科学社会主义=唯物史观+剩余价值学说→社会变革是生产力发展的必然要求→工人阶级是实现力量。', solutionLink: '从"脑袋设计"到"科学论证」→唯物史观+剩余价值' },
        { question: '社会主义初级阶段理论的核心内容是什么？', answer: '中国在社会主义条件下经历一个至少100年的初级阶段→基本路线=一个中心(经济建设)·两个基本点(四项基本原则+改革开放)→主要矛盾=美好生活需要vs不平衡不充分发展。', solutionLink: '初级阶段→100年→经济建设为中心→改革开放→解决新矛盾' }
    ],
    knowledgeChain: [
        { step: 1, name: '社会主义发展史', desc: '空想→科学→十月革命→苏联→中国特色社会主义→500年的探索→人类追求更好社会形态的不懈努力' },
        { step: 2, name: '中国道路理解', desc: '两结合→不照抄→走自己的路→社会主义市场经济→中国式现代化→理解当代中国政策方向' },
        { step: 3, name: '制度比较视角', desc: '不同制度模式的优劣→从实际效果出发评价→实事求是而不是意识形态站队→政策研究·国际关系' },
        { step: 4, name: '公民责任意识', desc: '理解国家发展方向→参与社会建设→个人发展与国家发展同频共振→「做新时代的见证者·参与者·贡献者"' }
    ]
},

// ===== 第六章：共产主义的崇高理想 =====
marx_communism: { title: '共产主义的崇高理想', icon: '🌟', course: '马克思主义基本原理', courseId: 'marx',
    desc: '共产主义不是虚无缥缈的乌托邦，而是历史发展的必然前景。它既是远大的社会理想，又是无产阶级解放条件的学说——马克思用唯物史观和剩余价值学说论证了这一理想的科学性。',
    summaryCard: '共产主义的基本特征：①物质财富极大丰富(生产力高度发达·集体财富的一切源泉都充分涌流)→②人们精神境界极大提高(劳动成为生活第一需要·而非谋生手段)→③每个人自由而全面发展(一个人的自由发展是一切人自由发展的条件)→④生产资料全社会公有制+各尽所能·按需分配→⑤阶级消灭·国家消亡(作为阶级统治工具的国家逐渐自行消亡)→⑥人与自然和谐共生。从社会主义到共产主义：社会主义是共产主义的第一阶段(按劳分配·商品货币关系仍存)→当生产力高度发达·产品充分涌流→过渡到共产主义高级阶段(按需分配·商品货币关系消失)。"必然王国」→「自由王国"=人类从支配自己的盲目的社会规律中解放出来→「人类史前史的结束」→自觉创造历史。',
    whyLearn: '一句话本质：共产主义理想=人类对美好社会最深刻的想象——它既是信仰·也是科学·更是行动的指南。\n场景例子：共产主义和我们的距离——不是一天实现而是每天靠近：①生产自动化→物质财富极大丰富(如智能制造·AI取代重复劳动·离"按需分配"更近一步)②教育普及→精神境界提高(人的全面发展不只是一句口号)③共享经济·开源社区→生产资料公有制的新形态探索④社会保障·共同富裕→社会主义在执行为共产主义的准备任务。',
    keyPoints: [
        { id: 'marx_communism_features', title: '共产主义的基本特征', desc: '物质特征：生产力高度发达·集体财富的一切源泉都充分涌流→「按需分配"=每个人尽其所能·社会给他所需的一切——不是平均主义·也不是短缺经济的配给制→是生产力极度发达之后的自然结果。社会特征：生产资料全社会公有制→阶级消灭(不再有剥削阶级和被剥削阶级)→国家作为阶级统治的工具逐渐自行消亡→取代以"对人的管理"的是「对物的管理"。精神特征：人们的精神境界极大提高→劳动不再是被迫的谋生手段·而是「生活的第一需要」→「今天我想当工程师·明天我想当诗人」→人的全面发展=人可以自由地发展自己各方面的才能。"每个人的自由发展是一切人自由发展的条件"——个人的自由不是以他人的不自由为代价·而是相互促进。' },
        { id: 'marx_transition', title: '从社会主义到共产主义的过渡', desc: '社会主义=共产主义的低级阶段(第一阶段)——"它不是在它自身基础上已经发展了的·恰恰相反·是刚刚从资本主义社会中产生出来的——因此在经济·道德和精神各方面都还带着它脱胎出来的那个旧社会的痕迹"——马克思《哥达纲领批判》。社会主义阶段特征：按劳分配(多劳多得·仍是「资产阶级权利"的残余)→还存在商品货币关系→还存在工农·城乡·脑体三大差别→国家还在(以无产阶级专政的形式)。过渡到共产主义的条件：①生产力高度发达(物质前提)→②人们觉悟极大提高(精神条件)→③三大差别逐渐缩小和消失→④"各尽所能·按需分配"的条件成熟。共产主义不是一蹴而就的——它是长期历史过程——我们每一天的社会主义建设都在为共产主义准备条件。' },
        { id: 'marx_communism_significance', title: '共产主义理想的现实意义', desc: '共产主义理想=前进的灯塔：①给人们以前进的方向——"一个民族不能没有仰望星空的人"②给行动以精神激励——知道在做的事"有意义"③给批判现实以尺度——知道差距才能知道前进的方向。实现共产主义=人类从"必然王国"向"自由王国"的飞跃——"必然王国"=人类受盲目社会规律的支配(被经济危机·剥削·压迫所左右)；"自由王国"=人类自觉认识和利用规律·成为自己社会关系的主人——"人类史前史的结束和真正人类历史的开始"。当代启示：①AI和自动化推动生产力飞速发展→为实现"物质财富极大丰富"创造条件②共享经济·开源精神·知识共享→「公有制"的新探索③共同富裕·社会公平→社会主义的当代实践就是为共产主义准备条件④生态环境保护→为"人与自然和谐共生"愿景而努力。共产主义不是「遥远的未来"而是「每天前进的方向"。' }
    ],
    keyPatterns: [
        { pattern: '信仰视角：共产主义的科学性', desc: '共产主义不是宗教许诺的天堂而是历史发展的科学推断→唯物史观论证了其必然性→剩余价值论证了其实现力量和途径→它不像空想主义那样建立在"善良愿望"上→而是建立在科学论证上。坚定信仰=建立在理解基础上·而非盲从。' },
        { pattern: '行动视角：每天靠近共产主义', desc: '自动化技术=为实现物质财富极大丰富在铺路；开源社区·知识共享=探索"各尽所能·按需分配"的新形式；共同富裕政策=为消灭阶级差别做准备；环境保护=为实现人与自然和谐共生努力——共产主义不在天边·就在每天的进步中。' }
    ],
    interviewQuestions: [
        { question: '共产主义社会的基本特征是什么？', answer: '物质财富极大丰富(按需分配)·精神境界极大提高(劳动成为第一需要)·每个人自由而全面发展·阶级消灭国家消亡·人与自然和谐共生。' },
        { question: '社会主义和共产主义的关系是什么？', answer: '社会主义是共产主义的第一阶段(低级阶段)→实行按劳分配·还存在商品货币关系和三大差别·国家以无产阶级专政形式存在。共产主义是高级阶段→实行按需分配·商品货币和国家消亡·人的全面发展。社会主义为共产主义积累条件。' }
    ],
    relations: ['marx_communism_features', 'marx_transition', 'marx_communism_significance'],
    examHighlight: '共产主义基本特征·必然王国与自由王国·社会主义与共产主义的区别联系·共产主义理想的科学性',
    exampleQuestions: [
        { question: '运用必然王国和自由王国的原理，分析科技发展对人类解放的意义。', answer: 'AI和自动化=把人类从重复性·繁重的体力脑力劳动中解放出来(缩短"必要劳动时间")→为每个人追求全面发展腾出时间和空间→从"被迫工作谋生"走向"按兴趣发展自己」→推动从必然王国向自由王国的飞跃。但技术本身不能确保这个方向——需要制度保证技术进步的成果为全体人民共享。', solutionLink: '技术(缩短必要劳动)→自由时间→全面发展→自由王国' },
        { question: '有人说"共产主义只是空想·永远实现不了"，你怎么看？', answer: '①共产主义是科学论证而非空想——唯物史观+剩余价值学说逻辑严密②共产主义是过程而非终点——每天生产力发展·社会进步都在朝它迈进③社会主义实践(如共同富裕·脱贫攻坚)就是共产主义的准备④它不是一蹴而就·需要几十代人长期奋斗→方向正确·道路虽远·行则将至。', solutionLink: '科学性·过程性→正确方向→每天接近→终将实现' }
    ],
    selfTestQuestions: [
        { question: '什么是「必然王国"和"自由王国"？', answer: '必然王国=人类受盲目社会规律支配·不得不为谋生而劳动的状态；自由王国=人类自觉认识和利用规律·劳动成为自由自觉的活动·成为自己社会关系的主人。', solutionLink: '必然王国(受支配)→自由王国(自觉·自由劳动)' },
        { question: '为什么说共产主义是历史发展的必然趋势？', answer: '唯物史观论证了社会形态由低级到高级的演进规律→剩余价值学说揭示了资本主义必然被替代的内在矛盾→这两个伟大发现奠定了共产主义的历史必然性基础。', solutionLink: '唯物史观(演进规律)+剩余价值(替代力量)→必然性' }
    ],
    knowledgeChain: [
        { step: 1, name: '科学信仰的形成', desc: '空想→科学→唯物史观+剩余价值→不是信仰先于理性·是理解产生信仰→真正的"四个自信"来自深刻的学理认知' },
        { step: 2, name: '远大理想到每日行动', desc: '共产主义理想→分解为阶段性目标→社会主义建设中每一步进步→「但行好事·莫问前程"的哲学——方向正确·每步都算数' },
        { step: 3, name: '批判与建设的能力', desc: '理解"不合理的合理性」→批判现实但不绝望→建设性地参与改变→技术创新·社会创新→每个人都是历史进步的参与者' },
        { step: 4, name: '全面发展的个人', desc: '共产主义的"每个人的自由发展"=从现在开始全面发展自己→不做一个"单向度的人」→技术+人文·专业+通识·工作是「生活的第一需要"' }
    ]
}
};
if(typeof knowledgeDataMarx === 'object'){ Object.assign(knowledgeDetails, knowledgeDataMarx);

// ========== 体育（一） 知识详情数据 ==========
var knowledgeDataSport1 = {
// ===== 第一章：体能训练基础 =====
sport1_fitness: { title: '体能训练基础', icon: '💪', course: '体育（一）', courseId: 'sport1',
    desc: '体能训练基础是体育（一）的第一章，帮助你建立科学的训练观念。从热身到力量、耐力、柔韧性再到整理活动，系统掌握体能训练的基本方法——这不仅是为了通过体测，更是为终身体育锻炼打下坚实基础。',
    summaryCard: '体能训练=热身(激活身体)→训练(耐力·力量·柔韧性三大支柱)→整理活动(安全恢复)。热身三阶段：动态拉伸(5min)→专项准备(5min)→神经激活(2min)。耐力训练=长跑是心肺功能提升的最佳途径→遵循渐进负荷原则(每周跑量增加不超过10%)→初学者走跑结合→能边跑边说话=合适强度。力量训练三大王牌动作：①俯卧撑(上肢)→胸大肌·肱三头肌·核心→初学者从跪姿开始→②仰卧起坐(核心)→腹直肌→卷腹对腰椎更友好→③深蹲(下肢)→股四头肌·臀大肌→膝盖不超脚尖·脚跟不离地。柔韧性训练=静态拉伸(运动后)·动态拉伸(运动前)→每个动作保持15-30秒·不痛为止·不弹震。整理活动三步骤：慢跑5分钟→静态拉伸10分钟→放松呼吸2分钟→运动后不要立刻坐下→防止血液淤积。',
    whyLearn: ['体能是一切运动的基础，体能训练课教你如何科学地锻炼身体、避免运动损伤', '大学体育测试（800/1000米、引体向上、立定跳远）都需要体能基础', '掌握正确的热身和整理方法，能让你运动更安全、更高效、更持久'],
    keyPoints: ['热身运动——唤醒身体的正确方式', '耐力训练——长跑与心肺功能提升', '力量训练——俯卧撑、仰卧起坐、深蹲', '柔韧性训练——拉伸与放松', '运动后的整理活动——防止受伤的关键'],
    keyPatterns: ['热身=动态拉伸+专项准备+神经激活（10-15分钟→微微出汗）', '渐进负荷=每周跑量增加不超过10%→避免过度训练', '初学长跑=走跑结合→控制强度→呼吸节奏→循序渐进', '运动后=不要立刻坐下→慢走5分钟→静态拉伸→补充水分'],
    interviewQuestions: ['热身运动为什么不能省略？——热身=激活肌肉+润滑关节+提高心率+唤醒神经系统，不热身直接运动=肌肉和关节处于"冷"状态→容易拉伤扭伤，研究表明热身可以减少运动损伤风险达50%', '为什么长跑会出现"极点"？——极点=跑至400-600米时出现的胸闷、呼吸困难、想放弃的感觉，生理原因是内脏器官的惰性→心肺功能暂时跟不上肌肉的需氧量，坚持2-3分钟→调整呼吸→减慢速度→极度过→进入"第二次呼吸"→越跑越轻松', '力量训练为什么女生也要练？——力量训练≠练成"肌肉女"，女性睾酮水平只有男性的1/10→很难练出大块肌肉，力量训练的好处：增加基础代谢→帮助减脂→增强骨密度→预防骨质疏松→改善体态→提升自信'],
    relations: ['热身运动→长跑/力量训练→运动性能提升→运动损伤预防', '力量训练→深蹲增强下肢力量→立定跳远成绩提升→爆发力增强', '耐力训练→心肺功能提升→800/1000米测试→体质健康达标'],
    examHighlight: '【热身三阶段】动态拉伸→专项准备→神经激活。【耐力训练】走跑结合→控制强度→呼吸节奏→渐进负荷。【力量训练】俯卧撑(上肢)·仰卧起坐(核心)·深蹲(下肢)。【拉伸】运动前动态拉伸·运动后静态拉伸→每个动作15-30秒。【整理活动】慢跑→拉伸→放松呼吸→不要立刻坐下。',
    exampleQuestions: [
        { title: '【例题1】热身运动一般需要多长时间？\nA. 1-2分钟  B. 5-10分钟  C. 10-15分钟  D. 20-30分钟', solutionTitle: '热身运动时长', solutionContent: '答案：C。热身运动一般需要10-15分钟，以身体微微出汗为准。热身三阶段：动态拉伸(5分钟)+专项准备(5分钟)+神经激活(2分钟)。', solutionLink: '' },
        { title: '【例题2】以下关于长跑训练的说法，正确的是？\nA. 初学者应该每天跑10公里  B. 跑步时应该大口喘气  C. 能边跑边说话是合适的强度  D. 跑步时脚跟先着地', solutionTitle: '长跑训练原则', solutionContent: '答案：C。"能边跑边说话"=中等强度，心率控制在(220-年龄)×60%-70%是最适合的。初学者应该从走跑结合开始，循序渐进。A错误→过度训练容易受伤。B错误→应该保持平稳呼吸节奏。D错误→跑步时应该前脚掌或中足着地。', solutionLink: '' },
    ],
    selfTestQuestions: [
        { title: '热身运动的三个主要阶段是什么？', answer: '动态拉伸→专项准备→神经激活。总计10-15分钟，以微微出汗为准。', isCorrect: null },
        { title: '长跑时出现"极点"应该怎么办？', answer: '坚持2-3分钟，调整呼吸（两步一吸两步一呼），适当减慢速度，极点过后会进入"第二次呼吸"，越跑越轻松。', isCorrect: null },
        { title: '运动后为什么不能立刻坐下？', answer: '运动后立即停止→血液淤积在下肢→大脑供血不足→头晕甚至晕倒。应该慢走5分钟，让心血管系统逐渐恢复。', isCorrect: null },
    ],
    knowledgeChain: [
        { step: 1, name: '科学热身', desc: '热身=唤醒身体的第一步→动态拉伸(5min)→专项准备(5min)→神经激活(2min)→微微出汗→10-15分钟' },
        { step: 2, name: '耐力训练', desc: '长跑=心肺功能提升→走跑结合→渐进负荷→控制强度→呼吸节奏(两步一吸·两步一呼)→克服极点→第二次呼吸' },
        { step: 3, name: '力量训练', desc: '俯卧撑(上肢)+仰卧起坐(核心)+深蹲(下肢)→每周2-3次→3组×8-15次→正确动作比数量重要→避免受伤' },
        { step: 4, name: '柔韧拉伸', desc: '运动前动态拉伸→运动后静态拉伸→每个动作保持15-30秒→不弹震→不痛为止→柔韧性=保护关节' },
        { step: 5, name: '科学恢复', desc: '整理活动=慢跑5分钟→静态拉伸10分钟→放松呼吸→补充水分→充足睡眠→恢复=训练的一部分' }
    ]
},

// ===== 第二章：田径基础 =====
sport1_track: { title: '田径基础', icon: '🏃', course: '体育（一）', courseId: 'sport1',
    desc: '田径是运动之母。田径基础章节涵盖短跑技术、中长跑策略、立定跳远和实心球投掷——掌握这些基本技术，不仅帮助你在体测中取得好成绩，更能让你在各类运动中游刃有余。',
    summaryCard: '田径=短跑(速度·爆发力)+中长跑(耐力·策略)+立定跳远(下肢爆发力·协调)+实心球(全身协调发力)。短跑四阶段：起跑(蹲踞式→反应速度)→加速跑(0-30m→身体前倾·高步频)→途中跑(30-80m→高抬腿·大幅度摆臂)→冲刺(最后20m→保持速度·压线)。中长跑核心：体力分配(匀速最省能量)+呼吸节奏(两步一吸·两步一呼)+克服极点+第二次呼吸。立定跳远三阶段：预备(摆臂预摆)→起跳(踝膝髋同时伸展→45°起跳角)→落地(双脚同时·膝盖缓冲·重心前移)。实心球=从下到上发力顺序：蹬地→转髋→送肩→挥臂→拨指→最佳出手角38°-42°→全身协调发力=鞭打动作。',
    whyLearn: ['短跑技术让你在速度类运动项目（足球、篮球、羽毛球）中快人一步', '中长跑策略帮你轻松应对800/1000米测试，不再恐惧长跑', '立定跳远和实心球是体测项目，掌握技术=成绩提升20%+'],
    keyPoints: ['短跑技术（起跑、加速跑、途中跑、冲刺）', '中长跑技术（呼吸节奏、体力分配）', '立定跳远技术（摆臂、起跳、落地）', '实心球投掷技术（出手角度、发力顺序）'],
    keyPatterns: ['短跑=起跑反应快+加速倾身+途中高抬腿+冲刺压线不跳', '中长跑=匀速最省能+两步一吸两步一呼+极点坚持+第二次呼吸', '立定跳远=摆臂幅度大+45°起跳角+空中收腹+落地重心前移', '实心球=从下到上发力+蹬地转髋送肩挥臂拨指+38°-42°出手角'],
    interviewQuestions: ['短跑冲刺时为什么不能跳？——跳起来撞线=速度减慢，因为跳起来需要克服重力，落地时还会减速，正确做法：身体前倾→胸部压线→保持速度直到完全过线。', '中长跑"极点"和"第二次呼吸"是什么？——极点=跑至400-600米时出现的胸闷·呼吸困难，原因是内脏器官惰性跟不上肌肉需氧量，第二次呼吸=极点过后→调整呼吸·坚持→身体适应→越跑越轻松，所以中长跑最关键的是克服极点的那2-3分钟。'],
    relations: ['短跑技术→加速跑→篮球快攻·足球冲刺→速度类运动', '中长跑→呼吸节奏+体力分配→800/1000米测试→心肺耐力', '立定跳远→摆臂+起跳→下肢爆发力→体测成绩→跳跃类运动'],
    examHighlight: '【短跑】起跑反应速度→加速跑(0-30m)→途中跑(高抬腿·大幅度摆臂)→冲刺(压线不跳)。【中长跑】匀速最省能→两步一吸两步一呼→克服极点→第二次呼吸→体力分配：前40%稳·后60%冲。【立定跳远】摆臂幅度→45°起跳角→空中收腹腿前伸→落地缓冲重心前移→不后坐。【实心球】发力顺序：蹬地→转髋→送肩→挥臂→拨指→出手角38°-42°。',
    exampleQuestions: [
        { title: '【例题1】短跑途中跑阶段，正确的摆臂方式是？\nA. 手臂伸直大幅度摆动  B. 手臂弯曲90°前后摆动  C. 手臂下垂不摆动  D. 手臂交叉摆动', solutionTitle: '短跑途中跑技术', solutionContent: '答案：B。短跑途中跑阶段，手臂应弯曲约90°，以肩为轴前后摆动，摆臂幅度大且有力。摆臂的节奏与步频一致，前摆不过身体中线，后摆不过腰。A错误→手臂伸直会降低速度。', solutionLink: '' },
        { title: '【例题2】立定跳远中，落地时身体后仰手撑地，会导致什么？\nA. 成绩有效  B. 成绩无效  C. 成绩加10cm  D. 成绩减10cm', solutionTitle: '立定跳远规则', solutionContent: '答案：B。落地时身体后仰手撑地，成绩无效。测量的是起跳线到最近落地点（脚后跟）的距离，如果手撑地后身体后坐，同样以最近落地点计。正确做法：落地后重心前移，身体向前倒，确保成绩有效。', solutionLink: '' },
    ],
    selfTestQuestions: [
        { title: '短跑分为哪四个阶段？', answer: '起跑、加速跑（0-30m）、途中跑（30-80m）、冲刺（最后20m）。每个阶段技术要点不同，核心是全身协调发力。', isCorrect: null },
        { title: '中长跑最佳体力分配策略是什么？', answer: '匀速跑最省能量。前40%路程保持稳定节奏，后60%逐渐加速，最后100米全力冲刺。不要起跑就冲，那样中后程会跑不动。', isCorrect: null },
    ],
    knowledgeChain: [
        { step: 1, name: '短跑四阶段', desc: '起跑(蹲踞式·反应速度)→加速跑(0-30m·身体前倾·高步频)→途中跑(30-80m·高抬腿·大幅度摆臂)→冲刺(压线不跳)' },
        { step: 2, name: '中长跑策略', desc: '匀速跑最省能量→两步一吸两步一呼→克服极点→第二次呼吸→体力分配：前40%稳·后60%冲→最后100米全力' },
        { step: 3, name: '立定跳远', desc: '摆臂预摆→45°起跳角→踝膝髋同时伸展→空中收腹腿前伸→落地缓冲→重心前移→不后坐→手脚协调' },
        { step: 4, name: '实心球', desc: '预备蓄力→蹬地→转髋→送肩→挥臂→拨指→38°-42°出手角→鞭打动作→全身协调发力→力量从下到上传递' }
    ]
},
// ===== 第三章：球类基础 =====
sport1_ball: { title: '球类基础', icon: '🏀', course: '体育（一）', courseId: 'sport1',
    desc: '球类基础章节带你入门篮球、排球、足球、乒乓球四大球类运动。从基本的运球、传球、垫球到发球、射门、握拍——掌握这些基础技术，让你在体育选修课和课余运动中更加自信，享受团队运动的乐趣。',
    summaryCard: '球类基础=四大球类入门：篮球(运球·传球·投篮手型)+排球(垫球·发球·站位轮转)+足球(传球·停球·射门)+乒乓球(握拍·正手攻球·推挡)。篮球：运球=手指运球·不是手掌拍球→抬头不低头→传球=胸前传球最稳定→击地传球穿越防守→投篮手型=三个90°→蹬地压腕拨指→球后旋。排球：垫球=双手掌根靠拢→手臂伸直形成垫球面→腕关节以上10cm处→缓冲来球→发球=下手发球初学者首选→上手发球力量大→飘球不旋转→站位轮转=6人制→顺时针轮转→二传手固定。足球：传球=脚内侧传球最准确→脚背传球长距离→外脚背变向→停球=缓冲卸力→停球好踢球从容→射门=脚背力量最大→脚内侧推射最精准→头球前额正面顶。乒乓球：握拍=横拍(像握菜刀)vs直拍(像握笔)→初学者建议横拍→正手攻球=蹬地转腰以腰带臂·前臂加速→推挡=借力打力·以快制快。',
    whyLearn: ['球类运动是大学体育选修课的主打内容，掌握基础技术让你选修任何球类都不怕', '球类运动是大学社交的重要方式——篮球、足球、乒乓球是校园里最受欢迎的运动', '球类运动锻炼手眼协调、团队配合和战术思维，是综合素质的体现'],
    keyPoints: ['篮球基础（运球、传球、投篮手型）', '排球基础（垫球、发球、站位轮转）', '足球基础（传球、停球、射门）', '乒乓球基础（握拍、正手攻球、推挡）'],
    keyPatterns: ['运球=手指运球·抬头观察·不低头看球', '投篮手型=三个90°→蹬地→伸臂→压腕→拨指→球后旋', '垫球=手臂伸直→掌根靠拢→缓冲来球→不是打·是控制', '传球=脚内侧最准·脚背最远·外脚背变向→力量适中·方向准确'],
    interviewQuestions: ['排球垫球时手臂为什么不能弯曲？——手臂弯曲=垫球面不稳定→球的方向不可控，伸直手臂形成一个稳定的垫球面→球才能按你的意图弹到想要的位置，垫球不是用手臂"打"球，而是用伸直的手臂"缓冲"来球，控制球的方向和力度。', '乒乓球初学者为什么建议用横拍？——横拍正反手转换灵活→反手技术容易掌握，握拍像握菜刀→自然舒适，直拍反手是弱点→需要更多练习，横拍入门快→适合大学体育课快速上手。'],
    relations: ['篮球运球→手眼协调→体育选修课（篮球）→团队运动', '排球垫球→基础技术→排球选修课→排球比赛→团队配合', '足球传球→足球选修课→校园足球→团队协作'],
    examHighlight: '【篮球】运球(手指运球·抬头)→胸前传球(拇指下压·球旋转)→投篮手型(三个90°·蹬地压腕拨指)。【排球】垫球(手臂伸直·掌根靠拢·腕上10cm)→发球(下手发球稳定·上手发球力量)→轮转(顺时针)。【足球】传球(脚内侧最准·脚背最远)→停球(缓冲卸力)→射门(脚背力量·脚内侧精准)。【乒乓球】横拍(像握菜刀)→正手攻球(蹬地转腰·前臂加速)→推挡(借力打力)。',
    exampleQuestions: [
        { title: '【例题1】篮球投篮时，球最后从哪两个手指拨出？\nA. 大拇指和食指  B. 食指和中指  C. 中指和无名指  D. 无名指和小指', solutionTitle: '投篮手型', solutionContent: '答案：B。投篮时球从食指和中指出手，使球产生后旋。正确手型：投篮手在球下方，辅助手在球侧面，手臂形成三个90°（腕·肘·肩），蹬地→伸臂→压腕→拨指。', solutionLink: '' },
        { title: '【例题2】排球垫球时，正确的击球部位是？\nA. 手掌  B. 手指  C. 腕关节以上10cm处  D. 肘关节', solutionTitle: '排球垫球技术', solutionContent: '答案：C。排球垫球的正确击球点在腕关节以上10cm处，这个位置手臂平坦，能形成稳定的垫球面。手掌击球不稳定，手指击球容易受伤，肘关节击球位置错误。', solutionLink: '' },
    ],
    selfTestQuestions: [
        { title: '篮球投篮的标准手型是什么？', answer: '投篮手在球下方，辅助手在球侧面，手臂形成三个90°（腕·肘·肩），蹬地→伸臂→压腕→拨指，球从食指和中指出手，球后旋。', isCorrect: null },
        { title: '排球垫球时手臂应该保持什么状态？', answer: '手臂伸直，双手掌根靠拢，拇指平行，形成稳定的垫球面，击球点在腕关节以上10cm处，用缓冲控制球，不是用手臂打球。', isCorrect: null },
    ],
    knowledgeChain: [
        { step: 1, name: '篮球', desc: '运球(手指运球·抬头)→胸前传球(拇指下压·球旋转)→投篮手型(三个90°·蹬地压腕拨指)→团队配合' },
        { step: 2, name: '排球', desc: '垫球(手臂伸直·掌根靠拢·腕上10cm)→发球(下手↔上手)→站位轮转(顺时针·6人制)→团队协作' },
        { step: 3, name: '足球', desc: '传球(脚内侧最准·脚背最远)→停球(缓冲卸力)→射门(脚背力量·脚内侧精准)→校园足球' },
        { step: 4, name: '乒乓球', desc: '横拍握法(像握菜刀)→正手攻球(蹬地转腰·前臂加速)→推挡(借力打力·以快制快)→对墙练习' }
    ]
},

// ===== 第四章：身体素质测试与评价 =====
sport1_testing: { title: '身体素质测试与评价', icon: '📊', course: '体育（一）', courseId: 'sport1',
    desc: '身体素质测试与评价是体育（一）的考核核心。了解800/1000米、引体向上/仰卧起坐、坐位体前屈、立定跳远和BMI的测试标准、技巧和训练方法——帮助你科学备考，取得理想的体测成绩，也为终身健康管理提供数据参考。',
    summaryCard: '身体素质测试=全国大学生体质健康测试标准：①800/1000米(心肺耐力)→满分男3分15秒/女3分10秒→策略：匀速跑·克服极点·最后冲刺→②引体向上(男生·上肢力量)→满分21个→动作要领：背部发力·下巴过杠·不摆腿→③仰卧起坐(女生·核心力量)→满分1分钟52个→卷腹替代更安全→④坐位体前屈(柔韧性)→满分男23cm/女24cm→每天拉伸·一个月进步5cm+→⑤立定跳远(下肢爆发力)→满分男270cm/女210cm→摆臂幅度+45°起跳角→⑥BMI(身体质量指数)→正常18.5-23.9→体重÷身高²→不能区分肌肉和脂肪→体脂率更精确。体测=督促锻炼的手段→不是为了考试而训练→是为了健康而锻炼。',
    whyLearn: ['体测是大学体育成绩的重要组成部分，掌握测试技巧和训练方法帮你轻松过关', '了解自己的身体数据（BMI、体脂率、心肺耐力）是终身健康管理的基础', '体测标准是科学锻炼的参考系——知道目标在哪里，才能制定有效的训练计划'],
    keyPoints: ['800/1000米测试——耐力水平的标尺', '引体向上/仰卧起坐——上肢与核心力量', '坐位体前屈——柔韧性的测试', '立定跳远——爆发力的体现', 'BMI与身体成分——了解自己的身体数据'],
    keyPatterns: ['800/1000米=提前1个月备考→每周2-3次→间歇跑→模拟测试→匀速跑策略', '引体向上=从悬垂开始→弹力带辅助→离心下放→每周3次→循序渐进', '坐位体前屈=每天拉伸→保持30秒→测试前充分热身→膝盖不弯曲', 'BMI=体重÷身高²→正常18.5-23.9→肌肉多≠肥胖→体脂率更精确'],
    interviewQuestions: ['800/1000米测试前如何准备？——提前1个月开始备考，每周2-3次跑步训练，从800米开始→每周增加200米→加上间歇跑(400米×3组)，测试前1-2小时吃饭→不要吃太饱→提前30分钟热身→测试后不要立刻停下→慢走5分钟整理活动。', '为什么引体向上越来越多人拉不上去？——现代生活方式→久坐少运动→上肢和背部力量退化，体重增加→引体向上更困难，但引体向上是可以通过训练快速提升的项目→从悬垂开始→弹力带辅助→离心下放→坚持1个月可以看到明显进步。'],
    relations: ['800/1000米→心肺耐力→长跑训练→耐力训练→体质健康测试', '引体向上/仰卧起坐→上肢力量/核心力量→力量训练→体能测试', '坐位体前屈→柔韧性→拉伸训练→运动损伤预防→柔韧性训练', '立定跳远→下肢爆发力→深蹲·跳箱→爆发出力训练→体测成绩'],
    examHighlight: '【800/1000米】匀速跑→克服极点→最后冲刺→体力分配：前40%稳·后60%冲。【引体向上】正手握杠→背部发力→下巴过杠→不摆腿→满分21个。【仰卧起坐】仰卧屈膝→腹部发力→肘触膝→1分钟满分52个。【坐位体前屈】膝盖不弯曲→双臂前伸→满分男23cm/女24cm。【立定跳远】摆臂幅度大→45°起跳角→落地重心前移→满分男270cm/女210cm。【BMI】体重(kg)÷身高²(m²)→正常18.5-23.9。',
    exampleQuestions: [
        { title: '【例题1】大学生体质健康测试中，800/1000米测试男生满分标准大约是多少？\nA. 2分30秒  B. 3分15秒  C. 4分00秒  D. 5分00秒', solutionTitle: '800/1000米测试标准', solutionContent: '答案：B。按照《国家学生体质健康标准》，大学男生1000米满分标准约为3分15秒（各高校略有差异），女生800米满分标准约为3分10秒。及格标准：男生4分30秒左右，女生4分20秒左右。', solutionLink: '' },
        { title: '【例题2】BMI计算公式是什么？\nA. 身高÷体重  B. 体重÷身高  C. 体重(kg)÷身高²(m²)  D. 身高²÷体重', solutionTitle: 'BMI计算公式', solutionContent: '答案：C。BMI=体重(kg)÷身高²(m²)。正常范围18.5-23.9，低于18.5偏瘦，24-27.9超重，≥28肥胖。但BMI不能区分肌肉和脂肪，健身人士BMI可能偏高但体脂率正常。', solutionLink: '' },
    ],
    selfTestQuestions: [
        { title: '800/1000米测试的体力分配策略是什么？', answer: '匀速跑最省能量。前400米保持稳定节奏（45%力），后400米逐渐加速，最后100米全力冲刺。不要起跑就冲，中后程会跑不动。', isCorrect: null },
        { title: 'BMI正常范围是多少？有什么局限性？', answer: 'BMI正常范围18.5-23.9。局限性：不能区分肌肉和脂肪，肌肉多的人BMI可能偏高但体脂率正常，需要结合体脂率、腰围等指标综合评估。', isCorrect: null },
    ],
    knowledgeChain: [
        { step: 1, name: '耐力测试', desc: '800/1000米→匀速跑策略→克服极点→最后冲刺→提前1个月备考→每周2-3次→间歇跑→模拟测试' },
        { step: 2, name: '力量测试', desc: '引体向上(男生)→背部发力→悬垂→弹力带→离心下放→仰卧起坐(女生)→卷腹→平板支撑→核心力量' },
        { step: 3, name: '柔韧测试', desc: '坐位体前屈→每天拉伸→保持30秒→膝盖不弯曲→测试前充分热身→一个月进步5cm+' },
        { step: 4, name: '爆发力测试', desc: '立定跳远→摆臂幅度大→45°起跳角→空中收腹→落地重心前移→深蹲·跳箱训练→记录成绩看到进步' },
        { step: 5, name: '身体数据', desc: 'BMI=体重÷身高²→正常18.5-23.9→体脂率更精确→腰围<90cm(男)/<85cm(女)→了解身体·管理健康' }
    ]
}
};
if(typeof knowledgeDataSport1 === 'object'){ Object.assign(knowledgeDetails, knowledgeDataSport1); }

// ========== 体育（二） 知识详情数据 ==========
var knowledgeDataSport2 = {

// ===== 第一章：专项运动技能提升 =====
sport2_skills: {
    title: '专项运动技能提升',
    icon: '🏀',
    course: '体育（二）',
    courseId: 'sport2',
    desc: '专项运动技能提升是体育（二）的第一章，在体育（一）基础训练之上，带你深入学习篮球、排球、足球、羽毛球和太极拳的进阶技术。从"会玩"到"玩好"，从个人技术到团队战术，让运动真正成为你的终身技能。',
    summaryCard: '专项运动技能=篮球(三步上篮·变向·联防)+排球(上手发球·扣球·拦网)+足球(长传·头球·越位规则)+羽毛球(握拍·高远球·网前球)+太极拳(起势·野马分鬃·白鹤亮翅)→从基础到进阶→从会玩到玩好',
    whyLearn: '体育（一）帮你打下基础，体育（二）带你进阶。专项运动技能不仅让你在球场上更有自信，更重要的是——当你掌握一两项精通的运动技能，你就拥有了一辈子的快乐源泉。工作累了打场球，周末约朋友打羽毛球，退休了打太极拳——运动是陪你最久的朋友。',
    keyPoints: [
        { title: '篮球三步上篮', desc: '一步大、二步小、三步高起跳，右手上篮左脚起跳，左手上篮右脚起跳，节奏是灵魂。' },
        { title: '排球上手飘球', desc: '抛球稳定，手臂后拉鞭打，手掌击球中下部，球不旋转飘晃，破坏对方一传。' },
        { title: '足球越位规则', desc: '传球瞬间接球者比倒数第二名防守队员更靠近对方球门线即为越位，理解越位才能真正看懂足球。' },
        { title: '羽毛球高远球', desc: '侧身架拍，转体引拍，鞭打击球，击球点在右前上方，目的是将球打到对方底线，调动对手。' },
        { title: '太极拳三式', desc: '起势、野马分鬃、白鹤亮翅——缓慢均匀连贯，虚领顶颈、沉肩坠肘，不仅是锻炼更是修身养性。' }
    ],
    keyPatterns: [
        '篮球联防战术：2-3联防（防内线）、3-2联防（防外线），核心是区域分工+轮转补位',
        '排球扣球三步助跑：一小二大三起跳→空中拉臂展腹→挥臂鞭打→手掌包球→高点扣杀',
        '足球长传：脚背内侧踢球，45°角触球，支撑脚指向目标，触球点在球下半部→球后旋高飘',
        '羽毛球握拍：正手=握手式，虎口对拍柄窄面，手指放松，发力瞬间握紧'
    ],
    interviewQuestions: [
        { q: '三步上篮的节奏是什么？', a: '一步大（持球迈出第一步）、二步小（调整重心）、三步高（起跳上篮），右手上篮左脚起跳，左手上篮右脚起跳。' },
        { q: '什么是越位？', a: '进攻方传球瞬间，接球队员比倒数第二名防守队员更靠近对方球门线即为越位。越位位置本身不犯规，参与进攻才犯规。' },
        { q: '排球上手发球与下手发球的区别？', a: '下手发球稳定简单适合初学者；上手发球力量大速度快，可以发飘球，破坏对方一传效果更好。' }
    ],
    relations: ['羽毛球高远球技术中"鞭打"发力与排球扣球有相似之处，都是全身协调发力从脚传到手。', '太极拳的"上下相随"理念与篮球的全身协调运球异曲同工，都强调身体的整体性。'],
    examHighlight: '期末考试重点考察1-2项专项技术动作的规范性和连贯性。三步上篮的走步判断、越位规则的场景判断、太极拳三式的动作规范性是常考内容。动作的规范比力量更重要。',
    exampleQuestions: [
        { type: '操作题', q: '演示三步上篮完整动作（可慢速），说明每一步的要领。', a: '持球第一步跨大步，第二步小步调整，第三步高跳上篮。注意不出现走步（多走一步），起跳腿与上篮手的配合。' },
        { type: '判断题', q: '进攻队员站在越位位置就犯规。', a: '错。越位位置本身不犯规，只有在传球瞬间该队员参与进攻才被判越位犯规。' },
        { type: '简答题', q: '太极拳二十四式第一节包含哪几个动作？', a: '起势→野马分鬃（左）→野马分鬃（右）→白鹤亮翅。动作要点：缓慢均匀连贯，沉肩坠肘，含胸拔背。' }
    ],
    selfTestQuestions: ['三步上篮如何避免走步？', '排球扣球的三步助跑节奏是什么？', '足球越位规则的核心判断条件是什么？', '羽毛球高远球的目的是什么？'],
    knowledgeChain: '专项运动技能=从基础到进阶→篮球·排球·足球·羽毛球·太极拳→不仅是体育考试内容→更是终身运动爱好的起点→掌握一两项精通的运动→拥有高质量的生活→运动是陪你最久的朋友'
},

// ===== 第二章：体质测试与自我评估 =====
sport2_testing: {
    title: '体质测试与自我评估',
    icon: '📊',
    course: '体育（二）',
    courseId: 'sport2',
    desc: '体质测试与自我评估是体育（二）的第二章，系统讲解800/1000米、50米跑、坐位体前屈、肺活量等体质测试项目的训练方法和评分标准，帮助你了解自己的身体状况，有针对性地提升体能水平。',
    summaryCard: '体质测试=800/1000米(20分)+50米跑(20分)+坐位体前屈+肺活量+评分标准解读→8项测试120分满分→60分及格90分优秀→科学训练=成绩稳步提升',
    whyLearn: '体质测试不只是为了拿到体育课那几个学分——它是一年一度的"身体体检"。通过了解评分标准和训练方法，你能精准找到自己的短板，制定科学的提升计划。更重要的是，体质测试数据是你大学四年身体素质变化的记录，毕业时回头看——你会感谢坚持锻炼的自己。',
    keyPoints: [
        { title: '800/1000米专项训练', desc: '每周3次：间歇跑（200米×8组）→耐力跑（3000米慢跑）→计时跑（模拟体测），8周系统训练效果显著。' },
        { title: '50米爆发力训练', desc: '起跑反应练习+上坡跑+深蹲弓步跳+高抬腿+核心训练，技术占0.5秒、体能占0.5秒。' },
        { title: '坐位体前屈提升', desc: 'PNF拉伸法最有效：收缩-放松-再拉伸。每天坚持10分钟拉伸，一个月进步5-10cm。' },
        { title: '肺活量训练', desc: '腹式呼吸+缩唇呼吸+憋气训练+游泳+吹气球，肺活量不是固定的，呼吸肌可以通过训练增强。' },
        { title: '评分标准解读', desc: 'BMI和肺活量各15分，50米和长跑各20分，长跑和50米是拉开分数的关键，满分120分。' }
    ],
    keyPatterns: [
        '800/1000米体力分配：起跑前200米70%速度→途中匀速呼吸（两步一吸两步一呼）→最后200米加速→最后100米冲刺',
        '50米成绩=技术0.5秒+体能0.5秒：起跑反应快→身体前倾高步频→途中高抬腿摆臂→冲刺压线',
        '坐位体前屈：PNF拉伸法=收缩-放松-再拉伸，效果优于单纯静态拉伸'
    ],
    interviewQuestions: [
        { q: '如何有效提升800/1000米成绩？', a: '每周三次系统训练：间歇跑提升速度耐力、耐力跑提升心肺基础、计时跑模拟实战。配合合理的体力分配策略，8周系统训练可显著提升。' },
        { q: '体质测试总共多少分？多少分及格？', a: '总分120分（含加分项），60分及格，90分优秀。8个项目：BMI(15)、肺活量(15)、50米(20)、坐位体前屈(10)、立定跳远(10)、引体向上/仰卧起坐(10)、800/1000米(20)，加分项另计。' },
        { q: '50米跑怎么练效果最好？', a: '针对性的爆发力训练：起跑反应练习、上坡跑抗阻力跑、下肢力量训练（深蹲弓步跳）、核心训练（平板支撑）、速度耐力（30米×6组）。' }
    ],
    relations: ['肺活量与800/1000米成绩高度相关：肺活量越大→供氧能力越强→耐力越好→长跑成绩越好。', '坐位体前屈进步最快，每天10分钟拉伸一个月就能看到明显效果，是所有体测项目里"性价比"最高的。'],
    examHighlight: '体育（二）期末考试包含体质测试环节，成绩直接计入体育课总评。800/1000米和50米各占20分，是最拉分的两个项目。平时训练积累决定最终成绩，临时抱佛脚不管用。',
    exampleQuestions: [
        { type: '选择题', q: '体质测试总分120分中，800/1000米占多少分？', option: 'A.10分 B.15分 C.20分 D.25分', a: 'C.20分，与50米跑并列占比最高。' },
        { type: '简答题', q: '简述800/1000米测试的体力分配策略。', a: '起跑前200米控制在70%速度→途中跑保持匀速（鼻吸口呼）→两步一吸两步一呼→400-600米处克服"极点"→最后200米逐渐加速→最后100米全力冲刺。' },
        { type: '判断题', q: '坐位体前屈测试时膝盖弯曲不会影响成绩。', a: '错。测试要求双腿伸直，膝盖弯曲会导致测量结果不准确，成绩无效。' }
    ],
    selfTestQuestions: ['你的体质测试哪个项目最薄弱？', '体测前一周应该如何准备？', '肺活量可以通过训练提升吗？', '50米跑起跑时为什么不能抬头过早？'],
    knowledgeChain: '体质测试=身体年度体检→了解自己的强项和短板→科学训练补齐短板→体测成绩提升→身体素质增强→养成终身锻炼习惯→健康的身体是学习和工作的基础'
},

// ===== 第三章：运动安全与急救 =====
sport2_safety: {
    title: '运动安全与急救',
    icon: '🏥',
    course: '体育（二）',
    courseId: 'sport2',
    desc: '运动安全与急救是体育（二）的第三章，学习常见运动损伤的识别与处理、RICE急救原则、心肺复苏（CPR）操作、中暑预防急救、运动中突发疾病应对等关键知识——这些技能不仅在运动场上能用，更能在关键时刻挽救生命。',
    summaryCard: '运动安全体系=损伤识别(扭伤·拉伤·挫伤)→RICE紧急处理(休息·冰敷·加压·抬高)→CPR心肺复苏+AED→中暑急救→突发疾病应对→防患于未然→安全运动一生',
    whyLearn: '运动损伤和突发状况是运动中不可避免的风险。学会正确的处理方法，小伤不会变大伤；学会CPR，关键时刻能救人一命。这些急救技能会伴随你一生——不仅在运动场上，更在生活中、工作中。当有一天你因为学了CPR而救了身边的人，你会感谢这堂课。',
    keyPoints: [
        { title: '常见损伤类型', desc: '扭伤=关节韧带损伤（最常见踝关节），拉伤=肌肉或肌腱过度拉伸，挫伤=软组织受撞击。了解机制是预防的第一步。' },
        { title: 'RICE处理原则', desc: 'R=休息停止运动、I=冰敷（每次15-20分钟，48小时内）、C=加压包扎（弹性绷带松紧适度）、E=抬高（高于心脏水平），伤后48小时内是黄金处理期。' },
        { title: 'CPR心肺复苏', desc: 'CAB流程：胸外按压（深度5-6cm，频率100-120次/分）→开放气道（仰头抬颏法）→人工呼吸（按压呼吸比30:2），配合AED使用效果倍增。' },
        { title: '中暑急救', desc: '重度中暑（热射病）病死率高，急救：移至阴凉处→冷水擦拭全身→扇风散热→补充淡盐水→意识不清侧卧并拨打120。' },
        { title: '突发疾病应对', desc: '运动性哮喘：停止运动→坐位→使用支气管扩张剂→缓慢深呼吸。低血糖：停止运动→补充糖分（糖块、含糖饮料）→10-15分钟缓解。' }
    ],
    keyPatterns: [
        'RICE原则记忆口诀：(Rest)休息·(Ice)冰敷·(Compression)加压·(Elevation)抬高，伤后48小时内执行，不可热敷不可揉搓。',
        'CPR胸外按压"三要素"：位置=两乳头连线中点，深度=5-6cm，频率=100-120次/分。按压:呼吸=30:2。',
        '中暑预防三字经：避中午、多喝水、穿透气、有不适、立刻停。'
    ],
    interviewQuestions: [
        { q: '脚踝扭伤后应该怎么做？', a: '立即执行RICE原则：停止运动（Rest），冰敷15-20分钟每2小时一次（Ice），弹性绷带加压包扎（Compression），抬高脚踝高于心脏水平（Elevation）。48小时内不可热敷、不揉搓，48小时后根据肿胀情况逐步康复。' },
        { q: 'CPR胸外按压的频率和深度是多少？', a: '频率100-120次/分钟，深度5-6厘米。按压位置在两乳头连线中点（胸骨中下段）。每30次按压后进行2次人工呼吸（30:2）。' },
        { q: '有人运动时突然头晕出冷汗，可能是什么问题？', a: '很可能是低血糖反应。立即停止运动，坐下或躺下，补充糖分（糖块、巧克力或含糖饮料），通常10-15分钟可以缓解。如果意识不清，应侧卧保持呼吸道通畅并拨打120。' }
    ],
    relations: ['RICE原则是处理扭伤拉伤的国际标准，与中医的"冷敷消肿"理念一致；伤后48小时内的正确处理直接影响恢复速度和预后效果。', 'CPR技能与AED配合使用——现代急救体系中CPR维持生命，AED恢复心律，两者结合使院外心脏骤停生存率从不到5%提升到30%以上。'],
    examHighlight: '运动安全与急救是体育（二）期末笔试部分的重点章节。RICE四个步骤的含义和具体操作、CPR按压频率和深度、中暑的三级分类和处理是高频考点。可能考核形式：选择题+简答题+情景判断题。',
    exampleQuestions: [
        { type: '选择题', q: '急性踝关节扭伤后48小时内，以下哪种处理是错误的？', option: 'A.冰敷 B.加压包扎 C.热敷 D.抬高患肢', a: 'C.热敷。急性期（48小时内）应冰敷收缩血管减少出血，热敷会加重肿胀出血。48小时后可热敷促进血液循环。' },
        { type: '简答题', q: '简述中暑的三级分类及各阶段的处理要点。', a: '①先兆中暑：头晕口渴多汗→移至阴凉处休息补水。②轻度中暑：体温>38°C面色潮红→冷水擦拭+扇风+淡盐水。③重度中暑（热射病）：体温>40°C皮肤干热无汗意识模糊→立即冷水全身降温+拨打120+侧卧。' },
        { type: '操作题', q: '演示CPR胸外按压的操作要点（在模拟人上）。', a: '双手掌根重叠→手臂伸直不弯曲→身体前倾用上身力量垂直下压→深度5-6cm→频率100-120次/分→按压后让胸廓完全回弹→尽量减少按压中断。' }
    ],
    selfTestQuestions: ['RICE四个字母分别代表什么？', 'CPR的按压与呼吸比例是多少？', '中暑和一般头晕有什么区别？', 'AED是什么？如何使用？'],
    knowledgeChain: '运动安全=运动损伤识别→RICE紧急处理→急救技能(CPR+AED)→中暑与突发疾病应对→保护自己→帮助他人→急救技能是终身的责任→会急救的人让运动更安全→让社会更温暖'
},

// ===== 第四章：健康生活方式 =====
sport2_health: {
    title: '健康生活方式',
    icon: '🍎',
    course: '体育（二）',
    courseId: 'sport2',
    desc: '健康生活方式是体育（二）的第四章，系统学习运动营养、睡眠恢复、体态矫正和运动处方制定——这是体育课从"教你练"到"教你会练会吃会休息"的关键一步，帮你建立起终身受益的健康生活体系。',
    summaryCard: '健康生活方式=运动营养(三大营养素+补水)→睡眠恢复(黄金8小时)→体态矫正(驼背·骨盆前倾矫正)→运动处方(FITT-VP原则)→从被动锻炼到主动规划→终身体育的钥匙',
    whyLearn: '运动只是健康生活的一部分。如果只练不吃好、只练不睡好、只练不管体态，效果大打折扣。体育（二）的最后一章帮你建立完整的健康观——合理膳食为运动提供燃料，优质睡眠为身体修复争取时间，正确体态让运动更高效也更安全，运动处方让你成为自己的"私人教练"。这门课结束了，但你的健康生活才刚刚开始。',
    keyPoints: [
        { title: '运动营养', desc: '碳水=主要燃料，蛋白质=修复原料（每kg体重1.2-1.6g/天），脂肪=耐力备用能源。训练后30分钟内是营养补充"黄金窗口"。运动中每15-20分钟补水150-200ml。' },
        { title: '睡眠与恢复', desc: '深度睡眠时生长激素大量分泌→肌肉修复和身体重建的高峰期。睡眠<6小时，运动损伤风险增加1.7倍。23:00前入睡，保证7-8小时。' },
        { title: '体态矫正', desc: '上交叉综合征（圆肩驼背头前伸）：肩胛骨收紧+靠墙站"五点一线"+坐姿调整。骨盆前倾：髂腰肌拉伸+臀桥+平板支撑。每天15分钟，一个月见效。' },
        { title: '运动处方', desc: 'FITT-VP原则：频率(3-5次/周)、强度((220-年龄)×60%-70%)、时间(30-60分钟)、类型(有氧+力量+柔韧)、总量、进阶。为自己定制科学的锻炼计划。' }
    ],
    keyPatterns: [
        '运动营养黄金法则：训练前2小时补充低GI碳水（全麦面包·燕麦）；训练后30分钟补充高GI碳水+蛋白质（水果·牛奶·鸡蛋）。',
        '体态矫正=每天15分钟：驼背→靠墙站"五点一线"；骨盆前倾→髂腰肌拉伸+臀桥+平板支撑。',
        'FITT-VP运动处方：像医生开药方一样制定运动计划，根据个人目标（减重·增肌·提高耐力）调整参数，定期评估更新。'
    ],
    interviewQuestions: [
        { q: '运动后多久内吃东西最有利于恢复？', a: '训练后30分钟内是营养补充的"黄金窗口"，此时补充蛋白质+碳水化合物（如牛奶+香蕉），可以最大化肌肉修复和糖原补充效果。' },
        { q: '大学生长时间看手机导致驼背，怎么改善？', a: '①靠墙站"五点一线"（枕骨·肩胛骨·臀部·小腿肚·脚跟贴墙）每天5分钟。②弹力带划船强化背部。③坐姿调整：屏幕与视线平齐。④颈深屈肌训练：下巴后缩动作。⑤每45分钟起身活动。坚持一个月明显改善。' },
        { q: '运动处方中的FITT分别代表什么？', a: 'F=Frequency频率（每周3-5次）、I=Intensity强度（用心率监测，中等强度=(220-年龄)×60%-70%）、T=Time时间（每次30-60分钟）、T=Type类型（有氧+力量+柔韧性训练）。' }
    ],
    relations: ['运动营养与运动恢复相辅相成：正确的营养补充+充足的睡眠=恢复最大化=训练效果最大化。三者缺一不可。', '体态矫正与运动安全密切相关：不良体态（驼背、骨盆前倾）改变身体力学结构，增加运动损伤风险。矫正体态是安全运动的前提。'],
    examHighlight: '健康生活方式是体育（二）理论考试的重点章节。三大营养素的运动功能、运动后补水原则、FITT-VP原则的具体含义、体态矫正的动作名称和要领是高频考点。可能考核形式：选择题+填空题+简答题+实践题（为自己制定一份运动处方）。',
    exampleQuestions: [
        { type: '选择题', q: '运动训练后补充营养的"黄金窗口"是？', option: 'A.训练后1小时内 B.训练后30分钟内 C.训练后2小时内 D.训练前30分钟', a: 'B.训练后30分钟内。此时补充蛋白质和碳水化合物，效果最佳。' },
        { type: '简答题', q: '为自己制定一份大学期间的周运动计划（按FITT-VP原则）。', a: '频率：每周4次；强度：中等心率（128-144次/分，以20岁计算）；时间：每次45分钟；类型：周一跑步30分钟+拉伸15分钟、周三篮球45分钟、周五力量训练（俯卧撑/深蹲）30分钟+拉伸15分钟、周六羽毛球45分钟。定期记录评估，每月调整计划。' },
        { type: '判断题', q: '运动饮料任何时候都可以代替水。', a: '错。运动饮料含糖和电解质，只有在运动超过1小时或大量出汗时才需要。日常和短时间运动喝水即可，运动饮料过多摄入反而增加热量。' }
    ],
    selfTestQuestions: ['你的三大营养素摄入均衡吗？', '你每晚睡几小时？是否23:00前入睡？', '检查自己的站姿：是否有圆肩驼背或骨盆前倾？', '为自己制定一个月的运动计划（FITT-VP格式）。'],
    knowledgeChain: '健康生活=运动锻炼+合理营养+充足睡眠+正确体态+科学计划→从体育课到生活→从"要我练"到"我要练"→终身体育习惯→健康是最大的财富→体育（二）结课=终身健康生活的新起点'
}

};

if(typeof knowledgeDataSport2 === 'object'){ Object.assign(knowledgeDetails, knowledgeDataSport2); }

// ========== 体育（三） 知识详情数据 ==========
var knowledgeDataSport3 = {
    // ===== 第一章：专项技术提升 =====
    sport3_technique: {
        title: '专项技术提升',
        icon: '🏀',
        course: '体育（三）',
        courseId: 'sport3',
        desc: '专项技术提升是体育（三）的第一章，在大二上学期，学生根据兴趣选择专项运动项目进行深入学习。本章涵盖篮球、足球、羽毛球、乒乓球和网球五大专项的核心技术提升，从跳投、盘带过人到扣杀和弧圈球，帮助你从"会打"到"打得好"的质变。',
        summaryCard: {
            title: '本章核心总结',
            points: [
                '篮球专项：跳投技术（BEEF原则）→突破上篮→挡拆配合，从个人技术到赛场实战',
                '足球专项：盘带过人（节奏变化+假动作）→弧线球射门→角球战术，提升比赛影响力',
                '羽毛球专项：扣杀技术（鞭打击球）→网前小球（精细控制）→后场高远球，全面技术升级',
                '乒乓球专项：弧圈球（摩擦+发力）→发球抢攻→削球防守，掌握核心进攻技术',
                '网球基础：正手击球→反手击球→发球技术，从零基础到能打比赛'
            ]
        },
        whyLearn: '大二体育课的最大变化是"选专项"——不再是所有人练同样的内容，而是根据自己的兴趣选择篮球、足球、羽毛球等专项深入学习。这是从"体育课"到"运动爱好"的转折点。专项技术提升意味着你不再满足于"会打"，而是开始追求"打得漂亮"。',
        keyPoints: [
            { title: '跳投技术', content: 'BEEF原则：Balance（平衡）→Eyes（瞄准）→Elbow（肘部）→Follow-through（跟随）。接球站稳→屈膝→起跳→最高点出手→手指拨球→手腕跟随→双脚同时落地。常见错误：起跳前走步、起跳不充分、出手点过低。' },
            { title: '盘带过人', content: '脚内侧、脚外侧交替触球，重心低、身体前倾，节奏变化（快慢结合）。常见过人动作：踩单车、马赛回旋、油炸丸子。核心：身体假动作+球的方向变化。过人后第一时间加速摆脱。' },
            { title: '扣杀技术', content: '侧身架拍→转体引拍→在空中最高点鞭打击球→拍面下压→手腕内旋发力→落地时屈膝缓冲。杀球种类：正手杀球、头顶杀球、点杀（轻杀）。常见错误：击球点太低、手腕没有内旋。' },
            { title: '弧圈球', content: '前冲弧圈球（速度快、弧线低）、加转弧圈球（旋转强、弧线高）、侧旋弧圈球（带侧旋）。动作要领：引拍至身体右后下方→转腰→蹬地→挥臂→摩擦球的中上部→重心前移。核心是摩擦+发力+节奏。' },
            { title: '网球发球', content: '侧身站位→抛球（手臂伸直上抛）→引拍→"挠背"动作→挥拍击球→最高点击球→随挥完成。发球种类：平击发球（速度快）、上旋发球（过网高）、侧旋发球（弧线变化）。常见错误：抛球不稳、击球点太低。' }
        ],
        keyPatterns: [
            { name: 'BEEF投篮原则', desc: 'Balance（平衡）→Eyes（瞄准篮筐）→Elbow（肘关节内收）→Follow-through（投篮跟随动作，手指指向篮筐）。这是篮球投篮的黄金法则，适用于跳投和罚球。' },
            { name: '鞭打发力原理', desc: '羽毛球扣杀和排球扣球都用到鞭打原理——身体像鞭子一样从近端到远端依次发力：转体→肩→肘→腕→拍头/手掌。核心是力量的传导链，越放松越有力。' },
            { name: '弧圈球摩擦原理', desc: '弧圈球不是撞击球，而是摩擦球。胶皮与球的高速摩擦产生强烈旋转，使球在飞行中受马格努斯效应产生弧线。前冲弧圈球摩擦球的中上部，加转弧圈球摩擦球的中部。' }
        ],
        interviewQuestions: [
            { q: '跳投和原地投篮的核心区别是什么？', a: '跳投是在空中最高点出手，利用起跳的上升力增加出手高度，使防守者更难封盖。BEEF原则同样适用，但跳投多了起跳时机和空中平衡的要求。' },
            { q: '弧圈球和前冲弧圈球的区别是什么？', a: '前冲弧圈球速度快、弧线低，摩擦球的中上部；加转弧圈球旋转强、弧线高，摩擦球的中部。前冲弧圈球威胁更大，但加转弧圈球更稳定。' }
        ],
        relations: [
            { name: '体育（二）篮球进阶', desc: '三步上篮、变向运球是篮球专项突破上篮和挡拆配合的基础', link: 'trace_sport2_basketball' },
            { name: '体育（一）篮球基础', desc: '运球、传球、投篮是跳投技术的先修内容', link: 'trace_sport1_basketball' },
            { name: '体育（二）羽毛球基础', desc: '握拍、高远球、网前球是扣杀技术和网前小球的基础', link: 'trace_sport2_badminton' }
        ],
        examHighlight: '期末考核=专项技术展示+小型比赛表现。篮球专项考核跳投命中率（10中5及格）、挡拆配合实战；足球考核盘带绕桩+射门；羽毛球考核扣杀动作规范性+比赛。',
        exampleQuestions: [
            { type: '单选题', question: '跳投的BEEF原则中，E代表什么？', options: ['A. Elbow（肘部）', 'B. Energy（能量）', 'C. Eye（眼睛）', 'D. End（结束）'], answer: 'C', analysis: 'BEEF原则：Balance（平衡）、Eyes（眼睛瞄准篮筐）、Elbow（肘部内收）、Follow-through（投篮跟随动作）。' },
            { type: '单选题', question: '弧圈球的核心技术是？', options: ['A. 撞击球', 'B. 摩擦球', 'C. 推球', 'D. 挡球'], answer: 'B', analysis: '弧圈球不是撞击球，而是利用胶皮与球的高速摩擦产生强烈旋转，使球在飞行中产生弧线。' }
        ],
        selfTestQuestions: [
            { q: '说明跳投BEEF原则的四个要素及其含义', a: 'B=Balance（双脚站稳、身体平衡），E=Eyes（眼睛瞄准篮筐），E=Elbow（肘关节内收、指向篮筐），F=Follow-through（投篮跟随动作、手指指向篮筐）。' },
            { q: '简述羽毛球扣杀的鞭打发力原理', a: '鞭打发力原理：身体像鞭子一样从近端到远端依次发力——转体→肩→肘→腕→拍头，力量层层传导，最后在拍头释放。越放松越有力，僵硬则力量传导不畅。' }
        ],
        knowledgeChain: [
            { name: '从体育课到运动爱好', desc: '大二选专项是大一体育课的延续和深化，从"必修体能"到"选修兴趣"，体育从任务变成爱好。', links: ['trace_sport1_basketball', 'trace_sport2_basketball'] },
            { name: '专项技术→战术素养', desc: '技术是战术的基础，跳投、盘带、扣杀这些技术只有在战术配合中才能发挥最大威力。', links: ['trace_sport3_btactics'] },
            { name: '专项运动→终身锻炼', desc: '掌握一项专项运动技能，相当于获得了一项终身受益的运动爱好，让锻炼不再枯燥。', links: ['trace_sport3_core'] }
        ]
    },

    // ===== 第二章：战术配合与团队协作 =====
    sport3_tactics: {
        title: '战术配合与团队协作',
        icon: '🤝',
        course: '体育（三）',
        courseId: 'sport3',
        desc: '战术配合与团队协作是体育（三）的第二章，从个人技术走向团队协作。本章深入讲解篮球、足球、排球和双打项目的战术体系——快攻、联防、442阵型、越位陷阱、双打轮转，让你理解"为什么五个普通人能打赢五个天才"——因为战术。',
        summaryCard: {
            title: '本章核心总结',
            points: [
                '篮球战术：快攻（防守反击的得分利器）→联防（区域防守体系）→人盯人防守，战术执行力决定胜负',
                '足球战术：442阵型（经典攻守平衡）→433阵型（现代进攻主流）→越位陷阱（防守战术的高级应用）',
                '排球战术：中一二（基本进攻阵型）→边一二（进阶进攻阵型）→后排进攻（立体化进攻），排球不只是垫来垫去',
                '双打配合：羽毛球/乒乓球双打的站位（前后站位和平行站位）与轮转换位，双打看配合不只看技术',
                '战术沟通：简洁清晰的口令+手势眼神+正向鼓励，好的沟通是球场上的第六人'
            ]
        },
        whyLearn: '技术是个人能力，战术是团队智慧。篮球场上五个技术全面的人，如果没有战术配合，可能打不过五个技术一般但战术素养好的人。战术不是死记硬背的套路，而是理解比赛、阅读比赛、用脑子打球。战术配合也是团队协作能力的训练——在赛场上学会了配合，在学习和工作中也受益。',
        keyPoints: [
            { title: '篮球快攻', content: '抢到防守篮板→第一时间长传给快下的队友→以多打少→快速得分。快攻三要素：速度、传球、跑位。常见快攻站位：三线快攻（左中右三条线齐头并进）。快攻口诀：抢到篮板→转身→长传→快下→上篮。' },
            { title: '442阵型', content: '4后卫+4中场+2前锋。中场可平行站位或菱形站位。优势：攻守平衡、中场控制力强。劣势：边路可能被突破。适合稳扎稳打的球队。代表人物：弗格森的曼联。' },
            { title: '中一二阵型', content: '二传手站在3号位（中间），前排两名攻手在4号位和2号位，二传分别向两侧传球。优势：简单稳定、容易上手。劣势：进攻点少容易被拦。适合初学者入门。' },
            { title: '双打轮转', content: '羽毛球双打：进攻站位（前后站位）→一人前场封网一人后场扣杀。防守站位（平行站位）→两人各守半边。攻防转换时从平行到前后轮转。轮转时机：主动进攻时。乒乓球双打：一人一板交替击球，击球后迅速让位。' },
            { title: '战术沟通', content: '篮球口令："左边、右边、换防、我来、篮板"。足球口令："身后、换位、回传、直塞"。排球口令："我来、出界、吊球、快攻"。沟通原则：简洁、清晰、及时、正向。避免指责队友，多用"我们"少用"你"。' }
        ],
        keyPatterns: [
            { name: '快攻三线站位', desc: '快攻时左中右三条线齐头并进，持球人走中路，两侧队友拉开接应。防守方无法同时防守三条线，创造以多打少的机会。核心是跑位时机和传球选择。' },
            { name: '越位陷阱', desc: '防守方在进攻方传球瞬间统一快速前压，让进攻方接球队员落入越位位置。关键是全队步伐一致，一人慢了就失败。破解方法：反越位跑位——在传球瞬间精准启动。' },
            { name: '前后站位轮转', desc: '羽毛球双打从防守（平行站位）转为进攻（前后站位）的时机：当一方主动起高球或挑球到对方后场时，立即轮转。前场队员后退到后场准备扣杀，后场队员前移准备封网。' }
        ],
        interviewQuestions: [
            { q: '442阵型和433阵型各有什么优缺点？', a: '442阵型攻守平衡、中场控制力强，但边路可能被突破；433阵型进攻火力猛、边路威胁大，但中场人数少防守压力大。442适合稳扎稳打的球队，433适合崇尚进攻的球队。' },
            { q: '羽毛球双打什么时候应该前后站位？什么时候应该平行站位？', a: '进攻时采用前后站位（一人后场扣杀一人前场封网），防守时采用平行站位（两人各守半边）。攻防转换时根据球权变化及时轮转。' }
        ],
        relations: [
            { name: '体育（二）篮球进阶', desc: '联防战术是篮球战术的核心内容，以体育（二）学习的联防为基础进一步深化', link: 'trace_sport2_basketball' },
            { name: '体育（二）足球进阶', desc: '越位规则是足球战术中越位陷阱的理论基础', link: 'trace_sport2_football' },
            { name: '体育（二）排球进阶', desc: '扣球、拦网技术是排球战术配合的基础', link: 'trace_sport2_volleyball' }
        ],
        examHighlight: '期末考核=战术理解+实战应用。篮球考核3对3比赛中的战术执行；足球考核阵型理解+实战位置感；排球考核6人制比赛中的战术配合。',
        exampleQuestions: [
            { type: '单选题', question: '以下哪个不是篮球快攻的三要素？', options: ['A. 速度', 'B. 传球', 'C. 投篮', 'D. 跑位'], answer: 'C', analysis: '篮球快攻三要素：速度、传球、跑位。投篮是快攻的终结手段，但不是三要素之一。' },
            { type: '单选题', question: '442阵型中，4-4-2分别代表什么？', options: ['A. 4后卫4中场2前锋', 'B. 4前锋4中场2后卫', 'C. 4后卫4前锋2中场', 'D. 4中场4前锋2后卫'], answer: 'A', analysis: '442阵型按照后卫-中场-前锋的顺序：4后卫+4中场+2前锋。' }
        ],
        selfTestQuestions: [
            { q: '简述篮球快攻的三要素和基本流程', a: '快攻三要素：速度、传球、跑位。基本流程：抢到防守篮板→第一时间长传给快下的队友→以多打少→快速得分。三线快攻是常见快攻站位。' },
            { q: '说明羽毛球双打的前后站位和平行站位的使用时机', a: '进攻时采用前后站位（一人后场扣杀一人前场封网），防守时采用平行站位（两人各守半边）。攻防转换时根据球权变化及时轮转——当己方主动进攻时从平行轮转为前后站位。' }
        ],
        knowledgeChain: [
            { name: '个人技术→战术体系', desc: '跳投、盘带、扣杀等技术只有在战术框架下才能发挥最大威力，单打独斗的时代已经过去了。', links: ['trace_sport3_technique'] },
            { name: '战术素养→团队协作', desc: '战术配合的本质是团队协作——在赛场上学会了配合，在学习和工作中也同样受益。', links: ['trace_sport3_comm'] },
            { name: '战术理解→裁判规则', desc: '理解战术的前提是理解规则，越位规则、犯规规则都是战术制定和执行的边界条件。', links: ['trace_sport3_rules'] }
        ]
    },

    // ===== 第三章：裁判规则与比赛组织 =====
    sport3_rules: {
        title: '裁判规则与比赛组织',
        icon: '📋',
        course: '体育（三）',
        courseId: 'sport3',
        desc: '裁判规则与比赛组织是体育（三）的第三章，从运动员视角切换到裁判和组织者视角。本章涵盖篮球裁判手势、足球越位规则与红黄牌、小球类计分规则以及小型比赛的组织流程，让你不仅会打球，更会看球、裁判球、组织球赛。',
        summaryCard: {
            title: '本章核心总结',
            points: [
                '篮球裁判手势：得分手势（1分/2分/3分）→犯规手势（打手/推人/阻挡/走步）→违例手势，裁判手势是比赛的无声语言',
                '足球越位规则：越位条件（传球瞬间接球队员比倒数第二名防守队员更靠近球门线）→不存在越位的情况（球门球/界外球/角球/本方半场）→越位陷阱与反越位',
                '小球类计分规则：羽毛球3局2胜21分每球得分制→乒乓球11分制→发球规则（拍面低于手腕/垂直上抛/无遮挡）',
                '小型比赛组织：抽签分组（种子选手+随机抽签）→赛程表设计（时间+场地+对阵）→计分方法（胜3分平1分负0分）',
                '体育精神：尊重对手（赛前赛后握手）→尊重裁判（接受判罚）→尊重观众（文明观赛）→体育精神是终身的品格教育'
            ]
        },
        whyLearn: '会打球的人很多，会裁判比赛的人很少。裁判规则的作用不只是吹哨——理解规则能让你更聪明地打球。知道什么是犯规，你才能在比赛中避免犯规；知道越位规则，你才能设计反越位战术。组织比赛更是综合能力的体现——从抽签到赛程表，从计分到颁奖，这是管理能力的训练。',
        keyPoints: [
            { title: '篮球裁判手势', content: '得分手势：1分（1指）、2分（2指）、3分（3指）。犯规手势：打手（击腕）、推人（双手前推）、阻挡（双手叉腰）、走步（双手转拳）。违例手势：二次运球（双手拍打）、回场（手指向后指）。手势系统是裁判员、记录台、运动员之间的沟通桥梁。' },
            { title: '足球越位规则', content: '进攻方传球瞬间，接球队员比倒数第二名防守队员更靠近对方球门线即为越位。越位位置本身不犯规，参与进攻才犯规。不存在越位的情况：球门球、界外球、角球、在本方半场接球。越位判罚：间接任意球。' },
            { title: '红黄牌体系', content: '黄牌=警告（危险动作、战术犯规、拖延时间、不尊重裁判）。红牌=罚下（严重犯规、暴力行为、故意手球、辱骂裁判、两张黄牌=一张红牌）。红牌罚下后球队少一人作战。红黄牌的目的：保护球员安全、维护比赛纪律。' },
            { title: '羽毛球计分规则', content: '3局2胜，每局21分，每球得分制。20平后需领先2分，最多到30分（29平后谁先到30谁赢）。发球规则：得分方发球，单打发球方得分偶数时在右区发球、奇数时在左区。发球时拍面低于手腕、双脚不移动、不过腰发球。' },
            { title: '乒乓球计分规则', content: '11分制，每2分换发球，10平后每1分换发球，需领先2分。比赛可采用7局4胜或5局3胜。发球规则：手掌张开、垂直上抛16cm以上、在球下降期击球、球先落己方台面再过网、无遮挡发球。发球擦网重发。' }
        ],
        keyPatterns: [
            { name: '篮球裁判手势系统', desc: '裁判手势分为得分手势、犯规手势、违例手势三大类，每类有标准动作。学习裁判手势最好的方法是边看比赛边模仿——看NBA或CBA时注意裁判的手势，这是最生动的学习方式。' },
            { name: '越位判罚三要素', desc: '越位判罚需要同时满足三个条件：①进攻方传球瞬间；②接球队员在对方半场；③接球队员比倒数第二名防守队员更靠近对方球门线。三者缺一不可。' },
            { name: '赛程表设计原则', desc: '一个好的赛程表要做到：公平（每队休息时间相当）、高效（充分利用场地时间）、合理（强队不过早相遇）。常用格式：时间+场地+对阵双方，配合计分表使用。' }
        ],
        interviewQuestions: [
            { q: '什么情况下不存在越位？', a: '四种情况：①球门球；②界外球；③角球；④接球队员在本方半场。这四种情况下即使接球队员在越位位置也不犯规。' },
            { q: '羽毛球和乒乓球的计分制度有什么不同？', a: '羽毛球采用3局2胜21分每球得分制，乒乓球采用11分制。羽毛球每球都得分（不管谁发球），乒乓球只有发球方得分。羽毛球20平后需领先2分最多30分，乒乓球10平后需领先2分。' }
        ],
        relations: [
            { name: '体育（二）足球进阶', desc: '越位规则是足球进阶的基础内容，本章进一步学习裁判视角的越位判罚', link: 'trace_sport2_football' },
            { name: '体育（二）运动安全', desc: 'RICE原则和运动损伤知识是裁判保护运动员安全的理论基础', link: 'trace_sport2_rice' },
            { name: '体育（一）体育精神', desc: '体育精神是裁判规则和赛场礼仪的价值观基础', link: 'trace_sport1_spirit' }
        ],
        examHighlight: '期末考核=裁判规则理论考试+裁判实操。篮球裁判手势识别（10题对8题及格）、越位判罚案例分析、小型比赛组织方案设计（抽签+赛程表+计分方法）。',
        exampleQuestions: [
            { type: '单选题', question: '篮球裁判双手叉腰代表什么犯规？', options: ['A. 打手犯规', 'B. 推人犯规', 'C. 阻挡犯规', 'D. 走步违例'], answer: 'C', analysis: '篮球裁判双手叉腰代表阻挡犯规。打手犯规的手势是击腕，推人犯规是双手前推，走步违例是双手转拳。' },
            { type: '单选题', question: '足球比赛中，两张黄牌累积的后果是什么？', options: ['A. 罚下并停赛一场', 'B. 继续比赛', 'C. 判对方点球', 'D. 警告一次'], answer: 'A', analysis: '同一场比赛中两张黄牌=一张红牌，球员被罚下且下一场自动停赛。' }
        ],
        selfTestQuestions: [
            { q: '列举四种不存在越位犯规的情况', a: '①球门球；②界外球；③角球；④接球队员在本方半场接球。这四种情况下即使接球队员在越位位置也不构成越位犯规。' },
            { q: '简述设计一个8支队伍的小型篮球赛赛程表的基本思路', a: '第一步：8支队伍抽签分为A、B两组，每组4队。第二步：小组内单循环（每队打3场），按积分排名。第三步：各组前两名出线，进行交叉淘汰赛（A1对B2、B1对A2）。第四步：胜者争冠、负者争第三。计分：胜2分负1分，积分相同看胜负关系再看净胜分。' }
        ],
        knowledgeChain: [
            { name: '裁判规则→公平竞赛', desc: '学习裁判规则不只是为了当裁判，更是为了理解规则、尊重规则，在规则的框架下更好地发挥技战术水平。', links: ['trace_sport3_technique', 'trace_sport3_tactics'] },
            { name: '比赛组织→管理能力', desc: '从抽签分组到赛程表设计，从计分到颁奖，组织比赛是综合管理能力的体现，对未来的学生工作和社会实践都有帮助。', links: ['trace_sport3_spirit'] },
            { name: '体育精神→公民素养', desc: '尊重对手、尊重裁判、尊重观众——这些体育精神就是公民素养的缩影，体育教育最终指向的是品格教育。', links: ['trace_sport3_spirit'] }
        ]
    },

    // ===== 第四章：运动损伤预防与康复 =====
    sport3_injury: {
        title: '运动损伤预防与康复',
        icon: '🏥',
        course: '体育（三）',
        courseId: 'sport3',
        desc: '运动损伤预防与康复是体育（三）的第四章，在体育（二）运动安全与急救的基础上，进一步学习专项运动损伤的预防和康复方法。本章涵盖篮球踝关节扭伤、网球肘、足球膝关节损伤等专项损伤，以及专项热身、KT贴使用、康复原则和核心力量训练。',
        summaryCard: {
            title: '本章核心总结',
            points: [
                '专项运动损伤：篮球踝关节扭伤（习惯性崴脚）→网球肘（慢性劳损）→足球膝关节损伤（ACL撕裂），不同运动有不同损伤风险',
                '专项热身与拉伸：全身动态热身→关节活动→专项热身（篮球运球投篮/足球传球跑动/羽毛球挥拍步法），热身不是浪费时间',
                'KT贴使用：弹性贴布拉起皮肤→增加皮下空间→促进循环→提供支撑但不限制活动→常见贴法（踝关节/膝关节/肩关节/腰部）',
                '运动康复四阶段：急性期（RICE原则）→恢复期（恢复活动范围）→功能期（重建运动模式）→重返赛场（功能测试+心理准备）',
                '核心力量训练：平板支撑→侧平板→死虫式→鸟狗式→臀桥，核心是身体的"发电站"，核心力量=预防损伤的基石'
            ]
        },
        whyLearn: '运动损伤是每个运动爱好者绕不开的话题。越是热爱运动，越可能遇到损伤。与其受伤后手忙脚乱地处理，不如提前了解预防方法。本章的实用价值极高——KT贴怎么贴？受伤后怎么康复？核心力量怎么练？这些知识让你从"受伤后不知所措"变成"自己管理运动健康"。',
        keyPoints: [
            { title: '篮球踝关节扭伤', content: '跳起落地踩到别人脚→足内翻→外侧韧带拉伤→瞬间剧痛+肿胀。预防：护踝、合适篮球鞋、加强踝关节小肌群力量（提踵练习）。最危险的是习惯性崴脚——韧带松弛→反复扭伤→崴过一次脚这只脚就成了"易碎品"。' },
            { title: '网球肘', content: '医学名肱骨外上髁炎，前臂伸肌腱在肘部附着点反复牵拉→慢性劳损。症状：肘外侧疼痛、握力下降、拧毛巾时疼痛。高发人群：网球、羽毛球、乒乓球爱好者。预防：正确握拍（不要握太紧）、充分热身、加强前臂肌肉力量。治疗：休息→冰敷→物理治疗→严重时手术。' },
            { title: 'KT贴原理与贴法', content: '弹性贴布拉起皮肤→增加皮肤和肌肉之间的空间→促进血液和淋巴循环→减轻疼痛→提供支撑但不限制关节活动。每贴可维持3-5天，防水。常见贴法：踝关节八字绕踝+足底加强、膝关节Y型贴膝前+I型贴膝两侧、肩关节Y型贴覆盖三角肌、腰部H型贴脊柱两侧。' },
            { title: '运动康复四阶段', content: '第一阶段（急性期·伤后1-3天）：RICE原则+保护+无痛范围轻柔活动。第二阶段（恢复期·3天-2周）：消肿后循序渐进增加活动范围+无痛下开始力量训练。第三阶段（功能期·2-6周）：恢复专项运动能力+运动模式重建。第四阶段（重返赛场·6周后）：功能测试达标+心理准备充分。康复核心：不痛≠好了，功能恢复≠可以比赛。' },
            { title: '核心力量训练', content: '核心肌群不只是腹肌（六块腹肌），深层核心=腹横肌+多裂肌+盆底肌（稳定脊柱），浅层核心=腹直肌+腹外斜肌+竖脊肌（产生运动）。核心功能：稳定躯干、传递力量、保护脊柱。训练方法：平板支撑→侧平板支撑→死虫式→鸟狗式→卷腹（不是仰卧起坐！）→臀桥。训练原则：先稳定后力量、先静态后动态、每周3次每次15分钟。' }
        ],
        keyPatterns: [
            { name: '习惯性崴脚的恶性循环', desc: '第一次崴脚→韧带拉伤松弛→踝关节稳定性下降→更容易再次崴脚→韧带更加松弛→形成恶性循环。打破循环的关键是：充分康复+加强踝关节周围肌肉力量（尤其腓骨长短肌）+护具保护。' },
            { name: 'KT贴的提拉效应', desc: 'KT贴的核心原理是"提拉"——贴布的回弹力将皮肤轻轻提起，增加皮肤与肌肉之间的空间，从而促进血液和淋巴循环，加速代谢废物的排出，减轻疼痛和肿胀。' },
            { name: '核心力量训练金字塔', desc: '底层：核心稳定性（死虫式、鸟狗式）→中层：核心耐力（平板支撑、侧平板）→顶层：核心力量（卷腹加负重、药球旋转）。遵循金字塔原则，从稳定到力量循序渐进。' }
        ],
        interviewQuestions: [
            { q: '网球肘和羽毛球肘有什么关系？如何预防？', a: '网球肘和羽毛球肘本质相同——都是前臂伸肌腱在肘部附着点的慢性劳损（肱骨外上髁炎）。预防方法：①正确握拍（不要握太紧）；②充分热身尤其手腕和前臂；③加强前臂伸肌群力量；④球拍选择合适磅数不要太高；⑤运动后充分拉伸。' },
            { q: '为什么说不痛了不等于好了？', a: '疼痛消失只说明急性炎症消退，但损伤的韧带、肌腱或肌肉组织还没有完全修复。功能恢复需要重建力量、柔韧性和运动模式。如果疼痛一消失就立刻回到高强度运动，极易导致二次损伤，甚至形成慢性劳损。' }
        ],
        relations: [
            { name: '体育（二）运动安全', desc: 'RICE原则、常见运动损伤和CPR急救是本章的先修知识', link: 'trace_sport2_rice' },
            { name: '体育（一）体测与健康', desc: 'BMI和身体成分知识是制定运动康复计划的基础', link: 'trace_sport1_bmi' },
            { name: '体育（三）专项技术', desc: '不同专项有不同的损伤风险，专项技术动作的正确性直接关系到损伤预防', link: 'trace_sport3_technique' }
        ],
        examHighlight: '期末考核=理论笔试+实操考核。专项运动损伤案例分析（网球肘/踝关节扭伤各1题）、KT贴实操（贴一个踝关节或膝关节）、核心力量训练动作考核（平板支撑2分钟及格）。',
        exampleQuestions: [
            { type: '单选题', question: '网球肘的医学名称是什么？', options: ['A. 肱骨外上髁炎', 'B. 肱骨内上髁炎', 'C. 肘关节炎', 'D. 腕管综合征'], answer: 'A', analysis: '网球肘的医学名称为肱骨外上髁炎，是前臂伸肌腱在肘部外侧附着点的慢性劳损。' },
            { type: '单选题', question: '运动康复中，急性期（伤后1-3天）的首要处理原则是什么？', options: ['A. 热敷按摩', 'B. RICE原则', 'C. 立即开始力量训练', 'D. 继续运动'], answer: 'B', analysis: '急性期处理遵循RICE原则：Rest（休息）、Ice（冰敷）、Compression（加压）、Elevation（抬高）。热敷和按摩会加重出血肿胀，应在48小时后进行。' }
        ],
        selfTestQuestions: [
            { q: '简述KT贴（肌内效贴布）的工作原理和踝关节贴法', a: '工作原理：弹性贴布拉起皮肤→增加皮肤与肌肉之间的空间→促进血液和淋巴循环→减轻疼痛→提供支撑但不限制活动。踝关节贴法：八字绕踝+足底加强，从脚背外侧开始→绕到脚底→回到脚背内侧→交叉固定。贴前清洁皮肤，贴后用手摩擦发热粘牢，修剪圆角防翘边。' },
            { q: '说明运动康复四个阶段的主要目标和注意事项', a: '第一阶段（急性期·1-3天）：RICE原则，控制炎症，无痛范围轻柔活动。第二阶段（恢复期·3天-2周）：消肿后增加活动范围，无痛下开始力量训练。第三阶段（功能期·2-6周）：恢复专项运动能力，重建运动模式。第四阶段（重返赛场·6周后）：功能测试达标，心理准备充分。核心原则：不痛≠好了，循序渐进，听从身体信号。' }
        ],
        knowledgeChain: [
            { name: '运动损伤预防→科学训练', desc: '预防损伤的最好方法就是科学训练——充分热身、正确技术、循序渐进、充分恢复。', links: ['trace_sport3_technique', 'trace_sport3_warmup'] },
            { name: '运动康复→终身体育', desc: '会练也会养，懂得如何在受伤后科学康复，是终身运动者的必备技能。', links: ['trace_sport3_rehab', 'trace_sport3_core'] },
            { name: '核心力量→所有运动的基础', desc: '核心力量不足→骨盆前倾→腰痛→运动代偿→损伤。核心力量是所有运动的基础，是身体的"隐形铠甲"。', links: ['trace_sport3_core'] }
        ]
    }
};
if(typeof knowledgeDataSport3 === 'object'){ Object.assign(knowledgeDetails, knowledgeDataSport3); }

// ========== 体育（四） 知识详情数据 ==========
var knowledgeDataSport4 = {
    sport4_advanced: {
        title: '高级专项技术',
        icon: '🏆',
        course: '体育（四）',
        courseId: 'sport4',
        desc: '高级专项技术是体育（四）的第一章，是大二下学期体育课的技术巅峰。本章涵盖篮球、足球、排球、羽毛球和游泳五大专项的高阶技术内容，是对体育（三）专项技术的深化和升华。核心目标是从"会做动作"迈向"做得精湛"，培养学生的技术自信和对运动的深度理解。',
        summaryCard: {
            title: '📋 高级专项技术核心速览',
            items: [
                { label: '篮球', value: '后仰跳投、交叉步突破、无球跑位' },
                { label: '足球', value: '凌空抽射、马赛回旋、任意球战术' },
                { label: '排球', value: '跳发球、后排进攻、双人拦网' },
                { label: '羽毛球', value: '假动作、劈吊结合、多拍攻防' },
                { label: '游泳', value: '蛙泳/自由泳技术、转身技巧、出发入水' }
            ],
            tip: '高阶技术不只是更难的技巧——它们是对运动理解深度的体现。从"能做"到"做得好"，从"会打"到"打得聪明"。'
        },
        whyLearn: '体育（三）让你掌握了专项运动的基础技术，体育（四）带你迈向更高境界。后仰跳投是面对防守的终极武器，凌空抽射是足球最美的画面，跳发球让发球从防守变成进攻。这些高阶技术不仅提升了你的竞技水平，更让你真正领略每一种运动的魅力和艺术性。学会这些技术，你就从"会打球"变成了"懂打球"，从"参与运动"变成了"享受运动"。',
        keyPoints: [
            {
                title: '后仰跳投',
                content: '背对篮筐 → 双脚起跳向后仰 → 在空中拉开与防守人的距离 → 最高点出手投篮。核心力量决定后仰幅度，出手时机决定命中率。乔丹的招牌技术，面对高压防守的终极得分手段。'
            },
            {
                title: '凌空抽射与马赛回旋',
                content: '凌空抽射：判断来球落点 → 调整身体位置 → 摆腿用脚背正面或内侧击球 → 球在腰部高度最佳。马赛回旋：齐达内招牌动作，左脚拉球 → 身体旋转180° → 右脚接球继续拉 → 完成360°转身过人。'
            },
            {
                title: '跳发球',
                content: '排球最具攻击性的发球方式。助跑 → 起跳 → 空中最高点大力击球 → 球高速旋转飘忽不定。威力接近扣球，但失误率更高。关键：抛球稳定 + 起跳时机 + 击球点控制。'
            },
            {
                title: '假动作与劈吊结合',
                content: '假动作：引拍姿势伪装成扣杀 → 击球瞬间改变拍面 → 变成吊球或放网。核心是引拍一致性。劈吊结合：劈杀（拍面斜切球托）和吊球交替使用，制造前后跑动，消耗对手体能。'
            },
            {
                title: '蛙泳与自由泳技术',
                content: '蛙泳精髓：收腿 → 翻脚 → 蹬夹 → 滑行，配合"划手抬头吸气，伸手低头蹬腿"。自由泳核心：高肘划水 + 转头换气 + 鞭状打腿 + 翻滚转身。转身和出发是比赛关键。'
            }
        ],
        keyPatterns: [
            {
                title: '后仰跳投BEEF升级版',
                desc: 'Balance（平衡）+ Elevation（起跳高度）+ Eyes（瞄准）+ Extension（延伸）+ Fade（后仰）→ 五要素缺一不可。先练原地后仰，再加移动，最后对抗练习。'
            },
            {
                title: '无球跑位三要素',
                desc: '阅读防守 → 利用掩护 → 时机判断。雷吉·米勒的无球跑位是教科书级别——不断变向、突然加速、利用队友掩护创造接球空间。'
            },
            {
                title: '任意球战术',
                desc: '直接任意球（可射门）→ 人墙排列 → 射门角度选择 → 弧线球绕过人墙。间接任意球 → 一拨一射配合 → 快发任意球打对手措手不及。贝克汉姆的圆月弯刀是任意球的巅峰艺术。'
            }
        ],
        interviewQuestions: [
            { q: '后仰跳投和普通跳投的本质区别是什么？', a: '后仰跳投多了一个"向后起跳"的动作，目的是拉开与防守人的距离，降低被封盖的概率。但同时牺牲了部分稳定性，对核心力量和出手技术的要求更高。普通跳投追求稳定高效，后仰跳投追求创造投篮空间。' },
            { q: '游泳为什么在大学体育中如此重要？', a: '游泳是一项全身运动，能同时锻炼心肺功能和全身肌肉，而且不伤关节。它更是一种生存技能。大学游泳课的目标不是培养专业运动员，而是让每位学生都具备基本的水中自救能力和终身锻炼的手段。' }
        ],
        relations: [
            { type: '前置', target: '体育（三）专项技术提升', desc: '高阶技术建立在专项技术基础之上' },
            { type: '并行', target: '体育（二）进阶技术', desc: '同属技术提升阶段，但要求和难度更高' },
            { type: '延伸', target: '比赛实战与战术运用', desc: '高阶技术是比赛实战中克敌制胜的武器' }
        ],
        examHighlight: '期末考试实操考核重点：每项专项技术至少掌握一种高阶技术，重点考核技术动作的规范性和流畅度。游泳专项考核包括25米蛙泳/自由泳技术评定和转身测试。',
        exampleQuestions: [
            { q: '后仰跳投中，为什么身体后仰但投篮手型不能变形？', a: '后仰的目的是拉开距离而非改变投篮机制。手型变形会导致出手弧线和旋转改变，命中率大幅下降。后仰跳投的秘诀是下半身后仰但上半身投篮动作保持标准。', type: '单项选择' },
            { q: '自由泳转身时，翻滚转身的关键时机是什么？', a: '当头部距离池壁约1.5-2米时开始翻滚。太远蹬不到壁，太近会撞壁。判断方法是看到池底T型线标记时加速准备翻滚。', type: '单项选择' }
        ],
        selfTestQuestions: [
            { q: '后仰跳投中身体后仰的主要目的是什么？', options: ['增加投篮高度', '拉开与防守人的距离', '增加投篮力量', '加快出手速度'], correct: 1 },
            { q: '马赛回旋是哪个足球运动员的招牌动作？', options: ['贝克汉姆', '罗纳尔多', '齐达内', '梅西'], correct: 2 },
            { q: '排球跳发球最大的风险是什么？', options: ['力量不足', '被对方直接拦死', '失误率较高', '容易被预判'], correct: 2 },
            { q: '自由泳转身时，翻滚的最佳距离池壁约是多少米？', options: ['0.5-1米', '1.5-2米', '2.5-3米', '3.5-4米'], correct: 1 }
        ],
        trainingPlan: {
            title: '📅 高级专项技术训练计划（8周）',
            weeklyPlan: [
                { week: '第1-2周', focus: '篮球后仰跳投基础练习', detail: '原地后仰跳投（无防守）每天50次 → 接球后仰跳投30次 → 投篮手型固化' },
                { week: '第3-4周', focus: '足球凌空抽射+排球跳发球', detail: '抛球凌空抽射手抛球 → 移动中凌空抽射 → 跳发球抛球练习 → 起跳击球' },
                { week: '第5-6周', focus: '羽毛球假动作+游泳技术', detail: '杀变吊假动作练习 → 劈吊结合多球训练 → 蛙泳完整配合游 → 自由泳转身强化' },
                { week: '第7-8周', focus: '综合实战应用', detail: '篮球3v3结合后仰跳投和无球跑位 → 足球小场地凌空抽射和任意球 → 游泳50米计时测试 → 技术考核预演' }
            ]
        },
        knowledgeChain: [
            '体育（三）专项技术提升 → 体育（四）高级专项技术 → 后仰跳投/凌空抽射等高阶技巧 → 比赛实战中克敌制胜 → 体育选修课进阶',
            '无球跑位 → 阅读防守+利用掩护 → 篮球智商 → 竞赛组织与战术思维 → 学习与工作中的协作意识',
            '蛙泳/自由泳技术 → 游泳终身技能 → 不伤关节的全身运动 → 终身体育与健康管理 → 健康生活方式'
        ]
    },

    sport4_competition: {
        title: '比赛实战与战术运用',
        icon: '⚔️',
        course: '体育（四）',
        courseId: 'sport4',
        desc: '比赛实战与战术运用是体育（四）的第二章，课程围绕"赛前准备—赛中调整—赛后复盘—临场发挥"的完整比赛周期展开。这一章不是教你新技术，而是教你如何把技术用到比赛中，如何在压力下稳定发挥，如何从比赛中学习和进步。学完这一章，你将从"训练型选手"蜕变为"比赛型选手"。',
        summaryCard: {
            title: '📋 比赛实战核心速览',
            items: [
                { label: '赛前准备', value: '对手分析、战术布置、心理调适' },
                { label: '赛中调整', value: '暂停时机、换人策略、战术变化' },
                { label: '赛后复盘', value: '录像分析、数据统计、改进方案' },
                { label: '临场发挥', value: '压力管理、关键球心态、呼吸调控' }
            ],
            tip: '"训练型选手"在训练中表现出色但比赛掉链子，"比赛型选手"在关键时刻反而更稳定。差距不在技术，在比赛能力。'
        },
        whyLearn: '技术好不等于比赛能赢。很多人训练时投篮百发百中，一到比赛就手感冰凉——这不是技术问题，是比赛能力问题。赛前如何分析对手？赛中什么时候叫暂停？赛后如何从录像里发现问题？关键时刻如何在压力下保持冷静？这些"比赛软实力"决定了一个运动员的上限。而且这些能力不只用于体育，考试、面试、演讲等高压场景同样适用。',
        keyPoints: [
            {
                title: '赛前对手分析',
                content: '观看对手比赛录像 → 记录对手优势（技术特长+常用战术）和弱点（体能短板+技术缺陷+心态不稳） → 制定针对性战术——限制对手优势，攻击对手弱点。知己知彼的深度不只在"知道"，在"看透"。'
            },
            {
                title: '赛中暂停时机',
                content: '最佳暂停时机：①对方打出6-0以上高潮时（打断对方节奏） ②我方队员明显体力下降时 ③需要布置关键球战术时（最后一攻/最后一防） ④比赛最后两分钟需要稳定军心时。暂停的核心目的：打断节奏+稳定情绪+布置战术。'
            },
            {
                title: '赛后复盘方法论',
                content: '第一步：回看比赛录像，找出技术动作的细节问题（投篮手型、传球时机、防守站位）。第二步：数据统计不撒谎——投篮命中率低说明出手选择有问题，失误多说明传球决策需要改进。第三步：针对问题制定下一阶段的训练计划。复盘=用客观的眼睛看自己的比赛。'
            },
            {
                title: '临场压力管理',
                content: '紧张时身体会僵硬——深呼吸（4秒吸气-4秒屏息-8秒呼气）让身体放松。焦虑时大脑在恐惧失误——正向自我对话（"我准备好了""专注当下"而非"我不能失误"）。关键球前给自己一个正向口令（"专注！"），然后执行。'
            }
        ],
        keyPatterns: [
            {
                title: '比赛四阶段思维模型',
                desc: '赛前（准备与预期）→ 赛中（执行与调整）→ 赛后（复盘与学习）→ 下一场（应用与进步）→ 形成螺旋式上升的竞赛能力提升循环。'
            },
            {
                title: '暂停决策三分法',
                desc: '情绪暂停（安抚队员+打断对手势头）vs 战术暂停（布置关键球+改变战术）vs 策略暂停（拖延时间+消耗对手）→ 三种暂停各有目的，优秀教练能准确判断该用哪种。'
            },
            {
                title: '压力管理的3R原则',
                desc: 'Recognize（识别压力信号：心跳加速、呼吸急促、肌肉紧张）→ Regulate（调控：深呼吸、放松肌肉、正向自语）→ Refocus（重新聚焦：回到当下、专注于可控制的事）。'
            }
        ],
        interviewQuestions: [
            { q: '"训练型选手"和"比赛型选手"最大的区别在哪？', a: '训练型选手在没有压力时表现出色，但比赛时心理因素干扰了技术发挥。比赛型选手能把比赛当成训练来打——心态稳定、专注过程、不怕失误。两者的差距不在于技术高低，而在于心理素质和比赛经验。这可以通过模拟比赛训练来弥补。' },
            { q: '赛后复盘为什么重要？', a: '不复盘等于白比。录像是最诚实的教练——你比赛中以为自己做得好的动作，回头看可能漏洞百出。数据是最客观的评价——投篮命中率30%说明投篮选择有问题，不管你自己感觉多好。复盘把比赛经验转化为训练方向，是最有效的学习方式。' }
        ],
        relations: [
            { type: '前置', target: '体育（三）战术配合与团队协作', desc: '战术配合是比赛实战的基础' },
            { type: '并行', target: '体育（二）对抗练习', desc: '同属实战应用，但层次更深更系统' },
            { type: '延伸', target: '终身体育与健康管理', desc: '比赛能力中的压力管理也是生活技能' }
        ],
        examHighlight: '期末考试包含实战考核：组织一次班级内部的正式比赛（5v5篮球或7v7足球），要求赛前提交对手分析报告，赛后提交数据复盘报告。重点考核比赛组织能力和战术执行力。',
        exampleQuestions: [
            { q: '对手分析中，发现对方主力体力差应该采取什么策略？', a: '加快比赛节奏，增加攻防转换次数，迫使对方主力频繁跑动消耗体力。同时利用我方替补深度，通过频繁换人保持场上强度。', type: '单项选择' },
            { q: '比赛中对方连续得分打出高潮，教练应该怎么做？', a: '立即叫暂停。暂停的目的有三：一是打断对方连胜的势头和节奏，二是稳定我方队员情绪避免崩盘，三是调整防守策略限制对方得分点。', type: '单项选择' }
        ],
        selfTestQuestions: [
            { q: '比赛前分析对手的最重要目的是什么？', options: ['预测比分', '寻找对方弱点并制定战术', '给对方施加心理压力', '向裁判展示我方优势'], correct: 1 },
            { q: '赛后复盘最重要的工具是什么？', options: ['教练的主观感觉', '社交媒体上的评价', '比赛录像和数据统计', '队友的口头反馈'], correct: 2 },
            { q: '暂停的最佳时机不包括以下哪一项？', options: ['对方连续得分时', '我方领先20分时', '需要布置关键球时', '队员体能明显下降时'], correct: 1 },
            { q: '管理比赛压力的3R原则是什么？', options: ['Run-Rest-Repeat', 'Recognize-Regulate-Refocus', 'Ready-React-Result', 'Review-Record-Report'], correct: 1 }
        ],
        trainingPlan: {
            title: '📅 比赛实战能力训练计划（6周）',
            weeklyPlan: [
                { week: '第1-2周', focus: '赛前准备能力训练', detail: '看比赛录像学对手分析 → 撰写一份对手分析报告模板 → 练习战术布置的沟通方法 → 心理调适技巧练习（深呼吸+正念冥想）' },
                { week: '第3-4周', focus: '赛中调整能力训练', detail: '模拟比赛场景练习暂停决策 → 设定场景练习换人策略 → 不同比分情境下的战术选择练习 → 教练/队长角色扮演' },
                { week: '第5-6周', focus: '赛后复盘+压力训练', detail: '完整比赛录像复盘分析 → 数据统计和问题诊断 → 制定下一阶段训练计划 → 关键球模拟训练（罚球/点球心理压力测试）' }
            ]
        },
        knowledgeChain: [
            '体育（三）战术配合与团队协作 → 体育（四）比赛实战与战术运用 → 赛前分析+赛中调整+赛后复盘 → 完整比赛周期管理 → 项目管理与团队协作能力',
            '赛后复盘 → 数据分析与改进 → 持续进步的习惯 → 学习与工作中的复盘思维',
            '临场压力管理 → 深呼吸+正向自语+专注当下 → 心理韧性 → 考试/面试/演讲等高压场景应对'
        ]
    },

    sport4_organization: {
        title: '竞赛组织与裁判实践',
        icon: '📋',
        course: '体育（四）',
        courseId: 'sport4',
        desc: '竞赛组织与裁判实践是体育（四）的第三章，是大学体育课中最具"管理实践"属性的一章。本章系统讲授竞赛编排方法（单循环、淘汰赛、混合赛制）、裁判团队的分工协作、比赛成绩记录与排名规则，以及运动会/体育节的完整组织流程。学完这一章，你不仅会打球，还会办比赛——这是一项可以写进简历的实操技能。',
        summaryCard: {
            title: '📋 竞赛组织核心速览',
            items: [
                { label: '赛制编排', value: '单循环赛、淘汰赛、混合赛制（分组循环+交叉淘汰）' },
                { label: '裁判分工', value: '裁判长职责、裁判员分工、记录台配合' },
                { label: '成绩管理', value: '成绩记录规范、排名规则、积分计算' },
                { label: '活动组织', value: '运动会/体育节从策划到执行的完整流程' }
            ],
            tip: '组织一场比赛比参加一场比赛更能锻炼人。你需要的不是运动天赋，而是流程思维、沟通能力和责任心。'
        },
        whyLearn: '大学毕业后你大概率不会当专业运动员，但你一定会遇到需要组织活动的场景——公司团建比赛、部门年会、社区活动。竞赛组织的核心能力——流程设计、人员分工、时间管理、应急处理——其实就是项目管理能力。通过组织一场体育比赛，你学到的是通用的组织管理能力。而且，了解裁判规则会让你在看比赛时变成最懂球的那个人。',
        keyPoints: [
            {
                title: '单循环赛编排',
                content: '每个参赛队都要与其他所有队比赛一次。轮次=N-1（N为参赛队数），总场数=N(N-1)/2。优点是最公平，缺点是场次多耗时长。常用编排法：固定轮转法（贝格尔编排法），将队伍按序号排列，每轮固定一个队不动，其他队逆时针轮转。'
            },
            {
                title: '淘汰赛编排',
                content: '单败淘汰（输一场出局）vs 双败淘汰（输两场出局）。优点：场次少效率高紧张刺激。缺点：偶然性大。种子设置：将强队分在不同区域避免过早相遇。BYE轮空：参赛人数不是2的幂次方时有人首轮轮空。'
            },
            {
                title: '混合赛制',
                content: '第一阶段小组循环 → 第二阶段交叉淘汰，兼顾公平与效率，是校园比赛最常用的赛制。实例：16队篮球赛 → 分4组循环（24场）→ 8强交叉淘汰（4场）→ 半决赛+决赛（4场） = 总计32场。'
            },
            {
                title: '运动会组织流程',
                content: '赛前30天：成立组委会 → 确定项目赛程 → 场地器材准备 → 制定竞赛规程 → 编排秩序册。比赛当天：开幕式 → 按赛程表进行 → 检录、成绩公告、颁奖 → 应急处理 → 闭幕式。80%工作在赛前完成。'
            }
        ],
        keyPatterns: [
            {
                title: '赛制选择决策模型',
                desc: '参赛队伍少（≤8）→ 单循环（最公平）；参赛队伍多（≥16）→ 混合赛制（先小组循环再交叉淘汰）；时间极紧 → 单败淘汰（最高效）。选择赛制的核心是平衡公平性、时间成本和组织复杂度。'
            },
            {
                title: '裁判团队协作金字塔',
                desc: '裁判长（顶层：统筹决策）→ 主裁判/副裁判（中层：执行判罚）→ 记录员/计时员（基层：辅助支持）。三层各司其职，上下信息畅通，裁判团队才能高效运转。'
            },
            {
                title: '运动会项目管理工作流',
                desc: '启动（成立组委会）→ 规划（制定赛程规程）→ 执行（比赛当天运转）→ 监控（应急处理和调整）→ 收尾（闭幕式+总结）→ 完美映射项目管理五大过程组。'
            }
        ],
        interviewQuestions: [
            { q: '单循环赛和淘汰赛各适合什么场景？', a: '单循环赛适合参赛队伍少（一般≤8队）、时间充裕、追求公平的赛事，如院系内部的篮球联赛。淘汰赛适合参赛队伍多、时间紧张、追求观赏性和竞技性的赛事，如全校足球赛。多数大型比赛采用混合赛制——先小组循环，再交叉淘汰，兼顾公平和效率。' },
            { q: '组织一场运动会需要哪些核心能力？', a: '1.流程设计能力（赛程编排不能有冲突）；2.人员管理能力（组委会分工明确）；3.沟通协调能力（与各参赛队、裁判、场地方的沟通）；4.应急处理能力（天气变化、人员受伤、器材故障等突发情况）；5.细节把控能力（一个细节出错可能影响整个比赛）。这些都是职场上同样需要的能力。' }
        ],
        relations: [
            { type: '前置', target: '体育（三）裁判规则与比赛组织', desc: '裁判规则知识是竞赛组织的基础' },
            { type: '并行', target: '比赛实战与战术运用', desc: '懂赛制才能更好地参与比赛' },
            { type: '延伸', target: '终身体育与健康管理', desc: '竞赛组织能力可应用于社会体育活动' }
        ],
        examHighlight: '期末考试为实践考核：3-5人一组，模拟组织一个小型体育比赛（8队篮球赛/12人羽毛球赛），提交完整的竞赛规程、赛程表和裁判分工表。重点考核赛制设计合理性和组织流程完整性。',
        exampleQuestions: [
            { q: '8支队伍参加单循环赛，总共需要进行多少场比赛？', a: '总场数 = N(N-1)/2 = 8×7/2 = 28场。共7轮，每轮4场比赛。', type: '填空计算' },
            { q: '混合赛制中，为什么小组循环后要交叉淘汰？', a: '交叉淘汰（A组第一对B组第二，B组第一对A组第二）有两个好处：一是避免同组对手过早再次相遇，二是让小组赛成绩更好的队伍（小组第一）在淘汰赛首轮面对更弱的对手（另一组第二），体现了"小组赛成绩有回报"的公平原则。', type: '简答' }
        ],
        selfTestQuestions: [
            { q: '8支队伍打单循环赛，共多少场比赛？', options: ['16场', '24场', '28场', '32场'], correct: 2 },
            { q: '以下哪种赛制最容易产生"黑马"？', options: ['单循环赛', '单败淘汰赛', '双败淘汰赛', '混合赛制'], correct: 1 },
            { q: '混合赛制的第一阶段通常采用什么方式？', options: ['淘汰赛', '小组循环赛', '挑战赛', '擂台赛'], correct: 1 },
            { q: '运动会筹备中最重要的事前工作是什么？', options: ['准备奖品', '制定竞赛规程和编排赛程', '制作横幅', '邀请观众'], correct: 1 }
        ],
        trainingPlan: {
            title: '📅 竞赛组织能力训练计划（4周）',
            weeklyPlan: [
                { week: '第1周', focus: '赛制编排理论学习', detail: '学习三种赛制的编排方法 → 手动编制8队单循环赛的对阵表 → 手动编制16队混合赛制的完整赛程 → 计算各赛制的时间成本和场次' },
                { week: '第2周', focus: '裁判实践', detail: '篮球/足球/羽毛球裁判手势和哨音练习 → 模拟吹罚一场比赛 → 裁判分工与配合演练 → 裁判长职责实践' },
                { week: '第3周', focus: '成绩管理', detail: '比赛记录表的填写规范练习 → 积分计算与排名练习 → 处理积分相同的复杂排名场景 → 电子化成绩管理系统操作' },
                { week: '第4周', focus: '综合实践（模拟运动会）', detail: '小组合作编制完整竞赛规程 → 编制秩序册 → 角色扮演：组委会、裁判组、记录台、参赛队 → 模拟比赛当天的运转 → 复盘组织中的问题' }
            ]
        },
        knowledgeChain: [
            '体育（三）裁判规则与比赛组织 → 体育（四）竞赛组织与裁判实践 → 赛制编排+裁判分工+成绩管理 → 运动会/体育节完整流程 → 项目管理能力',
            '竞赛组织 → 流程管理与分工 → 团队协作与领导力 → 职场所需的综合管理能力',
            '裁判实践 → 规则执行与公正判断 → 规则意识与公正精神 → 社会责任与公民素养'
        ]
    },

    sport4_lifetime: {
        title: '终身体育与健康管理',
        icon: '🌱',
        course: '体育（四）',
        courseId: 'sport4',
        desc: '终身体育与健康管理是体育（四）的最后一章，也是大学四年体育课的收官之章。体育课的终点是运动的起点。本章从终身体育理念出发，教学生如何给自己制定运动处方、如何科学管理体重、如何利用运动缓解压力焦虑，以及如何参与马拉松、徒步、骑行等社会体育活动。这不是一门"教完就忘"的课，而是陪伴你一生的健康指南。',
        summaryCard: {
            title: '📋 终身体育核心速览',
            items: [
                { label: '终身体育理念', value: '找到适合自己的运动方式，把它融入生活' },
                { label: '运动处方', value: 'FITT-VP原则（频率·强度·时间·类型·总量·进阶）' },
                { label: '体重管理', value: '有氧燃脂 + 无氧增肌 = 最佳体重管理策略' },
                { label: '心理健康', value: '内啡肽效应、抗焦虑机制、运动改善睡眠' },
                { label: '社会体育', value: '马拉松、徒步、骑行、广场舞——让运动成为社交' }
            ],
            tip: '大学体育课的最后一课不是"如何打球"，而是"如何让运动陪伴你一生"。毕业证上有你的名字，健康证书上也要有。'
        },
        whyLearn: '体育课会结束，但身体不会毕业。很多人大一到大二的体测成绩在提升，毕业五年后却直线下降——不是因为老了，是因为不运动了。终身体育的核心不是每天跑五公里，而是找到一种你真正喜欢的运动方式，并把它融入日常生活。给自己开一张"运动处方"，学会管理体重和压力，参与社会体育活动——这些不是体育技能，是生活技能。你会在40岁、50岁、60岁时感谢今天学到的这些知识。',
        keyPoints: [
            {
                title: '终身体育理念',
                content: '终身体育≠专业训练，终身体育=适合自己的运动方式+长期的坚持。毕业后运动的最大障碍不是没时间，是"没时间"这个借口。把运动融入生活：骑车代替坐车、午休散步代替刷手机、每周打球代替打游戏。不需要完美计划，只需要开始动起来。21天养成习惯后，运动就从任务变成了期待。'
            },
            {
                title: 'FITT-VP运动处方',
                content: 'F=频率（每周3-5次）、I=强度（中等强度=最大心率60%-70%）、T=时间（每次30-60分钟）、T=类型（有氧+力量+柔韧）、V=总量（每周≥150分钟中等强度）、P=进阶（每周增加≤10%负荷）。根据个人年龄、体重、健康状况、兴趣爱好定制。'
            },
            {
                title: '有氧与无氧结合',
                content: '有氧运动燃脂——慢跑快走游泳骑车，持续15分钟以上效果最佳。无氧运动塑形增肌——深蹲卧推引体向上，提高基础代谢让你"不动也燃脂"。最佳策略：每周2-3次力量训练 + 3次有氧运动 = 燃脂效率最大化。'
            },
            {
                title: '运动与心理健康',
                content: '运动30分钟以上 → 大脑释放内啡肽（天然快乐激素） → 产生愉悦感（跑者快感）。运动把注意力从焦虑源拉到当下（步频呼吸节奏），焦虑的本质是过度思考过去或未来。运动后睡眠质量提高 → 睡眠改善又减轻焦虑 → 形成正向循环。'
            }
        ],
        keyPatterns: [
            {
                title: '21天运动习惯养成法',
                desc: '第1周：每天10分钟（低门槛启动）→ 第2周：每天20分钟（逐渐加量）→ 第3周：每天30分钟（养成习惯）→ 第4周起：保持节奏（习惯固化）。关键是前3周不能中断。研究发现连续21天做同一件事，行为就会变成习惯。'
            },
            {
                title: '运动处方的SMART原则',
                desc: 'Specific（具体：每周三下班后慢跑30分钟而非"多运动"）→ Measurable（可量化：距离/时间/心率）→ Achievable（可实现：从自己能做的开始）→ Relevant（相关：和你的目标挂钩）→ Time-bound（有时间点：每4周评估一次调整处方）。'
            },
            {
                title: '运动金字塔模型',
                desc: '底层（每天）：日常活动（走路、爬楼梯、做家务）→ 中层（每周3-5次）：有氧运动（跑步游泳骑行）→ 上层（每周2-3次）：力量+柔韧训练 → 塔尖（尽量减少）：久坐不动。基础越大越稳定，健康越有保障。'
            }
        ],
        interviewQuestions: [
            { q: '很多人说"没时间运动"，你怎么回应？', a: '"没时间运动"的潜台词是"我认为运动不重要"。每天24小时，运动只需要30分钟——不到一天的2%。不是没时间，是没有把运动排进日程。试试把运动当成每天最重要的会议来安排，你会发现时间是有的。而且30分钟运动带来的精力提升，能让你剩下23.5小时更高效。运动不是花费时间，是投资时间。' },
            { q: 'FITT-VP原则中哪个因素最重要？', a: '每个因素都重要，但如果非要选一个，F（频率）可能是最重要的。一周一次两小时的运动不如每天15分钟效果好。运动的累积效应远超单次效应。持续性是所有运动效果的基础——不管你练得多猛，停了就退回原点。所以制定运动处方时，首先保证频率（每周至少3次），再谈其他。' }
        ],
        relations: [
            { type: '前置', target: '体育（三）运动损伤预防与康复', desc: '安全健康地运动是终身体育的前提' },
            { type: '前置', target: '体育（一）体育基础概论', desc: '终身体育理念始于大一的体育启蒙' },
            { type: '延伸', target: '职业生涯规划', desc: '健康身体是职业发展的基础保障' }
        ],
        examHighlight: '期末考试为个人项目：为自己制定一份完整的个人运动处方（含FITT-VP六要素），并提交一份300字以上的终身体育计划书。要求结合个人实际情况（年龄、体重、健康状况、兴趣爱好的运动类型），具有可操作性。重点考核运动处方的科学性和可行性。',
        exampleQuestions: [
            { q: '为自己制定一份适合上班族的周运动计划。', a: '周一：下班后慢跑30分钟（有氧）；周二：午休散步20分钟+晚上15分钟自重力量训练（深蹲、俯卧撑）；周三：游泳30分钟（有氧+恢复）；周四：力量训练20分钟（哑铃）+拉伸10分钟；周五：快走30分钟或打球30分钟（有氧+社交）；周末：骑行1小时或徒步2小时（户外运动+放松）。总计每周运动时间约170分钟，达到FITT-VP推荐的≥150分钟。', type: '综合设计' },
            { q: '运动如何帮助缓解工作压力？', a: '1.运动释放内啡肽产生愉悦感缓解压力；2.运动时专注身体感受把注意力从压力源转移；3.运动后改善睡眠质量打断"压力→失眠→更多压力"恶性循环；4.运动提升自我效能感（我能完成运动=我能应对挑战）增强抗压信心；5.团体运动提供社交支持，孤独感是压力的催化剂。', type: '简答' }
        ],
        selfTestQuestions: [
            { q: 'FITT-VP原则中的F代表什么？', options: ['Force力量', 'Flexibility柔韧性', 'Frequency频率', 'Fatigue疲劳'], correct: 2 },
            { q: '运动后产生的"跑者快感"是由什么物质引起的？', options: ['肾上腺素', '多巴胺', '内啡肽', '血清素'], correct: 2 },
            { q: '世界卫生组织建议成年人每周至少进行多少分钟的中等强度有氧运动？', options: ['60分钟', '100分钟', '150分钟', '300分钟'], correct: 2 },
            { q: '21天习惯养成法最关键的是什么？', options: ['每天运动2小时', '前3周不能中断', '只做高强度运动', '每天换一种运动'], correct: 1 }
        ],
        trainingPlan: {
            title: '📅 终身体育实践计划（4周启动）',
            weeklyPlan: [
                { week: '第1周', focus: '自我评估+运动处方设计', detail: '测量静息心率/体重/BMI → 确定个人运动目标（减重/增肌/改善体能/缓解压力）→ 运用FITT-VP为自己设计一份4周运动处方 → 同伴互相审查运动处方的科学性' },
                { week: '第2周', focus: '运动处方试行+调整', detail: '按运动处方执行一周 → 记录每天的运动感受（精力变化/睡眠质量/心情）→ 发现问题及时调整（强度太高降低/类型不喜欢更换）→ "运动处方不是一成不变的，是动态调整的"' },
                { week: '第3周', focus: '社会体育活动体验', detail: '组织一次班级户外徒步（5-10km）→ 体验团体运动的社交乐趣 → 学习马拉松/骑行等活动的基本准备和安全知识 → 讨论：哪种社会体育活动最适合你的性格和生活方式？' },
                { week: '第4周', focus: '个人终身体育计划书', detail: '综合前三周经验 → 撰写完整的个人终身体育计划书（包含长期目标+运动处方+社会体育参与计划+应对"中断运动"的预案）→ 小组分享+互相鼓励 → "大学体育课正式结束，你的运动人生正式开始"' }
            ]
        },
        knowledgeChain: [
            '体育（一~三）全部课程内容 → 体育（四）终身体育与健康管理 → 运动处方+体重管理+心理健康 → 健康生活方式 → 职业发展与生活质量',
            '终身体育 → 找到适合自己的运动+坚持下去 → 身体是革命的本钱 → 40岁50岁60岁的你会感谢今天的自己',
            '社会体育活动参与 → 马拉松/徒步/骑行 → 运动+社交+生活方式 → 丰富人生体验+拓宽社交圈子'
        ]
    }
};
if(typeof knowledgeDataSport4 === 'object'){ Object.assign(knowledgeDetails, knowledgeDataSport4); } }
