(function () {
  'use strict';

  const locales = ['en', 'ja', 'ko', 'zh-Hant-HK'];
  const lessonData = [];
  const common = 'common';
  const hl = 'hl';

  function topic(id, title, question, concept, terms, sections, activity) {
    lessonData.push({ id, title, question, concept, terms, sections, activity });
  }

  topic('4.1',
    'Benefits of international trade|国際貿易の利益|국제 무역의 이점|國際貿易的好處',
    'Why can both trading economies gain?|貿易国の双方が利益を得られるのはなぜか。|교역하는 양국은 왜 모두 이익을 얻을 수 있을까?|為甚麼兩個貿易國都可以得益？',
    'interdependence',
    [['world price', 'Price available on the world market.|世界市場で成立する価格。|세계 시장에서 형성되는 가격이다.|國際市場上的價格。'],
     ['comparative advantage', 'Ability to produce at lower opportunity cost.|より低い機会費用で生産できること。|더 낮은 기회비용으로 생산할 수 있는 능력이다.|以較低機會成本生產的能力。']],
    [
      ['benefits', common, 'Why economies trade|貿易の理由|경제가 교역하는 이유|為何進行貿易',
        'Imports may lower prices, expand choice and supply scarce inputs. Exports open larger markets and earn foreign currency. Larger output can lower average costs. Import competition can encourage productive efficiency. Specialization based on opportunity cost can improve resource allocation.|輸入は価格を下げ、選択肢を増やし、不足する投入物を補うことがある。輸出は市場を広げ、外貨を得る。規模拡大で平均費用が下がり、輸入との競争が生産効率を促す。機会費用に基づく特化は資源配分を改善しうる。|수입은 가격을 낮추고 선택지를 넓히며 부족한 투입물을 공급할 수 있다. 수출은 시장을 넓히고 외화를 번다. 생산 규모 확대는 평균비용을 낮출 수 있고 수입 경쟁은 생산 효율성을 높인다. 기회비용에 따른 특화는 자원 배분을 개선할 수 있다.|進口可降低價格、增加選擇和補充稀缺投入。出口可拓闊市場和賺取外匯。規模擴大可降低平均成本，進口競爭可提升生產效率。按機會成本專門生產可改善資源配置。'],
      ['trade-calculations', hl, 'Trade quantities and payments|貿易量と支払い|교역량과 대금|貿易量及付款',
        'Use the two trade graphs. At 6, exports = 80 − 40 = 40, so export receipts = 40 × 6 = 240. At 4, imports = 80 − 40 = 40, so import expenditure = 40 × 4 = 160. Prices are money per unit.|二つの貿易図を使う。価格6では輸出量＝80−40＝40、輸出収入＝40×6＝240。価格4では輸入量＝80−40＝40、輸入支出＝40×4＝160。価格は1単位当たり。|두 무역 그래프를 사용한다. 가격 6에서 수출량=80−40=40, 수출 수입=40×6=240이다. 가격 4에서 수입량=80−40=40, 수입 지출=40×4=160이다. 가격은 한 단위당 금액이다.|用兩幅貿易圖。價格6時，出口量＝80−40＝40，出口收入＝40×6＝240。價格4時，進口量＝80−40＝40，進口支出＝40×4＝160。價格以每單位貨幣計算。'],
      ['comparative', hl, 'Comparative advantage and its limits|比較優位と限界|비교우위와 한계|比較優勢及其限制',
        'A can make 80 fish or 40 baskets. B can make 20 fish or 30 baskets. A has absolute advantage in both. One fish costs A 0.5 baskets and B 1.5; one basket costs A 2 fish and B 2/3. A has comparative advantage in fish, B in baskets. At one fish per basket, both beat their domestic opportunity cost.|Aは魚80またはかご40、Bは魚20またはかご30を生産できる。Aは両財で絶対優位。魚1の費用はAでかご0.5、Bで1.5。かご1の費用はAで魚2、Bで2/3。魚はA、かごはBに比較優位がある。魚1対かご1なら双方が国内の機会費用より有利に交換できる。|A는 생선 80 또는 바구니 40, B는 생선 20 또는 바구니 30을 생산할 수 있다. A는 두 재화 모두 절대우위이다. 생선 1의 비용은 A에서 바구니 0.5, B에서 1.5이다. 바구니 1의 비용은 A에서 생선 2, B에서 2/3이다. A는 생선, B는 바구니에 비교우위가 있다. 1대1로 교환하면 양쪽 모두 국내 기회비용보다 유리하다.|A可生產80條魚或40個籃，B可生產20條魚或30個籃。A在兩種產品都有絕對優勢。一條魚的成本在A是0.5個籃，在B是1.5個。每個籃的成本在A是2條魚，在B是2/3條。A的魚有比較優勢，B的籃有比較優勢。以一條魚換一個籃，兩國都較本地生產划算。',
        'Technology, skills and resources shape relative costs. The two-good model assumes constant opportunity costs and ignores transport and trade barriers. Full specialization creates exposure to shocks. Workers may need retraining and comparative advantage shifts as productivity changes.|技術、技能、資源が相対的費用を決める。二財モデルは一定の機会費用を仮定し、輸送や障壁を省く。完全特化はショックに弱く、労働者に再訓練が必要な場合がある。生産性の変化で比較優位も変わる。|기술, 숙련, 자원이 상대비용을 결정한다. 두 재화 모형은 기회비용이 일정하다고 가정하고 운송과 장벽을 생략한다. 완전 특화는 충격에 취약하며 재훈련이 필요할 수 있다. 생산성이 바뀌면 비교우위도 바뀐다.|科技、技能及資源影響相對成本。兩種產品模型假設機會成本固定，忽略運輸及貿易壁壘。完全專門化會增加受衝擊的風險。工人可能須再培訓，而生產力變動會改變比較優勢。']
    ],
    [
      'World price rises above the no-trade price.|世界価格が自給時の価格を上回る。|세계 가격이 무역이 없을 때의 가격을 웃돈다.|國際價格高於自給價格。',
      'Find the higher price.|高い価格を探す。|더 높은 가격을 찾는다.|找出較高價格。',
      'Read domestic supply and demand at that price.|その価格で国内供給量と需要量を読む。|그 가격에서 국내 공급량과 수요량을 읽는다.|讀出該價格下的本地供應量和需求量。',
      'Subtract demand from supply to find exports.|供給量から需要量を引いて輸出量を得る。|공급량에서 수요량을 빼 수출량을 구한다.|供應量減需求量即出口量。',
      'Domestic firms can sell the surplus abroad.|国内企業は余剰を海外で販売できる。|국내 기업은 초과 생산량을 해외에 판매할 수 있다.|本地企業可把剩餘產品銷往海外。',
      'What happens when the world price is below the no-trade price?|世界価格が自給時より低いとどうなるか。|세계 가격이 무역 전 가격보다 낮으면 어떻게 될까?|國際價格低於自給價格有何結果？',
      ['The country imports the excess of demand over supply.|需要が供給を上回る分を輸入する。|수요가 공급을 초과하는 양만큼 수입한다.|國家進口需求超過供應的數量。','The country exports the excess.|余剰分を輸出する。|초과분을 수출한다.|國家出口剩餘數量。','Domestic supply must become zero.|国内供給が必ずゼロになる。|국내 공급이 반드시 0이 된다.|本地供應必跌至零。','Imports equal domestic output.|輸入量は国内生産量に等しい。|수입량이 국내 생산량과 같다.|進口量等於本地產量。'],
      ['At the lower price, domestic demand exceeds domestic supply.|低価格では国内需要量が国内供給量を上回る。|낮은 가격에서는 국내 수요량이 공급량보다 크다.|價格較低時本地需求量大於供應量。','Exports arise when the world price is higher.|世界価格が高い場合に輸出が生じる。|세계 가격이 높을 때 수출이 발생한다.|國際價格較高才會有出口。','Some firms can still supply at the lower price.|低価格でも供給できる企業はある。|낮은 가격에서도 일부 기업은 공급한다.|部分企業仍能以較低價供貨。','Imports fill the shortfall between demand and domestic supply.|輸入は需要量と国内供給量の差を埋める。|수입은 수요량과 국내 공급량의 차이를 채운다.|進口量填補本地需求與供應之差。'],
      0, 'Explain why cheaper imports can benefit consumers but harm some domestic workers.', 'Distinguish purchasing power from adjustment costs.|購買力と調整費用を分ける。|구매력과 조정비용을 구분한다.|區分購買力及調整成本。',
      'The world price cuts consumers’ expenditure on a given bundle and expands choice. At this price domestic firms supply less, so demand for some workers falls. Retraining and job mobility affect how long that cost lasts.',
      ['Connect import price to consumer purchasing power.', 'Trace reduced output to demand for labour.', 'Identify a determinant of adjustment costs.']
    ]);

  topic('4.2', 'Trade protection|貿易保護|무역 보호|貿易保護', 'Who gains from an import tariff?|輸入関税で誰が得をするか。|수입 관세로 누가 이익을 얻을까?|誰受惠於進口關稅？', 'intervention',
    [['tariff','Tax on an import.|輸入品への税。|수입품에 매기는 세금.|進口貨品的稅項。'],['quota','Limit on the quantity imported.|輸入数量の上限。|수입량 상한.|進口數量上限。'],['subsidy','Government payment that lowers producers’ effective costs.|生産者の実質費用を下げる政府支払い。|생산자의 실질 비용을 낮추는 정부 지급금.|降低生產者實際成本的政府補助。']],
    [
      ['tariff-calculations',hl,'Tariff arithmetic|関税の計算|관세 계산|關稅計算',
        'Start at world price 4, domestic output 40 and sales 80. A tariff of 0.5 raises price to 4.5, output to 45 and reduces sales to 70. Imports fall from 40 to 25. Consumer expenditure changes from 320 to 315. Local sales receipts rise from 160 to 202.5 and foreign receipts fall from 160 to 100. Revenue to government = 25 × 0.5 = 12.5. Deadweight loss = (5 + 10) × 0.5 / 2 = 3.75.|世界価格4、国内生産40、販売80から始める。関税0.5で価格4.5、生産45、販売70。輸入は40から25へ。消費者支出320→315、国内売上160→202.5、海外売上160→100。政府収入25×0.5＝12.5。死荷重(5＋10)×0.5÷2＝3.75。|세계가격 4, 국내 생산 40, 판매 80에서 시작한다. 관세 0.5 후 가격 4.5, 생산 45, 판매 70이다. 수입은 40→25다. 소비지출 320→315, 국내 판매수입 160→202.5, 해외 판매수입 160→100이다. 정부 수입은 25×0.5=12.5, 자중손실은 (5+10)×0.5÷2=3.75이다.|國際價格4，初始本地產量40，銷量80。徵收0.5關稅後，價格4.5、產量45、銷量70。進口40→25。消費支出320→315，本地銷售收入160→202.5，外國收入160→100。政府收入25×0.5＝12.5。無謂損失(5＋10)×0.5÷2＝3.75。'],
      ['quota-calculations',hl,'Quota arithmetic|割当の計算|쿼터 계산|配額計算',
        'With a quota of 25, prices and quantities match the tariff example: price 4.5, output 45, sales 70. Consumers spend 315; local producers receive 202.5; exporters receive 25 × 4 = 100 if domestic license holders retain the rent. Rent = (4.5 − 4) × 25 = 12.5; domestic deadweight loss = 3.75. An auction can transfer the rent to government; foreign ownership can transfer it abroad.|割当25なら関税例と同じく価格4.5、生産45、販売70。消費者支出315、国内生産者受取202.5。国内免許保有者がレントを得るなら海外輸出者の受取は25×4＝100。レントは(4.5−4)×25＝12.5、国内死荷重3.75。競売で政府収入になり、外国保有なら海外に流れる。|쿼터가 25이면 관세 사례와 같이 가격 4.5, 생산 45, 판매 70이다. 소비자는 315를 지출하고 국내 생산자는 202.5를 받는다. 국내 면허 보유자가 지대를 가지면 해외 수출업자는 25×4=100을 받는다. 지대=(4.5−4)×25=12.5, 국내 자중손실=3.75이다. 경매 시 정부 수입이 되고 외국 소유 시 해외로 간다.|配額25時，價格4.5、產量45、銷量70，與關稅例相同。消費者支出315，本地生產者收入202.5。本地持牌者獲租值時，外國出口商收25×4＝100。租值＝(4.5−4)×25＝12.5，本地無謂損失3.75。拍賣可把租值交予政府，外國持牌則租值流出。'],
      ['subsidy-calculations',hl,'Production subsidy arithmetic|生産補助金の計算|생산 보조금 계산|生產補貼計算',
        'A subsidy of 0.5 per domestic unit leaves consumer price at 4 and sales at 80. Producers receive 4.5 and make 45. Imports fall from 40 to 35. Taxpayers fund 0.5 × 45 = 22.5. Local producers receive 4.5 × 45 = 202.5 including subsidy. Producer surplus increases by 0.5 × (40 + 45)/2 = 21.25. Net loss is 22.5 − 21.25 = 1.25. An export subsidy instead pays only for exported units.|国内生産1単位につき0.5を補助する。消費者価格4、販売80は同じ。生産者受取価格4.5、生産45。輸入40→35。税負担0.5×45＝22.5。国内生産者受取は補助込み4.5×45＝202.5。生産者余剰増加0.5×(40＋45)÷2＝21.25。純損失1.25。輸出補助は輸出分だけに支払う。|국내 생산 단위당 0.5를 지원한다. 소비자 가격 4, 판매량 80은 같다. 생산자 수취 가격 4.5, 생산량 45이다. 수입은 40→35이다. 재정비용은 0.5×45=22.5이다. 국내 생산자 수입은 보조금 포함 4.5×45=202.5이다. 생산자잉여는 0.5×(40+45)÷2=21.25만큼 늘어 순손실은 1.25이다. 수출 보조금은 수출 단위에만 지급한다.|每本地生產單位補貼0.5。消費價仍為4，銷量80。生產者實收價4.5，產量45。進口40→35。財政開支0.5×45＝22.5。本地生產者連補貼收入4.5×45＝202.5。生產者剩餘增加0.5×(40＋45)÷2＝21.25。淨損失1.25。出口補貼只按出口量支付。'],
      ['administration',common,'Administrative barriers|行政的障壁|행정적 장벽|行政壁壘',
        'Licensing, paperwork or special local tests can delay imports and raise their costs. Safety standards can serve a genuine public purpose. Disproportionate requirements can also shelter domestic suppliers from competition.|許可、書類、現地特有の検査は輸入を遅らせ、費用を増す。安全基準には正当な公共目的もあるが、過度な要件は国内供給者を競争から守る。|허가, 서류, 특수 현지 검사는 수입을 지연시키고 비용을 높일 수 있다. 안전기준은 정당한 공익 목적이 있을 수 있지만 과도한 기준은 국내 공급자를 경쟁에서 보호할 수 있다.|牌照、文件和獨有的本地測試可延誤進口及增加成本。安全標準可有合理公共目的，過度的規定亦可保護本地供應商免受競爭。']
    ]);

  topic('4.3', 'Arguments about trade protection|貿易保護の賛否|무역 보호 찬반|貿易保護的利弊', 'When might protection be justified?|保護が正当化されるのはいつか。|어떤 때에 무역 보호가 정당화될까?|甚麼情況下貿易保護有理據？', 'intervention',
    [['infant industry','New industry that may become competitive as it learns and expands.|学習と規模拡大で競争力を持ちうる新産業。|학습과 규모 확대를 통해 경쟁력을 갖출 수 있는 신생 산업.|可透過累積經驗及擴大規模而變得具競爭力的新興產業。'],['dumping','Selling exports below their normal value in the exporting market.|輸出品を輸出国での正常価額より安く販売すること。|수출국의 정상가격보다 낮게 수출품을 판매하는 일.|出口貨品以低於出口市場的正常價值出售。']],
    [
      ['protection-case',common,'Why protect?|保護する理由|보호하는 이유|保護理據',
        'An infant industry may need time to learn, reach scale and diversify an economy. A tariff may protect jobs temporarily, raise revenue or lower imports. Domestic capacity can matter for national security. Product or environmental rules can address health and ecological risks. Targeted remedies may counter dumping or subsidized competition if evidence establishes material harm.|幼稚産業は学習、規模拡大、経済多角化に時間が必要なことがある。関税は一時的な雇用保護、歳入、輸入削減につながりうる。安全保障には国内供給能力が重要な場合がある。製品・環境基準は健康や環境リスクに対応できる。実質的損害の証拠があれば、ダンピングや補助金による競争には対象を絞った措置がありうる。|유치산업은 학습, 규모 확대, 경제 다각화에 시간이 필요할 수 있다. 관세는 일시적으로 일자리를 지키고 세수를 늘리거나 수입을 줄일 수 있다. 국내 생산 능력은 안보에 중요할 수 있다. 제품·환경 기준은 건강·생태 위험을 줄일 수 있다. 실질 피해가 입증되면 덤핑이나 보조금 경쟁을 표적 조치로 완화할 수 있다.|幼稚產業可能需要時間學習、擴大規模及帶動多元化。關稅可短暫保職、增加稅收或減少進口。國家安全或依賴本地產能。產品或環境規管可應對健康和生態風險。有實質損害證據時，可用針對性措施應對傾銷或補貼競爭。'],
      ['costs',common,'Costs at home and abroad|国内外への費用|국내외 비용|本地及海外的代價',
       'Consumers pay more and face less choice. Import-using firms face higher input costs and weaker export competitiveness. Shelter weakens efficiency incentives and redirects resources toward higher-cost producers. Trading partners may retaliate, cutting exports and offsetting any current-account improvement.|消費者の価格が上がり、選択肢が減る。輸入投入物を使う企業は費用が増え、輸出競争力を失う。保護は効率化の動機を弱め、高費用の企業へ資源を移す。相手国の報復で輸出が減り、経常収支改善が相殺されうる。|소비자 가격은 오르고 선택지는 줄어든다. 수입 투입물을 쓰는 기업의 비용은 오르고 수출 경쟁력은 약해진다. 보호는 효율화 유인을 줄이고 고비용 기업으로 자원을 이동시킨다. 교역국의 보복은 수출을 줄여 경상수지 개선을 상쇄할 수 있다.|消費者面對較高價格和較少選擇。使用進口投入的企業成本上升，出口競爭力下降。保護削弱效率誘因並將資源轉往高成本生產者。貿易伙伴的報復可削弱出口，抵銷經常帳改善。'],
      ['decision',common,'Make a conditional judgement|条件付きで判断する|조건부 판단하기|作有條件判斷',
       'Compare the likely learning and employment gains with consumer costs, retaliation and alternative policies. If skills are the constraint, temporary training support may work more directly than a tariff. Require measurable productivity gains and a review date before extending support.|学習・雇用の利益を消費者費用、報復、別政策と比較する。技能不足が制約なら、一時的な訓練支援が関税より直接的。延長前に生産性改善の指標と見直し期限を設ける。|학습·고용 이익과 소비자 비용, 보복, 대안 정책을 비교한다. 기술 부족이 문제라면 일시적 훈련 지원이 관세보다 직접적이다. 지원 연장 전에 생산성 지표와 검토 기한을 정한다.|比較學習和就業利益、消費者成本、報復及其他政策。若關鍵是技能不足，短期培訓資助或比關稅直接。延長支援前定出可量度的生產力目標及檢討日期。']
    ]);

  topic('4.4','Economic integration|経済統合|경제 통합|經濟一體化','How far can economies integrate?|経済はどこまで統合できるか。|경제는 얼마나 깊게 통합할 수 있을까?|經濟體可一體化到甚麼程度？','interdependence',
    [['customs union','A free trade area with a common external tariff.|域外に共通関税を設ける自由貿易地域。|공동 역외 관세를 적용하는 자유무역지대.|對外實施共同關稅的自由貿易區。'],['monetary union','Members share a currency and monetary policy.|加盟国が通貨と金融政策を共有する。|회원국이 통화와 통화정책을 공유한다.|成員共享貨幣及貨幣政策。']],
    [
      ['agreements',common,'Agreements and blocs|協定と経済圏|협정과 경제 블록|協議及貿易集團',
       'Bilateral agreements involve two parties; regional agreements link a group of economies, and multilateral agreements involve many parties. A free trade area removes internal barriers while each member sets its own external tariffs. A customs union shares external tariffs. A common market also allows free movement of factors such as labour and capital.|二国間協定は二者間、地域協定は経済圏内、多国間協定は多数の当事者間。自由貿易地域は域内障壁を撤廃し、対外関税は各国が決める。関税同盟は対外関税を共通化し、共同市場は労働や資本などの生産要素も自由に移動させる。|양자 협정은 두 당사자, 지역 협정은 지역 경제 집단, 다자 협정은 다수 당사자를 연결한다. 자유무역지대는 내부 장벽을 없애고 역외관세는 각국이 결정한다. 관세동맹은 역외관세를 공유한다. 공동시장은 노동·자본 등 생산요소도 자유롭게 이동한다.|雙邊協議有兩方，區域協議連結一組經濟體，多邊協議有多方參與。自由貿易區取消區內壁壘，各自訂對外關稅。關稅同盟共享對外關稅。共同市場亦讓勞工和資本等生產要素自由流動。'],
      ['effects',common,'Benefits and trade-offs|利益と代償|이익과 비용|好處及取捨',
       'Access to a larger market can increase scale, competition and job opportunities. Bargaining as a bloc can increase leverage, and institutions can deepen cooperation. Joint rules constrain national choices. Preferential deals can complicate wider agreements and some industries face adjustment costs.|市場拡大で規模、競争、雇用機会が増える。共同交渉で影響力が強まり、共通制度は協力を深める。一方で、共通ルールは国の選択を制約し、優遇協定がより広い交渉を複雑にする。調整費用を負う産業もある。|더 큰 시장은 규모, 경쟁, 일자리 기회를 늘릴 수 있다. 공동 협상은 영향력을, 공동 기구는 협력을 강화할 수 있다. 공동 규칙은 국가 선택을 제한한다. 특혜 협정은 더 넓은 협정을 어렵게 할 수 있고 일부 산업은 조정비용을 부담한다.|較大市場可提升規模、競爭和就業機會。集體談判可提高籌碼，共同制度可深化合作。共同規則限制國家選擇。優惠協定可令更廣泛談判複雜，部分產業要承擔調整成本。'],
      ['trade-effects-hl',hl,'Trade creation and diversion|貿易創出と貿易転換|무역 창출과 전환|貿易創造及轉移',
       'If a partner supplies at 7 instead of inefficient domestic output costing 10, productive resources are saved: trade creation. If outside suppliers cost 5 but face a tariff of 3, tariff-free partner output costing 7 displaces them: trade diversion. Consumers pay 7 instead of 8, but the government loses 3 per displaced imported unit and production shifts to a supplier with higher real cost. Net welfare depends on the balance of effects.|費用10の国内生産が費用7の加盟国輸入で置き換わると資源を節約する。これが貿易創出。域外国の費用5に関税3、加盟国の費用7に関税なしなら、より低費用の域外供給が置き換わる。これが貿易転換。消費者価格は8から7に下がるが、政府は置換分1単位当たり3を失い、実費が高い供給源に移る。純厚生効果は全体で判断する。|비용 10의 국내 생산이 비용 7의 회원국 수입으로 대체되면 자원이 절약된다. 이것이 무역 창출이다. 비용 5인 역외 공급자에는 관세 3, 비용 7인 회원국에는 무관세라면 더 저렴한 역외 생산이 대체된다. 이것이 무역 전환이다. 소비자는 8 대신 7을 내지만 정부는 대체된 수입 단위마다 3을 잃고 실제 비용은 높아진다. 순후생은 종합 효과에 달렸다.|成本10的本地生產由成本7的成員進口取代，節省資源，屬貿易創造。若成本5的非成員貨要付關稅3，成本7的成員貨免稅，較便宜的非成員貨被取代，屬貿易轉移。消費價8降至7，但政府每被取代一單位少收3，生產轉往實際成本較高的供應商。淨福利視乎各項影響。'],
      ['currency-union',common,'A shared currency|共通通貨|공동 통화|共同貨幣',
       'In a monetary union, a common central bank sets monetary policy for countries sharing a currency.|通貨同盟では共通通貨を使う国々の金融政策を共通中央銀行が決める。|통화동맹에서 공동 중앙은행이 같은 통화를 쓰는 국가의 통화정책을 결정한다.|在貨幣聯盟中，共同中央銀行為共享貨幣的國家制定貨幣政策。'],
      ['currency-union-hl',hl,'Monetary union trade-offs|通貨同盟の得失|통화동맹의 득실|貨幣聯盟的取捨',
       'A common currency removes internal exchange-rate risk and conversion costs, and makes price comparison easier. Members give up national interest rates and currency depreciation. A member with a local recession needs other adjustments such as labour mobility or fiscal support.|共通通貨は域内為替リスクと両替費用をなくし、価格比較を容易にする。各国独自の金利や通貨下落による調整は失う。国別の景気後退には労働移動や財政支援などが必要になる。|공동 통화는 역내 환위험과 환전 비용을 없애고 가격 비교를 쉽게 한다. 각국의 금리와 통화가치 하락을 통한 조정은 포기한다. 특정 회원국의 침체에는 노동 이동이나 재정 지원이 필요하다.|共同貨幣消除區內匯率風險及兌換成本，方便比較價格。成員失去獨立利率和貨幣貶值的選項。個別成員衰退時，要靠勞工流動或財政支援等途徑調整。'],
      ['wto',common,'The World Trade Organization|世界貿易機関|세계무역기구|世界貿易組織',
       'The WTO administers negotiated trade rules, provides a negotiating forum and handles disputes. Agriculture subsidies and differing services regulations are hard to reconcile. Economies with smaller negotiating teams or markets can have less influence.|WTOは合意した貿易ルールを運用し、交渉の場を提供し、紛争を扱う。農業補助金やサービス規制の差は調整が難しい。交渉チームや市場が小さな経済は影響力が弱くなりうる。|WTO는 합의된 무역규칙을 운영하고 협상의 장을 제공하며 분쟁을 다룬다. 농업 보조금과 서비스 규제의 차이는 조정하기 어렵다. 협상 인력이나 시장이 작은 경제의 영향력은 약할 수 있다.|世貿組織執行議定的貿易規則、提供談判平台及處理爭端。農業補貼和不同服務規例難以協調。談判團隊或市場規模較小的經濟體影響力可能較弱。']
    ]);

  topic('4.5','Exchange rates|為替レート|환율|匯率','What makes a currency more expensive?|通貨の価値はなぜ上がるか。|통화가치는 무엇 때문에 오를까?|甚麼令一種貨幣升值？','change',
    [['exchange rate','Price of one currency in another currency.|別の通貨で表した一通貨の価格。|다른 통화로 표시한 한 통화의 가격.|以另一種貨幣表示一種貨幣的價格。'],['appreciation','A rise in a currency’s value under a floating or managed rate.|変動・管理相場での通貨価値の上昇。|변동 또는 관리 환율에서 통화가치 상승.|浮動或管理匯率下貨幣價值上升。']],
    [
      ['exchange-calculations',common,'Converting and comparing rates|換算と変化率|환산과 변화율|換算及變動率',
       'At 0.80 USD per local dollar, 50 local dollars cost 50 × 0.80 = USD 40; USD 40 costs 40 ÷ 0.80 = 50 local dollars. If the quote rises from 0.80 to 0.88, the local currency appreciates by (0.88 − 0.80) ÷ 0.80 × 100 = 10%. Its inverse quote does not change by the same percentage.|現地通貨1＝0.80米ドルなら、現地通貨50×0.80＝40米ドル。逆は40÷0.80＝現地通貨50。0.80から0.88へ上昇すると現地通貨の上昇率は(0.88−0.80)÷0.80×100＝10%。逆数の相場は同じ割合では変化しない。|현지 통화 1=0.80 USD일 때 50×0.80=40 USD이고 역으로 40÷0.80=현지 통화 50이다. 0.80에서 0.88로 오르면 현지 통화는 (0.88−0.80)÷0.80×100=10% 절상된다. 역환율의 변화율은 같지 않다.|每本地元兌0.80美元時，本地50元＝50×0.80＝40美元，40美元＝40÷0.80＝本地50元。若報價由0.80升至0.88，本地貨幣升值(0.88−0.80)÷0.80×100＝10%。倒數報價的變動百分率不同。'],
      ['drivers',common,'Why currency curves shift|通貨の需給が動く理由|통화 수요·공급이 이동하는 이유|貨幣供求曲線為何移動',
       'Export buyers, inward investment (direct or portfolio) and inward remittances can increase demand for local currency. Imports, outward investment and outward remittances can increase its supply. Higher relative interest rates and expected appreciation can draw funds in. Higher relative inflation can weaken export demand. Faster domestic growth can increase imports but also attract investment. Central banks can buy or sell domestic currency. Effects depend on which flows dominate.|輸出品購入、対内直接・証券投資、海外からの送金は自国通貨需要を増やす。輸入、対外投資、国外送金は供給を増やす。相対金利の上昇や通貨高予想は資金流入を促す。相対インフレ上昇は輸出需要を弱めうる。国内成長は輸入を増やす一方、投資も呼び込む。中央銀行も自国通貨を売買できる。結果はどの流れが強いかによる。|수출 구매, 국내 유입 직접·증권투자, 해외 송금 유입은 자국 통화 수요를 높인다. 수입, 해외 투자, 송금 유출은 공급을 높인다. 높은 상대금리와 절상 기대는 자금 유입을 부른다. 높은 상대 인플레이션은 수출 수요를 약화할 수 있다. 빠른 국내 성장은 수입과 투자 유입을 모두 늘릴 수 있다. 중앙은행도 자국 통화를 매매할 수 있다. 우세한 흐름이 결과를 결정한다.|外國買家、流入的直接或證券投資和匯款可增加本幣需求。進口、海外投資和匯款流出可增加本幣供應。較高相對利率或升值預期可吸引資金流入。較高相對通脹可削弱出口需求。較快本地增長可增加進口，亦可吸引外資。央行可買賣本幣。結果取決於主要資金流。'],
      ['regimes',hl,'Choosing a regime|為替制度を選ぶ|환율 제도 선택|選擇匯率制度',
       'A credible peg reduces currency uncertainty and can anchor inflation expectations. Intervention uses reserves and a peg with open capital markets limits independent rate policy. A float lets the exchange rate absorb external shocks and allows more policy autonomy, but sudden currency moves raise uncertainty, import costs or foreign-debt burdens. Official lowering or raising of a fixed parity is devaluation or revaluation.|信頼できるペッグは為替不確実性を減らし、物価予想を安定させうる。介入には外貨準備が必要で、資本移動が自由なら独立した金利政策は制約される。変動相場は対外ショックを吸収し政策の自由度を高めるが、急変は不確実性、輸入費用、外貨債務負担を増やしうる。固定平価を公式に下げるのが切下げ、上げるのが切上げ。|신뢰할 만한 고정환율은 불확실성을 줄이고 물가 기대를 안정시킨다. 개입에는 외환보유액이 필요하고 자유로운 자본 이동하에서는 독립적 금리정책이 제한된다. 변동환율은 충격을 흡수하고 정책 자율성을 높이지만 급변은 불확실성·수입비용·외화부채 부담을 높일 수 있다. 고정 기준을 공식적으로 내리거나 올리는 것이 평가절하·평가절상이다.|可信的掛鈎可減少匯率不確定性及穩定通脹預期。干預須用儲備，資金自由流動時亦限制獨立利率。浮動匯率可吸收外部衝擊並保留政策自主，但急變可增加不確定性、進口成本或外債負擔。官方降低或提高固定平價，分別為官方貶值或官方升值。']
    ]);

  topic('4.6','Balance of payments|国際収支|국제수지|國際收支','How does international spending connect to financing?|国際支出と資金調達はどう結び付くか。|국제 지출과 자금 조달은 어떻게 연결될까?|跨境支出與融資有何關係？','interdependence',
    [['current account','Balances for goods, services, primary income and secondary income.|財、サービス、第一次所得、第二次所得の収支。|상품, 서비스, 본원소득, 이전소득의 수지.|貨物、服務、初次收入及二次收入的收支。'],['financial account','Transactions in external financial assets and liabilities.|対外金融資産・負債の取引。|대외 금융 자산·부채 거래.|對外金融資產和負債交易。']],
    [
      ['accounts',common,'Three accounts, paired entries|三つの勘定と複式記録|세 계정과 복식 기록|三類帳目及複式記帳',
       'The current account records goods, services, primary income (wages and investment income) and secondary income (current transfers). The capital account records capital transfers and non-produced non-financial assets such as rights to natural resources. The financial account covers FDI, portfolio assets, loans and reserves. Exports are credits and imports debits. Each transaction has an offsetting entry: a sale to a foreign buyer can generate an increase in a bank deposit claim. Measured accounts can differ from exact balance due to errors and omissions.|経常収支は財・サービス、第一次所得（賃金・投資所得）、第二次所得（経常移転）を記録する。資本勘定は資本移転や天然資源利用権など非生産非金融資産を扱う。金融勘定は直接投資、証券、貸付、準備資産を扱う。輸出は貸方、輸入は借方。全取引に相手記入があり、海外への販売は預金債権の増加を伴いうる。統計上は誤差脱漏が生じる。|경상계정은 상품·서비스, 본원소득(임금·투자소득), 이전소득(경상이전)을 기록한다. 자본계정에는 자본 이전과 천연자원 이용권 같은 비생산 비금융자산이 들어간다. 금융계정은 직접투자, 증권, 대출, 준비자산을 다룬다. 수출은 대변, 수입은 차변이다. 각 거래에는 대응 기록이 있다. 해외 판매에 은행 예금 채권 증가가 대응할 수 있다. 실제 통계에는 오차와 누락이 생긴다.|經常帳記錄貨物、服務、初次收入（工資和投資收入）及二次收入（經常轉移）。資本帳記錄資本轉移和自然資源使用權等非生產非金融資產。金融帳包括直接投資、證券、貸款及儲備。出口入貸方、進口入借方。每項交易有相抵記錄，例如對外銷售可增加銀行存款債權。實際統計或有誤差與遺漏。'],
      ['balance-calculations',common,'Calculate a missing entry|不足項目を計算する|누락 항목 계산하기|計算遺漏項目',
       'Use a net inflow-positive convention for finance. Goods 70 − 100 = −30, services +12, primary income −5 and secondary income +3 give current account −20. Capital account +2 and no errors imply financial inflow +18: −20 + 2 + 18 = 0. If inward direct investment is 25, other financial entries net to 18 − 25 = −7. Official tables may present finance as acquisition of assets less incurrence of liabilities, reversing this net sign.|金融純流入を正とする。財70−100＝−30、サービス＋12、第一次所得−5、第二次所得＋3なら経常収支−20。資本収支＋2、誤差なしなら金融純流入＋18で−20＋2＋18＝0。対内直接投資25ならその他は18−25＝−7。公表統計が資産取得引く負債発生で表す場合は符号が逆になる。|금융 순유입을 양으로 표시한다. 상품 70−100=−30, 서비스 +12, 본원소득 −5, 이전소득 +3이면 경상수지는 −20이다. 자본수지 +2, 오차가 없으면 금융 순유입은 +18이다. −20+2+18=0이다. 직접투자 유입이 25이면 나머지 금융 항목은 18−25=−7이다. 공식 통계가 자산 취득에서 부채 발생을 빼면 순부호가 반대이다.|金融帳以淨流入為正。貨物70−100＝−30，服務＋12、初次收入−5、二次收入＋3，經常帳為−20。資本帳＋2及零誤差下，金融淨流入＋18，因−20＋2＋18＝0。若直接投資流入25，其餘為18−25＝−7。官方表若用資產淨取得減負債淨發生，淨額符號相反。'],
      ['financial-rate',hl,'Financial flows and exchange rates|資金移動と為替|금융 흐름과 환율|資金流動及匯率',
       'Higher relative returns can attract foreigners buying local assets, raising demand for local currency. Domestic investors acquiring foreign assets supply local currency. Large changes in risk perceptions can reverse these flows quickly.|相対収益率が上がると外国人が国内資産を買い、自国通貨需要が増える。国内投資家が海外資産を買うと自国通貨供給が増える。リスク評価が大きく変わると流れは急に逆転しうる。|상대 수익률이 높아지면 외국인의 국내 자산 매입이 늘어 자국 통화 수요가 높아진다. 국내 투자자의 해외 자산 매입은 자국 통화 공급을 늘린다. 위험 인식이 바뀌면 흐름이 빠르게 뒤집힐 수 있다.|較高相對回報可吸引外國人買本地資產，增加本幣需求。本地投資者買外國資產會供應本幣。風險看法大變可迅速逆轉資金流。'],
      ['imbalances',hl,'Persistent deficits and surpluses|持続する赤字と黒字|지속적인 적자와 흑자|持續赤字及盈餘',
       'A deficit may finance productive investment and growth, or reflect high consumption and dependence on foreign debt or ownership. Funding stress can depress the currency, raise rates, weaken creditworthiness and narrow policy options. A surplus can support exporting jobs and investment income but may reflect weak domestic consumption or investment. Appreciation can limit inflation and future export competitiveness. Reserve accumulation can ease appreciation but may raise demand and inflation unless sterilized.|赤字は生産的投資と成長を支える場合も、過剰消費や対外債務・外国所有への依存を示す場合もある。資金難は通貨下落、金利上昇、信用低下、政策制約を招く。黒字は輸出雇用と投資所得を支える一方、弱い国内消費・投資を反映しうる。通貨高は物価を抑えるが輸出競争力を弱める。外貨準備の積み増しは通貨高を抑えるが、不胎化しないと需要と物価が上がりうる。|적자는 생산적 투자와 성장을 지원하거나 높은 소비와 외채·외국 소유 의존을 반영한다. 자금 압박은 통화가치를 낮추고 금리를 올리며 신용도와 정책 여력을 약화할 수 있다. 흑자는 수출 고용과 투자소득을 돕지만 내수·투자 부진을 나타낼 수 있다. 절상은 물가를 안정시키지만 수출 경쟁력을 약화한다. 외환보유액 축적은 절상을 완화하지만 불태화하지 않으면 수요와 물가를 높일 수 있다.|赤字可資助生產性投資和增長，亦可反映消費過高或依賴外債與外資持有。融資緊張可令本幣下跌、利率上升、信譽和政策空間縮窄。盈餘可支持出口就業及投資收入，但亦可反映本地消費和投資疲弱。升值可抑制通脹及削弱未來出口競爭力。累積儲備可減升值壓力，但若不沖銷可推高需求和通脹。'],
      ['correction',hl,'Correcting a deficit|赤字の調整|적자 조정|糾正赤字',
       'Expenditure switching through depreciation can redirect demand toward domestic output if trade volumes react strongly enough. Expenditure reduction through tighter demand policy can cut imports but raise unemployment. Supply reforms improve quality or lower costs over time but can be slow and expensive. The right mix depends on the cause of the deficit and spare capacity.|通貨下落で支出を国内生産へ振り替える効果は貿易量の反応次第。需要抑制は輸入を減らせるが失業を増やすことがある。供給改革は品質改善や費用削減につながるが、時間と費用がかかる。組合せは赤字原因と余剰能力で決める。|통화가치 하락을 통한 지출 전환은 교역량의 반응이 충분할 때 국내 생산으로 수요를 돌린다. 긴축을 통한 지출 감소는 수입을 줄이지만 실업을 늘릴 수 있다. 공급 개혁은 품질을 높이거나 비용을 낮추지만 오래 걸리고 비쌀 수 있다. 적자 원인과 유휴 생산능력에 따라 정책을 조합한다.|透過貶值轉移支出，在貿易量反應足夠時可把需求轉往本地產品。緊縮政策削減支出可減入口但或增失業。供應改革可長遠提高質素及降低成本，但需時且昂貴。政策配合視乎赤字成因及閒置產能。']
    ]);

  topic('4.7','Sustainable development|持続可能な開発|지속가능발전|可持續發展','Can welfare improve without reducing future options?|将来の選択肢を減らさず福祉を高められるか。|미래의 선택지를 줄이지 않고 후생을 높일 수 있을까?|能否在保留後代選擇的同時提升福祉？','sustainability',
    [['sustainable development','Meeting current needs while preserving future generations’ capacity to meet theirs.|将来世代の必要を満たす力を保ちながら、現世代の必要を満たすこと。|미래 세대가 필요를 충족할 능력을 보전하며 현재 필요를 충족하는 발전.|滿足當代需要，同時保留後代滿足自身需要的能力。']],
    [
      ['sustainability',common,'Development across generations|世代を超えた開発|세대를 아우르는 발전|跨世代的發展',
       'Economic activity can improve current welfare while eroding forests, soils or climate stability. Sustainable development considers long-run productive capacity and environmental and social costs as well as current incomes.|経済活動は現在の福祉を高めながら森林、土壌、気候の安定を損ないうる。持続可能な開発は現在の所得に加え、長期生産能力と環境・社会費用を考える。|경제활동은 현재 후생을 높이면서 숲, 토양, 기후 안정을 해칠 수 있다. 지속가능발전은 현재 소득과 함께 장기 생산능력, 환경·사회 비용을 살핀다.|經濟活動可提升當代福祉，同時損耗森林、土壤或氣候穩定。可持續發展兼顧當代收入、長期生產能力及環境社會成本。'],
      ['goals',common,'The 17 Sustainable Development Goals|17の持続可能な開発目標|17개 지속가능발전목표|17項可持續發展目標',
       'The UN 2030 Agenda defines 17 linked goals with targets and indicators. Clean energy (Goal 7) can improve health (Goal 3) and support work (Goal 8), while affordability affects access. Track separate measures and test trade-offs. Progress in one goal can assist others without guaranteeing it.|国連2030アジェンダは指標と具体的目標を伴う17の目標からなる。クリーンエネルギー（7）は健康（3）や仕事（8）に役立つ一方、価格が利用しやすさを左右する。指標ごとに追跡し、利害を点検する。一つの進展が他も自動的に進めるわけではない。|유엔 2030 의제는 세부목표와 지표를 갖춘 17개 연계 목표를 정한다. 청정에너지(7)는 건강(3)과 일자리(8)에 도움이 되며 비용이 접근성을 좌우한다. 지표를 따로 추적하고 상충을 살핀다. 한 목표의 진전이 다른 목표를 자동으로 보장하지 않는다.|聯合國2030議程設17個互相關聯的目標，並有細分指標。潔淨能源（目標7）可改善健康（3）和支持工作（8），價格影響能否使用。逐項追蹤指標並檢視取捨。一項進展有機會幫助其他目標。'],
      ['poverty-sustainability',hl,'Poverty and environmental vulnerability|貧困と環境脆弱性|빈곤과 환경 취약성|貧窮與環境脆弱性',
       'Poor households may lack credit or clean fuel and rely on harvesting forests today. Degraded land and floods can then reduce yields and income, deepening poverty. Secure rights, affordable clean energy or risk protection can loosen both constraints.|貧困世帯は融資やクリーン燃料にアクセスできず、今ある森林採取に頼る場合がある。土地劣化や洪水は収穫と所得を下げ、貧困を深める。安定した権利、手頃な燃料、リスク対策は双方の制約を緩めうる。|빈곤 가구는 신용이나 청정 연료에 접근하지 못해 당장 숲 채취에 의존할 수 있다. 토지 황폐화와 홍수는 수확과 소득을 낮춰 빈곤을 심화한다. 안정된 권리, 저렴한 청정에너지, 위험 보장이 두 제약을 완화할 수 있다.|貧窮家庭或缺貸款及潔淨燃料，只能依靠即時採伐。土地退化及水災可減少收成及收入，加深貧窮。穩定權利、可負擔的潔淨能源或風險保障可同時減低兩種限制。']
    ]);

  topic('4.8','Measuring development|開発の測定|발전 측정|量度發展','Can one number capture development?|一つの数字で開発は測れるか。|숫자 하나로 발전을 측정할 수 있을까?|一個數字能反映發展嗎？','economic well-being',
    [['PPP','A conversion that adjusts for differences in what a currency can buy.|通貨で買える量の差を調整する換算。|통화의 구매력 차이를 조정하는 환산.|調整貨幣購買力差異的換算。'],['HDI','Composite of longevity, education and income indices.|寿命、教育、所得の複合指数。|수명·교육·소득 지수를 결합한 지표.|結合壽命、教育和收入的綜合指數。']],
    [
      ['dimensions',common,'Output and people’s lives|生産と暮らし|생산과 삶|產出及生活',
       'Growth means higher real output; development means improvements in well-being and opportunities, including health, learning, security, rights and living conditions.|成長は実質生産の増加。開発は健康、学習、安全、権利、生活条件など福祉と機会の改善。|성장은 실질 생산의 증가이고 발전은 건강, 학습, 안전, 권리, 생활 조건 등 후생과 기회의 개선이다.|增長是實質產出上升；發展包括健康、教育、安全、權利及生活條件等福祉和機會的改善。'],
      ['single',common,'Single indicators|単一指標|단일 지표|單項指標',
       'Real income per person at PPP adjusts for prices and population but hides distribution. Life expectancy measures longevity; years of schooling give a quantity of schooling; the Gini summarizes distribution. Electricity access measures basic infrastructure, and carbon emissions can reveal environmental costs.|購買力平価の一人当たり実質所得は価格と人口を調整するが分配を隠す。平均寿命は長寿、就学年数は教育量、ジニ係数は分配を示す。電力利用率は基礎インフラ、炭素排出量は環境費用を示しうる。|구매력평가 기준 실질 1인당 소득은 가격과 인구를 조정하나 분배를 숨긴다. 기대수명은 수명, 취학연수는 교육량, 지니계수는 분배를 보여준다. 전력 접근은 기반시설을, 탄소 배출은 환경 비용을 보여줄 수 있다.|購買力平價人均實質收入調整價格及人口，但隱藏分配。預期壽命反映長壽，受教育年數反映數量，堅尼系數概括分配。用電普及反映基建，碳排放可顯示環境代價。'],
      ['composite',common,'Composite indicators|複合指標|복합 지표|綜合指標',
       'HDI combines health, schooling and GNI per person at PPP. IHDI discounts those achievements by inequality in each dimension. GII reflects gender disparities in reproductive health, empowerment and work participation. The Happy Planet Index relates long, satisfying lives to ecological resource use.|HDIは健康・就学・購買力平価一人当たりGNIを組み合わせる。IHDIは各面の不平等で成果を割り引く。GIIは生殖健康、エンパワーメント、労働参加の男女格差を示す。地球幸福度指数は長く満足できる生活と資源消費を関連付ける。|HDI는 건강, 교육, 구매력평가 기준 1인당 GNI를 결합한다. IHDI는 각 차원의 불평등만큼 성과를 할인한다. GII는 생식건강, 권한, 노동참여의 성별 격차를 반영한다. 행복지구지수는 길고 만족스러운 삶을 생태 자원 사용과 연결한다.|HDI結合健康、教育及購買力平價人均國民總收入。IHDI按各層面的不平等扣減成果。GII反映生殖健康、賦權和勞動參與的性別差距。快樂地球指數把長壽及生活滿足感與生態資源使用相聯。'],
      ['measurement',common,'Judge what the measure misses|指標の限界を判断する|지표가 놓치는 것|評估指標的遺漏',
       'Single indicators are transparent but narrow. Composite scores aid comparison but embody weighting choices and can hide gaps or omitted dimensions. Check survey comparability and data quality. Growth can finance schooling and healthcare when institutions and distribution channel gains to people. Pollution, exclusion or weak public services can break that link.|単一指標は明快だが狭い。複合指標は比較しやすいが重み付けの選択を含み、格差や欠けた側面を隠す。調査の比較可能性と質を確かめる。制度と分配で成長利益が人々に届けば教育・医療を支えられる。汚染、排除、弱い公共サービスはこの連鎖を断つ。|단일 지표는 투명하나 좁다. 복합 점수는 비교에 유용하지만 가중치 결정을 포함하고 격차와 빠진 차원을 가릴 수 있다. 조사 비교 가능성과 품질을 확인한다. 제도와 분배를 통해 성장의 과실이 사람에게 가면 교육·의료 재원이 된다. 오염, 배제, 취약한 공공서비스는 연결을 끊을 수 있다.|單項指標易明但狹窄。綜合分數方便比較，卻涉及權重取捨，可掩蓋差距和遺漏。須檢查調查可比性及數據質素。若制度與分配把增長得益帶給市民，便可資助教育和醫療。污染、排斥或薄弱公共服務可打斷這關係。']
    ]);

  topic('4.9','Barriers to development|開発を妨げる要因|발전의 장벽|發展障礙','What keeps poverty self-reinforcing?|貧困が連鎖するのはなぜか。|왜 빈곤은 스스로 강화될까?|甚麼令貧窮自我延續？','equity',
    [['poverty trap','A feedback loop that prevents escape from low income.|低所得からの脱却を妨げる悪循環。|저소득에서 벗어나기 어렵게 하는 순환 구조.|阻礙脫離低收入的回饋循環。'],['capital flight','Rapid movement of funds abroad, often during uncertainty.|不確実性などを背景とした急激な資金流出。|불확실성 등으로 자금이 급히 해외로 빠져나가는 현상.|通常在不確定時資金迅速流往海外。']],
    [
      ['economic',common,'Economic and geographic constraints|経済的・地理的制約|경제·지리적 제약|經濟及地理限制',
       'Inequality can block access to skills, technology and credit. Weak roads, power, health or education lower productivity. Dependence on commodities exposes earnings to price shocks; trade barriers and distance restrict market access. Informal firms may lack enforceable credit and protection. Capital flight and debt service drain finance. Geography and disease can raise transport and health costs.|格差は技能、技術、融資へのアクセスを妨げる。道路、電力、保健、教育の不足は生産性を下げる。一次産品依存は価格変動に弱く、貿易障壁や遠距離は市場へのアクセスを制限する。非公式企業は契約や保護を使いにくい。資本逃避と債務返済は資金を減らす。地理と疾病は輸送・保健費を高めうる。|불평등은 기술, 교육, 신용 접근을 막을 수 있다. 도로·전력·보건·교육이 부족하면 생산성이 낮다. 원자재 의존은 수입을 가격 충격에 노출한다. 장벽과 거리는 시장 접근을 제한한다. 비공식 기업은 신용과 법적 보호를 얻기 어렵다. 자본도피와 부채 상환은 자금을 줄인다. 지리와 질병은 운송비와 의료비를 높인다.|不平等可限制技能、科技和信貸。道路、電力、醫療及教育不足會降低生產力。依賴初級商品易受價格衝擊。貿易壁壘和距離限制市場。非正規企業難享信貸和法律保障。資金外逃及償債耗資。地理和疾病可增加運輸及醫療成本。'],
      ['institutions',common,'Institutions and power|制度と権力|제도와 권력|制度與權力',
       'Weak courts and insecure property rights deter investment and reduce usable collateral. Weak banking blocks savings and lending; weak tax collection limits services. Corruption diverts resources. Sex discrimination and unequal political power limit opportunities and can distort budgets toward powerful groups.|裁判制度や財産権が弱いと投資や担保利用が難しい。銀行の弱さは貯蓄と融資を、徴税の弱さは公共サービスを制約する。汚職は資源を流用する。性差別と不均等な政治権力は機会を狭め、予算を有力集団に偏らせる。|법원이 약하고 재산권이 불안하면 투자와 담보 사용이 어렵다. 취약한 은행은 저축과 대출을, 취약한 징세는 공공서비스를 제약한다. 부패는 자원을 유용한다. 성차별과 정치권력 불균형은 기회를 좁히고 예산을 힘 있는 집단에 편중시킬 수 있다.|法院及產權薄弱阻礙投資和抵押。銀行薄弱限制儲蓄和信貸，徵稅薄弱限制公共服務。貪污挪用資源。性別歧視及政治權力不均限制機會，也可令預算偏袒強勢群體。'],
      ['significance',common,'Rank the constraints|制約の優先順位|제약의 우선순위|排列障礙的優先次序',
       'A landlocked economy with high transport costs may value regional corridors most. Where corruption or unequal land rights blocks investment, a new road alone may do little. Diagnose the binding constraint, then check complementarities and borrowing costs.|内陸国で輸送費が高ければ地域交通網が重要かもしれない。汚職や不平等な土地権利が投資を妨げる場合、道路だけでは効果が小さい。最も強い制約を見極め、補完策と借入費用を確認する。|운송비가 높은 내륙국은 지역 교통망이 가장 중요할 수 있다. 부패나 불평등한 토지권이 투자를 막는다면 도로만으로는 효과가 작다. 가장 강한 제약을 진단하고 보완 정책과 차입 비용을 살핀다.|運輸成本高的內陸國可能先需區域交通網。若貪污或不平等地權阻礙投資，單建道路作用有限。先診斷關鍵制約，再檢視配套及借貸成本。']
    ]);

  topic('4.10','Strategies for growth and development|成長と開発の戦略|성장과 발전 전략|增長及發展策略','Which strategy unlocks lasting improvements?|どの戦略が持続的な改善を生むか。|어떤 전략이 지속적인 개선을 이끌까?|甚麼策略帶來持久改善？','intervention',
    [['import substitution','Replacing imports with domestic production, often encouraged by protection.|保護などにより輸入品を国内生産で代替すること。|보호정책 등으로 수입품을 국내 생산으로 대체하는 전략.|通常透過保護政策推動本地生產取代進口。'],['official development assistance','Official aid intended to support developing countries’ welfare and development on concessional terms.|途上国の開発と福祉を目的とする譲許的な政府援助。|개발도상국의 발전과 복지를 지원하는 양허적 공적 원조.|以優惠條件支持發展中國家福祉和發展的官方援助。']],
    [
      ['trade',common,'Trade and structural change|貿易と構造変化|무역과 구조 변화|貿易及結構改變',
       'Import substitution builds local capacity behind barriers but can sustain high costs. Export promotion builds competitiveness through skills, infrastructure or access to foreign markets. Trade integration offers scale and competition but can displace local firms. Diversification reduces dependence on a few exports. Social enterprises trade to finance social aims and can serve overlooked markets.|輸入代替は保護下で生産能力を育てるが高費用を温存しうる。輸出促進は技能、インフラ、市場アクセスを通じ競争力を高める。貿易統合は規模と競争をもたらすが既存企業を退出させうる。多角化は少数輸出品への依存を減らす。社会的企業は事業で社会目的を支え、見落とされた市場に届く。|수입대체는 보호 아래 생산능력을 키우지만 고비용을 유지할 수 있다. 수출촉진은 숙련, 인프라, 시장접근을 통해 경쟁력을 높인다. 통합은 규모와 경쟁을 확대하지만 국내 기업을 밀어낼 수 있다. 다각화는 소수 수출품 의존을 줄인다. 사회적 기업은 영업으로 사회적 목적을 지원하고 소외된 시장을 제공한다.|進口替代在保護下建立產能，但或維持高成本。出口推廣透過技能、基建及海外市場提升競爭力。一體化提供規模及競爭，亦可淘汰本地企業。多元化減少依賴少數出口品。社企以營商支持社會目的，服務被忽略的市場。'],
      ['market',common,'Market-oriented reforms|市場重視の改革|시장 지향 개혁|市場導向改革',
       'Trade opening lowers barriers to inputs and competition. Privatization transfers state-owned enterprises to private ownership and can improve incentives if competition or regulation is effective. Deregulation can lower entry costs but can also remove consumer, worker or environmental safeguards.|貿易開放は投入財と競争への障壁を下げる。民営化は国有企業を民間所有に移し、競争や規制が有効なら効率化を促す。規制緩和は参入費用を下げるが、消費者、労働者、環境の保護を失う場合がある。|무역 개방은 투입재와 경쟁 장벽을 낮춘다. 민영화는 국유 기업을 민간에 넘기며 경쟁이나 규제가 효과적이면 유인이 개선될 수 있다. 규제 완화는 진입 비용을 줄이지만 소비자·노동자·환경 보호를 약화할 수도 있다.|開放貿易降低取得投入品及競爭的障礙。私有化把國企轉交私人，在有效競爭或規管下可改善誘因。放寬規管可降低入行成本，但可能削弱消費者、工人或環境保障。'],
      ['intervention',common,'Public investment and inclusion|公共投資と包摂|공공 투자와 포용|公共投資及共融',
       'Support merit goods such as schools and clinics where private consumption is below the social optimum. Redistribution can increase access to nutrition and skills. Energy, transport, communications, water and sanitation can lower costs and reduce illness, raising productive capacity. Projects need maintenance, funding and quality oversight.|教育・医療など私的消費が社会的最適を下回るメリット財を支援する。再分配は栄養や技能へのアクセスを広げる。電力、交通、通信、水、衛生は費用や疾病を減らし生産能力を高める。維持管理、財源、品質監督が必要。|사적 소비가 사회적 적정 수준보다 낮은 학교·병원 등 가치재를 지원한다. 재분배는 영양과 교육 접근을 높인다. 에너지, 교통, 통신, 물, 위생은 비용과 질병을 줄여 생산능력을 높일 수 있다. 유지·재원·품질 감독이 필요하다.|支援私人消費低於社會最適水平的教育和醫療等優值品。再分配可改善營養和技能。能源、交通、通訊、食水和衞生基建可減成本及疾病，提升產能。項目需要維修、財源和質素監管。',
       'From Unit 3, progressive taxes can narrow disposable-income gaps and finance transfers, but high rates may weaken incentives. Targeted transfers also reach eligible people without jobs, with budget and administration costs. A minimum wage raises pay for workers who keep covered jobs, but an overly high floor can reduce employment in a competitive labour market.|第3単元では、累進課税は可処分所得の格差を縮め、給付の財源になるが、高い税率は就業や投資の意欲を弱めうる。対象を絞った給付は要件を満たす無職の人にも届くが、財政・事務費用がかかる。最低賃金は対象の職を維持する労働者の賃金を引き上げるが、競争的な労働市場では高すぎる最低賃金が雇用を減らしうる。|3단원에서 배운 누진세는 가처분소득 격차를 줄이고 이전지출 재원을 마련하지만, 높은 세율은 근로·투자 유인을 약화할 수 있다. 선별 이전지출은 자격이 있는 무직자에게도 닿지만 재정·행정 비용이 든다. 최저임금은 적용 일자리를 유지한 노동자의 임금을 높이지만, 지나치게 높은 하한은 경쟁적 노동시장에서 고용을 줄일 수 있다.|第三單元的累進稅可縮窄可支配收入差距，並為轉移支付籌集資金，但高稅率或削弱工作和投資誘因。定向轉移支付亦可惠及合資格的無業人士，但涉及財政和行政成本。最低工資可提高保有受保障職位的工人工資，但在競爭性勞動市場，過高的工資下限或減少就業。'],
      ['external',common,'Investment, aid and institutions abroad|海外投資・援助・国際機関|외국 투자·원조·국제기관|外資、援助及國際機構',
       'Inward FDI can create jobs, supply funds and spread technology if local firms and workers can absorb it. Profits can be repatriated and tax concessions costly. Humanitarian aid meets emergencies; development aid builds long-term capacity. Debt relief frees budget space; official development assistance is concessional and development-focused. NGOs can deliver local programs. The World Bank supports long-term development finance, while the IMF can lend to stabilize external financing and may require policy changes.|対内直接投資は雇用、資金、技術波及をもたらしうるが、現地が吸収できるかが重要。利益送金や税優遇に費用が伴う。人道援助は緊急時、開発援助は長期能力を支える。債務救済は予算余地を作る。政府開発援助は開発目的の譲許的資金。NGOは現地事業を実施できる。世界銀行は長期開発資金、IMFは対外資金安定化の融資を提供し政策変更を求めうる。|외국인 직접투자는 현지 기업과 노동자가 흡수할 수 있으면 일자리, 자본 및 기술 확산을 돕는다. 이윤 송금과 조세혜택에는 비용이 든다. 인도적 원조는 긴급 상황, 개발원조는 장기 역량을 지원한다. 채무 경감은 예산 여유를 만들고 공적개발원조는 개발을 위한 양허적 지원이다. NGO는 지역 사업을 수행한다. 세계은행은 장기 개발 금융, IMF는 대외 금융 안정 대출을 제공하며 정책 변경을 요구할 수 있다.|外來直接投資可提供就業、資金及科技，取決於本地吸收能力。利潤可匯走，稅務優惠亦有成本。人道援助應付緊急情況，發展援助建長期能力。減債釋放預算；官方發展援助以優惠條件支援發展。非政府組織可推行地區項目。世銀提供長期發展融資，國際貨幣基金組織可提供穩定對外融資的貸款，並可能要求政策調整。'],
      ['institutions',common,'Improve access and institutions|アクセスと制度を改善する|접근성과 제도 개선|改善機會及制度',
       'Microfinance can fund small enterprises, though repayments can strain volatile incomes. Mobile banking lowers travel and transfer costs when people have reliable connectivity. Women’s empowerment increases opportunity and agency. Anticorruption enforcement and secure land and property rights can strengthen trust, formal lending and investment.|小口金融は小事業を支えるが不安定な所得では返済が負担になる。通信が利用できれば携帯金融は移動と送金費用を下げる。女性のエンパワーメントは機会と自己決定を広げる。反汚職と安定した土地・財産権は信頼、正式な融資、投資を促す。|소액금융은 소기업을 지원하지만 소득이 불안정하면 상환 부담이 된다. 통신이 안정적이면 모바일 은행은 이동·이체 비용을 줄인다. 여성의 권한 강화는 기회와 자율성을 높인다. 반부패 집행과 안정된 토지·재산권은 신뢰, 공식 신용과 투자를 높일 수 있다.|小額信貸可助小企，收入不穩時還款可能沉重。網絡可靠時流動銀行可減出行及轉帳成本。婦女賦權擴大機會與自主。反貪執法及穩定土地和財產權可加強信任、正規借貸和投資。'],
      ['strategy-choice',common,'Match the strategy to the problem|問題に合う戦略|문제에 맞는 전략|按問題選策略',
       'Compare effects on jobs, equity, productive capacity and debt before choosing. State provision can solve a coordination failure but risks waste; private provision can improve incentives but may miss households unable to pay. If unreliable electricity blocks investment, a maintained grid plus transparent private entry may outperform either measure alone.|雇用、公平、生産能力、債務への影響を比べる。政府供給は調整の失敗を解決できるが無駄のリスクがある。民間供給には効率の動機があるが支払えない世帯が取り残されうる。電力不足が投資を妨げるなら、維持された送電網と透明な民間参入を組み合わせると効果的な場合がある。|고용, 형평, 생산능력, 부채 효과를 비교한다. 국가 공급은 조정 실패를 해결할 수 있지만 낭비 위험이 있다. 민간 공급은 효율 유인이 있으나 지불 못 하는 가구는 놓칠 수 있다. 전력 불안이 투자 장벽이라면 관리되는 전력망과 투명한 민간 진입을 결합하는 편이 나을 수 있다.|選擇前比較就業、公平、產能及債務效果。國家供應可解決協調失靈，但有浪費風險。私人供應可改善誘因，卻可能漏掉付不起的家庭。若電力不穩礙投資，維護電網配合透明的私人參與或更有效。'],
      ['sdg-progress',common,'Comparing progress on SDGs 3 and 7|SDG 3・7の進捗を比較|SDG 3·7 진전 비교|比較可持續發展目標3及7的進度',
       'UNICEF under-five deaths per 1,000 live births: Bangladesh 85.5 in 2000 → 30.5 in 2024; Viet Nam 30.3 → 17.3. Bangladesh fell by 55.0 and Viet Nam by 13.0. Viet Nam was below the SDG threshold of 25 in 2024; Bangladesh made a larger absolute improvement but remained above it.|ユニセフの出生千人当たり5歳未満死亡数。バングラデシュは2000年85.5→2024年30.5、ベトナムは30.3→17.3。減少は55.0と13.0。2024年にベトナムはSDG基準25を下回り、バングラデシュは減少幅が大きいものの基準を上回った。|유니세프의 출생아 1,000명당 5세 미만 사망 수이다. 방글라데시 2000년 85.5→2024년 30.5, 베트남 30.3→17.3이다. 각각 55.0, 13.0 감소했다. 2024년 베트남은 SDG 기준 25 미만이고 방글라데시는 감소 폭이 더 크지만 기준보다 높은 수준이다.|聯合國兒童基金會每千活產的五歲以下死亡數：孟加拉2000年85.5→2024年30.5，越南30.3→17.3，分別跌55.0和13.0。2024年越南低於目標門檻25；孟加拉跌幅較大但仍高於門檻。',
       'For SDG 7, UN-Habitat reports that urban electricity access rose from 90.1% to 99.5% in Bangladesh and from 99.9% to 100.0% in Viet Nam between 2010 and 2023. The urban gap narrowed from 9.8 to 0.5 percentage points. This measure covers urban access and says little about rural connections or service reliability.|SDG 7について、国連ハビタットによると、2010年から2023年に都市人口の電力アクセス率はバングラデシュで90.1%から99.5%、ベトナムで99.9%から100.0%に上がった。都市部の差は9.8から0.5ポイントに縮小した。この指標は都市部の利用可能性を示し、農村部の接続状況や供給の安定性はほとんど分からない。|SDG 7에 대해 유엔 해비타트에 따르면 2010~2023년 도시 인구의 전기 접근률은 방글라데시에서 90.1%에서 99.5%로, 베트남에서 99.9%에서 100.0%로 올랐다. 도시 격차는 9.8%포인트에서 0.5%포인트로 줄었다. 이 지표는 도시 접근률을 나타내며 농촌의 전기 연결이나 공급 안정성을 거의 보여 주지 않는다.|就可持續發展目標7而言，聯合國人居署資料顯示，2010至2023年間，孟加拉城市人口的用電普及率由90.1%升至99.5%，越南則由99.9%升至100.0%。城市差距由9.8個百分點縮至0.5個百分點。指標只涵蓋城市的用電機會，難以反映鄉郊接駁或供電可靠程度。',
       'These national estimates may hide regional gaps. They measure one health outcome and cannot isolate the effect of one policy. Compare with vaccination, water or health access before recommending policy. Data: UNICEF country profiles for Bangladesh and Viet Nam.|全国推計は地域格差を隠しうる。単一の健康成果であり、一政策の効果は特定できない。政策提案の前に予防接種、水、医療へのアクセスも比較する。出典：ユニセフのバングラデシュ・ベトナム資料。|국가 추정치는 지역 격차를 가릴 수 있다. 한 건강 성과를 측정하므로 특정 정책의 효과를 분리할 수 없다. 정책을 권고하기 전 예방접종, 물, 의료 접근도 비교한다. 출처: 유니세프의 방글라데시·베트남 국가 자료.|全國估算可掩蓋地區差距，只量度一項健康成果，無法區分個別政策效果。建議政策前宜比較疫苗接種、食水或醫療可及性。數據來自兒童基金會孟加拉和越南資料。']
    ]);

  lessonData[1].sections.find(section => section[0] === 'subsidy-calculations').push(
    'In a separate exporting economy, world price 6 gives output 60, consumption 40 and exports 20. A 0.5 export subsidy raises the local price to 6.5 because firms can earn that on exports. Output rises to 65, consumption falls to 30 and exports rise to 35. Foreign buyers pay 6. Government cost is 0.5 × 35 = 17.5. Producer surplus rises 31.25; consumer surplus falls 17.5. Net deadweight loss is 3.75. This assumes a small economy and unchanged world price.|別の輸出国で世界価格6なら生産60、消費40、輸出20。輸出補助0.5で輸出時の受取が増え、国内価格も6.5に上がる。生産65、消費30、輸出35。海外の買手は6を払う。政府費用0.5×35＝17.5。生産者余剰は31.25増え、消費者余剰は17.5減る。死荷重は3.75。小国で世界価格は一定と仮定。|별도의 수출국에서 세계가격 6이면 생산 60, 소비 40, 수출 20이다. 수출 보조금 0.5로 수출 수취액이 늘면서 국내가격도 6.5로 오른다. 생산 65, 소비 30, 수출 35이다. 해외 구매자는 6을 낸다. 정부 비용은 0.5×35=17.5, 생산자잉여는 31.25 증가, 소비자잉여는 17.5 감소한다. 자중손실은 3.75이다. 소국과 세계가격 불변을 가정한다.|另有一小出口國，國際價格6時，產量60、消費40、出口20。每單位出口補貼0.5提高出口實收，令國內價升至6.5。產量65、消費30、出口35。外國買家仍付6。政府開支0.5×35＝17.5。生產者剩餘增31.25，消費者剩餘跌17.5，無謂損失3.75。假設小型經濟及國際價格不變。'
  );

  const objectiveData = {
    '4.1': [
      ['benefits',common,'section:benefits','Gains from trade|貿易の利益|교역의 이익|貿易得益'],
      ['exports',common,'visual:exports','Export quantity on the diagram|図で輸出量|그림에서 수출량|圖上的出口量'],
      ['imports',common,'visual:imports','Import quantity on the diagram|図で輸入量|그림에서 수입량|圖上的進口量'],
      ['trade-calculations',hl,'section:trade-calculations','Trade quantities and receipts|貿易量と受取額|교역량과 수취액|貿易量和收入'],
      ['advantages',hl,'section:comparative','Absolute and comparative advantage|絶対優位と比較優位|절대우위와 비교우위|絕對和比較優勢'],
      ['ppc',hl,'visual:comparative','PPCs and consumption gains|PPCと消費の利益|PPC와 소비 이익|PPC及消費得益'],
      ['opportunity-costs',hl,'section:comparative','Calculate opportunity costs|機会費用の計算|기회비용 계산|計算機會成本'],
      ['limitations',hl,'section:comparative','Limits of the comparative advantage model|比較優位モデルの限界|비교우위 모형의 한계|比較優勢模型的限制']
    ],
    '4.2': [
      ['tariff',common,'visual:tariff','Tariff diagram and incidence|関税図と負担|관세 그림과 귀착|關稅圖及負擔'],
      ['tariff-effects',hl,'section:tariff-calculations','Calculate tariff effects|関税効果の計算|관세 효과 계산|計算關稅影響'],
      ['quota',common,'visual:quota','Quota diagram and rent|割当図とレント|쿼터 그림과 지대|配額圖及租值'],
      ['quota-effects',hl,'section:quota-calculations','Calculate quota effects|割当効果の計算|쿼터 효과 계산|計算配額影響'],
      ['subsidy',common,'visual:subsidy','Production and export subsidy diagrams|生産・輸出補助の図|생산·수출 보조금 그림|生產及出口補貼圖'],
      ['subsidy-effects',hl,'section:subsidy-calculations','Calculate subsidy effects|補助効果の計算|보조금 효과 계산|計算補貼影響'],
      ['administration',common,'section:administration','Administrative barriers|行政的障壁|행정적 장벽|行政壁壘']
    ],
    '4.3': [
      ['protection-case',common,'section:protection-case','Arguments for protection|保護を支持する理由|보호 찬성 논거|保護理據'],
      ['costs',common,'section:costs','Costs of protection|保護の費用|보호 비용|保護代價'],
      ['decision',common,'section:decision','Evaluate free trade and protection|自由貿易と保護を評価|자유무역과 보호 평가|評估自由貿易及保護']
    ],
    '4.4': [
      ['agreements',common,'section:agreements','Bilateral, regional and multilateral agreements|二国間・地域・多国間協定|양자·지역·다자 협정|雙邊、區域及多邊協議'],
      ['blocs',common,'section:agreements','Free trade area, customs union and common market|自由貿易地域・関税同盟・共同市場|자유무역지대·관세동맹·공동시장|自由貿易區、關稅同盟及共同市場'],
      ['effects',common,'section:effects','Effects of integration|統合の効果|통합 효과|一體化影響'],
      ['creation',hl,'section:trade-effects-hl','Trade creation|貿易創出|무역 창출|貿易創造'],
      ['diversion',hl,'section:trade-effects-hl','Trade diversion|貿易転換|무역 전환|貿易轉移'],
      ['monetary',common,'section:currency-union','Shared currency and policy|共通通貨と政策|공동 통화와 정책|共享貨幣及政策'],
      ['monetary-effects',hl,'section:currency-union-hl','Evaluate monetary union|通貨同盟を評価|통화동맹 평가|評估貨幣聯盟'],
      ['wto',common,'section:wto','WTO roles and constraints|WTOの役割と制約|WTO의 역할과 제약|世貿角色及限制']
    ],
    '4.5': [
      ['floating',common,'visual:floating','Floating exchange-rate diagram|変動相場の図|변동환율 그림|浮動匯率圖'],
      ['conversion',common,'section:exchange-calculations','Convert currencies|通貨換算|통화 환산|貨幣換算'],
      ['change',common,'section:exchange-calculations','Calculate exchange-rate change|為替変化率を計算|환율 변동률 계산|計算匯率變動'],
      ['drivers',common,'section:drivers','Drivers of currency demand and supply|通貨の需給要因|통화 수요와 공급 요인|貨幣供求因素'],
      ['effects',common,'visual:exchange-adas','Exchange-rate effects in AD/AS|為替の影響をAD/ASで表示|AD/AS에서 환율 효과|以AD/AS展示匯率影響'],
      ['fixed',common,'visual:fixed','Fixed exchange-rate intervention|固定相場の介入|고정환율 개입|固定匯率干預'],
      ['managed',common,'visual:managed','Managed exchange-rate intervention|管理相場の介入|관리환율 개입|管理匯率干預'],
      ['regimes',hl,'section:regimes','Evaluate exchange-rate regimes|為替制度を評価|환율 제도 평가|評估匯率制度']
    ],
    '4.6': [
      ['recording',common,'section:accounts','Credits and debits|貸方と借方|대변과 차변|貸方及借方'],
      ['components',common,'section:accounts','Classification across accounts|勘定項目の分類|계정의 거래 분류|分類各帳目'],
      ['calculations',common,'section:balance-calculations','Calculate balances|収支計算|수지 계산|計算收支'],
      ['interdependence',common,'section:accounts','Double entry and discrepancies|複式記録と誤差|복식기록과 오차|複式記帳及誤差'],
      ['current-rate',hl,'visual:current-rate','Current account and exchange rate|経常収支と為替|경상수지와 환율|經常帳與匯率'],
      ['financial-rate',hl,'section:financial-rate','Financial flows and exchange rate|資金移動と為替|금융 흐름과 환율|資金流與匯率'],
      ['deficit',hl,'section:imbalances','Persistent deficit|持続する赤字|지속적인 적자|持續赤字'],
      ['correction',hl,'section:correction','Policies to correct deficits|赤字を調整する政策|적자 조정 정책|糾正赤字的政策'],
      ['j-curve',hl,'visual:j-curve','J-curve and Marshall–Lerner condition|Jカーブとマーシャル＝ラーナー条件|J곡선과 마셜·러너 조건|J曲線及馬歇爾—勒納條件'],
      ['surplus',hl,'section:imbalances','Persistent surplus|持続する黒字|지속적인 흑자|持續盈餘']
    ],
    '4.7': [
      ['meaning',common,'section:sustainability','Intergenerational welfare|世代間の福祉|세대 간 후생|跨世代福祉'],
      ['goals',common,'section:goals','Sustainable Development Goals|持続可能な開発目標|지속가능발전목표|可持續發展目標'],
      ['poverty',hl,'section:poverty-sustainability','Poverty and sustainability|貧困と持続可能性|빈곤과 지속가능성|貧窮及可持續性']
    ],
    '4.8': [
      ['dimensions',common,'section:dimensions','Well-being dimensions|福祉の側面|후생의 차원|福祉層面'],
      ['single',common,'section:single','Single development indicators|単一開発指標|단일 발전 지표|單項發展指標'],
      ['composite',common,'section:composite','Composite development indicators|複合開発指標|복합 발전 지표|綜合發展指標'],
      ['measurement',common,'section:measurement','Evaluate measurement|測定方法を評価|측정 평가|評估量度方法'],
      ['growth-link',common,'section:measurement','Growth and development link|成長と開発の関係|성장과 발전의 관계|增長與發展的關係']
    ],
    '4.9': [
      ['trap',common,'visual:poverty-cycle','Poverty trap diagram|貧困の罠の図|빈곤의 덫 그림|貧窮陷阱圖'],
      ['economic',common,'section:economic','Economic barriers|経済的障壁|경제적 장벽|經濟障礙'],
      ['institutions',common,'section:institutions','Institutional barriers|制度的障壁|제도적 장벽|制度障礙'],
      ['significance',common,'section:significance','Evaluate relative significance|重要性の比較|상대적 중요성 평가|評估相對重要性']
    ],
    '4.10': [
      ['trade',common,'section:trade','Trade strategies|貿易戦略|무역 전략|貿易策略'],
      ['structure',common,'section:trade','Diversification and social enterprises|多角化と社会的企業|다각화와 사회적 기업|多元化及社企'],
      ['market',common,'section:market','Market-based strategies|市場重視の戦略|시장 기반 전략|市場為本策略'],
      ['intervention',common,'section:intervention','Interventionist strategies|介入型戦略|개입형 전략|干預性策略'],
      ['fdi',common,'section:external','Inward FDI|対内直接投資|외국인 직접투자|流入直接投資'],
      ['aid',common,'section:external','Aid, relief and NGOs|援助、債務救済、NGO|원조·채무경감·NGO|援助、減債及非政府組織'],
      ['multilateral',common,'section:external','World Bank and IMF|世界銀行とIMF|세계은행과 IMF|世界銀行及國際貨幣基金組織'],
      ['institutions',common,'section:institutions','Inclusive institutions|包摂的な制度|포용적 제도|共融制度'],
      ['apply-diagrams',common,'visual:strategy-capacity','Apply a PPC to a development strategy|開発戦略にPPCを適用|발전 전략에 PPC 적용|應用PPC於發展策略'],
      ['evidence',common,'section:strategy-choice','Evaluate strategies using evidence|根拠から戦略を評価|근거를 사용한 전략 평가|按證據評估策略'],
      ['sdg-progress',common,'section:sdg-progress','Compare SDG progress in real countries|実在国のSDG進展を比較|실제 국가의 SDG 진전 비교|比較實際國家SDG進展']
    ]
  };

  const visualData = {};
  const words = {
    quantity: 'Quantity (units)|数量（単位）|수량(단위)|數量（單位）',
    price: 'Price (money per unit)|価格（単位当たり通貨）|가격(단위당 금액)|價格（每單位貨幣）',
    supply: 'Domestic supply (S)|国内供給（S）|국내 공급(S)|本地供應（S）',
    demand: 'Domestic demand (D)|国内需要（D）|국내 수요(D)|本地需求（D）',
    fish: 'Fish (units)|魚（単位）|생선(단위)|魚（條）',
    baskets: 'Baskets (units)|かご（単位）|바구니(단위)|籃（個）',
    world: 'World price (Pw)|世界価格（Pw）|세계가격(Pw)|國際價格（Pw）',
    rate: 'USD per local dollar|自国通貨1単位当たり米ドル|현지 통화 1단위당 USD|每本地元兌美元',
    currency: 'Local dollars exchanged (millions)|取引される自国通貨（百万単位）|거래 현지 통화(백만 단위)|交易本地元（百萬）',
    ccySupply: 'Initial currency supply (S₀)|当初の通貨供給（S₀）|초기 통화 공급(S₀)|初始貨幣供應（S₀）',
    ccyDemand: 'Initial currency demand (D₀)|当初の通貨需要（D₀）|초기 통화 수요(D₀)|初始貨幣需求（D₀）',
    initial: 'Initial equilibrium (E₀)|当初の均衡（E₀）|초기 균형(E₀)|初始均衡（E₀）',
    after: 'New equilibrium (E₁)|新均衡（E₁）|새 균형(E₁)|新均衡（E₁）',
    before: 'Before policy|政策前|정책 시행 전|政策前',
    afterPolicy: 'After policy|政策後|정책 시행 후|政策後'
  };
  const read = (text, index) => text.split('|')[index];
  const line = (key, points) => ({ key, layer: 'base', points });
  const point = (key, x, y) => ({ key, layer: 'base', x, y });
  function panel(key, xLabel, yLabel, xMax, yMax, geometry) {
    return { key, xLabel, yLabel, xMax, yMax, ...geometry };
  }
  function visual(lesson, id, scope, title, caption, labels, body) {
    const copy = Object.fromEntries(locales.map((locale, index) => [locale, {
      title: read(title, index),
      caption: read(caption, index),
      labels: Object.fromEntries(Object.entries(labels).map(([key, value]) => [key, typeof value === 'number' ? String(value) : read(value, index)]))
    }]));
    (visualData[lesson] ||= []).push({ id, scope, copy, ...body });
  }
  function projections(points) {
    return points.map(({ key, x, y }) => line(key + 'guide', [[x, 0], [x, y]]));
  }
  function tradeGraph(key, protection, price, quantityKeys, extra = {}) {
    const [supplied, demanded] = protection ? [10 * price, 160 - 20 * price] : [20 * price - 40, 160 - 20 * price];
    const quantities = [point(quantityKeys[0], supplied, price), point(quantityKeys[1], demanded, price)];
    return panel(key, 'quantity', 'price', 100, 10, {
      curves: [
        line('supply', protection ? [[0, 0], [100, 10]] : [[0, 2], [100, 7]]),
        line('demand', [[0, 8], [100, 3]]),
        line('world', [[0, price], [100, price]]),
        ...(extra.curves || [])
      ],
      guides: [...projections(quantities), ...(extra.guides || [])],
      points: [...quantities, ...(extra.points || [])],
      arrows: extra.arrows,
      regions: extra.regions
    });
  }
  const tradeLabels = { ...words,
    autarky: 'No-trade equilibrium (60, 5)|自給時の均衡（60, 5）|무역 전 균형(60, 5)|自給均衡（60, 5）',
    qd: 'Domestic quantity demanded|国内需要量|국내 수요량|本地需求量',
    qs: 'Domestic quantity supplied|国内供給量|국내 공급량|本地供應量',
    qdguide: 'Read domestic demand on the quantity axis|横軸で国内需要量を読む|수량축에서 국내 수요량 읽기|在橫軸讀出本地需求量',
    qsguide: 'Read domestic supply on the quantity axis|横軸で国内供給量を読む|수량축에서 국내 공급량 읽기|在橫軸讀出本地供應量'
  };
  visual('4.1','exports',common,'World price above the home price|世界価格が国内価格より高い|세계가격이 국내가격보다 높을 때|國際價高於本地價',
    'At Pw = 6, domestic output is 80 and domestic demand is 40. The 40-unit difference is exported.|世界価格6で国内生産80、国内需要40。差の40を輸出する。|세계가격 6에서 국내 생산 80, 국내 수요 40이다. 차이 40을 수출한다.|國際價6時，本地產量80、需求量40，出口差額40。',
    { ...tradeLabels, graph:'Exporting market|輸出市場|수출 시장|出口市場' },
    { panels: [tradeGraph('graph', false, 6, ['qs','qd'], { points: [point('autarky',60,5)] })] });
  visual('4.1','imports',common,'World price below the home price|世界価格が国内価格より低い|세계가격이 국내가격보다 낮을 때|國際價低於本地價',
    'At Pw = 4, demand is 80 and output is 40. Imports fill the 40-unit gap.|世界価格4で需要80、生産40。差の40を輸入する。|세계가격 4에서 수요 80, 생산 40이다. 부족한 40을 수입한다.|國際價4時需求80、產量40，進口40以填補缺口。',
    { ...tradeLabels, graph:'Importing market|輸入市場|수입 시장|進口市場' },
    { panels: [tradeGraph('graph', false, 4, ['qs','qd'], { points: [point('autarky',60,5)] })] });
  visual('4.1','comparative',hl,'Specialization extends consumption possibilities|特化で消費可能性が広がる|특화는 소비 가능성을 넓힌다|專門生產拓闊消費可能性',
    'A makes 80 fish and B makes 30 baskets. They exchange 20 fish for 20 baskets. Both consumption points lie outside their own PPC, with total fish and baskets conserved.|Aは魚80、Bはかご30を生産する。魚20とかご20を交換する。両国の消費点は各PPCの外側にあり、両財の合計は変わらない。|A는 생선 80, B는 바구니 30을 생산한다. 생선 20과 바구니 20을 교환한다. 두 나라의 소비점은 각자의 PPC 밖에 있고 총량은 보존된다.|A產80條魚，B產30個籃。兩國以20條魚換20個籃。兩國消費點均在各自PPC外，兩種產品的總量不變。',
    { ...words,
      a:'Economy A|経済A|경제 A|經濟體A', b:'Economy B|経済B|경제 B|經濟體B',
      ppc:'Own production possibilities curve (PPC)|自国の生産可能性曲線（PPC）|자국 생산가능곡선(PPC)|本國生產可能性曲線（PPC）',
      terms:'Consumption line at trade price 1:1|交易条件1対1の消費可能線|교역조건 1:1의 소비 가능선|交易條件1比1的消費線',
      produce:'Specialized production|特化した生産|특화 생산|專門生產點',
      consume:'Consumption after trade|貿易後の消費|교역 후 소비|貿易後消費'
    },
    { panels: [
      panel('a','fish','baskets',80,80,{ curves:[line('ppc',[[0,40],[80,0]]),line('terms',[[0,80],[80,0]])],points:[point('produce',80,0),point('consume',60,20)] }),
      panel('b','fish','baskets',80,80,{ curves:[line('ppc',[[0,30],[20,0]]),line('terms',[[0,30],[30,0]])],points:[point('produce',0,30),point('consume',20,10)] })
    ] });

  const policyLabels = {
    ...tradeLabels,
    newPrice:'Domestic price after policy|政策後の国内価格|정책 후 국내가격|政策後本地價格',
    newOutput:'Domestic output after policy (45)|政策後の生産（45）|정책 후 생산(45)|政策後本地產量（45）',
    newSales:'Consumption after policy (70)|政策後の消費（70）|정책 후 소비(70)|政策後本地消費（70）',
    newOutputguide:'Project new output down to quantity axis|新生産量を横軸に投影|새 생산량을 수량축에 표시|將新產量垂直投射至數量軸',
    newSalesguide:'Project new consumption down to quantity axis|新消費量を横軸に投影|새 소비량을 수량축에 표시|將新消費量垂直投射至數量軸',
    productionLoss:'Production distortion loss|生産の歪みによる損失|생산 왜곡 손실|生產扭曲損失',
    consumptionLoss:'Consumption distortion loss|消費の歪みによる損失|소비 왜곡 손실|消費扭曲損失'
  };
  const policyAreas = [
    line('productionLoss',[[40,4],[45,4],[45,4.5]]),
    line('consumptionLoss',[[70,4.5],[70,4],[80,4]])
  ];
  const policyPoints = [point('newOutput',45,4.5),point('newSales',70,4.5)];
  visual('4.2','tariff',common,'Tariff: price rises and imports fall|関税：価格上昇・輸入減少|관세: 가격 상승과 수입 감소|關稅：價格升、進口跌',
    'A 0.5 tariff moves price from 4 to 4.5. Output rises from 40 to 45, sales fall from 80 to 70, and imports fall from 40 to 25. Buyers lose surplus. Producers gain and the government collects the rectangle. The two triangles are lost welfare. Read expenditure from the rectangle with height equal to the domestic price and width equal to total purchases. Domestic producer receipts use the same price times domestic output.|関税0.5で価格4→4.5、生産40→45、販売80→70、輸入40→25。買い手余剰は減り、生産者は得をし、政府は長方形部分を得る。三角形二つは死荷重。 消費者支出は高さが国内価格、幅が総購入量の長方形。国内生産者の売上は同じ価格×国内生産量。|관세 0.5로 가격 4→4.5, 생산 40→45, 판매 80→70, 수입 40→25가 된다. 소비자잉여는 감소한다. 생산자는 이익을 얻고 정부는 사각형만큼 징수한다. 두 삼각형은 순손실이다. 소비자 지출은 높이가 국내 가격, 너비가 총구매량인 사각형의 면적이다. 국내 생산자의 판매 수입은 같은 가격 × 국내 생산량이다.|關稅0.5令價格4→4.5、產量40→45、銷量80→70、進口40→25。買家剩餘跌，生產者得益，政府收取長方形，兩個三角形是福利損失。 消費者開支是以本地價格為高、總購買量為闊的長方形面積。本地生產者的銷售收入是同一價格乘本地產量。',
    { ...policyLabels, graph:'Import tariff|輸入関税|수입 관세|進口關稅', revenue:'Government tariff revenue|政府関税収入|정부 관세 수입|政府關稅收入' },
    { panels: [tradeGraph('graph',true,4,['qs','qd'],{ curves:[line('newPrice',[[0,4.5],[100,4.5]])], points:policyPoints, guides:projections(policyPoints), regions:[...policyAreas,line('revenue',[[45,4],[70,4],[70,4.5],[45,4.5]])] })] });
  visual('4.2','quota',common,'A binding quota creates a price wedge|拘束的な割当で価格差が生じる|구속적 쿼터는 가격 격차를 만든다|有約束力的配額造成價差',
    'With only 25 imports, supply plus the quota meets demand at 4.5. Consumers pay more and local producers expand. License holders can receive the rent rectangle. The triangles show lost domestic welfare when domestic license holders keep the rent. At the quota price, read expenditure as price times total purchases and domestic producer receipts as price times domestic output.|輸入上限25では、国内供給と輸入の合計が価格4.5で需要と一致する。購入者負担は増え、国内生産は増える。免許保有者は長方形のレントを得うる。国内保有なら二つの三角形が国内死荷重。 割当後の価格を使い、消費者支出は価格×総購入量、国内生産者の売上は価格×国内生産量で読む。|수입이 25로 제한되면 국내 공급과 쿼터의 합이 가격 4.5에서 수요와 만난다. 소비자는 더 내고 국내 생산은 확대된다. 면허 보유자는 사각형의 지대를 받는다. 국내 보유자가 지대를 가지면 두 삼각형은 국내 순손실이다. 쿼터 적용 가격에서 소비자 지출은 가격 × 총구매량, 국내 생산자의 판매 수입은 가격 × 국내 생산량으로 읽는다.|進口限25時，本地供應加配額在4.5與需求相交。消費者多付，本地生產擴大。持牌者可獲長方形租值。租值留在國內時，兩個三角形為本地福利損失。 以實施配額後的價格計，消費開支是價格乘總購買量，本地生產者收入是價格乘本地產量。',
    { ...policyLabels, graph:'Import quota|輸入割当|수입 쿼터|進口配額', total:'Domestic supply plus imports capped at 25|国内供給＋上限25の輸入|국내 공급과 최대 25 수입의 합|本地供應加最多25進口', rent:'Quota rent|割当レント|쿼터 지대|配額租值' },
    { panels: [tradeGraph('graph',true,4,['qs','qd'],{ curves:[line('total',[[40,4],[65,4],[100,7.5]]),line('newPrice',[[0,4.5],[100,4.5]])], points:policyPoints, guides:projections(policyPoints), regions:[...policyAreas,line('rent',[[45,4],[70,4],[70,4.5],[45,4.5]])] })] });
  visual('4.2','subsidy',common,'Production subsidy versus export subsidy|生産補助と輸出補助|생산 보조금과 수출 보조금|生產補貼與出口補貼',
    'Left: domestic output expands to 45, while consumers still pay 4. Subsidized units cost taxpayers 0.5 each. Right: an export subsidy raises the domestic price to 6.5; firms make 65, households buy 30, and exporters receive the subsidy on 35 units. Shaded triangles are efficiency losses. In each panel, expenditure is the price households pay times their purchases. On the left, producers receive the higher subsidized price times domestic output. On the right, multiply the home price by home sales and the world price plus subsidy by exports to read the two components of producer receipts.|左：国内生産45、消費者価格は4。補助対象1単位につき税負担0.5。右：輸出補助で国内価格は6.5。生産65、消費30、35輸出単位が補助対象。三角形は効率損失。 どちらも消費者支出は購入価格×購入量。左の生産者受取額は補助込み価格×国内生産量。右は国内価格×国内販売量と、世界価格に補助を足した額×輸出量を足す。|왼쪽: 생산 45, 소비자 가격 4이다. 지원 단위마다 납세자 비용은 0.5이다. 오른쪽: 수출 보조금은 국내 가격을 6.5로 올린다. 생산 65, 소비 30, 수출 35단위가 보조 대상이다. 칠한 삼각형은 효율 손실이다. 두 그림에서 소비자 지출은 구매 가격 × 구매량이다. 왼쪽 생산자 수입은 보조금 포함 가격 × 국내 생산량이다. 오른쪽은 국내 가격 × 국내 판매량과 (세계 가격 + 보조금) × 수출량을 더한다.|左：本地產量增至45，消費價仍為4，每補貼單位納稅人付0.5。右：出口補貼使本地價升至6.5，產量65、消費30，35出口單位獲補貼。陰影三角形是效率損失。 兩圖的消費開支均為買家支付價乘購買量。左圖生產者收入為補貼後實收價乘本地產量。右圖本地銷售收入為本地價乘本地銷量，出口收入連補貼為國際價加單位補貼後乘出口量。',
    { ...policyLabels,
      production:'Production subsidy|生産補助|생산 보조금|生產補貼',
      export:'Export subsidy|輸出補助|수출 보조금|出口補貼',
      netSupply:'Supply after production subsidy|生産補助後の供給|생산 보조 후 공급|生產補貼後供應',
      outputReal:'New output (45) at consumer price (4)|消費者価格4、新生産45|소비자 가격 4의 새 생산량 45|消費價4下新產量45',
      gross:'Producer receipt per unit 4.5|生産者受取価格4.5|생산자 수취가격 4.5|生產者每單位實收4.5',
      expOutput:'Output after subsidy (65)|補助後の生産65|보조 후 생산 65|補貼後產量65',
      expSales:'Domestic sales after subsidy (30)|補助後の国内販売30|보조 후 국내 판매 30|補貼後本地銷量30',
      domesticCost:'Budget outlay on all domestic output|国内生産すべての財政支出|전체 국내 생산의 예산 지출|補貼全部本地產量的開支',
      exportCost:'Budget outlay on exports only|輸出だけへの財政支出|수출분만 보조하는 예산 지출|僅補貼出口量的開支'
    },
    { panels: [
      tradeGraph('production',true,4,['qs','qd'],{ curves:[line('netSupply',[[5,0],[100,9.5]])], points:[point('outputReal',45,4),point('gross',45,4.5)], regions:[line('domesticCost',[[0,4],[45,4],[45,4.5],[0,4.5]]),policyAreas[0]] }),
      tradeGraph('export',true,6,['qs','qd'],{ curves:[line('newPrice',[[0,6.5],[100,6.5]])], points:[point('expOutput',65,6.5),point('expSales',30,6.5)], regions:[line('exportCost',[[30,6],[65,6],[65,6.5],[30,6.5]]),line('productionLoss',[[60,6],[65,6],[65,6.5]]),line('consumptionLoss',[[30,6.5],[30,6],[40,6]])] })
    ] });

  function currencyGraph(key, variant) {
    const initialSupply = line('ccySupply', [[0,.4],[100,1.4]]);
    const initialDemand = line('ccyDemand', [[0,1.4],[100,.4]]);
    const nextDemand = line('newDemand',[[0,1.8],[100,.8]]);
    const nextSupply = variant === 'fixed' ? line('newSupply',[[0,0],[100,1]]) : line('newSupply',[[0,.2],[100,1.2]]);
    const initial = point('initial',50,.9);
    const shifted = point(variant === 'floating' ? 'after' : 'unassisted',70,1.1);
    const after = point('after',variant === 'fixed' ? 90 : 80,variant === 'fixed' ? .9 : 1);
    const curves = [initialSupply,initialDemand,nextDemand];
    const points = [initial,shifted];
    if (variant !== 'floating') {
      curves.push(nextSupply);
      points.push(after);
    }
    if (variant === 'fixed') curves.push(line('target',[[0,.9],[100,.9]]));
    return panel(key,'currency','rate',100,2,{ curves, points });
  }
  const marketLabels = { ...words,
    newDemand:'Higher demand (D₁)|需要増加（D₁）|수요 증가(D₁)|需求上升（D₁）',
    newSupply:'Higher supply after central bank sells local currency (S₁)|中央銀行の自国通貨売りで供給増加（S₁）|중앙은행 자국 통화 매도로 공급 증가(S₁)|央行出售本幣後供應上升（S₁）',
    unassisted:'Equilibrium without intervention|介入しない場合の均衡|개입이 없을 때의 균형|沒有干預時的均衡',
    target:'Official peg at 0.90 USD per local dollar|公定平価、自国通貨1＝0.90米ドル|고정 기준 현지 통화 1=0.90 USD|官方掛鈎價每本地元0.90美元'
  };
  visual('4.5','floating',common,'Demand rises and the currency appreciates|需要増で通貨高|수요가 늘고 통화가 절상된다|需求上升，本幣升值',
    'Foreign buyers demand more local dollars. Holding supply fixed, the quote rises from 0.90 to 1.10 USD per local dollar. The local dollar appreciates.|外国の買手が自国通貨をより多く求める。供給一定なら自国通貨1当たり0.90から1.10米ドルへ上昇し、自国通貨は増価する。|외국 구매자의 현지 통화 수요가 증가한다. 공급이 일정할 때 현지 통화당 0.90 USD에서 1.10 USD로 올라 현지 통화가 절상된다.|外國買家增加本幣需求，供應不變時每本地元由0.90升至1.10美元，本幣升值。',
    { ...marketLabels, graph:'Floating currency market|変動相場の市場|변동환율 시장|浮動匯率市場' },{ panels:[currencyGraph('graph','floating')] });
  visual('4.5','fixed',common,'Intervention defends the peg|介入で固定相場を維持する|개입으로 고정환율을 지킨다|干預以維持掛鈎',
    'Demand rises. Without intervention the local dollar would rise to 1.10 USD. The central bank supplies another 40 million local dollars at the peg and buys USD, keeping the quote at 0.90. To defend against selling pressure, it can buy local currency using foreign reserves. Devaluation and revaluation are official changes to the peg. Depreciation and appreciation describe market movements.|需要増で介入なしなら自国通貨1＝1.10米ドルへ上昇。中央銀行は公定平価で自国通貨4000万を追加供給し米ドルを買い、0.90を維持する。売り圧力には外貨準備で自国通貨を買う。切下げと切上げは公定平価の変更で、市場での減価・増価とは区別する。|수요가 늘어 개입이 없으면 현지 통화당 1.10 USD가 된다. 중앙은행이 고정환율에 현지 통화 4,000만을 추가 공급해 USD를 사면 0.90을 유지한다. 매도 압력에는 외환보유액으로 자국 통화를 살 수 있다. 평가절하·평가절상은 고정 기준의 공식 변경이고, 시장에서는 통화가치가 하락·상승한다.|需求增加，無干預時本幣將升至每元1.10美元。央行在掛鈎水平增售4,000萬本地元並購入美元，維持0.90。若面對沽售壓力，央行可用外匯儲備購入本幣。官方貶值和升值是改動掛鈎水平；市場的貶值和升值由供求推動。',
    { ...marketLabels, graph:'Fixed currency market|固定相場の市場|고정환율 시장|固定匯率市場' },{ panels:[currencyGraph('graph','fixed')] });
  visual('4.5','managed',common,'A managed float partly offsets market pressure|管理変動相場で市場圧力を一部相殺|관리변동환율은 시장 압력을 일부 상쇄한다|管理浮動匯率部分抵銷市場壓力',
    'The central bank sells some local currency after demand rises. The managed rate of 1.00 is below the unassisted equilibrium of 1.10 (undervalued relative to that benchmark). An intervention keeping the currency above its unassisted equilibrium would overvalue it relative to the benchmark.|需要増に対し中央銀行は自国通貨を一部売る。管理相場1.00は介入なしの1.10より低い（この基準では過小評価）。介入で均衡より上を維持すれば、その基準では過大評価となる。|수요가 늘면 중앙은행이 자국 통화를 일부 판다. 관리환율 1.00은 개입 없는 균형 1.10보다 낮으므로 기준 대비 저평가이다. 개입으로 그 균형을 웃돌면 기준 대비 고평가이다.|需求上升後央行出售部分本幣。管理水平1.00低於無干預均衡1.10，相對這基準屬低估。若干預維持於無干預均衡之上，則相對這基準屬高估。',
    { ...marketLabels, graph:'Managed currency market|管理相場の市場|관리환율 시장|管理匯率市場' },{ panels:[currencyGraph('graph','managed')] });
  visual('4.5','exchange-adas',common,'Depreciation can affect demand and input costs|通貨下落は需要と投入費用に影響|통화가치 하락은 수요와 투입비용에 영향을 준다|貶值影響需求及投入成本',
    'If net exports rise, AD shifts right: real GDP and prices rise, with employment likely increasing where there is spare capacity. Imported inputs may also become costlier, shifting SRAS left: prices rise but the output effect is ambiguous when both shifts occur. Dearer imports can lower living standards. A stronger trade balance improves the current account if its other components stay the same.|純輸出増ならADは右に移り、実質GDP・物価が上昇し、余剰能力があれば雇用も増えやすい。輸入投入物の費用増でSRASが左に動くこともある。両方が起きれば価格は上がるが生産への純効果は不明。輸入価格上昇は生活水準を下げうる。 他の項目が変わらなければ、貿易収支の改善で経常収支も改善する。|순수출이 늘면 AD는 오른쪽으로 이동하고 실질 GDP와 물가가 오르며 유휴능력이 있으면 고용이 증가할 수 있다. 수입투입비용 상승으로 SRAS가 왼쪽으로 이동할 수도 있다. 두 효과가 함께 일어나면 물가는 오르나 산출 효과는 불분명하다. 비싼 수입은 생활수준을 낮출 수 있다. 다른 항목이 그대로라면 무역수지 개선은 경상수지를 개선한다.|淨出口增加令AD右移，實質GDP及物價上升，有閒置產能時就業可增加。進口投入或更貴，令SRAS左移。兩者同時發生時物價升，產出淨影響不明。較貴的進口可降低生活水平。 其他項目不變時，貿易差額改善會令經常帳改善。',
    { ...words,
      graph:'Aggregate demand and short-run aggregate supply|総需要と短期総供給|총수요와 단기총공급|總需求及短期總供應',
      output:'Real GDP (index)|実質GDP（指数）|실질 GDP(지수)|實質GDP（指數）',
      level:'Price level (index)|物価水準（指数）|물가 수준(지수)|物價水平（指數）',
      ad:'Initial aggregate demand (AD₀)|当初の総需要（AD₀）|초기 총수요(AD₀)|初始總需求（AD₀）',
      ad1:'Higher net exports raise AD (AD₁)|純輸出増で総需要増（AD₁）|순수출 증가로 총수요 증가(AD₁)|淨出口增加推高總需求（AD₁）',
      as:'Initial aggregate supply (SRAS₀)|当初の短期総供給（SRAS₀）|초기 단기총공급(SRAS₀)|初始短期總供應（SRAS₀）',
      as1:'Higher import costs reduce aggregate supply (SRAS₁)|輸入費用増で短期総供給減（SRAS₁）|수입비용 상승이 단기총공급을 감소시킨다(SRAS₁)|進口成本上升降低短期總供應（SRAS₁）',
      adOnly:'Demand response alone|需要側の反応のみ|수요 측 반응만|僅計需求反應',
      both:'Demand and supply responses together in this illustration|この例で需要と供給がともに反応|이 예에서 수요와 공급 모두 반응|本例需求及供應同時反應'
    },{ panels:[panel('graph','output','level',100,100,{
      curves:[line('ad',[[0,80],[100,20]]),line('ad1',[[0,92],[100,32]]),line('as',[[0,20],[100,80]]),line('as1',[[0,32],[100,92]])],
      points:[point('initial',50,50),point('adOnly',60,56),point('both',50,62)]
    })] });

  visual('4.6','accounts-overview',common,'Which account records it?|どの勘定に記録するか|어느 계정에 기록할까?|在哪類帳目入帳？',
    'A transaction has two entries. An increase in goods exports may be matched by an increase in external bank assets.|取引には二つの記入がある。財輸出の増加は銀行の対外資産の増加と対応しうる。|거래에는 두 기록이 있다. 상품 수출 증가에 은행의 대외자산 증가가 대응할 수 있다.|每項交易有兩項分錄。貨物出口增加可同時令銀行對外資產上升。',
    { account:'Account|勘定|계정|帳目', transaction:'Typical entry|典型的な記録|대표적인 항목|典型項目',
      current:'Current|経常|경상|經常帳', capital:'Capital|資本|자본|資本帳', financial:'Financial|金融|금융|金融帳',
      trade:'Food exports|食料輸出|식품 수출|食品出口', transfer:'Capital grant|資本移転の贈与|자본 보조|資本捐助', loan:'Foreign bank loan|外国銀行の貸付|해외 은행 대출|外國銀行貸款'
    },{ rows:[['account','transaction'],['current','trade'],['capital','transfer'],['financial','loan']] });
  visual('4.6','current-rate',hl,'Stronger exports can appreciate the currency|輸出増が通貨高を招く場合|수출 호조는 통화 절상을 부를 수 있다|出口增可令本幣升值',
    'More export orders increase demand for local currency. Holding imports and financial flows fixed, the currency appreciates as demand shifts right. A deficit alone does not predict the exchange rate when capital flows can also move.|輸出注文が増えると自国通貨需要が増える。他の輸入・金融フローが一定なら、需要右移動で通貨高。資金移動も変わるため、赤字だけで為替は予測できない。|수출 주문이 늘면 자국 통화 수요가 늘어난다. 수입과 금융흐름이 같다면 수요의 우측 이동으로 통화가 절상된다. 자본 이동도 바뀔 수 있어 적자만으로 환율을 예측할 수 없다.|出口訂單增加提高本幣需求。在進口和金融流固定時，需求右移令本幣升值。資金流亦可變，單看赤字不能預測匯率。',
    { ...marketLabels, graph:'Export demand and the currency market|輸出需要と為替市場|수출 수요와 외환시장|出口需求及外匯市場' },{ panels:[currencyGraph('graph','floating')] });
  visual('4.6','j-curve',hl,'Why a trade balance may get worse before improving|貿易収支が改善前に悪化する理由|왜 무역수지는 개선되기 전에 악화될까?|為何貿易差額可能先跌後升',
    'After depreciation, higher import prices initially dominate while quantities adjust slowly. Later, a trade balance improvement is possible if export and import quantity responses are large enough. In the standard initially balanced model, the Marshall–Lerner condition requires the sum of absolute export and import demand elasticities to exceed 1.|通貨下落直後は数量調整が遅く、輸入価格の上昇が支配的。後に輸出入数量が十分反応すれば改善しうる。初期貿易均衡を仮定する標準モデルのマーシャル＝ラーナー条件では、輸出入需要弾力性の絶対値の合計が1を超える。|통화가치 하락 직후 수량 조정은 느려 수입가격 상승이 지배한다. 수출입 수량이 충분히 반응하면 이후 무역수지가 개선될 수 있다. 처음 무역균형인 표준 모형의 마셜·러너 조건은 수출·수입 수요 탄력성 절댓값 합이 1을 넘어야 한다는 것이다.|貶值後初期數量調整慢，進口價格上漲佔主導。若後來進出口量反應夠大，差額可改善。在初始貿易平衡的標準模型中，馬歇爾—勒納條件要求進出口需求彈性絕對值合計大於1。',
    { graph:'J-curve after depreciation|通貨下落後のJカーブ|통화가치 하락 후 J곡선|貶值後的J曲線',
      time:'Time after depreciation|通貨下落後の時間|통화가치 하락 후 시간|貶值後時間',
      balance:'Trade balance index (100 = balanced)|貿易収支指数（100＝均衡）|무역수지 지수(100=균형)|貿易差額指數（100＝平衡）',
      baseline:'Balanced trade reference (100)|貿易均衡の基準（100）|무역균형 기준(100)|貿易平衡基線（100）',
      j:'Trade balance path|貿易収支の経路|무역수지 경로|貿易差額路徑',
      fall:'Initial deterioration|初期の悪化|초기 악화|初期惡化',
      recovery:'Possible subsequent improvement|その後にありうる改善|이후 개선 가능|其後可能改善'
    }, { panels:[panel('graph','time','balance',12,200,{
      guides:[line('baseline',[[0,100],[12,100]])], curves:[line('j',[[0,100],[1,82],[2,74],[3,76],[4,85],[6,105],[8,121],[12,132]])],
      points:[point('fall',2,74),point('recovery',8,121)]
    })] });

  visual('4.3','decision-table',common,'A temporary tariff: what would justify it?|一時的関税を正当化するには|한시적 관세를 정당화하려면?|何時有理據徵收臨時關稅？',
    'Test the benefit and the cost separately. If protection creates no learning or security benefit, higher domestic prices are harder to justify.|利益と費用を分けて確認する。学習効果や安全保障への貢献がなければ、価格上昇を正当化しにくい。|이익과 비용을 따로 검토한다. 학습 효과나 안보 이익이 없다면 국내 가격 상승을 정당화하기 어렵다.|分開評估好處及代價。若保護未帶來學習或安全好處，較高本地價格便難以合理化。',
    { aim:'Claim|主張|주장|理據', evidence:'Evidence to seek|必要な証拠|확인할 근거|尋找的證據',
      jobs:'Jobs protected|雇用保護|고용 보호|保護就業', adjustment:'Jobs at risk and retraining options|失われる雇用と再訓練策|위험 일자리와 재훈련 대안|受威脅職位及再培訓方案',
      innovate:'Infant industry learns|幼稚産業の学習|유치산업 학습|幼稚產業學習', productivity:'Observable productivity gains|測定できる生産性向上|관찰 가능한 생산성 향상|可觀察的生產力提升',
      cost:'Consumers pay more|消費者の負担増|소비자 부담 증가|消費者多付', prices:'Price and household spending data|価格と家計支出のデータ|가격 및 가계지출 자료|價格及家庭開支數據'
    },{ rows:[['aim','evidence'],['jobs','adjustment'],['innovate','productivity'],['cost','prices']] });
  visual('4.4','integration-table',common,'What do members share?|加盟国は何を共有するか。|회원국은 무엇을 공유할까?|成員共享甚麼？',
    'Each step removes another barrier or pools another policy choice.|段階が進むごとに新たな障壁がなくなるか、政策決定が共有される。|단계마다 장벽을 하나 더 없애거나 정책 결정을 공유한다.|每進一步便取消多一項壁壘或共享多一項政策決定。',
    { type:'Arrangement|制度|협정|安排', added:'What is added?|追加されるもの|추가되는 내용|新增甚麼？',
      fta:'Free trade area|自由貿易地域|자유무역지대|自由貿易區', cu:'Customs union|関税同盟|관세동맹|關稅同盟',
      cm:'Common market|共同市場|공동시장|共同市場', mu:'Monetary union|通貨同盟|통화동맹|貨幣聯盟',
      internal:'Free trade within the bloc|域内自由貿易|역내 자유무역|區內自由貿易', external:'Common external tariffs|共通対外関税|공동 역외 관세|共同對外關稅',
      factors:'Free movement of labour and capital|労働・資本の自由移動|노동·자본의 자유 이동|勞工和資本自由流動',
      money:'Shared currency and monetary policy|共通通貨と金融政策|공동 통화와 통화정책|共同貨幣及貨幣政策'
    },{rows:[['type','added'],['fta','internal'],['cu','external'],['cm','factors'],['mu','money']]});
  visual('4.7','sustainable-choices',common,'One investment, several SDGs|一つの投資、複数のSDGs|한 투자, 여러 SDG|一項投資、數個目標',
    'An affordable clean-energy project can support reliable electricity, cleaner air and jobs. Its price and construction impacts also matter.|手頃なクリーンエネルギー投資は安定電力、きれいな空気、雇用を支えうる。価格と建設時の影響も重要。|저렴한 청정에너지 사업은 안정된 전력, 깨끗한 공기, 일자리를 지원할 수 있다. 비용과 건설 영향도 중요하다.|可負擔的潔淨能源項目可帶來穩定供電、空氣改善及就業。價格及建造影響亦重要。',
    { goal:'Goal|目標|목표|目標', link:'Possible channel|考えられる経路|가능한 경로|可能途徑',
      seven:'7 · Clean energy|7 · クリーンエネルギー|7 · 청정에너지|7 · 潔淨能源', access:'More reliable, affordable power|安定した手頃な電力|안정적이고 저렴한 전력|穩定且可負擔電力',
      three:'3 · Health|3 · 健康|3 · 건강|3 · 健康', fumes:'Less exposure to smoke|煙への曝露が減る|연기 노출 감소|減少吸入煙霧',
      eight:'8 · Decent work|8 · 働きがい|8 · 양질의 일자리|8 · 體面工作', jobs:'Maintenance and installation jobs|保守・設置の雇用|유지·설치 일자리|維修及安裝職位'
    },{ rows:[['goal','link'],['seven','access'],['three','fumes'],['eight','jobs']] });
  visual('4.8','indicator-comparison',common,'Same income, different outcomes|同じ所得、異なる成果|같은 소득, 다른 결과|收入相同，成果不同',
    'These invented economies have the same PPP income per person. Other indicators still tell different stories.|架空の両国は購買力平価一人当たり所得が同じだが、他の指標は違う姿を見せる。|가상 두 경제의 구매력평가 기준 1인당 소득은 같지만 다른 지표는 다른 모습을 보여준다.|兩個虛構經濟體的購買力平價人均收入相同，但其他指標各有不同。',
    { metric:'Indicator|指標|지표|指標', a:'Economy A|経済A|경제 A|經濟體A', b:'Economy B|経済B|경제 B|經濟體B',
      income:'GNI per capita (PPP dollars)|一人当たりGNI（PPPドル）|1인당 GNI(PPP 달러)|人均國民總收入（PPP元）',
      life:'Life expectancy (years)|平均寿命（年）|기대수명(년)|預期壽命（年）',
      school:'Mean years of schooling|平均就学年数|평균 취학연수|平均受教育年數',
      inc:9000, lifeA:73, lifeB:66, schoolA:8, schoolB:10
    },{ rows:[['metric','a','b'],['income','inc','inc'],['life','lifeA','lifeB'],['school','schoolA','schoolB']] });
  const loopNodes = [
    { key:'income',layer:'base',x:37,y:79,width:26,height:13 },
    { key:'saving',layer:'base',x:69,y:46,width:28,height:13 },
    { key:'investment',layer:'base',x:34,y:13,width:32,height:13 },
    { key:'productivity',layer:'base',x:3,y:46,width:27,height:13 }
  ];
  const loopEdges = [
    { ...line('edge1',[[56,79],[73,59]]), from:'income',to:'saving' },
    { ...line('edge2',[[75,46],[61,26]]), from:'saving',to:'investment' },
    { ...line('edge3',[[39,26],[24,46]]), from:'investment',to:'productivity' },
    { ...line('edge4',[[24,59],[42,79]]), from:'productivity',to:'income' }
  ];
  visual('4.9','poverty-cycle',common,'The poverty trap is a feedback loop|貧困の罠は悪循環|빈곤의 덫은 악순환|貧窮陷阱是反饋循環',
    'Low income limits savings, reducing investment in skills and equipment. Low productivity then keeps income low. Access to well-designed finance or public training can interrupt the loop.|低所得で貯蓄が少なく、技能や設備への投資が不足する。低生産性が再び低所得につながる。適切な融資や公的訓練で連鎖を断てる可能性がある。|낮은 소득이 저축을 제한해 숙련과 장비 투자를 줄인다. 낮은 생산성은 다시 소득을 낮게 유지한다. 잘 설계된 금융이나 공공 훈련이 이 고리를 끊을 수 있다.|低收入限制儲蓄，減少技能及設備投資。低生產力又維持低收入。合適的融資或公共培訓可打破循環。',
    { graph:'Poverty loop|貧困の循環|빈곤의 악순환|貧窮循環',
      income:'Low income|低所得|낮은 소득|低收入', saving:'Low savings|少ない貯蓄|낮은 저축|低儲蓄',
      investment:'Low investment|少ない投資|낮은 투자|低投資', productivity:'Low productivity|低生産性|낮은 생산성|低生產力',
      edge1:'Income constrains savings|所得が貯蓄を制約|소득이 저축을 제약|收入限制儲蓄',
      edge2:'Savings constrain investment|貯蓄が投資を制約|저축이 투자를 제약|儲蓄限制投資',
      edge3:'Investment constrains productivity|投資が生産性を制約|투자가 생산성을 제약|投資限制生產力',
      edge4:'Productivity constrains income|生産性が所得を制約|생산성이 소득을 제약|生產力限制收入'
    },{ panels:[{key:'graph',axisFree:true,xMax:100,yMax:100,nodes:loopNodes,edges:loopEdges}] });
  visual('4.10','strategy-capacity',common,'Better infrastructure can shift the PPC|インフラ改善でPPCが動く|인프라 개선은 PPC를 이동시킬 수 있다|改善基建可令PPC移動',
    'Reliable electricity reduces downtime. The economy can sustain more farm goods and more manufactured goods with its resources, shifting the frontier out. The gain depends on project quality and access.|安定電力で停止時間が減り、同じ資源で農産品も工業品も持続的に多く生産でき、曲線は外へ動く。効果は事業品質と利用可能性に依存する。|안정적인 전력은 가동중단을 줄인다. 자원으로 농산물과 공산품을 더 많이 지속 생산할 수 있어 PPC가 바깥으로 이동한다. 이익은 사업 품질과 접근성에 달렸다.|穩定電力減少停工。經濟體可用其資源持續增產農產品及製成品，PPC外移。得益視乎項目質素及能否使用。',
    { graph:'Production possibilities (illustrative)|生産可能性（例示）|생산가능성(예시)|生產可能性（示例）',
      goods:'Manufactured goods (index)|工業品（指数）|공산품(지수)|製成品（指數）',
      crops:'Farm goods (index)|農産品（指数）|농산물(지수)|農產品（指數）',
      old:'PPC₀: unreliable electricity|PPC₀：不安定な電力|PPC₀: 불안정한 전력|PPC₀：供電不穩',
      next:'PPC₁: more reliable electricity|PPC₁：安定した電力|PPC₁: 더 안정적인 전력|PPC₁：較穩定供電'
    },{ panels:[panel('graph','goods','crops',100,100,{
      curves:[line('old',[[0,70],[25,65],[45,53],[58,35],[65,17],[68,0]]),line('next',[[0,91],[30,85],[57,71],[74,45],[83,23],[89,0]])]
    })] });
  visual('4.10','sdg-data',common,'SDG 3.2: under-five mortality fell in both countries|SDG 3.2：両国で5歳未満死亡率が低下|SDG 3.2: 두 국가의 5세 미만 사망률 하락|SDG 3.2：兩國五歲以下死亡率均下跌',
    'Deaths per 1,000 live births, UNICEF. Bangladesh shows a larger reduction and Viet Nam a lower current rate in this 2000–2024 comparison. The SDG target is 25 or below.|出生千人当たり死亡数、ユニセフ。2000〜2024年の比較でバングラデシュの減少幅が大きく、ベトナムの2024年の値が低い。SDGの目標は25以下。|유니세프 출생아 1,000명당 사망 수이다. 2000~2024년에 방글라데시의 감소 폭이 더 크고 베트남의 2024년 수치가 더 낮다. SDG 목표는 25 이하이다.|聯合國兒童基金會每千活產死亡數。2000至2024年孟加拉跌幅較大，越南2024年水平較低。目標為25或以下。',
    { country:'Country|国|국가|國家', bangladesh:'Bangladesh|バングラデシュ|방글라데시|孟加拉', vietnam:'Viet Nam|ベトナム|베트남|越南',
      initialYear:2000, endYear:2024, bStart:85.5, bEnd:30.5, vStart:30.3, vEnd:17.3
    },{ rows:[['country','initialYear','endYear'],['bangladesh','bStart','bEnd'],['vietnam','vStart','vEnd']] });

  visual('4.10','sdg-energy',common,'SDG 7: urban electricity access (%)|SDG 7：都市部の電力アクセス率（%）|SDG 7: 도시 전기 접근률(%)|目標7：城市用電普及率（%）',
    'UN-Habitat reports the percentage of urban residents with electricity access. The gap narrowed substantially from 2010 to 2023. The data measure access in cities. Rural coverage and supply reliability require separate measures.|出典：国連ハビタット。都市人口のうち電力を利用できる人の割合。2010年から2023年に差が大きく縮まった。農村部や供給の安定性は別の指標で測る。|출처는 유엔 해비타트다. 도시 인구 중 전기를 이용할 수 있는 비율이며, 2010~2023년에 격차가 크게 줄었다. 농촌 보급률과 공급 안정성은 별도 지표로 확인해야 한다.|聯合國人居署數據，指可用電的城市人口百分比。2010至2023年間差距大幅收窄。鄉郊覆蓋和供電可靠程度須另用其他指標。',
    { country:'Country|国|국가|國家', bangladesh:'Bangladesh|バングラデシュ|방글라데시|孟加拉', vietnam:'Viet Nam|ベトナム|베트남|越南',
      initialYear:2010, endYear:2023, bStart:90.1, bEnd:99.5, vStart:99.9, vEnd:100
    },{ rows:[['country','initialYear','endYear'],['bangladesh','bStart','bEnd'],['vietnam','vStart','vEnd']] });

  function practice(id, prompt, steps, conclusion, quizQuestion, choices, answer, challenge, hint, modelAnswer, rubric) {
    const lesson = lessonData.find(item => item.id === id);
    lesson.activity = [prompt, ...steps, conclusion, quizQuestion, choices.map(choice => choice[0]),
      choices.map(choice => choice[1]), answer, challenge, hint, modelAnswer, rubric];
  }

  practice('4.2','A small economy imposes a tariff on imported bicycles.|小国が輸入自転車に関税をかける。|소규모 경제가 수입 자전거에 관세를 부과한다.|小型經濟體對進口單車徵關稅。',
    ['Importers face a tax on each bicycle, raising the domestic price.|輸入業者に自転車一台ごとの税がかかり、国内価格が上がる。|수입업자에게 자전거 한 대당 세금이 부과되어 국내 가격이 오른다.|進口商每輛付稅，本地價格上升。',
     'At the higher price domestic producers expand, and consumers buy fewer bicycles.|価格上昇で国内生産が増え、消費者の購入が減る。|가격이 오르면 국내 생산은 늘고 소비자는 덜 구매한다.|價格上升使本地生產增加，消費者少買。',
     'The gap between domestic production and purchases shrinks. The government collects tax on the remaining imports.|国内生産と購入の差が縮まり、政府は残る輸入に課税する。|국내 생산과 구매의 격차가 줄고 정부는 남은 수입에 세금을 걷는다.|本地生產與購買量差距收窄，政府對餘下進口收稅。'],
    'Domestic producers gain and imports fall, while consumers face higher prices.|国内生産者は得をし、輸入は減り、消費者は高い価格に直面する。|국내 생산자는 이익을 얻고 수입은 줄며 소비자는 더 높은 가격을 낸다.|本地生產者受惠，進口減少，消費者面對較高價格。',
    'Who normally receives quota rent if import licenses are given away?|輸入免許を無償配布すると誰がレントを得るか。|수입 면허를 무상 배분하면 누가 쿼터 지대를 얻는가?|若免費發放進口牌照，誰通常獲配額租值？',
    [['All households|すべての家計|모든 가구|所有家庭','Households pay the higher price.|家計は高い価格を支払う。|가구는 더 높은 가격을 낸다.|家庭須付較高價。'],
     ['License holders|免許保有者|면허 보유자|持牌者','They can buy at the world price and sell at the higher home price.|世界価格で買い国内高価格で売れる。|세계가격에 사서 높은 국내가격에 팔 수 있다.|可按國際價買入再以較高本地價售出。'],
     ['Government automatically|自動的に政府|자동으로 정부|政府自動獲得','Government would need to auction the licenses or otherwise charge for them.|政府収入には競売または課金が必要。|정부 수입을 얻으려면 경매나 수수료가 필요하다.|政府須拍賣或收費才可獲益。'],
     ['All foreign producers|すべての海外生産者|모든 해외 생산자|所有外國生產者','Only the party entitled to the price wedge captures the rent.|価格差を受け取る権利のある者が得る。|가격 차액을 받을 권리를 가진 자가 얻는다.|有權取得價差的一方才獲租值。']],
    1,'Explain why a tariff and a quota with the same import quantity can give the government different revenue.','Track the recipient of the price wedge.|価格差の受取人を追う。|가격 차액의 수취인을 확인한다.|追蹤誰取得價差。',
    'Tariff revenue equals the per-unit tariff times imports. Quota rent equals the price wedge times licensed imports. With free licenses it accrues to license holders; selling licenses may transfer it to government.',
    ['Identify tariff receipts.','Identify quota rent.','Condition the government’s revenue on license allocation.']);

  practice('4.3','A government proposes a two-year tariff on imported batteries to help entrants learn.|新規企業の学習を支える二年間の電池輸入関税案がある。|정부가 신생 기업의 학습을 위해 2년간 배터리 관세를 제안한다.|政府建議向進口電池徵收兩年關稅以助新廠學習。',
    ['Identify the claimed learning spillover.|主張される学習の波及を特定する。|주장하는 학습 파급효과를 찾는다.|找出聲稱的學習外溢效益。',
     'Compare consumer prices, jobs and alternatives such as training.|消費者価格、雇用、訓練など代替策を比較する。|소비자 가격, 고용, 훈련 등 대안을 비교한다.|比較價格、就業及培訓等替代方案。',
     'Set an expiry and test whether unit costs fall.|期限を設定し単位費用の低下を測る。|종료 시점을 정하고 단위비용 하락을 검증한다.|定下期限並檢查單位成本有否下跌。'],
    'Continue support only if evidence justifies the cost.|費用に見合う証拠がある場合のみ支援を続ける。|근거가 비용을 정당화할 때만 지원한다.|證據證明成本合理才繼續支援。',
    'Which finding most supports the infant-industry claim?|幼稚産業の主張を最も支持する結果は何か。|유치산업 주장을 가장 뒷받침하는 결과는?|哪個發現最支持幼稚產業理據？',
    [['Retail prices rose.|小売価格が上昇した。|소매 가격이 올랐다.|零售價升了。','Higher prices are an immediate cost to households.|価格上昇は家計の直接費用。|가격 상승은 가계의 즉각적 비용이다.|價格升是家庭的即時成本。'],
     ['Tariff revenue is high.|関税収入が多い。|관세 수입이 높다.|關稅收入高。','Revenue documents imports and the tax, not learning.|税収は輸入と税を反映し、学習を測らない。|세수는 수입과 세율을 보여주며 학습을 나타내지 않는다.|稅收反映進口和稅項，並非學習。'],
     ['Unit costs fall as workers gain experience.|作業者が経験を積み単位費用が下がる。|노동자 경험이 쌓여 단위비용이 낮아진다.|工人累積經驗後單位成本下降。','Learning can make firms competitive after protection ends.|学習で保護終了後も競争できる可能性がある。|학습으로 보호 종료 후 경쟁할 수 있다.|學習可令企業在保護結束後仍具競爭力。'],
     ['Partners threaten retaliation.|相手国が報復を予告する。|교역 상대가 보복을 예고한다.|貿易伙伴威脅報復。','Retaliation risks hurting unrelated exporters.|報復は無関係な輸出企業にも損害を与える。|보복은 다른 수출자에게도 피해를 줄 수 있다.|報復可能傷害無關的出口商。']],
    2,'Evaluate the case for a time-limited tariff on batteries in a small economy.','Identify a measurable gain and a cheaper alternative.|測定可能な利益と費用の少ない代替策を考える。|측정 가능한 이익과 저비용 대안을 찾는다.|找出可量度的得益及成本較低的替代方案。',
    'A temporary tariff could buy learning time, but the policy raises input and consumer prices and risks retaliation. If worker skills are the constraint, training directly targets it. Protect only with credible learning evidence and an expiry.',
    ['Explain the learning rationale.','Trace one stakeholder cost.','Justify a conditional recommendation.']);

  practice('4.4','Two countries remove tariffs between themselves, then adopt the same tariff on outsiders.|二国が域内関税をなくし、域外に同じ関税を設定する。|두 나라가 역내 관세를 없앤 뒤 역외 관세를 통일한다.|兩國取消彼此關稅，然後統一對外關稅。',
    ['Removing internal tariffs is free trade within the bloc.|域内関税撤廃で域内自由貿易になる。|내부 관세 철폐로 역내 자유무역이 된다.|取消區內關稅即區內自由貿易。',
     'A common external tariff adds another commitment.|共通対外関税は追加の約束。|공동 역외 관세는 추가 약속이다.|共同對外關稅是新增安排。',
     'Check whether workers and capital can move freely before calling it a common market.|共同市場と呼ぶ前に労働・資本の自由移動を確認する。|공동시장이라 부르기 전 노동·자본의 자유 이동을 확인한다.|稱為共同市場前，確認勞工和資本可否自由流動。'],
    'The arrangement is a customs union.|この制度は関税同盟。|이 형태는 관세동맹이다.|這是關稅同盟。',
    'Which feature distinguishes a common market from a customs union?|共同市場を関税同盟と区別する特徴は何か。|공동시장과 관세동맹을 구별하는 특징은?|共同市場與關稅同盟有何分別？',
    [['Free movement of factors|生産要素の自由移動|생산요소의 자유 이동|生產要素自由流動','Labour and capital mobility add to a customs union.|労働・資本の移動が関税同盟に加わる。|관세동맹에 노동·자본 이동이 더해진다.|在關稅同盟上加勞工及資本流動。'],
     ['Common external tariff only|共通対外関税のみ|공동 역외 관세만|僅共同對外關稅','That already defines the customs union with internal free trade.|それは域内自由貿易とともに関税同盟の条件。|그것은 역내 자유무역과 함께 관세동맹의 조건이다.|這與區內自由貿易已構成關稅同盟。'],
     ['A single world tariff|世界共通の関税|전 세계 동일 관세|全球統一關稅','A bloc is an agreement among members.|経済圏は加盟国の協定。|블록은 회원국 사이 협정이다.|貿易集團只是成員間協議。'],
     ['A shared central bank is required|共通中央銀行が必要|공동 중앙은행이 필수|必須設共同央行','Shared monetary policy belongs to a monetary union.|共通金融政策は通貨同盟の特徴。|공동 통화정책은 통화동맹의 특징이다.|共同貨幣政策是貨幣聯盟的特徵。']],
    0,'Explain two benefits and one cost of joining a common market.','Separate goods-market effects from labour mobility.|財市場と労働移動を分ける。|상품시장 효과와 노동 이동을 구분한다.|區分產品市場與勞工流動。',
    'A larger customer base may let firms gain scale economies. Workers can seek jobs across borders. Common rules may narrow national choices and exposed firms may need to adjust.',
    ['Link market access to scale.','Explain a factor mobility benefit.','Identify an adjustment or policy cost.']);

  practice('4.5','The quote rises from 0.80 to 0.88 USD per local dollar.|為替は自国通貨1当たり0.80から0.88米ドルに上がる。|환율이 현지 통화당 0.80에서 0.88 USD로 오른다.|匯率由每本地元0.80升至0.88美元。',
    ['Read the quote as USD paid for one local dollar.|自国通貨1の購入に必要な米ドルとして読む。|현지 통화 한 단위를 사는 USD로 읽는다.|讀作購入一個本地元須付的美元。',
     'Subtract the old rate from the new rate: 0.08.|新相場から旧相場を引くと0.08。|새 환율에서 이전 환율을 빼면 0.08이다.|新率減舊率得0.08。',
     'Divide by 0.80 and multiply by 100.|0.80で割り100を掛ける。|0.80으로 나누고 100을 곱한다.|除以0.80再乘100。'],
    'The local dollar appreciates by 10%.|自国通貨は10％上昇する。|현지 통화는 10% 절상된다.|本地貨幣升值10%。',
    'With everything else fixed, what can higher export demand do to the local currency under a float?|他が一定なら輸出需要増は変動相場で通貨にどう作用するか。|다른 조건이 같을 때 수출 수요 증가는 변동환율에서 어떤 영향을 주는가?|其他因素不變時，出口需求升在浮動匯率下有何影響？',
    [['It shifts currency supply left directly.|直接に通貨供給が左へ移る。|통화 공급을 직접 왼쪽으로 이동시킨다.|直接令本幣供應左移。','Foreign buyers need local currency, which affects demand.|外国の買い手が自国通貨を求め、需要に作用する。|외국 구매자가 자국 통화를 원하므로 수요가 변한다.|海外買家需要本幣，影響需求。'],
     ['It must lead to devaluation.|必ず公定平価の切下げになる。|반드시 평가절하로 이어진다.|必令官方貶值。','Devaluation is an official lowering of a fixed parity.|切下げは固定平価の公式な引下げ。|평가절하는 고정 기준의 공식 하향이다.|官方貶值是調低固定平價。'],
     ['It automatically lowers interest rates.|金利を自動的に下げる。|금리를 자동으로 낮춘다.|自動令利率下調。','Export demand does not set the policy interest rate.|輸出需要が政策金利を決めるわけではない。|수출 수요가 정책금리를 정하지 않는다.|出口需求不決定政策利率。'],
     ['It raises currency demand and can appreciate the currency.|通貨需要を増やし増価を招きうる。|통화 수요를 높여 절상을 유도할 수 있다.|增加本幣需求並可令其升值。','A higher market price means appreciation in this quote.|この表示では市場価格の上昇が増価。|이 표시에서 시장 가격 상승이 절상이다.|以這報價表示，市場價上升即升值。']],
    3,'Explain how a currency depreciation can raise both consumer prices and output in the short run.','Trace net exports and imported inputs separately.|純輸出と輸入投入物は別に考える。|순수출과 수입 투입물을 따로 추적한다.|分開追蹤淨出口及進口投入。',
    'If volumes respond enough, net exports rise and increase AD, raising real output and the price level in the short run. Imported input costs can also raise prices. Output rises if the demand effect dominates any adverse supply response.',
    ['Condition the net export response.','Trace the AD change to short-run output and prices.','Distinguish the imported-cost channel.']);

  practice('4.6','The current account is −20 and the capital account is +2, with no statistical discrepancy.|経常収支−20、資本収支＋2、誤差なし。|경상수지 −20, 자본수지 +2, 통계 오차는 없다.|經常帳−20，資本帳＋2，無統計誤差。',
    ['Add the current and capital balances: −18.|経常収支と資本収支の和は−18。|경상·자본 수지를 더하면 −18이다.|經常帳加資本帳為−18。',
     'Use net financial inflow as positive.|金融純流入を正とする。|금융 순유입을 양으로 둔다.|金融淨流入作正數。',
     'Find the offset: −18 + 18 = 0.|相殺項目は−18＋18＝0。|상쇄 항목은 −18+18=0이다.|找抵銷項目：−18＋18＝0。'],
    'The financial account is +18 in this convention.|この符号規約では金融勘定＋18。|이 부호 규약에서 금융계정은 +18이다.|在此符號慣例金融帳為＋18。',
    'Where does a foreign loan received by a resident firm enter?|国内企業が受けた海外融資はどの勘定か。|국내 기업이 받은 외국 대출은 어디에 기록되는가?|本地企業獲外國貸款要記在哪類帳？',
    [['Secondary income|第二次所得|이전소득|二次收入','Current transfers do not create a repayment obligation.|経常移転は返済義務を生まない。|경상이전은 상환 의무를 만들지 않는다.|經常轉移不構成還款義務。'],
     ['Capital transfers|資本移転|자본 이전|資本轉移','A loan changes a liability; debt forgiveness is a different transaction.|融資は負債を変え、債務免除とは異なる。|대출은 부채를 바꾸며 채무 탕감과 다르다.|貸款改變負債，與免除債務不同。'],
     ['Financial account|金融勘定|금융계정|金融帳','The loan increases the firm’s external financial liabilities.|企業の対外金融負債が増える。|기업의 대외 금융부채가 늘어난다.|貸款增加企業對外金融負債。'],
     ['Goods imports|財の輸入|상품 수입|貨物進口','A loan can finance an import, but it is recorded separately.|融資で輸入を賄えても別に記録する。|수입을 대출로 결제할 수 있지만 따로 기록한다.|貸款可支援進口，但兩者分開入帳。']],
    2,'Explain why a current-account deficit need not indicate an immediate financing crisis.','Look at how it is financed and what the funds buy.|資金調達方法と資金の用途を見る。|조달 방식과 자금 사용처를 본다.|查看融資方式及資金用途。',
    'A deficit may be matched by stable inward direct investment financing productive capacity. Financing risk depends on the maturity and currency of liabilities, creditor confidence and future returns. Short-term foreign borrowing can create refinancing risks.',
    ['Identify offsetting external finance.','Explain productive investment benefits.','Distinguish a financing risk.']);

  practice('4.7','A village replaces diesel generators with reliable solar power.|村がディーゼル発電を安定した太陽光発電に替える。|마을이 디젤 발전기를 안정적인 태양광 발전으로 바꾼다.|村落改用可靠的太陽能取代柴油發電。',
    ['Count households gaining reliable electricity.|安定電力が届いた世帯を数える。|안정적인 전기를 얻는 가구를 센다.|數出獲穩定供電的家庭。',
     'Check affordability and exposure to smoke.|料金の負担と煙への曝露を確認する。|비용 부담과 연기 노출을 확인한다.|檢查可負擔程度及煙霧暴露。',
     'Check battery disposal and long-term maintenance.|電池処分と長期保守を確認する。|배터리 폐기와 장기 유지관리를 확인한다.|檢查電池處理及長期保養。'],
    'Evaluate benefits now and costs to future generations.|現在の利益と将来世代の費用を評価する。|현재 이익과 미래 세대 비용을 평가한다.|評估目前得益及後代代價。',
    'Which evidence best captures a sustainability trade-off?|持続可能性の得失を最も捉える証拠は何か。|지속가능성의 상충을 가장 잘 보여주는 근거는?|哪些證據最反映可持續性的取捨？',
    [['GDP for one month only|一か月のGDPのみ|한 달 GDP만|僅一個月GDP','Monthly output misses future and environmental effects.|月次生産では将来・環境効果を見落とす。|월 생산량은 미래·환경 효과를 놓친다.|每月產出忽略未來和環境效果。'],
     ['Electricity access and long-run waste impacts|電力アクセスと長期廃棄物影響|전력 접근과 장기 폐기물 영향|供電普及及長期廢物影響','They capture a current gain and a possible future cost.|現在の利益と将来の費用を捉える。|현재 이익과 잠재 미래 비용을 포착한다.|同時反映當代得益和潛在長期代價。'],
     ['Installed panels only|設置パネル枚数のみ|설치한 패널 수만|僅太陽能板數目','Equipment counts hide who gains energy access.|設備数は誰が電力を使えるか示さない。|장비 대수로는 누가 전기를 쓰는지 알기 어렵다.|設備數目不能顯示誰獲供電。'],
     ['The contractor’s revenue only|業者売上のみ|시공사 매출만|僅承建商收入','Revenue is one stakeholder’s outcome.|売上は一利害関係者の結果にすぎない。|매출은 한 이해관계자의 결과이다.|收入只反映一個持份者。']],
    1,'Evaluate whether subsidizing the village solar project promotes sustainable development.','Compare current access with life-cycle costs.|現在のアクセスと全期間費用を比較する。|현재 접근과 전체 수명 비용을 비교한다.|比較目前用電普及及全期成本。',
    'Cleaner and more reliable electricity can raise health and productivity. Poorly designed subsidies or costly disposal can shift burdens to future taxpayers and residents. Judge the policy using access, emissions, funding and maintenance evidence.',
    ['Link electricity access to a current welfare gain.','Identify a future burden.','Use evidence in the judgement.']);

  practice('4.8','A and B have the same PPP-adjusted income per person but different health and education outcomes.|AとBはPPP一人当たり所得が同じだが健康・教育の成果が違う。|A와 B의 PPP 1인당 소득은 같으나 건강·교육 성과는 다르다.|A和B的PPP人均收入相同，健康及教育成果不同。',
    ['Compare the income measure first.|まず所得指標を比較する。|먼저 소득 지표를 비교한다.|先比較收入指標。',
     'Compare life expectancy next.|次に平均寿命を比べる。|다음으로 기대수명을 비교한다.|再比較預期壽命。',
     'Compare mean years of schooling separately.|平均就学年数は別に比べる。|평균 취학연수를 따로 비교한다.|另比較平均受教育年數。'],
    'A single income measure hides differences in well-being.|一つの所得指標は福祉の差を隠す。|소득 지표 하나는 후생 차이를 가린다.|只看收入會掩蓋福祉差異。',
    'Which comparison isolates the effect of inequality on measured human development?|測定した人間開発への不平等の影響に注目する比較はどれか。|측정된 인간개발에서 불평등 효과를 보여주는 비교는?|哪項比較反映不平等對所量度人類發展的影響？',
    [['GDP versus GNI|GDPとGNI|GDP와 GNI|GDP與GNI','That primarily distinguishes production location from resident income.|主に生産場所と居住者所得の違いを示す。|주로 생산 위치와 거주자 소득을 구분한다.|主要區分生產所在地及居民收入。'],
     ['HDI versus IHDI|HDIとIHDI|HDI와 IHDI|HDI與IHDI','IHDI adjusts HDI dimensions for their distribution.|IHDIはHDI各面を分配で調整する。|IHDI는 HDI 각 차원을 분포에 따라 조정한다.|IHDI按各層面的分配調整HDI。'],
     ['Nominal versus PPP income only|名目所得とPPP所得のみ|명목소득과 PPP 소득만|只比名義及PPP收入','Price adjustment is not a distribution adjustment.|価格調整は分配調整と異なる。|가격 조정은 분배 조정과 다르다.|價格調整與分配調整不同。'],
     ['Output versus exports|生産と輸出|산출과 수출|產出與出口','These measure production and trade, not distributed capabilities.|生産と貿易を測り、能力の分布は測らない。|생산과 무역을 측정하며 역량 분포를 측정하지 않는다.|這量度生產與貿易，不反映能力分配。']],
    1,'Explain why economic growth can coexist with little improvement in health or education.','Trace who receives the growth gains.|成長の利益を誰が得るか追う。|누가 성장의 과실을 얻는지 추적한다.|追蹤增長得益落在誰手。',
    'If growth is concentrated among high-income households or the government cannot collect and use tax effectively, extra output need not expand health or education access. Pollution can also offset health gains.',
    ['Explain a distribution mechanism.','Connect institutions to public services.','Give an offsetting example.']);

  practice('4.9','A community has low incomes and banks rarely lend to small farms.|地域の所得が低く、銀行は小規模農家にほとんど貸さない。|지역 소득이 낮고 은행은 소규모 농가에 거의 대출하지 않는다.|社區收入低，銀行甚少借貸予小農戶。',
    ['Low income leaves little to save.|低所得では貯蓄に回せる額が少ない。|저소득은 저축 여력을 줄인다.|低收入難儲蓄。',
     'Limited savings and credit prevent equipment investment.|貯蓄と融資の不足が設備投資を妨げる。|저축·신용 부족은 장비 투자를 막는다.|儲蓄及貸款不足阻礙設備投資。',
     'Low productivity keeps farm income low.|生産性が低く農業所得が上がらない。|낮은 생산성은 농가소득을 낮게 유지한다.|低生產力令農戶收入持續偏低。'],
    'Affordable finance or pooled equipment could interrupt the loop.|手頃な融資や設備の共同利用で循環を断ちうる。|저렴한 금융이나 공동 장비가 고리를 끊을 수 있다.|可負擔的信貸或共用設備有機會打破循環。',
    'Which intervention directly tackles the lack of affordable finance in the example?|例の手頃な金融不足に直接対応するのはどれか。|사례의 저렴한 금융 부족을 직접 해결하는 정책은?|哪個措施直接應對例中的可負擔信貸短缺？',
    [['Higher tool tariffs|農具関税の引上げ|농기구 관세 인상|提高農具關稅','A higher tool price can make the investment gap larger.|道具の値上がりは投資不足を広げうる。|도구 가격 상승은 투자 격차를 넓힐 수 있다.|工具漲價可加大投資缺口。'],
     ['A more expensive vehicle registration process|車両登録費の引上げ|차량 등록 비용 인상|提高車輛登記費','This does not supply finance for farm equipment.|農機具向け資金を供給しない。|농기구 구입 금융을 제공하지 않는다.|這不提供農具融資。'],
     ['Targeted affordable lending with sound screening|審査を伴う手頃な対象別融資|적절히 심사하는 저비용 표적 대출|有妥善審批的針對性可負擔借貸','Credit can fund investment; screening reduces repayment risk.|信用で投資を賄い、審査は返済リスクを下げる。|신용은 투자를 돕고 심사는 상환 위험을 줄인다.|貸款可籌資投資，審批降低還款風險。'],
     ['A general cut to local health provision|一律の地域医療削減|지역 의료의 일괄 감축|普遍削減本地醫療','Reduced health access can worsen productivity and income.|医療機会の低下は生産性と所得を悪化させうる。|의료 접근 감소는 생산성과 소득을 악화할 수 있다.|醫療可及性降低可損生產力及收入。']],
    2,'Explain how weak property rights can reinforce a poverty trap.','Work through collateral, investment and future income.|担保、投資、将来所得の順で考える。|담보, 투자, 미래 소득 순으로 살핀다.|按抵押、投資及未來收入推理。',
    'Uncertain land rights deter long-term improvement and can prevent land from serving as collateral. Less credit reduces investment and productivity. Low future income then limits savings and access to other assets.',
    ['Connect rights to collateral or investment security.','Trace the productivity effect.','Close the income and saving feedback loop.']);

  practice('4.10','Compare under-five mortality in Bangladesh and Viet Nam from 2000 to 2024.|2000年から2024年のバングラデシュとベトナムの5歳未満死亡率を比較する。|2000~2024년 방글라데시와 베트남의 5세 미만 사망률을 비교한다.|比較孟加拉和越南2000至2024年的五歲以下死亡率。',
    ['Bangladesh fell from 85.5 to 30.5: a reduction of 55.0.|バングラデシュは85.5から30.5、55.0低下。|방글라데시는 85.5에서 30.5로 55.0 하락했다.|孟加拉85.5跌至30.5，跌55.0。',
     'Viet Nam fell from 30.3 to 17.3: a reduction of 13.0.|ベトナムは30.3から17.3、13.0低下。|베트남은 30.3에서 17.3으로 13.0 하락했다.|越南30.3跌至17.3，跌13.0。',
     'Compare 2024 values with the target of 25 deaths per 1,000 live births.|2024年値を出生千人当たり25の目標と比較する。|2024년 수치를 출생아 1,000명당 25라는 목표와 비교한다.|與每千活產死亡25的目標比較2024年數值。'],
    'Viet Nam is below the threshold; Bangladesh had the larger absolute fall.|ベトナムは基準未満、バングラデシュの低下幅はより大きい。|베트남은 기준 미만이고 방글라데시의 절대 감소 폭이 더 크다.|越南低於門檻，孟加拉絕對跌幅較大。',
    'What can this two-country comparison establish?|この二国比較で何がわかるか。|두 국가의 비교로 무엇을 확인할 수 있는가?|這兩國比較可確立甚麼？',
    [['Viet Nam had the larger absolute reduction.|ベトナムの低下幅がより大きい。|베트남의 절대 감소가 더 컸다.|越南絕對跌幅較大。','13.0 is smaller than 55.0.|13.0は55.0より小さい。|13.0은 55.0보다 작다.|13.0小於55.0。'],
     ['Both countries reached the threshold in 2024.|両国とも2024年に目標を達成した。|두 나라 모두 2024년에 목표에 도달했다.|兩國2024年均達標。','Bangladesh remained 5.5 above the threshold.|バングラデシュは基準より5.5高い。|방글라데시는 기준보다 5.5 높았다.|孟加拉仍高於門檻5.5。'],
     ['A particular health program caused all of the reduction.|一つの保健事業が低下全体を引き起こした。|한 가지 보건 사업이 감소 전체를 일으켰다.|某個醫療項目造成全部跌幅。','Outcome data alone cannot identify a causal contribution.|成果データだけでは因果効果を特定できない。|결과 데이터만으로 인과적 기여를 확인할 수 없다.|只用成果數據無法確定因果貢獻。'],
     ['Both improved, but had different 2024 outcomes against the target.|両国は改善したが2024年の目標達成状況は異なる。|두 나라 모두 개선됐지만 2024년 목표 달성은 달랐다.|兩國均有改善，但2024年達標情況不同。','Both estimates fell, while only Viet Nam was below 25.|両国で減少したが、25未満はベトナムだけ。|두 추정치 모두 감소했지만 25 미만은 베트남뿐이다.|兩國估算都下跌，只有越南低於25。']],
    3,'Recommend an intervention if unreliable electricity is the binding constraint on manufacturing and clinic services.','Use the PPC and identify evidence about promising providers.|PPCを用い、供給者の有効性を示す証拠を考える。|PPC를 활용하고 공급자에 관한 근거를 찾는다.|用PPC，找出有潛力供應者的證據。',
    'Investment in reliable power can shift the PPC outward and improve clinic service continuity. Choose a transparent procurement or regulated provision model based on expected uptime, rural access, maintenance costs and financing. Compare targeted grid upgrades with distributed generation.',
    ['Link reliable energy to capacity and service provision.','Compare feasible forms of provision.','Give a measurable condition for the recommendation.']);

  function limitationFor(index) {
    return read('Outcomes depend on the assumptions and local evidence.|結果は前提と現地の証拠に依存する。|결과는 가정과 현지 근거에 달려 있다.|結果視乎假設及本地證據。',index);
  }
  function copyLesson(source, index) {
    const [prompt, step1, step2, step3, conclusion, quizQuestion, options, feedback, answer, challenge, hint, modelAnswer, rubric] = source.activity;
    const visual = visualData[source.id][0].copy[locales[index]];
    return {
      title: read(source.title,index),
      summary: read(source.question,index),
      question: read(source.question,index),
      terms: source.terms.map(([term,definition]) => ({ term, definition:read(definition,index) })),
      sections: source.sections.map(([id,scope,heading,...body]) => ({
        id, ...(index === 0 ? {scope} : {}), heading:read(heading,index), body:body.map(value => read(value,index)), limitation:limitationFor(index)
      })),
      modelPrompt: visual.caption,
      modelAssumption: read('Diagram values are illustrative unless a data source is named.|出典が示されない図の数値は例示用。|출처를 표시하지 않은 도표 값은 예시이다.|圖表數值為示例，另列來源者除外。',index),
      modelLimitation: limitationFor(index),
      worked: { prompt:read(prompt,index), steps:[step1,step2,step3].map(value => read(value,index)), conclusion:read(conclusion,index) },
      quiz: { ...(index === 0 ? {scope:common} : {}), question:read(quizQuestion,index), options:options.map(value => read(value,index)), feedback:feedback.map(value => read(value,index)), ...(index === 0 ? {answer} : {}) },
      challenge: index === 0 ? { scope:common, command:challenge.split(' ')[0], marks:rubric.length, prompt:challenge, hint:read(hint,index), modelAnswer, rubric } : { hint:read(hint,index) },
      coverage: objectiveData[source.id].map(([key, ,evidence,description]) => ({
        id:source.id + '.' + key,
        point:read(description,index),
        ...(index === 0 ? {status:'taught', evidence} : {})
      })),
      diagrams: []
    };
  }
  const lessons = lessonData.map(source => {
    const localized = copyLesson(source,0);
    return {
      id:source.id, unit:4, title:localized.title, summary:localized.summary, question:localized.question,
      scope:common, concepts:[source.concept], terms:localized.terms, sections:localized.sections,
      model:'none', modelPrompt:localized.modelPrompt, modelAssumption:localized.modelAssumption, modelLimitation:localized.modelLimitation,
      worked:localized.worked, quiz:localized.quiz, challenge:localized.challenge, coverage:localized.coverage, diagrams:[]
    };
  });
  const translations = Object.fromEntries(locales.slice(1).map((locale,index) => [locale,
    Object.fromEntries(lessonData.map(source => [source.id,copyLesson(source,index + 1)]))
  ]));
  const checklist = Object.fromEntries(lessonData.map(source => [source.id,objectiveData[source.id].map(([key,scope,,description]) => ({
    id:source.id + '.' + key, point:read(description,0), scope
  }))]));
  globalThis.ECON_UNIT_4 = { lessons, translations, visuals:visualData, checklist };
  if (typeof module !== 'undefined') module.exports = globalThis.ECON_UNIT_4;
}());
