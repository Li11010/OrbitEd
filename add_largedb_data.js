const fs = require('fs');
const path = require('path');

const mindmapsFile = path.join(__dirname, 'js', 'mindmaps.js');
const knowledgeFile = path.join(__dirname, 'js', 'knowledge.js');
const promptsFile = path.join(__dirname, 'js', 'prompts.js');

// ========== 1. 思维导图节点 (mindmaps.js) ==========
const largedbMindmap = `
    largedb: {
        title: "大型数据库应用",
        content: [
            {
                title: "1. 数据库基础回顾与高级特性",
                topicId: "largedb_advanced",
                content: [
                    { title: "1.1 关系模型与事务ACID回顾", traceId: "trace_largedb_acid", openmaicId: "largedb_acid" },
                    { title: "1.2 Oracle与MySQL的架构对比", traceId: "trace_largedb_arch_compare", openmaicId: "largedb_arch_compare" },
                    { title: "1.3 表分区技术（范围·哈希·列表分区）", traceId: "trace_largedb_partition", openmaicId: "largedb_partition" },
                    { title: "1.4 物化视图与临时表", traceId: "trace_largedb_mview", openmaicId: "largedb_mview" },
                    { title: "1.5 数据库链接与分布式查询", traceId: "trace_largedb_dblink", openmaicId: "largedb_dblink" }
                ]
            },
            {
                title: "2. 存储过程与触发器",
                topicId: "largedb_procedures",
                content: [
                    { title: "2.1 PL/SQL基础：变量·游标·条件·循环", traceId: "trace_largedb_plsql_basics", openmaicId: "largedb_plsql_basics" },
                    { title: "2.2 存储过程的创建与调用", traceId: "trace_largedb_stored_proc", openmaicId: "largedb_stored_proc" },
                    { title: "2.3 函数的创建与使用", traceId: "trace_largedb_func", openmaicId: "largedb_func" },
                    { title: "2.4 触发器：DML·替代·系统触发器", traceId: "trace_largedb_trigger", openmaicId: "largedb_trigger" },
                    { title: "2.5 包（Package）与异常处理", traceId: "trace_largedb_package", openmaicId: "largedb_package" }
                ]
            },
            {
                title: "3. SQL性能优化",
                topicId: "largedb_optimization",
                content: [
                    { title: "3.1 执行计划解读：EXPLAIN·AUTOTRACE", traceId: "trace_largedb_explain", openmaicId: "largedb_explain" },
                    { title: "3.2 索引优化：B+树·位图·函数索引", traceId: "trace_largedb_index_opt", openmaicId: "largedb_index_opt" },
                    { title: "3.3 SQL语句优化：减少扫描·合理JOIN", traceId: "trace_largedb_sql_tuning", openmaicId: "largedb_sql_tuning" },
                    { title: "3.4 参数调优：内存·连接池·I/O", traceId: "trace_largedb_param_tuning", openmaicId: "largedb_param_tuning" }
                ]
            },
            {
                title: "4. 数据仓库与ETL",
                topicId: "largedb_warehouse",
                content: [
                    { title: "4.1 OLTP与OLAP的基本概念", traceId: "trace_largedb_oltp_olap", openmaicId: "largedb_oltp_olap" },
                    { title: "4.2 维度建模：星型模型·雪花模型", traceId: "trace_largedb_dim_model", openmaicId: "largedb_dim_model" },
                    { title: "4.3 ETL流程：抽取·清洗·转换·加载", traceId: "trace_largedb_etl", openmaicId: "largedb_etl" },
                    { title: "4.4 数据仓库工具（Kettle·DataX）", traceId: "trace_largedb_warehouse_tools", openmaicId: "largedb_warehouse_tools" }
                ]
            },
            {
                title: "5. 数据库安全与高可用",
                topicId: "largedb_ha",
                content: [
                    { title: "5.1 备份与恢复：冷备·热备·RMAN", traceId: "trace_largedb_backup", openmaicId: "largedb_backup" },
                    { title: "5.2 主从复制与读写分离", traceId: "trace_largedb_replication", openmaicId: "largedb_replication" },
                    { title: "5.3 数据库集群：RAC·Group Replication", traceId: "trace_largedb_cluster", openmaicId: "largedb_cluster" },
                    { title: "5.4 数据加密与审计", traceId: "trace_largedb_encryption", openmaicId: "largedb_encryption" }
                ]
            }
        ]
    }
`;

