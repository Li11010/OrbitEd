// ===== Web应用开发 知识详情数据 =====
var knowledgeDataWebdev = {

// ===== 第一章：HTML/CSS =====
webdev_htmlcss: { title: 'HTML/CSS', icon: '🎨', course: 'Web应用开发', courseId: 'webdev',
    desc: 'HTML/CSS是Web开发的"骨与皮"——HTML定义页面的语义结构（骨架），CSS负责视觉样式（皮肤）。从HTML5语义化标签到CSS3弹性布局，从选择器优先级到响应式设计——这一章帮你打下前端开发的坚实基础。',
    summaryCard: 'HTML5语义化：header(页眉)→nav(导航)→main(主体)→article(独立文章)→section(章节)→aside(侧边栏)→footer(页脚)——告别div大法，SEO+可访问性+可读性三赢。CSS选择器优先级：!important > 内联(1000) > ID(100) > 类/伪类/属性(10) > 元素/伪元素(1)——权值相加，高者胜。Flexbox一维布局：display:flex + justify-content(主轴) + align-items(交叉轴)——三行代码水平垂直居中。Grid二维布局：grid-template-columns + grid-template-rows——圣杯布局轻松搞定。响应式设计：Mobile First + @media断点 + rem/vw相对单位 + 弹性布局——一套代码适配全屏幕。',
    whyLearn: '一句话本质：HTML/CSS是前端工程师的"第一语言"——不会HTML/CSS就没有前端可言，所有框架（Vue/React/Angular）最终编译出来的都是HTML+CSS+JS。\n场景例子：你要复刻一个淘宝首页——HTML搭建导航栏/轮播图/商品卡片的结构→CSS控制颜色/间距/布局→不写JavaScript也能做出精美的静态页面。面试官100%会问Flex和Grid的区别，会问选择器优先级计算——这些都是CSS基础功。',
    keyPoints: [
        { id: 'webdev_html5_semantic', title: 'HTML5语义化标签', desc: '核心标签：header(页眉·通常放logo和导航)→nav(导航链接)→main(页面主体·每页只能用一次)→article(独立内容块·可独立分发)→section(页面章节·通常带标题)→aside(侧边栏·补充内容)→footer(页脚·版权/联系方式)。新增功能标签：time(日期时间)→figure+figcaption(图文并茂)→details+summary(折叠面板)→mark(高亮文本)。语义化三大好处：①SEO(搜索引擎理解页面结构·排名更高)→②可访问性(屏幕阅读器能按区域导航·盲人也能用)→③代码可读性(人类看<nav>比<div class="nav">直观10倍)。' },
        { id: 'webdev_css_priority_kp', title: 'CSS选择器优先级', desc: '优先级计算规则=四位数字(行内·ID·类·元素): !important(最高·尽量不用)→行内样式style=""(1000)→ID选择器#id(100)→类.class/伪类:hover/属性[name](10)→元素div/伪元素::before(1)。通配符*=0·继承=无优先级。计算方式：权值相加→#header .nav li = 100+10+1 = 111。相同优先级看源顺序：后面的覆盖前面的(层叠·Cascading)。最佳实践：避免!important→避免ID做样式→用BEM命名法(.block__element--modifier)控制嵌套深度。DevTools调试：Elements面板→选中元素→Styles栏→被划掉的属性=被更高优先级覆盖了。' },
        { id: 'webdev_flex_grid_kp', title: 'Flexbox与Grid布局', desc: 'Flexbox=display:flex→一维布局(行或列)。容器属性：flex-direction(主轴方向·row/column)→justify-content(主轴对齐·center/space-between)→align-items(交叉轴对齐·center/stretch)→flex-wrap(换行·wrap/nowrap)。子元素：flex:1 = flex-grow:1(放大比例) + flex-shrink:1(缩小比例) + flex-basis:0(初始大小)。经典技巧：水平垂直居中=display:flex+justify-content:center+align-items:center——三行搞定。Grid=display:grid→二维布局(行和列同时)。grid-template-columns: 1fr 2fr 1fr(三列·中间两倍宽)→grid-template-rows(定义行高)→grid-gap(间距)。grid-area命名区域→grid-template-areas定义布局→圣杯布局四行代码。Flex vs Grid：一维用Flex(导航栏·卡片列表)·二维用Grid(整体页面布局)——不是竞争·是配合。' },
        { id: 'webdev_responsive_kp', title: '响应式设计与媒体查询', desc: 'Mobile First=先设计手机版→再扩展到桌面→适应全屏幕尺寸。三套方案：①媒体查询@media (max-width: 768px) {...}——常用断点：手机<768·平板768-1024·桌面>1024→CSS在不同宽度自动切换。②相对单位：rem(相对于根html·默认16px→1rem=16px)→vw/vh(视口宽度/高度的1%)→%百分比。③弹性布局：Flex/Grid让内容自适应·不需要固定宽度。视口标签<meta name="viewport" content="width=device-width, initial-scale=1.0">——不加等于放弃移动端。实战：导航栏→手机用汉堡菜单(display:none→点击展开)·桌面横向展开。响应式图片：srcset属性+size属性→不同屏幕加载不同分辨率图片。' }
    ],
    keyPatterns: { patterns: ['HTML5语义化 = header + nav + main + article + section + aside + footer', 'CSS优先 = !important(∞) > 内联(1000) > ID(100) > 类(10) > 元素(1)', 'Flex = 一维布局（justify-content + align-items）', 'Grid = 二维布局（grid-template-columns + grid-template-rows）', '响应式 = Mobile First + @media + rem/vw + Flex'], explanation: 'HTML/CSS = Web开发的起点。HTML语义化让页面结构清晰，CSS优先级决定样式最终生效，Flex/Grid是现代布局双雄，响应式让一套代码适配所有屏幕。' },
    interviewQuestions: [
        { q: 'HTML5新增了哪些语义化标签？为什么要用它们替代div？', answer: '新增标签：header/nav/main/article/section/aside/footer。替代div的原因：①SEO搜索引擎能理解页面结构→排名更高。②可访问性→屏幕阅读器能按区域导航→盲人可用。③代码可读性→人类看<nav>比<div class="nav">直观。④便于维护→接手代码的人一眼就知道各区域的功能。语义化是HTML5最重要的设计理念——让网页从"仅人可读"变成"人机共读"。', examYears: [2022, 2023, 2024] },
        { q: 'CSS选择器优先级怎么计算？inline-style、#id、.class、div的权重各是多少？', answer: '优先级计算=四位权值：!important最高(核武器·尽量不用)→内联style=""(1000)→ID选择器#id(100)→类选择器.class/伪类/属性选择器(10)→元素选择器div/伪元素(1)。通配符*和继承没有权重。计算方式：权值相加→body #content .data img = 1+100+10+1 = 112。相同优先级时后面的覆盖前面的（层叠原则）。笔试高频题：div.class1#id → 1(div)+10(.class1)+100(#id)=111。', examYears: [2021, 2022, 2023] },
        { q: 'Flexbox和Grid布局的区别是什么？分别适合什么场景？', answer: 'Flexbox=一维布局(要么横向排·要么纵向排)——适合：导航栏、卡片列表、工具栏、表单排列。Grid=二维布局(行和列同时控制)——适合：整体页面布局、图片画廊、数据表格。核心区别：Flex是"内容驱动"(项目大小决定布局)、Grid是"布局驱动"(先画网格再放内容)。实际项目中两者配合使用：Grid做页面骨架(header+sidebar+main+footer)→Flex做各区域内部排列。', examYears: [2023, 2024] },
        { q: '移动端适配有哪几种方案？什么是Mobile First？', answer: '三种方案：①媒体查询@media+断点(手机<768·平板768-1024·桌面>1024)→不同宽度应用不同CSS。②相对单位rem/vw/vh→字体和尺寸随屏幕缩放。③Flex/Grid弹性布局→内容自适应。Mobile First=先设计手机版再扩展到桌面——因为手机屏幕最小必须先保证核心功能可用·然后逐步增强为大屏体验。配套：viewport meta标签必须写、响应式图片srcset、桌面hover效果在手机上替换为tap。', examYears: [2022, 2024] }
    ],
    relations: ['webdev_js', 'webdev_framework'],
    examHighlight: true, examYears: [2022, 2023, 2024],
    exampleQuestions: [
        { question: '用Flexbox实现一个水平居中的导航栏，其中logo在最左边，菜单项居中，登录按钮在最右边。', solution: 'HTML结构：<nav class="navbar"> → <div class="logo">Logo</div> → <div class="menu">菜单项...</div> → <button class="login">登录</button>。CSS关键：nav{display:flex; align-items:center; justify-content:space-between}——justify-content:space-between让三个区域平均分布（logo左·menu中·login右）。或使用margin-left:auto把login推到最右边：nav{display:flex} .login{margin-left:auto}。', hint: 'space-between = 两端对齐·中间自动分配，或 margin-left: auto = 把元素推到最右边', examYear: '2023 Web开发期中' },
        { question: '设计一个响应式页面布局：桌面端三列（侧栏+主内容+侧栏），平板端两列（侧栏+主内容），手机端单列堆叠。', solution: '桌面端：使用Grid——grid-template-columns: 250px 1fr 300px——定义三列宽度。平板端(@media max-width:1024px)：grid-template-columns: 200px 1fr——右侧侧栏移到主内容下方或隐藏。手机端(@media max-width:768px)：grid-template-columns: 1fr——所有内容纵向堆叠·导航变汉堡菜单。也可以使用Flexbox+flex-wrap实现类似的响应式效果。关键：移动端优先隐藏次要内容（如右侧侧栏）→用display:none在手机断点下隐藏。', hint: 'Grid定义列宽模板 + @media改变模板 = 响应式布局，手机先写·逐级增强', examYear: '2024 Web开发期末' }
    ],
    selfTestQuestions: [
        { question: 'HTML5语义化标签 <article> 和 <section> 有什么区别？', answer: 'article=独立完整的内容块（可独立分发·如一篇博客/一个论坛帖子）。section=页面中的章节（通常有标题·用于组织内容分组）。一个article可以包含多个section，一个section也可以包含多个article——取决于内容的独立性。', solutionLink: 'article=可独立分发的内容块，section=页面章节分组→article更"独立"' },
        { question: 'CSS中 em 和 rem 的区别是什么？', answer: 'em=相对于父元素的font-size（会层层叠加·嵌套越多越难控制）。rem=相对于根元素html的font-size（默认16px·全局统一缩放）。现代开发推荐rem——改一次根字号·整个页面等比缩放。', solutionLink: 'em相对于父元素·rem相对于根元素→rem更好控制全局比例' },
        { question: '如何用CSS实现一个三角形？', answer: '利用border的透明技巧：width:0; height:0; border-left:10px solid transparent; border-right:10px solid transparent; border-bottom:20px solid red——四个边框相接的地方形成对角·三个透明+一个有色=三角形。', solutionLink: '宽高为0 + 三个边框透明 + 一个边框有色 = CSS三角形' }
    ],
    knowledgeChain: [
        { step: 1, name: 'HTML语义化', desc: '语义化标签→SEO+可访问性+可读性→告别div大法→写出专业的前端代码' },
        { step: 2, name: 'CSS布局', desc: '选择器优先级→Flex(一维)→Grid(二维)→响应式(全屏适配)→CSS布局四件套' },
        { step: 3, name: '前端静态页面', desc: 'HTML+CSS→精美静态页面→配合JavaScript→完整的用户交互体验' }
    ]
},

// ===== 第二章：JavaScript =====
webdev_js: { title: 'JavaScript', icon: '📜', course: 'Web应用开发', courseId: 'webdev',
    desc: 'JavaScript是Web开发的"肌肉"——让静态页面动起来。从DOM操作到ES6+新特性，从Ajax异步请求到Promise/async-await——这一章帮你掌握前端交互的核心语言。',
    summaryCard: 'DOM操作：querySelector选择元素·createElement创建节点·事件三阶段(捕获→目标→冒泡)→事件委托性能优化。ES6+新特性：箭头函数(短的this不绑定)·解构({name,age})·模板字符串(`${变量}`)·let/const块级作用域·展开运算符(...)。Ajax与Fetch：Fetch=Promise风格·res.json()解析·需手动判断res.ok(HTTP错误不reject!)。Promise与async/await：三状态(pending→fulfilled/rejected)→.then链式→async/await同步风格写异步→try/catch捕获错误。',
    whyLearn: '一句话本质：JavaScript=前端开发的"唯一编程语言"——没有JS就没有用户交互，就没有现代Web体验。Vue/React/Angular三大框架的底层都是JS。\n场景例子：用户点击"加入购物车"按钮→JS监听click事件→Ajax发送请求到后端→收到响应后更新页面上的购物车数量（DOM操作）→用async/await管理异步流程→一气呵成。不懂JS就是不懂前端——所有框架都是JS的封装。',
    keyPoints: [
        { id: 'webdev_dom_kp', title: 'DOM操作与事件', desc: 'DOM=Document Object Model→浏览器把HTML解析成可编程的对象树。核心操作：document.querySelector/css选择器选取元素)·document.querySelectorAll(批量选取)→element.innerHTML/textContent读取或修改内容→document.createElement创建新元素→append/appendChild插入节点→remove删除节点。事件三阶段：①捕获Capture(从根到目标·默认不触发)→②目标Target(事件在目标元素触发)→③冒泡Bubbling(从目标到根·addEventListener默认此阶段)。event.stopPropagation()=阻止冒泡·event.preventDefault()=阻止默认行为(如阻止链接跳转·阻止表单提交)。事件委托=把事件监听放在父元素→通过event.target判断实际点击的子元素→减少监听器数量·动态元素也自动生效。' },
        { id: 'webdev_es6_kp', title: 'ES6+新特性', desc: 'ES6(ES2015)是JavaScript最重大的更新。核心特性：①箭头函数=()=>{}——更短·this不绑定(继承外层)→适合回调不适合对象方法和构造函数。②解构=const {name,age} = user / const [first,second] = arr——代码量减半。③模板字符串=`Hello ${name}`——告别'a'+b+'c'拼接地狱。④let/const块级作用域——var有变量提升和全局泄露问题→let/const解决。⑤Promise=异步链式调用(详见下一节)。⑥import/export模块化——拆分文件按需加载。⑦展开运算符...=复制合并对象/数组。⑧默认参数function f(x=1){}·rest参数function f(...args){}。' },
        { id: 'webdev_ajax_kp', title: 'Ajax与Fetch API', desc: 'Ajax=Asynchronous JavaScript And XML→不刷新页面发送HTTP请求获取数据。传统XHR：创建XMLHttpRequest对象→open('GET',url)→send→onreadystatechange监听→readyState===4表示完成。Fetch=现代替代方案→fetch(url).then(res=>res.json()).then(data=>console.log(data))——基于Promise·链式调用更简洁。关键差异：Fetch默认不携带cookie(需credentials:'include')→HTTP错误状态码(如404/500)不会触发reject(需手动检查res.ok)→不支持超时(需AbortController配合setTimeout)。POST请求：fetch(url, {method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify(data)})。表单上传：FormData对象+body直接传formData。' },
        { id: 'webdev_promise_kp', title: 'Promise与async/await', desc: 'Promise=异步操作的容器。三状态：pending(进行中)→fulfilled(resolve成功·.then处理)→rejected(reject失败·.catch处理)。链式调用：fetch().then().then().catch()——每个.then返回新Promise→解决回调地狱。Promise.all([p1,p2,p3])=并发执行·全成功才resolve(一错全错)→Promise.race=第一个完成的获胜。async/await=Promise的语法糖：async function f(){ const data = await fetch(url); }——await暂停函数执行·等待Promise结果→用同步风格写异步代码→try/catch直接捕获错误→代码量减半·可读性大幅提升。注意：for循环中await会串行阻塞→用Promise.all实现并行。' }
    ],
    keyPatterns: { patterns: ['DOM = querySelector + addEventListener + 事件委托', 'ES6 = 箭头函数(=>) + 解构 + 模板字符串 + let/const', 'Fetch = fetch(url).then(res=>res.json()).then(data=>{...})', 'Promise = .then链 + .catch + Promise.all + async/await', '事件流 = 捕获→目标→冒泡（默认冒泡阶段触发）'], explanation: 'JavaScript从简单的脚本语言演变为现代开发的核心。DOM操作+事件=交互基础·ES6+=现代语法·Fetch/Ajax=异步通信·Promise/async/await=异步管理·四者合力构成前端JS能力矩阵。' },
    interviewQuestions: [
        { q: '事件冒泡和事件捕获的区别？如何阻止冒泡？', answer: '事件流三阶段：①捕获Capture——从window→document→...→目标元素的父元素(由外向内)。②目标Target——事件在目标元素上触发。③冒泡Bubbling——从目标元素→父元素→...→window(由内向外)。addEventListener第三个参数：false(默认)=冒泡阶段触发·true=捕获阶段触发。阻止冒泡：event.stopPropagation()——注意会阻止后续所有冒泡处理→用event.stopImmediatePropagation()阻止同一元素上的其他监听器。最佳实践：用事件委托(监听父元素+event.target判断子元素)减少监听器。', examYears: [2022, 2023, 2024] },
        { q: '箭头函数和普通函数有什么区别？各适合什么场景？', answer: '三大区别：①this绑定——箭头函数没有自己的this·继承定义时的外层作用域/普通函数的this取决于调用方式(谁调指谁)。②构造函数——箭头函数不能new(没有prototype)。③arguments对象——箭头函数没有arguments·用rest参数(...args)替代。适用场景：箭头函数适合callbacks(如arr.map(x=>x*2))和闭包(不需要自己的this)→普通函数适合对象方法和需要动态this的场景。常见错误：在对象的method中用箭头函数→this会指向window而非该对象。', examYears: [2023, 2024] },
        { q: 'Promise的三种状态是什么？async/await比.then()好在哪？', answer: 'Promise三状态：pending(初始·未完成)→fulfilled(成功·调用resolve)→rejected(失败·调用reject)——状态一旦确定就不可逆。async/await优势：①代码更像同步·可读性大幅提升(不用层层嵌套.then)。②try/catch统一捕获同步和异步错误。③能使用for循环await(但注意串行·需Promise.all并行)。④调试方便(断点直接停在await行·不用在.then回调里设断点)。async函数自动返回Promise·await只能在async函数内使用——是Promise的语法糖·不是替代。', examYears: [2022, 2023, 2024] },
        { q: 'var、let、const的区别？为什么现在不推荐用var？', answer: 'var：①函数作用域(非块级·在{}内声明的var在外面也能访问)→造成变量泄露。②变量提升(声明提升到函数顶部·但赋值不提升)→容易产生undefined的意外。③可以重复声明→覆盖了也不报错·难排查bug。let：块级作用域({}内)→不可重复声明→无变量提升(TDZ暂时性死区·声明前访问报错)。const：块级作用域→声明时必须赋值→不可修改(但对象属性可以改·内存地址不变即可)。现代开发：默认用const→需要重新赋值用let→彻底放弃var。', examYears: [2021, 2022, 2023] }
    ],
    relations: ['webdev_htmlcss', 'webdev_framework', 'webdev_backend'],
    examHighlight: true, examYears: [2022, 2023, 2024],
    exampleQuestions: [
        { question: '用async/await实现三个依赖的API调用：先登录→拿用户信息→拿订单列表，任何一个失败都要显示错误提示。', solution: 'async function loadUserOrders() { try { const loginRes = await fetch("/api/login", {method:"POST", body:JSON.stringify({user,pass})}); if(!loginRes.ok) throw new Error("登录失败"); const loginData = await loginRes.json(); const userRes = await fetch(`/api/user/${loginData.userId}`); if(!userRes.ok) throw new Error("获取用户失败"); const user = await userRes.json(); const ordersRes = await fetch(`/api/orders?userId=${user.id}`); if(!ordersRes.ok) throw new Error("获取订单失败"); const orders = await ordersRes.json(); return {user, orders}; } catch(e) { showError(e.message); return null; } }——关键：try/catch统一捕获异步错误·throw停止后续执行。', hint: 'async函数内await串行调用 + try/catch统一捕获 → 好比.then().then().catch()但代码干净10倍', examYear: '2024 Web开发期中' },
        { question: '有一个ul列表，里面有1000个li，需要给每个li绑定click事件，怎么做性能最优？', solution: '使用事件委托——把事件监听器放在ul上而不是每个li上：ul.addEventListener("click", function(e) { if(e.target.tagName === "LI") { console.log("点击了第", Array.from(ul.children).indexOf(e.target)+1, "项"); } })。优势：①只绑定一个监听器→节省内存(从1000个降到1个)。②动态添加的li也自动生效(无须重新绑定)。③代码简洁。原理：click事件从li冒泡到ul→在ul上通过event.target识别实际被点击的li。', hint: '事件委托=监听父元素 + event.target判断子元素 → 性能1000倍提升', examYear: '2023 Web开发期末' }
    ],
    selfTestQuestions: [
        { question: 'null 和 undefined 的区别是什么？', answer: 'undefined=变量已声明但未赋值(默认值)·函数无return返回undefined。null=开发者主动赋值为空(表示"没有对象")。typeof null = "object"(JS历史遗留bug)。==时null==undefined为true·===时为false。', solutionLink: 'undefined=未定义(默认); null=空(主动设置)——typeof null="object"是JS历史bug' },
        { question: '== 和 === 的区别是什么？', answer: '== 会做类型转换再比较(1=="1"→true!!!容易出bug)。=== 不仅比值还比类型(1==="1"→false·更安全)。开发中永远使用===，除非你真的知道你在做什么(用==判断null/undefined同时)。', solutionLink: '== 类型转换后比较(宽松); === 类型和值都相同(严格)——开发永远用===' },
        { question: '什么是闭包（Closure）？', answer: '闭包=一个函数能记住并访问它被定义时所在的作用域内的变量——即使这个作用域已经执行完了。经典例子：function outer(x){ return function inner(y){ return x+y } }——inner能访问outer的x·即使outer已经执行完毕。用途：数据私有化·函数工厂·模块模式。', solutionLink: '闭包=函数+它能访问的外部变量——记住"出生地"的环境' }
    ],
    knowledgeChain: [
        { step: 1, name: 'DOM基础', desc: '选择器·创建元素·事件监听→页面交互的第一步→让HTML动起来' },
        { step: 2, name: 'ES6+语法', desc: '箭头函数·解构·Promise·模块化→现代JS必备→写得更少·做得更多' },
        { step: 3, name: '异步编程', desc: 'Ajax→Fetch→Promise→async/await→从回调地狱到同步风格→优雅地处理所有异步' },
        { step: 4, name: '前端工程师', desc: 'HTML+CSS+JS核心三件套→静态页面+交互+异步→前端岗位最基础的技能栈' }
    ]
},

// ===== 第三章：前端框架 =====
webdev_framework: { title: '前端框架', icon: '⚛️', course: 'Web应用开发', courseId: 'webdev',
    desc: '前端框架是现代Web开发的"发动机"——Vue和React让复杂的页面交互变得简单可维护。从组件化思想到状态管理，从路由到生命周期——这一章帮你从原生JS跨越到工业化前端开发。',
    summaryCard: 'Vue核心：响应式数据(Proxy劫持)→模板语法(v-model/v-for/@click)→单文件组件.vue→Composition API(setup+ref+reactive)→Vue Router+Pinia。React核心：虚拟DOM+Diff算法→JSX语法→函数组件+Hooks(useState/useEffect/useContext)→React Router+Redux/Zustand。组件化思想：单一职责·高内聚低耦合→Props父传子·Emit子传父→可复用积木。状态管理：全局store=单一数据源→解决跨组件共享数据→Vuex/Pinia/Redux。路由：URL↔组件映射→SPA单页应用体验。',
    whyLearn: '一句话本质：前端框架=用工业化方式组织前端代码——从手工作坊(原生JS)进化为流水线工厂(组件化+状态管理+路由)。\n场景例子：你做一个包含用户登录、商品列表、购物车、订单管理的电商站→原生JS操作DOM很快变成意大利面代码→用Vue/React拆分组件：<LoginBox> <ProductList> <Cart> <OrderForm>——每个组件独立开发·独立测试·可复用→代码清晰·维护轻松·团队协作高效。',
    keyPoints: [
        { id: 'webdev_vue_kp', title: 'Vue核心概念', desc: 'Vue=渐进式框架——可以只用一个页面引入script标签·也可以用Vue CLI/Vite创建完整工程。响应式原理：Vue2(Object.defineProperty劫持getter/setter)→Vue3(Proxy代理·性能更好·能监听数组和新增属性)。模板语法：插值{{ expression }}、v-bind(:动态绑定属性)、v-if(条件渲染·DOM移除)/v-show(display:none隐藏)、v-for(:key遍历)、v-model(双向绑定·表单福音)、v-on(@事件监听)。单文件组件.vue=<template>模板 + <script>逻辑 + <style scoped>样式——一个文件=一个组件·独立·完整。Composition API(Vue3重点)：setup()函数+ref/reactive定义响应式+onMounted生命周期+computed计算属性+watch监听——比Options API更函数式·逻辑复用更灵活。' },
        { id: 'webdev_react_kp', title: 'React核心概念', desc: 'React=Facebook开源的函数式前端框架。虚拟DOM=JS对象模拟DOM树→数据变化→生成新虚拟DOM→Diff对比→只更新变化的最小部分真实DOM(数据库索引般的高效)。JSX=JavaScript+XML→在JS中写类似HTML的语法→经Babel编译为React.createElement()。函数组件=返回JSX的普通函数→配合Hooks获得状态和副作用能力。三大核心Hook：①useState(状态管理→const [count,setCount]=useState(0))→②useEffect(副作用·替代生命周期的componentDidMount/Update/Unmount)→③useContext(跨组件共享数据·避免props层层传递)。其他重要Hooks：useRef(DOM引用)、useMemo(缓存计算结果)、useCallback(缓存函数引用)。' },
        { id: 'webdev_component_kp', title: '组件化开发思想', desc: '组件=独立·可复用·可组合的UI单元——像乐高积木→小组件拼成大组件→大组件拼成页面。三大好处：①复用——同一个<Button>在导航·购物车·注册都在用(改一处·全局更新)。②隔离——每个组件自己管自己的状态和样式(改A不影响B·用scoped/style module限制CSS作用域)。③可组合——<Page> = <Header> + <Sidebar> + <ProductList> + <Footer>(积木式拼接)。拆分原则：①单一职责——一个组件只做一件事(Button不关心按钮文字是什么·由props传)。②高内聚低耦合——组件内部逻辑完整·对外只通过props和events通信。③从大到小——先规划页面→拆成模块→再拆为基础组件。实战：<Card>组件=image+title+price+button→在首页和商品列表页复用。' },
        { id: 'webdev_router_state_kp', title: '状态管理与路由', desc: '状态管理=跨组件·跨页面共享数据的解决方案。为什么需要：用户登录信息·购物车数量·主题设置→这些数据多个组件都需要→通过props一层层传递太繁琐(prop drilling)→全局store=所有组件直接读写。Vuex/Pinia(Vue)：定义store=state(数据)+getters(计算属性)+actions(异步操作)+mutations(Pinia去掉了连这个)。Redux/Zustand(React)：reducer纯函数=当前state+action→新state(不可变更新)。路由=SPA的页面切换机制——不刷新页面·URL变了→组件换了。Vue Router/React Router：<router-link>导航·<router-view>出口·router.push()编程导航·路由守卫beforeEach(认证·权限·埋点)。' }
    ],
    keyPatterns: { patterns: ['Vue = 响应式数据 + 模板语法(指令) + 单文件组件.vue + Composition API', 'React = 虚拟DOM + JSX + 函数组件 + Hooks(useState/useEffect)', '组件 = 独立·可复用·可组合 → Props(父传子) + Events($emit/回调)(子传父)', '状态管理 = 全局Store = 数据共享 = 单一真相源', '路由 = URL ↔ 组件映射 → SPA单页应用核心'], explanation: '前端框架 = 用工业化的方式组织前端代码。Vue/React解决的核心问题是：如何高效地把数据映射到页面上。组件化+状态管理+路由=现代前端三件套。' },
    interviewQuestions: [
        { q: 'Vue和React的核心区别是什么？选型时怎么考虑？', answer: '核心区别：①设计理念——Vue渐进式(小项目直接引入·大项目用Vite)、React只做UI(需配合第三方库)。②语法——Vue模板HTML-like(<template>)、React JSX(JS中写HTML)。③响应式——Vue自动追踪依赖(数据变了自动更新对应DOM)、React手动调用setState(状态变了重新执行组件函数)。④学习曲线——Vue更平缓(HTML基础·概念少)、React略陡(JS功底要求高·生态选择多)。选型：中小项目·快速开发→Vue。大型应用·生态需求→React(社区更大·库更多)。国内Vue应用广泛·国外React更主流——两个都学最好。', examYears: [2023, 2024] },
        { q: '什么是虚拟DOM？它比直接操作DOM快在哪里？', answer: '虚拟DOM=用JS对象模拟真实DOM树。工作流程：数据变化→生成新的虚拟DOM树→Diff算法对比新旧两棵树→找出最小差异→批量更新真实DOM。它不一定是"最快"的(原生DOM操作也不慢)——优势在于：①自动批量DOM操作(减少重排重绘)→②开发者不用想"怎么最快更新DOM"(框架帮你做)→③跨平台(WeeX/React Native用的就是虚拟DOM渲染到原生组件)。核心价值=开发体验的飞跃——你只需声明"我想让页面长这样"·框架帮你高效实现。', examYears: [2022, 2023] },
        { q: '前端状态管理为什么需要？Vuex/Redux解决了什么问题？', answer: '核心问题=跨组件数据共享。当你10个组件都需要用户登录状态→通过props从App一层层传到第10层(prop drilling地狱)→代码难以维护。状态管理解决：全局store=所有组件可直接读/写→数据流单向(dispatch→state变化→组件重新渲染)。解决了：①数据共享(不用props层层传递)→②状态可预测(统一管理·devtools追踪)→③大型应用的代码组织(按模块拆分store)。但不要过度使用——简单的父子通信用props/emit就够了·只有多组件共享的数据才放store。', examYears: [2024] },
        { q: '什么是SPA单页应用？和传统多页应用有什么区别？', answer: 'SPA=Single Page Application→整个Web应用只有最开始加载一个HTML页面→通过路由切换显示不同组件→页面不刷新但URL变(HTML5 History API)。优点：①用户体验流畅(无白屏闪烁·像原生App)→②前后端分离(前端独立开发部署)→③服务器压力小(只传数据JSON·不传HTML)。缺点：①首屏加载慢(一次加载所有JS)→②SEO不友好(JS渲染的内容·搜索引擎爬虫看不到)→③内存占用高(页面不刷新·JS对象不释放)。解决方案：SSR服务端渲染(Nuxt.js/Next.js)+代码分割(lazy loading)改善首屏和SEO。传统MPA多页应用=每次点击导航→服务器返回新页面HTML→页面刷新(白屏)。', examYears: [2023, 2024] }
    ],
    relations: ['webdev_js', 'webdev_backend'],
    examHighlight: true, examYears: [2023, 2024],
    exampleQuestions: [
        { question: '用Vue3写一个简单的计数器组件：显示数字+点击按钮+1/-1/重置，用Composition API实现。', solution: '<template><div><h1>{{count}}</h1><button @click="inc">+1</button><button @click="dec">-1</button><button @click="reset">重置</button></div></template>。<script setup>import {ref} from "vue"; const count=ref(0); const inc=()=>count.value++; const dec=()=>count.value--; const reset=()=>count.value=0;</script>。——关键：setup语法糖·ref用.value访问·模板中自动解包。', hint: 'ref(0)定义响应式变量→模板自动解包→修改必须.value', examYear: '2024 Web开发期末' },
        { question: '设计一个TodoList组件结构：包含添加待办、展示列表、标记完成、删除四个功能。请画出组件树并说明数据流。', solution: '组件树：<App> → <AddTodo @add="handleAdd"> + <TodoList :todos="todos" @toggle="handleToggle" @delete="handleDelete"> → <TodoItem v-for v-bind @toggle @delete>。数据流：App用ref([])管理todos数组→AddTodo通过$emit("add", newTodo)向上传→App push到数组→通过:todos props传给TodoList→TodoItem展示每一项→勾选/删除通过$emit向上传→App修改对应项。单向数据流：数据从App向下流(props)→事件从子向上冒(emit)→状态始终在顶层。', hint: '顶层管理所有状态(props向下+事件向上=单向数据流)→子组件只管展示和触发事件', examYear: '2023 Web开发期中' }
    ],
    selfTestQuestions: [
        { question: 'Vue中 v-if 和 v-show 的区别是什么？', answer: 'v-if=DOM元素会被移除和重新创建(切换成本高→适合运行时不常切换的场景)。v-show=元素始终在DOM中·用CSS display:none隐藏(初始渲染成本高→切换成本低·适合频繁切换)。', solutionLink: 'v-if=销毁重建(切换贵·初始化便宜); v-show=display:none(初始化贵·切换便宜)' },
        { question: 'React中 useState 和 useEffect 分别解决什么问题？', answer: 'useState=在函数组件中管理状态·触发重新渲染。useEffect=处理副作用(数据请求·DOM操作·订阅)——替代类组件的componentDidMount/componentDidUpdate/componentWillUnmount。', solutionLink: 'useState=状态; useEffect=副作用(请求·订阅·DOM操作)——二者覆盖90%需求' },
        { question: 'React中 key 属性有什么用？为什么不用index作为key？', answer: 'key=帮助React识别哪些元素变了·高效更新虚拟DOM。用index有问题：列表首部插入一项→所有后续项的index都变了→React误以为所有项都变了→全部重新渲染·性能差。用唯一且稳定的id(如数据id)作为key→React能精准判断哪些项新增/删除/移动。', solutionLink: 'key=唯一稳定标识; index当key=插入删除导致全部重渲染→用数据id' }
    ],
    knowledgeChain: [
        { step: 1, name: '从原生到框架', desc: '手动DOM操作→数据驱动视图→框架帮你自动更新页面→开发效率质的飞跃' },
        { step: 2, name: '组件化', desc: '页面=组件树→每个组件独立开发→像乐高一样拼接→代码复用和维护性大幅提升' },
        { step: 3, name: '状态+路由', desc: '全局store管理数据→路由管理页面跳转→SPA单页应用→接近原生App的用户体验' },
        { step: 4, name: '前端专业开发', desc: 'HTML+CSS+JS基础→Vue/React框架→组件化+状态+路由→前端岗位核心竞争力' }
    ]
},

// ===== 第四章：后端入门 =====
webdev_backend: { title: '后端入门', icon: '🖥️', course: 'Web应用开发', courseId: 'webdev',
    desc: '后端入门帮你打通全栈的"最后一公里"。从Node.js+Express搭建API到RESTful接口设计，从MySQL/MongoDB数据库连接到前后端联调和部署——这一章让你从前端工程师进化为全栈开发者。',
    summaryCard: 'Node.js=JS的服务器运行环境(V8引擎+事件驱动+非阻塞I/O)→用了JS会前端就会后端。Express=最轻量Node框架——const app=express()→app.get/post路由→中间件链(req→bodyParser→cors→router→res)→app.listen启动。RESTful API=名词(/users)+HTTP动词语义化(GET查·POST增·PUT改·DELETE删)+状态码语义化(200·201·400·404·500)+无状态+JSON格式——前后端协作的通用契约。数据库：SQL(MySQL·表格+JOIN+ACID)vs NoSQL(MongoDB·文档JSON·灵活schema)→Node连接mysql2/mongoose。前后端联调：跨域CORS→开发用Vite proxy→生产用Nginx反向代理→永远不关安全头。部署：前端dist静态文件·后端pm2守护进程——Nginx统一入口+HTTPS。',
    whyLearn: '一句话本质：后端入门=从前端到全栈的跨越——学完后你能独立完成一个完整网站(前端页面+后端API+数据库)。就业招聘上"全栈=薪资+30%~50%"。\n场景例子：你做了一个漂亮的Todo页面(前端Vue)→现在需要数据持久化(刷新页面数据不丢)→搭建Express后端→创建/api/todos路由→连接MySQL存储→前端fetch调用API→完成全栈闭环。从前端到后端就是这一层API+数据库。',
    keyPoints: [
        { id: 'webdev_node_kp', title: 'Node.js与Express', desc: 'Node.js=让JS脱离浏览器运行在服务器上→基于Chrome V8引擎→事件驱动·非阻塞I/O(单线程+异步回调→高效处理高并发)。Express=Node.js最流行的Web框架→三行代码启动服务器：const express=require("express"); const app=express(); app.listen(3000, ()=>console.log("Server running"))。中间件Middleware=处理请求的函数链→请求(req)→中间件1(bodyParser解析JSON)→中间件2(cors跨域处理)→中间件3(路由处理)→响应(res)→每个中间件可以req(读请求)/res(写响应)/next(交给下一个)。常见中间件：express.json()解析JSON请求体·cors()跨域·morgan()日志·helmet()安全头。路由：app.get("/api/users", handler)、app.post("/api/users", handler)——RESTful风格。' },
        { id: 'webdev_rest_kp', title: 'RESTful API设计', desc: 'REST=Representational State Transfer——一种Web API的设计风格。五大原则：①资源用名词复数(/users·不是/getUsers)→②HTTP方法=动词：GET(查询·安全·幂等)、POST(新增·非幂等)、PUT/PATCH(全部/部分更新·幂等)、DELETE(删除·幂等)→③状态码语义化：200(OK成功)、201(Created已创建)、400(Bad Request参数错误)、401(Unauthorized未认证)、403(Forbidden无权限)、404(Not Found不存在)、500(服务器内部错误)→④版本控制：/api/v1/users(URL版本)或Header版→⑤无状态：每个请求包含所有认证信息(不依赖服务端Session·用JWT)。分页：?page=1&limit=20→返回{data:[...], total:100, page:1, limit:20}。过滤/排序/搜索：?role=admin&sort=-createdAt&q=keyword。' },
        { id: 'webdev_db_kp', title: '数据库连接（MySQL/MongoDB）', desc: 'SQL关系型(MySQL/PostgreSQL)=结构化·表格+行列→预定义Schema(列名+类型)→JOIN关联查询→事务ACID(原子·一致·隔离·持久)→适合电商订单·财务系统。NoSQL文档型(MongoDB)=JSON文档存储→灵活的Schema(同一集合内文档结构可不同)→嵌套子文档(无需JOIN)→适合内容管理·日志·快速迭代。Node.js连接MySQL：npm install mysql2→创建连接池const pool=mysql.createPool({host,user,password,database})→pool.execute("SELECT * FROM users WHERE id=?", [id])→参数化查询防SQL注入。Node.js连接MongoDB：npm install mongoose→定义Schema({name:String, age:Number})→const User=mongoose.model("User", schema)→User.find({age:{$gt:18}})→异步await。选择建议：个人项目SQLite·小团队MySQL·快速迭代MongoDB。' },
        { id: 'webdev_deploy_kp', title: '前后端联调与部署', desc: '跨域CORS=Cross-Origin Resource Sharing→浏览器同源策略(协议+域名+端口必须相同)阻止跨域请求→前后端分离必然跨域。解决方案：①开发环境——前端devServer proxy(如Vite: proxy: {"/api": {target: "http://localhost:5000"}})→开发时绕过同源。②生产环境——Nginx反向代理：location /api { proxy_pass http://backend:5000; }→同一域名·同端口·无跨域。③后端设响应头(仅开发用)：res.setHeader("Access-Control-Allow-Origin","*")——生产不推荐全开。部署三件套：①前端：npm run build→dist静态文件→②Nginx：serve前端dist+反向代理/api到后端→③后端：Node.js用pm2守护(自动重启·负载均衡)·或Docker容器化。HTTPS：Let's Encrypt免费证书+Nginx配置→生产必备。' }
    ],
    keyPatterns: { patterns: ['Express = const app=express() + 路由 + 中间件链 + app.listen()', 'RESTful = /名词 + HTTP动词 + 状态码 + JSON + 无状态', 'Node+MySQL = mysql2连接池 + 参数化查询(防注入)', 'Node+MongoDB = mongoose Schema + Model.find() 异步', '前后端分离 = 开发proxy + 生产Nginx反向 → 解决跨域'], explanation: '后端入门 = 从"只写页面"到"能建完整的Web服务"。Node.js让前端工程师用JS写后端、RESTful是前后端协作的语言、数据库让数据永久保存、联调部署让项目真正上线。' },
    interviewQuestions: [
        { q: 'Express中间件是什么？它的执行顺序是怎样的？', answer: '中间件=处理请求的函数·签名为(req, res, next)。执行顺序=代码注册顺序(先注册的先执行)→每个中间件可以：①处理请求并结束(如送错误res.status(401).end())→②交给下一个next()→③拦截并修改req/res。洋葱模型：请求进入→中间件1(before)→中间件2(before)→路由处理→中间件2(after)→中间件1(after)→响应出去。如果某个中间件不调next()也不end()→请求会挂起(报timeout)。常见模式：app.use(express.json())先执行(所有路由都需要)→app.use("/api", authMiddleware)特定路径需要认证→app.get("/api/data", handler)最后处理。', examYears: [2023, 2024] },
        { q: '如何防止SQL注入？参数化查询的原理是什么？', answer: 'SQL注入=用户输入恶意的SQL片段→如输入"1 OR 1=1"→变成SELECT * FROM users WHERE id=1 OR 1=1→查出所有用户。解决方案=永远不要拼接SQL字符串。参数化查询：SELECT * FROM users WHERE id=?→把用户输入作为参数（而非SQL的一部分）传给数据库→数据库将参数和SQL分别编译→参数值永远不会被当成SQL执行。Node.js示例：pool.execute("SELECT * FROM users WHERE id=?", [userId])——userId值被自动转义·安全。ORM(如Prisma/Sequelize)内部也使用参数化查询→推荐在项目中使用ORM。', examYears: [2022, 2023] },
        { q: '什么是JWT？前后端分离如何做用户认证？', answer: 'JWT=JSON Web Token→由三部分组成：Header(算法)+Payload(用户数据·不存密码!)+Signature(签名防篡改)。认证流程：①用户登录→后端校验密码→生成JWT(用密钥签名)→返回前端→②前端存localStorage/sessionStorage→③后续请求在Authorization头加上Bearer token→④后端中间件验证签名→解析出userId→确认身份。优势：无状态(服务端不用存session)→适合分布式(多个服务器都能验证同一个token)→跨域方便。注意：token存localStorage有XSS风险→用HttpOnly Cookie更安全(但跨域需要额外配置)。token过期后刷新Token流程=accessToken(短·15min)+refreshToken(长·7天)。', examYears: [2024] },
        { q: 'MySQL和MongoDB的区别？什么时候选哪个？', answer: 'MySQL关系型：表格+行列+固定Schema→JOIN关联→事务ACID→适合：电商订单(跨表关联)、财务(事务保障)、社交关系(复杂关联查询)。MongoDB文档型：JSON文档+灵活Schema→嵌套子文档→无JOIN(冗余存储)→适合：内容管理(文章结构多变)、日志数据(海量写入·灵活)、实时分析(快速迭代·不受Schema限制)。不是"哪个更好"的问题→是"你的数据结构适合哪个"的问题。现代项目常用MySQL+Redis(缓存)组合→MySQL保证数据一致·Redis保证访问速度。', examYears: [2023, 2024] }
    ],
    relations: ['webdev_framework'],
    examHighlight: true, examYears: [2023, 2024],
    exampleQuestions: [
        { question: '从零搭建一个完整的用户注册登录API，包含注册、登录、获取用户信息三个接口。', solution: '技术栈：Express+JWT+MySQL。①注册POST /api/auth/register: 接收用户名+密码→bcrypt哈希密码→INSERT INTO users→返回201。②登录POST /api/auth/login: 查数据库→bcrypt比对密码→生成JWT→返回{token, user}。③获取信息GET /api/auth/me: auth中间件验证JWT→从token解析userId→查数据库→返回用户信息(不含密码)。auth中间件实现：function auth(req,res,next){ const token=req.headers.authorization?.split(" ")[1]; try{ req.user=jwt.verify(token, SECRET); next(); }catch{ res.status(401).json({error:"请先登录"}); } }。', hint: '注册=哈希密码+INSERT·登录=验证密码+返回JWT·认证=中间件验证token+解析userId', examYear: '2024 Web开发期末' },
        { question: '前后端分离部署时，如何处理跨域问题？请描述开发环境和生产环境的不同方案。', solution: '开发环境：①前端devServer配置proxy——所有/api请求转发到后端localhost:5000→绕过浏览器同源限制。②后端启用cors中间件(仅开发)：app.use(cors({origin:"http://localhost:3000"}))。生产环境：推荐Nginx反向代理方案——前端dist和后端API都通过同一个域名/端口访问(如www.example.com)→前端静态文件由Nginx直接serve→/api/*路径proxy_pass到内部后端端口(不暴露公网)→完全没有跨域问题。Nginx配置核心：server{ listen 80; root /var/www/dist; location / { try_files $uri /index.html; } location /api/ { proxy_pass http://127.0.0.1:5000; } }。', hint: '开发=DevServer Proxy + 生产=Nginx反向代理→同域名无跨域', examYear: '2023 Web开发期中' }
    ],
    selfTestQuestions: [
        { question: 'Node.js的 require 和 ES6的 import 有什么区别？', answer: 'require=CommonJS规范(Node.js默认·同步加载·可在代码任意位置使用·module.exports导出)。import=ES6规范(静态分析·异步加载·必须放在文件顶部·export default/export导出)。Node.js最新版已支持import(需package.json加"type":"module"或在.mjs文件中)。', solutionLink: 'require=Node老规范(同步·动态); import=ES6新规范(静态·异步)——趋势是import' },
        { question: 'HTTP状态码 301 和 302 的区别是什么？', answer: '301=永久重定向(浏览器缓存·下次直接跳新URL→SEO权重转移)。302=临时重定向(浏览器不缓存·每次先访问原URL→适合临时维护页)。301常用于域名变更·HTTP跳HTTPS。', solutionLink: '301=永久(缓存·权重转移); 302=临时(每次先访问原URL)' },
        { question: '什么是 RESTful API 的"幂等性"？哪些HTTP方法是幂等的？', answer: '幂等=同一个请求执行1次和执行100次·结果相同(不会产生额外副作用)。GET(只读·天然幂等)、PUT(全部更新·不管几次都是那个值)、DELETE(删完再删还是删除态)——都是幂等的。POST=非幂等(每次新增一条·执行100次创建100条)。', solutionLink: '幂等=多次执行结果相同→GET/PUT/DELETE幂等·POST不幂等' }
    ],
    knowledgeChain: [
        { step: 1, name: 'Node.js', desc: 'JS走出浏览器→事件驱动+非阻塞I/O→Node让前端使者用JS写服务器→零语言切换' },
        { step: 2, name: 'API+数据库', desc: 'Express搭建RESTful API→MySQL/MongoDB持久存储→从临时内存到永不过期的数据' },
        { step: 3, name: '联调+部署', desc: 'CORS跨域解决→前后端打通→Nginx部署上线→你的网站全世界能访问' },
        { step: 4, name: '全栈开发', desc: '前端(Vue/React)+后端(Node/Express)+数据库(MySQL/MongoDB)→独立完成完整Web项目→是否全栈就看这一步' }
    ]
},

};

// 合并到全局 knowledgeDetails
if(typeof knowledgeDataWebdev === 'object'){ Object.assign(knowledgeDetails, knowledgeDataWebdev); }