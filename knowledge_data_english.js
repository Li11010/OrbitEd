var knowledgeDataEnglish = {

// ==================== 大学英语I - 听力理解 ====================
eng1_listening: {
  title: '听力理解', icon: '🎧', course: '大学英语I', courseId: 'eng1', courseType: 'language',
  desc: '英语听力是语言输入的核心通道。大学英语听力考试涵盖短对话、长对话、短文理解三大题型，核心能力是关键词捕捉、说话人态度推断和逻辑转折识别。',
  summaryCard: '听力=关键词捕捉+逻辑推理+快速反应。不要试图听懂每一个词，抓住说话人的意图（agree/disagree/suggest/reject）和转折词（but/however/actually）后的信息才是答案所在。',
  learningPurpose: '一句话本质：听力不是翻译成中文再理解，而是直接用英语思维抓取信息。\n场景例子：四六级听力占35%分值（248.5分）。听懂校园对话、讲座摘要、新闻报道是学术和职场的基本要求。',
  keyPoints: [
    {id:'eng1_listen_short', title:'短对话场景', desc:'短对话1-2回合，考点在第二人态度转折。技巧：but/however后是答案；why not/let\'s是建议；I wish/I\'d love to but=无法做到。场景覆盖校园(选课/图书馆/考试)、日常(点餐/购物/问路)、工作(会议/面试/请假)。'},
    {id:'eng1_listen_long', title:'长对话场景', desc:'长对话6-8回合，2-3个问题。技巧：第1题答案在前3句；中间题=细节定位(时间/地点/原因)；最后1题=总结/建议。注意男女声交替对应不同考点。'},
    {id:'eng1_listen_passage', title:'短文听力场景', desc:'短文200-250词，3-4个问题。结构=主题句→细节→结论。答案分布均匀(开头/中间/结尾各1题)。注意信号词：first/of course/however/for example/in conclusion。'},
    {id:'eng1_listen_keywords', title:'听力关键词捕捉技巧', desc:'5类信号词：①转折类(but/however/actually/on the contrary)=答案所在 ②因果类(because/so/therefore/the reason why)=原因题答案 ③建议类(why not/you\'d better/how about)=建议题答案 ④强调类(the most important/especially/in particular)=主旨题答案 ⑤否定类(never/hardly/rarely/fail to)=排除干扰项。'}
  ],
  sceneCards: [
    {
      sceneName: '图书馆借书',
      sceneDialog: `A: Excuse me, I'm looking for this book "Introduction to Psychology".
B: Let me check... I'm sorry, it has been borrowed by another student.
A: Oh, that's too bad. When will it be returned?
B: It should be back by next Monday.
A: Can I reserve it then?
B: Sure, I'll put it on hold for you. You'll get an email when it's available.

A: 打扰一下，我想找这本《心理学导论》。
B: 我查一下……抱歉，这本书已经被另一个学生借走了。
A: 哦，太可惜了。什么时候能还回来？
B: 应该下周一之前能还回来。
A: 那我能预约吗？
B: 当然，我帮你保留。书回来后你会收到邮件通知。`,
      keyStructures: [
        {structure:'It has been borrowed by another student.', explanation:'现在完成时的被动语态(has been+过去分词)，表示"书已被借走"且结果持续到现在。'},
        {structure:'When will it be returned?', explanation:'一般将来时的被动语态(will be+过去分词)。问"什么时候会被还回来"——图书馆场景极高频。'},
        {structure:"I'll put it on hold for you.", explanation:'put...on hold=固定搭配=为某人保留某物。I\'ll=I will=一般将来时，图书馆承诺动作。'}
      ],
      sceneVocabulary: [
        {word:'borrow', phonetic:'/ˈbɒrəʊ/', meaning:'借入（从别人那里借来）'},
        {word:'return', phonetic:'/rɪˈtɜːn/', meaning:'归还，返回'},
        {word:'reserve', phonetic:'/rɪˈzɜːv/', meaning:'预约，保留'},
        {word:'put on hold', phonetic:'', meaning:'保留，暂扣（图书馆术语）'},
        {word:'available', phonetic:'/əˈveɪləbl/', meaning:'可用的，可获得的'}
      ],
      sceneNotes: '在国外图书馆，如果书被借走了，你可以要求 librarian 帮你 place a hold，书还回来后图书馆会邮件通知你。这个词组在客服场景也很常见（put your call on hold=请不要挂断）。'
    },
    {
      sceneName: '机场接人',
      sceneDialog: `A: Hey, I just landed. Where should I meet you?
B: I'm at the arrivals gate, holding a sign with your name on it.
A: Great! I'm heading to baggage claim now. Should only take about 15 minutes.
B: No rush. By the way, how was the flight?
A: Not bad. A bit of turbulence over the ocean, but otherwise smooth.
B: Glad to hear that. Oh, one thing — I parked in the short-term lot, so we should probably head out within 30 minutes.

A: 嗨，我刚刚落地，去哪找你？
B: 我在到达口，举着写你名字的牌子。
A: 太好了！我现在去取行李，大概15分钟。
B: 不急。对了，飞行怎样？
A: 还行。海上有点颠簸，其他还好。
B: 那就好。对了——我停在短期停车场，30分钟内得出去了。`,
      keyStructures: [
        {structure:'I just landed.', explanation:'just+过去式=刚刚发生的动作。just landed=刚落地=现在完成时可替换I have just landed。口语中过去式更自然。'},
        {structure:'Where should I meet you?', explanation:'should=应该。比Where will I meet you更礼貌委婉。英国英语常用shall I...?'},
        {structure:'I parked in the short-term lot.', explanation:'park=停车(动词)。short-term lot=短期停车场。lot=美式英语停车场(英式car park)。'}
      ],
      sceneVocabulary: [
        {word:'land', phonetic:'/lænd/', meaning:'着陆，落地'},
        {word:'arrivals gate', phonetic:'', meaning:'到达口'},
        {word:'baggage claim', phonetic:'', meaning:'行李领取处'},
        {word:'turbulence', phonetic:'/ˈtɜːbjələns/', meaning:'气流颠簸'},
        {word:'short-term lot', phonetic:'', meaning:'短期停车场'},
        {word:'smooth', phonetic:'/smuːð/', meaning:'顺利的，平稳的'}
      ],
      sceneNotes: '美国机场接人：arrivals是到达层，departures是出发层。短期停车场通常前30分钟免费（the first 30 minutes are free）。如果是LAX/JFK这种大机场建议去cell phone waiting lot（免费等待区）等电话再开过去。'
    },
    {
      sceneName: '课堂讨论——苏格拉底式提问',
      sceneDialog: `A: Professor, I'm confused about the concept of cognitive dissonance.
Prof: That's a great question. Let me ask you this instead: have you ever done something that went against your beliefs?
A: Um... yeah, I guess. Like, I know smoking is bad, but I still do it sometimes.
Prof: Exactly! And how did that make you feel?
A: Kind of uncomfortable? Like I was making excuses to myself.
Prof: That uncomfortable feeling — that's cognitive dissonance. Your actions don't match your beliefs, so your brain creates justifications to reduce the discomfort.

A: 教授，我对认知失调这个概念有点困惑。
Prof: 好问题。我问你：你有没有做过与自己信念相违背的事？
A: 嗯……有吧。比如明知抽烟不好但有时候还是抽。
Prof: 正是！那时候你什么感觉？
A: 有点不舒服？好像自己在给自己找借口。
Prof: 那种不舒服的感觉——就是认知失调。你的行为和信念不匹配，大脑就创造理由来减少不适感。`,
      keyStructures: [
        {structure:"I'm confused about...", explanation:"be confused about=对……困惑。比I don't understand更礼貌学术，表示\"我没跟上\"而非\"你讲得不好\"。"},
        {structure:'Have you ever done something that...', explanation:'现在完成时have you ever=你曾经做过……吗。that引导定语从句修饰something。'},
        {structure:"That uncomfortable feeling — that's cognitive dissonance.", explanation:"破折号=口语停顿强调。that's=that is。教授用学生原词(feeling)回指建立理解连接。"}
      ],
      sceneVocabulary: [
        {word:'cognitive dissonance', phonetic:'/ˈkɒɡnətɪv ˈdɪsənəns/', meaning:'认知失调'},
        {word:'go against', phonetic:'', meaning:'违背，与……相反'},
        {word:'make excuses', phonetic:'', meaning:'找借口'},
        {word:'justification', phonetic:'/ˌdʒʌstɪfɪˈkeɪʃn/', meaning:'合理化理由'},
        {word:'discomfort', phonetic:'/dɪsˈkʌmfət/', meaning:'不适感'}
      ],
      sceneNotes: '苏格拉底式教学法(Socratic method)=不直接给答案而是用追问引导思考。美国大学seminar常用——教授追问Why/How/What if让你自己找到答案。听到professor反问时别慌——不是质疑你，是在帮你深化思考。'
    }
  ],
  commonMistakes: [
    {mistake:'听不懂就说What?反复问', correction:'没听清用Could you say that again?或Sorry, I didn\'t catch that.比What礼貌十倍。更好是复述你没听清部分让对方补关键词：You mentioned...could you elaborate on that?'},
    {mistake:'边听边在心里翻译成中文', correction:'翻译速度远远跟不上语速(正常英语120-150词/分=每秒2-3词)。训练方法：影子跟读(shadowing)——延迟0.5秒跟着读不求理解，断开翻译依赖。'},
    {mistake:'记笔记试图写完整句子', correction:'听力笔记只记关键词：名词(人名/地点/事物)+动词(动作/变化)+数字(时间/数量/百分比)。符号缩写：increase=↑ decrease=↓ because=∵ therefore=∴。'}
  ],
  examTips: [
    {tip:'短对话：答案90%在第二个说话人', detail:'第一句设场景，第二句做回应——考点在第二人的态度(同意/反对/建议/惊讶)。听到but/however/actually立刻精神——答案紧跟在后面。'},
    {tip:'长对话：第1题答案在前3句', detail:'开头寒暄后马上进入主题(first question=main topic)。第2题=中间细节(what time/where/how much)。最后1题=what will they do next(下一步行动)。'},
    {tip:'短文：注意序数词=考点分布', detail:'first/one=第1题答案。second/another=第2题。finally/in conclusion=最后1题。听到序数词切换注意力=下一题来了。'}
  ],
  selfTestQuestions: [
    {question:'What does the librarian mean by "I\'ll put it on hold for you"?', options:['A. She will buy the book','B. She will reserve the book','C. She will return the book','D. She will borrow from another library'], answer:'B', explanation:'put on hold=图书馆术语为某人保留/预约。书还回来后系统为该学生保留一段时间。'},
    {question:'According to the airport dialogue, how long can the woman park for free?', options:['A. 20 minutes','B. 15 minutes','C. 30 minutes','D. 60 minutes'], answer:'C', explanation:'男士说the first 30 minutes are free in the short-term parking lot。注意别和the flight landed 20 minutes ago混淆——这是干扰项。'},
    {question:"What is the professor's teaching style in the discussion?", options:['A. Directly gives answers','B. Asks follow-up questions to guide thinking','C. Lets students read silently','D. Only lectures'], answer:'B', explanation:'教授追问Would you say...?引导深入思考——典型苏格拉底式提问教学法。不是给答案而是让学生自己发现。'}
  ]
},

// ==================== 大学英语I - 阅读理解 ====================
eng1_reading: {
  title: '阅读理解', icon: '📖', course: '大学英语I', courseId: 'eng1', courseType: 'language',
  desc: '阅读理解是大学英语考试的重头戏（占35%分值）。掌握快速定位→精读理解→推理判断的三步法，告别逐词逐句翻译的误区。',
  summaryCard: '阅读=skimming(略读找主旨)+scanning(扫读找细节)+inferring(推理判断)。先看题目再读文章（带着问题找答案），每篇文章不要超过10分钟（仔细阅读8-10分钟，快速阅读5-7分钟）。',
  learningPurpose: '一句话本质：阅读不是逐词翻译，而是用题目关键词定位原文然后对照选项。\n场景例子：四六级仔细阅读每题2分共50分——靠定位能拿40+。学术论文阅读同样靠abstract→conclusion→key findings的定位法。',
  keyPoints: [
    {id:'eng1_read_fast', title:'快速阅读场景', desc:'长篇匹配题（1000+词，10段配10题）。核心技巧：先看10个题干划关键词(人名/数字/专有名词)→快速扫读每段首尾句→匹配关键词。不求看懂每句话，能定位即可。'},
    {id:'eng1_read_deep', title:'深度阅读场景', desc:'2篇短文各5题。三步法：①读题干→②定位原文对应句→③对照选项找同义改写。80%题目按段落顺序出题，找不到答案时检查上下2句。'},
    {id:'eng1_read_guess', title:'猜词策略', desc:'遇到生词别慌——上下文会解释。5种猜词线索：①同位语(..., or ...,)=下定义 ②定语从句(which means...)=解释 ③举例(for example/ such as)=具体说明 ④对比转折(but/while)=反义线索 ⑤词根词缀(un-/re-/tion)=构词法推断。'},
    {id:'eng1_read_long', title:'长难句分析', desc:'长难句=主干+修饰。步骤：①找主谓宾(去掉介词短语/从句/插入语) ②找连接词确定从句类型(that/who=定语从句 when/because=状语从句) ③逐层还原修饰关系。技巧：看到逗号后-ing形式=伴随状语。'}
  ],
  sceneCards: [
    {
      sceneName: '快速扫读——学术论文摘要',
      sceneDialog: `[教授展示一篇论文摘要：]

This study investigates the impact of social media usage on college students' academic performance. A survey of 500 undergraduates at three universities revealed that students who spent more than 3 hours daily on social media scored 15% lower on average in exams compared to those who spent less than 1 hour. However, the study also found that using social media for academic purposes — such as joining study groups or following educational content — had a positive correlation with grades. The results suggest that it is not social media per se that harms academic performance, but rather the type and purpose of usage.

你现在有60秒，找出：
1. 研究对象是谁？
2. 核心发现是什么？
3. 转折(however)后说了什么？

——倒计时开始——`,
      keyStructures: [
        {structure:'This study investigates the impact of A on B.', explanation:'学术论文标准开头句型。investigates=调查研究，impact of A on B=A对B的影响。记住这个模板=学术阅读快速定位研究对象。'},
        {structure:'Students who spent more than...scored 15% lower compared to those who...', explanation:'比较级结构：A scored...lower...compared to B。who引导两个定语从句分别修饰两组学生。15% lower=15%更低。'},
        {structure:'It is not...per se..., but rather...', explanation:'per se=拉丁语=本身/本质上。not A per se, but rather B=不是A本身的问题，而是B。学术写作高频转折句型。'}
      ],
      sceneVocabulary: [
        {word:'investigate', phonetic:'/ɪnˈvestɪɡeɪt/', meaning:'调查，研究'},
        {word:'undergraduate', phonetic:'/ˌʌndəˈɡrædʒuət/', meaning:'本科生'},
        {word:'correlation', phonetic:'/ˌkɒrəˈleɪʃn/', meaning:'相关性'},
        {word:'per se', phonetic:'/ˌpɜː ˈseɪ/', meaning:'本身，本质上（拉丁语）'},
        {word:'reveal', phonetic:'/rɪˈviːl/', meaning:'揭示，显示'},
        {word:'suggest', phonetic:'/səˈdʒest/', meaning:'表明，暗示（学术用法≠建议）'}
      ],
      sceneNotes: '学术阅读本质就是skim-scan-synthesize三步。Skim=看标题↗摘要↗结论知道在说什么。Scan=带着问题关键词扫正文定位答案。Synthesize=综合分析几处信息得出答案。不要从头读到尾！'
    },
    {
      sceneName: '长难句突破——从句嵌套',
      sceneDialog: `[拆解这个长难句：]

The professor, who had been teaching at the university for over twenty years and whose research on climate change had been widely recognized, announced that the course, which had originally been scheduled for the spring semester, would be moved to the fall due to the unexpected renovation of the main lecture hall.

步骤①：找主干
→ The professor...announced that the course...would be moved...

步骤②：识别修饰成分
-who had been teaching...=定语从句修饰professor
-whose research...=定语从句修饰professor
-which had originally been...=定语从句修饰the course
-due to...=原因状语

步骤③：还原语意
"那位教了20多年书、气候变化研究广受认可的教授宣布，原定春季的课程因主报告厅意外翻修将移至秋季。"`,
      keyStructures: [
        {structure:'The professor, who..., and whose..., announced that...', explanation:'主语+两个并列定语从句(who... and whose...)+谓语announced+that宾语从句。两个定语从句用and连接，插入在两个逗号之间。'},
        {structure:'the course, which..., would be moved to...', explanation:'先行词the course+非限制性定语从句which...修饰+谓语would be moved。which前的逗号=非限制性=补充信息(去掉句子仍完整)。'},
        {structure:'due to the unexpected renovation of...', explanation:'due to=因为/由于(介词短语作原因状语)。unexpected=意外的(前缀un-表否定)。renovation=翻修/装修。'}
      ],
      sceneVocabulary: [
        {word:'schedule', phonetic:'/ˈʃedjuːl/', meaning:'安排，排定（英式发音）'},
        {word:'renovation', phonetic:'/ˌrenəˈveɪʃn/', meaning:'翻修，整修'},
        {word:'widely recognized', phonetic:'', meaning:'广受认可的'},
        {word:'originally', phonetic:'/əˈrɪdʒənəli/', meaning:'最初，原本'},
        {word:'semester', phonetic:'/sɪˈmestə(r)/', meaning:'学期（美式说法，英式用term）'}
      ],
      sceneNotes: '长难句=主干套修饰。核心技巧：①忽略逗号中间的内容先读主谓宾 ②抓住连接词(that/which/who/whose/when/because)判断从句类型 ③像剥洋葱一样逐层还原。每天精拆3个长难句坚持一个月=质变。'
    }
  ],
  commonMistakes: [
    {mistake:'逐词逐句读，不认识的词就卡住', correction:'遇到生词跳过——80%的生词不影响答题。先判断词性（名词/动词/形容词）→看上下文逻辑线索→猜大意即可。实在猜不出就忽略，不要因小失大。'},
    {mistake:'凭常识选答案，不看原文', correction:'阅读题=原文说了什么≠你觉得什么对。每个选项必须在原文找到对应句，找不到对应句的选项=错误。同义改写（paraphrase）是正确答案的核心特征。'},
    {mistake:'选项有原词就选', correction:'正确答案往往是同义改写，不是原词复现。有原词的选项往往是陷阱——出题人故意用原词误导定位错误的考生。'}
  ],
  examTips: [
    {tip:'仔细阅读：题干关键词=定位锚点', detail:'每个题干至少2个关键词（人名/数字/专有名词最高效）。原文定位关键词→读该句及上下1句→对照选项找同义改写。80%题目按段落顺序。'},
    {tip:'快速阅读：不用看懂每句话', detail:'10题配10段=1段1题。先看10个题干划关键词→带着关键词扫段落。匹配标志=同义改写或原词复现。5分钟扫完10段=及格。'},
    {tip:'选词填空：先标词性再填空', detail:'15选10=先标每个词的词性(n./v./adj./adv.)。通读全文判断每个空的词性→排除法缩小范围→根据语义定答案。副词(-ly结尾)最容易识别。'}
  ],
  selfTestQuestions: [
    {question:'According to the abstract, what is the key factor affecting academic performance?', options:['A. Total time spent online','B. Type and purpose of social media usage','C. Number of social media accounts','D. Major of the student'], answer:'B', explanation:'原文说it is not social media per se...but rather the type and purpose of usage。per se=本身，即关键不是用不用社交媒体，而是用社交媒体的方式和目的。'},
    {question:'How many students participated in the survey?', options:['A. 300','B. 400','C. 500','D. 600'], answer:'C', explanation:'原文A survey of 500 undergraduates。定位数字题最简单——直接用500扫。'},
    {question:'In the long sentence, why was the course moved to the fall?', options:['A. Professor schedule conflict','B. Students requested it','C. Main lecture hall renovation','D. Weather conditions'], answer:'C', explanation:'原文due to the unexpected renovation of the main lecture hall。due to=因为，renovation=翻修。'}
  ]
},

// ==================== 大学英语I - 写作基础 ====================
eng1_writing: {
  title: '写作基础', icon: '✍️', course: '大学英语I', courseId: 'eng1', courseType: 'language',
  desc: '从段落结构到完整短文，掌握英语写作的基本框架和常用句型。告别"想到什么写什么"，学会用模板高效组织思路。',
  summaryCard: '英语写作=观点明确+结构清晰+语言多样。一个段落=主题句(topic sentence)+支撑句(supporting sentences)+结论句(concluding sentence)。全文=引言段+2-3个主体段+结论段。模板不是死记硬背，是思路框架。',
  learningPurpose: '一句话本质：英语写作是结构化表达，不是文采展示。先用简单句说清楚，再用连接词串起来，最后换几个高级表达就够了。\n场景例子：四级作文120-180词30分钟=构思3分钟+写作25分钟+检查2分钟。六级作文150-200词同样节奏。',
  keyPoints: [
    {id:'eng1_write_structure', title:'段落结构模板', desc:'汉堡包结构：①主题句(Topic Sentence)=本段核心观点 ②支撑句1-3(Supporting Sentences)=事实/例子/数据/原因 ③结论句(Concluding Sentence)=回扣主题或过渡。每个段落150词左右，太长=主题不聚焦。'},
    {id:'eng1_write_topic', title:'主题句写法', desc:'主题句=段落第一句=本段地图。三要素：①明确观点(不是事实陈述) ②限定范围(不是泛泛而谈) ③引发下文(让读者想知道为什么/怎么)。错误示范：Social media is popular. →正确：Social media has fundamentally changed how young people form and maintain friendships.'},
    {id:'eng1_write_format', title:'应用文格式', desc:'书信/邮件/通知/倡议书=英语应用文四大类。格式要点：称呼(Dear...)+正文+结尾敬语(Sincerely/Yours faithfully)+署名。书信必背：I am writing to.../I would appreciate it if.../I am looking forward to your reply.'},
    {id:'eng1_write_patterns', title:'常见句型模板', desc:'背10个万能句型覆盖80%写作场景：①引入观点=It is widely believed that... ②表达原因=There are several reasons why... ③举例=For instance/To illustrate... ④对比=On the one hand...on the other hand... ⑤结论=In conclusion/To sum up... ⑥建议=It is advisable that...'}
  ],
  sceneCards: [
    {
      sceneName: '写作课——从0到1构建段落',
      sceneDialog: `[老师在白板上写了一个作文题目：Should college students take part-time jobs?]

Teacher: Alright, let's build a body paragraph together. Topic sentence first — what's your position?

Student A: I think part-time jobs are good for students.

Teacher: Too vague. Make it specific. "Good" in what way?

Student A: Um... they help students gain work experience?

Teacher: Better! Now make it a complete topic sentence with a clear argument.

Student A: Taking part-time jobs allows college students to gain valuable work experience that cannot be learned in the classroom.

Teacher: Excellent! Now support it. Give me one concrete example.

Student B: A student working as a barista learns customer service, time management, and teamwork — skills that lectures simply can't teach.

Teacher: Perfect. Now a concluding sentence that wraps it up.

Student C: Therefore, the practical skills acquired through part-time employment complement academic learning and better prepare students for their future careers.

Teacher: Beautiful! You've just built a perfect 3-sentence paragraph: Topic → Support → Conclusion.`,
      keyStructures: [
        {structure:'allows...to gain...that cannot be learned in...', explanation:'allows A to do B=使A能够做B。that cannot be learned in...=定语从句修饰experience，强调独特性——课堂上学不到的。'},
        {structure:'skills that lectures simply can\'t teach', explanation:'simply=副词加重语气=根本/完全。that lectures can\'t teach=定语从句修饰skills。口语化对比使论证有力。'},
        {structure:'Therefore, the...acquired through...complement...and better prepare...for...', explanation:'Therefore=因此(结论句信号词)。acquired through=过去分词作后置定语=通过……获得的。complement=补充/互补(不是compliment=赞美)。'}
      ],
      sceneVocabulary: [
        {word:'vague', phonetic:'/veɪɡ/', meaning:'模糊的，不明确的'},
        {word:'concrete', phonetic:'/ˈkɒŋkriːt/', meaning:'具体的，确实的'},
        {word:'acquire', phonetic:'/əˈkwaɪə(r)/', meaning:'获得，习得'},
        {word:'complement', phonetic:'/ˈkɒmplɪment/', meaning:'补充，互补'},
        {word:'barista', phonetic:'/bəˈriːstə/', meaning:'咖啡师'},
        {word:'wrap up', phonetic:'', meaning:'总结，收尾（口语）'}
      ],
      sceneNotes: '英语写作段落像汉堡：顶层面包=主题句(告诉读者这段要说什么)→中间肉饼=支撑句(事实/例子/数据证明观点)→底层面包=结论句(总结本段或过渡到下一段)。没有主题句的段落=没有地图的旅程。没有支撑句的段落=空洞无物。'
    },
    {
      sceneName: '应用文实战——写一封申请邮件',
      sceneDialog: `[场景：作为大一新生，想申请加入学校的英语辩论社(English Debate Society)]

你需要写一封正式的申请邮件(150词左右)：

Dear President of the English Debate Society,

I am writing to express my keen interest in joining the English Debate Society. I am a freshman majoring in Business English, and I have been passionate about public speaking and critical thinking since high school.

During high school, I served as the captain of our school's debate team and led our team to win the city-level competition in 2023. I believe that my experience in constructing logical arguments and delivering persuasive speeches would allow me to contribute meaningfully to your society. Moreover, I am eager to improve my English fluency and learn from more experienced debaters.

I would be grateful if you could inform me about the application process and any upcoming recruitment events. I am available for an interview at your convenience.

Thank you for considering my application. I look forward to hearing from you.

Sincerely,
Li Ming`,
      keyStructures: [
        {structure:"I am writing to express my keen interest in...", explanation:'正式申请信万能开头。keen interest=浓厚兴趣(keen比strong更书面)。I am writing to...=我写此信是为了……(比I want to正式)。'},
        {structure:'I would be grateful if you could...', explanation:'委婉请求=我会非常感激如果您能……。比Please tell me礼貌许多。正式书信必背句型。'},
        {structure:'I look forward to hearing from you.', explanation:'期待您的回复。look forward to+doing(不是to do)=固定搭配。正式书信的标准结尾句。'}
      ],
      sceneVocabulary: [
        {word:'keen', phonetic:'/kiːn/', meaning:'热切的，浓厚的'},
        {word:'passionate about', phonetic:'', meaning:'对……有热情'},
        {word:'construct', phonetic:'/kənˈstrʌkt/', meaning:'构建（论点/论据）'},
        {word:'persuasive', phonetic:'/pəˈsweɪsɪv/', meaning:'有说服力的'},
        {word:'contribute to', phonetic:'', meaning:'为……做贡献'},
        {word:'at your convenience', phonetic:'', meaning:'在你方便的时候'}
      ],
      sceneNotes: '英文邮件格式：①称呼(Dear+头衔+姓) ②自我介绍1-2句 ③正文目的+理由 ④请求或期待 ⑤结尾感谢 ⑥敬语+署名。注意：Yours sincerely用于知道收信人姓名，Yours faithfully用于不知道姓名(Dear Sir/Madam)。'
    }
  ],
  commonMistakes: [
    {mistake:'用口语化表达写书面作文', correction:'书面语≠口语。避免：lots of→many/a great number of / kids→children/teenagers / get→obtain/acquire / big→significant/substantial / good→beneficial/advantageous。'},
    {mistake:'一段写到底不分段', correction:'英语写作=1段1个核心观点。引言段50-60词/主体段80-100词/结论段40-50词。段落之间空一行或用首行缩进。不换段=逻辑混乱。'},
    {mistake:'滥用连接词凑字数', correction:'Firstly, Secondly, Finally, In conclusion每次必用=模板痕迹太重。换着用：To begin with/Moreover/Furthermore/In addition/Consequently/As a result/Ultimately。each paragraph只用1-2个连接词。'}
  ],
  examTips: [
    {tip:'30分钟作文黄金分配：3+25+2', detail:'前3分钟审题列提纲（观点+2-3个论点+关键词）→25分钟写作（引言5分钟/主体段各8分钟/结论4分钟）→最后2分钟检查（拼写/语法/时态一致性）。'},
    {tip:'拿分关键：结构完整>语言华丽', detail:'评分标准=内容完整(40%)+结构清晰(30%)+语言准确(20%)+词汇丰富(10%)。没写完扣分远多于词汇简单。宁可简单句写完也别追求高级句型写不完。'},
    {tip:'万能开头结尾模板背到烂熟', detail:'开头：In recent years, the issue of...has aroused wide concern. / 结尾：From what has been discussed above, we may safely draw the conclusion that...。考场不需要创新——模板默写出来就是分。'}
  ],
  selfTestQuestions: [
    {question:'What is the first sentence of a body paragraph called?', options:['A. Concluding sentence','B. Topic sentence','C. Supporting sentence','D. Thesis statement'], answer:'B', explanation:'主题句(topic sentence)是主体段的第一句，概括全段核心观点。Thesis statement是全文的主旨句，放引言段末尾。'},
    {question:'Which closing is appropriate when you know the recipient\'s name?', options:['A. Yours faithfully','B. Yours sincerely','C. Best wishes','D. Kind regards'], answer:'B', explanation:'知道姓名用Yours sincerely，不知道(Dear Sir/Madam)用Yours faithfully。这是英式书信基本礼仪。'},
    {question:'What does "complement" mean in the writing context?', options:['A. To praise someone','B. To make complete or enhance','C. To compete with','D. To replace'], answer:'B', explanation:'complement=补充/互补使完整。注意区分compliment(n./v.=赞美)——拼写只差一个字母但意思完全不同。'}
  ]
},

// ==================== 大学英语I - 词汇与语法 ====================
eng1_vocab: {
  title: '词汇与语法', icon: '📝', course: '大学英语I', courseId: 'eng1', courseType: 'language',
  desc: '词汇和语法是英语的骨架——词汇决定"说什么"，语法决定"怎么说对"。高频场景词汇+四大语法模块系统复习，打好语言基础。',
  summaryCard: '词汇=高频优先+场景记忆（不要按字母表背单词）。语法=时态(时间轴思维)+从句(连接词思维)+非谓语(省略思维)。每天30个高频词+1个语法点+5个例句=一个月词汇量暴涨至5000+。',
  learningPurpose: '一句话本质：单词不是背字母组合，是场景里的声音和画面。看到apple应该想到🍎不是"苹果"两个汉字。\n场景例子：四级词汇量要求4500词=高中3500+大学新增1000。高频词背熟比生僻词碰运气更有效。',
  keyPoints: [
    {id:'eng1_vocab_highfreq', title:'高频场景词汇', desc:'按场景分类记忆效率最高：校园场景(academic/discipline/curriculum/scholarship/seminar)、职场场景(deadline/application/interview/salary/colleague)、生活场景(grocery/commute/laundry/recipe/renovation)。每个场景背20-30个核心词。'},
    {id:'eng1_vocab_tense', title:'基本时态复习', desc:'英文16种时态，考试只需6种：①一般现在时(do/does)=习惯/事实 ②一般过去时(did)=过去完成动作 ③现在完成时(have done)=过去动作影响现在 ④一般将来时(will do)=预测/意愿 ⑤现在进行时(am doing)=此刻正在进行 ⑥过去进行时(was doing)=过去某刻在进行。'},
    {id:'eng1_vocab_clause', title:'从句入门', desc:'三大从句一张表：①名词性从句(that/what/whether引导=作主/宾/表/同位语) ②定语从句(who/which/that=修饰名词) ③状语从句(when/because/if/although=修饰动词/整个句子)。核心：连接词=从句的身份证，看到它就知从句类型。'},
    {id:'eng1_vocab_nonfinite', title:'非谓语动词基础', desc:'to do/doing/done三种非谓语=动词不当谓语用的形态。to do=目的/将来(to study hard, I...)、doing=主动/进行(Studying hard, he passed...)、done=被动/完成(Defeated, the team went home)。非谓语的主语=主句主语(默认)。'}
  ],
  sceneCards: [
    {
      sceneName: '图书馆自习——用场景记忆法背单词',
      sceneDialog: `[想象你走进大学的图书馆，用场景记忆法记下这些高频词：]

As I walked into the library, the librarian at the front desk was sorting returned books. The reading area was filled with students reviewing their lecture notes. Some were discussing group projects while others were working individually. I found a quiet spot with a desk lamp and an outlet for my laptop. The academic atmosphere helped me focus. I managed to finish my assignment and even previewed tomorrow's lecture slides.

走神了？把你看到的场景用英文复述一遍。你在图书馆——哪些名词是"东西"？哪些动词是"动作"？

图书馆场景核心词：librarian(图书管理员)/front desk(前台)/reading area(阅读区)/lecture notes(课堂笔记)/group project(小组作业)/outlet(插座)/laptop(笔记本电脑)/atmosphere(氛围)/assignment(作业)/slides(课件)。

这才是对的记单词方式——不是背中文释义，是走进场景里"看见"这些词所代表的事物。`,
      keyStructures: [
        {structure:'As I walked into..., the librarian was sorting...', explanation:'As=当……的时候(连词引导时间状语从句)。过去进行时was sorting=正在整理。两动作同时发生：我走进去+管理员在整理。'},
        {structure:'Some were...while others were...', explanation:'Some were..., while others were...=有些人在……而另一些人在……。while=并列对比连接词(不只表时间)。平行结构=写作加分项。'},
        {structure:'I managed to finish...and even previewed...', explanation:'manage to do=设法成功做到(强调结果)。even=甚至(副词加强语气)。两并列谓语后用and连接。'}
      ],
      sceneVocabulary: [
        {word:'librarian', phonetic:'/laɪˈbreəriən/', meaning:'图书管理员'},
        {word:'sort', phonetic:'/sɔːt/', meaning:'分类，整理'},
        {word:'review', phonetic:'/rɪˈvjuː/', meaning:'复习，回顾'},
        {word:'discuss', phonetic:'/dɪˈskʌs/', meaning:'讨论'},
        {word:'outlet', phonetic:'/ˈaʊtlet/', meaning:'电源插座（美式）'},
        {word:'atmosphere', phonetic:'/ˈætməsfɪə(r)/', meaning:'氛围，气氛'},
        {word:'manage to', phonetic:'', meaning:'设法成功做到'}
      ],
      sceneNotes: '场景记忆法=把单词绑定到具体场景的画面里。不是背apple=苹果，而是想象你站在水果摊前要买一个red apple。大脑对画面的记忆是对文字记忆的6倍。每天选一个场景（食堂/教室/操场/宿舍）描述身边事物=20分钟顶2小时死记硬背。'
    },
    {
      sceneName: '语法诊所——最常见错误诊断',
      sceneDialog: `[场景：写作中心的语法辅导时间]

Tutor: Let's look at your essay. I found some common grammar issues. First one: "I have went to the library yesterday."

Student: What's wrong with that?

Tutor: You've got a time clash. "Yesterday" is a specific past time, so you need simple past — "I went." Present perfect "have gone" connects the past to now — it can't work with a specific past time like "yesterday" or "last week."

Student: Ah, so if there's a specific past time, use simple past?

Tutor: Exactly! Now another one: "The book which I borrowed it from the library is very interesting."

Student: What's wrong here?

Tutor: Double object. "Which" IS the object of "borrowed," so you don't need "it." The correct form is "The book which I borrowed from the library..." or "The book that I borrowed..."

Student: So the relative pronoun replaces the object?

Tutor: Perfectly put! One more: "I look forward to see you."

Student: Oh, I always mess this up.

Tutor: "Look forward to" + gerund = "I look forward to seeing you." The "to" here is a preposition, not part of an infinitive. Think of it as "I look forward to (the event of) seeing you."`,
      keyStructures: [
        {structure:"I have went → I went (specific past time)", explanation:'现在完成时(have gone)不能和具体过去时间(yesterday/last week)连用。有具体过去时间→必须用一般过去时。这是中国学生最常见的时态错误。'},
        {structure:"which I borrowed it → which I borrowed (remove 'it')", explanation:'定语从句中关系代词which已经代替了宾语，不能再加it。the book which I borrowed ✅ / the book which I borrowed it ❌（重复宾语）。'},
        {structure:"look forward to see → look forward to seeing", explanation:'look forward to中的to是介词不是不定式，后面必须接doing。类似：be used to doing=习惯于做 / object to doing=反对做 / be devoted to doing=致力于做。'}
      ],
      sceneVocabulary: [
        {word:'clash', phonetic:'/klæʃ/', meaning:'冲突，不一致'},
        {word:'specific', phonetic:'/spəˈsɪfɪk/', meaning:'具体的，特定的'},
        {word:'relative pronoun', phonetic:'', meaning:'关系代词（which/who/that等）'},
        {word:'gerund', phonetic:'/ˈdʒerənd/', meaning:'动名词（doing形式）'},
        {word:'preposition', phonetic:'/ˌprepəˈzɪʃn/', meaning:'介词'},
        {word:'infinitive', phonetic:'/ɪnˈfɪnətɪv/', meaning:'不定式（to do形式）'}
      ],
      sceneNotes: '中国学生三大语法黑洞：①现在完成时和一般过去时混用（看时间标志词）②定语从句加多余代词（which it→which）③to是介词还是不定式傻傻分不清（look forward to doing/exercise to lose weight 这里的to是不定式）。搞懂这三个=干掉80%的语法错误。'
    }
  ],
  commonMistakes: [
    {mistake:'按字母表背单词abandon开始三天放弃', correction:'高频词优先+场景分类+例句记忆。用Anki或Quizlet间隔重复。每天30个新词+复习前3天的=螺旋上升。不要追求第一次就记住——间隔重复7次才进长期记忆。'},
    {mistake:'不规则动词表死记硬背', correction:'分类记忆：A-A-A型(cut/cut/cut)、A-B-A型(come/came/come)、A-B-B型(buy/bought/bought)、A-B-C型(begin/began/begun)。同类放一起=规律浮现。每天默写一类不规则动词。'},
    {mistake:'作文全用简单句，怕写错从句', correction:'掌握3种必会从句：①宾语从句(I think that...) ②定语从句(the reason why...) ③条件状语从句(If..., ...will...)。考场用1-2个从句=体现语法能力即可。不求多求精。'}
  ],
  examTips: [
    {tip:'选词填空：先标词性再做题', detail:'15选10第一步：给15个备选词标词性(n./v./adj./adv.)。扫文章判断每个空位的语法角色→排除法。不确定时看固定搭配(介词+doing/介词后跟名词)。'},
    {tip:'近义词辨析：看搭配而非背中文', detail:'考试不考"分辨两个近义词的中文意思"，而是考固定搭配。例：acquire knowledge(获取知识)/achieve success(取得成功)——两词中文都是"获得"但搭配完全不同。'},
    {tip:'翻译题：先翻主干再加修饰', detail:'中译英=先找主谓宾→再加定语状语→最后检查时态和单复数。例："那个穿红裙子的女孩→The girl (who is) in the red dress"。'}
  ],
  selfTestQuestions: [
    {question:'Which sentence is correct?', options:['A. I have visited Paris last year.','B. I visited Paris last year.','C. I have visit Paris last year.','D. I visiting Paris last year.'], answer:'B', explanation:'有具体过去时间"last year"必须用一般过去时visited。现在完成时have visited不能和过去具体时间搭配。'},
    {question:'Which word best fits: "I am looking forward to ___ from you"?', options:['A. hear','B. heard','C. hearing','D. hears'], answer:'C', explanation:'look forward to的to是介词，介词后面必须接doing。所以是hearing不是hear。'},
    {question:'What is wrong with: "The movie which I watched it yesterday was great"?', options:['A. Wrong tense','B. Missing article','C. Double object with "it"','D. Wrong relative pronoun'], answer:'C', explanation:'which已经代替了the movie作宾语，后面不能再加it。正确:The movie which I watched yesterday was great。'}
  ]
},

// ==================== 大学英语II - 听力进阶 ====================
eng2_listening: {
  title: '听力进阶', icon: '🎙️', course: '大学英语II', courseId: 'eng2', courseType: 'language',
  desc: '从校园场景听力升级到学术讲座和真实媒体英语。听懂教授的全英文讲座、BBC/VOA新闻、TED演讲是英语能力质的飞跃。',
  summaryCard: '学术听力=抓讲座结构（Introduction→Main Points→Conclusion）+信号词导航（Today we\'ll discuss.../Let me turn to.../To summarize...）+笔记系统（Cornell笔记法）。新闻听力=5W1H（Who/What/When/Where/Why/How）+导语定乾坤。',
  learningPurpose: '一句话本质：学术听力和新闻听力不是"听懂每个词"，而是"听懂结构和关键信息点"。\n场景例子：六级听力Section C=3篇学术讲座/演讲，每篇250-300词，3-4题。讲座结构固定：topic announcement→point 1→point 2→point 3→summary。',
  keyPoints: [
    {id:'eng2_listen_lecture', title:'学术讲座场景', desc:'讲座=口语化的学术文章。结构信号词=路标：开场Today we\'re going to talk about.../ 过渡Let\'s move on to.../ 强调The key point is.../ 举例For instance.../ 总结To wrap up...。考点在教授强调和重复的地方。'},
    {id:'eng2_listen_news', title:'新闻英语场景', desc:'新闻=导语(lead)前30秒给核心信息→正文展开细节→引述专家观点。听力策略：第一遍抓导语5W1H→第二遍补细节→第三遍注意说话人态度。BBC/VOA常速约150词/分钟，建议从慢速VOA(Special English)起步。'},
    {id:'eng2_listen_dictation', title:'听写训练', desc:'听写=终极听力训练法。步骤：①整体听1遍把握大意 ②逐句听写每句重复3遍 ③对照原文标错分析(是生词/连读/弱读/口音问题?) ④跟读模仿原文语调和节奏。每天15分钟听写=一个月听力脱胎换骨。'}
  ],
  sceneCards: [
    {
      sceneName: '学术讲座——气候变化的经济影响',
      sceneDialog: `[教授站在讲台上，幻灯片标题：Economic Consequences of Climate Change]

Good morning, everyone. Today we're going to explore the economic consequences of climate change — a topic that has dominated policy debates for the past decade. I'll divide this lecture into three parts: first, the direct costs of extreme weather events; second, the long-term impact on agriculture and food security; and finally, the opportunities presented by the green economy transition.

Let's start with extreme weather. According to the World Meteorological Organization, the number of climate-related disasters has increased fivefold over the past 50 years. Hurricanes, floods, and wildfires are no longer "once-in-a-century" events — they're becoming disturbingly frequent.

This brings me to my second point: agriculture. Rising temperatures are projected to reduce global crop yields by 10-25% per degree of warming. In developing countries, where farmers lack irrigation technology, the impact could be catastrophic.

To conclude, while climate change poses serious challenges, the transition to a green economy could generate 24 million new jobs globally by 2030, according to the ILO. In other words, the problem and the solution may be two sides of the same coin.

大家早上好。今天我们探讨气候变化的经济后果——过去十年主导政策辩论的话题。讲座分三部分：一、极端天气直接损失；二、农业与粮食安全长期影响；三、绿色经济转型的机遇。

先说极端天气。据世界气象组织，过去50年气候灾害数量增加了5倍。飓风、洪水、野火不再是"百年一遇"——频率越来越令人不安。

这就引到第二点：农业。温度每升1度，全球作物产量预计下降10-25%。在缺乏灌溉技术的发展中国家，影响可能是灾难性的。

总结来说，气候变化挑战严峻，但向绿色经济转型到2030年全球可创造2400万新工作岗位（国际劳工组织数据）。`,
      keyStructures: [
        {structure:"I'll divide this lecture into three parts: first...; second...; and finally...", explanation:'讲座结构预告=学术演讲标配。divide into=分为(几部分)。分号分隔平行结构，first/second/finally序列词引导听众预期。'},
        {structure:'According to the World Meteorological Organization,...', explanation:'according to+来源=据……报道/显示。学术引用必备句型，用来引入权威数据支持论点。'},
        {structure:'The problem and the solution may be two sides of the same coin.', explanation:'two sides of the same coin=同一枚硬币的两面=问题本身蕴含解决之道。讲座结尾的金句式总结，比简单说in conclusion高级得多。'}
      ],
      sceneVocabulary: [
        {word:'meteorological', phonetic:'/ˌmiːtiərəˈlɒdʒɪkl/', meaning:'气象学的'},
        {word:'fivefold', phonetic:'/ˈfaɪvfəʊld/', meaning:'五倍地（-fold=倍数后缀）'},
        {word:'irrigation', phonetic:'/ˌɪrɪˈɡeɪʃn/', meaning:'灌溉'},
        {word:'catastrophic', phonetic:'/ˌkætəˈstrɒfɪk/', meaning:'灾难性的'},
        {word:'transition', phonetic:'/trænˈzɪʃn/', meaning:'转型，过渡'},
        {word:'ILO', phonetic:'', meaning:'International Labour Organization 国际劳工组织'}
      ],
      sceneNotes: '学术讲座听力关键：①开头30秒必出主旨题答案（Today we\'re going to talk about.../This lecture focuses on...）。②教授说the key point is.../what I want to emphasize is...=考点。③学生提问环节常出细节题，注意教授的回答态度。'
    },
    {
      sceneName: '新闻听力——科技突破报道',
      sceneDialog: `[BBC World News广播片段]

Anchor: In a major breakthrough, scientists at MIT have developed a new battery technology that could allow electric vehicles to travel up to 1,000 kilometers on a single charge. The research, published today in the journal Nature Energy, uses a solid-state electrolyte instead of the liquid electrolyte found in conventional lithium-ion batteries. Dr. Sarah Chen, the lead researcher, says the new design not only increases energy density by 70% but also significantly reduces the risk of battery fires. Industry analysts predict this technology could reach the market within three to five years, potentially transforming the global electric vehicle industry.

播报员：一项重大突破——麻省理工科学家研发出新型电池技术，电动汽车单次充电可行驶1000公里。研究发表在《自然·能源》期刊，采用固态电解质替代传统锂离子电池的液态电解质。首席研究员陈博士称新设计不仅将能量密度提高70%且大幅降低电池起火风险。行业分析师预测该技术3至5年内可投放市场，可能改变全球电动汽车产业格局。`,
      keyStructures: [
        {structure:'In a major breakthrough, scientists at MIT have developed...', explanation:'新闻导语经典句式。In a major breakthrough=在一次重大突破中(前置状语吸引注意力)。have developed=现在完成时强调成果是新的。'},
        {structure:'not only...but also significantly reduces...', explanation:'not only...but(also)...=不仅……而且……。新闻中常用此结构叠加信息量——一句话传递两个要点。'},
        {structure:'Potentially transforming the global electric vehicle industry.', explanation:'现在分词短语作结果状语=可能会改变全球电动车产业。potentially=潜在地/可能地(新闻中表示预测的常用副词)。'}
      ],
      sceneVocabulary: [
        {word:'breakthrough', phonetic:'/ˈbreɪkθruː/', meaning:'突破性进展'},
        {word:'solid-state', phonetic:'', meaning:'固态的'},
        {word:'electrolyte', phonetic:'/ɪˈlektrəlaɪt/', meaning:'电解质'},
        {word:'energy density', phonetic:'', meaning:'能量密度'},
        {word:'conventional', phonetic:'/kənˈvenʃənl/', meaning:'传统的，常规的'},
        {word:'analyst', phonetic:'/ˈænəlɪst/', meaning:'分析师'}
      ],
      sceneNotes: '英语新闻结构=倒金字塔（最重要信息在前）。导语(第1句)=5W全包。正文=补充细节+引用专家。听力时：第一遍只抓导语(what happened+who did it+why it matters)，第二遍补充数字和时间。美式新闻口音平直/英式新闻语调起伏明显（BBC=Received Pronunciation标准音）。'
    }
  ],
  commonMistakes: [
    {mistake:'讲座听不懂就放弃，等题目出来再蒙', correction:'讲座听不懂也要坚持听——信号词(signal words)会告诉你在讲什么阶段。即使只抓到20%的内容，结合信号词+题目选项也能排除一半干扰项。'},
    {mistake:'新闻听力想听懂每个词', correction:'新闻英语密度高=导语约30词包含全部核心信息。听懂导语=拿到主旨题答案。其余内容=细节补充——挑数字和人名听就够了。'},
    {mistake:'听写时反复倒带听同一个词', correction:'听写3遍还听不出来的词=你的听力盲区(连读/弱读/生词)。跳过——全部听完再对照原文分析为什么没听出来。盲区记入错题本定期回听。'}
  ],
  examTips: [
    {tip:'讲座题：注意教授的语气变化', detail:'教授提高音量/放慢语速/重复某个词=此处理解很重要=考点信号。说now this is important/let me emphasize=90%会出题。说for example/let me illustrate=细节题定位点。'},
    {tip:'新闻题：第1题永远是主旨题', detail:'主旨题=答案在导语中。选项中概括性最强的通常是正确。具体数字/日期/人名往往是细节题答案，不是主旨题答案。'},
    {tip:'讲座最后一题=讲座总结或教授态度', detail:'最后30秒教授会总结核心观点或表达态度(optimistic/cautious/concerned)。抓住结尾的关键形容词=态度题答案。'}
  ],
  selfTestQuestions: [
    {
      sceneRef: '学术讲座——气候变化的经济影响',
      question: 'How many main parts does the professor divide the lecture into?',
      options: ['A. Two', 'B. Three', 'C. Four', 'D. Five'],
      answer: 'B',
      explanation: '讲座开头教授明确说"I\'ll divide this lecture into three parts: first...second...finally..."。听力中听到"divide into three parts"就是结构信号——学术讲座开头通常会预告结构，这是主旨题的标准定位点。'
    },
    {
      sceneRef: '学术讲座——气候变化的经济影响',
      question: 'According to the lecture, what does the professor say about the number of climate-related disasters?',
      options: ['A. They have doubled over the past 50 years', 'B. They have increased fivefold over the past 50 years', 'C. They have decreased due to better technology', 'D. They mainly occur in developing countries'],
      answer: 'B',
      explanation: '教授引用WMO数据说"the number of climate-related disasters has increased fivefold over the past 50 years"。fivefold=五倍。数字类细节题要精准捕捉倍数表达：-fold表示"倍"，twofold=两倍，tenfold=十倍。'
    },
    {
      sceneRef: '学术讲座——气候变化的经济影响',
      question: 'What is the professor\'s overall attitude toward climate change?',
      options: ['A. Completely pessimistic about the future', 'B. Neutral and indifferent to the issue', 'C. Concerned but sees opportunities in green transition', 'D. Believes climate change is not a serious problem'],
      answer: 'C',
      explanation: '教授用"while climate change poses serious challenges, the transition...could generate 24 million new jobs"的转折结构表达态度。while...poses challenges=承认挑战，but transition...generate jobs=看到机遇。态度题的答案通常在结尾处的转折句里。'
    },
    {
      sceneRef: '学术讲座——气候变化的经济影响',
      question: 'According to the lecture, by how much are crop yields projected to decrease per degree of warming?',
      options: ['A. 5-15%', 'B. 10-25%', 'C. 20-35%', 'D. 30-50%'],
      answer: 'B',
      explanation: '讲座中说"global crop yields to reduce by 10-25% per degree of warming"。per degree of warming=每升温一度。这是农业影响部分的第二个要点——数字细节题，注意per的用法是"每一个"。'
    },
    {
      sceneRef: '新闻听力——科技突破报道',
      question: 'What is the main topic of the news report?',
      options: ['A. A new electric vehicle model from MIT', 'B. A breakthrough in battery technology for EVs', 'C. A government policy on clean energy', 'D. A new solar panel technology'],
      answer: 'B',
      explanation: '新闻导语第一句"In a major breakthrough, scientists at MIT have developed a new battery technology..."直接给出了核心信息：MIT科学家研发了新型电池技术。新闻听力主旨题=导语第一句，这和讲座开头预告结构一样重要。'
    },
    {
      sceneRef: '新闻听力——科技突破报道',
      question: 'How much does the new battery technology increase energy density?',
      options: ['A. 50%', 'B. 60%', 'C. 70%', 'D. 80%'],
      answer: 'C',
      explanation: '报道中Dr. Chen说"increases energy density by 70%"。increases by+百分比=提高了多少。注意区分increases by 70%（提高70%=整体变为170%）和increases to 70%（提高到70%）。'
    },
    {
      sceneRef: '新闻听力——科技突破报道',
      question: 'What makes the new battery safer according to the report?',
      options: ['A. It uses less electricity', 'B. It uses liquid cooling', 'C. It uses solid-state electrolyte instead of liquid', 'D. It has a fire extinguisher built in'],
      answer: 'C',
      explanation: '报道说"uses a solid-state electrolyte instead of the liquid electrolyte...significantly reduces the risk of battery fires"。固态电解质替代液态电解质=降低起火风险。instead of=替代，是听力中表示"不同之处"的关键信号词。'
    },
    {
      sceneRef: '新闻听力——科技突破报道',
      question: 'When do analysts predict this technology could reach the market?',
      options: ['A. Within one year', 'B. Within three to five years', 'C. Within ten years', 'D. It is already on the market'],
      answer: 'B',
      explanation: '报道最后"this technology could reach the market within three to five years"。within=在……之内。分析师预测时间通常放在新闻末尾作为展望——听完新闻要记住关键时间节点。'
    }
  ]
},

// ==================== 大学英语II - 阅读与翻译 ====================
eng2_translation: {
  title: '阅读与翻译', icon: '🔄', course: '大学英语II', courseId: 'eng2', courseType: 'language',
  desc: '从阅读理解升级到英汉互译的能力——不仅是"读懂"，更要"说得出来"。长难句精讲+英译中+中译英三大模块，带你在两种语言之间自由切换。',
  summaryCard: '翻译不是字对字转换，是信息等价表达。英译中=先拆长句→找主干→调整语序→地道表达（英语重形合/汉语重意合）。中译英=先定主谓→选句型→加连接词→检查语法（主语必须明确/时态必须统一）。',
  learningPurpose: '一句话本质：翻译=理解+重写。先完全理解源语言信息，再用目标语言自然表达。\n场景例子：六级翻译（汉译英）占15%=106.5分。话题覆盖中国文化/社会发展/科技教育。关键不是词汇量，是句型转换（中文无主语句→英文必须补主语）。',
  keyPoints: [
    {id:'eng2_trans_long', title:'长难句精讲', desc:'考研级长难句=多层从句嵌套+插入语+倒装+省略。破解四步法：①找所有谓语动词（定从句数量）②找连词（定从句边界）③划主干（主谓宾）④层层还原修饰关系。一个句子=一个主句+N个从句=N+1层意思。'},
    {id:'eng2_trans_en2cn', title:'英译中场景', desc:'英译中核心原则=说人话。英语多用被动/名词化/长句，中文多用主动/动词化/短句。技巧：①被动转主动(It is believed that→人们认为) ②名词转动词(the implementation of→实施) ③长句拆短句(定语从句→独立分句)。'},
    {id:'eng2_trans_cn2en', title:'中译英场景', desc:'中译英三步法：①分析中文逻辑(谁+做什么+怎么做的) ②确定英文主干句型(主谓宾/主系表/There be) ③添加修饰和连接词。最大挑战：中文无主语句（如"应该保护环境"→必须有主语We should protect the environment）。'}
  ],
  sceneCards: [
    {
      sceneName: '英译中实战——学术论文翻译',
      sceneDialog: `[翻译任务：将以下学术段落译成中文]

原文：
While artificial intelligence has demonstrated remarkable capabilities in pattern recognition and data analysis, concerns about its ethical implications — particularly regarding privacy, bias in algorithmic decision-making, and the potential displacement of human workers — have sparked intense debate among policymakers, technologists, and the general public. The challenge, as many experts have pointed out, lies not in whether AI should be developed, but in how to ensure that its benefits are distributed equitably across society.

翻译步骤：

第1步 拆长句找主干：
→ While AI has demonstrated...capabilities, concerns...have sparked debate.
主干=Concerns have sparked debate.（担忧引发了争议。）

第2步 处理修饰：
→ While...=虽然……（让步状语从句放句首，中文习惯"虽然……但是……"）
→ — particularly regarding...workers — =破折号插入语=特别是关于隐私、算法偏见和取代人类工作者
→ as many experts have pointed out=正如许多专家指出的（插入评论）

第3步 译文整合（说人话）：
→ 尽管人工智能在模式识别和数据分析方面展现出卓越的能力，但其在伦理层面的隐患——尤其是在隐私保护、算法决策中的偏见、以及可能取代人类劳动者等方面——已在政策制定者、技术专家和公众之间引发了激烈争论。正如许多专家所指出的，挑战并不在于是否应当发展AI，而在于如何确保其成果能公平地惠及全社会。`,
      keyStructures: [
        {structure:'While A has demonstrated..., concerns about B have sparked...', explanation:'While=虽然(引导让步状语从句)。英语先说"虽然A好"→ 但B引发问题。翻译时加"但是/然而"使中文逻辑完整。'},
        {structure:'lies not in whether..., but in how to...', explanation:'lies not in A, but in B=不在于A，而在于B。not...but...结构=否定前项肯定后项，强调后项。翻译要点：保留这个强调节奏。'},
        {structure:'distributed equitably across society', explanation:'equitably=公平地。distributed across society=在社会中分配/惠及全社会。英文副词修饰动词→中文处理为"公平地惠及"。'}
      ],
      sceneVocabulary: [
        {word:'demonstrate', phonetic:'/ˈdemənstreɪt/', meaning:'展示，展现'},
        {word:'ethical implications', phonetic:'', meaning:'伦理影响/伦理隐患'},
        {word:'algorithmic', phonetic:'/ˌælɡəˈrɪðmɪk/', meaning:'算法的'},
        {word:'displacement', phonetic:'/dɪsˈpleɪsmənt/', meaning:'取代，替代'},
        {word:'equitably', phonetic:'/ˈekwɪtəbli/', meaning:'公平地'},
        {word:'spark debate', phonetic:'', meaning:'引发争论'}
      ],
      sceneNotes: '英译中黄金法则：不要翻译英语的"样子"，要翻译英语的"意思"。英语被动语态→中文主动表达（Concerns have been raised→人们越来越担忧）。英语抽象名词→中文具体动词（the implementation of→实施/落实）。读完原文后，试着不看原文用自己的话用中文说一遍=最自然的翻译。'
    },
    {
      sceneName: '中译英实战——中国文化主题',
      sceneDialog: `[翻译任务：译成英文——六级翻译真题风格]

中文原文：
剪纸是中国最古老的民间艺术之一，距今已有1500多年的历史。剪纸通常在春节和婚礼等喜庆场合使用，人们将剪纸贴在窗户和门上以增添节日气氛。剪纸的主题十分丰富，包括花卉、动物、中国神话人物和日常生活场景等。如今，剪纸不仅是一种装饰艺术，更被视为中国传统文化的珍贵象征。

翻译步骤：

第1步 分析中文逻辑：
- 第1句：定义+历史→Paper cutting is one of the oldest folk arts in China, with a history of over 1,500 years.
- 第2句：用途+方式→Paper cutting is usually used during...People paste paper cuttings on...to...
- 第3句：主题种类→The themes of paper cutting are rich, including...
- 第4句：现代意义→Nowadays, paper cutting is not only..., but also regarded as...

第2步 确定主干句型：
- is one of the oldest...（最高级）
- is used during...（被动语态）
- are rich, including...（分词作伴随状语）
- is not only..., but also regarded as...（并列被动）

第3步 整体译文：
Paper cutting is one of the oldest folk arts in China, with a history of more than 1,500 years. It is usually used on festive occasions such as the Spring Festival and weddings, when people paste paper cuttings on windows and doors to add to the festive atmosphere. The themes of paper cutting are extremely rich, including flowers, animals, figures from Chinese mythology, and scenes from daily life. Nowadays, paper cutting is not only a form of decorative art but also regarded as a precious symbol of traditional Chinese culture.`,
      keyStructures: [
        {structure:'...is one of the oldest folk arts in China, with a history of...', explanation:'with a history of=拥有……的历史。with复合结构(keyPoints类翻译万能句式)比and it has a history of更简洁地道。'},
        {structure:'on festive occasions such as..., when people...', explanation:'such as举例+when引导定语从句修饰occasions。中文"等喜庆场合，人们……"→英文"occasions such as..., when people..."语序调整。'},
        {structure:'is not only..., but also regarded as...', explanation:'not only...but also...=不仅……而且……。regarded as=被视为。中文"被视为"→英文被动regarded as。中译英被动语态使用的根本原因：英语需要主语明确。'}
      ],
      sceneVocabulary: [
        {word:'folk art', phonetic:'', meaning:'民间艺术'},
        {word:'festive occasion', phonetic:'', meaning:'喜庆场合'},
        {word:'paste', phonetic:'/peɪst/', meaning:'粘贴'},
        {word:'mythology', phonetic:'/mɪˈθɒlədʒi/', meaning:'神话'},
        {word:'decorative art', phonetic:'', meaning:'装饰艺术'},
        {word:'precious symbol', phonetic:'', meaning:'珍贵象征'}
      ],
      sceneNotes: '中译英版块三大考点：①无主语句补主语（"应该保护环境"→We/People should protect...）②中文并列短句→英文用连接词串起来（and/while/whereas/because）③中国文化专有名词（剪纸paper cutting/灯笼lantern/对联couplets）必须会写——这是翻译题的送分/扣分关键。'
    }
  ],
  commonMistakes: [
    {mistake:'英译中翻译腔："对于……而言""在……方面"泛滥', correction:'中文是动词驱动语言。英文the improvement of→不要说"在……的改善方面"，直接"改善"即可。英文it is necessary that→不要说"……是必要的"，直接"必须/需要"。'},
    {mistake:'中文无主语句直接翻译导致英文缺主语', correction:'中文常见"应该……/要……/必须……"→英文必须补主语。不确定主语时用people/we/one。例："应该保护环境"→People should protect the environment. / It is necessary to protect...。'},
    {mistake:'不顾英文语序强行按中文顺序逐词翻译', correction:'中文修饰成分放前面(那个穿红衣服的女孩)→英文修饰成分放后面(the girl in the red dress)。中文时间地点放句首→英文放句尾。翻译=重新组织语序≠逐词替换。'}
  ],
  examTips: [
    {tip:'翻译题拿分策略：准确>华丽', detail:'翻译评分看整体信息传达，不是看用了多少高级词汇。不会的词用简单词替代(spacious→big/large)。信息完整+基本语法正确=及格分。信息完整+2-3个亮点句型=高分。'},
    {tip:'遇到不会翻译的专有名词怎么办', detail:'①音译+解释：红包=hongbao (red envelope containing money) ②用上位概念替代：旗袍=qipao→traditional Chinese dress ③实在不会=跳过不翻（扣0.5-1分）比写错（扣2分+暴露水平）强。'},
    {tip:'翻译题最后检查清单', detail:'①每个句子都有主语了吗？②时态统一了吗（全篇一般现在时即可）？③单复数对了吗？④中文的"的"翻成of/for/to哪个对？⑤专有名词首字母大写了吗？'}
  ],
  selfTestQuestions: [
    {question:'Which is the best translation for "it is not whether A, but how to B"?', options:['A. 不是A而是B','B. 不在于是否A，而在于如何B','C. 不是A的问题，但是B','D. 不只在A，也在B'], answer:'B', explanation:'whether=是否(选择关系)，how to=如何(方式关系)。lies not in whether...but in how to..."不在于是否……而在于如何……"最准确。'},
    {question:'How should "剪纸通常在春节使用" be translated?', options:['A. Paper cutting usually at Spring Festival use','B. Paper cutting is usually used during the Spring Festival','C. Paper cutting uses Spring Festival usually','D. During Spring Festival paper cutting usually uses'], answer:'B', explanation:'中文无主语→英文需被动语态is used。时间状语during the Spring Festival放句尾符合英文语序。'},
    {question:'Why does Chinese-to-English translation often require adding a subject?', options:['A. English sentences are longer','B. Chinese often uses subjectless sentences','C. English prefers passive voice','D. Chinese grammar is simpler'], answer:'B', explanation:'中文大量使用无主语句("应该……""禁止……")，而英文句子必须有主语。翻译时须补出逻辑主语people/we/one或改用被动语态。'}
  ]
},

// ==================== 大学英语II - 写作提高 ====================
eng2_writing: {
  title: '写作提高', icon: '📊', course: '大学英语II', courseId: 'eng2', courseType: 'language',
  desc: '从基础段落写作升级到三大核心文体：议论文（观点论证）、图表作文（数据分析）、书信写作（正式沟通）。每种文体配万能模板，考场直接套用。',
  summaryCard: '议论文=引言(背景+观点)+主体段1(论点1+论据)+主体段2(论点2+论据)+反驳段(承认反方+驳斥)+结论。图表作文=描述趋势+分析原因+预测未来。书信=称呼+目的+详情+期待+敬语。模板背熟=考场省一半时间。',
  learningPurpose: '一句话本质：考场写作不是创作，是信息组装。框架背好+填内容=15分钟写完。\n场景例子：六级作文和考研英语作文都考议论文——观点对比/现象分析/问题解决。30分钟200词的黄金节奏=审题3分+模板框架5分+填充内容20分+检查2分。',
  keyPoints: [
    {id:'eng2_write_argument', title:'议论文模板', desc:'现象分析型模板：①In recent years, the phenomenon of...has aroused wide concern. ②There are several factors accounting for this. ③First of all,...Moreover,...Finally,... ④From my perspective, we should take measures to... ⑤Only in this way can we...（倒装句加分）。观点对比型模板：①When it comes to..., opinions differ. ②Some people believe that..., while others argue that... ③Personally, I tend to support the former/latter view for the following reasons. ④First,...Second,... ⑤In conclusion,...'},
    {id:'eng2_write_chart', title:'图表作文模板', desc:'万能结构=描述图表(40%)+分析原因(40%)+预测/建议(20%)。描述段必背：As is shown/illustrated in the chart/graph, the number/percentage of...increased/decreased dramatically from...to...between...and... / The figure peaked at...in... / A declined steadily to...by...。分析段句型：Several factors may contribute to this trend. First,...Second,... / The main reason for this is that...。'},
    {id:'eng2_write_letter', title:'书信模板', desc:'三大书信模板：①投诉信=I am writing to express my dissatisfaction with.../ I would appreciate it if you could look into this matter. ②建议信=I am writing to offer some suggestions regarding.../ I believe the following measures could be taken. ③感谢信=I am writing to extend my heartfelt gratitude for.../ Your kindness and generosity are deeply appreciated.'}
  ],
  sceneCards: [
    {
      sceneName: '图表作文实战——大学生消费结构',
      sceneDialog: `[写作任务：根据图表描述大学生月消费结构的变化]

图表信息：
2018年：食物35% 娱乐25% 学习15% 服饰15% 其他10%
2023年：食物25% 娱乐30% 学习20% 服饰15% 其他10%

范文：

The pie charts illustrate the changes in the monthly consumption structure of college students between 2018 and 2023. Overall, significant shifts can be observed in three main categories.

As is shown in the charts, the proportion of spending on food decreased from 35% in 2018 to 25% in 2023, a drop of 10 percentage points. In contrast, expenditure on entertainment rose from 25% to 30%, making it the largest spending category in 2023. Meanwhile, the share allocated to education increased modestly from 15% to 20%, which may reflect students\' growing awareness of the importance of self-improvement. Spending on clothing remained stable at 15%, while other expenses stayed unchanged at 10%.

Several factors may account for these trends. Firstly, the rise of food delivery services has intensified competition, leading to lower food costs for students. Secondly, the booming digital entertainment industry, including streaming platforms and mobile games, has captured a larger share of students\' disposable income. The increase in education spending may be attributed to the growing popularity of online courses and professional certification programs among college students.

In conclusion, college students\' consumption patterns have shifted from survival-oriented spending to development-oriented and entertainment-oriented spending. This trend is likely to continue as China\'s economy further develops and new consumption patterns emerge.

图表描述模板回顾：
- The pie charts illustrate...（开头说明图表类型）
- As is shown in the charts, the proportion of...decreased from...to...（描述变化）
- Several factors may account for these trends.（过渡到原因分析）
- In conclusion,...（总结+预测）`,
      keyStructures: [
        {structure:'The proportion of...decreased from...to..., a drop of...', explanation:'数据描述万能句型。a drop of...=同位语补充说明下降幅度。比只说from...to...更精准得分更高。'},
        {structure:'making it the largest spending category in...', explanation:'现在分词短语作结果状语=使其成为最大消费类别。用分词代替and this makes it...写作更紧凑专业。'},
        {structure:'which may reflect students\' growing awareness of...', explanation:'which引导非限制性定语从句=这可能反映了学生对……日益增长的认识。用which从句来评论/解释前文数据=图表作文加分项。'}
      ],
      sceneVocabulary: [
        {word:'consumption', phonetic:'/kənˈsʌmpʃn/', meaning:'消费'},
        {word:'expenditure', phonetic:'/ɪkˈspendɪtʃə(r)/', meaning:'支出，花费'},
        {word:'proportion', phonetic:'/prəˈpɔːʃn/', meaning:'比例，占比'},
        {word:'intensify', phonetic:'/ɪnˈtensɪfaɪ/', meaning:'加剧，强化'},
        {word:'disposable income', phonetic:'', meaning:'可支配收入'},
        {word:'attribute to', phonetic:'', meaning:'归因于'}
      ],
      sceneNotes: '图表作文出场数据描述词别只用increase/decrease：上升类=rise/climb/soar/surge/grow；下降类=decline/drop/fall/plunge/shrink；波动类=fluctuate/vary；平稳类=remain stable/level off/stabilize；程度修饰=sharply/dramatically/modestly/slightly/gradually。图表题=描述词多样性=得分关键。'
    },
    {
      sceneName: '议论文实战——AI对就业的影响',
      sceneDialog: `[写作任务：AI对就业市场的影响——议论文]

写作思路(5分钟提纲)：
观点：AI将重塑而非毁灭就业市场
论点1：AI会取代重复性工作
论点2：AI会创造新类型的工作
反驳段：承认短期阵痛但长期乐观

范文：

In recent years, the rapid advancement of artificial intelligence has sparked heated debate about its impact on the job market. While some fear that AI will lead to mass unemployment, I believe that AI will fundamentally reshape rather than destroy the employment landscape.

On the one hand, there is no denying that AI will displace certain categories of jobs. Routine and repetitive tasks — such as data entry, basic customer service, and assembly line work — are increasingly being automated. A report by McKinsey estimates that up to 30% of current work activities could be automated by 2030. Workers in these sectors will undoubtedly face significant challenges during the transition.

On the other hand, history suggests that technological revolutions tend to create more jobs than they eliminate. AI is expected to generate a wide range of new positions, including AI ethicists, data trainers, human-machine interaction designers, and automation maintenance engineers. Moreover, as AI handles routine tasks, human workers can focus on creative, strategic, and interpersonal work — areas where machines still fall short.

Admittedly, the transition period may be painful for some. Certain industries and regions will be hit harder than others. However, with proactive government policies — such as reskilling programs and social safety nets — the workforce can adapt to the new reality. After all, neither the Industrial Revolution nor the Internet age resulted in permanent mass unemployment.

In conclusion, while AI will undoubtedly disrupt the job market in the short term, I am convinced that it will ultimately lead to a more productive and fulfilling work environment. The key lies in how we prepare for and manage this transformation.

模板总结：
引言段：社会热点引入+表明观点
主体段1：承认反方有一定道理（让步）
主体段2：论证自己观点（转折+论据）
反驳段：承认困难但给出解决方案
结论段：重申观点+升华`,
      keyStructures: [
        {structure:'While some fear that..., I believe that...', explanation:'议论文开头万能让步句式。先承认反方观点(While some fear that...)表示客观，再提出自己观点(I believe that...)。'},
        {structure:'there is no denying that...', explanation:'不可否认……。议论文地道表达=比It is true that...更有力度。后面接反方观点的合理部分，体现辩证思维。'},
        {structure:'After all, neither...nor...resulted in permanent mass unemployment.', explanation:'After all=毕竟(口语化但有力的论证)。neither A nor B...=既非A也非B。用历史类比强化论证=高分议论文标志。'}
      ],
      sceneVocabulary: [
        {word:'displace', phonetic:'/dɪsˈpleɪs/', meaning:'取代，使失业'},
        {word:'automate', phonetic:'/ˈɔːtəmeɪt/', meaning:'自动化'},
        {word:'eliminate', phonetic:'/ɪˈlɪmɪneɪt/', meaning:'消除，淘汰'},
        {word:'ethicist', phonetic:'/ˈeθɪsɪst/', meaning:'伦理学家'},
        {word:'proactive', phonetic:'/prəʊˈæktɪv/', meaning:'积极主动的'},
        {word:'reskilling', phonetic:'', meaning:'再培训，技能重塑'}
      ],
      sceneNotes: '议论文得分公式：(1)结构完整(引言+2-3论点+结论)=及格分 (2)有让步段承认反方=良好分 (3)用具体例子/数据支撑论点=优秀分 (4)词汇句型有亮点(倒装/虚拟/强调句)=高分。不要追求每个句子高级——全文2-3个亮点句式就够了。'
    }
  ],
  commonMistakes: [
    {mistake:'图表作文只描述数据不分析原因', correction:'图表作文评分标准=描述40%+分析原因40%+总结预测20%。只描述数据不分析原因=最高得60%分。给出2-3个合理原因（社会经济/科技/政策/意识变化）=至少提升一个档次。'},
    {mistake:'议论文观点模糊，"it depends"走天下', correction:'议论文=观点明确>观点正确。考官看的是你的论证能力不是你的立场。选一个立场→用2-3个理由支持→承认反方但反驳→结论坚定。没有立场的议论文=最多及格。'},
    {mistake:'书信格式错误：称呼后面用冒号/署名位置不对', correction:'英文书信称呼后用逗号Dear Mr. Smith,（不是冒号！）。署名在左下角Yours sincerely下面一行。日期在右上角（英式）或左上角（美式）。格式错误扣分太冤枉。'}
  ],
  examTips: [
    {tip:'考场3分钟提纲法：三列式', detail:'第1列写观点(一句话)。第2列写2-3个论点关键词(每个论点2-3个英文关键词即可)。第3列写结论方向。提纲用中文思维+英文关键词=最快。做完提纲再动笔=不跑题不卡顿。'},
    {tip:'字数不够怎么办：加for example', detail:'每个论点后加一句for example/for instance/to illustrate具体化=字数+论证力度翻倍。如论点Social media affects mental health→加For example, studies show that excessive use of Instagram leads to increased anxiety among teenagers.'},
    {tip:'突然忘了高级词怎么办', detail:'忘了significant用big或important。忘了demonstrate用show。忘了consequently用so。考场第一原则=完成>完美。写完用简单词的作文得70分，写不完用高级词的作文得0分。'}
  ],
  selfTestQuestions: [
    {question:'What is the minimum structure of an argumentative essay?', options:['A. Introduction + Body + Conclusion','B. Introduction + One body paragraph + Conclusion','C. Only body paragraphs','D. Topic sentence + Examples'], answer:'A', explanation:'议论文最低结构=引言段+主体段+结论段。主体段至少2个论点。结构完整是先决条件。'},
    {question:'In chart writing, what proportion of content should be data analysis?', options:['A. 10%','B. 30%','C. 40%','D. 70%'], answer:'C', explanation:'图表作文=描述数据40%+分析原因40%+总结预测20%。原因分析占近一半分值。'},
    {question:'Which ending is correct for a formal letter?', options:['A. "Yours sincerely," followed by name below','B. "Sincerely:" on the same line as name','C. "Yours faithfully" followed by the date','D. Name first, then "Yours sincerely"'], answer:'A', explanation:'正式书信结尾用Yours sincerely,换行写名字。知道收信人姓名用sincerely，不知道用faithfully。'}
  ]
},

// ==================== 大学英语II - 口语与表达 ====================
eng2_speaking: {
  title: '口语与表达', icon: '💬', course: '大学英语II', courseId: 'eng2', courseType: 'language',
  desc: '从"会考试"到"会说话"——日常对话、课堂发言、面试英语、常见话题表达。场景化训练，每个场景都像真实的英语对话现场。',
  summaryCard: '口语=敢开口>发音标准>语法正确。第一步：打破心理障碍（没人care你的口音），第二步：建立常用句式库（每个场景背5个万能句式），第三步：找机会实战（语言交换/英语角/AI对话）。流利度来自肌肉记忆，不是语法知识。',
  learningPurpose: '一句话本质：口语是"条件反射"，不是"翻译过程"。不是大脑里中翻英再开口，而是场景触发→英文脱口而出。\n场景例子：四六级口语考试=自我介绍+短文朗读+简短回答+双人互动,5-6分钟。雅思口语=part1日常话题+part2个人陈述+part3深度讨论,11-14分钟。',
  keyPoints: [
    {id:'eng2_speak_daily', title:'日常对话场景', desc:'9大日常场景必备对话：①打招呼与寒暄(How\'s it going?/Long time no see!) ②表达意见(In my opinion.../I couldn\'t agree more.) ③提出建议(Why don\'t you.../Have you considered...?) ④请求帮助(Could you do me a favor?/I was wondering if you could...) ⑤道歉与回应(Sorry about that/No worries.)。每个场景背3个句式+1个地道表达=日常交流无障碍。'},
    {id:'eng2_speak_class', title:'课堂发言场景', desc:'学术口语=课堂讨论+presentation+office hour。讨论必会：I\'d like to add to what...said./That\'s an interesting point, but have you considered...?/Could you elaborate on that? Presentation结构：Today I\'d like to talk about.../Let me begin with.../To illustrate this point.../In conclusion.../I\'d be happy to take questions.。'},
    {id:'eng2_speak_interview', title:'面试英语场景', desc:'英文面试=自我介绍(2分钟)+行为面试(STAR法则)+提问环节。自我介绍公式=教育背景1句+相关经历2句+申请动机1句。STAR=Situation-Task-Action-Result。Tell me about a time when...=面试必问题。弱点题=选真实弱点+强调改进措施。提问环节至少准备2-3个问题。'},
    {id:'eng2_speak_topics', title:'常见话题表达', desc:'7大高频话题：①教育=online learning/lifelong learning/gap year ②科技=smartphone addiction/AI ethics/social media impact ③环境=climate change/renewable energy/sustainable living ④健康=mental health/work-life balance/healthy diet ⑤文化=globalization/cultural identity/study abroad ⑥经济=sharing economy/e-commerce/remote work ⑦社会=aging population/gender equality/urbanization。每个话题准备3个观点+2个例子。'}
  ],
  sceneCards: [
    {
      sceneName: '英文面试——拿下你的dream offer',
      sceneDialog: `[场景：跨国公司的英文面试，面试官刚坐下]

Interviewer: Good morning, please have a seat. Tell me a little about yourself.

You: Good morning! Thank you for having me today. I recently graduated from university with a degree in Marketing, and during my studies, I completed two internships — one at a digital marketing agency where I managed social media campaigns, and another at a startup where I assisted with market research and competitor analysis. What drew me to this position is your company\'s innovative approach to brand storytelling, and I believe my combination of creative thinking and data-driven decision making aligns well with what you\'re looking for.

Interviewer: That\'s great. Can you tell me about a time when you faced a challenge and how you handled it?

You: Certainly. During my internship at the startup, we were preparing for a product launch, but our user survey results came back two weeks late. My supervisor was worried we wouldn\'t have enough data to finalize the marketing strategy. So I volunteered to conduct supplementary interviews with 20 potential users over a weekend. I synthesized the findings into a concise report, and we were able to identify three key selling points that we hadn\'t considered before. The launch ended up exceeding our sales target by 15%. This experience taught me the importance of taking initiative when things don\'t go as planned.

Interviewer: What would you say is your biggest weakness?

You: I tend to be a perfectionist — I sometimes spend too much time polishing details that don\'t significantly impact the outcome. I\'ve been working on this by setting clear deadlines for each phase of a project and asking myself "Is this good enough to move forward?" before diving into fine-tuning. Using project management tools like Notion has also helped me visualize progress and remind me when it\'s time to move on.

Interviewer: Do you have any questions for us?

You: Yes, two questions actually. First, how does your team typically onboard new members and what would the first 90 days look like for someone in this role? And second, what are the biggest challenges the marketing team is currently facing? I\'d love to know what I might be walking into and how I can prepare.`,
      keyStructures: [
        {structure:'What drew me to this position is...', explanation:'What drew me to...=吸引我来的是……。用what从句作主语比I like this position because...更自然高级。面试中表达动机的黄金句式。'},
        {structure:'I volunteered to conduct...over a weekend. I synthesized...into...', explanation:'STAR法则实战应用于面试回答。volunteered=主动请缨(展现主动性)。synthesized...into...=整合……成……(展现分析能力)。动词选择决定面试印象。'},
        {structure:'This experience taught me the importance of taking initiative when...', explanation:'面试回答万能结尾句：This experience taught me...=这次经历教会了我……。总结学习收获=面试官最想听的=你是会反思的人。'}
      ],
      sceneVocabulary: [
        {word:'internship', phonetic:'/ˈɪntɜːnʃɪp/', meaning:'实习'},
        {word:'align with', phonetic:'', meaning:'与……一致，符合'},
        {word:'supplementary', phonetic:'/ˌsʌplɪˈmentri/', meaning:'补充的，额外的'},
        {word:'synthesize', phonetic:'/ˈsɪnθəsaɪz/', meaning:'综合，整合'},
        {word:'exceed', phonetic:'/ɪkˈsiːd/', meaning:'超过，超越'},
        {word:'onboard', phonetic:'', meaning:'入职引导，新员工融入'}
      ],
      sceneNotes: '英文面试黄金法则：①自我介绍控制在90秒以内(太长=抓不住重点) ②使用STAR法则回答行为问题(每个答案1.5-2分钟) ③弱点说真的但强调改进方式(不要说"I work too hard"——面试官听腻了) ④提的问题体现你做过功课(不要问Google就能回答的问题)。面试=对话不是审问，保持微笑和眼神交流。'
    },
    {
      sceneName: '出国留学日常对话——餐厅点餐',
      sceneDialog: `[场景：第一次在美国餐厅独立点餐]

Server: Hi there! Welcome to Joe\'s Diner. Just you today?

You: Yes, just me.

Server: Alright, here\'s your menu. Can I start you off with something to drink?

You: I\'ll have a coffee, please.

Server: Sure thing. Cream and sugar?

You: Just black, thanks.

Server: Here you go. Are you ready to order, or do you need a few more minutes?

You: I think I\'m ready. I\'ll go with the classic cheeseburger, medium-well. Does that come with fries?

Server: It does! Any toppings you want to add? We\'ve got bacon, avocado, a fried egg...

You: Avocado sounds great. And could I get a side salad instead of fries?

Server: Absolutely. So that\'s a classic cheeseburger, medium-well, with avocado, side salad instead of fries, and a black coffee. Did I get everything right?

You: Perfect, thank you!

[用餐结束后]

You: Could I get the check, please?

Server: Sure, I\'ll bring that right over.

[看账单]

Server: Whenever you\'re ready. No rush.

You: Here you go. Keep the change.

Server: Thank you! Have a great day!

You: Thanks, you too!`,
      keyStructures: [
        {structure:'Can I start you off with something to drink?', explanation:'餐厅服务生标准开场=先问喝什么。start you off with...=先给您上……。比What do you want to drink礼貌很多。'},
        {structure:'I\'ll go with the classic cheeseburger, medium-well.', explanation:'I\'ll go with...=我要……(比I want更地道自然)。medium-well=七分熟。牛排熟度关键词：rare(三分)/medium-rare(五分)/medium(七分)/well-done(全熟)。'},
        {structure:'Did I get everything right?', explanation:'服务生复述确认=Did I get everything right?=都记对了吗？主动确认防止上错菜。听你自己点的东西被复述=查缺补漏的好时机。'},
        {structure:'Keep the change.', explanation:'不用找了(=小费已包含在找零里)。美国餐厅小费15-20%。Keep the change=现金支付时常用。刷卡时说I\'ll tip on the card。'}
      ],
      sceneVocabulary: [
        {word:'diner', phonetic:'/ˈdaɪnə(r)/', meaning:'小餐馆，简餐厅（美式）'},
        {word:'medium-well', phonetic:'', meaning:'七分熟'},
        {word:'toppings', phonetic:'', meaning:'（汉堡/披萨等的）顶料配料'},
        {word:'avocado', phonetic:'/ˌævəˈkɑːdəʊ/', meaning:'牛油果'},
        {word:'side salad', phonetic:'', meaning:'配菜沙拉（替代薯条的选项）'},
        {word:'check', phonetic:'/tʃek/', meaning:'账单（美式，英式用bill）'}
      ],
      sceneNotes: '美国餐厅常识：①进门等服务员带位(seat yourself的店除外) ②免费续杯=free refill(咖啡/软饮通常可以) ③结账喊check please不用举手打手势(不礼貌) ④小费=午餐15%晚餐18-20%/服务差也要至少10% ⑤to go=打包带走/for here=在这吃 ⑥split the bill=AA制各付各的。'
    },
    {
      sceneName: '课堂英语发言——做一次5分钟的Presentation',
      sceneDialog: `[场景：英语演讲课上，你需要做一个5分钟的mini-presentation，主题自选]

Today, I\'d like to share with you a concept that has fundamentally changed how I approach learning — the "Growth Mindset."

Let me begin with a question: Have you ever said to yourself, "I\'m just not good at math" or "I don\'t have a talent for languages"? I know I have. And according to psychologist Carol Dweck, this way of thinking is called a "fixed mindset" — the belief that our abilities are static and unchangeable.

To illustrate this point, let me share a striking experiment. Dweck gave two groups of students the same set of math problems. One group was praised for being smart — "Wow, you got a high score, you must be really intelligent!" The other group was praised for their effort — "Wow, you got a high score, you must have worked really hard!" Then both groups were given a choice: try a harder set of problems or stick to the same difficulty level. The results were eye-opening. 67% of the "smart" group chose the easy option to protect their label, while 92% of the "effort" group chose the harder challenge because they saw difficulty as an opportunity to grow, not a threat to their identity.

So, what does this mean for us? I think there are three practical takeaways. First, change your self-talk. Instead of saying "I can\'t do this," say "I can\'t do this yet." That one word — yet — transforms a dead end into a journey. Second, celebrate effort and strategy, not just results. When you finish a study session, don\'t just check whether you got the right answers — ask yourself what you learned from the mistakes. Third, seek out challenges deliberately. The discomfort you feel when wrestling with a difficult problem? That\'s not a sign of inadequacy — that\'s your brain building new neural connections.

In conclusion, our abilities are not carved in stone. They can be cultivated through effort, good strategies, and persistence. The next time you face something difficult, remember: you\'re not stuck — you\'re just not there yet.

Thank you. I\'d be happy to take any questions.`,
      keyStructures: [
        {structure:'Today, I\'d like to share with you a concept that has fundamentally changed...', explanation:'Presentation开场万能句式。I\'d like to share with you=我想与大家分享(比I will talk about更亲切有互动感)。that has...changed...=定语从句点出主题价值。'},
        {structure:'To illustrate this point, let me share a striking experiment.', explanation:'举例过渡句。To illustrate this point=为了说明这一点。striking=引人注目的(形容词增强说服力)。比For example更演讲化。'},
        {structure:'So, what does this mean for us? I think there are three practical takeaways.', explanation:'So, what does this mean for us?=那么这对我们意味着什么？从理论到实践的转折句。takeaways=要点/收获(演讲必备词)。three practical takeaways=三个实践要点=3=演讲信息的黄金数字。'}
      ],
      sceneVocabulary: [
        {word:'mindset', phonetic:'/ˈmaɪndset/', meaning:'思维模式，心态'},
        {word:'static', phonetic:'/ˈstætɪk/', meaning:'静止不变的'},
        {word:'eye-opening', phonetic:'', meaning:'令人大开眼界的'},
        {word:'takeaway', phonetic:'/ˈteɪkəweɪ/', meaning:'要点，收获'},
        {word:'deliberately', phonetic:'/dɪˈlɪbərətli/', meaning:'故意地，有意地'},
        {word:'neural connections', phonetic:'', meaning:'神经连接'}
      ],
      sceneNotes: '英语演讲黄金结构(5分钟版)：开场钩子(hook)30秒→主体内容3分钟(2-3个要点各1分钟)→结尾总结30秒→Q&A1分钟。演讲TIPS：①不要背稿子——记要点关键词然后自然说(背稿=机器人) ②用停顿代替"嗯/呃"(停顿=思考的自信/嗯呃=紧张的表现) ③和观众眼神交流——扫一圈每2-3秒换一个方向 ④提前准备3个可能被问到的问题的答案。'
    }
  ],
  commonMistakes: [
    {mistake:'口语全用书面语表达', correction:'口语≠书面语。自然的英语口语大量使用缩写(I\'m/you\'re/won\'t/gonna/wanna/kind of/sort of)、填充词(well/you know/I mean/like/actually)和省略句(Ready?/Coming?/Sounds good!)。写出书面作文再逐字翻译=说得不自然。'},
    {mistake:'回答面试/口语考试问题太短', correction:'英文口语回答原则=A+1(观点+1个理由/1个例子)。Never只说Yes或No。例：Do you like reading?→Yes, I do, especially science fiction. Actually, I just finished a book called Dune — the world-building is incredible.至少三句话=完整回答。'},
    {mistake:'纠结发音完美不敢开口', correction:'口音≠发音。口音是正常的(印度口音/法式口音/中式口音都是合法英语变体)，发音是能让人听懂的。优先搞定3个发音要点：①th音(think=舌尖轻触上齿≠sink) ②长短元音(sheep≠ship/beach≠bitch) ③重音位置(DEvelop≠deVElop)。'}
  ],
  examTips: [
    {tip:'四六级口语自我介绍万能模板', detail:'20秒版=姓名+专业+兴趣爱好1个+期待1句。Hello, my name is..., I\'m a freshman/sophomore majoring in..., In my spare time, I enjoy..., and I\'m really looking forward to practicing my English with all of you today.背到能条件反射说出来。'},
    {tip:'双人互动环节：接话万能句式', detail:'同意=Absolutely!/I couldn\'t agree more./That\'s a great point. 补充=And to add to that,.../Building on what you said,.../That reminds me of... 转折=That\'s interesting, but have you considered...?/I see your point, however... 没听懂=Could you clarify what you mean by...?/Sorry, I didn\'t quite catch that, could you say it again?'},
    {tip:'口语考试最重要的是"keep talking"', detail:'卡壳≠不及格，沉默=不及格。想到什么说什么，说错了没关系。用填充句拖时间：That\'s a really interesting question.../Let me think about that for a moment.../Well, I\'ve never really thought about this before, but I suppose...卡壳时不要停下来——随便说什么都行，就是别说"Sorry I don\'t know"。'}
  ],
  selfTestQuestions: [
    {question:'What does STAR stand for in behavioral interview questions?', options:['A. Speak, Think, Act, Review','B. Situation, Task, Action, Result','C. Strategy, Target, Analysis, Report','D. Start, Try, Achieve, Reflect'], answer:'B', explanation:'STAR=Situation(情境)+Task(任务)+Action(行动)+Result(结果)。世界500强面试标准回答框架。'},
    {question:'How should you respond when you don\'t understand a question?', options:['A. Say "I don\'t know" and stay silent','B. Guess randomly','C. Politely ask for clarification','D. Change the topic'], answer:'C', explanation:'没听懂正确做法=礼貌请求澄清Could you please clarify...?/Could you elaborate on...?。最重要的是keep talking，不要沉默。'},
    {question:'What is the "yet" strategy in growth mindset?', options:['A. Saying "I can\'t do this yet" instead of "I can\'t do this"','B. Always finishing tasks immediately','C. Avoiding difficult challenges','D. Competing with others'], answer:'A', explanation:'加点yet=从"我不会"变成"我暂时还不会"=固定型思维→成长型思维的语言转换。这一词之差重塑你对困难的态度。'}
  ]
}

};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = knowledgeDataEnglish;
}

// Merge into global knowledgeDetails
if (typeof knowledgeDetails !== 'undefined') {
  Object.assign(knowledgeDetails, knowledgeDataEnglish);
}