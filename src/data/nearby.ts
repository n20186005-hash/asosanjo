interface NearbyPlace {
  slug: string;
  name: string;
  area: string;
  region: string;
  route: string;
  image: string;
  source: string;
  contact: string;
  intro: string;
  access: string;
  steps: string[];
  photo: string;
  question: string;
  answer: string;
  photoCredit?: string;
  photoSource?: string;
  hours?: string;
  fee?: string;
}

export const nearbyRoutes = ["阿蘇市の外輪山","宮地・波野","南阿蘇・高森"];

export const nearby: NearbyPlace[] = [
  {
    "slug": "daikanbo",
    "name": "大観峰",
    "area": "阿蘇市山田",
    "region": "北外輪山",
    "image": "https://www.env.go.jp/park/aso/data/mtasovc/img/sightseeing-information/daikanbou.png",
    "source": "https://www.asocity-kanko.jp/spot/daikanbou/",
    "contact": "阿蘇市観光協会",
    "intro": "北外輪山から田園の阿蘇谷と阿蘇五岳を一望する展望地。五岳の稜線が仏の寝姿に見えることから、涅槃像と呼ばれます。",
    "access": "車はミルクロード方面から。バスは「大観峰」と「大観峰入口」を区別し、入口停留所からは約2kmの徒歩を見込んでください。",
    "steps": [
      "駐車場側から展望路を進む。",
      "阿蘇谷を見下ろし、五岳の稜線を端からたどる。"
    ],
    "photo": "田園を画面の下に残すと、カルデラ壁と谷の高低差が伝わります。",
    "question": "雲海は見られますか？",
    "answer": "雲海は気象条件次第です。出発前に大観峰のライブカメラで視界を確認しましょう。",
    "route": "阿蘇市の外輪山"
  },
  {
    "slug": "sensuikyo",
    "name": "仙酔峡",
    "area": "阿蘇市一の宮町",
    "region": "阿蘇市",
    "image": "https://www.env.go.jp/park/aso/data/mtasovc/img/sightseeing-information/sensuikyou.png",
    "source": "https://www.city.aso.kumamoto.jp/tourism/spot/flower/",
    "contact": "阿蘇市観光課",
    "intro": "火山岩の谷にミヤマキリシマが点在する山麓の景勝地。花の時季は岩肌と花の色の対比が見どころです。",
    "access": "宮地側から「仙酔峡」を目的地に設定し、登山口や山上ターミナルとは分けて経路を確認します。",
    "steps": [
      "到着したら、現地の案内と通行できる範囲を確認する。",
      "谷を見渡せる場所から岩肌と花の分布を眺める。"
    ],
    "photo": "花を手前、谷の岩肌を奥に入れ、見学路上から撮ります。",
    "question": "花の見頃はどこで調べますか？",
    "answer": "阿蘇市の「阿蘇の花々開花状況」で、仙酔峡の欄を確認できます。",
    "route": "宮地・波野"
  },
  {
    "slug": "tawarayama-pass",
    "name": "俵山峠展望所",
    "area": "阿蘇郡南阿蘇村",
    "region": "南阿蘇",
    "image": "https://www.env.go.jp/park/aso/data/mtasovc/img/sightseeing-information/tawarayama.png",
    "source": "https://minamiaso.info/spot/tawarayamaviewpark/",
    "contact": "南阿蘇村の観光案内「みなみあそ info」",
    "intro": "南外輪山の西側から南郷谷を見渡せる展望所です。谷の田畑と、その奥に重なる阿蘇五岳をひと続きの景色として眺められます。",
    "access": "県道28号の俵山トンネルではなく、峠道側の展望所へ。分岐と当日の道路状況を確認してから向かいます。",
    "steps": [
      "峠道の展望所案内を目印に駐車場所へ入る。",
      "展望所で南郷谷の集落と山並みを見比べる。"
    ],
    "photo": "手前の草地を入れ、谷の広がりが出る横構図で撮ります。",
    "question": "トンネル経由で立ち寄れますか？",
    "answer": "展望所はトンネルの上を通る峠道沿いです。地図では「俵山峠展望所」を直接選びます。",
    "route": "南阿蘇・高森"
  },
  {
    "slug": "takamoridono-cedars",
    "name": "高森殿の杉",
    "area": "阿蘇郡高森町高森",
    "region": "高森",
    "image": "https://www.env.go.jp/park/aso/data/mtasovc/img/sightseeing-information/takamoridon.png",
    "source": "https://asotakamori-kanko.com/sightseeing/高森殿の杉/",
    "contact": "高森町役場 政策推進課 商工観光係",
    "intro": "太い幹から大きな枝が何本も伸びる杉の巨木が対で立ちます。少し距離を取ると、二本の枝の張り方の違いがよく分かります。",
    "access": "高森町内から車で入口ゲート付近の案内駐車場へ。高森観光推進機構の案内では第1〜第3駐車場があります。",
    "steps": [
      "駐車場から入口ゲートの掲示を読む。",
      "指定された見学経路から杉の幹と枝を見る。"
    ],
    "photo": "幹の根元と枝分かれを縦構図に入れると大きさが伝わります。",
    "question": "駐車場はありますか？",
    "answer": "入口ゲートの近くに案内駐車場があります。路肩を避け、現地表示に沿って停めます。",
    "route": "南阿蘇・高森"
  },
  {
    "slug": "isshingyo-cherry",
    "name": "一心行の大桜",
    "area": "阿蘇郡南阿蘇村中松",
    "region": "南阿蘇",
    "image": "https://www.env.go.jp/park/aso/data/mtasovc/img/sightseeing-information/isshingyou.png",
    "source": "https://www.vill.minamiaso.lg.jp/dynamic/info/pub/detail.aspx?c_id=29&id=4",
    "contact": "南阿蘇村の施設案内",
    "intro": "南阿蘇の田園に枝を広げる桜。村の案内では、矢崎城主と家臣を弔うために一心に行を修めたことが、名前の由来とされています。",
    "access": "車で中松の一心行公園方面へ。花見時期は村の案内で臨時駐車場や交通誘導を確認します。",
    "steps": [
      "公園の案内に沿って桜の見学場所へ進む。",
      "少し離れた位置から枝ぶりと田園の広がりを眺める。"
    ],
    "photo": "柵の外から、桜の全体と背後の空を収めます。",
    "question": "花を目当てに行く日はどう決めますか？",
    "answer": "桜は年によって咲き進み方が違います。村の開花案内を出発前に確認しましょう。",
    "route": "南阿蘇・高森"
  },
  {
    "slug": "kamishikimi-shrine",
    "name": "上色見熊野座神社",
    "area": "阿蘇郡高森町上色見2619",
    "region": "高森",
    "image": "https://www.env.go.jp/park/aso/data/mtasovc/img/sightseeing-information/kamishikimi.png",
    "source": "https://asotakamori-kanko.com/sightseeing/上色見熊野座神社/",
    "contact": "高森観光推進機構（案内・御朱印）",
    "intro": "林の中に石灯籠が続く神社です。石段を上った先に社殿があり、その背後には岩壁を貫く穿戸磐があります。",
    "access": "指定駐車場から鳥居へ向かいます。隣の郵便局の敷地を避け、神社の案内表示を目印にしてください。",
    "steps": [
      "鳥居から石灯籠の並ぶ参道を上る。",
      "社殿に参拝し、現地の案内と足元の状態を見て穿戸磐へ進む。"
    ],
    "photo": "石段の通行を妨げない位置で、灯籠と奥へ続く参道を撮ります。",
    "question": "御朱印はどこで受け取れますか？",
    "answer": "高森駅近くの高森観光推進機構の観光案内所で授与しています。受付日は同機構の案内を確認してください。",
    "route": "南阿蘇・高森"
  },
  {
    "slug": "kabutoiwa",
    "name": "かぶと岩展望所",
    "area": "阿蘇市西小園",
    "region": "阿蘇市の外輪山",
    "route": "阿蘇市の外輪山",
    "image": "https://www.city.aso.kumamoto.jp/files/uploads/2014/04/viewplace_kabutoiwa.jpg",
    "source": "https://www.asocity-kanko.jp/spot/kabutoiwa/",
    "contact": "阿蘇市観光課・阿蘇市観光協会の案内",
    "intro": "ミルクロードの北外輪山から、米塚と田園越しの阿蘇五岳を眺めます。",
    "access": "県道339号沿いの売店側駐車場を利用し、整備された歩道で展望所へ。",
    "steps": [
      "歩道を進み、谷の中から米塚の丸い輪郭を探す。"
    ],
    "photo": "草地を手前に、米塚と五岳を一枚に収める。",
    "question": "大観峰と景色はどう違いますか？",
    "answer": "ここでは米塚を目印に谷と山の位置関係を追えます。",
    "photoCredit": "阿蘇市",
    "photoSource": "https://www.city.aso.kumamoto.jp/tourism/spot/view_place/"
  },
  {
    "slug": "futae-pass",
    "name": "二重の峠",
    "area": "阿蘇市車帰",
    "region": "阿蘇市の外輪山",
    "route": "阿蘇市の外輪山",
    "image": "https://www.city.aso.kumamoto.jp/files/uploads/2014/04/viewplace_hutae.jpg",
    "source": "https://www.asocity-kanko.jp/spot/hutaenotouge/",
    "contact": "阿蘇市観光課・阿蘇市観光協会の案内",
    "intro": "参勤交代の一行が通った豊後街道の石畳が残る峠です。",
    "access": "車帰地区の二重の峠を地図で指定し、石畳の見学区間は徒歩で進みます。",
    "steps": [
      "峠から石畳をたどり、下り始める前に戻る地点を決める。"
    ],
    "photo": "石畳の曲線が田園に向かうように構図を取る。",
    "question": "峠下まで往復するとどれくらいですか？",
    "answer": "観光協会の目安は往復約2時間です。短い見学なら途中で折り返せます。",
    "photoCredit": "阿蘇市",
    "photoSource": "https://www.city.aso.kumamoto.jp/tourism/spot/view_place/"
  },
  {
    "slug": "matoishi-ochaya-spring",
    "name": "御茶屋泉水",
    "area": "阿蘇市的石",
    "region": "阿蘇市の外輪山",
    "route": "阿蘇市の外輪山",
    "image": "https://www.city.aso.kumamoto.jp/files/uploads/2014/04/ws_otyaya.jpg",
    "source": "https://www.city.aso.kumamoto.jp/tourism/spot/water_source/",
    "contact": "阿蘇市観光課・阿蘇市観光協会の案内",
    "intro": "的石の御茶屋跡にある水辺。阿蘇市の案内では、参勤交代の一行がここで昼食を取ったとされています。",
    "access": "ナビは「的石御茶屋跡」を目印にし、的石地区で現地の見学案内に従います。",
    "steps": [
      "御茶屋跡で、街道の休憩地と湧水が同じ場所にあったことに注目する。"
    ],
    "photo": "水面と石組みを来訪者用の通路から写す。",
    "question": "地図に御茶屋泉水が出ない場合は？",
    "answer": "的石御茶屋跡を指定すると、水源のある史跡へ向かえます。",
    "photoCredit": "阿蘇市",
    "photoSource": "https://www.city.aso.kumamoto.jp/tourism/spot/water_source/"
  },
  {
    "slug": "shiroyama-viewpoint",
    "name": "城山展望所",
    "area": "阿蘇市一の宮町",
    "region": "宮地・波野",
    "route": "宮地・波野",
    "image": "https://www.city.aso.kumamoto.jp/files/uploads/2014/04/viewplace_shiroyama.jpg",
    "source": "https://www.asocity-kanko.jp/spot/shiroyama/",
    "contact": "阿蘇市観光課・阿蘇市観光協会の案内",
    "intro": "やまなみハイウェイの阿蘇側入口にあり、阿蘇谷と外輪山の一端を眺められます。",
    "access": "一の宮から県道11号へ。車は展望所の案内に従って停めてから見学します。",
    "steps": [
      "谷を見渡し、田園と外輪山の斜面の境目を探す。"
    ],
    "photo": "谷の曲線が分かるよう、田園から稜線まで画角に入れる。",
    "question": "雲海は必ず見られますか？",
    "answer": "天候次第です。朝の雲海が見られなくても、谷と外輪山を一望できます。",
    "photoCredit": "阿蘇市",
    "photoSource": "https://www.city.aso.kumamoto.jp/tourism/spot/view_place/"
  },
  {
    "slug": "ogidake",
    "name": "荻岳展望所",
    "area": "阿蘇市波野大字中江2699",
    "region": "宮地・波野",
    "route": "宮地・波野",
    "image": "https://www.city.aso.kumamoto.jp/files/uploads/2014/04/viewplace_ogidake.jpg",
    "source": "https://www.asocity-kanko.jp/spot/ogidake/",
    "contact": "阿蘇市観光課・阿蘇市観光協会の案内",
    "intro": "波野・中江の高台から、西の阿蘇五岳、北の九重連山、南の祖母山方面へ視界が開けます。",
    "access": "波野では「荻岳展望所」を目的地にし、最後の区間は現地の進入案内を確認します。",
    "steps": [
      "山頂の展望所で西・北・南の稜線を順に見比べる。"
    ],
    "photo": "同じ立ち位置で方角を変えて撮ると、山並みの違いを残せます。",
    "question": "見晴らしのよい方角は？",
    "answer": "西は阿蘇五岳、北は九重、南は祖母山方面です。",
    "photoCredit": "阿蘇市",
    "photoSource": "https://www.city.aso.kumamoto.jp/tourism/spot/view_place/"
  },
  {
    "slug": "koga-falls",
    "name": "古閑の滝",
    "area": "阿蘇市一の宮町坂梨字古閑",
    "region": "宮地・波野",
    "route": "宮地・波野",
    "image": "https://www.city.aso.kumamoto.jp/files/uploads/2019/01/koga_waterfall.jpg",
    "source": "https://www.city.aso.kumamoto.jp/tourism/spot/water_source/",
    "contact": "阿蘇市観光課・阿蘇市観光協会の案内",
    "intro": "坂梨の山際に落ちる男滝と女滝。寒さが続くと、水が凍って滝の形を縁取ります。",
    "access": "坂梨の古閑の滝を目的地にし、冬季は現地の歩道状況を市の案内で確認します。",
    "steps": [
      "案内された見学路から、二本の滝の幅と落ち方を見比べる。"
    ],
    "photo": "凍結時は氷の全体が写る縦構図を見学路上から狙う。",
    "question": "冬なら氷瀑は見られますか？",
    "answer": "凍り方は気温次第です。積雪や凍結も含め、訪問直前の状況を確認します。",
    "photoCredit": "阿蘇市",
    "photoSource": "https://www.city.aso.kumamoto.jp/tourism/spot/water_source/"
  },
  {
    "slug": "sugaru-collapse-memorial",
    "name": "数鹿流崩之碑展望所",
    "area": "阿蘇郡南阿蘇村立野",
    "region": "南阿蘇・高森",
    "route": "南阿蘇・高森",
    "image": "https://www.vill.minamiaso.lg.jp/kiji0032929/3_2929_6966_up_gehsaiks.jpg",
    "source": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html",
    "contact": "南阿蘇村の施設案内",
    "intro": "熊本地震で崩れた斜面と、旧阿蘇大橋の橋げたの一部を見学できる国道57号沿いの展望所です。",
    "access": "国道57号側の「数鹿流崩之碑展望所」を地図で指定します。",
    "steps": [
      "碑を読んでから、斜面・旧橋の痕跡・新橋の位置関係を見る。"
    ],
    "photo": "地形の変化が分かるよう、斜面と橋の位置を広めに写す。",
    "question": "ヨ・ミュールとは同じ場所ですか？",
    "answer": "国道57号沿いの震災記録を見学する地点です。新橋のたもとのヨ・ミュールとは地図で別々に指定します。",
    "photoCredit": "南阿蘇村",
    "photoSource": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html"
  },
  {
    "slug": "yo-mule",
    "name": "新阿蘇大橋展望所（ヨ・ミュール）",
    "area": "阿蘇郡南阿蘇村",
    "region": "南阿蘇・高森",
    "route": "南阿蘇・高森",
    "image": "https://www.vill.minamiaso.lg.jp/kiji0032929/3_2929_8600_up_8guwl0r0.png",
    "source": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html",
    "contact": "南阿蘇村の施設案内",
    "intro": "新阿蘇大橋のたもとから、長陽大橋と南阿蘇鉄道の白川第一橋梁を見渡せます。",
    "access": "新阿蘇大橋のたもとの展望所へ。村の案内では駐車場は夜間閉鎖されます。",
    "steps": [
      "新橋のスケールを見てから、谷の先の道路橋と鉄道橋を探す。"
    ],
    "photo": "橋が重なりすぎない角度から、谷を含めて撮る。",
    "question": "駐車場は夜も使えますか？",
    "answer": "南阿蘇村は夜間閉鎖と案内しています。日中に立ち寄る行程にします。",
    "photoCredit": "南阿蘇村",
    "photoSource": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html"
  },
  {
    "slug": "green-road-viewpoint",
    "name": "グリーンロード南阿蘇展望所",
    "area": "阿蘇郡南阿蘇村",
    "region": "南阿蘇・高森",
    "route": "南阿蘇・高森",
    "image": "https://www.vill.minamiaso.lg.jp/kiji0032929/3_2929_6911_up_6xi10ngb.jpg",
    "source": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html",
    "contact": "南阿蘇村の施設案内",
    "intro": "南外輪山を通るグリーンロード上の見晴らし地点です。車窓から見える山並みを停車して眺められます。",
    "access": "グリーンロード南阿蘇を経由します。冬季は通行止めがあるため、出発前に道路情報を確認します。",
    "steps": [
      "所定の停車場所から視界の開ける方向へ移動する。"
    ],
    "photo": "遠景と手前の斜面を一緒に写して高低差を出す。",
    "question": "冬のドライブで寄れますか？",
    "answer": "冬季通行止めの可能性があります。閉鎖時は谷側の行程に切り替えます。",
    "photoCredit": "南阿蘇村",
    "photoSource": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html"
  },
  {
    "slug": "shirakawa-spring",
    "name": "白川水源",
    "area": "阿蘇郡南阿蘇村大字白川",
    "region": "南阿蘇・高森",
    "route": "南阿蘇・高森",
    "image": "https://www.vill.minamiaso.lg.jp/dynamic/common/UploadFileOutput.ashx?c_id=29&ext=jpg&file=29_23_pic1_DS18D1PK&folder=info&gzkbn=0&id=23&set_pic=1",
    "source": "https://www.vill.minamiaso.lg.jp/dynamic/info/pub/detail.aspx?c_id=29&id=23",
    "contact": "南阿蘇村の施設案内",
    "intro": "白川吉見神社の境内で、水底から湧き上がる水がその場で流れをつくります。",
    "access": "白川地区の水源駐車場から、境内の見学案内に従って水辺へ。",
    "steps": [
      "水源で水底を観察し、流れが境内から下流へ続く様子を見る。"
    ],
    "photo": "反射が少ない角度で、水底と流れの境目を写す。",
    "question": "環境保全協力金はいくらですか？",
    "answer": "村の案内では高校生以上100円、中学生以下は無料です。",
    "photoCredit": "南阿蘇村",
    "photoSource": "https://www.vill.minamiaso.lg.jp/dynamic/info/pub/detail.aspx?c_id=29&id=23",
    "fee": "環境保全協力金は高校生以上100円、中学生以下無料"
  },
  {
    "slug": "takamori-spring-tunnel",
    "name": "高森湧水トンネル公園",
    "area": "阿蘇郡高森町高森1034-2",
    "region": "南阿蘇・高森",
    "route": "南阿蘇・高森",
    "image": "https://asotakamori-kanko.com/wp-content/uploads/2022/04/1005_1-300x200.jpeg",
    "source": "https://asotakamori-kanko.com/sightseeing/高森湧水トンネル公園/",
    "contact": "高森町役場 政策推進課 商工観光係",
    "intro": "鉄道用に掘られたものの、大量出水で工事が中断されたトンネルを活用した公園。一般公開区間では水路に沿って進みます。",
    "access": "高森駅から車で約3分。案内されている第1〜第3駐車場を利用できます。",
    "steps": [
      "入口で最終入園時刻を確認し、水路沿いに公開区間の奥へ進む。"
    ],
    "photo": "通路をふさがずに、水路の奥行きと照明が入る位置から撮る。",
    "question": "夏でも上着は必要ですか？",
    "answer": "坑内は年間を通じて約17℃と案内されています。屋外との気温差に備え、薄手の上着があると便利です。",
    "photoCredit": "高森観光推進機構",
    "photoSource": "https://asotakamori-kanko.com/sightseeing/高森湧水トンネル公園/",
    "hours": "4〜10月 9:00〜18:00、11〜3月 9:00〜17:00（最終入園は閉園30分前。イベント時は公式案内を確認）",
    "fee": "中学生以上300円、小学生100円、未就園児無料"
  }
];

export function placeMap(name: string, area: string) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(name + ' ' + area + ' 熊本県');
}
