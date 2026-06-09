const fs = require('fs');

let lines = fs.readFileSync('knowledge.html', 'utf-8').split('\n');

console.log('Total lines:', lines.length);

// Build replacement content as line arrays
const pq2 = `practiceQuestions:[
{id:'lc_20'
,title:'有效的括号'
,leetcodeNum:20
,difficulty:'easy'
,desc:'给定一个只包括 ( ) { } [ ] 的字符串 s，判断字符串是否有效。'
,hint:'栈的经典应用：遇到左括号入栈，遇到右括号检查栈顶是否匹配。最后栈空才算全匹配。'
,solution_c:'bool isValid(char* s){\\n    char stack[10000];int top=-1;\\n    for(int i=0;s[i];i++){\\n        if(s[i]==\\'(\\'||s[i]==\\'[\\'||s[i]==\\'{\\')stack[++top]=s[i];\\n        else{\\n            if(top==-1)return false;\\n            char c=stack[top--];\\n            if(s[i]==\\')\\''&&c!=\\'(\\')return false;\\n            if(s[i]==\\']\\''&&c!=\\'[\\')return false;\\n            if(s[i]==\\'}\\''&&c!=\\'{\\')return false;\\n        }\\n    }\\n    return top==-1;\\n}'
,solution_python:'def isValid(s):\\n    stack=[]\\n    pairs={\\')':\\'(\\',\\']':\\'[\\',\\'}':\\'{\\'}\\n    for ch in s:\\n        if ch in \\'([{':\\n            stack.append(ch)\\n        else:\\n            if not stack or stack.pop()!=pairs[ch]:\\n                return False\\n    return not stack'
},
{id:'lc_232'
,title:'用栈实现队列'
,leetcodeNum:232
,difficulty:'easy'
,desc:'请你仅使用两个栈实现先入先出队列。队列应当支持 push、pop、peek、empty 操作。'
,hint:'双栈倒腾法：一个输入栈(inStack)负责push，一个输出栈(outStack)负责pop。pop时如果outStack为空，就把inStack的元素全部倒到outStack。'
,solution_c:'typedef struct{int inStack[100];int outStack[100];int inTop;int outTop;}MyQueue;\\nMyQueue* myQueueCreate(){MyQueue* q=malloc(sizeof(MyQueue));q->inTop=q->outTop=-1;return q;}\\nvoid myQueuePush(MyQueue* q,int x){q->inStack[++q->inTop]=x;}\\nint myQueuePop(MyQueue* q){\\n    if(q->outTop==-1)while(q->inTop>=0)q->outStack[++q->outTop]=q->inStack[q->inTop--];\\n    return q->outStack[q->outTop--];\\n}\\nint myQueuePeek(MyQueue* q){\\n    if(q->outTop==-1)while(q->inTop>=0)q->outStack[++q->outTop]=q->inStack[q->inTop--];\\n    return q->outStack[q->outTop];\\n}\\nbool myQueueEmpty(MyQueue* q){return q->inTop==-1&&q->outTop==-1;}'
,solution_python:'class MyQueue:\\n    def __init__(self):\\n        self.inStack=[]\\n        self.outStack=[]\\n    def push(self,x):\\n        self.inStack.append(x)\\n    def pop(self):\\n        if not self.outStack:\\n            while self.inStack:\\n                self.outStack.append(self.inStack.pop())\\n        return self.outStack.pop()\\n    def peek(self):\\n        if not self.outStack:\\n            while self.inStack:\\n                self.outStack.append(self.inStack.pop())\\n        return self.outStack[-1]\\n    def empty(self):\\n        return not self.inStack and not self.outStack'
},
{id:'lc_155'
,title:'最小栈'
,leetcodeNum:155
,difficulty:'medium'
,desc:'设计一个支持 push、pop、top 操作，并能在常数时间内检索到最小元素的栈。'
,hint:'辅助栈法：除了主栈存数据，再加一个minStack同步存当前最小值。每次push时，minStack也push(min(当前值,minStack栈顶))。'
,solution_c:'typedef struct{int data[30000];int min[30000];int top;}MinStack;\\nMinStack* minStackCreate(){MinStack* s=malloc(sizeof(MinStack));s->top=-1;return s;}\\nvoid minStackPush(MinStack* s,int val){\\n    s->data[++s->top]=val;\\n    int m=s->top==0?val:(val<s->min[s->top-1]?val:s->min[s->top-1]);\\n    s->min[s->top]=m;\\n}\\nvoid minStackPop(MinStack* s){s->top--;}\\nint minStackTop(MinStack* s){return s->data[s->top];}\\nint minStackGetMin(MinStack* s){return s->min[s->top];}'
,solution_python:'class MinStack:\\n    def __init__(self):\\n        self.stack=[]\\n        self.minStack=[]\\n    def push(self,val):\\n        self.stack.append(val)\\n        m=val if not self.minStack else min(val,self.minStack[-1])\\n        self.minStack.append(m)\\n    def pop(self):\\n        self.stack.pop()\\n        self.minStack.pop()\\n    def top(self):\\n        return self.stack[-1]\\n    def getMin(self):\\n        return self.minStack[-1]'
}
]},`;

