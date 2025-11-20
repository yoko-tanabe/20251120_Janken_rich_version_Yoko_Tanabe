//キャラを選ぶ
let number_of_jedi = 3;
let Jedi_index
let jedi_name;
let jedi_image_url;
let score_par_line;



const Select_Jedi = function(){
let Jedi_index = Math.floor(Math.random()*number_of_jedi);



switch (Jedi_index) {
        case 0:
        jedi_name = 'Yoda';
        jedi_image_url = './img/Yoda.jpg'
        score_par_line = 500;
        break;

        case 1:
        jedi_name = 'Windor';
        jedi_image_url = './img/Windu.jpg'
        score_par_line = 200;
        break;
        
        case 2:
        jedi_name = 'Obi-One';
        jedi_image_url = './img/Obi_One.jpg'
        score_par_line = 100;
        break;
}


const JEDI_Image = document.querySelector('.Jedi_image')
JEDI_Image.src = jedi_image_url;
}


const select_btn=document.querySelector('.select_button')
select_btn.addEventListener('click',Select_Jedi);

// Scoreを記録する箱を作る
let score = 0;
let cleard_line = 0;
let Max_Score=1000;



/////////////Tetris関連/////////////

// ID:Canvasのドキュメント要素を取得するメソッド
const CANVAS = document.querySelector('#canvas');

// 2dグラフィックを描画するための、メソッドやプロパティを持つオブジェクトを返す
const CANVAS_2D = CANVAS.getContext('2d');



/////////他変数の
//1Blockの大きさ(px)
const Block_Size = 30; 
//Tetrominoの最大数
let TET_Size = 4;
//Tetrominoの移動距離
let Tetromino_Distance_X = 0;
let Tetromino_Distance_Y = 0;

//フィールドのサイズはBlock何個ぶんか
const PLAY_Screen_Width = 10;
const PLAY_Screen_Height = 20;

//Canvas要素が保持するキャンバスの大きさを指定している、基本はピクセル
//CSSで指定できるWidth/heightは実際に画面に表示されるCanvas要素の大きさを指定する
//ここがわかったようでよくわからない
CANVAS.width = PLAY_Screen_Width * Block_Size;
CANVAS.height = PLAY_Screen_Height * Block_Size;

//ゲームの停止状況かくにん
let isPaused = true;

//画面全体を表示するための配列をつくる マス目分の２次元配列
// let SCREEN= []; ///これがどうしてもできない。なんでだろうか。。。
let empty2DArray = [];

for (let i=0; i<PLAY_Screen_Height; i++){
    empty2DArray[i] = [];
    for (let j=0 ; j<PLAY_Screen_Width; j++) {
        empty2DArray[i][j]=0;
    }
}

console.log(empty2DArray);

let timerID = NaN;
let isGameOver = false;

//%%%%以下をお引越し
//定数CANVAS_2Dに格納したオブジェクトが持つプロパティやメソッドを
//CANVAS_2D.メッソド名()で呼び出せる
//描画する色を指定するプロパティfillStyle
//アロー関数
// const foo  = a => a+2;
//const foo = function(a) {return a+2;};
// const drawPlayScreen = function () {
//     //背景色を黒に指定
//     CANVAS_2D.fillStyle = '#000';

//     //CANVAS要素に塗りつぶされた短形を描画する
//     //開始地点のx、開始地点のy、x方向の塗りつぶし範囲、y方向の塗りつぶし範囲
//     CANVAS_2D.fillRect (0,0,CANVAS.width, CANVAS.height);

//     //小さなブロックを赤で描画する//検算用
//     CANVAS_2D.fillStyle = 'red';
//     CANVAS_2D.fillRect (100,100,Block_Size, Block_Size);

//     //画面全体で動かなくなったTetrominoを描画する
//     for (let y=0; y < PLAY_Screen_Height ; y++){
//         for (let x=0; x <PLAY_Screen_Width ; x++) {
//             if(SCREEN[y][x]){
//                 drawBlock(x, y);
//             }
//         };
//     }
//%%%%以上をお引越し


