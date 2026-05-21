// ======================
// 1. 题目数据库（学生可用AI生成后填入）
// ======================
const sceneData = {
    classroom: {
        name: "教室避险",
        questions: [
            {
                situation: "⚠️ 突然，地面剧烈摇晃，吊灯在晃动，书本从讲台上滑落！此时你应该：",
                image: "images/classroom.jpg",
                options: [
                    { text: "A. 迅速抱头蹲下，躲在课桌旁", correct: true },
                    { text: "B. 立刻站起来跑向门口", correct: false },
                    { text: "C. 站在窗边观察外面情况", correct: false }
                ],
                explanation: {
                    correct: "✅ 回答正确！在教室遇到地震，应迅速抱头、闭眼，躲在各自的课桌旁或课桌下，待主震过后再有序撤离。",
                    wrong: "❌ 危险！地震时站立奔跑容易被掉落物砸伤；窗边玻璃可能破碎，非常危险！"
                }
            },
            {
                situation: "主震刚刚结束，老师指挥撤离。你走到楼梯口，发现楼梯很拥挤，这时你应该：",
                image: "images/classroom.jpg",
                options: [
                    { text: "A. 推挤前面的人，快速冲下去", correct: false },
                    { text: "B. 双手抱头，有序排队下楼，不推不挤", correct: true },
                    { text: "C. 从楼梯扶手滑下去，更快", correct: false }
                ],
                explanation: {
                    correct: "✅ 正确！有序撤离才能避免踩踏事故，双手护头防止被掉落物砸伤。",
                    wrong: "❌ 错误！推挤容易造成踩踏，滑扶手可能摔伤，都是非常危险的行为。"
                }
            },
            {
                situation: "你成功跑到操场空旷处，接下来应该：",
                image: "images/outdoor.jpg",
                options: [
                    { text: "A. 立刻跑回教室拿书包", correct: false },
                    { text: "B. 原地蹲下，用手护头，等待老师清点人数", correct: true },
                    { text: "C. 去围墙边躲避太阳", correct: false }
                ],
                explanation: {
                    correct: "✅ 正确！到达空旷处后应原地避险，远离建筑物和围墙，听从老师指挥。",
                    wrong: "❌ 错误！余震可能随时发生，回教室或靠近围墙都非常危险。"
                }
            }
        ]
    },
    hallway: {
        name: "走廊楼梯",
        questions: [
            {
                situation: "你正在走廊上，突然感到地面剧烈震动，头顶的灯在摇晃。此时最安全的做法是：",
                image: "images/hallway.jpg",
                options: [
                    { text: "A. 马上冲向楼梯跑下楼", correct: false },
                    { text: "B. 站在走廊中间四处张望", correct: false },
                    { text: "C. 迅速靠墙蹲下，用书包护住头部", correct: true }
                ],
                explanation: {
                    correct: "✅ 正确！走廊中间没有遮挡物，应迅速靠近墙角蹲下，利用墙角形成三角空间，并用书包护住头部。",
                    wrong: "❌ 错误！震动时奔跑容易摔倒或被踩踏；站在走廊中间毫无遮挡，最危险。"
                }
            },
            {
                situation: "主震过后，同学们开始从楼梯向下疏散，走到拐角处发现前面拥堵，你应该：",
                image: "images/hallway.jpg",
                options: [
                    { text: "A. 用力推挤前面同学，争取先下去", correct: false },
                    { text: "B. 原地靠墙等待，不推不挤，让前面的人先走", correct: true },
                    { text: "C. 翻过楼梯扶手，从另一侧下去", correct: false }
                ],
                explanation: {
                    correct: "✅ 正确！楼梯拐角是踩踏事故高发区，必须保持冷静、有序通行，绝不能推挤或翻越扶手。",
                    wrong: "❌ 错误！推挤会造成踩踏伤亡；翻越扶手极易坠落，造成严重伤害。"
                }
            },
            {
                situation: "疏散到一楼大厅时，发现大门被震落的杂物部分挡住，你应该：",
                image: "images/hallway.jpg",
                options: [
                    { text: "A. 和大家一起挤过去，冲出门外", correct: false },
                    { text: "B. 听从老师指挥，从其他安全出口有序撤离", correct: true },
                    { text: "C. 独自跑回楼上找别的路", correct: false }
                ],
                explanation: {
                    correct: "✅ 正确！必须听从老师统一指挥，不盲目拥挤，从备用安全出口有序撤离。",
                    wrong: "❌ 错误！拥挤容易造成二次伤害；独自返回楼上可能遭遇余震，极其危险。"
                }
            }
        ]
    },
    home: {
        name: "家中客厅",
        questions: [
            {
                situation: "你独自在家看电视，突然感到沙发在晃动，吊灯发出碰撞声。此时你应该：",
                image: "images/home.jpg",
                options: [
                    { text: "A. 马上乘坐电梯下楼", correct: false },
                    { text: "B. 迅速躲在坚固的餐桌或沙发旁，护住头部", correct: true },
                    { text: "C. 站在阳台上大声呼救", correct: false }
                ],
                explanation: {
                    correct: "✅ 正确！家中避险应遵循'伏地、遮挡、手抓牢'原则，躲避在坚固家具旁，远离窗户和阳台。",
                    wrong: "❌ 错误！地震时电梯可能停运或坠落；阳台有坠落风险，且玻璃可能破碎飞溅。"
                }
            },
            {
                situation: "地震发生时，你正在厨房帮妈妈烧水，水壶里的水刚刚烧开。你应该：",
                image: "images/home.jpg",
                options: [
                    { text: "A. 先关火，再迅速躲到餐桌下护住头部", correct: true },
                    { text: "B. 继续看着水壶，防止水烧干", correct: false },
                    { text: "C. 立刻打开所有门窗，再躲起来", correct: false }
                ],
                explanation: {
                    correct: "✅ 正确！厨房避险要先切断火源和电源，防止火灾，再迅速躲避到安全位置。",
                    wrong: "❌ 错误！地震时不能贪恋财物；贸然开关门窗可能导致玻璃破碎伤人，应先避险。"
                }
            },
            {
                situation: "晚上你在卧室睡觉，被剧烈的晃动惊醒，周围漆黑一片。你应该：",
                image: "images/home.jpg",
                options: [
                    { text: "A. 立刻跳下床，摸黑跑向门口", correct: false },
                    { text: "B. 用枕头护住头部，躲在床的一侧或床下", correct: true },
                    { text: "C. 打开衣柜门，躲进衣柜里", correct: false }
                ],
                explanation: {
                    correct: "✅ 正确！夜间地震不要慌乱奔跑，应利用枕头保护头颈，躲在床侧或床下等相对安全的三角空间。",
                    wrong: "❌ 错误！摸黑奔跑容易撞伤或摔倒；衣柜可能倾倒变形，把人困在里面。"
                }
            }
        ]
    },
    outdoor: {
        name: "户外操场",
        questions: [
            {
                situation: "你在操场打篮球，突然感到地面上下颠簸，周围同学都在喊'地震了'。你应该：",
                image: "images/outdoor.jpg",
                options: [
                    { text: "A. 跑回教室拿书包再出来", correct: false },
                    { text: "B. 远离教学楼、大树和电线杆，在空旷处原地蹲下护头", correct: true },
                    { text: "C. 跑到篮球架下躲避", correct: false }
                ],
                explanation: {
                    correct: "✅ 正确！户外避险关键是远离一切可能倒塌的物体，在空旷处蹲下，用手或书包护住头部。",
                    wrong: "❌ 错误！余震可能随时发生，回教室极其危险；篮球架可能倾倒，下方最不安全。"
                }
            },
            {
                situation: "你和家长走在街上，突然发生地震，两边都是高楼。你应该：",
                image: "images/outdoor.jpg",
                options: [
                    { text: "A. 跑进地下通道或地铁站躲避", correct: false },
                    { text: "B. 远离高楼、广告牌和电线杆，到马路中间空旷处蹲下", correct: true },
                    { text: "C. 紧靠大楼外墙根站好", correct: false }
                ],
                explanation: {
                    correct: "✅ 正确！街上避险要远离建筑物、玻璃幕墙、广告牌和电线杆，防止被坠落物砸伤。",
                    wrong: "❌ 错误！地下通道可能积水或坍塌；大楼外墙根容易有玻璃、瓷砖坠落，被称为'死亡地带'。"
                }
            },
            {
                situation: "你在公园湖边散步，地震发生后湖水剧烈晃动，你应该：",
                image: "images/outdoor.jpg",
                options: [
                    { text: "A. 蹲在湖边观察水情变化", correct: false },
                    { text: "B. 迅速远离湖边、桥梁，到远离水域的开阔平地蹲下", correct: true },
                    { text: "C. 跑上附近的小桥，站得高看得远", correct: false }
                ],
                explanation: {
                    correct: "✅ 正确！地震可能引发水浪或地面塌陷，必须远离湖泊、河流和桥梁，到开阔平地避险。",
                    wrong: "❌ 错误！湖边可能因地面裂缝落水；桥梁在地震中容易断裂，站桥上极其危险。"
                }
            }
        ]
    }
};