const pq3 = `practiceQuestions:[
{id:'lc_94'
,title:'二叉树的中序遍历'
,leetcodeNum:94
,difficulty:'easy'
,desc:'给定一个二叉树的根节点 root，返回它的中序遍历（左→根→右）。'
,hint:'递归法最直观：先递归左子树，访问根，再递归右子树。迭代法用栈模拟递归：一路往左走并入栈，走到头后弹栈访问，然后转向右子树。中序遍历BST会得到升序序列，这是BST最重要的性质！'
,solution_c:'void inorder(struct TreeNode* root,int* res,int* idx){\\n    if(!root)return;\\n    inorder(root->left,res,idx);\\n    res[(*idx)++]=root->val;\\n    inorder(root->right,res,idx);\\n}\\nint* inorderTraversal(struct TreeNode* root,int* returnSize){\\n    int* res=malloc(100*sizeof(int));\\n    *returnSize=0;\\n    inorder(root,res,returnSize);\\n    return res;\\n}'
,solution_python:'def inorderTraversal(root):\\n    res=[]\\n    def inorder(node):\\n        if not node:return\\n        inorder(node.left)\\n        res.append(node.val)\\n        inorder(node.right)\\n    inorder(root)\\n    return res'
},
{id:'lc_104'
,title:'二叉树的最大深度'
,leetcodeNum:104
,difficulty:'easy'
,desc:'给定一个二叉树，找出其最大深度（从根节点到最远叶子节点的最长路径上的节点数）。'
,hint:'递归思想：树的最大深度 = max(左子树深度, 右子树深度) + 1。叶子节点深度为1。就像问"你家有多少层"——我问你左右两个孩子各有多少层，取较大者再+1就是你的层数。'
,solution_c:'int maxDepth(struct TreeNode* root){\\n    if(!root)return 0;\\n    int left=maxDepth(root->left);\\n    int right=maxDepth(root->right);\\n    return(left>right?left:right)+1;\\n}'
,solution_python:'def maxDepth(root):\\n    if not root:\\n        return 0\\n    return max(maxDepth(root.left),maxDepth(root.right))+1'
},
{id:'lc_226'
,title:'翻转二叉树'
,leetcodeNum:226
,difficulty:'easy'
,desc:'给你一棵二叉树的根节点 root，翻转这棵二叉树（左右子树交换），并返回其根节点。'
,hint:'递归交换：先翻转左右子树，再交换当前节点的左右孩子指针。就像照镜子——整棵树的左右完全颠倒。注意：必须先递归翻转子树再交换，不然子树内部的翻转还没完成。'
,solution_c:'struct TreeNode* invertTree(struct TreeNode* root){\\n    if(!root)return NULL;\\n    struct TreeNode* left=invertTree(root->left);\\n    struct TreeNode* right=invertTree(root->right);\\n    root->left=right;\\n    root->right=left;\\n    return root;\\n}'
,solution_python:'def invertTree(root):\\n    if not root:\\n        return None\\n    root.left,root.right=invertTree(root.right),invertTree(root.left)\\n    return root'
}
]},`;