let TETRIS_Type = [
    [
        //Z
        [0,0,0,0],
        [1,1,0,0],
        [0,1,1,0],
        [0,0,0,0],
    ],

    [
        //S
        [0,0,0,0],
        [0,0,1,1],
        [0,1,1,0],
        [0,0,0,0],
    ],

    [
        //O
        [0,0,0,0],
        [0,1,1,0],
        [0,1,1,0],
        [0,0,0,0],
    ],

    [
        //I
        [0,0,0,0],
        [1,1,1,1],
        [0,0,0,0],
        [0,0,0,0],
    ],

    [
        //J
        [0,0,1,0],
        [0,0,1,0],
        [0,1,1,0],
        [0,0,0,0],
    ],

    [
        //T
        [0,0,0,0],
        [1,1,1,0],
        [0,1,0,0],
        [0,0,0,0],
    ],

];

let Tetris_Type_Index = Math.floor(Math.random()*TETRIS_Type.length);
console.log(Tetris_Type_Index);
console.log(TETRIS_Type.length)

let TETROMINO = TETRIS_Type [Tetris_Type_Index];


//%%%%下に移動
// let TETROMINO = TETRIS_Type [Tetris_Type_Index];

//     for (let y=0 ; y<TET_Size; y++) {
//         for (let x=0 ; x<TET_Size; x++) {
//             if(TETROMINO[y][x]){
//                 CANVAS_2D.fillRect (
//                     Tetromino_Distance_X*Block_Size + x*Block_Size, //始点x座標
//                     Tetromino_Distance_Y*Block_Size + y*Block_Size, //始点y座標
//                     Block_Size,  //1マス分
//                     Block_Size); //1マス分
//             }
//         }
//     }
//%%%以上を下に移動


//}



//定数CANVAS_2Dに格納したオブジェクトが持つプロパティやメソッドを
//CANVAS_2D.メッソド名()で呼び出せる
//描画する色を指定するプロパティfillStyle
//アロー関数
// const foo  = a => a+2;
//const foo = function(a) {return a+2;};
const drawPlayScreen = function () {
    console.log('DrawPlayScreenのisPause:'+ isPaused);
    if (isPaused) return;


    //背景色を黒に指定
    // CANVAS_2D.fillStyle = 'blue';

    //CANVAS要素に塗りつぶされた短形を描画する
    //開始地点のx、開始地点のy、x方向の塗りつぶし範囲、y方向の塗りつぶし範囲
    //これを非有効にすると連続した描画になっちゃう
    // CANVAS_2D.fillRect (0,0,CANVAS.width, CANVAS.height);

        const img_a = new Image();
        img_a.src = './img/a.jpeg';

        img_a.onload = function() {
        // 画像の幅と高さをcanvasの幅と高さに合わせる
        //   const imageWidth = img.width;
        //   const imageHeight = img.height;
        const canvasWidth_a = CANVAS.width;
        const canvasHeight_a = CANVAS.height;

        // drawImage(image, dx, dy, dWidth, dHeight)
        CANVAS_2D.drawImage(img_a, 0, 0, canvasWidth_a, canvasHeight_a);

    //画面全体で動かなくなったTetrominoを描画する
    //はまった。配列のサイズ。縦横が合ってないとエラー出るよ
    for (let y=0 ; y<PLAY_Screen_Height; y++) {
        for (let x=0 ; x<PLAY_Screen_Width; x++) {
            if(empty2DArray[y][x]){
                drawBlock(x,y)
            }
        }
    };


    for (let y=0 ; y<TET_Size; y++) {
        for (let x=0 ; x<TET_Size; x++) {
            if(TETROMINO[y][x]){
                // CANVAS_2D.fillRect (
                //     Tetromino_Distance_X*Block_Size + x*Block_Size, //始点x座標
                //     Tetromino_Distance_Y*Block_Size + y*Block_Size, //始点y座標
                //     Block_Size,  //1マス分
                //     Block_Size); //1マス分
                //上記と同様のものを関数にして書き換えただけ
                //始点だけ指定して、そこから１ブロック分描画する
                drawBlock(Tetromino_Distance_X + x, Tetromino_Distance_Y + y)
            }
        }
    };

        }

    // //小さなブロックを赤で描画する//検算用
    // CANVAS_2D.fillStyle = 'red';
    // CANVAS_2D.fillRect (100,100,Block_Size, Block_Size);

    // //画面全体で動かなくなったTetrominoを描画する
    // //はまった。配列のサイズ。縦横が合ってないとエラー出るよ
    // for (let y=0 ; y<PLAY_Screen_Height; y++) {
    //     for (let x=0 ; x<PLAY_Screen_Width; x++) {
    //         if(empty2DArray[y][x]){
    //             drawBlock(x,y)
    //         }
    //     }
    // };


    // for (let y=0 ; y<TET_Size; y++) {
    //     for (let x=0 ; x<TET_Size; x++) {
    //         if(TETROMINO[y][x]){
    //             // CANVAS_2D.fillRect (
    //             //     Tetromino_Distance_X*Block_Size + x*Block_Size, //始点x座標
    //             //     Tetromino_Distance_Y*Block_Size + y*Block_Size, //始点y座標
    //             //     Block_Size,  //1マス分
    //             //     Block_Size); //1マス分
    //             //上記と同様のものを関数にして書き換えただけ
    //             //始点だけ指定して、そこから１ブロック分描画する
    //             drawBlock(Tetromino_Distance_X + x, Tetromino_Distance_Y + y)
    //         }
    //     }
    // };

    if (isGameOver){
        const img = new Image();
        img.src = './img/2.jpeg';

        img.onload = function() {
        // 画像の幅と高さをcanvasの幅と高さに合わせる
        //   const imageWidth = img.width;
        //   const imageHeight = img.height;
        const canvasWidth = CANVAS.width;
        const canvasHeight = CANVAS.height;

        // drawImage(image, dx, dy, dWidth, dHeight)
        CANVAS_2D.drawImage(img, 0, 0, canvasWidth, canvasHeight);

            const Game_Over_Message = 'GAME OVER'
            CANVAS_2D.font = "40px 'Meiryo UI'"
            const width = CANVAS_2D.measureText(Game_Over_Message).width;
            const x = Block_Size*PLAY_Screen_Width/2 - width/2;
            const y = Block_Size*PLAY_Screen_Height/2 - 20;
            CANVAS_2D.fillStyle='white';
            CANVAS_2D.fillText(Game_Over_Message,x,y);

};

    }


}

