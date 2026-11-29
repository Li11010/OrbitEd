// ========== 多层级思维导图树形数据 ==========
            const mindmapTreeData = {
                // 数据结构 - 完整的多层级示例
                datastruct: {
                    title: "数据结构",
                    content: [
                        {
                            title: "1. 绪论",
                            topicId: "datastruct_intro",
                            deepLearn: "datastruct_intro",
                            content: [
                                { title: "1.1 数据结构的基本概念", 
                                  content: [
                                    { title: "1.1.1 数据与数据元素" },
                                    { title: "1.1.2 数据结构与抽象数据类型" }
                                  ] 
                                },
                                { title: "1.2 逻辑结构与存储结构", 
                                  content: [
                                    { title: "1.2.1 逻辑结构" },
                                    { title: "1.2.2 存储结构" }
                                  ] 
                                },
                                { title: "1.3 算法与复杂度分析", 
                                  interviewQuestion: "如何分析算法的时间复杂度？",
                                  content: [
                                    { title: "1.3.1 时间复杂度分析", 
                                      interviewQuestion: "什么是最坏、平均、最好时间复杂度？"
                                    },
                                    { title: "1.3.2 空间复杂度分析" }
                                  ] 
                                }
                            ]
                        },
                        {
                            title: "2. 线性表",
                            topicId: "datastruct_linear",
                            deepLearn: "datastruct_linear",
                            content: [
                                { 
                                  title: "2.1 顺序表", 
                                  deepLearn: "datastruct_seqlist",
                                  content: [
                                    { title: "2.1.1 顺序表的实现" },
                                    { title: "2.1.2 插入、删除操作", interviewQuestion: "顺序表的插入和删除操作时间复杂度是多少？" }
                                  ] 
                                },
                                { 
                                  title: "2.2 单链表", 
                                  deepLearn: "datastruct_linklist",
                                  content: [
                                    { title: "2.2.1 单链表的实现" },
                                    { title: "2.2.2 常用操作", interviewQuestion: "如何实现单链表的反转？" }
                                  ] 
                                },
                                { title: "2.3 双链表" },
                                { title: "2.4 循环链表" }
                            ]
                        },
                        {
                            title: "3. 栈与队列",
                            topicId: "datastruct_stack_queue",
                            deepLearn: "datastruct_stack_queue",
                            content: [
                                { 
                                  title: "3.1 栈", 
                                  deepLearn: "datastruct_stack",
                                  content: [
                                    { title: "3.1.1 栈的实现" },
                                    { title: "3.1.2 栈的应用", interviewQuestion: "请举例说明栈在实际问题中的应用？" }
                                  ] 
                                },
                                { 
                                  title: "3.2 队列", 
                                  deepLearn: "datastruct_queue",
                                  content: [
                                    { title: "3.2.1 队列的实现" },
                                    { title: "3.2.2 循环队列", interviewQuestion: "如何判断循环队列是空还是满？" }
                                  ] 
                                }
                            ]
                        },
                        {
                            title: "4. 树与二叉树",
                            topicId: "datastruct_tree",
                            deepLearn: "datastruct_tree",
                            content: [
                                { 
                                  title: "4.1 树的基本概念", 
                                  content: [
                                    { title: "4.1.1 树的定义和术语" },
                                    { title: "4.1.2 树的性质" }
                                  ] 
                                },
                                { 
                                  title: "4.2 二叉树", 
                                  content: [
                                    { title: "4.2.1 二叉树的定义和性质", interviewQuestion: "满二叉树和完全二叉树有什么区别？" },
                                    { title: "4.2.2 二叉树的存储结构" }
                                  ] 
                                },
                                { 
                                  title: "4.3 二叉树的遍历", 
                                  interviewQuestion: "请实现二叉树的前序、中序、后序遍历（递归和非递归）",
                                  deepLearn: "datastruct_tree_traversal",
                                  content: [
                                    { title: "4.3.1 前序遍历" },
                                    { title: "4.3.2 中序遍历" },
                                    { title: "4.3.3 后序遍历" },
                                    { title: "4.3.4 层序遍历" }
                                  ] 
                                },
                                { 
                                  title: "4.4 特殊二叉树", 
                                  content: [
                                    { title: "4.4.1 线索二叉树" },
                                    { title: "4.4.2 哈夫曼树", interviewQuestion: "如何构造哈夫曼树？什么是哈夫曼编码？" }
                                  ] 
                                }
                            ]
                        },
                        {
                            title: "5. 图",
                            topicId: "datastruct_graph",
                            deepLearn: "datastruct_graph",
                            content: [
                                { title: "5.1 图的基本概念" },
                                { 
                                  title: "5.2 图的存储", 
                                  content: [
                                    { title: "5.2.1 邻接矩阵" },
                                    { title: "5.2.2 邻接表" }
                                  ] 
                                },
                                { 
                                  title: "5.3 图的遍历", 
                                  interviewQuestion: "DFS和BFS有什么区别？",
                                  deepLearn: "datastruct_graph_traversal",
                                  content: [
                                    { title: "5.3.1 深度优先搜索" },
                                    { title: "5.3.2 广度优先搜索" }
                                  ] 
                                },
                                { 
                                  title: "5.4 最小生成树", 
                                  interviewQuestion: "请介绍Prim算法和Kruskal算法的原理和区别",
                                  deepLearn: "datastruct_mst",
                                  content: [
                                    { title: "5.4.1 Prim算法" },
                                    { title: "5.4.2 Kruskal算法" }
                                  ] 
                                },
                                { 
                                  title: "5.5 最短路径", 
                                  interviewQuestion: "Dijkstra算法和Floyd算法有什么区别？",
                                  deepLearn: "datastruct_shortest_path",
                                  content: [
                                    { title: "5.5.1 Dijkstra算法" },
                                    { title: "5.5.2 Floyd算法" }
                                  ] 
                                },
                                { title: "5.6 拓扑排序", interviewQuestion: "什么是拓扑排序？如何实现？" }
                            ]
                        },
                        {
                            title: "6. 查找与排序",
                            topicId: "datastruct_search_sort",
                            deepLearn: "datastruct_search_sort",
                            content: [
                                { 
                                  title: "6.1 查找", 
                                  interviewQuestion: "二分查找的时间复杂度是多少？",
                                  deepLearn: "datastruct_search",
                                  content: [
                                    { title: "6.1.1 顺序查找" },
                                    { title: "6.1.2 二分查找" },
                                    { title: "6.1.3 哈希查找", interviewQuestion: "哈希冲突的解决方法有哪些？" }
                                  ] 
                                },
                                { 
                                  title: "6.2 排序", 
                                  deepLearn: "datastruct_sort",
                                  content: [
                                    { title: "6.2.1 冒泡排序" },
                                    { title: "6.2.2 快速排序", interviewQuestion: "请描述快速排序的原理和过程？", deepLearn: "datastruct_quicksort" },
                                    { title: "6.2.3 归并排序", interviewQuestion: "请实现归并排序？" },
                                    { title: "6.2.4 堆排序", interviewQuestion: "如何构造大顶堆？" }
                                  ] 
                                }
                            ]
                        }
                    ]
                },
                // 计算机网络
                network: {
                    title: "计算机网络",
                    content: [
                        {
                            title: "1. 概述",
                            topicId: "network_overview",
                            deepLearn: "network_overview",
                            content: [
                                { title: "1.1 互联网的组成与边缘", traceId: "trace_network_edge_core", openmaicId: "network_ai_edge_core", interviewQuestion: "互联网的边缘部分和核心部分分别由什么组成？" },
                                { title: "1.2 电路交换与分组交换", traceId: "trace_network_switching", openmaicId: "network_ai_switching", interviewQuestion: "电路交换和分组交换的核心区别是什么？各适合什么场景？" },
                                { title: "1.3 计算机网络的分类", traceId: "trace_network_classification", openmaicId: "network_ai_classification" },
                                { title: "1.4 性能指标", traceId: "trace_network_metrics", openmaicId: "network_ai_metrics", interviewQuestion: "发送时延和传播时延的区别是什么？端到端时延由哪几部分组成？" },
                                { title: "1.5 网络体系结构", traceId: "trace_network_architecture", openmaicId: "network_ai_architecture", interviewQuestion: "OSI七层模型和TCP/IP四层模型的对应关系是什么？为什么分层设计？" }
                            ]
                        },
                        {
                            title: "2. 物理层",
                            topicId: "network_physical",
                            deepLearn: "network_physical",
                            content: [
                                { title: "2.1 数据通信基础", traceId: "trace_network_datacom", openmaicId: "network_ai_datacom" },
                                { title: "2.2 奈氏准则与香农定理", traceId: "trace_network_nyquist_shannon", openmaicId: "network_ai_nyquist", interviewQuestion: "奈氏准则和香农定理分别解决什么问题？它们的公式和应用场景是什么？" },
                                { title: "2.3 传输介质", traceId: "trace_network_media", openmaicId: "network_ai_media" },
                                { title: "2.4 信道复用技术", traceId: "trace_network_multiplexing", openmaicId: "network_ai_multiplexing" }
                            ]
                        },
                        {
                            title: "3. 数据链路层",
                            topicId: "network_datalink",
                            deepLearn: "network_datalink",
                            content: [
                                { title: "3.1 封装成帧与透明传输", traceId: "trace_network_framing", openmaicId: "network_ai_framing" },
                                { title: "3.2 差错检测（CRC）", traceId: "trace_network_crc", openmaicId: "network_ai_crc", interviewQuestion: "CRC循环冗余校验的原理是什么？如何计算FCS？" },
                                { title: "3.3 CSMA/CD协议", traceId: "trace_network_csmacd", openmaicId: "network_ai_csmacd", interviewQuestion: "CSMA/CD协议中碰撞检测后如何处理？争用期为什么是2\u03C4？" },
                                { title: "3.4 以太网MAC层", traceId: "trace_network_ethernet", openmaicId: "network_ai_ethernet" },
                                { title: "3.5 交换机与MAC地址表", traceId: "trace_network_switch", openmaicId: "network_ai_switch" },
                                { title: "3.6 ARP协议", traceId: "trace_network_arp", openmaicId: "network_ai_arp", interviewQuestion: "ARP协议的工作过程是什么？如何防止ARP欺骗？" }
                            ]
                        },
                        {
                            title: "4. 网络层",
                            topicId: "network_network",
                            deepLearn: "network_network",
                            content: [
                                { title: "4.1 IP协议与IP地址", traceId: "trace_network_ip", openmaicId: "network_ai_ip" },
                                { title: "4.2 子网划分与CIDR", traceId: "trace_network_subnet", openmaicId: "network_ai_subnet", interviewQuestion: "如何进行子网划分？CIDR相比传统分类编址的优势是什么？" },
                                { title: "4.3 ICMP协议", traceId: "trace_network_icmp", openmaicId: "network_ai_icmp", interviewQuestion: "Ping命令和Traceroute的原理分别是什么？TTL字段的作用？" },
                                { title: "4.4 RIP距离向量路由", traceId: "trace_network_rip", openmaicId: "network_ai_rip" },
                                { title: "4.5 OSPF链路状态路由", traceId: "trace_network_ospf", openmaicId: "network_ai_ospf" },
                                { title: "4.6 BGP路径向量路由", traceId: "trace_network_bgp", openmaicId: "network_ai_bgp", interviewQuestion: "RIP、OSPF和BGP三者的核心区别及各自适用场景？" }
                            ]
                        },
                        {
                            title: "5. 传输层",
                            topicId: "network_transport",
                            deepLearn: "network_transport",
                            content: [
                                { title: "5.1 TCP报文段格式", traceId: "trace_network_tcp_segment", openmaicId: "network_ai_tcp_segment" },
                                { title: "5.2 三次握手与四次挥手", traceId: "trace_network_tcp_handshake", openmaicId: "network_ai_tcp_handshake", interviewQuestion: "TCP为什么是三次握手而不是两次或四次？四次挥手的TIME_WAIT为什么等2MSL？" },
                                { title: "5.3 TCP流量控制（滑动窗口）", traceId: "trace_network_flow_ctrl", openmaicId: "network_ai_flow_ctrl" },
                                { title: "5.4 TCP拥塞控制", traceId: "trace_network_congestion", openmaicId: "network_ai_congestion", interviewQuestion: "慢启动、拥塞避免、快重传、快恢复四算法的触发条件和效果分别是什么？" },
                                { title: "5.5 UDP协议", traceId: "trace_network_udp", openmaicId: "network_ai_udp", interviewQuestion: "UDP和TCP的核心区别及各自适用场景？UDP首部仅8B为何能如此精简？" }
                            ]
                        },
                        {
                            title: "6. 应用层",
                            topicId: "network_application",
                            deepLearn: "network_application",
                            content: [
                                { title: "6.1 DNS域名解析", traceId: "trace_network_dns", openmaicId: "network_ai_dns", interviewQuestion: "DNS的递归查询和迭代查询有什么区别？A、AAAA、CNAME、MX记录各干什么？" },
                                { title: "6.2 HTTP协议与状态码", traceId: "trace_network_http", openmaicId: "network_ai_http" },
                                { title: "6.3 HTTPS与TLS握手", traceId: "trace_network_https", openmaicId: "network_ai_https", interviewQuestion: "TLS握手过程中对称密钥和非对称密钥如何配合？TLS 1.3做了哪些优化？" },
                                { title: "6.4 FTP协议", traceId: "trace_network_ftp", openmaicId: "network_ai_ftp" },
                                { title: "6.5 SMTP与电子邮件", traceId: "trace_network_smtp", openmaicId: "network_ai_smtp" }
                            ]
                        }
                    ]
                },
                // 计算机组成原理
                comporg: {
                    title: "计算机组成原理",
                    content: [
                        {
                            title: "1. 计算机系统概述",
                            topicId: "comporg_overview",
                            deepLearn: "comporg_overview",
                            content: [
                                { title: "1.1 冯·诺依曼体系结构", traceId: "trace_comporg_von_neumann", openmaicId: "comporg_ai_von_neumann", interviewQuestion: "冯·诺依曼结构的核心思想是什么？存储程序带来了什么变革？" },
                                { title: "1.2 计算机性能指标（CPI、MIPS、主频）", traceId: "trace_comporg_performance", openmaicId: "comporg_ai_performance", interviewQuestion: "CPU时间=IC×CPI×T——这三个因子各由什么决定？" },
                                { title: "1.3 计算机的发展历程", traceId: "trace_comporg_history", openmaicId: "comporg_ai_history", interviewQuestion: "摩尔定律的内容是什么？它对计算机发展有什么影响？" }
                            ]
                        },
                        {
                            title: "2. 数据的表示与运算",
                            topicId: "comporg_data",
                            deepLearn: "comporg_data",
                            content: [
                                { title: "2.1 数制与编码（二进制、十六进制转换）", traceId: "trace_comporg_number_system", openmaicId: "comporg_ai_number_system", interviewQuestion: "二进制和十六进制之间如何快速转换？" },
                                { title: "2.2 定点数的表示（原码、反码、补码）", traceId: "trace_comporg_fixed_point", openmaicId: "comporg_ai_fixed_point", interviewQuestion: "为什么计算机用补码而不用原码？补码的核心优势是什么？" },
                                { title: "2.3 浮点数的表示（IEEE 754标准）", traceId: "trace_comporg_ieee754", openmaicId: "comporg_ai_ieee754", interviewQuestion: "阶码为什么用移码而不是补码？隐藏位的意义是什么？" },
                                { title: "2.4 定点数的加减乘除运算", traceId: "trace_comporg_arithmetic", openmaicId: "comporg_ai_arithmetic", interviewQuestion: "Booth乘法算法的原理是什么？如何用补码做除法？" },
                                { title: "2.5 算术逻辑单元（ALU）", traceId: "trace_comporg_alu", openmaicId: "comporg_ai_alu", interviewQuestion: "全加器的逻辑表达式是什么？并行进位和串行进位有什么区别？" }
                            ]
                        },
                        {
                            title: "3. 存储系统",
                            topicId: "comporg_memory",
                            deepLearn: "comporg_memory",
                            content: [
                                { title: "3.1 存储器的分类与层次结构", traceId: "trace_comporg_mem_hierarchy", openmaicId: "comporg_ai_mem_hierarchy", interviewQuestion: "SRAM和DRAM的区别？为什么Cache用SRAM而主存用DRAM？" },
                                { title: "3.2 RAM与ROM", traceId: "trace_comporg_ram_rom", openmaicId: "comporg_ai_ram_rom", interviewQuestion: "Flash属于RAM还是ROM？EPROM和EEPROM有什么区别？" },
                                { title: "3.3 Cache的工作原理与映射方式", traceId: "trace_comporg_cache", openmaicId: "comporg_ai_cache", interviewQuestion: "直接映射、全相联、组相联各有什么优缺点？为什么实际CPU用组相联？" },
                                { title: "3.4 虚拟存储器与页表", traceId: "trace_comporg_virtual_memory", openmaicId: "comporg_ai_virtual_memory", interviewQuestion: "TLB是什么？TLB缺失和Page Fault有什么区别？" },
                                { title: "3.5 页面置换算法（FIFO、LRU、CLOCK）", traceId: "trace_comporg_replacement", openmaicId: "comporg_ai_replacement", interviewQuestion: "什么是Belady异常？为什么FIFO会出现而LRU不会？" }
                            ]
                        },
                        {
                            title: "4. 指令系统",
                            topicId: "comporg_instruction",
                            deepLearn: "comporg_instruction",
                            content: [
                                { title: "4.1 指令格式（操作码、地址码）", traceId: "trace_comporg_inst_format", openmaicId: "comporg_ai_inst_format", interviewQuestion: "三地址指令和二地址指令各有什么优缺点？定长和变长指令呢？" },
                                { title: "4.2 寻址方式（立即、直接、间接、寄存器、基址、变址）", traceId: "trace_comporg_addressing", openmaicId: "comporg_ai_addressing", interviewQuestion: "变址寻址和基址寻址有什么区别？相对寻址的基准是什么？" },
                                { title: "4.3 CISC与RISC", traceId: "trace_comporg_cisc_risc", openmaicId: "comporg_ai_cisc_risc", interviewQuestion: "CISC和RISC各有什么优缺点？x86为什么不能改成RISC？" },
                                { title: "4.4 指令执行过程", traceId: "trace_comporg_execution", openmaicId: "comporg_ai_execution", interviewQuestion: "指令周期的四个阶段是什么？什么时候检查中断？" }
                            ]
                        },
                        {
                            title: "5. 中央处理器（CPU）",
                            topicId: "comporg_cpu",
                            deepLearn: "comporg_cpu",
                            content: [
                                { title: "5.1 CPU的结构与数据通路", traceId: "trace_comporg_datapath", openmaicId: "comporg_ai_datapath", interviewQuestion: "单总线数据通路和多总线数据通路有什么区别？" },
                                { title: "5.2 指令周期（取指、间址、执行、中断）", traceId: "trace_comporg_inst_cycle", openmaicId: "comporg_ai_inst_cycle", interviewQuestion: "间址周期的作用是什么？所有指令都需要间址周期吗？" },
                                { title: "5.3 微程序控制器", traceId: "trace_comporg_microcode", openmaicId: "comporg_ai_microcode", interviewQuestion: "微程序控制器和硬布线控制器各有什么优缺点？" },
                                { title: "5.4 指令流水线", traceId: "trace_comporg_pipeline", openmaicId: "comporg_ai_pipeline", interviewQuestion: "五级流水线的加速比公式是什么？理想加速比接近多少？" },
                                { title: "5.5 流水线冒险（结构冒险、数据冒险、控制冒险）", traceId: "trace_comporg_hazards", openmaicId: "comporg_ai_hazards", interviewQuestion: "三种流水线冒险各举一例并说明解决方案。Load冒险为什么转发也解决不了？" }
                            ]
                        },
                        {
                            title: "6. 总线与I/O系统",
                            topicId: "comporg_bus",
                            deepLearn: "comporg_bus",
                            content: [
                                { title: "6.1 总线的分类与结构", traceId: "trace_comporg_bus_structure", openmaicId: "comporg_ai_bus_structure", interviewQuestion: "数据总线、地址总线、控制总线各负责什么？总线带宽怎么计算？" },
                                { title: "6.2 总线仲裁", traceId: "trace_comporg_arbitration", openmaicId: "comporg_ai_arbitration", interviewQuestion: "链式查询、计数器定时、独立请求三种仲裁方式各有什么优缺点？" },
                                { title: "6.3 I/O控制方式（程序查询、中断、DMA）", traceId: "trace_comporg_io_modes", openmaicId: "comporg_ai_io_modes", interviewQuestion: "程序中断和DMA的本质区别？什么时候用中断什么时候用DMA？" },
                                { title: "6.4 中断系统", traceId: "trace_comporg_interrupt", openmaicId: "comporg_ai_interrupt", interviewQuestion: "中断响应有哪些条件？中断屏蔽字如何实现中断嵌套？" }
                            ]
                        }
                    ]
                },
                // 操作系统
                os: {
                    title: "操作系统",
                    content: [
                        {
                            title: "1. 操作系统概述",
                            topicId: "os_overview",
                            deepLearn: "os_overview",
                            content: [
                                { title: "1.1 操作系统的概念与功能", traceId: "trace_os_concept", openmaicId: "os_ai_concept", interviewQuestion: "操作系统的四大功能和五大特征分别是什么？" },
                                { title: "1.2 系统调用与内核", traceId: "trace_os_syscall", openmaicId: "os_ai_syscall", interviewQuestion: "系统调用与普通函数调用有什么本质区别？用户态切换到核心态有哪三种方式？" },
                                { title: "1.3 中断与异常", traceId: "trace_os_interrupt", openmaicId: "os_ai_interrupt", interviewQuestion: "中断、异常和陷入(trap)三者有什么区别和联系？中断响应的完整流程是什么？" },
                                { title: "1.4 操作系统的分类与发展", traceId: "trace_os_types", openmaicId: "os_ai_types", interviewQuestion: "批处理、分时、实时操作系统的核心区别是什么？微内核和宏内核各有何优劣？" }
                            ]
                        },
                        {
                            title: "2. 进程管理",
                            topicId: "os_process",
                            deepLearn: "os_process",
                            content: [
                                { title: "2.1 进程的概念与状态转换", traceId: "trace_os_proc_state", openmaicId: "os_ai_proc_state", interviewQuestion: "进程的五状态模型是什么？各种状态转换的触发条件是什么？" },
                                { title: "2.2 进程控制块（PCB）", traceId: "trace_os_pcb", openmaicId: "os_ai_pcb", interviewQuestion: "PCB包含哪些核心信息？进程切换时上下文切换做了哪些操作？" },
                                { title: "2.3 线程与多线程模型", traceId: "trace_os_thread", openmaicId: "os_ai_thread", interviewQuestion: "线程与进程的本质区别是什么？多线程的三种实现模型各有什么特点？" },
                                { title: "2.4 进程通信（共享内存、消息队列、管道）", traceId: "trace_os_ipc", openmaicId: "os_ai_ipc", interviewQuestion: "六种IPC方式各有什么优缺点？共享内存为什么是最快的IPC？" },
                                { title: "2.5 进程同步与互斥", traceId: "trace_os_sync", openmaicId: "os_ai_sync", interviewQuestion: "临界区的四个原则是什么？软件方法和硬件方法分别如何实现互斥？" },
                                { title: "2.6 信号量机制（P/V操作）", traceId: "trace_os_semaphore", openmaicId: "os_ai_semaphore", interviewQuestion: "信号量的P操作和V操作分别做了什么？互斥信号量和同步信号量的初值各为多少？" },
                                { title: "2.7 经典同步问题（生产者消费者、读者写者、哲学家进餐）", traceId: "trace_os_classic_sync", openmaicId: "os_ai_classic_sync", interviewQuestion: "哲学家进餐问题如何用信号量避免死锁？三种经典同步问题的核心差异是什么？" }
                            ]
                        },
                        {
                            title: "3. 处理机调度与死锁",
                            topicId: "os_scheduling",
                            deepLearn: "os_scheduling",
                            content: [
                                { title: "3.1 调度的基本概念与指标", traceId: "trace_os_sched_concept", openmaicId: "os_ai_sched_concept", interviewQuestion: "周转时间、带权周转时间、等待时间、响应时间分别如何计算？三级调度各负责什么？" },
                                { title: "3.2 调度算法（FCFS、SJF、RR、多级反馈队列）", traceId: "trace_os_sched_algo", openmaicId: "os_ai_sched_algo", interviewQuestion: "六种调度算法各自的优缺点和适用场景是什么？多级反馈队列为什么最实用？" },
                                { title: "3.3 死锁的概念与产生条件", traceId: "trace_os_deadlock_concept", openmaicId: "os_ai_deadlock_concept", interviewQuestion: "死锁的四个必要条件是什么？满足四个条件是否一定死锁？" },
                                { title: "3.4 死锁预防与避免（银行家算法）", traceId: "trace_os_banker", openmaicId: "os_ai_banker", interviewQuestion: "银行家算法的安全性检查流程是什么？死锁预防和死锁避免有何本质区别？" },
                                { title: "3.5 死锁检测与解除", traceId: "trace_os_deadlock_detect", openmaicId: "os_ai_deadlock_detect", interviewQuestion: "死锁检测中的资源分配图如何化简？死锁解除有哪些常用方法？什么是鸵鸟算法？" }
                            ]
                        },
                        {
                            title: "4. 内存管理",
                            topicId: "os_memory",
                            deepLearn: "os_memory",
                            content: [
                                { title: "4.1 内存管理的概念", traceId: "trace_os_mem_concept", openmaicId: "os_ai_mem_concept", interviewQuestion: "内存管理的四大任务是什么？程序装入的三种方式各有什么特点？" },
                                { title: "4.2 分页存储管理", traceId: "trace_os_paging", openmaicId: "os_ai_paging", interviewQuestion: "分页的地址转换过程是怎样的？多级页表如何解决页表过大的问题？" },
                                { title: "4.3 分段存储管理", traceId: "trace_os_segment", openmaicId: "os_ai_segment", interviewQuestion: "分段和分页的核心区别是什么？分段如何实现共享和保护？" },
                                { title: "4.4 段页式存储管理", traceId: "trace_os_segpage", openmaicId: "os_ai_segpage", interviewQuestion: "段页式地址转换的完整流程是什么？为什么需要三次访存？" },
                                { title: "4.5 虚拟内存与页面置换算法（OPT、FIFO、LRU、CLOCK）", traceId: "trace_os_virtual", openmaicId: "os_ai_virtual", interviewQuestion: "四种页面置换算法的原理和优缺点？什么是Belady异常？哪种算法不会出现？" },
                                { title: "4.6 抖动与工作集", traceId: "trace_os_thrashing", openmaicId: "os_ai_thrashing", interviewQuestion: "什么是系统抖动？工作集模型如何预防抖动发生？" }
                            ]
                        },
                        {
                            title: "5. 文件管理",
                            topicId: "os_file",
                            deepLearn: "os_file",
                            content: [
                                { title: "5.1 文件与文件系统", traceId: "trace_os_file_concept", openmaicId: "os_ai_file_concept", interviewQuestion: "FCB(inode)包含哪些核心字段？文件打开过程涉及哪些数据结构？" },
                                { title: "5.2 文件目录结构", traceId: "trace_os_file_dir", openmaicId: "os_ai_file_dir", interviewQuestion: "四种目录结构各有什么优缺点？硬链接与软链接的本质区别是什么？" },
                                { title: "5.3 文件分配方式（连续、链接、索引）", traceId: "trace_os_file_alloc", openmaicId: "os_ai_file_alloc", interviewQuestion: "三种文件分配方式的优缺点？EXT2的混合索引如何实现？" },
                                { title: "5.4 空闲空间管理", traceId: "trace_os_file_free", openmaicId: "os_ai_file_free", interviewQuestion: "位示图法如何分配和回收磁盘块？成组链接法的原理是什么？" },
                                { title: "5.5 磁盘调度算法（FCFS、SSTF、SCAN、C-SCAN）", traceId: "trace_os_disk", openmaicId: "os_ai_disk", interviewQuestion: "磁盘访问时间的三部分是什么？SCAN和C-SCAN的核心区别？" }
                            ]
                        },
                        {
                            title: "6. I/O管理",
                            topicId: "os_io",
                            deepLearn: "os_io",
                            content: [
                                { title: "6.1 I/O管理概述", traceId: "trace_os_io_concept", openmaicId: "os_ai_io_concept", interviewQuestion: "I/O设备如何分类？I/O软件的五个层次分别负责什么功能？" },
                                { title: "6.2 I/O控制方式（程序查询、中断、DMA、通道）", traceId: "trace_os_io_ctrl", openmaicId: "os_ai_io_ctrl", interviewQuestion: "四种I/O控制方式的演进逻辑是什么？DMA和通道的本质区别？" },
                                { title: "6.3 缓冲技术（单缓冲、双缓冲、环形缓冲）", traceId: "trace_os_buffer", openmaicId: "os_ai_buffer", interviewQuestion: "单缓冲和双缓冲的时间计算公式分别是什么？为什么双缓冲能实现并行？" },
                                { title: "6.4 SPOOLing系统", traceId: "trace_os_spooling", openmaicId: "os_ai_spooling", interviewQuestion: "SPOOLing系统如何将独占设备改造成共享设备？输入井和输出井的作用？" }
                            ]
                        }
                    ]
                },
                // 算法设计与分析
                algorithm: {
                    title: "算法设计与分析",
                    content: [
                        {
                            title: "1. 算法分析基础",
                            topicId: "algo_analysis",
                            deepLearn: "algo_analysis",
                            content: [
                                { title: "1.1 时间复杂度与空间复杂度", traceId: "trace_algo_complexity", openmaicId: "algo_ai_complexity", interviewQuestion: "什么是时间复杂度？O(n)、O(n²)、O(log n)分别对应什么量级？空间复杂度怎么分析？" },
                                { title: "1.2 渐近记号（O、Ω、Θ）", traceId: "trace_algo_asymptotic", openmaicId: "algo_ai_asymptotic", interviewQuestion: "O上界、Ω下界、Θ紧确界的定义是什么？举例说明三者关系。" },
                                { title: "1.3 递推方程的求解", traceId: "trace_algo_recurrence", openmaicId: "algo_ai_recurrence", interviewQuestion: "主定理的三个Case分别对应什么条件？迭代展开法怎么解递推？" },
                                { title: "1.4 最好、最坏与平均情况分析", traceId: "trace_algo_cases", openmaicId: "algo_ai_cases", interviewQuestion: "快速排序的最好O(n log n)和最坏O(n²)是如何分析的？平均情况的期望怎么算？" }
                            ]
                        },
                        {
                            title: "2. 分治法",
                            topicId: "algo_divide",
                            deepLearn: "algo_divide",
                            content: [
                                { title: "2.1 分治法的基本思想与步骤", traceId: "trace_algo_divide_conquer", openmaicId: "algo_ai_divide_conquer", interviewQuestion: "分治法的三步：分解、求解、合并分别指什么？哪些问题天生适合分治？" },
                                { title: "2.2 归并排序", traceId: "trace_algo_mergesort", openmaicId: "algo_ai_mergesort", interviewQuestion: "归并排序的时间复杂度T(n)=2T(n/2)+O(n)如何求解？空间复杂度为什么是O(n)？" },
                                { title: "2.3 快速排序", traceId: "trace_algo_quicksort", openmaicId: "algo_ai_quicksort", interviewQuestion: "快排的Partition过程是怎样的？随机化快排为什么能避免最坏情况？" },
                                { title: "2.4 二分搜索与变体", traceId: "trace_algo_binary_search", openmaicId: "algo_ai_binary_search", interviewQuestion: "二分搜索的前提是什么？找第一个等于target和找最后一个等于target的变体怎么写？" },
                                { title: "2.5 大整数乘法（Karatsuba）", traceId: "trace_algo_karatsuba", openmaicId: "algo_ai_karatsuba", interviewQuestion: "Karatsuba如何把n位数乘法从O(n²)降到O(n^1.58)？分治的策略是什么？" }
                            ]
                        },
                        {
                            title: "3. 动态规划",
                            topicId: "algo_dp",
                            deepLearn: "algo_dp",
                            content: [
                                { title: "3.1 最优子结构与重叠子问题", traceId: "trace_algo_dp_elements", openmaicId: "algo_ai_dp_elements", interviewQuestion: "动态规划两个核心要素是什么？与分治法的区别在哪里？" },
                                { title: "3.2 矩阵链乘问题", traceId: "trace_algo_matrix_chain", openmaicId: "algo_ai_matrix_chain", interviewQuestion: "矩阵链乘的dp[i][j]含义是什么？最优的分割点k如何确定？" },
                                { title: "3.3 最长公共子序列（LCS）", traceId: "trace_algo_lcs", openmaicId: "algo_ai_lcs", interviewQuestion: "LCS的状态转移方程是怎样的？如何回溯出实际的LCS？" },
                                { title: "3.4 0/1背包问题", traceId: "trace_algo_knapsack", openmaicId: "algo_ai_knapsack", interviewQuestion: "0/1背包的二维数组和一维滚动数组解法有何不同？dp方程怎么推导？" },
                                { title: "3.5 编辑距离", traceId: "trace_algo_edit_distance", openmaicId: "algo_ai_edit_distance", interviewQuestion: "编辑距离的三种操作分别对应什么状态转移？dp[i][j]的递推式是什么？" },
                                { title: "3.6 最优二叉搜索树", traceId: "trace_algo_optimal_bst", openmaicId: "algo_ai_optimal_bst", interviewQuestion: "最优二叉搜索树和哈夫曼树有什么区别？搜索概率不同时如何构建？" }
                            ]
                        },
                        {
                            title: "4. 贪心算法",
                            topicId: "algo_greedy",
                            deepLearn: "algo_greedy",
                            content: [
                                { title: "4.1 贪心算法的基本要素", traceId: "trace_algo_greedy_elements", openmaicId: "algo_ai_greedy_elements", interviewQuestion: "贪心选择性质和最优子结构是什么？为什么贪心不一定得到全局最优？" },
                                { title: "4.2 活动选择问题", traceId: "trace_algo_activity", openmaicId: "algo_ai_activity", interviewQuestion: "活动选择为什么按结束时间排序就是最优的？贪心策略的证明方法？" },
                                { title: "4.3 哈夫曼编码", traceId: "trace_algo_huffman", openmaicId: "algo_ai_huffman", interviewQuestion: "哈夫曼树如何构建？为什么频率高的字符要放离根近的位置？" },
                                { title: "4.4 最小生成树（Prim、Kruskal）", traceId: "trace_algo_mst", openmaicId: "algo_ai_mst", interviewQuestion: "Prim和Kruskal的本质区别是什么？分别用什么数据结构实现最高效？" },
                                { title: "4.5 单源最短路径（Dijkstra）", traceId: "trace_algo_dijkstra", openmaicId: "algo_ai_dijkstra", interviewQuestion: "Dijkstra为什么不能处理负权边？Bellman-Ford怎么弥补？" }
                            ]
                        },
                        {
                            title: "5. 回溯法与分支限界法",
                            topicId: "algo_backtracking",
                            deepLearn: "algo_backtracking",
                            content: [
                                { title: "5.1 回溯法的基本框架", traceId: "trace_algo_backtrack_base", openmaicId: "algo_ai_backtrack_base", interviewQuestion: "回溯法的解空间树是什么？约束函数和限界函数分别做什么？" },
                                { title: "5.2 N皇后问题", traceId: "trace_algo_nqueens", openmaicId: "algo_ai_nqueens", interviewQuestion: "N皇后的剪枝条件是什么？对角线冲突如何快速判断？" },
                                { title: "5.3 图的着色问题", traceId: "trace_algo_graph_color", openmaicId: "algo_ai_graph_color", interviewQuestion: "图的m着色问题如何用回溯法求解？最少需要多少种颜色？" },
                                { title: "5.4 0/1背包的回溯解法", traceId: "trace_algo_knapsack_backtrack", openmaicId: "algo_ai_knapsack_backtrack", interviewQuestion: "回溯法解0/1背包与动态规划有什么不同？何时回溯更优？" },
                                { title: "5.5 旅行商问题（TSP）", traceId: "trace_algo_tsp", openmaicId: "algo_ai_tsp", interviewQuestion: "TSP为什么是NP难的？回溯法和分支限界法分别如何求解TSP？" },
                                { title: "5.6 分支限界法的基本思想", traceId: "trace_algo_branch_bound", openmaicId: "algo_ai_branch_bound", interviewQuestion: "分支限界法用队列（FIFO）还是优先队列？限界函数如何剪枝？" }
                            ]
                        },
                        {
                            title: "6. NP完全性理论",
                            topicId: "algo_np",
                            deepLearn: "algo_np",
                            content: [
                                { title: "6.1 P类与NP类", traceId: "trace_algo_p_np", openmaicId: "algo_ai_p_np", interviewQuestion: "P和NP的定义是什么？P=NP问题为什么是千禧年难题？" },
                                { title: "6.2 多项式归约", traceId: "trace_algo_reduction", openmaicId: "algo_ai_reduction", interviewQuestion: "多项式归约的含义是什么？A≤p B说明什么问题？" },
                                { title: "6.3 NP完全问题（SAT、TSP、子集和）", traceId: "trace_algo_npc", openmaicId: "algo_ai_npc", interviewQuestion: "SAT为什么是第一个被证明是NP完全的问题？还有哪些经典NPC问题？" },
                                { title: "6.4 NP完全性的证明方法", traceId: "trace_algo_npc_proof", openmaicId: "algo_ai_npc_proof", interviewQuestion: "证明一个问题是NP完全的步骤是什么？什么是Cook-Levin定理？" },
                                { title: "6.5 近似算法简介", traceId: "trace_algo_approx", openmaicId: "algo_ai_approx", interviewQuestion: "为什么需要近似算法？顶点覆盖的2-近似算法是怎样的？" }
                            ]
                        }
                    ]
                },
                // 数据库原理与应用
                database: {
                    title: "数据库原理与应用",
                    content: [
                        {
                            title: "1. 数据库系统概述",
                            topicId: "database_overview",
                            deepLearn: "database_overview",
                            content: [
                                { title: "1.1 数据库基本概念", traceId: "trace_db_overview_concept", openmaicId: "db_ai_overview_concept", interviewQuestion: "数据、DB、DBMS、DBS四者之间的关系是什么？" },
                                { title: "1.2 数据模型", traceId: "trace_db_overview_model", openmaicId: "db_ai_overview_model", interviewQuestion: "层次、网状、关系三种数据模型的优劣对比？" },
                                { title: "1.3 数据库系统的结构", traceId: "trace_db_overview_structure", openmaicId: "db_ai_overview_structure", interviewQuestion: "三级模式两级映射如何实现数据独立性？" },
                                { title: "1.4 数据库管理员的职责", traceId: "trace_db_overview_dba", openmaicId: "db_ai_overview_dba", interviewQuestion: "DBA的六大核心职责是什么？" }
                            ]
                        },
                        {
                            title: "2. 关系数据库基础",
                            topicId: "database_relational",
                            deepLearn: "database_relational",
                            content: [
                                { title: "2.1 关系模型", traceId: "trace_db_rel_model", openmaicId: "db_ai_rel_model", interviewQuestion: "元组、属性、域、候选码、主键、外键分别是什么？" },
                                { title: "2.2 关系完整性约束", traceId: "trace_db_rel_integrity", openmaicId: "db_ai_rel_integrity", interviewQuestion: "实体完整性、参照完整性和用户定义完整性如何保证？" },
                                { title: "2.3 关系代数", traceId: "trace_db_rel_algebra", openmaicId: "db_ai_rel_algebra", interviewQuestion: "用关系代数表达\u2018选了全部课程的学生\u2019？" },
                                { title: "2.4 关系演算", traceId: "trace_db_rel_calculus", openmaicId: "db_ai_rel_calculus", interviewQuestion: "关系演算和关系代数有什么区别和联系？" }
                            ]
                        },
                        {
                            title: "3. SQL语言",
                            topicId: "database_sql",
                            deepLearn: "database_sql",
                            content: [
                                { title: "3.1 DDL数据定义", traceId: "trace_db_sql_ddl", openmaicId: "db_ai_sql_ddl", interviewQuestion: "CREATE TABLE中各种约束的定义方法？TRUNCATE和DELETE的区别？" },
                                { title: "3.2 DML数据操纵", traceId: "trace_db_sql_dml", openmaicId: "db_ai_sql_dml", interviewQuestion: "INSERT/UPDATE/DELETE使用时最容易出现的问题是什么？" },
                                { title: "3.3 DQL数据查询", traceId: "trace_db_sql_dql", openmaicId: "db_ai_sql_dql", interviewQuestion: "SQL的执行顺序和书写顺序有什么不同？" },
                                { title: "3.4 连接查询", traceId: "trace_db_sql_join", openmaicId: "db_ai_sql_join", interviewQuestion: "INNER JOIN和LEFT JOIN结果集有什么本质区别？" },
                                { title: "3.5 嵌套子查询与聚合函数", traceId: "trace_db_sql_subquery", openmaicId: "db_ai_sql_subquery", interviewQuestion: "EXISTS和IN在性能上有什么区别？什么时候用哪个？" },
                                { title: "3.6 视图与索引", traceId: "trace_db_sql_view_index", openmaicId: "db_ai_sql_view_index", interviewQuestion: "B+树索引为什么适合范围查询？最左前缀原则是什么？" }
                            ]
                        },
                        {
                            title: "4. 数据库设计",
                            topicId: "database_design",
                            deepLearn: "database_design",
                            content: [
                                { title: "4.1 E-R图与实体联系模型", traceId: "trace_db_design_er", openmaicId: "db_ai_design_er", interviewQuestion: "1:1、1:N、M:N三种联系分别如何转换为关系模式？" },
                                { title: "4.2 规范化理论", traceId: "trace_db_design_normal", openmaicId: "db_ai_design_normal", interviewQuestion: "1NF、2NF、3NF、BCNF的递进关系是什么？" },
                                { title: "4.3 反规范化与性能权衡", traceId: "trace_db_design_denormal", openmaicId: "db_ai_design_denormal", interviewQuestion: "什么时候应该反规范化？读/写比多少是分界线？" },
                                { title: "4.4 数据库设计步骤", traceId: "trace_db_design_steps", openmaicId: "db_ai_design_steps", interviewQuestion: "数据库设计六大步骤分别产出什么文档？" }
                            ]
                        },
                        {
                            title: "5. 事务与并发控制",
                            topicId: "database_transaction",
                            deepLearn: "database_transaction",
                            content: [
                                { title: "5.1 事务的基本概念与ACID特性", traceId: "trace_db_tx_acid", openmaicId: "db_ai_tx_acid", interviewQuestion: "ACID四个特性各由什么机制保证？" },
                                { title: "5.2 封锁机制", traceId: "trace_db_tx_lock", openmaicId: "db_ai_tx_lock", interviewQuestion: "共享锁(S)和排他锁(X)的相容矩阵是什么？" },
                                { title: "5.3 两阶段锁协议", traceId: "trace_db_tx_2pl", openmaicId: "db_ai_tx_2pl", interviewQuestion: "两阶段锁协议如何保证事务的可串行化？" },
                                { title: "5.4 隔离级别", traceId: "trace_db_tx_isolation", openmaicId: "db_ai_tx_isolation", interviewQuestion: "四种隔离级别分别能防止哪些并发问题？MySQL默认是哪个？" },
                                { title: "5.5 死锁与活锁", traceId: "trace_db_tx_deadlock", openmaicId: "db_ai_tx_deadlock", interviewQuestion: "死锁的四个必要条件是什么？数据库如何处理死锁？" }
                            ]
                        },
                        {
                            title: "6. 数据库恢复与安全",
                            topicId: "database_recovery",
                            deepLearn: "database_recovery",
                            content: [
                                { title: "6.1 故障恢复", traceId: "trace_db_rec_failure", openmaicId: "db_ai_rec_failure", interviewQuestion: "REDO和UNDO分别在什么情况下使用？检查点有什么作用？" },
                                { title: "6.2 权限管理", traceId: "trace_db_rec_grant", openmaicId: "db_ai_rec_grant", interviewQuestion: "GRANT和REVOKE的级联回收(RESTRICT/CASCADE)有什么不同？" },
                                { title: "6.3 数据库审计", traceId: "trace_db_rec_audit", openmaicId: "db_ai_rec_audit", interviewQuestion: "数据库审计应该记录哪些关键信息？如何避免审计日志膨胀？" },
                                { title: "6.4 SQL注入与防护", traceId: "trace_db_rec_injection", openmaicId: "db_ai_rec_injection", interviewQuestion: "为什么参数化查询能从根本上防止SQL注入？" }
                            ]
                        }
                    ]
                },
                // 编译原理
                compiler: {
                    title: "编译原理",
                    content: [
                        {
                            title: "1. 编译系统概述",
                            topicId: "compiler_overview",
                            deepLearn: "compiler_overview",
                            content: [
                                { title: "1.1 编译程序的工作流程", traceId: "trace_compiler_workflow", openmaicId: "compiler_ai_workflow", interviewQuestion: "编译程序的五个阶段是什么？各阶段的输入输出分别是什么？" },
                                { title: "1.2 编译与解释的区别", traceId: "trace_compiler_vs_interpreter", openmaicId: "compiler_ai_vs_interpreter", interviewQuestion: "编译执行和解释执行的区别是什么？JIT又是怎么回事？" },
                                { title: "1.3 编译程序的结构（前端/中端/后端）", traceId: "trace_compiler_structure", openmaicId: "compiler_ai_structure", interviewQuestion: "编译器的前端、中端、后端分别做什么？为什么要分离？" },
                                { title: "1.4 T型图与自举", traceId: "trace_compiler_bootstrap", openmaicId: "compiler_ai_bootstrap", interviewQuestion: "T型图的三个维度是什么？自举编译器的原理是什么？" }
                            ]
                        },
                        {
                            title: "2. 词法分析",
                            topicId: "compiler_lexical",
                            deepLearn: "compiler_lexical",
                            content: [
                                { title: "2.1 正则表达式（RE）", traceId: "trace_compiler_regex", openmaicId: "compiler_ai_regex", interviewQuestion: "正则表达式的三个基本运算是什么？哪些语言不能用正则描述？" },
                                { title: "2.2 有限自动机（NFA与DFA）", traceId: "trace_compiler_fa", openmaicId: "compiler_ai_fa", interviewQuestion: "NFA和DFA的本质区别是什么？NFA为什么比DFA更紧凑？" },
                                { title: "2.3 NFA→DFA的子集构造法", traceId: "trace_compiler_subset", openmaicId: "compiler_ai_subset", interviewQuestion: "子集构造法的核心步骤是什么？状态数最多是多少？" },
                                { title: "2.4 DFA的最小化", traceId: "trace_compiler_dfa_min", openmaicId: "compiler_ai_dfa_min", interviewQuestion: "DFA最小化的Hopcroft算法的核心思想是什么？" },
                                { title: "2.5 LEX/Flex工具简介", traceId: "trace_compiler_lex_tool", openmaicId: "compiler_ai_lex_tool", interviewQuestion: "LEX的.l文件的三个部分分别是什么？yytext是什么？" }
                            ]
                        },
                        {
                            title: "3. 语法分析",
                            topicId: "compiler_syntax",
                            deepLearn: "compiler_syntax",
                            content: [
                                { title: "3.1 上下文无关文法（CFG）", traceId: "trace_compiler_cfg", openmaicId: "compiler_ai_cfg", interviewQuestion: "CFG的四元组定义是什么？推导和归约的关系是什么？" },
                                { title: "3.2 自顶向下分析：LL(1)文法", traceId: "trace_compiler_ll1", openmaicId: "compiler_ai_ll1", interviewQuestion: "什么是FIRST集和FOLLOW集？LL(1)文法的判定条件是什么？" },
                                { title: "3.3 消除左递归与提取左公因子", traceId: "trace_compiler_left_recursion", openmaicId: "compiler_ai_left_recursion", interviewQuestion: "为什么自顶向下分析需要消除左递归？间接左递归如何消除？" },
                                { title: "3.4 自底向上分析：LR系列", traceId: "trace_compiler_lr", openmaicId: "compiler_ai_lr", interviewQuestion: "LR(0)、SLR(1)、LR(1)、LALR(1)的分析能力排序是什么？LALR(1)为什么最实用？" },
                                { title: "3.5 YACC/Bison工具简介", traceId: "trace_compiler_yacc", openmaicId: "compiler_ai_yacc", interviewQuestion: "YACC的.y文件结构是什么？$$和$1分别表示什么？" }
                            ]
                        },
                        {
                            title: "4. 语义分析与中间代码生成",
                            topicId: "compiler_semantic",
                            deepLearn: "compiler_semantic",
                            content: [
                                { title: "4.1 语法制导翻译（SDT）", traceId: "trace_compiler_sdt", openmaicId: "compiler_ai_sdt", interviewQuestion: "综合属性和继承属性的区别是什么？S-属性定义和L-属性定义有什么不同？" },
                                { title: "4.2 三地址码", traceId: "trace_compiler_tac", openmaicId: "compiler_ai_tac", interviewQuestion: "三地址码的常见形式有哪些？三元式、四元式和间接三元式的区别？" },
                                { title: "4.3 符号表组织", traceId: "trace_compiler_symbol_table", openmaicId: "compiler_ai_symbol_table", interviewQuestion: "符号表需要存储哪些信息？如何处理嵌套作用域？" },
                                { title: "4.4 类型检查", traceId: "trace_compiler_type_check", openmaicId: "compiler_ai_type_check", interviewQuestion: "静态类型检查和动态类型检查的区别？类型等价的结构等价和名字等价是什么？" }
                            ]
                        },
                        {
                            title: "5. 代码优化与目标代码生成",
                            topicId: "compiler_optimization",
                            deepLearn: "compiler_optimization",
                            content: [
                                { title: "5.1 基本块与流图", traceId: "trace_compiler_basic_block", openmaicId: "compiler_ai_basic_block", interviewQuestion: "如何划分基本块？入口语句的三个条件是什么？" },
                                { title: "5.2 局部优化", traceId: "trace_compiler_local_opt", openmaicId: "compiler_ai_local_opt", interviewQuestion: "公共子表达式删除、常量传播和死代码消除各做了什么？哪些可以跨基本块？" },
                                { title: "5.3 循环优化", traceId: "trace_compiler_loop_opt", openmaicId: "compiler_ai_loop_opt", interviewQuestion: "代码外提和强度削弱分别是什么？归纳变量如何降低循环中的运算强度？" },
                                { title: "5.4 寄存器分配", traceId: "trace_compiler_register", openmaicId: "compiler_ai_register", interviewQuestion: "图着色寄存器分配算法的基本流程？寄存器溢出(Spilling)如何影响性能？" },
                                { title: "5.5 目标代码生成", traceId: "trace_compiler_codegen", openmaicId: "compiler_ai_codegen", interviewQuestion: "目标代码生成的主要任务是什么？指令选择、指令调度和寄存器分配的顺序如何？" }
                            ]
                        }
                    ]
                },
                // 程序设计基础（C语言）
                clang: {
                    title: "程序设计基础（C语言）",
                    content: [
                        {
                            title: "1. 数据类型与表达式",
                            topicId: "clang_datatypes",
                            deepLearn: "clang_datatypes",
                            content: [
                                { title: "1.1 基本数据类型", 
                                  content: [
                                    { title: "1.1.1 整型(int/short/long/long long)", interviewQuestion: "int和long在32位和64位系统上各占几个字节？" },
                                    { title: "1.1.2 浮点型(float/double)", interviewQuestion: "浮点数为什么不能精确比较？" },
                                    { title: "1.1.3 字符型(char)" }
                                  ] 
                                },
                                { title: "1.2 常量与变量",
                                  content: [
                                    { title: "1.2.1 const常量与#define宏" },
                                    { title: "1.2.2 变量命名规范与作用域" }
                                  ]
                                },
                                { title: "1.3 运算符与表达式",
                                  content: [
                                    { title: "1.3.1 算术/关系/逻辑/位运算符" },
                                    { title: "1.3.2 运算符优先级与结合性", interviewQuestion: "i++和++i的区别？哪个优先级更高？" }
                                  ]
                                },
                                { title: "1.4 类型转换",
                                  content: [
                                    { title: "1.4.1 隐式类型转换规则" },
                                    { title: "1.4.2 强制类型转换 (type)expr" }
                                  ]
                                }
                            ]
                        },
                        {
                            title: "2. 顺序、选择与循环结构",
                            topicId: "clang_controlflow",
                            deepLearn: "clang_controlflow",
                            content: [
                                { title: "2.1 顺序结构",
                                  content: [
                                    { title: "2.1.1 基本语句与复合语句" }
                                  ]
                                },
                                { title: "2.2 选择结构",
                                  content: [
                                    { title: "2.2.1 if/else与嵌套if" },
                                    { title: "2.2.2 switch-case语句", interviewQuestion: "switch中忘记写break会怎样？什么情况适合用switch而非if？" }
                                  ]
                                },
                                { title: "2.3 循环结构",
                                  content: [
                                    { title: "2.3.1 while与do-while循环" },
                                    { title: "2.3.2 for循环", interviewQuestion: "for循环的三个表达式分别什么时候执行？" },
                                    { title: "2.3.3 break与continue区别", interviewQuestion: "break和continue的本质区别是什么？在嵌套循环中break跳出几层？" }
                                  ]
                                }
                            ]
                        },
                        {
                            title: "3. 数组与字符串",
                            topicId: "clang_arrays",
                            deepLearn: "clang_arrays",
                            content: [
                                { title: "3.1 一维数组",
                                  content: [
                                    { title: "3.1.1 定义、初始化与引用" },
                                    { title: "3.1.2 数组越界的危害" }
                                  ]
                                },
                                { title: "3.2 二维数组",
                                  content: [
                                    { title: "3.2.1 矩阵存储（行优先）" },
                                    { title: "3.2.2 二维数组与指针的关系", interviewQuestion: "int a[3][4]; a和a[0]有什么区别？" }
                                  ]
                                },
                                { title: "3.3 字符串",
                                  content: [
                                    { title: "3.3.1 字符数组与字符串常量" },
                                    { title: "3.3.2 常用字符串函数(strlen/strcpy/strcmp/strcat)", interviewQuestion: "strcpy和strncpy的区别？为什么strncpy更安全？" }
                                  ]
                                }
                            ]
                        },
                        {
                            title: "4. 函数",
                            topicId: "clang_functions",
                            deepLearn: "clang_functions",
                            content: [
                                { title: "4.1 函数定义与声明",
                                  content: [
                                    { title: "4.1.1 函数原型与头文件" },
                                    { title: "4.1.2 形参与实参" }
                                  ]
                                },
                                { title: "4.2 参数传递",
                                  content: [
                                    { title: "4.2.1 值传递机制", interviewQuestion: "C语言传参是值传递还是引用传递？如何实现'类似引用传递'的效果？" },
                                    { title: "4.2.2 数组作为函数参数" }
                                  ]
                                },
                                { title: "4.3 递归函数",
                                  content: [
                                    { title: "4.3.1 递归三要素（基准条件/递归条件/收敛）" },
                                    { title: "4.3.2 递归的优缺点", interviewQuestion: "递归和迭代各有什么优缺点？为什么递归可能导致栈溢出？" }
                                  ]
                                },
                                { title: "4.4 变量作用域与生命周期",
                                  content: [
                                    { title: "4.4.1 局部变量/全局变量/静态变量" },
                                    { title: "4.4.2 static与extern关键字" }
                                  ]
                                }
                            ]
                        },
                        {
                            title: "5. 指针",
                            topicId: "clang_pointers",
                            deepLearn: "clang_pointers",
                            content: [
                                { title: "5.1 指针基础",
                                  content: [
                                    { title: "5.1.1 指针变量定义与初始化" },
                                    { title: "5.1.2 &取地址与*间接访问运算符", interviewQuestion: "int *p = &a; 中*和&分别是什么角色？" }
                                  ]
                                },
                                { title: "5.2 指针与数组",
                                  content: [
                                    { title: "5.2.1 数组名即指针常量", interviewQuestion: "数组名和指针有什么本质区别？sizeof(arr)和sizeof(ptr)结果为何不同？" },
                                    { title: "5.2.2 指针运算遍历数组" }
                                  ]
                                },
                                { title: "5.3 指针进阶",
                                  content: [
                                    { title: "5.3.1 指针数组与数组指针" },
                                    { title: "5.3.2 函数指针" },
                                    { title: "5.3.3 动态内存分配(malloc/calloc/realloc/free)", interviewQuestion: "malloc和calloc的区别？free后指针为何要置NULL？" }
                                  ]
                                }
                            ]
                        },
                        {
                            title: "6. 结构体与文件",
                            topicId: "clang_structfile",
                            deepLearn: "clang_structfile",
                            content: [
                                { title: "6.1 结构体",
                                  content: [
                                    { title: "6.1.1 struct定义、成员访问(.与->)" },
                                    { title: "6.1.2 结构体数组与结构体指针", interviewQuestion: "结构体变量用.访问成员，结构体指针用->，为什么要区分？" }
                                  ]
                                },
                                { title: "6.2 共用体与枚举",
                                  content: [
                                    { title: "6.2.1 union定义与内存共享" },
                                    { title: "6.2.2 enum枚举类型" }
                                  ]
                                },
                                { title: "6.3 文件操作",
                                  content: [
                                    { title: "6.3.1 fopen/fclose打开与关闭" },
                                    { title: "6.3.2 文件读写(fscanf/fprintf/fread/fwrite)", interviewQuestion: "fopen的模式r/w/a/r+/w+/a+分别是什么含义？" },
                                    { title: "6.3.3 文件定位(rewind/fseek/ftell)" }
                                  ]
                                }
                            ]
                        }
                ]
            },
            csintro: {
                title: "计算机导论",
                content: [
                    {
                        title: "1. 计算机发展史与系统层次",
                        topicId: "csintro_overview",
                        deepLearn: "csintro_overview",
                        content: [
                            { title: "1.1 计算机发展四代", interviewQuestion: "ENIAC是哪一年诞生的？1946年，第一台通用电子计算机，占地170平米重30吨。", traceId: "trace_csintro_evol" },
                            { title: "1.2 图灵机与可计算性", interviewQuestion: "什么是停机问题？不存在通用算法能判断任意程序是否会停机——图灵1936年证明。", traceId: "trace_csintro_turing" },
                            { title: "1.3 冯·诺依曼架构", interviewQuestion: "冯·诺依曼架构五大部件？运算器+控制器+存储器+输入设备+输出设备，核心是存储程序思想。", traceId: "trace_csintro_von" },
                            { title: "1.4 计算机系统层次结构", interviewQuestion: "计算机系统分几层？硬件层→操作系统层→编译系统层→应用层，每层为上层提供抽象。", traceId: "trace_csintro_layers" },
                            { title: "1.5 计算机科学主要分支", interviewQuestion: "CS有哪些主要分支？理论CS、系统、AI/ML、软件工程、HCI、信息安全等。", traceId: "trace_csintro_fields" }
                        ]
                    },
                    {
                        title: "2. 数据表示与编码",
                        topicId: "csintro_encoding",
                        deepLearn: "csintro_encoding",
                        content: [
                            { title: "2.1 进位计数制：二进制、八进制、十六进制", interviewQuestion: "十进制255转二进制是多少？11111111——除2取余法：255÷2=127余1，一直除到商为0，余数倒序排列。", traceId: "trace_csintro_number_sys" },
                            { title: "2.2 进制之间的转换方法", interviewQuestion: "十六进制1A3转十进制？1×256+10×16+3×1=256+160+3=419——按权展开求和法。二进制转十六进制每4位一组即可。", traceId: "trace_csintro_conversion" },
                            { title: "2.3 原码、反码、补码", interviewQuestion: "为什么计算机用补码存储负数？补码=反码+1——统一了加法和减法（减一个数=加上它的补码），且0只有一种表示。8位补码范围：-128到127。", traceId: "trace_csintro_complement" },
                            { title: "2.4 定点数与浮点数", interviewQuestion: "float和double为什么会有精度丢失？IEEE 754标准：单精度32位(1符号+8指数+23尾数)→约7位有效数字；双精度64位→约15位。0.1在二进制是无限循环小数所以无法精确存储。", traceId: "trace_csintro_float" },
                            { title: "2.5 字符编码：ASCII与Unicode", interviewQuestion: "ASCII和UTF-8的关系？ASCII用7位表示128个英文字符；UTF-8是Unicode的变长编码，兼容ASCII（英文字符仍占1字节），中文通常占3字节。", traceId: "trace_csintro_charset" }
                        ]
                    },
                    {
                        title: "3. 计算机硬件系统",
                        topicId: "csintro_hardware",
                        deepLearn: "csintro_hardware",
                        content: [
                            { title: "3.1 CPU结构与工作原理", interviewQuestion: "CPU五大基本部件？运算器(ALU算数逻辑运算)+控制器(CU取指令译码控制)+寄存器组(临时存储)+时钟(同步节奏)+总线接口——取指令→译码→执行→写回，周而复始。", traceId: "trace_csintro_cpu" },
                            { title: "3.2 存储器层次结构", interviewQuestion: "为什么要有缓存？寄存器(1ns)→L1缓存(2ns)→L2缓存(7ns)→内存(100ns)→SSD(100μs)→硬盘(10ms)——越靠近CPU越快越贵越小。缓存利用局部性原理预取数据。", traceId: "trace_csintro_memory" },
                            { title: "3.3 I/O设备与接口", interviewQuestion: "三种I/O控制方式？程序查询(CPU轮询·低效)→中断驱动(外设通知CPU·高效)→DMA直接内存访问(外设→内存绕过CPU·最快)——中断就像外卖到了敲门叫你，不用一直盯着手机。", traceId: "trace_csintro_io" },
                            { title: "3.4 总线系统", interviewQuestion: "三大总线的作用？数据总线(传数据·双向)、地址总线(传地址·单向CPU→)、控制总线(传控制信号)——CPU通过地址总线指定目标，数据总线传输内容，控制总线发命令。", traceId: "trace_csintro_bus" },
                            { title: "3.5 指令系统与汇编语言简介", interviewQuestion: "一条指令执行的完整流程？取指令(PC→地址总线→内存)→译码(控制器解析操作码)→执行(ALU运算)→访存(如需要)→写回(结果→寄存器)——这就是冯诺依曼的存储程序执行。", traceId: "trace_csintro_isa" }
                        ]
                    },
                    {
                        title: "4. 计算机软件系统",
                        topicId: "csintro_software",
                        deepLearn: "csintro_software",
                        content: [
                            { title: "4.1 系统软件与应用软件", interviewQuestion: "系统软件和应用软件的区别？系统软件管理硬件(OS、驱动、编译器)——提供平台；应用软件解决具体问题(Word、浏览器)——面向用户。没有OS，所有程序都要自己操作硬件。", traceId: "trace_csintro_sw_types" },
                            { title: "4.2 操作系统简介", interviewQuestion: "操作系统四大功能？进程管理(CPU时间分片)、内存管理(虚拟内存·页表)、文件管理(树形目录)、设备管理(驱动接口)——OS是硬件和应用之间的桥梁，让程序不用直接操作硬件。", traceId: "trace_csintro_os_intro" },
                            { title: "4.3 编程语言与编译原理", interviewQuestion: "编译和解释的区别？编译：源代码→编译器→机器码(一次性翻译、执行快、C/C++)；解释：源代码→解释器逐行执行(灵活、可交互、Python/JS)。Java是混合：编译成字节码→JVM解释执行。", traceId: "trace_csintro_compile" },
                            { title: "4.4 数据库管理系统简介", interviewQuestion: "为什么要用数据库而不是文件存储？数据库提供：①结构化查询(SQL)②事务ACID保证一致性③并发控制多用户同时访问④权限管理——文件只能存，数据库能管。", traceId: "trace_csintro_db" },
                            { title: "4.5 软件开发流程简介", interviewQuestion: "软件工程的五个基本阶段？需求分析→系统设计→编码实现→测试→维护——瀑布模型按顺序、敏捷开发小步快跑。写100行代码容易，维护10万行代码才是真正的挑战。", traceId: "trace_csintro_swe" }
                        ]
                    },
                    {
                        title: "5. 计算机网络基础",
                        topicId: "csintro_network",
                        deepLearn: "csintro_network",
                        content: [
                            { title: "5.1 什么是计算机网络", interviewQuestion: "计算机网络的本质是什么？多台计算机通过通信线路连接起来，实现资源共享和信息传递——双机的\u201C对话\u201D。互联网=网络的网络(Internet)，万维网WWW是互联网上的一个应用。", traceId: "trace_csintro_net_def" },
                            { title: "5.2 互联网的组成", interviewQuestion: "互联网的两大组成部分？边缘部分(用户设备如PC手机，C/S或P2P架构)和核心部分(路由器交换机组成的网状网络，分组交换)——你的数据被切成小包，经多个路由器接力到达目的地。", traceId: "trace_csintro_net_comp" },
                            { title: "5.3 TCP/IP协议栈简介", interviewQuestion: "TCP/IP四层模型各层的作用？应用层(HTTP/FTP/DNS决定做什么)→传输层(TCP可靠/UDP快速决定怎么传)→网络层(IP地址决定往哪走)→网络接口层(物理传输)——封装：每层添加自己的头部信息。", traceId: "trace_csintro_tcpip" },
                            { title: "5.4 IP地址与域名", interviewQuestion: "IPv4和IPv6的主要区别？IPv4=32位约43亿地址已耗尽；IPv6=128位约3.4×10^38个地址足够给每一粒沙子分配IP。DNS域名系统将www.baidu.com翻译成IP地址。", traceId: "trace_csintro_ip" },
                            { title: "5.5 网络安全概述", interviewQuestion: "三种基本网络攻击及防御？①窃听→加密(HTTPS TLS)②篡改→数字签名③伪装→身份认证——对称加密快(AES)、非对称安全性高(RSA)、哈希不可逆(SHA256)——日常用HTTPS访问就能防止大部分攻击。", traceId: "trace_csintro_security" }
                        ]
                    }
                ]
            },
            math1: {
                title: "高等数学A（一）",
                content: [
                    {
                        title: "1. 函数与极限",
                        topicId: "math1_limit",
                        deepLearn: "math1_limit",
                        content: [
                            { title: "1.1 函数极限的定义与性质", openmaicId: "math1_ai_limit_def" },
                            { title: "1.2 两个重要极限", interviewQuestion: "lim(x→0)sinx/x和lim(x→∞)(1+1/x)^x各等于多少？", traceId: "trace_two_limits", openmaicId: "math1_ai_important_limits" },
                            { title: "1.3 无穷小与无穷大", interviewQuestion: "无穷小和0有什么区别？", traceId: "trace_infinitesimal", openmaicId: "math1_ai_infinitesimal" },
                            { title: "1.4 等价无穷小替换", interviewQuestion: "x→0时sinx~x，还有哪些等价替换？", traceId: "trace_equiv_replace", openmaicId: "math1_ai_equiv_replace" },
                            { title: "1.5 函数的连续性与间断点", openmaicId: "math1_ai_continuity" }
                        ]
                    },
                    {
                        title: "2. 导数与微分",
                        topicId: "math1_derivative",
                        deepLearn: "math1_derivative",
                        content: [
                            { title: "2.1 导数的定义与几何意义", interviewQuestion: "导数f'(x)的极限定义是什么？", traceId: "trace_derivative_def", openmaicId: "math1_ai_derivative_def" },
                            { title: "2.2 求导法则与基本求导公式", openmaicId: "math1_ai_derivative_rules" },
                            { title: "2.3 高阶导数与莱布尼茨公式", openmaicId: "math1_ai_higher_deriv" },
                            { title: "2.4 隐函数与参数方程求导", interviewQuestion: "隐函数x²+y²=1怎么求dy/dx？", traceId: "trace_implicit_deriv", openmaicId: "math1_ai_implicit_deriv" },
                            { title: "2.5 微分中值定理", interviewQuestion: "罗尔定理、拉格朗日、柯西中值定理的联系？", traceId: "trace_mean_value", openmaicId: "math1_ai_mean_value_thm" }
                        ]
                    },
                    {
                        title: "3. 微分中值定理与导数应用",
                        topicId: "math1_meanvalue",
                        deepLearn: "math1_meanvalue",
                        content: [
                            { title: "3.1 洛必达法则", interviewQuestion: "0/0型和∞/∞型分别怎么用洛必达？", traceId: "trace_lhopital", openmaicId: "math1_ai_lhopital" },
                            { title: "3.2 泰勒公式(Taylor)", interviewQuestion: "e^x在x=0处的麦克劳林展开是什么？", traceId: "trace_taylor", openmaicId: "math1_ai_taylor" },
                            { title: "3.3 单调性与极值", interviewQuestion: "一阶导数判单调，二阶导数判什么？", traceId: "trace_monotone_extreme", openmaicId: "math1_ai_monotone_extreme" },
                            { title: "3.4 凹凸性与拐点", openmaicId: "math1_ai_concavity" },
                            { title: "3.5 函数图形的描绘", openmaicId: "math1_ai_graph_sketch" }
                        ]
                    },
                    {
                        title: "4. 不定积分",
                        topicId: "math1_indefinite",
                        deepLearn: "math1_indefinite",
                        content: [
                            { title: "4.1 原函数与不定积分的概念", openmaicId: "math1_ai_antiderivative" },
                            { title: "4.2 第一类换元法（凑微分）", openmaicId: "math1_ai_substitution1" },
                            { title: "4.3 第二类换元法（三角代换）", interviewQuestion: "√(a²-x²)用什么代换？", traceId: "trace_trig_subst", openmaicId: "math1_ai_substitution2" },
                            { title: "4.4 分部积分法", interviewQuestion: "∫x·e^x dx如何分部？", traceId: "trace_int_by_parts", openmaicId: "math1_ai_byparts" },
                            { title: "4.5 有理函数积分", openmaicId: "math1_ai_rational_int" }
                        ]
                    },
                    {
                        title: "5. 定积分",
                        topicId: "math1_definite",
                        deepLearn: "math1_definite",
                        content: [
                            { title: "5.1 定积分的定义与性质", openmaicId: "math1_ai_definite_def" },
                            { title: "5.2 牛顿-莱布尼茨公式", interviewQuestion: "N-L公式∫_a^b f(x)dx=？", traceId: "trace_newton_leibniz", openmaicId: "math1_ai_newton_leibniz" },
                            { title: "5.3 定积分的换元法与分部法", openmaicId: "math1_ai_definite_methods" },
                            { title: "5.4 反常积分（无穷限/无界函数）", interviewQuestion: "∫_1^∞ 1/x^p dx什么时候收敛？", traceId: "trace_improper", openmaicId: "math1_ai_improper" }
                        ]
                    },
                    {
                        title: "6. 定积分的应用",
                        topicId: "math1_application",
                        deepLearn: "math1_application",
                        content: [
                            { title: "6.1 微元法思想", openmaicId: "math1_ai_element_method" },
                            { title: "6.2 平面图形面积", interviewQuestion: "两条曲线围成区域的面积公式？", traceId: "trace_area", openmaicId: "math1_ai_area" },
                            { title: "6.3 旋转体体积", interviewQuestion: "y=f(x)绕x轴旋转体积V=？", traceId: "trace_volume", openmaicId: "math1_ai_volume" },
                            { title: "6.4 弧长计算", openmaicId: "math1_ai_arc_length" }
                        ]
                    }
                ]
            },
            math2: {
                title: "高等数学A（二）",
                content: [
                    {
                        title: "1. 向量代数与空间解析几何",
                        topicId: "math2_vector",
                        deepLearn: "math2_vector",
                        content: [
                            { title: "1.1 向量的运算（点积/叉积）", interviewQuestion: "a·b和a×b的计算公式和几何含义？", traceId: "trace_vector_ops" },
                            { title: "1.2 空间平面方程", interviewQuestion: "平面Ax+By+Cz+D=0的法向量是？", traceId: "trace_plane_eq" },
                            { title: "1.3 空间直线方程", traceId: "trace_line_eq" },
                            { title: "1.4 二次曲面分类", interviewQuestion: "椭球面、双曲面、抛物面的标准方程？", traceId: "trace_quadric" }
                        ]
                    },
                    {
                        title: "2. 多元函数微分学",
                        topicId: "math2_multivariable",
                        deepLearn: "math2_multivariable",
                        content: [
                            { title: "2.1 偏导数与全微分", interviewQuestion: "多元函数可微、偏导数连续、偏导存在的关系？", traceId: "trace_partial_deriv" },
                            { title: "2.2 多元复合函数求导（链式法则）", traceId: "trace_chainrule_multi" },
                            { title: "2.3 隐函数求导公式", traceId: "trace_implicit_multi" },
                            { title: "2.4 方向导数与梯度", interviewQuestion: "梯度为什么垂直于等高线？", traceId: "trace_gradient" },
                            { title: "2.5 多元函数极值与拉格朗日乘数法", interviewQuestion: "拉格朗日乘子λ的含义是什么？", traceId: "trace_lagrange" }
                        ]
                    },
                    {
                        title: "3. 重积分",
                        topicId: "math2_multiintegral",
                        deepLearn: "math2_multiintegral",
                        content: [
                            { title: "3.1 二重积分概念与计算", interviewQuestion: "二重积分交换积分次序如何确定上下限？", traceId: "trace_double_int" },
                            { title: "3.2 极坐标下的二重积分", interviewQuestion: "为什么dxdy=rdrdθ？", traceId: "trace_polar_int" },
                            { title: "3.3 三重积分", interviewQuestion: "直角/柱/球坐标各适合什么场景？", traceId: "trace_triple_int" }
                        ]
                    },
                    {
                        title: "4. 曲线积分与曲面积分",
                        topicId: "math2_curve",
                        deepLearn: "math2_curve",
                        content: [
                            { title: "4.1 两类曲线积分", interviewQuestion: "第一类和第二类曲线积分的区别？", traceId: "trace_curve_int" },
                            { title: "4.2 格林(Green)公式", interviewQuestion: "格林公式把线积分变成什么？", traceId: "trace_green" },
                            { title: "4.3 曲面积分与高斯(Gauss)公式", interviewQuestion: "散度divF的物理含义？", traceId: "trace_gauss" }
                        ]
                    },
                    {
                        title: "5. 无穷级数",
                        topicId: "math2_series",
                        deepLearn: "math2_series",
                        content: [
                            { title: "5.1 常数项级数审敛法", interviewQuestion: "比值法和根值法各适合什么场景？", traceId: "trace_series_converge" },
                            { title: "5.2 幂级数与收敛半径", interviewQuestion: "收敛半径R怎么求？", traceId: "trace_power_series" },
                            { title: "5.3 函数展开成幂级数（五大展开）", interviewQuestion: "e^x和sinx的麦克劳林展开？", traceId: "trace_series_expand" },
                            { title: "5.4 傅里叶级数", interviewQuestion: "傅里叶级数和幂级数的本质区别？", traceId: "trace_fourier" }
                        ]
                    }
                ]
            },
            eng1: {
                title: "大学英语I",
                content: [
                    {
                        title: "1. 听力理解",
                        topicId: "eng1_listening",
                        deepLearn: "eng1_listening",
                        content: [
                            { title: "1.1 短对话场景" },
                            { title: "1.2 长对话场景" },
                            { title: "1.3 短文听力场景" },
                            { title: "1.4 听力关键词捕捉技巧" }
                        ]
                    },
                    {
                        title: "2. 阅读理解",
                        topicId: "eng1_reading",
                        deepLearn: "eng1_reading",
                        content: [
                            { title: "2.1 快速阅读场景" },
                            { title: "2.2 深度阅读场景" },
                            { title: "2.3 猜词策略" },
                            { title: "2.4 长难句分析" }
                        ]
                    },
                    {
                        title: "3. 写作基础",
                        topicId: "eng1_writing",
                        deepLearn: "eng1_writing",
                        content: [
                            { title: "3.1 段落结构模板" },
                            { title: "3.2 主题句写法" },
                            { title: "3.3 应用文格式" },
                            { title: "3.4 常见句型模板" }
                        ]
                    },
                    {
                        title: "4. 词汇与语法",
                        topicId: "eng1_vocab",
                        deepLearn: "eng1_vocab",
                        content: [
                            { title: "4.1 高频场景词汇" },
                            { title: "4.2 基本时态复习" },
                            { title: "4.3 从句入门" },
                            { title: "4.4 非谓语动词基础" }
                        ]
                    }
                ]
            },
            eng2: {
                title: "大学英语II",
                content: [
                    {
                        title: "1. 听力进阶",
                        topicId: "eng2_listening",
                        deepLearn: "eng2_listening",
                        content: [
                            { title: "1.1 学术讲座场景" },
                            { title: "1.2 新闻英语场景" },
                            { title: "1.3 听写训练" }
                        ]
                    },
                    {
                        title: "2. 阅读与翻译",
                        topicId: "eng2_translation",
                        deepLearn: "eng2_translation",
                        content: [
                            { title: "2.1 长难句精讲" },
                            { title: "2.2 英译中场景" },
                            { title: "2.3 中译英场景" }
                        ]
                    },
                    {
                        title: "3. 写作提高",
                        topicId: "eng2_writing",
                        deepLearn: "eng2_writing",
                        content: [
                            { title: "3.1 议论文模板" },
                            { title: "3.2 图表作文模板" },
                            { title: "3.3 书信模板" }
                        ]
                    },
                    {
                        title: "4. 口语与表达",
                        topicId: "eng2_speaking",
                        deepLearn: "eng2_speaking",
                        content: [
                            { title: "4.1 日常对话场景" },
                            { title: "4.2 课堂发言场景" },
                            { title: "4.3 面试英语场景" },
                            { title: "4.4 常见话题表达" }
                        ]
                    }
                ]
            },
            digitlogic: {
                title: "数字逻辑设计",
                content: [
                    {
                        title: "1. 逻辑代数基础",
                        topicId: "digitlogic_algebra",
                        deepLearn: "digitlogic_algebra",
                        content: [
                            { title: "1.1 基本逻辑门-与或非" },
                            { title: "1.2 复合逻辑-与非或非异或同或" },
                            { title: "1.3 卡诺图化简" },
                            { title: "1.4 逻辑代数公式与规则" }
                        ]
                    },
                    {
                        title: "2. 组合逻辑电路",
                        topicId: "digitlogic_combinatorial",
                        deepLearn: "digitlogic_combinatorial",
                        content: [
                            { title: "2.1 组合电路分析方法" },
                            { title: "2.2 编码器与译码器" },
                            { title: "2.3 数据选择器与加法器" },
                            { title: "2.4 竞争与冒险" }
                        ]
                    },
                    {
                        title: "3. 时序逻辑电路",
                        topicId: "digitlogic_sequential",
                        deepLearn: "digitlogic_sequential",
                        content: [
                            { title: "3.1 基本RS触发器" },
                            { title: "3.2 同步RS/D/JK触发器" },
                            { title: "3.3 寄存器与移位寄存器" },
                            { title: "3.4 同步异步计数器" }
                        ]
                    },
                    {
                        title: "4. 数字系统设计",
                        topicId: "digitlogic_system",
                        deepLearn: "digitlogic_system",
                        content: [
                            { title: "4.1 状态机Mealy型Moore型" },
                            { title: "4.2 VHDL/Verilog入门" },
                            { title: "4.3 可编程逻辑器件PLD/FPGA" }
                        ]
                    }
                ]
            },
            linalg: {
                title: "线性代数",
                content: [
                    {
                        title: "1. 行列式",
                        topicId: "linalg_determinant",
                        deepLearn: "linalg_determinant",
                        content: [
                            { title: "1.1 行列式的定义与性质", interviewQuestion: "行列式的六大性质是什么？", traceId: "trace_det_def", openmaicId: "linalg_ai_det_def" },
                            { title: "1.2 行列式的计算", interviewQuestion: "如何用化零法高效计算高阶行列式？", traceId: "trace_det_calc", openmaicId: "linalg_ai_det_calc" },
                            { title: "1.3 克莱姆法则", interviewQuestion: "克莱姆法则的适用条件是什么？", traceId: "trace_cramer", openmaicId: "linalg_ai_cramer" }
                        ]
                    },
                    {
                        title: "2. 矩阵及其运算",
                        topicId: "linalg_matrix",
                        deepLearn: "linalg_matrix",
                        content: [
                            { title: "2.1 矩阵的定义与基本运算", interviewQuestion: "矩阵乘法为什么不满足交换律？", traceId: "trace_matrix_ops", openmaicId: "linalg_ai_matrix_ops" },
                            { title: "2.2 矩阵的逆", interviewQuestion: "伴随矩阵法求逆的公式是什么？", traceId: "trace_inverse", openmaicId: "linalg_ai_inverse" },
                            { title: "2.3 分块矩阵", interviewQuestion: "分块矩阵乘法需要注意什么？", traceId: "trace_block_matrix", openmaicId: "linalg_ai_block_matrix" },
                            { title: "2.4 矩阵的秩", interviewQuestion: "为什么行秩等于列秩？", traceId: "trace_rank", openmaicId: "linalg_ai_rank" }
                        ]
                    },
                    {
                        title: "3. 线性方程组",
                        topicId: "linalg_equations",
                        deepLearn: "linalg_equations",
                        content: [
                            { title: "3.1 线性方程组的基本概念", interviewQuestion: "线性方程组有解、无解、无穷多解的条件是什么？", traceId: "trace_eq_concept", openmaicId: "linalg_ai_eq_concept" },
                            { title: "3.2 高斯消元法", interviewQuestion: "高斯消元法什么时候需要换行？", traceId: "trace_gauss", openmaicId: "linalg_ai_gauss" },
                            { title: "3.3 齐次线性方程组", interviewQuestion: "Ax=0有非零解的充要条件是什么？", traceId: "trace_homogeneous", openmaicId: "linalg_ai_homogeneous" },
                            { title: "3.4 非齐次线性方程组", interviewQuestion: "非齐次通解 = 特解 + 齐次通解，这个结构如何理解？", traceId: "trace_nonhomogeneous", openmaicId: "linalg_ai_nonhomogeneous" }
                        ]
                    },
                    {
                        title: "4. 向量组的线性相关性",
                        topicId: "linalg_vectors",
                        deepLearn: "linalg_vectors",
                        content: [
                            { title: "4.1 向量组的线性组合", interviewQuestion: "如何判断一个向量能否由向量组线性表示？", traceId: "trace_linear_combo", openmaicId: "linalg_ai_linear_combo" },
                            { title: "4.2 线性相关与线性无关", interviewQuestion: "n+1个n维向量为什么必线性相关？", traceId: "trace_dependence", openmaicId: "linalg_ai_dependence" },
                            { title: "4.3 极大无关组与秩", interviewQuestion: "极大无关组为什么不唯一？", traceId: "trace_max_indep", openmaicId: "linalg_ai_max_indep" },
                            { title: "4.4 向量空间的基本概念", interviewQuestion: "子空间的三个判定条件是什么？", traceId: "trace_vector_space", openmaicId: "linalg_ai_vector_space" }
                        ]
                    },
                    {
                        title: "5. 特征值与二次型",
                        topicId: "linalg_eigenvalues",
                        deepLearn: "linalg_eigenvalues",
                        content: [
                            { title: "5.1 特征值与特征向量", interviewQuestion: "特征值全为零意味着什么？", traceId: "trace_eigen", openmaicId: "linalg_ai_eigen" },
                            { title: "5.2 矩阵的相似对角化", interviewQuestion: "矩阵可对角化的充要条件是什么？", traceId: "trace_diagonalize", openmaicId: "linalg_ai_diagonalize" },
                            { title: "5.3 二次型及其标准形", interviewQuestion: "配方法和正交变换法有什么区别？", traceId: "trace_quadratic", openmaicId: "linalg_ai_quadratic" },
                            { title: "5.4 正定二次型", interviewQuestion: "判断正定的几种等价条件是什么？", traceId: "trace_positive_def", openmaicId: "linalg_ai_positive_def" }
                        ]
                    }
                ]
            },
            prob: {
                title: "概率论与数理统计",
                content: [
                    {
                        title: "1. 随机事件与概率",
                        topicId: "prob_events",
                        deepLearn: "prob_events",
                        content: [
                            { title: "1.1 样本空间与随机事件", interviewQuestion: "互斥事件和对立事件的区别是什么？", traceId: "trace_sample_space", openmaicId: "prob_ai_sample_space" },
                            { title: "1.2 概率的定义与性质", interviewQuestion: "概率的公理化定义的三条公理是什么？", traceId: "trace_prob_def", openmaicId: "prob_ai_prob_def" },
                            { title: "1.3 古典概型与几何概型", interviewQuestion: "古典概型和几何概型的核心区别是什么？", traceId: "trace_classical_geo", openmaicId: "prob_ai_classical_geo" },
                            { title: "1.4 条件概率与乘法公式", interviewQuestion: "P(A|B)和P(AB)有什么区别？", traceId: "trace_conditional", openmaicId: "prob_ai_conditional" },
                            { title: "1.5 全概率公式与贝叶斯公式", interviewQuestion: "贝叶斯公式为什么被称为'逆概率公式'？", traceId: "trace_bayes", openmaicId: "prob_ai_bayes" },
                            { title: "1.6 事件的独立性", interviewQuestion: "两两独立和相互独立有什么区别？", traceId: "trace_independence", openmaicId: "prob_ai_independence" }
                        ]
                    },
                    {
                        title: "2. 随机变量及其分布",
                        topicId: "prob_variables",
                        deepLearn: "prob_variables",
                        content: [
                            { title: "2.1 随机变量的概念与分类", interviewQuestion: "分布函数的四个基本性质是什么？", traceId: "trace_rv_concept", openmaicId: "prob_ai_rv_concept" },
                            { title: "2.2 离散型随机变量及其分布律", interviewQuestion: "分布律必须满足哪两个条件？", traceId: "trace_discrete_law", openmaicId: "prob_ai_discrete_law" },
                            { title: "2.3 二项分布与泊松分布", interviewQuestion: "二项分布什么条件下可以近似为泊松分布？", traceId: "trace_discrete", openmaicId: "prob_ai_discrete" },
                            { title: "2.4 连续型随机变量及其概率密度", interviewQuestion: "概率密度函数值可以大于1吗？", traceId: "trace_continuous", openmaicId: "prob_ai_continuous" },
                            { title: "2.5 均匀分布与指数分布", interviewQuestion: "指数分布的无记忆性有什么实际意义？", traceId: "trace_uniform_exp", openmaicId: "prob_ai_uniform_exp" },
                            { title: "2.6 正态分布（高斯分布）", interviewQuestion: "为什么正态分布被称为'分布之王'？", traceId: "trace_normal", openmaicId: "prob_ai_normal" },
                            { title: "2.7 随机变量函数的分布", interviewQuestion: "分布函数法解决什么问题？什么时候比公式法更好？", traceId: "trace_rv_func", openmaicId: "prob_ai_rv_func" }
                        ]
                    },
                    {
                        title: "3. 数字特征",
                        topicId: "prob_features",
                        deepLearn: "prob_features",
                        content: [
                            { title: "3.1 数学期望的定义与计算", interviewQuestion: "期望的线性性质E(aX+bY)=aEX+bEY为什么不要求独立？", traceId: "trace_expectation", openmaicId: "prob_ai_expectation" },
                            { title: "3.2 方差与标准差", interviewQuestion: "方差和标准差各有什么优缺点？", traceId: "trace_variance", openmaicId: "prob_ai_variance" },
                            { title: "3.3 协方差与相关系数", interviewQuestion: "相关系数为零是否意味着独立？试举反例。", traceId: "trace_covariance", openmaicId: "prob_ai_covariance" },
                            { title: "3.4 矩与协方差矩阵", interviewQuestion: "协方差矩阵的对角元和非对角元分别代表什么？", traceId: "trace_moment_matrix", openmaicId: "prob_ai_moment_matrix" },
                            { title: "3.5 切比雪夫不等式", interviewQuestion: "切比雪夫不等式为什么不依赖具体分布就能给出概率上界？", traceId: "trace_chebyshev", openmaicId: "prob_ai_chebyshev" }
                        ]
                    },
                    {
                        title: "4. 数理统计基础",
                        topicId: "prob_statistics",
                        deepLearn: "prob_statistics",
                        content: [
                            { title: "4.1 总体与样本", interviewQuestion: "为什么样本方差分母是n-1而不是n？", traceId: "trace_population", openmaicId: "prob_ai_population" },
                            { title: "4.2 统计量与抽样分布", interviewQuestion: "三大抽样分布（χ²/t/F）各自在什么场景下使用？", traceId: "trace_sampling_dist", openmaicId: "prob_ai_sampling_dist" },
                            { title: "4.3 参数估计（点估计）", interviewQuestion: "矩估计和最大似然估计各有什么优缺点？", traceId: "trace_point_est", openmaicId: "prob_ai_point_est" },
                            { title: "4.4 区间估计", interviewQuestion: "置信度为95%的置信区间的含义是什么？", traceId: "trace_interval_est", openmaicId: "prob_ai_interval_est" },
                            { title: "4.5 假设检验的基本思想", interviewQuestion: "什么是p值？为什么p<0.05就拒绝原假设？", traceId: "trace_hypothesis_basic", openmaicId: "prob_ai_hypothesis_basic" },
                            { title: "4.6 单正态总体的假设检验", interviewQuestion: "第一类错误和第二类错误有什么区别和权衡？", traceId: "trace_hypothesis", openmaicId: "prob_ai_hypothesis" }
                        ]
                    }
                ]
            },
            discrete: {
                title: "离散数学",
                content: [
                    {
                        title: "1. 命题逻辑",
                        topicId: "discrete_propositional",
                        deepLearn: "discrete_propositional",
                        content: [
                            { title: "1.1 命题与联结词（否定、合取、析取、蕴含、等价）", interviewQuestion: "蕴含式p→q什么时候为假？只有p真q假时为假，其他都为真。", traceId: "trace_discrete_prop_connectives", openmaicId: "discrete_ai_prop_connectives" },
                            { title: "1.2 真值表与命题公式的等价", interviewQuestion: "如何判断两个命题公式是否等价？真值表相同即等价。", traceId: "trace_discrete_prop_equiv", openmaicId: "discrete_ai_prop_equiv" },
                            { title: "1.3 命题公式的范式（析取范式、合取范式、主范式）", interviewQuestion: "主析取范式和主合取范式分别对应真值表的什么特征？", traceId: "trace_discrete_prop_nf", openmaicId: "discrete_ai_prop_nf" },
                            { title: "1.4 命题逻辑的推理规则（假言推理、拒取式、三段论）", interviewQuestion: "假言推理（Modus Ponens）的形式是什么？从p→q和p推出q。", traceId: "trace_discrete_prop_inference", openmaicId: "discrete_ai_prop_inference" }
                        ]
                    },
                    {
                        title: "2. 谓词逻辑",
                        topicId: "discrete_predicate",
                        deepLearn: "discrete_predicate",
                        content: [
                            { title: "2.1 谓词、量词（全称量词、存在量词）", interviewQuestion: "∀x P(x)为假的条件是什么？存在一个x使P(x)为假。", traceId: "trace_discrete_pred_basics", openmaicId: "discrete_ai_pred_basics" },
                            { title: "2.2 谓词公式的解释与真假", interviewQuestion: "谓词公式的真值依赖于什么？个体域和谓词的解释。", traceId: "trace_discrete_pred_interpret", openmaicId: "discrete_ai_pred_interpret" },
                            { title: "2.3 谓词逻辑的等价与蕴含", interviewQuestion: "¬∀x P(x)等价于什么？等价于∃x ¬P(x)。", traceId: "trace_discrete_pred_equiv", openmaicId: "discrete_ai_pred_equiv" },
                            { title: "2.4 前束范式", interviewQuestion: "前束范式的基本形式是什么？所有量词在前，后面是不含量词的公式。", traceId: "trace_discrete_pred_pnf", openmaicId: "discrete_ai_pred_pnf" }
                        ]
                    },
                    {
                        title: "3. 集合与关系",
                        topicId: "discrete_relations",
                        deepLearn: "discrete_relations",
                        content: [
                            { title: "3.1 集合的基本概念与运算（并、交、差、补、幂集）", interviewQuestion: "幂集P(A)的元素个数是多少？2的|A|次方。", traceId: "trace_discrete_set_ops", openmaicId: "discrete_ai_set_ops" },
                            { title: "3.2 二元关系的表示与运算（关系的复合、逆关系）", interviewQuestion: "关系矩阵相乘和普通矩阵乘法的区别是什么？关系矩阵乘用逻辑与和或代替乘和加。", traceId: "trace_discrete_rel_ops", openmaicId: "discrete_ai_rel_ops" },
                            { title: "3.3 关系的性质（自反性、对称性、传递性）", interviewQuestion: "如何用关系矩阵判断传递性？用Warshall算法或直接验证二维逻辑条件。", traceId: "trace_discrete_rel_props", openmaicId: "discrete_ai_rel_props" },
                            { title: "3.4 等价关系与划分", interviewQuestion: "等价类的定义是什么？由等价关系导出的两两不相交的子集。", traceId: "trace_discrete_equiv_rel", openmaicId: "discrete_ai_equiv_rel" },
                            { title: "3.5 偏序关系与哈斯图", interviewQuestion: "什么是哈斯图？去除自环和传递边的偏序关系简化图。", traceId: "trace_discrete_poset", openmaicId: "discrete_ai_poset" },
                            { title: "3.6 函数的定义与分类（单射、满射、双射）", interviewQuestion: "单射但非满射在有限等势集合中可能吗？不可能。", traceId: "trace_discrete_functions", openmaicId: "discrete_ai_functions" }
                        ]
                    },
                    {
                        title: "4. 图论",
                        topicId: "discrete_graph",
                        deepLearn: "discrete_graph",
                        content: [
                            { title: "4.1 图的基本概念（顶点、边、度数、握手定理）", interviewQuestion: "握手定理的内容是什么？所有顶点的度数之和等于边数的2倍。", traceId: "trace_discrete_graph_basics", openmaicId: "discrete_ai_graph_basics" },
                            { title: "4.2 通路与回路（欧拉通路/回路、哈密顿通路/回路）", interviewQuestion: "欧拉回路存在的充要条件是什么？所有顶点的度数均为偶数。", traceId: "trace_discrete_graph_paths", openmaicId: "discrete_ai_graph_paths" },
                            { title: "4.3 图的连通性", interviewQuestion: "如何判断无向图是否连通？是否存在任意两点之间的通路。", traceId: "trace_discrete_graph_connect", openmaicId: "discrete_ai_graph_connect" },
                            { title: "4.4 树与生成树（最小生成树的Kruskal算法）", interviewQuestion: "一棵有n个顶点的树有多少条边？n-1条边。", traceId: "trace_discrete_graph_trees", openmaicId: "discrete_ai_graph_trees" },
                            { title: "4.5 二分图与匹配", interviewQuestion: "二分图的充要条件是什么？图中不存在奇数长度的回路。", traceId: "trace_discrete_graph_bipartite", openmaicId: "discrete_ai_graph_bipartite" }
                        ]
                    },
                    {
                        title: "5. 代数系统",
                        topicId: "discrete_algebra",
                        deepLearn: "discrete_algebra",
                        content: [
                            { title: "5.1 二元运算及其性质（封闭性、结合律、交换律）", interviewQuestion: "封闭性的含义是什么？集合中任意两元素运算结果仍在集合中。", traceId: "trace_discrete_alg_ops", openmaicId: "discrete_ai_alg_ops" },
                            { title: "5.2 半群与独异点", interviewQuestion: "独异点和半群的区别是什么？独异点有单位元，半群不一定有。", traceId: "trace_discrete_alg_semigroup", openmaicId: "discrete_ai_alg_semigroup" },
                            { title: "5.3 群的定义与性质（子群、循环群）", interviewQuestion: "循环群一定是可交换的吗？是的，a^m*a^n=a^{m+n}=a^n*a^m。", traceId: "trace_discrete_alg_group", openmaicId: "discrete_ai_alg_group" },
                            { title: "5.4 环与域的基本概念", interviewQuestion: "域与环的关键区别是什么？域中非零元都有乘法逆元。", traceId: "trace_discrete_alg_ring_field", openmaicId: "discrete_ai_alg_ring_field" },
                            { title: "5.5 格与布尔代数", interviewQuestion: "布尔代数中有几个基本元素？两个：0和1，对应开关的开与关。", traceId: "trace_discrete_alg_boolean", openmaicId: "discrete_ai_alg_boolean" }
                        ]
                    }
                ]
            },
            softeng: {
                    title: "软件工程",
                    content: [
                        {
                            title: "1. 软件工程概述",
                            topicId: "softeng_overview",
                            deepLearn: "softeng_overview",
                            content: [
                                { title: "1.1 软件危机与软件工程的诞生", traceId: "trace_softeng_ov_crisis", openmaicId: "softeng_ai_ov_crisis", interviewQuestion: "软件危机的主要表现有哪些？软件工程如何应对？" },
                                { title: "1.2 软件工程的基本原理", traceId: "trace_softeng_ov_principles", openmaicId: "softeng_ai_ov_principles", interviewQuestion: "软件工程的七条基本原理是什么？" },
                                { title: "1.3 软件生命周期模型", traceId: "trace_softeng_ov_lifecycle", openmaicId: "softeng_ai_ov_lifecycle", interviewQuestion: "瀑布模型和敏捷开发的核心区别是什么？" },
                                { title: "1.4 敏捷开发与Scrum", traceId: "trace_softeng_ov_agile", openmaicId: "softeng_ai_ov_agile", interviewQuestion: "Scrum中Sprint、Product Backlog、Daily Standup分别是什么？" }
                            ]
                        },
                        {
                            title: "2. 需求分析",
                            topicId: "softeng_requirements",
                            deepLearn: "softeng_requirements",
                            content: [
                                { title: "2.1 需求获取方法", traceId: "trace_softeng_req_elicitation", openmaicId: "softeng_ai_req_elicitation", interviewQuestion: "访谈、问卷、原型法各适用于什么场景？" },
                                { title: "2.2 数据流图（DFD）", traceId: "trace_softeng_req_dfd", openmaicId: "softeng_ai_req_dfd", interviewQuestion: "DFD的四种基本元素是什么？如何分层设计？" },
                                { title: "2.3 用例图与用例描述", traceId: "trace_softeng_req_usecase", openmaicId: "softeng_ai_req_usecase", interviewQuestion: "用例图中include和extend关系有什么区别？" },
                                { title: "2.4 需求规格说明书", traceId: "trace_softeng_req_srs", openmaicId: "softeng_ai_req_srs", interviewQuestion: "一份合格的SRS应该包含哪些核心内容？" }
                            ]
                        },
                        {
                            title: "3. 系统设计",
                            topicId: "softeng_design",
                            deepLearn: "softeng_design",
                            content: [
                                { title: "3.1 软件架构设计", traceId: "trace_softeng_ds_arch", openmaicId: "softeng_ai_ds_arch", interviewQuestion: "分层架构、MVC、微服务架构各有什么优缺点？" },
                                { title: "3.2 模块化设计", traceId: "trace_softeng_ds_modular", openmaicId: "softeng_ai_ds_modular", interviewQuestion: "高内聚低耦合的含义是什么？如何衡量耦合度？" },
                                { title: "3.3 设计模式", traceId: "trace_softeng_ds_patterns", openmaicId: "softeng_ai_ds_patterns", interviewQuestion: "单例、工厂、观察者、策略模式各适用于什么场景？" },
                                { title: "3.4 数据库设计", traceId: "trace_softeng_ds_database", openmaicId: "softeng_ai_ds_database", interviewQuestion: "ER图到关系模式的转换规则是什么？" }
                            ]
                        },
                        {
                            title: "4. 软件测试",
                            topicId: "softeng_testing",
                            deepLearn: "softeng_testing",
                            content: [
                                { title: "4.1 测试级别", traceId: "trace_softeng_test_levels", openmaicId: "softeng_ai_test_levels", interviewQuestion: "单元测试、集成测试、系统测试、验收测试各由谁负责？" },
                                { title: "4.2 白盒测试与黑盒测试", traceId: "trace_softeng_test_whiteblack", openmaicId: "softeng_ai_test_whiteblack", interviewQuestion: "白盒测试和黑盒测试各关注什么？分别有哪些覆盖指标？" },
                                { title: "4.3 测试用例设计", traceId: "trace_softeng_test_cases", openmaicId: "softeng_ai_test_cases", interviewQuestion: "等价类划分和边界值分析的核心原则是什么？" },
                                { title: "4.4 回归测试与自动化测试", traceId: "trace_softeng_test_auto", openmaicId: "softeng_ai_test_auto", interviewQuestion: "什么场景适合做自动化测试？CI/CD流水线中测试如何集成？" }
                            ]
                        },
                        {
                            title: "5. 项目管理",
                            topicId: "softeng_management",
                            deepLearn: "softeng_management",
                            content: [
                                { title: "5.1 项目估算", traceId: "trace_softeng_mgmt_estimation", openmaicId: "softeng_ai_mgmt_estimation", interviewQuestion: "COCOMO模型和功能点估算各适用于什么阶段？" },
                                { title: "5.2 甘特图与WBS", traceId: "trace_softeng_mgmt_gantt", openmaicId: "softeng_ai_mgmt_gantt", interviewQuestion: "WBS的分解原则是什么？甘特图如何体现关键路径？" },
                                { title: "5.3 风险管理", traceId: "trace_softeng_mgmt_risk", openmaicId: "softeng_ai_mgmt_risk", interviewQuestion: "风险管理的四个步骤（识别、分析、应对、监控）各做什么？" },
                                { title: "5.4 版本控制与Git工作流", traceId: "trace_softeng_mgmt_git", openmaicId: "softeng_ai_mgmt_git", interviewQuestion: "Git Flow和GitHub Flow的区别是什么？rebase和merge各有什么优缺点？" }
                            ]
                    }
                ]
            },
            phys1: {
                title: "大学物理（上）",
                content: [
                    {
                        title: "1. 质点运动学",
                        topicId: "phys_kinematics",
                        deepLearn: "phys_kinematics",
                        content: [
                            { title: "1.1 参考系与坐标系", interviewQuestion: "描述物体运动为什么必须选定参考系？不同参考系下同一运动的描述可能截然不同。", traceId: "trace_phys_ref_frame", openmaicId: "phys_ai_ref_frame" },
                            { title: "1.2 位置、位移、速度、加速度", interviewQuestion: "平均速度和瞬时速度的本质区别是什么？一个是时间段内的平均变化率，一个是某一时刻的极限变化率。", traceId: "trace_phys_kinematic_qty", openmaicId: "phys_ai_kinematic_qty" },
                            { title: "1.3 匀变速直线运动", interviewQuestion: "匀变速直线运动的三个基本公式是什么？v=v₀+at、x=v₀t+½at²、v²-v₀²=2ax。", traceId: "trace_phys_linear_motion", openmaicId: "phys_ai_linear_motion" },
                            { title: "1.4 抛体运动", interviewQuestion: "为什么平抛运动可以分解为水平匀速运动和竖直自由落体？因为水平方向不受力、竖直方向只受重力。", traceId: "trace_phys_projectile", openmaicId: "phys_ai_projectile" },
                            { title: "1.5 圆周运动（切向加速度与法向加速度）", interviewQuestion: "匀速圆周运动中物体速度大小不变，为什么还有加速度？方向时刻改变需要向心加速度（法向加速度）。", traceId: "trace_phys_circular", openmaicId: "phys_ai_circular" }
                        ]
                    },
                    {
                        title: "2. 牛顿运动定律",
                        topicId: "phys_newton",
                        deepLearn: "phys_newton",
                        content: [
                            { title: "2.1 牛顿第一定律（惯性定律）", interviewQuestion: "牛顿第一定律真正定义了'力'是什么？力是改变物体运动状态的原因，不是维持运动的原因。", traceId: "trace_phys_newton1", openmaicId: "phys_ai_newton1" },
                            { title: "2.2 牛顿第二定律（F=ma）", interviewQuestion: "F=ma中F是什么力？是作用在物体上的合外力。", traceId: "trace_phys_newton2", openmaicId: "phys_ai_newton2" },
                            { title: "2.3 牛顿第三定律（作用力与反作用力）", interviewQuestion: "作用力和反作用力为什么不能抵消？因为它们作用在不同物体上。", traceId: "trace_phys_newton3", openmaicId: "phys_ai_newton3" },
                            { title: "2.4 常见力（重力、弹力、摩擦力）", interviewQuestion: "静摩擦力的大小有什么特点？它是一个范围0≤f≤f_max，随外力的增大而增大。", traceId: "trace_phys_common_forces", openmaicId: "phys_ai_common_forces" },
                            { title: "2.5 牛顿定律的综合应用", interviewQuestion: "解决连接体问题的核心方法是什么？隔离法——分别对每个物体受力分析，列出牛顿第二定律方程联立求解。", traceId: "trace_phys_newton_apply", openmaicId: "phys_ai_newton_apply" }
                        ]
                    },
                    {
                        title: "3. 动量与能量守恒",
                        topicId: "phys_conservation",
                        deepLearn: "phys_conservation",
                        content: [
                            { title: "3.1 动量定理与动量守恒", interviewQuestion: "动量守恒的条件是什么？系统不受外力或所受合外力为零。", traceId: "trace_phys_momentum", openmaicId: "phys_ai_momentum" },
                            { title: "3.2 功与动能定理", interviewQuestion: "功是标量还是矢量？标量。力做正功→动能增加，力做负功→动能减少。", traceId: "trace_phys_work_energy", openmaicId: "phys_ai_work_energy" },
                            { title: "3.3 保守力与势能", interviewQuestion: "保守力有什么特性？做功与路径无关，只取决于始末位置，存在对应的势能函数。", traceId: "trace_phys_conservative", openmaicId: "phys_ai_conservative" },
                            { title: "3.4 机械能守恒定律", interviewQuestion: "机械能守恒的条件是什么？只有保守力做功（或非保守力做功为零）。", traceId: "trace_phys_mech_energy", openmaicId: "phys_ai_mech_energy" },
                            { title: "3.5 碰撞问题（完全弹性、完全非弹性）", interviewQuestion: "完全弹性碰撞与完全非弹性碰撞的根本区别？弹性碰撞动能守恒+动量守恒；完全非弹性碰撞碰后粘连，动能损失最大。", traceId: "trace_phys_collision", openmaicId: "phys_ai_collision" }
                        ]
                    },
                    {
                        title: "4. 刚体力学",
                        topicId: "phys_rigid",
                        deepLearn: "phys_rigid",
                        content: [
                            { title: "4.1 刚体的运动（平动与转动）", interviewQuestion: "刚体平动和转动的本质区别是什么？平动时刚体上各点位移相同；转动时各点绕同一轴做圆周运动。", traceId: "trace_phys_rigid_motion", openmaicId: "phys_ai_rigid_motion" },
                            { title: "4.2 转动惯量", interviewQuestion: "转动惯量对应平动中的哪个物理量？对应质量——反映转动的惯性大小。", traceId: "trace_phys_moment_inertia", openmaicId: "phys_ai_moment_inertia" },
                            { title: "4.3 力矩与转动定律", interviewQuestion: "转动定律M=Jβ与牛顿第二定律F=ma的对应关系？力矩M对应力F，转动惯量J对应质量m，角加速度β对应加速度a。", traceId: "trace_phys_torque_law", openmaicId: "phys_ai_torque_law" },
                            { title: "4.4 角动量守恒", interviewQuestion: "花样滑冰运动员收臂时为什么转速加快？角动量守恒——转动惯量减小，角速度必然增大。", traceId: "trace_phys_angular_momentum", openmaicId: "phys_ai_angular_momentum" },
                            { title: "4.5 刚体的平面运动", interviewQuestion: "刚体平面运动如何分解？可以看作质心的平动+绕质心的转动的叠加。", traceId: "trace_phys_plane_motion", openmaicId: "phys_ai_plane_motion" }
                        ]
                    },
                    {
                        title: "5. 振动与波动",
                        topicId: "phys_wave",
                        deepLearn: "phys_wave",
                        content: [
                            { title: "5.1 简谐振动（弹簧振子、单摆）", interviewQuestion: "简谐振动的回复力有什么特征？回复力F=-kx，大小与位移成正比、方向始终指向平衡位置。", traceId: "trace_phys_shm", openmaicId: "phys_ai_shm" },
                            { title: "5.2 阻尼振动与受迫振动", interviewQuestion: "共振发生的条件是什么？当驱动力频率等于系统的固有频率时，振幅达到最大。", traceId: "trace_phys_damped_forced", openmaicId: "phys_ai_damped_forced" },
                            { title: "5.3 机械波的产生与传播", interviewQuestion: "波的传播过程中传播的是什么？是振动状态和能量，介质中的质点并不随波迁移。", traceId: "trace_phys_wave_basics", openmaicId: "phys_ai_wave_basics" },
                            { title: "5.4 波的干涉与衍射", interviewQuestion: "两列波产生稳定干涉的条件是什么？频率相同、振动方向相同、相位差恒定。", traceId: "trace_phys_interference", openmaicId: "phys_ai_interference" },
                            { title: "5.5 驻波", interviewQuestion: "驻波与行波的根本区别？驻波的波形不向前传播，能量在原地振荡而不传递。", traceId: "trace_phys_standing_wave", openmaicId: "phys_ai_standing_wave" }
                        ]
                    },
                    {
                        title: "6. 热力学基础",
                        topicId: "phys_thermodynamics",
                        deepLearn: "phys_thermodynamics",
                        content: [
                            { title: "6.1 温度与热平衡", interviewQuestion: "热力学第零定律说明了什么？如果A与B热平衡、B与C热平衡→A与C也热平衡，建立了温度的传递性。", traceId: "trace_phys_temp_balance", openmaicId: "phys_ai_temp_balance" },
                            { title: "6.2 热力学第一定律", interviewQuestion: "热力学第一定律ΔU=Q+W中，Q和W的符号如何规定？系统吸热Q>0，外界对系统做功W>0，系统内能增加。", traceId: "trace_phys_first_law", openmaicId: "phys_ai_first_law" },
                            { title: "6.3 理想气体的内能", interviewQuestion: "理想气体的内能只取决于什么？只取决于温度（分子数固定时）。与体积和压强无关。", traceId: "trace_phys_ideal_gas", openmaicId: "phys_ai_ideal_gas" },
                            { title: "6.4 热力学第二定律与熵", interviewQuestion: "热力学第二定律的两种表述？开尔文表述——不可能从单一热源吸热全部变功；克劳修斯表述——热量不能自发从低温传到高温。", traceId: "trace_phys_second_law", openmaicId: "phys_ai_second_law" },
                            { title: "6.5 卡诺循环与热机效率", interviewQuestion: "卡诺热机的效率为何是所有热机中效率的上限？因为卡诺循环是可逆循环，两个等温过程+两个绝热过程——无不可逆损耗。", traceId: "trace_phys_carnot", openmaicId: "phys_ai_carnot" }
                        ]
                    }
                ]
            },
            phys2: {
                title: "大学物理（下）",
                content: [
                    {
                        title: "1. 静电场",
                        topicId: "phys2_electrostatic",
                        deepLearn: "phys2_electrostatic",
                        content: [
                            { title: "1.1 电荷与库仑定律", interviewQuestion: "库仑定律与万有引力定律在形式上有什么相似之处？都是平方反比律F∝1/r²，但库仑力可以是引力或斥力，而万有引力只有引力。", traceId: "trace_phys2_coulomb", openmaicId: "phys2_coulomb" },
                            { title: "1.2 电场与电场强度", interviewQuestion: "电场强度E=F/q₀中，为什么要用足够小的检验电荷q₀？因为q₀太大会改变原电荷的分布→测出的不再是原来的场。", traceId: "trace_phys2_electric_field", openmaicId: "phys2_electric_field" },
                            { title: "1.3 高斯定理", interviewQuestion: "为什么高斯面以外的电荷对电通量贡献为零？外电荷产生的电场线穿入和穿出高斯面的通量相互抵消。", traceId: "trace_phys2_gauss", openmaicId: "phys2_gauss" },
                            { title: "1.4 电势与电势能", interviewQuestion: "为什么电势叠加比电场叠加简单？电势是标量直接代数相加，电场是矢量需要考虑方向和分量。", traceId: "trace_phys2_potential", openmaicId: "phys2_potential" },
                            { title: "1.5 电容与电容器", interviewQuestion: "平行板电容器C=ε₀S/d，为什么插入电介质后电容增大了εᵣ倍？介质分子极化产生的束缚电荷削弱了极板间电场→同样电压下能储存更多电荷。", traceId: "trace_phys2_capacitor", openmaicId: "phys2_capacitor" }
                        ]
                    },
                    {
                        title: "2. 磁场",
                        topicId: "phys2_magnetic",
                        deepLearn: "phys2_magnetic",
                        content: [
                            { title: "2.1 磁感应强度与磁通量", interviewQuestion: "磁感线为什么永远是闭合曲线？∮B·dS=0→不存在磁单极子，N极和S极必须同时存在。", traceId: "trace_phys2_bfield", openmaicId: "phys2_bfield" },
                            { title: "2.2 毕奥-萨伐尔定律", interviewQuestion: "毕奥-萨伐尔定律中的叉积Idl×r₀说明了dB与Idl和r₀的什么空间关系？dB垂直于Idl和r₀构成的平面。", traceId: "trace_phys2_biot_savart", openmaicId: "phys2_biot_savart" },
                            { title: "2.3 安培环路定理", interviewQuestion: "安培环路定理∮B·dl=μ₀I与静电场的高斯定理∮E·dS=Q/ε₀有什么对称性？都是通过对称性简化场量的计算，分别与I和Q成正比。", traceId: "trace_phys2_ampere", openmaicId: "phys2_ampere" },
                            { title: "2.4 洛伦兹力", interviewQuestion: "洛伦兹力F=qv×B为什么只改变带电粒子的运动方向不改变速率？因为力始终垂直于速度v→W=F·dr=0→不做功。", traceId: "trace_phys2_lorentz", openmaicId: "phys2_lorentz" },
                            { title: "2.5 带电粒子在磁场中的运动", interviewQuestion: "为什么回旋加速器中粒子的回旋周期T=2πm/(qB)与速度无关？因为v增大→轨道半径R=mv/(qB)也同比例增大→T=2πR/v不变。", traceId: "trace_phys2_particle_motion", openmaicId: "phys2_particle_motion" }
                        ]
                    },
                    {
                        title: "3. 电磁感应",
                        topicId: "phys2_induction",
                        deepLearn: "phys2_induction",
                        content: [
                            { title: "3.1 法拉第电磁感应定律", interviewQuestion: "法拉第定律ε=-dΦₘ/dt中负号的物理意义是什么？楞次定律——感应电流的方向总是阻碍引起感应的磁通量变化。", traceId: "trace_phys2_faraday", openmaicId: "phys2_faraday" },
                            { title: "3.2 动生电动势与感生电动势", interviewQuestion: "动生电动势和感生电动势的微观机制有何本质不同？动生=洛伦兹力推动电子沿导体运动，感生=变化的磁场激发涡旋电场驱动电子。", traceId: "trace_phys2_motional", openmaicId: "phys2_motional" },
                            { title: "3.3 自感与互感", interviewQuestion: "变压器为什么能升降电压？原线圈交流电→铁芯交变磁通→互感在副线圈产生感应电动势→匝数比决定电压比。", traceId: "trace_phys2_self_mutual", openmaicId: "phys2_self_mutual" },
                            { title: "3.4 涡流与趋肤效应", interviewQuestion: "为什么变压器铁芯用硅钢片叠成而非整块铁？绝缘的硅钢片切断了涡流回路→减小涡流焦耳热损耗。", traceId: "trace_phys2_eddy", openmaicId: "phys2_eddy" }
                        ]
                    },
                    {
                        title: "4. 电磁场与电磁波",
                        topicId: "phys2_emwave",
                        deepLearn: "phys2_emwave",
                        content: [
                            { title: "4.1 麦克斯韦方程组", interviewQuestion: "麦克斯韦方程组中最关键的修正是什么？在安培环路定理中加入位移电流项ε₀dΦₑ/dt→变化的电场也能产生磁场。", traceId: "trace_phys2_maxwell", openmaicId: "phys2_maxwell" },
                            { title: "4.2 电磁波的产生与传播", interviewQuestion: "为什么电磁波可以在真空中传播而声波不行？电磁波是E↔B相互激发自持传播不需要介质，声波是机械振动需要介质传递。", traceId: "trace_phys2_em_wave_gen", openmaicId: "phys2_em_wave_gen" },
                            { title: "4.3 电磁波的能量与动量", interviewQuestion: "坡印廷矢量S=E×B/μ₀的方向代表什么？电磁能量传播的方向，即能量流动的能流密度矢量。", traceId: "trace_phys2_em_energy", openmaicId: "phys2_em_energy" },
                            { title: "4.4 电磁波谱", interviewQuestion: "电磁波谱按频率从低到高依次是什么？无线电→微波→红外→可见光→紫外→X射线→γ射线，c=λν固定。", traceId: "trace_phys2_em_spectrum", openmaicId: "phys2_em_spectrum" }
                        ]
                    },
                    {
                        title: "5. 波动光学",
                        topicId: "phys2_optics",
                        deepLearn: "phys2_optics",
                        content: [
                            { title: "5.1 光的干涉（杨氏双缝、薄膜干涉）", interviewQuestion: "杨氏双缝实验中用白光照射为什么中央是白色、两侧是彩色？k=0级所有波长重合→白色，k=±1级红光偏外紫光偏内→彩色分离。", traceId: "trace_phys2_interference", openmaicId: "phys2_interference" },
                            { title: "5.2 光的衍射（单缝衍射、光栅衍射）", interviewQuestion: "光栅方程dsinθ=kλ中d越小为什么分辨率越高？d越小→相邻k级之间角度间距越大→谱线展得越开。", traceId: "trace_phys2_diffraction", openmaicId: "phys2_diffraction" },
                            { title: "5.3 光的偏振（马吕斯定律、布儒斯特定律）", interviewQuestion: "两个偏振片正交放置（θ=90°）为什么完全消光？马吕斯定律I=I₀cos²90°=0→光强为零。", traceId: "trace_phys2_polarization", openmaicId: "phys2_polarization" },
                            { title: "5.4 几何光学基础（反射、折射、透镜成像）", interviewQuestion: "光纤通信利用了什么光学原理？全反射——光从光密介质射向光疏介质且入射角>临界角时全部反射回原介质。", traceId: "trace_phys2_geo_optics", openmaicId: "phys2_geo_optics" }
                        ]
                    }
                ]
            },
            oop: {
                title: "面向对象程序设计",
                content: [
                    {
                        title: "1. 面向对象概述",
                        topicId: "oop_overview",
                        deepLearn: "oop_overview",
                        content: [
                            { title: "1.1 面向过程与面向对象的区别", interviewQuestion: "面向过程POP和面向对象OOP的本质区别是什么？POP以函数为中心关注'怎么做'，OOP以对象为中心关注'谁来做'——大项目OOP更好维护。", traceId: "trace_oop_proc_vs_oop", openmaicId: "oop_ai_proc_vs_oop" },
                            { title: "1.2 类与对象的概念", interviewQuestion: "类和对象的关系用生活中的例子说明？类=手机设计图(模板)，对象=用设计图造出的具体手机(实例)——一个类可以new出无数对象。", traceId: "trace_oop_class_object", openmaicId: "oop_ai_class_object" },
                            { title: "1.3 封装与信息隐藏", interviewQuestion: "为什么封装很重要？封装将内部实现隐藏起来，只暴露公开接口——保护数据+降低耦合+提高可维护性。", traceId: "trace_oop_encapsulation", openmaicId: "oop_ai_encapsulation" },
                            { title: "1.4 消息传递与方法调用", interviewQuestion: "OOP中消息传递的本质是什么？对象之间调用彼此的方法——object.method(args)——不直接操作数据而是通过消息请求服务。", traceId: "trace_oop_message_passing", openmaicId: "oop_ai_message_passing" }
                        ]
                    },
                    {
                        title: "2. 类与对象深入",
                        topicId: "oop_class",
                        deepLearn: "oop_class",
                        content: [
                            { title: "2.1 类的定义与成员变量/方法", interviewQuestion: "一个完整的类由哪些部分组成？成员变量(属性/状态)+成员方法(行为)+构造方法(初始化)——类=数据+行为的封装体。", traceId: "trace_oop_class_members", openmaicId: "oop_ai_class_members" },
                            { title: "2.2 构造方法与重载", interviewQuestion: "构造方法可以被重写(Override)吗？不能！构造方法名必须与类名相同，子类名不同于父类名——但可以重载(Overload)。", traceId: "trace_oop_constructor", openmaicId: "oop_ai_constructor" },
                            { title: "2.3 this关键字", interviewQuestion: "this和super有什么区别？this指向当前对象，super指向父类引用——this()和super()都必须在构造方法第一行，互斥。", traceId: "trace_oop_this_keyword", openmaicId: "oop_ai_this_keyword" },
                            { title: "2.4 static关键字（类变量/类方法）", interviewQuestion: "静态方法为什么不能访问实例变量？静态方法在类加载时就存在，实例变量需要new之后才存在——编译报错。", traceId: "trace_oop_static", openmaicId: "oop_ai_static" },
                            { title: "2.5 内部类与匿名类", interviewQuestion: "匿名内部类在实际开发中哪些场景用到？GUI事件监听、Comparator排序、Runnable线程——Java8后用Lambda简化。", traceId: "trace_oop_inner_class", openmaicId: "oop_ai_inner_class" }
                        ]
                    },
                    {
                        title: "3. 继承与多态",
                        topicId: "oop_inheritance",
                        deepLearn: "oop_inheritance",
                        content: [
                            { title: "3.1 继承的实现（extends）", interviewQuestion: "Java为什么不支持多继承？C++多继承导致钻石问题——D继承B和C，B和C都继承A→D中有两份A的成员。Java用接口替代。", traceId: "trace_oop_inheritance_extends", openmaicId: "oop_ai_inheritance_extends" },
                            { title: "3.2 方法重写（Override）与super关键字", interviewQuestion: "重写(Override)和重载(Overload)的区别？重写=子类重新定义父类方法·同名同参·运行时多态；重载=同类中方法名同参数不同·编译时多态。", traceId: "trace_oop_override_super", openmaicId: "oop_ai_override_super" },
                            { title: "3.3 多态的概念与向上/向下转型", interviewQuestion: "多态实现的三个必要条件是什么？继承、方法重写、父类引用指向子类对象——Animal a = new Dog()——a.eat()调用Dog的eat()。", traceId: "trace_oop_polymorphism", openmaicId: "oop_ai_polymorphism" },
                            { title: "3.4 抽象类与接口", interviewQuestion: "抽象类可以实例化吗？不可以！抽象类有抽象方法未实现——必须子类继承并实现所有抽象方法后才能new子类。", traceId: "trace_oop_abstract_interface", openmaicId: "oop_ai_abstract_interface" },
                            { title: "3.5 接口与抽象类的区别", interviewQuestion: "什么时候用抽象类？什么时候用接口？抽象类=is-a关系+共享代码；接口=can-do关系+定义行为规范——实际项目中常组合使用。", traceId: "trace_oop_interface_vs_abstract", openmaicId: "oop_ai_interface_vs_abstract" }
                        ]
                    },
                    {
                        title: "4. 异常处理",
                        topicId: "oop_exception",
                        deepLearn: "oop_exception",
                        content: [
                            { title: "4.1 try-catch-finally结构", interviewQuestion: "finally块一定会执行吗？正常情况下必执行——但System.exit(0)或JVM崩溃时不执行。finally不要写return！", traceId: "trace_oop_try_catch", openmaicId: "oop_ai_try_catch" },
                            { title: "4.2 throws与throw关键字", interviewQuestion: "Checked Exception和Unchecked Exception的区别？Checked必须显式try-catch或throws——代表可预期的异常(IOException)；Unchecked(RuntimeException)可不强制处理——代表程序bug。", traceId: "trace_oop_throws_throw", openmaicId: "oop_ai_throws_throw" },
                            { title: "4.3 自定义异常类", interviewQuestion: "自定义异常一般继承哪个类？继承Exception(Checked)或RuntimeException(Unchecked)——添加业务状态码和错误信息——见名知义。", traceId: "trace_oop_custom_exception", openmaicId: "oop_ai_custom_exception" },
                            { title: "4.4 异常链与异常传播", interviewQuestion: "异常链是什么？底层异常→捕获→包装→new HighException(msg, cause)→getCause()追根→保留原始异常便于排查——不丢根因。", traceId: "trace_oop_exception_chain", openmaicId: "oop_ai_exception_chain" }
                        ]
                    },
                    {
                        title: "5. 常用类与集合框架",
                        topicId: "oop_collections",
                        deepLearn: "oop_collections",
                        content: [
                            { title: "5.1 String与StringBuffer/StringBuilder", interviewQuestion: "循环拼接字符串哪种方式性能最好？StringBuilder.append()——String不可变每次+创建新对象，Builder可变直接追加。", traceId: "trace_oop_string", openmaicId: "oop_ai_string" },
                            { title: "5.2 包装类（Integer、Double等）", interviewQuestion: "Integer a=100; Integer b=100; a==b是true还是false？true！Integer缓存-128~127——100在缓存内返回同一对象。200超出缓存→false！", traceId: "trace_oop_wrapper", openmaicId: "oop_ai_wrapper" },
                            { title: "5.3 List接口（ArrayList、LinkedList）", interviewQuestion: "ArrayList和LinkedList的区别？ArrayList底层数组O(1)查找；LinkedList底层链表O(1)头尾增删——默认选ArrayList。", traceId: "trace_oop_list", openmaicId: "oop_ai_list" },
                            { title: "5.4 Set接口（HashSet、TreeSet）", interviewQuestion: "HashSet如何保证元素不重复？底层HashMap——先hashCode()定位→再equals()判断——重写equals必须重写hashCode！", traceId: "trace_oop_set", openmaicId: "oop_ai_set" },
                            { title: "5.5 Map接口（HashMap、TreeMap）", interviewQuestion: "HashMap的底层工作原理？数组+链表+红黑树(JDK8)——put时hash→取模→桶→equals判断→链表长≥8树化→O(log n)。", traceId: "trace_oop_map", openmaicId: "oop_ai_map" },
                            { title: "5.6 泛型基础", interviewQuestion: "泛型的类型擦除是什么？编译后泛型消失——List<String>和List<Integer>编译成同样的字节码——为兼容Java5之前的代码。", traceId: "trace_oop_generics", openmaicId: "oop_ai_generics" }
                        ]
                    }
                ]
            },
            ai: {
            title: "人工智能导论",
            content: [
                {
                    title: "1. 人工智能概述",
                    topicId: "ai_overview",
                    deepLearn: "ai_overview",
                    content: [
                        { title: "1.1 人工智能的定义与分类（弱AI/强AI/超AI）", interviewQuestion: "弱AI和强AI有什么区别？弱AI专注单一任务(AlphaGo/ChatGPT)；强AI通用智能——还未实现！", traceId: "trace_ai_def_class", openmaicId: "ai_ai_def_class" },
                        { title: "1.2 AI的发展历史（达特茅斯会议、AI寒冬、深度学习爆发）", interviewQuestion: "AI经历了哪两次寒冬？第一次1974机器翻译失败→第二次1987专家系统局限→2012深度学习爆发。", traceId: "trace_ai_history", openmaicId: "ai_ai_history" },
                        { title: "1.3 AI的主要应用领域（CV/NLP/自动驾驶/游戏）", interviewQuestion: "AI四大主战场？CV(图像识别)、NLP(文本处理)、自动驾驶(感知+规划)、游戏(强化学习)。", traceId: "trace_ai_applications", openmaicId: "ai_ai_applications" },
                        { title: "1.4 AI伦理与安全", interviewQuestion: "AI伦理四大核心问题？算法偏见、隐私、可解释性、AI安全——技术向善是工程师的底线。", traceId: "trace_ai_ethics", openmaicId: "ai_ai_ethics" }
                    ]
                },
                {
                    title: "2. 搜索与推理",
                    topicId: "ai_search",
                    deepLearn: "ai_search",
                    content: [
                        { title: "2.1 盲目搜索（BFS、DFS）", interviewQuestion: "BFS和DFS的核心区别？BFS队列逐层找到最短路径·空间大；DFS栈深潜·空间小·可能无限深。", traceId: "trace_ai_blind_search", openmaicId: "ai_ai_blind_search" },
                        { title: "2.2 启发式搜索（A*算法、启发函数设计）", interviewQuestion: "A*公式f(n)=？f(n)=g(n)+h(n)→g=实际代价·h=估计→h=0退化为Dijkstra→h高估丢最优解！", traceId: "trace_ai_astar", openmaicId: "ai_ai_astar" },
                        { title: "2.3 博弈树搜索（Minimax、α-β剪枝）", interviewQuestion: "α-β剪枝能提升多少效率？理想情况O(b^(d/2))→深度翻倍→深蓝搜索12层的秘诀！", traceId: "trace_ai_game_tree", openmaicId: "ai_ai_game_tree" },
                        { title: "2.4 知识表示与推理（谓词逻辑、产生式系统）", interviewQuestion: "产生式系统的推理方向？前向链(数据驱动)→已知→新结论；后向链(目标驱动)→目标→回溯前提。", traceId: "trace_ai_knowledge_repr", openmaicId: "ai_ai_knowledge_repr" }
                    ]
                },
                {
                    title: "3. 机器学习基础",
                    topicId: "ai_ml",
                    deepLearn: "ai_ml",
                    content: [
                        { title: "3.1 监督学习概述（回归与分类）", interviewQuestion: "回归和分类有什么区别？回归预测连续值(房价)；分类预测离散标签(垃圾/非垃圾)——核心是损失函数不同。", traceId: "trace_ai_supervised", openmaicId: "ai_ai_supervised" },
                        { title: "3.2 线性回归与逻辑回归", interviewQuestion: "逻辑回归叫回归为啥分类？因为sigmoid把wx+b压成概率→输出(0,1)→阈值0.5决定类别→本质=线性分类器。", traceId: "trace_ai_linear_reg", openmaicId: "ai_ai_linear_reg" },
                        { title: "3.3 决策树与随机森林", interviewQuestion: "随机森林为什么比单棵决策树好？Bagging→Bootstrap采样→多树投票→降低方差→更稳健！", traceId: "trace_ai_decision_tree", openmaicId: "ai_ai_decision_tree" },
                        { title: "3.4 K近邻算法（KNN）", interviewQuestion: "KNN中K值怎么选？K小过拟合决策边界锯齿·K大欠拟合→交叉验证搜索[1,sqrt(n)]→奇数值避免平票。", traceId: "trace_ai_knn", openmaicId: "ai_ai_knn" },
                        { title: "3.5 模型评估（交叉验证、混淆矩阵、ROC曲线）", interviewQuestion: "准确率为什么不靠谱？样本99%为正→全部猜正准确率99%但查全率为0！→AUC+PR+F1组合评估。", traceId: "trace_ai_model_eval", openmaicId: "ai_ai_model_eval" }
                    ]
                },
                {
                    title: "4. 无监督学习",
                    topicId: "ai_unsupervised",
                    deepLearn: "ai_unsupervised",
                    content: [
                        { title: "4.1 K-Means聚类", interviewQuestion: "K-Means的K值怎么选？肘部法则(SSE拐点)+轮廓系数+业务需求→K-Means++初始化+多次运行。", traceId: "trace_ai_kmeans", openmaicId: "ai_ai_kmeans" },
                        { title: "4.2 层次聚类", interviewQuestion: "层次聚类的优势？无需预设K→树状图Dendrogram可视化→任意高度切割→基因/文档分类。", traceId: "trace_ai_hierarchical", openmaicId: "ai_ai_hierarchical" },
                        { title: "4.3 PCA主成分分析", interviewQuestion: "PCA和t-SNE的区别？PCA线性可逆保留全局→特征提取；t-SNE非线性只可视化不能特征工程。", traceId: "trace_ai_pca", openmaicId: "ai_ai_pca" },
                        { title: "4.4 关联规则挖掘（Apriori算法）", interviewQuestion: "提升度>1说明什么？P(B|A)/P(B)>1→A促进B购买→正相关推荐！啤酒尿布=经典案。", traceId: "trace_ai_apriori", openmaicId: "ai_ai_apriori" }
                    ]
                },
                {
                    title: "5. 神经网络与深度学习入门",
                    topicId: "ai_neural",
                    deepLearn: "ai_neural",
                    content: [
                        { title: "5.1 感知机模型", interviewQuestion: "感知机能解决XOR吗？不能！单层感知机=线性分类器→XOR线性不可分→Minsky批判导致AI寒冬。", traceId: "trace_ai_perceptron", openmaicId: "ai_ai_perceptron" },
                        { title: "5.2 激活函数（Sigmoid、ReLU、Tanh）", interviewQuestion: "ReLU比Sigmoid好在哪？①缓解梯度消失②计算快③稀疏激活→但Dying ReLU永久死亡→LeakyReLU修复。", traceId: "trace_ai_activation", openmaicId: "ai_ai_activation" },
                        { title: "5.3 反向传播算法", interviewQuestion: "BP的核心思想？链式法则→输出误差逐层反向传播→计算每个权重的梯度→更新权重→网络自学！", traceId: "trace_ai_backprop", openmaicId: "ai_ai_backprop" },
                        { title: "5.4 CNN卷积神经网络概念", interviewQuestion: "CNN两大设计精髓？局部连接(参数大幅减少)+权值共享(位置无关检测特征)→图像识别之王。", traceId: "trace_ai_cnn", openmaicId: "ai_ai_cnn" },
                        { title: "5.5 RNN/LSTM概念", interviewQuestion: "LSTM如何解决RNN长期依赖？三个门→遗忘门(丢弃)+输入门(新知识)+输出门(当前输出)→细胞状态长时记忆。", traceId: "trace_ai_rnn", openmaicId: "ai_ai_rnn" }
                    ]
                }
            ]
        },
            embedded: {
            title: "嵌入式系统开发与应用",
            content: [
                {
                    title: "1. 嵌入式系统概述",
                    topicId: "embedded_overview",
                    deepLearn: "embedded_overview",
                    content: [
                        { title: "1.1 嵌入式系统的定义与特点", interviewQuestion: "嵌入式系统和通用PC的核心区别？专用性+资源受限+实时响应+高可靠性——为特定任务而生的专用计算机。", traceId: "trace_embedded_def", openmaicId: "embedded_ai_def" },
                        { title: "1.2 嵌入式系统的组成（处理器、存储器、外设）", interviewQuestion: "嵌入式四层架构？硬件→驱动→操作系统(RTOS/Linux)→应用——软硬件全栈协同设计。", traceId: "trace_embedded_composition", openmaicId: "embedded_ai_composition" },
                        { title: "1.3 嵌入式处理器分类（单片机、ARM、DSP、FPGA）", interviewQuestion: "MCU和MPU怎么选？MCU(Cortex-M)单芯片·低成本·控制；MPU(Cortex-A)跑Linux·高性能·复杂交互。", traceId: "trace_embedded_processor", openmaicId: "embedded_ai_processor" },
                        { title: "1.4 嵌入式系统的应用领域（物联网、汽车电子、医疗设备、智能家居）", interviewQuestion: "嵌入式四大主战场？IoT(海量)+汽车电子(高速增长)+消费电子(极致成本)+工业控制(高可靠性)。", traceId: "trace_embedded_domains", openmaicId: "embedded_ai_domains" }
                    ]
                },
                {
                    title: "2. 单片机基础",
                    topicId: "embedded_mcu",
                    deepLearn: "embedded_mcu",
                    content: [
                        { title: "2.1 51单片机架构（寄存器、I/O口）", interviewQuestion: "51单片机12MHz晶振机器周期为什么是1μs？12分频→12×(1/12MHz)=1μs——单周期指令1μs·STM32无分频=5.5ns。", traceId: "trace_embedded_51arch", openmaicId: "embedded_ai_51arch" },
                        { title: "2.2 STM32/Cortex-M架构", interviewQuestion: "STM32F1和F4的核心区别？F1=Cortex-M3·72MHz·基本外设；F4=Cortex-M4·DSP+FPU·168MHz·浮点运算。", traceId: "trace_embedded_stm32", openmaicId: "embedded_ai_stm32" },
                        { title: "2.3 GPIO与中断系统", interviewQuestion: "GPIO推挽和开漏的区别？推挽=高低都能驱动；开漏=只能拉低·需上拉→I2C线与此实现多设备共享。", traceId: "trace_embedded_gpio", openmaicId: "embedded_ai_gpio" }
                    ]
                },
                {
                    title: "3. 嵌入式接口技术",
                    topicId: "embedded_interface",
                    deepLearn: "embedded_interface",
                    content: [
                        { title: "3.1 UART/RS232/RS485串行通信", interviewQuestion: "RS485为什么比RS232远10倍？差分信号(A-B)→共模噪声抵消→1200m——485是工业现场总线标配。", traceId: "trace_embedded_uart", openmaicId: "embedded_ai_uart" },
                        { title: "3.2 I2C总线协议", interviewQuestion: "I2C为什么需要上拉电阻？开漏输出只能拉低→上拉电阻提供高电平→4.7kΩ(100kHz)/2.2kΩ(400kHz)。", traceId: "trace_embedded_i2c", openmaicId: "embedded_ai_i2c" },
                        { title: "3.3 SPI总线协议", interviewQuestion: "SPI的CPOL和CPHA控制什么？CPOL=空闲时钟电平·CPHA=采样边沿→模式0(CPOL=0,CPHA=0)最常用。", traceId: "trace_embedded_spi", openmaicId: "embedded_ai_spi" },
                        { title: "3.4 ADC/DAC模数数模转换", interviewQuestion: "ADC需要满足什么条件才不会失真？奈奎斯特定理→fs>2fmax——STM32内置12位ADC·Vref=3.3V时每级0.8mV。", traceId: "trace_embedded_adc", openmaicId: "embedded_ai_adc" }
                    ]
                },
                {
                    title: "4. 实时操作系统",
                    topicId: "embedded_rtos",
                    deepLearn: "embedded_rtos",
                    content: [
                        { title: "4.1 RTOS概述（任务、调度、同步）", interviewQuestion: "裸机和RTOS的本质区别？裸机=超级循环CPU空等；RTOS=多任务独立·抢占式调度·阻塞让出CPU→效率质变。", traceId: "trace_embedded_rtos", openmaicId: "embedded_ai_rtos" },
                        { title: "4.2 FreeRTOS任务管理", interviewQuestion: "FreeRTOS优先级反转怎么解决？互斥量优先级继承→低优先级临时提升到高优先级→尽快释放→防反转。", traceId: "trace_embedded_freertos", openmaicId: "embedded_ai_freertos" }
                    ]
                },
                {
                    title: "5. 嵌入式应用开发",
                    topicId: "embedded_app",
                    deepLearn: "embedded_app",
                    content: [
                        { title: "5.1 传感器数据采集（温度、湿度、光照）", interviewQuestion: "MPU6050姿态角怎么算？加速度计+陀螺仪→互补滤波→angle=0.98×(angle+g×dt)+0.02×acc_angle。", traceId: "trace_embedded_sensor", openmaicId: "embedded_ai_sensor" },
                        { title: "5.2 电机控制（步进电机、舵机）", interviewQuestion: "步进电机细分驱动的好处？1/16细分=3200步/圈→消除低频振动→超平滑运行→3D打印机必须。", traceId: "trace_embedded_motor", openmaicId: "embedded_ai_motor" },
                        { title: "5.3 无线通信（蓝牙、WiFi、LoRa）", interviewQuestion: "BLE/WiFi/LoRa怎么选？短距低功耗=BEL·联网大数据=WiFi·远距离小数据=LoRa——根据场景组合使用。", traceId: "trace_embedded_wireless", openmaicId: "embedded_ai_wireless" },
                        { title: "5.4 物联网终端设计（数据上传云端、OTA升级）", interviewQuestion: "OTA升级怎么防变砖？双区设计→新固件下载到备份区→CRC验证→Bootloader安全拷贝→失败回退旧固件。", traceId: "trace_embedded_iot", openmaicId: "embedded_ai_iot" }
                    ]
                }
            ]
        },
            netsec: {
            title: "网络安全技术",
            content: [
                {
                    title: "1. 网络安全基础",
                    topicId: "netsec_overview",
                    deepLearn: "netsec_overview",
                    content: [
                        { title: "1.1 网络安全的基本概念（机密性、完整性、可用性）", interviewQuestion: "CIA三要素是什么？机密性(加密+访问控制)+完整性(哈希+签名)+可用性(冗余+容灾)——网络安全的基石铁三角。", traceId: "trace_netsec_cia", openmaicId: "netsec_cia" },
                        { title: "1.2 常见的网络攻击类型（DDoS、中间人、SQL注入、XSS、CSRF）", interviewQuestion: "DDoS和DoS的本质区别？DoS单兵作战·DDoS分布式僵尸网络→流量洪峰→CDN+流量清洗防御。", traceId: "trace_netsec_attacktypes", openmaicId: "netsec_attacktypes" },
                        { title: "1.3 网络安全的防御体系（纵深防御、零信任架构）", interviewQuestion: "零信任和传统边界安全的区别？传统=城墙护城河·零信任=永不信任·始终验证→每个请求都要认证授权。", traceId: "trace_netsec_defense", openmaicId: "netsec_defense" },
                        { title: "1.4 网络安全法律法规", interviewQuestion: "等保2.0的核心变化？从信息系统→网络空间安全·五个等级·一个中心三重防护→合规是安全底线。", traceId: "trace_netsec_law", openmaicId: "netsec_law" }
                    ]
                },
                {
                    title: "2. 密码学基础",
                    topicId: "netsec_crypto",
                    deepLearn: "netsec_crypto",
                    content: [
                        { title: "2.1 对称加密（DES、AES）", interviewQuestion: "AES-256为什么比DES安全？密钥256位→暴力破解2^256次≈宇宙年龄·比DES的56位多出天量→量子前时代的安全基石。", traceId: "trace_netsec_symmetric", openmaicId: "netsec_symmetric" },
                        { title: "2.2 非对称加密（RSA、ECC椭圆曲线加密）", interviewQuestion: "ECC比RSA强在哪？256位ECC≈3072位RSA安全性→密钥短·计算快·省带宽→移动端IoT首选。", traceId: "trace_netsec_asymmetric", openmaicId: "netsec_asymmetric" },
                        { title: "2.3 哈希函数（MD5、SHA-256、HMAC）", interviewQuestion: "SHA-256和MD5的核心区别？SHA-256=256位输出·抗碰撞·安全；MD5=128位·已被攻破·仅用于校验非安全场景。", traceId: "trace_netsec_hash", openmaicId: "netsec_hash" },
                        { title: "2.4 数字签名与证书", interviewQuestion: "数字签名怎么做到不可否认？私钥签名+公钥验签→只有持有私钥者能生成→法律效力等同于手写签名。", traceId: "trace_netsec_signature", openmaicId: "netsec_signature" },
                        { title: "2.5 密钥管理与分发", interviewQuestion: "Diffie-Hellman密钥交换的数学基础？离散对数难题→g^a mod p容易·反推a极难→双方各自秘密计算共享密钥。", traceId: "trace_netsec_keymgmt", openmaicId: "netsec_keymgmt" }
                    ]
                },
                {
                    title: "3. 认证与访问控制",
                    topicId: "netsec_auth",
                    deepLearn: "netsec_auth",
                    content: [
                        { title: "3.1 身份认证技术（口令、令牌、生物特征、多因素认证）", interviewQuestion: "MFA的三种因子是什么？所知(密码)+所有(令牌/手机)+所是(指纹/人脸)→环环相扣→任一泄露仍安全。", traceId: "trace_netsec_identity", openmaicId: "netsec_identity" },
                        { title: "3.2 Kerberos协议", interviewQuestion: "Kerberos为什么叫三头犬？三方交互→客户端+TGS票据服务器+服务端→用票据代替密码·单点故障需高可用。", traceId: "trace_netsec_kerberos", openmaicId: "netsec_kerberos" },
                        { title: "3.3 OAuth 2.0与OpenID Connect", interviewQuestion: "OAuth 2.0四种授权模式怎么选？授权码(Web后端)+隐式(SPA已废弃)+密码(自家App)+客户端凭证(服务间)→首选授权码+PKCE。", traceId: "trace_netsec_oauth", openmaicId: "netsec_oauth" },
                        { title: "3.4 单点登录（SSO）", interviewQuestion: "SSO的核心原理？一次登录→生成令牌(Token/Ticket)→所有子系统信任同一认证中心→登录一次·处处通行。", traceId: "trace_netsec_sso", openmaicId: "netsec_sso" },
                        { title: "3.5 访问控制模型（DAC、MAC、RBAC）", interviewQuestion: "RBAC为什么是企业首选？角色-权限解耦→用户→角色→权限→批量管理·审计清晰→入职加角色·离职删角色。", traceId: "trace_netsec_accessctrl", openmaicId: "netsec_accessctrl" }
                    ]
                },
                {
                    title: "4. 网络攻防技术",
                    topicId: "netsec_attack",
                    deepLearn: "netsec_attack",
                    content: [
                        { title: "4.1 信息收集（端口扫描、指纹识别、社工）", interviewQuestion: "Nmap三种握手扫描的区别？SYN半开(快·不记录日志)+TCP全连接(准·被记录)+UDP(慢·ICMP判断)→攻击者首选SYN。", traceId: "trace_netsec_recon", openmaicId: "netsec_recon" },
                        { title: "4.2 漏洞利用（缓冲区溢出、SQL注入、文件上传）", interviewQuestion: "缓冲区溢出的根本原因？栈上局部数组无边界检查→输入超长覆盖返回地址→EIP劫持→DEP+ASLR+StackCanary三重防御。", traceId: "trace_netsec_exploit", openmaicId: "netsec_exploit" },
                        { title: "4.3 防火墙技术（包过滤、状态检测、应用网关）", interviewQuestion: "状态检测防火墙比包过滤强在哪？不仅看单包·还维护连接状态表→更智能→允许回包·阻断异常→性能与安全平衡。", traceId: "trace_netsec_firewall", openmaicId: "netsec_firewall" },
                        { title: "4.4 入侵检测系统（IDS/IPS）", interviewQuestion: "IDS和IPS的核心区别？IDS=旁路监听·只告警不阻断; IPS=串联在线·实时阻断→IDS是摄像头·IPS是门禁。", traceId: "trace_netsec_ids", openmaicId: "netsec_ids" },
                        { title: "4.5 蜜罐与威胁情报", interviewQuestion: "蜜罐的价值在哪？诱敌深入→攻击者暴露工具和手法→收集0day情报→高交互蜜罐=黑客行为显微镜。", traceId: "trace_netsec_honeypot", openmaicId: "netsec_honeypot" }
                    ]
                },
                {
                    title: "5. 安全协议与无线安全",
                    topicId: "netsec_protocol",
                    deepLearn: "netsec_protocol",
                    content: [
                        { title: "5.1 IPsec与VPN", interviewQuestion: "IPsec的AH和ESP有什么区别？AH=只认证不加密·ESP=认证+加密→实际部署几乎都用ESP隧道模式。", traceId: "trace_netsec_ipsec", openmaicId: "netsec_ipsec" },
                        { title: "5.2 TLS/SSL协议（握手过程、证书链）", interviewQuestion: "TLS 1.3为什么比1.2快？握手从2-RTT减到1-RTT→去掉不安全算法→强制前向安全→更快更安全。", traceId: "trace_netsec_tls", openmaicId: "netsec_tls" },
                        { title: "5.3 无线网络安全（WPA2/WPA3）", interviewQuestion: "WPA3比WPA2的三大改进？SAE防离线字典攻击+前向安全+192位企业级加密→WiFi安全的质变升级。", traceId: "trace_netsec_wireless", openmaicId: "netsec_wireless" },
                        { title: "5.4 电子邮件安全（PGP、S/MIME）", interviewQuestion: "PGP的信任模型是什么？Web of Trust→朋友互相签名背书→去中心化信任网→不依赖单一CA中心。", traceId: "trace_netsec_email", openmaicId: "netsec_email" },
                        { title: "5.5 区块链安全", interviewQuestion: "区块链的不可篡改靠什么保障？哈希链式结构+PoW共识+分布式节点→修改一个区块需重算所有后继→经济上不可行。", traceId: "trace_netsec_blockchain", openmaicId: "netsec_blockchain" }
                    ]
                }
            ]
        },
            webmgt: {
                title: "网站设计与管理",
                content: [
                    {
                        title: "1. 网站建设基础",
                        topicId: "webmgt_basics",
                        deepLearn: "webmgt_basics",
                        content: [
                            { title: "1.1 网站的类型（企业站、电商站、博客、门户）", traceId: "trace_webmgt_site_types", openmaicId: "webmgt_site_types" },
                            { title: "1.2 网站建设流程（策划→设计→开发→测试→上线→运维）", traceId: "trace_webmgt_build_process", openmaicId: "webmgt_build_process" },
                            { title: "1.3 前端与后端的分工", traceId: "trace_webmgt_frontend_backend", openmaicId: "webmgt_frontend_backend" },
                            { title: "1.4 常见的建站技术栈（LAMP、MEAN、JAMstack）", traceId: "trace_webmgt_tech_stacks", openmaicId: "webmgt_tech_stacks" }
                        ]
                    },
                    {
                        title: "2. CMS内容管理系统",
                        topicId: "webmgt_cms",
                        deepLearn: "webmgt_cms",
                        content: [
                            { title: "2.1 CMS的基本概念与工作原理", traceId: "trace_webmgt_cms_concept", openmaicId: "webmgt_cms_concept" },
                            { title: "2.2 WordPress安装与配置", traceId: "trace_webmgt_wordpress", openmaicId: "webmgt_wordpress" },
                            { title: "2.3 主题选择与自定义", traceId: "trace_webmgt_theme", openmaicId: "webmgt_theme" },
                            { title: "2.4 插件管理（SEO插件、安全插件、缓存插件）", traceId: "trace_webmgt_plugins", openmaicId: "webmgt_plugins" },
                            { title: "2.5 内容发布与管理（文章、页面、分类、标签）", traceId: "trace_webmgt_content_mgmt", openmaicId: "webmgt_content_mgmt" }
                        ]
                    },
                    {
                        title: "3. 域名与主机管理",
                        topicId: "webmgt_hosting",
                        deepLearn: "webmgt_hosting",
                        content: [
                            { title: "3.1 域名的基本概念与注册流程", traceId: "trace_webmgt_domain", openmaicId: "webmgt_domain" },
                            { title: "3.2 DNS解析原理（A记录、CNAME、MX记录、NS记录）", traceId: "trace_webmgt_dns", openmaicId: "webmgt_dns" },
                            { title: "3.3 虚拟主机与云服务器（共享主机、VPS、云服务器ECS）", traceId: "trace_webmgt_hosting_types", openmaicId: "webmgt_hosting_types" },
                            { title: "3.4 FTP文件上传与管理", traceId: "trace_webmgt_ftp", openmaicId: "webmgt_ftp" },
                            { title: "3.5 网站备案流程", traceId: "trace_webmgt_icp", openmaicId: "webmgt_icp" }
                        ]
                    },
                    {
                        title: "4. SEO与网站推广",
                        topicId: "webmgt_seo",
                        deepLearn: "webmgt_seo",
                        content: [
                            { title: "4.1 SEO的基本概念（站内SEO、站外SEO）", traceId: "trace_webmgt_seo_basics", openmaicId: "webmgt_seo_basics" },
                            { title: "4.2 关键词策略（长尾关键词、竞争分析）", traceId: "trace_webmgt_keywords", openmaicId: "webmgt_keywords" },
                            { title: "4.3 页面优化（标题、描述、URL结构、图片alt）", traceId: "trace_webmgt_page_opt", openmaicId: "webmgt_page_opt" },
                            { title: "4.4 外链建设与社交媒体引流", traceId: "trace_webmgt_external", openmaicId: "webmgt_external" }
                        ]
                    },
                    {
                        title: "5. 网站安全与运维",
                        topicId: "webmgt_security",
                        deepLearn: "webmgt_security",
                        content: [
                            { title: "5.1 常见网站安全威胁（SQL注入、XSS、CSRF、DDoS）", traceId: "trace_webmgt_security_threats", openmaicId: "webmgt_security_threats" },
                            { title: "5.2 SSL证书与HTTPS配置", traceId: "trace_webmgt_ssl", openmaicId: "webmgt_ssl" },
                            { title: "5.3 网站备份与恢复策略", traceId: "trace_webmgt_backup", openmaicId: "webmgt_backup" },
                            { title: "5.4 网站性能优化（缓存、CDN、图片压缩）", traceId: "trace_webmgt_performance", openmaicId: "webmgt_performance" }
                        ]
                    }
                ]
            },
            cloud: {
                title: "云计算技术及应用",
                content: [
                    {
                        title: "1. 云计算基础",
                        topicId: "cloud_basics",
                        deepLearn: "cloud_basics",
                        content: [
                            { title: "1.1 云计算的定义与特征（按需自助、弹性伸缩、按量付费）", traceId: "trace_cloud_definition", openmaicId: "cloud_definition" },
                            { title: "1.2 云计算的服务模型（IaaS、PaaS、SaaS）", traceId: "trace_cloud_iaas_paas_saas", openmaicId: "cloud_iaas_paas_saas" },
                            { title: "1.3 云计算的部署模型（公有云、私有云、混合云、多云）", traceId: "trace_cloud_deploy_models", openmaicId: "cloud_deploy_models" },
                            { title: "1.4 主流云厂商对比（AWS、阿里云、腾讯云、华为云）", traceId: "trace_cloud_vendors", openmaicId: "cloud_vendors" }
                        ]
                    },
                    {
                        title: "2. 虚拟化技术",
                        topicId: "cloud_virtualization",
                        deepLearn: "cloud_virtualization",
                        content: [
                            { title: "2.1 虚拟化的基本概念与原理", traceId: "trace_cloud_virt_concept", openmaicId: "cloud_virt_concept" },
                            { title: "2.2 Hypervisor技术（Type1裸机型 vs Type2托管型）", traceId: "trace_cloud_hypervisor", openmaicId: "cloud_hypervisor" },
                            { title: "2.3 VMware/KVM/Xen虚拟化平台介绍", traceId: "trace_cloud_virt_platforms", openmaicId: "cloud_virt_platforms" },
                            { title: "2.4 网络虚拟化与存储虚拟化", traceId: "trace_cloud_net_storage_virt", openmaicId: "cloud_net_storage_virt" }
                        ]
                    },
                    {
                        title: "3. Docker容器技术",
                        topicId: "cloud_docker",
                        deepLearn: "cloud_docker",
                        content: [
                            { title: "3.1 Docker与虚拟机的区别（共享内核 vs 独立OS）", traceId: "trace_cloud_docker_vs_vm", openmaicId: "cloud_docker_vs_vm" },
                            { title: "3.2 Docker的三大核心概念（镜像、容器、仓库）", traceId: "trace_cloud_docker_core", openmaicId: "cloud_docker_core" },
                            { title: "3.3 Dockerfile编写与镜像构建", traceId: "trace_cloud_dockerfile", openmaicId: "cloud_dockerfile" },
                            { title: "3.4 Docker Compose多容器编排", traceId: "trace_cloud_docker_compose", openmaicId: "cloud_docker_compose" },
                            { title: "3.5 Docker网络与数据卷管理", traceId: "trace_cloud_docker_network", openmaicId: "cloud_docker_network" }
                        ]
                    },
                    {
                        title: "4. Kubernetes容器编排",
                        topicId: "cloud_kubernetes",
                        deepLearn: "cloud_kubernetes",
                        content: [
                            { title: "4.1 K8s的架构（Master/Worker、Pod、Service、Deployment）", traceId: "trace_cloud_k8s_arch", openmaicId: "cloud_k8s_arch" },
                            { title: "4.2 Pod的概念与生命周期", traceId: "trace_cloud_k8s_pod", openmaicId: "cloud_k8s_pod" },
                            { title: "4.3 Deployment部署与滚动更新", traceId: "trace_cloud_k8s_deployment", openmaicId: "cloud_k8s_deployment" },
                            { title: "4.4 Service服务发现与负载均衡", traceId: "trace_cloud_k8s_service", openmaicId: "cloud_k8s_service" },
                            { title: "4.5 ConfigMap与Secret配置管理", traceId: "trace_cloud_k8s_config", openmaicId: "cloud_k8s_config" }
                        ]
                    },
                    {
                        title: "5. 云平台实践",
                        topicId: "cloud_practice",
                        deepLearn: "cloud_practice",
                        content: [
                            { title: "5.1 云服务器ECS/EC2的创建与配置", traceId: "trace_cloud_ecs", openmaicId: "cloud_ecs" },
                            { title: "5.2 对象存储OSS/S3的使用", traceId: "trace_cloud_oss", openmaicId: "cloud_oss" },
                            { title: "5.3 云数据库RDS的配置与连接", traceId: "trace_cloud_rds", openmaicId: "cloud_rds" },
                            { title: "5.4 Serverless无服务器计算", traceId: "trace_cloud_serverless", openmaicId: "cloud_serverless" },
                            { title: "5.5 云原生应用的设计原则（12-Factor App）", traceId: "trace_cloud_12factor", openmaicId: "cloud_12factor" }
                        ]
                    }
                ]
            },
            mobiledev: {
                title: "移动应用程序开发",
                content: [
                    {
                        title: "1. 移动开发基础",
                        topicId: "mobiledev_basics",
                        deepLearn: "mobiledev_basics",
                        content: [
                            { title: "1.1 移动开发的发展历程与趋势", traceId: "trace_mobiledev_history", openmaicId: "mobiledev_history" },
                            { title: "1.2 原生开发、WebApp、混合开发、跨平台开发的区别", traceId: "trace_mobiledev_dev_types", openmaicId: "mobiledev_dev_types" },
                            { title: "1.3 Android开发环境搭建（Android Studio）", traceId: "trace_mobiledev_android_env", openmaicId: "mobiledev_android_env" },
                            { title: "1.4 iOS开发简介（Xcode、SwiftUI）", traceId: "trace_mobiledev_ios_env", openmaicId: "mobiledev_ios_env" }
                        ]
                    },
                    {
                        title: "2. Android基础",
                        topicId: "mobiledev_android",
                        deepLearn: "mobiledev_android",
                        content: [
                            { title: "2.1 Android四大组件（Activity、Service、BroadcastReceiver、ContentProvider）", traceId: "trace_mobiledev_components", openmaicId: "mobiledev_components" },
                            { title: "2.2 UI布局（LinearLayout、RelativeLayout、ConstraintLayout）", traceId: "trace_mobiledev_layout", openmaicId: "mobiledev_layout" },
                            { title: "2.3 常用控件（Button、TextView、EditText、RecyclerView）", traceId: "trace_mobiledev_widgets", openmaicId: "mobiledev_widgets" },
                            { title: "2.4 Intent与页面跳转", traceId: "trace_mobiledev_intent", openmaicId: "mobiledev_intent" },
                            { title: "2.5 Activity生命周期", traceId: "trace_mobiledev_lifecycle", openmaicId: "mobiledev_lifecycle" }
                        ]
                    },
                    {
                        title: "3. Android进阶",
                        topicId: "mobiledev_android_adv",
                        deepLearn: "mobiledev_android_adv",
                        content: [
                            { title: "3.1 数据存储（SharedPreferences、SQLite、Room）", traceId: "trace_mobiledev_storage", openmaicId: "mobiledev_storage" },
                            { title: "3.2 网络编程（Retrofit、OkHttp、JSON解析）", traceId: "trace_mobiledev_network", openmaicId: "mobiledev_network" },
                            { title: "3.3 权限管理（运行时权限申请）", traceId: "trace_mobiledev_permission", openmaicId: "mobiledev_permission" },
                            { title: "3.4 多媒体（拍照、录音、视频播放）", traceId: "trace_mobiledev_multimedia", openmaicId: "mobiledev_multimedia" }
                        ]
                    },
                    {
                        title: "4. 跨平台开发基础",
                        topicId: "mobiledev_crossplatform",
                        deepLearn: "mobiledev_crossplatform",
                        content: [
                            { title: "4.1 React Native入门（JSX、组件、状态管理）", traceId: "trace_mobiledev_rn", openmaicId: "mobiledev_rn" },
                            { title: "4.2 Flutter入门（Dart语言、Widget树、状态管理）", traceId: "trace_mobiledev_flutter", openmaicId: "mobiledev_flutter" },
                            { title: "4.3 跨平台框架对比（React Native vs Flutter vs Uni-app）", traceId: "trace_mobiledev_framework_compare", openmaicId: "mobiledev_framework_compare" }
                        ]
                    },
                    {
                        title: "5. 应用发布与运营",
                        topicId: "mobiledev_publish",
                        deepLearn: "mobiledev_publish",
                        content: [
                            { title: "5.1 Android应用签名与打包（APK/AAB）", traceId: "trace_mobiledev_signing", openmaicId: "mobiledev_signing" },
                            { title: "5.2 应用商店发布流程（Google Play、华为应用市场）", traceId: "trace_mobiledev_store", openmaicId: "mobiledev_store" },
                            { title: "5.3 iOS App Store发布流程", traceId: "trace_mobiledev_appstore", openmaicId: "mobiledev_appstore" },
                            { title: "5.4 应用运营基础（ASO、用户反馈收集）", traceId: "trace_mobiledev_aso", openmaicId: "mobiledev_aso" }
                        ]
                    }
                ]
            },
            linux: {
                title: "Linux操作系统与应用",
                content: [
                    {
                        title: "1. Linux基础入门",
                        topicId: "linux_basics",
                        deepLearn: "linux_basics",
                        content: [
                            { title: "1.1 Linux的历史与发行版（Ubuntu、CentOS、Debian、Arch）", traceId: "trace_linux_history", openmaicId: "linux_history" },
                            { title: "1.2 Linux的文件系统结构（/home、/etc、/var、/usr、/tmp）", traceId: "trace_linux_fs", openmaicId: "linux_fs" },
                            { title: "1.3 基础文件操作命令（ls、cd、cp、mv、rm、mkdir、touch）", traceId: "trace_linux_fileops", openmaicId: "linux_fileops" },
                            { title: "1.4 文件查看与编辑（cat、less、head、tail、vim/nano）", traceId: "trace_linux_viewedit", openmaicId: "linux_viewedit" },
                            { title: "1.5 帮助命令（man、help、info）", traceId: "trace_linux_help", openmaicId: "linux_help" }
                        ]
                    },
                    {
                        title: "2. 用户与权限管理",
                        topicId: "linux_permissions",
                        deepLearn: "linux_permissions",
                        content: [
                            { title: "2.1 用户管理（useradd、passwd、usermod、userdel）", traceId: "trace_linux_usermgmt", openmaicId: "linux_usermgmt" },
                            { title: "2.2 用户组管理（groupadd、groupmod、groups）", traceId: "trace_linux_groupmgmt", openmaicId: "linux_groupmgmt" },
                            { title: "2.3 文件权限（rwx、chmod、chown、chgrp）", traceId: "trace_linux_fileperm", openmaicId: "linux_fileperm" },
                            { title: "2.4 sudo与root权限管理", traceId: "trace_linux_sudo", openmaicId: "linux_sudo" },
                            { title: "2.5 特殊权限（SUID、SGID、Sticky Bit）", traceId: "trace_linux_special_perm", openmaicId: "linux_special_perm" }
                        ]
                    },
                    {
                        title: "3. Shell脚本编程",
                        topicId: "linux_shell",
                        deepLearn: "linux_shell",
                        content: [
                            { title: "3.1 Shell变量的定义与使用", traceId: "trace_linux_vars", openmaicId: "linux_vars" },
                            { title: "3.2 条件判断（if-else、test、case）", traceId: "trace_linux_condition", openmaicId: "linux_condition" },
                            { title: "3.3 循环结构（for、while、until）", traceId: "trace_linux_loop", openmaicId: "linux_loop" },
                            { title: "3.4 函数定义与调用", traceId: "trace_linux_function", openmaicId: "linux_function" },
                            { title: "3.5 脚本调试技巧（set -x、trap）", traceId: "trace_linux_debug", openmaicId: "linux_debug" }
                        ]
                    },
                    {
                        title: "4. 进程与系统管理",
                        topicId: "linux_process",
                        deepLearn: "linux_process",
                        content: [
                            { title: "4.1 进程管理（ps、top、kill、nice）", traceId: "trace_linux_proc", openmaicId: "linux_proc" },
                            { title: "4.2 系统服务管理（systemctl、service）", traceId: "trace_linux_service", openmaicId: "linux_service" },
                            { title: "4.3 定时任务（crontab、at）", traceId: "trace_linux_cron", openmaicId: "linux_cron" },
                            { title: "4.4 日志管理（journalctl、/var/log）", traceId: "trace_linux_log", openmaicId: "linux_log" }
                        ]
                    },
                    {
                        title: "5. 网络配置与服务器搭建",
                        topicId: "linux_server",
                        deepLearn: "linux_server",
                        content: [
                            { title: "5.1 网络配置（ifconfig/ip、ping、netstat、ss）", traceId: "trace_linux_network", openmaicId: "linux_network" },
                            { title: "5.2 SSH远程连接与密钥管理", traceId: "trace_linux_ssh", openmaicId: "linux_ssh" },
                            { title: "5.3 Web服务器搭建（Apache/Nginx）", traceId: "trace_linux_web", openmaicId: "linux_webserver" },
                            { title: "5.4 防火墙配置（iptables/firewalld）", traceId: "trace_linux_firewall", openmaicId: "linux_firewall" }
                        ]
                    }
                ]
            },
            proeng: {
                title: "专业英语",
                content: [
                    {
                        title: "1. 计算机基础术语",
                        topicId: "proeng_terminology",
                        deepLearn: "proeng_terminology",
                        content: [
                            { title: "1.1 硬件术语（CPU/Memory/Storage/Peripheral）", interviewQuestion: "Explain the difference between RAM and ROM.", traceId: "trace_proeng_hardware_terms", openmaicId: "proeng_ai_hardware_terms" },
                            { title: "1.2 软件术语（OS/Driver/API/SDK/Open Source）", interviewQuestion: "What is an API and why is it important in software development?", traceId: "trace_proeng_software_terms", openmaicId: "proeng_ai_software_terms" },
                            { title: "1.3 网络术语（IP/DNS/HTTP/Firewall/Router）", interviewQuestion: "How would you explain the difference between TCP and UDP?", traceId: "trace_proeng_network_terms", openmaicId: "proeng_ai_network_terms" },
                            { title: "1.4 编程术语（Variable/Function/Class/Algorithm/Debug）", interviewQuestion: "What is the difference between a class and an object?", traceId: "trace_proeng_coding_terms", openmaicId: "proeng_ai_coding_terms" },
                            { title: "1.5 数据术语（Database/Query/Index/Cache/Cloud）", interviewQuestion: "What is the difference between SQL and NoSQL databases?", traceId: "trace_proeng_data_terms", openmaicId: "proeng_ai_data_terms" }
                        ]
                    },
                    {
                        title: "2. 科技文献阅读",
                        topicId: "proeng_reading",
                        deepLearn: "proeng_reading",
                        content: [
                            { title: "2.1 论文结构（Abstract/Introduction/Methods/Results/Conclusion）", interviewQuestion: "What is the IMRaD structure and why is it important?", traceId: "trace_proeng_paper_structure", openmaicId: "proeng_ai_paper_structure" },
                            { title: "2.2 长难句分析与翻译", interviewQuestion: "How do you break down a complex English sentence in an academic paper?", traceId: "trace_proeng_long_sentences", openmaicId: "proeng_ai_long_sentences" },
                            { title: "2.3 常见句型与表达（This paper proposes... / The results show that...）", interviewQuestion: "What are the most common sentence patterns in academic papers?", traceId: "trace_proeng_common_expressions", openmaicId: "proeng_ai_common_expressions" },
                            { title: "2.4 文献检索技巧（IEEE Xplore、ACM DL、Google Scholar）", interviewQuestion: "How do you quickly determine if a paper is worth reading?", traceId: "trace_proeng_lit_search", openmaicId: "proeng_ai_lit_search" }
                        ]
                    },
                    {
                        title: "3. 技术文档写作",
                        topicId: "proeng_writing",
                        deepLearn: "proeng_writing",
                        content: [
                            { title: "3.1 API文档撰写规范", interviewQuestion: "What makes a good API document? What essential elements should it include?", traceId: "trace_proeng_api_docs", openmaicId: "proeng_ai_api_docs" },
                            { title: "3.2 README文件编写", interviewQuestion: "What information must a good README include?", traceId: "trace_proeng_readme", openmaicId: "proeng_ai_readme" },
                            { title: "3.3 技术博客写作技巧", interviewQuestion: "What are the key differences between a technical blog post and an academic paper?", traceId: "trace_proeng_tech_blog", openmaicId: "proeng_ai_tech_blog" },
                            { title: "3.4 英文邮件与职场沟通", interviewQuestion: "How do you structure a professional English work email?", traceId: "trace_proeng_biz_email", openmaicId: "proeng_ai_biz_email" }
                        ]
                    },
                    {
                        title: "4. 学术与面试英语",
                        topicId: "proeng_academic",
                        deepLearn: "proeng_academic",
                        content: [
                            { title: "4.1 学术报告与演讲技巧", interviewQuestion: "How do you structure a 15-minute academic presentation?", traceId: "trace_proeng_presentation", openmaicId: "proeng_ai_presentation" },
                            { title: "4.2 英文简历撰写", interviewQuestion: "What is the STAR method and how do you use it on a resume?", traceId: "trace_proeng_resume", openmaicId: "proeng_ai_resume" },
                            { title: "4.3 技术面试常见问答", interviewQuestion: "How do you answer 'Tell me about yourself' in an English technical interview?", traceId: "trace_proeng_interview", openmaicId: "proeng_ai_interview" },
                            { title: "4.4 国际会议交流", interviewQuestion: "How do you start a conversation at a conference networking event?", traceId: "trace_proeng_conference", openmaicId: "proeng_ai_conference" }
                        ]
                    }
                ]
            },
    largedb: {
        title: "大型数据库应用",
        content: [
            {
                title: "1. 数据库基础回顾与高级特性",
                topicId: "largedb_advanced",
                deepLearn: "largedb_advanced",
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
                deepLearn: "largedb_procedures",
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
                deepLearn: "largedb_optimization",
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
                deepLearn: "largedb_warehouse",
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
                deepLearn: "largedb_ha",
                content: [
                    { title: "5.1 备份与恢复：冷备·热备·RMAN", traceId: "trace_largedb_backup", openmaicId: "largedb_backup" },
                    { title: "5.2 主从复制与读写分离", traceId: "trace_largedb_replication", openmaicId: "largedb_replication" },
                    { title: "5.3 数据库集群：RAC·Group Replication", traceId: "trace_largedb_cluster", openmaicId: "largedb_cluster" },
                    { title: "5.4 数据加密与审计", traceId: "trace_largedb_encryption", openmaicId: "largedb_encryption" }
                ]
            }
        ]
    },
            newtech: {
                title: "新技术专题",
                content: [
                    {
                        title: "1. 区块链与Web3",
                        topicId: "newtech_blockchain",
                        deepLearn: "newtech_blockchain",
                        content: [
                            { title: "1.1 区块链的基本原理（分布式账本、共识机制、哈希链）", traceId: "trace_newtech_blockchain_basics", openmaicId: "newtech_blockchain_basics" },
                            { title: "1.2 比特币与以太坊的区别", traceId: "trace_newtech_btc_vs_eth", openmaicId: "newtech_btc_vs_eth" },
                            { title: "1.3 智能合约与DApp开发入门", traceId: "trace_newtech_smart_contract", openmaicId: "newtech_smart_contract" },
                            { title: "1.4 NFT与数字资产", traceId: "trace_newtech_nft", openmaicId: "newtech_nft" },
                            { title: "1.5 DAO去中心化自治组织", traceId: "trace_newtech_dao", openmaicId: "newtech_dao" }
                        ]
                    },
                    {
                        title: "2. 量子计算",
                        topicId: "newtech_quantum",
                        deepLearn: "newtech_quantum",
                        content: [
                            { title: "2.1 量子计算的基本概念（量子比特、叠加态、纠缠）", traceId: "trace_newtech_quantum_basics", openmaicId: "newtech_quantum_basics" },
                            { title: "2.2 量子计算的硬件实现（超导、离子阱、光量子）", traceId: "trace_newtech_quantum_hardware", openmaicId: "newtech_quantum_hardware" },
                            { title: "2.3 量子算法（Shor算法、Grover算法）", traceId: "trace_newtech_quantum_algo", openmaicId: "newtech_quantum_algo" },
                            { title: "2.4 量子计算的应用前景（密码破解、药物研发）", traceId: "trace_newtech_quantum_app", openmaicId: "newtech_quantum_app" }
                        ]
                    },
                    {
                        title: "3. 边缘计算与物联网",
                        topicId: "newtech_edge",
                        deepLearn: "newtech_edge",
                        content: [
                            { title: "3.1 边缘计算与云计算的对比", traceId: "trace_newtech_edge_vs_cloud", openmaicId: "newtech_edge_vs_cloud" },
                            { title: "3.2 MEC多接入边缘计算", traceId: "trace_newtech_mec", openmaicId: "newtech_mec" },
                            { title: "3.3 物联网协议（MQTT、CoAP、LoRaWAN）", traceId: "trace_newtech_iot_protocol", openmaicId: "newtech_iot_protocol" },
                            { title: "3.4 数字孪生技术", traceId: "trace_newtech_digital_twin", openmaicId: "newtech_digital_twin" }
                        ]
                    },
                    {
                        title: "4. 人工智能前沿",
                        topicId: "newtech_ai",
                        deepLearn: "newtech_ai",
                        content: [
                            { title: "4.1 大语言模型（LLM）与ChatGPT原理", traceId: "trace_newtech_llm", openmaicId: "newtech_llm" },
                            { title: "4.2 多模态AI（文生图、文生视频）", traceId: "trace_newtech_multimodal", openmaicId: "newtech_multimodal" },
                            { title: "4.3 AI在医疗、自动驾驶中的应用", traceId: "trace_newtech_ai_app", openmaicId: "newtech_ai_app" },
                            { title: "4.4 AI伦理与安全对齐", traceId: "trace_newtech_ai_ethics", openmaicId: "newtech_ai_ethics" }
                        ]
                    },
                    {
                        title: "5. 未来通信与交互",
                        topicId: "newtech_communication",
                        deepLearn: "newtech_communication",
                        content: [
                            { title: "5.1 6G通信技术展望", traceId: "trace_newtech_6g", openmaicId: "newtech_6g" },
                            { title: "5.2 脑机接口（BCI）基本原理", traceId: "trace_newtech_bci", openmaicId: "newtech_bci" },
                            { title: "5.3 空间计算与Apple Vision Pro", traceId: "trace_newtech_spatial", openmaicId: "newtech_spatial" },
                            { title: "5.4 元宇宙的概念与技术栈", traceId: "trace_newtech_metaverse", openmaicId: "newtech_metaverse" }
                        ]
                    }
                ]
            },
            marx: {
                title: "马克思主义基本原理",
                content: [
                    {
                        title: "1. 世界的物质性及其发展规律",
                        topicId: "marx_materialism",
                        deepLearn: "marx_materialism",
                        content: [
                            { title: "1.1 哲学的基本问题——思维与存在的关系", traceId: "trace_marx_philosophy_basic", openmaicId: "marx_philosophy_basic" },
                            { title: "1.2 物质观——世界统一于物质", traceId: "trace_marx_material_view", openmaicId: "marx_material_view" },
                            { title: "1.3 唯物辩证法——联系与发展", traceId: "trace_marx_dialectics", openmaicId: "marx_dialectics" },
                            { title: "1.4 对立统一规律——矛盾是事物发展的根本动力", traceId: "trace_marx_contradiction", openmaicId: "marx_contradiction" },
                            { title: "1.5 量变质变规律与否定之否定规律", traceId: "trace_marx_quantity_quality", openmaicId: "marx_quantity_quality" }
                        ]
                    },
                    {
                        title: "2. 认识的本质及其发展规律",
                        topicId: "marx_epistemology",
                        deepLearn: "marx_epistemology",
                        content: [
                            { title: "2.1 实践是认识的基础——从做中学", traceId: "trace_marx_practice", openmaicId: "marx_practice" },
                            { title: "2.2 认识的辩证过程——感性认识到理性认识", traceId: "trace_marx_cognition_process", openmaicId: "marx_cognition_process" },
                            { title: "2.3 真理的客观性与检验标准", traceId: "trace_marx_truth", openmaicId: "marx_truth" },
                            { title: "2.4 真理与价值的辩证统一", traceId: "trace_marx_truth_value", openmaicId: "marx_truth_value" }
                        ]
                    },
                    {
                        title: "3. 人类社会及其发展规律",
                        topicId: "marx_historical",
                        deepLearn: "marx_historical",
                        content: [
                            { title: "3.1 社会存在与社会意识", traceId: "trace_marx_social_being", openmaicId: "marx_social_being" },
                            { title: "3.2 生产力与生产关系的矛盾运动", traceId: "trace_marx_productivity", openmaicId: "marx_productivity" },
                            { title: "3.3 经济基础与上层建筑", traceId: "trace_marx_base_superstructure", openmaicId: "marx_base_superstructure" },
                            { title: "3.4 社会形态更替的一般规律", traceId: "trace_marx_social_form", openmaicId: "marx_social_form" },
                            { title: "3.5 人民群众在历史发展中的决定作用", traceId: "trace_marx_people", openmaicId: "marx_people" }
                        ]
                    },
                    {
                        title: "4. 资本主义的本质及发展规律",
                        topicId: "marx_capitalism",
                        deepLearn: "marx_capitalism",
                        content: [
                            { title: "4.1 商品经济的产生与发展", traceId: "trace_marx_commodity", openmaicId: "marx_commodity" },
                            { title: "4.2 价值规律——劳动价值论", traceId: "trace_marx_labor_value", openmaicId: "marx_labor_value" },
                            { title: "4.3 剩余价值理论——资本家如何赚钱", traceId: "trace_marx_surplus_value", openmaicId: "marx_surplus_value" },
                            { title: "4.4 资本积累与资本主义基本矛盾", traceId: "trace_marx_capital_accumulation", openmaicId: "marx_capital_accumulation" },
                            { title: "4.5 经济危机与资本主义的历史局限性", traceId: "trace_marx_economic_crisis", openmaicId: "marx_economic_crisis" }
                        ]
                    },
                    {
                        title: "5. 社会主义的发展及其规律",
                        topicId: "marx_socialism",
                        deepLearn: "marx_socialism",
                        content: [
                            { title: "5.1 社会主义从空想到科学的发展", traceId: "trace_marx_utopian_to_scientific", openmaicId: "marx_utopian_to_scientific" },
                            { title: "5.2 十月革命与社会主义制度的建立", traceId: "trace_marx_october_revolution", openmaicId: "marx_october_revolution" },
                            { title: "5.3 中国特色社会主义的探索", traceId: "trace_marx_chinese_socialism", openmaicId: "marx_chinese_socialism" },
                            { title: "5.4 社会主义初级阶段理论", traceId: "trace_marx_primary_stage", openmaicId: "marx_primary_stage" }
                        ]
                    },
                    {
                        title: "6. 共产主义的崇高理想",
                        topicId: "marx_communism",
                        deepLearn: "marx_communism",
                        content: [
                            { title: "6.1 共产主义的基本特征", traceId: "trace_marx_communism_features", openmaicId: "marx_communism_features" },
                            { title: "6.2 从社会主义到共产主义的过渡", traceId: "trace_marx_transition", openmaicId: "marx_transition" },
                            { title: "6.3 共产主义理想的现实意义", traceId: "trace_marx_communism_significance", openmaicId: "marx_communism_significance" }
                        ]
                    }
                ]
            },
            history: {
                title: "中国近现代史纲要",
                content: [
                    {
                        title: "1. 从鸦片战争到五四运动前夜（1840-1919）",
                        topicId: "history_opium",
                        deepLearn: "history_opium",
                        content: [
                            { title: "1.1 鸦片战争与《南京条约》——近代屈辱史的开端", traceId: "trace_history_opium_war", openmaicId: "history_opium_war" },
                            { title: "1.2 太平天国运动——旧式农民战争的最高峰", traceId: "trace_history_taiping", openmaicId: "history_taiping" },
                            { title: "1.3 洋务运动——师夷长技以制夷", traceId: "trace_history_self_strengthen", openmaicId: "history_self_strengthen" },
                            { title: "1.4 甲午战争与《马关条约》——中华民族觉醒的转折点", traceId: "trace_history_sino_japanese", openmaicId: "history_sino_japanese" },
                            { title: "1.5 戊戌变法与义和团运动", traceId: "trace_history_1898_reform", openmaicId: "history_1898_reform" },
                            { title: "1.6 辛亥革命——推翻帝制的伟大壮举", traceId: "trace_history_xinhai", openmaicId: "history_xinhai" }
                        ]
                    },
                    {
                        title: "2. 五四运动与中国共产党的诞生（1919-1927）",
                        topicId: "history_mayfourth",
                        deepLearn: "history_mayfourth",
                        content: [
                            { title: "2.1 新文化运动——民主与科学的旗帜", traceId: "trace_history_new_culture", openmaicId: "history_new_culture" },
                            { title: "2.2 五四运动——新民主主义革命的开端", traceId: "trace_history_may_fourth", openmaicId: "history_may_fourth" },
                            { title: "2.3 马克思主义在中国的传播", traceId: "trace_history_marx_spread", openmaicId: "history_marx_spread" },
                            { title: "2.4 中国共产党的成立（1921，上海/南湖）", traceId: "trace_history_cpc_founding", openmaicId: "history_cpc_founding" },
                            { title: "2.5 国共第一次合作与北伐战争", traceId: "trace_history_northern_expedition", openmaicId: "history_northern_expedition" }
                        ]
                    },
                    {
                        title: "3. 土地革命战争与抗日战争（1927-1945）",
                        topicId: "history_war",
                        deepLearn: "history_war",
                        content: [
                            { title: "3.1 南昌起义与井冈山道路——武装反抗国民党的开始", traceId: "trace_history_nanchang", openmaicId: "history_nanchang" },
                            { title: "3.2 红军长征——信仰的力量（1934-1936）", traceId: "trace_history_long_march", openmaicId: "history_long_march" },
                            { title: "3.3 九一八事变与东北沦陷", traceId: "trace_history_nine_eighteen", openmaicId: "history_nine_eighteen" },
                            { title: "3.4 卢沟桥事变与全面抗战爆发（1937）", traceId: "trace_history_marco_polo", openmaicId: "history_marco_polo" },
                            { title: "3.5 正面战场与敌后战场的配合", traceId: "trace_history_two_fronts", openmaicId: "history_two_fronts" },
                            { title: "3.6 抗日战争的伟大胜利（1945）", traceId: "trace_history_anti_japanese_victory", openmaicId: "history_anti_japanese_victory" }
                        ]
                    },
                    {
                        title: "4. 解放战争与新中国成立（1945-1949）",
                        topicId: "history_liberation",
                        deepLearn: "history_liberation",
                        content: [
                            { title: "4.1 重庆谈判——战争还是和平", traceId: "trace_history_chongqing_talks", openmaicId: "history_chongqing_talks" },
                            { title: "4.2 三大战役（辽沈、淮海、平津）——战略决战的胜利", traceId: "trace_history_three_campaigns", openmaicId: "history_three_campaigns" },
                            { title: "4.3 渡江战役与南京解放", traceId: "trace_history_cross_yangtze", openmaicId: "history_cross_yangtze" },
                            { title: "4.4 中国人民政治协商会议的召开", traceId: "trace_history_cppcc", openmaicId: "history_cppcc" },
                            { title: "4.5 开国大典——中华人民共和国成立（1949.10.1）", traceId: "trace_history_founding_prc", openmaicId: "history_founding_prc" }
                        ]
                    },
                    {
                        title: "5. 社会主义建设的探索（1949-1978）",
                        topicId: "history_socialism",
                        deepLearn: "history_socialism",
                        content: [
                            { title: "5.1 土地改革与抗美援朝——站稳脚跟的第一仗", traceId: "trace_history_land_reform", openmaicId: "history_land_reform" },
                            { title: "5.2 第一个五年计划与社会主义改造", traceId: "trace_history_five_year_plan", openmaicId: "history_five_year_plan" },
                            { title: "5.3 大跃进与人民公社化运动", traceId: "trace_history_great_leap", openmaicId: "history_great_leap" },
                            { title: "5.4 文化大革命——十年的深刻教训", traceId: "trace_history_cultural_revolution", openmaicId: "history_cultural_revolution" },
                            { title: "5.5 两弹一星——自力更生的科技丰碑", traceId: "trace_history_two_bombs", openmaicId: "history_two_bombs" }
                        ]
                    },
                    {
                        title: "6. 改革开放与现代化建设（1978-今）",
                        topicId: "history_reform",
                        deepLearn: "history_reform",
                        content: [
                            { title: "6.1 十一届三中全会——伟大的历史转折（1978）", traceId: "trace_history_third_plenum", openmaicId: "history_third_plenum" },
                            { title: "6.2 家庭联产承包责任制——农村改革的春天", traceId: "trace_history_household_contract", openmaicId: "history_household_contract" },
                            { title: "6.3 经济特区的设立——深圳速度", traceId: "trace_history_special_zones", openmaicId: "history_special_zones" },
                            { title: "6.4 社会主义市场经济体制的确立", traceId: "trace_history_market_economy", openmaicId: "history_market_economy" },
                            { title: "6.5 香港、澳门回归——「一国两制」的成功实践", traceId: "trace_history_hk_macau_return", openmaicId: "history_hk_macau_return" },
                            { title: "6.6 中国特色社会主义进入新时代", traceId: "trace_history_new_era", openmaicId: "history_new_era" }
                        ]
                    }
                ]
            },
            military: {
                title: "军事理论",
                content: [
                    {
                        title: "1. 中国国防",
                        topicId: "military_defense",
                        deepLearn: "military_defense",
                        content: [
                            { title: "1.1 国防的含义与类型", traceId: "trace_military_defense_concept", openmaicId: "military_defense_concept" },
                            { title: "1.2 中国国防历史——从古代长城到现代国防", traceId: "trace_military_defense_history", openmaicId: "military_defense_history" },
                            { title: "1.3 中国的国防政策（积极防御）", traceId: "trace_military_defense_policy", openmaicId: "military_defense_policy" },
                            { title: "1.4 国防动员与国防教育", traceId: "trace_military_mobilization", openmaicId: "military_mobilization" },
                            { title: "1.5 公民的国防义务与权利", traceId: "trace_military_citizen_duty", openmaicId: "military_citizen_duty" }
                        ]
                    },
                    {
                        title: "2. 军事思想",
                        topicId: "military_thought",
                        deepLearn: "military_thought",
                        content: [
                            { title: "2.1 中国古代军事思想——《孙子兵法》", traceId: "trace_military_sun_tzu", openmaicId: "military_sun_tzu" },
                            { title: "2.2 毛泽东军事思想", traceId: "trace_military_mao", openmaicId: "military_mao" },
                            { title: "2.3 邓小平新时期军队建设思想", traceId: "trace_military_deng", openmaicId: "military_deng" },
                            { title: "2.4 习近平强军思想——党在新时代的强军目标", traceId: "trace_military_xi", openmaicId: "military_xi" }
                        ]
                    },
                    {
                        title: "3. 现代战争",
                        topicId: "military_warfare",
                        deepLearn: "military_warfare",
                        content: [
                            { title: "3.1 战争的基本概念与分类", traceId: "trace_military_war_concept", openmaicId: "military_war_concept" },
                            { title: "3.2 现代战争的演变——机械化到信息化", traceId: "trace_military_war_evolution", openmaicId: "military_war_evolution" },
                            { title: "3.3 信息化战争的基本特征", traceId: "trace_military_info_warfare", openmaicId: "military_info_warfare" },
                            { title: "3.4 联合作战与一体化作战", traceId: "trace_military_joint_ops", openmaicId: "military_joint_ops" },
                            { title: "3.5 非对称战争与混合战争", traceId: "trace_military_asymmetric", openmaicId: "military_asymmetric" }
                        ]
                    },
                    {
                        title: "4. 军事高技术",
                        topicId: "military_technology",
                        deepLearn: "military_technology",
                        content: [
                            { title: "4.1 精确制导技术——指哪打哪", traceId: "trace_military_precision_guide", openmaicId: "military_precision_guide" },
                            { title: "4.2 侦察与监视技术——天眼与隐身", traceId: "trace_military_recon", openmaicId: "military_recon" },
                            { title: "4.3 电子对抗技术——无形的战场", traceId: "trace_military_electronic", openmaicId: "military_electronic" },
                            { title: "4.4 航天技术与军事应用", traceId: "trace_military_space", openmaicId: "military_space" },
                            { title: "4.5 人工智能在军事中的应用", traceId: "trace_military_ai", openmaicId: "military_ai" }
                        ]
                    },
                    {
                        title: "5. 国家安全与综合安全观",
                        topicId: "military_security",
                        deepLearn: "military_security",
                        content: [
                            { title: "5.1 国家安全的内涵", traceId: "trace_military_national_security", openmaicId: "military_national_security" },
                            { title: "5.2 总体国家安全观——政治、经济、军事、文化、社会等多维安全", traceId: "trace_military_holistic_security", openmaicId: "military_holistic_security" },
                            { title: "5.3 网络安全与数据主权", traceId: "trace_military_cyber_security", openmaicId: "military_cyber_security" },
                            { title: "5.4 核威慑与战略平衡", traceId: "trace_military_nuclear", openmaicId: "military_nuclear" }
                        ]
                    }
                ]
            },
            sport1: {
                title: "体育（一）",
                content: [
                    {
                        title: "1. 体能训练基础",
                        topicId: "sport1_fitness",
                        deepLearn: "sport1_fitness",
                        content: [
                            { title: "1.1 热身运动——唤醒身体的正确方式", traceId: "trace_sport1_warmup", openmaicId: "sport1_warmup" },
                            { title: "1.2 耐力训练——长跑与心肺功能提升", traceId: "trace_sport1_endurance", openmaicId: "sport1_endurance" },
                            { title: "1.3 力量训练——俯卧撑、仰卧起坐、深蹲", traceId: "trace_sport1_strength", openmaicId: "sport1_strength" },
                            { title: "1.4 柔韧性训练——拉伸与放松", traceId: "trace_sport1_flexibility", openmaicId: "sport1_flexibility" },
                            { title: "1.5 运动后的整理活动——防止受伤的关键", traceId: "trace_sport1_cooldown", openmaicId: "sport1_cooldown" }
                        ]
                    },
                    {
                        title: "2. 田径基础",
                        topicId: "sport1_track",
                        deepLearn: "sport1_track",
                        content: [
                            { title: "2.1 短跑技术（起跑、加速跑、途中跑、冲刺）", traceId: "trace_sport1_sprint", openmaicId: "sport1_sprint" },
                            { title: "2.2 中长跑技术（呼吸节奏、体力分配）", traceId: "trace_sport1_mid_distance", openmaicId: "sport1_mid_distance" },
                            { title: "2.3 立定跳远技术（摆臂、起跳、落地）", traceId: "trace_sport1_long_jump", openmaicId: "sport1_long_jump" },
                            { title: "2.4 实心球投掷技术（出手角度、发力顺序）", traceId: "trace_sport1_shot_put", openmaicId: "sport1_shot_put" }
                        ]
                    },
                    {
                        title: "3. 球类基础",
                        topicId: "sport1_ball",
                        deepLearn: "sport1_ball",
                        content: [
                            { title: "3.1 篮球基础（运球、传球、投篮手型）", traceId: "trace_sport1_basketball", openmaicId: "sport1_basketball" },
                            { title: "3.2 排球基础（垫球、发球、站位轮转）", traceId: "trace_sport1_volleyball", openmaicId: "sport1_volleyball" },
                            { title: "3.3 足球基础（传球、停球、射门）", traceId: "trace_sport1_football", openmaicId: "sport1_football" },
                            { title: "3.4 乒乓球基础（握拍、正手攻球、推挡）", traceId: "trace_sport1_table_tennis", openmaicId: "sport1_table_tennis" }
                        ]
                    },
                    {
                        title: "4. 身体素质测试与评价",
                        topicId: "sport1_testing",
                        deepLearn: "sport1_testing",
                        content: [
                            { title: "4.1 800/1000米测试——耐力水平的标尺", traceId: "trace_sport1_800m", openmaicId: "sport1_800m" },
                            { title: "4.2 引体向上/仰卧起坐——上肢与核心力量", traceId: "trace_sport1_pullup", openmaicId: "sport1_pullup" },
                            { title: "4.3 坐位体前屈——柔韧性的测试", traceId: "trace_sport1_sit_reach", openmaicId: "sport1_sit_reach" },
                            { title: "4.4 立定跳远——爆发力的体现", traceId: "trace_sport1_standing_jump", openmaicId: "sport1_standing_jump" },
                            { title: "4.5 BMI与身体成分——了解自己的身体数据", traceId: "trace_sport1_bmi", openmaicId: "sport1_bmi" }
                        ]
                    }
                ]
            },
            sport2: {
                title: "体育（二）",
                content: [
                    {
                        title: "1. 专项运动技能提升",
                        topicId: "sport2_skills",
                        deepLearn: "sport2_skills",
                        content: [
                            { title: "1.1 篮球进阶（三步上篮、变向运球、联防战术）", traceId: "trace_sport2_basketball", openmaicId: "sport2_basketball" },
                            { title: "1.2 排球进阶（上手发球、扣球、拦网）", traceId: "trace_sport2_volleyball", openmaicId: "sport2_volleyball" },
                            { title: "1.3 足球进阶（长传、头球、越位规则）", traceId: "trace_sport2_football", openmaicId: "sport2_football" },
                            { title: "1.4 羽毛球基础（握拍、高远球、网前球）", traceId: "trace_sport2_badminton", openmaicId: "sport2_badminton" },
                            { title: "1.5 太极拳入门（起势、野马分鬃、白鹤亮翅）", traceId: "trace_sport2_taichi", openmaicId: "sport2_taichi" }
                        ]
                    },
                    {
                        title: "2. 体质测试与自我评估",
                        topicId: "sport2_testing",
                        deepLearn: "sport2_testing",
                        content: [
                            { title: "2.1 800/1000米专项训练——如何有效提升成绩", traceId: "trace_sport2_800m", openmaicId: "sport2_800m" },
                            { title: "2.2 50米跑——短距离爆发力训练", traceId: "trace_sport2_50m", openmaicId: "sport2_50m" },
                            { title: "2.3 坐位体前屈——柔韧性提升方法", traceId: "trace_sport2_sit_reach", openmaicId: "sport2_sit_reach" },
                            { title: "2.4 肺活量测试——呼吸训练技巧", traceId: "trace_sport2_lung", openmaicId: "sport2_lung" },
                            { title: "2.5 体质测试评分标准解读", traceId: "trace_sport2_scoring", openmaicId: "sport2_scoring" }
                        ]
                    },
                    {
                        title: "3. 运动安全与急救",
                        topicId: "sport2_safety",
                        deepLearn: "sport2_safety",
                        content: [
                            { title: "3.1 常见运动损伤（扭伤、拉伤、挫伤）", traceId: "trace_sport2_injury", openmaicId: "sport2_injury" },
                            { title: "3.2 RICE处理原则（休息、冰敷、加压、抬高）", traceId: "trace_sport2_rice", openmaicId: "sport2_rice" },
                            { title: "3.3 心肺复苏（CPR）基本操作", traceId: "trace_sport2_cpr", openmaicId: "sport2_cpr" },
                            { title: "3.4 中暑的预防与急救", traceId: "trace_sport2_heatstroke", openmaicId: "sport2_heatstroke" },
                            { title: "3.5 运动中突发疾病应对（哮喘、低血糖）", traceId: "trace_sport2_emergency", openmaicId: "sport2_emergency" }
                        ]
                    },
                    {
                        title: "4. 健康生活方式",
                        topicId: "sport2_health",
                        deepLearn: "sport2_health",
                        content: [
                            { title: "4.1 合理膳食与运动营养", traceId: "trace_sport2_nutrition", openmaicId: "sport2_nutrition" },
                            { title: "4.2 睡眠与运动恢复的关系", traceId: "trace_sport2_sleep", openmaicId: "sport2_sleep" },
                            { title: "4.3 正确的体态与脊柱健康", traceId: "trace_sport2_posture", openmaicId: "sport2_posture" },
                            { title: "4.4 运动处方——为自己制定科学锻炼计划", traceId: "trace_sport2_prescription", openmaicId: "sport2_prescription" }
                        ]
                    }
                ]
            },
            sport3: {
                title: "体育（三）",
                content: [
                    {
                        title: "1. 专项技术提升",
                        topicId: "sport3_technique",
                        deepLearn: "sport3_technique",
                        content: [
                            { title: "1.1 篮球专项（跳投技术、突破上篮、挡拆配合）", traceId: "trace_sport3_basketball", openmaicId: "sport3_basketball" },
                            { title: "1.2 足球专项（盘带过人、弧线球射门、角球战术）", traceId: "trace_sport3_football", openmaicId: "sport3_football" },
                            { title: "1.3 羽毛球专项（扣杀技术、网前小球、后场高远球）", traceId: "trace_sport3_badminton", openmaicId: "sport3_badminton" },
                            { title: "1.4 乒乓球专项（弧圈球、发球抢攻、削球防守）", traceId: "trace_sport3_tabletennis", openmaicId: "sport3_tabletennis" },
                            { title: "1.5 网球基础（正手击球、反手击球、发球技术）", traceId: "trace_sport3_tennis", openmaicId: "sport3_tennis" }
                        ]
                    },
                    {
                        title: "2. 战术配合与团队协作",
                        topicId: "sport3_tactics",
                        deepLearn: "sport3_tactics",
                        content: [
                            { title: "2.1 篮球战术（快攻、联防、人盯人防守）", traceId: "trace_sport3_btactics", openmaicId: "sport3_btactics" },
                            { title: "2.2 足球战术（442阵型、433阵型、越位陷阱）", traceId: "trace_sport3_ftactics", openmaicId: "sport3_ftactics" },
                            { title: "2.3 排球战术（中一二、边一二、后排进攻）", traceId: "trace_sport3_vtactics", openmaicId: "sport3_vtactics" },
                            { title: "2.4 双打配合（羽毛球/乒乓球双打的站位与轮转）", traceId: "trace_sport3_doubles", openmaicId: "sport3_doubles" },
                            { title: "2.5 战术沟通——场上如何有效交流", traceId: "trace_sport3_comm", openmaicId: "sport3_comm" }
                        ]
                    },
                    {
                        title: "3. 裁判规则与比赛组织",
                        topicId: "sport3_rules",
                        deepLearn: "sport3_rules",
                        content: [
                            { title: "3.1 篮球裁判手势与犯规判罚", traceId: "trace_sport3_breferee", openmaicId: "sport3_breferee" },
                            { title: "3.2 足球越位规则与红黄牌使用", traceId: "trace_sport3_freferee", openmaicId: "sport3_freferee" },
                            { title: "3.3 羽毛球/乒乓球计分规则与发球规则", traceId: "trace_sport3_bpreferee", openmaicId: "sport3_bpreferee" },
                            { title: "3.4 小型比赛的组织流程（抽签、赛程表、计分方法）", traceId: "trace_sport3_organize", openmaicId: "sport3_organize" },
                            { title: "3.5 体育精神与赛场礼仪", traceId: "trace_sport3_spirit", openmaicId: "sport3_spirit" }
                        ]
                    },
                    {
                        title: "4. 运动损伤预防与康复",
                        topicId: "sport3_injury",
                        deepLearn: "sport3_injury",
                        content: [
                            { title: "4.1 常见专项运动损伤（篮球踝关节扭伤、网球肘、足球膝关节损伤）", traceId: "trace_sport3_sinjury", openmaicId: "sport3_sinjury" },
                            { title: "4.2 运动前的专项热身与运动后的拉伸", traceId: "trace_sport3_warmup", openmaicId: "sport3_warmup" },
                            { title: "4.3 肌内效贴布（KT贴）的使用方法", traceId: "trace_sport3_kttape", openmaicId: "sport3_kttape" },
                            { title: "4.4 运动康复的基本原则——从受伤到重返赛场", traceId: "trace_sport3_rehab", openmaicId: "sport3_rehab" },
                            { title: "4.5 核心力量训练——预防损伤的基石", traceId: "trace_sport3_core", openmaicId: "sport3_core" }
                        ]
                    }
                ]
            },
            sport4: {
                title: "体育（四）",
                content: [
                    {
                        title: "1. 高级专项技术",
                        topicId: "sport4_advanced",
                        deepLearn: "sport4_advanced",
                        content: [
                            { title: "1.1 篮球高阶技术（后仰跳投、交叉步突破、无球跑位）", traceId: "trace_sport4_basketball", openmaicId: "sport4_basketball" },
                            { title: "1.2 足球高阶技术（凌空抽射、马赛回旋、任意球战术）", traceId: "trace_sport4_football", openmaicId: "sport4_football" },
                            { title: "1.3 排球高阶技术（跳发球、后排进攻、双人拦网）", traceId: "trace_sport4_volleyball", openmaicId: "sport4_volleyball" },
                            { title: "1.4 羽毛球高阶技术（假动作、劈吊结合、多拍攻防）", traceId: "trace_sport4_badminton", openmaicId: "sport4_badminton" },
                            { title: "1.5 游泳专项（蛙泳/自由泳技术、转身技巧、出发入水）", traceId: "trace_sport4_swimming", openmaicId: "sport4_swimming" }
                        ]
                    },
                    {
                        title: "2. 比赛实战与战术运用",
                        topicId: "sport4_competition",
                        deepLearn: "sport4_competition",
                        content: [
                            { title: "2.1 赛前准备（对手分析、战术布置、心理调适）", traceId: "trace_sport4_prep", openmaicId: "sport4_prep" },
                            { title: "2.2 赛中调整（暂停时机、换人策略、战术变化）", traceId: "trace_sport4_adjust", openmaicId: "sport4_adjust" },
                            { title: "2.3 赛后复盘（录像分析、数据统计、改进方案）", traceId: "trace_sport4_review", openmaicId: "sport4_review" },
                            { title: "2.4 临场发挥——如何在压力下保持稳定", traceId: "trace_sport4_pressure", openmaicId: "sport4_pressure" }
                        ]
                    },
                    {
                        title: "3. 竞赛组织与裁判实践",
                        topicId: "sport4_organization",
                        deepLearn: "sport4_organization",
                        content: [
                            { title: "3.1 单循环赛与淘汰赛的编排方法", traceId: "trace_sport4_schedule", openmaicId: "sport4_schedule" },
                            { title: "3.2 混合赛制（分组循环+交叉淘汰）", traceId: "trace_sport4_mixed", openmaicId: "sport4_mixed" },
                            { title: "3.3 裁判长职责与裁判员分工", traceId: "trace_sport4_referee", openmaicId: "sport4_referee" },
                            { title: "3.4 比赛成绩记录与排名规则", traceId: "trace_sport4_ranking", openmaicId: "sport4_ranking" },
                            { title: "3.5 运动会/体育节的组织流程", traceId: "trace_sport4_event", openmaicId: "sport4_event" }
                        ]
                    },
                    {
                        title: "4. 终身体育与健康管理",
                        topicId: "sport4_lifetime",
                        deepLearn: "sport4_lifetime",
                        content: [
                            { title: "4.1 终身体育的理念——毕业后如何坚持锻炼", traceId: "trace_sport4_concept", openmaicId: "sport4_concept" },
                            { title: "4.2 个人运动处方的制定（运动类型、强度、频率、时长）", traceId: "trace_sport4_prescription", openmaicId: "sport4_prescription" },
                            { title: "4.3 运动与体重管理——有氧与无氧的结合", traceId: "trace_sport4_weight", openmaicId: "sport4_weight" },
                            { title: "4.4 运动与心理健康——运动如何缓解焦虑和压力", traceId: "trace_sport4_mental", openmaicId: "sport4_mental" },
                            { title: "4.5 社会体育活动参与——马拉松、徒步、骑行、广场舞", traceId: "trace_sport4_social", openmaicId: "sport4_social" }
                        ]
                    }
                ]
            },
            careerplan: {
                title: "职业规划与就业指导",
                content: [
                    {
                        title: "1. 自我认知与职业定位",
                        topicId: "careerplan_self",
                        deepLearn: "careerplan_self",
                        content: [
                            { title: "1.1 自我认知的方法（MBTI、霍兰德测试、SWOT分析）", traceId: "trace_careerplan_mbti", openmaicId: "careerplan_mbti" },
                            { title: "1.2 兴趣与能力的匹配——你喜欢的不一定是你擅长的", traceId: "trace_careerplan_interest", openmaicId: "careerplan_interest" },
                            { title: "1.3 价值观与职业选择——什么对你来说最重要", traceId: "trace_careerplan_value", openmaicId: "careerplan_value" },
                            { title: "1.4 目标设定——SMART原则制定职业目标", traceId: "trace_careerplan_smart", openmaicId: "careerplan_smart" }
                        ]
                    },
                    {
                        title: "2. 职业探索与信息获取",
                        topicId: "careerplan_explore",
                        deepLearn: "careerplan_explore",
                        content: [
                            { title: "2.1 IT行业岗位全景图（前端、后端、算法、测试、运维、产品）", traceId: "trace_careerplan_jobs", openmaicId: "careerplan_jobs" },
                            { title: "2.2 如何研究一家公司（天眼查、脉脉、知乎、Glassdoor）", traceId: "trace_careerplan_company", openmaicId: "careerplan_company" },
                            { title: "2.3 校招时间线（秋招7-11月、春招2-4月、实习全年）", traceId: "trace_careerplan_timeline", openmaicId: "careerplan_timeline" },
                            { title: "2.4 薪资谈判基础——了解行业薪资水平", traceId: "trace_careerplan_salary", openmaicId: "careerplan_salary" }
                        ]
                    },
                    {
                        title: "3. 简历撰写与求职材料",
                        topicId: "careerplan_resume",
                        deepLearn: "careerplan_resume",
                        content: [
                            { title: "3.1 简历模板与结构（个人信息、教育背景、项目经历、技能栈）", traceId: "trace_careerplan_template", openmaicId: "careerplan_template" },
                            { title: "3.2 STAR法则写项目经历（情境、任务、行动、结果）", traceId: "trace_careerplan_star", openmaicId: "careerplan_star" },
                            { title: "3.3 简历中的常见错误（花哨模板、无数据支撑、一份简历海投）", traceId: "trace_careerplan_mistakes", openmaicId: "careerplan_mistakes" },
                            { title: "3.4 作品集与GitHub主页的打造", traceId: "trace_careerplan_portfolio", openmaicId: "careerplan_portfolio" }
                        ]
                    },
                    {
                        title: "4. 面试准备与技巧",
                        topicId: "careerplan_interview",
                        deepLearn: "careerplan_interview",
                        content: [
                            { title: "4.1 技术面常见题型（算法题、系统设计题、项目深挖）", traceId: "trace_careerplan_techiv", openmaicId: "careerplan_techiv" },
                            { title: "4.2 行为面试（宝洁八大问、STAR回答法）", traceId: "trace_careerplan_behavior", openmaicId: "careerplan_behavior" },
                            { title: "4.3 群面与无领导小组讨论技巧", traceId: "trace_careerplan_group", openmaicId: "careerplan_group" },
                            { title: "4.4 模拟面试练习方法——对着镜子、录视频、找同学mock", traceId: "trace_careerplan_mock", openmaicId: "careerplan_mock" },
                            { title: "4.5 面试后的跟进（感谢信、结果查询、offer选择）", traceId: "trace_careerplan_followup", openmaicId: "careerplan_followup" }
                        ]
                    },
                    {
                        title: "5. 职场素养与职业发展",
                        topicId: "careerplan_workplace",
                        deepLearn: "careerplan_workplace",
                        content: [
                            { title: "5.1 职场沟通技巧（向上汇报、跨部门协作、邮件写作）", traceId: "trace_careerplan_comm", openmaicId: "careerplan_comm" },
                            { title: "5.2 时间管理与工作效率（番茄工作法、GTD、优先级矩阵）", traceId: "trace_careerplan_time", openmaicId: "careerplan_time" },
                            { title: "5.3 职业倦怠预防与心理调适", traceId: "trace_careerplan_burnout", openmaicId: "careerplan_burnout" },
                            { title: "5.4 终身学习与职业转型——IT行业5年后的你会在哪里", traceId: "trace_careerplan_growth", openmaicId: "careerplan_growth" }
                        ]
                    }
                ]
            }
        };

            // ========== 课程ID别名（courses.js与mindmaps.js的ID映射） ==========
            mindmapTreeData.aiintro = mindmapTreeData.ai;
            mindmapTreeData.javaprog = mindmapTreeData.oop;

            // ========== 补全新专业选修课节点 ==========
            mindmapTreeData.bigdata = {
                title: "大数据应用技术",
                content: [
                    {
                        title: "1. Hadoop生态",
                        topicId: "bigdata_hadoop",
                        deepLearn: "bigdata_hadoop",
                        content: [
                            { title: "1.1 HDFS分布式文件系统", interviewQuestion: "HDFS的块大小默认多少？128MB——大块减少寻址开销，适合大文件批处理。", traceId: "trace_bigdata_hdfs", openmaicId: "bigdata_hdfs" },
                            { title: "1.2 MapReduce计算模型", interviewQuestion: "MapReduce分为哪两个阶段？Map(映射)和Reduce(归约)——Map处理分片数据→Shuffle排序聚合→Reduce输出结果。", traceId: "trace_bigdata_mapreduce", openmaicId: "bigdata_mapreduce" },
                            { title: "1.3 YARN资源调度", interviewQuestion: "YARN的核心组件？ResourceManager(全局资源管理)+NodeManager(节点资源监控)——解耦资源调度与计算框架。", traceId: "trace_bigdata_yarn", openmaicId: "bigdata_yarn" }
                        ]
                    },
                    {
                        title: "2. Spark",
                        topicId: "bigdata_spark",
                        deepLearn: "bigdata_spark",
                        content: [
                            { title: "2.1 RDD弹性分布式数据集", interviewQuestion: "RDD的两种操作类型？Transformation(惰性求值不立即执行)和Action(触发计算)——RDD不可变，转换产生新RDD。", traceId: "trace_bigdata_rdd", openmaicId: "bigdata_rdd" },
                            { title: "2.2 DataFrame与Spark SQL", interviewQuestion: "DataFrame比RDD优化在哪？Catalyst优化器+钨丝计划——列式存储·代码生成·查询优化→查询速度提升10倍。", traceId: "trace_bigdata_dataframe", openmaicId: "bigdata_dataframe" },
                            { title: "2.3 Spark Streaming流处理", interviewQuestion: "Spark Streaming如何处理实时数据？微批处理——将流数据切成小批次(DStream)→每批次用RDD处理→准实时(秒级延迟)。", traceId: "trace_bigdata_streaming", openmaicId: "bigdata_streaming" }
                        ]
                    },
                    {
                        title: "3. 数据可视化",
                        topicId: "bigdata_vis",
                        deepLearn: "bigdata_vis",
                        content: [
                            { title: "3.1 ECharts图表库", interviewQuestion: "ECharts支持哪些常见图表类型？折线图·柱状图·饼图·散点图·地图·热力图——丰富的交互和动画效果。", traceId: "trace_bigdata_echarts", openmaicId: "bigdata_echarts" },
                            { title: "3.2 D3.js数据驱动文档", interviewQuestion: "D3.js的核心思想？数据绑定→enter/update/exit模式——数据驱动DOM更新，高度灵活但学习曲线陡峭。", traceId: "trace_bigdata_d3", openmaicId: "bigdata_d3" },
                            { title: "3.3 数据大屏设计", interviewQuestion: "数据大屏的三个设计原则？①一眼看懂核心指标②动态数据实时刷新③色彩突出重点信息——简洁高效。", traceId: "trace_bigdata_dashboard", openmaicId: "bigdata_dashboard" }
                        ]
                    }
                ]
            };

            mindmapTreeData.nettech = {
                title: "计算机网络技术",
                content: [
                    {
                        title: "1. 交换技术",
                        topicId: "nettech_switch",
                        deepLearn: "nettech_switch",
                        content: [
                            { title: "1.1 VLAN虚拟局域网", interviewQuestion: "VLAN有什么作用？隔离广播域·提高安全性·灵活分组——同一VLAN可跨交换机，不同VLAN需三层路由通信。", traceId: "trace_nettech_vlan", openmaicId: "nettech_vlan" },
                            { title: "1.2 Trunk链路与802.1Q", interviewQuestion: "Trunk链路的作用？一根线承载多个VLAN流量——802.1Q标签标记VLAN ID——交换机间互联必备。", traceId: "trace_nettech_trunk", openmaicId: "nettech_trunk" },
                            { title: "1.3 生成树协议STP", interviewQuestion: "STP解决什么问题？二层环路导致广播风暴→STP选举根桥→阻塞冗余链路→形成无环树状拓扑。", traceId: "trace_nettech_stp", openmaicId: "nettech_stp" }
                        ]
                    },
                    {
                        title: "2. 路由技术",
                        topicId: "nettech_route",
                        deepLearn: "nettech_route",
                        content: [
                            { title: "2.1 静态路由配置", interviewQuestion: "静态路由优缺点？手动配置简单·无路由计算开销；但网络变化需手动更新·不适合大型网络。", traceId: "trace_nettech_static_route", openmaicId: "nettech_static_route" },
                            { title: "2.2 RIP动态路由协议", interviewQuestion: "RIP的最大跳数是多少？15跳——16跳视为不可达——距离矢量协议·基于跳数选择路径·适合小型网络。", traceId: "trace_nettech_rip", openmaicId: "nettech_rip" },
                            { title: "2.3 OSPF开放最短路径优先", interviewQuestion: "OSPF比RIP好在哪里？链路状态协议·基于带宽选路·收敛快·支持区域划分·适合大型网络——SPF算法计算最短路径。", traceId: "trace_nettech_ospf", openmaicId: "nettech_ospf" }
                        ]
                    },
                    {
                        title: "3. 网络管理",
                        topicId: "nettech_mgmt",
                        deepLearn: "nettech_mgmt",
                        content: [
                            { title: "3.1 SNMP简单网络管理协议", interviewQuestion: "SNMP的三种组件？Manager(管理站)+Agent(被管设备)+MIB(管理信息库)——通过Get/Set/Trap操作管理网络设备。", traceId: "trace_nettech_snmp", openmaicId: "nettech_snmp" },
                            { title: "3.2 ACL访问控制列表", interviewQuestion: "ACL的两种类型？标准ACL(只匹配源IP·编号1-99)和扩展ACL(匹配源IP+目标IP+端口+协议·编号100-199)。", traceId: "trace_nettech_acl", openmaicId: "nettech_acl" },
                            { title: "3.3 网络故障排查工具", interviewQuestion: "常见网络排查命令？ping(连通性)·tracert(路径追踪)·nslookup(DNS解析)·netstat(端口状态)·Wireshark(抓包分析)。", traceId: "trace_nettech_troubleshoot", openmaicId: "nettech_troubleshoot" }
                        ]
                    }
                ]
            };

            mindmapTreeData.netinteg = {
                title: "网络系统集成与管理",
                content: [
                    {
                        title: "1. 综合布线",
                        topicId: "netinteg_cabling",
                        deepLearn: "netinteg_cabling",
                        content: [
                            { title: "1.1 综合布线系统设计", interviewQuestion: "综合布线六大子系统？工作区·水平干线·管理间·垂直干线·设备间·建筑群——结构化·模块化·标准化。", traceId: "trace_netinteg_design", openmaicId: "netinteg_design" },
                            { title: "1.2 线缆标准与选择", interviewQuestion: "Cat5e和Cat6的区别？Cat5e支持1000Mbps·100MHz带宽；Cat6支持10Gbps(55m内)·250MHz带宽——Cat6抗干扰更强。", traceId: "trace_netinteg_cable", openmaicId: "netinteg_cable" },
                            { title: "1.3 机房建设规范", interviewQuestion: "机房建设三大要素？①供电(UPS双路冗余)②制冷(精密空调恒温恒湿)③防雷接地——可用性≥99.9%。", traceId: "trace_netinteg_datacenter", openmaicId: "netinteg_datacenter" }
                        ]
                    },
                    {
                        title: "2. 服务器管理",
                        topicId: "netinteg_server",
                        deepLearn: "netinteg_server",
                        content: [
                            { title: "2.1 Windows Server配置", interviewQuestion: "Active Directory五大角色？域控·DNS·DHCP·文件服务器·打印服务器——AD是Windows网络管理的核心。", traceId: "trace_netinteg_windows", openmaicId: "netinteg_windows" },
                            { title: "2.2 Linux服务器配置", interviewQuestion: "Linux服务器四大基础服务？SSH(远程管理)·Apache/Nginx(Web)·MySQL(数据库)·iptables/firewalld(防火墙)。", traceId: "trace_netinteg_linux", openmaicId: "netinteg_linux" },
                            { title: "2.3 虚拟化与云管理", interviewQuestion: "VMware ESXi和KVM的区别？ESXi企业级功能完善需付费；KVM开源Linux内核自带——都支持热迁移·快照·高可用。", traceId: "trace_netinteg_vm", openmaicId: "netinteg_vm" }
                        ]
                    }
                ]
            };

            mindmapTreeData.webdev = {
                title: "Web应用开发",
                content: [
                    {
                        title: "1. HTML/CSS",
                        topicId: "webdev_htmlcss",
                        deepLearn: "webdev_htmlcss",
                        content: [
                            { title: "1.1 HTML5语义化标签", interviewQuestion: "HTML5新增了哪些语义化标签？header、nav、main、article、section、aside、footer——替代div+class，提升SEO和可访问性。", traceId: "trace_webdev_html5", openmaicId: "webdev_html5" },
                            { title: "1.2 CSS选择器优先级", interviewQuestion: "CSS选择器优先级怎么计算？!important > 内联(1000) > ID(100) > 类/伪类/属性(10) > 元素/伪元素(1)——权值相加，高者胜。", traceId: "trace_webdev_css_priority", openmaicId: "webdev_css_priority" },
                            { title: "1.3 Flexbox与Grid布局", interviewQuestion: "Flexbox和Grid的区别？Flexbox一维布局（行或列）；Grid二维布局（行和列同时）——Flex适合组件内部，Grid适合页面整体。", traceId: "trace_webdev_flex_grid", openmaicId: "webdev_flex_grid" },
                            { title: "1.4 响应式设计与媒体查询", interviewQuestion: "移动端适配三种方案？①媒体查询@media②rem/vw相对单位③弹性布局Flex——先移动端后桌面端（Mobile First）。", traceId: "trace_webdev_responsive", openmaicId: "webdev_responsive" }
                        ]
                    },
                    {
                        title: "2. JavaScript",
                        topicId: "webdev_js",
                        deepLearn: "webdev_js",
                        content: [
                            { title: "2.1 DOM操作与事件", interviewQuestion: "事件冒泡和事件捕获的区别？冒泡：从目标元素向上传播到根；捕获：从根向下传播到目标——addEventListener第三个参数true=捕获，false=冒泡。", traceId: "trace_webdev_dom", openmaicId: "webdev_dom" },
                            { title: "2.2 ES6+新特性", interviewQuestion: "箭头函数和普通函数的三个区别？①没有自己的this（继承外层）②不能用作构造函数③没有arguments对象——适合回调但不适合对象方法。", traceId: "trace_webdev_es6", openmaicId: "webdev_es6" },
                            { title: "2.3 Ajax与Fetch API", interviewQuestion: "Fetch和XMLHttpRequest的区别？Fetch基于Promise链式调用更简洁；默认不携带cookie需设置credentials；只有网络错误才reject，HTTP错误状态码仍resolve。", traceId: "trace_webdev_ajax", openmaicId: "webdev_ajax" },
                            { title: "2.4 Promise与async/await", interviewQuestion: "async/await比Promise.then()好在哪？同步风格写异步代码——try/catch直接捕获错误——不用层层.then()嵌套——代码可读性大幅提升。", traceId: "trace_webdev_promise", openmaicId: "webdev_promise" }
                        ]
                    },
                    {
                        title: "3. 前端框架",
                        topicId: "webdev_framework",
                        deepLearn: "webdev_framework",
                        content: [
                            { title: "3.1 Vue核心概念", interviewQuestion: "Vue的响应式原理？Object.defineProperty(Vue2)或Proxy(Vue3)劫持数据——数据变化自动更新视图——开发者只需关心数据，不用操作DOM。", traceId: "trace_webdev_vue", openmaicId: "webdev_vue" },
                            { title: "3.2 React核心概念", interviewQuestion: "React的虚拟DOM是什么？JS对象模拟真实DOM树——数据变化→生成新虚拟DOM→Diff比较→最小化更新真实DOM——比直接操作DOM快。", traceId: "trace_webdev_react", openmaicId: "webdev_react" },
                            { title: "3.3 组件化开发思想", interviewQuestion: "组件化的三大好处？①复用（一次开发多处使用）②隔离（组件内部状态独立）③可组合（小组件拼成大页面）——提高开发效率和可维护性。", traceId: "trace_webdev_component", openmaicId: "webdev_component" },
                            { title: "3.4 状态管理与路由", interviewQuestion: "Vuex/Pinia和Vue Router的关系？Vuex管理全局共享数据（用户登录态）；Vue Router管理页面跳转（URL与组件映射）——二者配合构建完整SPA应用。", traceId: "trace_webdev_state_router", openmaicId: "webdev_state_router" }
                        ]
                    },
                    {
                        title: "4. 后端入门",
                        topicId: "webdev_backend",
                        deepLearn: "webdev_backend",
                        content: [
                            { title: "4.1 Node.js与Express", interviewQuestion: "Express中间件是什么？函数(req, res, next)——请求→中间件1→中间件2→路由处理→响应——日志·鉴权·解析·错误处理都靠中间件链。", traceId: "trace_webdev_nodejs", openmaicId: "webdev_nodejs" },
                            { title: "4.2 RESTful API设计", interviewQuestion: "RESTful的五个核心原则？①资源用名词复数(/users)②HTTP方法表示操作(GET查/POST增/PUT改/DELETE删)③状态码语义化(200/201/400/404/500)④无状态⑤版本控制(/api/v1/)。", traceId: "trace_webdev_restful", openmaicId: "webdev_restful" },
                            { title: "4.3 数据库连接（MySQL/MongoDB）", interviewQuestion: "SQL和NoSQL怎么选？SQL(MySQL)适合结构化数据、事务、关联查询；NoSQL(MongoDB)适合非结构化数据、高并发写入、快速迭代——Web应用常用MySQL+Redis组合。", traceId: "trace_webdev_database", openmaicId: "webdev_database" },
                            { title: "4.4 前后端联调与部署", interviewQuestion: "跨域问题怎么解决？①后端设置CORS响应头Access-Control-Allow-Origin②开发环境用Vue/React代理③生产环境用Nginx反向代理——同源策略是浏览器的安全机制。", traceId: "trace_webdev_cors", openmaicId: "webdev_cors" }
                        ]
                    }
                ]
            };

            mindmapTreeData.moral = {
                title: "思想道德与法治",
                content: [
                    {
                        title: "1. 人生观与价值观",
                        topicId: "moral",
                        deepLearn: "moral",
                        content: [
                            { title: "1.1 人的本质", interviewQuestion: "马克思关于人的本质的论断是什么？人的本质是一切社会关系的总和——不是单个抽象物，而是现实的、具体的、社会的人。", traceId: "trace_moral_essence" },
                            { title: "1.2 人生价值", interviewQuestion: "人生价值的评价标准是什么？自我价值与社会价值的统一——个人对社会的贡献越大，人生价值越高。", traceId: "trace_moral_value" },
                            { title: "1.3 理想信念", interviewQuestion: "理想和信念的关系？理想是奋斗目标，信念是精神支柱——信念支撑理想，理想引领方向。", traceId: "trace_moral_ideal" }
                        ]
                    },
                    {
                        title: "2. 道德修养",
                        topicId: "moral",
                        deepLearn: "moral",
                        content: [
                            { title: "2.1 中华传统美德", interviewQuestion: "中华传统美德的核心内容？仁、义、礼、智、信——五常是儒家伦理的核心，修身齐家治国平天下。", traceId: "trace_moral_tradition" },
                            { title: "2.2 职业道德", interviewQuestion: "职业道德的基本要求？爱岗敬业、诚实守信、办事公道、服务群众、奉献社会——从个人到社会的责任链条。", traceId: "trace_moral_professional" },
                            { title: "2.3 社会公德", interviewQuestion: "社会公德的主要内容？文明礼貌、助人为乐、爱护公物、保护环境、遵纪守法——公共生活的基本规范。", traceId: "trace_moral_social" }
                        ]
                    },
                    {
                        title: "3. 法律基础",
                        topicId: "moral",
                        deepLearn: "moral",
                        content: [
                            { title: "3.1 宪法基本概念", interviewQuestion: "宪法的最高法律效力体现在哪里？一切法律不得与宪法抵触；宪法是国家的根本法——规定国家根本制度和公民基本权利。", traceId: "trace_moral_constitution" },
                            { title: "3.2 民法典基本概念", interviewQuestion: "民法典的基本原则？平等、自愿、公平、诚信、公序良俗——被称为社会生活的百科全书。", traceId: "trace_moral_civil_code" },
                            { title: "3.3 刑法常识", interviewQuestion: "犯罪构成的四要件？主体、主观方面、客体、客观方面——四要件同时具备才构成犯罪。", traceId: "trace_moral_criminal" }
                        ]
                    }
                ]
            };

            mindmapTreeData.mao = {
                title: "毛泽东思想和中国特色社会主义理论体系概论",
                content: [
                    {
                        title: "1. 毛泽东思想",
                        topicId: "mao",
                        deepLearn: "mao",
                        content: [
                            { title: "1.1 新民主主义革命理论", interviewQuestion: "新民主主义革命的总路线？无产阶级领导的、人民大众的、反对帝国主义、封建主义和官僚资本主义的革命。", traceId: "trace_mao_new_democracy" },
                            { title: "1.2 社会主义改造理论", interviewQuestion: "三大改造的内容？对农业、手工业、资本主义工商业的社会主义改造——1956年基本完成，确立社会主义制度。", traceId: "trace_mao_transformation" },
                            { title: "1.3 实事求是思想路线", interviewQuestion: "实事求是的内涵？一切从实际出发，理论联系实际，在实践中检验真理和发展真理——毛泽东思想的活的灵魂。", traceId: "trace_mao_seek_truth" }
                        ]
                    },
                    {
                        title: "2. 中国特色社会主义理论",
                        topicId: "mao",
                        deepLearn: "mao",
                        content: [
                            { title: "2.1 邓小平理论", interviewQuestion: "邓小平理论的核心内容？解放思想、实事求是；社会主义本质论；改革开放——发展才是硬道理。", traceId: "trace_mao_deng" },
                            { title: "2.2 三个代表重要思想", interviewQuestion: "三个代表的核心内容？代表中国先进生产力的发展要求、代表先进文化的前进方向、代表最广大人民的根本利益。", traceId: "trace_mao_three_rep" },
                            { title: "2.3 科学发展观", interviewQuestion: "科学发展观的核心是什么？以人为本，全面协调可持续发展——第一要义是发展，核心是以人为本。", traceId: "trace_mao_scientific" }
                        ]
                    }
                ]
            };

            mindmapTreeData.capstone = {
                title: "毕业设计（论文）",
                content: [
                    {
                        title: "1. 选题与开题",
                        topicId: "capstone",
                        deepLearn: "capstone",
                        content: [
                            { title: "1.1 选题原则", interviewQuestion: "毕业设计选题的三个原则？①结合专业方向②具有一定创新性③可行性（时间+技术+资源）——选对题目等于成功一半。", traceId: "trace_capstone_topic" },
                            { title: "1.2 文献综述", interviewQuestion: "文献综述怎么写？按主题分类整理→归纳已有成果→指出不足→引出自己的研究——不是简单罗列，而是批判性总结。", traceId: "trace_capstone_lit_review" },
                            { title: "1.3 技术路线", interviewQuestion: "技术路线图的作用？展示研究方法、步骤和工具——从需求分析→设计→实现→测试→部署，让评审一眼看懂你要做什么。", traceId: "trace_capstone_tech_route" }
                        ]
                    },
                    {
                        title: "2. 系统设计与实现",
                        topicId: "capstone",
                        deepLearn: "capstone",
                        content: [
                            { title: "2.1 系统架构设计", interviewQuestion: "前后端分离架构的优势？前端专注UI展示，后端专注业务逻辑——通过API通信，解耦开发，各自独立部署。", traceId: "trace_capstone_arch" },
                            { title: "2.2 编码规范", interviewQuestion: "代码规范的重要性？统一命名、注释、缩进风格——提升可读性→减少Bug→方便导师审查→体现专业素养。", traceId: "trace_capstone_coding" },
                            { title: "2.3 测试与调试", interviewQuestion: "毕业设计需要哪些测试？单元测试（各模块独立测试）、集成测试（模块联调）、系统测试（完整流程）——bug越早发现成本越低。", traceId: "trace_capstone_testing" }
                        ]
                    },
                    {
                        title: "3. 论文撰写",
                        topicId: "capstone",
                        deepLearn: "capstone",
                        content: [
                            { title: "3.1 论文结构", interviewQuestion: "毕业论文的标准结构？摘要→目录→绪论→相关技术→系统设计→实现→测试→总结→致谢→参考文献——按学校模板排版。", traceId: "trace_capstone_structure" },
                            { title: "3.2 格式规范", interviewQuestion: "论文格式常见扣分点？参考文献格式不统一、图表缺少编号和标题、页码混乱、字体字号不一致——提交前仔细检查排版。", traceId: "trace_capstone_format" },
                            { title: "3.3 答辩准备", interviewQuestion: "答辩PPT怎么做？背景意义→技术路线→核心功能演示→遇到的难点→收获总结——10分钟讲清楚，重点在演示，不要念PPT。", traceId: "trace_capstone_defense" }
                        ]
                    }
                ]
            };

            // ========== 大型数据库应用 ==========
            mindmapTreeData.largedb = {
                title: "大型数据库应用",
                content: [
                    {
                        title: "1. 高级数据库基础",
                        topicId: "largedb_acid",
                        deepLearn: "largedb_acid",
                        content: [
                            { title: "1.1 关系模型与事务ACID", interviewQuestion: "ACID四个字母分别代表什么？Atomicity原子性(要么全做要么全不做)、Consistency一致性(事务前后数据库都满足约束)、Isolation隔离性(并发事务互不干扰)、Durability持久性(提交后永久保存)——银行转账必须满足ACID。", traceId: "trace_largedb_acid", openmaicId: "largedb_acid" },
                            { title: "1.2 Oracle与MySQL架构对比", interviewQuestion: "Oracle和MySQL的核心架构差异？Oracle=进程模型(每连接fork进程)+统一存储引擎+SGA；MySQL=线程模型(轻量)+插件式引擎(InnoDB)+Buffer Pool——Oracle功能全但贵，MySQL性价比高生态繁荣。", traceId: "trace_largedb_arch", openmaicId: "largedb_arch_compare" },
                            { title: "1.3 表分区技术", interviewQuestion: "三种分区方式？RANGE按范围(按时间)→HASH按哈希(均匀分布)→LIST按列表(按地域)——分区裁剪自动跳过无关分区，大表查询从秒级降到毫秒级。", traceId: "trace_largedb_partition", openmaicId: "largedb_partition" },
                            { title: "1.4 物化视图与临时表", interviewQuestion: "物化视图和普通视图的区别？普通视图=保存SQL定义每次计算；物化视图=物理存储查询结果→空间换时间→需刷新(COMPLETE/FAST/ON COMMIT/ON DEMAND)——报表查询秒出。", traceId: "trace_largedb_mview", openmaicId: "largedb_mview" },
                            { title: "1.5 数据库链接与分布式查询", interviewQuestion: "DBLink的作用？跨数据库查询→SELECT * FROM table@remote_db——一条SQL跨越物理边界。注意：远程不是本地，网络有代价，先WHERE过滤再JOIN。", traceId: "trace_largedb_dblink", openmaicId: "largedb_dblink" }
                        ]
                    },
                    {
                        title: "2. 存储过程与触发器",
                        topicId: "largedb_plsql_basics",
                        deepLearn: "largedb_plsql_basics",
                        content: [
                            { title: "2.1 PL/SQL基础", interviewQuestion: "PL/SQL块结构？[DECLARE声明]→BEGIN执行→[EXCEPTION异常]→END——变量+类型+条件+循环+游标→给SQL装上程序大脑，把逻辑写进数据库。", traceId: "trace_largedb_plsql", openmaicId: "largedb_plsql_basics" },
                            { title: "2.2 存储过程的创建与调用", interviewQuestion: "存储过程参数模式？IN(输入)→OUT(输出)→IN OUT(双向)——CREATE OR REPLACE PROCEDURE→预编译+靠近数据→减少网络往返→性能+安全双收。", traceId: "trace_largedb_proc", openmaicId: "largedb_stored_proc" },
                            { title: "2.3 函数的创建与使用", interviewQuestion: "存储过程和函数的区别？过程可以没有返回值→函数必须有RETURN→且可在SQL中直接调用→SELECT func(col) FROM table——过程做业务·函数做计算。", traceId: "trace_largedb_func", openmaicId: "largedb_func" },
                            { title: "2.4 触发器", interviewQuestion: "触发器的三种类型？①DML触发器(INSERT/UPDATE/DELETE)→审计日志②替代触发器INSTEAD OF→让视图可写③系统触发器(DDL/登录)——事件驱动·自动执行。:OLD旧值:NEW新值FOR EACH ROW。", traceId: "trace_largedb_trigger", openmaicId: "largedb_trigger" },
                            { title: "2.5 包与异常处理", interviewQuestion: "Package包的结构？规格(Specification接口声明)+包体(Body具体实现)→模块化封装→信息隐藏→一次加载内存常驻→支持重载Overload→PL/SQL的组织利器。", traceId: "trace_largedb_package", openmaicId: "largedb_package" }
                        ]
                    },
                    {
                        title: "3. SQL性能优化",
                        topicId: "largedb_explain",
                        deepLearn: "largedb_explain",
                        content: [
                            { title: "3.1 执行计划解读", interviewQuestion: "EXPLAIN关键指标？type访问类型最重要(system>const>eq_ref>ref>range>index>ALL)→ALL全表扫描最差至少到range→key实际使用的索引→rows扫描行数越小越好→Extra额外信息(Using index覆盖索引最优·Using filesort文件排序差·Using temporary临时表最差)。", traceId: "trace_largedb_explain", openmaicId: "largedb_explain" },
                            { title: "3.2 索引优化", interviewQuestion: "索引失效的常见原因？①列函数WHERE UPPER(col)②隐式类型转换③LIKE'%abc'前导模糊④OR连接多个条件——建对索引=查询从秒级到毫秒级。B+树=主力·位图=低基数·函数索引=解决列函数失效。", traceId: "trace_largedb_index", openmaicId: "largedb_index_opt" },
                            { title: "3.3 SQL语句优化", interviewQuestion: "SQL优化核心原则？①减少扫描量(WHERE早过滤)②避免索引失效(列函数·隐式转换)③减少数据传输(SELECT具体列不用*)④合理JOIN(小表驱动大表)——写法不同·性能差异可达万倍。", traceId: "trace_largedb_tuning", openmaicId: "largedb_sql_tuning" }
                        ]
                    }
                ]
            };

            // ========== 新技术专题 ==========
            mindmapTreeData.newtech = {
                title: "新技术专题",
                content: [
                    {
                        title: "1. 区块链技术",
                        topicId: "newtech_blockchain_basics",
                        deepLearn: "newtech_blockchain_basics",
                        content: [
                            { title: "1.1 区块链基本原理", interviewQuestion: "区块链三大核心要素？①分布式账本(全网节点保存完整副本)②共识机制(PoW算力竞争·PoS质押投票)③哈希链(SHA-256·每个区块包含前一区块哈希·不可断裂)——去中心化=不信任任何人·只信任数学和代码。", traceId: "trace_newtech_blockchain", openmaicId: "newtech_blockchain_basics" },
                            { title: "1.2 比特币与以太坊", interviewQuestion: "比特币和以太坊的核心区别？比特币=数字黄金(价值存储·总量2100万·PoW保守稳定)；以太坊=世界计算机(智能合约平台·PoS节能99.9%·DeFi+NFT+DAO生态繁荣)——两者不是对手·是Web3基础设施的不同层级。", traceId: "trace_newtech_btc_eth", openmaicId: "newtech_btc_vs_eth" },
                            { title: "1.3 智能合约与DApp", interviewQuestion: "智能合约是什么？运行在区块链上的程序→代码即法律Code is Law→一旦部署不可修改→Solidity语言编写→Gas费防止无限循环——写合约如写法律·部署后万劫不复·多测试多审计。", traceId: "trace_newtech_smart_contract", openmaicId: "newtech_smart_contract" },
                            { title: "1.4 NFT与数字资产", interviewQuestion: "NFT的本质价值？非同质化代币ERC-721→数字所有权证书→三重价值：①可验证稀缺性②可验证所有权+历史(全透明)③版税机制(每次转售原创作者自动收入)——右键保存的是副本·NFT是房产证。", traceId: "trace_newtech_nft", openmaicId: "newtech_nft" },
                            { title: "1.5 DAO去中心化自治组织", interviewQuestion: "DAO和传统公司的区别？DAO=没有CEO·代币投票·智能合约自动执行·全链透明·全球无国界；传统公司=金字塔管理·私人账本·法律实体。挑战：法律地位·效率·安全·鲸鱼问题——不是替代·是融合。", traceId: "trace_newtech_dao", openmaicId: "newtech_dao" }
                        ]
                    },
                    {
                        title: "2. 量子计算",
                        topicId: "newtech_quantum_basics",
                        deepLearn: "newtech_quantum_basics",
                        content: [
                            { title: "2.1 量子比特与叠加态", interviewQuestion: "量子比特和经典比特的本质区别？经典比特=0或1二选一；量子比特=叠加态α|0⟩+β|1⟩同时包含无穷多种可能→n个量子比特=同时表示2^n个状态→指数级并行空间→解决经典计算机做不了的事。", traceId: "trace_newtech_qubit", openmaicId: "newtech_quantum_basics" },
                            { title: "2.2 量子纠缠", interviewQuestion: "量子纠缠是什么？两个量子比特处于不可分割的整体态→贝尔态(|00⟩+|11⟩)/√2→测量第一个·第二个瞬间确定·无论相隔多远→2022诺贝尔物理学奖——纠缠≠超光速通信·是超距关联。", traceId: "trace_newtech_entanglement", openmaicId: "newtech_quantum_basics" },
                            { title: "2.3 量子算法入门", interviewQuestion: "量子计算三大里程碑算法？①Shor算法(大数分解→威胁RSA加密)②Grover算法(无序搜索→O(√N)比经典O(N)快平方倍)③HHL算法(解线性方程组→指数加速)——量子计算机还没成熟·但算法已经准备好了。", traceId: "trace_newtech_quantum_algo", openmaicId: "newtech_quantum_basics" }
                        ]
                    }
                ]
            };