const pq4 = `practiceQuestions:[
{id:'lc_200'
,title:'岛屿数量'
,leetcodeNum:200
,difficulty:'medium'
,desc:'给你一个由 1(陆地)和 0(水)组成的二维网格，请你计算网格中岛屿的数量。岛屿总是被水包围，每座岛屿只能由水平/垂直相邻的陆地连接形成。'
,hint:'DFS/BFS淹没法：遍历每个格子，遇到1就岛屿数+1，然后用DFS或BFS把所有相连的1变成0(淹没)。就像发现一个岛就把整个岛沉到水下，继续找下一个。'
,solution_c:'void dfs(char** grid, int r, int c, int m, int n){\\n    if(r<0||c<0||r>=m||c>=n||grid[r][c]==\\'0\\')return;\\n    grid[r][c]=\\'0\\';\\n    dfs(grid,r-1,c,m,n);\\n    dfs(grid,r+1,c,m,n);\\n    dfs(grid,r,c-1,m,n);\\n    dfs(grid,r,c+1,m,n);\\n}\\nint numIslands(char** grid, int m, int* nCol){\\n    int n=*nCol,count=0;\\n    for(int i=0;i<m;i++)\\n        for(int j=0;j<n;j++)\\n            if(grid[i][j]==\\'1\\'){count++;dfs(grid,i,j,m,n);}\\n    return count;\\n}'
,solution_python:'def numIslands(grid):\\n    def dfs(r,c):\\n        if r<0 or c<0 or r>=len(grid) or c>=len(grid[0]) or grid[r][c]==\\'0\\':\\n            return\\n        grid[r][c]=\\'0\\'\\n        dfs(r-1,c)\\n        dfs(r+1,c)\\n        dfs(r,c-1)\\n        dfs(r,c+1)\\n    count=0\\n    for i in range(len(grid)):\\n        for j in range(len(grid[0])):\\n            if grid[i][j]==\\'1\\':\\n                count+=1\\n                dfs(i,j)\\n    return count'
},
{id:'lc_133'
,title:'克隆图'
,leetcodeNum:133
,difficulty:'medium'
,desc:'给你无向连通图中一个节点的引用，请你返回该图的深拷贝。'
,hint:'BFS/DFS+哈希表：用一个map记录"旧节点→新节点"的映射。BFS遍历时，每个邻居检查map：已克隆就复用，未克隆就新建并加入队列。'
,solution_c:'struct Node* cloneGraph(struct Node* s){\\n    if(!s)return NULL;\\n    struct Node* map[101]={0};\\n    struct Node* q[10000];int front=0,rear=0;\\n    map[s->val]=malloc(sizeof(struct Node));\\n    map[s->val]->val=s->val;\\n    map[s->val]->numNeighbors=0;\\n    map[s->val]->neighbors=malloc(100*sizeof(struct Node*));\\n    q[rear++]=s;\\n    while(front<rear){\\n        struct Node* u=q[front++];\\n        for(int i=0;i<u->numNeighbors;i++){\\n            struct Node* v=u->neighbors[i];\\n            if(!map[v->val]){\\n                map[v->val]=malloc(sizeof(struct Node));\\n                map[v->val]->val=v->val;\\n                map[v->val]->numNeighbors=0;\\n                map[v->val]->neighbors=malloc(100*sizeof(struct Node*));\\n                q[rear++]=v;\\n            }\\n            map[u->val]->neighbors[map[u->val]->numNeighbors++]=map[v->val];\\n        }\\n    }\\n    return map[s->val];\\n}'
,solution_python:'def cloneGraph(node):\\n    if not node:\\n        return None\\n    mapping={}\\n    def dfs(u):\\n        if u in mapping:\\n            return mapping[u]\\n        clone=Node(u.val)\\n        mapping[u]=clone\\n        for v in u.neighbors:\\n            clone.neighbors.append(dfs(v))\\n        return clone\\n    return dfs(node)'
},
{id:'lc_207'
,title:'课程表'
,leetcodeNum:207
,difficulty:'medium'
,desc:'你这个学期必须选修 numCourses 门课程，记为 0 到 numCourses-1。prerequisites[i]=[a,b]表示必须先修b才能修a。判断是否可能完成所有课程的学习。'
,hint:'拓扑排序/BFS判环法：先统计每门课的入度(前置课数)，入度0的课可以直接上。每上一门课，把它指向的课的入度-1。如果最后上的课数<总课数，说明有环(互相依赖死锁)。就像大学选课——必须按先修关系来，不能出现A要求先修B、B又要求先修A的死循环。'
,solution_c:'bool canFinish(int n, int** pre, int m, int* nc){\\n    int* indeg=calloc(n,sizeof(int));\\n    int** adj=malloc(n*sizeof(int*));\\n    int* adjSz=calloc(n,sizeof(int));\\n    for(int i=0;i<n;i++)adj[i]=malloc(n*sizeof(int));\\n    for(int i=0;i<m;i++){\\n        int a=pre[i][1],b=pre[i][0];\\n        adj[a][adjSz[a]++]=b;\\n        indeg[b]++;\\n    }\\n    int q[10000],front=0,rear=0;\\n    for(int i=0;i<n;i++)if(indeg[i]==0)q[rear++]=i;\\n    int cnt=0;\\n    while(front<rear){\\n        int u=q[front++];cnt++;\\n        for(int i=0;i<adjSz[u];i++){\\n            int v=adj[u][i];\\n            if(--indeg[v]==0)q[rear++]=v;\\n        }\\n    }\\n    return cnt==n;\\n}'
,solution_python:'def canFinish(n,prerequisites):\\n    indeg=[0]*n\\n    adj=[[] for _ in range(n)]\\n    for a,b in prerequisites:\\n        adj[b].append(a)\\n        indeg[a]+=1\\n    from collections import deque\\n    q=deque([i for i in range(n) if indeg[i]==0])\\n    cnt=0\\n    while q:\\n        u=q.popleft()\\n        cnt+=1\\n        for v in adj[u]:\\n            indeg[v]-=1\\n            if indeg[v]==0:\\n                q.append(v)\\n    return cnt==n'
}
]},`;

