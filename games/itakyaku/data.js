export const weapons=[
['slap','ビンタ','往復無限ビンタ','cone',.8,18,65,'#f5b5a5','power',0],
['towel','バスタオル','無限タオル旋風','orbit',.45,12,58,'#e9e8dc','area',0],
['pillow','枕','枕投げ無双','shot',.95,22,250,'#f2c8db','shots',0],
['shower','シャワー','高圧洗浄機','cone',.8,20,115,'#80d6ee','cool',60],
['lotion','ローション','ローション沼','pool',2,13,48,'#9cc9ed','duration',90],
['oil','マッサージオイル','転倒地獄','pool',1.7,15,55,'#e6ce77','slow',120],
['spray','消臭スプレー','業務用空間浄化','cone',1.2,26,90,'#8cd4a4','duration',60],
['dryer','ドライヤー','灼熱熱風','cone',1.1,29,100,'#f0a06a','power',150],
['ng','NG登録','永久出禁','execute',4,80,300,'#df748c','boss',240],
['alarm','緊急ボタン','内勤総動員','summon',1.8,36,260,'#b6b8ed','shots',180],
['timer','タイマー','強制終了','pulse',2.1,30,115,'#eed38c','cool',120],
['review','口コミ返信','炎上拡散','chain',1.3,25,210,'#f28b65','boss',180],
['talk','オキニトーク','一斉営業通知','shot',.8,17,280,'#c3a7ef','shots',150],
['diary','写メ日記','集客爆発','blast',1.8,37,95,'#f1a7ca','xp',210],
['salt','塩対応','絶対拒絶領域','pulse',1.3,22,85,'#e4e5fa','armor',0]
].map(([id,name,evo,mode,cd,dmg,range,color,passive,unlock])=>({id,name,evo,mode,cd,dmg,range,color,passive,unlock}));
export const passives=[
['power','筋トレ','攻撃力 +10%'],['area','接客技術','攻撃範囲 +10%'],['shots','人脈','追加弾数 +1（2段階ごと）'],['cool','予約管理','攻撃間隔 -6%'],['duration','衛生管理','設置持続 +15%'],['slow','身バレ対策','敵速度 -4%'],['boss','ブラックリスト','ボスダメージ +12%'],['xp','鬼出勤','経験値 +10%'],['armor','メンタルケア','被ダメージ -6%'],['hp','高級店移籍','最大メンタル +12'],['speed','体力づくり','移動速度 +7%'],['magnet','オプション料金','回収範囲 +15'],['regen','休憩','毎秒回復 +0.3']
].map(([id,name,desc])=>({id,name,desc}));
export const fusions=[{a:'lotion',b:'oil',id:'slip',name:'完全滑走領域',mode:'pool',cd:.6,dmg:48,range:110,color:'#b4c8ff'},{a:'shower',b:'dryer',id:'storm',name:'浴室大暴走',mode:'pulse',cd:.7,dmg:55,range:145,color:'#b8e7ef'},{a:'ng',b:'alarm',id:'ban',name:'強制退店部隊',mode:'summon',cd:.5,dmg:90,range:340,color:'#efad93'},{a:'slap',b:'pillow',id:'reject',name:'本気の拒絶',mode:'shot',cd:.3,dmg:48,range:300,color:'#f6b9cc'}];
export const enemyTypes=[{id:'normal',name:'普通客',at:0,hp:22,speed:30,color:'#e1ad89'},{id:'liquid',name:'謎の液体おじさん',at:45,hp:35,speed:23,color:'#d3b99a'},{id:'sweat',name:'汗だくおじさん',at:65,hp:42,speed:33,color:'#cda280'},{id:'breath',name:'口臭おじさん',at:85,hp:48,speed:25,color:'#bda28b'},{id:'love',name:'ガチ恋おじさん',at:105,hp:48,speed:39,color:'#e1a18e'},{id:'lecture',name:'説教おじさん',at:125,hp:65,speed:22,color:'#c5a38d'},{id:'dash',name:'距離感バグおじさん',at:145,hp:55,speed:39,color:'#dba786'},{id:'smell',name:'風呂入らないおじさん',at:165,hp:78,speed:23,color:'#b99e77'}];
