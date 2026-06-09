var knowledgeDataNetwork = {

// ===== 第一章：计算机网络概述 =====
network_overview:{title:'计算机网络概述',icon:'🌐',course:'计算机网络',courseId:'network',
desc:'计算机网络的开篇——理解互联网的构成、交换方式、性能指标和分层体系结构，建立对"网络如何工作"的整体认知框架。',
summaryCard:'互联网=网络之网络：由边缘部分(主机/终端)和核心部分(路由器/交换机)组成。交换方式：电路交换(建立连接→通信→释放·独占资源)vs报文交换(存储转发·整报文)vs分组交换(存储转发·小分组·统计复用)。性能指标：速率(bps)、带宽(Hz→bps)、吞吐量(实际)、时延(发送+传播+处理+排队)、时延带宽积、往返时间RTT、利用率。分层体系：OSI七层(物·链·网·运·会·表·应)vs TCP/IP四层(网络接口·网际·运输·应用)。五层教学模型是两者的折中。',
whyLearn:'一句话本质：计算机网络=数据如何在不可靠的物理链路上可靠地端到端传递。场景例子：你在浏览器输入URL→DNS解析→TCP三次握手(传输层)→HTTP请求组装(应用层)→IP路由(网络层)→以太网帧(链路层)→电信号/光信号(物理层)→层层封装再层层解封。后端开发(HTTP/RPC)、DevOps(网络排障tcpdump/wireshark)、分布式系统(Raft/Paxos通信)、云架构(VPC/负载均衡)全部依赖网络知识。面试必问TCP握手挥手的细节就是在这里学。',
keyPoints:[
{id:'network_overview_composition',title:'互联网的组成',desc:'互联网=边缘部分+核心部分。边缘部分：由主机(PC/服务器/手机)组成——通信发生在主机之间。端系统之间的通信方式：①C/S(客户端-服务器)：客户请求·服务器响应·服务器常驻(Web/FTP/DNS) ②P2P(对等)：每台主机既是客户也是服务器(BT下载/区块链)。核心部分：由路由器+链路组成——实现分组交换的关键。路由器的工作=接收分组→查转发表→转发到下一跳→分组最终到达目的地。关键概念：①存储转发(收到整个分组后查表再转发) ②分组交换≠电路交换(分组交换不独占链路资源)。',animation:'network_internet_structure:边缘(主机A)→接入网→核心(路由器网)→接入网→边缘(主机B)'},
{id:'network_overview_switching',title:'电路交换/分组交换',desc:'电路交换(电话网)：建立连接(拨号)→通信(独占物理通路)→释放连接(挂断)。优点：时延固定·质量好·无冲突。缺点：线路利用率低(通话时链路空闲也无法给别人用)·建立时间长。分组交换(互联网)：报文切分成小分组→每个分组单独路由(可能走不同路径)→到目的地重新组装。优点：统计复用(链路可被多个会话共享)·灵活(自适应路由绕过故障链路)·高效。缺点：排队时延不可控(路由器缓存溢出丢包)·可能乱序到达(需序号重组)。报文交换=分组交换的特例(不分片·整报文存储转发)。三种交换对比：电路交换(独占资源·适用于实时语音)→报文交换(无分·逐跳可靠)→分组交换(灵活高效·互联网基石)。',animation:'network_switching:电路交换=(A↔B专用线路)→分组交换=(A→R1→R2→B·分组可走不同路径)'},
{id:'network_overview_classification',title:'计算机网络分类',desc:'按范围：①个域网PAN(蓝牙/UWB·10m) ②局域网LAN(以太网/WiFi·一栋楼·广播通信) ③城域网MAN(覆盖一个城市·如教育局域网) ④广域网WAN(跨国家/跨洲·如互联网骨干网)。按拓扑：星形(所有节点连中央节点·易管理但中央故障全网瘫)、总线(共享信道·CSMA/CD·低成本但冲突多)、环形(令牌环·无冲突但环断全网瘫)、网状(每个节点多条路径·冗余高但成本高·互联网骨干)。按传输技术：广播式(总线/无线·所有节点共享信道)vs点对点式(交换网络·包通过多个中间节点转发)。现代局域网=星形拓扑(物理上)+交换机(逻辑上点对点)+全双工(无冲突·CSMA/CD几乎不用)。',animation:'network_topology:星形(中心交换机)→总线(共享电缆)→环形(令牌)→网状(全互联)'},
{id:'network_overview_metrics',title:'性能指标（速率/带宽/吞吐量/时延）',desc:'七个核心指标：①速率=数据率(bps)——特指额定速率或标称速率，100Mbps以太网=每秒钟可传输100M(10⁶)比特，注意区别M(10⁶)和Mi(2²⁰)。②带宽=频域(Hertz·信道能通过的频率范围)或时域(bps·信道能通过的最高数据率)——两者正相关。③吞吐量=单位时间内通过某个网络(或信道、接口)的实际数据量——受瓶颈链路限制，≤额定速率。④时延=发送时延(数据帧长度/发送速率)+传播时延(距离/电磁波速度·光纤2×10⁸m/s)+处理时延(路由器查表·通常<1ms)+排队时延(在路由器缓存等待·可变·取决于流量强度)。⑤时延带宽积=传播时延×带宽=链路上最多容纳的比特数(水管类比：带宽=管径·传播时延=管长·乘积=水容量)。⑥往返时间RTT=从发送方发送数据开始，到收到接收方确认总共经历的时间。⑦利用率=信道利用率(某信道有数据通过的时间占比)+网络利用率(全网信道利用率的加权平均)。D=D₀/(1-U)(时延随利用率急剧上升·U→1时D→∞)。',formula:'发送时延=数据帧长度/发送速率·传播时延=距离/信号传播速度·总时延=发送+传播+处理+排队'},
{id:'network_overview_architecture',title:'网络体系结构（OSI七层、TCP/IP四层）',desc:'分层的好处：各层独立·灵活性好·易于实现和维护·促进标准化。OSI七层(法律上的国际标准)：①物理层(比特传输·电压/时钟) ②数据链路层(帧·MAC地址·差错检测) ③网络层(分组·IP地址·路由选择) ④运输层(段·端口·端到端可靠) ⑤会话层(进程间对话管理) ⑥表示层(数据格式转换/加密/压缩) ⑦应用层(为用户程序提供网络服务)。TCP/IP四层(事实上的工业标准)：①网络接口层(对应物+链) ②网际层IP(对应网络层) ③运输层TCP/UDP ④应用层(对应会+表+应)。教学用五层模型=两者折中(物·链·网·运·应)——最实用。数据封装过程：应用层(报文)→运输层(TCP段=TCP头+报文)→网络层(IP数据报=IP头+TCP段)→链路层(帧=帧头+IP数据报+帧尾)→物理层(比特流)。',animation:'network_encapsulation:应用层data→+TCP头=段→+IP头=数据报→+帧头尾=帧→比特流'},
],
formula:{latex:'\\text{总时延}=d_{\\text{send}}+d_{\\text{prop}}+d_{\\text{proc}}+d_{\\text{queue}},\\quad d_{\\text{send}}=\\frac{L}{R},\\quad d_{\\text{prop}}=\\frac{D}{v}'},
formulaExplanation:'发送时延=帧长L÷发送速率R(自己网卡决定)；传播时延=距离D÷电磁波传播速度v(物理距离决定·光速级)。排队时延取决于流量强度La/R(服务强度)——U→1时排队时延→∞爆发。',
example:[
{question:'收发两端的计算机通过100Mbps以太网连接，距离2000km（光纤v=2×10⁸m/s），发送10KB的数据报文。计算发送时延、传播时延和总时延。',answer:'发送时延=10KB×8÷100Mbps=80,000b÷100×10⁶bps=0.8ms\n传播时延=2000km÷2×10⁸m/s=2×10⁶m÷2×10⁸m/s=10ms\n总时延≈0.8+10=10.8ms（处理+排队时延忽略）\n结论：WAN中传播时延是主导，提高带宽对总时延几乎无影响（除发送时延外）。',hint:'传播距离远时增带宽没用',examYear:'2015考研408'},
{question:'假设分组长度为L=1000B，链路带宽R=1Gbps，传播时延d_prop=1ms，计算该链路的时延带宽积。',answer:'时延带宽积=传播时延×带宽=1ms×1Gbps=10⁻³s×10⁹bps=10⁶bit=125KB\n含义：第一个比特到达接收端时，发送端已发出125KB数据。整个链路"装"了125KB的比特在传输中（未到达）。\n对可靠传输的影响：如果发生丢包需要重传，至少RTT=2×1ms=2ms后才能知道。',hint:'时延带宽积=管道可装多少比特'},
{question:'比较电路交换和分组交换在以下场景的适用性：①实时视频通话 ②文件下载 ③短消息（微信）。',answer:'①实时视频：电路交换更适合——需要稳定低时延，带宽恒定。分组交换也可用（VoIP/UDP+RTP），但需QoS保障。\n②文件下载：分组交换完胜——不独占链路、统计复用、可自适应拥塞控制（TCP），效率远高于电路交换。\n③短消息：分组交换——消息短小、突发、不需要独占信道，电路交换建立连接的时间都可能比消息传输时间长。',hint:'实时=电路好·弹性=分组好'},
{question:'说"带宽越大传输越快"对吗？请从传播时延的角度解释。',answer:'不完全对。带宽增大→发送时延减小（数据"挤入"链路更快）。但传播时延=距离/光速，与带宽无关。一条北京到纽约的光纤，1Mbps和100Gbps带宽，传播时延一样(~40ms)。所以：对小时延场景（短距离/小数据），提高带宽效果明显；对大时延场景（长距离/大数据？不，大数据发送时延也受益），提高带宽能装满管道但不能减少传播时延。',hint:'带宽减发送时延·不减传播时延'},
],
selfTestQuestions:[
{question:'在OSI参考模型中，路由器工作在（  ）层，交换机工作在（  ）层，集线器工作在（  ）层。',answer:'网络层·数据链路层·物理层'},
{question:'分组交换网络的端到端时延由哪四部分组成？其中哪个部分随网络拥塞程度变化最大？',answer:'发送时延+传播时延+处理时延+排队时延。排队时延随拥塞变化最大——服务强度U→1时D→∞。'},
{question:'TCP/IP四层模型和OSI七层模型的对应关系：运输层对应OSI的（  ），应用层对应OSI的（  ）三层。',answer:'运输层·会话层+表示层+应用层'},
{question:'1MB文件通过1Gbps链路发送，传播时延5ms，计算发送时延和总时延（忽略处理/排队）。',answer:'发送时延=1MB×8/1Gbps=8×10⁶/10⁹=8ms·总时延≈8+5=13ms'},
],
interviewQuestions:[
{question:'从浏览器输入URL到页面显示，完整的网络过程是怎样的？请分层描述。',answer:'①应用层：DNS解析域名→IP·HTTP构造GET请求 ②运输层：TCP三次握手(源端口·目的端口80/443)·数据分段 ③网络层：IP路由(查路由表·ARP解析MAC)·数据报封装 ④链路层：以太网帧封装·交换机转发 ⑤物理层：比特流传输。服务器端：层层解封→处理→封装→原路返回。',hint:'5层数据封装过程'},
{question:'电路交换和分组交换各有什么优缺点？互联网为什么选分组交换？',answer:'电路交换：优点=时延稳定·无冲突·质量高；缺点=线路利用率低·建立时间长。分组交换：优点=统计复用效率高·灵活路由·不独占链路；缺点=排队时延不可控·可能丢包乱序。互联网选分组交换原因：①高效利用链路(统计复用) ②健壮(自适应绕过故障) ③适应突发流量(Web/邮件)。',hint:'效率+灵活性'},
{question:'什么是时延带宽积？它有什么实际意义？',answer:'时延带宽积=传播时延×带宽=链路上最多容纳的比特数。实际意义：①发送方在收到确认前最多可发出的数据量(影响TCP窗口大小设置) ②卫星链路(高时延带宽积)需大窗口才能跑满带宽 ③RTT=2×传播时延时·时延带宽积决定管道"容量"。',hint:'管道容量·TCP窗口下界'},
],
relations:['network_physical','network_datalink','network_network'],
examHighlight:true,
examYears:[2015,2018,2020,2022,2023],
exampleQuestions:[
{question:'OSI七层模型中，哪一层负责端到端的可靠传输？',answer:'运输层（TCP协议）'},
{question:'分组从源主机到目的主机的时延中，哪个时延与传输距离成正比？',answer:'传播时延'},
{question:'使用100Mbps以太网发送1000字节的帧，发送时延是多少？',answer:'发送时延=1000×8÷100×10⁶=80μs'},
]
},

// ===== 第二章：物理层 =====
network_physical:{title:'物理层',icon:'⚡',course:'计算机网络',courseId:'network',
desc:'物理层是计算机网络的最底层——确定与传输媒体的接口特性，用机械/电气/功能/规程特性来描述物理连接，核心问题是：如何在介质上最快、最可靠地传输比特流。',
summaryCard:'物理层任务=把比特变成信号，从信号还原比特。①数据通信系统三要素：信源(发送方)、信道(传输介质)、信宿(接收方)。②码元：用一个固定时长的信号波形表示一位或多位比特。③奈氏准则：理想低通信道·最大码元速率=2W(Baud)·W为带宽→若每码元V种状态，则最快速率=2Wlog₂V(bps)。④香农定理：有噪声信道·信道极限速率C=Wlog₂(1+S/N)(bps)→S/N为信噪比(无量纲或dB)。⑤传输介质：双绞线(UTP/STP)、同轴电缆、光纤(多模/单模)。⑥信道复用：频分FDM(分频段)、时分TDM(分时隙)、波分WDM(光波分复用·光纤)、码分CDMA(手机).',
whyLearn:'信号变形→误码；信噪比不够→速率上不去。网络工程的底层在物理层——网线为什么有距离限制(100m)？光纤为什么能传100km？为什么WiFi信号穿墙弱？都是物理层决定的。',
keyPoints:[
{id:'network_phy_comm',title:'数据通信基础',desc:'数据通信系统模型：信源→发送器→传输系统(信道·夹杂噪声)→接收器→信宿。基本概念：①数据=运送消息的实体·信号=数据的电气/电磁表现 ②模拟信号(连续值·如语音波形)vs数字信号(离散值·如0/1脉冲)。码元=数据的基本信号单元——一个码元可以携带1位或多位比特(如4种幅度=每码元2比特)。信道通信方式：①单工(单向·广播) ②半双工(双向交替·对讲机) ③全双工(双向同时·电话/以太网全双工)。数字信号的频谱特点：方波=基频+无穷谐波叠加——信道带宽不够→高频谐波丢失→信号变形(码间串扰)→接收方难以识别。',animation:'network_signal:方波=基频+3次谐波+5次谐波+...→带宽受限→波形圆滑化→码间串扰'},
{id:'network_phy_nyquist',title:'奈氏准则与香农定理',desc:'奈氏准则(理想·无噪声信道)：最大码元速率=2W(baud)，W为信道带宽(Hz)。每码元携带log₂V比特·最大数据率=2Wlog₂V(bps)。重要：码元速率≠数据率·多元制可让每码元携带更多比特。香农定理(实际·有噪声信道)：信道极限速率C=Wlog₂(1+S/N)(bps)。S/N信噪比：用dB表示=10log₁₀(S/N)(dB)。例：信道带宽3000Hz·信噪比30dB→S/N=10^(30/10)=1000→C=3000×log₂(1+1000)≈3000×10≈30kbps。(电话线~30kbps理论极限→拨号上网56k已经逼近)。奈氏给码元上限·香农给数据率上限(考虑噪声)——取最小值。',animation:'network_shannon:带宽W越大→高b4区域面积越大→C越大·S/N越大(信号强噪声弱)→C越大'},
{id:'network_phy_media',title:'传输介质',desc:'①双绞线(UTP/STP·8芯4对·以太网主流)：CAT5e(100Mbps/100m)、CAT6(1Gbps/100m)、CAT6a(10Gbps/100m)。优：便宜/易安装 缺：距离短(100m)/易受干扰。②同轴电缆(有线电视/早期以太网)：同心铜导体+屏蔽层·抗干扰好·距离2km。③光纤(长距离/高速·互联网骨干)：单模光纤(9μm芯径·一个模式·激光·>40km·10Tbps)vs多模光纤(50μm芯径·多模式·LED·<2km·便宜)。光纤优：带宽极大、抗电磁干扰、传输损耗小·缺：脆弱、连接复杂。④无线传输：无线电(广播/WiFi/手机)、微波(直射·中继塔)、红外(短距·遥控)、卫星(高时延≈270ms)。',animation:'network_media:双绞线(铜·弯曲灵活)→同轴电缆(屏蔽层)→光纤(玻璃·全反射·皮层折射率低)'},
{id:'network_phy_mux',title:'信道复用（频分/时分/波分）',desc:'为什么复用？链路带宽远大于单用户需求→一根介质传多路信号→省钱。①频分复用FDM：不同用户用不同频段→共享同一信道→每用户独占子频带(类似广播电台)。②时分复用TDM：把时间分成固定帧→每帧分成N个时隙→每个用户佔一个时隙→循环往复。同步TDM：时隙固定分配(即使用户无数据也浪费时隙)→利用率低。统计TDM(STDM/异步TDM)：动态分配时隙→有数据才佔→利用率高但需地址标识。③波分复用WDM(光纤)：=光的频分复用→不同波长的光信号在同一光纤传输→DWDM可达160路。④码分复用CDMA：每个用户使用不同码型→接收方用码型过滤出目标信号→其他用户的信号当成噪声→所有用户可同时同频通信(3G手机)。',animation:'network_mux:FDM=(f1段+f2段+f3段同时传)→TDM=(t1时隙·t2时隙·t3时隙循环)→WDM=(λ1色+λ2色同光纤)'},
],
formula:{latex:'C=W\\log_2(1+\\frac{S}{N})\\quad(\\text{香农}),\\quad C_{\\text{max}}=2W\\log_2 V\\quad(\\text{奈氏})'},
formulaExplanation:'奈氏给码元速率上限2W(Baud)·每码元V种离散值→数据率=2Wlog₂V(bps)；香农给有噪声信道极限C=Wlog₂(1+S/N)。现实中取两者最小值——信号状态不能无限增加(噪声会抹平差异)。',
example:[
{question:'带宽4kHz·信噪比30dB的信道，理论最大数据率为多少？',answer:'30dB=10log₁₀(S/N)→S/N=10³=1000\nC=4000×log₂(1+1000)≈4000×10=40kbps\n若用奈氏准则：每码元取256种状态(V=256)→最大=2×4000×log₂256=8000×8=64kbps\n取C=min(40k,64k)=40kbps（由香农定理限制·噪声决定了无法区分256种状态）。',hint:'取两者最小值'},
{question:'为什么电话拨号调制解调器最高速率约56kbps？（电话线带宽~4kHz）',answer:'理论推算：4kHz电话线·信噪比约30dB→C=4k×log₂(1+1000)≈40kbps。为什么能到56k？因为56k modem利用了"一端数字一端模拟"——服务器端直接用数字中继连PSTN，绕过了ADC/DAC的量化噪声(上行仍是模拟·只能到33.6k)。56k≈理论极限+工程优化。',hint:'香农极限+数字端优势'},
{question:'一条信道带宽1MHz·信噪比63（无量纲），求最大速率。若把信噪比提高到127，速率增加多少？',answer:'C₁=10⁶×log₂(1+63)=10⁶×6=6Mbps\nC₂=10⁶×log₂(1+127)=10⁶×7=7Mbps\n增加1Mbps≈16.7%——注意：log₂关系，信噪比翻倍·速率只线性增加(不是翻倍)。香农的代价递减效应。',hint:'log关系·翻倍信噪比不翻倍速率'},
],
selfTestQuestions:[
{question:'带宽4kHz的无噪声信道，每码元取16种离散值，最大数据率？（奈氏准则）',answer:'2×4000×log₂16=8000×4=32kbps'},
{question:'光纤通信中，单模光纤和多模光纤的主要区别是什么？',answer:'芯径(9μm vs 50μm)、光源(激光 vs LED)、模式数(单 vs 多)、距离(>40km vs <2km)、成本(高 vs 低)'},
{question:'频分复用FDM和时分复用TDM各自适合什么场景？',answer:'FDM：模拟信号·连续传输·广播电视\nTDM：数字信号·突发数据·交换机/路由器'},
{question:'信噪比从20dB提高到30dB，速率约增加多少？',answer:'S/N从100→1000·增10倍·log₂约增3.3→C增约3.3倍'},
],
interviewQuestions:[
{question:'奈氏准则和香农定理分别解决了什么问题？有何不同？',answer:'奈氏：无噪声信道中·码元速率的理论上限=2W(Baud)→与信号编码级数V配合得数据率上限。香农：有噪声信道中·数据率的绝对理论上限=Wlog₂(1+S/N)→噪声越大·上限越低。区别：奈氏考虑码间串扰(带宽限制)，香农考虑随机噪声。两者结合=数据率≤min(2Wlog₂V, Wlog₂(1+S/N))。',hint:'奈氏=码元限制·香农=噪声限制'},
{question:'为什么光纤通信不需要中继器的距离比双绞线远得多？',answer:'①损耗：光纤≈0.2dB/km(1550nm波长)，双绞线≈20dB/100m→差距100倍。②抗干扰：光纤不受电磁干扰·双绞线需屏蔽/差分。③带宽：光纤几十THz≈几十Tbps潜力，双绞线最高10Gbps@100m(CAT6a)。结果：光纤单段>40km·双绞线100m。',hint:'损耗低100倍+抗干扰+带宽大'},
],
relations:['network_overview','network_datalink'],
examHighlight:true,
examYears:[2014,2017,2019,2021,2023],
exampleQuestions:[
{question:'带宽3kHz、信噪比20dB的电话信道，理论最高速率多为？',answer:'S/N=10^(20/10)=100·C=3000×log₂(101)≈3000×6.66≈20kbps'},
]
},

// ===== 第三章：数据链路层 =====
network_datalink:{title:'数据链路层',icon:'🔗',course:'计算机网络',courseId:'network',
desc:'数据链路层的核心任务——将物理层提供的"可能出错的比特管道"变成"无差错的帧传输链路"。封装成帧、差错检测、可靠交付、介质访问控制是本章的核心。',
summaryCard:'链路层三大功能：①封装成帧(数据加首尾定界符·帧同步) ②差错检测(CRC循环冗余检验·仅检错不纠错) ③可靠传输(确认+重传·无线链路用·有线链路通常不提供)。以太网：CSMA/CD(先听后发+冲突检测+二进制指数退避)·MAC帧格式(目的MAC+源MAC+类型+数据+CRC·最短64B·最长1518B)·MAC地址48位全球唯一。交换机=多端口网桥·自学习(记源MAC→端口)→帧过滤/转发。ARP=IP→MAC映射·广播请求·单播响应。',
whyLearn:'理解链路层=理解局域网为什么"快"。交换机转发原理→二层网络设计。ARP攻击(欺骗)是网络安全常见问题。MAC地址表溢出→安全漏洞。Wireshark抓包时·你看到的就是链路层的帧。',
keyPoints:[
{id:'network_dl_framing',title:'封装成帧',desc:'把网络层下来的IP数据报+帧头+帧尾=帧。帧定界(接收方知道帧从哪开始、到哪结束)：①字符计数法(首字符=总字符数·一个错整个帧全错→极少用) ②字节填充法(首尾用标志字节FLAG·数据中出现FLAG→前面加ESC转义·类似C语言\\\\n转义) ③比特填充法(首尾用01111110标志·发送方每5个连续1插一个0→接收方每5个连1删一个0→确保数据中永不出现01111110·PPP协议)。所有帧定界方法的核心=确保帧定界符不出现在数据中。',animation:'network_framing:数据报→+帧头(起始·地址·控制)→+帧尾(CRC·结束)→帧·物理层传送'},
{id:'network_dl_error',title:'差错检测',desc:'链路层只检错不纠错(错了就丢·让上层TCP重传)——减少链路层开销。CRC循环冗余检验：发送方·M(数据)+FCS(帧检验序列·n位冗余码)→接收方·用同样的生成多项式G除收到的(M+FCS)→余数为0则无错·≠0则丢弃。模2除法：无进位/借位的二进制除法(实际=XOR操作)。常见生成多项式：CRC-16(G=x¹⁶+x¹⁵+x²+1·USB)，CRC-32(G=x³²+x²⁶+x²³+x²²+x¹⁶+x¹²+x¹¹+x¹⁰+x⁸+x⁷+x⁵+x⁴+x²+x+1·以太网/ZIP)。CRC能检测：①全部奇数位错误 ②全部双位错(若G含3项以上) ③所有长度≤FCS位的突发错 ④99.9%的长度>FCS位的突发错。',code:{c:'// CRC-8 简单实现（演示原理）\nunsigned char crc8(unsigned char *data, int len) {\n    unsigned char crc = 0, poly = 0x07; // G(x)=x^8+x^2+x+1\n    for(int i = 0; i < len; i++) {\n        crc ^= data[i];\n        for(int j = 0; j < 8; j++) {\n            if(crc & 0x80) crc = (crc << 1) ^ poly;\n            else crc <<= 1;\n        }\n    }\n    return crc;\n}'},lineComments:{c:{3:'poly是生成多项式去掉最高位的低8位',5:'XOR相当于模2加',7:'最高位=1时需要与poly做模2除法(减法=XOR)'}}},
{id:'network_dl_csmacd',title:'CSMA/CD协议',desc:'CSMA/CD载波监听多点接入/碰撞检测——以太网的介质访问控制。三要素=①多点接入MA(总线·多计算机连同一总线·共享信道) ②载波监听CS(发前先听·信道忙则等待) ③碰撞检测CD(边发边听·检测到冲突则立即停止→发送强化冲突信号→按退避算法等待后重发)。争用期=端到端往返时间2τ·即最迟发现碰撞的时间·也是最短帧长的下限。最短帧长=争用期×速率——以太网最短64B=512bit÷10Mbps=51.2μs≈往返时间(2500m·10Mbps)。二进制指数退避：第k次重传·从[0,1,...,2ᵏ-1]随机选数r→退避r个争用期(2τ)→k上限=10(超过10次后保持10·最多重传16次放弃)。碰撞→退避时间随重传次数指数增长→减少再次碰撞概率。**注意：现代以太网使用交换机+全双工·CSMA/CD已几乎不用**——但考研408仍重点考。',animation:'network_csmacd:A发→B同时发→碰撞→双方随机退避→A退避短→A重发成功→B重发成功'},
{id:'network_dl_ethernet',title:'以太网MAC层',desc:'MAC地址=48位·全球唯一·前24位组织唯一标识符OUI(IEEE分配)·后24位厂商自定。三种帧：①单播(目的MAC=某个主机·一对一) ②广播(目的MAC=FF-FF-FF-FF-FF-FF·全网段) ③组播(目的MAC最高字节最低位=1·一群主机)。以太网MAC帧格式：目的MAC(6B)+源MAC(6B)+类型(2B·标识上层协议·0x0800=IP·0x0806=ARP)+数据(46-1500B)+FCS/CRC(4B)。最短帧=64B(目的6+源6+类型2+数据最小46+CRC4=64)。发送时一帧一帧串行发出·帧间有96bit的帧间隔(IFG)。两种以太网标准：DIX Ethernet V2(TCP/IP用·类型字段>0x0600) vs IEEE 802.3(用"长度/类型"字段·≤0x05DC为长度·否则为类型)。',animation:'network_macframe:[目的MAC 6B|源MAC 6B|类型 2B|数据 46-1500B|CRC 4B]·最小64B最大1518B·超过MTU需分片(IP层任务)'},
{id:'network_dl_switch',title:'交换机与MAC地址表',desc:'交换机=多端口网桥·每端口独立(全双工·无CSMA/CD碰撞)。核心机制——自学习：①初始MAC地址表为空 ②收到帧→记录源MAC↔入端口→学会"这个MAC在这个端口" ③查目的MAC→若查到端口号→只向该端口转发(过滤·不广播到其他端口)；若查不到→向所有端口泛洪(flooding)。交换机的四个特性：①每个端口独享带宽(一个24口千兆交换机=每个端口1000Mbps·总背板带宽远>1Gbps) ②全双工·无CSMA/CD ③即插即用·自学习算法简单高效 ④可级联形成树形拓扑(需STP防环)。交换机vs集线器：集线器=物理层·所有端口共享带宽·半双工·CSMA/CD；交换机=链路层·独享带宽·全双工。',animation:'network_switch:A发帧给B·MAC表(源MAC:A-A口)→查目的MAC:B→已知B在C口→帧只从C口出·不泛洪到D口'},
{id:'network_dl_arp',title:'ARP协议',desc:'ARP地址解析协议=IP→MAC映射。为什么需要ARP？主机发送数据报封装成帧时·只有IP不知道MAC·需要ARP查出目的MAC。ARP工作流程：①主机A广播发送ARP请求帧(目的MAC=FF-FF-FF-FF-FF-FF·内容="谁的IP=xxx？告诉我你的MAC") ②全网段所有主机都收但只有IP匹配的主机B响应·B发送ARP响应帧(单播给A·内容="IP=xxx·MAC=xxx") ③A收到ARP响应→把(B的IP·B的MAC)写入ARP缓存(ARP表)→超时删除(一般5-20分钟)。ARP欺骗攻击：攻击者C伪造ARP响应·把IP(A)映射到自己的MAC→A发给B的数据(以为发B·实际发C)→C偷听/篡改后再转发(中间人攻击)。ARP属于哪层？有争议——用IP(网络层)但帧在链路层封装——很多教材说OSI第2.5层。',animation:'network_arp:A广播(谁的IP=B?)→B单播应(MAC=bb:bb:bb:bb)→A缓存(IP_B→MAC_B)→A发数据帧(目的=bb:bb)→交换机查MAC表→转发到B'},
],
formula:{latex:'\\text{最短帧长}=2\\tau \\cdot R,\\quad \\tau=\\frac{D}{v},\\quad T_{\\text{CRC-check}} \\ll T_{\\text{tx}}'},
formulaExplanation:'最短帧长=争用期×速率——为保证发送方在发完最短帧前能检测到碰撞。退避时间=r×争用期(2τ)·r=random(0,2ᵏ-1)·k=min(重传次数,10)。',
example:[
{question:'1km的CSMA/CD网络·数据率1Gbps·信号传播速度2×10⁸m/s·求最短帧长。',answer:'τ=1000m÷2×10⁸m/s=5μs\n争用期=2τ=10μs\n最短帧长=2τ×R=10×10⁻⁶×10⁹=10⁴bit=1250B\n结论：1Gbps速率下最短帧长太大(1250B)!→这就是千兆以太网不用CSMA/CD、改用交换机全双工的原因之一。',hint:'高速率=最短帧太长'},
{question:'CRC生成多项式G(x)=x³+x+1(即1011)，待发送数据M=101001。求FCS和发送序列。',answer:'在M后补n个0(n=G的位数-1=3)→M\u2019=101001000\n模2除法：101001000÷1011(模2除=逐位XOR)\n101001000÷1011=001(商忽略)·余数=001=FCS\n发送序列=M+FCS=101001001\n接收方：收到的(101001001)÷1011=余0→无错。',hint:'模2除法=XOR·商用不到只取余'},
{question:'某交换机的MAC地址表初始为空。主机A(连端口1)发帧给主机B(连端口2)，描述交换机学习过程。',answer:'帧入端口1→查表(空)→记录"源MAC_A↔端口1"(学习)→查目的MAC_B→表为空→泛洪(向除端口1所有端口转发)→所有主机收到帧·只有B处理(因为目的MAC=B)·其他丢弃。B收到后若回复A→交换机收(B连端口2)·学习"源MAC_B↔端口2"→查目的MAC_A→已知端口1→帧从端口1出(过滤·不泛洪)。这就是交换机自学习的精髓。',hint:'先学习·再查·未知泛洪·已知过滤'},
],
selfTestQuestions:[
{question:'以太网的最短有效帧长是多少字节？为什么是这个值？',answer:'64B=512bit÷10Mbps=51.2μs(争用期2τ)=保证10M以太网在2500m距离内能检测碰撞'},
{question:'PPP协议用哪种方式防止帧定界符出现在数据中？',answer:'比特填充法：数据中每5个连续1插0·确保01111110(帧首尾标志)只在帧首尾出现'},
{question:'ARP请求帧中·目的MAC地址字段填什么？ARP属于哪一层？',answer:'FF-FF-FF-FF-FF-FF(广播帧)·ARP有争议·OSI参考中通常归为2.5层(用IP但有链路层帧)'},
{question:'交换机收到一个帧·目的MAC在MAC表中·对应的端口=入端口·交换机会怎么处理？',answer:'丢弃——因为目的主机和源主机在同一端口·帧不需要转发'},
],
interviewQuestions:[
{question:'集线器和交换机的区别是什么？现代以太网为什么不用集线器？',answer:'集线器=物理层·共享带宽·半双工·CSMA/CD碰撞域(所有端口在一个碰撞域)→端口多了碰撞多→效率剧降。交换机=链路层·每端口独享带宽(100Mbps/1000Mbps/10Gbps)·全双工·无CSMA/CD·端口隔离·多帧同时转发。不用集线器的原因：①效率低 ②不支持全双工 ③最大速率受CSMA/CD限制 ④安全性差(所有端口都能收到所有帧)。交换机的最小代价(增加MAC表芯片)换来质的飞跃。',hint:'独享带宽+全双工+无碰撞'},
{question:'ARP缓存中毒攻击的原理是什么？如何防御？',answer:'原理：攻击者(在同一局域网)发送伪造的ARP响应·声称"IP_A→MAC_C(攻击者MAC)"→受害者更新ARP表→本该发给A的数据发给了攻击者C→C可偷窥/篡改/丢弃→再转发给真正的A(保持通信不断·不被发现·中间人MITM)。防御：①静态ARP表(关键设备手动绑定·不便扩展) ②ARP监控(检测异常MAC-IP映射变化) ③交换机端口安全(每端口允许的MAC数限制) ④加密通信(TLS·即使被偷窥攻击者也读不了)。',hint:'ARP无认证→伪造响应'},
],
relations:['network_overview','network_physical','network_network'],
examHighlight:true,
examYears:[2013,2016,2018,2020,2022,2024],
exampleQuestions:[
{question:'CRC检验码可以用来纠错吗？为什么？',answer:'不能纠错。CRC只能检错(断定有无错)，不能定位错误位置→无法纠错。链路层的错误处理策略：有线(光纤/双绞线误码率极低~10⁻¹²)→只检错+丢弃+上层TCP重传→简单高效。无线(误码率高~10⁻⁶)→需要帧内纠错(FEC前向纠错)或ARQ(检错+重传)。'},
]
},

// ===== 第四章：网络层 =====
network_network:{title:'网络层',icon:'🌍',course:'计算机网络',courseId:'network',
desc:'网络层是计算机网络的核心层——负责将分组从源主机通过多跳路由送到目的主机。IP协议(核心)、路由算法(如何选路)、子网划分(CIDR/VLSM)是全章最重要的三个模块。',
summaryCard:'IP协议：不可靠·无连接·尽力交付。IP数据报格式：版本(4/6)+首部长度+区分服务+总长度+标识+标志(DF禁止分片·MF后面还有分片)+片偏移(8B为单位)+TTL(经过路由器减1·到0丢弃)+协议(1=ICMP·6=TCP·17=UDP)+首部检验和+源IP+目的IP+可选字段。IP地址：32位=网络号+主机号。分类A(0+7+24·128个网络·每网2²⁴-2台≈1600万台)、B(10+14+16·2¹⁴个网络·每网~65k台)、C(110+21+8·2²¹个网络·每网254台)、D(组播)、E(保留)。私有IP:A类10.0.0.0/8,B类172.16-172.31/16,C类192.168.0.0/16。子网划分=借主机位做子网号·CIDR(无类域间路由)/VLSM。路由协议：内部网关IGP·RIP(距离向量·Bellman-Ford·最大15跳·慢收敛)vs OSPF(链路状态·Dijkstra SPF·收敛快·区域划分)vs BGP(外部网关·路径向量·互联网骨干)。ICMP=差错报告+测试(PING用)·TTL超时(ICMP超时报文·用于traceroute)。',
whyLearn:'IP地址/子网划分=所有网络运维的基础(给服务器配IP必须懂子网掩码)。路由算法=分布式系统通信的基础(BGP=互联网最复杂的分布式协议)。IP分片与MTU=网络排障的"第一反应"(ping大包-MTU路径发现)。CIDR=IPv4续命技术(通过聚合路由减少骨干路由表大小)。考研408网络题几乎一半出在网络层。',
keyPoints:[
{id:'network_net_ip',title:'IP协议',desc:'IP=Internet Protocol·网络层最核心协议。两大特性：无连接(不建虚电路·每个分组独立路由)、不可靠(尽力交付best effort·不保证送达/不乱序/不重复)。IP数据报格式(IPv4)：①版本=4(IPv4) ②首部长度=可变(20-60B·一般20B=无选项) ③总长度(16位·最大65535B·但实际受MTU限制) ④标识(同源同目的的分片用相同标识·辅助重组) ⑤标志DF(Don\'t Fragment=1禁止分片·用于PMTUD路径MTU发现)MF(More Fragments=1后面还有分片·=0是最后一个) ⑥片偏移13位(以8B为单位·除最后一片外·每个分片的数据部分是8B倍数) ⑦TTL:Time To Live(8位·经过每个路由器减1→到0则丢弃+回ICMP超时报文→实际=最大跳数·防止分组无限循环) ⑧协议(1=ICMP·6=TCP·17=UDP·89=OSPF) ⑨首部检验和(16位·仅检验首部不检验数据——每路由器TTL变·检验和重算)。IPv6地址128位·首部固定40B(更简单·无检验和·无分片——中间路由器不允许分片)。',animation:'network_ip_datagram:[VER|HL|TOS|总长度][标识|DF|MF|片偏移][TTL|协议|首部检验和][源IP 32bit][目的IP 32bit][选项(可变)]→数据'},
{id:'network_net_addressing',title:'IP地址分类与子网划分',desc:'IP地址=::={网络号,主机号}·32位=4字节·点分十进制·如192.168.1.1。有类编址(已过时)：A(0xxx·1.0.0.0-126.0.0.0·网络号7位·⚠127.x.x.x=环回) B(10xx·128.0.0.0-191.255.x.x·网络号14位·主机16位≈65534) C(110x·192.0.0.0-223.255.255.x·网络号21位·主机8位≈254)。不使用的特殊地址：网络号=全0(本网络)·主机号=全0(本主机)·主机号=全1(广播255.255.255.255受限广播)。子网划分：从主机号借高n位=子网号→子网数=2ⁿ-2(全0子网·全1子网废弃·现代路由器支持全0/全1子网→子网数=2ⁿ)·每子网主机=2^(原主机位-n)-2(全0=子网地址·全1=子网广播)。子网掩码=与IP逐位AND→提取网络号+子网号(1位=网络部分·0位=主机部分)。',animation:'network_subnet:IP(192.71.68.0)·掩码(255.255.255.192=11111111.11111111.11111111.11000000)→网络=前26位→子网号=借了n位',code:{c:'// IP地址和子网计算\nstruct IPv4 { unsigned char a,b,c,d; };\nint subnet_hosts(int prefix_len) {  // prefix_len = 网络部分位数\n    if(prefix_len >= 32) return 1;  // /32 = 单一主机\n    if(prefix_len <= 0) return 0xFFFFFFFF;\n    return (1 << (32 - prefix_len)) - 2; // 减全0(网络)和全1(广播)\n}'},lineComments:{c:{5:'主机数=2^(32-prefix)-2',6:'/24=254台(2^8-2)·/16=65534台'}}},
{id:'network_net_cidr',title:'CIDR（无类域间路由）',desc:'CIDR=消灭ABC类的救星·解决两个问题：①IP枯竭(不按类分配·按实际需求分配) ②骨干路由表爆炸(路由聚合)。CIDR地址=::={网络前缀,主机号}·表示法192.168.1.0/24·/24=前24位网络前缀。超网=把多个C类聚合成一个路由条目(如200.1.0.0/16=200.1.0-255·节省路由表)。VLSM可变长子网掩码=大网络再分小子网再分更小子网·像切蛋糕(先切公司→再切部门→每级用不同长度的掩码)。最长前缀匹配=路由器收到分组·查路由表·有多条匹配→选前缀最长的那条=最精确(如/29优先于/24·因为/29更精确匹配)。CIDR使IPv4生命周期延长了10+年。',animation:'network_cidr:192.168.1.0/24(一个C÷256IP)→192.168.1.0/26(4个子网·每子网64IP)→/27(8个子网·每子网32IP)'},
{id:'network_net_icmp',title:'ICMP协议',desc:'ICMP=IP层的差错报告和控制协议·封装在IP数据报(协议字段=1)中·不是高层协议(属于IP层)。ICMP报文：①差错报告(终点不可达·TTL超时·参数问题·重定向) ②询问报文(回送请求/应答PING用·时间戳请求/应答)。PING=用ICMP回送请求(type=8·code=0)+回送应答(type=0·code=0)→测连通性+RTT。Traceroute=发送多个UDP报文(端口递增)每个TTL从1递增→每经过一跳·路由器TTL=0→发ICMP超时报文→从源IP知道路由IP→记录每一跳→到目的地后·目的端口无效→发ICMP端口不可达→traceroute结束。ICMP没有"ICMP over TCP"这种关系——ICMP直接在IP上面(和TCP/UDP是兄弟关系·都在IP数据报中·由协议字段区分)。',animation:'network_icmp_ping:A发ICMP echo request→B→B回ICMP echo reply→A计算RTT→显示ttl=跳数'},
{id:'network_net_routing',title:'路由协议（RIP、OSPF、BGP）',desc:'所有路由算法的核心=找最短路径。三类路由协议——①RIP(内部网关IGP·距离向量DV)：每30s广播整份路由表·Bellman-Ford算法·度量=跳数(上限15跳→16=不可达)→好消息传得快·坏消息传得慢(慢收敛/无穷计数)。防坏消息：16跳=不可达·水平分割(不把学来的路由传回原方向)·毒性反转(把断路由用16跳告诉邻居)。②OSPF(内部网关IGP·链路状态LS)：每路由器收集全网拓扑·用Dijkstra SPF以自己为根→算出到各网络的最短路径——收敛快(链路变化全网几秒感知)、没有无穷计数问题、支持区域划分(减少LSDB大小和洪泛开销)、度量=代价(10⁸/带宽bps)→链路带宽越大代价越小·OSPF选总代价最小路径。③BGP(边界网关协议·外部网关EGP)：路径向量——选AS_PATH最短的路径(经过的自治系统数最少)→配置优先级>AS_PATH长度→互联网骨干BGP·全球几十万条BGP路由表项。OSPF(RFC2328)比RIP(RFC1058)复杂一个数量级——但收敛速度质变。',animation:'network_routing:DV(RIP-A→B说"我到C距离3"·B更新我到C=1+3=4)→LS(OSPF-所有路由器广播自己邻居·洪泛全网→每路由器建相同LSDB→各自SPF计算)',code:{c:'// Dijkstra最短路径算法（OSPF核心）\nvoid dijkstra(int graph[][V], int src) {\n    int dist[V], visited[V] = {0};\n    for(int i = 0; i < V; i++) dist[i] = INT_MAX;\n    dist[src] = 0;\n    for(int c = 0; c < V-1; c++) {\n        int u = min_dist(dist, visited); // 最近未标记\n        visited[u] = 1;\n        for(int v = 0; v < V; v++)\n            if(!visited[v] && graph[u][v]\n               && dist[u]+graph[u][v] < dist[v])\n                dist[v] = dist[u] + graph[u][v];\n    }\n}'},lineComments:{c:{4:'Dijkstra从自己的dist=0开始',6:'每次挑未访问中距离最小的u',9:'松弛：通过u到v是否更近'}}},
],
formula:{latex:'D(i,j)=\\min_{k}[D(i,k)+D(k,j)]\\quad(\\text{Bellman-Ford})'},
formulaExplanation:'RIP的距离向量方程：D(i,j)=经过所有邻居k的最小值[D(i,k)+D(k,j)]。每30s广播+计算→每个路由器在n跳后收敛(n为网络直径)。OSPF用Dijkstra(全局拓扑·收敛更快·不能超过15跳的限制)。',
example:[
{question:'某公司分到一个C类地址段202.68.24.0/24，需分5个子网，每个子网最多30台主机。请给出子网划分方案（子网号·掩码·可用IP范围）。',answer:'需要5子网→2³=8>5·借前3位→掩码=255.255.255.224(/27)\n每子网主机=2^(8-3)-2=2⁵-2=30台→正好满足。\n子网0：202.68.24.0/27（可用1-30）\n子网1：202.68.24.32/27（可用33-62）\n子网2：202.68.24.64/27（可用65-94）\n子网3：202.68.24.96/27（可用97-126）\n子网4：202.68.24.128/27（可用129-158）\n注意：若路由器不支持全0子网·需要去掉子网0和子网7→需借4位→每子网14台不够30。现代路由器默认支持全0/全1子网。',hint:'CIDR子网掩码=2^(主机位)-2'},
{question:'路由器收到一个目的地址=192.168.5.33的IP分组·路由表项有：①192.168.5.0/24②192.168.5.0/27③0.0.0.0/0。请问匹配哪条？(最长前缀匹配)',answer:'①/24→匹配前24位=192.168.5(匹配) ②/27→匹配前27位=192.168.5.32(匹配·更精确) ③0.0.0.0/0→默认·全部匹配(最不精确)。最长前缀=②/27→选②。如果②不是/27而是/28(192.168.5.32/28)→则192.168.5.33的前28位=192.168.5.0010 ...→192.168.5.32/28匹配·选②。(判断：/28=前28位匹配目的地址的前28位)',hint:'最长前缀匹配'},
{question:'IP数据报长度4000B·到达一个MTU=1500B的链路·如何进行分片？（首部20B）',answer:'MTU=1500B→每片数据最多1500-20=1480B(且8B对齐→1480/8=185)→OK\n原始数据报=首部20B+数据3980B\n分片1：总长度=20+1480=1500B·DF=0·MF=1·片偏移=0\n分片2：总长度=20+1480=1500·MF=1·片偏移=1480/8=185\n分片3：总长度=20+(3980-1480-1480)=20+1020=1040·MF=0(最后一片)·片偏移=(1480+1480)/8=370\n验证：185×8=1480✓·370×8=2960✓',hint:'片偏移=该片数据第一个字节在原始数据中的位置÷8'},
{question:'RIP协议"慢收敛"现象是什么？怎么解决？',answer:'"好消息传得快(=收敛快)、坏消息传得慢(=收敛慢)"。如A-B之间链路断了→B没有直接收到通知→B依然广播到A的路由(下一跳=C·而C到A经过B)→B收到C的路由(从B新学的·下一跳=自己的老路由)→环路→计数到∞(无穷计数)直到16=不可达→全网收敛。解决：①水平分割(不在原方向上回放路由)②毒性反转(用∞×告知邻居不可达)③触发更新(链路变化立即广播·不等30s)④16跳=不可达上限。OSPF完全解决这些问题(链路状态法·没有DV的无穷计数问题)。',hint:'DV算法的固有问题'},
],
selfTestQuestions:[
{question:'CIDR地址192.168.1.0/26，有多少个可用IP？写出第一个和最后一个可用IP。',answer:'2^(32-26)-2=2⁶-2=62·可用192.168.1.1-192.168.1.62'},
{question:'IP数据报首部检验和为什么只检验首部，不检验数据部分？',answer:'①IP首部变化(TTL减1·路由器要重算检验和)→数据不变→减开销 ②上层TCP/UDP有自己的检验和(含伪首部+数据)→冗余即浪费'},
{question:'OSPF和RIP的度量分别是什么？为什么OSPF比RIP收敛快？',answer:'RIP=跳数(1Gbps和10Mbps·距离一样=1跳)，OSPF=代价(10⁸/带宽·带宽越大代价越小)。收敛快的原因：OSPF=链路状态(全网拓扑·Dijkstra局部变化全局几秒收敛)·RIP=距离向量(每30s广播整张表·变化后全网收敛慢·无穷计数)。'},
],
interviewQuestions:[
{question:'讲一讲IP数据报分片和重组的过程，什么时候需要分片？',answer:'当IP数据报长度超过下一跳链路的MTU时需要分片——路由器将大数据报切成更小的分片·每个分片独立路由到目的主机·由目的主机的IP层重组。关键字段：①标识(同报文的分片标识相同·辅助重组) ②MF(More Fragments=1表示后面还有分片·0表示这是最后一片) ③片偏移(以8B为单位指示分片在原始报文中的位置)。注意：分片在源或中间路由器进行·重组只在目的主机进行(路由器不重组)。分片丢失→所有分片重传=浪费→IPv6禁止中间路由器分片(用PMTUD让源端确定路径MTU)。',hint:'路由器分片·目的主机重组·MF+片偏移'},
{question:'BGP协议和OSPF/RIP有什么本质不同？为什么互联网骨干用BGP？',answer:'本质不同：OSPF/RIP=IGP(内部网关协议·管理一个AS自治系统内部的路由)→目标是"快速找到最短路径"。BGP=EGP(外部网关协议·管理AS之间的路由)→目标是"策略控制"优先于"最短路径"。BGP集合多条路由属性选最优：①本地优先级(运营商决定出口) ②AS_PATH最短(经过的AS少) ③MED(从邻居听到的) ④EBGP优于IBGP。互联网用BGP因为骨干不只关心"距离"·更关心"互连协议"(商业peering·谁付钱给谁走哪条)。BGP的收敛远慢于OSPF(分钟级vs秒级)——但互联网级路由稳定优先于收敛速度。',hint:'BGP=EGP·策略优先·互联网政治'},
],
relations:['network_overview','network_datalink','network_transport'],
examHighlight:true,
examYears:[2013,2015,2017,2019,2020,2022,2023,2024],
exampleQuestions:[
{question:'192.168.1.1/26的子网掩码是多少？网络地址是多少？广播地址是多少？',answer:'掩码=255.255.255.192·网络=192.168.1.0·广播=192.168.1.63'},
]
},

// ===== 第五章：传输层 =====
network_transport:{title:'传输层',icon:'🚚',course:'计算机网络',courseId:'network',
desc:'传输层提供端到端(进程到进程)的通信服务——TCP实现可靠传输、UDP提供最小开销。本章是全书的绝对核心——TCP的连接管理(握手挥手)、可靠传输机制(确认重传)、流量控制和拥塞控制是面试和408的重中之重。',
summaryCard:'传输层两大协议：①TCP面向连接·可靠交付·全双工·字节流(无结构流) ②UDP无连接·不可靠·面向报文(保留应用层报文边界)。端口=16位(0-65535·0-1023熟端口·HTTP=80/DNS=53/HTTPS=443)。TCP可靠机制：①序号(字节编号) ②确认ACK ③超时重传(自适应RTO=加权RTT) ④检验和。流量控制：滑动窗口(接收方rwnd·防止发送太快淹没接收方)。拥塞控制(防止网络拥塞)：慢启动(cwnd指数增长)、拥塞避免(线性增长)、快重传(3重复ACK直接重传)、快恢复(cwnd减半而非降到1)。三次握手=分配资源+协商初始序号ISN→建立可靠双工信道。四次挥手=全双工各自关闭一个方向。',
whyLearn:'面试=TCP的题可以从基础问到源码（"TCP连接一个Socket需要几个步骤？"到"TIME_WAIT状态为什么是2MSL？"）。后端框架中每一个REST API请求都在TCP之上。微服务中的服务发现、RPC(gRPC=HTTP/2+protobuf=TCP之上)、数据库连接池都是传输层应用。这种知识能让你排查TCP层面的问题（半开连接、CLOSE_WAIT堆积、端口耗尽）。',
keyPoints:[
{id:'network_tcp_segment',title:'TCP报文段格式',desc:'TCP报文段=首部(20-60B)+数据。首部必记字段：①源端口+目的端口(各16位·定位进程) ②序号seq(32位·本报文段所发数据的第一个字节的序号→TCP按字节编号不是报文编号) ③确认号ack(32位·期望收到对方下一个报文段第一个字节的序号=累计确认) ④首部长度/数据偏移(4位×4B=最大60B) ⑤保留+6标志位：URG(紧急·配合紧急指针用)、ACK(确认位=1确认号有效)、PSH(推送·马上交付上层)、RST(重置连接)、SYN(同步=1请求建立)、FIN(终止=1请求关闭) ⑥窗口(16位·接收方窗口rwnd·告诉对方我还有多少缓存) ⑦检验和(16位·含12B伪首部=源IP+目的IP+0+协议号6+TCP段长) ⑧紧急指针(URG=1时有效)。序号和确认号是TCP核心字段=保证了可靠有序。',animation:'network_tcp_header:[源端口2B|目的端口2B][序号seq 4B][确认号ack 4B][首部长4b保留6b-Flags6b 2B][窗口rwnd 2B][检验和2B][紧急指针2B][选项 可变]→数据↑'},
{id:'network_tcp_handshake',title:'三次握手/四次挥手',desc:'三次握手(建立连接)：①客户端→服务器：SYN=1·seq=x(初始序号ISN·随机)(SYN报文无数据但消耗一个序号) ②服务器→客户端：SYN=1·ACK=1·seq=y·ack=x+1(确认客户端的SYN) ③客户端→服务器：ACK=1·seq=x+1·ack=y+1(确认服务器的SYN)→连接建立。美妙之处：握手后双方都知道自己能收能发·对方能收能发。为什么三次？≥三次才能防"已失效的连接请求"重新到达(旧SYN到达·服务器确认→若只二次握手·连接就建立了但客户端不知)→至少三次。\n四次挥手(释放连接)：①客户端→服务器：FIN=1·seq=u(我发完了) ②服务器→客户端：ACK=1·seq=v·ack=u+1(知道了·但我可能还有数据) ③服务器→客户端：FIN=1·ACK=1·seq=w·ack=u+1(我也发完了) ④客户端→服务器：ACK=1·seq=u+1·ack=w+1→客户端TIME_WAIT等2MSL(最长报文寿命×2=确保最后的ACK到达服务器·旧连接的所有报文在网络消失)→进入CLOSED。关键：TIME_WAIT=2MSL=约4分钟(MSL=2分钟)——服务器如果持有大量TIME_WAIT就是"端口耗尽"的危险信号。',animation:'network_tcp_handshake:SYN(x)→SYN+ACK(y,x+1)→ACK(x+1,y+1)=建立✓|FIN(u)→ACK(u+1)→FIN(w)→ACK(w+1)→等2MSL→CLOSED',code:{c:'// TCP连接状态机简化版（仅握手部分）\nenum tcp_state { CLOSED, LISTEN, SYN_SENT, SYN_RCVD, ESTABLISHED };\nvoid tcp_connect() {\n    send_syn(); state = SYN_SENT;        // ① 发送SYN\n    recv_syn_ack();                       // ② 收到SYN+ACK\n    send_ack(); state = ESTABLISHED;       // ③ 发送ACK·就绪\n}'},lineComments:{c:{4:'客户端：CLOSED→SYN_SENT→收到SYN+ACK→SYN_SENT',5:'→发ACK→ESTABLISHED',6:'服务器：LISTEN→收到SYN→SYN_RCVD→收到ACK→ESTABLISHED'}}},
{id:'network_tcp_flowctrl',title:'流量控制（滑动窗口）',desc:'流量控制=防止发送方太快·淹没接收方(接收方缓存有限)。核心机制：TCP报文首部的窗口字段(2B·但可通过窗口扩大选项(WScale)倍增)。流程：发送方根据接收方给出的rwnd=窗口大小→发送窗口≤rwnd→每发一个报文段·窗口前沿滑动·收到确认后窗口后沿滑动→扩展。问题：接收方缓存满→rwnd=0→发送方停止发(零窗口·等接收方发"窗口更新").→死锁风险：若接收方发的窗口更新丢失→双方死等。解决：TCP有持续计时器(persist timer)→发送方在rwnd=0后启动→超时发"窗口探测"(1B·接收方返回当前窗口大小)(="窗口探针")。另一个概念=糊涂窗口综合征(silly window syndrome)：接收方只释放1B窗口→发送方马上发1B→效率极低。解决方法：发送方(Nagle算法)累积数据·接收方(David Clark方案)等到有较大窗口再通告。',animation:'network_tcp_window:滑动窗口=(已发送-已确认ahead)+(可发送-未发送within)+(不可发送-窗口外blocked)·ACK到达→窗口右滑→新数据可以发送'},
{id:'network_tcp_congestion',title:'拥塞控制（慢启动/拥塞避免/快重传/快恢复）',desc:'拥塞控制=防止过多数据注入网络→网络拥塞(路由器缓存溢出+丢包)。四个算法：①慢启动(slow start)：新连接·cwnd=1MSS→每收到一个ACK→cwnd+=1MSS(每RTT翻倍=指数增长)→达ssthresh(slow start threshold·初始=大数)→转入拥塞避免。②拥塞避免：每RTT·cwnd+=1MSS(=线性增长·+1/RTT·非常保守)→网络状况好·一直加→直到发生丢包(3个重复ACK或超时)。③快重传：接收方收到乱序报文→立即发重复ACK(d-ACK=对期望序号的确认·不延迟)——发送方收到3个重复ACK(=4个相同ACK)→立即重传对方缺的报文·不等重传定时器超时。④快恢复：收到3重复ACK→ssthresh=cwnd/2·cwnd=ssthresh+3MSS(3个重复ACK说明丢了·但没有超时说明网络不完全拥塞)→不进入慢启动·保持在拥塞避免。注意：超时(=整个RTO超时无ACK)→比3重复ACK更严重→进入慢启动(cwnd=1·ssthresh=cwnd/2)(TCP Tahoe·老版)·TCP Reno快重传=不进cwnd=1(效率高)。',animation:'network_tcp_congestion:cwnd(时间图):慢启动(指数爬)→ssthresh→拥塞避免(线性爬)→丢包→cwnd/2(ssthresh新)->cwnd=ssthresh+3→拥塞避免(线性)',code:{c:'// TCP拥塞窗口演进（Reno风格简化）\nvoid on_ack(int acked) {\n    if(cwnd < ssthresh)          // 慢启动\n        cwnd += MSS;             // 每ACK翻倍(指数)\n    else                          // 拥塞避免\n        cwnd += MSS*MSS/cwnd;    // 每RTT加1MSS(线性)\n}\nvoid on_3dup_ack() {  // 快重传+快恢复\n    ssthresh = cwnd / 2;\n    cwnd = ssthresh + 3*MSS;    // 3重复ACK\n    retransmit_missing();        // 立即重传\n}'},lineComments:{c:{4:'慢启动=cwnd指数增长·每收到ACK加',6:'线性阶段=每RTT增长约1MSS',9:'发生丢包·减半cwnd但不降到1MSS(快恢复)',10:'+3MSS=3个重复ACK已经传出·补偿它们触发的'}}},
{id:'network_tcp_udp',title:'UDP协议',desc:'UDP=User Datagram Protocol·用户数据报协议。特点：①无连接(不握手·随时发) ②不可靠(没有确认/重传·发完不管) ③面向报文(应用给多长UDP就封成多大的UDP报文·保留报文边界——TCP是字节流·可能拆或并) ④首部仅8B(源端口+目的端口+长度+检验和=极简) ⑤不提供拥塞控制·可任意速率发(适合实时/流媒体)。UDP适合场景：①实时应用(VoIP语音/视频直播·丢几个包没关系·重传=增加时延) ②DNS(请求短小·TCP握手开销远>UDP ③广播/组播(TCP一对一·UDP可一对多) ④底层隧道(VXLAN/Geneve封装UDP)。QUIC(HTTP/3)=在UDP之上重建可靠传输=融合TCP可靠性+UDP灵活性。',animation:'network_udp:UDP首部(8B)+数据→封装到IP数据报→直发→无重传·无拥塞控制'},
],
formula:{latex:'\\text{RTO}=\\text{SRTT}+4\\times\\text{RTTVAR},\\quad \\text{SRTT}=(1-\\alpha)\\cdot\\text{SRTT}+\\alpha\\cdot\\text{RTT}_{\\text{new}}'},
formulaExplanation:'TCP超时重传时间RTO由加权平均RTT(SRTT)和RTT偏差(RTTVAR)动态计算——α=0.125(平滑因子)。SRTT+RTTVAR→适应网络变化。',
example:[
{question:'主机A向主机B发送TCP报文·seq=100·承载数据200B。B的确认号ack应为多少？',answer:'TCP按字节编号·seq=100·数据200B→最后一个字节=299→B期望下一个字节是300→ack=300。注意：ack=期望收到的下一个字节序号=累计确认·表示0-299已全部收到。',hint:'ack=seq+数据长度'},
{question:'TCP连接处于ESTABLISHED·客户端发送FIN·描述四次挥手过程及各方状态变化。',answer:'①客户端发FIN(seq=u)→状态FIN_WAIT_1 ②服务器收到FIN·发ACK(seq=v·ack=u+1)→状态CLOSE_WAIT·客户端收到ACK→状态FIN_WAIT_2 ③服务器发完剩余数据后·发FIN(seq=w·ack=u+1)→状态LAST_ACK ④客户端收到FIN·发ACK(seq=u+1·ack=w+1)→状态TIME_WAIT(等2MSL)→→CLOSED·服务器收到ACK→→CLOSED。关键点：TIME_WAIT仅客户端有(发起关闭方)·服务端直接CLOSED。',hint:'主动关闭=有TIME_WAIT'},
{question:'TCP Tahoe和TCP Reno在收到3个重复ACK后的行为有何不同？',answer:'Tahoe：(老版)3重复ACK→ssthresh=cwnd/2·cwnd=1MSS→进入慢启动(从头开始→效率低·一次丢包就把窗口降到1)。Reno：(新版)3重复ACK→ssthresh=cwnd/2·cwnd=ssthresh+3MSS→快恢复→拥塞避免(不降到1·线性增长→丢包后快速恢复带宽)。Reno优于Tahoe：3个重复ACK说明后续报文到达(网络不完全拥塞)→不应降到1。Reno只有在RTO超时时才cwnd=1(真正拥塞)。',hint:'Tahoe=降到1·Reno=减半+3'},
],
selfTestQuestions:[
{question:'TCP三次握手的第一和第二个报文中·SYN和ACK标志位分别是什么？',answer:'SYN=1·ACK=0；第二个SYN=1·ACK=1'},
{question:'TCP流量控制中的rwnd和拥塞控制中的cwnd·发送窗口取哪个？',answer:'发送窗口=min(rwnd,cwnd)——既不能淹没接收方(流控)也不能拥塞网络(拥控)'},
{question:'四次挥手中·TIME_WAIT状态持续多长时间？为什么需要TIME_WAIT？',answer:'2MSL(约4分钟)。原因：①确保最后的ACK能到达服务器(丢失可重发) ②让旧连接的所有报文在网络中消失(不被新连接误收)'},
{question:'UDP伪首部包含哪些字段？UDP伪首部和TCP伪首部有何异同？',answer:'伪首部=源IP+目的IP+0+协议号+UDP/TCP长度。UDP检验和计算包含伪首部但不强制(可填0不检验，IPv4可选但IPv6强制)；TCP检验和必须计算(可靠传输要求)。'},
],
interviewQuestions:[
{question:'TCP三次握手为什么不是二次或四次？',answer:'二次握手不行：客户端发SYN→服务器确认后立刻建立(ESTABLISHED)→分配资源→若首次SYN延时后重新到达→服务器新建一个"幽灵连接"(客户端不知道)→资源浪费+不安全。四次握手冗余：第三次握手=客户端确认服务器的SYN+ACK——已足够确认双向通道，第四次就是多余。三次=最少必要次数→防旧连接请求+协商初始序号ISN+双方确认收发能力。',hint:'防旧SYN+双向确认≥3'},
{question:'TCP TIME_WAIT状态大量出现在服务器侧会导致什么问题？如何解决？',answer:'问题：每个TIME_WAIT占用本地端口约4分钟(2MSL)→高并发短连接(HTTP/1.0每次请求一个连接·httpd处理完就关闭)→端口耗尽→无法新建连接。解决：①HTTP长连接(Keep-Alive·复用一个TCP) ②SO_REUSEADDR(重用TIME_WAIT端口·仅适用于主动连接方) ③调整系统参数(tcp_tw_reuse=1·tcp_timestamps=1) ④缩短MSL(不推荐·可能影响网络可靠性) ⑤架构上让负载均衡器/反向代理关闭连接(服务端不主动FIN→不进入TIME_WAIT)。',hint:'TIME_WAIT=4min·端口耗尽'},
],
relations:['network_overview','network_network','network_application'],
examHighlight:true,
examYears:[2013,2014,2016,2018,2019,2021,2022,2023,2024],
exampleQuestions:[
{question:'TCP确认号ack=301表示什么？',answer:'0-300字节已收到·期望收到序号301'},
{question:'慢启动阶段cwnd的增长规律是什么？',answer:'每收到一个ACK·cwnd+=1MSS·每个RTT翻倍(指数增长)'},
]
},

// ===== 第六章：应用层 =====
network_application:{title:'应用层',icon:'📱',course:'计算机网络',courseId:'network',
desc:'应用层是网络体系结构的最高层——直接为用户应用进程提供服务。DNS(域名解析)、HTTP/HTTPS(Web访问)、FTP(文件传输)、SMTP(邮件)是本章的核心协议，也是日常开发和面试中最常遇到的网络协议。',
summaryCard:'应用层协议定义：报文类型(请求/响应)、语法(字段格式)、语义(字段含义)、时序(报文顺序)。DNS：域名→IP·层次命名空间(根→顶级域→权威)·递归+迭代查询·DNS缓存。HTTP：无状态·请求-响应。HTTP/1.1：持久连接(Keep-Alive·复用TCP)、管线化(一个连接多个请求·但队头阻塞)。HTTP/2：二进制分帧+多路复用(一个TCP多并发流→无队头阻塞)+首部压缩(HPACK)+服务器推送。HTTPS=HTTP+TLS(传输层安全)：TLS握手(RSA/ECDHE密钥交换·证书验证·协商对称密钥)→加密HTTP流量。FTP：控制连接(21端口·传命令)+数据连接(20端口·传文件)·主动模式(服务器连客户端)vs被动模式(客户端连服务器)。SMTP(发邮件)+POP3/IMAP(收邮件)：SMTP推·POP3拉(下载后删)·IMAP拉(服务器保留)。',
whyLearn:'前端开发最重要的网络协议=HTTP/HTTPS。HTTP缓存策略(Cache-Control/ETag)、Cookie/Session、CORS跨域、HTTP/2性能优化都是面试必考。DNS解析过程=所有网络请求的第一步——负载均衡自DNS轮询。TLS握手=HTTPS安全基础。邮件推送=SMTP→邮件服务器搭建必备。REST API、GraphQL、gRPC底层都是HTTP/2或HTTP/1.1。',
keyPoints:[
{id:'network_app_dns',title:'DNS协议',desc:'DNS域名系统=互联网的"电话本"——域名↔IP的分布式数据库。域名层级：根(.)→顶级域(com/cn/org)→二级域(example.com)→子域(www.example.com)。域名服务器：①根DNS(全球13组·知道所有顶级域的NS) ②顶级域DNS(com域知道example.com的NS) ③权威DNS(example.com自己管理zone file·知道www→IP)。DNS查询流程(递归+迭代)：主机问本地DNS→本地DNS问根(递归)·根DNS回顶级域NS(迭代)→本地DNS问顶级域·回权威DNS地址→本地DNS问权威·回IP→本地缓存→返回主机。A记录(域名→IPv4)·AAAA(→IPv6)·CNAME(别名→域名)·MX(邮件服务器)·NS(域名服务器)。DNS主要使用UDP端口53(请求响应短小<512B→UDP够用·TCP用于区域传输)。DNS劫持和DNS over HTTPS(DoH)是安全实践。',animation:'network_dns:浏览器→本地DNS→根DNS(.)→com顶级域→example.com权威→返回1.2.3.4→缓存→回主机'},
{id:'network_app_http',title:'HTTP/1.1与HTTP/2',desc:'HTTP=超文本传输协议·Web的基石。HTTP请求报文：请求行(方法+URL+版本)+首部行(Host/User-Agent/Accept/Cookie...)+空行+实体主体。HTTP响应报文：状态行(版本+状态码+原因短语)+首部行(Content-Type/Content-Length/Set-Cookie...)+空行+实体主体。HTTP/1.1：持久连接(Connection:Keep-Alive·复用TCP·减少握手开销)、管线化(一个连接连续发多个请求→但响应必须按序·队头阻塞)、Host头(虚拟主机·一个IP多网站)、分块传输编码(动态内容Chunked)。HTTP/1.1状态码：200 OK·301永久重定向·302临时·304 Not Modified(缓存)·400 Bad Request·401 Unauthorized·403 Forbidden·404 Not Found·500 Internal Server Error·502 Bad Gateway·503 Service Unavailable。HTTP/2二进制分帧：将HTTP报文切分成二进制帧→一个TCP连接承载多个流(Stream)→流之间帧交错→真正多路复用→无队头阻塞→首部压缩(HPACK·静态表+动态表-哈夫曼编码)→服务器推送(Server Push·服务器可提前推资源)。',animation:'network_http:HTTP/1.1=(请求1→等待→响应1→请求2→等待→响应2)·HTTP/2=(帧交错·请求1+请求2+请求3→响应交错返回)→多路复用'},
{id:'network_app_https',title:'HTTPS与TLS握手',desc:'HTTPS=HTTP over TLS(Transport Layer Security·旧称SSL)。目标=机密性(数据加密)·完整性(防篡改)·身份认证(防冒充)。TLS握手流程(RSA)·↓①客户端→服务器：ClientHello(支持的TLS版本+密码套件+随机数1) ②服务器→客户端：ServerHello(选定套件+随机数2)+Certificate(证书=公钥+CA签名)+ServerHelloDone ③客户端验证证书(用CA公钥解密签名·与计算的证书哈希对比)→生成随机数3Pre-Master Secret·用服务器公钥加密→发送 ④双方拥有随机数1+2+3→各自PRF导出Master Secret→派生对称密钥 ⑤双方ChangeCipherSpec→后续用对称密钥加密(FINISHED)。ECDHE握手(现代)：用DH密钥交换代替RSA加密→支持前向保密(Forward Secrecy·私钥泄露·历史会话不可破)。TLS 1.3优化为1-RTT握手(省去RSA·默认ECDHE)和0-RTT(重连按旧PSK)。URL中以https://开头·浏览器显示锁图标。',animation:'network_tls:ClientHello→ServerHello+证书→ClientKeyExchange(PreMaster)→双方导出对称密钥→ChangeCipherSpec→加密通信'},
{id:'network_app_ftp',title:'FTP协议',desc:'FTP文件传输协议：最"老了"的应用层协议之一·使用两个TCP连接——控制连接(21端口·传命令·持久)和数据连接(20端口或随机端口·传文件/目录列表·按需开)。FTP两种模式：①主动模式(PORT)：客户端发PORT命令(告知自己IP+随机端口)→服务器从其20端口主动连客户端的随机端口→客户防火墙可能拒收·鸡肋。②被动模式(PASV)：客户端发PASV→服务器回随机端口号→客户端从自己随机端口连服务器的随机端口→防火墙友好→现代FTP默认被动。FTP的安全版本：SFTP(SSH协议·端口22·独立于FTP)和FTPS(FTP over TLS·显式/隐式。FTP文件传输模式：ASCII(文本·换行转换·Windows↔Unix)vs BINARY(二进制·不转换)。',animation:'network_ftp:控制连接(21·命令·持久)→数据连接(主动=服→客port|被动=客→服random端口·传输完关闭)'},
{id:'network_app_smtp',title:'SMTP协议（邮件传输）',desc:'SMTP=简单邮件传输协议·TCP端口25。邮件系统三个角色：用户代理UA(Outlook/Gmail Web)、邮件服务器(发信SMTP·收信POP3/IMAP)、协议。SMTP发邮件=推协议：UA→SMTP发送服务器→(若目的域不同)→转发至收信方SMTP→收信方邮件服务器→接收方用POP3/IMAP拉取。SMTP命令：HELO/EHLO(问候)、MAIL FROM(发件人)、RCPT TO(收件人)、DATA(邮件内容·以.独占一行结束)、QUIT。SMTP只能发ASCII文本→附件需MIME编码(Base64)。收邮件：POP3(TCP 110·下载后默认删除服务器副本·简单但多设备不同步)→IMAP(TCP 143·邮件留在服务器·多设备同步·现代标准)。垃圾邮件问题→SPF(发件IP白名单)+DKIM(数字签名)+DMARC来防。企业邮箱用Exchange(私有协议MAPI)或Gmail(IMAP/SMTP over TLS)。',animation:'network_smtp:UA→SMTP服务器→(互联网多级SMTP中继)→收信SMTP服务器→收件人POP3/IMAP拉取'},
],
formula:{latex:'\\text{HTTP响应时间}=2\\times\\text{RTT}+\\text{传输时间}'},
formulaExplanation:'非持久HTTP(HTTP/1.0)：每次请求一个对象=2RTT(1RTT TCP握手+1RTT HTTP请求/响应)。持久HTTP(HTTP/1.1 Keep-Alive)：第一个对象2RTT·之后每个对象1RTT(TCP复用·省去握手)。',
example:[
{question:'用户访问www.example.com，从浏览器输入到页面显示，涉及哪些应用层协议？',answer:'DNS→解析域名→IP·HTTP→请求网页·HTTPS(若https://)→TLS握手→加密·可能FTP(若网页引用FTP资源)。自上而下完整链条：应用层(DNS/HTTP/TLS)→运输层(TCP握手)→网络层(IP路由)→链路层(ARP/以太网)→物理层。',hint:'DNS→HTTP→TCP→IP→ARP→以太网'},
{question:'HTTP/2的多路复用如何解决HTTP/1.1的队头阻塞？HTTP/2一个新的瓶颈是什么？',answer:'HTTP/1.1：一个TCP连接·请求必须串行(队头阻塞)——第一个请求的响应没到·第二个请求不能发(管线化中·第一个响应拖延·后面全卡)。HTTP/2：二进制分帧·多Stream→每个Stream独立·帧交错→第一个请求的响应慢不影响其他Stream的帧传输→应用层无队头阻塞。但HTTP/2的新瓶颈：用了TCP(底层仍有序交付)——TCP层丢包→TCP重传(保证有序)→后续所有Stream的帧都被阻塞(TCP队头阻塞)这一TCP层面的问题→HTTP/3用QUIC(UDP)解决。',hint:'HTTP/1.1=串行队头阻塞·HTTP/2=TCP丢包卡所有流'},
{question:'TLS握手中服务器证书的作用是什么？客户端如何验证证书？',answer:'证书包含：服务器域名、服务器公钥、颁发者CA、有效期、数字签名(CA用自己私钥加密的证书哈希)。验证：①浏览器用内置CA公钥解密签名得hash1 ②自己计算证书的hash2 ③hash1=hash2→证书未被篡改·CA可信 ④检查域名是否匹配证书中CN/SAN字段 ⑤检查有效期(未过期) ⑥检查证书吊销(OCSP/CRL)。',hint:'CA公钥解密签名=验真伪'},
],
selfTestQuestions:[
{question:'DNS查询中·A记录和CNAME记录的作用分别是什么？',answer:'A=域名→IPv4地址·CNAME=域名→另一个域名(别名·如www→主域名)'},
{question:'HTTP状态码301和302有什么区别？304又是什么意思？',answer:'301=永久重定向(搜索引擎更新URL)·302=临时重定向(原URL保留·下次还访问原地址)·304=Not Modified(缓存未过期·用本地缓存)'},
{question:'SMTP使用哪个端口？POP3和IMAP分别用哪个端口？',answer:'SMTP=25(或465 SMTPS·587 submission)·POP3=110(或995 POP3S)·IMAP=143(或993 IMAPS)'},
{question:'HTTP/2的二进制分帧层有什么优势？',answer:'多路复用(多Stream独立·帧交错→无队头阻塞·一个TCP负载多并发请求)+首部压缩(HPACK·大幅缩小重复首部)+服务器推送(提前推资源)'},
],
interviewQuestions:[
{question:'DNS的查询过程是怎样的？递归查询和迭代查询有什么区别？',answer:'递归：主机问本地DNS→本地DNS一问到底(无需主机再问)→给最终结果。迭代：本地DNS问根→根说"我不知道·但我知道com在哪"→本地问com→"不知·但知道example.com权威在哪"→本地问权威→得IP。现实中：主机→本地DNS用递归(简单，只需发一次请求)；本地DNS←互联网DNS用迭代(分散负载·不给根DNS压死)。DNS缓存：每级结果TTL缓存(几分钟到几天不等)·超时重新查询。',hint:'递归=本地DNS全包·迭代=本地DNS逐步问'},
{question:'HTTPS相比HTTP多了什么？TLS握手过程中的对称密钥和非对称密钥如何配合？',answer:'HTTPS=HTTP over TLS。多出：①机密性(对称加密·AES等加密通信内容) ②完整性(MAC消息认证码·防篡改) ③身份验证(证书链·CA签发)。密钥配合：TLS握手用非对称加密(RSA/ECDHE)协商出Pre-Master Secret→双方各推导Master Secret→派生多个对称密钥(客户端→服务器key、服务器→客户端key、MAC key·各向独立)→握手完成→后续通信用对称密钥(AES-GCM/ChaCha20)→兼顾安全(非对称协商)和效率(对称加密快)。',hint:'非对称=协商·对称=通信'},
],
relations:['network_transport','network_network'],
examHighlight:true,
examYears:[2015,2017,2019,2020,2022,2023],
exampleQuestions:[
{question:'HTTP请求报文的请求行包含哪三个字段？',answer:'方法(GET/POST)+请求URL+HTTP版本'},
]
}

};