const pq5 = `practiceQuestions:[
{id:'lc_704'
,title:'二分查找'
,leetcodeNum:704
,difficulty:'easy'
,desc:'给定一个 n 个元素有序的（升序）整型数组 nums 和一个目标值 target，写一个函数搜索 nums 中的 target，如果目标值存在返回下标，否则返回 -1。'
,hint:'经典二分：每轮取中间mid，等于目标就找到；mid值>目标就搜左半区；mid值<目标就搜右半区。区间折半直到找到或区间为空。O(log n)，数据翻倍只多一步。'
,solution_c:'int search(int* nums, int n, int target){\\n    int left=0,right=n-1;\\n    while(left<=right){\\n        int mid=left+(right-left)/2;\\n        if(nums[mid]==target)return mid;\\n        else if(nums[mid]<target)left=mid+1;\\n        else right=mid-1;\\n    }\\n    return -1;\\n}'
,solution_python:'def search(nums,target):\\n    left,right=0,len(nums)-1\\n    while left<=right:\\n        mid=(left+right)//2\\n        if nums[mid]==target:\\n            return mid\\n        elif nums[mid]<target:\\n            left=mid+1\\n        else:\\n            right=mid-1\\n    return -1'
},
{id:'lc_912'
,title:'排序数组'
,leetcodeNum:912
,difficulty:'medium'
,desc:'给你一个整数数组 nums，请你将该数组升序排列。要求实现快速排序。'
,hint:'快排三步骤：选pivot→partition分区(小的放左边大的放右边)→递归排序左右半区。partition是核心——双指针一头一尾夹逼，把比pivot小的甩左边、大的甩右边。'
,solution_c:'void quickSort(int* nums, int l, int r){\\n    if(l>=r)return;\\n    int pivot=nums[l],i=l,j=r;\\n    while(i<j){\\n        while(i<j&&nums[j]>=pivot)j--;\\n        nums[i]=nums[j];\\n        while(i<j&&nums[i]<=pivot)i++;\\n        nums[j]=nums[i];\\n    }\\n    nums[i]=pivot;\\n    quickSort(nums,l,i-1);\\n    quickSort(nums,i+1,r);\\n}\\nint* sortArray(int* nums, int n, int* returnSize){\\n    *returnSize=n;\\n    quickSort(nums,0,n-1);\\n    return nums;\\n}'
,solution_python:'def sortArray(nums):\\n    def qs(l,r):\\n        if l>=r:\\n            return\\n        pivot=nums[l]\\n        i,j=l,r\\n        while i<j:\\n            while i<j and nums[j]>=pivot:\\n                j-=1\\n            nums[i]=nums[j]\\n            while i<j and nums[i]<=pivot:\\n                i+=1\\n            nums[j]=nums[i]\\n        nums[i]=pivot\\n        qs(l,i-1)\\n        qs(i+1,r)\\n    n=len(nums)\\n    qs(0,n-1)\\n    return nums'
},
{id:'lc_1'
,title:'两数之和'
,leetcodeNum:1
,difficulty:'easy'
,desc:'给定一个整数数组 nums 和一个整数目标值 target，在该数组中找出和为目标值的那两个整数并返回下标。'
,hint:'哈希表O(n)解法：遍历数组，对每个nums[i]计算diff=target-nums[i]。检查diff是否在哈希表里——在就找到了，不在就把(nums[i],i)存入哈希表。一次遍历搞定。这题面试极高频，哈希查找的经典应用。'
,solution_c:'int* twoSum(int* nums, int n, int target, int* returnSize){\\n    for(int i=0;i<n;i++)\\n        for(int j=i+1;j<n;j++)\\n            if(nums[i]+nums[j]==target){\\n                int* res=malloc(2*sizeof(int));\\n                res[0]=i;res[1]=j;\\n                *returnSize=2;\\n                return res;\\n            }\\n    *returnSize=0;\\n    return NULL;\\n}'
,solution_python:'def twoSum(nums,target):\\n    seen={}\\n    for i,v in enumerate(nums):\\n        diff=target-v\\n        if diff in seen:\\n            return [seen[diff],i]\\n        seen[v]=i\\n    return []'
}
]},`;

