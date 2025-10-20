class GenderPredictionQuiz {
    constructor() {
        this.currentQuestion = 1;
        this.answers = {};
        this.totalQuestions = 4;
        this.init();
    }

    init() {
        this.bindEvents();
        this.updateProgress();
    }

    bindEvents() {
        // 使用事件委托绑定选项按钮（支持动态渲染的按钮）
        document.addEventListener('click', (e) => {
            const btn = e.target.closest('.option-btn');
            if (btn) {
                this.selectOption(btn);
            }
        });

        // 绑定下一题按钮事件
        document.querySelectorAll('.next-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.nextQuestion();
            });
        });

        // 绑定重新开始按钮事件
        document.getElementById('restartBtn').addEventListener('click', () => {
            this.restart();
        });
    }

    selectOption(button) {
        const questionElement = button.closest('.question');
        const questionNumber = parseInt(questionElement.dataset.question);
        
        // 如果是第一题，记录亲属并动态渲染后续问题
        if (questionNumber === 1) {
            this.currentRelation = button.dataset.value;
            this.renderQuestionsForRelation(this.currentRelation);
        }
        
        // 移除同组其他选项的选中状态
        questionElement.querySelectorAll('.option-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // 添加选中状态
        button.classList.add('selected');
        
        // 保存答案
        this.answers[questionNumber] = button.dataset.value;
        
        // 启用下一题按钮
        const nextBtn = questionElement.querySelector('.next-btn');
        nextBtn.disabled = false;
    }

    nextQuestion() {
        if (this.currentQuestion < this.totalQuestions) {
            // 隐藏当前问题
            document.getElementById(`question${this.currentQuestion}`).style.display = 'none';
            
            // 显示下一个问题
            this.currentQuestion++;
            document.getElementById(`question${this.currentQuestion}`).style.display = 'block';
            
            // 更新进度条
            this.updateProgress();
        } else {
            // 提交问卷
            this.submitQuiz();
        }
    }

    updateProgress() {
        const progress = (this.currentQuestion / this.totalQuestions) * 100;
        document.getElementById('progress').style.width = `${progress}%`;
    }

    // 为不同亲属定义问题与选项
    getQuestionBank() {
        const yesNo = [
            { value: 'yes', label: '是' },
            { value: 'no', label: '否' }
        ];

        return {
            father: [
                { text: '他是否经常早起锻炼？', options: yesNo },
                { text: '他是否爱喝茶或咖啡？', options: yesNo },
                { text: '他是否喜欢看体育赛事？', options: yesNo }
            ],
            mother: [
                { text: '她是否喜欢做饭或烘焙？', options: yesNo },
                { text: '她是否偏好早睡？', options: yesNo },
                { text: '她是否喜欢养花？', options: yesNo }
            ],
            paternal_grandfather: [
                { text: '他是否喜欢下棋或打牌？', options: yesNo },
                { text: '他是否有午休习惯？', options: yesNo },
                { text: '他是否常戴帽子出门？', options: yesNo }
            ],
            paternal_grandmother: [
                { text: '她是否喜欢编织或缝纫？', options: yesNo },
                { text: '她是否喜欢和邻里聊天？', options: yesNo },
                { text: '她是否爱喝早茶？', options: yesNo }
            ],
            maternal_grandfather: [
                { text: '他是否喜欢钓鱼？', options: yesNo },
                { text: '他是否清晨锻炼？', options: yesNo },
                { text: '他是否每天看新闻？', options: yesNo }
            ],
            maternal_grandmother: [
                { text: '她是否喜欢做点心？', options: yesNo },
                { text: '她是否喜欢跳舞？', options: yesNo },
                { text: '她是否喜欢唠嗑？', options: yesNo }
            ],
            elder_paternal_uncle: [
                { text: '他是否喜欢喝茶聊天？', options: yesNo },
                { text: '他是否规律运动？', options: yesNo },
                { text: '他是否喜欢做饭？', options: yesNo }
            ],
            second_paternal_uncle: [
                { text: '他是否喜欢开车自驾？', options: yesNo },
                { text: '他是否喜欢摄影？', options: yesNo },
                { text: '他是否常与朋友聚会？', options: yesNo }
            ],
            younger_paternal_uncle: [
                { text: '他是否喜欢玩游戏？', options: yesNo },
                { text: '他是否追新科技？', options: yesNo },
                { text: '他是否爱健身？', options: yesNo }
            ],
            paternal_aunt_in_law: [
                { text: '她是否喜欢购物？', options: yesNo },
                { text: '她是否喜欢追剧？', options: yesNo },
                { text: '她是否偏好早睡？', options: yesNo }
            ],
            paternal_aunt: [
                { text: '她是否喜欢旅游？', options: yesNo },
                { text: '她是否练瑜伽？', options: yesNo },
                { text: '她是否喜欢阅读？', options: yesNo }
            ],
            maternal_uncle: [
                { text: '他是否开车上下班？', options: yesNo },
                { text: '他是否经常应酬？', options: yesNo },
                { text: '他是否喜欢小酌？', options: yesNo }
            ],
            maternal_uncle_wife: [
                { text: '她是否喜欢做饭？', options: yesNo },
                { text: '她是否喜欢逛街？', options: yesNo },
                { text: '她是否喜欢社交？', options: yesNo }
            ],
            maternal_aunt: [
                { text: '她是否喜欢健身？', options: yesNo },
                { text: '她是否喜欢做饭？', options: yesNo },
                { text: '她是否喜欢养花？', options: yesNo }
            ],
            maternal_aunt_husband: [
                { text: '他是否喜欢打球？', options: yesNo },
                { text: '他是否擅长修理？', options: yesNo },
                { text: '他是否喜欢喝茶？', options: yesNo }
            ]
        };
    }

    renderQuestionsForRelation(relation) {
        const bank = this.getQuestionBank();
        const set = bank[relation];
        if (!set) return;

        const qTexts = [
            document.getElementById('q2-text'),
            document.getElementById('q3-text'),
            document.getElementById('q4-text')
        ];
        const qOptions = [
            document.getElementById('q2-options'),
            document.getElementById('q3-options'),
            document.getElementById('q4-options')
        ];

        // 清空之前的答案以防切换亲属
        this.answers[2] = undefined;
        this.answers[3] = undefined;
        this.answers[4] = undefined;

        // 禁用下一题按钮
        ['next2','next3','next4'].forEach(id => {
            const btn = document.getElementById(id);
            if (btn) btn.disabled = true;
        });

        for (let i = 0; i < 3; i++) {
            const q = set[i];
            qTexts[i].textContent = q.text;
            qOptions[i].innerHTML = q.options.map(o => (
                `<button class="option-btn" data-value="${o.value}">${o.label}</button>`
            )).join('');
        }
    }

    submitQuiz() {
        // 隐藏问题容器
        document.getElementById('questionContainer').style.display = 'none';
        
        // 显示加载动画
        document.getElementById('loading').style.display = 'block';
        
        // 模拟量子分析过程
        setTimeout(() => {
            this.showResult();
        }, 3000);
    }

    showResult() {
        // 隐藏加载动画
        document.getElementById('loading').style.display = 'none';
        
        // 生成预测结果
        const result = this.generatePrediction();
        
        // 显示结果
        document.getElementById('resultContent').innerHTML = result;
        document.getElementById('result').style.display = 'block';
    }

    generatePrediction() {
        const { 1: q1, 2: q2, 3: q3, 4: q4 } = this.answers;

        // 亲属性别映射
        const relationToGender = {
            father: '男性',
            mother: '女性',
            paternal_grandfather: '男性',
            paternal_grandmother: '女性',
            maternal_grandfather: '男性',
            maternal_grandmother: '女性',
            elder_paternal_uncle: '男性', // 大伯
            second_paternal_uncle: '男性', // 二伯
            younger_paternal_uncle: '男性', // 叔叔
            paternal_aunt_in_law: '女性', // 婶婶
            paternal_aunt: '女性', // 姑姑
            maternal_relatives: '女性', // 母系亲属（集合概念，倾向女性）
            maternal_uncle: '男性', // 舅舅
            maternal_uncle_wife: '女性', // 舅妈
            maternal_aunt: '女性', // 姨妈
            maternal_aunt_husband: '男性' // 姨夫
        };

        const relationToLabel = {
            father: '爸爸',
            mother: '妈妈',
            paternal_grandfather: '爷爷',
            paternal_grandmother: '奶奶',
            maternal_grandfather: '外公',
            maternal_grandmother: '外婆',
            elder_paternal_uncle: '大伯',
            second_paternal_uncle: '二伯',
            younger_paternal_uncle: '叔叔',
            paternal_aunt_in_law: '婶婶',
            paternal_aunt: '姑姑',
            maternal_uncle: '舅舅',
            maternal_uncle_wife: '舅妈',
            maternal_aunt: '姨妈',
            maternal_aunt_husband: '姨夫'
        };

        const relation = q1;
        const gender = relationToGender[relation] || '未知';
        const relationLabel = relationToLabel[relation] || '亲属';

        // 基于所选亲属的专属问题集，回显答案文案
        const bank = this.getQuestionBank();
        const set = bank[relation] || [];
        const answerLines = [2,3,4].map((idx, i) => {
            const qDef = set[i];
            if (!qDef) return '';
            const val = this.answers[idx];
            const opt = (qDef.options || []).find(o => o.value === val);
            const label = opt ? opt.label : '未选择';
            return `• ${qDef.text}：${label}`;
        }).join('<br>');

        const probability = (80 + Math.random() * 15).toFixed(1);

        return `根据量子分析，您的${relationLabel}性别预测为：<strong>${gender}</strong><br><br>作答概览：<br>${answerLines}<br><br>量子结论依据：<br>• 多维偏好特征与典型频谱相符<br>• 概率：${probability}%`;
    }

    restart() {
        // 重置状态
        this.currentQuestion = 1;
        this.answers = {};
        this.currentRelation = undefined;
        
        // 隐藏结果
        document.getElementById('result').style.display = 'none';
        
        // 显示第一个问题
        document.getElementById('question1').style.display = 'block';
        document.getElementById('question2').style.display = 'none';
        document.getElementById('question3').style.display = 'none';
        document.getElementById('question4').style.display = 'none';
        
        // 重置所有选项
        document.querySelectorAll('.option-btn').forEach(btn => {
            btn.classList.remove('selected');
        });
        
        // 禁用所有下一题按钮
        document.querySelectorAll('.next-btn').forEach(btn => {
            btn.disabled = true;
        });
        
        // 重置进度条
        this.updateProgress();
        
        // 显示问题容器
        document.getElementById('questionContainer').style.display = 'block';

        // 重置问题文本与选项容器
        const placeholders = [
            { t: 'q2-text', o: 'q2-options' },
            { t: 'q3-text', o: 'q3-options' },
            { t: 'q4-text', o: 'q4-options' }
        ];
        placeholders.forEach(({ t, o }) => {
            const te = document.getElementById(t);
            const oe = document.getElementById(o);
            if (te) te.textContent = '请先选择亲属后开始作答';
            if (oe) oe.innerHTML = '';
        });
    }
}

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', () => {
    new GenderPredictionQuiz();
});