//始点だけ入れれば、そこから１ブロック分だけ塗りつぶす関数
const drawBlock = function(x, y){
    let drawX = x * Block_Size;
    let drawY = y * Block_Size;

    CANVAS_2D.fillStyle= 'red';
    CANVAS_2D.fillRect (drawX, drawY,Block_Size,Block_Size);

    //線の色は黒にする
    CANVAS_2D.fillStyle= 'black';
    CANVAS_2D.strokeRect (drawX, drawY,Block_Size,Block_Size);

};


//もしmoveX, moveY方向に移動した時に移動先にすでにブロックがないかをかくにんする
//第三引数として回転後の情報を受け取れるようにしたが、単俊な移動処理の場合は不要な引数なので、デフォルト引数としてTETROMINOを定義しておく
const canMove = function(moveX, moveY,newTet=TETROMINO){
    for (let y=0; y<TET_Size; y++){
        for (let x=0; x<TET_Size;x++) {
            if (newTet[y][x]){
                //現在のテトリミノの位置（Tetromino_Distance_X+x）に移動分moveXを加える
                let nextX = Tetromino_Distance_X + x + moveX;
                let nextY = Tetromino_Distance_Y + y + moveY;
                
                // ||はまたは
                if (
                    nextY < 0||
                    nextX < 0||
                    nextY >=PLAY_Screen_Height||
                    nextX >=PLAY_Screen_Width||
                    empty2DArray[nextY][nextX]==1
                ){
                    return false;
                }

            }
        }
    }
return true;
};

//以下は回転して時の、新しいテトリミノの01情報を取得している
const createRightRotate = function (){
    //回転後の新しいテトリミノ用の配列
    let newTet = [];

    for (let y=0; y < TET_Size; y++){
        newTet [y] = [];
        for (let x=0; x < TET_Size; x++){
            //回転後の４*４の二次元配列[y][x] = 開店前のx4*4の二次元配列[4-1-x][y]
            newTet[y][x]=TETROMINO[TET_Size-1-x][y];
        }
    }
return newTet;
};

