// ID:Canvasのドキュメント要素を取得するメソッド
const CANVAS = document.querySelector('#canvas');

// 2dグラフィックを描画するための、メソッドやプロパティを持つオブジェクトを返す
const CANVAS_2D = CANVAS.getContext('2d');

//画面全体を表示するための配列をつくる マス目分の２次元配列
// let SCREEN= []; ///これがどうしてもできない。なんでだろうか。。。
// let empty2DArray = [[]];