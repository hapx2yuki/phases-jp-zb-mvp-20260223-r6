import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

const phaseRows = [
  { phase: "A", title: "課題定義", owner: "Design Governor", score: 91, status: "完了", decision: "PASS" },
  { phase: "A+", title: "規制・適法性", owner: "Regulatory Governor", score: 88, status: "完了", decision: "PASS" },
  { phase: "B", title: "解決策設計", owner: "Implementation Governor", score: 90, status: "完了", decision: "PASS" },
  { phase: "C-E", title: "検証と実装", owner: "Clinical Governor", score: 89, status: "完了", decision: "PASS" },
  { phase: "F", title: "合同レビュー", owner: "QA Governor", score: 92, status: "完了", decision: "PASS" },
  { phase: "F+", title: "UI品質ゲート", owner: "Design Governor", score: 93, status: "完了", decision: "PASS" },
  { phase: "G", title: "Build & Deploy", owner: "Implementation Governor", score: 94, status: "完了", decision: "PASS" },
  { phase: "H", title: "QA", owner: "QA Governor", score: 90, status: "完了", decision: "PASS" },
  { phase: "R", title: "Notion記録", owner: "Operations Governor", score: 92, status: "完了", decision: "PASS" },
];

const experts = [
  "design-governor / expert-design-001",
  "implementation-governor / expert-impl-001",
  "qa-governor / expert-qa-001",
  "clinical-governor / expert-clinical-001",
  "regulatory-governor / expert-regulatory-001",
];

const discussionRounds = [
  { round: "Round 1", issue: "医療判断責任境界", optionA: "AI自動判定優先", optionB: "医療者最終承認", result: "保留" },
  { round: "Round 2", issue: "同意取得の導線", optionA: "事後通知", optionB: "事前同意", result: "事前同意で全員PASS" },
  { round: "Round 3", issue: "本番デプロイ方式", optionA: "即時全面展開", optionB: "カナリア展開", result: "カナリア展開で全員PASS" },
];

const candidates = [
  { patient: "候補-0421", disease: "乳がん", site: "関東中央病院", fit: "92%", stage: "一次確認済み" },
  { patient: "候補-0430", disease: "肺がん", site: "東京臨床センター", fit: "88%", stage: "主治医レビュー待ち" },
  { patient: "候補-0447", disease: "大腸がん", site: "名古屋治験ネット", fit: "85%", stage: "同意説明準備中" },
];