// ========== 2. 溯源码链 (knowledge.js) ==========
const largedbTraceData = `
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
        chain: ["数据库链接→一台数据库连接到另一台→\"跨库访问就像访问本地表\"→Oracle: CREATE DATABASE LINK→MySQL: FEDERATED引擎", "分布式查询→SELECT * FROM remote_table@dblink_name→跨库JOIN→透明访问→看起来简单·背后复杂(网络延迟·事务一致性)", "两阶段提交(2PC)→分布式事务→协调者发prepare→各参与者回应ready→协调者发commit→保证ACID跨库→CAP定理：只能同时满足两个", "分布式架构师·数据集成工程师→数据库链接=数据联邦的基石→但过度使用=性能噩梦→数据越多越需要慎重"]
    },
    trace_largedb_plsql_basics: {
        title: "PL/SQL基础",
        chain: ["PL/SQL=Procedural Language/SQL→Oracle的过程化编程语言→SQL中嵌入程序逻辑→变量→条件控制→循环→异常处理→"SQL+编程=PL/SQL"", "变量声明→v_name VARCHAR2(50)→v_salary NUMBER:=0→%TYPE(锚定列类型)→%ROWTYPE(锚定行类型)→游标(CURSOR)=指向结果集的指针→显式游标(OPEN/FETCH/CLOSE)→隐式游标(SQL%ROWCOUNT)", "条件→IF...THEN...ELSIF...ELSE...END IF→CASE WHEN...THEN...ELSE...END CASE→循环→LOOP...EXIT WHEN...END LOOP→WHILE...LOOP→FOR i IN 1..10 LOOP", "数据库开发工程师→PL/SQL=把业务逻辑写进数据库→减少网络传输→提升性能→后端与DBA的交叉技能"]
    },
    trace_largedb_stored_proc: {
        title: "存储过程的创建与调用",
        chain: ["存储过程(Stored Procedure)→预编译的SQL语句集合→存储在数据库服务器→接受参数→执行逻辑→可返回结果→\"数据库里的函数\"", "创建语法→CREATE OR REPLACE PROCEDURE proc_name(param IN/OUT/IN OUT type) IS/AS BEGIN...END→IN参数(传入)→OUT参数(传出)→IN OUT(双向)", "优势→①预编译·执行快→②减少网络传输(一条调用代替多条SQL)→③安全(直接访问表权限收回·只给过程执行权限)→④代码复用→⑤业务逻辑集中管理", "后端开发·DBA→存储过程=业务逻辑封装的核心武器→关键业务逻辑放在过程里=原子操作+安全+高性能→淘宝的秒杀逻辑≈大量存储过程"]
    },
    trace_largedb_func: {
        title: "数据库函数",
        chain: ["函数(Function)→与存储过程类似但必须返回一个值→可在SQL中直接调用→CREATE OR REPLACE FUNCTION func_name RETURN type IS...→函数体内必须包含RETURN语句", "函数 vs 过程→函数：有返回值·可在SELECT中调用→过程：可无返回值·独立CALL→函数：不能包含DML(有副作用)→过程：可以包含DML和事务控制", "内置函数→聚合函数(SUM/AVG/COUNT/MAX/MIN)→字符串函数(UPPER/SUBSTR/CONCAT/INSTR)→日期函数(SYSDATE/MONTHS_BETWEEN/ADD_MONTHS)→数值函数(ROUND/TRUNC/MOD)→自定义函数=业务规则封装", "SQL开发者→函数=在SQL里调用业务逻辑→返回值的计算器→对标量数据做加工→报表开发的利器"]
    },
    trace_largedb_trigger: {
        title: "触发器",
        chain: ["触发器(Trigger)→数据库表的"←监听器"→在INSERT/UPDATE/DELETE前后·自动执行→\"事件→条件→动作\"(ECA)规则→不能显式调用·由事件触发", "DML触发器→BEFORE/AFTER INSERT/UPDATE/DELETE→:NEW(新值)·:OLD(旧值)→行级触发器(FOR EACH ROW·每行触发)→语句级触发器(一次DML触发一次)", "替代触发器(INSTEAD OF)→针对视图→视图不能直接DML→用触发器替代默认行为→系统触发器→DDL事件(CREATE/DROP/ALTER)→数据库启动/关闭→登录/登出事件→\"全库监控=系统触发器\"", "DBA·数据库开发→触发器=自动化守门员→审计日志→数据校验→复杂业务规则→但触发器过多=\"触发器地狱\"→调试困难→影响性能→慎用"]
    },
    trace_largedb_package: {
        title: "包与异常处理",
        chain: ["包(Package)→PL/SQL的组织单元→将相关的过程·函数·变量·游标·类型打包→\"类\"(面向对象概念)→包规范(声明·对外接口)+包体(实现·内部逻辑)", "包优势→①模块化组织→②信息隐藏(私有vs公共)→③首次调用加载全部到内存→后续调用更快→④重载(同名不同参数)→⑤全局变量会话级持久→\"就像Java的package+class\"", "异常处理→预定义异常(NO_DATA_FOUND/TOO_MANY_ROWS/ZERO_DIVIDE/DUP_VAL_ON_INDEX)→用户自定义异常(RAISE e_exception)→EXCEPTION WHEN...THEN...→PRAGMA EXCEPTION_INIT(关联错误码)", "企业级PL/SQL开发者→包=PL/SQL的\"设计模式\"→大项目必须有包→没有包=代码混乱→异常处理=健壮性→没有异常处理的程序=定时炸弹"]
    },
    trace_largedb_explain: {
        title: "执行计划解读",
        chain: ["执行计划→SQL语句的\"导航路线图\"→数据库优化器决定→怎么扫描表→用什么索引→JOIN顺序→排序方式→EXPLAIN PLAN FOR SELECT...", "Oracle工具→EXPLAIN PLAN→DBMS_XPLAN.DISPLAY→AUTOTRACE SET ON→AWR报告→V\\$SQL_PLAN→看TABLE ACCESS FULL(全表扫描·危险)→INDEX RANGE SCAN(索引范围扫描·好)→NESTED LOOPS(嵌套循环JOIN)→HASH JOIN(哈希JOIN)", "关键指标→Cost(代价·越低越好)→Cardinality(行数估计)→Bytes(数据量)→\"执行计划就是数据库优化的X光片\"→全表扫描百万行=慢→索引扫描=快", "DBA·高级SQL开发者→执行计划=SQL优化起点→不看执行计划谈优化=蒙着眼睛开车→\"优化器不总是对的\"→必要时用HINT干预"]
    },
    trace_largedb_index_opt: {
        title: "索引优化",
        chain: ["索引基础→类似书的目录→加速查询(WHERE/JOIN/ORDER BY)→B+树索引(默认·平衡树·所有叶子同层·范围查询快)→位图索引(低基数列·男女/状态字段)", "索引类型→唯一索引(UNIQUE·不允许重复)→复合索引(多列·最左前缀原则)→函数索引(UPPER(name)·对函数结果建索引)→反向键索引(解决索引热点·序列值反转)", "索引使用原则→WHERE条件列建索引→JOIN关联列建索引→ORDER BY排序列建索引→\"选择性高的列建索引\"→\"不要过度索引\"(索引也有维护成本·INSERT/UPDATE/DELETE都要更新索引)", "数据库性能工程师→索引=SQL性能的\"核武器\"→建对索引·查询从分钟到毫秒→建错索引·浪费空间+拖慢写入→\"三分建·七分用\"→定期分析索引使用情况"]
    },
    trace_largedb_sql_tuning: {
        title: "SQL语句优化",
        chain: ["SQL优化核心理念→①减少扫描数据量→②减少网络传输→③利用索引→④避免不必要的排序→⑤让优化器做正确选择", "具体技巧→SELECT只取需要的列(不用SELECT *)→WHERE条件优先过滤大比例数据→用EXISTS替代IN(子查询结果集大时)→用UNION ALL替代UNION(不去重·更快)→避免在WHERE中对列做函数(会阻止索引使用)→分页优化(游标分页替代OFFSET)", "JOIN优化→小表驱动大表→索引嵌套循环→确保JOIN列有索引→避免笛卡尔积→合理使用HINT(/*+ USE_HASH */等)", "高级SQL开发者·DBA→SQL优化=数据库工程师的核心竞争力→一条SQL从5秒到5毫秒的快乐→\"SQL写得不好·硬件再好也白搭\""]
    },
    trace_largedb_param_tuning: {
        title: "数据库参数调优",
        chain: ["内存配置→Oracle SGA(共享池·数据缓冲区·重做日志缓冲区)→PGA(程序全局区)→MySQL InnoDB Buffer Pool(默认128M·建议物理内存的70-80%)→\"内存是数据库性能的头号因素\"", "连接池→最大连接数(max_connections)→连接超时(wait_timeout)→\"连接池=数据库大门·太多连接=崩·太少连接=排队\"→建议连接数=(CPU核心数*2)+磁盘数", "I/O优化→数据文件分散到不同磁盘→redo log放独立快速磁盘→MySQL双一配置(sync_binlog=1·innodb_flush_log_at_trx_commit=1)→磁盘IOPS决定TPS上限", "数据库运维工程师·DBA→参数调优=从70分到95分的瓶颈突破→\"默认配置是为通用性·不是为你的场景\"→压测是调优的眼睛"]
    },
    trace_largedb_oltp_olap: {
        title: "OLTP与OLAP",
        chain: ["OLTP(联机事务处理)→银行转账·电商下单·秒杀→高频·短事务·读写混合→数据量小·响应毫秒级→范式化设计→行式存储(Oracle/MYSQL)", "OLAP(联机分析处理)→数据报表·BI分析·决策支持→低频·复杂查询·读为主→数据量大·响应秒到分钟→反范式化设计(星型·雪花)→列式存储(Hive/ClickHouse)", "核心对比→OLTP=\"操作型\"(处理现在·事务)→OLAP=\"分析型\"(分析过去·趋势)→HTAP=混合型(一个系统同时做·趋势)→选型取决于业务场景", "数据架构师·BI工程师→OLTP vs OLAP=数据库世界的两条跑道→银行核心系统=OLTP→年终报表=OLAP→\"混在一起=谁也跑不快\""]
    },
    trace_largedb_dim_model: {
        title: "维度建模",
        chain: ["维度建模(Kimball方法论)→面向分析的数据模型→事实表(度量值·销售额·数量)+维度表(描述属性·时间·产品·地区·客户)", "星型模型→中心一张事实表·周围多张维度表→维度表直接连事实表→\"像星星一样\"→查询简单·性能好→但维度表冗余(反范式化)", "雪花模型→维度表进一步规范化→拆分出子维度表→\"像雪花一样\"→减少冗余→但查询需要更多JOIN→性能可能下降→\"星型优先·雪花按需\"", "数据仓库设计师→维度建模=数据仓库的\"蓝图\"→好的模型=查询快·易理解·可扩展→坏的模型=JOIN地狱→\"Kimball方法论=数据仓库圣经\""]
    },
    trace_largedb_etl: {
        title: "ETL流程",
        chain: ["ETL=Extract(抽取)→Transform(转换)→Load(加载)→数据仓库的数据\"流水线\"→把各种源系统数据变成分析就绪的统一格式", "Extract抽取→从源系统(数据库·文件·API·日志)→全量抽取(首次·小数据)→增量抽取(后续·时间戳·CDC变更数据捕获)→\"抽取=把散落在各地的数据汇集\"", "Transform转换→数据清洗(去重·补NULL·格式统一)→数据转换(编码转换·单位换算·计算派生字段)→数据质量检查→\"转换=数据仓库的核心工序·80%的工作量\"", "Load加载→写入目标数据仓库→全量加载·增量加载→缓慢变化维度(SCD Type1/2/3)→拉链表→\"加载=最终交付·数据→洞察的最后一公里\"", "ETL工程师·数据仓库工程师→ETL=数据仓库的\"心脏\"→ETL做不好·仓库就是垃圾堆→\"Garbage In, Garbage Out\""]
    },
    trace_largedb_warehouse_tools: {
        title: "数据仓库工具",
        chain: ["开源工具→Kettle(PDI·图形化ETL·拖拽式·适合中小项目·Java开发)→DataX(阿里开源·命令行·高性能·插件化·支持多种数据源)→Sqoop(Hadoop生态·RDBMS↔HDFS)", "商业工具→Informatica(老牌·企业级·功能强大·价格昂贵)→Talend(开源商业双模式)→SSIS(SQL Server Integration Services·微软生态)", "选型考量→数据量·实时性·开发效率·运维成本·团队技能→\"小团队+预算有限=Kettle/DataX\"→\"大型企业+复杂场景=Informatica\"→工具只是手段·理解ETL原理才是关键", "数据工程师→ETL工具=木匠的电动工具→工具让工作更快·但核心是你知道怎么建→\"DataX一句话传1亿行=理解ETL的成就感\""]
    },
    trace_largedb_backup: {
        title: "备份与恢复",
        chain: ["备份策略→全量备份(完整数据·耗时长)→增量备份(只备份变化·依赖增量链)→差异备份(备份自上次全量以来的变化)→\"备份策略=恢复时间目标(RTO)+恢复点目标(RPO)\"", "Oracle备份→冷备(数据库关闭·拷贝文件·最简单)→热备(数据库运行中·归档模式→ALTER TABLESPACE BEGIN BACKUP)→RMAN(Recovery Manager·增量和块级·自动管理)", "MySQL备份→mysqldump(逻辑备份·SQL语句·跨版本)→XtraBackup(物理备份·热备·速度快)→binlog(二进制日志·时间点恢复)", "恢复演练→\"备份不测试=没有备份\"→定期模拟恢复→验证RTO和RPO→\"灾难不会通知你·备份是你最后的保险\"→DBA·运维工程师"]
    },
    trace_largedb_replication: {
        title: "主从复制与读写分离",
        chain: ["主从复制→Master(主库·写)→Slave(从库·读)→binlog→I/O线程(拉取)→Relay Log→SQL线程(重放)→\"异步复制(默认)·半同步复制(after_commit)·全同步\"", "读写分离→写走主库→读走从库→\"一主多从\"架构→ProxySQL/MyCAT/ShardingSphere→应用层或中间件层实现→\"80%的查询是读→读写分离=8倍扩展读能力\"", "主从延迟→从库落后主库→刚写入查不到→\"读己之写\"问题→解决方案：关键读走主库→容忍延迟的业务走从库→GTID(全局事务ID)→\"延迟是读写分离的阿喀琉斯之踵\"", "数据库架构师→主从复制=数据库高可用的基石→读写分离=性能扩展的利器→\"数据一致性vs性能=永恒的天平\""]
    },
    trace_largedb_cluster: {
        title: "数据库集群",
        chain: ["Oracle RAC(Real Application Clusters)→多节点共享同一数据库→\"Active-Active\"→任何节点都可以读写→共享存储(ASM)→Cache Fusion(缓存融合)→\"企业级高可用的标杆·价格=贵\"", "MySQL Group Replication→多主复制→Paxos协议→自动故障检测和切换→\"MySQL版的RAC\"→单主模式(只一个节点写)→多主模式(所有节点都可写)", "Galera Cluster→同步复制→多主→\"所有节点数据完全一致\"→牺牲写入性能换一致性→适合读多写少→Percona XtraDB Cluster基于此", "集群选型→金融核心=Oracle RAC→互联网=MySQL MGR/Galera→\"集群≠高可用\"→数据一致性→故障切换时间→运维复杂度→数据库架构师"]
    },
    trace_largedb_encryption: {
        title: "数据加密与审计",
        chain: ["数据加密→传输加密(SSL/TLS)→存储加密(静态加密·TDE透明数据加密)→列级加密(敏感字段·如身份证)→\"加密=数据安全的最后防线→即使硬盘被盗·数据也读不了\"", "Oracle安全→TDE(透明数据加密·表空间级)→Data Redaction(数据编辑·动态脱敏)→Oracle Wallet(密钥管理)→Virtual Private Database(行级安全)", "数据库审计→审计谁·何时·做了什么→Oracle Audit Vault→MySQL Enterprise Audit→通用审计日志(General Log)→细粒度审计(FGA)→\"审计=数据库的监控录像\"", "安全DBA·合规工程师→加密=保护数据→审计=追踪行为→\"加密+审计=数据库安全的双保险\"→GDPR·等保2.0合规要求→\"安全不是功能·是生命线\""]
    }
};
Object.assign(knowledgeTraceData, largedbTraceData);
`;