// IMPORTANT: Splice from BOTTOM to TOP to avoid index shifting
// PQ #5: original lines 874-915 (0-based: 873-914)
const pq5Lines = pq5.split('\n');
console.log('PQ5: replacing 42 lines at index 873 with', pq5Lines.length, 'lines');
console.log('  Current 873:', lines[873].substring(0, 50));
console.log('  Current 914:', lines[914].substring(0, 50));
lines.splice(873, 42, ...pq5Lines);

// PQ #4: original lines 783-831 (0-based: 782-830)
const pq4Lines = pq4.split('\n');
console.log('PQ4: replacing 49 lines at index 782 with', pq4Lines.length, 'lines');
console.log('  Current 782:', lines[782].substring(0, 50));
lines.splice(782, 49, ...pq4Lines);

// PQ #3: original lines 704-720 (0-based: 703-719)
const pq3Lines = pq3.split('\n');
console.log('PQ3: replacing 17 lines at index 703 with', pq3Lines.length, 'lines');
console.log('  Current 703:', lines[703].substring(0, 50));
lines.splice(703, 17, ...pq3Lines);

// PQ #2: original lines 573-626 (0-based: 572-625)
const pq2Lines = pq2.split('\n');
console.log('PQ2: replacing 54 lines at index 572 with', pq2Lines.length, 'lines');
console.log('  Current 572:', lines[572].substring(0, 50));
lines.splice(572, 54, ...pq2Lines);

// PQ #1: Already clean, skip
console.log('PQ1: Already clean, skip.');

const result = lines.join('\n');
fs.writeFileSync('knowledge.html', result, 'utf-8');
console.log('');
console.log('File written. New total lines:', lines.length);

// Validate
console.log('');
console.log('=== Validation ===');

// Check for \\\\n (double escaping in JS literals)
const dbEscCount = (result.match(/\\\\n/g) || []).length;
console.log('Occurrences of \\\\\\\\n:', dbEscCount);

// Check for raw newlines in single-quoted strings by finding lines with odd quotes
let oddLines = [];
const outLines = result.split('\n');
for (let i = 0; i < outLines.length; i++) {
  const line = outLines[i];
  if (line.trim().startsWith('//') || line.trim() === '') continue;
  const quotes = (line.match(/'/g) || []).length;
  if (quotes % 2 !== 0) {
    oddLines.push({line: i+1, text: line.substring(0, 100)});
  }
}
if (oddLines.length > 0) {
  console.log('Lines with odd single quotes:', oddLines.length);
  oddLines.forEach(l => console.log('  Line', l.line, ':', l.text));
} else {
  console.log('Lines with odd quotes: 0 (clean!)');
}

// JS syntax check
try {
  const scriptMatch = result.match(/<script>([\s\S]*?)<\/script>/);
  if (scriptMatch) {
    const js = scriptMatch[1];
    console.log('JS script length:', js.length, 'chars');
    new Function(js);
    console.log('JS syntax: VALID!');
  }
} catch(e) {
  console.log('JS syntax ERROR:', e.message);
  
  // Try to locate the error
  const scriptMatch = result.match(/<script>([\s\S]*?)<\/script>/);
  if (scriptMatch) {
    const jsLines = scriptMatch[1].split('\n');
    console.log('Total JS lines:', jsLines.length);
    
    function tryParse(code) {
      try { new Function(code); return true; } catch(e) { return false; }
    }
    
    let lo = 0, hi = jsLines.length;
    while (lo < hi - 1) {
      let mid = Math.floor((lo + hi) / 2);
      if (tryParse(jsLines.slice(0, mid).join('\n'))) {
        lo = mid;
      } else {
        hi = mid;
      }
    }
    
    console.log('Parses OK up to JS line', lo);
    console.log('Fails at JS line', hi);
    if (hi < jsLines.length) {
      console.log('Line content:', jsLines[hi].substring(0, 200));
      for (let c = Math.max(0, hi-3); c <= Math.min(jsLines.length-1, hi+3); c++) {
        console.log((c === hi ? '>>> ' : '    ') + 'L' + (c+1) + ': ' + jsLines[c].substring(0, 150));
      }
    }
  }
}