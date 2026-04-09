/**
 * 各要素の取得
 * ======================================================
 */
// スタートボタン
const quizStartBtn = document.querySelector('#quiz-start-btn');
console.log(quizStartBtn);

// スタートオーバーレイ
const quizStart = document.querySelector('#quiz-start');
console.log(quizStart);

// プログレスバー
const progressFill = document.querySelector('#progress-fill');

// プログレステキスト(現在/全問題数の形式)
const currentQuestion = document.querySelector('#progress-text');

// 現在の問題番号
const questionNum = document.querySelector('#question-num');

// 問題文
const question = document.querySelector('#question');

// 選択肢 (全体とそれぞれを取得しておく)
const choiceInputs = document.querySelectorAll('input[name="choice"]');

// 選択肢A
const choiceA = document.querySelector('#choice-a');
// 選択肢B
const choiceB = document.querySelector('#choice-b');
// 選択肢C
const choiceC = document.querySelector('#choice-c');

console.log(choiceA, choiceB, choiceC);


// 解説
const explanation = document.querySelector('#explanation');

// 解説エリア
const explanationSpace = document.querySelector('#explanation-space');

// ヒント
const hint = document.querySelector('#hint');

// 答え合わせボタン
const quehintstion = document.querySelector('#check-answer');

// 次の問題へボタン
const nextQuestionBtn = document.querySelector('#next-question');

// 結果を見るボタン
const checkResultBtn = document.querySelector('#check-result');

// 結果画面
const quizResult = document.querySelector('#quiz-result');

// スコア表示要素
const score = document.querySelector('#score');

// 正答率表示要素
const accuracy = document.querySelector('#accuracy');

// もう一度トライするボタン
const startOverBtn = document.querySelector('#start-over');


/**
 * 問題
 * ======================================================
 */
const questions = [
    {
        id: 1,
        question: "大きくて強い肉食恐竜で、短い前あしが特徴的なのは次のうちどれでしょう？",
        choices: {
            a: "トリケラトプス",
            b: "ティラノサウルス",
            c: "プテラノドン"
        },
        correct: "b",
        explanation: "ティラノサウルス（T-Rex）は、大きな体と短い前あしが特徴の肉食恐竜です。",
        hint: "「恐竜の王様」とも呼ばれる、とても有名で人気の恐竜です。"
    },
    {
        id: 2,
        question: "顔に3本の角を持つ草食恐竜は次のうちどれでしょう？",
        choices: {
            a: "ステゴサウルス",
            b: "トリケラトプス",
            c: "ブラキオサウルス"
        },
        correct: "b",
        explanation: "トリケラトプスは、名前の「トリ」が「3」を意味するように、顔に3本の角を持つ植物食の恐竜です。",
        hint: "名前の「トリ」は数字の3という意味があります。"
    },
    {
        id: 3,
        question: "ブラキオサウルスのように首がとても長く、高い木の葉っぱを食べていた恐竜は、肉食恐竜と草食恐竜のどちらでしょう？",
        choices: {
            a: "肉食恐竜",
            b: "草食恐竜",
            c: "雑食恐竜"
        },
        correct: "b",
        explanation: "木の葉っぱや草などの植物を食べる恐竜は、草食恐竜と呼ばれます。",
        hint: "「草」食恐竜は、何を食べる恐竜でしょうか？"
    },
    {
        id: 4,
        question: "大昔にほとんどの恐竜がいなくなってしまった一番大きな理由として、科学者が考えているのは次のうちどれでしょう？",
        choices: {
            a: "恐竜同士のケンカが激しすぎたから",
            b: "地面がとても冷たくなってしまったから",
            c: "大きな隕石が地球にぶつかったから"
        },
        correct: "c",
        explanation: "巨大な隕石が地球に衝突し、その後に起きた環境の変化が恐竜の絶滅の主な原因という説が最も有力です。",
        hint: "宇宙から飛んできた、とても大きなものが関係しています。"
    },
    {
        id: 5,
        question: "次の恐竜の名前の中で、「恐竜」（Dinosaur）ではないものはどれでしょう？",
        choices: {
            a: "スピノサウルス",
            b: "プテラノドン",
            c: "ヴェロキラプトル"
        },
        correct: "b",
        explanation: "プテラノドンは空を飛ぶ翼竜（よくりゅう）の仲間で、正確には「恐竜」には分類されません。",
        hint: "この生き物は、翼を広げて空を飛ぶことができました。"
    }
];

/**
 * 変数の設定
 * ======================================================
 */

// 現在の問題番号
let currentQuestionIndex = 0;

// 正答数
let correctAnswers = 0;


/**
 * 関数と各処理
 * ======================================================
 */
// ステップ4: スタート機能の実装
// スタートボタンと第1問目の問題表示
quizStartBtn.addEventListener('click', () => {
    // console.log('クリックされた');
    quizStart.style.display = 'none';
    displayQuestion(currentQuestionIndex);
});