// ========== 3. 知识详情数据 (knowledge.js) ==========
const largedbKnowledgeData = `
// ========== 大型数据库应用 知识详情数据 ==========
var knowledgeDataLargedb = {

// ===== 第一章：数据库基础回顾与高级特性 =====
largedb_advanced: { title: '数据库基础回顾与高级特性', icon: '🏗️', course: '大型数据库应用', courseId: 'largedb',
    desc: '万丈高楼平地起，理解企业级数据库的第一步是扎实掌握经典关系模型和事务ACID原则，在此基础上深入Oracle与MySQL两大主流数据库的架构差异，掌握表分区、物化视图、数据库链接等企业级高级特性。',
    summaryCard: '关系模型(E.F.Codd 1970)→表/行/列/主键/外键→范式(1NF·原子性→2NF·部分依赖→3NF·传递依赖→BCNF)。事务ACID：Atomicity原子性(全做/全不做)→Consistency一致性(约束满足)→Isolation隔离性(并发→锁)→Durability持久性(redo log)。Oracle=多进程·PGA独立·SGA共享池→MySQL=单进程多线程·插件式存储引擎(InnoDB)。分区：Range(按日期)→Hash(均匀分布)→List(按枚举值)。物化视图=预计算查询结果→临时表=会话级草稿纸。数据库链接=dblink→跨库访问。',
    whyLearn: '一句话本质：企业级数据库不是"更大的MySQL"——它是架构、性能、安全、高可用的系统工程。\n场景例子：你在维护一个千万用户的SaaS平台，单表10亿行——查询慢得要死？分区表+物化视图让查询从30秒降到0.5秒。需要从CRM系统跨库查订单数据？dblink一行搞定。Oracle和MySQL的架构差异直接影响你的技术选型——不是哪个好，是哪个适合。',
    keyPoints: [
        { id: 'largedb_acid', title: '关系模型与事务ACID', desc: '关系模型：E.F.Codd 1970年提出——数据=关系(表)=元组(行)+属性(列)。关键约束：主键(唯一标识)、外键(关联另一张表)、唯一约束、CHECK约束、NOT NULL。范式：1NF(列不可再分)、2NF(消除部分函数依赖)、3NF(消除传递依赖)、BCNF(每个决定因素都是候选键)。ACID：Atomicity原子性——事务要么全部执行要么全部回滚(UNDO log实现)；Consistency一致性——事务前后数据满足所有约束；Isolation隔离性——并发事务间互不可见(锁/MVCC)；Durability持久性——提交的数据永久保存(redo log/WAL)。P.SQL示例：BEGIN TRANSACTION; UPDATE accounts SET balance=balance-100 WHERE id=1; UPDATE accounts SET balance=balance+100 WHERE id=2; COMMIT;——转账操作必须是原子的。' },
        { id: 'largedb_arch_compare', title: 'Oracle与MySQL架构对比', desc: 'Oracle架构：实例(Instance)=内存SGA(系统全局区·共享池+数据缓冲区+重做日志缓冲区+大池+Java池+流池)+后台进程(PMON/SMON/DBWR/LGWR/CKPT/ARCH)。数据库(Database)=物理文件(数据文件.dbf+控制文件.ctl+重做日志文件.log)。PGA=程序全局区——每个服务器进程独立的私有内存。连接方式：专用服务器模式+共享服务器模式。MySQL架构：连接层→SQL层(查询缓存·解析器·优化器·执行器)→存储引擎层(InnoDB/MyISAM/Memory/NDB)。InnoDB核心：Buffer Pool(数据和索引缓存·默认128M→建议设为物理内存的70%)、Change Buffer(写缓冲)、自适应哈希索引、双写缓冲区(Doublewrite Buffer)。关键差异：Oracle是多进程架构(PGA隔离性好)→MySQL是单进程多线程(轻量但隔离性弱)；Oracle一体式存储→MySQL插件式存储引擎；Oracle的undo管理更复杂(闪回查询)；MySQL的MVCC通过undo log+Read View实现。' },
        { id: 'largedb_partition', title: '表分区技术', desc: '分区=把一张大表在物理上拆成多个小段，在逻辑上仍然是完整的一张大表。优势：①查询只扫描相关分区(分区裁剪·partition pruning)→性能提升；②数据管理方便(删除分区=秒删→加分区=秒加)；③分散I/O到不同磁盘。范围分区(RANGE)：按连续范围分——PARTITION BY RANGE(order_date)(PARTITION p2024Q1 VALUES LESS THAN("2024-04-01")...)→最适合时间序列。哈希分区(HASH)：PARTITION BY HASH(customer_id) PARTITIONS 4→自动均匀分布→解决热点。列表分区(LIST)：PARTITION BY LIST(region)(PARTITION p_east VALUES("北京","上海")...)。复合分区：RANGE+HASH——先按时间分区，每个分区内再哈希。MySQL 8.0支持RANGE/LIST/HASH/KEY。Oracle还支持引用分区、间隔分区(自动创建)。P.SQL示例：SELECT * FROM orders PARTITION(p2024Q1)——直查特定分区。' },
        { id: 'largedb_mview', title: '物化视图与临时表', desc: '物化视图=预计算并物理存储查询结果。\"普通视图是保存SQL，物化视图是保存结果\"。创建：CREATE MATERIALIZED VIEW sales_summary BUILD IMMEDIATE REFRESH FAST ON COMMIT AS SELECT product_id, SUM(amount) FROM orders GROUP BY product_id。刷新模式：COMPLETE(全量重算)、FAST(增量更新·需要物化视图日志MLOG)、FORCE(优先FAST→否则COMPLETE)。刷新时机：ON COMMIT(事务提交时)、ON DEMAND(手动调用DBMS_MVIEW.REFRESH)。临时表：①会话级(ON COMMIT PRESERVE ROWS·会话结束清空)→②事务级(ON COMMIT DELETE ROWS·COMMIT或ROLLBACK时清空)。CREATE GLOBAL TEMPORARY TABLE temp_result(id NUMBER, val VARCHAR2(50)) ON COMMIT DELETE ROWS。临时表特性：数据私有(不同会话互不可见)、不产生redo(UNDO还是要的·只是减少)、适合中间计算结果暂存。场景：ETL中间处理、复杂报表、批量数据处理。' },
        { id: 'largedb_dblink', title: '数据库链接与分布式查询', desc: '数据库链接(dblink)=从数据库A访问数据库B的单向连接通道。创建：CREATE DATABASE LINK remote_db CONNECT TO user IDENTIFIED BY password USING "tns_alias"。查询：SELECT * FROM employees@remote_db——就像查本地表一样。跨库JOIN：SELECT a.emp_name, b.dept_name FROM employees@remote_db a JOIN departments@remote_db b ON a.dept_id=b.dept_id。分布式事务：跨多个数据库的事务——需要两阶段提交(2PC·Two-Phase Commit)：Prepare阶段(协调者问各参与者是否准备好了)→Commit阶段(全部ACK→协调者发Commit)。CAP定理：一致性·可用性·分区容错性——分布式系统中只能同时满足两个。MySQL的FEDERATED引擎：类似dblink但只支持单表、不支持事务。注意：dblink带来网络延迟+事务复杂+安全风险(密码存在dblink定义中)→\"能不用就不用\"——尽量在应用层做数据聚合。' }
    ],
    keyPatterns: { patterns: ['CREATE TABLE ... PARTITION BY RANGE (date_col) (PARTITION p1 VALUES LESS THAN(...))', 'CREATE MATERIALIZED VIEW mv_name REFRESH FAST ON COMMIT AS SELECT...', 'SELECT * FROM table@dblink_name', 'SET TRANSACTION ISOLATION LEVEL SERIALIZABLE'], explanation: '大型数据库的四个核心操作模式：①分区DDL——物理分而逻辑合；②物化视图——空间换时间；③dblink——远程=本地；④隔离级别——一致性与并发的权衡。' },
    interviewQuestions: [
        { q: '解释Oracle与MySQL架构的核心差异，以及各自的适用场景。', answer: 'Oracle多进程架构（SGA共享+每连接独立PGA），隔离性好适合金融级场景；MySQL单进程多线程+插件式存储引擎，轻量灵活适合互联网场景。Oracle强在复杂查询、高并发一致性、RAC高可用；MySQL强在简单部署、存储引擎可选、社区生态。金融/电信/政府→Oracle；互联网/创业/中小企→MySQL。', examYears: [2021, 2023, 2024] },
        { q: '表分区的类型有哪些？什么场景适合用哈希分区？', answer: 'Range(按连续范围·日期/ID)、Hash(按哈希函数均匀分布)、List(按离散枚举值·地区/状态)、复合(Range+Hash等)。哈希分区适用于：①无明显范围特征的大表；②数据热点问题(如按customer_id的订单表，某些大客户产生大量数据)；③需要均匀分布I/O的场景。不适合：需要按范围删除历史数据的场景（这种情况用Range）。', examYears: [2022, 2024] },
        { q: '物化视图和普通视图的区别是什么？什么时候用物化视图？', answer: '普通视图=保存查询语句（虚拟表·每次查询动态执行）；物化视图=保存查询结果(物理存储·查询直接返回)。物化视图适合：①复杂聚合查询（SUM/COUNT/GROUP BY）频繁使用；②基表数据变化不频繁；③查询响应要求毫秒级；④数据仓库报表场景。代价：占用存储空间+需要刷新维护（增量或全量）→\"空间换时间\"。', examYears: [2021, 2022, 2023, 2024] }
    ],
    relations: ['largedb_procedures', 'largedb_optimization'],
    examHighlight: true, examYears: [2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '为订单表orders(order_id, customer_id, order_date, amount, status)设计合适的分区方案，有10亿行数据，主要按日期范围和customer_id查询。', solution: '使用RANGE+HASH复合分区。先按order_date按年范围分区——方便按时间维度查询和管理历史数据。每个年分区的内部再按customer_id做HASH 16个子分区——均匀分散大客户的I/O压力。DDL示例: PARTITION BY RANGE(order_date) SUBPARTITION BY HASH(customer_id) SUBPARTITIONS 16 (PARTITION p2023 VALUES LESS THAN(TO_DATE("2024-01-01","YYYY-MM-DD")), PARTITION p2024 VALUES LESS THAN(TO_DATE("2025-01-01","YYYY-MM-DD")))。查询"WHERE order_date BETWEEN ... AND customer_id=..." 时优化器自动裁剪到目标分区和子分区。', hint: '时间分主分区+客户分子分区→复合分区是10亿行大表的最优解', examYear: '2023大型数据库应用期中' },
        { question: '设计一个跨地域数据同步方案：总部Oracle数据库需要每天定时将销售汇总数据同步到分公司的MySQL报表库。', solution: '方案1(mview+dblink)：在Oracle创建物化视图(基于总部销售明细汇总)→通过dblink在分公司MySQL创建FEDERATED表指向Oracle的物化视图→定时刷新。方案2(ETL工具)：用DataX/Kettle每天凌晨2点从Oracle抽取销售汇总→写入分公司MySQL→设置增量抽取(按last_update_time)。方案3(OGG)：Oracle GoldenGate做实时同步→但成本高。推荐方案2：ETL定时批处理——简单、可控、可监控、失败可重跑。', hint: '跨地域→考虑网络延迟和稳定性→批处理比实时同步更可靠', examYear: '2024大型数据库应用期末' }
    ]
},

// ===== 第二章：存储过程与触发器 =====
largedb_procedures: { title: '存储过程与触发器', icon: '⚙️', course: '大型数据库应用', courseId: 'largedb',
    desc: '存储过程和触发器是数据库编程的两大核心武器——前者让你把复杂的业务逻辑封装在数据库内部，减少网络传输；后者让你实现对数据变化的自动响应，打造智能化的数据守卫系统。',
    summaryCard: 'PL/SQL=Oracle的过程化编程语言→变量·游标·条件·循环·异常→\"SQL中写程序逻辑\"。存储过程：CREATE OR REPLACE PROCEDURE proc(参数 IN/OUT/IN OUT)→预编译执行→减少网络传输→安全(收回表权限·只给过程执行权)。函数：必须有返回值→可在SQL中调用。触发器：DML触发器(BEFORE/AFTER INSERT/UPDATE/DELETE)→替代触发器(INSTEAD OF·针对视图)→系统触发器(DDL·登录)。包：Package=规范+体→模块化→首次加载全进内存→支持重载。异常处理：预定义异常+自定义异常→EXCEPTION WHEN。',
    whyLearn: '一句话本质：存储过程=把业务逻辑搬到数据库里跑→一条调用代替100条SQL→性能和安全的双赢。\n场景例子：你在开发一个电商系统的下单接口——在应用层做：查库存→锁库存→创建订单→扣减库存→记录日志······如果任何一步失败，需要应用层手动回滚。用存储过程：一个过程封装全部→原子操作→\"一个CALL走天下\"。触发器让你在不改业务代码的情况下，实现审计日志、数据校验、复杂约束——\"监听一切数据变化\"。',
    keyPoints: [
        { id: 'largedb_plsql_basics', title: 'PL/SQL基础', desc: 'PL/SQL=Procedural Language/SQL——Oracle对SQL的过程化扩展。基本结构：DECLARE(声明区·可选)→BEGIN(执行区·必选)→EXCEPTION(异常区·可选)→END(必选)。变量：v_name VARCHAR2(50):="张三"；v_count NUMBER:=0；v_date DATE:=SYSDATE。%TYPE：v_emp_name employees.name%TYPE——锚定列类型，表改列类型不用改代码。%ROWTYPE：v_emp employees%ROWTYPE——锚定一行。游标：①显式游标——CURSOR cur IS SELECT...→OPEN cur→LOOP FETCH cur INTO v→EXIT WHEN cur%NOTFOUND→END LOOP→CLOSE cur。②隐式游标——SQL%ROWCOUNT(影响行数)、SQL%FOUND、SQL%NOTFOUND。③游标FOR循环(FOR rec IN cur LOOP...END LOOP)——自动OPEN/FETCH/CLOSE→最简洁。条件：IF...THEN...ELSIF...ELSE...END IF；CASE WHEN...THEN...END CASE。循环：LOOP...EXIT WHEN...END LOOP；WHILE...LOOP；FOR i IN 1..10 LOOP...END LOOP。批量操作(BULK COLLECT+FORALL)：极大提升处理大量数据的性能。' },
        { id: 'largedb_stored_proc', title: '存储过程的创建与调用', desc: '存储过程=存储在数据库中的命名PL/SQL块。创建：CREATE OR REPLACE PROCEDURE proc_name (param1 IN VARCHAR2, param2 OUT NUMBER, param3 IN OUT DATE) IS/AS ——声明区—— BEGIN ——逻辑—— EXCEPTION ——异常处理—— END proc_name;。参数模式：IN(传入·默认·只读)、OUT(传出·过程内赋值·调用方获取)、IN OUT(传入传出)。调用：①PL/SQL中——proc_name(value1, v_result, v_date)；②SQL*Plus——EXEC proc_name("张三", :result, :dt)；③JDBC——CallableStatement。优势：①预编译=执行快(第一次编译后缓存在共享池)；②减少网络传输(一个CALL替代N条SQL)；③安全(收回表直接操作权限，只给EXECUTE ON proc权限)；④代码复用+集中管理；⑤原子性(整个过程的SQL在一个事务中)。示例订单过程：PROCEDURE place_order(p_cust_id IN NUMBER, p_prod_id IN NUMBER, p_qty IN NUMBER) IS v_stock NUMBER; BEGIN SELECT stock INTO v_stock FROM products WHERE id=p_prod_id FOR UPDATE; IF v_stock < p_qty THEN RAISE_APPLICATION_ERROR(-20001,"库存不足"); END IF; INSERT INTO orders...; UPDATE products SET stock=stock-p_qty...; COMMIT; END;——整个过程一气呵成。' },
        { id: 'largedb_func', title: '函数的创建与使用', desc: '函数=有返回值的存储过程。创建：CREATE OR REPLACE FUNCTION func_name(param1 IN type, ...) RETURN return_type IS v_result return_type; BEGIN ——计算逻辑—— RETURN v_result; END;。与过程区别：①函数必须有RETURN语句；②函数可在SQL中直接调用(SELECT func_name(col) FROM table)；③函数通常不含DML(有副作用·违反函数纯洁性)→若必须DML，声明为自治事务(PRAGMA AUTONOMOUS_TRANSACTION)。确定性函数(DETERMINISTIC)：相同输入永远相同输出→可用于函数索引。内置常用函数：聚合(SUM/AVG/COUNT/MAX/MIN)、字符串(UPPER/LOWER/SUBSTR/INSTR/CONCAT/LENGTH/TRIM/REPLACE)、日期(SYSDATE/SYSTIMESTAMP/MONTHS_BETWEEN/ADD_MONTHS/LAST_DAY/TRUNC/EXTRACT)、数值(ROUND/TRUNC/CEIL/FLOOR/MOD/ABS)、类型转换(TO_CHAR/TO_DATE/TO_NUMBER/NVL/NVL2/DECODE)、分析函数(ROW_NUMBER/RANK/DENSE_RANK/LAG/LEAD)。自定义函数示例——计算折扣价：FUNCTION calc_discount(price NUMBER, discount_rate NUMBER DEFAULT 0.1) RETURN NUMBER IS BEGIN RETURN ROUND(price * (1-discount_rate), 2); END;——在SQL中：SELECT product_name, calc_discount(price) AS discount_price FROM products。' },
        { id: 'largedb_trigger', title: '触发器', desc: '触发器=在特定事件发生时自动执行的PL/SQL块——\"数据库的自动化守门员\"。语法：CREATE OR REPLACE TRIGGER trig_name BEFORE/AFTER/INSTEAD OF INSERT/UPDATE/DELETE ON table_name [FOR EACH ROW] [WHEN (condition)] BEGIN ——逻辑—— END;。DML触发器：①行级(FOR EACH ROW)——每行触发一次：NEW(新值·INSERT和UPDATE可用)、:OLD(旧值·UPDATE和DELETE可用)。②语句级(无FOR EACH ROW)——每个DML触发一次。触发时机：BEFORE(操作前·可修改:NEW值→数据校验)、AFTER(操作后·记录日志→审计)。INSTEAD OF触发器：针对视图——因为复杂视图无法直接DML，用触发器替代默认行为。示例：触发审计日志——CREATE TRIGGER audit_emp AFTER INSERT OR UPDATE OR DELETE ON employees FOR EACH ROW BEGIN IF INSERTING THEN INSERT INTO audit_log VALUES("INSERT",:NEW.emp_id,SYSDATE); ELSIF UPDATING THEN INSERT INTO audit_log VALUES("UPDATE",:NEW.emp_id,SYSDATE); ELSIF DELETING THEN INSERT INTO audit_log VALUES("DELETE",:OLD.emp_id,SYSDATE); END IF; END;——任何对employees的操作都会被自动记录。系统触发器：DDL事件(CREATE/DROP/ALTER)→数据库启动/关闭→登录/登出(SERVERERROR)→\"全库监控就靠系统触发器\"。注意：①触发器不能包含COMMIT/ROLLBACK(除非自治事务)；②触发器过多→\"触发器地狱\"→连环触发→调试困难→性能衰减；③mutating table问题(行级触发器不能查询/修改同一张表)。' },
        { id: 'largedb_package', title: '包与异常处理', desc: '包=PL/SQL的模块化机制——将相关的过程·函数·变量·游标·类型·常量打包成一个单元。包规范(声明)：CREATE OR REPLACE PACKAGE pkg_name IS ——公共声明(过程/函数头+变量+类型+游标)—— END pkg_name；包体(实现)：CREATE OR REPLACE PACKAGE BODY pkg_name IS ——过程和函数的完整实现+私有变量/过程/函数—— END pkg_name。优势：①模块化组织→\"就像Java的package\"；②信息隐藏→公共vs私有→对外只暴露接口；③首次调用一次性加载全部到内存→后续调用无需重新编译；④支持重载→同名过程/函数·不同参数类型/数量；⑤全局变量会话级持久→跨调用保持状态。异常处理：①预定义异常——NO_DATA_FOUND(无数据)、TOO_MANY_ROWS(返回多行)、ZERO_DIVIDE(除零)、DUP_VAL_ON_INDEX(唯一约束冲突)、INVALID_NUMBER(数字转换失败)、VALUE_ERROR(类型错误)、TIMEOUT_ON_RESOURCE(资源超时)。②自定义异常：e_my_exception EXCEPTION；PRAGMA EXCEPTION_INIT(e_my_exception, -20001)——关联错误码；RAISE e_my_exception——显式抛出。③EXCEPTION块：WHEN exception_name THEN ——处理逻辑—— WHEN OTHERS THEN ——兜底异常—— RAISE——重新抛出。RAISE_APPLICATION_ERROR(-20001,"自定义错误信息")——抛出自定义错误到应用层。' }
    ],
    keyPatterns: { patterns: ['CREATE OR REPLACE PROCEDURE proc(p_in IN VARCHAR2, p_out OUT NUMBER) IS BEGIN ... END;', 'CREATE OR REPLACE FUNCTION func(p IN NUMBER) RETURN NUMBER IS BEGIN ... RETURN ...; END;', 'CREATE OR REPLACE TRIGGER trig BEFORE INSERT ON tab FOR EACH ROW BEGIN :NEW.col := ...; END;', 'PRAGMA EXCEPTION_INIT(e_custom, -20001)'], explanation: '存储过程四件套：过程(无返回值)→函数(有返回值)→触发器(事件驱动)→包(模块化封装)。PRAGMA=编译指令(指示编译器做特殊处理)。' },
    interviewQuestions: [
        { q: '存储过程和函数的区别是什么？什么时候用函数？', answer: '①函数必须有RETURN返回值，过程可无返回值(通过OUT参数)；②函数可在SELECT中调用(SELECT func(x) FROM dual)，过程必须独立调用(EXEC proc)；③函数通常不应包含DML(应该是确定性/无副作用的)，过程可以包含完整的业务逻辑；④用函数：计算类(折扣计算、字符串格式化)、可在SQL中直接使用；⑤用过程：业务流程类(下单、转账)、批量数据处理。', examYears: [2021, 2022, 2024] },
        { q: '触发器的mutating table问题是什么，如何解决？', answer: 'Mutating Table=行级触发器中对本表做查询或DML——Oracle报ORA-04091错误。原因：正在被DML修改的表处于\"变化中(mutating)\"状态，触发器不能再操作它(并发冲突)。解决：①改用语句级触发器（无 :NEW/:OLD→不能逐行处理→但可以查表）；②把本表操作移到存储过程中，在触发器中只做标记(写入一个临时表)，等DML结束后由调度JOB再处理；③设计上避免——触发器只做简单校验和日志，复杂逻辑用存储过程在应用层调用。', examYears: [2022, 2023] },
        { q: '什么是包(Package)？有什么优势？', answer: '包是PL/SQL将相关过程、函数、变量等打包的模块化单元=规范(接口声明)+体(实现)。优势：①模块化→大型项目代码组织；②信息隐藏→私有成员不可外部访问；③性能→首次调用一次性全加载到内存；④重载→同名过程不同参数；⑤全局变量→会话级持久状态。类比Java的package+class：包规范=接口→包体=实现类。', examYears: [2021, 2023, 2024] }
    ],
    relations: ['largedb_advanced', 'largedb_optimization'],
    examHighlight: true, examYears: [2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '编写一个存储过程，实现银行转账功能：从账户A转金额M到账户B，需要确保余额充足、操作原子性，并记录转账日志。', solution: 'CREATE OR REPLACE PROCEDURE transfer(p_from IN NUMBER, p_to IN NUMBER, p_amount IN NUMBER) IS v_balance NUMBER; BEGIN SELECT balance INTO v_balance FROM accounts WHERE id=p_from FOR UPDATE; IF v_balance < p_amount THEN RAISE_APPLICATION_ERROR(-20001,"余额不足"); END IF; UPDATE accounts SET balance=balance-p_amount WHERE id=p_from; UPDATE accounts SET balance=balance+p_amount WHERE id=p_to; INSERT INTO transfer_log VALUES(seq_log.NEXTVAL, p_from, p_to, p_amount, SYSDATE, "SUCCESS"); COMMIT; EXCEPTION WHEN OTHERS THEN ROLLBACK; INSERT INTO transfer_log VALUES(seq_log.NEXTVAL, p_from, p_to, p_amount, SYSDATE, "FAILED:"||SQLERRM); RAISE; END transfer;', hint: 'FOR UPDATE锁住账户行→防止并发→EXCEPTION块确保异常时ROLLBACK+日志→原子性+Durability', examYear: '2022大型数据库应用期中' },
        { question: '设计一个触发器，当员工工资被修改超过原工资的20%时，自动记录到审计表并发送告警。', solution: 'CREATE OR REPLACE TRIGGER salary_change_audit BEFORE UPDATE OF salary ON employees FOR EACH ROW WHEN (NEW.salary > OLD.salary * 1.2 OR NEW.salary < OLD.salary * 0.8) BEGIN INSERT INTO salary_audit(emp_id, old_salary, new_salary, change_pct, changed_by, change_time) VALUES(:OLD.emp_id, :OLD.salary, :NEW.salary, ROUND((:NEW.salary-:OLD.salary)/:OLD.salary*100,2), USER, SYSDATE); DBMS_OUTPUT.PUT_LINE("WARNING: Employee "||:OLD.emp_id||" salary changed by "||ROUND((:NEW.salary-:OLD.salary)/:OLD.salary*100)||"%"); END;', hint: 'BEFORE UPDATE→可阻止或记录→WHEN条件限制触发场景→:NEW和:OLD的使用→变化超过20%才触发', examYear: '2023大型数据库应用期末' }
    ]
},

// ===== 第三章：SQL性能优化 =====
largedb_optimization: { title: 'SQL性能优化', icon: '🚀', course: '大型数据库应用', courseId: 'largedb',
    desc: 'SQL优化是数据库工程师最核心的硬实力——一条SQL从5秒优化到5毫秒的快感，只有经历过的人才懂。从执行计划解读到索引设计，从SQL重写到参数调优，掌握这些技能你就从"会写SQL"跃升到"会优化SQL"。',
    summaryCard: '执行计划=SQL的导航路线图→EXPLAIN PLAN→DBMS_XPLAN.DISPLAY→看全表扫描(TABLE ACCESS FULL→危险)→索引扫描(INDEX RANGE SCAN→好)→JOIN方式(NESTED LOOPS/HASH JOIN/MERGE JOIN)。索引优化：B+树(默认·平衡树·范围查询)→位图(低基数)→函数索引(UPPER(col))→复合索引(最左前缀)。SQL优化：不用SELECT *→WHERE先过滤→EXISTS替代IN→UNION ALL替代UNION→不在WHERE列做函数→合理分页。参数调优：内存(SGA Buffer Pool 70%物理内存)→连接池(max_connections)→I/O(数据文件和redo log分盘)。',
    whyLearn: '一句话本质：SQL优化不是玄学——它是基于执行计划的科学方法论。\n场景例子：系统上线后发现首页加载10秒——打开慢查询日志→找到那条跑了9秒的SQL→EXPLAIN一看→全表扫描5000万行→建一个复合索引→0.03秒→\"不是数据库慢，是你的SQL写得不好\"。优化师的价值=让公司在不升级硬件的情况下支撑10倍用户量——这就是为什么高级DBA年薪百万。',
    keyPoints: [
        { id: 'largedb_explain', title: '执行计划解读', desc: '执行计划=数据库优化器决定的SQL执行路线图。获取方式：①EXPLAIN PLAN FOR SELECT...→SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY)——最标准；②SET AUTOTRACE ON——SQL*Plus执行后自动显示计划和统计；③查看V$SQL_PLAN视图——正在执行的SQL计划；④AWR/ASH报告——历史性能分析。关键信息：Id(步骤序号)→Operation(操作类型·全表扫描/索引扫描/JOIN/排序)→Name(对象名·表名/索引名)→Rows(优化器估计返回行数·与实际差距越大→统计信息不准)→Bytes(数据量估计)→Cost(代价·越小越好→相对值·仅用于比较不同计划)→Time(估计执行时间)。常见的操作类型：TABLE ACCESS FULL(全表扫描·红色警报·大表必须避免)→INDEX RANGE SCAN(索引范围扫描·绿色·范围条件)→INDEX UNIQUE SCAN(唯一索引精确匹配→最优)→INDEX SKIP SCAN(跳过复合索引前导列→黄色·不如建对索引)→INDEX FULL SCAN(索引全扫描·比全表扫描小·但仍然是全扫描)→NESTED LOOPS(嵌套循环JOIN·小表驱动大表时最优)→HASH JOIN(哈希JOIN·大表JOIN→全表扫描+哈希表)→MERGE JOIN(排序合并JOIN·两个结果集都有序→类似归并排序)→SORT ORDER BY(排序操作·耗时)→HASH GROUP BY(分组聚合·用哈希)。优化器模式：RULE(基于规则·废弃)→CHOOSE(自动选择)→ALL_ROWS(吞吐量优先·默认)→FIRST_ROWS(n)(响应时间优先)。提示(HINT)：/*+ INDEX(t idx_name) */——强制使用索引；/*+ FULL(t) */——强制全表扫描；/*+ USE_HASH(t1 t2) */——指定HASH JOIN；/*+ PARALLEL(t 4) */——并行。HINT是双刃剑——数据变化后HINT可能适得其反。' },
        { id: 'largedb_index_opt', title: '索引优化', desc: '索引=数据库的目录→加速数据定位→代价=额外存储空间+写操作维护开销。B+树索引(B*-Tree)：默认索引类型→根节点→分支节点→叶子节点(双向链表→范围查询快)。特点：①所有叶子在同一层(平衡树)→②叶子节点包含索引键和ROWID→③适合高选择性列(每个值对应行数少)→④支持最左前缀原则(复合索引)。位图索引(Bitmap)：适合低基数列(性别·状态·省份)→每个值对应一个位图(1表示该行有该值)→AND/OR/NOT操作极快(位运算)→但不适合频繁DML(锁冲突)。函数索引(Function-Based Index)：对函数/表达式结果建索引→CREATE INDEX idx_upper_name ON employees(UPPER(last_name))→查询WHERE UPPER(last_name)="SMITH"才能用。复合索引与最左前缀：CREATE INDEX idx_a_b_c ON t(a,b,c)。能用的查询：WHERE a=1→能用；WHERE a=1 AND b=2→能用；WHERE a=1 AND b=2 AND c=3→能用；WHERE a=1 AND c=3→只用到a(跳过b导致c用不了)；WHERE b=2 AND c=3→完全用不了(没a)。索引监控：①Oracle——ALTER INDEX idx_name MONITORING USAGE→查看V$OBJECT_USAGE；②MySQL——SELECT * FROM sys.schema_unused_indexes→找出从未使用的索引→果断删除。索引设计原则：①WHERE条件列建索引；②JOIN关联列建索引；③ORDER BY/GROUP BY列考虑建索引(可免排序)；④选择性>30%的列建索引(每个值对应少量行)；⑤不过度索引(每个索引拖慢INSERT/UPDATE/DELETE)；⑥定期重建碎片化索引(ALTER INDEX idx REBUILD)。' },
        { id: 'largedb_sql_tuning', title: 'SQL语句优化', desc: 'SQL优化黄金法则：减少扫描数据量(最大的优化杠杆)+减少网络传输+合理利用索引+避免不必要排序。具体技巧：①SELECT 指定列名(不用*→减少数据传输+可用覆盖索引)；②WHERE条件优先过滤大比例数据(高过滤条件放前面)；③用EXISTS替代IN——子查询结果集大时(EXISTS找到就停·IN要全查出)；④用NOT EXISTS替代NOT IN(注意NULL陷阱)；⑤用UNION ALL替代UNION(不去重·快很多——除非业务需要去重)；⑥避免在WHERE列做函数操作(WHERE UPPER(name)="SMITH"→阻止索引→改用函数索引或应用层处理)；⑦WHERE条件中隐式类型转换→索引失效(WHERE phone=13800138000→phone是VARCHAR2→写成WHERE phone="13800138000")；⑧能用BETWEEN不用>=AND<=(范围查询更清晰)；⑨分页优化→传统OFFSET+LIMIT翻页越深越慢→用游标分页(WHERE id>last_id ORDER BY id LIMIT n)；⑩避免SELECT DISTINCT(隐含排序)→考虑用EXISTS或GROUP BY替代。JOIN优化：①小表驱动大表(驱动表=最外层循环·越小越好)；②确保JOIN列有索引(尤其被驱动表)；③避免多表笛卡尔积(缺少JOIN条件→行数爆炸)；④用JOIN替代子查询(优化器更容易优化JOIN)；⑤分析表统计信息→ANALYZE TABLE t COMPUTE STATISTICS→统计信息不准=优化器选错计划。' },
        { id: 'largedb_param_tuning', title: '参数调优', desc: '数据库参数调优是从80分到95分的瓶颈突破——默认配置为通用性设计，不是为你的业务场景。Oracle SGA参数：①SGA_TARGET(自动内存管理·设为物理内存60-80%)；②SGA_MAX_SIZE(SGA上限)；③DB_CACHE_SIZE(数据缓冲区·缓存数据块)→命中率应>95%；④SHARED_POOL_SIZE(共享池·缓存SQL和PL/SQL)→命中率>95%；⑤LOG_BUFFER(重做日志缓冲区→批处理设大·OLTP适中)；⑥PGA_AGGREGATE_TARGET(PGA总量·设为物理内存20%)。MySQL核心参数：①innodb_buffer_pool_size(InnoDB缓冲池·建议70-80%物理内存→MySQL最重要的参数！)；②innodb_log_file_size(redo log大小·大=写性能好但恢复慢)；③innodb_flush_log_at_trx_commit(1=每次提交刷盘·最安全·默认；2=每秒刷盘·性能提升但可能丢1秒数据)；④sync_binlog(1=每次提交同步binlog→双一配置=最安全)；⑤max_connections(最大连接数·默认151→按需调整→过多消耗内存)；⑥wait_timeout/interactive_timeout(连接超时·回收空闲连接)；⑦thread_cache_size(线程缓存·避免频繁创建销毁线程)；⑧tmp_table_size/max_heap_table_size(内存临时表大小)。I/O优化：①数据文件和索引文件分盘(减少I/O竞争)；②redo log放独立快速磁盘(SSD→顺序写)；③归档日志放独立磁盘(不要和redo log同盘)；④使用ASM(自动存储管理)替代文件系统(条带化+镜像)。调优方法论：①先测基准(Benchmark)→②改一个参数→③重新测试→④记录效果→⑤\"一次只改一个参数\"→\"没有测量就没有优化\"。' }
    ],
    keyPatterns: { patterns: ['EXPLAIN PLAN FOR SELECT...; SELECT * FROM TABLE(DBMS_XPLAN.DISPLAY);', 'CREATE INDEX idx_name ON table(col1, col2)', 'SELECT /*+ INDEX(t idx) */ ... FROM t WHERE ...', 'innodb_buffer_pool_size = 物理内存 * 0.7'], explanation: '优化四步法：①看执行计划(EXPLAIN)→②建合适的索引→③必要时用HINT干预→④调整参数放大效果。记住\"没有执行计划的优化=瞎蒙\"。' },
    interviewQuestions: [
        { q: '如何判断一条SQL是否需要优化？从哪里入手？', answer: '三步：①从慢查询日志找出执行时间长的SQL；②EXPLAIN看执行计划→关注TABLE ACCESS FULL(大表全表扫描)、高Cost值；③看Rows估计vs实际(差太多→统计信息不准)。优化优先级：减少扫描行数(建索引/改WHERE条件) > 减少JOIN复杂度 > 减少排序/分组。口诀：\"先看计划、再建索引、最后改SQL\"——90%的慢查询=缺索引。', examYears: [2021, 2022, 2023, 2024] },
        { q: '复合索引的最左前缀原则，举例说明。', answer: 'CREATE INDEX idx_a_b_c ON t(a,b,c)——索引按(a→b→c)排序。能用：WHERE a=1→前缀匹配→能用；WHERE a=1 AND b=2→前缀匹配→能用；WHERE a=1 AND c=3→只用a·跳过b后c无序→只能用到a做范围扫描。不能用：WHERE b=2 AND c=3→没a→全索引扫描或不用索引。索引设计原则：高选择性列放前面·范围查询列放最后·等值条件列放中间。', examYears: [2022, 2023] },
        { q: 'MySQL的innodb_buffer_pool_size为什么是最重要的参数？', answer: 'InnoDB Buffer Pool=数据和索引在内存中的缓存区→命中率直接影响性能。原理：查询先查Buffer Pool→命中=内存速度(微秒级)→未命中=磁盘速度(毫秒级·差万倍)。所以\"Buffer Pool越大→更多数据在内存→命中率越高→性能越好\"。建议设为物理内存的70-80%(服务器16G内存→设10-12G)。验证：SHOW STATUS LIKE "Innodb_buffer_pool_read_requests" / "Innodb_buffer_pool_reads"——命中率应>99%。', examYears: [2021, 2023, 2024] }
    ],
    relations: ['largedb_advanced', 'largedb_procedures', 'largedb_ha'],
    examHighlight: true, examYears: [2021, 2022, 2023, 2024],
    exampleQuestions: [
        { question: '以下SQL查询订单表orders(order_id PK, customer_id, order_date, status, amount)运行很慢：SELECT * FROM orders WHERE TO_CHAR(order_date,"YYYY-MM")="2024-01" AND status="PENDING" ORDER BY amount DESC。分析问题并给出优化方案。', solution: '问题：①SELECT *→传输所有列；②TO_CHAR(order_date)→函数阻止索引使用(全表扫描)；③ORDER BY amount→可能额外排序。优化：①创建复合索引CREATE INDEX idx_orders_opt ON orders(status, order_date, amount DESC)；②改写SQL：SELECT order_id, customer_id, amount, order_date FROM orders WHERE status="PENDING" AND order_date>=DATE"2024-01-01" AND order_date<DATE"2024-02-01" ORDER BY amount DESC；③指定列名替代*→减少传输；④BETWEEN替代TO_CHAR→走索引；⑤amount包含在索引中→排序走索引(覆盖索引·不查表)。预计从30秒→0.05秒。', hint: '函数在WHERE列上=索引杀手→用范围条件替代→复合索引覆盖查询字段避免回表', examYear: '2023大型数据库应用期中' },
        { question: '诊断：系统CPU使用率飙升到90%，数据库连接数达到上限(200)，用户反馈操作超时。分析可能原因和排查步骤。', solution: '排查步骤：①查活跃连接→SELECT COUNT(*), state FROM information_schema.processlist GROUP BY state→很多\"Sending data\"或\"Locked\"→SQL慢导致连接堆积；②查当前运行的SQL→SHOW FULL PROCESSLIST→找出执行时间最长的SQL；③EXPLAIN那条SQL→发现全表扫描→缺索引或统计信息过时；④查Buffer Pool命中率→SHOW STATUS LIKE "Innodb_buffer_pool_reads"→命中率低→内存不足；⑤查锁等待→SELECT * FROM information_schema.innodb_lock_waits→某事务持锁不释放。常见根因：①缺索引→慢SQL→连接堆积→200连接上限→新请求排队超时→CPU被锁等待+上下文切换吃满；②Buffer Pool太小→物理读过多→I/O等待→CPU在等I/O。', hint: 'CPU高+连接满=慢SQL导致→根因在SQL→不能只调连接数→\"治本不治标\"', examYear: '2024大型数据库应用期末' }
    ]
},

// ===== 第四章：数据仓库与ETL =====
largedb_warehouse: { title: '数据仓库与ETL', icon: '🏭', course: '大型数据库应用', courseId: 'largedb',
    desc: '数据仓库是大数据时代的数据中枢——它将散落在各个业务系统的数据汇聚、清洗、建模，最终变成支撑决策的报表和分析。ETL(抽取→转换→加载)是数据仓库的核心引擎，维度建模是数据仓库的蓝图。',
    summaryCard: 'OLTP(交易型·银行转账·高频短事务·范式化·行式存储)→OLAP(分析型·BI报表·复杂查询·反范式·列式存储)。数据仓库四层：数据源→ODS(贴源层)→DW(数据仓库层·维度建模)→DM(数据集市层·面向业务)。维度建模：事实表(度量值·销售额/数量)+维度表(描述属性·时间/产品/地区)→星型模型(维度表直连事实表)→雪花模型(维度再规范化)。ETL：Extract抽取(全量/增量·CDC)→Transform转换(清洗·去重·NULL填充·格式统一)→Load加载(事实表·维度表·SCD缓慢变化维度)。工具：Kettle(开源·拖拽式)→DataX(高性能·命令行)→Informatica(商业企业级)。',
    whyLearn: '一句话本质：数据仓库=企业的数据大脑→ETL=大脑的血液循环→维度建模=大脑的神经结构。\n场景例子：你在电商公司，老板想看\"每个品类在华北地区上季度的销售额趋势\"——这个看似简单的需求背后：订单数据在MySQL、用户数据在Oracle、商品数据在MongoDB——数据仓库把它们汇聚→ETL每天清洗转换→维度建模→老板一键出报表。不懂数据仓库=只会造轮子不会造车。',
    keyPoints: [
        { id: 'largedb_oltp_olap', title: 'OLTP与OLAP', desc: 'OLTP(Online Transaction Processing·联机事务处理)：处理日常业务操作——银行转账、电商下单、库存更新。特点：高频短事务(毫秒级)、读写混合、单次操作数据量小、高并发(数万TPS)、数据模型高度范式化(3NF)。数据库选型：Oracle、MySQL、PostgreSQL。存储方式：行式存储(一行数据连续存放→适合按行读取)。OLAP(Online Analytical Processing·联机分析处理)：做数据分析和决策支持——销售趋势、用户画像、财务报表。特点：低频复杂查询(秒到分钟级)、以读为主(批量写)、查询数据量大(扫描百万到亿行)、并发低、数据模型反范式化(星型/雪花模型)。数据库选型：ClickHouse(