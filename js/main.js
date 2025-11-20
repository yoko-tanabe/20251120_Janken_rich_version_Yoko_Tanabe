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
    //背景色を黒に指定
    CANVAS_2D.fillStyle = '#000';

    //CANVAS要素に塗りつぶされた短形を描画する
    //開始地点のx、開始地点のy、x方向の塗りつぶし範囲、y方向の塗りつぶし範囲
    CANVAS_2D.fillRect (0,0,CANVAS.width, CANVAS.height);

    //小さなブロックを赤で描画する//検算用
    CANVAS_2D.fillStyle = 'red';
    CANVAS_2D.fillRect (100,100,Block_Size, Block_Size);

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
    console.log(e);
    //どのキーを押したかがわかる
    console.log(e.code);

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


//落下処理
const dropTet = function(){
    if (canMove(0,1)){
        Tetromino_Distance_Y++;
    }
}


//画面を真ん中にする
const CONTAINER = document.querySelector('#container');
console.log(CONTAINER);
//margin 0 autoを指定しているので、真ん中に自然と揃っている
CONTAINER.style.width = CANVAS .width + 'px';
CONTAINER.style.backgroundColor = 'green';


//よくわからんのだが、多分onloadみたいな感じであえて指定しないと描画されないっぽい
const init = function (){

//For TEST
// empty2DArray[4][6]= 1;
// console.log(empty2DArray);

//生成のタイミングは初期処理時とブロックが動かなくなった時
createTetPosition();
//落下処理実行
//SetIntervalはアル一定時間毎に繰り返し処理をしてくれる関数
setInterval(dropTet, Drop_Speed);
drawPlayScreen();

}

