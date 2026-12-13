(function () {
  'use strict';

  const locales = ['en', 'ja', 'ko', 'zh-Hant-HK'];
  const language = (entry, index) => Array.isArray(entry) ? entry[index] : entry;
  const section = (id, heading, body, limitation, scope = 'common') => ({id, heading, body, limitation, scope});
  const lessons = [];
  const translations = Object.fromEntries(locales.slice(1).map(locale => [locale, {}]));
  const visuals = {};
  const checklist = {};

  const editorial = {
    assumption: ['The figures describe an illustrative economy.', '数値は架空の経済の例です。', '수치는 가상의 경제를 예로 든 것입니다.', '數字來自假設經濟。'],
    limitation: ['Other conditions can change the result.', '他の条件が変われば結果も変わり得る。', '다른 조건이 변하면 결과도 달라질 수 있다.', '其他條件改變時，結果亦可能不同。']
  };

  function addLesson(id, data) {
    const {title, summary, question, concepts, terms, sections, worked, quiz, challenge, objectives} = data;
    const coverage = objectives.map(([key, scope, evidence, point]) =>
      ({id: id + '.' + key, point: point || evidenceText(evidence, sections, visuals[id]) , scope, evidence}));
    checklist[id] = coverage.map(({id, point, scope}) => ({id, point: language(point, 0), scope}));
    for (const [index, locale] of locales.entries()) {
      const get = entry => language(entry, index);
      const localized = {
        title: get(title),
        summary: get(summary),
        question: get(question),
        terms: terms.map(([term, definition]) => ({term, definition: get(definition)})),
        sections: sections.map(item => ({
          id: item.id,
          heading: get(item.heading),
          body: item.body.map(get),
          limitation: get(item.limitation || editorial.limitation)
        })),
        modelPrompt: get(question),
        modelAssumption: get(editorial.assumption),
        modelLimitation: get(editorial.limitation),
        worked: {prompt: get(worked[0]), steps: worked.slice(1, -1).map(get), conclusion: get(worked.at(-1))},
        quiz: {question: get(quiz[0]), options: quiz[2].map(option => get(option[0])), feedback: quiz[2].map(option => get(option[1]))},
        challenge: {hint: get(challenge.hint)},
        coverage: coverage.map(item => ({id: item.id, point: get(item.point)}))
      };
      if (index) {
        localized.diagrams = [];
        translations[locale][id] = localized;
        continue;
      }
      lessons.push({
        id, unit: 3, title: localized.title, summary: localized.summary, question: localized.question,
        scope: 'common', concepts, terms: localized.terms,
        sections: localized.sections.map((item, i) => ({
          id: item.id, heading: item.heading, body: item.body, scope: sections[i].scope, limitation: item.limitation
        })),
        model: 'none', modelPrompt: localized.modelPrompt, modelAssumption: localized.modelAssumption, modelLimitation: localized.modelLimitation,
        worked: localized.worked, quiz: {scope: 'common', ...localized.quiz, answer: quiz[1]},
        challenge: {scope: 'common', ...challenge, hint: localized.challenge.hint, marks: challenge.rubric.length},
        coverage: coverage.map((item, i) => ({...localized.coverage[i], status: 'taught', evidence: item.evidence})),
        diagrams: []
      });
    }
  }

  function evidenceText(evidence, sections, figures) {
    const [kind, key] = evidence.split(':');
    if (kind === 'section') return sections.find(item => item.id === key).heading;
    const figure = figures.find(item => item.id === key);
    return locales.map(locale => figure.copy[locale].title);
  }

  const output = ['Real output (index)', '実質産出量（指数）', '실질 산출량(지수)', '實質產出（指數）'];
  const price = ['General price level (index)', '一般物価水準（指数）', '일반 물가 수준(지수)', '總體物價水平（指數）'];
  const date = ['Time', '時間', '시간', '時間'];
  const labour = ['Employment / labour (index)', '雇用量・労働量（指数）', '고용·노동량(지수)', '就業／勞動量（指數）'];
  const wage = ['Real wage (index)', '実質賃金（指数）', '실질 임금(지수)', '實質工資（指數）'];
  const rate = ['Interest rate (%)', '金利（%）', '이자율(%)', '利率（%）'];
  const figureTitle = ['Model', 'モデル', '모형', '模型'];
  const AD = ['AD · Aggregate demand', 'AD · 総需要', 'AD · 총수요', 'AD · 總需求'];
  const AD2 = ['AD₂ · New aggregate demand', 'AD₂ · 移動後の総需要', 'AD₂ · 이동한 총수요', 'AD₂ · 移動後的總需求'];
  const SRAS = ['SRAS · Short-run aggregate supply', 'SRAS · 短期総供給', 'SRAS · 단기 총공급', 'SRAS · 短期總供給'];
  const SRAS2 = ['SRAS₂ · New short-run aggregate supply', 'SRAS₂ · 移動後の短期総供給', 'SRAS₂ · 이동한 단기 총공급', 'SRAS₂ · 移動後的短期總供給'];
  const LRAS = ['LRAS · Potential output', 'LRAS · 潜在産出量', 'LRAS · 잠재 산출량', 'LRAS · 潛在產出'];
  const LRAS2 = ['LRAS₂ · Higher potential output', 'LRAS₂ · より高い潜在産出量', 'LRAS₂ · 더 높은 잠재 산출량', 'LRAS₂ · 更高的潛在產出'];
  const KAS = ['Keynesian AS', 'ケインズ派の総供給', '케인스학파 총공급', '凱恩斯學派總供給'];
  const initial = ['E₁ · Initial equilibrium', 'E₁ · 当初の均衡', 'E₁ · 초기 균형', 'E₁ · 初始均衡'];
  const changed = ['E₂ · New equilibrium', 'E₂ · 新たな均衡', 'E₂ · 새 균형', 'E₂ · 新均衡'];
  const expansion = ['Expansion', '拡張', '확장', '擴張'];
  const contraction = ['Contraction', '縮小', '수축', '收縮'];
  const guideY = ['Equilibrium output', '均衡産出量', '균형 산출량', '均衡產出'];
  const guideP = ['Equilibrium price level', '均衡物価水準', '균형 물가 수준', '均衡物價水平'];
  const macro = {x: output, y: price};
  const labourAxes = {x: labour, y: wage};

  function figure(id, title, caption, panelSpecs, scope = 'common') {
    const labels = {};
    const panels = panelSpecs.map(({heading = figureTitle, axes = macro, curves = [], points = [], guides = [], arrows = [], edges = [], nodes = [], xMax = 100, yMax = 100, axisFree = false}, index) => {
      const key = id + '-' + (index + 1);
      const label = (suffix, names) => {
        const itemKey = key + '-' + suffix;
        labels[itemKey] = names;
        return itemKey;
      };
      const lines = (kind, items) => items.map(([names, coordinates], i) => ({
        key: label(kind + i, names), points: coordinates, layer: 'base'
      }));
      return {key: label('panel', heading), xMax, yMax, xLabel: label('x', axes.x), yLabel: label('y', axes.y), axisFree,
        curves: lines('curve', curves), guides: lines('guide', guides), arrows: lines('arrow', arrows),
        points: points.map(([names, x, y], i) => ({key: label('point' + i, names), x, y, layer: 'base'})),
        nodes: nodes.map(([names, x, y, width, height], i) => ({key: label('node' + i, names), x, y, width, height, layer: 'base'})),
        edges: edges.map(([names, from, to, coordinates], i) => ({
          key: label('edge' + i, names), from: key + '-node' + from, to: key + '-node' + to, points: coordinates, layer: 'base'
        }))
      };
    });
    const copy = Object.fromEntries(locales.map((locale, index) => [locale, {
      title: title[index], caption: caption[index],
      labels: Object.fromEntries(Object.entries(labels).map(([key, names]) => [key, language(names, index)]))
    }]));
    return {id, scope, copy, panels};
  }

  const d0 = [[10, 80], [90, 20]];
  const dPlus = [[20, 90], [100, 30]];
  const dMinus = [[0, 70], [80, 10]];
  const s0 = [[10, 20], [90, 80]];
  const sBad = [[0, 35], [80, 95]];
  const sGood = [[20, 5], [100, 65]];
  const classical = [[65, 12], [65, 92]];
  const keynesian = [[8, 30], [34, 30], [50, 35], [65, 48], [76, 67], [82, 88], [82, 96]];

  function demandChange(positive, heading = figureTitle) {
    const next = positive ? [61.67, 58.75] : [38.33, 41.25];
    return {heading, curves: [[AD, d0], [AD2, positive ? dPlus : dMinus], [SRAS, s0]],
      points: [[initial, 50, 50], [changed, ...next]],
      guides: [[guideY, [[next[0], 0], next]], [guideP, [[0, next[1]], next]]]};
  }

  function supplyChange(favourable, heading = figureTitle) {
    const next = favourable ? [65, 38.75] : [35, 61.25];
    return {heading, curves: [[AD, d0], [SRAS, s0], [SRAS2, favourable ? sGood : sBad]],
      points: [[initial, 50, 50], [changed, ...next]],
      guides: [[guideY, [[next[0], 0], next]], [guideP, [[0, next[1]], next]]]};
  }

  const capacityChange = {
    curves: [[AD, d0], [SRAS, s0], [SRAS2, sGood], [LRAS, [[50, 8], [50, 96]]], [LRAS2, [[65, 8], [65, 96]]]],
    points: [[initial, 50, 50], [changed, 65, 38.75]],
    guides: [[guideP, [[0, 38.75], [65, 38.75]]]]
  };

  const labourDemand = ['Dᴸ · Demand for labour', 'Dᴸ · 労働需要', 'Dᴸ · 노동 수요', 'Dᴸ · 勞動需求'];
  const labourSupply = ['Sᴸ · Supply of labour', 'Sᴸ · 労働供給', 'Sᴸ · 노동 공급', 'Sᴸ · 勞動供應'];
  const minimumWage = {
    axes: labourAxes,
    curves: [[labourDemand, d0], [labourSupply, s0], [['Binding minimum wage', '拘束的な最低賃金', '구속력 있는 최저임금', '具約束力的最低工資'], [[0, 65], [90, 65]]]],
    points: [[initial, 50, 50], [['Labour demanded at the floor', '最低賃金での労働需要量', '최저임금에서 노동 수요량', '最低工資下的勞動需求量'], 30, 65], [['Labour supplied at the floor', '最低賃金での労働供給量', '최저임금에서 노동 공급량', '最低工資下的勞動供應量'], 70, 65]],
    guides: [[['Excess labour supply = 70 − 30 = 40', '労働の超過供給 = 70 − 30 = 40', '노동 초과 공급 = 70 − 30 = 40', '勞動超額供應 = 70 − 30 = 40'], [[30, 65], [70, 65]]]]
  };

  {
    const money = ['Household spending to firms', '家計から企業への消費支出', '가계에서 기업으로 가는 소비 지출', '住戶付給企業的消費開支'];
    const income = ['Factor incomes to households', '家計への要素所得', '가계로 가는 생산요소 소득', '流向住戶的要素收入'];
    const trend = ['Potential output trend', '潜在産出量の趨勢', '잠재 산출량 추세', '潛在產出趨勢'];
    const real = ['Actual real output', '実際の実質産出量', '실제 실질 산출량', '實際實質產出'];
    const peak = ['Peak', '山', '정점', '高峰'];
    const trough = ['Trough', '谷', '저점', '谷底'];
    visuals['3.1'] = [
      figure('circular', ['Where does spending go?', '支出はどこに行く？', '지출은 어디로 가는가?', '開支流向哪裏？'],
        ['Follow money clockwise through the core loop. Savings, taxes and imports leave it. Investment, public purchases and exports enter it.', '中央の時計回りの資金の流れを追おう。貯蓄、税、輸入は漏出し、投資、政府購入、輸出は注入される。', '중앙에서 시계 방향으로 돈의 흐름을 보자. 저축·세금·수입은 누출이고 투자·정부 구매·수출은 주입이다.', '順時針追蹤中央資金流。儲蓄、稅收和進口屬漏出；投資、政府購買和出口屬注入。'],
        [{axisFree: true, nodes: [
          [['Households', '家計', '가계', '住戶'], 34, 72, 32, 14],
          [['Firms', '企業', '기업', '企業'], 34, 20, 32, 14],
          [['Banks', '銀行', '은행', '銀行'], 0, 39, 22, 14],
          [['Government', '政府', '정부', '政府'], 77, 62, 23, 14],
          [['Rest of world', '海外', '해외', '海外'], 77, 29, 23, 14]
        ], edges: [
          [money, 0, 1, [[57, 79], [64, 53], [57, 27]]], [income, 1, 0, [[40, 27], [33, 53], [40, 79]]],
          [['Saving (S)', '貯蓄 (S)', '저축 (S)', '儲蓄 (S)'], 0, 2, [[35, 78], [16, 69], [11, 46]]],
          [['Investment (I)', '投資 (I)', '투자 (I)', '投資 (I)'], 2, 1, [[11, 46], [17, 31], [35, 26]]],
          [['Taxes (T)', '税 (T)', '세금 (T)', '稅收 (T)'], 0, 3, [[65, 79], [78, 69]]],
          [['Public purchases (G)', '政府購入 (G)', '정부 구매 (G)', '政府購買 (G)'], 3, 1, [[79, 68], [72, 54], [65, 27]]],
          [['Imports (M)', '輸入 (M)', '수입 (M)', '進口 (M)'], 0, 4, [[65, 76], [85, 52], [90, 39]]],
          [['Exports (X)', '輸出 (X)', '수출 (X)', '出口 (X)'], 4, 1, [[85, 32], [66, 24]]]
        ]}]),
      figure('cycle', ['The business cycle', '景気循環', '경기 순환', '經濟週期'],
        ['Actual output rises during expansions and falls during contractions. The dashed trend is a model of potential output.', '実際の産出量は景気拡張期に増え、後退期に減る。破線は潜在産出量の趨勢。', '실제 산출량은 확장기에 늘고 수축기에 준다. 점선은 잠재 산출량 추세다.', '實際產出在擴張期上升，收縮期下降。虛線代表潛在產出的趨勢。'],
        [{axes: {x: date, y: output}, curves: [[real, [[8, 22], [22, 37], [32, 52], [44, 37], [51, 33], [67, 53], [78, 73], [90, 65]]]],
          guides: [[trend, [[8, 25], [90, 67]]]], points: [[peak, 32, 52], [trough, 51, 33], [peak, 78, 73]],
          arrows: [[expansion, [[55, 32], [71, 56]]], [contraction, [[35, 56], [47, 40]]]]}])
    ];

    addLesson('3.1', {
      title: ['Measuring economic activity', '経済活動を測る', '경제 활동 측정', '量度經濟活動'],
      summary: ['Follow a dollar through the economy.', 'お金が経済を一周する様子を追う。', '경제 안에서 돈의 흐름을 따라간다.', '追蹤一元在經濟中的流向。'],
      question: ['When does higher GDP mean better living standards?', 'GDPが増えると生活水準も上がるのはいつ？', 'GDP가 늘면 언제 생활 수준이 나아지는가?', 'GDP 上升何時代表生活水平改善？'],
      concepts: ['economic well-being', 'interdependence'],
      terms: [
        ['gross domestic product (GDP)', ['Value of final output produced within a country in a period.', '一定期間に国内で生産された最終生産物の価値。', '일정 기간 국내에서 생산된 최종 산출물의 가치.', '一段期間內在境內生產的最終產品及服務價值。']],
        ['gross national income (GNI)', ['GDP plus net primary income received from abroad.', 'GDPに海外からの純第一次所得を加えた額。', 'GDP에 해외 순본원소득을 더한 값.', 'GDP 加上來自海外的淨初次收入。']],
        ['purchasing power parity (PPP)', ['Conversion that accounts for different local prices.', '各地の価格差を考慮する換算方法。', '지역별 물가 차이를 반영하는 환산 기준.', '反映各地物價差異的換算方法。']]
      ],
      sections: [
        section('accounts', ['Three ways to measure GDP', 'GDPの三つの測定法', 'GDP를 재는 세 가지 방법', '量度 GDP 的三個方法'], [
          ['A loaf sold for $4 is $4 of expenditure and $4 of final output. Across the supply chain the same $4 of value added is paid as factor incomes (wages, rent, interest and profit, with taxes less subsidies adjusted in the accounts). Output, expenditure and income therefore measure the same production.', '4ドルのパンは支出も最終産出も4ドル。供給網全体で生まれた4ドルの付加価値は賃金・地代・利子・利潤などの要素所得になる（統計では税・補助金を調整）。よって産出、支出、所得は同じ経済活動を測る。', '4달러짜리 빵은 지출도 최종 산출도 4달러다. 공급망에서 발생한 4달러의 부가가치는 임금·지대·이자·이윤 등 생산요소 소득이 된다(국민계정에서는 세금과 보조금을 조정한다). 따라서 산출, 지출, 소득은 같은 생산을 측정한다.', '一個售價 4 元的麵包，同時代表 4 元開支和最終產出。供應鏈合共創造 4 元增加值，分配成工資、租金、利息和利潤等要素收入，帳目另調整稅項與補貼。因此產出、開支和收入衡量的是同一項生產。'],
          ['Households supply factors to firms, and firms supply goods and services to households. These real flows go in opposite directions to the corresponding money flows in the diagram. In the simple circular-flow model, equilibrium requires S + T + M = I + G + X.', '家計は企業に生産要素を、企業は家計に財・サービスを供給する。この実物の流れは図中の対応する資金の流れと逆方向。単純な循環モデルの均衡条件は S + T + M = I + G + X。', '가계는 기업에 생산요소를, 기업은 가계에 재화와 서비스를 제공한다. 이 실물 흐름은 그림의 대응하는 화폐 흐름과 반대 방향이다. 단순 순환 모형의 균형 조건은 S + T + M = I + G + X다.', '住戶向企業提供生產要素，企業向住戶提供產品及服務。這些實物流與圖中的相應金錢流方向相反。在簡化循環流模型中，均衡要求 S + T + M = I + G + X。']
        ], ['Real accounts can record a statistical discrepancy.', '実際の統計には統計上の誤差があり得る。', '실제 계정에는 통계상 불일치가 생길 수 있다.', '實際帳目可有統計差額。']),
        section('national-data', ['GDP and GNI from data', 'データからGDP・GNIを計算', '자료로 구하는 GDP와 GNI', '用數據計算 GDP 和 GNI'], [
          ['Expenditure in billions: C = 96, I = 25, G = 21, X = 14, M = 12. Nominal GDP = 96 + 25 + 21 + (14 − 12) = 144. Net primary income from abroad is 6 − 10 = −4 billion, so nominal GNI is 144 − 4 = 140 billion.', '支出（十億単位）：C = 96、I = 25、G = 21、X = 14、M = 12。名目GDP = 96 + 25 + 21 + (14 − 12) = 144。海外からの純第一次所得は 6 − 10 = −4 なので、名目GNIは 144 − 4 = 140。', '지출(십억 단위)은 C = 96, I = 25, G = 21, X = 14, M = 12다. 명목 GDP = 96 + 25 + 21 + (14 − 12) = 144다. 해외 순본원소득은 6 − 10 = −4이므로 명목 GNI는 144 − 4 = 140이다.', '開支以十億為單位：C = 96、I = 25、G = 21、X = 14、M = 12。名義 GDP = 96 + 25 + 21 + (14 − 12) = 144。海外淨初次收入為 6 − 10 = −4，故名義 GNI = 144 − 4 = 140。'],
          ['With the supplied price index 125 (base 100) for both series, real GDP = 144 ÷ 125 × 100 = 115.2 billion and real GNI = 140 ÷ 125 × 100 = 112 billion. Population is 4 million: real GDP per person = 115.2 billion ÷ 4 million = 28,800 and real GNI per person = 112 billion ÷ 4 million = 28,000 in base-year currency.', '両系列に与えられた物価指数は125（基準年100）。実質GDP = 144 ÷ 125 × 100 = 115.2、実質GNI = 140 ÷ 125 × 100 = 112（十億単位）。人口400万人で割ると実質GDPは一人28,800、実質GNIは一人28,000（基準年通貨）。', '두 계열에 주어진 물가지수는 125(기준 100)다. 실질 GDP = 144 ÷ 125 × 100 = 115.2, 실질 GNI = 140 ÷ 125 × 100 = 112(십억 단위)다. 인구 400만 명으로 나누면 실질 1인당 GDP는 28,800, 실질 1인당 GNI는 28,000(기준연도 통화)이다.', '兩個數列所用的物價指數均為 125（基年 100）。實質 GDP = 144 ÷ 125 × 100 = 115.2，實質 GNI = 140 ÷ 125 × 100 = 112，均以十億計。人口為 400 萬，實質人均 GDP = 28,800，實質人均 GNI = 28,000，均以基年貨幣計。']
        ], ['Use the relevant price index given for each series.', '系列ごとに指定された物価指数を使う。', '각 계열에 주어진 해당 물가지수를 사용한다.', '使用每個數列各自指定的物價指數。']),
        section('well-being', ['Output and well-being', '産出量と幸福・生活の質', '산출량과 삶의 질', '產出與福祉'], [
          ['Use real figures over time, per-person values when population differs and PPP when local prices differ. GDP counts domestic production, while GNI follows income accruing to residents. Neither reveals distribution, leisure, unpaid care, informal activity, environmental damage or the quality of public services.', '時系列には実質値、人口差には一人当たり、現地価格差にはPPPを使う。GDPは国内生産、GNIは居住者に帰属する所得を測る。どちらも分配、余暇、無償ケア、非公式経済、環境被害、公共サービスの質は十分に示さない。', '시점 비교에는 실질 값, 인구가 다르면 1인당 값, 현지 물가가 다르면 PPP를 쓴다. GDP는 국내 생산, GNI는 거주자에게 귀속되는 소득을 본다. 둘 다 분배·여가·무급 돌봄·비공식 경제·환경 피해·공공 서비스의 질을 드러내지 못한다.', '跨時間用實質數值，人口不同用人均數值，物價不同用 PPP。GDP 量度本地生產，GNI 量度歸居民的收入。兩者均未反映分配、閒暇、無酬照顧、非正式活動、環境破壞或公共服務質素。'],
          ['The OECD Better Life Index compares dimensions such as housing and work–life balance. Survey-based happiness rankings use reported life evaluations. The Happy Planet Index asks how efficiently countries produce long, satisfying lives given their ecological footprint. Indicators can rank the same countries differently because they ask different questions.', 'OECDのBetter Life Indexは住宅や仕事と生活の調和などを比較する。幸福度ランキングは自己申告の人生評価を用いる。Happy Planet Indexは生態学的足跡を踏まえ、長く満足できる生活をどれほど効率よく実現するかを問う。問いが異なれば同じ国の順位も変わる。', 'OECD Better Life Index는 주거와 일·생활 균형 등을 비교한다. 설문 기반 행복 순위는 본인이 보고한 삶의 평가를 쓴다. Happy Planet Index는 생태 발자국 대비 길고 만족스러운 삶을 얼마나 효율적으로 실현하는지 본다. 질문이 달라 같은 국가의 순위도 달라질 수 있다.', 'OECD 的 Better Life Index 比較住屋及工作生活平衡等面向。快樂排名以受訪者對生活的評價為基礎。Happy Planet Index 衡量長壽和生活滿意度相對於生態足跡的效率。指標問題不同，同一國家的排名亦可不同。']
        ], ['Compare the assumptions and weights before drawing a welfare conclusion.', '生活の質の結論には、前提と重みを比較する。', '삶의 질을 판단하기 전에 가정과 가중치를 비교한다.', '判斷福祉前先比較假設和權重。'])
      ],
      worked: [
        ['Nominal GDP rises from 100 to 110, and the price index rises from 100 to 110.', '名目GDPは100から110、物価指数も100から110に上がる。', '명목 GDP는 100에서 110, 물가지수도 100에서 110으로 오른다.', '名義 GDP 由 100 升至 110，物價指數亦然。'],
        ['Base-year real GDP = 100 × 100 ÷ 100 = 100.', '基準年の実質GDP = 100 × 100 ÷ 100 = 100。', '기준연도 실질 GDP = 100 × 100 ÷ 100 = 100.', '基年實質 GDP = 100 × 100 ÷ 100 = 100。'],
        ['Current real GDP = 110 × 100 ÷ 110 = 100.', '現在の実質GDP = 110 × 100 ÷ 110 = 100。', '현재 실질 GDP = 110 × 100 ÷ 110 = 100.', '本期實質 GDP = 110 × 100 ÷ 110 = 100。'],
        ['Real GDP growth = (100 − 100) ÷ 100 × 100 = 0%.', '実質GDP成長率 = (100 − 100) ÷ 100 × 100 = 0%。', '실질 GDP 성장률 = (100 − 100) ÷ 100 × 100 = 0%.', '實質 GDP 增長率 = (100 − 100) ÷ 100 × 100 = 0%。'],
        ['Price changes account for the full nominal rise.', '名目値の増加は全て物価変化による。', '물가 상승이 명목 증가분을 모두 설명한다.', '名義升幅全由物價上漲造成。']
      ],
      quiz: [['Which measure adjusts for local price differences?', '現地価格の違いを調整する指標は？', '현지 물가 차이를 조정하는 것은?', '哪項指標調整各地物價差異？'], 2, [
        [['Nominal GDP', '名目GDP', '명목 GDP', '名義 GDP'], ['It uses current domestic prices.', '現在の国内価格を使う。', '현재 국내 가격을 쓴다.', '使用當地當期價格。']],
        [['Domestic GDP deflator', '国内GDPデフレーター', '국내 GDP 디플레이터', '本地 GDP 平減物價指數'], ['It adjusts prices across years within the economy.', '国内の時系列で価格を調整する。', '한 경제의 연도 간 물가를 조정한다.', '調整本地不同年份的價格。']],
        [['PPP-adjusted income', 'PPP調整済み所得', 'PPP 조정 소득', '以 PPP 調整的收入'], ['PPP compares purchasing power across countries.', 'PPPは国をまたいで購買力を比較する。', 'PPP는 국가 간 구매력을 비교한다.', 'PPP 比較不同國家的購買力。']],
        [['Population growth', '人口増加率', '인구 증가율', '人口增長'], ['It measures people, without adjusting prices.', '人口を測る指標で、価格は調整しない。', '인구를 측정하며 물가는 조정하지 않는다.', '它量度人口變化，未調整物價。']]
      ]],
      challenge: {command: 'Explain', prompt: 'If real GDP rises by 3% but real GDP per person falls, explain how the two measures can move in opposite directions.',
        hint: ['Compare total output with population growth.', '総産出の伸びと人口増加率を比べる。', '총산출 성장률과 인구 증가율을 비교하라.', '比較總產出和人口的增長率。'],
        modelAnswer: 'Population must have grown faster than real GDP. For example, if it rises by 5%, GDP per person changes by a factor of 1.03 ÷ 1.05, a fall of about 1.9%. This says nothing directly about which households gained.',
        rubric: ['Defines real GDP per person.', 'Identifies faster population growth.', 'Uses a clear numerical example or ratio.']},
      objectives: [
        ['accounts', 'common', 'section:accounts'], ['circular', 'common', 'visual:circular'],
        ['nominal-gdp', 'common', 'section:national-data', ['Nominal GDP from spending', '支出から名目GDPを計算', '지출로 명목 GDP 계산', '以開支計算名義 GDP']],
        ['nominal-gni', 'common', 'section:national-data', ['Nominal GNI from net primary income', '純第一次所得から名目GNIを計算', '순본원소득으로 명목 GNI 계산', '用淨初次收入計算名義 GNI']],
        ['real', 'common', 'section:national-data', ['Real GDP and GNI', '実質GDPとGNI', '실질 GDP와 GNI', '實質 GDP 和 GNI']],
        ['per-capita', 'common', 'section:national-data', ['Real output and income per person', '一人当たり実質産出と所得', '실질 1인당 산출과 소득', '實質人均產出和收入']],
        ['ppp', 'common', 'section:well-being', ['Purchasing power parity', '購買力平価', '구매력 평가', '購買力平價']],
        ['cycle', 'common', 'visual:cycle'], ['comparisons', 'common', 'section:well-being'],
        ['alternatives', 'common', 'section:well-being', ['Alternatives to national income measures', '国民所得に代わる指標', '국민소득을 보완하는 지표', '國民收入以外的指標']]
      ]
    });
  }

  const classicalPanel = {heading: ['Classical supply', '古典派の供給', '고전학파 공급', '古典學派供應'], curves: [[AD, d0], [SRAS, s0], [LRAS, classical]], points: [[initial, 50, 50]]};
  const keynesianPanel = {heading: ['Keynesian supply', 'ケインズ派の供給', '케인스학파 공급', '凱恩斯學派供應'], curves: [[AD, d0], [KAS, keynesian]]};
  const gap = (positive) => ({...demandChange(positive, positive ? expansion : contraction),
    curves: [...demandChange(positive).curves, [LRAS, [[50, 10], [50, 95]]]]});
  const higherAD = ['Higher AD raises output and the price level when SRAS slopes up.', 'SRASが右上がりなら、AD増加で産出と物価が上昇する。', 'SRAS가 우상향하면 AD 증가로 산출과 물가가 오른다.', 'SRAS 向上傾斜時，AD 增加令產出及物價上升。'];
  const capacityCaption = ['Improved productive capacity shifts LRAS right. If short-run unit costs also fall, SRAS can shift right as shown.', '生産能力の向上でLRASは右に移動する。短期の単位費用も低下すれば、図のようにSRASも右に移動し得る。', '생산능력 개선으로 LRAS가 오른쪽으로 이동한다. 단기 단위비용도 낮아지면 그림처럼 SRAS 역시 오른쪽으로 이동할 수 있다.', '生產能力提高令 LRAS 右移。若短期單位成本也下降，SRAS 可如圖右移。'];
  const wageCaption = ['A binding floor puts quantity of labour supplied above quantity demanded under competition.', '完全競争では拘束力のある賃金の下限で労働供給が労働需要を上回る。', '경쟁시장에서 구속력 있는 임금 하한은 노동 공급량을 수요량보다 높인다.', '在競爭市場，具約束力的工資下限令勞動供應量超過需求量。'];

  visuals['3.2'] = [
    figure('ad', ['Aggregate demand shifts', '総需要の移動', '총수요의 이동', '總需求移動'], ['A change in the general price level moves along AD. More spending at every price level shifts AD right.', '一般物価の変化でAD曲線上を移動する。すべての物価水準で支出が増えればADが右に移動する。', '일반 물가의 변화는 AD 곡선 위 이동이다. 모든 물가 수준에서 지출이 늘면 AD가 오른쪽으로 이동한다.', '總體物價改變，會沿 AD 移動。各物價水平的開支均增加時，AD 右移。'], [demandChange(true)]),
    figure('sras', ['An input-cost shock', '投入費用のショック', '투입비용 충격', '投入成本衝擊'], ['A jump in production costs shifts SRAS left, reducing output and raising prices for unchanged AD.', '生産費の急増でSRASが左に移動する。ADが一定なら産出量は減り、物価は上がる。', '생산비 급등으로 SRAS가 왼쪽으로 이동한다. AD가 일정하면 산출은 줄고 물가는 오른다.', '生產成本急升令 SRAS 左移。在 AD 不變下，產出下降，物價上升。'], [supplyChange(false)]),
    figure('as-views', ['Two supply models', '二つの供給モデル', '두 공급 모형', '兩種供應模型'], ['Classical LRAS is vertical at potential output. Keynesian AS begins flat with spare resources, steepens, then becomes vertical near capacity.', '古典派のLRASは潜在産出量で垂直。ケインズ派ASは遊休資源があると水平で、次第に急になり、供給能力の上限で垂直になる。', '고전학파 LRAS는 잠재 산출량에서 수직이다. 케인스학파 AS는 유휴 자원이 있으면 평평하고, 생산 한계에 가까워질수록 가팔라져 수직이 된다.', '古典學派 LRAS 在潛在產出處垂直。凱恩斯 AS 在資源閒置時平坦，隨後變陡，達產能上限時垂直。'], [classicalPanel, keynesianPanel]),
    figure('capacity', ['Higher capacity', '生産能力の拡大', '생산능력 확대', '生產能力增加'], capacityCaption, [capacityChange]),
    figure('equilibrium', ['Output gaps and equilibrium', '需給ギャップと均衡', '산출 격차와 균형', '產出缺口與均衡'], ['At E₁ output is at potential. At E₂ the economy is above potential after expansion and below potential after contraction.', 'E₁は潜在産出量。E₂は拡張の後に潜在産出量を上回り、収縮の後に下回る。', 'E₁에서 산출은 잠재 수준이다. E₂는 확장 후 잠재 산출을 넘고 수축 후 잠재 산출에 못 미친다.', 'E₁ 的產出等於潛在產出。擴張後 E₂ 高於潛在產出，收縮後則低於潛在產出。'], [gap(true), gap(false)])
  ];

  addLesson('3.2', {
    title: ['Aggregate demand and aggregate supply', '総需要と総供給', '총수요와 총공급', '總需求與總供應'],
    summary: ['See why the whole economy can speed up or slow down.', '経済全体の加速・減速の理由を見る。', '경제 전체가 속도를 내거나 늦추는 이유를 살핀다.', '了解整個經濟加速或放緩的原因。'],
    question: ['Why can the same demand boost cause different price changes?', '同じ需要増加でも物価変化が異なるのはなぜ？', '같은 수요 증가가 왜 다른 물가 변화를 일으키는가?', '為甚麼相同的需求增幅可造成不同的物價升幅？'],
    concepts: ['change', 'intervention'],
    terms: [
      ['aggregate demand (AD)', ['Total planned expenditure at each general price level.', '各一般物価水準での計画支出総額。', '각 일반 물가 수준에서 계획된 총지출.', '每個總體物價水平下的計劃總開支。']],
      ['short-run aggregate supply (SRAS)', ['Real output supplied at each price level when some costs are slow to adjust.', '一部の費用がすぐに変化しないときの各物価水準での実質供給量。', '일부 비용이 천천히 조정될 때 각 물가 수준에서 공급하는 실질 산출량.', '部分成本調整緩慢時，各物價水平的實質供應量。']]
    ],
    sections: [
      section('demand', ['Why planned spending changes', '計画支出が変わる理由', '계획 지출이 바뀌는 이유', '計劃開支變動的原因'], [
        ['AD = C + I + G + (X − M). A higher price level reduces the real purchasing power of money balances and can raise borrowing costs or make domestic goods less competitive. Those effects give a movement up and left along AD.', 'AD = C + I + G + (X − M)。物価が上がると貨幣残高の購買力が低下し、金利が上がったり国内製品の競争力が低下したりする。結果はADに沿った左上への移動。', 'AD = C + I + G + (X − M). 물가가 높아지면 보유 화폐의 실질 구매력이 낮아지고, 차입비용이 오르거나 국내 상품 경쟁력이 약해질 수 있다. AD 위에서 왼쪽 위로 이동한다.', 'AD = C + I + G + (X − M)。物價上升削弱貨幣餘額的實質購買力，可能提高借貸成本或減弱本地產品競爭力，令經濟沿 AD 向左上移動。'],
        ['Consumption responds to confidence, wealth, disposable income after taxes, borrowing costs, debts and price expectations. Investment responds to expected profits and confidence, technology, taxes, interest and firm debt. Government purchases depend on policy priorities. Net exports depend on overseas demand, exchange rates and trade barriers or agreements.', '消費は景況感、資産、税引後所得、借入費用、負債、物価予想に反応する。投資は予想利益、景況感、技術、税、金利、企業債務に反応する。政府購入は政策の優先順位、純輸出は海外需要、為替、貿易障壁や協定に左右される。', '소비에는 신뢰·자산·세후 소득·차입비용·부채·물가 기대가 영향을 준다. 투자에는 기대 이익과 신뢰·기술·세금·이자율·기업 부채가 영향을 준다. 정부 구매는 정책 우선순위, 순수출은 해외 수요·환율·무역 장벽이나 협정에 달려 있다.', '消費受信心、財富、稅後可支配收入、借貸成本、債務及物價預期影響。投資取決於預期利潤、信心、科技、稅項、利率及企業債務。政府購買取決於政策優次；淨出口取決於海外需求、匯率及貿易壁壘或協定。'],
        ['With wages temporarily fixed, a higher selling price can make additional output profitable. A rise in input prices or indirect taxes shifts SRAS left. More or better factors of production, new technology, efficiency or improved institutions can raise long-run capacity.', '賃金が一時的に固定されていると、販売価格上昇で追加生産が有利になる。投入価格や間接税の上昇はSRASを左に移動させる。生産要素の量・質、技術、効率、制度の改善は長期の生産能力を高める。', '임금이 일시적으로 고정되면 판매가격 상승으로 추가 생산이 수익을 낼 수 있다. 투입물 가격이나 간접세 상승은 SRAS를 왼쪽으로 이동시킨다. 생산요소의 양과 질, 기술, 효율, 제도가 개선되면 장기 생산능력이 높아진다.', '工資暫時固定時，售價上升可使增產有利可圖。投入價格或間接稅上升令 SRAS 左移。增加生產要素、提升其質素，以及改善科技、效率或制度，均可提高長期產能。']
      ], ['The size of each response depends on the economy.', '反応の大きさは経済によって異なる。', '각 반응의 크기는 경제 상황에 따라 다르다.', '各項反應的幅度視乎經濟情況。']),
      section('equilibrium', ['Equilibrium and competing assumptions', '均衡と二つの前提', '균형과 서로 다른 가정', '均衡與兩種假設'], [
        ['AD and SRAS cross at short-run equilibrium. If they also cross LRAS there, output equals potential in the classical model. Full employment allows structural, frictional and seasonal unemployment.', 'ADとSRASが交わる点が短期均衡。古典派モデルでは、その点がLRAS上でもあれば産出は潜在水準に等しい。完全雇用でも構造的、摩擦的、季節的失業は存在する。', 'AD와 SRAS 교점이 단기 균형이다. 고전학파 모형에서 이 교점이 LRAS 위에 있으면 산출은 잠재 수준이다. 완전고용에도 구조적·마찰적·계절적 실업은 남는다.', 'AD 和 SRAS 相交處是短期均衡。若交點亦在 LRAS 上，古典模型中的產出等於潛在產出。充分就業容許結構性、摩擦性和季節性失業存在。'],
        ['Classical adjustment assumes wages and prices respond over time. A recessionary gap puts downward pressure on wages and input prices; SRAS shifts right until potential output is restored. In a boom beyond capacity, the pressure reverses.', '古典派の調整では賃金・価格は時間とともに反応する。負の需給ギャップで賃金と投入価格が低下し、SRASは潜在産出量に達するまで右に移動する。産出が能力を超える好況では逆。', '고전학파 조정은 시간이 흐르면 임금과 가격이 반응한다고 가정한다. 불황 격차는 임금과 투입가격을 낮춰 SRAS가 잠재 산출 회복 때까지 오른쪽으로 이동한다. 생산능력 이상의 호황에서는 반대다.', '古典調整假設工資及物價隨時間回應。衰退缺口壓低工資及投入價格，SRAS 右移直至回復潛在產出。繁榮期產出超越產能時，壓力相反。'],
        ['Keynesian adjustment allows downward wage rigidity and weak spending to persist. With spare capacity a demand expansion can raise output with a small price response; near capacity the same expansion mostly raises prices. Assess the likely duration of wage contracts and the size of the gap before choosing a model.', 'ケインズ派では賃金の下方硬直性と支出不足が長引き得る。余力があると需要増加は物価を少ししか上げず、産出を増やす。能力の上限付近では主に物価を上げる。モデル選択では契約期間とギャップの大きさを考える。', '케인스학파는 임금의 하방경직성과 지출 부족이 지속될 수 있다고 본다. 유휴 능력이 있으면 수요 확대가 물가를 조금만 올리면서 산출을 늘린다. 생산 한계에 가까우면 주로 물가가 오른다. 임금 계약 기간과 격차 규모를 살펴 모형을 선택한다.', '凱恩斯模型容許工資有向下剛性，開支疲弱亦可持續。有閒置產能時，需求增加可提高產出，物價只小幅上升；接近產能上限時，相同擴張主要推高物價。選模型前宜考慮工資合約期限及缺口大小。']
      ])
    ],
    worked: [
      ['A large foreign market enters a boom.', '大きな貿易相手国が好況に入る。', '큰 해외 시장이 호황에 들어선다.', '主要海外市場進入繁榮期。'],
      ['Foreign households buy more of our exports.', '海外の家計が自国からの輸入を増やす。', '해외 가계가 우리의 수출품을 더 산다.', '海外住戶購買更多我們的出口產品。'],
      ['Net exports rise if imports are unchanged.', '輸入が一定なら純輸出が増える。', '수입이 그대로라면 순수출이 늘어난다.', '進口不變時，淨出口增加。'],
      ['AD shifts right and crosses SRAS at higher output.', 'ADが右に移動し、より高い産出でSRASと交わる。', 'AD가 오른쪽으로 이동해 더 높은 산출에서 SRAS와 만난다.', 'AD 右移，與 SRAS 在更高產出水平相交。'],
      higherAD
    ],
    quiz: [['Which event shifts SRAS left?', 'SRASを左へ移動させる事象は？', '무엇이 SRAS를 왼쪽으로 이동시키는가?', '甚麼令 SRAS 左移？'], 1, [
      [['Higher household confidence', '家計の景況感改善', '가계 신뢰 개선', '住戶信心上升'], ['This usually shifts AD right.', '通常ADが右に動く。', '대체로 AD가 오른쪽으로 이동한다.', '通常令 AD 右移。']],
      [['Higher fuel costs', '燃料費上昇', '연료비 상승', '燃料成本上升'], ['Unit costs rise at each price level.', '各物価水準で単位費用が増える。', '각 물가 수준에서 단위비용이 오른다.', '各物價水平下的單位成本上升。']],
      [['More efficient machinery', '機械の効率改善', '더 효율적인 기계', '更高效的機器'], ['Lower cost normally shifts SRAS right.', '費用低下なら通常SRASは右に動く。', '비용 하락은 보통 SRAS를 오른쪽으로 움직인다.', '成本下降通常令 SRAS 右移。']],
      [['Higher overseas incomes', '海外所得増加', '해외 소득 증가', '海外收入上升'], ['Exports may rise, increasing AD.', '輸出増でADが増え得る。', '수출이 늘어 AD가 커질 수 있다.', '出口可能增加，推高 AD。']]
    ]],
    challenge: {command: 'Compare', prompt: 'Compare the classical and Keynesian predictions for a recessionary gap after a fall in household confidence.',
      hint: ['Compare the adjustment of wages and prices.', '賃金と物価の調整を比較する。', '임금과 물가의 조정을 비교하라.', '比較工資及物價的調整。'],
      modelAnswer: 'Confidence falls, reducing consumption and shifting AD left. Classical adjustment lowers wages and shifts SRAS right over time. With downward wage rigidity and weak demand, Keynesian equilibrium can remain below potential, supporting a case for temporary stimulus.',
      rubric: ['Shows the initial leftward AD shift.', 'Explains classical wage and SRAS adjustment.', 'Explains why demand weakness may persist in the Keynesian case.']},
    objectives: [
      ['ad', 'common', 'visual:ad'], ['spending', 'common', 'section:demand'], ['ad-shifts', 'common', 'visual:ad'],
      ['sras', 'common', 'visual:sras'], ['sras-shifts', 'common', 'visual:sras'], ['as-views', 'common', 'visual:as-views'],
      ['capacity', 'common', 'visual:capacity'], ['gaps', 'common', 'visual:equilibrium'], ['equilibrium', 'common', 'visual:equilibrium'],
      ['classical', 'common', 'section:equilibrium'], ['keynesian', 'common', 'section:equilibrium'], ['assumptions', 'common', 'section:equilibrium']
    ]
  });

  {
    const potentialGrowth = ['Greater potential output', '潜在産出量の増加', '잠재 산출 증가', '潛在產出增加'];
    const ppc = {axes: {x: ['Consumer goods', '消費財', '소비재', '消費品'], y: ['Capital goods', '資本財', '자본재', '資本品']},
      curves: [[['PPC₁ · Initial capacity', 'PPC₁ · 当初の能力', 'PPC₁ · 초기 생산능력', 'PPC₁ · 初始產能'], [[0, 68], [30, 63], [52, 52], [62, 30], [68, 0]]],
        [['PPC₂ · Greater capacity', 'PPC₂ · より高い能力', 'PPC₂ · 더 큰 생산능력', 'PPC₂ · 較高產能'], [[0, 86], [35, 81], [64, 64], [81, 36], [88, 0]]]],
      points: [[['A · Idle resources', 'A · 遊休資源', 'A · 유휴 자원', 'A · 資源閒置'], 30, 28], [['B · Full use of initial resources', 'B · 当初の資源を完全利用', 'B · 초기 자원을 모두 활용', 'B · 充分運用初始資源'], 52, 52]],
      arrows: [[['Actual growth from A to B', 'AからBへの実際の成長', 'A에서 B로 실제 성장', '從 A 至 B 的實際增長'], [[30, 28], [52, 52]]]]};
    const phillips = {axes: {x: ['Unemployment rate (%)', '失業率（%）', '실업률(%)', '失業率（%）'], y: ['Inflation rate (%)', 'インフレ率（%）', '물가상승률(%)', '通脹率（%）']}, xMax: 12, yMax: 12,
      curves: [[['SRPC · Fixed inflation expectations', 'SRPC · 予想インフレ率一定', 'SRPC · 기대 인플레이션 고정', 'SRPC · 通脹預期固定'], [[2, 10], [4, 6], [6, 4], [8, 2], [10, 1]]],
        [['LRPC · Natural unemployment rate', 'LRPC · 自然失業率', 'LRPC · 자연실업률', 'LRPC · 自然失業率'], [[6, 0], [6, 11]]]],
      points: [[['Natural rate = 6% in this illustration', '例では自然失業率6%', '이 예의 자연실업률은 6%', '圖中自然失業率為 6%'], 6, 4]]};
    const sector = {axes: labourAxes, curves: [[labourDemand, d0], [['Dᴸ₂ · Lower demand for labour', 'Dᴸ₂ · 減少後の労働需要', 'Dᴸ₂ · 감소한 노동 수요', 'Dᴸ₂ · 下跌後的勞動需求'], dMinus], [labourSupply, s0]],
      points: [[initial, 50, 50], [changed, 38.33, 41.25]]};

    visuals['3.3'] = [
      figure('ppc-growth', ['Two kinds of growth', '二つの成長', '두 가지 성장', '兩種增長'], ['A → B uses idle resources. PPC₁ → PPC₂ expands what the economy can produce.', 'AからBは遊休資源の活用、PPC₁からPPC₂は生産可能な範囲の拡大。', 'A → B는 유휴 자원 활용, PPC₁ → PPC₂는 생산 가능 범위 확대다.', 'A → B 運用閒置資源；PPC₁ → PPC₂ 擴大可生產範圍。'], [ppc]),
      figure('ad-growth', ['Higher real activity', '実質経済活動の拡大', '실질 경제 활동 증가', '實質經濟活動增加'], higherAD, [demandChange(true)]),
      figure('lras-growth', potentialGrowth, capacityCaption, [capacityChange]),
      figure('minimum-wage', ['A wage floor and joblessness', '最低賃金と失業', '임금 하한과 실업', '工資下限與失業'], wageCaption, [minimumWage]),
      figure('labour-demand', ['Lower demand for labour', '労働需要の減少', '노동 수요 감소', '勞動需求下降'], ['When an industry loses customers, it may hire fewer workers. At flexible wages employment and real wages both fall.', '産業が顧客を失うと雇用が減り得る。賃金が伸縮的なら雇用量も実質賃金も低下する。', '산업에서 고객이 줄면 채용이 감소할 수 있다. 임금이 유연하면 고용과 실질임금이 함께 낮아진다.', '某行業失去顧客時，僱用人數可能減少。工資有彈性時，就業和實質工資均下降。'], [sector]),
      figure('cyclical', ['Cyclical unemployment', '景気循環的失業', '경기적 실업', '週期性失業'], ['Below potential, firms produce less and require fewer workers.', '潜在水準を下回ると企業は減産し、必要な労働者が減る。', '잠재 수준을 밑돌면 기업의 생산이 줄고 필요한 노동자도 줄어든다.', '產出低於潛在水平，企業減產，所需工人亦減少。'], [gap(false)]),
      figure('demand-pull', ['Demand-pull inflation', '需要牽引型インフレ', '수요 견인 인플레이션', '需求拉動型通脹'], higherAD, [demandChange(true)]),
      figure('cost-push', ['Cost-push inflation', '費用押上げ型インフレ', '비용 인상 인플레이션', '成本推動型通脹'], ['Higher production costs shift SRAS left. The price level rises while output falls.', '生産費上昇でSRASが左に移動し、物価が上がる一方、産出は減る。', '생산비 상승은 SRAS를 왼쪽으로 이동시킨다. 물가는 오르고 산출은 줄어든다.', '生產成本上升令 SRAS 左移，物價升而產出跌。'], [supplyChange(false)]),
      figure('deflation', ['Two routes to falling prices', '物価下落の二つの経路', '물가 하락의 두 경로', '物價下降的兩個途徑'], ['A fall in AD reduces output. A rise in SRAS raises output. Both lower the price level in the model.', 'AD減少は産出を減らす。SRAS増加は産出を増やす。モデルではどちらも物価を下げる。', 'AD가 줄면 산출은 감소하고 SRAS가 늘면 산출은 증가한다. 모형에서 두 경우 모두 물가를 내린다.', 'AD 減少令產出下降；SRAS 增加令產出上升。在模型中兩者均使物價下降。'], [demandChange(false, ['Weak demand', '需要低迷', '수요 부진', '需求疲弱']), supplyChange(true, ['Lower costs', '費用低下', '비용 하락', '成本下降'])]),
      figure('tradeoff', ['A short-run trade-off', '短期のトレードオフ', '단기 상충 관계', '短期取捨'], ['With a fixed upward-sloping SRAS, higher AD can lower cyclical unemployment but increase price pressure.', '右上がりのSRASが固定されると、ADの増加は循環的失業を減らすが物価上昇圧力を強める。', '우상향 SRAS가 고정되어 있으면 AD 증가로 경기적 실업은 줄지만 물가 압력이 커질 수 있다.', '向上傾斜的 SRAS 固定時，AD 增加可降低週期性失業，但加大物價壓力。'], [demandChange(true)], 'hl'),
      figure('phillips', ['The Phillips curves', 'フィリップス曲線', '필립스 곡선', '菲利普斯曲線'], ['Stronger demand can temporarily trade lower unemployment for higher inflation. When inflation expectations adjust, the short-run curve shifts and long-run unemployment returns to the natural rate.', '需要拡大で一時的に失業率が低下しインフレ率が上がる。予想インフレ率が調整されると短期曲線が移動し、長期の失業率は自然率に戻る。', '수요가 강해지면 잠시 실업률이 낮아지는 대신 인플레이션이 높아질 수 있다. 기대가 조정되면 단기 곡선이 이동하고 장기 실업은 자연율로 돌아간다.', '需求增強可暫時以較高通脹換取較低失業。通脹預期調整後，短期曲線移動，長期失業率回到自然率。'], [phillips], 'hl')
    ];

    addLesson('3.3', {
      title: ['Macroeconomic objectives', 'マクロ経済の目標', '거시경제 목표', '宏觀經濟目標'],
      summary: ['Separate output, jobs, prices and debt.', '産出、雇用、物価、債務を区別する。', '산출·고용·물가·부채를 구분한다.', '分辨產出、就業、物價和債務。'],
      question: ['Can the economy grow without creating new trade-offs?', '新たなトレードオフなしに成長できる？', '경제가 새로운 상충 없이 성장할 수 있는가?', '經濟可否在無新增政策取捨的情況下增長？'],
      concepts: ['economic well-being', 'sustainability', 'equity'],
      terms: [
        ['unemployment rate', ['The unemployed as a percentage of the labour force.', '労働力人口に占める失業者の割合。', '경제활동인구에서 실업자가 차지하는 비율.', '失業人士佔勞動人口的百分比。']],
        ['inflation', ['A sustained increase in the general price level.', '一般物価水準の持続的な上昇。', '일반 물가 수준의 지속적인 상승.', '總體物價水平持續上升。']],
        ['disinflation', ['A slowdown in a still-positive inflation rate.', '正のインフレ率が低下すること。', '여전히 양수인 인플레이션율이 하락하는 현상.', '仍為正數的通脹率放緩。']]
      ],
      sections: [
        section('growth', ['Growth and its costs', '成長とその費用', '성장과 비용', '增長與成本'], [
          ['Real GDP rises from 250 to 260 billion. Growth = (260 − 250) ÷ 250 × 100 = 4%. Actual growth can use idle resources, while potential growth expands capacity through better skills, more resources or better technology.', '実質GDPが250から260十億へ増加。成長率 = (260 − 250) ÷ 250 × 100 = 4%。実際の成長は遊休資源を利用でき、潜在成長は技能・資源・技術の改善で生産能力を増やす。', '실질 GDP가 250에서 260십억으로 오른다. 성장률 = (260 − 250) ÷ 250 × 100 = 4%. 실제 성장은 유휴 자원을 활용할 수 있고, 잠재 성장은 숙련·자원·기술 개선으로 생산능력을 늘린다.', '實質 GDP 從 250 增至 260 十億。增長率 = (260 − 250) ÷ 250 × 100 = 4%。實際增長可動用閒置資源；潛在增長透過技能、資源或科技提升擴充產能。'],
          ['Growth can expand jobs, consumption and tax revenue, but its benefits may reach higher earners first. Extra resource extraction or pollution may reduce well-being. Compare real GDP per person, emissions and the distribution of gains.', '成長は雇用、消費、税収を増やし得るが、恩恵は高所得者に偏ることもある。資源採取や汚染の増加は生活の質を損ない得る。一人当たり実質GDP、排出量、利益の分配を比較する。', '성장은 일자리·소비·세수를 늘릴 수 있지만 혜택이 고소득층에 먼저 갈 수 있다. 채굴이나 오염 증가는 삶의 질을 낮출 수 있다. 실질 1인당 GDP, 배출량, 혜택의 분배를 비교한다.', '增長可增加就業、消費和稅收，但得益可能先流向高收入者。增加開採或污染可削弱福祉。宜比較實質人均 GDP、排放和收益分佈。']
        ]),
        section('unemployment', ['Who counts as unemployed?', '誰が失業者に数えられるか？', '누가 실업자로 집계되는가?', '誰計入失業人口？'], [
          ['With 760 employed and 40 jobseekers available for work, the labour force is 800 and unemployment is 40 ÷ 800 × 100 = 5%. Discouraged workers who stop searching may be left out; part-time workers wanting more hours are counted as employed.', '就業760人と就業可能な求職40人なら労働力人口は800、失業率は40 ÷ 800 × 100 = 5%。求職を諦めた人は除かれることがあり、より長く働きたい短時間労働者も就業者に含まれる。', '취업자 760명과 일할 수 있는 구직자 40명이면 경제활동인구는 800명, 실업률은 40 ÷ 800 × 100 = 5%다. 구직을 포기한 사람은 제외될 수 있고 더 오래 일하기를 원하는 시간제 노동자는 취업자로 센다.', '760 人就業、40 人可工作而正在求職，勞動人口為 800，失業率為 40 ÷ 800 × 100 = 5%。放棄求職者可能被排除；希望增加工時的兼職人士仍計為就業。'],
          ['Cyclical: falling AD cuts demand for labour. Structural: workers and jobs differ by skill or location. Frictional: workers take time to find a match. Seasonal: jobs vary with the calendar. In this guide’s model the last three make up natural unemployment at potential output.', '循環的：AD低下で労働需要が減る。構造的：技能や地域で仕事と労働者が合わない。摩擦的：職探しに時間がかかる。季節的：季節で仕事が変わる。このガイドのモデルでは後の三つが潜在産出時の自然失業を構成する。', '경기적: AD 하락으로 노동 수요가 감소. 구조적: 기술·지역에서 일자리와 노동자 불일치. 마찰적: 어울리는 일자리를 찾는 데 걸리는 시간. 계절적: 시기에 따른 일자리 변화. 이 가이드 모형에서 뒤의 세 가지는 잠재 산출 수준에서 자연실업을 구성한다.', '週期性：AD 下降削減勞動需求。結構性：技能或地區不配對。摩擦性：尋找合適職位需時。季節性：職位隨季節變動。按指南模型，後三項構成潛在產出時的自然失業。'],
          ['Long spells can erode income, confidence and skills. Local businesses lose demand; society can face poverty and instability. The economy loses output and tax revenue while benefit costs can rise.', '長期間の失業は所得、自信、技能を損なう。地元商店は需要を失い、社会では貧困や不安定さが増し得る。産出と税収が減り、給付費が増える可能性がある。', '오랜 실업은 소득·자신감·기술을 약화할 수 있다. 지역 상점은 수요를 잃고 사회에는 빈곤과 불안정이 생길 수 있다. 경제는 산출과 세수를 잃고 급여 비용은 늘 수 있다.', '長期失業削弱收入、信心和技能。地區商戶失去需求；社會可出現貧窮和不穩。經濟損失產出和稅收，福利開支可能上升。']
        ]),
        section('prices', ['Inflation and deflation', 'インフレとデフレ', '인플레이션과 디플레이션', '通脹與通縮'], [
          ['Keep quantities fixed at 10 meals and 5 trips. Base-year prices are 10 and 20: 10 × 10 + 5 × 20 = 200. Meal prices then rise to 11 and 11.63. Trips still cost 20, so the same basket costs 10 × 11 + 5 × 20 = 210 and then 10 × 11.63 + 5 × 20 = 216.30.', '数量は食事10回、移動5回で固定。基準年の価格は10と20なので10 × 10 + 5 × 20 = 200。食事価格はその後11、11.63へ上がり、移動価格は20のまま。同じかごは10 × 11 + 5 × 20 = 210、次に10 × 11.63 + 5 × 20 = 216.30。', '식사 10회와 이동 5회로 수량을 고정한다. 기준 가격 10과 20을 곱하면 10 × 10 + 5 × 20 = 200이다. 이후 식사 가격은 11, 11.63으로 오르고 이동 가격은 20이다. 같은 장바구니 비용은 10 × 11 + 5 × 20 = 210, 이어 10 × 11.63 + 5 × 20 = 216.30이다.', '數量固定為 10 餐和 5 程車。基年價格為 10 和 20，成本 = 10 × 10 + 5 × 20 = 200。每餐價格升至 11 再升至 11.63，車費仍為 20。相同籃子成本先是 10 × 11 + 5 × 20 = 210，再變成 10 × 11.63 + 5 × 20 = 216.30。'],
          ['A basket costs 200 in the base year, 210 in year 1 and 216.30 in year 2. CPI = basket cost ÷ 200 × 100, so CPI is 105 and 108.15. Year 2 inflation = (108.15 − 105) ÷ 105 × 100 = 3%. It slowed from 5% (disinflation). Deflation requires falling prices. Substitution, quality change, basket updating and different household spending limit CPI as a cost-of-living measure.', '買物かごの費用は基準年200、1年目210、2年目216.30。CPI = 費用 ÷ 200 × 100 で105と108.15。2年目のインフレ率 = (108.15 − 105) ÷ 105 × 100 = 3%。5%から減速（ディスインフレ）。デフレは物価が下がる場合。代替、品質変化、品目更新、家計ごとの支出差によりCPIの生活費指標としての精度は限られる。', '장바구니 비용은 기준연도 200, 1년차 210, 2년차 216.30이다. CPI = 비용 ÷ 200 × 100이므로 105와 108.15다. 2년차 물가상승률 = (108.15 − 105) ÷ 105 × 100 = 3%로, 5%에서 둔화했다. 디플레이션은 물가 수준의 하락이다. 대체·품질 변화·품목 갱신·가구별 지출 차이는 CPI의 생활비 지표로서 한계다.', '一籃子商品基年成本 200，第 1 年 210，第 2 年 216.30。CPI = 成本 ÷ 200 × 100，得 105 和 108.15。第 2 年通脹 = (108.15 − 105) ÷ 105 × 100 = 3%，由 5% 放緩，屬通脹回落。通縮要求物價水平下降。替代、質素變化、籃子更新及住戶開支差異限制 CPI 衡量生活成本的準確性。'],
          ['Unexpected inflation helps fixed-rate borrowers and harms fixed-income savers if their nominal returns lag. It blurs relative prices, increases uncertainty and may trigger tighter policy. Demand-driven deflation can defer purchases, raise real debt burdens and cut jobs; productivity-driven price falls can combine with rising output.', '予想外のインフレは固定金利の借り手に有利で、利回りが追いつかない貯蓄者に不利。相対価格を見えにくくし、不確実性を高め、引き締めを招き得る。需要低迷によるデフレは購入を先送りさせ、実質債務を増やし、雇用を減らす。生産性向上による物価低下は産出増と両立し得る。', '예상 밖 인플레이션은 고정금리 차입자에게 유리하고 명목 수익이 물가를 못 따라가는 저축자에게 불리하다. 상대가격 신호가 흐려지고 불확실성과 긴축 가능성이 커진다. 수요발 디플레이션은 구매 연기·실질 채무 부담 증가·고용 감소를 불러올 수 있다. 생산성 개선에 따른 가격 하락은 산출 증가와 함께 나타날 수 있다.', '意外通脹利好定息借款人，名義回報追不上物價的儲蓄者受損。它模糊相對價格、增加不確定性，或引致緊縮。需求不足引發的通縮可推遲購買、加重實質債務及削減職位；生產力提升引致的價格下跌可伴隨產出增長。'],
          ['Domestic inflation above trading partners’ can weaken export competitiveness if exchange rates do not offset it. Uncertainty can deter productive investment and slow growth. Deflation raises borrowers’ real repayment burden and may trigger defaults and bankruptcies. With nominal rates near their lower bound, falling expected prices raise the real rate and weaken the stimulus from further cuts.', '国内インフレ率が貿易相手国より高いと、為替が相殺しない場合に輸出競争力は低下し得る。不確実性は生産的な投資を妨げ成長を鈍らせ得る。デフレは実質返済負担を増やし、債務不履行や倒産を招き得る。名目金利が下限付近にあると物価下落予想で実質金利が上がり、追加利下げの効果が弱まる。', '국내 인플레이션이 교역 상대보다 높으면 환율이 상쇄하지 않는 한 수출경쟁력이 낮아질 수 있다. 불확실성은 생산적 투자를 위축시켜 성장을 늦출 수 있다. 디플레이션은 실질 상환 부담을 늘려 채무불이행과 파산을 일으킬 수 있다. 명목금리가 하한에 가까울 때 물가 하락 기대는 실질금리를 올려 추가 금리 인하 효과를 약화한다.', '本地通脹高於貿易夥伴，匯率若未抵銷，可削弱出口競爭力。不確定性令生產性投資受阻，增長放慢。通縮加重借款人的實質還款負擔，可導致違約和破產。名義利率接近下限時，預期物價下跌推高實質利率，削弱再減息的刺激。']
        ]),
        section('weighted-index', ['Weighted price index', '加重物価指数', '가중 물가지수', '加權物價指數'], [
          ['The fixed basket has 8 meals and 2 trips. In the base year meals cost 5 and trips cost 10, so costs are 40 and 20 and expenditure weights are 40/60 and 20/60. New prices are 6 and 9, giving price relatives 120 and 90. Weighted CPI = (40/60 × 120) + (20/60 × 90) = 110. Check using the basket: (8×6 + 2×9) ÷ (8×5 + 2×10) × 100 = 110.', '固定バスケットは食事8回と移動2回。基準年価格が5と10なので支出額は40と20、重みは40/60と20/60。新価格は6と9で個別指数は120と90。加重CPI = (40/60 × 120) + (20/60 × 90) = 110。バスケットで確認：(8×6 + 2×9) ÷ (8×5 + 2×10) × 100 = 110。', '고정 장바구니는 식사 8회와 이동 2회다. 기준 가격은 5와 10이므로 지출은 40과 20, 가중치는 40/60과 20/60이다. 새 가격 6과 9에서 품목 지수는 120과 90이다. 가중 CPI = (40/60 × 120) + (20/60 × 90) = 110. 장바구니 교차 확인: (8×6 + 2×9) ÷ (8×5 + 2×10) × 100 = 110.', '固定籃子有 8 餐和 2 程車。基年價格 5 和 10，開支為 40 和 20，權重為 40/60 和 20/60。新價格 6 和 9，個別價格指數 120 和 90。加權 CPI = (40/60 × 120) + (20/60 × 90) = 110。用籃子驗算：(8×6 + 2×9) ÷ (8×5 + 2×10) × 100 = 110。']
        ], editorial.limitation, 'hl'),
        section('debt', ['Budget deficits and public debt', '財政赤字と公的債務', '재정 적자와 공공 부채', '財政赤字與公共債務'], [
          ['A deficit is a flow over a period; debt is a stock at a date. Deficits usually raise debt, but debt-to-GDP may fall if nominal GDP grows faster. If debt rises from 100 to 105 and GDP from 200 to 220, the ratio falls from 50% to 47.7%.', '赤字は期間のフロー、債務はある時点のストック。赤字は通常債務を増やすが、名目GDPがより速く伸びれば対GDP比は下がり得る。債務が100から105、GDPが200から220なら比率は50%から47.7%に下がる。', '적자는 기간의 유량이고 부채는 시점의 저량이다. 적자는 보통 부채를 늘리지만 명목 GDP가 더 빠르게 늘면 부채 비율은 하락할 수 있다. 부채가 100에서 105, GDP가 200에서 220이면 비율은 50%에서 47.7%로 감소한다.', '赤字是一段期間的流量，債務是某日的存量。赤字通常增加債務，但名義 GDP 增長更快時，債務佔 GDP 比率可下降。債務由 100 增至 105，GDP 由 200 增至 220，比率由 50% 降至 47.7%。'],
          ['Higher servicing costs can squeeze future spending or require taxes. A weaker credit rating can raise refinancing rates. Borrowing for productive investment may expand the future tax base. The currency of debt, maturity, interest rate and capacity to service it affect risk.', '利払いの増加は将来の歳出を圧迫し、増税を要する場合がある。格付け低下で借換金利が上がり得る。生産的な投資への借入は将来の課税ベースを広げ得る。通貨、満期、金利、返済力がリスクを左右する。', '이자 부담이 늘면 미래 지출이 줄거나 세금이 필요할 수 있다. 신용등급이 떨어지면 차환 금리가 오를 수 있다. 생산적인 투자에 쓰인 차입은 미래 과세 기반을 넓힐 수 있다. 통화, 만기, 금리, 상환 능력이 위험을 좌우한다.', '還債開支上升可擠壓未來公共開支或需要加稅。評級轉弱可提高再融資利率。借款作生產性投資可擴闊未來稅基。債務貨幣、到期日、利率和償債能力左右風險。']
        ], editorial.limitation, 'hl'),
        section('objectives', ['When objectives conflict', '目標が衝突するとき', '목표가 충돌할 때', '目標何時互相衝突'], [
          ['A demand boom can reduce unemployment and raise inflation, especially near capacity. High inflation and high unemployment can coexist after a supply shock. Compare severity, persistence and affected groups: chronic joblessness can scar young workers; severe unexpected inflation can hit people on fixed incomes.', '需要増はとくに生産能力付近で失業を減らしインフレを高め得る。供給ショック後は高インフレと高失業が共存し得る。深刻さ・長さ・影響を受ける人を比較する。慢性失業は若年層、予想外の高インフレは固定所得者を強く傷つけ得る。', '수요 호황은 특히 생산 한계 부근에서 실업을 줄이고 인플레이션을 높일 수 있다. 공급 충격 뒤 높은 인플레이션과 실업이 함께 나타날 수 있다. 강도·지속성·피해 집단을 비교한다. 만성 실업은 청년을, 예상 밖의 높은 인플레이션은 고정소득자를 크게 해칠 수 있다.', '需求繁榮尤其在接近產能上限時，可降低失業並推高通脹。供應衝擊後高通脹可與高失業並存。比較幅度、持續時間和受影響群體：長期失業可重創年輕工人；意外高通脹可打擊固定收入人士。'],
          ['Rapid growth may conflict with price stability, sustainability and equity. Cleaner technology, greater capacity and redistribution can reduce these conflicts; their effectiveness depends on implementation and who pays.', '急成長は物価安定、持続可能性、公平と衝突し得る。クリーン技術、生産能力拡大、再分配で衝突を和らげ得るが、制度設計と費用負担者に左右される。', '빠른 성장은 물가 안정·지속가능성·형평성과 충돌할 수 있다. 청정기술, 생산능력 확대, 재분배로 충돌을 줄일 수 있으나 실행 방식과 비용 부담자에 달려 있다.', '高速增長可與物價穩定、可持續性及公平有衝突。潔淨科技、擴大產能和再分配可減輕衝突，成效視乎實施和誰承擔成本。']
        ])
      ],
      worked: [
        ['A country reports CPI values of 120 and 126.', 'CPIが120から126に上がった。', 'CPI가 120에서 126으로 올랐다.', '一國的 CPI 由 120 升至 126。'],
        ['Index point change: 126 − 120 = 6.', '指数の差は 126 − 120 = 6。', '지수 차이: 126 − 120 = 6.', '指數變動 = 126 − 120 = 6 點。'],
        ['Divide by the previous index: 6 ÷ 120 = 0.05.', '前期指数で割る：6 ÷ 120 = 0.05。', '이전 지수로 나누면 6 ÷ 120 = 0.05다.', '除以上一期指數：6 ÷ 120 = 0.05。'],
        ['Multiply by 100 to convert to 5%.', '100をかけて5%にする。', '100을 곱하면 5%다.', '乘以 100 得 5%。'],
        ['The basket costs 5% more than in the previous period.', '買物かごは前期より5%高い。', '장바구니 비용이 전기 대비 5% 늘었다.', '同一籃子比上期貴 5%。']
      ],
      quiz: [['Inflation falls from 8% to 3%. What happened?', 'インフレ率が8%から3%になった。何が起きた？', '인플레이션이 8%에서 3%로 낮아졌다. 무슨 일이 생겼는가?', '通脹率由 8% 降至 3%，發生了甚麼？'], 3, [
        [['Prices fell 5%', '物価は5%低下', '물가 5% 하락', '物價下跌 5%'], ['Five percentage points is the change in the rate.', '5パーセントポイントは率の変化。', '5%포인트는 인플레이션율 변화다.', '5 個百分點指通脹率的變化。']],
        [['Prices stayed fixed', '物価は一定', '물가 불변', '物價不變'], ['Zero inflation would leave the overall level fixed.', '物価が一定なのはインフレ率がゼロの場合。', '일반 물가 수준이 일정하려면 물가상승률이 0이어야 한다.', '零通脹才代表總體物價不變。']],
        [['Real GDP fell 3%', '実質GDPは3%低下', '실질 GDP 3% 감소', '實質 GDP 下跌 3%'], ['The statistic tracks prices, without measuring output.', 'この統計は物価を測り、産出量は測らない。', '이 통계는 산출량이 아닌 물가를 측정한다.', '此數據量度物價，未量度產出。']],
        [['Prices rose more slowly', '物価の上昇は鈍化', '물가 상승 속도가 둔화', '物價升幅放緩'], ['Inflation stayed positive while slowing.', 'インフレ率は正のまま低下した。', '물가상승률은 양수를 유지하며 낮아졌다.', '通脹率仍為正數，但有所回落。']]
      ]],
      challenge: {command: 'Explain', prompt: 'Use AD/AS to explain how a sharp rise in imported energy prices can cause both inflation and unemployment.',
        hint: ['Start with unit production costs.', '単位生産費用から始める。', '단위 생산비용부터 설명하라.', '從單位生產成本入手。'],
        modelAnswer: 'Imported energy raises firms’ production costs, shifting SRAS left. At the unchanged AD curve, real output falls and the price level rises. With lower output, labour demand may fall and cyclical unemployment rise.',
        rubric: ['Links the shock to higher production costs.', 'Shifts SRAS left and identifies the higher price level.', 'Links lower output to reduced labour demand.']},
      objectives: [
        ['actual-potential', 'common', 'visual:ppc-growth'], ['actual-ad', 'common', 'visual:ad-growth'], ['potential-lras', 'common', 'visual:lras-growth'],
        ['growth-rate', 'common', 'section:growth'], ['growth-effects', 'common', 'section:growth'], ['unemployment-rate', 'common', 'section:unemployment'],
        ['unemployment-types', 'common', 'section:unemployment'], ['minimum-wage', 'common', 'visual:minimum-wage'], ['labour-demand', 'common', 'visual:labour-demand'],
        ['cyclical', 'common', 'visual:cyclical'], ['unemployment-costs', 'common', 'section:unemployment'], ['cpi-inflation', 'common', 'section:prices'],
        ['weighted-index', 'hl', 'section:weighted-index'], ['demand-pull', 'common', 'visual:demand-pull'], ['cost-push', 'common', 'visual:cost-push'],
        ['deflation', 'common', 'visual:deflation'], ['price-costs', 'common', 'section:prices'], ['relative-costs', 'common', 'section:objectives'],
        ['debt', 'hl', 'section:debt'], ['conflicts', 'common', 'section:objectives'], ['tradeoff', 'hl', 'visual:tradeoff'], ['phillips', 'hl', 'visual:phillips']
      ]
    });
  }

  visuals['3.4'] = [
    figure('lorenz', ['Who gets the income?', '所得は誰に届く？', '소득은 누구에게 가는가?', '收入流向誰？'],
      ['Read from poorest to richest. When the lower 60% receive only 36% of income, the curve lies below equality. A wider gap generally indicates more inequality.', '所得が少ない方から読む。下位60%が所得の36%しか得なければ曲線は均等線の下にある。間隔が広いほど一般に格差が大きい。', '가장 가난한 쪽부터 읽는다. 하위 60%가 소득의 36%만 받으면 곡선은 평등선 아래에 놓인다. 간격이 넓으면 보통 불평등이 크다.', '由最低收入向最高收入讀取。最低收入六成人口只佔 36% 收入時，曲線在平等線下方。差距越闊通常表示不平等越高。'],
      [{axes: {x: ['Cumulative population (%)', '人口累積割合（%）', '누적 인구 비율(%)', '累計人口（%）'], y: ['Cumulative income (%)', '所得累積割合（%）', '누적 소득 비율(%)', '累計收入（%）']},
        curves: [
          [['Perfect equality', '完全平等', '완전평등', '完全平等'], [[0, 0], [100, 100]]],
          [['Lorenz curve A', 'ローレンツ曲線A', '로렌츠 곡선 A', '羅倫茲曲線 A'], [[0, 0], [20, 6], [40, 18], [60, 36], [80, 60], [100, 100]]],
          [['Lorenz curve B · Less unequal', 'ローレンツ曲線B · 格差小', '로렌츠 곡선 B · 불평등 완화', '羅倫茲曲線 B · 不平等較低'], [[0, 0], [20, 10], [40, 25], [60, 45], [80, 70], [100, 100]]]
        ], points: [[['Bottom 60% get 36% of income in A', 'Aでは下位60%が所得の36%を得る', 'A의 하위 60% 소득 비중은 36%', 'A 中最低收入六成人口佔 36% 收入'], 60, 36]]}])
  ];

  addLesson('3.4', {
    title: ['Inequality and poverty', '不平等と貧困', '불평등과 빈곤', '不平等與貧窮'],
    summary: ['Read the distribution behind an average.', '平均の背後にある分配を見る。', '평균 뒤에 숨은 분포를 읽는다.', '看平均數背後的分佈。'],
    question: ['How can a growing economy still leave people in poverty?', '成長する経済でも貧困が残るのはなぜ？', '경제가 성장해도 왜 빈곤이 남는가?', '經濟增長為何仍有人陷於貧窮？'],
    concepts: ['equity', 'economic well-being'],
    terms: [
      ['equity', ['Fairness in treatment or outcomes.', '扱いや結果の公平さ。', '대우 또는 결과의 공정성.', '待遇或結果的公平。']],
      ['Gini coefficient', ['The area between the equality line and Lorenz curve divided by the total area beneath the equality line.', '均等線とローレンツ曲線に挟まれた面積を均等線下の面積で割った値。', '평등선과 로렌츠 곡선 사이 넓이를 평등선 아래 전체 넓이로 나눈 값.', '平等線與羅倫茲曲線之間面積除以平等線下總面積。']]
    ],
    sections: [
      section('distribution', ['Income, wealth and equity', '所得・資産・公平', '소득·자산·형평성', '收入、財富與公平'], [
        ['Equality describes sameness; equity concerns fairness. Equal education spending per child might seem fair, but more support for learners with additional needs can be equitable. Income is a flow over time (such as monthly pay), while wealth is a stock at a date (assets minus liabilities). Wealth can generate further income.', '平等は同じであること、公平は公正さ。子ども一人当たり同額の教育支出も公平に見えるが、追加支援が必要な子への重点配分も公平になり得る。所得は一定期間の流れ（月給など）、資産は時点のストック（資産から負債を引いた額）。資産は新たな所得を生む。', '평등은 같음을, 형평성은 공정함을 뜻한다. 아동별 동일한 교육 지출도 공정해 보일 수 있지만, 추가 지원이 필요한 학생에게 더 주는 것도 형평에 맞을 수 있다. 소득은 일정 기간의 유량(월급 등), 순자산은 시점의 저량(자산−부채)이다. 자산은 소득을 더 낳을 수 있다.', '平等指相同，公平關乎公正。每名學生獲相同教育開支看似公平，但對有額外需要的人加強支援亦可公平。收入是期間流量（如月薪）；財富是時點存量（資產減負債）。財富可再帶來收入。'],
        ['Gini is zero at complete equality and approaches one with extreme income concentration (sometimes reported on a 0–100 scale). Crossing Lorenz curves show why one number can hide which parts of the distribution changed.', '完全平等でジニ係数は0。所得が極端に集中すれば1に近づく（0〜100で表記することもある）。ローレンツ曲線が交差すると、一つの数ではどの層が変化したかが見えない。', '완전평등에서 지니계수는 0이며 소득이 극단적으로 집중되면 1에 가까워진다(0~100으로 표기하기도 한다). 로렌츠 곡선이 교차하면 하나의 수치로 분포의 어느 부분이 변했는지 알기 어렵다.', '完全平等時堅尼系數為 0，收入極端集中時接近 1（有時用 0–100 標度）。羅倫茲曲線相交時，一個數字可掩蓋分佈在哪些位置改變。']
      ]),
      section('quintiles', ['Construct a Lorenz curve', 'ローレンツ曲線を作る', '로렌츠 곡선 작성', '繪畫羅倫茲曲線'], [
        ['Sort households by income, then split them into equal groups of 20%. From poorest to richest their income shares are 6%, 12%, 18%, 24% and 40%. Cumulate: 6; 6 + 12 = 18; 18 + 18 = 36; 36 + 24 = 60; 60 + 40 = 100%.', '家計を所得順に並べ、20%ずつに分ける。下位から所得比率は6%、12%、18%、24%、40%。累積：6、6 + 12 = 18、18 + 18 = 36、36 + 24 = 60、60 + 40 = 100%。', '가구를 소득순으로 정렬해 20%씩 나눈다. 낮은 소득부터 소득 비중은 6%, 12%, 18%, 24%, 40%다. 누적은 6, 6 + 12 = 18, 18 + 18 = 36, 36 + 24 = 60, 60 + 40 = 100%다.', '把住戶按收入排列，每 20% 為一組。由最低至最高組別的收入份額為 6%、12%、18%、24%、40%。累計為 6、6 + 12 = 18、18 + 18 = 36、36 + 24 = 60、60 + 40 = 100%。'],
        ['Plot cumulative population on x and cumulative income on y: (0,0), (20,6), (40,18), (60,36), (80,60), (100,100). Join successive points to reproduce curve A above.', '横軸は累積人口、縦軸は累積所得：(0,0)、(20,6)、(40,18)、(60,36)、(80,60)、(100,100)。順につないで上の曲線Aを作る。', '가로축에 누적 인구, 세로축에 누적 소득을 표시한다: (0,0), (20,6), (40,18), (60,36), (80,60), (100,100). 차례로 이어 위의 A 곡선을 그린다.', '橫軸為累計人口，縱軸為累計收入。標上 (0,0)、(20,6)、(40,18)、(60,36)、(80,60)、(100,100)，順次連接以重現曲線 A。']
      ], ['The graph assumes a straight line within each income group.', '図は各所得グループ内を直線で近似する。', '그림은 각 소득 그룹 안에서 직선으로 근사한다.', '圖中各收入組別以直線近似。'], 'hl'),
      section('poverty', ['What a poverty line measures', '貧困線で測るもの', '빈곤선이 측정하는 것', '貧窮線衡量甚麼'], [
        ['Absolute poverty means resources fall below a basic-needs threshold. An international PPP line aids country comparison; a minimum income standard estimates the local resources required. Relative poverty uses a fraction of median income and tracks exclusion from normal living standards. MPI combines deprivations in health, education and living conditions.', '絶対的貧困は基本的必要を満たす水準未満。PPP国際貧困線は国の比較に、最低所得基準は地域生活に必要な資源の推計に使う。相対的貧困は中央値所得の一定割合に基づき、通常の生活からの排除を捉える。MPIは健康・教育・生活条件の不足を組み合わせる。', '절대 빈곤은 기본 필요 기준보다 자원이 부족한 상태다. PPP 국제빈곤선은 국가 간 비교, 최소소득기준은 지역에서 필요한 자원 추정에 쓰인다. 상대 빈곤은 중위소득의 일정 비율로 정상적 생활에서의 배제를 본다. MPI는 건강·교육·생활 여건의 결핍을 함께 본다.', '絕對貧窮指資源低於基本需要門檻。國際 PPP 貧窮線有助國際比較，最低收入標準估算在本地生活所需資源。相對貧窮以入息中位數的一定比例衡量，反映未能參與一般生活。MPI 綜合健康、教育及生活條件的匱乏。'],
        ['The measured share changes with the threshold, household size, price estimates and survey coverage. Headcounts can also miss how far below the line people are.', '比率は基準線、世帯規模、物価推計、調査対象に左右される。人数比だけでは貧困線をどの程度下回るかが分からない。', '측정 비율은 기준선·가구 규모·물가 추정·조사 범위에 따라 달라진다. 빈곤율만으로는 빈곤선 아래로 얼마나 떨어졌는지 알기 어렵다.', '比率隨門檻、住戶大小、物價估算和調查覆蓋轉變。人數比例亦可忽略人們低於貧窮線多少。']
      ]),
      section('causes', ['Why the gaps persist', '格差が続く理由', '격차가 지속되는 이유', '差距為何持續'], [
        ['Assets generate income and collateral. Education and connections improve access to jobs; discrimination and unequal bargaining power block it. Technology and trade can raise skilled pay while displacing some workers. Tax, benefit and market-based labour reforms change how market incomes reach households.', '資産は所得と担保になる。教育と人脈は就職を助け、差別と交渉力の差は機会を妨げる。技術と貿易は熟練者の賃金を上げ、一部の仕事を失わせ得る。税・給付・市場型労働改革は家計への所得分配を変える。', '자산은 소득과 담보가 된다. 교육과 인맥은 고용 접근성을 높이지만 차별과 교섭력 격차는 막는다. 기술과 무역은 숙련 임금을 높이는 동시에 일부 일자리를 없앨 수 있다. 세금·급여·시장 중심 노동 개혁은 가계 소득 분배를 바꾼다.', '資產帶來收入及抵押能力。教育和人脈改善就業機會，歧視和議價能力差距則阻礙機會。科技及貿易可推高技術工資，同時淘汰部分職位。稅收、福利和市場主導的勞工改革改變住戶實得收入。'],
        ['Returns to skill can reward education and innovation, but extreme inequality can block education, reduce mobility and harm health or social stability. Capacity and future growth can suffer if able workers lack opportunities.', '技能への報酬は教育や革新を促せるが、極端な格差は教育を妨げ、移動機会を減らし、健康や社会の安定を損なう。能力がある人に機会がなければ、生産能力と将来の成長に影響する。', '숙련의 보상은 교육과 혁신을 장려할 수 있지만 심한 불평등은 교육을 막고 이동성을 낮추며 건강이나 사회 안정을 해칠 수 있다. 능력 있는 사람이 기회를 못 얻으면 생산능력과 미래 성장도 해를 입는다.', '技能回報可鼓勵教育和創新，但極端不平等可阻礙教育、減少社會流動並損害健康或穩定。有能力的人缺乏機會時，產能和未來增長亦會受影響。']
      ]),
      section('tax', ['Tax design and distribution', '税制と分配', '조세 설계와 분배', '稅制與分配'], [
        ['Average tax rate = total tax ÷ income. Marginal rate is the tax on the next unit of income. Across incomes a progressive average rate rises, a proportional rate stays constant and a regressive rate falls. Direct taxes include personal and corporate income taxes and wealth taxes. Indirect taxes are on spending and can be regressive relative to income when lower-income households spend a greater share of income.', '平均税率 = 総税額 ÷ 所得。限界税率は追加所得1単位に対する税率。所得が増えると累進税の平均税率は上がり、比例税は一定、逆進税は下がる。直接税には個人所得税・法人税・資産税がある。間接税は支出に課され、低所得者が所得のより大きな割合を使うとき逆進的になり得る。', '평균세율 = 총세액 ÷ 소득. 한계세율은 추가 소득에 붙는 세율이다. 소득이 증가할 때 평균세율이 오르면 누진세, 일정하면 비례세, 낮아지면 역진세다. 직접세에는 개인소득세, 법인세, 부유세가 있다. 간접세는 지출에 붙으며 저소득 가구가 소득 중 더 많은 몫을 쓰면 소득 대비 역진적일 수 있다.', '平均稅率 = 總稅款 ÷ 收入。邊際稅率是額外一元收入的稅率。收入愈高時平均稅率上升屬累進、不變屬比例、下降屬累退。直接稅包括個人入息稅、企業利得稅及財富稅。間接稅按消費徵收，若低收入住戶花掉收入的較大比例，相對於收入可呈累退。'],
        ['Progressive taxation can reduce inequality and fund services but generates behavioural responses and depends on compliance. Assess the combined impact of taxes and what their revenue funds.', '累進課税は格差を小さくし公共サービスの財源となるが、行動の変化を招き、納税遵守に依存する。課税と財源で提供するサービスの効果を合わせて評価する。', '누진 과세는 격차를 줄이고 서비스의 재원이 되지만 행동 변화가 생길 수 있으며 납세 준수에 달려 있다. 세금과 세수의 사용처가 함께 미치는 영향을 평가한다.', '累進稅有助減少不平等及資助服務，但會影響行為，亦取決於納稅遵從。要合併評估稅項及稅收用途的影響。']
      ]),
      section('tax-calculations', ['Calculate tax from a schedule', '税率表から税額を求める', '세율표로 세액 계산', '按稅率表計稅'], [
        ['Income is 30,000, with 0% on the first 10,000, 10% on the next 10,000 and 20% on the rest. Total tax = 0 + 1,000 + 2,000 = 3,000. Average rate = 3,000 ÷ 30,000 × 100 = 10%. The marginal rate on another unit in this bracket is 20%.', '所得30,000。最初の10,000は0%、次の10,000は10%、残りは20%。総税額 = 0 + 1,000 + 2,000 = 3,000。平均税率 = 3,000 ÷ 30,000 × 100 = 10%。この区分の追加所得への限界税率は20%。', '소득은 30,000이다. 첫 10,000은 0%, 다음 10,000은 10%, 나머지는 20%다. 총세액 = 0 + 1,000 + 2,000 = 3,000. 평균세율 = 3,000 ÷ 30,000 × 100 = 10%. 이 구간의 추가 소득 한계세율은 20%다.', '收入 30,000，首 10,000 免稅，再 10,000 徵 10%，餘下徵 20%。總稅 = 0 + 1,000 + 2,000 = 3,000。平均稅率 = 3,000 ÷ 30,000 × 100 = 10%。此級距額外收入的邊際稅率是 20%。'],
        ['With a 20% indirect tax, tax on 100 before tax is 100 × 0.20 = 20. On a tax-inclusive bill of 120 the tax is 120 × 20 ÷ 120 = 20. Identify whether expenditure includes tax before calculating.', '間接税率20%で税抜支出100なら税額は100 × 0.20 = 20。税込支出120なら120 × 20 ÷ 120 = 20。計算前に税込か税抜か確認する。', '간접세 20%에서 세전 지출 100의 세액은 100 × 0.20 = 20이다. 세금 포함 120의 세액은 120 × 20 ÷ 120 = 20이다. 계산 전 세금 포함 여부를 확인한다.', '間接稅率為 20%。稅前支出 100，稅額 = 100 × 0.20 = 20。若 120 已含稅，稅額 = 120 × 20 ÷ 120 = 20。計算前先確認支出是否含稅。']
      ], editorial.limitation, 'hl'),
      section('redistribution', ['Compare redistribution tools', '再分配の手段を比較する', '재분배 수단 비교', '比較再分配工具'], [
        ['Cash transfers raise disposable income quickly. Targeted health, education and childcare expand access while training and anti-discrimination policies widen opportunity. Universal basic income avoids eligibility gaps but can be expensive. A wage floor raises earnings of workers who keep jobs; a high floor can reduce jobs in competitive markets. Compare reach, incentives, cost and speed.', '現金給付は可処分所得を素早く増やす。対象を絞った医療・教育・保育は利用を広げ、職業訓練と差別防止は機会を増やす。ベーシックインカムは受給漏れを避け得るが高コスト。最低賃金は雇用を維持した労働者の収入を増やすが、競争市場で高すぎれば雇用を減らし得る。対象・誘因・費用・速さを比べる。', '현금 이전은 가처분소득을 빠르게 높인다. 표적 의료·교육·보육은 이용 기회를 넓히고 훈련과 차별 방지 정책은 기회를 넓힌다. 기본소득은 사각지대를 피하지만 비용이 클 수 있다. 최저임금은 일자리를 유지한 사람의 소득을 올리지만 경쟁시장에서 너무 높으면 고용을 줄일 수 있다. 도달 범위·유인·비용·속도를 비교한다.', '現金轉移迅速增加可支配收入。定向醫療、教育、託兒擴大服務使用；培訓和反歧視改善機會。全民基本收入可避免資格缺口，但成本可高。最低工資增加留職者收入，在競爭市場訂得過高則可減少職位。比較覆蓋、誘因、成本和速度。']
      ])
    ],
    worked: [
      ['Read point (60,36) on the Lorenz curve.', 'ローレンツ曲線上の点 (60,36) を読む。', '로렌츠 곡선의 점 (60,36)을 읽어 보자.', '解讀羅倫茲曲線的 (60,36) 點。'],
      ['60% on x means the bottom three income quintiles.', '横軸60%は所得下位三つの五分位。', '가로축 60%는 소득 하위 세 분위다.', '橫軸 60% 指最低收入的三個五分位組。'],
      ['36% on y is their combined share of income.', '縦軸36%はその合計所得比率。', '세로축 36%는 이들의 합계 소득 몫이다.', '縱軸 36% 是這三組的合計收入份額。'],
      ['The equality line gives 60% at the same x.', '均等線では同じ横軸の値で60%になる。', '평등선은 같은 가로축에서 60%다.', '在同一橫軸位置，平等線是 60%。'],
      ['The gap at that point is 24 percentage points.', 'その点での差は24パーセントポイント。', '그 지점의 격차는 24%포인트다.', '該點差距是 24 個百分點。']
    ],
    quiz: [['What can cause relative poverty to rise even if all real incomes rise?', '全員の実質所得が増えても相対的貧困が増えるのは？', '모든 실질 소득이 늘어도 상대 빈곤이 늘 수 있는 경우는?', '即使所有人實質收入上升，甚麼可令相對貧窮增加？'], 0, [
      [['Median income grows much faster than low incomes', '中央値所得が低所得よりはるかに速く伸びる', '중위소득이 저소득보다 훨씬 빨리 증가', '入息中位數比低收入增長快得多'], ['The relative threshold can overtake some incomes.', '相対的貧困線が一部の所得を上回り得る。', '상대 빈곤선이 일부 소득을 추월할 수 있다.', '相對門檻可超過部分人的收入。']],
      [['Every income grows by the same percentage', 'すべての所得が同じ割合で増加', '모든 소득이 같은 비율로 증가', '所有收入按同一百分比增長'], ['Income positions relative to median are unchanged.', '中央値に対する位置は変わらない。', '중위소득 대비 각 소득 위치가 그대로다.', '相對入息中位數的位置不變。']],
      [['Only the highest income increases', '最高所得だけが増加', '최고 소득만 증가', '只有最高收入增加'], ['With unchanged median the threshold stays fixed.', '中央値が変わらなければ基準線は動かない。', '중위소득이 같으면 기준선도 같다.', '中位數不變，門檻亦不變。']],
      [['The real poverty threshold falls', '実質貧困線が下がる', '실질 빈곤선 하락', '實質貧窮門檻下跌'], ['A lower threshold leaves fewer rising incomes below it.', '基準が下がれば上昇した所得がそれを下回りにくい。', '기준선이 낮아지면 소득 상승 후 그 아래에 남는 사람이 줄어든다.', '門檻下降時，已上升的收入更少落在門檻之下。']]
    ]],
    challenge: {command: 'Evaluate', prompt: 'Evaluate targeted cash transfers as a response to poverty where remote communities have limited access to schools.',
      hint: ['Separate urgent income needs from access to services.', '当面の所得不足とサービス利用を区別する。', '긴급 소득 필요와 서비스 접근을 구분하라.', '分開考慮即時收入需要及服務可達性。'],
      modelAnswer: 'Transfers can quickly raise disposable incomes and improve food security. They cannot create a school nearby, so unequal access remains. A combination of well-targeted temporary transfers and sustained spending on transport or education may address both problems, subject to identification and budget costs.',
      rubric: ['Explains the rapid income effect.', 'Explains the access constraint.', 'Reaches a conditional judgment comparing policy tools.']},
    objectives: [
      ['distribution', 'common', 'section:distribution'], ['lorenz', 'common', 'visual:lorenz'], ['quintiles', 'hl', 'section:quintiles'],
      ['poverty', 'common', 'section:poverty'], ['causes', 'common', 'section:causes'], ['effects', 'common', 'section:causes'],
      ['tax', 'common', 'section:tax'], ['indirect-tax', 'hl', 'section:tax-calculations'], ['average-tax', 'hl', 'section:tax-calculations'], ['redistribution', 'common', 'section:redistribution']
    ]
  });

  const monetaryCaption = ['Easing shifts AD right if cheaper credit raises spending. Tightening shifts AD left if higher costs reduce spending.', '信用の費用低下が支出を増やせば緩和でADが右へ動く。費用上昇が支出を減らせば引き締めでADが左へ動く。', '싼 신용으로 지출이 늘면 완화는 AD를 오른쪽으로 이동시킨다. 차입비용 상승으로 지출이 줄면 긴축은 AD를 왼쪽으로 이동시킨다.', '信貸成本下跌帶動開支上升時，寬鬆令 AD 右移。信貸成本上升抑壓開支時，緊縮令 AD 左移。'];

  visuals['3.5'] = [
    figure('monetary', ['What does a rate change do?', '金利変更は何をもたらす？', '금리 변화의 효과는?', '利率變動有何作用？'], monetaryCaption, [closingGap(true), closingGap(false)]),
    figure('money-market', ['Interest in the money market', '貨幣市場の金利', '화폐시장의 이자율', '貨幣市場的利率'],
      ['With fixed money demand, a larger money supply lowers the model’s equilibrium nominal interest rate.', '貨幣需要が一定なら、貨幣供給増加でモデル上の均衡名目金利が下がる。', '화폐 수요가 일정할 때 화폐 공급이 늘면 모형의 균형 명목금리가 낮아진다.', '貨幣需求固定時，增加貨幣供應降低模型中的均衡名義利率。'],
      [{axes: {x: ['Money balances (index)', '貨幣残高（指数）', '화폐 보유 잔액(지수)', '貨幣餘額（指數）'], y: rate}, yMax: 10,
        curves: [
          [['MD · Money demand', 'MD · 貨幣需要', 'MD · 화폐 수요', 'MD · 貨幣需求'], [[10, 8], [90, 2]]],
          [['MS₁ · Initial money supply', 'MS₁ · 当初の貨幣供給', 'MS₁ · 초기 화폐 공급', 'MS₁ · 初始貨幣供應'], [[50, 0], [50, 9]]],
          [['MS₂ · Larger money supply', 'MS₂ · 増加後の貨幣供給', 'MS₂ · 늘어난 화폐 공급', 'MS₂ · 增加後的貨幣供應'], [[70, 0], [70, 9]]]
        ],
        points: [[initial, 50, 5], [changed, 70, 3.5]]
      }], 'hl')
  ];

  addLesson('3.5', {
    title: ['Monetary policy', '金融政策', '통화 정책', '貨幣政策'],
    summary: ['Follow a rate change from the central bank to households and firms.', '中央銀行の金利変更が家計と企業に届くまでを追う。', '중앙은행의 금리 변화가 가계와 기업에 전해지는 과정을 본다.', '追蹤中央銀行的利率變動如何傳至住戶和企業。'],
    question: ['Why might lower interest rates fail to revive spending?', '金利を下げても支出が回復しない場合があるのはなぜ？', '금리를 내려도 지출이 회복되지 않을 수 있는 이유는?', '為甚麼減息未必能復甦開支？'],
    concepts: ['intervention', 'change'],
    terms: [
      ['monetary policy', ['Central-bank action through interest rates and monetary conditions.', '金利と通貨条件を通じた中央銀行の政策。', '이자율과 통화 여건을 통한 중앙은행 정책.', '中央銀行透過利率和貨幣環境施行的政策。']],
      ['real interest rate', ['The change in purchasing power associated with the nominal interest rate.', '名目金利に対応する購買力の変化率。', '명목금리에 대응하는 구매력 변화율.', '名義利率所對應的購買力變動率。']]
    ],
    sections: [
      section('transmission', ['How rates reach aggregate demand', '金利が総需要に伝わる仕組み', '금리가 총수요에 전달되는 과정', '利率如何傳至總需求'], [
        ['A central bank can use its policy rate or monetary conditions to help stabilize prices and output, support employment and growth and influence external balance. An easing cuts borrowing costs and discourages saving at the margin. Consumption and investment may rise. It can also weaken the currency and raise net exports, depending on trade responses.', '中央銀行は政策金利や通貨条件で物価・産出の安定、雇用・成長、対外均衡に働きかける。緩和は借入費用を下げ、追加貯蓄の魅力を弱める。消費・投資が増え得る。通貨安と純輸出増にもつながり得るが、貿易の反応次第。', '중앙은행은 정책금리나 통화 여건을 통해 물가와 산출을 안정시키고 고용·성장을 지원하며 대외 균형에 영향을 줄 수 있다. 완화는 차입비용을 낮추고 추가 저축 유인을 약화한다. 소비와 투자가 늘 수 있다. 무역 반응에 따라 통화 약세와 순수출 증가로 이어질 수도 있다.', '中央銀行可透過政策利率或貨幣環境穩定物價和產出、支持就業和增長，並影響對外平衡。寬鬆降低借貸成本，削弱額外儲蓄誘因，消費和投資或增加。它亦可令貨幣轉弱和淨出口上升，視乎貿易反應。'],
        ['With inflation targeting, the central bank sets or is assigned a publicly stated inflation target and adjusts policy in response to its inflation forecast. A credible target can anchor wage and price expectations. The target is a guide for decisions over time, because today’s rate change does not move today’s prices immediately.', 'インフレ目標政策では中央銀行が公表されたインフレ率の目標を定めるか、目標を付与され、インフレ予測に応じて政策を調整する。信頼できる目標は賃金や物価の期待を安定させ得る。今日の金利変更が今日の物価を直ちに動かすわけではないので、目標は時間をかけた政策判断の指針になる。', '인플레이션 목표제에서 중앙은행은 공표한 물가 목표를 설정하거나 부여받고 전망에 따라 정책을 조정한다. 신뢰받는 목표는 임금과 물가 기대를 안정시킬 수 있다. 오늘의 금리 변화가 오늘의 물가를 즉시 바꾸지는 않으므로 목표는 시간에 걸친 정책 결정의 기준이 된다.', '在通脹目標制下，央行自行設定或獲指定公開的通脹目標，並按通脹預測調整政策。可信的目標可穩定工資和物價預期。利率變動無法即時改變物價，因此目標是跨期政策決定的指引。'],
        ['Easing can close a recessionary gap if demand responds. Tightening works in the reverse direction and can cool an inflationary gap. At unchanged SRAS the diagram traces the short-run movement; later wages, expectations or exchange rates can alter results.', '需要が反応すれば緩和で負の需給ギャップを閉じられる。引き締めは逆方向に働き過熱を冷ます。図はSRAS一定の短期の動きを示すが、その後の賃金、期待、為替で結果は変わり得る。', '수요가 반응하면 완화는 불황 격차를 좁힐 수 있다. 긴축은 반대로 작용해 인플레이션 갭을 줄일 수 있다. 그림은 SRAS가 그대로일 때의 단기 변화를 나타내며 이후 임금·기대·환율에 따라 달라질 수 있다.', '需求有反應時，寬鬆可縮小衰退缺口。緊縮作用相反，可冷卻通脹缺口。圖示是 SRAS 不變下的短期移動，其後工資、預期或匯率可改變結果。']
      ]),
      section('bank-money', ['Bank money and policy instruments', '銀行預金の創造と政策手段', '은행 화폐와 정책 수단', '銀行貨幣與政策工具'], [
        ['A bank granting a loan records an asset (the loan) and a liability (the borrower’s deposit). This creates deposit money, while loan repayments generally extinguish deposits. Capital and liquidity rules, funding and settlement costs, viable borrowers and risk constrain lending.', '銀行は融資を資産、借り手の預金を負債に計上する。これで預金通貨が生まれ、返済は通常それを消す。自己資本・流動性規制、資金調達・決済費用、適格な借り手やリスクが融資を制約する。', '은행이 대출을 내면 대출은 자산, 차입자의 예금은 부채로 기록한다. 예금 화폐가 생기며 상환 시 보통 사라진다. 자본·유동성 규제, 조달·결제 비용, 신용 있는 차입자와 위험이 대출을 제약한다.', '銀行批出貸款時，把貸款列作資產，把借款人存款列作負債。存款貨幣因此產生，還款通常會消除存款。資本及流動性規則、融資和結算成本、合適借款人和風險限制貸款。'],
        ['Open-market bond purchases add reserves; sales withdraw them. Where minimum reserve requirements exist, lowering them relaxes a reserve constraint. The central-bank lending rate influences the cost of reserves. Quantitative easing uses large asset purchases to lower longer-term yields and support spending, particularly when conventional rates are very low.', '公開市場での債券購入は準備を増やし、売却は減らす。最低準備率がある場合は引き下げが制約を緩める。中央銀行の貸出金利は準備の費用を左右する。量的緩和は大規模な資産購入で長期利回りを下げ、特に通常の金利が非常に低いときに支出を支える。', '공개시장 채권 매입은 지급준비금을 늘리고 매각은 줄인다. 최소 지급준비율이 적용되면 인하를 통해 제약을 완화한다. 중앙은행 대출금리는 준비금 조달비용에 영향을 준다. 양적완화는 대규모 자산 매입으로 장기 수익률을 낮추고 특히 정책금리가 매우 낮을 때 지출을 지원한다.', '公開市場買入債券增加儲備，賣出則收回儲備。有最低儲備要求時，下調可放寬限制。中央銀行貸款利率影響儲備成本。量化寬鬆透過大規模買入資產，壓低長期收益率及支持開支，尤其在常規利率甚低時。'],
        ['In the simple money-market graph the vertical supply is a policy assumption; demand slopes down because higher rates increase the opportunity cost of holding money. Operating frameworks that target rates can supply reserves as needed.', '単純な貨幣市場図の垂直供給は政策上の仮定。金利上昇で貨幣保有の機会費用が上昇するため需要曲線は右下がり。金利を目標にする運営は必要に応じて準備を供給し得る。', '단순 화폐시장 그림의 수직 공급은 정책 가정이다. 금리가 높을수록 화폐 보유의 기회비용이 커져 수요는 우하향한다. 금리를 목표로 하는 운영 체계는 필요에 따라 준비금을 공급할 수 있다.', '簡化貨幣市場圖的垂直供應是一項政策假設。利率愈高，持有貨幣的機會成本愈高，需求線向下。以利率為目標的運作制度可按需要供應儲備。']
      ], editorial.limitation, 'hl'),
      section('real-rate', ['Nominal and real rates', '名目金利と実質金利', '명목금리와 실질금리', '名義與實質利率'], [
        ['With nominal interest of 6% and expected inflation of 2%, expected real interest is approximately 6 − 2 = 4%. The exact purchasing-power rate is (1.06 ÷ 1.02 − 1) × 100 ≈ 3.92%. Use actual inflation to calculate realized real interest after the period.', '名目金利6%、予想インフレ率2%なら、予想実質金利は概算で6 − 2 = 4%。厳密には (1.06 ÷ 1.02 − 1) × 100 ≈ 3.92%。期間後の実現実質金利には実際のインフレ率を使う。', '명목금리 6%, 기대 인플레이션 2%이면 기대 실질금리는 근사값으로 6 − 2 = 4%다. 정확한 구매력 증가율은 (1.06 ÷ 1.02 − 1) × 100 ≈ 3.92%다. 기간 후 실현 실질금리에는 실제 인플레이션을 사용한다.', '名義利率 6%、預期通脹 2%，預期實質利率約為 6 − 2 = 4%。精確購買力利率為 (1.06 ÷ 1.02 − 1) × 100 ≈ 3.92%。期後計算實現的實質利率就使用實際通脹。']
      ]),
      section('effectiveness', ['When policy transmits poorly', '政策が伝わりにくい場合', '정책 전달이 약한 경우', '政策傳導何時不暢順'], [
        ['Rate moves can be incremental, quick to implement and reversible, without a parliamentary spending vote. Spending and inflation respond with lags. Near the effective lower bound, cuts have little room. Indebted households may repay debt, pessimistic firms may delay projects and banks may keep lending standards tight.', '金利は段階的に素早く変更・撤回でき、議会の支出承認を要しない場合がある。支出や物価の反応には時間差がある。実効下限制約で利下げ余地は小さい。家計は返済を優先し、悲観的な企業は投資を延期し、銀行は審査を厳しく保つこともある。', '금리는 의회의 지출 표결 없이 소폭으로 신속히 조정하고 되돌릴 수 있다. 지출과 물가 반응은 시차가 있다. 실효 하한에 가까우면 추가 인하 여지가 적다. 부채가 많은 가계는 상환을 선택하고, 비관적인 기업은 투자를 미루며, 은행은 대출 심사를 엄격하게 유지할 수 있다.', '利率可逐步、迅速調整及逆轉，毋須議會表決新增開支。開支和通脹有時滯。接近有效下限時減息空間小。負債住戶或先還債；悲觀企業或延遲投資；銀行可能維持嚴格貸款要求。'],
        ['Tightening can control demand-pull inflation, but after a supply shock it can lower output further. Exchange-rate changes and different exposures to variable-rate loans mean the burden is uneven.', '引き締めは需要インフレを抑え得るが、供給ショック後では産出をさらに低下させ得る。為替変化や変動金利借入の割合により負担は異なる。', '긴축은 수요 견인 인플레이션을 억제할 수 있지만 공급 충격 후 산출을 더 낮출 수 있다. 환율 변동과 변동금리 대출 노출 차이로 부담은 고르게 분포하지 않는다.', '緊縮可抑制需求拉動型通脹，但供應衝擊後可令產出進一步下降。匯率改變和浮息貸款比重不同，負擔不均。']
      ])
    ],
    worked: [
      ['A central bank cuts its policy rate during a recession.', '不況時に中央銀行が政策金利を下げる。', '불황에 중앙은행이 정책금리를 인하한다.', '中央銀行在衰退時下調政策利率。'],
      ['If banks pass on the cut, loan payments on new variable-rate borrowing fall.', '銀行が引き下げを反映すれば、新規変動金利借入の返済額が減る。', '은행이 인하를 반영하면 새 변동금리 대출의 상환 부담이 낮아진다.', '若銀行跟隨減息，新批浮息貸款的還款負擔下降。'],
      ['Lower financing cost makes more investment projects viable.', '資金調達費用が減り、採算の取れる投資が増える。', '조달비용 하락으로 수익성 있는 투자 계획이 늘어난다.', '融資成本降低令更多投資項目可行。'],
      ['If firms invest, AD shifts right and firms may need more workers.', '企業が投資すればADが右へ移動し、雇用が増え得る。', '기업이 투자하면 AD가 오른쪽으로 이동하고 고용이 늘 수 있다.', '若企業投資，AD 右移，企業可能需要更多員工。'],
      ['The result depends on the willingness of banks and borrowers.', '結果は銀行と借り手の行動次第。', '결과는 은행과 차입자의 의지에 달려 있다.', '結果取決於銀行和借款人的意欲。']
    ],
    quiz: [['Which case most weakens the stimulus from a rate cut?', '利下げの刺激効果を最も弱めるのは？', '금리 인하의 부양 효과를 가장 약화하는 경우는?', '哪個情況最削弱減息的刺激效果？'], 1, [
      [['Banks pass through the cut fully', '銀行が利下げを完全に反映', '은행이 인하를 전부 반영', '銀行全數跟隨減息'], ['Full pass-through lowers borrowing costs.', '完全反映は借入費用を下げる。', '전부 반영하면 차입비용이 낮아진다.', '全數跟隨令借貸成本下降。']],
      [['Households focus on repaying debt', '家計が債務返済を優先', '가계가 부채 상환을 우선', '住戶專注還債'], ['Cheaper credit may generate little new spending.', '信用が安くなっても新規支出は増えにくい。', '신용이 저렴해져도 신규 지출이 거의 늘지 않을 수 있다.', '信貸較便宜仍未必產生新開支。']],
      [['Firms expect strong sales', '企業が売上増を期待', '기업이 매출 호조를 기대', '企業預期銷情理想'], ['Confidence makes investment more responsive.', '景況感が良ければ投資が反応しやすい。', '신뢰가 높으면 투자가 더 잘 반응한다.', '信心令投資反應較大。']],
      [['Borrowers have room to take new loans', '借り手に新規借入余地がある', '차입자에게 새 대출 여력이 있음', '借款人仍有新增借貸空間'], ['Capacity to borrow supports transmission.', '借入余地は政策の波及を助ける。', '차입 여력은 정책 전달을 돕는다.', '借貸空間有利政策傳導。']]
    ]],
    challenge: {command: 'Evaluate', prompt: 'Evaluate a rate cut during a recession in which household debt is high and the current policy rate is near zero.',
      hint: ['Trace the transmission and identify two obstacles.', '波及経路を追い、障害を二つ挙げる。', '전달 과정을 설명하고 장애물 두 가지를 찾아라.', '說明傳導過程並指出兩項障礙。'],
      modelAnswer: 'Lower rates may reduce servicing costs and encourage consumption and investment, raising AD. Near zero, conventional cuts have limited size, and indebted households may repay rather than spend. A cut can support recovery but may be too weak alone; the case for other action depends on fiscal space and transmission.',
      rubric: ['Explains transmission to AD.', 'Evaluates the lower-bound constraint.', 'Evaluates debt-related weakness.', 'Offers a reasoned conditional conclusion.']},
    objectives: [
      ['goals', 'common', 'section:transmission'], ['bank-money', 'hl', 'section:bank-money'], ['instruments', 'hl', 'section:bank-money'],
      ['money-market', 'hl', 'visual:money-market'], ['real-rate', 'common', 'section:real-rate'], ['stance', 'common', 'visual:monetary'],
      ['effectiveness', 'common', 'section:effectiveness']
    ]
  });

  function closingGap(easing) {
    const from = easing ? [38.33, 41.25] : [61.67, 58.75];
    return {heading: easing ? expansion : contraction, curves: [[AD, easing ? dMinus : dPlus], [AD2, d0], [SRAS, s0], [LRAS, [[50, 10], [50, 95]]]],
      points: [[initial, ...from], [changed, 50, 50]],
      guides: [[guideY, [[from[0], 0], from]], [guideP, [[0, 50], [50, 50]]]]};
  }

  function keynesianFiscal(easing) {
    const low = [[12, 61], [70, 3]];
    const middle = [[22, 91], [98, 15]];
    const high = [[38, 98], [98, 38]];
    const eLow = [40.86, 32.14];
    const eMiddle = [65, 48];
    const eHigh = [73.43, 62.57];
    return {
      heading: easing ? ['Keynesian expansion', 'ケインズ派：拡張', '케인스 확장', '凱恩斯：擴張'] :
        ['Keynesian contraction', 'ケインズ派：引き締め', '케인스 긴축', '凱恩斯：緊縮'],
      curves: [[AD, easing ? low : high], [AD2, middle], [KAS, keynesian]],
      points: [[initial, ...(easing ? eLow : eHigh)], [changed, ...eMiddle]],
      guides: [[guideY, [[eMiddle[0], 0], eMiddle]]]
    };
  }

  visuals['3.6'] = [
    figure('fiscal-lead', ['How spending can close an output gap', '政府支出はどう需給ギャップを埋めるか', '정부 지출은 어떻게 산출 갭을 줄일까?', '政府開支如何收窄產出缺口？'],
      ['Higher government purchases shift aggregate demand (AD) right. In this example, output rises to its potential level and the price level also rises.', '政府購入が増えると総需要（AD）が右に移動する。この例では産出量が潜在水準に達し、物価水準も上がる。', '정부 구매가 늘면 총수요(AD) 곡선이 오른쪽으로 이동한다. 이 예에서는 산출량이 잠재 수준에 도달하고 물가도 오른다.', '政府購買增加令總需求（AD）曲線向右移。在這個例子中，產出回升至潛在水平，物價水平亦上升。'],
      [closingGap(true)]),
    figure('fiscal', ['Public budgets move demand', '政府予算が需要を動かす', '정부 예산이 수요를 움직인다', '公共預算帶動需求'],
      ['Government purchases directly change AD. Tax and transfer changes work through disposable income. Compare expansion and contraction under both supply models.', '政府購入はADを直接変える。税や給付の変化は可処分所得を通じて働く。二つの供給モデルで拡張と引き締めを比べる。', '정부 구매는 AD를 직접 바꾼다. 세금과 이전 변화는 가처분소득을 통한다. 두 공급 모형에서 확장과 긴축을 비교한다.', '政府購買直接改變 AD。稅項和轉移變動經可支配收入發揮作用。比較兩種供應模型下的擴張及緊縮。'],
      [closingGap(true), closingGap(false), keynesianFiscal(true), keynesianFiscal(false)]),
    figure('crowding', ['Crowding out private investment', '民間投資のクラウディングアウト', '민간 투자 구축 효과', '擠出私人投資'],
      ['With fixed loanable-funds supply, additional government borrowing raises the equilibrium interest rate. Higher rates can make private projects unprofitable.', '貸付資金供給一定なら政府借入増で均衡金利が上昇する。金利上昇で民間投資の採算が悪化し得る。', '대부자금 공급이 일정하면 정부 차입 증가로 균형금리가 오른다. 금리 상승 때문에 민간 사업의 수익성이 없어질 수 있다.', '可貸資金供應固定時，政府增加借款推高均衡利率，部分私人項目可能變得無利可圖。'],
      [{axes: {x: ['Loanable funds (index)', '貸付資金量（指数）', '대부자금(지수)', '可貸資金（指數）'], y: rate}, yMax: 10,
        curves: [
          [['D₁ · Initial demand for funds', 'D₁ · 当初の資金需要', 'D₁ · 초기 자금 수요', 'D₁ · 初始資金需求'], [[10, 8], [90, 2]]],
          [['D₂ · Additional government borrowing', 'D₂ · 政府借入増加', 'D₂ · 정부 차입 증가', 'D₂ · 政府增加借貸'], [[20, 9], [100, 3]]],
          [['S · Supply of funds', 'S · 資金供給', 'S · 자금 공급', 'S · 資金供應'], [[10, 2], [90, 8]]]
        ], points: [[initial, 50, 5], [changed, 61.67, 5.875]]}], 'hl')
  ];

  addLesson('3.6', {
    title: ['Fiscal policy', '財政政策', '재정 정책', '財政政策'],
    summary: ['Trace changes in government spending and taxes.', '政府支出と税の変化の影響を追う。', '정부 지출과 세금 변화의 영향을 본다.', '追蹤政府開支和稅收的變化。'],
    question: ['When will a public spending increase provide the strongest stimulus?', '政府支出の拡大で刺激が最も強いのはいつ？', '정부 지출 증가가 언제 가장 강한 부양 효과를 내는가?', '增加公共開支何時最能刺激經濟？'],
    concepts: ['intervention', 'choice'],
    terms: [
      ['fiscal policy', ['Use of public spending and taxation to influence the economy.', '政府支出と課税で経済に働きかける政策。', '정부 지출과 조세로 경제에 영향을 주는 정책.', '利用公共開支和稅收影響經濟的政策。']],
      ['budget deficit', ['Government expenditure exceeds revenue during the period.', '期間内の歳出が歳入を上回る状態。', '해당 기간 정부 지출이 수입을 초과하는 상태.', '期間內政府支出超過收入。']]
    ],
    sections: [
      section('budget', ['Read the public budget', '政府予算を読む', '정부 예산 읽기', '解讀公共預算'], [
        ['Receipts include direct taxes on income and profits, indirect taxes on spending, sales of goods and services by state-owned enterprises and one-off asset sales. Public outlays include current spending (staff and supplies), capital spending (infrastructure) and transfers (benefits). Transfers affect AD indirectly through recipients’ spending; they are not government purchases in AD.', '歳入には所得・利益への直接税、支出への間接税、公企業収入、一回限りの資産売却がある。歳出には経常支出（給与・物品）、資本支出（インフラ）、移転支出（給付）がある。移転は受給者の支出を通じてADに間接的に働き、政府購入には含めない。', '수입에는 소득·이익에 대한 직접세, 지출의 간접세, 공기업 수입, 일회성 자산 매각이 있다. 지출에는 경상 지출(인력·물품), 자본 지출(기반시설), 이전 지출(급여)이 있다. 이전은 수급자의 지출을 통해 AD에 간접 영향을 주며 AD의 정부 구매에는 포함하지 않는다.', '收入包括所得和利潤直接稅、消費間接稅、公營企業收入及一次性出售資產。開支包括經常開支（員工和物資）、資本開支（基建）和轉移支付（福利）。轉移付款經受惠人消費間接影響 AD，並非 AD 中的政府購買。'],
        ['Expansion can support jobs and growth in a recession; contraction can reduce inflationary pressure in a boom. Changes to taxes and transfers can redistribute income. Demand management also affects imports and external balance. A deficit is not automatically evidence of discretionary stimulus: tax revenue may fall in a recession without a policy change.', '不況時の拡張は雇用・成長を支え、好況時の引き締めはインフレ圧力を抑え得る。税と給付の変更は所得を再分配できる。需要管理は輸入や対外均衡にも影響する。赤字があっても裁量的な刺激策とは限らず、不況で税収が自然に減った可能性がある。', '불황의 확장은 고용과 성장을 돕고 호황의 긴축은 인플레이션 압력을 줄일 수 있다. 세금과 이전 변화로 소득을 재분배할 수 있다. 수요 관리도 수입과 대외 균형에 영향을 준다. 적자가 꼭 재량 부양을 뜻하지는 않는다. 정책 변경 없이 불황 때문에 세수가 감소했을 수도 있다.', '衰退時的擴張可支持就業和增長，繁榮時的緊縮可減輕通脹壓力。稅項及轉移變動可再分配收入。需求管理也影響進口和對外平衡。赤字未必代表政府主動刺激，衰退可令稅收在政策不變下下降。']
      ]),
      section('multiplier', ['The Keynesian multiplier', 'ケインズ派の乗数', '케인스 승수', '凱恩斯乘數'], [
        ['In the simple economy without taxes or imports, MPC is extra consumption per unit of additional income. For MPC = 0.8, expenditure multiplier = 1 ÷ (1 − 0.8) = 5. An extra 10 million of government purchases gives estimated GDP change 10 × 5 = 50 million under the model assumptions.', '税や輸入のない単純経済では、MPCは追加所得1単位当たりの追加消費。MPC = 0.8なら支出乗数 = 1 ÷ (1 − 0.8) = 5。政府購入が1,000万増えれば、仮定の下でGDPの変化は1,000万 × 5 = 5,000万。', '세금과 수입이 없는 단순 경제에서 MPC는 추가 소득 한 단위당 추가 소비다. MPC = 0.8이면 지출 승수 = 1 ÷ (1 − 0.8) = 5다. 정부 구매가 1,000만 늘면 모형 가정 아래 GDP 변화는 1,000만 × 5 = 5,000만이다.', '在無稅項及進口的簡化經濟，MPC 是每增加一元收入所增加的消費。若 MPC = 0.8，開支乘數 = 1 ÷ (1 − 0.8) = 5。政府購買多 1,000 萬，在模型假設下 GDP 估計增加 1,000 萬 × 5 = 5,000 萬。'],
        ['If marginal saving, tax and imports are respectively 0.15, 0.15 and 0.20 per unit of additional national income, leakage is 0.50. Multiplier = 1 ÷ (0.15 + 0.15 + 0.20) = 2. An autonomous rise of 12 million in investment, government purchases or exports gives 12 × 2 = 24 million additional GDP. Each propensity here uses the same income base.', '国民所得の追加1単位当たりの限界貯蓄・税・輸入が0.15、0.15、0.20なら漏出は0.50。乗数 = 1 ÷ (0.15 + 0.15 + 0.20) = 2。投資・政府購入・輸出の自主的増加1,200万に対し、GDP増は1,200万 × 2 = 2,400万。ここでは全て同じ所得を分母にする。', '추가 국민소득 한 단위당 한계 저축·세금·수입이 각각 0.15, 0.15, 0.20이면 누출은 0.50이다. 승수 = 1 ÷ (0.15 + 0.15 + 0.20) = 2다. 투자·정부 구매·수출이 독립적으로 1,200만 늘면 GDP는 1,200만 × 2 = 2,400만 증가한다. 여기서 각 성향의 소득 기준은 같다.', '若每多一元國民收入的邊際儲蓄、稅收和進口分別為 0.15、0.15、0.20，漏出為 0.50。乘數 = 1 ÷ (0.15 + 0.15 + 0.20) = 2。投資、政府購買或出口自主增加 1,200 萬，GDP 增加 1,200 萬 × 2 = 2,400 萬。這些傾向使用同一收入基準。']
      ], ['With capacity constraints, changing prices or an interest-rate response, actual GDP effects differ.', '能力制約、物価や金利の反応があれば実際のGDP効果は異なる。', '생산 한계·물가 변화·금리 반응이 있으면 실제 GDP 효과는 다르다.', '產能限制、價格變動或利率反應會令實際 GDP 效果不同。'], 'hl'),
      section('stabilizers', ['Automatic stabilizers', '自動安定化装置', '자동 안정화 장치', '自動穩定器'], [
        ['When incomes fall, progressive taxes fall and eligible unemployment benefits rise. Disposable income falls less, cushioning consumption. In a boom tax collections rise and benefit payments fall without new legislation, moderating demand growth.', '所得が減ると累進税負担は下がり、該当者の失業給付が増える。可処分所得の下落が小さくなり、消費を下支えする。好況では新法なしに税収が増え、給付が減って需要の伸びを抑える。', '소득이 감소하면 누진세 부담은 줄고 자격을 갖춘 실업자의 급여는 늘어난다. 가처분소득이 덜 줄어 소비 하락이 완화된다. 호황에는 새 입법 없이 세수가 늘고 급여가 줄어 수요 증가를 완화한다.', '收入下降時，累進稅負下降，合資格失業人士獲更多福利。可支配收入跌幅較小，緩衝消費。繁榮時，毋須新立法，稅收會增加，福利支出下降，抑制需求增長。']
      ], editorial.limitation, 'hl'),
      section('effectiveness', ['When fiscal action works', '財政政策が効果的な場合', '재정 정책이 효과적인 경우', '財政措施何時奏效'], [
        ['Targeted spending can reach hard-hit groups and support demand during a deep recession, even when interest rates are very low. Project approval, political bargaining and construction create lags. Poorly timed stimulus near capacity can stoke inflation. High borrowing costs and debt may constrain action.', '対象を絞った支出は被害の大きな層に届き、金利が非常に低い深刻な不況でも需要を支える。承認、政治交渉、建設には時間がかかる。供給能力付近で時期を誤るとインフレを助長し得る。借入費用や債務の高さも制約となる。', '표적 지출은 피해가 큰 집단에 전달되어 금리가 매우 낮은 깊은 불황에도 수요를 지탱할 수 있다. 사업 승인·정치 협상·공사에는 시간이 걸린다. 한계 생산에 가까울 때 시기를 놓친 부양은 물가를 자극할 수 있다. 높은 차입비용과 부채도 제약이다.', '定向開支可到達受重創群體，即使利率甚低亦可在嚴重衰退中支持需求。審批、政治協商及施工有時滯。接近產能上限時推出時機失當的刺激可加劇通脹。高借款成本及債務可能限制行動。'],
        ['The initial spending increase is larger when government purchases go directly into domestic output. Tax cuts reach demand only insofar as recipients spend. Compare spare capacity, how much additional income leaks to saving and imports, the urgency of the problem and delivery capacity.', '政府購入が国内産出に直接向かえば初期の支出増加は大きい。減税は受け手が支出する限りで需要に波及する。余剰能力、貯蓄・輸入への漏出、問題の緊急性、実行能力を比べる。', '정부 구매가 국내 산출에 바로 향하면 초기 지출 증가가 더 크다. 감세는 수혜자가 지출하는 만큼 수요에 전달된다. 유휴 능력, 저축·수입 누출, 문제의 긴급성, 실행 역량을 비교한다.', '政府購買直接落在本地產出時，首輪增加的開支較大。減稅只有在受惠人士消費時才推高需求。比較閒置產能、儲蓄及進口漏出、問題迫切性和執行能力。']
      ])
    ],
    worked: [
      ['A city accelerates road repairs while unemployment is high.', '高失業のときに市が道路補修を前倒しする。', '실업률이 높을 때 시가 도로 보수를 앞당긴다.', '失業率高企時，市政府提早維修道路。'],
      ['The city buys construction services, increasing G directly.', '市は工事サービスを購入しGを直接増やす。', '시는 공사 서비스를 구매하여 G를 직접 늘린다.', '市政府購買工程服務，直接提高 G。'],
      ['Suppliers pay workers and purchase inputs.', '請負業者は賃金を払い、投入物を買う。', '업체는 임금을 지급하고 투입물을 구매한다.', '承辦商支付工資及購買投入品。'],
      ['Workers spend some extra income, raising consumption.', '労働者が追加所得の一部を使い、消費が増える。', '노동자가 추가 소득 중 일부를 쓰면 소비가 늘어난다.', '工人消費部分額外收入，推高消費。'],
      ['If there is spare capacity, the extra demand can mainly raise output and employment.', '遊休能力があれば、追加需要は主に産出と雇用を増やせる。', '유휴 능력이 있으면 추가 수요는 주로 산출과 고용을 늘릴 수 있다.', '有閒置產能時，新增需求主要可提高產出和就業。']
    ],
    quiz: [['Which measure directly raises G in aggregate demand?', '総需要のGを直接増やすのは？', '총수요의 G를 직접 높이는 조치는?', '哪個措施直接增加總需求的 G？'], 2, [
      [['Raise unemployment benefits', '失業給付を増やす', '실업급여 인상', '增加失業福利'], ['Benefits affect demand only when spent by recipients.', '給付は受給者の支出を通じて需要に影響する。', '급여는 수급자가 지출할 때 수요에 영향을 준다.', '福利經受惠人士消費才影響需求。']],
      [['Cut income tax', '所得税を下げる', '소득세 인하', '降低入息稅'], ['It can raise C through disposable income.', '可処分所得を通じてCが増え得る。', '가처분소득을 통하여 C를 높일 수 있다.', '可透過可支配收入推高 C。']],
      [['Commission bridge repairs', '橋の補修工事を発注', '교량 보수 발주', '委託維修橋樑'], ['Government purchases construction services.', '政府が工事サービスを購入する。', '정부가 공사 서비스를 구매한다.', '政府購買工程服務。']],
      [['Reduce the policy rate', '政策金利を下げる', '정책금리 인하', '降低政策利率'], ['This is monetary action that may raise C or I.', 'CやIを増やし得る金融政策である。', 'C 또는 I를 늘릴 수 있는 통화 정책이다.', '這是可提高 C 或 I 的貨幣措施。']]
    ]],
    challenge: {command: 'Evaluate', prompt: 'Evaluate infrastructure spending as a response to rising cyclical unemployment in an economy with substantial spare capacity.',
      hint: ['Consider when spending starts, the imports it requires and longer-term capacity.', '支出開始時期、必要な輸入、長期の供給能力を考える。', '지출 시작 시점·필요한 수입품·장기 생산능력을 고려하라.', '考慮開支何時開始、所需進口和長期產能。'],
      modelAnswer: 'Purchases and induced spending raise AD; spare capacity makes output and jobs more responsive than prices. Imported inputs and project delays can weaken near-term impact, while well-selected infrastructure can expand future supply. Shovel-ready domestic projects offer the strongest stabilization case if public finances can sustain them.',
      rubric: ['Links purchases to higher AD and jobs.', 'Explains spare capacity.', 'Evaluates a concrete lag or leakage.', 'Gives a qualified judgment.']},
    objectives: [
      ['budget', 'common', 'section:budget'], ['goals', 'common', 'section:budget'], ['stance', 'common', 'visual:fiscal'],
      ['multiplier', 'hl', 'section:multiplier'], ['injection', 'hl', 'section:multiplier'], ['crowding', 'hl', 'visual:crowding'],
      ['stabilizers', 'hl', 'section:stabilizers'], ['effectiveness', 'common', 'section:effectiveness']
    ]
  });

  visuals['3.7'] = [
    figure('supply-side', ['Can the economy produce more?', '経済はより多く生産できる？', '경제는 더 많이 생산할 수 있는가?', '經濟可否提高產量？'], capacityCaption, [capacityChange]),
    figure('minimum-wage', ['Changing a binding wage floor', '拘束力のある最低賃金の変更', '구속력 있는 임금 하한의 변경', '調整具約束力的工資下限'], ['In the competitive model, reducing a binding floor toward equilibrium shrinks the labour surplus and reduces pay per hour for affected workers.', '競争モデルでは拘束力のある最低賃金を均衡に近づけると超過労働供給が縮小し、対象者の時間当たり賃金は低下する。', '경쟁 모형에서 구속력 있는 최저임금을 균형에 가깝게 낮추면 노동 초과 공급과 해당 근로자의 시간당 임금이 줄어든다.', '在競爭模型，把具約束力的工資下限降近均衡可減少勞動過剩，亦降低受影響工人的時薪。'], [minimumWage, {
      ...minimumWage,
      heading: ['After reducing the floor', '最低賃金の引き下げ後', '최저임금 인하 이후', '降低工資下限後'],
      curves: [[labourDemand, d0], [labourSupply, s0],
        [['Lower binding minimum wage', 'より低い拘束的最低賃金', '낮아진 구속력 있는 최저임금', '較低但仍具約束力的最低工資'], [[0, 56], [90, 56]]]],
      points: [[initial, 50, 50],
        [['Labour demanded rises to 42', '労働需要量は42へ上昇', '노동 수요량이 42로 증가', '勞動需求量增至 42'], 42, 56],
        [['Labour supplied falls to 58', '労働供給量は58へ低下', '노동 공급량이 58로 감소', '勞動供應量降至 58'], 58, 56]],
      guides: [[['Excess labour supply = 58 − 42 = 16', '超過労働供給 = 58 − 42 = 16', '노동 초과 공급 = 58 − 42 = 16', '勞動超額供應 = 58 − 42 = 16'], [[42, 56], [58, 56]]]]
    }])
  ];

  addLesson('3.7', {
    title: ['Supply-side policies', '供給側政策', '공급 측 정책', '供應方政策'],
    summary: ['Compare ways to improve productive capacity.', '生産能力を高める方法を比べる。', '생산능력을 높이는 방법을 비교한다.', '比較提高生產能力的方法。'],
    question: ['Which reform will raise output without worsening inequality?', '格差を悪化させずに産出を高める改革は？', '어떤 개혁이 불평등을 악화하지 않으면서 산출을 늘릴 수 있는가?', '哪項改革可提高產出而少加劇不平等？'],
    concepts: ['efficiency', 'equity', 'intervention'],
    terms: [
      ['supply-side policy', ['Policy aimed at productive capacity or supply efficiency.', '生産能力や供給の効率を改善する政策。', '생산능력이나 공급 효율을 개선하는 정책.', '以提高產能或供應效率為目標的政策。']],
      ['human capital', ['Skills, knowledge and health that contribute to productive work.', '生産的な仕事を支える技能、知識、健康。', '생산적 노동에 기여하는 기술·지식·건강.', '有助生產的技能、知識和健康。']]
    ],
    sections: [
      section('goals', ['What higher capacity changes', '能力拡大で何が変わる？', '생산능력 증가는 무엇을 바꾸는가?', '產能提升改變甚麼'], [
        ['Long-run supply can increase when skills, capital, innovation, resource allocation or labour-market adjustment improve. Higher potential output supports longer-run growth. Lower unit costs can raise international competitiveness, reduce price pressure and give firms more room to invest in innovation. More effective job matching can lower structural unemployment.', '技能、資本、革新、資源配分や労働市場の調整が改善すると、長期供給は増え得る。潜在産出が高まり長期成長を支える。単位費用低下で国際競争力を高め、物価上昇圧力を抑え、企業の技術革新への投資余地を広げ得る。職のマッチング改善で構造的失業は減り得る。', '기술·자본·혁신·자원 배분·노동시장 조정이 개선되면 장기 공급이 늘 수 있다. 잠재 산출 증가는 장기 성장을 돕는다. 단위비용 하락은 국제경쟁력을 높이고 물가 압력을 줄이며 기업의 혁신 투자 여력을 늘릴 수 있다. 일자리 연결 개선으로 구조적 실업도 낮아질 수 있다.', '技能、資本、創新、資源配置或勞工市場調整改善，可增加長期供應。較高的潛在產出支持長期增長。單位成本下降可增強國際競爭力、減輕物價壓力，並為企業增加投資創新的空間。就業配對改善可減少結構性失業。']
      ]),
      section('market-policies', ['Market-based approaches', '市場重視の手法', '시장 중심 접근', '市場主導方法'], [
        ['Deregulation can lower entry costs; privatization changes ownership and incentives, while competition enforcement limits abuse of market power. Trade opening exposes firms to competition and lowers some input costs. Privatizing a natural monopoly without regulation can simply replace a public monopoly with a private one.', '規制緩和は参入費用を下げ、民営化は所有と誘因を変える。競争政策は市場支配力の乱用を防ぐ。貿易自由化は競争を強め、投入費用を下げ得る。自然独占を無規制で民営化すれば、公的独占を私的独占に変えるだけになり得る。', '규제 완화는 진입비용을 낮추고 민영화는 소유권과 유인을 바꾼다. 경쟁법 집행은 시장지배력 남용을 제한한다. 무역 개방은 경쟁을 늘리고 일부 투입비용을 낮춘다. 자연독점을 규제 없이 민영화하면 공적 독점을 사적 독점으로 바꾸는 데 그칠 수 있다.', '放寬規管可降低入行成本；私有化改變所有權和誘因，競爭法則限制濫用市場勢力。開放貿易引入競爭並可降低部分投入成本。自然壟斷在無規管下私有化，可能只把公營壟斷轉為私人壟斷。'],
        ['Reducing union bargaining power can increase employers’ flexibility but reduce worker voice. Cutting benefits may encourage more job search but weaken security and job matching. Reducing or removing a binding wage floor can increase hiring in a competitive labour market while lowering pay. In markets with employer buying power, a moderate wage floor may raise employment instead.', '組合の交渉力を弱めると雇用主の柔軟性は増すが労働者の発言力は落ちる。給付削減は求職を促し得るが生活保障と職のマッチングを損ない得る。拘束的最低賃金の引き下げや撤廃は競争市場で雇用を増やし得る一方、賃金を下げる。雇用主に買い手支配力がある市場では、適度な最低賃金がむしろ雇用を増やし得る。', '노조 교섭력 약화는 고용주의 유연성을 높이지만 노동자의 발언권을 줄인다. 급여 삭감은 구직을 장려할 수 있지만 안전망과 일자리 매칭을 약화할 수 있다. 구속력 있는 최저임금을 낮추거나 폐지하면 경쟁시장에서 고용을 늘릴 수 있지만 임금을 낮춘다. 고용주가 구매력을 갖는 시장에서는 적정 최저임금이 오히려 고용을 늘릴 수 있다.', '削弱工會議價能力可增加僱主彈性，但削弱工人話語權。削減福利可鼓勵搵工，但削弱保障和職位配對。降低或取消具約束力的最低工資，在競爭市場可增聘人手但降低工資。僱主有買方勢力時，適度最低工資反可增加就業。'],
        ['Lower marginal income tax can raise the reward for extra work; lower corporate or capital-gains taxes can raise after-tax returns to investment or risk-taking. Responses depend on whether workers change hours, firms have viable projects and the reduction is credibly lasting.', '限界所得税率を下げると追加労働の報酬が増え得る。法人税やキャピタルゲイン税の引き下げは投資やリスク負担の税引後利益を増やし得る。反応は労働時間の変化、投資案件、減税への信頼に左右される。', '한계소득세율을 낮추면 추가 근로 보상이 높아질 수 있다. 법인세·자본이득세 인하는 투자와 위험 부담의 세후 수익을 늘릴 수 있다. 반응은 근로시간 조정, 실행 가능한 사업, 지속될 감세라는 신뢰에 달려 있다.', '降低邊際所得稅率可增加額外工作的回報；降低企業稅或資本增值稅可提高投資或承擔風險的稅後回報。反應視乎工人會否調整工時、企業是否有可行項目，以及減稅是否可信地持續。']
      ]),
      section('intervention', ['Interventionist approaches', '政府介入型の手法', '개입 중심 접근', '政府干預方法'], [
        ['Health and education can build human capital. Public research funding can support innovation with spillovers; transport and digital infrastructure can lower firms’ costs. Industrial policy can support strategically important sectors through funding or coordination. Governments can misjudge which projects are worthwhile.', '医療・教育は人的資本を育てる。公的研究資金は波及効果のある革新を支え、交通やデジタル基盤は企業の費用を下げ得る。産業政策は資金や調整で重要部門を支援できるが、政府が価値ある事業を見誤る可能性もある。', '보건·교육은 인적자본을 키운다. 공공 연구 자금은 파급효과가 있는 혁신을 돕고 교통·디지털 기반시설은 기업 비용을 낮출 수 있다. 산업 정책은 자금과 조율로 전략 부문을 지원한다. 정부가 가치 있는 사업을 잘못 판단할 수 있다.', '醫療及教育可累積人力資本。公營研究資助可支持有外溢效益的創新；交通和數碼基建可降低企業成本。產業政策可透過撥款或協調支持具策略意義的行業。政府也可能判斷錯誤，選了低回報項目。']
      ]),
      section('policy-overlap', ['Demand today, capacity later', '今日の需要、将来の供給能力', '오늘의 수요, 미래의 생산능력', '今天的需求，日後的產能'], [
        ['Public spending on a rail link raises G during construction and can lower commuting and freight costs once it opens. A fiscal demand measure therefore can have supply effects. A supply-focused tax cut can increase current spending if it raises disposable income or investment.', '鉄道路線への政府支出は建設中のGを増やし、開業後に通勤・物流費を下げ得る。財政による需要策は供給にも作用し得る。供給を狙う減税も可処分所得や投資を増やせば現在の支出を増やし得る。', '철도에 대한 정부 지출은 공사 중 G를 높이고 개통 후 통근·물류비를 줄일 수 있다. 재정 수요 정책도 공급에 영향을 줄 수 있다. 공급 중심 감세도 가처분소득이나 투자를 늘리면 현재의 지출을 증가시킬 수 있다.', '鐵路工程在施工期增加 G，通車後可降低通勤及運輸成本。因此財政需求措施也可影響供應。針對供應的減稅若提高可支配收入或投資，也可增加當前開支。']
      ]),
      section('effectiveness', ['Costs, risks and delays', '費用・リスク・時間差', '비용·위험·시차', '成本、風險與時滯'], [
        ['Market reforms can improve resource allocation with limited direct spending; they can also face vested interests, increase inequality or remove useful environmental safeguards. Tax cuts can lower revenue. Targeted public investment can correct market failure or assist a region, but costs money and can be captured by incumbents. Education and major infrastructure take years. Compare the specific bottleneck, delivery capacity, environmental effects and who gains or loses.', '市場改革は直接支出を抑えて配分を改善し得るが、既得権益の反発、格差拡大、環境保護の後退もあり得る。減税は税収を減らし得る。対象を絞った公共投資は市場の失敗を補い地域を支援し得るが、財源が必要で既存企業に取り込まれることもある。教育や大規模インフラには年単位の時間がかかる。具体的制約、実行能力、環境影響、利害を比べる。', '시장 개혁은 직접 지출을 제한하면서 자원 배분을 개선할 수 있지만 기득권 저항, 불평등 확대, 환경 보호 약화를 겪을 수 있다. 감세는 세수를 줄일 수 있다. 표적 공공투자는 시장 실패를 보완하고 지역을 지원하지만 비용이 들고 기존 기업이 혜택을 독점할 수 있다. 교육과 대규모 기반시설에는 수년이 걸린다. 구체적 병목·실행 능력·환경 영향·이해당사자를 비교한다.', '市場改革可以有限直接開支改善資源配置，亦可能遇到既得利益阻力、加劇不平等或削弱環境保障。減稅可減少稅收。定向公共投資能糾正市場失效或扶持地區，但需要資金，利益亦可被既有企業佔據。教育及大型基建需時多年。比較具體樽頸、執行能力、環境影響及得失者。']
      ])
    ],
    worked: [
      ['A region has vacancies for electricians and many unemployed workers without licenses.', 'ある地域には電気技師の求人が多い一方、資格のない失業者も多い。', '한 지역에 전기 기술자 구인이 많으나 자격증이 없는 실업자도 많다.', '某區有大量電工空缺，亦有許多沒有牌照的失業者。'],
      ['Identify a skills mismatch and structural unemployment.', '技能の不一致と構造的失業を特定する。', '기술 불일치와 구조적 실업을 확인한다.', '識別技能錯配及結構性失業。'],
      ['Subsidize accredited training and placements where firms are hiring.', '採用需要のある分野の認定研修や実習を支援する。', '채용 수요가 있는 분야의 공인 훈련과 실습을 지원한다.', '資助有招聘需求的認可培訓和實習。'],
      ['With more qualified workers, idle labour can enter employment and potential output can rise.', '有資格者が増えると遊休労働力が就業し、潜在産出が増え得る。', '자격을 갖춘 노동자가 늘면 유휴 노동력이 취업해 잠재 산출이 높아질 수 있다.', '合資格工人增加，閒置勞工可就業，潛在產出亦可上升。'],
      ['Training works best when it matches real vacancies and learners can afford to participate.', '実際の求人と一致し、受講者が参加費用を負担できると効果が高い。', '훈련이 실제 일자리와 맞고 학습자가 참여 비용을 감당할 수 있을 때 효과가 크다.', '培訓對應真實空缺且學員負擔得起參與成本時，成效較佳。']
    ],
    quiz: [['Which policy is most directly suited to a skills mismatch?', '技能の不一致に最も直接対応する政策は？', '기술 불일치에 가장 직접적인 정책은?', '哪項政策最直接處理技能錯配？'], 3, [
      [['Cut the central bank policy rate', '政策金利を引き下げる', '정책금리 인하', '下調央行政策利率'], ['This can increase demand without resolving missing skills.', '需要は増やせても不足技能を補わない。', '수요를 늘릴 수 있지만 기술 부족은 해결하지 못한다.', '可提高需求，但未處理技能缺口。']],
      [['Increase all import tariffs', 'すべての輸入関税を上げる', '모든 수입 관세 인상', '提高所有進口關稅'], ['Protection alters trade incentives and input costs.', '保護政策は貿易の誘因や投入費用を変える。', '보호는 무역 유인과 투입비용을 바꾼다.', '保護措施改變貿易誘因和投入成本。']],
      [['Cut the general sales tax temporarily', '消費税を一時的に下げる', '일반 판매세 일시 인하', '暫時降低一般銷售稅'], ['This is primarily a short-run demand measure.', '主に短期需要対策である。', '주로 단기 수요 대책이다.', '主要屬短期需求措施。']],
      [['Fund training aligned with local vacancies', '地域の求人に合った訓練を支援', '지역 채용에 맞춘 훈련 자금 지원', '資助配合本區職位空缺的培訓'], ['This builds the specific skills employers seek.', '雇用主が求める技能を育てる。', '고용주가 찾는 구체적 기술을 키운다.', '直接培養僱主所需技能。']]
    ]],
    challenge: {command: 'Evaluate', prompt: 'Evaluate targeted training versus broad business tax cuts in a region with persistent skills shortages.',
      hint: ['Compare the policies’ links to the specific production bottleneck.', 'それぞれの政策と具体的な生産制約の関係を比べる。', '각 정책이 구체적 생산 병목과 어떻게 연결되는지 비교하라.', '比較兩項政策與具體生產樽頸的關係。'],
      modelAnswer: 'Targeted training can address the shortage by increasing qualified labour, but firms’ needs can change before trainees qualify. Tax cuts may encourage investment but may reward projects that would proceed anyway or increase vacancies without supplying skills. Training is more directly suited if vacancies remain persistent and employers help design it.',
      rubric: ['Explains how training expands effective labour supply.', 'Explains an incentive effect of business tax cuts.', 'Evaluates time or targeting for each policy.', 'Makes a contextual comparison and judgment.']},
    objectives: [
      ['goals', 'common', 'section:goals'], ['competition', 'common', 'section:market-policies'], ['labour', 'common', 'section:market-policies'],
      ['minimum-wage', 'common', 'visual:minimum-wage'], ['incentives', 'common', 'section:market-policies'], ['intervention', 'common', 'section:intervention'],
      ['policy-overlap', 'common', 'section:policy-overlap'], ['capacity', 'common', 'visual:supply-side'], ['effectiveness', 'common', 'section:effectiveness']
    ]
  });

  const unit = {lessons, translations, visuals, checklist};
  globalThis.ECON_UNIT_3 = unit;
  if (typeof module !== 'undefined') module.exports = unit;
})();