//Keyboardが押されたかを確認するにはonkeydownを使う
//ひきすうにはKeyboardEventオブジェクトが得られる
//https://hakuhin.jp/js/key_board.html
document.onkeydown = function (e) {
    // console.log(e); ⭐️
    //どのキーを押したかがわかる
    // console.log(e.code);⭐️

    /////こっちでもできるけど、if文にした
    // switch (e.code) {
    //     case 'ArrowLeft':
    //     // Tetromino_Distance_X--;
    //     if (canMove(-1,0)) Tetromino_Distance_X--;
    //     console.log('Tetromino_Distance_P:'+Tetromino_Distance_X);
    //     break;

    //     case 'ArrowUp':
    //     Tetromino_Distance_Y--;
    //     console.log('Tetromino_Distance_Y:'+Tetromino_Distance_Y);
    //     break;

    //     case 'ArrowRight':
    //     Tetromino_Distance_X++;
    //     console.log('Tetromino_Distance_X:'+Tetromino_Distance_X);
    //     break;

    //     case 'ArrowDown':
    //     Tetromino_Distance_Y++;
    //     console.log('Tetromino_Distance_Y:'+Tetromino_Distance_Y);
    //     break;
    // }

    if (isGameOver) return;

    if (e.code==='ArrowLeft' && canMove(-1,0)==true){ //これが適用されるとX軸方向にー１で、y方向は変化なし
        Tetromino_Distance_X--;
        console.log('Tetromino_Distance_X:'+Tetromino_Distance_X);
    } else if (e.code==='ArrowUp' && canMove(0,-1)==true) {
        Tetromino_Distance_Y--;
        console.log('Tetromino_Distance_Y:'+Tetromino_Distance_Y)
    }else if (e.code==='ArrowRight' && canMove(1,0)==true){
        Tetromino_Distance_X++;
        console.log('Tetromino_Distance_X:'+Tetromino_Distance_X);
    }else if (e.code==='ArrowDown' && canMove(0,1)==true){
        Tetromino_Distance_Y++;
        console.log('Tetromino_Distance_Y:'+Tetromino_Distance_Y);
    }else if (e.code==='KeyR'){
        newTet=createRightRotate();
        if (canMove(0,0,newTet)){
            //TETROMINOをnewTetに更新して、初めて
            TETROMINO=newTet;
        }
    }
    drawPlayScreen();
    console.log(empty2DArray);
}

//落下スピード
const Drop_Speed = 300;

const fixTet = function (){
     for (let y =0; y<TET_Size; y++){
        for (let x =0; x<TET_Size; x++){
            if (TETROMINO[y][x]){
                empty2DArray[Tetromino_Distance_Y+y][Tetromino_Distance_X+x] =1;
            }
        }
     }
};

const createTetPosition = function(){
Tetromino_Distance_X = PLAY_Screen_Width/2 -TET_Size/2;
Tetromino_Distance_Y = 0;

};

// score_par_line = score_par_line;
console.log('Score par lineの値：'+ score_par_line)

console.log('動いてる？');
const clearLine = function(){
    for (let y=0;y<PLAY_Screen_Height;y++){
        //行を消すフラグを立てる
        let isClearLine = true;
        // console.log('動いてる？');
    // console.log('isClearLine'+ isClearLine);

        //行に0が入っているかを調べていく
        for (let x=0; x<PLAY_Screen_Width; x++){
            if (empty2DArray[y][x]==0){
            isClearLine = false;
            // console.log('isClearLine : '+ isClearLine);
            break;
            }
        }
        // console.log('isClearLine 2: '+ isClearLine);

            if(isClearLine){
                // console.log('値入ってない？？'+score_par_line)
                cleard_line = cleard_line +1;
                // score_par_line = 500;
                score = cleard_line*score_par_line;
                Draw_Score();
             //一列揃った行から上に向かってコピペするためにForループする
            //  console.log('isClearLine 3: '+ isClearLine);
            for (let new_by_clear_y=y; new_by_clear_y>0; new_by_clear_y--){
                // console.log('isClearLine 4: '+ isClearLine);
                    for (let new_by_clear_x=0; new_by_clear_x<PLAY_Screen_Width; new_by_clear_x++){
                        empty2DArray[new_by_clear_y][new_by_clear_x]=empty2DArray[new_by_clear_y - 1][new_by_clear_x];
                    }

                

               }
            
            }

    }


if (score>=Max_Score){
            for (let new_by_clear_y=PLAY_Screen_Height-1; new_by_clear_y>0; new_by_clear_y--){
                // console.log('isClearLine 4: '+ isClearLine);
                    for (let new_by_clear_x=0; new_by_clear_x<PLAY_Screen_Width; new_by_clear_x++){
                        empty2DArray[new_by_clear_y][new_by_clear_x]=empty2DArray[new_by_clear_y - 1][new_by_clear_x];
                    }

    cleard_line=0;
    score = cleard_line*score_par_line;        
    Draw_Score();

               }
}


};

