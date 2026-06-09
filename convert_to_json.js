const fs = require('fs');
const path = require('path');
const vm = require('vm');

const dataDir = path.join(__dirname, 'data');
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

function safeEval(code) {
    const sandbox = {};
    vm.createContext(sandbox);
    try {
        vm.runInContext(code, sandbox, { timeout: 60000 });
    } catch(e) {
        return { success: false, error: e.message };
    }
    return { success: true, sandbox };
}

function getVar(sandbox, name) {
    try {
        return vm.runInContext(name, sandbox);
    } catch(e) {
        return undefined;
    }
}

// ========== courses.js ==========
console.log('📦 courses.js...');
let r = safeEval(fs.readFileSync(path.join(__dirname, 'js', 'courses.js'), 'utf-8'));
if (r.success) {
    const courses = JSON.parse(vm.runInContext('JSON.stringify(allCourses)', r.sandbox));
    fs.writeFileSync(path.join(dataDir, 'courses.json'), JSON.stringify(courses, null, 2));
    console.log('  ✅ courses.json (' + courses.length + ' courses)');
} else { console.error('  ❌', r.error); process.exit(1); }

// ========== mindmaps.js ==========
console.log('📦 mindmaps.js...');
r = safeEval(fs.readFileSync(path.join(__dirname, 'js', 'mindmaps.js'), 'utf-8'));
if (r.success) {
    const mm = JSON.parse(vm.runInContext('JSON.stringify(mindmapTreeData)', r.sandbox));
    fs.writeFileSync(path.join(dataDir, 'mindmaps.json'), JSON.stringify(mm, null, 2));
    console.log('  ✅ mindmaps.json (' + Object.keys(mm).length + ' mindmaps)');
} else { console.error('  ❌', r.error); process.exit(1); }

// ========== knowledge.js ==========
console.log('📦 knowledge.js...');
r = safeEval(fs.readFileSync(path.join(__dirname, 'js', 'knowledge.js'), 'utf-8'));
if (r.success) {
    // Merge all knowledgeDataXxx into knowledgeDetails
    const s = r.sandbox;
    // Initialize knowledgeDetails if not exists
    vm.runInContext('if(typeof knowledgeDetails==="undefined")knowledgeDetails={};', s);
    
    // Find all knowledgeData vars and merge
    const allKeys = vm.runInContext('Object.keys(this)', s);
    let kdCount = 0;
    for (const key of allKeys) {
        if (key.startsWith('knowledgeData') && key !== 'knowledgeData') {
            vm.runInContext('Object.assign(knowledgeDetails, ' + key + ')', s);
            kdCount++;
        }
    }
    
    const details = JSON.parse(vm.runInContext('JSON.stringify(knowledgeDetails)', s));
    fs.writeFileSync(path.join(dataDir, 'knowledge.json'), JSON.stringify(details, null, 2));
    console.log('  ✅ knowledge.json (' + Object.keys(details).length + ' topics, merged from ' + kdCount + ' vars)');
    
    const traces = JSON.parse(vm.runInContext('JSON.stringify(knowledgeTraceData)', s));
    fs.writeFileSync(path.join(dataDir, 'traces.json'), JSON.stringify(traces, null, 2));
    console.log('  ✅ traces.json (' + Object.keys(traces).length + ' traces)');
} else { console.error('  ❌', r.error); process.exit(1); }

// ========== prompts.js ==========
console.log('📦 prompts.js...');
r = safeEval(fs.readFileSync(path.join(__dirname, 'js', 'prompts.js'), 'utf-8'));
if (r.success) {
    const s = r.sandbox;
    vm.runInContext('if(typeof openmaicPrompts==="undefined")openmaicPrompts={};', s);
    
    const allKeys = vm.runInContext('Object.keys(this)', s);
    let opCount = 0;
    for (const key of allKeys) {
        if (key.endsWith('OpenmaicPrompts') && key !== 'openmaicPrompts') {
            vm.runInContext('Object.assign(openmaicPrompts, ' + key + ')', s);
            opCount++;
        }
    }
    
    const prompts = JSON.parse(vm.runInContext('JSON.stringify(openmaicPrompts)', s));
    fs.writeFileSync(path.join(dataDir, 'prompts.json'), JSON.stringify(prompts, null, 2));
    console.log('  ✅ prompts.json (' + Object.keys(prompts).length + ' prompts, merged from ' + opCount + ' vars)');
} else { console.error('  ❌', r.error); process.exit(1); }

console.log('\n🎉 All done! Files in data/:');
['courses.json','mindmaps.json','knowledge.json','traces.json','prompts.json'].forEach(f => {
    const p = path.join(dataDir, f);
    if (fs.existsSync(p)) {
        const size = fs.statSync(p).size;
        const content = JSON.parse(fs.readFileSync(p, 'utf-8'));
        const count = Array.isArray(content) ? content.length : Object.keys(content).length;
        console.log('  ' + f + ' - ' + (size / 1024).toFixed(1) + ' KB, ' + count + ' entries');
    } else {
        console.log('  ' + f + ' - MISSING!');
    }
});