// ======================
// 2. 全局状态变量
// ======================
let currentScene = null;   // 当前场景
let currentQIndex = 0;     // 当前第几题
let score = 0;             // 得分
let records = [];          // 答题记录


// 知识库标签页切换
function switchTab(tabBtn, tabId) {
    // 切换按钮样式
    tabBtn.parentElement.querySelectorAll('.scene-tab').forEach(btn => {
        btn.classList.remove('active');
    });
    tabBtn.classList.add('active');
    
    // 切换内容显示
    document.querySelectorAll('.tab-content').forEach(content => {
        content.classList.remove('active');
    });
    document.getElementById(tabId).classList.add('active');
}

// ======================
// 3. 页面切换函数
// ======================
function showPage(pageId) {
    // 隐藏所有页面
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    // 显示指定页面
    document.getElementById(pageId).classList.add('active');
}

// ======================
// 4. 开始场景
// ======================
function startScene(sceneKey) {
    currentScene = sceneKey;
    currentQIndex = 0;
    score = 0;
    records = [];
    
    // 如果该场景只有1道题，可以复制补充或让学生扩展
    const scene = sceneData[sceneKey];
    if (scene.questions.length === 0) {
        alert("该场景题目正在制作中，请先体验'教室'场景！");
        return;
    }
    
    showPage('page-quiz');
    loadQuestion();
}