//落下処理
const dropTet = function(){
    
    if(isGameOver) return;

    if (canMove(0,1)){
        Tetromino_Distance_Y++;
        console.log('dropTetによる現在のY軸 : ' + Tetromino_Distance_Y)
    }else{
        fixTet();
        clearLine();
        Tetris_Type_Index = Math.floor(Math.random()*TETRIS_Type.length);
        TETROMINO = TETRIS_Type[Tetris_Type_Index];
        createTetPosition(); //Distanceたちを初期値に戻してあげる
        if(!canMove(0,0)){
            isGameOver = true;
            clearInterval(timerID);
        }
    }
    // console.log('isGameOver : '+isGameOver)
    drawPlayScreen();
}

//SetIntervalはアル一定時間毎に繰り返し処理をしてくれる関数
// setInterval(dropTet, Drop_Speed);


//画面を真ん中にする
const CONTAINER = document.querySelector('#container');
console.log(CONTAINER);
//margin 0 autoを指定しているので、真ん中に自然と揃っている
CONTAINER.style.width = CANVAS.width + 'px';
CONTAINER.style.backgroundColor = 'grey';

const re_start_btn = document.querySelector('#re_start_button');
const start_btn = document.querySelector('#start_button');
const pose_btn = document.querySelector('#pose_button');
// console.log('start_btn');


//繰り返す関数
const repeat = function(){
    setInterval(dropTet, Drop_Speed);
}

//ゲームを一時停止または再開する関数
//!AはA以外ならなんでもOK、Aではない
const togglePause = function (){
console.log('StartBtn反転前:'+ isPaused);
isPaused = !isPaused
console.log('StartBtn反転後:'+ isPaused);

//isPauseがfalaseなら以下を実行
if (isPaused) {
    clearInterval(repeat);
    console.log('〜〜〜〜〜ClearInterval')
}

if (!isPaused){
        //小さなブロックを赤で描画する//検算用
    // CANVAS_2D.fillStyle = 'red';
    // CANVAS_2D.fillRect (100,100,Block_Size, Block_Size);
    console.log('判断用StartBtnがFalseなのでdropTet:'+ isPaused);

    //Startを押したらスタート
    drawPlayScreen();
    repeat();
    start_btn.style.display = 'none';
    //isPausedをtrueにして戻す
    // isPaused = !isPaused

}

}



//Scoreを表示する
const Draw_Score = function (){
const VALUE = document.querySelector('.Value');
VALUE.innerHTML = score;

const PROGRESS_BAR = document.querySelector('#progress_bar');
PROGRESS_BAR.value = score;
PROGRESS_BAR.max = Max_Score;
}



//Clickした時xxxというアクションをきてい
//jQuery／Javascrip変換表
//https://qiita.com/okame_qiita/items/d8d85906b88e33ba0eff
///clickとon(clickの違い
////https://qiita.com/sho91/items/22279a44499aebd7b49a

re_start_btn.addEventListener('click',function(){window.location.reload();});
start_btn.addEventListener('click', togglePause);
// pose_btn.addEventListener('click', togglePause);


//よくわからんのだが、多分onloadみたいな感じであえて指定しないと描画されないっぽい
const init = function (){

//For TEST
// empty2DArray[4][6]= 1;
// console.log(empty2DArray);

//生成のタイミングは初期処理時とブロックが動かなくなった時
createTetPosition();
//落下処理実行
//SetIntervalはアル一定時間毎に繰り返し処理をしてくれる関数
        // setInterval(dropTet, Drop_Speed);
drawPlayScreen();
}