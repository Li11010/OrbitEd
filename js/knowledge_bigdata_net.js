// ===== 大数据应用技术 =====
var knowledgeDataBigdata = {
bigdata_hadoop: { title: 'Hadoop生态', icon: '🐘', course: '大数据应用技术', courseId: 'bigdata',
    desc: 'Hadoop是大数据技术的奠基石。从HDFS分布式文件系统到MapReduce计算模型，再到YARN资源调度——Hadoop生态解决了"海量数据如何存储、如何计算、如何管理"的核心问题，是数据工程师的必学框架。',
    summaryCard: 'HDFS：NameNode(元数据管理)+DataNode(实际存储数据块)→默认128MB块→每个块3副本→机架感知。MapReduce：Map(映射分片处理)→Shuffle(排序聚合)→Reduce(归约输出结果)。YARN：ResourceManager(全局资源管理)+NodeManager(节点资源监控)+ApplicationMaster(应用级管理)→解耦资源调度与计算框架。',
    whyLearn: '一句话本质：Hadoop=大数据世界的"操作系统"——HDFS是文件系统，MapReduce是计算引擎，YARN是资源调度器。\n场景例子：淘宝双11→每天产生PB级日志数据→存HDFS→用MapReduce做用户行为分析→用YARN调度Spark和Flink混合计算→实时+离线双链路。',
    keyPoints: [
        { id: 'bigdata_hdfs', title: 'HDFS分布式文件系统', desc: 'HDFS=Hadoop Distributed File System。架构：NameNode(主节点·管理文件系统命名空间·记录每个文件由哪些块组成·每个块在哪些DataNode上)→DataNode(从节点·实际存储数据块·定期向NameNode发送心跳和块报告)→SecondaryNameNode(不是热备·是定期合并FsImage和EditLog→防止EditLog过大)。块大小：默认128MB(Hadoop 2.x+)→大块减少寻址开销·适合大文件批处理。副本策略：默认3副本→第一个副本放本地节点→第二个放同机架不同节点→第三个放不同机架→机架感知Rack Awareness→平衡数据可靠性和网络带宽。读写流程：写→客户端向NameNode请求→返回DataNode列表→客户端以pipeline方式向第一个DataNode写数据→DataNode间级联复制→所有副本写完→关闭pipeline→通知NameNode。读→客户端向NameNode请求→返回所有副本位置→选择最近的DataNode读取。适用场景：大文件(GB~TB级)·流式访问·写一次读多次→不适合低延迟·大量小文件(元数据压力大)。' },
        { id: 'bigdata_mapreduce', title: 'MapReduce计算模型', desc: 'MapReduce=分而治之的计算范式。分为两个阶段：①Map阶段——输入数据被切分成多个Split(分片)→每个Split交给一个Map Task处理→Map函数处理每行/每条记录→输出(key, value)中间结果→写入本地磁盘。②Reduce阶段——Shuffle将Map输出的中间结果按key分区→排序→发给对应Reduce Task→Reduce函数对每个key的value列表做聚合→输出最终结果。经典WordCount示例：Map阶段→输入"hello world hello"→输出(hello,1)(world,1)(hello,1)→Shuffle→(hello,[1,1])(world,[1])→Reduce阶段→(hello,2)(world,1)。MapReduce的局限性：①中间结果写磁盘→磁盘IO是瓶颈。②Shuffle阶段网络开销大。③不适合迭代计算(机器学习需要多次迭代→MR每次从头读)。→Spark通过内存计算解决了这些问题。' },
        { id: 'bigdata_yarn', title: 'YARN资源调度', desc: 'YARN=Yet Another Resource Negotiator。核心思想：将资源管理与作业调度分离→JobTracker的瓶颈被打破。架构：①ResourceManager(RM·全局资源管理器)——接收客户端作业提交·调度Container给ApplicationMaster·管理NodeManager心跳。②NodeManager(NM·每台机器一个)——监控本机资源(CPU·内存·磁盘·网络)·向RM汇报心跳·管理Container生命周期。③ApplicationMaster(AM·每个应用一个)——向RM申请资源·与NM通信启动/停止Container·监控作业执行。④Container(资源容器·CPU+内存的抽象)——YARN的资源分配单位。调度器类型：FIFO(先到先服务·简单但不公平)→Capacity(容量调度·多队列·保证最小容量·适合多租户)→Fair(公平调度·动态平衡·适合共享集群)。YARN让Hadoop从单一MapReduce计算框架→升级为通用的资源管理平台→Spark·Flink·Tez都可以跑在YARN上。' },
    ],
    keyPatterns: { patterns: ['HDFS = Hadoop Distributed File System——分布式文件系统', 'NameNode = 元数据管理(目录树·文件→块映射)', 'DataNode = 实际存储数据块(128MB·3副本)', 'MapReduce = Map(分片映射)+Shuffle(排序聚合)+Reduce(归约输出)', 'YARN = 资源管理·调度·隔离——让计算框架多样化'], explanation: 'Hadoop生态的核心是一存(HDFS)一算(MapReduce)一调度(YARN)。理解它们的协作关系，才能理解大数据处理的底层逻辑。' },
    interviewQuestions: [
        { q: 'HDFS的块大小默认多少？为什么选128MB？', answer: '默认128MB(2.x版本)。选择128MB的考量：①大块减少寻址开销——如果块大小=1KB，存1TB数据需要10亿个块→NameNode元数据爆炸。②大块减少磁盘寻道时间比例——HDD寻道时间≈10ms→读128MB数据传输时间≈1s→寻道时间占比<1%。③不要太大——太大→MapReduce并行度不够(一个Split一个Map Task)。④不要太小——太小→Task数量过多→调度开销大。结论：128MB是寻址开销、并行度、元数据压力的平衡点。' },
        { q: 'MapReduce的Shuffle阶段做了什么？为什么是性能瓶颈？', answer: 'Shuffle阶段=Map和Reduce之间的数据重分布过程。步骤：①Map端——每个Map Task输出数据→先写入环形缓冲区(默认100MB)→达到80%阈值时→后台线程开始Spill溢写→溢写前先按partition分区(决定发哪个Reducer)→分区内按key排序→可选Combiner合并(减少数据量)。②Reduce端——通过HTTP从各Map端拉取对应分区的数据→先放内存→内存不够→溢写到磁盘→所有数据拉完后→归并排序(Merge Sort)→按键分组→交给Reduce函数。性能瓶颈原因：①数据量大→网络传输多。②多次磁盘IO(Map端溢写+Reduce端溢写+归并)。③排序操作CPU密集。优化：Combiner提前合并(Map端先做Reduce逻辑·减少传输量)、压缩中间结果(减少IO·用Snappy/LZ4)、调大缓冲区(减少溢写次数)。' },
        { q: 'YARN和MapReduce V1的JobTracker相比，解决了什么问题？', answer: 'MapReduce V1的JobTracker是单点瓶颈——它既负责资源管理又负责作业调度→集群规模上限约4000节点。YARN的改进：①职责分离——ResourceManager只做资源管理·ApplicationMaster做作业调度→解耦。②可扩展性——每个应用一个AM→不再有单点瓶颈→集群规模可达10000+节点。③通用性——YARN不只是MapReduce的调度器→Spark·Flink·Tez都可以跑在YARN上→成为统一的资源管理平台。④资源利用率——多种计算框架共享集群资源→动态分配→提高整体利用率。' }
    ],
    relations: ['bigdata_spark', 'bigdata_vis'],
    examHighlight: true, examYears: [2023, 2024, 2025],
    exampleQuestions: [
        { question: '某电商平台每天产生10TB的日志数据，需要做用户行为分析。请设计基于Hadoop生态的数据处理方案。', solution: '方案设计：①数据采集：Flume/Logstash将全站日志实时采集→写入HDFS。②数据清洗(ETL)：MapReduce/Spark读取原始日志→过滤脏数据→解析JSON→标准化字段→写回HDFS。③数据建模：Hive建外部表→分区表(按日期分区)→ORC列式存储+压缩→建维度表(用户维·商品维·时间维)。④分析计算：Spark SQL做用户漏斗分析→用户画像(标签计算·聚类)。⑤结果输出：MySQL存汇总报表(BI用)·Redis存实时标签(推荐系统用)。⑥调度：YARN统一管理所有计算资源→Oozie/Airflow编排工作流。', hint: '日志→HDFS→清洗→Hive建模→Spark分析→MySQL结果→YARN调度', examYear: '2024大数据期末' }
    ],
    selfTestQuestions: [
        { question: 'HDFS的NameNode如果挂了，数据会丢吗？', answer: '不会丢数据，但整个集群不可用。DataNode上的数据块还在，但NameNode的元数据(FSImage+EditLog)丢失→无法定位文件由哪些块组成→启用HA：Standby NameNode实时同步元数据→Active宕机→Standby自动切换→ZooKeeper协调。', solutionLink: 'NameNode是"文件索引"→索引丢了≠数据丢了·但找不到数据在哪→必须HA' },
        { question: 'MapReduce和Spark的核心区别是什么？', answer: 'MapReduce：中间结果全写磁盘→迭代计算慢→延迟高(分钟级)。Spark：中间结果放内存(RDD)→迭代计算快→延迟低(秒级)。Spark不是替代Hadoop·而是替代MapReduce→Spark可以跑在HDFS+YARN上。', solutionLink: 'MR=磁盘计算·Spark=内存计算→Spark比MR快10-100倍' }
    ],
    knowledgeChain: [
        { step: 1, name: 'HDFS', desc: '分布式文件系统→海量数据存储→大数据第一步' },
        { step: 2, name: 'MapReduce', desc: '分布式计算模型→分而治之→离线批处理' },
        { step: 3, name: 'YARN', desc: '统一资源调度→多框架共享→Spark/Flink/Tez一平台' },
        { step: 4, name: '数据工程师→大数据架构师', desc: 'Hadoop生态→Spark/Flink→数据仓库/数据湖→大数据专家' }
    ]
},

bigdata_spark: { title: 'Spark计算引擎', icon: '⚡', course: '大数据应用技术', courseId: 'bigdata',
    desc: 'Apache Spark是新一代大数据计算引擎，通过内存计算解决了MapReduce磁盘IO的瓶颈，速度提升10-100倍。Spark统一了批处理、流处理、SQL分析、机器学习和图计算五大场景，是大数据工程师的核心工具。',
    summaryCard: 'Spark Core：RDD弹性分布式数据集(只读·分区·容错·可缓存)→Transformation(懒加载·生成新RDD)→Action(触发计算·返回结果)。Spark SQL：DataFrame/DataSet→类SQL操作→Catalyst优化器→Tungsten全阶段代码生成。Spark Streaming：微批处理(Discretized Stream)→DStream(时间窗口内的RDD序列)。MLlib：分布式机器学习库→分类·回归·聚类·推荐。GraphX：分布式图计算。',
    whyLearn: '一句话本质：Spark=大数据处理的"瑞士军刀"——一栈式解决批处理·流处理·SQL·ML·图计算。\n场景例子：实时推荐系统→Spark Streaming消费Kafka→实时计算用户行为特征→MLlib加载模型→预测推荐结果→写入Redis供应用层调用——全链路Spark一栈搞定。',
    keyPoints: [
        { id: 'bigdata_rdd', title: 'RDD弹性分布式数据集', desc: 'RDD=Resilient Distributed Dataset。五大特性：①分区列表(Partition)→数据被切分到多节点并行计算。②计算函数(Compute)→每个分区如何计算(从父RDD如何转换)。③依赖关系(Dependency)→窄依赖(一对一·pipeline优化·一个分区挂了只需重算父分区)vs宽依赖(一对多·Shuffle·一个分区挂了可能需要重算所有父分区)。④分区器(Partitioner)→HashPartitioner·RangePartitioner→控制数据如何分布。⑤优先位置(PreferredLocation)→数据本地性(data locality)·尽量在数据所在节点计算。RDD的血统Lineage：每个RDD记录它如何从父RDD转换而来→容错不需要checkpoint到磁盘→只需重算丢失的分区→比Hadoop的replication更高效。持久化：cache()→默认MEMORY_ONLY→persist()→可选择MEMORY_AND_DISK·MEMORY_ONLY_SER(序列化省内存)等。' },
        { id: 'bigdata_spark_sql', title: 'Spark SQL与DataFrame', desc: 'DataFrame=分布式的行+列结构数据集→类似Pandas DataFrame或关系型数据库表→有Schema(列名+类型)→比RDD多了优化空间。DataSet=DataFrame+类型安全(编译时类型检查)→Scala/Java用·Python无类型。Catalyst优化器：SQL/DataFrame操作→①分析(解析·解析表名列名)→②逻辑优化(谓词下推·列裁剪·常量折叠)→③物理优化(选择Join策略·Broadcast Hash Join vs Sort Merge Join)→④代码生成(Tungsten→全阶段代码生成·SIMD·内存管理)。Tungsten：堆外内存管理(off-heap·避免GC)+缓存友好的数据结构+全阶段代码生成(将多个操作编译成单个函数)→性能提升10倍。DataFrame API比RDD API快的原因：Catalyst自动优化+代码生成→不需要手动优化。' },
        { id: 'bigdata_spark_streaming', title: 'Spark Streaming流处理', desc: 'Spark Streaming=微批处理(Micro-batch)架构。核心概念：DStream(Discretized Stream)=时间窗口内的RDD序列→每个batch interval(如1秒)生成一个RDD。数据源：Kafka·Flume·HDFS·TCP Socket。处理模式：①无状态转换——map·filter·reduceByKey→每个batch独立处理。②有状态转换——updateStateByKey(跨batch维护状态)·window(滑动窗口操作·如最近30秒的数据)。③输出操作——print()·saveAsTextFiles()·foreachRDD(写入外部系统)。Structured Streaming(Spark 2.0+)：DataFrame/DataSet的流式扩展→流=无界表→流处理=对无界表持续查询→支持Event Time·Watermark·Exactly-Once语义。vs Flink：Spark Streaming=微批→延迟秒级·Flink=事件驱动→延迟毫秒级→Flink更适合实时性要求高的场景。' },
    ],
    keyPatterns: { patterns: ['RDD = Resilient Distributed Dataset——弹性分布式数据集', 'Transformation = 懒加载·构建DAG·不触发计算', 'Action = 触发计算·返回结果给Driver', 'DAG = 有向无环图·Spark的作业执行计划', 'Catalyst = SQL优化器·自动优化查询计划'], explanation: 'Spark的核心是RDD和DAG调度。理解Transformation是懒加载的、Action触发计算，就理解了Spark的延迟执行模型。' },
    interviewQuestions: [
        { q: 'RDD的窄依赖和宽依赖有什么区别？对容错有什么影响？', answer: '窄依赖Narrow Dependency：父RDD的一个分区最多被一个子RDD分区使用→一对一(如map·filter)或多对一(如union)→可以在同一个Stage内pipeline执行·不需要Shuffle。容错：只需重算丢失的父分区→高效。宽依赖Wide Dependency：父RDD的一个分区被多个子RDD分区使用→一对多(如groupByKey·reduceByKey·join)→需要Shuffle·数据需要跨节点传输·需要划分Stage边界。容错：需要重算所有依赖的父分区→代价高→建议对宽依赖的RDD做checkpoint。Spark的Stage划分就是以宽依赖为边界→一个Stage内的算子都是窄依赖→可以pipeline执行。所以优化Spark程序的核心就是减少Shuffle(宽依赖)。' },
        { q: 'Spark为什么比MapReduce快？', answer: '①内存计算：MapReduce中间结果全写磁盘→反复读写→磁盘IO瓶颈。Spark中间结果放内存(RDD cache)→避免磁盘IO→迭代计算快10-100倍。②DAG执行引擎：MapReduce每个Job=Map+Reduce→串联多个Job需要反复读写HDFS。Spark构建DAG→多个Stage在一个Job内执行→中间结果在内存中传递→减少HDFS读写。③线程模型：MapReduce每个Task启动一个JVM进程→进程开销大。Spark Executor是长期运行的JVM进程→Task是线程→线程启动快·资源复用。④优化器：Catalyst优化SQL查询→谓词下推·列裁剪→只读需要的数据。Tungsten代码生成→将多个操作编译成单个函数→减少虚函数调用开销。' }
    ],
    relations: ['bigdata_hadoop', 'bigdata_vis'],
    examHighlight: true, examYears: [2023, 2024, 2025],
    selfTestQuestions: [
        { question: 'Spark的Transformation和Action有什么区别？', answer: 'Transformation(如map·filter·groupByKey)是懒加载的·只构建DAG不触发计算·返回新RDD。Action(如count·collect·saveAsTextFile)触发DAG执行·返回结果给Driver。懒加载的好处：Spark可以全局优化整个DAG(合并操作·谓词下推)→减少计算量。', solutionLink: 'Transformation=画蓝图·Action=盖房子→不调用Action·Spark什么都不做' },
        { question: '什么时候该用cache()/persist()？', answer: '当一个RDD被多次使用时(如多次Action·或作为多个下游RDD的输入)→cache()放在内存·避免重复计算。但如果内存不够→数据会被驱逐→需要重算→此时用persist(MEMORY_AND_DISK)更安全。注意：不要cache所有RDD→内存不够反而会降低性能。', solutionLink: '多次使用的RDD才cache→一次性的不用→cache是双刃剑' }
    ],
    knowledgeChain: [
        { step: 1, name: 'RDD', desc: 'Spark核心抽象→弹性分布式→血统容错→比MR更快' },
        { step: 2, name: 'Spark SQL', desc: 'DataFrame·Catalyst优化器→SQL分析→自动优化' },
        { step: 3, name: 'Spark Streaming', desc: '微批处理→流计算→与Kafka配合→实时处理' },
        { step: 4, name: '大数据开发工程师', desc: 'Hadoop+Spark+SQL+Kafka→全栈大数据能力' }
    ]
},

bigdata_vis: { title: '数据可视化', icon: '📊', course: '大数据应用技术', courseId: 'bigdata',
    desc: '数据可视化是将大数据分析结果转化为直观图形的技术。从ECharts的交互图表到Tableau的BI看板，再到Python的Matplotlib/Plotly——可视化让数据"说话"，是数据驱动决策的最后一公里。',
    summaryCard: 'ECharts：百度开源JS可视化库→折线图·柱状图·饼图·散点图·地图·热力图→Canvas渲染·交互丰富。Tableau：拖拽式BI工具→数据连接→可视化创建→仪表板→故事→无需编程。Python可视化：Matplotlib(基础·出版级图表)→Seaborn(统计图·美观)→Plotly(交互式·3D)→Pyecharts(ECharts的Python版)。',
    whyLearn: '一句话本质：可视化=数据到决策的翻译器——一张好图胜过一千行原始数据。\n场景例子：运营总监要看"本月各渠道用户增长趋势"→你不可能给他看原始CSV→用ECharts做折线图→新用户·活跃用户·流失用户三线对比→趋势一目了然。CEO要看"年度营收构成"→Tableau做饼图+树图→各业务线占比清清楚楚。',
    keyPoints: [
        { id: 'bigdata_echarts', title: 'ECharts可视化', desc: 'ECharts=百度开源·纯JavaScript·图表库。核心概念：①Option——配置对象·定义图表类型·数据·样式·交互→声明式配置。②Series——数据系列·图表类型的核心→line(折线)·bar(柱状)·pie(饼图)·scatter(散点)·map(地图)·heatmap(热力图)。③xAxis/yAxis——坐标轴·类目轴·数值轴·时间轴。④Tooltip——鼠标悬停时显示的提示框。⑤Legend——图例·控制系列显示/隐藏。⑥DataZoom——区域缩放·数据筛选。⑦VisualMap——视觉映射·数据到颜色/大小的映射。异步加载：setOption()支持增量更新→先显示loading→AJAX获取数据→setOption更新→用户无感。自适应：resize()监听窗口变化→chart.resize()→自动适配。代码示例：var chart = echarts.init(document.getElementById("main")); chart.setOption({xAxis:{data:["1月","2月","3月"]}, yAxis:{}, series:[{type:"bar", data:[120,200,150]}]});' },
        { id: 'bigdata_tableau', title: 'Tableau BI工具', desc: 'Tableau=企业级BI(Business Intelligence)工具。四大产品：Tableau Desktop(桌面版·创建可视化)·Tableau Server(企业部署·共享)·Tableau Online(云版)·Tableau Public(免费·公开)。核心操作：①连接数据源(Excel·CSV·数据库·Hadoop·云服务)→②拖拽字段到行列(维度Dimension=分类字段·度量Measure=数值字段)→③Tableau自动选择图表类型(也可手动切换)→④Mark标记卡(颜色·大小·标签·详细信息)→⑤仪表板Dashboard(多个图表组合→交互过滤器联动)→⑥故事Story(按顺序展示多个仪表板→叙事驱动)。Tableau vs ECharts：Tableau=无代码·拖拽·快速出图·适合业务人员；ECharts=代码驱动·高度定制·嵌入网页·适合开发者。' },
        { id: 'bigdata_pyvis', title: 'Python数据可视化', desc: 'Python三剑客：①Matplotlib——最基础·最底层·出版级图表→折线图·散点图·直方图·子图·自定义样式→代码量多但控制力强。②Seaborn——基于Matplotlib·统计图专用→箱线图·小提琴图·热力图·pairplot→默认样式美观·一行代码出图。③Plotly——交互式·可缩放·可悬停·支持3D→plotly.express一行代码出交互图→plotly.graph_objects更灵活→Dash(Plotly的Web框架·做数据Dashboard)。代码示例：import matplotlib.pyplot as plt; plt.plot([1,2,3],[10,20,15]); plt.title("趋势图"); plt.show()。' },
    ],
    keyPatterns: { patterns: ['ECharts = 百度开源·JS图表库·声明式配置', 'Tableau = 企业BI·拖拽·无代码·快速出图', 'Matplotlib = Python基础图表·出版级·控制力强', 'Plotly = 交互式·3D·Dash Dashboard', '可视化目的 = 从数据中发现问题·讲述故事·支持决策'], explanation: '可视化工具选择：网页嵌入→ECharts，快速探索→Tableau，数据分析→Python(Matplotlib/Seaborn/Plotly)。' },
    interviewQuestions: [
        { q: '做数据可视化时，如何选择合适的图表类型？', answer: '选择原则：①比较——柱状图(横向比较)·折线图(趋势变化)。②构成——饼图(占比·≤5个分类)·堆叠柱状图(多分类占比)。③分布——直方图(频次分布)·箱线图(四分位数·异常值)·散点图(两个变量的关系)。④关系——散点图(相关性)·气泡图(三维关系)。⑤地理——地图(地域分布)·热力图(密度)。⑥时间——折线图(趋势)·面积图(累计趋势)。避坑：不要用饼图比较超过5个分类(区分度差)→用柱状图。不要用3D饼图(透视变形·误导)→用2D。颜色选择：用色盲友好的调色板(ColorBrewer)→连续数据用渐变色·离散数据用对比色。' },
        { q: 'ECharts的setOption如何实现增量更新？', answer: 'setOption的notMerge参数：notMerge=false→增量更新·合并到现有配置(只更新指定部分·其他不变)→用于动态更新数据。notMerge=true→全量替换·清除旧配置→用于切换图表类型。示例：初始渲染→chart.setOption({xAxis:{data:months},series:[{data:values}]})。后续更新数据→chart.setOption({series:[{data:newValues}]})→notMerge默认为false→只更新series·xAxis保持不变。' }
    ],
    relations: ['bigdata_hadoop', 'bigdata_spark'],
    examHighlight: true, examYears: [2024, 2025],
    selfTestQuestions: [
        { question: '什么时候用ECharts，什么时候用Tableau？', answer: 'ECharts：需要嵌入网页·复杂交互·自定义样式·开发者使用。Tableau：快速探索数据·业务人员使用·做BI报表·无代码。两者不冲突：数据工程师用ECharts做开发→业务人员用Tableau做分析。', solutionLink: 'ECharts=开发者工具·Tableau=业务工具→各司其职' },
        { question: '数据可视化最应该避免哪些错误？', answer: '①饼图超过5个分类→用柱状图。②Y轴不从0开始→误导。③3D图表→透视变形。④颜色太杂→用ColorBrewer。⑤图表没有标题/标签→看图的人不知道在看什么。', solutionLink: '好图表=准确的·清晰的·有标题的·不误导的' }
    ],
    knowledgeChain: [
        { step: 1, name: 'ECharts', desc: 'JS图表库→网页嵌入→交互丰富→前端可视化首选' },
        { step: 2, name: 'Tableau', desc: 'BI工具→拖拽出图→业务人员→快速探索' },
        { step: 3, name: 'Python可视化', desc: 'Matplotlib/Seaborn/Plotly→数据分析→出版级图表' },
        { step: 4, name: '数据可视化工程师', desc: 'Hadoop+Spark→分析→可视化→完整数据链路' }
    ]
},

// ===== 计算机网络技术 =====
nettech_switch: { title: '交换技术', icon: '🔀', course: '计算机网络技术', courseId: 'nettech',
    desc: '交换技术是局域网的核心。从MAC地址学习到VLAN隔离，从STP防环到链路聚合——交换机是网络中最常见的设备，理解交换技术就是理解数据如何在局域网内流动。',
    summaryCard: 'MAC地址：48位(6字节)物理地址→全球唯一·前24位OUI厂商编码。交换机工作原理：MAC地址学习→MAC表→转发决策(已知单播→对应端口·未知单播→泛洪·广播→泛洪)。VLAN：虚拟局域网→逻辑隔离·广播域分割→802.1Q标签(4字节·12位VLAN ID=1-4094)。Trunk：干道链路→允许多VLAN通过→native VLAN(不打标签)。STP：生成树协议→防止环路→BPDU选举根桥→阻塞冗余链路。',
    whyLearn: '一句话本质：交换机=局域网的数据指挥中心——MAC地址是"门牌号"，MAC表是"通讯录"，VLAN是"隔断墙"。\n场景例子：公司有300台电脑→都在一个广播域→ARP广播→所有电脑都收到→网络效率低→按部门划分VLAN→技术部VLAN10·市场部VLAN20→广播只在VLAN内传播→Trunk连接交换机→跨VLAN用三层交换。',
    keyPoints: [
        { id: 'nettech_mac', title: 'MAC地址与交换机工作原理', desc: 'MAC地址=Media Access Control→48位=6字节→前24位OUI(厂商唯一标识符·IEEE分配)→后24位厂商自定义→全球唯一。交换机工作原理：①MAC学习——收到帧→记录源MAC和到达端口→写入MAC表→老化时间300秒(默认)→超时删除。②转发决策——查MAC表→目的MAC在表中→从对应端口转发(已知单播)。目的MAC不在表中→所有端口(除入端口)泛洪(未知单播)。目的MAC为广播(FF:FF:FF:FF:FF:FF)→所有端口泛洪。③帧过滤——入端口和出端口相同时→不转发(过滤)。交换机类型：二层交换机(只看MAC地址·工作在数据链路层)→三层交换机(有路由功能·支持VLAN间路由·看IP地址)。' },
        { id: 'nettech_vlan', title: 'VLAN虚拟局域网', desc: 'VLAN=Virtual LAN→将一个物理交换机逻辑划分为多个虚拟局域网→广播域隔离。为什么需要VLAN：①广播隔离——一个VLAN内的广播不会传到其他VLAN→减少广播风暴。②安全隔离——不同部门不能互相访问(技术部不能访问财务部)→安全。③灵活组网——同一个VLAN的端口可以跨交换机(VLAN Trunk)→PC物理位置换了·VLAN ID不变。802.1Q标签：在以太网帧中插入4字节VLAN标签→TPID(0x8100)+PCP(3位优先级)+DEI+VID(12位VLAN ID·1-4094·0和4095保留)。Native VLAN：Trunk口不打标签的VLAN(默认VLAN1)→收到无标签帧→归入Native VLAN→两端Native VLAN必须一致否则VLAN跳跃。VLAN间路由：子接口(单臂路由·一个物理口·多个子接口)→三层交换机SVI(Switch Virtual Interface·interface vlan 10)→三层交换=路由+交换一体。' },
        { id: 'nettech_stp', title: 'STP生成树协议', desc: 'STP=Spanning Tree Protocol→802.1D→防止二层环路。为什么需要STP：交换机冗余链路(提高可靠性)→但二层不能有环路→广播帧在环路中无限循环→广播风暴→网络瘫痪。STP工作原理：①选举根桥Root Bridge——桥ID最小(优先级+MAC地址)→默认优先级32768→可手动设优先级使指定交换机成为根桥。②每个非根桥选一个根端口Root Port——到根桥开销最小的端口。③每个网段选一个指定端口Designated Port——到根桥开销最小的端口。④其他端口→阻塞Blocking(不转发数据帧·只接收BPDU)。端口状态：Disabled→Blocking(20秒)→Listening(15秒)→Learning(15秒)→Forwarding→共50秒收敛。RSTP=802.1w→快速生成树→新增Alternate端口(备份)·收敛时间秒级。MSTP=802.1s→多实例生成树→每个VLAN组一个生成树→负载均衡。' },
    ],
    keyPatterns: { patterns: ['MAC = 48位物理地址·全球唯一', 'VLAN = 虚拟局域网·广播域隔离·802.1Q', 'Trunk = 干道·允许多VLAN通过', 'STP = 生成树·防环路·BPDU选举', '三层交换 = 路由+交换·VLAN间路由'], explanation: '交换技术核心：MAC地址学习转发+VLAN广播隔离+STP防环=局域网的三大基石。' },
    interviewQuestions: [
        { q: '交换机收到一个未知目的MAC的单播帧，怎么处理？', answer: '泛洪(Flooding)——将帧从除接收端口外的所有端口发送出去。原因：交换机MAC表中没有该目的MAC的记录→不知道从哪个端口转发达目的地→只能泛洪到所有端口→等待目的设备回应→设备回应后交换机学习到MAC→后续帧直接转发。泛洪是交换机正常行为·不是错误→但大量未知单播→泛洪过多→占用带宽→说明网络有问题(如ARP攻击·MAC欺骗)。' },
        { q: 'VLAN间通信有几种方式？各有什么优缺点？', answer: '①单臂路由Router-on-a-Stick：路由器一个物理口→多个子接口→每个子接口对应一个VLAN→802.1Q封装。优点：成本低(一个物理口)。缺点：路由器成为瓶颈(所有VLAN间流量经过路由器)→带宽受限。②三层交换机SVI：三层交换机启VLAN接口(interface vlan 10)→IP地址→VLAN间路由直接在三层交换机完成。优点：硬件转发(ASIC)+高带宽(线速转发)+低延迟。缺点：三层交换机比二层交换机贵。③实际部署：同一个三层交换机内VLAN→用SVI。跨三层交换机VLAN→用路由协议(OSPF)。' }
    ],
    relations: ['nettech_route', 'nettech_mgmt'],
    examHighlight: true, examYears: [2023, 2024, 2025],
    selfTestQuestions: [
        { question: 'VLAN 1有什么特殊之处？', answer: 'VLAN 1是默认VLAN→所有端口默认属于VLAN 1→管理VLAN(交换机管理IP在VLAN 1)→CDP/VTP/BPDU等控制协议默认在VLAN 1发送。安全建议：不要用VLAN 1做业务VLAN→为管理创建一个独立VLAN。', solutionLink: 'VLAN 1=默认·管理·控制协议→不用于业务数据' },
        { question: 'STP的三个端口角色是什么？', answer: '根端口RP(到根桥最近)、指定端口DP(网段上到根桥最近的)、阻塞端口(非根端口·非指定端口→被阻塞防环)。RP和DP→Forwarding转发·阻塞→Blocking不转发。', solutionLink: 'RP=我的出口·DP=这条路的出口·Blocking=备用路但不通' }
    ],
    knowledgeChain: [
        { step: 1, name: 'MAC/交换机', desc: 'MAC地址学习·转发·泛洪→局域网数据流动' },
        { step: 2, name: 'VLAN', desc: '虚拟局域网·广播隔离·Trunk→网络分段' },
        { step: 3, name: 'STP', desc: '生成树·防环路·冗余链路→网络高可用' },
        { step: 4, name: '网络工程师', desc: '交换→路由→安全→网络系统集成→全栈网络能力' }
    ]
},

nettech_route: { title: '路由技术', icon: '🧭', course: '计算机网络技术', courseId: 'nettech',
    desc: '路由技术是网络互联的核心。从静态路由到动态路由协议(OSPF/RIP)，从路由表到路由选路——路由器决定数据包从源到目标的最佳路径，是互联网的"导航系统"。',
    summaryCard: '路由器：根据IP地址选路转发·连接不同网络。路由表：目的网络·子网掩码·下一跳·出接口·Metric(度量值)。静态路由：手动配置→简单·无开销·适合小型网络。RIP：距离矢量·跳数度量·最大15跳·定时广播路由表。OSPF：链路状态·SPF算法·区域划分·快速收敛·适合大型网络。路由选路：最长掩码匹配→管理距离AD(越小越优先)→Metric(越小越优先)。',
    whyLearn: '一句话本质：路由器=互联网的导航系统——路由表是地图，路由协议是路况更新机制。\n场景例子：你访问百度→数据包从你的电脑→家庭路由器→运营商路由器→经过多个自治系统(AS)→最终到达百度服务器→每一跳都在路由器上查路由表→选最优路径→就像导航规划最优路线。',
    keyPoints: [
        { id: 'nettech_static_route', title: '静态路由与默认路由', desc: '静态路由：手动配置→ip route 目标网段 子网掩码 下一跳IP/出接口 [Metric]。优点：简单·无协议开销·精确控制·安全(不广播网络信息)。缺点：不能自动适应拓扑变化(链路断了→要手动改)→不适合大型网络。使用场景：小型网络·末梢网络(stub network·只有一条出口)·默认路由。默认路由=0.0.0.0/0→匹配所有目标→当路由表中没有更精确匹配时→走默认路由→一般指向ISP的网关。黑洞路由Null0：ip route 10.0.0.0 255.0.0.0 Null0→发往该网段的数据包被丢弃→用于防环·汇总路由。浮动静态路由：ip route 目标 掩码 下一跳 10→metric值比主路由大→主路由断了→浮动路由自动生效→静态路由的高可用。' },
        { id: 'nettech_ospf', title: 'OSPF动态路由协议', desc: 'OSPF=Open Shortest Path First→链路状态路由协议→内部网关协议IGP。核心概念：①链路状态——每个路由器描绘自己连接的网络和邻居→生成LSA(链路状态通告)→泛洪到整个区域→每个路由器拥有相同的LSDB(链路状态数据库)→用SPF(Dijkstra)算法→以自己为根計算最短路径树→生成路由表。②区域Area——骨干区域Area 0(必须存在·所有区域必须连接Area 0)→非骨干区域(减少LSA泛洪范围·提高收敛速度)。③邻居关系——Hello包发现邻居→ExStart→Exchange(DBD数据库描述)→Loading(LSR/LSU/LSAck)→Full→邻居邻接关系建立。④DR/BDR——广播多路访问网络(如以太网)→选举DR(指定路由器)和BDR(备份)→减少邻接关系数量。⑤Metric=Cost=参考带宽/接口带宽(100Mbps/Gbps)→累加→选Cost最小的路径。⑥OSPF vs RIP：RIP=跳数·最多15跳·距离矢量·定时广播·收敛慢；OSPF=Cost·无跳数限制·链路状态·触发更新·收敛快→企业网络首选OSPF。' },
        { id: 'nettech_route_decision', title: '路由选路与路由表', desc: '路由表结构：目的网络+子网掩码+下一跳+出接口+协议+Metric+管理距离AD。路由器选路三步：①最长掩码匹配——选子网掩码最长(最精确)的匹配条目。②管理距离AD——相同掩码长度→选AD最小的协议(直连0·静态1·OSPF110·RIP120·iBGP200)。③Metric——相同AD→选Metric最小的条目。路由类型：直连路由(接口UP→自动加入路由表·AD=0)→静态路由(手动配置·AD=1)→动态路由(OSPF/RIP/BGP·协议自动学习)。路由聚合(汇总)：多条子网→一条汇总路由→减少路由表条目→如10.1.0.0/24+10.1.1.0/24→汇总为10.1.0.0/23。等价路由ECMP：多条路由Metric相同→负载分担→per-flow/per-packet。' },
    ],
    keyPatterns: { patterns: ['路由表 = 目的网络·子网掩码·下一跳·出接口·Metric', 'OSPF = 链路状态·SPF算法·Cost度量·快速收敛', 'RIP = 距离矢量·跳数·最大15跳·收敛慢', 'AD = 管理距离·越小越可信·直连0·静态1·OSPF110', '最长掩码匹配 = 选最精确的匹配条目'], explanation: '路由选路=最长掩码匹配→AD比较→Metric比较→三层递进。' },
    interviewQuestions: [
        { q: 'OSPF和RIP的核心区别是什么？', answer: '①算法：RIP=距离矢量(只知道方向和距离·不知道完整拓扑)。OSPF=链路状态(知道完整拓扑·SPF计算)。②度量：RIP=跳数(最多15)。OSPF=Cost(带宽相关·无限制)。③收敛：RIP=慢(定时广播·30秒更新·路由震荡)。OSPF=快(触发更新·毫秒级收敛)。④适用：RIP=小型网络(15跳限制)。OSPF=中大型企业网络。⑤报文：RIP=UDP 520端口。OSPF=IP协议号89·直接封装在IP中。一句话：RIP是过时的入门协议·OSPF是现代企业网络的标准。' },
        { q: '路由表中的管理距离AD是什么？为什么需要AD？', answer: 'AD=Administrative Distance→衡量路由来源的可信度→越小越可信。为什么需要AD：路由器可能从多个来源学到同一目标的路由(如直连·静态·OSPF)→不知道信哪个→AD提供优先级。常见AD：直连0·静态1·EIGRP汇总5·eBGP20·OSPF110·RIP120·iBGP200。AD解决"协议间的信任问题"→相同协议内的选路由Metric解决"协议内的选路问题"。' }
    ],
    relations: ['nettech_switch', 'nettech_mgmt'],
    examHighlight: true, examYears: [2023, 2024, 2025],
    selfTestQuestions: [
        { question: '默认路由的网段是什么？', answer: '0.0.0.0/0→匹配所有目标地址→当路由表没有精确匹配时→走默认路由。一般配置：ip route 0.0.0.0 0.0.0.0 下一跳IP→指向ISP网关。', solutionLink: '默认路由=最后的出口·"不知道去哪·就都走这里"' },
        { question: 'OSPF的Area 0有什么特殊要求？', answer: 'Area 0是骨干区域→必须存在·所有非骨干区域必须直接或通过虚链路连接到Area 0→所有的区域间流量必须经过Area 0→这是OSPF的无环设计。', solutionLink: 'Area 0=OSPF的骨干·所有区域必须连到Area 0' }
    ],
    knowledgeChain: [
        { step: 1, name: '静态路由', desc: '手动配置·简单可靠·小型网络·学习路由原理' },
        { step: 2, name: 'OSPF', desc: '链路状态·SPF算法·企业级路由协议' },
        { step: 3, name: '路由选路', desc: '最长掩码→AD→Metric→三层选路逻辑' },
        { step: 4, name: '网络工程师', desc: '交换+路由+安全→网络系统集成→全栈网络能力' }
    ]
},

nettech_mgmt: { title: '网络管理', icon: '📡', course: '计算机网络技术', courseId: 'nettech',
    desc: '网络管理是保障网络稳定运行的关键。从SNMP监控到syslog日志分析，从NetFlow流量统计到网络故障排查——网络管理让不可见的网络状态变得可观测、可管理、可优化。',
    summaryCard: 'SNMP：简单网络管理协议→Manager(管理站)+Agent(被管设备)+MIB(管理信息库)→Get/Set/Trap操作。Syslog：系统日志协议→设备→发送日志到syslog服务器→集中存储·分析·告警。NetFlow：流量统计→谁和谁在通信·用了多少带宽·什么协议→流量分析·安全检测·容量规划。网络故障排查：物理层(线缆·接口)→数据链路层(MAC·VLAN)→网络层(IP·路由·ACL)→传输层(端口·防火墙)→应用层(DNS·HTTP)。',
    whyLearn: '一句话本质：网络管理=网络的"健康体检系统"——SNMP是体温计，syslog是病历，NetFlow是血常规。\n场景例子：用户投诉"网速慢"→先看NetFlow→谁在大量占用带宽(可能是某台电脑在下载)→看syslog→接口有没有错误(CRC错误→线缆问题)→看SNMP→CPU/内存是否正常→逐层排查找到根因。',
    keyPoints: [
        { id: 'nettech_snmp', title: 'SNMP网络管理协议', desc: 'SNMP=Simple Network Management Protocol→UDP 161(Agent监听)·162(Trap)。V1(明文·community字符串认证)→V2c(增加GetBulk·批量获取)→V3(加密+认证·安全)。架构：Manager(NMS管理站·如PRTG·Zabbix·SolarWinds)→Agent(被管设备·路由器·交换机·服务器)→MIB(Management Information Base·树形结构·OID对象标识符)。操作：Get(获取指定OID值)→GetNext(获取下一个OID)→GetBulk(批量获取)→Set(设置OID值·修改配置)→Trap(Agent主动告警·如接口down·CPU超阈值)。常用OID：sysUpTime(1.3.6.1.2.1.1.3·系统运行时间)→ifInOctets(1.3.6.1.2.1.2.2.1.10·接口入流量)→ifOutOctets(1.3.6.1.2.1.2.2.1.16·接口出流量)。监控应用：带宽监控(接口流量·≥80%告警)→设备健康(CPU·内存·温度)→设备可用性(Ping·SNMP可达性)→告警联动(邮件·短信·工单)。' },
        { id: 'nettech_syslog', title: 'Syslog系统日志', desc: 'Syslog=系统日志协议→UDP 514。日志级别(Severity)：0Emergency(系统不可用)→1Alert(立即处理)→2Critical(严重)→3Error(错误)→4Warning(警告)→5Notice(通知)→6Informational(信息)→7Debug(调试)。日志格式：PRI(优先级=Facility×8+Severity)+Header(Timestamp+Hostname)+MSG(消息内容)。Facility：日志来源分类→0kernel·1user·2mail·3daemon·4auth·5syslog·16local0…23local7。最佳实践：①所有网络设备→统一发送到syslog服务器(集中存储)。②日志分级存储→重要日志长期保存·debug日志定期清理。③设置告警规则→Error及以上级别→自动告警。④日志时间同步→NTP→所有设备时间一致。' },
        { id: 'nettech_netflow', title: 'NetFlow流量分析', desc: 'NetFlow=Cisco开发的流量统计技术→Flow=五元组(源IP·目的IP·源端口·目的端口·协议)相同的包集合。工作流程：①设备采集Flow→缓存→到期或满→导出Flow记录。②Flow Collector收集器→接收Flow记录→存入数据库。③Flow Analyzer分析器→查询·可视化·报表→流量分析。一条Flow记录包含：五元组+包数·字节数·时间戳·入接口·出接口·TCP Flags·ToS。应用场景：①谁在占用带宽(Top Talkers)→②安全分析(异常流量·DDoS检测·扫描行为)→③容量规划(链路利用率趋势·何时扩容)→④计费(按流量计费)。替代：sFlow(采样·适用高速网络)·IPFIX(NetFlow v9的标准化版)。' },
    ],
    keyPatterns: { patterns: ['SNMP = 设备监控·OID·Get/Set/Trap', 'Syslog = 日志集中·Severity分级·告警联动', 'NetFlow = 流量统计·五元组·Top Talkers', 'OID = 对象标识符·MIB树的节点地址', 'Flow = 五元组(源IP·目的IP·源端口·目的端口·协议)'], explanation: '网络管理三件套：SNMP看状态·syslog看事件·NetFlow看流量——三者结合=网络可观测性。' },
    interviewQuestions: [
        { q: 'SNMP的Trap和Get有什么区别？', answer: 'Get=Manager主动问Agent("你CPU多少？")→轮询(Polling)→实时性取决于轮询间隔→间隔短=实时性好但开销大。Trap=Agent主动通知Manager("我接口down了！")→事件驱动→实时性高·开销小→但Trap是UDP不可靠→可能丢失。最佳实践：Trap做告警(接口down·CPU超阈值)→Get做监控(定期采集CPU·内存·带宽·画趋势图)→两者互补。SNMP V3的Inform=确认版Trap→Agent发Inform→Manager回复确认→Agent没收到确认→重发→解决Trap丢失问题。' },
        { q: '网络故障排查的一般步骤是什么？', answer: '自上而下或自下而上：自下而上(从物理层往上)：①物理层——线缆是否插好·灯亮不亮·接口UP/DOWN·CRC错误。②数据链路层——MAC地址学习·VLAN配置·Trunk·STP状态。③网络层——IP配置·子网掩码·网关·路由表·ACL。④传输层——端口是否开放(telnet·nc测试)·防火墙规则。⑤应用层——DNS解析·HTTP状态码·应用日志。推荐：分层排查·每次只验证一层→确定问题所在层→再深入该层。' }
    ],
    relations: ['nettech_switch', 'nettech_route'],
    examHighlight: true, examYears: [2024, 2025],
    selfTestQuestions: [
        { question: 'Syslog的Severity 0-7分别代表什么？', answer: '0Emergency(系统宕机)·1Alert(需立即处理)·2Critical(严重)·3Error(错误)·4Warning(警告)·5Notice(通知)·6Informational(信息)·7Debug(调试)。数字越小越紧急。', solutionLink: '0-7=从"天塌了"到"一切正常"的紧急程度递减' },
        { question: 'NetFlow的五元组是什么？', answer: '源IP·目的IP·源端口·目的端口·协议号(TCP=6·UDP=17)。这五个字段共同唯一标识一个"流"。', solutionLink: '五元组=网络中一条"会话"的唯一标识' }
    ],
    knowledgeChain: [
        { step: 1, name: 'SNMP', desc: '设备监控·OID·告警→网络状态可视化' },
        { step: 2, name: 'Syslog', desc: '日志集中·分级·告警→事件可追溯' },
        { step: 3, name: 'NetFlow', desc: '流量分析·Top Talkers·安全检测→流量可观测' },
        { step: 4, name: '网络运维工程师', desc: '监控+日志+流量+故障排查→网络运维全栈能力' }
    ]
},

// ===== 网络系统集成与管理 =====
netinteg_cabling: { title: '综合布线', icon: '🔗', course: '网络系统集成与管理', courseId: 'netinteg',
    desc: '综合布线是网络系统集成的物理基础。从六大子系统设计到线缆标准选择，从机房建设规范到施工验收——综合布线决定了网络的物理可靠性和可扩展性，是"一次性投入、长期受益"的基础设施。',
    summaryCard: '六大子系统：工作区·水平干线·管理间·垂直干线·设备间·建筑群→结构化·模块化·标准化。线缆标准：Cat5e(1000Mbps·100MHz)→Cat6(10Gbps@55m·250MHz)→Cat6a(10Gbps@100m·500MHz)→Cat7(10Gbps·600MHz·S/FTP屏蔽)。光纤：单模(9/125μm·远距离·激光)→多模(50/125μm·短距离·LED)。机房建设：供电(UPS双路冗余)·制冷(精密空调恒温恒湿)·防雷接地·消防(气体灭火)。',
    whyLearn: '一句话本质：综合布线=大楼的"神经系统"——网线是神经纤维，布线系统是神经通路，机房是大脑。\n场景例子：某公司装修新办公室→需要300个工位网络→不规划综合布线→网线乱拉→2年后新增2个部门→找不到线缆→排查故障困难→结构化布线=每个工位一个信息点→配线架跳线→管理方便·扩容简单。',
    keyPoints: [
        { id: 'netinteg_design', title: '综合布线系统设计', desc: '六大子系统(TIA/EIA-568标准)：①工作区子系统——信息插座到终端设备→线缆≤5米→面板+模块+跳线。②水平干线子系统——管理间到工作区信息插座→线缆≤90米→多采用Cat6/Cat6a。③管理间子系统——每层配线间→配线架+跳线→连接水平干线和垂直干线。④垂直干线子系统——楼层之间→连接管理间和设备间→光纤或大对数电缆→≤500米。⑤设备间子系统——楼宇主配线间→核心交换机·服务器·PBX→UPS·空调·防雷。⑥建筑群子系统——楼宇之间→光纤(室外铠装)→地下管沟/架空。设计原则：①实用性——满足当前需求·适度超前。②灵活性——信息点可在配线架跳线换位置。③模块化——标准化接口·任意设备可接入。④可扩展性——预留扩展空间(20%冗余)。⑤经济性——不盲目追求最高标准·Cat6足够不必要Cat7。' },
        { id: 'netinteg_cable', title: '线缆标准与选择', desc: '双绞线：Cat5e——1000Mbps·100MHz·24AWG·100米→已基本淘汰。Cat6——10Gbps@55米·1000Mbps@100米·250MHz·23AWG→当前主流。Cat6a——10Gbps@100米·500MHz→屏蔽更好·线径更粗。Cat7——10Gbps·600MHz·S/FTP每对屏蔽+总屏蔽→数据中心·但非TIA标准。Cat8——25Gbps/40Gbps@30米·2000MHz→数据中心短距离。屏蔽类型：UTP(非屏蔽·最常用·便宜·易安装)→F/UTP(总屏蔽·铝箔)→S/FTP(每对屏蔽+总编织网·最高级别·数据中心)。光纤：单模SMF(9/125μm·OS1/OS2·1310/1550nm激光·传输距离10km+·适合园区/城域网)→多模MMF(50/125μm·OM3/OM4/OM5·850nm VCSEL·传输距离100m-550m·适合数据中心/楼宇内)。选择：桌面→Cat6 UTP。无线AP→Cat6a(10Gbps)。楼层间→多模光纤。楼宇间→单模光纤。' },
        { id: 'netinteg_datacenter', title: '机房建设规范', desc: '机房建设三大要素：①供电系统——双路市电+柴油发电机+UPS(不间断电源)→UPS电池容量按满载N+1冗余设计→PDU配电单元(机柜级)·ATS自动转换开关。②制冷系统——精密空调(恒温恒湿)→温度18-27℃·湿度40-60%·露点5.5-15℃→冷通道封闭(冷热隔离)→节能。③防雷接地——一级防雷(建筑入口·10/350μs波形)→二级防雷(配电柜·8/20μs)→三级防雷(机柜PDU)→接地电阻≤1Ω→等电位连接(所有金属设备同电位)。④消防——气体灭火(FM-200·七氟丙烷·IG541)→不导电·不损坏设备→烟感+温感+极早期(VESDA)→自动联动(关闭空调·关闭防火阀·释放气体)。⑤综合监控——动力环境监控(温湿度·漏水·门禁·视频)→BMS楼宇管理系统。Tier等级：Tier I(基本·99.671%)→Tier II(冗余组件·99.741%)→Tier III(并行维护·99.982%)→Tier IV(容错·99.995%)。' },
    ],
    keyPatterns: { patterns: ['六大子系统 = 工作区·水平·管理间·垂直·设备间·建筑群', 'Cat6 = 250MHz·1Gbps@100m·10Gbps@55m', '单模光纤 = 9/125μm·远距离·激光·园区/城域网', 'UPS = 不间断电源·N+1冗余·电池容量', 'Tier等级 = 机房可靠性·I~IV·99.671%~99.995%'], explanation: '综合布线=物理基础设施·一次性投入·长期受益·设计时就要考虑10年后的需求。' },
    interviewQuestions: [
        { q: 'Cat5e和Cat6的区别是什么？', answer: 'Cat5e：1000Mbps·100MHz带宽·24AWG线径。Cat6：10Gbps(55米内)·250MHz带宽·23AWG(更粗)·内部有十字骨架(减少串扰)。Cat6优势：频率更高→抗干扰更强→未来10Gbps升级不需要换线。成本差异：Cat6比Cat5e贵约20-30%。建议：新布线全部用Cat6/Cat6a→Cat5e已淘汰。注意：Cat6系统必须全线Cat6(线缆+模块+配线架+跳线)→否则整体性能降级。' },
        { q: '机房的UPS供电系统如何设计？', answer: '设计步骤：①计算总负载——所有设备功率之和+20%余量。②选择UPS容量——总负载×1.2(考虑功率因数)。③电池容量——按满载N+1冗余→电池续航时间=电池容量(Ah)×电池电压(V)×效率/负载功率→通常设计15-30分钟(给发电机启动时间)。④冗余设计——N+1(UPS模块比实际需要的多1个·任一模块故障不影响)。⑤配电——双路市电→ATS→UPS→PDU→机柜。⑥维护旁路——UPS需要维护时→切换到旁路(市电直供)→不间断供电。' }
    ],
    relations: ['netinteg_server'],
    examHighlight: true, examYears: [2023, 2024, 2025],
    selfTestQuestions: [
        { question: '综合布线中水平干线的最大长度是多少？', answer: '90米(水平线缆)+5米(工作区跳线)+5米(配线间跳线)=100米(通道总长)。90米是铜缆以太网的理论极限。', solutionLink: '90+5+5=100米·铜缆以太网最大距离' },
        { question: '什么时候用单模光纤，什么时候用多模光纤？', answer: '单模=远距离(10km+)+高带宽·适合园区/城域网·光模块贵。多模=短距离(≤550m)+数据中心/楼宇内·光模块便宜。楼宇间→单模。数据中心内部→多模。', solutionLink: '单模=远·多模=近·距离决定一切' }
    ],
    knowledgeChain: [
        { step: 1, name: '六大子系统', desc: '结构化布线→标准化→模块化→可扩展' },
        { step: 2, name: '线缆标准', desc: 'Cat5e→Cat6→Cat6a→光纤→按需选择' },
        { step: 3, name: '机房建设', desc: '供电·制冷·防雷·消防·监控→高可用基础设施' },
        { step: 4, name: '网络系统集成工程师', desc: '布线+设备+服务器+管理→全栈集成能力' }
    ]
},

netinteg_server: { title: '服务器管理', icon: '🖥️', course: '网络系统集成与管理', courseId: 'netinteg',
    desc: '服务器管理是网络系统运维的核心。从Windows Server AD域控到Linux服务器配置，从虚拟化VMware/KVM到云管理——服务器是网络服务的容器，管理好服务器就是管理好整个IT基础设施。',
    summaryCard: 'Windows Server：AD域控(Active Directory·用户管理·组策略·DNS·DHCP)→文件服务器·打印服务器·IIS。Linux服务器：SSH(远程管理)·Apache/Nginx(Web)·MySQL(数据库)·iptables/firewalld(防火墙)。虚拟化：VMware ESXi(企业级·vSphere·vCenter)→KVM(开源·Linux内核)→Hyper-V(Windows)。云管理：混合云(私有云+公有云)→OpenStack(开源私有云平台)。',
    whyLearn: '一句话本质：服务器管理=IT服务的"后勤保障"——服务器是房子的地基，AD是门禁系统，虚拟化是空间折叠术。\n场景例子：某公司有200名员工→需要统一登录→Windows AD域控(一个账号登录所有电脑)→组策略(统一桌面·禁用USB·安装软件)→文件服务器(部门共享文件夹+权限)→打印机服务器(所有人共享打印机)→IT管理者只需在一个console管理200人。',
    keyPoints: [
        { id: 'netinteg_windows', title: 'Windows Server配置', desc: 'Windows Server五大核心角色：①Active Directory域控——AD=Windows网络管理的核心·用户·计算机·组·组织单位OU→集中管理。AD DS(域服务)五大角色FSMO：Schema Master(架构主机·域林唯一)·Domain Naming Master(域命名主机·域林唯一)·PDC Emulator(主域控模拟器·时间同步·密码修改)·RID Master(RID主机·分配SID)·Infrastructure Master(基础设施主机·跨域引用更新)。②DNS服务器——域名解析·AD集成区域(AD域必须DNS)→正向查找(域名→IP)·反向查找(IP→域名)。③DHCP服务器——自动分配IP地址→地址池(Scope)→租约(Lease·默认8天)→保留(Reservation·MAC绑定IP)。④文件服务器——NTFS权限(完全控制·修改·读取和执行·读取·写入)→共享权限(与NTFS权限取交集)。⑤打印服务器——集中管理打印机→驱动部署·打印队列·权限控制。组策略GPO：统一管理→安全策略(密码策略·锁屏策略)·软件部署(批量安装·卸载)·桌面配置(统一壁纸·快捷方式)·脚本(开机/关机·登录/注销)。' },
        { id: 'netinteg_linux', title: 'Linux服务器配置', desc: 'Linux服务器四大基础服务：①SSH远程管理——sshd服务·端口22·密钥认证(ed25519·比密码安全·免密登录)→禁止root登录·修改默认端口(防暴力破解)。②Web服务器——Apache(httpd·多进程模型·.htaccess)·Nginx(事件驱动·高并发·反向代理·负载均衡)→Nginx更轻量·适合高并发静态文件。③MySQL/MariaDB数据库——安装·初始化·创建用户·授权·远程访问·备份(mysqldump·binlog·xtrabackup)。④防火墙——iptables(传统·netfilter框架·规则链)→firewalld(动态·zone区域·service服务·D-Bus接口)→nftables(新一代·替代iptables)。Linux管理工具：Cockpit(Web管理界面·CPU·内存·存储·网络·日志)→Webmin(功能更丰富·模块化)。systemd：systemctl start/stop/enable/status→服务管理·journalctl查看日志。' },
        { id: 'netinteg_vm', title: '虚拟化与云管理', desc: '虚拟化技术对比：①VMware ESXi——企业级Type 1 Hypervisor(裸金属)·vSphere(管理平台)·vCenter(集中管理多ESXi)→vMotion(热迁移·虚拟机运行时从一台ESXi迁移到另一台·不断服务)·HA(高可用·物理机故障→虚拟机自动重启)·DRS(分布式资源调度·自动负载均衡)→功能最完善·需付费。②KVM(Kernel-based Virtual Machine)——Linux内核虚拟化模块·Type 1+Type 2混合·QEMU用户态管理→libvirt统一管理接口(支持KVM·Xen·LXC)→virt-manager图形界面·virsh命令行。③Hyper-V——Windows内建·Type 1→适合Windows环境。④Docker容器——vs虚拟机：容器共享宿主机内核·启动秒级·资源占用少·适合微服务。虚拟机独立内核·隔离更强·启动分钟级·适合需要完整OS的场景。OpenStack：开源私有云平台→Nova(计算)·Neutron(网络)·Cinder(块存储)·Swift(对象存储)·Keystone(认证)·Glance(镜像)·Horizon(Web界面)→模块化·可大规模部署。' },
    ],
    keyPatterns: { patterns: ['AD = Active Directory·域控·用户管理·Windows网络核心', 'SSH = 安全Shell·远程管理·密钥认证', 'ESXi = VMware企业级Hypervisor·vMotion热迁移', 'KVM = 开源Linux内核虚拟化·libvirt管理', 'Docker = 容器·共享内核·秒级启动·微服务'], explanation: '服务器管理=Windows(AD域控)+Linux(SSH/Web/DB/防火墙)+虚拟化(ESXi/KVM/Docker)=三位一体。' },
    interviewQuestions: [
        { q: 'VMware ESXi和KVM的区别？', answer: 'VMware ESXi：企业级·功能完善(vMotion·HA·DRS·vSAN)·vCenter集中管理·需付费·商业支持。KVM：Linux内核自带的虚拟化·开源免费·libvirt统一管理·OpenStack默认Hypervisor。选择：预算充足+需要企业级功能→VMware。预算有限+技术团队强→KVM。混合使用：核心业务用VMware·开发测试用KVM。' },
        { q: 'Active Directory域控的五大FSMO角色是什么？', answer: 'Schema Master架构主机(域林唯一·修改AD架构)→Domain Naming Master域命名主机(域林唯一·添加/删除域)→PDC Emulator(主域控模拟器·域内唯一·时间同步·密码修改)→RID Master(RID主机·域内唯一·分配SID)→Infrastructure Master(基础设施主机·域内唯一·跨域引用更新)。多域环境需合理分布FSMO角色→避免单点故障。' }
    ],
    relations: ['netinteg_cabling'],
    examHighlight: true, examYears: [2023, 2024, 2025],
    selfTestQuestions: [
        { question: 'Docker和虚拟机的核心区别是什么？', answer: 'Docker共享宿主机内核→启动秒级·资源占用少·适合微服务。虚拟机独立内核→隔离更强·启动分钟级·适合需要完整OS的场景。Docker不能跑Windows容器(除非在Windows宿主机上)·虚拟机可以跑任何OS。', solutionLink: 'Docker=轻量·共享内核·VM=完整·独立内核' },
        { question: 'Linux服务器如何加固安全？', answer: '①禁止root SSH登录·使用密钥认证·改默认端口。②防火墙只开放必要端口。③定期更新补丁。④SELinux/AppArmor强制访问控制。⑤安装fail2ban(防暴力破解)。⑥定期审计日志(auditd)。⑦最小化安装(只装需要的包)。', solutionLink: 'Linux安全=最小权限·最小暴露·定期更新·审计日志' }
    ],
    knowledgeChain: [
        { step: 1, name: 'Windows Server', desc: 'AD域控·DNS·DHCP·文件·打印→Windows网络管理' },
        { step: 2, name: 'Linux服务器', desc: 'SSH·Web·DB·防火墙→开源服务器管理' },
        { step: 3, name: '虚拟化', desc: 'ESXi·KVM·Docker→资源池化·弹性伸缩' },
        { step: 4, name: '系统集成工程师', desc: '布线+设备+服务器+虚拟化+云→全栈集成能力' }
    ]
}

};
if(typeof knowledgeDataBigdata === 'object'){ Object.assign(knowledgeDetails, knowledgeDataBigdata); }