// ======================
// 5. 加载题目
// ======================
function loadQuestion() {
    const scene = sceneData[currentScene];
    const q = scene.questions[currentQIndex];
    
    // 更新进度条
    const progress = ((currentQIndex + 1) / scene.questions.length) * 100;
    document.getElementById('progress-fill').style.width = progress + '%';
    document.getElementById('progress-text').innerText = 
        `第 ${currentQIndex + 1} / ${scene.questions.length} 题`;
    
    // 更新图片和文字
    document.getElementById('quiz-img').src = q.image;
    document.getElementById('situation-text').innerText = q.situation;
    
    // 生成选项按钮
    const optionsBox = document.getElementById('options-box');
    optionsBox.innerHTML = '';
    
    q.options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerText = opt.text;
        btn.onclick = () => selectOption(index);
        optionsBox.appendChild(btn);
    });
}
// ======================
// 6. 选择答案
// ======================
function selectOption(selectedIndex) {
    const scene = sceneData[currentScene];
    const q = scene.questions[currentQIndex];
    const isCorrect = q.options[selectedIndex].correct;
    
    // 记录答题情况
    records.push({
        situation: q.situation,
        correct: isCorrect,
        userAnswer: q.options[selectedIndex].text,
        rightAnswer: q.options.find(o => o.correct).text
    });
    
    if (isCorrect) score += 100 / scene.questions.length;

    // 答对播放提示音
    if (isCorrect) {
        new Audio('correct.mp3').play();
    }
    
    // 显示反馈页
    showFeedback(isCorrect, q.explanation);
}

// ======================
// 7. 显示反馈
// ======================
function showFeedback(isCorrect, explanation) {
    showPage('page-feedback');
    const box = document.getElementById('feedback-box');
    
    const icon = isCorrect ? '🎉' : '⚠️';
    const title = isCorrect ? '回答正确！' : '需要注意！';
    const titleClass = isCorrect ? 'correct' : 'wrong';
    const text = isCorrect ? explanation.correct : explanation.wrong;
    
    box.innerHTML = `
        <div class="feedback-icon">${icon}</div>
        <div class="feedback-title ${titleClass}">${title}</div>
        <div class="feedback-text">${text}</div>
    `;
    
    // 如果答错了，显示正确答案提示
    if (!isCorrect) {
        box.innerHTML += `
            <div style="margin-top:15px; color:#666; font-size:14px;">
                💡 正确做法是：${explanation.correct.substring(0, 30)}...
            </div>
        `;
    }
}

// ======================
// 8. 下一题/生成报告
// ======================
function nextQuestion() {
    const scene = sceneData[currentScene];
    currentQIndex++;
    
    if (currentQIndex < scene.questions.length) {
        showPage('page-quiz');
        loadQuestion();
    } else {
        showReport();
    }
}

