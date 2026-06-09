const fs = require('fs');
let html = fs.readFileSync('knowledge.html', 'utf-8');

// Escape function for single-quoted JS strings
function escS(s) {
    return s.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n');
}

// All 5 practice question sets
const allPQ = {
    // 1. datastruct_linear - 线性表
    linear: [
        {id:'lc_206',title:'反转链表',lc:206,diff:'easy',
         desc:'给你单链表的头节点 head，请你反转链表，并返回反转后的链表。',
         hint:'三指针法：prev(已翻转部分头)、cur(当前结点)、next(暂存下一结点)。每轮：保存next→cur.next指向prev→prev和cur双双前移。就像接力赛手递手传棒，关键是不能丢棒。',
         c:'struct ListNode* reverseList(struct ListNode* head){\n    struct ListNode* prev=NULL;\n    struct ListNode* cur=head;\n    while(cur){\n        struct ListNode* next=cur->next;\n        cur->next=prev;\n        prev=cur;\n        cur=next;\n    }\n    return prev;\n}',
         py:'def reverseList(head):\n    prev=None\n    cur=head\n    while cur:\n        next=cur.next\n        cur.next=prev\n        prev=cur\n        cur=next\n    return prev'},
        {id:'lc_141',title:'环形链表',lc:141,diff:'easy',
         desc:'给定一个链表，判断链表中是否有环。如果链表中存在环则返回 true，否则返回 false。',
         hint:'快慢指针赛跑：slow每次走1步，fast每次走2步。如果有环，fast会在环里追上slow（就像操场上跑得快的会套圈跑得慢的）。如果没环，fast会先到null。',
         c:'bool hasCycle(struct ListNode* head){\n    if(!head||!head->next)return false;\n    struct ListNode* slow=head;\n    struct ListNode* fast=head->next;\n    while(slow!=fast){\n        if(!fast||!fast->next)return false;\n        slow=slow->next;\n        fast=fast->next->next;\n    }\n    return true;\n}',
         py:'def hasCycle(head):\n    if not head or not head.next:\n        return False\n    slow=head\n    fast=head.next\n    while slow!=fast:\n        if not fast or not fast.next:\n            return False\n        slow=slow.next\n        fast=fast.next.next\n    return True'},
        {id:'lc_21',title:'合并两个有序链表',lc:21,diff:'easy',
         desc:'将两个升序链表合并为一个新的升序链表并返回。新链表是通过拼接给定的两个链表的所有节点组成的。',
         hint:'双指针归并：用一个哑结点(dummy)当哨兵，然后比较l1和l2的当前值，谁小就把谁接到结果链表后面。最后把剩下的那串直接挂上去。就像两列按身高排好的小朋友合并成一列——每次挑两列中最矮的出列。',
         c:'struct ListNode* mergeTwoLists(struct ListNode* l1, struct ListNode* l2){\n    struct ListNode dummy={0,NULL};\n    struct ListNode* tail=&dummy;\n    while(l1&&l2){\n        if(l1->val<l2->val){tail->next=l1;l1=l1->next;}\n        else{tail->next=l2;l2=l2->next;}\n        tail=tail->next;\n    }\n    tail->next=l1?l1:l2;\n    return dummy.next;\n}',
         py:'def mergeTwoLists(l1,l2):\n    dummy=ListNode(0)\n    tail=dummy\n    while l1 and l2:\n        if l1.val<l2.val:\n            tail.next=l1\n            l1=l1.next\n        else:\n            tail.next=l2\n            l2=l2.next\n        tail=tail.next\n    tail.next=l1 or l2\n    return dummy.next'}
    ],
    // 2. datastruct_stack_queue - 栈与队列
    stackQueue: [
        {id:'lc_20',title:'有效的括号',lc:20,diff:'easy',
         desc:'给定一个只包括 ( ) { } [ ] 的字符串 s，判断字符串是否有效。',
         hint:'栈的经典应用：遇到左括号入栈，遇到右括号检查栈顶是否匹配。最后栈空才算全匹配。',
         c:'bool isValid(char* s){\n    char stack[10000];int top=-1;\n    for(int i=0;s[i];i++){\n        if(s[i]==\'(\'||s[i]==\'[\'||s[i]==\'{\')stack[++top]=s[i];\n        else{\n            if(top==-1)return false;\n            char c=stack[top--];\n            if(s[i]==\')\'&&c!=\'(\')return false;\n            if(s[i]==\']\'&&c!=\'[\')return false;\n            if(s[i]==\'}\'&&c!=\'{\')return false;\n        }\n    }\n    return top==-1;\n}',
         py:'def isValid(s):\n    stack=[]\n    pairs={\')\':\'(\',\']\':\'[\',\'}\':\'{\'}\n    for ch in s:\n        if ch in \'([{\':\n            stack.append(ch)\n        else:\n            if not stack or stack.pop()!=pairs[ch]:\n                return False\n    return not stack'},
        {id:'lc_232',title:'用栈实现队列',lc:232,diff:'easy',
         desc:'请你仅使用两个栈实现先入先出队列。队列应当支持 push、pop、peek、empty 操作。',
         hint:'双栈倒腾法：一个输入栈(inStack)负责push，一个输出栈(outStack)负责pop。pop时如果outStack为空，就把inStack的元素全部倒到outStack。',
         c:'typedef struct{int inStack[100];int outStack[100];int inTop;int outTop;}MyQueue;\nMyQueue* myQueueCreate(){MyQueue* q=malloc(sizeof(MyQueue));q->inTop=q->outTop=-1;return q;}\nvoid myQueuePush(MyQueue* q,int x){q->inStack[++q->inTop]=x;}\nint myQueuePop(MyQueue* q){\n    if(q->outTop==-1)while(q->inTop>=0)q->outStack[++q->outTop]=q->inStack[q->inTop--];\n    return q->outStack[q->outTop--];\n}\nint myQueuePeek(MyQueue* q){\n    if(q->outTop==-1)while(q->inTop>=0)q->outStack[++q->outTop]=q->inStack[q->inTop--];\n    return q->outStack[q->outTop];\n}\nbool myQueueEmpty(MyQueue* q){return q->inTop==-1&&q->outTop==-1;}',
         py:'class MyQueue:\n    def __init__(self):\n        self.inStack=[]\n        self.outStack=[]\n    def push(self,x):\n        self.inStack.append(x)\n    def pop(self):\n        if not self.outStack:\n            while self.inStack:\n                self.outStack.append(self.inStack.pop())\n        return self.outStack.pop()\n    def peek(self):\n        if not self.outStack:\n            while self.inStack:\n                self.outStack.append(self.inStack.pop())\n        return self.outStack[-1]\n    def empty(self):\n        return not self.inStack and not self.outStack'},
        {id:'lc_155',title:'最小栈',lc:155,diff:'medium',
         desc:'设计一个支持 push、pop、top 操作，并能在常数时间内检索到最小元素的栈。',
         hint:'辅助栈法：除了主栈存数据，再加一个minStack同步存当前最小值。每次push时，minStack也push(min(当前值,minStack栈顶))。',
         c:'typedef struct{int data[30000];int min[30000];int top;}MinStack;\nMinStack* minStackCreate(){MinStack* s=malloc(sizeof(MinStack));s->top=-1;return s;}\nvoid minStackPush(MinStack* s,int val){\n    s->data[++s->top]=val;\n    int m=s->top==0?val:(val<s->min[s->top-1]?val:s->min[s->top-1]);\n    s->min[s->top]=m;\n}\nvoid minStackPop(MinStack* s){s->top--;}\nint minStackTop(MinStack* s){return s->data[s->top];}\nint minStackGetMin(MinStack* s){return s->min[s->top];}',
         py:'class MinStack:\n    def __init__(self):\n        self.stack=[]\n        self.minStack=[]\n    def push(self,val):\n        self.stack.append(val)\n        m=val if not self.minStack else min(val,self.minStack[-1])\n        self.minStack.append(m)\n    def pop(self):\n        self.stack.pop()\n        self.minStack.pop()\n    def top(self):\n        return self.stack[-1]\n    def getMin(self):\n        return self.minStack[-1]'}
    ],
    // 3. datastruct_tree_traversal - 树
    tree: [
        {id:'lc_144',title:'二叉树的前序遍历',lc:144,diff:'easy',
         desc:'给你二叉树的根节点 root，返回它节点值的前序遍历。前序=根→左→右。',
         hint:'递归法最简洁：先访问根节点，再递归左子树，最后递归右子树。迭代法用栈模拟：先把右孩子压栈（因为栈后进先出，后压右能让左先出来）。',
         c:'void preorder(struct TreeNode* root, int* res, int* idx){\n    if(!root)return;\n    res[(*idx)++]=root->val;\n    preorder(root->left,res,idx);\n    preorder(root->right,res,idx);\n}\nint* preorderTraversal(struct TreeNode* root, int* returnSize){\n    int* res=malloc(100*sizeof(int));\n    *returnSize=0;\n    preorder(root,res,returnSize);\n    return res;\n}',
         py:'def preorderTraversal(root):\n    res=[]\n    def dfs(node):\n        if not node:\n            return\n        res.append(node.val)\n        dfs(node.left)\n        dfs(node.right)\n    dfs(root)\n    return res'},
        {id:'lc_94',title:'二叉树的中序遍历',lc:94,diff:'easy',
         desc:'给定一个二叉树的根节点 root，返回它的中序遍历。中序=左→根→右。对于二叉搜索树BST，中序遍历结果是有序的。',
         hint:'递归天然中序：先左子树全搞定，再处理自己，最后右子树。迭代法：一路向左走到黑，每退一步访问根然后切到右子树。',
         c:'void inorder(struct TreeNode* root, int* res, int* idx){\n    if(!root)return;\n    inorder(root->left,res,idx);\n    res[(*idx)++]=root->val;\n    inorder(root->right,res,idx);\n}\nint* inorderTraversal(struct TreeNode* root, int* returnSize){\n    int* res=malloc(100*sizeof(int));\n    *returnSize=0;\n    inorder(root,res,returnSize);\n    return res;\n}',
         py:'def inorderTraversal(root):\n    res=[]\n    def dfs(node):\n        if not node:\n            return\n        dfs(node.left)\n        res.append(node.val)\n        dfs(node.right)\n    dfs(root)\n    return res'},
        {id:'lc_104',title:'二叉树的最大深度',lc:104,diff:'easy',
         desc:'给定一个二叉树 root，找出其最大深度。二叉树的深度为根节点到最远叶子节点的最长路径上的节点数。',
         hint:'递归法：树高=1+max(左子树高,右子树高)。空树高0。这就是分治思想——把大问题拆成左右两个小问题，分别解决后取最大。',
         c:'int maxDepth(struct TreeNode* root){\n    if(!root)return 0;\n    int left=maxDepth(root->left);\n    int right=maxDepth(root->right);\n    return 1+(left>right?left:right);\n}',
         py:'def maxDepth(root):\n    if not root:\n        return 0\n    left=maxDepth(root.left)\n    right=maxDepth(root.right)\n    return 1+max(left,right)'}
    ],
    // 4. datastruct_graph_traversal - 图
    graph: [
        {id:'lc_200',title:'岛屿数量',lc:200,diff:'medium',
         desc:'给你一个由 1(陆地)和 0(水)组成的二维网格，请你计算网格中岛屿的数量。岛屿总是被水包围，每座岛屿只能由水平/垂直相邻的陆地连接形成。',
         hint:'DFS/BFS淹没法：遍历每个格子，遇到1就岛屿数+1，然后用DFS或BFS把所有相连的1变成0(淹没)。就像发现一个岛就把整个岛沉到水下，继续找下一个。',
         c:'void dfs(char** grid, int r, int c, int m, int n){\n    if(r<0||c<0||r>=m||c>=n||grid[r][c]==\'0\')return;\n    grid[r][c]=\'0\';\n    dfs(grid,r-1,c,m,n);\n    dfs(grid,r+1,c,m,n);\n    dfs(grid,r,c-1,m,n);\n    dfs(grid,r,c+1,m,n);\n}\nint numIslands(char** grid, int m, int* nCol){\n    int n=*nCol,count=0;\n    for(int i=0;i<m;i++)\n        for(int j=0;j<n;j++)\n            if(grid[i][j]==\'1\'){count++;dfs(grid,i,j,m,n);}\n    return count;\n}',
         py:'def numIslands(grid):\n    def dfs(r,c):\n        if r<0 or c<0 or r>=len(grid) or c>=len(grid[0]) or grid[r][c]==\'0\':\n            return\n        grid[r][c]=\'0\'\n        dfs(r-1,c)\n        dfs(r+1,c)\n        dfs(r,c-1)\n        dfs(r,c+1)\n    count=0\n    for i in range(len(grid)):\n        for j in range(len(grid[0])):\n            if grid[i][j]==\'1\':\n                count+=1\n                dfs(i,j)\n    return count'},
        {id:'lc_133',title:'克隆图',lc:133,diff:'medium',
         desc:'给你无向连通图中一个节点的引用，请你返回该图的深拷贝。',
         hint:'BFS/DFS+哈希表：用一个map记录"旧节点→新节点"的映射。BFS遍历时，每个邻居检查map：已克隆就复用，未克隆就新建并加入队列。',
         c:'struct Node* cloneGraph(struct Node* s){\n    if(!s)return NULL;\n    struct Node* map[101]={0};\n    struct Node* q[10000];int front=0,rear=0;\n    map[s->val]=malloc(sizeof(struct Node));\n    map[s->val]->val=s->val;\n    map[s->val]->numNeighbors=0;\n    map[s->val]->neighbors=malloc(100*sizeof(struct Node*));\n    q[rear++]=s;\n    while(front<rear){\n        struct Node* u=q[front++];\n        for(int i=0;i<u->numNeighbors;i++){\n            struct Node* v=u->neighbors[i];\n            if(!map[v->val]){\n                map[v->val]=malloc(sizeof(struct Node));\n                map[v->val]->val=v->val;\n                map[v->val]->numNeighbors=0;\n                map[v->val]->neighbors=malloc(100*sizeof(struct Node*));\n                q[rear++]=v;\n            }\n            map[u->val]->neighbors[map[u->val]->numNeighbors++]=map[v->val];\n        }\n    }\n    return map[s->val];\n}',
         py:'def cloneGraph(node):\n    if not node:\n        return None\n    mapping={}\n    def dfs(u):\n        if u in mapping:\n            return mapping[u]\n        clone=Node(u.val)\n        mapping[u]=clone\n        for v in u.neighbors:\n            clone.neighbors.append(dfs(v))\n        return clone\n    return dfs(node)'},
        {id:'lc_207',title:'课程表',lc:207,diff:'medium',
         desc:'你这个学期必须选修 numCourses 门课程，记为 0 到 numCourses-1。prerequisites[i]=[a,b]表示必须先修b才能修a。判断是否可能完成所有课程的学习。',
         hint:'拓扑排序/BFS判环法：先统计每门课的入度(前置课数)，入度0的课可以直接上。每上一门课，把它指向的课的入度-1。如果最后上的课数<总课数，说明有环(互相依赖死锁)。就像大学选课——必须按先修关系来，不能出现A要求先修B、B又要求先修A的死循环。',
         c:'bool canFinish(int n, int** pre, int m, int* nc){\n    int* indeg=calloc(n,sizeof(int));\n    int** adj=malloc(n*sizeof(int*));\n    int* adjSz=calloc(n,sizeof(int));\n    for(int i=0;i<n;i++)adj[i]=malloc(n*sizeof(int));\n    for(int i=0;i<m;i++){\n        int a=pre[i][1],b=pre[i][0];\n        adj[a][adjSz[a]++]=b;\n        indeg[b]++;\n    }\n    int q[10000],front=0,rear=0;\n    for(int i=0;i<n;i++)if(indeg[i]==0)q[rear++]=i;\n    int cnt=0;\n    while(front<rear){\n        int u=q[front++];cnt++;\n        for(int i=0;i<adjSz[u];i++){\n            int v=adj[u][i];\n            if(--indeg[v]==0)q[rear++]=v;\n        }\n    }\n    return cnt==n;\n}',
         py:'def canFinish(n,prerequisites):\n    indeg=[0]*n\n    adj=[[] for _ in range(n)]\n    for a,b in prerequisites:\n        adj[b].append(a)\n        indeg[a]+=1\n    from collections import deque\n    q=deque([i for i in range(n) if indeg[i]==0])\n    cnt=0\n    while q:\n        u=q.popleft()\n        cnt+=1\n        for v in adj[u]:\n            indeg[v]-=1\n            if indeg[v]==0:\n                q.append(v)\n    return cnt==n'}
    ],
    // 5. datastruct_search - 查找与排序
    search: [
        {id:'lc_704',title:'二分查找',lc:704,diff:'easy',
         desc:'给定一个 n 个元素有序的（升序）整型数组 nums 和一个目标值 target，写一个函数搜索 nums 中的 target，如果目标值存在返回下标，否则返回 -1。',
         hint:'经典二分：每轮取中间mid，等于目标就找到；mid值>目标就搜左半区；mid值<目标就搜右半区。区间折半直到找到或区间为空。O(log n)，数据翻倍只多一步。',
         c:'int search(int* nums, int n, int target){\n    int left=0,right=n-1;\n    while(left<=right){\n        int mid=left+(right-left)/2;\n        if(nums[mid]==target)return mid;\n        else if(nums[mid]<target)left=mid+1;\n        else right=mid-1;\n    }\n    return -1;\n}',
         py:'def search(nums,target):\n    left,right=0,len(nums)-1\n    while left<=right:\n        mid=(left+right)//2\n        if nums[mid]==target:\n            return mid\n        elif nums[mid]<target:\n            left=mid+1\n        else:\n            right=mid-1\n    return -1'},
        {id:'lc_912',title:'排序数组',lc:912,diff:'medium',
         desc:'给你一个整数数组 nums，请你将该数组升序排列。要求实现快速排序。',
         hint:'快排三步骤：选pivot→partition分区(小的放左边大的放右边)→递归排序左右半区。partition是核心——双指针一头一尾夹逼，把比pivot小的甩左边、大的甩右边。',
         c:'void quickSort(int* nums, int l, int r){\n    if(l>=r)return;\n    int pivot=nums[l],i=l,j=r;\n    while(i<j){\n        while(i<j&&nums[j]>=pivot)j--;\n        nums[i]=nums[j];\n        while(i<j&&nums[i]<=pivot)i++;\n        nums[j]=nums[i];\n    }\n    nums[i]=pivot;\n    quickSort(nums,l,i-1);\n    quickSort(nums,i+1,r);\n}\nint* sortArray(int* nums, int n, int* returnSize){\n    *returnSize=n;\n    quickSort(nums,0,n-1);\n    return nums;\n}',
         py:'def sortArray(nums):\n    def qs(l,r):\n        if l>=r:\n            return\n        pivot=nums[l]\n        i,j=l,r\n        while i<j:\n            while i<j and nums[j]>=pivot:\n                j-=1\n            nums[i]=nums[j]\n            while i<j and nums[i]<=pivot:\n                i+=1\n            nums[j]=nums[i]\n        nums[i]=pivot\n        qs(l,i-1)\n        qs(i+1,r)\n    n=len(nums)\n    qs(0,n-1)\n    return nums'},
        {id:'lc_1',title:'两数之和',lc:1,diff:'easy',
         desc:'给定一个整数数组 nums 和一个整数目标值 target，在该数组中找出和为目标值的那两个整数并返回下标。',
         hint:'哈希表O(n)解法：遍历数组，对每个nums[i]计算diff=target-nums[i]。检查diff是否在哈希表里——在就找到了，不在就把(nums[i],i)存入哈希表。一次遍历搞定。这题面试极高频，哈希查找的经典应用。',
         c:'int* twoSum(int* nums, int n, int target, int* returnSize){\n    for(int i=0;i<n;i++)\n        for(int j=i+1;j<n;j++)\n            if(nums[i]+nums[j]==target){\n                int* res=malloc(2*sizeof(int));\n                res[0]=i;res[1]=j;\n                *returnSize=2;\n                return res;\n            }\n    *returnSize=0;\n    return NULL;\n}',
         py:'def twoSum(nums,target):\n    seen={}\n    for i,v in enumerate(nums):\n        diff=target-v\n        if diff in seen:\n            return [seen[diff],i]\n        seen[v]=i\n    return []'}
    ]
};