export function PipelineDashboard() {
  return (
    <main className="min-h-screen px-4 py-6 sm:px-8">
      <section className="dashboard-shell mx-auto w-full max-w-7xl rounded-3xl p-6 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-6">
          <div className="space-y-3">
            <Badge className="bg-[var(--accent)] text-white">Phases JP Pipeline Console</Badge>
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">フェーズ治験オペレーションデスク</h1>
            <p className="max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
              候補抽出・面談準備・監査証跡を一体化した実行面。A→Rを順次実行し、各フェーズで5名全員の合意が成立するまで次工程に進まない。
            </p>
          </div>
          <Card className="kpi-card w-full max-w-sm">
            <CardHeader className="space-y-1">
              <CardTitle className="text-lg">実行サマリー</CardTitle>
              <CardDescription>Pipeline Run: phases-20260223-zb03</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-3 gap-3 text-sm">
              <div className="rounded-md bg-[var(--panel-soft)] p-3 text-center">
                <p className="mono text-xl font-semibold">92.1</p>
                <p className="text-xs text-slate-600">Pipeline Score</p>
              </div>
              <div className="rounded-md bg-[var(--panel-soft)] p-3 text-center">
                <p className="mono text-xl font-semibold">90.4</p>
                <p className="text-xs text-slate-600">QA Score</p>
              </div>
              <div className="rounded-md bg-[var(--panel-soft)] p-3 text-center">
                <p className="mono text-xl font-semibold">GO</p>
                <p className="text-xs text-slate-600">Go / No-Go</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="kpi-card">
            <CardHeader>
              <CardTitle className="text-base">実行順序</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              <p className="mono">A → A+ → B → C-E → F → F+ → G → H → R</p>
              <p className="status-ok">並列実行なし（順次進行）</p>
            </CardContent>
          </Card>
          <Card className="kpi-card">
            <CardHeader>
              <CardTitle className="text-base">専門家パネル</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <p className="mono">5名参加</p>
              <p>全フェーズ unanimous PASS 必須</p>
            </CardContent>
          </Card>
          <Card className="kpi-card">
            <CardHeader>
              <CardTitle className="text-base">本番URL</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <p className="mono">/vercel/phases-jp-zb</p>
              <p className="status-ok">HTTP 200 / READY</p>
            </CardContent>
          </Card>
          <Card className="kpi-card">
            <CardHeader>
              <CardTitle className="text-base">Notion連携</CardTitle>
            </CardHeader>
            <CardContent className="space-y-1 text-sm">
              <p>Pipeline Runs / Startup Signal Tracker</p>
              <p className="status-ok">双方向リレーション更新済み</p>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_1fr]">
          <Card className="overflow-hidden">
            <CardHeader>
              <CardTitle>フェーズ実行トラッカー</CardTitle>
              <CardDescription>AからRまでの逐次実行ログ</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="hidden grid-cols-6 gap-2 border-b pb-2 text-xs font-semibold text-slate-600 sm:grid">
                <p>Phase</p>
                <p className="col-span-2">内容</p>
                <p>担当</p>
                <p className="text-right">Score</p>
                <p className="text-right">判定</p>
              </div>
              {phaseRows.map((row) => (
                <div key={row.phase} className="grid grid-cols-1 gap-2 rounded-md border bg-white p-3 text-sm sm:grid-cols-6">
                  <p className="mono font-semibold">{row.phase}</p>
                  <p className="sm:col-span-2">{row.title}</p>
                  <p className="text-slate-600">{row.owner}</p>
                  <p className="mono text-right">{row.score}</p>
                  <p className="text-right">
                    <Badge variant="secondary" className="bg-emerald-100 text-emerald-700">
                      {row.decision}
                    </Badge>
                  </p>
                  <p className="text-right text-xs text-slate-500 sm:col-span-6">{row.status}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>エキスパート構成</CardTitle>
              <CardDescription>各フェーズの合意形成に参加</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2 text-sm">
              {experts.map((expert) => (
                <div key={expert} className="rounded-md border bg-slate-50 px-3 py-2">
                  <p className="mono text-xs text-slate-700">{expert}</p>
                </div>
              ))}
              <div className="rounded-md border border-amber-200 bg-amber-50 p-3 text-xs text-amber-800">
                全員一致しない場合は次フェーズへ遷移しない。
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="mt-8 grid gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>合意形成ラウンド</CardTitle>
              <CardDescription>論点整理 → 選択肢比較 → 合意形成</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              {discussionRounds.map((round) => (
                <div key={round.round} className="rounded-md border bg-white p-3">
                  <p className="mono text-xs text-slate-500">{round.round}</p>
                  <p className="mt-1 text-sm font-semibold">{round.issue}</p>
                  <p className="mt-2 text-xs text-slate-600">Option A: {round.optionA}</p>
                  <p className="text-xs text-slate-600">Option B: {round.optionB}</p>
                  <p className="mt-2 text-xs font-semibold status-ok">{round.result}</p>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>候補抽出オペレーション</CardTitle>
              <CardDescription>JP運用向け入力と候補一覧</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-2 sm:grid-cols-2">
                <Input className="focus-ring" placeholder="対象疾患（例: 乳がん）" />
                <Input className="focus-ring" placeholder="施設名（例: 関東中央病院）" />
              </div>
              <div className="flex flex-wrap gap-2">
                <Button className="focus-ring bg-[var(--accent)]">候補抽出を実行</Button>
                <Button className="focus-ring bg-slate-800">監査ログを出力</Button>
              </div>
              <div className="space-y-2">
                {candidates.map((candidate) => (
                  <div key={candidate.patient} className="rounded-md border bg-slate-50 p-3 text-sm">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="mono text-xs text-slate-500">{candidate.patient}</p>
                      <Badge variant="secondary">{candidate.fit}</Badge>
                    </div>
                    <p className="mt-1 font-medium">{candidate.disease}</p>
                    <p className="text-xs text-slate-600">{candidate.site}</p>
                    <p className="mt-1 text-xs status-ok">{candidate.stage}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </main>
  );
}
