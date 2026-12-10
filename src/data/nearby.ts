interface NearbyPlace {
  slug: string;
  tagline: string;
  kind: string;
  notice: string;
  stay: string;
  visitSource?: string;
  name: string;
  area: string;
  region: string;
  route: string;
  image: string;
  imageOriginal: string;
  imageWidth: number;
  imageHeight: number;
  history: string;
  features: string;
  tip: string;
  extraFaqs: { question: string; answer: string }[];
  responsibility: string;
  responsibilitySource: string;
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
    "image": "/images/nearby/daikanbo.webp",
    "source": "https://www.asocity-kanko.jp/spot/daikanbou/",
    "contact": "阿蘇市観光協会",
    "intro": "北外輪山から田園の阿蘇谷と阿蘇五岳を一望する展望地。五岳の稜線が仏の寝姿に見えることから、涅槃像と呼ばれます。",
    "access": "車はミルクロード方面から。バスは「大観峰」と「大観峰入口」を区別し、入口停留所からは約2kmの徒歩を見込んでください。",
    "steps": [
      "駐車場側から展望路を進む。",
      "阿蘇谷を見下ろし、五岳の稜線を端からたどる。",
      "展望路の分岐では先端を目指し、復路で歌碑にも立ち寄る。"
    ],
    "photo": "田園を画面の下に残すと、カルデラ壁と谷の高低差が伝わります。",
    "question": "雲海は見られますか？",
    "answer": "雲海は気象条件次第です。出発前に大観峰のライブカメラで視界を確認しましょう。",
    "route": "阿蘇市の外輪山",
    "history": "文豪・徳富蘇峰が名付けた展望地で、遊歩道沿いには歌碑も立ちます。",
    "features": "足元の阿蘇谷、その奥の五岳、両側の外輪山を順に見ると、カルデラの形をつかめます。",
    "tip": "雲が谷を覆うときは、稜線の見える方向を先に探しましょう。",
    "extraFaqs": [
      {
        "question": "バスで帰るときは？",
        "answer": "行きと帰りで停留所が同じか確認し、展望所から停留所への歩き時間を確保します。"
      },
      {
        "question": "五岳はどちら側に見えますか？",
        "answer": "展望地から阿蘇谷を挟んだ南側に並びます。"
      },
      {
        "question": "朝に行くなら何を準備しますか？",
        "answer": "風を通しにくい上着を用意し、バスの場合は展望所までの歩き時間も見込みます。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：阿蘇市観光協会",
    "responsibilitySource": "https://www.asocity-kanko.jp/spot/daikanbou/",
    "imageOriginal": "https://www.env.go.jp/park/aso/data/mtasovc/img/sightseeing-information/daikanbou.png",
    "imageWidth": 1200,
    "imageHeight": 746,
    "tagline": "阿蘇谷と五岳を見渡す北外輪山の展望地",
    "kind": "展望地",
    "notice": "柵の内側から眺め、風の強い日は帽子や三脚を固定しましょう。",
    "stay": "内牧温泉に泊まると、北外輪山と谷の温泉街を別々の時間帯に楽しめます。",
    "fee": "入場無料",
    "visitSource": "https://www.jrkyushu.co.jp/trains/asoboy/pdf/asoboy_map.pdf#page=2"
  },
  {
    "slug": "sensuikyo",
    "name": "仙酔峡",
    "area": "阿蘇市一の宮町",
    "region": "阿蘇市",
    "image": "/images/nearby/sensuikyo.webp",
    "source": "https://www.city.aso.kumamoto.jp/tourism/spot/flower/",
    "contact": "阿蘇市観光課",
    "intro": "火山岩の谷にミヤマキリシマが点在する山麓の景勝地。花の時季は岩肌と花の色の対比が見どころです。",
    "access": "宮地側から「仙酔峡」を目的地に設定し、登山口や山上ターミナルとは分けて経路を確認します。",
    "steps": [
      "到着したら、現地の案内と通行できる範囲を確認する。",
      "谷を見渡せる場所から岩肌と花の分布を眺める。",
      "花を探して斜面へ入らず、見学路から見える範囲を往復する。"
    ],
    "photo": "花を手前、谷の岩肌を奥に入れ、見学路上から撮ります。",
    "question": "花の見頃はどこで調べますか？",
    "answer": "阿蘇市の「阿蘇の花々開花状況」で、仙酔峡の欄を確認できます。",
    "route": "宮地・波野",
    "history": "阿蘇の火山地形と、火山岩の間に根付くミヤマキリシマを一緒に見られる場所です。",
    "features": "谷全体に目を向けたあと、足元に近い岩の色と花の付き方を見比べます。",
    "tip": "花が少ない時季は谷筋と岩の重なりに注目すると、花期とは違う写真になります。",
    "extraFaqs": [
      {
        "question": "花が終わっても立ち寄れますか？",
        "answer": "岩の谷と斜面の地形を観察できます。"
      },
      {
        "question": "山上広場から歩くコースですか？",
        "answer": "この案内では宮地側から仙酔峡に入り、現地の見学路を往復します。"
      },
      {
        "question": "花期にどんな靴が向きますか？",
        "answer": "駐車場所から岩の谷を見に出るので、底が滑りにくい歩き慣れた靴が向きます。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：阿蘇市観光課",
    "responsibilitySource": "https://www.city.aso.kumamoto.jp/tourism/spot/flower/",
    "imageOriginal": "https://www.env.go.jp/park/aso/data/mtasovc/img/sightseeing-information/sensuikyou.png",
    "imageWidth": 1200,
    "imageHeight": 746,
    "tagline": "ミヤマキリシマと火山岩の谷を歩く",
    "kind": "渓谷・花の名所",
    "notice": "斜面に踏み込まず、岩が濡れている日は足場の安定した見学地点で折り返しましょう。",
    "stay": "宮地周辺を起点にすると、仙酔峡と阿蘇神社を同じ日に組みやすくなります。"
  },
  {
    "slug": "tawarayama-pass",
    "name": "俵山峠展望所",
    "area": "阿蘇郡南阿蘇村",
    "region": "南阿蘇",
    "image": "/images/nearby/tawarayama-pass.webp",
    "source": "https://minamiaso.info/spot/tawarayamaviewpark/",
    "contact": "南阿蘇村の観光案内「みなみあそ info」",
    "intro": "南外輪山の西側から南郷谷を見渡せる展望所です。谷の田畑と、その奥に重なる阿蘇五岳をひと続きの景色として眺められます。",
    "access": "県道28号の俵山トンネルではなく、峠道側の展望所へ。分岐と当日の道路状況を確認してから向かいます。",
    "steps": [
      "峠道の展望所案内を目印に駐車場所へ入る。",
      "展望所で南郷谷の集落と山並みを見比べる。",
      "展望所から谷側を向き、田畑から山並みまで順に目でたどる。"
    ],
    "photo": "手前の草地を入れ、谷の広がりが出る横構図で撮ります。",
    "question": "トンネル経由で立ち寄れますか？",
    "answer": "展望所はトンネルの上を通る峠道沿いです。地図では「俵山峠展望所」を直接選びます。",
    "route": "南阿蘇・高森",
    "history": "俵山トンネルの上を通る峠道にある展望所で、南郷谷を西側から見渡せます。",
    "features": "谷底の田畑と集落を目印にすると、背後の山並みとの距離を感じられます。",
    "tip": "トンネルと峠道の分岐は出発前に地図で確認しましょう。",
    "extraFaqs": [
      {
        "question": "南阿蘇のどちら側を見ますか？",
        "answer": "西端の峠から、南郷谷の奥へ視線を向けます。"
      },
      {
        "question": "車で通過するだけでも見られますか？",
        "answer": "車を所定の場所に停めてから展望所を利用すると、谷全体をゆっくり観察できます。"
      },
      {
        "question": "谷の景色を広く撮るには？",
        "answer": "田畑と集落を手前に入れ、奥の山並みまで横位置でつなぎます。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：南阿蘇村の観光案内「みなみあそ info」",
    "responsibilitySource": "https://minamiaso.info/spot/tawarayamaviewpark/",
    "imageOriginal": "https://www.env.go.jp/park/aso/data/mtasovc/img/sightseeing-information/tawarayama.png",
    "imageWidth": 1200,
    "imageHeight": 746,
    "tagline": "南郷谷の田園を西から見渡す峠",
    "kind": "峠・展望所",
    "notice": "峠道のカーブでは路上撮影を避け、展望所の停車場所から歩きます。",
    "stay": "南阿蘇村内に泊まれば、翌日に白川水源など谷側の見学へ移れます。"
  },
  {
    "slug": "takamoridono-cedars",
    "name": "高森殿の杉",
    "area": "阿蘇郡高森町高森",
    "region": "高森",
    "image": "/images/nearby/takamoridono-cedars.webp",
    "source": "https://asotakamori-kanko.com/sightseeing/高森殿の杉/",
    "contact": "高森町役場 政策推進課 商工観光係",
    "intro": "太い幹から大きな枝が何本も伸びる杉の巨木が対で立ちます。少し距離を取ると、二本の枝の張り方の違いがよく分かります。",
    "access": "高森町内から車で入口ゲート付近の案内駐車場へ。高森観光推進機構の案内では第1〜第3駐車場があります。",
    "steps": [
      "駐車場から入口ゲートの掲示を読む。",
      "指定された見学経路から杉の幹と枝を見る。",
      "見学経路を戻る前に、一歩引いて二本の樹冠を見比べる。"
    ],
    "photo": "幹の根元と枝分かれを縦構図に入れると大きさが伝わります。",
    "question": "駐車場はありますか？",
    "answer": "入口ゲートの近くに案内駐車場があります。路肩を避け、現地表示に沿って停めます。",
    "route": "南阿蘇・高森",
    "history": "高森の景観を代表する二本の杉で、幹から大枝が何本も張り出しています。",
    "features": "根元から見上げる姿と、離れて二本を同時に見る姿で、枝ぶりの違いを比べます。",
    "tip": "ゲート周辺は現地の指示に従い、足元がぬかるむ日は滑りにくい靴で歩きます。",
    "extraFaqs": [
      {
        "question": "杉の近くで何を見るとよいですか？",
        "answer": "幹の太さに加え、主枝がいくつに分かれるかを見上げてみましょう。"
      },
      {
        "question": "足元が濡れている日は？",
        "answer": "急がず、指定された経路の状態を見て折り返す場所を決めます。"
      },
      {
        "question": "杉を一枚に収めるには？",
        "answer": "幹の近くで見上げたあと、通路上で少し引いて二本の枝を画面に入れます。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：高森町役場 政策推進課 商工観光係",
    "responsibilitySource": "https://asotakamori-kanko.com/sightseeing/高森殿の杉/",
    "imageOriginal": "https://www.env.go.jp/park/aso/data/mtasovc/img/sightseeing-information/takamoridon.png",
    "imageWidth": 1200,
    "imageHeight": 746,
    "tagline": "二本の大杉の枝ぶりを見比べる",
    "kind": "巨木・自然景観",
    "notice": "幹や根元に登らず、ゲートの案内に従って通行してください。",
    "stay": "高森駅周辺を拠点にすれば、杉を訪ねた後に町内で食事や休憩を取りやすくなります。"
  },
  {
    "slug": "isshingyo-cherry",
    "name": "一心行の大桜",
    "area": "阿蘇郡南阿蘇村大字中松3226",
    "region": "南阿蘇",
    "image": "/images/nearby/isshingyo-cherry.webp",
    "source": "https://www.vill.minamiaso.lg.jp/dynamic/info/pub/detail.aspx?c_id=29&id=4",
    "contact": "南阿蘇村の施設案内",
    "intro": "南阿蘇の田園に枝を広げる桜。村の案内では、矢崎城主と家臣を弔うために一心に行を修めたことが、名前の由来とされています。",
    "access": "車で中松の一心行公園方面へ。花見時期は村の案内で臨時駐車場や交通誘導を確認します。",
    "steps": [
      "公園の案内に沿って桜の見学場所へ進む。",
      "少し離れた位置から枝ぶりと田園の広がりを眺める。",
      "見学通路を移動して、枝の張り方が分かる方向を探す。"
    ],
    "photo": "柵の外から、桜の全体と背後の空を収めます。",
    "question": "花を目当てに行く日はどう決めますか？",
    "answer": "桜は年によって咲き進み方が違います。村の開花案内を出発前に確認しましょう。",
    "route": "南阿蘇・高森",
    "history": "矢崎城主と家臣を弔ったという伝承が名に残り、村は大桜を保存するため公園を設置しました。",
    "features": "花だけを見るなら枝先、一本桜の姿を見るなら田園と一緒に入る位置を選びます。",
    "tip": "花見シーズンは開花の進み方だけでなく、駐車場の案内も先に確認します。",
    "extraFaqs": [
      {
        "question": "木の下に入って撮影できますか？",
        "answer": "根元を守る柵や立入表示に従い、外側から撮影します。"
      },
      {
        "question": "公園は何のために設置されましたか？",
        "answer": "村条例は大桜の保存と地域の交流などを目的に掲げています。"
      },
      {
        "question": "混み合う日はどう回りますか？",
        "answer": "花見用の駐車案内に従い、木の全体を見てから空いた通路側へ進みます。"
      }
    ],
    "responsibility": "設置・保存事業：南阿蘇村",
    "responsibilitySource": "https://www.vill.minamiaso.lg.jp/reiki_int/reiki_honbun/r091RG00000510.html",
    "imageOriginal": "https://www.env.go.jp/park/aso/data/mtasovc/img/sightseeing-information/isshingyou.png",
    "imageWidth": 1200,
    "imageHeight": 746,
    "tagline": "田園に枝を広げる中松の一本桜",
    "kind": "公園・一本桜",
    "notice": "花見の誘導表示に従い、木を守る柵の外から観察しましょう。",
    "stay": "中松や白水周辺を拠点にすると、桜と水源を別の日程にできます。",
    "hours": "条例上の休園日は原則毎月第2木曜日。桜の時季は公園の案内を確認。",
    "visitSource": "https://www.vill.minamiaso.lg.jp/reiki_int/reiki_honbun/r091RG00000510.html"
  },
  {
    "slug": "kamishikimi-shrine",
    "name": "上色見熊野座神社",
    "area": "阿蘇郡高森町上色見2619",
    "region": "高森",
    "image": "/images/nearby/kamishikimi-shrine.webp",
    "source": "https://asotakamori-kanko.com/sightseeing/上色見熊野座神社/",
    "contact": "高森観光推進機構（案内・御朱印）",
    "intro": "林の中に石灯籠が続く神社です。石段を上った先に社殿があり、その背後には岩壁を貫く穿戸磐があります。",
    "access": "指定駐車場から鳥居へ向かいます。隣の郵便局の敷地を避け、神社の案内表示を目印にしてください。",
    "steps": [
      "鳥居から石灯籠の並ぶ参道を上る。",
      "社殿に参拝し、現地の案内と足元の状態を見て穿戸磐へ進む。",
      "帰りは石段を下り、鳥居の外で一度振り返って参道全体を見る。"
    ],
    "photo": "石段の通行を妨げない位置で、灯籠と奥へ続く参道を撮ります。",
    "question": "御朱印はどこで受け取れますか？",
    "answer": "高森駅近くの高森観光推進機構の観光案内所で授与しています。受付日は同機構の案内を確認してください。",
    "route": "南阿蘇・高森",
    "history": "石灯籠の参道と社殿、その背後の穿戸磐へと景観が変わる高森の神社です。",
    "features": "参道では灯籠の並び、社殿前では石段から境内への空間の切り替わりを見ます。",
    "tip": "雨のあとは石段が滑りやすいため、撮影より足元と参拝者の通行を優先します。",
    "extraFaqs": [
      {
        "question": "石段が苦手ならどこまで見られますか？",
        "answer": "鳥居側から参道の雰囲気を見て、足元と体力に合わせて折り返せます。"
      },
      {
        "question": "穿戸磐への入口は？",
        "answer": "社殿の背後へ進む前に境内の案内を確認します。"
      },
      {
        "question": "撮影の前にどこへ寄りますか？",
        "answer": "まず社殿で参拝し、その後で参道や穿戸磐を撮ると動線がまとまります。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：高森観光推進機構（案内・御朱印）",
    "responsibilitySource": "https://asotakamori-kanko.com/sightseeing/上色見熊野座神社/",
    "imageOriginal": "https://www.env.go.jp/park/aso/data/mtasovc/img/sightseeing-information/kamishikimi.png",
    "imageWidth": 1200,
    "imageHeight": 746,
    "tagline": "石灯籠の参道から穿戸磐へ",
    "kind": "神社・石段",
    "notice": "石段では手を空け、参拝者を通してから撮影位置を取りましょう。",
    "stay": "高森町内に泊まる場合、参拝と駅近くの御朱印受付を別の時間に組めます。"
  },
  {
    "slug": "kabutoiwa",
    "name": "かぶと岩展望所",
    "area": "阿蘇市西小園",
    "region": "阿蘇市の外輪山",
    "route": "阿蘇市の外輪山",
    "image": "/images/nearby/kabutoiwa.webp",
    "source": "https://www.asocity-kanko.jp/spot/kabutoiwa/",
    "contact": "阿蘇市観光課・阿蘇市観光協会の案内",
    "intro": "ミルクロードの北外輪山から、米塚と田園越しの阿蘇五岳を眺めます。",
    "access": "県道339号沿いの売店側駐車場を利用し、整備された歩道で展望所へ。",
    "steps": [
      "歩道を進み、谷の中から米塚の丸い輪郭を探す。",
      "来た歩道を戻り、売店側の駐車場へ戻る。"
    ],
    "photo": "草地を手前に、米塚と五岳を一枚に収める。",
    "question": "大観峰と景色はどう違いますか？",
    "answer": "ここでは米塚を目印に谷と山の位置関係を追えます。",
    "photoCredit": "阿蘇市",
    "photoSource": "https://www.city.aso.kumamoto.jp/tourism/spot/view_place/",
    "history": "ミルクロード沿いの展望地で、外輪山を走る道から阿蘇谷へ視界が開けます。",
    "features": "丸い米塚を見つけてから阿蘇五岳まで目を移すと、谷の広がりが分かります。",
    "tip": "停車位置と展望位置を分け、歩道を使って景色を見に行きます。",
    "extraFaqs": [
      {
        "question": "売店側からどこへ歩きますか？",
        "answer": "駐車場から整備された歩道を展望所まで進みます。"
      },
      {
        "question": "霧が濃い日は何を見ますか？",
        "answer": "遠景が隠れる日は、無理に見晴らしを待たず別の立ち寄り先に切り替えます。"
      },
      {
        "question": "最初に探す目印は？",
        "answer": "谷の向こうの稜線を見る前に、丸い米塚を探すと目の前の景色を整理できます。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：阿蘇市観光課・阿蘇市観光協会の案内",
    "responsibilitySource": "https://www.asocity-kanko.jp/spot/kabutoiwa/",
    "imageOriginal": "https://www.city.aso.kumamoto.jp/files/uploads/2014/04/viewplace_kabutoiwa.jpg",
    "imageWidth": 180,
    "imageHeight": 144,
    "tagline": "ミルクロードから米塚と五岳を望む",
    "kind": "展望所",
    "notice": "駐車場と展望所の移動は歩道を使い、草地や車道に出て撮影しないでください。",
    "stay": "内牧温泉を拠点にすると、ここから大観峰まで北外輪山を巡りやすくなります。"
  },
  {
    "slug": "futae-pass",
    "name": "二重の峠",
    "area": "阿蘇市車帰",
    "region": "阿蘇市の外輪山",
    "route": "阿蘇市の外輪山",
    "image": "/images/nearby/futae-pass.webp",
    "source": "https://www.asocity-kanko.jp/spot/hutaenotouge/",
    "contact": "阿蘇市観光課・阿蘇市観光協会の案内",
    "intro": "参勤交代の一行が通った豊後街道の石畳が残る峠です。",
    "access": "車帰地区の二重の峠を地図で指定し、石畳の見学区間は徒歩で進みます。",
    "steps": [
      "峠から石畳をたどり、下り始める前に戻る地点を決める。",
      "復路は上りになるため、余裕を残して同じ道で峠側へ戻る。"
    ],
    "photo": "石畳の曲線が田園に向かうように構図を取る。",
    "question": "峠下まで往復するとどれくらいですか？",
    "answer": "観光協会の目安は往復約2時間です。短い見学なら途中で折り返せます。",
    "photoCredit": "阿蘇市",
    "photoSource": "https://www.city.aso.kumamoto.jp/tourism/spot/view_place/",
    "history": "肥後と豊後を結ぶ街道の一部で、江戸時代には参勤交代に使われました。",
    "features": "傾斜地に並ぶ石と、坂から田園へ続く道筋を見れば、峠越えの地形が伝わります。",
    "tip": "雨のあとは石が滑りやすく、展望だけなら峠側で短く折り返せます。",
    "extraFaqs": [
      {
        "question": "石畳はどのくらい残っていますか？",
        "answer": "阿蘇市観光協会は約1.6kmと案内しています。"
      },
      {
        "question": "ベビーカーで石畳を歩けますか？",
        "answer": "坂と石の凹凸があるため、短い範囲で路面を見て判断してください。"
      },
      {
        "question": "短い散策はどこで折り返しますか？",
        "answer": "峠側から見通しのよい石畳を少し下り、道が急になる手前で戻る方法があります。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：阿蘇市観光課・阿蘇市観光協会の案内",
    "responsibilitySource": "https://www.asocity-kanko.jp/spot/hutaenotouge/",
    "imageOriginal": "https://www.city.aso.kumamoto.jp/files/uploads/2014/04/viewplace_hutae.jpg",
    "imageWidth": 180,
    "imageHeight": 144,
    "tagline": "豊後街道の石畳をたどる峠",
    "kind": "旧街道・石畳",
    "notice": "帰りの上りに備えて余力を残し、濡れた石や段差では歩幅を小さくしましょう。",
    "stay": "阿蘇市街や内牧に泊まり、石畳歩きは足元が見やすい時間帯に組むと回りやすくなります。"
  },
  {
    "slug": "matoishi-ochaya-spring",
    "name": "御茶屋泉水",
    "area": "阿蘇市的石",
    "region": "阿蘇市の外輪山",
    "route": "阿蘇市の外輪山",
    "image": "/images/nearby/matoishi-ochaya-spring.webp",
    "source": "https://www.city.aso.kumamoto.jp/tourism/spot/water_source/",
    "contact": "阿蘇市観光課・阿蘇市観光協会の案内",
    "intro": "的石の御茶屋跡にある水辺。阿蘇市の案内では、参勤交代の一行がここで昼食を取ったとされています。",
    "access": "ナビは「的石御茶屋跡」を目印にし、的石地区で現地の見学案内に従います。",
    "steps": [
      "御茶屋跡で、街道の休憩地と湧水が同じ場所にあったことに注目する。",
      "入口へ戻りながら、水場と街道の方向を見比べる。"
    ],
    "photo": "水面と石組みを来訪者用の通路から写す。",
    "question": "地図に御茶屋泉水が出ない場合は？",
    "answer": "的石御茶屋跡を指定すると、水源のある史跡へ向かえます。",
    "photoCredit": "阿蘇市",
    "photoSource": "https://www.city.aso.kumamoto.jp/tourism/spot/water_source/",
    "history": "参勤交代の休憩に使われた的石の御茶屋跡に残る水辺です。",
    "features": "石組みと水面を近くから見たあと、御茶屋跡全体の中での位置を確かめます。",
    "tip": "周辺の生活道路では車を停めたまま撮影せず、現地の見学案内を優先します。",
    "extraFaqs": [
      {
        "question": "何を目印に写真を撮りますか？",
        "answer": "水面だけでなく石組みも入れると、御茶屋跡の水辺だと分かります。"
      },
      {
        "question": "水をくめますか？",
        "answer": "採水や飲用は現地表示を確認し、このページでは史跡としての見学を案内しています。"
      },
      {
        "question": "見学を短時間にまとめるには？",
        "answer": "御茶屋跡への入口を確かめ、泉水の石組みを見てから同じ経路を戻ります。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：阿蘇市観光課・阿蘇市観光協会の案内",
    "responsibilitySource": "https://www.city.aso.kumamoto.jp/tourism/spot/water_source/",
    "imageOriginal": "https://www.city.aso.kumamoto.jp/files/uploads/2014/04/ws_otyaya.jpg",
    "imageWidth": 180,
    "imageHeight": 144,
    "tagline": "御茶屋跡で街道と水辺の関係をたどる",
    "kind": "史跡・水源",
    "notice": "集落の出入口をふさがず、石組みに足を掛けたり水辺に降りたりしないでください。",
    "stay": "赤水・内牧周辺を拠点にすると、的石の史跡と外輪山の展望をつなげられます。"
  },
  {
    "slug": "shiroyama-viewpoint",
    "name": "城山展望所",
    "area": "阿蘇市一の宮町",
    "region": "宮地・波野",
    "route": "宮地・波野",
    "image": "/images/nearby/shiroyama-viewpoint.webp",
    "source": "https://www.asocity-kanko.jp/spot/shiroyama/",
    "contact": "阿蘇市観光課・阿蘇市観光協会の案内",
    "intro": "やまなみハイウェイの阿蘇側入口にあり、阿蘇谷と外輪山の一端を眺められます。",
    "access": "一の宮から県道11号へ。車は展望所の案内に従って停めてから見学します。",
    "steps": [
      "谷を見渡し、田園と外輪山の斜面の境目を探す。",
      "見学後は駐車場所に戻り、県道へ合流する向きを確認する。"
    ],
    "photo": "谷の曲線が分かるよう、田園から稜線まで画角に入れる。",
    "question": "雲海は必ず見られますか？",
    "answer": "天候次第です。朝の雲海が見られなくても、谷と外輪山を一望できます。",
    "photoCredit": "阿蘇市",
    "photoSource": "https://www.city.aso.kumamoto.jp/tourism/spot/view_place/",
    "history": "一の宮と大分方面を結ぶ県道11号の阿蘇側にあり、外輪山へ上がる道の途中で谷を見返せます。",
    "features": "田の区画の奥で斜面が立ち上がるところに注目すると、阿蘇谷の幅が見えてきます。",
    "tip": "やまなみハイウェイを走る日は、視界の良い時間帯に城山を組み込みます。",
    "extraFaqs": [
      {
        "question": "宮地からの目印は？",
        "answer": "県道11号を大分方面へ進み、城山展望所の案内を探します。"
      },
      {
        "question": "道路上から写真を撮れますか？",
        "answer": "車は所定の場所に停め、撮影は展望スペースから行います。"
      },
      {
        "question": "谷の起伏を見たいときは？",
        "answer": "展望スペースから田の区画を追い、その奥で外輪山が立ち上がる箇所を探します。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：阿蘇市観光課・阿蘇市観光協会の案内",
    "responsibilitySource": "https://www.asocity-kanko.jp/spot/shiroyama/",
    "imageOriginal": "https://www.city.aso.kumamoto.jp/files/uploads/2014/04/viewplace_shiroyama.jpg",
    "imageWidth": 180,
    "imageHeight": 135,
    "tagline": "やまなみハイウェイの入口で阿蘇谷を見返す",
    "kind": "展望所",
    "notice": "県道から出入りする際は後続車に注意し、駐車してから展望スペースへ向かいます。",
    "stay": "一の宮・宮地の宿を拠点にすると、阿蘇神社と展望所を組み合わせやすくなります。"
  },
  {
    "slug": "ogidake",
    "name": "荻岳展望所",
    "area": "阿蘇市波野大字中江2699",
    "region": "宮地・波野",
    "route": "宮地・波野",
    "image": "/images/nearby/ogidake.webp",
    "source": "https://www.asocity-kanko.jp/spot/ogidake/",
    "contact": "阿蘇市観光課・阿蘇市観光協会の案内",
    "intro": "波野・中江の高台から、西の阿蘇五岳、北の九重連山、南の祖母山方面へ視界が開けます。",
    "access": "波野では「荻岳展望所」を目的地にし、最後の区間は現地の進入案内を確認します。",
    "steps": [
      "山頂の展望所で西・北・南の稜線を順に見比べる。",
      "方角ごとに眺めたら、来た道を戻って波野の次の目的地へ向かう。"
    ],
    "photo": "同じ立ち位置で方角を変えて撮ると、山並みの違いを残せます。",
    "question": "見晴らしのよい方角は？",
    "answer": "西は阿蘇五岳、北は九重、南は祖母山方面です。",
    "photoCredit": "阿蘇市",
    "photoSource": "https://www.city.aso.kumamoto.jp/tourism/spot/view_place/",
    "history": "神楽が伝わる波野・中江にある展望所で、阿蘇と九重、祖母の山々を見分けられます。",
    "features": "一方向だけ撮らず、西・北・南で稜線の重なり方を比べます。",
    "tip": "山頂付近で霧が出たときは遠くの山を探し回らず、視界を見て引き返します。",
    "extraFaqs": [
      {
        "question": "阿蘇五岳と九重は同じ方角ですか？",
        "answer": "阿蘇五岳は西、九重連山は北の目安です。"
      },
      {
        "question": "何をナビに入れますか？",
        "answer": "波野大字中江の荻岳展望所を指定します。"
      },
      {
        "question": "山並みを写真で後から見分けるには？",
        "answer": "西を最初に撮り、北、南の順に記録すると方角を振り返りやすくなります。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：阿蘇市観光課・阿蘇市観光協会の案内",
    "responsibilitySource": "https://www.asocity-kanko.jp/spot/ogidake/",
    "imageOriginal": "https://www.city.aso.kumamoto.jp/files/uploads/2014/04/viewplace_ogidake.jpg",
    "imageWidth": 180,
    "imageHeight": 144,
    "tagline": "波野から阿蘇・九重・祖母の稜線を見比べる",
    "kind": "山頂展望所",
    "notice": "視界が落ちたら山頂付近で長く待たず、案内された経路で引き返しましょう。",
    "stay": "波野への出発を早めたい場合は、宮地など阿蘇市東側を拠点にします。"
  },
  {
    "slug": "koga-falls",
    "name": "古閑の滝",
    "area": "阿蘇市一の宮町坂梨字古閑",
    "region": "宮地・波野",
    "route": "宮地・波野",
    "image": "/images/nearby/koga-falls.webp",
    "source": "https://www.city.aso.kumamoto.jp/tourism/spot/water_source/",
    "contact": "阿蘇市観光課・阿蘇市観光協会の案内",
    "intro": "坂梨の山際に落ちる男滝と女滝。寒さが続くと、水が凍って滝の形を縁取ります。",
    "access": "坂梨の古閑の滝を目的地にし、冬季は現地の歩道状況を市の案内で確認します。",
    "steps": [
      "案内された見学路から、二本の滝の幅と落ち方を見比べる。",
      "見学地点から来た道を戻り、凍った区間は歩幅を小さくする。"
    ],
    "photo": "凍結時は氷の全体が写る縦構図を見学路上から狙う。",
    "question": "冬なら氷瀑は見られますか？",
    "answer": "凍り方は気温次第です。積雪や凍結も含め、訪問直前の状況を確認します。",
    "photoCredit": "阿蘇市",
    "photoSource": "https://www.city.aso.kumamoto.jp/tourism/spot/water_source/",
    "history": "坂梨の山際に男滝と女滝があり、厳冬には流れが氷の形として残ります。",
    "features": "凍結の有無にかかわらず、二本の落ち口や岩壁の幅を見比べます。",
    "tip": "凍結した滝を見たい日は、気温だけでなく駐車場から先の足元も確認します。",
    "extraFaqs": [
      {
        "question": "滝の足元まで近づけますか？",
        "answer": "見学路から眺め、凍結した斜面や立入表示のある場所には入りません。"
      },
      {
        "question": "二本の滝をどう見分けますか？",
        "answer": "現地案内を手がかりに、男滝と女滝の落ち口を順に探します。"
      },
      {
        "question": "冬の訪問に持って行くものは？",
        "answer": "防寒着と防滑性のある靴を用意し、両手を空けて歩ける荷物にまとめます。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：阿蘇市観光課・阿蘇市観光協会の案内",
    "responsibilitySource": "https://www.city.aso.kumamoto.jp/tourism/spot/water_source/",
    "imageOriginal": "https://www.city.aso.kumamoto.jp/files/uploads/2019/01/koga_waterfall.jpg",
    "imageWidth": 169,
    "imageHeight": 226,
    "tagline": "坂梨の岩壁に落ちる二筋の滝",
    "kind": "滝・冬の氷瀑",
    "notice": "凍結時は路面の状態を見ながら進み、滑りやすい区間の手前で折り返してください。",
    "stay": "宮地周辺に宿を取ると、坂梨に立ち寄った後に阿蘇神社方面へ回れます。"
  },
  {
    "slug": "sugaru-collapse-memorial",
    "name": "数鹿流崩之碑展望所",
    "area": "阿蘇郡南阿蘇村立野301-2",
    "region": "南阿蘇・高森",
    "route": "南阿蘇・高森",
    "image": "/images/nearby/sugaru-collapse-memorial.webp",
    "source": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html",
    "contact": "南阿蘇村の施設案内",
    "intro": "熊本地震で崩れた斜面と、旧阿蘇大橋の橋げたの一部を見学できる国道57号沿いの展望所です。",
    "access": "国道57号側の「数鹿流崩之碑展望所」を地図で指定します。",
    "steps": [
      "碑を読んでから、斜面・旧橋の痕跡・新橋の位置関係を見る。",
      "時間に余裕があれば、通行案内を確認して数鹿流ヶ滝展望所への遊歩道も検討する。"
    ],
    "photo": "地形の変化が分かるよう、斜面と橋の位置を広めに写す。",
    "question": "ヨ・ミュールとは同じ場所ですか？",
    "answer": "国道57号沿いの震災記録を見学する地点です。新橋のたもとのヨ・ミュールとは地図で別々に指定します。",
    "photoCredit": "南阿蘇村",
    "photoSource": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html",
    "history": "2016年熊本地震で起きた数鹿流崩れと、寸断された交通の記憶を伝える場所です。",
    "features": "碑、崩れた斜面、旧橋の橋げた、新橋を順に見ると被害と復旧の位置関係が分かります。",
    "tip": "碑を先に読むと、展望地点から見える斜面や橋の意味が分かりやすくなります。",
    "extraFaqs": [
      {
        "question": "滝の展望所へ歩けますか？",
        "answer": "観光案内ではここから約550mの遊歩道があります。現地の通行案内を確認してください。"
      },
      {
        "question": "何年の地震の記録ですか？",
        "answer": "2016年熊本地震の記録です。"
      },
      {
        "question": "どの順で見ると比較しやすいですか？",
        "answer": "伝承碑を読んでから旧橋の橋げた、斜面、新橋の順に視線を移すと位置関係を追えます。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：南阿蘇村の施設案内",
    "responsibilitySource": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html",
    "imageOriginal": "https://www.vill.minamiaso.lg.jp/kiji0032929/3_2929_6966_up_gehsaiks.jpg",
    "imageWidth": 280,
    "imageHeight": 187,
    "tagline": "熊本地震の斜面崩壊と復旧を伝える展望所",
    "kind": "震災伝承碑・展望所",
    "notice": "碑の前では後ろの見学者に通路を譲り、斜面側へ立ち入らず展望位置から観察します。",
    "stay": "立野から河陽方面に進む日程なら、南阿蘇村内を拠点に震災遺構と橋を巡れます。"
  },
  {
    "slug": "yo-mule",
    "name": "新阿蘇大橋展望所（ヨ・ミュール）",
    "area": "阿蘇郡南阿蘇村河陽4368-1",
    "region": "南阿蘇・高森",
    "route": "南阿蘇・高森",
    "image": "/images/nearby/yo-mule.webp",
    "source": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html",
    "contact": "南阿蘇村の施設案内",
    "intro": "新阿蘇大橋のたもとから、長陽大橋と南阿蘇鉄道の白川第一橋梁を見渡せます。",
    "access": "新阿蘇大橋のたもとの展望所へ。村の案内では駐車場は夜間閉鎖されます。",
    "steps": [
      "新橋のスケールを見てから、谷の先の道路橋と鉄道橋を探す。",
      "展望スペースを戻り、橋を渡る場合は歩行者用区間の案内を確認する。"
    ],
    "photo": "橋が重なりすぎない角度から、谷を含めて撮る。",
    "question": "駐車場は夜も使えますか？",
    "answer": "南阿蘇村は夜間閉鎖と案内しています。日中に立ち寄る行程にします。",
    "photoCredit": "南阿蘇村",
    "photoSource": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html",
    "history": "熊本地震後に架け替えられた新阿蘇大橋のたもとに、南阿蘇村が復興を伝える展望所を設置しました。",
    "features": "新橋だけでなく、長陽大橋と白川第一橋梁も見比べると、道路と鉄道が谷を横切る位置が分かります。",
    "tip": "橋を背景に撮るときは車道に下りず、展望所側の柵内で構図を選びます。",
    "extraFaqs": [
      {
        "question": "ヨ・ミュールの意味は？",
        "answer": "南阿蘇村の案内では、熊本の言葉で「よく見える」という意味です。"
      },
      {
        "question": "鉄道の橋も見えますか？",
        "answer": "展望所から白川第一橋梁を望めます。"
      },
      {
        "question": "休憩室と屋外は同じ時間に利用できますか？",
        "answer": "休憩室は9時から17時。屋外展望所は常時開放ですが、展望所側の駐車場は夜間閉鎖です。"
      }
    ],
    "responsibility": "施設設置：南阿蘇村",
    "responsibilitySource": "https://www.vill.minamiaso.lg.jp/reiki_int/reiki_honbun/r091RG00001148.html",
    "imageOriginal": "https://www.vill.minamiaso.lg.jp/kiji0032929/3_2929_8600_up_8guwl0r0.png",
    "imageWidth": 280,
    "imageHeight": 210,
    "tagline": "三つの橋と谷を見渡す新阿蘇大橋の展望所",
    "kind": "展望所・休憩施設",
    "notice": "屋外デッキと休憩室、展望所側駐車場は利用時間が異なります。夜は駐車場入口の表示を確認します。",
    "stay": "河陽周辺を拠点にすると、新阿蘇大橋と南阿蘇の水源を日中に組み合わせられます。",
    "hours": "屋外展望所は常時開放。トイレ・休憩室は9:00〜17:00。展望所側駐車場は夜間閉鎖。",
    "visitSource": "https://minamiaso.info/spot/yomyuru/"
  },
  {
    "slug": "green-road-viewpoint",
    "name": "グリーンロード南阿蘇展望所",
    "area": "阿蘇郡南阿蘇村",
    "region": "南阿蘇・高森",
    "route": "南阿蘇・高森",
    "image": "/images/nearby/green-road-viewpoint.webp",
    "source": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html",
    "contact": "南阿蘇村の施設案内",
    "intro": "南外輪山を通るグリーンロード上の見晴らし地点です。車窓から見える山並みを停車して眺められます。",
    "access": "グリーンロード南阿蘇を経由します。冬季は通行止めがあるため、出発前に道路情報を確認します。",
    "steps": [
      "所定の停車場所から視界の開ける方向へ移動する。",
      "短い見学を終えたら、停車場所へ戻って進行方向の道路状況を確かめる。"
    ],
    "photo": "遠景と手前の斜面を一緒に写して高低差を出す。",
    "question": "冬のドライブで寄れますか？",
    "answer": "冬季通行止めの可能性があります。閉鎖時は谷側の行程に切り替えます。",
    "photoCredit": "南阿蘇村",
    "photoSource": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html",
    "history": "南外輪山を越えるグリーンロード沿いの展望所で、南阿蘇側の谷と斜面を見渡す立ち寄り先です。",
    "features": "手前の斜面と遠景の山並みを重ねると、谷を囲む地形が見えてきます。",
    "tip": "冬だけでなく、視界が落ちた日も谷側のルートを予備にしておくと移動しやすくなります。",
    "extraFaqs": [
      {
        "question": "俵山峠展望所と同じですか？",
        "answer": "別の場所です。地図では「グリーンロード南阿蘇展望所」を選びます。"
      },
      {
        "question": "外輪山のどちら側ですか？",
        "answer": "南外輪山の道路沿いにあります。"
      },
      {
        "question": "冬の通行止めに当たった場合は？",
        "answer": "規制区間に入らず、白川水源など谷側の立ち寄りに切り替えます。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：南阿蘇村の施設案内",
    "responsibilitySource": "https://www.vill.minamiaso.lg.jp/kiji0032929/index.html",
    "imageOriginal": "https://www.vill.minamiaso.lg.jp/kiji0032929/3_2929_6911_up_6xi10ngb.jpg",
    "imageWidth": 280,
    "imageHeight": 187,
    "tagline": "南外輪山のドライブで谷を眺める",
    "kind": "道路沿いの展望所",
    "notice": "冬の道路規制を調べ、停止できる場所に車を置いてから景色を見ましょう。",
    "stay": "南阿蘇村内に泊まるなら、山道の通行状況に合わせて谷側観光へ切り替えられます。"
  },
  {
    "slug": "shirakawa-spring",
    "name": "白川水源",
    "area": "阿蘇郡南阿蘇村大字白川",
    "region": "南阿蘇・高森",
    "route": "南阿蘇・高森",
    "image": "/images/nearby/shirakawa-spring.webp",
    "source": "https://www.vill.minamiaso.lg.jp/dynamic/info/pub/detail.aspx?c_id=29&id=23",
    "contact": "南阿蘇村の施設案内",
    "intro": "白川吉見神社の境内で、水底から湧き上がる水がその場で流れをつくります。",
    "access": "白川地区の水源駐車場から、境内の見学案内に従って水辺へ。",
    "steps": [
      "水源で水底を観察し、流れが境内から下流へ続く様子を見る。",
      "水辺から戻る際は神社の案内も読み、水と信仰の関係をたどる。"
    ],
    "photo": "反射が少ない角度で、水底と流れの境目を写す。",
    "question": "環境保全協力金はいくらですか？",
    "answer": "村の案内では高校生以上100円、中学生以下は無料です。",
    "photoCredit": "南阿蘇村",
    "photoSource": "https://www.vill.minamiaso.lg.jp/dynamic/info/pub/detail.aspx?c_id=29&id=23",
    "fee": "環境保全協力金は高校生以上100円、中学生以下無料",
    "history": "白川吉見神社の境内に湧き、豊富な水を白川へ送り出す水源です。水神を祀る社が水辺にあります。",
    "features": "透明な水面だけでなく、水底に湧き上がる動きと下流へ流れ出す水の速さを見比べます。",
    "tip": "足元の動線をふさがず、撮影は順番を譲りながら短く済ませます。",
    "extraFaqs": [
      {
        "question": "水源は神社と別の場所ですか？",
        "answer": "白川吉見神社の境内にあり、同じ見学動線で水辺と社を見られます。"
      },
      {
        "question": "駐車場はありますか？",
        "answer": "南阿蘇村の施設案内に駐車場ありと記載されています。"
      },
      {
        "question": "協力金を払う対象は？",
        "answer": "村の施設案内では高校生以上が対象で、中学生以下は無料です。"
      }
    ],
    "responsibility": "現地案内・問い合わせ：南阿蘇村の施設案内",
    "responsibilitySource": "https://www.vill.minamiaso.lg.jp/dynamic/info/pub/detail.aspx?c_id=29&id=23",
    "imageOriginal": "https://www.vill.minamiaso.lg.jp/dynamic/common/UploadFileOutput.ashx?c_id=29&ext=jpg&file=29_23_pic1_DS18D1PK&folder=info&gzkbn=0&id=23&set_pic=1",
    "imageWidth": 280,
    "imageHeight": 187,
    "tagline": "白川の源と水神の社を訪ねる",
    "kind": "湧水・神社境内",
    "notice": "水の利用は境内の表示に従い、通路や取水場所を長時間占有しないようにします。",
    "stay": "白水・中松周辺を拠点にすると、湧水巡りや南阿蘇鉄道と合わせやすくなります。"
  },
  {
    "slug": "takamori-spring-tunnel",
    "name": "高森湧水トンネル公園",
    "area": "阿蘇郡高森町高森1034-2",
    "region": "南阿蘇・高森",
    "route": "南阿蘇・高森",
    "image": "/images/nearby/takamori-spring-tunnel.webp",
    "source": "https://asotakamori-kanko.com/sightseeing/高森湧水トンネル公園/",
    "contact": "高森町役場 政策推進課 商工観光係",
    "intro": "鉄道用に掘られたものの、大量出水で工事が中断されたトンネルを活用した公園。一般公開区間では水路に沿って進みます。",
    "access": "高森駅から車で約3分。案内されている第1〜第3駐車場を利用できます。",
    "steps": [
      "入口で最終入園時刻を確認し、水路沿いに公開区間の奥へ進む。",
      "公開区間の奥で折り返し、時間が合えば入口側の湧水館にも寄る。"
    ],
    "photo": "通路をふさがずに、水路の奥行きと照明が入る位置から撮る。",
    "question": "夏でも上着は必要ですか？",
    "answer": "坑内は年間を通じて約17℃と案内されています。屋外との気温差に備え、薄手の上着があると便利です。",
    "photoCredit": "高森観光推進機構",
    "photoSource": "https://asotakamori-kanko.com/sightseeing/高森湧水トンネル公園/",
    "hours": "4〜10月 9:00〜18:00、11〜3月 9:00〜17:00（最終入園は閉園30分前。イベント時は公式案内を確認）",
    "fee": "中学生以上300円、小学生100円、未就園児無料",
    "history": "鉄道建設中の出水で掘削が止まったトンネルを、高森町の水を学べる公園として公開しています。",
    "features": "水路、坑道の断面、奥のウォーターパールを順に見ると、建設の痕跡と現在の展示を見比べられます。",
    "tip": "冷える坑内に合わせて薄手の羽織りを用意し、イベント日は閉園時刻を確認します。",
    "extraFaqs": [
      {
        "question": "公開区間は何メートルですか？",
        "answer": "観光案内では約550mです。"
      },
      {
        "question": "列車に乗るトンネルですか？",
        "answer": "鉄道工事は中止され、現在は公開区間を歩いて見学する公園です。"
      },
      {
        "question": "閉園ぎりぎりに入れますか？",
        "answer": "最終入園は閉園30分前です。往復して展示を見る時間も見込んで出かけましょう。"
      }
    ],
    "responsibility": "施設設置：高森町",
    "responsibilitySource": "https://www1.g-reiki.net/takamori/reiki_honbun/r370RG00000547.html",
    "imageOriginal": "https://asotakamori-kanko.com/wp-content/uploads/2022/04/1005_1-300x200.jpeg",
    "imageWidth": 300,
    "imageHeight": 200,
    "tagline": "鉄道の未成トンネルを流れる水をたどる",
    "kind": "水源公園・トンネル",
    "notice": "坑内は涼しく足元が湿ることがあります。羽織りと滑りにくい靴を用意し、最終入園前に到着します。",
    "stay": "高森駅周辺に泊まると、公園と鉄道を同じ拠点で回れます。"
  }
];

export function placeMap(name: string, area: string) {
  return 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(name + ' 熊本県' + area);
}
