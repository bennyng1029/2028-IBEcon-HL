(function () {
  'use strict';

  const payoffLabels = {
    highHigh: '(3, 3)',
    highLow: '(1, 4)',
    lowHigh: '(4, 1)',
    lowLow: '(2, 2)',
  };

  const payoffMatrix = {
    id: 'oligopoly-payoff',
    scope: 'hl',
    rows: [
      ['strategy', 'bHigh', 'bLow'],
      ['aHigh', 'highHigh', 'highLow'],
      ['aLow', 'lowHigh', 'lowLow'],
    ],
    copy: {
      en: {
        title: 'A price-setting payoff matrix',
        caption: 'Each pair ranks profits for A first, B second. A higher number means a better outcome. A low price is each firm’s best response to either rival price, so both choose low in a one-shot Nash equilibrium. Both would prefer the joint high-price outcome.',
        labels: {...payoffLabels, strategy: 'Firm A (rows) / Firm B (columns)', bHigh: 'B sets a high price', bLow: 'B sets a low price', aHigh: 'A sets a high price', aLow: 'A sets a low price'},
      },
      ja: {
        title: '価格設定の利得行列（Payoff matrix）',
        caption: '各組は、企業A、企業Bの順に利潤の順位を示します。数が大きいほど好ましい結果です。相手の価格がどちらでも、各社の最適反応は低価格です。1回限りのゲームのナッシュ均衡では両社が低価格を選びますが、両社とも高価格を選ぶ結果の方を好みます。',
        labels: {...payoffLabels, strategy: '企業A（行）／企業B（列）', bHigh: 'Bは高価格', bLow: 'Bは低価格', aHigh: 'Aは高価格', aLow: 'Aは低価格'},
      },
      ko: {
        title: '가격 결정의 보수 행렬(Payoff matrix)',
        caption: '각 쌍은 기업 A, 기업 B 순서로 이윤의 순위를 보여 줍니다. 숫자가 클수록 더 좋은 결과입니다. 상대가 어느 가격을 택하든 각 기업의 최선의 대응은 낮은 가격입니다. 한 번만 하는 게임의 내시 균형에서는 둘 다 낮은 가격을 택하지만, 두 기업 모두 함께 높은 가격을 매기는 결과를 더 선호합니다.',
        labels: {...payoffLabels, strategy: '기업 A(행) / 기업 B(열)', bHigh: 'B의 높은 가격', bLow: 'B의 낮은 가격', aHigh: 'A의 높은 가격', aLow: 'A의 낮은 가격'},
      },
      'zh-Hant-HK': {
        title: '定價收益矩陣（Payoff matrix）',
        caption: '每對數字依次代表企業 A 和 B 的利潤排名，數字越大越好。無論對手選擇高價還是低價，低價都是各自的最佳回應，因此在單次博弈的納殊均衡中，兩間企業都選擇低價。不過，兩者都更希望大家選擇高價。',
        labels: {...payoffLabels, strategy: '企業 A（行）／企業 B（欄）', bHigh: 'B 定高價', bLow: 'B 定低價', aHigh: 'A 定高價', aLow: 'A 定低價'},
      },
    },
  };

  const monopoly = {
    id: 'monopoly-ar-mc',
    scope: 'hl',
    panels: [{
      key: 'panel',
      xMax: 12,
      yMax: 12,
      xLabel: 'quantity',
      yLabel: 'money',
      curves: [
        {key: 'demand', points: [[0, 12], [12, 6]], layer: 'base'},
        {key: 'mr', points: [[0, 12], [12, 0]], layer: 'base'},
        {key: 'mc', points: [[0, 2], [12, 5]], layer: 'base'},
      ],
      guides: [
        {key: 'output', points: [[8, 0], [8, 8]], layer: 'base'},
        {key: 'price', points: [[0, 8], [8, 8]], layer: 'base'},
        {key: 'unitCost', points: [[0, 4], [8, 4]], layer: 'base'},
      ],
      points: [
        {key: 'profitMaximum', x: 8, y: 4, layer: 'base'},
        {key: 'readPrice', x: 8, y: 8, layer: 'base'},
      ],
    }],
    copy: {
      en: {
        title: 'Why monopoly price can exceed marginal cost',
        caption: 'With one price for all units, the firm’s demand curve gives average revenue (AR = P). The profit-maximizing output is Qm = 8, where MR = MC. At that output, read the price on AR: 8. Marginal cost is 4, so AR > MC.',
        labels: {
          panel: 'Single-price monopoly', quantity: 'Output (units)', money: 'Price, revenue or cost (currency per unit)',
          demand: 'Demand = average revenue (D = AR)', mr: 'Marginal revenue (MR)', mc: 'Marginal cost (MC)',
          output: 'Monopoly output Qm = 8', price: 'Monopoly price Pm = 8', unitCost: 'Marginal cost at Qm = 4',
          profitMaximum: 'MR crosses MC from above at Qm', readPrice: 'Price on the demand curve at Qm',
        },
      },
      ja: {
        title: '独占価格が限界費用を上回る理由',
        caption: 'すべての単位を同じ価格で売るとき、需要曲線は平均収入を示します（AR = P）。MR = MCとなる生産量Qm = 8で利潤が最大になります。その生産量におけるAR曲線上の価格は8、限界費用は4なので、AR > MCです。',
        labels: {
          panel: '単一価格の独占', quantity: '生産量（単位）', money: '価格・収入・費用（1単位当たりの金額）',
          demand: '需要＝平均収入（D = AR）', mr: '限界収入（MR）', mc: '限界費用（MC）',
          output: '独占企業の生産量 Qm = 8', price: '独占価格 Pm = 8', unitCost: 'Qmでの限界費用＝4',
          profitMaximum: 'QmでMRが上からMCと交わる', readPrice: 'Qmでの需要曲線上の価格',
        },
      },
      ko: {
        title: '독점 가격이 한계비용보다 높을 수 있는 이유',
        caption: '모든 단위에 같은 가격을 매기면 수요곡선은 평균수입을 나타냅니다(AR = P). MR = MC인 산출량 Qm = 8에서 이윤이 극대화됩니다. 이 산출량에서 AR 곡선으로 읽은 가격은 8이고 한계비용은 4이므로 AR > MC입니다.',
        labels: {
          panel: '단일 가격 독점', quantity: '산출량(단위)', money: '가격·수입·비용(단위당 화폐)',
          demand: '수요 = 평균수입(D = AR)', mr: '한계수입(MR)', mc: '한계비용(MC)',
          output: '독점 산출량 Qm = 8', price: '독점 가격 Pm = 8', unitCost: 'Qm에서의 한계비용 = 4',
          profitMaximum: 'Qm에서 MR이 위에서 MC와 교차함', readPrice: 'Qm에서 수요곡선으로 읽은 가격',
        },
      },
      'zh-Hant-HK': {
        title: '為甚麼壟斷價格可以高於邊際成本',
        caption: '若所有單位以同一價格出售，需求曲線便代表平均收益（AR = P）。在 MR = MC 的產量 Qm = 8，利潤達到最高。從 AR 曲線讀出該產量的價格是 8，邊際成本是 4，因此 AR > MC。',
        labels: {
          panel: '單一定價的壟斷', quantity: '產量（單位）', money: '價格、收益或成本（每單位貨幣）',
          demand: '需求＝平均收益（D = AR）', mr: '邊際收益（MR）', mc: '邊際成本（MC）',
          output: '壟斷產量 Qm = 8', price: '壟斷價格 Pm = 8', unitCost: 'Qm 的邊際成本＝4',
          profitMaximum: 'MR 在 Qm 從上方與 MC 相交', readPrice: 'Qm 在需求曲線上的價格',
        },
      },
    },
  };

  const figures = [payoffMatrix, monopoly];
  globalThis.ECON_UNIT_2_SUPPLEMENT = figures;
  if (typeof module !== 'undefined') module.exports = figures;
})();
