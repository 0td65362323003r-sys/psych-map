// 画面の文言。事実は docs/REQUIREMENTS.md に合わせる（ここにない事実は書かない）

export type Lang = 'ja' | 'en';

export const ui = {
  ja: {
    site: 'KURUMI',
    // キャッチコピーは胡桃さんと検討中。決まるまでTOPには理念を出す
    philosophy: '和を日常に。和で繋ぐ世界。',
    nav: [
      { href: 'story/', label: 'ストーリー' },
      { href: 'designer/', label: 'デザイナー' },
      { href: 'collection/', label: '作品' },
      { href: 'order/', label: 'オーダー' },
      { href: 'journal/', label: 'お知らせ' },
      { href: 'contact/', label: 'お問い合わせ' },
    ],
    cta: 'オーダーのご相談',
    // スマホのヘッダーに入る短い表記
    ctaShort: 'ご相談',
    langSwitch: 'English',
    skip: '本文へ移動',
    footer: { company: '会社情報', privacy: 'プライバシーポリシー', copyright: '© 2026 合同会社Kurumi&Co.' },
    menu: 'メニュー',
    close: '閉じる',

    home: {
      heroSub: '西陣織やちりめん、紅型などの和の生地を取り入れ、ドレス、ジャケット、スーツを一着ずつお仕立てしています。',
      videoTitle: 'Milan GX Fashion Week 2026',
      videoBody: '2026年2月、ミラノで発表したコレクションのショー映像です。',
      videoLabel: 'Milan\u00a0GX\u00a0Fashion\u00a0Week\u00a02026 のショー映像',
      videoExpand: '大きく見る',
      videoPause: '映像を止める',
      videoPlay: '映像を再生',
      conceptTitle: '和の美意識を、一着のお洋服に。',
      conceptBody: 'KURUMIは、日本の文様や色づかいから着想を得て、ドレス、ジャケット、スーツを仕立てるオーダーメイドブランドです。\n\n西陣織の金襴やちりめん、紅型など、織りや染めが生む表情を大切にしながら、デザインに応じてレースやレザーなどの異素材も取り入れます。\n\nお召しになる場面やお好みを伺い、柄の見せ方からシルエットまで、その人の佇まいを引き立てる一着を日本で仕立てます。レディースに加え、メンズのジャケットやスーツもお仕立てしています。',
      storyTitle: 'KURUMIのお洋服が、世界の共通言語になるように。',
      storyBody: '和の美しさは、言葉が違っても人を笑顔にします。その美しさを一着に込め、世界へ笑顔を届けたい。KURUMIが洋服に和を取り入れる理由です。',
      storyMore: 'ブランドストーリー',
      collectionTitle: '作品',
      collectionBody: 'これまでに手がけた作品の一部をご紹介します。',
      collectionMore: 'すべての作品を見る',
      designerTitle: 'デザイナー 横山 胡桃',
      designerBody: '',
      designerMore: 'デザイナーについて',
      orderTitle: 'すべてオーダーメイドで仕立てます',
      orderBody: '採寸は基本的に東京で行います。東京以外でも、ご希望に応じて出張採寸を承りますので、お気軽にご相談ください。海外にお住まいの方もご相談いただけます。お渡しの目安は、採寸から約1⁠か⁠月〜1⁠か⁠月⁠半です。',
      orderMore: 'オーダーについて',
      voicesTitle: 'お客様の声',
      finalTitle: 'オーダーのご相談',
      finalBody: 'お召しになる場面や、お好きな色、心に留まった作品があればお聞かせください。お話を伺いながら、生地や柄、シルエットをご提案します。',
    },

    prices: [
      { item: 'ジャケット', price: '30万円〜' },
      { item: 'ドレス', price: '38万円〜' },
      { item: 'スーツ', price: '38万円〜' },
    ],
    priceNote: '価格は生地とデザインによって異なります。ワンピースとコートは個別にお見積もりします。',

    story: {
      title: '和を日常に。和で繋ぐ世界。',
      sections: [
        {
          h: 'ブランドの始まり',
          p: [
            '心惹かれる洋服を纏うと、それだけで心が躍り、鏡に映る自分を見て自然と笑顔になる。洋服には、人を笑顔にし、自信をくれる力があると感じてきました。',
            '洋服からもらったその喜びを、今度は自分のつくる一着で届けたい。着る人も、その姿を見た人も笑顔になる洋服をつくりたい。その思いから、2025年7月にKURUMIを立ち上げました。',
          ],
        },
        {
          h: 'KURUMIが和を選んだ理由',
          p: [
            '和の文様や色彩に触れたとき、日本の方も海外の方も、ふっと表情がほころぶ。そんな姿を見て、言葉が通じなくても、美しいと感じる気持ちは分かち合えるのだと感じました。それが、洋服に和を取り入れるようになったきっかけです。',
            '和の文様を取り入れた一着が、言葉を交わす前に笑顔を生み、人と人をつなぐ。KURUMIの洋服が、言葉や文化を越える共通の言語となって、世界中に笑顔を届けられたら。',
            'そんな願いを、「和を日常に。和で繋ぐ世界。」に込めています。',
          ],
        },
        {
          h: 'KURUMIの服づくり',
          p: [
            '着物のリメイクではなく、和の文様や色彩から着想を得て、洋服を一からデザインし、一着ずつ仕立てる。それが、KURUMIの服づくりです。',
            '西陣織やちりめんなどの和の素材に、レースやレザー、英国のスーツ生地といった異素材を掛け合わせ、これまでにない和の表現を生み出しています。',
            '日常に溶け込む装いから、特別な日の主役となる一着まで。和と洋が響き合う服を、日本で仕立てています。',
          ],
        },
      ],
      valuesTitle: '大切にしていること',
      values: [
        { h: '着る人を引き立てる', p: '同じ色や柄でも、襟元に置くか、肩から流すかで、着たときの印象は変わります。柄の位置や分量、肩とウエストのラインまで、その人に合わせて整えます。' },
        { h: 'デザイン', p: '光沢、手触り、柄の大きさ。素材ごとの持ち味を見ながら、一枚の生地を大胆に使うか、異なる質感を重ねるかを考えます。' },
        { h: '笑顔が広がること', p: '着る人にも、その姿を見た人にも、自然と笑顔が生まれる服であること。' },
      ],
      milanTitle: 'ミラノでの発表',
      milanAlt: 'Milan\u00a0GX\u00a0Fashion\u00a0Week\u00a02026のランウェイ',
      milan: [
        '2026年2月25日、Milan GX Fashion Week 2026にて、コレクション「繋がる」を発表しました。ドレス6着、ジャケット・スーツ3着、コート1着の全10ルックを披露。その一着には、横山が育った沖縄の紅型に、発表の地であるイタリアの国旗の赤、白、緑を取り入れました。',
      ],
      futureTitle: 'これから',
      future: [
        '職人とともに、染めや織りから「KURUMIの生地」をつくり上げていきます。あわせて、セットアップやワンピースなど、日常に取り⁠入れやすい服にも広げていく予定です。海外から日本を訪れる方が、滞在中にオーダーできるプランも準備を進めています。',
        '私たちが世界に出ていくことは、日本のものづくりそのものが世界に出ていくことでもあると考えています。ブランドが広がることで、職人の新しい仕事や雇用が生まれ、日本の技術が次の世代へと受け継がれていく。KURUMIだけが成長するのではなく、日本のものづくりが世界で選ばれ、確かに循環していくところまでつなげていきたい。それが、私たちの目指す未来です。',
      ],
    },

    designer: {
      name: '横山 胡桃',
      kana: 'よこやま くるみ',
      role: 'デザイナー',
      profile: [
        '神奈川県に生まれ、沖縄で育つ。人前に立つ仕事を通じて、洋服が人の表情や佇まいを変えることを実感する。好きな洋服を着たときに感じた喜びを、自分のつくる一着で届けたいという思いから、2025年にKURUMIを立ち上げる。',
        '日本の文様や色彩に着想を得て、ドレス、ジャケット、スーツを手がける。異素材を組み合わせるときも、身体に沿う線や柄の分量を見極め、華やかな装いの中に着る人自身の美しさが表れる一着を追求している。',
      ],
      viewTitle: 'デザインの視点',
      view: [
        '和の文様や素材を、自由な発想で洋服に取り入れています。モデルとして「どうすれば美しく見えるか」を問い続けてきた経験は、シルエットとバランスへのこだわりに生きています。目指すのは、着る人をより美しく見せ、袖を通すたびに心が弾む一着です。',
      ],
      careerTitle: '主な実績',
      career: [
        { h: '資格', p: '一般社団法人 日本オーダースーツ技能認定協会（JOSSCA）フィッター「マイスター」（2025年3月）/「ミドルマイスター」（2025年5月）' },
        { h: '受賞', p: 'MISS GOLF 2023 沖縄大会 グランプリ / MISS GOLF 2023 全国大会 準グランプリ / MISS ORIENTAL 2022 福岡大会 グランプリ / JAPAN WOMEN\'S COLLECTION 2020 沖縄大会 グランプリ' },
        { h: 'ラジオ', p: 'FMヨコハマ 神奈川スバルキャンペーンリポート（2022〜2024年）/ RBCiラジオ ラジオカーリポート 金曜日レギュラー（2019〜2022年）/ RBCiラジオ サタデーマグネット アシスタントMC（2019〜2021年）' },
        { h: 'テレビ', p: 'ゴルフ番組『GOLFBEAT』プロデューサー兼ディレクター兼出演（琉球放送、2021〜2023年）/ JTAカップ（沖縄テレビ）/ NAHAマラソン（琉球放送）/ Aランチ（琉球放送）ほか（2016年〜）' },
        { h: 'CM', p: '沖縄食糧「愛を米守礼」アンバサダー（2021〜2024年）/ イオン琉球「火水ぴか市」/ ATSUGI ほか8本（2018年〜）' },
        { h: 'ドラマ', p: '『しに怖い夜』（2019年）/ 『闘牛戦士ワイドー』（2018年）' },
        { h: '舞台', p: '『団地ング・ヒーロー』（2024年・東京）/ 『こと〜築地寿司物語〜明日への轍』『てっちゃんの写真館』（2023年・東京）/ 『こと〜築地寿司物語〜百年の絆』（2022年・東京）/ 『ニライカナイからの贈り物』（2019年・沖縄）' },
        { h: 'モデル', p: 'ANA Web CM / ダンロップ / ことりっぷ / BE-PAL / かりゆしMAJUN / イオン広告 / ウェディングショー ほか（2018年〜）' },
        { h: '司会', p: 'FMヨコハマ箱根イベント / Numero Neuf発表会（2025年）/ FMヨコハマゴルフコンペ（2023・2024年）/ 琉球海炎祭 ほか（2018年〜）' },
      ],
    },

    collection: {
      title: '作品',
      lead: 'これまでに手がけた作品の一部をご紹介します。西陣織、ちりめん、紅型などの和の生地に、レースやレザー、英国やイタリアのスーツ生地を掛け合わせた作品も掲載しています。掲載作品をもとにオーダーでお仕立てできます。レディースに加え、メンズのジャケット・スーツも承ります。',
      all: 'すべて',
      filterLabel: '作品の種類で絞り込む',
      filterStatus: (n: number) => `${n}点の作品を表示しています`,
      orderFromThis: 'この作品について相談する',
      fillBody: 'いずれの作品も、柄の配置やシルエットを変えてお仕立てできます。',
      back: '作品一覧へ戻る',
      prev: '前の作品',
      next: '次の作品',
      materials: '使用した生地',
      priceLabel: '価格',
      priceTax: '（税別）',
      priceQuote: 'デザインに合わせてお見積もりいたします',
      orderInfo: 'お渡しの目安は、採寸から約1⁠か⁠月〜1⁠か⁠月⁠半です。採寸は基本的に東京で行います。東京以外でも、ご希望に応じて出張採寸を承りますので、お気軽にご相談ください。海外にお住まいの方もご相談いただけます。',
      workDesc: 'KURUMIのオーダーメイド作品。和の生地を用い、デザインをもとにお仕立てします。',
      materialGlossaryTitle: '素材について',
      glossary: [
        { h: '西陣織', p: '京都・西陣に受け継がれる織物。金糸を織り込んだ金襴は、光の当たり方で文様の表情が変わります。' },
        { h: 'ちりめん', p: '表面に細やかな凹凸を持つ生地。しなやかな風合いと、色の奥行きが魅力です。' },
        { h: '紅型', p: '沖縄に伝わる染め。鮮やかな色彩と、輪郭のはっきりした文様が特徴です。' },
      ],
      glossaryNote: 'ここでご紹介した生地のほかにも、さまざまな和の素材を取り入れています。一着のデザインに合わせて素材を選び、異素材との組み合わせも取り入れています。',
    },

    categories: {
      dress: 'ドレス',
      jacket: 'ジャケット',
      suit: 'スーツ',
      coat: 'コート',
    },

    order: {
      title: 'オーダーメイド',
      lead: 'どんな場で、どんな装いをしたいかを伺うところから始まります。生地の組み合わせ、柄の位置、身体に沿うシルエットをお一人ずつご提案します。レディース、メンズともに承ります。',
      priceTitle: '参考価格',
      flowTitle: 'オーダーの流れ',
      flow: [
        { h: 'ご相談', p: 'ご希望のアイテムや着用予定日、気になる作品をフォームからお知らせください。デザインが決まっていない段階でもご相談いただけます。' },
        { h: '採寸・デザイン', p: '採寸の際に生地をご覧いただき、柄の入れ方やシルエットを決めていきます。\n\n採寸は基本的に東京で行います。東京以外でも、ご希望に応じて出張採寸を承りますので、お気軽にご相談ください。海外にお住まいの方もご相談いただけます。' },
        { h: 'お仕立て・お渡し', p: 'デザインに合わせて一着ずつ仕立てます。お渡しの目安は、採寸から約1⁠か⁠月〜1⁠か⁠月⁠半です。' },
      ],
      scenesTitle: '会食から、特別な日の装いまで',
      scenesBody: '大切な会食に合わせるジャケット。登壇する日のスーツ。海外でのパーティーに纏うドレス。お召しになる場面と、そのときに表現したいご自身の雰囲気を伺い、一着をご提案します。',
      voicesTitle: 'お客様の声',
      voices: [
        'ジャケットという形だからこそ、会食にも日常にも自然に馴染みます。大変気に入っています。',
        '一着を身につけるだけで、装い全体に華やぎが生まれました。',
        '交流会では、先方から声をかけていただく機会が増えました。',
        '海外のお客様から「素敵ですね」とお声がけいただき、そこから自然と会話が広がりました。',
        '何より、デザインそのものが美しいと感じています。',
      ],
      faqTitle: 'よくあるご質問',
      faq: [
        { q: 'お支払い方法を教えてください。', a: 'お振込、またはクレジットカードにて承ります。' },
        { q: '思い出の着物などを持ち込んで仕立てられますか？', a: '生地の状態や内容によって、ご相談を承ります。お問い合わせの際にお知らせください。' },
        { q: '採寸はどちらで行いますか？', a: '採寸は基本的に東京で行います。東京以外でも、ご希望に応じて出張採寸を承りますので、お気軽にご相談ください。' },
        { q: '海外からもオーダーできますか？', a: 'はい、承ります。ご来日の際に採寸を行うか、別の方法をご相談のうえ決めてまいります。' },
        { q: '急ぎで仕立てていただくことはできますか？', a: '採寸からお渡しまで、通常は約1\u2060か\u2060月〜1\u2060か\u2060月\u2060半です。お急ぎの場合は、ご相談ください。' },
      ],
    },

    contact: {
      title: 'オーダーのご相談',
      lead: 'ご希望のアイテムや着用予定日など、お決まりのことからお聞かせください。気になる作品がある場合は、作品名を添えていただけるとスムーズです。',
      next: '通常、3営業日以内にメールでご返信します。海外にお住まいの方からのご相談も承ります。',
      aboutPiece: 'ご相談の作品：',
      required: '必須',
      fields: {
        name: 'お名前',
        email: 'メールアドレス',
        item: 'ご希望のアイテム',
        items: ['ジャケット', 'ドレス', 'スーツ', 'ワンピース', 'コート', '相談して決めたい'],
        budget: 'ご予算',
        budgets: ['30万円以上〜40万円未満', '40万円以上〜60万円未満', '60万円以上', '相談して決めたい'],
        date: '着用予定日（お決まりの場合）',
        scene: '着用シーン（会食、登壇、パーティーなど）',
        scenes: ['登壇・スピーチ', '交流会', '会食・パーティー', '海外での場', '普段使い', 'その他'],
        fabric: '素材のお持ち込み',
        fabrics: ['あり', 'なし', '相談したい'],
        message: 'ご相談内容',
        messagePh: 'ご希望のデザイン、気になる作品、ご質問などをお聞かせください。',
      },
      invalid: {
        name: 'お名前を入力してください。',
        email: 'メールアドレスを正しく入力してください（例：name@example.com）。',
      },
      submit: '相談内容を送信する',
      sending: '送信中…',
      thanks: 'ご相談を受け付けました。内容を確認のうえ、ご入力いただいたメールアドレスにご返信します。',
      thanksNote: 'ご返信は kurumiandco@gmail.com からお送りします。届かない場合は、迷惑メールフォルダもご確認ください。',
      thanksMore: '作品をもっと見る',
      error: '送信できませんでした。恐れ入りますが、時間をおいて再度お試しください。',
      errorAlt: 'うまく送信できない場合は、こちらのメッセージからもご連絡いただけます：',
      notReady: 'このフォームは確認用のため、まだ送信できません。',
      privacyNote: '個人情報の取り扱いについては、',
      privacyAfter: 'をご覧ください。',
    },

    company: {
      title: '会社情報',
      rows: [
        { h: '会社名', p: '合同会社Kurumi&Co.' },
        { h: '代表者', p: '代表社員 横山 胡桃' },
        { h: '設立', p: '2025年7月29日' },
        { h: '事業内容', p: 'アパレルブランド「KURUMI」の企画・製作・販売 / マーケティング事業' },
      ],
    },

    privacy: {
      title: 'プライバシーポリシー',
      body: [
        '合同会社Kurumi&Co.（以下「当社」）は、お問い合わせフォームでお預かりする個人情報（お名前、メールアドレス、ご相談内容など）を、次のとおり取り扱います。',
        '利用目的：お問い合わせへの回答、オーダーのご相談とご連絡のために利用します。',
        '第三者への提供：法令に基づく場合を除き、ご本人の同意なく第三者に提供しません。',
        '管理：お預かりした情報は、適切に管理し、不要になったものは削除します。',
        'お問い合わせ：個人情報の確認・訂正・削除のご希望は、お問い合わせフォームからご連絡ください。',
      ],
    },

    journal: { title: 'お知らせ・ブログ', empty: '記事は準備中です。最新の様子はこちらからご覧いただけます：', back: '一覧へ戻る' },

    notFound: { title: 'ページが見つかりません', body: 'お探しのページは、移動または削除された可能性があります。', home: 'トップページへ' },

    seo: {
      home: { title: 'KURUMI｜和の生地で仕立てるオーダーメイドの服', desc: '西陣織やちりめん、紅型などの和の生地で、ドレスやジャケット、スーツを一着ずつ仕立てるオーダーメイドブランド。Milan GX Fashion Week 2026でコレクションを発表。' },
      story: { title: 'ブランドストーリー｜KURUMI', desc: '和を日常に。和で繋ぐ世界。デザイナー横山胡桃がKURUMIを始めたきっかけと、和の生地で服を作る理由。' },
      designer: { title: 'デザイナー 横山胡桃｜KURUMI', desc: 'KURUMIのデザイナー、横山胡桃。ブランドを立ち上げるまでの歩みと、着る人をより美しく見せるデザインの視点。' },
      collection: { title: '作品一覧｜和の生地のドレス・ジャケット・メンズスーツ｜KURUMI', desc: '和の生地で仕立てるKURUMIのドレス、ジャケット、スーツ、コート。メンズのジャケット・スーツも。いずれの作品もオーダーでお仕立てできます。' },
      order: { title: 'オーダーについて｜価格と流れ｜KURUMI', desc: 'ジャケット30万円〜（税別）。採寸からおよそ1⁠か⁠月〜1⁠か⁠月⁠半でお渡し。採寸は基本的に東京で行い、ご希望に応じて出張採寸も承ります。海外からのご依頼もご相談ください。' },
      contact: { title: 'オーダーのご相談｜KURUMI', desc: 'オーダーのご相談はこちらから。デザインが決まっていない段階でもご相談いただけます。' },
      journal: { title: 'お知らせ・ブログ｜KURUMI', desc: 'KURUMIのお知らせ、コレクション、制作の裏側、和の文化について。' },
      company: { title: '会社情報｜KURUMI', desc: '合同会社Kurumi&Co.の会社情報。' },
      privacy: { title: 'プライバシーポリシー｜KURUMI', desc: '合同会社Kurumi&Co.のプライバシーポリシー。' },
      notFound: { title: 'ページが見つかりません｜KURUMI', desc: 'お探しのページは見つかりませんでした。' },
    },
  },

  en: {
    site: 'KURUMI',
    philosophy: 'Japanese style for every day, and a world connected through it.',
    nav: [
      { href: 'story/', label: 'Story' },
      { href: 'designer/', label: 'Designer' },
      { href: 'collection/', label: 'Collection' },
      { href: 'order/', label: 'Order' },
      { href: 'journal/', label: 'Journal' },
      { href: 'contact/', label: 'Contact' },
    ],
    cta: 'Request a consultation',
    ctaShort: 'Inquire',
    langSwitch: '日本語',
    skip: 'Skip to content',
    footer: { company: 'Company', privacy: 'Privacy policy', copyright: '© 2026 Kurumi&Co. LLC' },
    menu: 'Menu',
    close: 'Close',

    home: {
      heroSub: 'Dresses, jackets and suits, tailored one by one in Nishijin brocade, chirimen, bingata and other Japanese textiles.',
      videoTitle: 'Milan GX Fashion Week 2026',
      videoBody: 'Footage of the collection shown in Milan in February 2026.',
      videoLabel: 'Show footage from Milan\u00a0GX\u00a0Fashion\u00a0Week\u00a02026',
      videoExpand: 'Watch full screen',
      videoPause: 'Pause video',
      videoPlay: 'Play video',
      conceptTitle: 'Japanese aesthetics, in a single garment.',
      conceptBody: 'KURUMI is a made-to-order brand creating dresses, jackets and suits inspired by Japanese patterns and colors.\n\nWe cherish the character that weaving and dyeing give to Nishijin gold brocade, chirimen and bingata, and bring in lace, leather and other materials as each design calls for.\n\nWe listen to where you will wear it and what you love, and consider everything from how the pattern falls to the silhouette, tailoring each piece in Japan to bring out your natural poise. Alongside womenswear, we also tailor jackets and suits for men.',
      storyTitle: 'Our hope: that KURUMI becomes a language the whole world shares.',
      storyBody: 'The beauty of wa, the Japanese aesthetic, makes people smile, whatever language they speak. We want to put that beauty into each piece and carry smiles to the world. That is why KURUMI brings wa into its clothes.',
      storyMore: 'Our story',
      collectionTitle: 'Collection',
      collectionBody: 'A selection of the pieces we have made.',
      collectionMore: 'View all pieces',
      designerTitle: 'Designer Kurumi Yokoyama',
      designerBody: '',
      designerMore: 'About the designer',
      orderTitle: 'Every piece is made to order',
      orderBody: 'Measurements are usually taken in Tokyo, and we can travel to measure you elsewhere on request. We also accept orders from outside Japan. Pieces are ready about one to one and a half months after measuring.',
      orderMore: 'How to order',
      voicesTitle: 'From our clients',
      finalTitle: 'Consult us about an order',
      finalBody: 'Tell us about the occasion, the colors you love, and any piece that caught your eye. As we talk, we will suggest fabrics, patterns and a silhouette.',
    },

    prices: [
      { item: 'Jackets', price: 'from\u00a0¥300,000' },
      { item: 'Dresses', price: 'from\u00a0¥380,000' },
      { item: 'Suits', price: 'from\u00a0¥380,000' },
    ],
    priceNote: 'Prices vary with fabric and design. Day dresses and coats are quoted individually.',

    story: {
      title: 'Japanese style for every day, and a world connected through it.',
      sections: [
        {
          h: 'How KURUMI began',
          p: [
            'Wearing clothes that captivate you lifts your spirits, and the person in the mirror smiles back without trying. I have long felt that clothes have the power to make people smile and give them confidence.',
            'I wanted to pass that joy on through clothes I make myself: clothes that make both the wearer and everyone who sees them smile. With that wish, I launched KURUMI in July 2025.',
          ],
        },
        {
          h: 'Why KURUMI chose Japanese style',
          p: [
            'When people encounter Japanese patterns and colors, Japanese and international alike, their faces light up. Seeing this, I felt that even without a shared language, people can share the feeling that something is beautiful. That is how I began bringing Japanese style into Western clothing.',
            'A piece with Japanese patterns can bring a smile before a word is spoken, and connect people. I hope KURUMI clothes can become a common language beyond words and cultures, carrying smiles around the world.',
            'That wish is what we put into "Japanese style for every day, and a world connected through it."',
          ],
        },
        {
          h: 'How we make our clothes',
          p: [
            'Rather than remaking kimono, we draw on Japanese patterns and colors, design each garment from scratch and tailor it piece by piece. That is the KURUMI approach.',
            'We pair Japanese materials such as Nishijin brocade and chirimen with lace, leather and British suiting, creating a new expression of Japanese style.',
            'From pieces that blend into daily life to one that takes center stage on a special day, we make clothes in Japan in which Japanese and Western sensibilities resonate.',
          ],
        },
      ],
      valuesTitle: 'What we value',
      values: [
        { h: 'Flattering the wearer', p: 'The same color or pattern reads differently placed at the collar or flowing from the shoulder. We adjust pattern placement and proportion, down to the lines of the shoulders and waist, for each person.' },
        { h: 'Design', p: 'Sheen, texture, the scale of a pattern. Reading the character of each material, we decide whether to use one fabric boldly or layer different textures.' },
        { h: 'Spreading smiles', p: 'Clothes that bring a natural smile to the wearer, and to everyone who sees them.' },
      ],
      milanTitle: 'Showing in Milan',
      milanAlt: 'The runway at Milan\u00a0GX\u00a0Fashion\u00a0Week\u00a02026',
      milan: [
        'On February 25, 2026, KURUMI presented its collection Tsunagaru (Connected) at Milan GX Fashion Week 2026: ten looks in all, with six dresses, three jackets and suits, and one coat. One piece combined bingata from Okinawa, where Yokoyama grew up, with the red, white and green of the Italian flag.',
      ],
      futureTitle: 'What comes next',
      future: [
        'Together with artisans, we will develop KURUMI\'s own fabrics, from dyeing to weaving, and extend the line to pieces that fit easily into daily life, such as co-ords and day dresses. We are also preparing a service that lets visitors from abroad order a piece during their stay in Japan.',
        'When we go out into the world, Japanese craftsmanship goes with us. As the brand grows, it creates new work and jobs for artisans and helps pass Japanese skills on to the next generation. Our aim is not for KURUMI alone to grow, but for Japanese craftsmanship to be chosen around the world and sustained for the long term. That is the future we are working toward.',
      ],
    },

    designer: {
      name: 'KURUMI YOKOYAMA',
      kana: '',
      role: 'Designer',
      profile: [
        'Born in Kanagawa and raised in Okinawa. Working in front of an audience, she saw firsthand how clothes change a person\'s expression and bearing. Wishing to share, through pieces of her own, the joy she had felt in clothes she loved, she launched KURUMI in 2025.',
        'Drawing on Japanese patterns and colors, she designs dresses, jackets and suits. Even when combining different materials, she weighs the lines that follow the body and the proportion of pattern, pursuing pieces in which, amid the glamour, the wearer\'s own beauty comes through.',
      ],
      viewTitle: 'How she designs',
      view: [
        'She brings Japanese patterns and materials into Western clothing with complete freedom. Years of asking, as a model, what makes a person look beautiful now shape her attention to silhouette and balance. Her aim is a piece that makes the wearer look their best, and lifts the spirit every time it is worn.',
      ],
      careerTitle: 'Selected work',
      career: [
        { h: 'Certification', p: 'Certified fitter, Meister grade (March 2025) and Middle Meister grade (May 2025), Japan Order Suit Skill Certification Association (JOSSCA)' },
        { h: 'Awards', p: 'Grand Prix, MISS GOLF 2023 Okinawa / Runner-up, MISS GOLF 2023 Japan Final / Grand Prix, MISS ORIENTAL 2022 Fukuoka / Grand Prix, JAPAN WOMEN\'S COLLECTION 2020 Okinawa' },
        { h: 'Radio', p: 'Kanagawa Subaru campaign reporter, FM Yokohama (2022–2024) / Radio car reporter, Friday regular, RBCi Radio (2019–2022) / Assistant MC, Saturday Magnet, RBCi Radio (2019–2021)' },
        { h: 'Television', p: 'Producer, director and presenter of the golf program GOLFBEAT, Ryukyu Broadcasting (2021–2023) / JTA Cup (Okinawa Television) / NAHA Marathon (Ryukyu Broadcasting) and other programs (2016–)' },
        { h: 'Commercials', p: 'Ambassador, Okinawa Shokuryo (2021–2024) / AEON Ryukyu / ATSUGI and eight others (2018–)' },
        { h: 'Drama', p: 'Two TV dramas (2018, 2019)' },
        { h: 'Stage', p: 'Five stage productions in Tokyo (2022–2024) and Okinawa (2019)' },
        { h: 'Modeling', p: 'ANA web commercial / Dunlop / BE-PAL / Kariyushi MAJUN / AEON advertising / bridal shows and others (2018–)' },
        { h: 'Host', p: 'FM Yokohama Hakone event / Numero Neuf launch (2025) / FM Yokohama golf tournament (2023, 2024) / Ryukyu Kaiensai fireworks festival and others (2018–)' },
      ],
    },

    collection: {
      title: 'Collection',
      lead: 'A selection of our work, including designs that pair Japanese textiles such as Nishijin brocade, chirimen and bingata with lace, leather and British and Italian suiting. Any of these can be made to order, and alongside womenswear we also tailor jackets and suits for men.',
      all: 'All',
      filterLabel: 'Filter by type',
      filterStatus: (n: number) => `Showing ${n} ${n === 1 ? 'piece' : 'pieces'}`,
      orderFromThis: 'Ask about this piece',
      fillBody: 'Any piece can be made to order, with the pattern placement and silhouette adjusted for you.',
      back: 'Back to the collection',
      prev: 'Previous piece',
      next: 'Next piece',
      materials: 'Materials',
      priceLabel: 'Price',
      priceTax: ' plus tax',
      priceQuote: 'Quoted per design',
      orderInfo: 'Pieces are ready about one to one and a half months after measuring. Measurements are usually taken in Tokyo, and we can travel to measure you elsewhere on request. We also accept orders from outside Japan.',
      workDesc: 'A KURUMI made-to-order piece in Japanese textiles. This design can be made for you.',
      materialGlossaryTitle: 'About the materials',
      glossary: [
        { h: 'Nishijin brocade', p: 'A weaving tradition handed down in the Nishijin district of Kyoto. In kinran, woven with gold thread, the pattern shifts with the light.' },
        { h: 'Chirimen', p: 'A fabric with a finely crinkled surface, prized for its supple feel and depth of color.' },
        { h: 'Bingata', p: 'A dyeing tradition of Okinawa, known for vivid color and crisply outlined motifs.' },
      ],
      glossaryNote: 'Beyond the fabrics introduced here, we work with many other Japanese materials, choosing them for each design and pairing them with contrasting fabrics.',
    },

    categories: {
      dress: 'Dresses',
      jacket: 'Jackets',
      suit: 'Suits',
      coat: 'Coats',
    },

    order: {
      title: 'Made to order',
      lead: 'Every piece begins with a conversation about where you will wear it and how you want to feel. We then propose the fabrics, pattern placement and a silhouette that follows your body. We tailor for both women and men.',
      priceTitle: 'Pricing',
      flowTitle: 'How it works',
      flow: [
        { h: 'Consultation', p: 'Use the form to tell us the item you want, when you plan to wear it and any piece that caught your eye. You are welcome to ask before the design is decided.' },
        { h: 'Measuring and design', p: 'At your measuring appointment you can see the fabrics in person, and together we decide on pattern placement and silhouette.\n\nMeasurements are usually taken in Tokyo, and we are happy to travel to measure you elsewhere on request. Clients outside Japan are welcome to get in touch.' },
        { h: 'Making and delivery', p: 'Each piece is made individually to its design. It is usually ready about one to one and a half months after measuring.' },
      ],
      scenesTitle: 'From important dinners to special occasions',
      scenesBody: 'A jacket for an important dinner. A suit for the day you take the stage. A dress for a party abroad. We ask about the occasion and the impression you want to make, and propose a piece for you.',
      voicesTitle: 'From our clients',
      voices: [
        'Because it is a jacket, it works for dinners and everyday wear alike. I love it.',
        'A single piece brought a touch of glamour to my whole look.',
        'At networking events, people now approach me first.',
        'International guests told me it was beautiful, and the conversation flowed naturally.',
        'The design is truly beautiful.',
      ],
      faqTitle: 'Frequently asked questions',
      faq: [
        { q: 'How can I pay?', a: 'By bank transfer or credit card.' },
        { q: 'Can I bring my own fabric, such as a family kimono?', a: 'Depending on the fabric and its condition, we are happy to discuss it. Please tell us about it when you inquire.' },
        { q: 'Where are measurements taken?', a: 'Measurements are usually taken in Tokyo, and we are happy to travel to measure you elsewhere on request.' },
        { q: 'Can I order from outside Japan?', a: 'Yes. We can take your measurements while you are in Japan, or agree on another way to do it.' },
        { q: 'Can you make a piece in a hurry?', a: 'A piece usually takes about one to one and a half months from your measurements. If you need it sooner, please ask us.' },
      ],
    },

    contact: {
      title: 'Consult us about an order',
      lead: 'Start with whatever you already know, such as the item you want or the date you plan to wear it. If a particular piece caught your eye, including its name helps us respond more quickly.',
      next: 'We usually reply by email within three business days. Consultations from outside Japan are welcome.',
      aboutPiece: 'Piece you are asking about: ',
      required: 'Required',
      fields: {
        name: 'Name',
        email: 'Email',
        item: 'Item',
        items: ['Jacket', 'Dress', 'Suit', 'Day dress', 'Coat', 'Not sure yet, let us discuss'],
        budget: 'Budget',
        budgets: ['¥300,000 to under ¥400,000', '¥400,000 to under ¥600,000', '¥600,000 and above', 'Not sure yet, let us discuss'],
        date: 'Date you plan to wear it (if decided)',
        scene: 'Occasion (dinner, speaking event, party and so on)',
        scenes: ['Speaking event', 'Networking', 'Dinner or party', 'Event abroad', 'Everyday', 'Other'],
        fabric: 'Bringing your own materials',
        fabrics: ['Yes', 'No', 'Not sure yet, let us discuss'],
        message: 'Message',
        messagePh: 'Tell us about the design you have in mind, pieces you liked, or any questions.',
      },
      invalid: {
        name: 'Please enter your name.',
        email: 'Please enter a valid email address, for example name@example.com.',
      },
      submit: 'Send request',
      sending: 'Sending…',
      thanks: 'Thank you. We have received your request and will reply to the email address you entered.',
      thanksNote: 'Our reply comes from kurumiandco@gmail.com. If you do not see it, please check your spam folder.',
      thanksMore: 'See more of the collection',
      error: 'Your message could not be sent. Please try again in a little while.',
      errorAlt: 'If it still does not go through, you can also message us on',
      notReady: 'This form is a preview and cannot send yet.',
      privacyNote: 'For how we handle personal information, please see our ',
      privacyAfter: '.',
    },

    company: {
      title: 'Company',
      rows: [
        { h: 'Company', p: 'Kurumi&Co. LLC' },
        { h: 'Representative', p: 'Kurumi Yokoyama, Representative Member' },
        { h: 'Established', p: 'July 29, 2025' },
        { h: 'Business', p: 'Design, production and sale of the fashion brand KURUMI / Marketing services' },
      ],
    },

    privacy: {
      title: 'Privacy policy',
      body: [
        'Kurumi&Co. LLC ("we") handles the personal information you provide through our contact form (such as your name, email address and inquiry) as follows.',
        'Purpose: to reply to your inquiry and to discuss and arrange your order.',
        'Sharing: we do not share your information with third parties without your consent, except where required by law.',
        'Management: we keep your information secure and delete it when it is no longer needed.',
        'Contact: to see, correct or delete your information, please reach us through the contact form.',
      ],
    },

    journal: { title: 'Journal', empty: 'Posts are coming soon. For our latest news, follow us on', back: 'Back to the journal' },

    notFound: { title: 'Page not found', body: 'The page you are looking for may have moved or been removed.', home: 'Go to the home page' },

    seo: {
      home: { title: 'KURUMI – Made-to-Order Clothing in Japanese Textiles', desc: 'Made-to-order dresses, jackets and suits crafted from Nishijin brocade, chirimen, bingata and other Japanese textiles. Presented at Milan GX Fashion Week 2026.' },
      story: { title: 'Our Story – KURUMI', desc: 'How designer Kurumi Yokoyama started KURUMI, and why she makes clothes from Japanese textiles.' },
      designer: { title: 'Designer Kurumi Yokoyama – KURUMI', desc: 'Kurumi Yokoyama, the designer behind KURUMI: how the brand began, and how she designs.' },
      collection: { title: 'Collection – Dresses, Jackets and Menswear in Japanese Textiles – KURUMI', desc: 'KURUMI dresses, jackets, suits and coats in Japanese textiles, including jackets and suits for men. Every design can be made to order.' },
      order: { title: 'Made to Order – Pricing and Process – KURUMI', desc: 'Jackets from ¥300,000 plus tax. Ready about one to one and a half months after measuring. Measurements are usually taken in Tokyo; we can also measure you elsewhere on request. Orders from outside Japan are welcome.' },
      contact: { title: 'Order Consultation – KURUMI', desc: 'Ask us about an order. You are welcome to get in touch before the design is decided.' },
      journal: { title: 'Journal – KURUMI', desc: 'News, collections, behind the scenes and Japanese culture from KURUMI.' },
      company: { title: 'Company – KURUMI', desc: 'Company information for Kurumi&Co. LLC.' },
      privacy: { title: 'Privacy Policy – KURUMI', desc: 'Privacy policy of Kurumi&Co. LLC.' },
      notFound: { title: 'Page Not Found – KURUMI', desc: 'The page you are looking for could not be found.' },
    },
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}

// 言語ごとのURL。日本語はドメイン直下、英語は /en/ の下
export function localePath(lang: Lang, path = '') {
  return (lang === 'ja' ? '/' : '/en/') + path;
}

export const INSTAGRAM_URL = 'https://www.instagram.com/kurumi_official_japan/';
export const YOUTUBE_URL = 'https://www.youtube.com/@kurumi_jp';