// ステップ5: 問題表示機能の実装
function displayQuestion(index) {
    const q = questions[index];

    // 問題番号・問題文
    questionNum.textContent = q.id;
    question.textContent = q.question;

    // 選択肢
    choiceA.textContent = q.choices.a;
    choiceB.textContent = q.choices.b;
    choiceC.textContent = q.choices.c;

    // ヒント
    hint.textContent = q.hint;

    // ラジオボタン初期化＆有効化
    for (let i = 0; i < choiceInputs.length; i++) {
        choiceInputs[i].checked = false;
        choiceInputs[i].disabled = false;
    }
    // forEachで書いた場合
    // choiceInputs.forEach(input => {
    //     input.checked = false;
    //     input.disabled = false;
    // });

    // 進捗率を計算
    const progressRate = (index + 1) / questions.length * 100;

    // プログレスバー更新
    progressFill.style.width = progressRate + '%';

    // 進捗テキスト更新（例：2/5）
    currentQuestion.textContent = `${index + 1}/${questions.length}`;
}

// ステップ6: 選択肢監視機能の実装
choiceInputs.forEach((input) => {
    input.addEventListener('change', () => {
        quehintstion.disabled = false;
    });
});

// ステップ7: 答え合わせ機能の実装
quehintstion.addEventListener('click', () => {

    // 今の問題データを取得
    const q = questions[currentQuestionIndex];

    // 選択されたラジオボタンを取得
    const selectedInput = document.querySelector('input[name="choice"]:checked');

    // 念のためガード（未選択対策）
    if (!selectedInput) return;

    // 選択された値（a / b / c）
    const selectedValue = selectedInput.value;

    // 正解の値（a / b / c）
    const correctValue = q.correct;

    // いったん全ラジオを無効化
    choiceInputs.forEach(input => {
        input.disabled = true;
    });

    // 正解・不正解判定
    if (selectedValue === correctValue) {
        // 正解
        selectedInput.classList.add('correct');
        correctAnswers++;
    } else {
        // 不正解
        selectedInput.classList.add('incorrect');

        // 正解のラジオボタンを取得
        const correctInput = document.querySelector(
            `input[name="choice"][value="${correctValue}"]`
        );
        correctInput.classList.add('correct');
    }

    // 解説を表示
    explanation.textContent = q.explanation;
    explanationSpace.classList.add('is-shown');

    // 答え合わせボタンを無効化
    quehintstion.disabled = true;

    // 次の問題へ or 結果を見る
    if (currentQuestionIndex < questions.length - 1) {
        // まだ問題がある
        nextQuestionBtn.disabled = false;
    } else {
        // 最後の問題
        checkResultBtn.classList.add('is-shown');
        checkResultBtn.disabled = false;
    }
});

// ステップ8: 次の問題表示機能の実装
nextQuestionBtn.addEventListener('click', () => {

    // ① 正解・不正解のデザインを削除
    choiceInputs.forEach((input) => {
        input.classList.remove('correct', 'incorrect');
        input.checked = false;
    });

    // ② 解説を非表示にする
    explanationSpace.classList.remove('is-shown');
    explanation.textContent = '';

    // ③ 問題番号を1つ進める
    currentQuestionIndex++;

    // ④ 次の問題を表示
    displayQuestion(currentQuestionIndex);

    // ⑤ 「次の問題へ」ボタンを無効化
    nextQuestionBtn.disabled = true;

    // ⑥ 「答え合わせ」ボタンも再び無効化
    quehintstion.disabled = true;
});

// ステップ9: 結果表示機能の実装
checkResultBtn.addEventListener('click', () => {

    // スコア表示（例：3/5）
    score.textContent = `${correctAnswers}/${questions.length}`;

    // 正答率計算（％）
    const accuracyRate = Math.round(
        (correctAnswers / questions.length) * 100
    );

    // 正答率表示（例：60%）
    accuracy.textContent = `${accuracyRate}%`;

    // 結果画面を表示
    quizResult.classList.add('is-shown');
});

// ステップ10: リスタート機能の実装
startOverBtn.addEventListener('click', () => {

    // 状態リセット
    correctAnswers = 0;
    currentQuestionIndex = 0;

    // 結果画面を非表示
    quizResult.classList.remove('is-shown');

    // 結果を見るボタンを非表示・無効化
    checkResultBtn.classList.remove('is-shown');
    checkResultBtn.disabled = true;

    // プログレス初期化
    progressFill.style.width = '0%';
    currentQuestion.textContent = '';

    // 解説非表示
    explanationSpace.classList.remove('is-shown');
    explanation.textContent = '';

    // 選択肢を完全リセット
    choiceInputs.forEach(input => {
        input.checked = false;
        input.disabled = false;
        input.classList.remove('correct', 'incorrect');
    });

    // ボタン状態リセット
    quehintstion.disabled = true;
    nextQuestionBtn.disabled = true;

    // 1問目を表示
    displayQuestion(0);
});