// Build practiceQuestions string for a group
function buildPQ(group) {
    let items = [];
    for (let q of group) {
        let parts = [];
        parts.push("{id:'" + q.id + "'");
        parts.push(",title:'" + q.title + "'");
        parts.push(",leetcodeNum:" + q.lc);
        parts.push(",difficulty:'" + q.diff + "'");
        parts.push(",desc:'" + escS(q.desc) + "'");
        parts.push(",hint:'" + escS(q.hint) + "'");
        parts.push(",solution_c:'" + escS(q.c || '') + "'");
        parts.push(",solution_python:'" + escS(q.py || '') + "'");
        parts.push("}");
        items.push(parts.join("\n"));
    }
    return items.join(",\n");
}

// Replace all practiceQuestions sections
const replacements = [
    {marker:"id:'lc_206'", data:allPQ.linear},
    {marker:"id:'lc_20'", data:allPQ.stackQueue},
    {marker:"id:'lc_144'", data:allPQ.tree},
    {marker:"id:'lc_200'", data:allPQ.graph},
    {marker:"id:'lc_704'", data:allPQ.search}
];

for (let repl of replacements) {
    let newText = buildPQ(repl.data);
    let idx = html.indexOf(repl.marker);
    if (idx === -1) { console.log('NOT FOUND:', repl.marker); continue; }
    
    let pqStart = html.lastIndexOf('practiceQuestions:[', idx);
    if (pqStart === -1) { console.log('No practiceQuestions before', repl.marker); continue; }
    
    // Find matching closing ] by counting brackets
    let pos = pqStart + 19; // skip 'practiceQuestions:[\n'
    let depth = 0, started = false;
    for (; pos < html.length; pos++) {
        let ch = html[pos];
        // Simple bracket counting - ignore strings here
        if (ch === '[') { depth++; started = true; }
        if (ch === ']') { depth--; }
        if (started && depth === 0) break;
    }
    
    if (pos >= html.length) { console.log('Unclosed:', repl.marker); continue; }
    
    html = html.substring(0, pqStart) + 'practiceQuestions:[\n' + newText + '\n]' + html.substring(pos + 1);
    console.log('Replaced:', repl.marker);
}

fs.writeFileSync('knowledge.html', html);
console.log('\nDONE. Verifying...');

const html2 = fs.readFileSync('knowledge.html', 'utf-8');
const sm = html2.match(/<script>([\s\S]*?)<\/script>/);
try {
    new Function(sm[1]);
    console.log('SUCCESS: JavaScript syntax is valid!');
} catch(e) {
    console.log('FAIL:', e.message);
    // Print surrounding context
    const lines = sm[1].split('\n');
    // Try to find the error line
    let match = e.message.match(/at position (\d+)/);
    if (match) {
        let pos = parseInt(match[1]);
        let lineCount = 1;
        let charCount = 0;
        for (let i = 0; i < lines.length; i++) {
            if (charCount + lines[i].length + 1 > pos) {
                console.log('~Error near JS line', i+1, ':', lines[i].substring(0, 200));
                if (i > 0) console.log(' prev:', lines[i-1].substring(0, 200));
                break;
            }
            charCount += lines[i].length + 1;
        }
    }
}