// ======================
// 9. 生成最终报告
// ======================
function showReport() {
    showPage('page-report');
    
    // 显示分数（四舍五入）
    const finalScore = Math.round(score);
    document.getElementById('score-num').innerText = finalScore;
    
    // 生成知识掌握详情
    let detailsHTML = '';
    records.forEach((rec, idx) => {
        const status = rec.correct ? '✅ 掌握' : '❌ 待加强';
        const color = rec.correct ? '#4CAF50' : '#f44336';
        detailsHTML += `
            <div style="margin:10px 0; padding:15px; background:#f9f9f9; border-radius:10px;">
                <div style="font-weight:bold; margin-bottom:5px;">题目${idx+1} ${status}</div>
                <div style="font-size:14px; color:#666;">${rec.situation.substring(0, 30)}...</div>
            </div>
        `;
    });
    document.getElementById('report-details').innerHTML = detailsHTML;
    
    // 生成家庭建议（根据得分智能变化）
    let tips = [];
    if (finalScore >= 90) {
        tips = [
            "你已经掌握了很好的避险知识！可以当家里的'安全小老师'",
            "建议和家人一起检查家中应急包是否齐全",
            "约定一个地震后的家庭集合地点"
        ];
    } else if (finalScore >= 60) {
        tips = [
            "建议和家长一起观看地震科普视频，巩固知识",
            "在家中找出最安全的避险角落",
            "准备一个应急包：手电筒、饮用水、常用药品"
        ];
    } else {
        tips = [
            "需要加强学习哦！建议参加学校地震演练",
            "让爸爸妈妈教你识别家中安全避险位置",
            "熟记地震口诀：伏地、遮挡、手抓牢"
        ];
    }
    
    document.getElementById('home-tips').innerHTML = 
        tips.map(t => `<li>${t}</li>`).join('');
}
// ======================
// 家庭避险互动游戏逻辑
// ======================
const roomGameState = {
    safeFound: new Set(),
    dangerFound: new Set(),
    totalSafe: 3,
    totalDanger: 3
};

function initRoomGame() {
    document.querySelectorAll('.furniture').forEach(item => {
        item.addEventListener('click', handleFurnitureClick);
    });
    resetRoomGame();
}

function handleFurnitureClick(e) {
    const item = e.currentTarget;
    if (item.classList.contains('disabled')) return;
    
    const type = item.dataset.type;
    const reason = item.dataset.reason;
    const feedback = document.getElementById('game-feedback');
    const safeSpan = document.getElementById('safe-found');
    const dangerSpan = document.getElementById('danger-found');
    const key = item.dataset.id;
    
    if (type === 'safe') {
        item.classList.add('correct', 'disabled');
        roomGameState.safeFound.add(key);
        feedback.className = 'game-feedback correct-text';
        feedback.innerHTML = `✅ <strong>正确！</strong> ${reason}`;
    } else {
        item.classList.add('wrong', 'disabled');
        roomGameState.dangerFound.add(key);
        feedback.className = 'game-feedback wrong-text';
        feedback.innerHTML = `❌ <strong>危险！</strong> ${reason}`;
    }
    
    safeSpan.textContent = roomGameState.safeFound.size;
    dangerSpan.textContent = roomGameState.dangerFound.size;
    
    // 检查是否全部完成
    const totalClicked = roomGameState.safeFound.size + roomGameState.dangerFound.size;
    const totalItems = roomGameState.totalSafe + roomGameState.totalDanger;
    
    if (totalClicked === totalItems) {
        const roomContainer = document.querySelector('.room-container');
        if (roomContainer) roomContainer.classList.add('complete');
        
        const restartBtn = document.getElementById('btn-restart');
        if (restartBtn) restartBtn.style.display = 'inline-block';
        
        feedback.innerHTML += `<br><span style="font-size:18px;">🎉 <strong>太棒了！</strong> 你已掌握家庭避险要点，是真正的避险小勇士！</span>`;
    }
}

function resetRoomGame() {
    roomGameState.safeFound.clear();
    roomGameState.dangerFound.clear();
    
    document.querySelectorAll('.furniture').forEach(item => {
        item.classList.remove('correct', 'wrong', 'disabled');
    });
    
    const feedback = document.getElementById('game-feedback');
    if (feedback) {
        feedback.className = 'game-feedback';
        feedback.innerHTML = '<p>点击上方房间内的不同位置，学习避险知识！</p>';
    }
    
    const safeSpan = document.getElementById('safe-found');
    const dangerSpan = document.getElementById('danger-found');
    if (safeSpan) safeSpan.textContent = '0';
    if (dangerSpan) dangerSpan.textContent = '0';
    
    const restartBtn = document.getElementById('btn-restart');
    if (restartBtn) restartBtn.style.display = 'none';
    
    const roomContainer = document.querySelector('.room-container');
    if (roomContainer) roomContainer.classList.remove('complete');
}

// 页面加载完成后自动初始化游戏
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initRoomGame);
} else {
    initRoomGame();
}
// ======================
// 初始化：默认显示首页
// ======================
console.log("地震小勇士系统已加载！");