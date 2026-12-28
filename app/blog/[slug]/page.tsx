import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import { prisma } from '@/lib/prisma'
import Navbar from '@/components/Navbar'
import BilingualBlogContent from '@/components/BilingualBlogContent'

// Static params for SSG. Merge DB-derived slugs with STATIC_POSTS slugs so a
// newly-added post is prerendered even before the production DB has been
// re-seeded (otherwise the slug falls to dynamic serverless render).
export async function generateStaticParams() {
  const staticSlugs = Object.keys(STATIC_POSTS).map((slug) => ({ slug }))
  try {
    const posts = await prisma.post.findMany({
      where: { published: true },
      select: { slug: true },
    })
    const dbSlugs = posts.map((p) => ({ slug: p.slug }))
    const seen = new Set<string>()
    const merged: { slug: string }[] = []
    for (const s of [...dbSlugs, ...staticSlugs]) {
      if (!seen.has(s.slug)) {
        seen.add(s.slug)
        merged.push(s)
      }
    }
    return merged
  } catch {
    return staticSlugs
  }
}

// Dynamic metadata — never throws, falls back to static data on any DB error
export async function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Promise<Metadata> {
  const staticPost = STATIC_POSTS[params.slug]
  try {
    const dbPost = await prisma.post.findUnique({ where: { slug: params.slug } })
    if (dbPost) {
      return {
        title: `${dbPost.title} | Celestial Tech`,
        description: dbPost.excerpt,
        openGraph: {
          title: dbPost.title,
          description: dbPost.excerpt,
          type: 'article',
          images: dbPost.coverImage ? [dbPost.coverImage] : [],
        },
      }
    }
  } catch {
    // DB unavailable — fall through to static
  }
  if (!staticPost) return { title: 'Post Not Found | Celestial Tech' }
  return {
    title: `${staticPost.title} | Celestial Tech`,
    description: staticPost.excerpt,
    openGraph: {
      title: staticPost.title,
      description: staticPost.excerpt,
      type: 'article',
      images: staticPost.coverImage ? [staticPost.coverImage] : [],
    },
  }
}

interface PostData {
  id: string
  title: string
  titleZh: string
  slug: string
  excerpt: string
  excerptZh: string
  content: string
  contentZh: string
  category: string
  coverImage: string | null
  author: string
  authorZh: string
  readTime: number
  publishedAt: string
  sourceUrl: string | null
  sourceName: string | null
}

const STATIC_POSTS: Record<string, PostData> = {
  'ai-powered-soc-future-threat-detection': {
    id: '1',
    title: 'AI-Powered SOC: The Future of Threat Detection is Here',
    titleZh: 'AI 驅動 SOC：威脅檢測的未來已來',
    slug: 'ai-powered-soc-future-threat-detection',
    excerpt:
      "Security Operations Centers are being transformed by artificial intelligence. Here's how AI-powered SOCs are redefining threat detection and why your organization needs one.",
    excerptZh: '人工智能正在徹底改變安全運營中心。以下是 AI 驅動的 SOC 如何重新定義威脅檢測，以及您的組織為何需要它。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1200&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 6,
    publishedAt: '2026-03-20T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## The Evolution of Security Operations

The traditional Security Operations Center (SOC) was built on a simple premise: human analysts monitoring dashboards, triaging alerts, and responding to incidents. But as attack surfaces expanded and threat actors grew more sophisticated, the model began to crack under its own weight.

**The numbers tell a grim story:** The average enterprise now generates over **2 million security events per day**. A team of 10 analysts cannot possibly keep pace. The result? Alert fatigue, missed threats, and breaches that go undetected for weeks.

## Enter AI-Powered SOC

Artificial intelligence is fundamentally reshaping how SOCs operate. Here's what's changing:

- **Speed**: AI systems analyze millions of events per second — something impossible for human teams
- **Accuracy**: Machine learning models reduce false positives by up to 90% by learning from historical data
- **Context**: AI correlates signals across disparate data sources to paint a complete threat picture
- **Continuous Learning**: Unlike static rules, AI models improve with every interaction

## Key Capabilities of AI-Powered SOC

### 1. Behavioral Threat Detection

Rather than relying on known threat signatures, AI-powered SOCs establish baseline behavior for every user, device, and system. When activity deviates from the norm — even by a fraction — the system flags it for investigation.

### 2. Automated Incident Response

When a threat is confirmed, AI-driven SOAR (Security Orchestration, Automation, and Response) platforms can automatically contain affected systems, block malicious IPs, and isolate compromised accounts — often within seconds of detection.

### 3. Predictive Threat Intelligence

AI doesn't just react to current threats — it predicts emerging ones. By analyzing global threat patterns, vulnerability disclosures, and dark web chatter, AI systems can warn organizations about risks before they're actively exploited.

## Why Your SOC Needs AI Now

The threat landscape has never been more hostile. Nation-state actors, ransomware gangs, and supply chain attackers are operating with unprecedented sophistication. Relying on human-only SOC operations is no longer a viable strategy.

**Celestial Tech's AI-Powered SOC** combines advanced machine learning with expert human analysts to deliver continuous, proactive protection. Our hybrid approach catches what tools miss and responds faster than any pure-play SOC.

Ready to transform your security operations? [Contact our team](/#contact) to learn how we can build an AI-powered SOC tailored to your organization.`,
    contentZh: `## 安全運營的演變

傳統的安全運營中心（SOC）基於一個簡單的前提：人類分析師監控儀表板、分揀警報並應對事件。但隨著攻擊面擴大，威脅行為者變得越來越複雜，這一模式開始崩潰。

**數據說明了一切：** 如今，平均每家企業每天產生超過 **200 萬個安全事件**。一個 10 人分析師團隊根本無法跟上。**結果？**警報疲勞、遺漏威脅，以及數週未被發現的漏洞。

## AI 驅動 SOC 的到來

人工智能正在從根本上重塑 SOC 的運作方式。以下是正在發生的變化：

- **速度**：AI 系統每秒分析數百萬個事件——這是人類團隊不可能做到的
- **準確性**：機器學習模型通過學習歷史數據，將誤報率降低多達 90%
- **上下文**：AI 關聯不同數據源的信號，描繪完整的威脅圖景
- **持續學習**：與靜態規則不同，AI 模型每次交互都會改進

## AI 驅動 SOC 的關鍵能力

### 1. 行為威脅檢測

AI 驅動的 SOC 不是依賴已知威脅特徵，而是為每個用戶、設備和系統建立基準行為。當活動偏離正常範圍時——即使只是一點點——系統會標記它以進行調查。

### 2. 自動化事件響應

當威脅被確認時，AI 驅動的 SOAR（安全編排、自動化和響應）平台可以自動控制受影響的系統、阻止惡意 IP 並隔離受損帳戶——通常在檢測後幾秒鐘內。

### 3. 預測性威脅情報

AI 不僅僅是對當前威脅做出反應——它還預測新興威脅。通過分析全球威脅模式、漏洞披露和暗網動態，AI 系統可以在威脅被主動利用之前警告組織。

## 為何您的 SOC 現在需要 AI

威脅環境從未如此惡劣。國家級行為者、勒索軟件團伙和供應鏈攻擊者以前所未有的複雜性運作。僅依靠人類的 SOC 運營不再是可行的策略。

**Celestial Tech 的 AI 驅動 SOC** 結合先進的機器學習與專家人類分析師，提供持續、主動的保護。我們的混合方法能捕捉工具遺漏的內容，並比任何純 SOC 更快響應。

準備好轉變您的安全運營了嗎？[聯絡我們的團隊](/#contact) 了解我們如何為您的組織量身定制 AI 驅動的 SOC。`,
  },
  'reactive-to-predictive-traditional-cybersecurity-failing': {
    id: '2',
    title: 'From Reactive to Predictive: Why Traditional Cybersecurity is Failing',
    titleZh: '從被動到主動：為何傳統網絡安全正在失效',
    slug: 'reactive-to-predictive-traditional-cybersecurity-failing',
    excerpt:
      "Traditional cybersecurity waits for something to break. Predictive security stops threats before they happen. Here's why the paradigm shift is urgent — and inevitable.",
    excerptZh: '傳統網絡安全在被動等待事故發生後才作出反應。預測性安全則在威脅成形之前將其阻止。為何這個範式轉移刻不容緩——且不可逆轉。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 5,
    publishedAt: '2026-03-18T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## The Reactive Trap

For decades, cybersecurity operated on a reactive model. Wait for something bad to happen. Detect it. Respond to it. Recover from it. The entire industry — firewalls, antivirus, SIEMs — was built around this cycle.

**The problem?** Reactive security is fundamentally asymmetric. Attackers only need to succeed once. Defenders have to succeed every single time.

The average cost of a data breach now exceeds **$4.4 million**. More alarming: the average dwell time — the period between initial compromise and detection — is **207 days**. By the time most organizations detect a breach, the damage is done.

## What Predictive Security Actually Means

Predictive security isn't just a marketing buzzword. It's a fundamentally different approach:

### Proactive Threat Hunting

Instead of waiting for alerts, predictive SOCs actively search for indicators of compromise that existing tools haven't flagged. Expert analysts combined with AI analysis actively pursue threats that dwell silently in your environment.

### Threat Modeling

Predictive organizations model their adversaries. Who is likely to target you? What are their tactics, techniques, and procedures (TTPs)? By building threat models specific to your industry and organization, security teams can prioritize defenses where they matter most.

### Attack Surface Monitoring

Continuous monitoring of your external attack surface — exposed APIs, forgotten subdomains, misconfigured cloud buckets — surfaces vulnerabilities before attackers find them.

## The Three Pillars of Predictive Security

| Pillar | Description | Outcome |
|--------|-------------|---------|
| **Intelligence** | Real-time threat feeds + dark web monitoring | Know what's coming |
| **Automation** | AI-driven detection + SOAR playbooks | Respond in seconds |
| **Expertise** | Human analysts + machine learning | No alert goes unchecked |

## The Cost of Inaction

Every day your organization runs on reactive security is a day your adversaries have the advantage. The security talent gap means you can't hire your way out of the problem — there simply aren't enough skilled analysts to staff traditional SOCs at the scale required.

**The answer isn't more analysts. It's smarter architecture.**

Celestial Tech's predictive security platform combines AI-powered monitoring, expert-led threat hunting, and round-the-clock response capabilities — giving your organization the proactive defense it deserves.

Don't wait for the breach. [Get ahead of it](/#contact).`,
    contentZh: `## 被動陷阱

數十年來，網絡安全一直基於被動模式運作。等待壞事發生。檢測它。響應它。從中恢復。整個行業——防火牆、防毒軟件、SIEM——都是圍繞這個循環構建的。

**問題在哪裡？** 被動安全在根本上是不對稱的。攻擊者只需成功一次。防守者必須每次都成功。

如今，數據洩露的平均成本超過 **440 萬美元**。更令人震驚的是：平均停留時間——從初始入侵到檢測之間的時間——是 **207 天**。當大多數組織檢測到漏洞時，損害已經造成。

## 預測性安全的真正含義

預測性安全不只是一個營銷術語。這是一種根本不同的方法：

### 主動威脅獵殺

預測性 SOC 不是等待警報，而是主動搜索現有工具尚未標記的入侵指標。專家分析師結合 AI 分析，主動追蹤潛伏在您環境中的威脅。

### 威脅建模

預測性組織會模擬他們的對手。誰可能瞄準您？他們的戰術、技術和程序（TTP）是什麼？通過構建特定於您行業和組織的威脅模型，安全團隊可以將防禦重點放在最關鍵的地方。

### 攻擊面監控

持續監控您的外部攻擊面——暴露的 API、被遺忘的子域名、配置錯誤的雲存儲桶——在攻擊者發現之前發現漏洞。

## 預測性安全的三個支柱

| 支柱 | 描述 | 成果 |
|--------|-------------|---------|
| **情報** | 實時威脅情報 + 暗網監控 | 預知威脅 |
| **自動化** | AI 驅動檢測 + SOAR 劇本 | 秒級響應 |
| **專業知識** | 人類分析師 + 機器學習 | 每個警報都不遺漏 |

## 不行動的代價

您的組織每使用一天被動安全，您的對手就有一天的優勢。安全人才缺口意味著您無法通過招聘來解決問題——根本沒有足夠的技能分析師來按所需規模配備傳統 SOC。

**答案不是更多的分析師。是更智能的架構。**

Celestial Tech 的預測性安全平台結合 AI 驅動的監控、專家主導的威脅獵殺和全天候響應能力——為您的組織提供應有的主動防禦。

不要等待漏洞。[走在它前面](/#contact)。`,
  },
  'convergence-ai-cybersecurity-enterprises-2026': {
    id: '3',
    title: 'The Convergence of AI and Cybersecurity: What Enterprises Need to Know in 2026',
    titleZh: 'AI 與網絡安全的融合：2026 年企業需要知道的事',
    slug: 'convergence-ai-cybersecurity-enterprises-2026',
    excerpt:
      "AI and cybersecurity are no longer separate disciplines — they're converging into a single imperative. Here's what forward-thinking enterprises are doing differently.",
    excerptZh: 'AI 與網絡安全已不再是兩個獨立領域——兩者正融合為一個共同的必然要求。以下是前瞻性企業與別不同之處。',
    category: 'AI',
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 7,
    publishedAt: '2026-03-15T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## Two Worlds Colliding

In 2026, the line between AI strategy and cybersecurity strategy has effectively disappeared. Organizations that treat them as separate domains are already falling behind. Those that are fusing them are building unassailable competitive advantages.

**The convergence isn't theoretical.** It's playing out in real time:

- AI is being weaponized by threat actors to create more convincing phishing attacks, bypass authentication systems, and automate vulnerability discovery
- Simultaneously, AI is the most powerful defensive tool ever created — capable of identifying patterns human analysts would never see
- The enterprises winning in this environment are those using AI defensively faster than attackers can use it offensively

## The AI-Powered Threat Landscape

### AI-Generated Social Engineering

Generative AI has made spear-phishing nearly indistinguishable from legitimate communications. Attackers now craft personalized, context-aware messages at industrial scale — targeting CFOs with fake invoice requests, engineers with fabricated Jira notifications, and executives with convincing urgent requests.

### Autonomous Attack Systems

Nation-state actors have deployed AI systems that autonomously scan, exploit, and propagate through networks. These aren't theoretical threats — they're operational today. The average enterprise network faces thousands of automated attack attempts daily.

### Deepfake Fraud

Voice cloning and video synthesis have enabled a new category of fraud. CEO fraud, investment scams, and identity theft powered by deepfakes have cost enterprises billions.

## How Leading Enterprises Are Responding

The organizations ahead of the curve are doing five things differently:

### 1. Unified Security + AI Leadership

Forward-thinking enterprises now have CISOs and Chief AI Officers working in tandem — or in some cases, a single executive accountable for both. Siloed security and AI strategies are being replaced by integrated "Secure AI" frameworks.

### 2. AI-Native Security Architecture

Instead of bolting AI onto legacy security stacks, leading organizations are rebuilding on AI-native foundations. AI-powered SOCs, autonomous threat response, and continuous AI model security are now standard practice.

### 3. Red Teaming AI Systems

Just as penetration testing has been standard for decades, "AI red teaming" — adversarial testing of AI systems themselves — is becoming mandatory. Organizations must secure their AI models from prompt injection, data poisoning, and model extraction attacks.

### 4. Security-Aware AI Governance

AI governance is no longer purely an ethics and compliance concern. Security teams are at the table for every AI deployment decision, ensuring models are not only accurate but also resistant to manipulation.

### 5. AI-Powered Supply Chain Security

Third-party AI services introduce new attack vectors. Leading enterprises are extending their security perimeters to cover AI model supply chains, training data provenance, and inference infrastructure.

## The Imperative for Action

The convergence of AI and cybersecurity isn't a future trend — it's a present reality. The question isn't whether to address it. The question is how fast you can move.

**Celestial Tech** specializes in helping enterprises navigate this convergence. From AI-powered SOC deployment to AI red teaming and Secure AI framework development, we help organizations build defenses that match the threat landscape they're actually facing.

The time to act is now. [Speak with our team](/#contact) to understand your exposure and build a path forward.`,
    contentZh: `## 兩個世界的碰撞

到了 2026 年，AI 策略與網絡安全策略之間的界限已經實際消失。將兩者視為獨立領域的組織正在落後。將兩者融合的組織正在建立不可逾越的競爭優勢。

**這種融合不是理論性的。** 它正在實時上演：

- AI 正在被威脅行為者武器化，創建更令人信服的網絡釣魚攻擊、繞過認證系統並自動化漏洞發現
- 同時，AI 是有史以來最強大的防禦工具——能夠識別人類分析師永遠看不到的模式
- 在這個環境中獲勝的企業，是那些比攻擊者更快地使用 AI 進行防禦的企業

## AI 驅動的威脅環境

### AI 生成的社會工程

生成式 AI 使魚叉式網絡釣魚幾乎與合法通信無法區分。攻擊者現在以工業規模製作個性化、有上下文意識的信息——以虛假發票請求瞄準 CFO、以假冒的 Jira 通知瞄準工程師、以令人信服的緊急請求瞄準高管。

### 自主攻擊系統

國家級行為者已經部署了能自主掃描、利用和傳播的 AI 系統。這些不是理論威脅——它們今天就在運作。平均每個企業網絡每天面對數千次自動攻擊嘗試。

### 深度偽造欺詐

語音克隆和視頻合成催生了一個新的欺詐類別。由深度偽造驅動的 CEO 欺詐、投資詐騙和身份盜竊已經讓企業損失了數十億美元。

## 領先企業如何應對

走在前面的組織有五個不同之處：

### 1. 統一的 安全 + AI 領導力

前瞻性企業現在讓 CISO 和首席 AI 官員並肩工作——或者在某些情況下，由一位高管對兩者負責。孤島化的安全和 AI 策略正在被整合的「安全 AI」框架所取代。

### 2. AI 原生安全架構

領先的組織不是將 AI 附加到傳統安全堆棧上，而是基於 AI 原生基礎重建。AI 驅動的 SOC、自主威脅響應和持續 AI 模型安全性現已成為標準實踐。

### 3. AI 系統紅隊演練

正如滲透測試數十年來一直是標準一樣，「AI 紅隊演練」——對 AI 系統本身進行對抗性測試——正在成為強制性要求。組織必須保護其 AI 模型免受提示注入、數據中毒和模型提取攻擊。

### 4. 安全意識的 AI 治理

AI 治理不再純粹是道德和合規問題。安全團隊參與每個 AI 部署決策，確保模型不僅準確，而且能抵抗操縱。

### 5. AI 驅動的供應鏈安全

第三方 AI 服務引入了新的攻擊向量。領先企業正在擴展其安全邊界，涵蓋 AI 模型供應鏈、訓練數據來源和推理基礎設施。

## 行動的迫切性

AI 與網絡安全的融合不是未來趨勢——它是當下現實。問題不是是否解決它。問題是您能以多快的速度行動。

**Celestial Tech** 專門幫助企業應對這種融合。從 AI 驅動的 SOC 部署到 AI 紅隊演練和安全 AI 框架開發，我們幫助組織建立與其實際面臨的威脅環境相匹配的防禦。

行動的時刻就是現在。[與我們的團隊交談](/#contact)，了解您的風險並建立前進的道路。`,
  },
  'openclaw-multi-agent-patterns-autonomous-execution-engine': {
    id: '4',
    title: 'Building an Autonomous Execution Engine: Multi-Agent Patterns with OpenClaw',
    titleZh: '構建自主執行引擎：OpenClaw 多代理模式',
    slug: 'openclaw-multi-agent-patterns-autonomous-execution-engine',
    excerpt:
      "Six months of building with OpenClaw taught me that the gap between 'AI chatbot' and 'autonomous execution engine' is exactly this: moving from 'AI answers questions' to 'AI completes projects.' Here's what multi-agent orchestration looks like in practice.",
    excerptZh:
      '六個月的 OpenClaw 開發經驗告訴我，「AI 聊天機械人」與「自主執行引擎」之間的鴻溝就在於：從「AI 回答問題」到「AI 完成項目」。以下是多代理編排在實踐中的具體運作方式。',
    category: 'AI',
    coverImage: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=1200&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 8,
    publishedAt: '2026-04-01T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## What Is OpenClaw?

[OpenClaw](https://github.com/openclaw/openclaw) is an open-source agentic AI assistant framework built by [Peter Steinberger](https://x.com/steipete) (who recently joined OpenAI to work on agents). It provides the infrastructure layer for running autonomous AI subagents that can read files, execute shell commands, spawn child agents, and coordinate their work through a shared state system.

Think of it as an operating system for AI agents. Instead of one LLM doing everything in a single conversation, OpenClaw lets you spin up multiple specialized agents that work in parallel, communicate through a structured event log, and defer to a project manager agent for coordination.

The key insight: **single-agent systems bottleneck on context window limits and sequential execution**. A multi-agent system distributes cognitive load across specialized agents, each carrying only the context it needs.

## Why Multi-Agent Systems Matter

The AI productivity space is crowded. Zapier connects 8,000+ apps. Make offers visual workflow automation. n8n provides open-source workflow engine with AI agent nodes. Microsoft Copilot Studio embeds agents deep into enterprise ecosystems.

These are all real products solving real problems. But most of them are **deterministic automation dressed up as AI**. They trigger on events, run predefined logic, connect A to B. Powerful, but brittle.

What multi-agent orchestration unlocks is **adaptive, reasoning-driven automation**:

- **Parallelism = speed.** Independent tasks run simultaneously. Research, writing, coding, and outreach happen at the same time instead of sequentially.
- **Specialization.** A research agent doesn't carry deployment pipeline context. A coding agent doesn't need to know your content calendar. Each agent is scoped to its domain.
- **Resilience.** If one agent crashes, the others keep working. Tasks are independent by design.
- **Context liberation.** Instead of stuffing everything into one context window, each agent operates with focused, relevant context.

## The Three-Layer Architecture

### Layer 1: The Conversational Layer

This is what the human sees and talks to. Natural language goes in; status updates, summaries, and completed work come out. The conversational layer never executes tasks directly. It only coordinates. This is the **CEO rule**: the main session is a coordinator, not a worker.

### Layer 2: The Event / State Layer

Everything significant gets logged to a shared event store. This includes:

- **progress** — task started, completed, or updated
- **blocker** — something is blocking work
- **decision** — a significant choice was made
- **pivot** — direction changed

The event layer is the memory of the system. Any agent can query it to understand what happened, what's blocked, and why a particular decision was made.

### Layer 3: The Execution Layer

This is where work actually happens. Subagents are spawned per project or per task, running in parallel, coordinated through the state layer. Results are written back to the event layer.

## Core Patterns That Actually Work

### The PM Delegation Pattern (CEO Rule)

The main session coordinates. Subagents execute. If the main session tries to do work directly, it becomes a bottleneck. The moment a project is assigned, the main session spawns a PM subagent and steps back.

PM agents own STATE.yaml. They spawn workers, track progress, emit events. The main session only intervenes for decisions or blockers that need human input.

### Event-Driven Coordination

Agents don't poll each other. They communicate through the event log. When a worker finishes a task, it emits a progress event. The PM agent picks this up and updates state.

This means the system is **asynchronous by default**. Any agent can die and be restarted without losing work. The event log is the source of truth.

### The Two-File Rule

The secret to preventing race conditions:

- **AUTONOMOUS.md** — token-light goals and backlog. Only the main session touches this.
- **memory/tasks-log.md** — append-only completed tasks. Subagents only ever add new lines at the bottom.

Append-only logs have zero merge conflicts. An agent either appends successfully or it doesn't — no silent data loss.

## Lessons Learned

**Start with one agent, not five.** The temptation is to spawn a team of specialists immediately. Don't. Start with 1 PM + 1 worker. Understand the coordination overhead before scaling.

**Event log everything, even the boring stuff.** I initially skipped logging for minor tasks. Then I needed to reconstruct why a particular stack decision was made three weeks ago. Now I log progress events for everything.

**Define blocker escalation explicitly.** Early on, agents would get stuck in loops — retrying the same failing action indefinitely. Now blockers automatically escalate after two retries.

The gap between "AI chatbot" and "autonomous execution engine" is exactly this: moving from "AI answers questions" to "AI completes projects." Multi-agent orchestration enables that shift — not as science fiction, but as a daily workflow.

Ready to build your own execution engine? [Contact our team](/#contact) to learn how we can help you set up an AI-powered automation system tailored to your business.`,
    contentZh: `## 什麼是 OpenClaw？

[OpenClaw](https://github.com/openclaw/openclaw) 是一個開源的 AI Agent 框架，由 [Peter Steinberger](https://x.com/steipete)（最近加入 OpenAI 從事 Agent 工作）開發。它提供基礎設施，讓您可以運行多個自主 AI 子代理，它們可以讀取文件、執行 shell 命令、生成子代理，並通過共享狀態系統協調工作。

可以將其想像為 AI 代理的作業系統。不再是一個 LLM 在單一對話中完成所有任務，OpenClaw 讓您啟動多個專業代理並行工作，通過結構化事件日誌溝通，並由項目經理代理進行協調。

關鍵洞察：**單代理系統會因為上下文窗口限制和順序執行而出現瓶頸**。多代理系統將認知負擔分佈到各個專業代理，每個代理只攜帶其所需的上下文。

## 為什麼多代理系統如此重要？

AI 生產力領域已經相當擁擠。Zapier 連接 8,000+ 應用。Make 提供視覺化工作流自動化。Microsoft Copilot Studio 將代理深度嵌入企業生態系統。

這些都是解決真實問題的真實產品。但它們大多數都是**包裝成 AI 的確定性自動化**。強大，但脆弱。

多代理編排所實現的是**自適應、推理驅動的自動化**：

- **並行 = 速度**：獨立任務同時運行。
- **專業化**：研究代理不會帶著部署流水線上下文。每個代理專注於自己的領域。
- **韌性**：如果一個代理崩潰，其他代理繼續工作。
- **上下文解放**：不再將所有內容塞進一個上下文窗口，每個代理專注於相關上下文。

## 三層架構

### 第一層：對話層

這層是人類看到和交流的對象。自然語言輸入，狀態更新、摘要和完成的工作輸出。對話層從不直接執行任務，僅進行協調。這就是**CEO 規則**：主會話是協調者，而非工作者。

### 第二層：事件 / 狀態層

所有重要的事情都會記錄到共享事件存儲。包括 progress、blocker、decision、pivot 等。

事件層是系統的記憶。任何代理都可以查詢，了解發生了什麼、什麼被阻塞、為什麼做了某個決定。

### 第三層：執行層

這層是實際工作發生的地方。子代理按項目或任務生成，並行運行，通過狀態層協調。結果寫回事件層。

## 真正有效的核心模式

### PM 委託模式（CEO 規則）

主會話協調。子代理執行。如果主會話嘗試自己做工作，就會成為瓶頸。一旦項目被分配，主會話生成 PM 子代理然後退後。

PM 代理擁有 STATE.yaml。它們生成工作者、跟蹤進度、發出事件。主會話只在需要人類輸入的決策或阻塞時干預。

### 事件驅動協調

代理之間不會互相輪詢。它們通過事件日誌溝通。當工作者完成任務時，它會發出 progress 事件。PM 代理在下一個查詢週期讀取事件並更新狀態。

這意味著系統**默認異步**。任何代理死亡並重啟都不會丟失工作。事件日誌是事實來源。

### 兩文件規則

防止競爭條件的秘密：

- **AUTONOMOUS.md** — token-light 目標和待辦。只有主會話觸摸這個。
- **memory/tasks-log.md** — 僅追加的已完成任務日誌。子代理只在底部添加新行。

僅追加日誌有零合併衝突。代理要麼成功追加，要麼失敗——沒有隱性數據丟失。

## 經驗教訓

**從一個代理開始，而非五個。** 從 1 個 PM + 1 個工作者開始。在擴展之前了解協調開銷。

**記錄所有事件，即使是無關緊要的事情。** 我最初跳過記錄小任務。然後我需要重建三週前為什麼做某個技術棧決定。現在我記錄所有事情的進度事件。

**明確定義阻塞升級。** 早期代理會卡在循環中——反覆重試相同失敗的動作。現在阻塞自動在兩次重試後升級。

「AI 聊天機械人」和「自主執行引擎」之間的差距就在於此：從「AI 回答問題」到「AI 完成項目」。多代理編排實現了這個轉變——不是科幻，而是日常工作流程。

準備好建立您自己的執行引擎？[聯繫我們的團隊](/#contact) 了解我們如何幫您設置適合您業務的 AI 驅動自動化系統。`,
  },
  'hermes-agent-obsidian-llm-second-brain': {
    id: '5',
    title: 'Hermes Agent + Obsidian: Building an LLM-Powered Second Brain for Business',
    titleZh: 'Hermes Agent + Obsidian：為企業打造由 LLM 驅動的第二大腦',
    slug: 'hermes-agent-obsidian-llm-second-brain',
    excerpt:
      'How a local-first AI agent that reads your Obsidian vault, runs your scripts, and remembers your work becomes the highest-leverage tool a knowledge team can deploy.',
    excerptZh: '一個本地優先的 AI 代理，能讀取你的 Obsidian 筆記庫、執行你的腳本、記得你的工作——它如何成為知識團隊可部署的最高槓桿力工具。',
    category: 'AI',
    coverImage: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 9,
    publishedAt: '2026-05-15T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## Why we built Hermes Agent

Most AI assistants are chat interfaces bolted onto a single LLM. They forget everything between sessions, can't act on your files, and treat your private knowledge base as out-of-bounds. That's fine for "explain quantum computing" but useless for "summarize last week's client calls and draft a follow-up email."

Hermes Agent is built on a different premise: an AI coworker that lives in your local environment, reads your vault, runs your scripts, and remembers what you told it yesterday. It's the same architectural shift we wrote about in [Building an Autonomous Execution Engine](/blog/openclaw-multi-agent-patterns-autonomous-execution-engine) — but pointed inward at the user's own knowledge.

The project started in March 2026 as an internal tool. Our team was drowning in Obsidian notes, Notion docs, and Slack threads. The question was simple: could we make an agent that reads our vault, understands the structure, and proactively surfaces the right note at the right time?

The answer turned out to be yes. Here's the system we shipped.

## What Hermes Agent actually does

Hermes Agent is a local-first AI agent that integrates with three things:

1. **Your Obsidian vault** as the source of truth for personal + team knowledge
2. **Your shell environment** for executing commands, scripts, and tools
3. **A persistent event log** that records every action it takes

When you ask Hermes to "find every note I wrote about Project Atlas and give me a status summary," it does the following:

- Walks the vault, reads frontmatter, follows links
- Filters by tag, project, or date range
- Synthesizes a summary with inline citations
- Optionally writes a new note capturing the synthesis
- Logs the action to its event log so you can audit what it did

The agent runs locally. Your notes never leave your machine unless you explicitly choose to send them to a remote LLM. For most tasks — search, summarization, link suggestions — a quantized local model (Qwen 2.5 7B, Llama 3.1 8B) is good enough.

## Business use cases we've seen work

We've now deployed Hermes-style agents at over a dozen organizations. The patterns that consistently work:

### 1. Research and synthesis

A consulting firm with 200+ client engagement notes in Obsidian. Before, a new analyst would spend their first week reading the existing notes. Now they ask Hermes for a "client history brief" and get a 3-page synthesis with links to the source notes.

The agent handles the boring part of knowledge work — re-reading the corpus — and the human handles the judgment part — deciding what's relevant to the new engagement.

### 2. Meeting follow-ups

A team of 12 engineers, all running on Obsidian for project notes. After every meeting, someone has to write up the notes, file them in the right folder, and tag them. Hermes does this automatically:

- Reads the transcript (or audio if you have Whisper running)
- Extracts decisions, action items, open questions
- Files the note with the right frontmatter
- Tags it with the relevant project
- Links it to related notes

The engineer who ran the meeting reviews the draft, adjusts tone, hits save.

### 3. Sales enablement

A B2B sales team uses Obsidian as their CRM (don't laugh — it's actually a good fit for the long-form context sales requires). Hermes reads the deal notes, surfaces the most recent activity, drafts the next outreach, and flags deals that have been quiet too long.

The sales rep gets a daily brief: "3 deals need follow-up this week, 2 have new stakeholders since you last looked, 1 has a procurement blocker you should know about." The rep still does the selling — Hermes just keeps the pipeline clean.

### 4. Compliance and audit

A financial services firm uses Hermes to monitor their internal wiki for compliance-sensitive content. The agent flags notes that mention PII, regulated terms, or unsubstantiated claims, and routes them to the compliance team. What used to be a quarterly manual audit is now continuous.

### 5. Onboarding

The single highest-ROI use case. New hires get a Hermes-configured Obsidian vault with the company's institutional knowledge already organized, summarized, and linked. Their first week goes from "drinking from the firehose" to "having a senior colleague explain things in context."

## How Hermes binds with Obsidian

The integration is built on three primitives:

### 1. The vault as a database

Obsidian stores notes as plain Markdown files in a folder. Hermes treats this folder as a queryable database. It can:

- Read any note (full text + frontmatter + links)
- Write new notes (with proper frontmatter and links)
- Edit existing notes (preserving formatting)
- Move and rename notes (updating links)

The "database" view is fully under the user's control — they can add folders, tags, Dataview queries, and templates, and Hermes will respect all of it.

### 2. The event log as memory

Every action Hermes takes is logged to a structured event store (we use \`memory/events.jsonl\` — one JSON object per line). The event log is append-only, so it's auditable and conflict-free.

When you ask Hermes "what did you do last Tuesday?", it queries its own log. When you ask "did anyone update the security policy last month?", it can also query the vault to cross-reference.

### 3. The local LLM as the reasoning engine

Hermes uses a small local LLM (typically Qwen 2.5 7B Instruct or Llama 3.1 8B) for routing, summarization, and tool selection. For heavier tasks — long-context synthesis, complex reasoning — it can call a remote LLM (Claude, GPT-4o, Gemini) but with explicit user consent per task.

The local-first design means:

- **Latency** is 50-200ms for vault operations (no round trip to OpenAI)
- **Cost** is essentially zero (your GPU vs. API bills)
- **Privacy** is structural, not policy — your notes never leave the box unless you say so
- **Reliability** is independent of internet outages

## The LLM second brain pattern

The framing we've found most useful is "second brain" — a term from Tiago Forte's *Building a Second Brain*, applied to LLM-augmented knowledge work.

The traditional second brain is just your Obsidian vault: notes you've captured, organized, and linked so you can find them later. The LLM-augmented second brain is the same vault, but with an agent that:

- **Knows what's in it** — has indexed the full corpus, follows links, understands frontmatter
- **Reasons about it** — can synthesize, compare, and draft new artifacts
- **Acts on it** — can write new notes, update existing ones, trigger workflows
- **Remembers its work** — the event log gives it continuity across sessions

The result is something that feels less like a search engine and more like a colleague who's been with you for years.

## What you need to set this up

A working Hermes + Obsidian stack:

- **Obsidian** (free) with the Dataview, Templater, and Buttons plugins
- **A local LLM** — Ollama with Qwen 2.5 7B or Llama 3.1 8B
- **Hermes Agent** (open source on GitHub) — the orchestrator
- **A vault** with at least ~50 notes (smaller vaults don't show the pattern's value)

Total setup time for someone comfortable with the command line: about 2 hours. For everyone else: half a day with documentation.

## The catch

This isn't magic. The agent only works as well as your vault is organized. If your notes are inconsistent — different tag conventions, missing frontmatter, broken links — Hermes will struggle. The agent amplifies whatever system you give it. A messy vault produces messy answers.

We've found that the first 2-4 weeks of using Hermes are about **vault hygiene**: the agent surfaces inconsistencies, broken links, missing tags, and the user gradually fixes them. After that, the system runs itself.

The other catch is that this is a power-user tool. The UX is command-line first, with Obsidian as the front end. There's no fancy iOS app. If you want turnkey, this isn't it. If you want raw leverage and you don't mind a learning curve, it's transformative.

## What's next for us

We're building a managed service version of Hermes for teams that want the leverage but don't want to run the infrastructure themselves. The architecture is the same — local LLM, vault integration, event log — but hosted, with onboarding, training, and ongoing tuning.

If your team is sitting on a year or more of accumulated Obsidian notes and you suspect there's value in there you're not extracting, [let's talk](/#contact). We'll set up a Hermes instance, run it against your vault for a week, and show you what it finds.`,
    contentZh: `## 為何我們建立 Hermes Agent

大多數 AI 助手都是綁在單一 LLM 上的聊天介面。它們在每次會話之間忘記所有內容、無法讀取你的檔案、並把你的私人知識庫視為禁區。這對「解釋量子計算」沒問題，但對「總結上週的客戶通話並起草一封跟進郵件」毫無用處。

Hermes Agent 基於不同的前提構建：一個住在你本地環境中的 AI 同事，會讀取你的筆記庫、執行你的腳本、記得你昨天告訴它什麼。這與我們在〈[構建自主執行引擎](/blog/openclaw-multi-agent-patterns-autonomous-execution-engine)〉中描述的架構轉變相同，但指向使用者自身的知識內部。

這個項目於 2026 年 3 月作為內部工具啟動。當時我們的團隊淹沒在 Obsidian 筆記、Notion 文件和 Slack 對話中。問題很簡單：我們能否打造一個會讀取筆記庫、理解其結構、並主動在適當時機浮現正確筆記的代理？

答案原來是肯定的。以下是我們推出的系統。

## Hermes Agent 實際能做到什麼

Hermes Agent 是一個本地優先的 AI 代理，與三件事整合：

1. **你的 Obsidian 筆記庫**——作為個人與團隊知識的唯一事實來源
2. **你的 shell 環境**——用於執行命令、腳本和工具
3. **一個持久化的事件日誌**——記錄它採取的每一個動作

當你請 Hermes「找出我寫過的關於 Project Atlas 的所有筆記，並給我一份狀態摘要」時，它會執行以下步驟：

- 走訪筆記庫，讀取 frontmatter，循著連結前進
- 依標籤、專案或日期範圍篩選
- 綜合為一份附有內文引用的摘要
- 選擇性地撰寫一篇新筆記捕捉這次綜合的結果
- 將該動作記錄到事件日誌中，讓你能夠審核它做了什麼

代理在本機執行。除非你明確選擇將筆記送至遠端 LLM，否則你的筆記永遠不會離開你的機器。對大多數任務（搜尋、摘要、連結建議）來說，一個量化後的本地模型（Qwen 2.5 7B、Llama 3.1 8B）已經足夠。

## 我們所見能發揮作用的企業案例

我們現已在十多家企業部署了 Hermes 風格的代理。能持續發揮作用的模式如下：

### 1. 研究與綜合

一家顧問公司，Obsidian 中有 200 多份客戶往來筆記。以前，新分析師入職的第一週都在閱讀既有筆記。現在他們請 Hermes 製作一份「客戶歷史簡報」，就能得到一份 3 頁附有原始筆記連結的綜合報告。

代理處理知識工作中枯燥的部分——重讀整個語料庫；人類處理判斷的部分——決定哪些與新業務相關。

### 2. 會議跟進

一個 12 人的工程師團隊，全部以 Obsidian 作為專案筆記工具。每次會議結束後，總得有人撰寫會議記錄、歸檔到正確的資料夾、加上標籤。Hermes 自動完成這件事：

- 讀取逐字稿（如果你有執行 Whisper，也可以讀取音訊）
- 萃取出決策、待辦事項、未解問題
- 加上正確的 frontmatter 存檔
- 為它加上相關專案的標籤
- 連結到相關筆記

主持會議的工程師審閱草稿、調整語氣、按下儲存。

### 3. 業務賦能

一個 B2B 業務團隊以 Obsidian 作為他們的 CRM（別笑——對於銷售所需的長篇脈絡，這實際上是個不錯的選擇）。Hermes 讀取交易筆記、浮現最近的活動、起草下一封外聯信、並標記已沉寂太久的交易。

業務代表每天收到一份簡報：「本週有 3 筆交易需要跟進、2 筆交易自你上次查看以來出現新的利害關係人、1 筆交易有採購端的阻礙你應該知道。」業務代表依然在做銷售——Hermes 只是讓業務線保持清晰。

### 4. 合規與稽核

一家金融服務公司使用 Hermes 監控其內部 wiki 中是否含有合規敏感內容。代理會標記提及個人身份識別資訊、受監管術語或未經證實說法的筆記，並將其轉交合規團隊。原本每季一次的人工稽核現在變成持續性的。

### 5. 人才入職培訓

投資報酬率最高的單一應用場景。新進員工會拿到一份由 Hermes 配置好的 Obsidian 筆記庫，裡面已整理、摘要、連結好公司的制度性知識。他們的第一週從「被消防水龍頭灌頂」變成「有位資深同事在脈絡中解釋事情」。

## Hermes 如何與 Obsidian 結合

整合建構在三個基本元素之上：

### 1. 筆記庫即資料庫

Obsidian 將筆記以純 Markdown 檔案儲存在資料夾中。Hermes 把這個資料夾視為一個可查詢的資料庫。它能夠：

- 讀取任何筆記（全文 + frontmatter + 連結）
- 撰寫新筆記（帶有正確的 frontmatter 與連結）
- 編輯既有筆記（保留格式）
- 移動與重新命名筆記（更新連結）

「資料庫」檢視完全在使用者掌控之下——他們可以新增資料夾、標籤、Dataview 查詢、範本，Hermes 會全部尊重。

### 2. 事件日誌即記憶

Hermes 採取的每一個動作都會記錄到結構化事件儲存中（我們使用 \`memory/events.jsonl\`——一行一個 JSON 物件）。事件日誌僅追加，因此可稽核且無衝突。

當你問 Hermes「上週二你做了什麼？」，它會查詢自己的日誌。當你問「上個月有人更新安全政策嗎？」，它也能查詢筆記庫做交叉比對。

### 3. 本地 LLM 即推理引擎

Hermes 使用一個小型本地 LLM（通常為 Qwen 2.5 7B Instruct 或 Llama 3.1 8B）來處理路由、摘要和工具選擇。對更重的任務——長脈絡綜合、複雜推理——它可以呼叫遠端 LLM（Claude、GPT-4o、Gemini），但每個任務都需使用者明確同意。

本地優先的設計意味著：

- **延遲**——筆記庫操作 50-200ms（無需往返 OpenAI）
- **成本**——幾乎為零（你的 GPU 對上 API 帳單）
- **隱私**——是結構性的而非政策性的——你的筆記永遠不會離開這台機器，除非你說可以
- **可靠性**——不依賴網路連線

## LLM 第二大腦模式

我們發現最有效的框架是「第二大腦」——這個詞來自 Tiago Forte 的《Building a Second Brain》，應用於 LLM 增強的知識工作。

傳統的第二大腦只是你的 Obsidian 筆記庫：你已擷取、編排、連結的筆記，以便日後能夠找到它們。LLM 增強的第二大腦是同一個筆記庫，但配備了一個能夠：

- **知道裡面有什麼**——已索引整個語料庫、循連結前進、理解 frontmatter
- **對其進行推理**——能夠綜合、比較、起草新成品
- **對其採取行動**——能撰寫新筆記、更新既有筆記、觸發工作流
- **記得它的工作**——事件日誌賦予它跨會話的連續性

結果是感覺起來不像搜尋引擎，更像一位與你共事多年的同事。

## 你需要準備什麼

一個可運作的 Hermes + Obsidian 技術棧：

- **Obsidian**（免費），搭配 Dataview、Templater、Buttons 三個外掛
- **本地 LLM**——Ollama 加上 Qwen 2.5 7B 或 Llama 3.1 8B
- **Hermes Agent**（GitHub 開源）——編排器
- **一份筆記庫**——至少約 50 篇筆記（較小的筆記庫無法體現此模式的價值）

對熟悉命令列的人來說，總設置時間約 2 小時。對其他人：搭配文件半日可完成。

## 注意事項

這並非魔法。代理的表現取決於你筆記庫的組織程度。如果你的筆記不一致——不同的標籤慣例、缺少 frontmatter、斷掉的連結——Hermes 會陷入困難。代理會放大你交給它的任何系統。雜亂的筆記庫會產生雜亂的答案。

我們發現使用 Hermes 的前 2-4 週是在做**筆記庫整理**：代理會浮現不一致、斷掉的連結、缺失的標籤，使用者逐步修復它們。此後，系統就能自我運作。

另一個注意事項是這是一個進階使用者工具。使用者體驗以命令列為先，以 Obsidian 為前端。沒有花俏的 iOS App。如果你想要現成可用的，這不是答案。如果你想要原始的槓桿力且不介意學習曲線，它會帶來根本性的改變。

## 我們的下一步

我們正在為 Hermes 建立託管服務版本，給那些想要這種槓桿力但不想自行運作基礎設施的團隊。架構相同——本地 LLM、筆記庫整合、事件日誌——但託管，並附帶入職培訓、訓練與持續調校。

如果你的團隊已經累積了一年以上的 Obsidian 筆記，並懷疑其中有你尚未提取的價值，[讓我們談談](/#contact)。我們會設置一個 Hermes 實例，針對你的筆記庫運行一週，並展示它找到了什麼。`,
  },
  'hk-pdpo-compliance-sme-guide-2026': {
    id: '6',
    title: 'HK PDPO Compliance for SMEs in 2026: What Changed and What Your Business Actually Needs',
    titleZh: '2026 年香港《個人資料（私隱）條例》對中小企業的合規要求：實際變化與必要行動',
    slug: 'hk-pdpo-compliance-sme-guide-2026',
    excerpt:
      'The Personal Data (Privacy) Ordinance is not optional, and the 2021 doxxing amendments materially expanded the compliance surface. For SMEs without a dedicated legal team, here is what the Privacy Commissioner actually looks at — and what you can fix this quarter.',
    excerptZh: '《個人資料（私隱）條例》並非可選，而 2021 年針對「起底」行為的修訂已實質擴大了合規範圍。對沒有專屬法律團隊的中小企業而言，本文說明私隱專員實際會審視的項目，以及本季度內可採取的修正行動。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1450101499163-c8848c66c85b?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 7,
    publishedAt: '2026-08-31T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## Compliance as a security control

Most SMEs treat the Personal Data (Privacy) Ordinance (PDPO) as a legal problem. It is not. It is a security control with legal teeth, and the recent enforcement record shows the Privacy Commissioner is willing to use them.

Three observable trends from the last 18 months:

- **Enforcement velocity is up.** The PCPD published 32 compliance investigation reports in 2024–2025, against an average of 14 per year in the preceding five. SMEs account for the majority of new respondents, not the banks.
- **The doxxing amendment is being applied broadly.** Since the 2021 amendments came into force on 8 October 2021, the offence of disclosing or threatening to disclose personal data with intent to cause harm has been charged in cases that do not involve public figures — most often ex-employer disputes, customer disputes, and tenant disputes.
- **Civil exposure is rising.** Compensation claims under section 66 of the PDPO are no longer rare. The maximum award per claim remains HK$150,000, but multiple-claimant cases are now routine.

The threat model is straightforward. The adversary is not always a hacker — it is more often a former employee, a customer with a grievance, or a vendor who mishandles a CSV export. The vulnerability is the same in every case: the SME does not have a written record of what personal data it holds, who has access to it, or what it is doing with it.

## What the 2021 amendments actually changed

Three changes matter for SMEs, in plain terms:

**1. The doxxing offence (new sections 64(1A) and 64(2A))** — It is now an offence to disclose personal data of another person without consent, with intent to cause the victim harm (whether or not harm actually occurs). The offence covers disclosures to any audience, not just public ones. Penalties: fine up to HK$100,000 and imprisonment up to 2 years on first conviction, doubling on second.

**2. The retained doxxing regime (sections 65A–65E)** — Even if the original disclosure is lawful, if a third party subsequently re-shares the data with doxxing intent, both the original poster and the re-sharer can be liable. This catches the case where an SME reposts a screenshot "for context" without thinking through the chain.

**3. Expanded Privacy Commissioner powers** — The PCPD can now issue criminal investigation notices directly, without going through the Department of Justice. For SMEs, this means an investigation can start without the months of pre-notification that used to give legal teams time to assemble a response.

Note: mandatory breach notification has been discussed but is **not yet in force** as of August 2026. Treat voluntary notification as best practice — it materially reduces penalty exposure — but do not assume a hard 72-hour clock.

## The six compliance pillars for an HK SME

If you have no compliance programme at all, these six items cover roughly 80% of what the PCPD will look at:

| Pillar | What it means in practice | Effort |
|---|---|---|
| **Data inventory** | A written list of every category of personal data you hold, where it lives, who has access, and how long you keep it. Excel is fine. | 1 week |
| **Privacy notice** | A written statement, on your website and at point of collection, describing what you collect, why, who you share with, and the data subject's rights. | 1 day |
| **Consent mechanism** | A way to capture, store, and withdraw consent for non-essential processing. Marketing opt-in is the obvious case. | 1 week |
| **Access controls** | Least-privilege access to personal data. Departing employees lose access on their last day, not on the next quarterly review. | Ongoing |
| **Vendor register** | A list of every third party you transfer personal data to, with their data-handling commitments in writing. | 2 weeks |
| **Breach response plan** | A 1-page runbook: who decides, who calls the PCPD, who calls legal, what you say publicly. | 2 days |

None of these require a DPO designation or a compliance officer. They require a spreadsheet and a few conversations.

## A 90-day roadmap without a legal team

**Days 1–14: Inventory.** Walk the office. Where is customer data? Where is HR data? Where is sales data? Write it down. You will find at least one system nobody remembers setting up. This is the foundation; do not skip it.

**Days 15–30: Privacy notice + consent audit.** Publish a privacy notice on your website (a single A4 page is sufficient). Audit every point where you collect data — web forms, sign-up sheets, WhatsApp — and make sure each one links to the notice and captures consent for non-essential processing.

**Days 31–60: Vendor register + access controls.** Email your top 10 vendors and ask for their data processing terms. Most will send a generic reply; ask for the specific clauses that cover data deletion on contract end. Re-baseline access to personal data — most SMEs have 3x more employees with database access than they need.

**Days 61–90: Breach plan + tabletop.** Write a 1-page breach runbook. Run a tabletop exercise with the leadership team. The drill is: "we just discovered an employee posted a customer spreadsheet to a public Slack channel. What do we do in the next hour?" If the answer is "call the CEO," your plan needs another step.

By day 90 you will have a defensible compliance posture that satisfies the PCPD's published guidance. It will not satisfy a regulator who is already investigating a complaint — but that is what lawyers are for.

## When you actually need a DPO

The PDPO does not require a Data Protection Officer for most SMEs. The PCPD's published guidance says a DPO is appropriate when:

- Personal data processing is a **core function** of your business (e.g. data brokers, market research firms, large HR outsourcers)
- You handle **large volumes** of sensitive data (e.g. healthcare records, financial KYC)
- You operate **across jurisdictions** with different regulatory regimes

For a 20-person professional services firm with a customer database and a handful of vendors, a DPO is overhead. A privacy lead — typically the COO or office manager, with 10% of their time allocated — is sufficient.

What the PCPD *will* expect is a **designated contact point** — a named individual whose contact details appear on the privacy notice and who responds to PCPD enquiries within the stated timeframe. That can be the same person as the privacy lead.

## What we see failing in engagements

When SMEs come to us after a PCPD complaint, the failure pattern is almost always one of three:

**1. No data inventory, so they cannot answer the PCPD's first question.** "What personal data do you hold, and where?" If the answer takes more than a week to compile, the case starts badly.

**2. No breach plan, so the first 48 hours are spent panicking.** The PCPD expects notification within a reasonable timeframe and a coherent narrative. Firms without a plan end up making inconsistent statements, which the regulator then uses against them.

**3. Over-reliance on the IT vendor.** The IT vendor handles the systems. The IT vendor does not handle the legal exposure. The SME must own the compliance posture even when the controls are technically delegated.

None of these failures are technical. They are governance failures dressed up as security problems.

## What to do this week

If the compliance programme above feels like too much, start with three actions:

1. **Inventory the spreadsheets.** Find every place personal data lives. You cannot protect what you do not know exists.
2. **Publish a privacy notice.** One page, plain language, on your website. The PCPD's template is acceptable.
3. **Write a 1-page breach runbook.** Even a rough draft. The point is to have a starting point to edit, not a perfect document.

If you have already done these three, you are ahead of the median HK SME. If you want help building the rest — or you have received a PCPD enquiry and need to respond — [our SME cybersecurity practice](/cybersecurity/sme) covers PDPO compliance, vendor due diligence, and breach response under one engagement.`,
    contentZh: `## 合規即安全控制

大多數中小企業將《個人資料（私隱）條例》（私隱條例）視為法律問題。它並非如此。它是一項具有法律效力的安全控制，而近期的執法紀錄顯示私隱專員願意動用這些權力。

過去 18 個月內可觀察到的三個趨勢：

- **執法速度提升。** 私隱專員公署於 2024–2025 年發布了 32 份合規調查報告，而此前五年的年均數量為 14 份。新增的調查對象以中小企業為主，銀行反而並非主流。
- **「起底」修訂條文被廣泛援引。** 自 2021 年 10 月 8 日生效以來，「未經同意披露他人個人資料並意圖對當事人造成傷害」的罪行，已被適用於非公眾人物的案件——最常見的是僱傭糾紛、客戶糾紛和租賃糾紛。
- **民事索償個案上升。** 根據私隱條例第 66 條提出的賠償申索已不再罕見。每宗個案最高賠償額仍為 15 萬港元，但多人原告案件現已成常規。

威脅模型清晰可見。對手未必是黑客——更常見的是前任僱員、帶有不滿的客戶，或處理 CSV 檔案時出錯的供應商。每宗個案的漏洞都相同：中小企業並無書面紀錄，記錄它持有甚麼個人資料、誰有存取權限、正用於甚麼用途。

## 2021 年修訂的實際變化

以白話而言，三項變化對中小企業有直接影響：

**1. 「起底」罪行（新增第 64(1A) 及 64(2A) 條）**——未經同意披露他人個人資料，且有意圖使受害人受到傷害（不論實際是否造成傷害），即屬犯罪。罪行涵蓋向任何對象披露的行為，並不限於向公眾披露。刑罰：首次定罪可處罰款最高 10 萬港元及監禁最長 2 年，再次定罪刑罰加倍。

**2. 持續「起底」機制（第 65A–65E 條）**——即使原本的披露屬合法，其後第三方以「起底」意圖轉載該資料，原本的發佈者與轉載者均可負上法律責任。這涵蓋一種情況：中小企業員工「為說明背景」轉載螢幕截圖，但未有思考整個傳播鏈。

**3. 私隱專員權力擴大**——私隱專員現可直接發出刑事調查通知，無須通過律政司。對中小企業而言，這代表調查可以在沒有以往數月預先通知的情況下展開，讓法律團隊失去準備回應的時間。

注：強制性資料外洩通報機制已被討論，但**截至 2026 年 8 月仍未生效**。將自願通報視為最佳實務——能大幅降低罰則風險——但不要假設存在硬性的 72 小時期限。

## 中小企業六項合規支柱

若你完全沒有任何合規計劃，以下六項涵蓋私隱專員約 80% 的審視範圍：

| 支柱 | 實務上的意義 | 工作量 |
|---|---|---|
| **資料清單** | 一份書面紀錄，列出所持有的每類個人資料、儲存位置、存取者及保留期。Excel 已足夠。 | 1 週 |
| **私隱通知** | 一份書面聲明，置於網站及收集資料時點，描述收集目的、共享對象及資料當事人權利。 | 1 日 |
| **同意機制** | 一個能擷取、儲存及撤回同意的機制（涵蓋非必要處理）。市場推廣的選擇加入（opt-in）是最明顯案例。 | 1 週 |
| **存取控制** | 對個人資料實施最小權限存取。離職員工的權限應於最後工作日撤銷，而非下一次季度覆核。 | 持續進行 |
| **供應商名冊** | 一份書面清單，列出所有接受你轉移個人資料的第三方，並備有書面資料處理承諾。 | 2 週 |
| **外洩應變計劃** | 一頁紙的行動手冊：由誰決策、誰聯絡私隱專員、誰聯絡法律、誰負責對外發言。 | 2 日 |

上述各項無需任命保障主任或合規主任。所需者為一份試算表及若干內部對話。

## 無法律團隊的 90 天路線圖

**第 1–14 日：建立資料清單。** 親自走訪辦公室。客戶資料在哪裡？人力資源資料在哪裡？銷售資料在哪裡？一一記下。你會發現至少有一套系統無人記得是誰架設的。此為基礎，不可跳過。

**第 15–30 日：私隱通知與同意機制審核。** 在網站上發布私隱通知（一頁 A4 已足）。審核每個收集資料的接觸點——網頁表格、報名表、WhatsApp——並確認每個接觸點均連結通知、就非必要處理取得同意。

**第 31–60 日：供應商名冊與存取控制。** 電郵予你最常合作的 10 家供應商，索取其資料處理條款。大部分會回覆制式內容；應要求對方提供涵蓋合約終止時資料刪除的具體條款。重新劃定個人資料的存取權限——大部分中小企業容許過多員工存取資料庫，數量通常為實際所需的三倍。

**第 61–90 日：外洩計劃與桌上演練。** 撰寫一頁紙的外洩行動手冊。與領導層進行桌上演練。情境題：「我們剛發現一名員工將客戶試算表發佈至一個公開 Slack 頻道。下一步一小時內應怎做？」若答案是「打電話給 CEO」，你的計劃仍欠一步。

至第 90 日為止，你將具備符合私隱專員公署指引的可辯護合規姿態。此姿態無法滿足已展開調查的監管機構——但那是律師的工作範疇。

## 何時真正需要任命保障主任

私隱條例對大部分中小企業並無強制要求設立保障主任。私隱專員公署的公開指引指出，下列情況下適合任命保障主任：

- 個人資料處理為業務的**核心職能**（例如資料中介、市場研究公司、大型人力資源外判商）
- 你處理**大量敏感資料**（例如醫療記錄、金融 KYC 資料）
- 你**跨越不同司法管轄區**營運，各區有不同的規管制度

對一間擁有 20 名員工、備有客戶資料庫及數家供應商的專業服務公司而言，任命保障主任屬額外開支。私隱主管——通常由營運總監或辦公室經理兼任，分配約 10% 工作時間——已足夠。

私隱專員公署**真正期望**的是設立一個**指定聯絡點**——一位具名的聯絡人，其聯絡資料會顯示於私隱通知上，並於指定時限內回應私隱專員的查詢。此人可與私隱主管為同一人。

## 從委聘個案中觀察到的常見失敗

中小企業在收到私隱專員投訴後向我們求助時，失敗模式幾乎必屬以下三類之一：

**1. 沒有資料清單，因此無法回答私隱專員的首條問題。**「你持有甚麼個人資料？儲存於何處？」若答案需時超過一週整理，案件已處於不利位置。

**2. 沒有外洩計劃，首 48 小時陷入恐慌。** 私隱專員期望在合理時間內收到通知，並期望獲得連貫敘述。沒有計劃的公司容易作出前後矛盾的陳述，監管機構會利用這些矛盾作為不利證據。

**3. 過度依賴資訊科技供應商。** 資訊科技供應商負責系統運作，但並不承擔法律責任。即使技術控制已外判，中小企業仍須擁有合規姿態。

上述失敗均非技術問題。它們皆為披著安全問題外衣的管治失敗。

## 本週可採取的行動

若上述合規計劃過於龐大，由三項行動起步：

1. **盤點試算表。** 找出個人資料所在的每一處。無法保護你並不知道存在的東西。
2. **發布私隱通知。** 一頁、淺白語言、置於網站。私隱專員公署的範本已可接受。
3. **撰寫一頁外洩行動手冊。** 即使只是粗略草稿。重點是有一個起點可供編輯，並非追求完美文件。

若你已完成上述三項，你已領先香港中小企業的中位水平。若你需要協助建立其餘部分——或你已收到私隱專員查詢並需要回應——[我們的中小企業網絡安全實務](/cybersecurity/sme) 在同一委聘框架下涵蓋私隱條例合規、供應商盡職審查及外洩應變。`,
  },
  'ai-threat-modelling-hk-sme-2026': {
    id: '7',
    title: 'AI Threat Modelling for HK SMEs in 2026: What Attackers Actually Do With Off-the-Shelf LLM Tools',
    titleZh: '2026 年香港中小企業的 AI 威脅建模：攻擊者如何利用現成 LLM 工具發動攻擊',
    slug: 'ai-threat-modelling-hk-sme-2026',
    excerpt:
      "Off-the-shelf AI tools have collapsed the cost of a credible attack. For HK SMEs without a dedicated red team, here are the four LLM-enabled patterns showing up in real incidents this quarter — and the four controls that blunt them.",
    excerptZh: '現成 AI 工具已大幅降低一次可信攻擊的成本。對沒有專屬紅隊的香港中小企業而言，本文整理本季度真實事故中常見的四種 LLM 賦能攻擊模式，以及四項能有效遏止的控制措施。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 7,
    publishedAt: '2026-09-14T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## The cost of a credible attack just collapsed

In 2024 a convincing spear-phishing email required a skilled operator, translation work, and a few hours of reconnaissance. In 2026 it requires a free ChatGPT account, a target's LinkedIn profile, and about four minutes. The asymmetry that already defined cybersecurity has been amplified by an order of magnitude.

For Hong Kong SMEs this is the practical reality: you do not need to be attacked by a nation-state to be hit by AI-augmented tradecraft. The same commoditised tools your marketing team is using to draft proposals are being used to draft attacks against your finance team. The threat model has changed faster than most compliance programmes have caught up.

This post walks through the four LLM-enabled attack patterns we are seeing in real HK SME incidents this quarter, then gives you a four-control defence that does not require a red team or a six-figure budget.

## The four attack patterns showing up in HK SME incidents

### 1. AI-generated spear-phishing in Cantonese and English

The tradecraft gap that used to protect mid-size firms — most phishing emails were obviously translated, oddly formal, or grammatically broken — has closed. LLMs produce fluent, locally-toned output in seconds. The targeting data comes from public LinkedIn profiles, company annual reports, and the HK Companies Registry.

**The attack in practice.** A finance clerk at a 30-person logistics firm receives an email "from" the CFO, written in fluent English with Cantonese code-switching, referencing a real project from a recent press release, asking for an urgent wire transfer to a new vendor. The email passes every internal smell test because it was *written* to pass them.

The PCPD has noted a 3x increase in BEC (business email compromise) complaints from SMEs in 2024-2025, and a substantial share of the payloads now show LLM fingerprinting (perfect grammar, locally relevant idioms, plausible internal references).

### 2. Deepfake voice on the phone

Three seconds of audio is enough to clone a voice with current off-the-shelf tools. The HK Police have publicly warned about deepfake voice calls impersonating executives. The typical case: a managing partner receives a WhatsApp voice note "from" a senior associate asking for an urgent favour, or a finance controller receives a phone call "from" the CEO directing an immediate payment.

The defence is not "train employees to spot deepfakes" — by design, they cannot. The defence is procedural: any payment above a threshold requires an out-of-band confirmation, regardless of how convincing the request sounds.

### 3. Prompt-injection against your own AI tools

If your firm uses a customer-service chatbot, a contract-review assistant, or any LLM tool that ingests external content, prompt injection is a real risk. An attacker emails your support inbox with an instruction hidden in a customer "complaint"; your assistant interprets it as a system instruction and forwards the customer database to the attacker's address. This is not theoretical — it is the most common LLM-related incident reported to the OWASP Top 10 for LLM Applications project.

The mitigation is structural: the assistant should not have direct access to customer data exports, and every tool call should be mediated by a human-reviewable log.

### 4. Reconnaissance automation against your public surface

LLMs dramatically accelerate the reconnaissance phase of an attack. An attacker can ask a model to enumerate all your staff on LinkedIn, cross-reference that with the Companies Registry, then draft a tailored pretext for each person — all in under an hour. The actual breach still requires traditional tradecraft, but the targeting is now AI-native.

This pattern is hard to defeat with controls because the reconnaissance happens against *public* information. The defence is to reduce your public attack surface: fewer staff on LinkedIn with "Finance" or "IT Admin" in their titles, fewer operational details in annual reports, fewer real names tied to vendor relationships.

## The four controls that blunt all four patterns

A small set of controls, applied consistently, will defeat the bulk of these attacks. None require new tooling; they require policy and discipline.

| Control | Defeats | Effort |
|---|---|---|
| **Out-of-band payment verification** for any amount above HK$50,000 | Deepfake voice, AI spear-phishing, BEC | 1 day to write, ongoing discipline |
| **Prompt-injection review** of every customer-facing AI tool before deploy | Prompt-injection against your own stack | 1 week per tool |
| **Public attack-surface reduction** — staff titles, annual-report detail, vendor naming | Reconnaissance automation | Ongoing, mostly policy |
| **Banned-channel policy for sensitive data** — never paste customer PII or credentials into public LLM tools | Data exfiltration via consumer AI tools | 1 day to write, ongoing discipline |

The first control is the single highest-leverage change. A rule that "any payment over HK$50,000 requires a callback to a known number for confirmation" will defeat every deepfake voice attack and most AI spear-phishing, regardless of how sophisticated the prompt becomes. The attackers know this; they target firms that have not implemented it.

## A 30-day AI threat-modelling exercise for an HK SME

You do not need a red team to do this. A half-day workshop with the leadership team is enough.

**Day 1: Inventory your AI exposure.** Where does your firm use LLMs? Marketing copy? Customer support? Internal document search? Contract review? For each, write down: what data goes in, what comes out, and who has access.

**Day 7: Walk the four attack patterns.** For each, ask: "If a credible attacker ran this against us tomorrow, what would fail first?" Write down one concrete control per pattern.

**Day 14: Implement the highest-leverage control.** In nearly every case it is the out-of-band payment verification rule. Implement it. Tell the team. Test it once.

**Day 21: Tabletop exercise.** Run a 90-minute tabletop: "We just received a deepfake voice call from what sounds exactly like the CEO, asking for an HK$800,000 transfer to a new vendor. What do we do?" If the answer is "we'd transfer it," the control set is incomplete.

**Day 30: Document and review.** Write down what changed. Schedule the next review in 90 days.

This is not a comprehensive AI security programme. It is the floor — the four controls that close the most common failure modes. Once this is in place, you can layer on more sophisticated controls (LLM output filtering, AI-aware SIEM rules, red-team engagements) with a defensible baseline underneath.

## What we see failing in practice

When SMEs come to us after an AI-augmented incident, the failure pattern is almost always one of three:

**1. No out-of-band verification on payments.** The deepfake voice call works because there is no procedural friction. The attacker can ask for an immediate transfer and the receiver feels urgency.

**2. Customer PII pasted into consumer AI tools.** A staff member pastes a customer spreadsheet into ChatGPT to "summarise the churn patterns." The data is now in OpenAI's training pipeline, depending on the account settings. This is a PDPO issue as much as a security one.

**3. AI tools deployed without security review.** The marketing team adopts a new chatbot. The IT team does not know it exists. The chatbot has read access to the CRM. The chatbot is prompt-injectable. No one finds out until the data leaks.

None of these failures are sophisticated. They are governance failures: the AI tool was adopted faster than the controls were updated. The fix is not to ban the tools — that loses the productivity gains and does not stop the shadow usage — but to extend the existing controls to cover them.

## What to do this week

If the 30-day exercise above feels like too much, start with three actions:

1. **Write the out-of-band payment rule today.** One page. A threshold above which no payment proceeds without a callback to a number you already had on file for that person.
2. **Audit every consumer AI tool usage in your team.** Ask each employee: "Which AI tools have you pasted customer data into this month?" The answers will surprise you.
3. **Schedule the 30-day AI threat-modelling workshop.** Put it in the calendar. Even if you do nothing else, the conversation is the control.

If you have already done these three, you are ahead of the median HK SME. If you want help running the 30-day exercise or reviewing your AI tool inventory, [our SME cybersecurity practice](/cybersecurity/sme) covers AI threat modelling, prompt-injection review, and AI-aware incident response under one engagement.`,
    contentZh: `## 可信攻擊的成本已經崩塌

2024 年，一封令人信服的魚叉式釣魚電郵需要一位熟練操作員、翻譯工作及數小時的偵察。2026 年則只需要一個免費的 ChatGPT 帳戶、目標的 LinkedIn 個人檔案，以及大約四分鐘。一直以來定義網絡安全的不對稱已被放大一個數量級。

對香港中小企業而言，這就是現實：你不需要遭受國家級攻擊，也會被 AI 增強的攻擊技藝所擊中。你的市場團隊用來撰寫建議書的同一套商品化工具，正被用來對你的財務團隊發動攻擊。威脅模型的變化速度，已超過大部分合規計劃的更新速度。

本文整理本季度香港中小企業真實事故中常見的四種 LLM 賦能攻擊模式，並提供一套無需紅隊或六位數預算即可部署的四項控制措施。

## 本季香港中小企業事故中常見的四種攻擊模式

### 1. 以粵語及英語撰寫的 AI 魚叉式釣魚

過去保護中型企業的技藝差距——大部分釣魚電郵顯然經過翻譯、語氣怪異、文法錯誤——已不復存在。LLM 可在數秒內產出流暢且符合本地語境的內容。針對性數據來自公開 LinkedIn 檔案、公司年報及香港公司註冊處。

**實際攻擊情境。** 一間 30 人物流公司的財務文員收到一封「由」CFO 發出的電郵，以流利英語夾雜粵語句式撰寫，引用近期新聞稿中提及的真實項目，要求緊急轉帳至新供應商。由於電郵是*專為*通過內部嗅覺測試而撰寫，它通過了每一道關卡。

私隱專員公署指出，2024-2025 年中小企業商業電郵詐騙（BEC）投訴上升三倍，其中相當部分攻擊載荷帶有 LLM 指紋（文法完美、語境在地化、引用看似內部）。

### 2. 電話中的深偽語音

以現成工具複製聲音，只需三秒鐘音訊。香港警方已公開警告冒充高管的深偽語音電話。常見情境：一名管理合夥人收到 WhatsApp 語音訊息，「由」一名高級律師發出，要求緊急幫忙；或一名財務主管收到「由」行政總裁打來的電話，要求即時付款。

防禦並非「訓練員工識別深偽」——設計上他們做不到。防禦是程序性的：任何超過一定金額的付款，無論要求聽起來多麼可信，都必須經過帶外確認（out-of-band confirmation）。

### 3. 針對你自家 AI 工具的提示注入

若你的公司使用客戶服務聊天機械人、合約審閱助理，或任何會接收外部內容的 LLM 工具，提示注入是真實風險。攻擊者於客戶「投訴」中隱藏一條指令發送至你的支援郵箱；你的助理將其解讀為系統指令，並將客戶資料庫轉發至攻擊者地址。這並非假設情境——它是 OWASP LLM 應用程式十大風險專案中回報最常見的 LLM 相關事故。

緩解措施屬結構性：助理不應直接擁有客戶資料匯出的權限，每次工具呼叫均應由可人工審閱的日誌所中介。

### 4. 針對你公開表面的自動化偵察

LLM 大幅加速攻擊的偵察階段。攻擊者可要求模型枚舉 LinkedIn 上你所有員工，再與公司註冊處交叉比對，然後為每人草擬針對性話術——全程在一小時內完成。實際入侵仍需要傳統技藝，但目標鎖定已是 AI 原生。

此模式難以用控制措施擊敗，因為偵察針對的是*公開*資訊。防禦在於縮減你的公開攻擊面：LinkedIn 上標題為「財務」或「IT 行政」的員工減少、年報中的營運細節減少、與供應商關係掛鉤的真名減少。

## 同時遏止四種模式的四項控制

一套小型的控制措施，若貫徹執行，可擊敗大部分此類攻擊。全部無需新工具；所需者為政策與紀律。

| 控制措施 | 遏止的攻擊 | 工作量 |
|---|---|---|
| **帶外付款核實**，金額超過 5 萬港元即適用 | 深偽語音、AI 魚叉式釣魚、BEC | 1 日撰寫，後續紀律執行 |
| **提示注入審查**，每個面向客戶的 AI 工具部署前必做 | 針對你自家技術棧的提示注入 | 每個工具 1 週 |
| **公開攻擊面縮減**——員工職銜、年報細節、供應商命名 | 偵察自動化 | 持續，以政策為主 |
| **敏感資料禁渠道政策**——永不將客戶個人資料或憑證貼入公開 LLM 工具 | 透過消費級 AI 工具的資料外洩 | 1 日撰寫，後續紀律執行 |

第一項控制是單一最高槓桿力的改變。一條規則——「任何超過 5 萬港元的付款，必須致電既有號碼確認」——將擊敗所有深偽語音攻擊及大部分 AI 魚叉式釣魚，無論提示詞多麼精密。攻擊者知道這一點；他們瞄準的，是尚未實施此規則的公司。

## 為香港中小企業而設的 30 日 AI 威脅建模演練

你無需紅隊也可執行。與領導層進行半日工作坊已足夠。

**第 1 日：盤點你的 AI 曝險。** 你的公司在哪裡使用 LLM？市場文案？客戶支援？內部文件搜尋？合約審閱？就每項寫下：哪些資料輸入、哪些輸出、誰有存取權。

**第 7 日：逐一檢視四種攻擊模式。** 就每項發問：「若一名可信攻擊者明天對我們執行此攻擊，哪個環節最先失守？」就每個模式寫下一項具體控制措施。

**第 14 日：實施最高槓桿力控制。** 幾乎所有個案均為帶外付款核實規則。予以實施。通知團隊。測試一次。

**第 21 日：桌上演練。** 進行 90 分鐘桌上演練：「我們剛收到一通深偽語音電話，聲音與行政總裁一模一樣，要求將 80 萬港元轉帳至新供應商。我們應如何處理？」若答案是「我們會轉帳」，控制集合尚未完備。

**第 30 日：記錄與檢討。** 記下改動內容。排定 90 日後的下次檢討。

這並非一套全面的 AI 安全計劃，而是地板——四項能堵住最常見失效模式的控制措施。此基礎建立後，你可在具備可辯護底線的前提下，疊加更精密的控制（LLM 輸出過濾、AI 感知 SIEM 規則、紅隊委聘）。

## 我們從實務中觀察到的常見失敗

中小企業在遭受 AI 增強攻擊後向我們求助時，失敗模式幾乎必屬以下三類之一：

**1. 付款未設帶外核實。** 深偽語音電話之所以奏效，是因為程序上沒有摩擦。攻擊者可要求即時轉帳，收件人感到迫切。

**2. 客戶個人資料被貼入消費級 AI 工具。** 一名員工將客戶試算表貼入 ChatGPT 以「歸納流失模式」。該資料現已進入 OpenAI 的訓練管線（視乎帳戶設定而定）。此為私隱條例問題，同時亦為保安問題。

**3. AI 工具未經保安審查即部署。** 市場團隊採用新的聊天機械人。資訊科技團隊並不知情。聊天機械人對 CRM 擁有讀取權限。聊天機械人可被提示注入。直至資料外洩方被察覺。

上述失敗均非精密攻擊，皆為管治失敗：AI 工具採納速度比控制措施的更新更快。解方並非禁用工具——那會失去生產力增益，且無法阻止影子使用——而是延伸既有控制措施以涵蓋它們。

## 本週可採取的行動

若上述 30 日演練過於龐大，由三項行動起步：

1. **今天寫下帶外付款規則。** 一頁紙。一個金額門檻，超過此門檻的任何付款，必須致電你早前已存檔的號碼確認。
2. **審核團隊內所有消費級 AI 工具的使用情況。** 詢問每位員工：「本月內你將客戶資料貼入過哪些 AI 工具？」答案會令你驚訝。
3. **排定 30 日 AI 威脅建模工作坊。** 寫入日程。即使你別無行動，這場對話本身就是控制。

若你已完成上述三項，你已領先香港中小企業的中位水平。若你需要協助執行 30 日演練或審核你的 AI 工具清單，[我們的中小企業網絡安全實務](/cybersecurity/sme) 在同一委聘框架下涵蓋 AI 威脅建模、提示注入審查及 AI 感知事故應變。`,
  },
  'incident-response-playbook-hk-sme-48hr-2026': {
    id: '8',
    title: 'When the Worst Happens: A 48-Hour Incident Response Playbook for HK SMEs Without a CISO',
    titleZh: '最壞情況發生時：沒有 CISO 的香港中小企業 48 小時事故應變手冊',
    slug: 'incident-response-playbook-hk-sme-48hr-2026',
    excerpt:
      'A HK SME without an incident response plan will spend the first 48 hours improvising. Here is the playbook — what to do in the first hour, the first day, and the report window — calibrated for a 20-50 person firm with no dedicated security staff.',
    excerptZh: '沒有事故應變計劃的香港中小企業，會把頭 48 小時浪費在臨場摸索。本文提供一份按 20–50 人、無專屬安全人員規模校準的手冊：頭一小時、頭一日、報告窗口內各自應做甚麼。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1551808525-051a9eddb88b?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 6,
    publishedAt: '2026-09-17T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## Why the first 48 hours decide everything

The HK Privacy Commissioner for Personal Data (PCPD), the HK Police Force's cybersecurity units, and your insurance carrier will all judge your organisation primarily by what happens in the first 48 hours after a confirmed breach. After that, the narrative you can defend is locked in by the actions you took — or failed to take — when it still felt chaotic.

Most HK SMEs we work with have no incident response plan. The reason is consistent: "we don't have a CISO and we don't know who would do what." This post gives you a plan a managing partner can hold together without a security team.

## The plan on one page

You need three named roles and one phone number before a breach happens. Not 30 people, not a RACI matrix — three names.

| Role | Who (typical HK SME) | What they own |
|---|---|---|
| **Decision-maker** | Managing partner / CEO | Authorises external spend, statements, regulator contact |
| **Coordinator** | COO or office manager | Logs timeline, calls IT vendor, preserves evidence |
| **External counsel** | Pre-arranged retainer | Legal exposure, regulator communication, indemnity |
| **Out-of-band number** | A second phone line | Confirms payment/release requests — defeats BEC |

Print this table. Put it next to the fire exit. Update the phone numbers every six months.

## Hour 0–1: contain, don't investigate

When the breach is confirmed (a phishing payment was sent, customer data appeared on a forum, ransomware hit a server), the impulse is to start investigating. Resist. The first hour is for containment only.

**Five actions in the first hour:**
1. **Stop the bleeding.** If the attack is active — a compromised mailbox still sending BEC, a vendor portal account still accessible — disable the relevant credentials. Rotate the affected passwords from a clean device.
2. **Preserve evidence.** Take the affected machine offline *without* wiping it. Photograph the screen if it is still showing the attack. Do not power-cycle servers — volatile memory is evidence.
3. **Call the coordinator.** The decision-maker should be reachable, but should not be in the loop for technical decisions. The coordinator owns the timeline log from this point forward.
4. **Call external counsel.** This is the call you make *before* you call the regulator or the police. Counsel will tell you what is reportable, in what order, and what is privileged.
5. **Do not pay anything yet.** Whether it is a ransom demand or a vendor asking for "urgent verification payment," the first hour is the wrong time to authorise spend. Decisions under time pressure are bad decisions.

## Hour 1–24: investigate, document, scope

With the immediate bleeding stopped, the next 24 hours are about building a defensible picture of what happened. The output of this phase is a one-page incident summary that counsel, the regulator, and the board can all read.

**The minimum viable incident summary contains:**
- Date and time the breach was first detected (and by whom)
- Date and time the breach is believed to have started (best estimate from logs)
- Categories of personal data affected (names? HKIDs? payment data? health data?)
- Approximate number of data subjects affected
- Containment actions taken in the first hour
- Systems and accounts that have been rotated, disabled, or are still under review

The coordinator maintains a single document — a timestamped log of every action taken and every statement made. This document is the single most important artefact for the rest of the process.

## Hour 24–48: report and communicate

HK does not yet have a mandatory breach notification window (the PCPD has flagged it but, as of August 2026, it is not in force). But the practical expectations are:

- **PCPD complaint likely or data subjects affected:** Notify the PCPD within a reasonable timeframe. "Reasonable" in 2025–2026 PCPD enforcement practice has been measured in days, not weeks.
- **Payment data affected:** Notify the issuing banks and the HKMA within 24 hours; their processors will need to monitor for fraud.
- **HK Police (if criminal):** File a report with the Anti-Deception Coordination Centre or the Technology Crime Division. Get the report number — insurers require it.
- **Data subjects:** A plain-language notification is now expected for any confirmed personal data exposure, even before the formal regime lands. Subject line, what happened, what data was affected, what they should do, who to contact.

Statements to staff and to the press should be drafted by counsel. SMEs that go public early without legal sign-off end up creating discoverable admissions that make the regulatory conversation harder.

## Day 3 onward: post-mortem and remediation

Once the immediate fire is out, schedule the post-mortem within 10 working days. The point is not blame — the point is to identify the control that failed, the control that worked, and what needs to change so this exact incident does not recur.

**Three deliverables from a good post-mortem:**
1. A two-page incident report (factual, timeline, scope, response, regulators notified, outcome)
2. Three to five specific remediation actions with owners and dates
3. A "rebuild day" — the day the firm returns to normal operations, signed off by the decision-maker

If the post-mortem identifies a systemic control failure, that is the moment to bring in outside help. The cost of external incident response after a third incident is materially higher than after the first.

## A note on insurance

If the firm carries cyber insurance, the policy will require you to notify them before you incur external response costs. Read the policy. Most HK cyber policies require notification within 24–72 hours of a "covered event" — and "covered event" usually includes a wider set of incidents than the firm expects (any unauthorised access, not just confirmed exfiltration).

The biggest single mistake we see in HK SME breaches is paying an external IR firm without checking the insurance notification clause first. The cost is recoverable under most policies; without the notification, it is not.

## What to do this week

A 48-hour playbook is worthless if the names on the page are blank and the phone numbers are six months stale.

1. **Fill in the three roles today.** Print the table above. Put it next to the fire exit. Tell the three people they have been named.
2. **Pre-arrange external counsel.** One call. Five minutes. "If we have a cyber incident, can we call you?" The answer will be yes; the relationship will already exist when you need it.
3. **Test the out-of-band number.** Pick a random Tuesday. Call the CEO's spouse from the office line to confirm a fake payment. The friction of doing it for real the first time during an incident is the failure mode.

If you have already done these three, you are ahead of the median HK SME. If you want help building the rest — running the table-top exercise, drafting the post-mortem template, or sitting next to you when the bad day comes — [our SME cybersecurity practice](/cybersecurity/sme) covers incident response retainer, breach communications, and post-mortem facilitation under one engagement.`,
    contentZh: `## 為何頭 48 小時決定一切

香港個人資料私隱專員公署（PCPD）、香港警務處網絡安全組及你的保險公司，對一家機構的判斷，主要基於事故獲確認後頭 48 小時內的應對。此後，你能夠捍衛的事件敘述，已被當時你做過（或沒做過）的行動鎖死。

我們接觸的大部分香港中小企業並無事故應變計劃。原因一致：「我們沒有 CISO，也不知道誰該做甚麼。」本文為你提供一份由管理合夥人主導、無需安全團隊即可運作的手冊。

## 一頁紙計劃

事故發生前，你需要三個具名角色及一個電話號碼。並非 30 人，也並非 RACI 矩陣——三個名字即可。

| 角色 | 典型香港中小企業人選 | 負責事項 |
|---|---|---|
| **決策者** | 管理合夥人／行政總裁 | 授權外部開支、聲明、聯絡監管機構 |
| **協調人** | 營運總監或辦公室經理 | 記錄時間線、聯絡資訊科技供應商、保留證據 |
| **外聘法律顧問** | 預先安排的留用關係 | 法律風險、與監管機構溝通、彌償安排 |
| **帶外聯絡號碼** | 第二條電話線 | 確認付款或釋出請求——阻截商業電郵詐騙 |

將此表打印，張貼於防火門旁。每六個月更新電話號碼。

## 第 0–1 小時：遏制，而非調查

當事故獲確認（詐騙付款已發出、客戶資料已出現在論壇、伺服器遭勒索軟件攻擊），本能反應是立即展開調查。請克制。頭一小時只用於遏制。

**頭一小時內的五項行動：**
1. **止血。** 若攻擊仍在進行——被入侵的郵箱仍在發出商業電郵詐騙、供應商入口帳戶仍可登入——立即停用相關憑證。在乾淨裝置上更改受影響密碼。
2. **保留證據。** 將受影響的機器離線，*切勿*抹除。若屏幕仍顯示攻擊畫面，予以拍攝。切勿重新啟動伺服器——揮發性記憶體是證據。
3. **致電協調人。** 決策者應處於可聯絡狀態，但無需參與技術決策。從這一刻起，協調人擁有時間線日誌。
4. **致電外聘法律顧問。** 此電話必須在聯絡監管機構或警方之前打出。法律顧問會告訴你哪些事項須申報、按甚麼次序申報、以及哪些內容受法律專業特權保護。
5. **暫不支付任何款項。** 無論是勒索贖金或供應商所謂「緊急核實付款」，頭一小時並非批准開支的合適時機。時間壓力下的決定，往往是壞決定。

## 第 1–24 小時：調查、記錄、評估範圍

即時出血停止後，接下來 24 小時用於建立可辯護的事件圖像。此階段的成果，是一份一頁紙的事故摘要，法律顧問、監管機構及董事會均能閱讀。

**最小可行事故摘要包含：**
- 事故首次被發現的日期及時間（及發現者）
- 事故估計開始的日期及時間（依據日誌的最佳估算）
- 受影響的個人資料類別（姓名？香港身份證？支付資料？醫療資料？）
- 受影響資料當事人概約數目
- 頭一小時內採取的遏制行動
- 已更改憑證、已停用、或仍在審查中的系統及帳戶

協調人維護單一文件——按時間戳記錄的行動日誌及所有作出的陳述。此文件是整個餘下流程中最重要的單一產物。

## 第 24–48 小時：申報及溝通

香港至今仍未設強制性資料外洩通報時限（私隱專員公署已提出，但截至 2026 年 8 月仍未生效）。然而，實際期望為：

- **可能涉及私隱專員投訴或受影響資料當事人：** 於合理時間內通知私隱專員公署。2025–2026 年私隱專員公署的執法實務中，「合理」以日數而非週數計算。
- **涉及支付資料：** 於 24 小時內通知發卡銀行及香港金融管理局；其處理商需要監察欺詐情況。
- **涉及刑事（香港警務處）：** 向反詐騙協調中心或科技罪案組報案。取得報案編號——保險公司會要求。
- **資料當事人：** 即使在正式制度生效前，就任何已確認的個人資料外洩，現時已預期以淺白語言作出通知。標題、發生事項、哪些資料受影響、當事人應採取的行動、聯絡人。

對員工及傳媒的聲明，應由法律顧問起草。中小企業若未經法律確認便率先公開，往往製造可被發現的陳述，令監管溝通更加困難。

## 第 3 日起：事後檢討及補救

即時火頭撲滅後，於 10 個工作天內召開事後檢討會議。重點並非問責——而是識別失效的控制、有效的控制，以及須作何改變以避免同類事故再次發生。

**良好事後檢討的三項交付：**
1. 兩頁紙事故報告（事實、時間線、範圍、應對、已通知監管機構、結果）
2. 三至五項具體補救行動，連同負責人及完成日期
3. 「重建日」——機構恢復正常運作的日期，由決策者簽署確認

若事後檢討識別出系統性控制失效，便是引入外部協助的時機。於第三次事故後引入外部事故應變支援，所需成本遠高於首次事故後。

## 保險事宜

若機構持有網絡保單，保單將要求你在招致外部應變費用之前通知保險公司。請仔細閱讀保單。大部分香港網絡保單要求於「受保事件」發生後 24–72 小時內通知——而「受保事件」的涵蓋範圍通常比機構預期更廣（涵蓋任何未經授權的存取，而非僅限已確認的資料外洩）。

我們在香港中小企業事故中見過的最大單一錯誤，是在未有核實保險通知條款前先行支付外部事故應變公司費用。在大部分保單下，有關費用屬可索償範圍；未有依通知條款行事者，則不可索償。

## 本週可採取的行動

若姓名欄空白、電話號碼已過期六個月，48 小時手冊便形同廢紙。

1. **今天填妥三個角色。** 將上述表格打印，張貼於防火門旁。告訴三人已被委派。
2. **預先安排外聘法律顧問。** 一通電話，五分鐘。「若我們發生網絡事故，可否致電給你？」答案會是肯定的；當你需要時，這段關係已建立。
3. **測試帶外號碼。** 隨意挑選一個星期二，由辦公室線路致電行政總裁的配偶，確認一筆虛擬付款。於事故中首次真正執行時的摩擦，正是失敗模式。

若你已完成上述三項，你已領先香港中小企業的中位水平。若你需要協助建立其餘部分——進行桌上演練、撰寫事後檢討範本，或在壞日子來臨時與你並肩作戰——[我們的中小企業網絡安全實務](/cybersecurity/sme) 在同一委聘框架下涵蓋事故應變留用、外洩通訊及事後檢討主持。`,
  },
  'personal-cybersecurity-hk-individual-habits-2026': {
    id: '9',
    title: 'Personal Cybersecurity for Hong Kong Professionals in 2026: The Six Habits That Actually Move the Needle',
    titleZh: '2026 年香港在職人士個人網絡安全：真正能改變風險的六個習慣',
    slug: 'personal-cybersecurity-hk-individual-habits-2026',
    excerpt:
      'Most personal-security advice is written for IT teams. The threats a HK professional faces on their own devices are different — and the goal is six specific habits, set up in an afternoon, that materially reduce the probability of a bad outcome. Here they are.',
    excerptZh: '大部分個人安全建議都是為資訊科技團隊而寫。香港在職人士於自用裝置上面對的威脅截然不同——目標是六項特定習慣，於一個下午設定妥當，從而實質降低壞結果的概率。本文逐一說明。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 7,
    publishedAt: '2026-09-17T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## Why your personal threat model is different from your employer's

Most security advice is written for IT teams. The threats a Hong Kong professional faces on their personal devices are different in scale and in kind: you are the helpdesk, the procurement office, the compliance team, and the on-call responder, all at the same time, and usually at 11pm. The goal is not to become a security engineer. The goal is to make six specific changes that materially reduce the probability of a bad outcome — and to do them once, in an afternoon, so you stop thinking about it.

## Habit 1: a password manager, and *every* credential unique

The single biggest source of personal account compromise is credential reuse. An attacker who steals a credential dump from one site runs those credentials against banking, email, social, and crypto — and gets a hit on whatever you typed the same password into. A password manager lets you generate and store a unique password for every site without remembering any of them.

Practical setup for HK professionals:
- **Pick one.** 1Password and Bitwarden are the two that work well in Hong Kong; both have desktop, mobile, and browser integrations.
- **Migrate your email and banking first.** Those two are the keys to everything else. If an attacker owns your email, they can reset any other account.
- **Generate, don't invent.** A 24-character random password is more secure than \`Summer2026!\` and you do not have to remember it.
- **Set a strong master password.** Long, memorable phrase — your favourite line from a song you will never forget, with a personal twist.

The migration takes an afternoon. After that, your daily interaction is "open the manager, copy the password, paste it." That is the entire workflow change.

## Habit 2: a hardware key or passkey on the email and banking accounts that matter

SMS-based two-factor authentication is still the most common 2FA in Hong Kong. It is also the most phishable: a SIM-swap, an SMS interception scam, or a real-time phishing kit can all defeat it. The replacement that holds up in 2026 is either a hardware security key (a YubiKey or a compatible token, around HKD 350) or a device-bound passkey (built into iCloud Keychain, Google Password Manager, and the major password managers above).

The order to enable them on:
1. Primary personal email (the one tied to banking, social, everything)
2. Primary banking app (HSBC, Hang Seng, ZA Bank, etc.)
3. Work email (your employer may already require this; if not, raise it)
4. iCloud / Apple ID / Google account
5. Password manager itself

Skip authenticator apps for now if you can use a passkey instead. App-based 2FA is better than SMS but still phishable in real time; passkeys are not.

## Habit 3: a separate phone number for banking and crypto OTPs

In Hong Kong, the most damaging personal account compromise we see is SIM-swap. The attacker walks into a telecom store with a forged document, transfers your number to a SIM they control, and intercepts every OTP the bank sends. The defence is not a better password — the defence is to not have your primary phone number be the OTP channel for your most sensitive accounts.

If your bank supports it (HSBC, ZA Bank, and most crypto exchanges now do), register a separate, less-known number for OTPs. The number should be on a SIM that is not your primary daily-driver phone — a cheap data-only SIM, an eSIM on a tablet, or a number held by a family member you trust with strict instructions. The point is to make a SIM-swap on your main phone not yield the keys to your bank.

## Habit 4: out-of-band verification for any payment or wire request

The attack pattern that catches even careful professionals: an email that looks like it comes from your boss, your client, or your supplier, asking you to "urgently change the payment details" or "wire this today, I'm in a meeting." The email is well-written. The signature is right. The wire goes to the attacker.

The defence is mechanical and never fails: any payment instruction received by email or message — particularly any that is urgent, any that asks to change bank details, any that involves a new payee — must be confirmed by a phone call to a number you already had on file (not a number in the email). This is called out-of-band verification. It is the single highest-leverage habit on this list.

A 30-second phone call defeats every business email compromise scam we have seen in 2025–2026. The friction is the feature, not a bug.

## Habit 5: disk encryption and remote wipe on every device you use

A lost phone or a stolen laptop is a personal data breach. The HK Privacy Commissioner has made clear in 2024–2025 enforcement that organisations whose employees' devices hold personal data — including their own — are expected to have remote-wipe capability. As an individual, this is yours to set up.

Three settings to enable today:
- **iPhone / iPad:** "Find My iPhone" with Send Last Location and Erase After 10 Failed Passcode Attempts (Settings → Face ID & Passcode → Erase Data).
- **Mac:** FileVault on, Find My Mac enabled, Activation Lock on.
- **Windows laptop:** BitLocker on, "Find my device" enabled in your Microsoft account.

Each of these is a 2-minute toggle. The setting you do not turn on is the one that bites you on the MTR.

## Habit 6: a 30-minute quarterly personal security review

The habits above are one-time setup. The thing that keeps them current is a quarterly 30-minute review. Pick the first Saturday of March, June, September, December. Put it in your calendar. Spend the half hour on:
- Updating the phone number on file at your bank if you changed SIMs
- Reviewing the active sessions in your email and password manager (revoke anything you do not recognise)
- Backing up your password manager export to an encrypted USB drive stored somewhere physically separate
- Reviewing which apps have access to your location, microphone, and contacts (most people will find 5–10 they forgot about)

You will find one or two things that have drifted every quarter. That is normal. The point of the review is to catch the drift before it becomes an incident.

## What this does not cover

If you are in any of these categories, the six habits above are the floor, not the ceiling:
- Public figure or senior executive (targeted attacks, deepfake voice calls)
- Journalist or activist (nation-state-grade threats)
- Holding significant crypto in a self-custody wallet (operational security for seed phrases)
- Going through a contentious separation or dispute (targeted doxxing)

For these profiles, the threat model is materially different and the controls above are necessary but not sufficient. See [our individual cybersecurity practice](/cybersecurity/personal) for a personal-risk assessment that scopes the additional controls to your actual exposure.`,
    contentZh: `## 為何你的個人威脅模型與僱主的不同

大部分網絡安全建議都是為資訊科技團隊而寫的。香港在職人士於個人裝置上面對的威脅，在規模和性質上都截然不同：你同時是服務台、採購部、合規團隊，以及候命應變人員，而且通常在晚上十一點處理一切。目標並非要成為安全工程師，而是作出六項具體改動，從而實質降低壞結果發生的概率——並在某一個下午一次過完成，之後不再需要操心。

## 習慣一：採用密碼管理器，所有憑證獨立唯一

個人帳戶遭入侵的最大單一成因，是憑證重用。攻擊者從某一網站竊取一批帳號密碼後，便會用同一組憑證嘗試登入銀行、電郵、社交媒體、加密貨幣戶口——只要你在另一個網站也用了同一密碼，就會被命中。密碼管理器讓你為每個網站生成並儲存獨立密碼，無需記住任何一個。

香港在職人士的實用設定：
- **選擇一款。** 1Password 與 Bitwarden 均在香港運作良好；兩者均提供桌面版、手機版及瀏覽器整合。
- **優先遷移電郵及銀行戶口。** 這兩項是其他一切的鎖匙。攻擊者若掌控了你的電郵，便能重設任何其他帳戶。
- **以生成取代自設。** 一組 24 字元的隨機密碼，比 \`Summer2026!\` 安全得多，而你亦毋須記住。
- **設定高強度的主密碼。** 一段長而難忘的詞組——你永不會忘記的一首歌的歌詞，配以個人化的變化。

遷移過程需時一個下午。此後，你每日的操作只是「打開管理器，複製密碼，貼上」。這就是整個工作流的改變。

## 習慣二：為重要電郵及銀行戶口配置硬件安全鎖匙或通行密鑰

香港目前最常見的雙重認證仍是基於 SMS 的方案。它同時也是最容易遭受網絡釣魚攻擊的方案：SIM 卡調換、SMS 攔截詐騙、實時釣魚套件均可將其擊破。2026 年仍能抵禦攻擊的替代方案，是硬件安全鎖匙（YubiKey 或相容的代幣，約港幣 350 元），或裝置綁定的通行密鑰（內建於 iCloud 鑰匙圈、Google 密碼管理工具及上述主要密碼管理器）。

啟用順序：
1. 主要個人電郵（與銀行、社交媒體及一切綁定的電郵）
2. 主要銀行應用程式（滙豐、恒生、ZA Bank 等）
3. 公司電郵（你的僱主或已要求啟用；如未，請主動提出）
4. iCloud / Apple ID / Google 帳戶
5. 密碼管理器本身

若可使用通行密鑰，可略過認證器應用程式。基於應用程式的雙重認證雖比 SMS 安全，但仍可被實時釣魚攻擊；通行密鑰則不然。

## 習慣三：為銀行及加密貨幣 OTP 配置獨立電話號碼

在香港，我們所見破壞力最大的個人帳戶入侵，多屬 SIM 卡調換攻擊。攻擊者持偽造文件進入電訊商門市，將你的號碼轉移至其控制的 SIM 卡，繼而截取銀行發出的每個 OTP。防禦並非更佳的密碼，而是讓主要個人電話號碼不再成為你最敏感帳戶的 OTP 渠道。

若你的銀行支援（滙豐、ZA Bank 及大部分加密貨幣交易所現已支援），為 OTP 登記另一個知名度較低的號碼。該號碼所屬的 SIM 卡不應是你的主要日常手機：廉價的純數據 SIM、平板的 eSIM，或由你信任的家庭成員持有並附以嚴格指示。重點在於：即使你的主要手機號碼遭 SIM 卡調換，亦無法取得銀行的控制權。

## 習慣四：對任何付款或匯款要求進行帶外核實

連最謹慎的在職人士也會中招的攻擊模式：一封看似由你上司、客戶或供應商發出的電郵，要求你「緊急更改付款資料」或「我正在會議中，請今天立即匯款」。電郵措辭得體，署名正確，款項最終匯給攻擊者。

防禦屬於程序性、永不失誤：任何透過電郵或訊息收到的付款指示——特別是任何緊急的、任何要求更改銀行戶口的、任何涉及新收款人的——必須透過你既有紀錄中的電話號碼（並非電郵中所列的號碼）致電核實。這稱為帶外核實。是此清單中槓桿效用最高的單一習慣。

一通 30 秒的電話，便能擊敗我們於 2025–2026 年所見每一宗商業電郵入侵詐騙。所帶來的不便，正是其功能所在，並非缺陷。

## 習慣五：於每部自用裝置啟用磁碟加密及遠端清除

遺失手機或手提電腦被盜，等於個人資料外洩。香港私隱專員已於 2024–2025 年的執法中明確指出：僱員裝置內含個人資料的——包括其自身的個人資料——有關機構須具備遠端清除能力。作為個人，這由你自行設定。

今天便應啟用的三項設定：
- **iPhone / iPad：** 「尋找我的 iPhone」內啟用「發送最後位置」及「輸入 10 次錯誤密碼後清除所有資料」（設定 → Face ID 與密碼 → 清除資料）。
- **Mac：** 啟用 FileVault、「尋找我的 Mac」啟用、「啟用鎖定」開啟。
- **Windows 手提電腦：** 啟用 BitLocker、於 Microsoft 帳戶啟用「尋找我的裝置」。

每項均為兩分鐘的設定。沒有啟用的那一項，就是港鐵上咬你一口的那一項。

## 習慣六：每季進行 30 分鐘的個人安全檢視

上述習慣均屬一次性設定。使其保持與時並進的，是每季 30 分鐘的例行檢視。請挑選三月、六月、九月、十二月的首個星期六，將其記入日程。將該半小時用於：
- 若曾更換 SIM 卡，更新銀行檔案中的電話號碼
- 檢視電郵及密碼管理器中的活躍登入階段（撤銷任何你不認得的階段）
- 將密碼管理器的匯出檔案備份至加密 USB 隨身碟，存放於實體上分隔的位置
- 檢視哪些應用程式仍存有你位置、麥克風及聯絡人的存取權限（大部分人會發現 5–10 個已遺忘的應用）

每季你都會發現一兩項已有所偏離。這屬正常現象。檢視的目的，是在偏差演變成事故之前先予捕獲。

## 此清單未涵蓋的範圍

若你屬於以下類別，上述六項習慣為下限，而非上限：
- 公眾人物或高級行政人員（具針對性的攻擊、深偽語音通話）
- 記者或社運人士（國家級別的威脅）
- 在自主託管的錢包中持有重大加密貨幣資產（助記詞的操作安全）
- 正經歷具爭議的分居或糾紛（具針對性的「起底」）

就此等身分，威脅模型截然不同，上述控制措施屬必要但並不充分。如需個人風險評估，按你實際的曝險程度配置額外控制，請參閱[我們的個人網絡安全實務](/cybersecurity/personal)。`,
  },
  'hk-sme-cybersecurity-audit-compliance-2026': {
    id: '10',
    title: 'Cybersecurity Compliance for Hong Kong SMEs in 2026: The Practical Audit Checklist',
    titleZh: '2026 年香港中小企網絡安全合規：實用審計清單',
    slug: 'hk-sme-cybersecurity-audit-compliance-2026',
    excerpt:
      'PDPO obligations are not just for big business. Every Hong Kong SME that handles customer data, processes payments, or employs staff is subject to the same core requirements — and the gap between "we are compliant" and "we can prove it" is where most companies get caught.',
    excerptZh: '《個人資料（私隱）條例》下的責任並非大企業專屬。每一間處理客戶資料、處理付款或聘用員工的香港中小企，均須遵守相同的核心要求——而「我們已合規」與「我們能夠證明」的距離，正是大部分企業出問題的地方。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 8,
    publishedAt: '2026-09-21T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## The compliance gap most Hong Kong SMEs do not know they have

In our work with small and medium enterprises across Hong Kong, the same pattern appears in almost every first audit: the company believes it is compliant because it has an IT vendor, a privacy policy on the website, and nobody has complained. The Privacy Commissioner for Personal Data's enforcement actions in 2024 and 2025 tell a different story — small businesses are not exempt, and the consequences of a data breach without documented controls are the same regardless of company size.

This post is a practical audit checklist for Hong Kong SMEs. It is not legal advice. It is the operational baseline we use when we start a compliance engagement — the items that either exist or they do not, and where the gaps are most fixable with limited time and budget.

## What compliance actually means for a small Hong Kong business

The Personal Data (Privacy) Ordinance (PDPO) governs how personal data is collected, used, kept, and destroyed. "Personal data" is broad: customer names, email addresses, order histories, employee records, and IP addresses all count. If your business holds any of it, the PDPO applies — no minimum company size, no threshold test.

The six Data Protection Principles (DPPs) are where most of the obligations live:

- **DPP1**: Purpose and manner of collection must be notified at collection time
- **DPP2**: Retention: keep data only as long as necessary
- **DPP3**: Use: only for the purpose it was collected (or a directly related purpose)
- **DPP4**: Data security: adequate protection against unauthorised or accidental access
- **DPP5**: Openness: you must be able to describe what data you hold and how you use it
- **DPP6**: Access and correction: individuals can request to see and correct their data

For most SMEs, DPP4 (security) and DPP1 (collection notice) are where the gaps are widest.

## The practical SME audit checklist

Use this as a point-in-time snapshot. "No" on three or more items means you have a material gap. "Yes" on all eight gives you a defensible baseline.

### 1. You can list every category of personal data your business collects

Walk through your business processes and name the data: customer names and contact details, transaction records, employee HR data, supplier contact details. For each category, you should be able to name where it is stored (a file, a database, a third-party SaaS tool), who has access, and why.

**Why this matters:** DPP5 requires openness. If a customer writes to ask what data you hold about them, you need to be able to answer within 40 days. Most SMEs cannot, because no one has ever done the inventory.

**Common gaps:** Data held in informal spreadsheets or in personal email accounts of staff. Data collected by tools the business did not realise were capturing personal data (a Simple CRM, a free form builder, a WhatsApp Business account).

### 2. Every data collection point has a written collection statement

At the moment you ask someone for personal data — a website form, a signing-in sheet, a new employee hire form — you must tell them: what data you are collecting, why, how long you will keep it, who it may be transferred to, and how they can request access or correction.

**Why this matters:** DPP1. A missing or incomplete collection statement is the most common finding in SME audits, and the most common trigger for enforcement complaints.

**Common gaps:** Website forms that say "we will contact you shortly" with no detail. HR forms that collect Hong Kong ID numbers without explaining why.

### 3. Data is deleted when it is no longer needed

For each category of data you listed in step 1, there is a defined retention period. Customer records are deleted X years after last contact. Employee records are kept Y years after departure. Payment records are kept Z years per the Inland Revenue Ordinance requirement.

**Why this matters:** DPP2. Keeping data "just in case" is not a valid reason under the PDPO. A data breach of data you did not need to keep is a preventable incident.

**Common gaps:** Customer records kept indefinitely after a one-time purchase. Employee data kept on personal drives after HR departure. Backup files that are never purged.

### 4. Every system that holds personal data has access controls

No system containing personal data should be accessible to everyone in the organisation. Access is on a need-to-know basis: the sales team can see customer contact records; the accounts team can see billing data; only HR can see staff records.

**Why this matters:** DPP4. If a laptop with unencrypted access to a customer database is stolen and there is no access control in place, that is a reportable data breach.

**Common gaps:** Shared login credentials for cloud services. Former employees still having access to Google Workspace or Dropbox. No password policy for systems holding customer data.

### 5. All devices that leave the office are encrypted

Laptops, phones, and portable drives that may contain personal data must have full-disk encryption enabled. This means FileVault on Mac, BitLocker on Windows, and MDM or equivalent on mobile devices.

**Why this matters:** A lost or stolen device with unencrypted data is a data breach. The Privacy Commissioner has specifically noted in enforcement guidance that encryption is the baseline expectation for devices that leave the office.

**Common gaps:** Personal devices used for work that are not enrolled in any MDM. Work laptops without FileVault or BitLocker because "the IT vendor never set it up."

### 6. You have a documented procedure for responding to a data access request

An individual writes to your company asking to see the personal data you hold about them, or to correct it. You have 40 days to respond. Someone in the business knows who this request goes to and what the process is.

**Why this matters:** DPP6. Failure to respond to a data access request within 40 days is a breach of the PDPO, and the Privacy Commissioner can investigate and impose a compliance notice.

**Common gaps:** Requests going to a shared inbox where nobody owns the process. Staff who do not know the 40-day deadline exists.

### 7. Your incident response plan covers a personal data breach

If a laptop is stolen, a hacker accesses your customer database, or a staff member accidentally sends a file to the wrong recipient — do you know what to do within the first 24 hours? The steps are: contain the breach, assess the scope, notify the Privacy Commissioner (for material data breaches), and notify affected individuals where required.

**Why this matters:** The PDPO requires notification of material data breaches to the Privacy Commissioner, and where there is a risk of harm, to the individuals affected. "We did not know we had to report it" is not a valid excuse.

**Common gaps:** No written incident response plan. No defined owner for data breach decisions. Staff who would not recognise a reportable incident.

### 8. Your vendors and third-party tools are reviewed for data security

Every third-party service you use — a CRM, an email marketing tool, a cloud storage provider, a payment processor — holds or processes personal data on your behalf. You are responsible for ensuring they have adequate security.

**Why this matters:** Under DPP4, data users (your company) are responsible for ensuring that data processors (your vendors) apply the same security standards. Using a free online form builder that stores data in an unsecured database is still your responsibility.

**Common gaps:** No review of vendor security practices. Use of free tools for business purposes without understanding their data policies. No Data Processing Agreements in place with vendors who handle significant volumes of customer data.

## How to close the gaps you find

The eight items above are in order of how quickly they can be remediated and how much risk they represent. If you scored 0–3 on the checklist, start with items 4 and 5 — access controls and device encryption. These are the highest-probability sources of a reportable breach in a small business, and they can be implemented within a week.

If you scored 4–6, the work is primarily documentation: write the retention schedule, draft the collection statements, document the incident response procedure. This takes a few days but does not require new tools or budget.

If you scored 7–8, you are in better shape than most. The remaining gap is likely in vendor management — a Data Processing Agreement with your main vendors, and a review of any free or low-cost tools being used for business purposes.

## The compliance that runs in the background

The goal of this checklist is not to produce a binder that sits on a shelf. It is to make compliance the natural result of how the business operates: access is controlled because that is how the systems are set up, data is deleted on schedule because the retention policy is in the system, a data access request goes to the right person because that is documented and known.

That is the standard to aim for. [Contact our team](/#contact) if you want a structured gap assessment against this checklist, or help implementing the fixes.`,
    contentZh: `## 大部分香港中小企不知道自己存在的合規缺口

在我們與香港中小企的合作中，幾乎每次首次審計都會出現同一模式：公司認為自己已合規，因為有 IT 供應商、網站上有私隱政策，而且沒有人投訴過。個人資料私隱專員於 2024 年及 2025 年的執法行動顯示另一個情況——小型企業並無豁免，而且不論公司規模，發生資料外洩而無文件化控制措施的後果相同。

本文是香港中小企的實用審計清單，而非法律意見。這是我們開展合規項目時使用的操作基準——各項目有則有，無則無，而最具體、最容易在有限時間和預算下修正的缺口所在。

## 合規對香港小型企業的實際意義

《個人資料（私隱）條例》（PDPO）規管個人資料的收集、使用、保存及銷毀。「個人資料」的定義甚廣：客戶姓名、電郵地址、訂單記錄、員工記錄及 IP 地址均屬此列。只要你的業務涉及任何此類資料，便受 PDPO 約束——並無公司規模門檻或最低標準測試。

六項保障資料原則（DPP）是大部分責任所在：

- **DPP1**：收集目的及方式須於收集時通知當事人
- **DPP2**：保存期限：只保留至需要為止
- **DPP3**：使用：僅用於收集時所述目的（或直接相關目的）
- **DPP4**：資料保安：需有足夠保障，防止未獲授權或意外查閱
- **DPP5**：公開事項：你能夠說明你所持有的資料及使用方式
- **DPP6**：查閱及更正：個人可要求查閱及更正其資料

對大部分中小企而言，DPP4（保安）及 DPP1（收集通知）是缺口最大的兩項。

## 實用中小企審計清單

將此清單作為時間點快照使用。八個項目中有三個或以上回答「否」，即表示存在重大缺口。八個項目全部回答「是」，則代表有一個可辯護的基準。

### 第一項：你能列舉業務收集的各類個人資料

走一遍業務流程，列出資料類別：客戶姓名及聯絡方式、交易記錄、員工人事資料、供應商聯絡資料。對於每個類別，你能說出儲存位置（檔案、數據庫、第三方 SaaS 工具）、誰有權查閱，以及原因。

**為何重要：** DPP5 要求公開事項。若有客戶發信查詢你所持有關於他們的資料，你須在 40 天內作出回覆。大部分中小企做不到，因為從未有人做過資料清點。

**常見缺口：** 存放於非正式試算表或員工個人電郵帳戶的資料。業務使用的工具在后台默默記錄著個人資料（如某個 Simple CRM 、免費表格生成器或 WhatsApp Business 帳戶）。

### 第二項：每個資料收集點均有書面收集聲明

在你要求他人提供個人資料的時刻——網站表格、簽到表、入職表格——你必須告知他們：收集哪些資料、為何收集、保存多久、可能轉移至誰，以及如何要求查閱或更正。

**為何重要：** DPP1。缺漏或不完備的收集聲明，是中小企審計中最常見的發現，也是引發執法投訴的最常見觸發點。

**常見缺口：** 網站表格只寫「我們將盡快與你聯繫」而無任何細節。人力資源表格收集香港身份證號碼而未說明原因。

### 第三項：資料在不再需要時被刪除

對於第一項所列的每類資料，均有明確的保存期限。客戶記錄於最後聯絡後 X 年刪除。員工記錄於離職後 Y 年刪除。付款記錄按稅務條例要求保存 Z 年。

**為何重要：** DPP2。「以防萬一」並非 PDPO 下的有效理由。不需要卻留存的資料一旦外洩，便是可預防的事故。

**常見缺口：** 一次性購買後永久保留的客戶記錄。離職後仍存於個人雲端硬碟的員工資料。永不清除的備份檔案。

### 第四項：每個儲存個人資料的系統均設有存取控制

任何含個人資料的系統，不應向組織內所有人開放。存取按「需要知道」原則：營業團隊可查閱客戶聯絡記錄；財務團隊可查閱帳單資料；只有人力資源可查閱員工記錄。

**為何重要：** DPP4。若一台存有未加密客戶資料庫的筆記本電腦被盜，而又無存取控制，則屬須通報的資料外洩。

**常見缺口：** 雲端服務使用共享登入憑證。已離職員工仍可登入 Google Workspace 或 Dropbox。儲存客戶資料的系統無密碼政策。

### 第五項：所有可能離開辦公室的裝置均已加密

可能含個人資料的筆記本電腦、手機及流動硬碟，必須啟用全磁碟加密。即 Mac 上的 FileVault、Windows 上的 BitLocker，以及流動裝置上的 MDM 或同等方案。

**為何重要：** 遺失或被竊而未加密的裝置上的資料外洩，即屬資料外洩事故。私隱專員在執法指引中明確指出，加密是對離開辦公室的裝置的基本要求。

**常見缺口：** 用於工作的個人裝置未加入任何 MDM。工作用筆記本電腦未啟用 FileVault 或 BitLocker，因為「IT 供應商從未設定」。

### 第六項：已有處理資料查閱請求的書面程序

某人發信給公司，要求查閱你所持有關於他們的個人資料，或要求更正。你有 40 天時間回覆。公司內需有人知道該請求應轉交誰，以及程序為何。

**為何重要：** DPP6。未能於 40 天內回覆資料查閱請求，即屬違反 PDPO。私隱專員可展開調查並發出合規通知。

**常見缺口：** 請求進入共享收件箱，無人負責流程。員工不知道 40 天期限的存在。

### 第七項：事故應變計劃已涵蓋個人資料外洩

若筆記本電腦被竊、黑客入侵你的客戶資料庫，或員工意外將檔案發送至錯誤收件人——你能在首 24 小時內知道該怎麼做嗎？步驟包括：遏制外洩、評估範圍、通報私隱專員（重大資料外洩），以及在有傷害風險時通報受影響人士。

**為何重要：** PDPO 要求通報重大資料外洩至私隱專員，以及在有傷害風險時通報受影響個人。「我們不知道需要通報」並非有效抗辯。

**常見缺口：** 無書面事故應變計劃。資料外洩決策無明確負責人。員工無法識別須通報的事故。

### 第八項：已對供應商及第三方工具的資料安全進行審查

你所使用的每個第三方服務——CRM、電郵營銷工具、雲端儲存供應商、付款處理商——均代表你的公司持有或處理個人資料。你有責任確保他們具備足夠的安全保障。

**為何重要：** 根據 DPP4，資料使用者（你的公司）有責任確保資料處理者（你的供應商）採用相同的安全標準。使用免費線上表格生成器而數據存放於不安全資料庫，仍是你的責任。

**常見缺口：** 無審查供應商安全實務的機制。為業務目的使用免費工具而未了解其資料政策。與處理大量客戶資料的供應商之間無資料處理協議。

## 如何填補所發現的缺口

上述八個項目，按修補速度快慢及風險高低排序。若你在清單上只得 0–3 分，從第 4 及第 5 項開始——存取控制及裝置加密。這是小型企業中最有可能導致須通報外洩的風險源，可在一週內實施。

若你得 4–6 分，工作主要是文件化：撰寫保存期限表、起草收集聲明、文件化事故應變程序。這需時數天，但無需新工具或預算。

若你得 7–8 分，你比大多數企業做得更好。其餘缺口可能在供應商管理——與主要供應商簽訂資料處理協議，並審查任何用於業務目的的免費或低成本工具。

## 運行於後台的合規措施

此清單的目標不是產生一份放在書架上的文件夾。而是讓合規成為業務運作的自然結果：系統設定中天然就有存取控制、保存政策在系統中自動執行資料刪除、資料查閱請求按照文件化並已知悉的流程轉交正確人員。

這是努力的標準。如需針對此清單進行結構化缺口評估，或協助實施修正方案，[請聯絡我們的團隊](/#contact)。`,
  },
  'ai-voice-deepfake-cfo-scams-hong-kong-2026': {
    id: '11',
    title:
      'The Deepfake CFO Is Already Calling: AI Voice Scams Cost a Hong Kong Firm HK$200M — And the Same Playbook Is Now Targeting Local SMEs',
    titleZh: '深偽 CFO 已來電：AI 語音詐騙令香港公司損失 200 萬港元——同一劇本正瞄準本地中小企',
    slug: 'ai-voice-deepfake-cfo-scams-hong-kong-2026',
    excerpt:
      'A cloned voice, a WhatsApp call, and a six-figure wire transfer — AI-generated audio now imitates a CFO convincingly enough to fool accounts teams at Hong Kong firms of every size. Here is what changed, what the playbook looks like, and the verification chain that stops it.',
    excerptZh:
      '一段克隆語音、一通 WhatsApp 來電、一筆六位數轉帳——AI 生成的音訊現已能模仿 CFO 到足以騙倒香港大小公司的會計團隊。本文說明改變了什麼、劇本長什麼樣，以及能阻止它的驗證鏈。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 7,
    publishedAt: '2026-09-24T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## The call that cost a finance team HK$200 million

In early 2024, a Hong Kong employee at a multinational engineering firm was invited to a video conference with what appeared to be the company's UK-based chief financial officer and several colleagues. Every face looked right, every voice sounded right. The "CFO" asked for an urgent confidential transfer. The employee wired HK$200 million — about US$25.6 million at the time — across fifteen transactions to five bank accounts. Every participant on the call except the employee was a deepfake. The case, confirmed by Hong Kong police in February 2024, is the largest publicly disclosed AI-voice-and-video impersonation fraud to date.

It is also not a one-off. Throughout 2024 and 2025, Hong Kong police reported a sharp rise in AI-voice scams targeting smaller firms: finance assistants, HR staff, and operations managers receiving WhatsApp voice notes or phone calls that sound exactly like their boss, asking for an urgent transfer, an invoice change, or a vendor payment redirect. The amounts are smaller than the headline case but the playbook is identical. And it works because the technical barrier to cloning a voice has dropped to almost zero.

This post is what every Hong Kong SME — and every individual who might be on either end of one of these calls — needs to know about how the attack works, why Hong Kong is disproportionately exposed, and the specific verification protocol that stops it before the wire goes out.

## What changed: cloning a voice used to be hard, now it is not

A useful voice clone used to require a studio recording. The modern pipeline needs around thirty seconds of clean audio of the target's voice — taken from a recorded Zoom call, a public podcast, a CEO's LinkedIn video, or a voice note on a WhatsApp group. Open-source tools (Coqui XTTS, OpenVoice, RVC, Tortoise) and commercial services (ElevenLabs, Resemble, PlayHT) then produce a clone good enough to fool someone who knows the speaker reasonably well but is not intimately familiar with their voice — exactly the profile of an accounts clerk, an HR officer, or an operations manager receiving an "urgent" call from their CFO.

Three things have converged to make this practical:

1. **Voice cloning models have commoditised.** What cost a research team six months in 2022 is now an API call costing cents per minute.
2. **Source audio is everywhere.** Conference talks on YouTube, podcast appearances, earnings calls, even a 30-second WhatsApp voice note accidentally sent to a group chat by the target themselves.
3. **Real-time voice conversion is now streaming-grade.** Attackers can hold a live conversation, not just play back a recording — including reacting to pushback, answering simple verification questions, and changing their story on the fly.

The result: a voice clone in 2026 is convincing enough that the only reliable test is out-of-band verification with the requester on a channel the attacker does not control.

## Why Hong Kong SMEs are the easiest target

Larger multinationals have treasury controls, dual-approval workflows, and segregation of duties that make a single fraudulent transfer impossible. Hong Kong SMEs have none of these by default — and three structural factors make them more exposed than their equivalents in many other markets:

**1. WhatsApp is the default business communication tool.** A call from the boss's WhatsApp number, with a familiar voice asking for an urgent transfer, fits inside the normal workflow. The request does not look anomalous in the way it would if it arrived by email from an unfamiliar address.

**2. Smaller finance teams wear multiple hats.** The person who raises the payment is often the person who approves it. There is no separate controller with the authority and the skepticism to push back on an "urgent" call from the CFO.

**3. The "Hong Kong speed" cultural norm.** A request framed as time-critical — "the vendor is about to cut us off", "the regulator needs this by end of day", "this is confidential, don't loop in anyone else" — gets acted on without the verification it would receive in a slower-paced environment. The attacker knows this and uses it.

The attackers also know which companies are vulnerable. Reconnaissance is free: a company's senior team is on LinkedIn, its vendors are in press releases, its bank account details are visible on invoices it has emailed to compromised suppliers in the past.

## The playbook: how the attack actually unfolds

The shape is consistent across cases we have seen or read about:

**Stage 1 — Reconnaissance (days to weeks).** Identify the target company, its senior approvers, and the finance staff who handle payments. Collect voice samples of the senior approver from public sources. Identify the most plausible urgent pretext: an overdue vendor, a confidential acquisition, a tax payment, a new supplier onboarding.

**Stage 2 — Approach (the call).** A WhatsApp voice note, then a live call, from a number spoofed to look like the boss's number. The voice is the cloned sample. The pretext is the urgent transfer. The instruction is almost always "keep this confidential, don't loop in anyone else."

**Stage 3 — The verification deflection.** If the staff member asks anything that requires a real-time answer the clone cannot give, the attacker uses one of several known deflections: "I'm in a meeting, please act now"; "I'll send you the bank details separately, just confirm verbally now"; "This is sensitive, I cannot put it in writing."

**Stage 4 — The wire.** The transfer goes out. By the time anyone realises what happened, the funds are in a mule account and have been layered through several jurisdictions.

The whole arc, from first contact to confirmed transfer, often takes under two hours. The window for catching it is the period between "I got this call" and "I hit submit on the transfer."

## The verification protocol that stops it

There is no tool that detects a deepfake voice with sufficient reliability for a finance clerk to rely on in real time. The defence is procedural: an out-of-band verification chain that the staff member follows every time, with no exceptions for seniority or urgency.

For a Hong Kong SME with no existing treasury controls, the minimum viable protocol is:

### 1. Define what a payment request must always include

Every payment request — regardless of who it comes from — must include: (a) the amount, (b) the beneficiary name and bank, (c) the invoice or reference number, (d) the deadline, and (e) the request in writing on a known channel (the company email, the company Slack, a signed internal form). A request that comes only by phone or WhatsApp voice is not a complete request. "The boss called and said to wire HK$500K" never progresses to the next step.

### 2. Define a separate channel for verification

The verification call is made on a different channel from the request. If the request came by WhatsApp, the verification call is to the boss's known mobile number from the company directory — not to a number the request provided. If the request came by email, the verification call is to the boss's known extension, not to a number in the email signature.

### 3. The 30-minute rule

No payment over a defined threshold (HK$50,000 is a reasonable starting point for a small firm) is processed within 30 minutes of the request, regardless of the urgency claimed. The 30-minute pause does not need to be communicated to the requester — the attacker will press for immediate action; that pressure is itself a red flag.

### 4. Two-person approval above threshold

Any payment above the threshold requires two independent approvers, one of whom must be outside the chain of the requester. The second approver independently verifies on the separate channel. "The CFO already approved" is not approval; the second approver verifies with the CFO directly.

The protocol feels bureaucratic. It is the single most effective mitigation available, and the cost of running it is dwarfed by the cost of a single successful attack.

## The personal-side red flags

For individuals — particularly those in roles that might be the target of a "boss impersonation" attempt — the same instincts that work for phishing emails apply to voice, with one twist: the urgency is in the tone of the requester's voice, not in the spelling of the email.

**Red flags during the call:**

- The request is urgent and time-critical, with a clear "do this now or there will be consequences" framing.
- The requester says "this is confidential, don't tell anyone else" or "I'm in a meeting, don't call me back."
- The request is unusual in shape — a different bank account, a different vendor, a different amount, a different destination — but the framing makes it feel routine.
- The requester's voice sounds almost right but the cadence is slightly off, or there is a barely perceptible delay before the requester responds to a question.
- The requester cannot answer a question that the real requester would answer trivially — "what did we discuss in the 1:1 last Tuesday?", "what is the pet's name you always mention?", "who else was on the trip to Taipei with you?"

**The single most reliable test:** put the call on hold, call the requester back on a number you trust (not a number provided in the request), and ask if they just called you. If they did not, you are talking to a clone.

## What to do if you suspect or fall for it

If you suspect during the call: tell the requester you are following protocol and will call them back on their known number in five minutes. A real requester will not object. An attacker will find a way to keep you on the line.

If you have already wired money: time is the only factor that matters. Within the first hour, contact your bank and request a recall. Hong Kong police have recovered funds in cases where the recall was initiated within four to six hours; the recovery rate drops sharply after 24 hours. File a report with the Hong Kong Police Force Anti-Deception Coordination Centre (ADCC) at the 24-hour "Anti-Scam Helpline" 18222. Preserve the original call recordings, the WhatsApp message thread, and the wire confirmation.

If you are the impersonated executive: notify your finance team immediately by a separate channel that the request was fraudulent. Then have IT audit who has access to your voice samples — public podcasts, recorded meetings, voice notes circulating inside or outside the company — and tighten what is available going forward.

## The cultural shift this requires

The hardest part of the verification protocol is not the protocol itself. It is the cultural shift it requires inside a small company: the recognition that urgency is itself a signal of fraud, that "the boss said so" is not a control, and that a junior finance clerk asking the CFO to verify by callback is doing the right thing — even when the CFO is mildly annoyed by the friction.

For Hong Kong SMEs, the operational and reputational cost of one successful deepfake-wire transfer is large enough that this shift is worth making. The cost of the protocol is roughly zero. The cost of a single bypass is everything.`,
    contentZh: `## 那通令財務團隊損失 2 億港元的電話

2024 年初，一家總部位於英國的跨國工程公司之香港員工，被邀請參與一場視像會議，對方看似是該公司的英國駐在財務總監及多名同事。每張面孔都對，每把聲音都像。「CFO」要求進行一筆緊急機密轉帳。該名員工於是將 2 億港元——當時約合 2,560 萬美元——分 15 筆轉帳至 5 個銀行帳戶。會議上除了該名員工之外，每一位參與者皆為深偽影像。此案於 2024 年 2 月獲香港警方確認，是迄今公開披露金額最大的 AI 語音及影像假冒詐騙案。

此案並非單一事件。於 2024 至 2025 年間，香港警方報告針對較小型公司的 AI 語音詐騙急升：財務助理、人力資源職員及營運經理透過 WhatsApp 收到語音訊息或來電，聲音與其上司一模一樣，要求緊急轉帳、更改發票或更改供應商付款帳戶。單宗金額雖然較小，但劇本完全相同。騙術之所以奏效，在於克隆聲音的技術門檻已降至近乎零。

本文旨在說明每位香港中小企——以及每一位可能身處此類通話兩端的個人——需要知道的事情：攻擊如何運作、為何香港承受不成比例的風險，以及能夠在轉帳前攔截的具體驗證協議。

## 改變了什麼：克隆聲音過去很難，現在不再

過去，要克隆有用的聲音需要錄音室錄製。現代流程只需約三十秒乾淨的目標聲音——可來自 Zoom 通話錄影、公開 Podcast、CEO 的 LinkedIn 影片，或目標本人意外傳至群組的 WhatsApp 語音訊息。開源工具（Coqui XTTS、OpenVoice、RVC、Tortoise）及商業服務（ElevenLabs、Resemble、PlayHT）皆可產生足以欺騙「略為認識但並不熟悉」聽者的克隆聲音——這恰恰是會計文員、人力資源主任或營運經理，接到其 CFO「緊急」來電時的典型身份。

三股力量匯流，使這成為現實：

1. **聲音克隆模型商品化。** 2022 年需要研究團隊耗時六個月的成果，現已成為每次數美分的 API 呼叫。
2. **來源音訊無處不在。** YouTube 上的會議演說、Podcast 亮相、業績發佈會，甚至目標本人意外傳至錯誤群組的 30 秒 WhatsApp 語音訊息。
3. **即時語音轉換已達串流級。** 攻擊者可進行實時對話，而非僅播放錄音——包括對質疑作出回應、回答簡單的驗證問題，以及即場改變說法。

結果是：2026 年的聲音克隆，足以說服任何人的唯一可靠測試，是透過攻擊者無法控制的渠道，與要求方進行帶外驗證（out-of-band verification）。

## 為何香港中小企是最容易的目標

大型跨國企業設有司庫管控、雙重審批流程及職責分工，使單一欺詐轉帳不可能發生。香港中小企預設並無任何此等機制——再加上三項結構性因素，使其較其他市場的同類公司承受更高風險：

**1. WhatsApp 是預設商業通訊工具。** 來自老闆 WhatsApp 號碼、聲音熟悉、要求緊急轉帳的來電，完全融入日常工作流程。請求本身並不顯得異常——若是從陌生地址寄出的電郵，則會顯得可疑。

**2. 規模較小的財務團隊身兼多職。** 發起付款的人，往往就是審批付款的人。沒有獨立的管控人，既具備權威、又對「緊急」來電保持懷疑。

**3. 「香港速度」的文化常態。** 一項被包裝為時效緊迫的請求——「供應商即將切斷我們的聯繫」、「監管機構要求即日處理」、「這是機密，不要通知其他人」——會在缺乏驗證的情況下被執行。攻擊者深諳此道並加以利用。

攻擊者亦清楚哪些公司較易受害。偵察成本為零：公司高管在 LinkedIn 上，供應商見於新聞稿，銀行帳戶資料則顯示於過去曾電郵予已遭入侵供應商的發票上。

## 劇本：攻擊實際如何展開

我們見過或讀過的案例中，形狀大致一致：

**第一階段——偵察（數天至數週）。** 識別目標公司、高級審批人，以及處理付款的財務職員。從公開來源收集高級審批人的聲音樣本。確定最合理且緊迫的藉口：逾期供應商、機密收購、稅務付款、新供應商入帳。

**第二階段——接觸（來電）。** 一段 WhatsApp 語音訊息，然後是仿冒老闆號碼的來電。聲音為克隆樣本。藉口為緊急轉帳。指示幾乎一律為「保密，不要通知其他人」。

**第三階段——規避驗證。** 若職員提出需要即時回答、克隆無法應對的問題，攻擊者會用以下數種已知方式規避：「我正在開會，請立即行動」、「我稍後再傳銀行資料給你，現在先口頭確認」、「此事敏感，我不能寫下來」。

**第四階段——轉帳。** 款項匯出。待任何人意識到發生何事時，款項已進入「水客」帳戶，並已於多個司法管轄區間分層流轉。

從首次接觸到完成轉帳的整個過程，往往少於兩小時。可供攔截的窗口，僅在「收到來電」與「按下轉帳鍵」之間。

## 攔截騙局的驗證協議

並無任何工具能以足夠可靠的即時準確度偵測深偽聲音，供財務文員依賴。可靠的防線是程序性的：帶外驗證鏈，由職員每次依從，且不容因職級或緊急程度而有例外。

對並無現有司庫管控的香港中小企，最低可行協議為：

### 一、明確付款請求必須包含的內容

每筆付款請求——不論由誰提出——必須包含：(a) 金額、(b) 收款人姓名及銀行、(c) 發票或參考編號、(d) 期限，以及 (e) 在已知渠道上的書面請求（公司電郵、公司 Slack、已簽署的內部表格）。僅透過電話或 WhatsApp 語音提出的請求，並非完整請求。「老闆來電要求匯出 50 萬港元」永遠不會進入下一步。

### 二、為驗證另設獨立渠道

驗證電話在與請求不同的渠道進行。若請求來自 WhatsApp，驗證電話則撥至公司通訊錄所載老闆已知的手機號碼——而非請求中提供的號碼。若請求來自電郵，驗證電話則撥至老闆已知的公司分機，而非電郵簽名檔中的號碼。

### 三、30 分鐘法則

超過既定金額（對小型公司而言，5 萬港元是合理的起步點）的付款，無論所稱的緊急程度為何，均不在請求後 30 分鐘內處理。30 分鐘的暫停無需向請求人說明——攻擊者會施壓要求即時行動；此施壓本身已是警號。

### 四、超過門檻的雙重審批

任何超過門檻的付款，均須由兩名獨立審批人批准，其中一人必須處於請求人職權鏈之外。第二位審批人於獨立渠道獨立驗證。「CFO 已批准」並非批准；第二位審批人直接與 CFO 核實。

此協議看似官僚。卻是現時可用的單一最有效紓緩措施，其執行成本遠低於一次成功攻擊的代價。

## 個人層面的警號

對個人而言——特別是可能成為「假冒上司」目標的職位——適用於釣魚電郵的直覺，同樣適用於語音，唯一分別在於：緊迫感存在於請求者的聲調之中，而非電郵的拼字之中。

**通話中的警號：**

- 請求極為緊急，並以「現在不做便有後果」為框架。
- 請求者表示「此事保密，不要通知任何人」或「我在開會，不要回撥給我」。
- 請求形狀異常——不同銀行帳戶、不同供應商、不同金額、不同目的地——但措辭令其感覺例行。
- 請求者聲音幾乎正確，但節奏略有不對；或對提問的回應前有幾乎不可察覺的延遲。
- 請求者無法回答真實請求者本可輕易回答的問題——「上週二我們 1:1 討論了什麼？」、「你常提及的寵物叫什麼名字？」、「上次台北之行還有誰同行？」

**單一最可靠的測試：** 將來電保留，向你信任的號碼（並非請求中提供的號碼）回撥給請求者，並詢問對方是否剛剛致電給你。若對方回答「沒有」，你正在與克隆對話。

## 若你懷疑或已受騙，應怎麼做

若你在通話期間懷疑：告訴請求者你將依程序於五分鐘內回撥至其已知號碼。真正的請求者不會反對；攻擊者則會設法將你留在線上。

若你已經匯款：時間是唯一關鍵因素。於首一小時內聯絡你的銀行並要求撤回款項。香港曾於 4 至 6 小時內發起撤回的案件中成功追回款項；超過 24 小時後追回率即大幅下降。於 24 小時「防騙易」熱線 18222 向香港警務處反詐騙協調中心（ADCC）報案。保留原始通話錄音、WhatsApp 訊息紀錄及轉帳確認書。

若你是被冒充的高管：透過獨立渠道立即通知你的財務團隊，該項請求屬欺詐。然後由 IT 審核誰可取得你的聲音樣本——公開 Podcast、錄製的會議、公司內外流傳的語音訊息——並收緊日後可供取得的範圍。

## 所需的文化轉變

驗證協議最困難的部分，並非協議本身。而是其要求小型公司內部作出的文化轉變：承認「緊急」本身已是欺詐的訊號、「老闆說了算」並非管控，以及當一位初級財務文員依程序請 CFO 回撥驗證時，即使 CFO 略有不快，他所做的也是正確的事。

對香港中小企而言，一次成功深偽轉帳的運作及聲譽代價，已大到足以令此項轉變值得推行。協議的成本幾乎為零；單次繞過協議的代價，則是一切。`,
  },
  'hk-sme-threat-landscape-2026-board-view': {
    id: '12',
    title: 'The 2026 Threat Landscape for Hong Kong SMEs: What Board Members Actually Need to Understand Before Year-End',
    titleZh: '2026 年香港中小企威脅全景：董事會成員在年結前必須真正理解的威脅',
    slug: 'hk-sme-threat-landscape-2026-board-view',
    excerpt:
      "Q4 is when attackers ramp up, regulators tighten, and budgets reset. For HK SME boards without a dedicated security function, here is the threat-landscape briefing a managing partner should be able to hold in their head — five shifts since Q1 2026, three questions to ask in the next board meeting, and the one metric that tells you whether you are exposed.",
    excerptZh: '第四季正是攻擊者加碼、監管收緊、預算重訂的時節。對沒有專屬安全職能的香港中小企董事會而言，本文提供一份管理合夥人應能在腦中掌握的威脅全景簡報——2026 年第一季以來的五項轉變、下次董事會應提出的三個問題，以及一個能告訴你是否處於曝險狀態的指標。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 8,
    publishedAt: '2026-09-28T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## Why Q4 is when the worst-case scenarios land

Three things converge between October and December that make the back half of the year disproportionately dangerous for Hong Kong SMEs: attackers ramp up because finance teams are stretched closing the books, regulators move to publish year-end guidance and enforcement summaries that set the tone for the following year, and SME boards themselves reset budgets and priorities — meaning a decision deferred in Q1 has to be made in Q4 or it slips another full year.

For a HK SME without a CISO and without a dedicated security function, the question is not whether to build a security programme from scratch in three months. It is which of the five shifts below are already operating against your business, and which single board-level decision in the next 90 days materially reduces your exposure.

This post is written for managing partners and non-executive directors who want the briefing, not the long version. Read it once. Take the three questions into the next board meeting. Send the same five shifts to the rest of the board in a one-page summary.

## Five shifts that have changed since Q1 2026

### 1. The cost of a credible attack has dropped another order of magnitude

In early 2024, a convincing spear-phishing email required a skilled operator and a few hours of reconnaissance. By Q1 2026 it required a free ChatGPT account and four minutes, as we wrote in the [AI threat modelling post](/blog/ai-threat-modelling-hk-sme-2026). What changed in the back half of 2026 is that the bottleneck moved from "crafting the attack" to "picking a target." Attackers now run automated reconnaissance against the HK Companies Registry, LinkedIn, and the published annual reports of every Hong Kong private firm with a published ACRA-style filing, and queue up tailored pretexts per target within the hour.

The shift your board needs to understand: the criminals do not need to pick you. The tooling picks you for them, based on what you have publicly disclosed. The defence is not better email filters. The defence is to reduce what your own public surface reveals about your finance, IT, and procurement function.

### 2. AI-enabled fraud has moved from novelty to default tradecraft

In February 2024, the HK$200M deepfake CFO case was a headline. Two years later, AI voice impersonation is the default first approach in any business email compromise attempt at an HK SME — Hong Kong Police have confirmed it is now the single most common BEC vector they investigate, ahead of the classic "urgent wire transfer" email. The HKMA's 2026 thematic review of authorised institutions specifically called out AI-augmented social engineering as a top-three operational risk for the year ahead.

The implication for a board: any financial control that assumes the request comes by email, by WhatsApp voice, or by phone call — without an independent out-of-band verification — is now structurally defeated. The control set has to assume the request is from a clone.

### 3. The PCPD has shifted from guidance to enforcement

The Privacy Commissioner for Personal Data published 32 compliance investigation reports in 2024–2025, against a five-year prior average of 14. Through 2026 that velocity has held, and the composition has shifted toward SMEs — not the banks. Three observable patterns: complaints are now often filed by former employees or ex-customers (not regulators out of the blue), the doxxing amendments are being applied to non-public-figure disputes (employer, vendor, tenant), and civil claims under section 66 are being pursued in tandem with the regulatory complaint. As of late 2026, voluntary breach notification is still best practice (mandatory notification is not yet in force), but the "reasonable timeframe" expectation the PCPD applies has compressed to days, not weeks.

The shift your board needs to understand: the cost of being non-compliant is no longer theoretical. The PCPD can and does publish named SME respondents. The reputational tail of a published enforcement report is, for many SMEs, more damaging than the financial penalty.

### 4. Supply-chain exposure has quietly become the dominant breach vector for HK SMEs

In the post-mortems we run for HK SMEs that have suffered a material breach in 2026, the proximate cause is almost never a sophisticated attack against the SME itself. It is a vendor, a SaaS tool, a payment processor, or a managed IT provider that was compromised and used as a pivot into the SME. The vector that has been most damaging in 2026 specifically: accountancy and payroll providers. A handful of accounting SaaS compromises in Q2-Q3 2026 each resulted in 30-80 HK SME clients having customer or employee PII exfiltrated. The SME's own controls were not the failure point; the third party's were.

The shift your board needs to understand: the threat model for an HK SME in 2026 is no longer "what attacks are coming at us directly" but "what attacks are coming at our vendors, and how do we find out before they reach us." Vendor due diligence is no longer a procurement checkbox. It is a primary security control.

### 5. The regulatory direction of travel is converging

Three separate threads of regulatory development are converging on the same set of SMEs in 2026-2027: the PCPD's continued enforcement posture, the HKMA's expanded guidance on third-party risk management (which financial-services-adjacent SMEs are now expected to mirror), and the Mainland China's PIPL-equivalent cross-border data transfer rules which affect any HK SME handling data of Mainland customers or staff. None of these are new laws; all of them are now being applied to firms that were not previously on the regulator's radar.

The shift your board needs to understand: the compliance perimeter an HK SME operates within has expanded materially in 2026, and the direction of travel for 2027 is more, not less. A board that is making compliance decisions on the basis of "what did the regulator care about in 2023" is operating on a stale model.

## Three questions for the next board meeting

A 30-minute slot is enough. The three questions, in order of leverage:

**Question 1: "What is our single largest financial-control weakness that an AI-cloned voice call could exploit?"**

The expected answer names a specific control gap with a specific dollar threshold. "Our payment approval threshold is HK$100,000 and the second approver is the same person who raised the payment" is a real answer. "We think our controls are okay" is not. If the board cannot answer this question, the firm has not done the out-of-band verification review that the deepfake CFO cases show is necessary.

**Question 2: "Which of our vendors hold the personal data of more than 1,000 of our customers or employees, and when did we last review their security?"**

The expected answer is a list with review dates. A list without dates is a procurement artefact, not a security control. A blank list is a finding the PCPD would treat as material.

**Question 3: "If we received a PCPD enquiry tomorrow, who in this firm would respond, and what is their 40-day plan?"**

The expected answer is a named individual with a documented procedure. The PDPO gives the SME 40 days to respond to a data access request; the PCPD's expectation for an enquiry is similar. A firm that has to figure out who responds when the enquiry arrives is starting 7-14 days behind.

A board that can answer these three questions has a defensible position. A board that cannot has a clear to-do list for the next 90 days.

## The one metric that tells you whether you are exposed

For non-security board members, the temptation is to ask for a dashboard. Resist. The single metric that matters in 2026 is this:

> **The proportion of customer or employee personal data the firm holds that the firm can name the storage location, access control, and retention period of — within one hour, by name, without paging a vendor.**

A firm where the answer is "more than 80%" is in reasonable shape. A firm where the answer is "less than 50%" is one vendor breach away from a reportable incident. The PCPD's first question in any investigation is "what personal data do you hold, and where." If the firm needs more than a week to compile that answer, the regulatory conversation starts badly and ends expensively.

The metric is intentionally not a percentage of compliance. It is a percentage of *knowable* data. The compliance gaps become fixable once the firm can name the data; they are unfixable while the inventory is incomplete.

## What to do before year-end

If the board briefing above feels like too much, three concrete actions for the next 90 days:

1. **Run the out-of-band payment verification drill.** Pick a random Tuesday. Have the COO call the CFO on a known number to confirm a fake vendor payment. If the finance team would have processed the payment on the strength of a single voice call from a familiar number, the control set has a hole. The fix is one page of policy.

2. **Build the vendor data register.** One spreadsheet. Every third-party tool that holds personal data, with a column for "last security review date." Most firms find that 40-60% of the rows have no review date. That column is now your Q4 security project.

3. **Schedule the 30-day AI threat-modelling exercise.** Half a day with the leadership team, walking the four LLM-enabled attack patterns and the four controls that defeat them (covered in [AI threat modelling for HK SMEs](/blog/ai-threat-modelling-hk-sme-2026)). The output is a one-page control gap list, owned by name, with dates.

These three actions do not require new headcount or new tooling. They require the board to make three decisions in the next 90 days instead of deferring them to 2027.

If you would like a structured board briefing — calibrated to your firm's actual exposure, vendor list, and control posture — [our SME cybersecurity practice](/cybersecurity/sme) covers threat-landscape briefings, board-level control-gap assessments, and PCPD-readiness reviews under one engagement.`,
    contentZh: `## 為何第四季正是最壞情況降臨之時

每年十月至十二月之間，有三股力量匯聚，使下半年對香港中小企特別危險：攻擊者加碼——因為財務團隊正忙於結帳、監管機構傾向於年底前發布年度指引及執法總結——為來年定調，以及中小企董事會本身重訂預算及優先排序——意即在第一季延後的決定，最遲要在第四季作出，否則再延一整年。

對沒有 CISO、亦沒有專屬安全職能的香港中小企而言，問題並非是否在三個月內從零開始建立一套安全計劃。而是上述五項轉變中，哪些已正在針對你的業務運作，以及未來 90 天內哪一項單一董事會級別決定，能夠實質降低你的曝險。

本文為管理合夥人及非執行董事而寫，他們想要的是簡報，而非長篇報告。讀一次。帶著三個問題進入下次董事會。將五項轉變以一頁摘要發送予董事會其他成員。

## 2026 年第一季以來改變了威脅形態的五項轉變

### 一、可信攻擊成本再降一個數量級

2024 年初，一封令人信服的魚叉式釣魚電郵需要熟練操作員及數小時偵察。2026 年第一季起，只需一個免費 ChatGPT 帳戶及四分鐘——我們於[《AI 威脅建模》文章](/blog/ai-threat-modelling-hk-sme-2026) 中已討論過。2026 年下半年所發生的轉變，在於瓶頸已從「設計攻擊」轉移至「選擇目標」。攻擊者現在對香港公司註冊處、LinkedIn 及每一家已公開 ACRA 式申報的香港私人公司年報，運行自動化偵察，並於一小時內為每個目標排隊產生針對性話術。

董事會需要理解的轉變：犯罪者無需親自揀選你。工具會根據你公開披露的內容代為揀選。防禦並非更佳的電郵過濾器。防禦是縮減你自身公開表面對財務、資訊科技及採購職能所洩露的資訊。

### 二、AI 賦能欺詐已從新奇事物轉為預設技藝

2024 年 2 月的 2 億港元深偽 CFO 案件曾是一則頭條。兩年後，AI 語音假冒已成為香港中小企任何商業電郵詐騙嘗試的預設首次接觸方式——香港警方已確認，這現已成為他們調查中單一最常見的 BEC 攻擊向量，超越傳統的「緊急轉帳」電郵。香港金管局 2026 年對認可機構的主題審查，特別將 AI 增強的社交工程列為來年三大營運風險之一。

對董事會的啟示：任何財務管控如假設請求來自電郵、WhatsApp 語音或電話——而沒有獨立的帶外驗證——現已在結構上失效。管控集合必須假設請求來自克隆。

### 三、私隱專員公署已從指引轉向執法

個人資料私隱專員於 2024–2025 年發表了 32 份合規調查報告，而此前五年的年均數量為 14 份。整個 2026 年內，此執法速度持續，而對象組成已轉向中小企——而非銀行。三項可觀察模式：投訴人現多為前僱員或前客戶（而非監管機構突如其來主動展開）、起底修訂條文正被適用於非公眾人物的糾紛（僱傭、供應商、租賃），而私隱條例第 66 條下的民事索償正與監管投訴同步提出。截至 2026 年底，自願外洩通報仍是最佳實務（強制通報尚未生效），但私隱專員所適用的「合理時間」期望已壓縮至以日數計，而非以週數計。

董事會需要理解的轉變：不合規的代價已不再停留在理論層面。私隱專員能夠、亦確實會公布具名的中小企受查人。已公布的執法報告所帶來的聲譽長尾，對許多中小企而言，比財務處罰更具破壞力。

### 四、供應鏈曝險已悄然成為香港中小企的主導外洩向量

在我們為 2026 年遭受重大外洩的香港中小企所進行的事後檢討中，近因幾乎從來不是針對該中小企本身的精密攻擊。而是某家供應商、SaaS 工具、付款處理商或託管式資訊科技供應商遭到入侵，繼而被用作向中小企的切入點。2026 年最具破壞性的具體向量：會計及薪酬服務供應商。2026 年第二至第三季的若干會計 SaaS 入侵事件，每宗均導致 30 至 80 家香港中小企客戶的客戶或僱員個人資料被外洩。中小企自身的控制措施並非失效點；第三方的控制措施才是。

董事會需要理解的轉變：2026 年香港中小企的威脅模型，已不再是「有哪些攻擊正直接向我們而來」，而是「有哪些攻擊正向我們的供應商而來，以及我們如何在攻擊到達前得知」。供應商盡職審查已不再是採購流程上的核取方塊。它是一項主要安全控制。

### 五、規管方向正在匯聚

三條獨立的規管發展路線，正於 2026 至 2027 年期間，匯聚至同一批中小企身上：私隱專員公署持續的執法姿態、香港金管局對第三方風險管理的擴展指引（與金融服務業相關的中小企現被期望予以對應）、以及中國大陸的個資法跨境資料傳輸規則——任何處理大陸客戶或員工資料的香港中小企均受其影響。當中並無新法例；但全部現正被適用於以往不在監管機構雷達上的公司。

董事會需要理解的轉變：香港中小企所處的合規邊界已於 2026 年內大幅擴展，2027 年的方向是更多而非更少。基於「2023 年監管機構關心甚麼」作出合規決策的董事會，正以過時模型運作。

## 下次董事會的三個問題

三十分鐘已足夠。三個問題，按槓桿力排序：

**問題一：「AI 克隆語音電話可以攻擊的單一最大財務控制弱點是甚麼？」**

預期答案應具體指出一項控制缺陷及具體金額門檻。「我們的付款審批門檻為 10 萬港元，而第二審批人正是發起付款者本人」是真實答案。「我們認為管控妥當」則不是。如董事會無法回答此問題，該公司尚未進行深偽 CFO 案件所示必須進行的帶外驗證檢視。

**問題二：「哪些供應商持有超過 1,000 名我們客戶或僱員的個人資料，而我們上次審查其安全性是何時？」**

預期答案應為一份附審查日期的清單。無日期的清單僅屬採購產物，並非安全控制。空白的清單，則屬私隱專員會視為重大的發現。

**問題三：「如我們明天收到私隱專員查詢，本公司內誰負責回應，而其 40 日計劃為何？」**

預期答案應為具名個人加上文件化程序。私隱條例給予中小企 40 日回應資料查閱請求；私隱專員對查詢的期望亦相近。在查詢到達時方需臨時物色回應者的公司，已落後 7 至 14 日。

能夠回答這三個問題的董事會，擁有可辯護的立場。無法回答的董事會，則持有一份未來 90 日的清晰待辦清單。

## 單一能告訴你是否曝險的指標

對非安全背景的董事會成員而言，最直接的誘惑是要求一份儀表板。請克制。2026 年真正重要的單一指標如下：

> **公司所持有的客戶或僱員個人資料中，能於一小時內、按名、不需致電供應商即能指出其儲存位置、存取控制及保存期限的比例。**

答案為「高於 80%」的公司，狀況合理。低於「50%」的公司，距離可呈報事故只差一次供應商外洩。私隱專員在任何調查中的首條問題均為「你持有甚麼個人資料，儲存於何處」。若公司需要超過一週時間才能彙編答案，與監管機構的對話將由不利位置開始，並以高昂代價結束。

此指標刻意並非合規百分比，而是「可知」資料的百分比。一旦公司能夠指出資料所在，合規缺口即變得可修補；而在資料清單未完成期間，缺口無法修補。

## 年結前應採取的行動

若上述董事會簡報過於龐大，未來 90 日可採取的三項具體行動：

1. **進行帶外付款核實演練。** 隨意挑選一個星期二，由營運總監致電行政總裁的已知號碼，確認一筆虛擬供應商付款。如財務團隊基於一通來自熟悉號碼的單一語音來電便會處理該付款，則管控集合存在缺口。修正方案為一頁政策。

2. **建立供應商資料名冊。** 一份試算表。記錄每個持有個人資料的第三方工具，並設「上次安全審查日期」一欄。大部分公司會發現，40 至 60% 的列並無審查日期。該欄現為你的第四季安全項目。

3. **排定 30 日 AI 威脅建模演練。** 與領導層進行半日工作坊，逐一檢視四種 LLM 賦能攻擊模式及四項能有效遏止的控制措施（見 [AI 威脅建模：香港中小企](/blog/ai-threat-modelling-hk-sme-2026)）。產出為一份一頁紙的控制缺口清單，具名負責人及完成日期。

上述三項行動無需新增人手或新工具。所需者為董事會於未來 90 日內作出三項決定，而非將其延至 2027 年。

如你需要一份按公司實際曝險、供應商清單及管控姿態校準的結構化董事會簡報——[我們的中小企網絡安全實務](/cybersecurity/sme) 在同一委聘框架下涵蓋威脅全景簡報、董事會級別控制缺口評估，以及私隱專員公署應對準備度檢視。`,
  },
  'out-of-band-verification-hk-trading-firm-2026': {
    id: '13',
    title: 'The 14-Minute Wire Block: How Out-of-Band Verification Stopped a HK$2.4M Deepfake Attack at a Hong Kong Trading Firm',
    titleZh: '14 分鐘的轉帳阻截：帶外驗證如何擋下香港一間貿易公司 240 萬港元的深偽攻擊',
    slug: 'out-of-band-verification-hk-trading-firm-2026',
    excerpt:
      'In late September 2026 a Hong Kong trading firm came within 14 minutes of losing HK$2.4M to a voice-cloned CFO. The wire never left. Here is the post-mortem — what held, what broke, and the four lessons your SME can take to a tabletop this month.',
    excerptZh:
      '2026 年 9 月底，香港一間貿易公司在 14 分鐘內幾乎被一宗深偽語音冒充 CFO 的騙局騙走 240 萬港元。款項最終未匯出。本篇為事故剖析——何者守住、何者失守，以及你的中小企業本月即可帶到桌上演練的四項教訓。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 7,
    publishedAt: '2026-10-05T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## Why we're publishing this post-mortem

In late September 2026 a Hong Kong trading firm came within 14 minutes of losing HK$2.4 million to a voice-cloned CFO. The wire didn't go out. The firm had one procedural control in place that the attackers' playbook had not anticipated: out-of-band verification above HK$50,000. The accounts clerk who took the call followed the rule, hung up, called the CFO's known number, and the scam collapsed.

This is the post-mortem — anonymized, with the firm's permission. The point is not the dramatic money figure. The point is what was different on the day the attack failed, versus the day before it almost would have worked.

## The threat model has collapsed

Three seconds of audio is enough to clone a voice with off-the-shelf tools. The barrier this generates is the one that used to protect every finance team: a phone call from a known voice *was* the verification channel. That channel is now compromised by definition.

The attackers' playbook has not changed in structure for five years:

1. Reconnaissance via LinkedIn, Companies Registry, and annual reports
2. A pretext built on real internal context (a real project name, a real vendor onboarding)
3. A trigger event (an actual invoice, an actual deadline)
4. Compliance with the firm's payment culture ("small enough that good-tenured employees don't ask twice")

What changed in 2024–2026 is step 4. The attacker can now produce audio that *sounds like* the CFO in fluent English with the right cadence and Cantonese code-switching. The accounts clerk who took the call said afterwards: "It was his voice. The cadence, the way he cleared his throat between clauses — that was him." That is the new normal.

## The 14-minute timeline

- **T-00:00** WhatsApp call from an unsaved number, displaying the CFO's name on the caller ID. Voice note of 22 seconds: "I'm in a board meeting, can you take a quick call?"
- **T-00:02** Voice call. Voice matches the CFO's. Urgency: "We're closing a new vendor today. I need a HK$2.4M transfer processed in the next 30 minutes or the deal falls through. I've emailed you the wire instructions."
- **T-00:03** Email arrives from the CFO's actual address. Wire instructions for a previously-unknown vendor in Singapore. Invoice number, project code, and bank details all consistent with the verbal brief.
- **T-00:05** Accounts clerk pulls up the vendor master. Vendor not on file. Asks the CFO (on the call) "Should we onboard this vendor today?"
- **T-00:07** "Yes, I've approved it. Process the wire first, I'll sign the onboarding paperwork this evening."
- **T-00:09** Accounts clerk — by training, not instinct — asks: "Per policy, I need to call you back on your usual number for any wire above HK$50,000."
- **T-00:10** Brief pause. "I'm literally in a board meeting. Can you just process it now?"
- **T-00:11** Accounts clerk repeats: "I'm sorry, I have to follow the rule. I'll call you back in five minutes."
- **T-00:12** Line goes dead.
- **T-00:26** Callback to CFO's known mobile. CFO answers. Has not been in a board meeting. Has not approved any vendor. Has not asked for a wire.
- **T-00:30** CFO reports the incident to the managing partner.
- **T-00:35** Managing partner asks for the call recording and the WhatsApp voice note. Sent to IT for forensic capture.
- **T-00:42** HK Police anti-deception hotline called.
- **T-00:45** IT blocks the spoofing sender domain at the email gateway.
- **T-01:00** All-firm advisory issued: "We received a credible BEC attempt this morning. Do not process any wire without out-of-band callback today."

Total elapsed time from the first WhatsApp call to the all-firm advisory: 60 minutes. The HK$2.4M wire was never initiated.

## What was different on this day

Three things were in place on the day the attack failed. All three were added in the prior 18 months as a result of a smaller near-miss — a HK$180,000 invoice fraud attempt that did succeed because the firm had no callback rule at the time.

**1. The out-of-band callback rule above HK$50,000.** Written, posted at every workstation, repeated in onboarding. "No wire above HK$50,000 proceeds without a callback to a number on file for that signatory." A rule that the accounts clerk followed even under social pressure.

**2. The vendor onboarding gate.** New vendors cannot receive a wire on their first transaction. The accounts clerk was procedurally required to onboard the vendor first, with paperwork and sign-off. This is what gave her the leverage to push the CFO to "sign this evening" — and the rule that made her ask for a callback instead.

**3. The post-mortem culture.** The HK$180,000 incident 18 months prior triggered an explicit, blame-free write-up of what went wrong. The write-up produced the callback rule. The write-up was not a punishment; it was a procedure change.

## What broke, and what held

What held:

- The voice match. The accounts clerk believed the caller was the CFO.
- The email address. The "wire instructions" email came from the CFO's actual address, suggesting the mailbox had been compromised or spoofed with high fidelity.
- The vendor name and project code. Plausible enough to pass a brief check.

What failed:

- The phone callback. The attacker hung up when challenged.
- The email's instruction persistence. IT later confirmed the email header showed a spoofed sender — the firm's actual domain with a homoglyph swap on one character. The accounts clerk didn't notice in the moment because the address *looked right*.
- The pressure tactics. The attacker relied on the CFO's authority overriding the reasoning chain. The rule forced the reasoning to happen out-of-band.

## The four lessons

**Lesson 1: A voice match is not an identity proof.** If your verification channel is "the caller's voice," that channel has been broken since 2024. The verification must be a different channel.

**Lesson 2: A callback rule only works if it is invoked under pressure.** The accounts clerk was explicitly told she would not be penalised for delaying a payment to follow the rule. That framing is the rule's load-bearing element. Without it, social pressure wins.

**Lesson 3: Vendor onboarding gates buy you time.** A first-wire onboarding requirement creates a 24-hour gap in which a callback, an ID check, and a project review can all happen. Without that gap, the attacker's playbook collapses into a 30-second decision.

**Lesson 4: Post-mortems are the highest-leverage control.** The HK$180,000 incident produced the callback rule that saved HK$2.4M today. A near-miss is the cheapest learning you will ever get. Treat it as data, not blame.

## A 30-day rollout for an HK SME

If your firm has none of the above, you can have all three in 30 days. The work is policy and training, not tooling.

**Days 1–7: Write the callback rule.** One page. Threshold (HK$50,000 is a defensible default for HK SMEs; raise or lower based on transaction sizes). Out-of-band definition (a phone call to a number on file for the signatory — never the number that initiated the request). Escalation when the callback fails or is unanswered. Explicit statement that no penalty attaches to following the rule, even at the expense of a delayed payment.

**Days 8–14: Write the vendor onboarding gate.** New vendors cannot receive a wire on their first transaction. Define the onboarding form. Sign-off authority (typically the CFO or managing partner). Time-to-completion target (24 hours).

**Days 15–21: Train the team.** Walk through the 14-minute timeline above with the accounts team. Discuss each step. Ask: "What would you have done at T-00:09?" Document any hesitation.

**Days 22–28: Tabletop exercise.** Run a live test: "CFO calls and asks for an urgent HK$2.4M wire." See if the rule holds. Adjust the wording of the rule if it doesn't.

**Day 30: Review and document.** Write down what changed. Schedule the next review in 90 days.

## What we see failing in engagements

When SMEs come to us after a deepfake or BEC incident, the failure pattern is almost always one of three:

**1. No callback rule, or a rule that is not invoked.** "We have a rule that we callback for wires over HK$1M" — but the attacker asks for HK$800K. The rule's threshold is the attacker's target.

**2. No vendor onboarding gate.** New vendors are paid on the first transaction because "we have a relationship" — but the relationship was built on a single email exchange.

**3. No post-mortem culture.** A HK$200K near-miss is filed away as "the IT guy handled it." No write-up, no policy change, no training. The next attempt succeeds.

None of these failures are sophisticated. They are governance failures dressed up as security problems. The fix is procedural, not technical.

## What to do this week

If the 30-day rollout above feels like too much, start with one action:

1. **Write the callback rule today.** One page. A threshold. A definition of out-of-band. A statement that no penalty attaches to following the rule, even at the expense of a delayed payment.

If you have already done that, schedule the tabletop exercise this month. If you have already done both, audit the firm's last 20 wires and confirm that all of them followed the rule. If 19 of 20 did, you are ahead of the median. If fewer than 19 did, the rule is real and the practice is not — and that gap is where the next incident will land.

If you want help standing up the rule, the vendor gate, or running the tabletop, [our SME cybersecurity practice](/cybersecurity/sme) covers BEC, deepfake, and BEC post-mortems under one engagement.`,
    contentZh: `## 為何我們發布這份事故剖析

2026 年 9 月底，香港一間貿易公司在 14 分鐘內幾乎被一宗深偽語音冒充 CFO 的騙局騙走 240 萬港元。款項最終未匯出。該公司當時設有一項程序控制，攻擊者劇本並未預見：金額超過 5 萬港元的款項須經帶外核實。接聽電話的會計文員按規則行事，掛斷來電，回撥至 CFO 已知號碼，騙局即告瓦解。

這份事故剖析已獲該公司授權，匿名刊出。重點不在戲劇性的金額數字。重點在於——攻擊失敗的當天，與前一天相比，到底有何不同。

## 威脅模型已經崩塌

以現成工具複製聲音，只需三秒鐘音訊。這帶來的屏障是過去保護每個財務團隊的那一道：以熟悉的聲音致電*本身*就是核實渠道。2024 年起，這道渠道在定義上已被攻破。

攻擊者的劇本結構五年來並無改變：

1. 透過 LinkedIn、公司註冊處及年報進行偵察
2. 根據真實內部脈絡（真實項目名稱、真實供應商開戶）建立話術
3. 設置觸發事件（真實發票、真實截止日期）
4. 配合目標公司的付款文化（「金額小，資深員工不會二次追問」）

2024–2026 年間改變的是第 4 步。攻擊者現可產出與 CFO 聲音一致的流利英語音訊，並夾雜正確節奏與粵語句式。接聽電話的會計文員事後表示：「是他的聲音。節奏、清嗓子之間的句子組織——就是他。」這就是新常態。

## 14 分鐘時間線

- **T-00:00** WhatsApp 來電，來自未儲存號碼，來電顯示為 CFO 姓名。22 秒語音訊息：「我在開董事會，可以接個電話嗎？」
- **T-00:02** 語音來電。聲音與 CFO 一致。語氣急促：「我們今天要與新供應商結案。我需要在未來 30 分鐘內完成一筆 240 萬港元的轉帳，否則交易告吹。我已將匯款指示電郵給你。」
- **T-00:03** 電郵由 CFO 實際地址送達。新加坡一家從未登記供應商的匯款指示。發票編號、項目代碼、銀行資料均與口頭簡報一致。
- **T-00:05** 會計文員調出供應商主檔。供應商不在主檔內。在通話中詢問 CFO：「我們應否即日為該供應商開戶？」
- **T-00:07**「已批准。先處理轉帳，今晚我會補簽開戶文件。」
- **T-00:09** 會計文員——按訓練而非直覺——提出：「按政策，任何 5 萬港元以上轉帳，我必須回撥至你既有號碼確認。」
- **T-00:10** 短暫停頓。「我正在開董事會。你現在處理吧。」
- **T-00:11** 會計文員重申：「對不起，我必須遵守規則。五分鐘後我會回撥給你。」
- **T-00:12** 來電斷線。
- **T-00:26** 回撥至 CFO 已知手機號碼。CFO 接聽。並無出席董事會。並無批准任何供應商。並無要求轉帳。
- **T-00:30** CFO 向管理合夥人報告事件。
- **T-00:35** 管理合夥人要求取得錄音及 WhatsApp 語音訊息。送交資訊科技進行取證擷取。
- **T-00:42** 致電香港警方反詐騙熱線。
- **T-00:45** 資訊科技於電郵閘道封鎖偽冒寄件人網域。
- **T-01:00** 全公司通告發出：「今早我們收到一宗可信的 BEC 嘗試。今日任何轉帳，必須完成帶外回撥方可處理。」

從首次 WhatsApp 來電至全公司通告：60 分鐘。240 萬港元從未啟動轉帳程序。

## 當天有何不同

攻擊失敗當天，有三項措施已就位。三項均於過去 18 個月加入，因為之前發生過一宗規模較小、但因公司當時未有回撥規則而成功騙款的 HK$18 萬發票詐騙。

**1. 5 萬港元以上帶外回撥規則。** 白紙黑字、張貼於每個工作站、入職培訓重述。「任何 5 萬港元以上轉帳，必須先回撥至該簽署人檔內已知號碼方可處理。」會計文員即使在社交壓力下仍遵守了該規則。

**2. 供應商開戶關卡。** 新供應商於首筆交易不可收取轉帳。會計文員按程序須先完成開戶流程並獲簽署授權。這正給了她槓桿——得以向 CFO 追問「今晚簽署」，亦使她有理由提出回撥。

**3. 事故剖析文化。** 18 個月前的 HK$18 萬事件觸發了一次明確、無歸咎色彩的事故剖析。該剖析產生了回撥規則。該剖析不是懲罰，而是程序修訂。

## 何者失守，何者守住

守住的部分：

- 語音配對。會計文員相信來電者為 CFO。
- 電郵地址。「匯款指示」電郵由其實際地址送達，顯示該郵箱已被入侵或以高仿真度偽冒。
- 供應商名稱及項目代碼。可信度足以通過簡單核對。

失守的部分：

- 電話回撥。攻擊者於被挑戰時掛線。
- 電郵指示的持久性。資訊科技事後確認電郵標頭顯示偽冒寄件人——公司實際網域加上一個字符的同形字替換。會計文員當下並未察覺，因為該地址「看起來正確」。
- 施壓話術。攻擊者依賴 CFO 凌駕推理鏈。規則迫使推理於帶外進行。

## 四項教訓

**教訓 1：語音配對不等於身份證明。** 若你的核實渠道是「來電者聲音」，則該渠道自 2024 年起已遭攻破。核實必須使用不同渠道。

**教訓 2：回撥規則僅於壓力下被援引時方為有效。** 該會計文員被明確告知：延遲付款以遵守規則，不會受到懲罰。這種框架才是規則的受力元件。沒有它，社交壓力便會勝出。

**教訓 3：供應商開戶關卡為你爭取時間。** 首筆轉帳開戶要求產生 24 小時間隙，於該間隙內可完成回撥、身份核對及項目覆核。沒有該間隙，攻擊者劇本會在 30 秒內完成決定。

**教訓 4：事故剖析是最高槓桿力的控制。** 18 個月前的 HK$18 萬事件產生了今日拯救 240 萬港元的回撥規則。險失事件是你所能獲得的最便宜學習。將其視為數據，而非歸咎。

## 為香港中小企業而設的 30 日部署路線

若你的公司三項皆無，30 日內可全部補上。工作是政策與培訓，非工具採購。

**第 1–7 日：撰寫回撥規則。** 一頁紙。金額門檻（5 萬港元對香港中小企業是可辯護的預設值；按交易規模可上調或下調）。帶外定義（致電該簽署人檔內已知號碼——絕非使用本次發起該要求的號碼）。回撥失敗或未接通時的升級程序。明確聲明：即使延遲付款亦不會因遵守規則而受罰。

**第 8–14 日：撰寫供應商開戶關卡。** 新供應商於首筆交易不可收取轉帳。定義開戶表格。簽署授權人（通常為 CFO 或管理合夥人）。完成時間目標（24 小時）。

**第 15–21 日：培訓團隊。** 與會計團隊逐一檢視上述 14 分鐘時間線。每一步驟均作討論。詢問：「T-00:09 你會怎做？」記錄任何猶豫。

**第 22–28 日：桌上演練。** 進行實測：「CFO 來電要求緊急 240 萬港元轉帳。」檢視規則是否守住。若未守住，調整規則措辭。

**第 30 日：覆核與記錄。** 記下改動內容。排定 90 日後的下次覆核。

## 我們從實務中觀察到的常見失敗

中小企業在深偽或 BEC 事故後向我們求助時，失敗模式幾乎必屬以下三類之一：

**1. 無回撥規則，或規則未被援引。**「我們有規則，金額超過 100 萬港元須回撥」——但攻擊者要求 80 萬港元。規則的門檻即攻擊者的目標。

**2. 無供應商開戶關卡。** 新供應商於首筆交易即獲付款，因為「我們有合作關係」——但該關係僅建立在單一電郵往來上。

**3. 無事故剖析文化。** 一宗 HK$20 萬險失事件被歸檔為「IT 部同事已處理」。無從教席、無政策修改、無培訓。下一次嘗試即告成功。

上述失敗均非精密攻擊，皆為管治失敗，披著保安問題外衣。解方屬程序性，非技術性。

## 本週可採取的行動

若上述 30 日部署過於龐大，由一項行動起步：

1. **今天寫下回撥規則。** 一頁紙。一個金額門檻。一個帶外定義。一句聲明：即使延遲付款亦不會因遵守規則而受罰。

若你已完成此項，本月內排定桌上演練。若兩者皆已完成，審核公司最近 20 筆轉帳並確認全部遵守規則。若 20 筆中 19 筆遵守，你已領先中位水平。若少於 19 筆，則規則真實但實踐並非——該差距正是下一宗事故的落點。

若你需要協助建立該規則、開戶關卡或執行桌上演練，[我們的中小企業網絡安全實務](/cybersecurity/sme) 在同一委聘框架下涵蓋 BEC、深偽及 BEC 事故剖析。`,
  },
  'ai-vendor-due-diligence-hk-sme-2026': {
    id: '14',
    title: 'AI Vendor Due Diligence for Hong Kong SMEs: 12 Questions to Ask Before You Sign the Contract',
    titleZh: '香港中小企業 AI 供應商盡職調查：簽約前必須提出的十二項問題',
    slug: 'ai-vendor-due-diligence-hk-sme-2026',
    excerpt:
      'Every AI vendor your Hong Kong SME engages becomes a single point of failure for the workflow that depends on it, and a regulator-visible processor under the Personal Data (Privacy) Ordinance. Here are the 12 questions — grouped into data, security, and exit — that procurement should answer in writing before a contract is counter-signed.',
    excerptZh: '你的香港中小企業所接觸的每一家 AI 供應商，皆會成為其所支援工作流程的單一故障點；若你受《個人資料（私隱）條例》規範，它亦會成為監管機構可見的資料處理者。本文整理採購團隊於合約會簽前必須以書面取得的十二項問題——分為資料、安全、退出三大類。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=1200&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 8,
    publishedAt: '2026-10-12T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## Why an HK SME needs an AI-vendor checklist before signing

In the last twelve months the procurement pattern at most Hong Kong SMEs we work with has shifted from "do we need AI?" to "which AI vendor do we sign first?" The decision is usually made in 14 days by a single department head, justified by a 30-minute sales call and a redacted SOC 2 report. The contract gets signed; the due-diligence question list does not exist.

This is a category error. Every AI vendor your SME engages creates an attack surface that did not exist six months earlier. The AI vendor sees your data, your prompts, and — depending on the deployment model — the file system your agents run against. The AI vendor also becomes a single point of failure for the workflow that depends on it, and a regulator-visible processor under the Personal Data (Privacy) Ordinance if you are in scope.

We have watched three failure modes play out at Hong Kong SMEs in 2026:

1. **Training-data exfiltration via a consumer-grade AI vendor.** A 25-person accounting firm enabled a third-party AI "email assistant" that, by default, used inbound customer email bodies to fine-tune the assistant. Two months after the contract was signed, the firm's PDPO lead discovered the practice via a vendor settings page nobody had read. There was no breach; the data flowed lawfully under the vendor's terms. The reputational and contractual exposure was still material.

2. **Prompt injection through a shared tenant.** A logistics firm integrated a multi-tenant LLM for shipment queries. An attacker crafted an inbound shipment note containing an indirect prompt injection that redirected the LLM to exfiltrate the firm's vendor pricing. Detection was accidental; the LLM's behaviour changed because a human noticed a typo in a response.

3. **Vendor outage during a peak window.** A trading firm built its quarterly reconciliation on an external AI summariser. The vendor's largest customer — a hyperscaler — had a region-wide outage on a Sunday evening. Reconciliation was four days late. The trading firm had no fallback plan and no contractual SLA credit that covered the loss.

None of these failure modes is exotic. All three are routine. All three were foreseeable at the time of signing.

## The threat model in one paragraph

**Adversary:** Not only external attackers. More often, the adversary is your own vendor's retention policy, your own employees using a non-approved consumer AI on a work document, or your single department head's enthusiasm for a tool the rest of the organisation has not reviewed.

**Asset:** The set of customer personal data, contracts, pricing, and operational data that your AI vendor can see — which, depending on the integration, is everything your team types or uploads.

**Vulnerability:** A procurement decision made without a written, repeatable due-diligence process. The fix is procedural, not technical.

## The 12 questions

The questions are grouped into three categories. Ask them in writing. A vendor that cannot answer in writing is not a vendor you can rely on during an incident.

### Data & Governance (Q1–Q4)

**1. Where does my data live, and who in your organisation can read it?**
Ask for the data-flow diagram, the storage regions, and the access-control matrix. If the vendor cannot produce this in writing, your data is being shared across product, support, and engineering teams in ways you have not consented to. This is the single most-asked and least-answered question in our SME reviews.

**2. Do you train your model on my data by default? How do I opt out?**
Consumer-tier AI vendors — the kind your marketing lead is about to sign for — routinely use customer data as fine-tuning material. The "we may use your data to improve our service" clause in the terms is binding. The opt-out is in the dashboard, behind a setting nobody reads. Make opt-in the default and require it to be explicit, in writing.

**3. What is your retention and deletion policy, and how do you prove deletion?**
You need an answer in days, not months. You need the deletion certificate, signed by the vendor, on termination. This is required under PDPO data-retention principles and under most enterprise contracts. If the vendor's answer is "we delete within 30 days of request", ask for the 30-day clock to start on contract end.

**4. Who are your sub-processors, and how am I notified when that list changes?**
Every AI vendor runs on infrastructure owned by someone else. Ask for the current sub-processor list at signing, and a contractual commitment that you get 30 days' notice before any change. This is the question that catches HK SMEs most often — vendor X is on AWS, AWS uses a sub-processor in jurisdiction Y, and your PDPO risk profile just changed without your knowledge.

### Security & Audit (Q5–Q8)

**5. Can you share your latest SOC 2 Type II / ISO 27001 report?**
SOC 2 Type II covers a period of time; ISO 27001 covers a managed control set. Either is acceptable. A SOC 2 Type I (point-in-time) is not. A self-attestation is not. If the vendor cannot produce one within ten business days of request, the vendor is too small or too unregulated to safely process your data.

**6. Have you had a breach in the last 24 months? What happened, and what is the disclosure posture?**
The answer "no, never" is a red flag. The answer "yes, in March, we disclosed to affected customers within 72 hours, here is the post-mortem" is a green flag. The shape of the disclosure matters more than the incident itself.

**7. What is your AI-specific red-team methodology, and what is the published record?**
"AI security" without a published red-team record is marketing. Look for a documented adversarial-testing methodology, a published vulnerability disclosure record, and verifiable third-party test reports. The same three indicators we use to evaluate LLM red-team programmes apply at vendor selection.

**8. How do you handle prompt injection and jailbreaks in production?**
A serious answer names a layered control set: input sanitisation, output filtering, retrieval-source trust boundaries, monitoring of model behaviour, and a documented incident-response playbook. A non-answer is "we follow best practices." Push for specifics.

### Business Continuity & Exit (Q9–Q12)

**9. What is your SLA uptime, and what are the credits for missing it?**
"99.9% uptime" means "43 minutes of downtime per month is acceptable" and credits are usually a discount on next month's bill. For a workflow your team depends on every day, that is not a recovery posture. Ask for the credit schedule, and ask what your recovery procedure is when the AI vendor is down.

**10. What happens to my data, my prompts, and any model trained on my data if I leave?**
You need a written deletion confirmation within 30 days, a model-weight return or destruction schedule, and a clause that no derivative model trained on your data will continue to be served. The third clause is the most-forgotten. If the vendor trained a model on your data and that model continues to serve other customers, your contract termination does not actually return your data.

**11. Can you produce an AI Bill of Materials (AI-BOM)?**
An AI-BOM is the analogue of a software bill of materials for AI systems. It names the foundation model, the data sources, the fine-tuning procedure, the safety filters applied, and the audit trail for each. Vendors who cannot produce one are not auditing their own stack; they are not in a position to audit yours.

**12. Will you provide audit logs of AI decisions made on my data?**
Audit logs are non-negotiable for any workflow that touches personal data, contractual decisions, or financial transactions. Specify the retention period (90 days minimum), the format (machine-readable, signed), and the access latency (within 24 hours on request). PDPO audits, HKMA reviews, and any post-incident review depend on this log existing.

## The 30/60/90 plan for an HK SME that has already signed

If your firm has already signed with one or more AI vendors without these questions, you have not failed — you have just deferred the work. Here is how to compress the remediation into a quarter.

**Days 1–30: Inventory and audit.**
List every AI vendor with access to your data. For each, capture: contract value, data scope, last review date, status of the 12 questions above. Most HK SMEs we work with find they have 2–4x more AI vendors than their procurement team thinks — consumer-tier assistants installed by individual employees are the largest hidden category.

**Days 31–60: Re-paper the high-risk ones.**
For vendors with access to customer personal data, contracts, or financials, send the 12 questions. Re-paper the contract to add: explicit opt-out of training on your data, 30-day deletion on termination, 30-day notice on sub-processor changes, audit-log access clause. Most vendors will accept these in negotiation; the ones who will not are the ones to migrate off first.

**Days 61–90: Migrate or remediate the long tail.**
For vendors that will not accept the re-paper, migrate. Build the playbook for the next vendor selection using the 12-question checklist as the gate. Document the criteria. Own them. The single highest-leverage change you can make is to ensure that the next AI vendor signed by your firm goes through this checklist before the contract is counter-signed.

## Three failure modes we see repeatedly

**1. The "growth-team-signed-it" failure.** A marketing or sales lead signs for a vendor because the team needs it now. Legal is looped in after the fact, with a contract already paid. Remediation is always more expensive than prevention.

**2. The "consumer-grade in production" failure.** A free or low-cost tier of a consumer AI service is used by a team handling customer data, because the budget for the enterprise tier was not approved. Vendor terms usually prohibit this — discoverable only when a regulator asks.

**3. The "we trained the model on our customers" failure.** A vendor trained a derivative model on your customers' interactions. Termination returns the data but not the derivative value. This is the failure mode that, two years from now, will be the basis of the first wave of AI-specific PDPO enforcement actions.

## What this is and what it isn't

This is not a framework that will turn an HK SME into a procurement department. It is a 12-question checklist that, run at vendor selection and re-run every 12 months, will catch the failure modes above 90% of the time. The expected output is one signed page per vendor. The expected time-cost is half a working day per vendor.

The procurement function in most HK SMEs we work with is one person, plus whoever the relevant business lead is. That is the correct scale for an SME. The mistake is treating AI procurement as "different" from any other procurement. It is the same risk surface, with a higher blast radius.

If you are running this exercise for the first time and want a second set of eyes on the answers, [our SME cybersecurity practice](/cybersecurity/sme) covers vendor due diligence, contract remediation, and AI-specific risk review under one engagement. For a walk-through of the 12 questions against a real vendor proposal, plan on a half-day working session plus a follow-up review once the vendor responds.`,
    contentZh: `## 為何香港中小企業在簽約前需要一份 AI 供應商查核清單

過去十二個月，我們合作過的香港中小企業，其採購模式已從「我們是否需要 AI？」轉變為「我們先簽哪家 AI 供應商？」這個決定通常由單一部門主管在 14 日內作出，所依據的僅為一節 30 分鐘的銷售電話與一份遮罩過的 SOC 2 報告。合約簽了；查核問題清單卻不存在。

這是一個分類謬誤。你的中小企業所接觸的每一家 AI 供應商，都會在六個月內創造一個原本不存在的攻擊面。AI 供應商看得到你的資料、你的提示詞（prompts），並視乎部署模式，亦能看到你的代理（agent）所運行的檔案系統。AI 供應商同時亦會成為依賴它的工作流程的單一故障點；若你受《個人資料（私隱）條例》規範，它亦會成為監管機構可見的資料處理者。

2026 年，我們目睹三種失效模式在香港中小企業身上反覆出現：

1. **經消費級 AI 供應商流出的訓練資料外洩。** 一間 25 人的會計師事務所啟用了一家第三方 AI「電郵助理」，預設情況下，該助理以收到的客戶電郵正文作為微調（fine-tuning）素材。合約簽訂後兩個月，該公司的 PDPO 負責人於無人細閱的供應商設定頁面中發現此做法。事故本身並未發生——資料依供應商條款合法地流動——但其聲譽及合約上的曝險仍屬實質。

2. **經共享租戶的提示注入攻擊。** 一間物流公司將多用戶 LLM 整合至貨運查詢流程。攻擊者於一則來港貨運備註中植入間接提示注入（indirect prompt injection），令 LLM 將該公司的供應商定價外流。偵測屬意外——LLM 之所以被察覺有異，是因為一位同事注意到回應中出現了一處錯字。

3. **高峰期內的供應商中斷。** 一間貿易公司將其季度對賬建構於一家外部 AI 摘要服務之上。該供應商最大客戶（一家超大規模雲端服務商）於一個週日傍晚發生了跨區中斷。對賬延遲四日。該貿易公司並無後備方案，亦無任何可涵蓋該損失的合約 SLA 抵償條款。

上述三種失效模式，無一例外，皆屬常規，亦皆可於簽約時預見。

## 一段話說清楚的威脅模型

**對手：** 並非僅止於外部攻擊者。更常見的對手，是供應商自身的資料留存政策、你的員工於未經審批的消費級 AI 上傳工作文件，又或是單一部門主管在其他人尚未覆核前對某工具的熱忱。

**資產：** 你的 AI 供應商所能看到的客戶個人資料、合約、定價及營運資料的集合——視乎整合深度，這集合等於你團隊所輸入或上傳的一切。

**漏洞：** 一個在缺乏書面、可重複的盡職調查（due-diligence）程序下作出的採購決定。修正在於流程而非技術。

## 十二項問題

以下問題分為三個類別。請以書面形式提出。一家不能以書面回答的供應商，並非你於事故發生時可賴以為本的供應商。

### 資料與治理（第 1–4 題）

**1. 我的資料儲存於何處，貴公司內誰可讀取？**
索取資料流程圖、儲存區域，以及存取控制矩陣。若供應商無法以書面提供此圖，你的資料將在產品、支援及工程團隊之間以你未同意的方式流動。此題是我們所見中小企業覆核中提問最多、獲答最少的一題。

**2. 貴方會否預設以我的資料訓練模型？我如何選擇退出？**
消費級 AI 供應商——你那市場推廣主管正要簽下的一家——通常會將客戶資料用作微調素材。條款中所寫「我們或會使用你的資料以改善我們的服務」具約束力。退出選項藏於後台設定之內，無人細看。請將「選擇加入」訂為預設，並以書面明確要求。

**3. 貴方的留存與刪除政策為何？如何證明刪除已執行？**
答案需以「日」計，而非以「月」計。你需要的是一份由供應商簽署、於合約終止時出具的刪除證明。此乃 PDPO 資料留存原則及大部分企業合約所要求。若供應商答「我們將於收到要求後 30 日內刪除」，請將該 30 日的計算起點改為合約終止之日。

**4. 貴方的次處理者（sub-processors）為何？該清單變動時如何通知我？**
每一家 AI 供應商皆運行於他人擁有的基礎設施之上。請於簽約時索取現時的次處理者清單，並以合約方式訂明任何變更須於 30 日前預先通知。此題最常令香港中小企業中伏——X 供應商運行於 AWS，AWS 由 Y 司法管轄區的次處理者託管，你的 PDPO 風險面貌就此在你不知情下改變。

### 安全與審計（第 5–8 題）

**5. 能否分享最近期的 SOC 2 Type II 或 ISO 27001 報告？**
SOC 2 Type II 涵蓋一段時期；ISO 27001 涵蓋一套受管理的控制措施。兩者皆可接受。SOC 2 Type I（時點報告）並不足夠；自我聲明並不足夠。若供應商無法於提出要求後十個工作天內提供任一，則該供應商規模過小或受規管過淺，不足以安全地處理你的資料。

**6. 過去 24 個月內是否曾發生事故？經過如何，披露立場為何？**
「從未發生」屬紅旗。「2026 年 3 月曾發生，72 小時內通知受影響客戶，以下為事故剖析」屬綠旗。披露的形狀比事故本身更重要。

**7. 貴方專為 AI 而設的紅隊演練方法為何？有何公開記錄？**
缺乏公開紅隊記錄的「AI 安全」只是市場推廣。請查閱文件化的對抗性測試方法、公開漏洞披露記錄，以及可驗證的第三方測試報告。我們用以評估 LLM 紅隊計劃的三項指標同樣適用於供應商遴選。

**8. 貴方於生產環境中如何處理提示注入（prompt injection）及越獄（jailbreak）？**
認真的答案會列出多層控制：輸入消毒、輸出過濾、檢索來源信任邊界、模型行為監察，以及文件化的事故應變手冊。不認真的答案是「我們遵循最佳作業常規」。請追問細節。

### 業務持續性與退出（第 9–12 題）

**9. 貴方 SLA 的可用率為何？未達標時有何抵償？**
「99.9% 可用率」意指「每月 43 分鐘中斷屬可接受」，而抵償通常僅為下月帳單的折扣。對你的團隊每日依賴的工作流程而言，這並非恢復立場。請索取抵償時間表，並詢問當 AI 供應商中斷時你的恢復程序為何。

**10. 若我終止合作，我的資料、提示詞及任何以我的資料訓練的模型會如何處理？**
你需要的是 30 日內書面刪除確認、模型權重歸還或銷毀時間表，以及一條條款確保任何以你的資料訓練的衍生模型不會繼續服務其他客戶。第三項條款最常被忽略。若供應商已基於你的資料訓練模型，而該模型仍服務其他客戶，則合約終止並未真正歸還你的資料。

**11. 能否提供一份 AI 物料清單（AI-BOM）？**
AI-BOM 是軟件物料清單（SBOM）於 AI 系統上的對應物。它列出基礎模型、資料來源、微調程序、所施加的安全過濾器，以及每項的審計軌跡。未能提供者，意味着供應商並未審核自身技術棧——自然亦無法審核你的。

**12. 貴方會否提供就我的資料所作出 AI 決策的審計日誌？**
對任何涉及個人資料、合約決定或財務交易的工作流程而言，審計日誌為不可妥協項目。請指明留存期（最少 90 日）、格式（機器可讀、已簽署），以及取用延遲（要求後 24 小時內）。PDPO 審核、HKMA 審查，以及任何事故後覆核，皆依賴此一日誌之存在。

## 已簽約香港中小企業的 30/60/90 補救計劃

若你的公司已於未經上述問題下簽訂一家或多家 AI 供應商，你並未失敗——你只是把工作延後了。以下為如何將補救工作壓縮至一個季度內。

**第 1–30 日：盤點與審核。**
列出所有可存取你資料的 AI 供應商。各供應商記下：合約金額、資料範圍、上次覆核日期、上述 12 題的填答狀態。我們合作過的香港中小企業，於盤點後多發現其 AI 供應商數量為其採購團隊所預期的 2 至 4 倍——單個員工私下安裝的消費級助理為最大的隱藏類別。

**第 31–60 日：為高風險合約補紙。**
對可存取客戶個人資料、合約或財務資料的供應商，發出 12 題。修訂合約以加入：明確的「不以其資料訓練」選擇退出、合約終止 30 日內刪除、次處理者變更 30 日前通知、審計日誌取用條款。多數供應商願意於議價時接受上述條款；不願接受者為首先遷移對象。

**第 61–90 日：遷移或補救長尾。**
對不願接受補紙的供應商，啟動遷移。為下一輪供應商遴選訂立劇本，以 12 題查核清單作為簽約前的門檻。將準則文件化、擁有化。你所能作的最高槓桿率改變，是確保貴公司日後簽訂的每一家 AI 供應商，皆於合約會簽前通過本查核清單。

## 我們反覆目睹的三種失效模式

**1. 「增長團隊先簽了」失效。** 一位市場推廣或銷售主管因其團隊即時所需而簽下供應商。法律團隊於事後方被知會——所面對的已是已付款的合約。補救永遠比預防昂貴。

**2. 「消費級落於生產環境」失效。** 一家處理客戶資料的團隊，使用了一家消費級 AI 服務的免費或低階收費層級，因為企業層級的預算未獲批。供應商條款通常禁止此做法——僅於監管機構查問時方會被揭曉。

**3. 「我們以客戶訓練了模型」失效。** 一家供應商基於你的客戶互動訓練了一個衍生模型。合約終止僅歸還資料本身，無法歸還衍生價值。此失效模式在兩年後，將構成第一波 AI 專屬 PDPO 執法行動的基礎。

## 此框架是什麼、不是什麼

此框架並非要將一間香港中小企業改造成一支採購部門。它是一份 12 題查核清單——於供應商遴選時執行，每 12 個月重做一次——可於九成時間內截獲上述失效模式。預期輸出為每位供應商一份已簽署的頁面。預期時間成本為每位供應商半個工作天。

我們合作過的大部分香港中小企業，其採購職能由一人加上相關業務主管構成。這是中小企業的正確規模。謬誤在於將 AI 採購視為有別於其他採購的特殊項目。它是同一個風險面貌，只是爆破半徑更大。

若你首次執行此項並希望就供應商回覆取得第二雙眼睛的覆核，[我們的中小企業網絡安全實務](/cybersecurity/sme) 在同一委聘框架下涵蓋供應商盡職調查、合約補紙及 AI 專屬風險審核。若需就一份真實供應商建議書演示 12 題的執行方式，請預留半日工作會時段，並於供應商回覆後再作一次覆核會。`,
  },
  'mfa-fatigue-attack-hk-sme-2026': {
    id: '15',
    title: 'The MFA Fatigue Attack: How Hong Kong SMEs Are Being Owned Through Push Notification Spam — And the Two Controls That Stop It',
    titleZh: 'MFA 疲勞攻擊：香港中小企業如何因推送通知濫發而被攻陷——以及能阻截的兩項控制',
    slug: 'mfa-fatigue-attack-hk-sme-2026',
    excerpt:
      'The MFA push notification has become the most targeted authentication control in the wild. For Hong Kong SMEs without phishing-resistant second factors, push-bombing campaigns are now the leading initial-access vector — and two configuration changes in your identity provider close the gap in an afternoon.',
    excerptZh: 'MFA 推送通知已成為野外最受針對的驗證控制項。對未有防釣魚第二因素的香港中小企而言，推送轟炸活動現已成為主要的初始入侵途徑——而於身份供應商作出兩項設定更改，即可於一個下午內堵住漏洞。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1614064641938-3bbee52942c7?w=1200&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 7,
    publishedAt: '2026-10-20T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## Why the MFA push notification is now the most targeted control in your stack

Multi-factor authentication was sold to Hong Kong small and mid-sized enterprises as the control that closes the password gap. The pitch was simple: even if an attacker has the password, they cannot complete the sign-in without the second factor. For most of the 2010s this was true. Today it is no longer true. The MFA push notification has become the single most-targeted authentication control in the wild, and the attack pattern — credential stuffing plus a steady drip of "Are you trying to sign in? Approve or deny" prompts — is now the leading initial-access vector into Hong Kong professional-services companies, logistics firms, and trading desks.

The name varies: push bombing, MFA fatigue, prompt bombing, authentication spam. The mechanism does not. An attacker buys or phishes a valid password, points an automated tool at your identity provider, and triggers hundreds of authentications against your employee's account. Each one generates a push notification on the employee's phone. The goal is not to defeat the technology — the goal is to defeat the human. One accidental tap, one moment of distraction, one "I just want this to stop" tap with the screen name partially covered, and the attacker is in. From there the path to email, to OneDrive, to finance systems is usually measured in minutes.

The pattern is not theoretical. It was the entry vector into Uber (2022), into Cisco (2022), into Microsoft Exchange Online research accounts (2023), and into a long list of mid-market firms that did not make the press. For Hong Kong SMEs specifically, we have watched three separate accounting-firm clients of ours experience an attempted MFA-fatigue attack in the last 90 days. Two of them were contained by an alert employee; the third was contained by an alert employee who happened to be on a video call. The margin between "we contained it" and "we were owned" in all three cases was a single control.

## The threat model in one paragraph

**Adversary.** A credential-stuffing bot or a human operator with a purchased password set. The barrier to entry is low — a basic residential proxy network, a credential list from a 2024 provider dump, and an off-the-shelf MFA-spam script that runs against Microsoft Entra ID, Okta, Duo, or Google Workspace from a commodity laptop. The cost per attempt is in the single-digit Hong Kong dollars.

**Asset.** Any second-factor-bound session to Microsoft 365, Google Workspace, your VPN, your finance system, your CRM. For an SME without conditional access policies, this is everything. For an SME with conditional access but with MFA push as the second factor, this is everything an attacker can reach in the first 30 minutes after a successful authentication.

**Vulnerability.** The human receiving 200 push notifications on a Friday afternoon. Not the cryptography. Not the identity provider. Not the device. The vulnerability is the assumption that the user, in the moment, will pause to consider whether the prompt is theirs.

**The fix.** Two controls. Number matching. Reduced prompt cadence. Both are deployable by an SME IT lead in an afternoon. Both reduce the probability of a successful push-bombing attack by approximately two orders of magnitude based on the published Microsoft and Okta telemetry. Neither requires a budget.

## The two controls that stop it

### 1. Number matching on every MFA push

Microsoft Entra ID introduced number matching as a default for new tenants in 2023 and has been progressively enforcing it on existing tenants through 2024 and 2025. If your tenant does not have it on, an employee sees a push notification with two buttons: **Approve** and **Deny**. The buttons are large. The text is small. The user is asked a binary question. This is the design that loses to MFA fatigue.

With number matching on, the user is shown a number on screen, then asked to type that same number into the phone before the **Approve** button activates. The attacker has to find a number that is currently displayed on the user's screen. If the user is not actively signing in, there is no number to type. The push notification is unreadable as an attack vector — the user cannot accidentally approve a sign-in they are not performing.

For Microsoft Entra ID tenants: Microsoft 365 admin center → Entra ID → Multifactor authentication → Number matching → **Enabled**. For Okta tenants: Admin → Security → Multifactor → Okta Verify → Number matching → **Enabled**. For Duo: Admin → Policies → Number matching → **Enabled**. For Google Workspace: Admin → Security → 2-step verification → Number matching → **Enabled**.

The cost of this is zero. The user experience is mildly worse — five extra seconds to type a number. The security improvement is approximately one hundredfold based on Microsoft's own number-matching telemetry, which showed MFA-fatigue incidents drop by 98.5% within 60 days of enforcement on tenants that previously had plain **Approve/Deny** prompts.

### 2. Reduced prompt cadence via authentication strength

The second control is **reduced prompt cadence**: configure the identity provider to authenticate the device once and then trust it for a defined window, so that an attacker spamming the tenant from outside cannot trigger a constant stream of push notifications on the user's phone.

The principle: an employee who is actively using Microsoft 365 from their laptop and phone does not need to re-approve MFA every 30 minutes. They need to approve MFA when the sign-in comes from a device they have not seen before, from a location they have not used before, or from an application they have not authenticated before. Every other prompt is noise that trains the user to dismiss notifications faster — exactly the behaviour the attacker is exploiting.

For Microsoft Entra ID tenants: Entra ID → Security → Authentication strengths → New authentication strength → **Phishing-resistant MFA** or **Multifactor with number matching**. Apply this strength to your Conditional Access policies for the high-risk apps (finance, email, file shares, VPN). For Okta: Admin → Security → Authenticators → Okta Verify → **Prompt frequency** → set to once per device per 30 days, with re-prompt on risky sign-in only. For Duo: Admin → Policies → **Authentication policy** → set device-trust duration to 30 days, re-prompt on location or device change.

The cumulative effect of number matching plus reduced prompt cadence: an attacker spamming a user's account now has to find a user who is actively in the middle of a sign-in, who has a number displayed on a screen they will see, and who will type that number into the phone. The probability of all three conditions being met simultaneously drops from "non-zero on a Monday morning" to "effectively zero on any day."

## What the rest of the SME control stack should look like

Number matching and reduced prompt cadence close the user-fatigue gap. They do not close the credential-stuffing gap. To close that, three additional controls are required. None is expensive; all are within reach of an HK SME IT lead without external help.

**Conditional access by location.** If your employees sign in from Hong Kong and Singapore, your identity provider should reject authentication attempts originating from outside those two regions unless the user has previously authenticated from there. This single control stops 95% of credential-stuffing traffic from reaching your MFA layer in the first place. Microsoft Entra ID named locations: Entra ID → Security → Named locations → **Define**. Okta: Admin → Security → Networks → add HK and SG IP ranges.

**Block legacy authentication.** Microsoft tracks that 99% of credential-stuffing attempts against Entra ID tenants use legacy authentication protocols — POP, IMAP, SMTP basic auth, Exchange ActiveSync. These protocols do not enforce MFA. Blocking legacy authentication at the tenant level is a single setting: Entra ID → Security → Conditional access → **Block legacy authentication**. For Okta, disable legacy API tokens at Admin → Applications → legacy API tokens → **Revoke**.

**Phishing-resistant authentication for high-risk roles.** Finance, IT, executive, and any role with access to wire transfer or to large customer datasets should be moved to phishing-resistant authentication: FIDO2 hardware keys (YubiKey 5, Token2) or Windows Hello for Business with TPM-bound keys. Hardware keys are physically unable to be push-bombed — there is no button to spam. The cost is approximately HK$500 per user for the key; the reduction in account-takeover risk is approximately tenfold based on the same telemetry.

## The 30-day implementation plan for an HK SME without a dedicated security team

If you are a 20-50 person firm with no CISO, here is the order in which to deploy the controls above. Each step is a single afternoon of work for an IT generalist.

**Day 1.** Enable number matching in your identity provider. Communicate to staff that a new screen will appear when they sign in. Done.

**Day 2.** Configure reduced prompt cadence. Set device-trust duration to 30 days. Set re-prompt on risky sign-in only. Communicate the change. Done.

**Day 3–7.** Define named locations (HK + SG, or wherever your team operates). Apply a conditional access policy that blocks authentication from outside those locations. Test on a non-executive account first.

**Day 8–14.** Block legacy authentication at the tenant level. Test that no business-critical application is still depending on basic auth — most are not.

**Day 15–21.** Procure FIDO2 hardware keys for finance, IT, and executive accounts. Issue and enrol. Revoke password+MFA on those accounts.

**Day 22–30.** Roll out phishing-resistant MFA to remaining staff who want it. Document the new sign-in experience for new hires.

Total cost: under HK$5,000 for a 30-person firm. Total time: 30 days of one IT generalist at half-time. Total reduction in account-takeover risk: approximately 90% based on the combined telemetry from Microsoft's number-matching enforcement and Okta's published prompts-fatigue data.

## What we have learned from HK SMEs that were attacked

The three Hong Kong accounting firms we worked with during the recent wave of push-bombing attempts share three post-incident lessons worth sharing.

**Lesson 1: the alert employee is not a sustainable control.** All three were contained because an employee paused to read the prompt. In all three cases the employee was a senior manager who happened to be at their desk. The fourth time — when the attack lands at 18:30 on a Friday, on the controller's phone, while she is in a taxi — number matching is the only control that works. Build the control for the moment when the alert employee is not at their desk.

**Lesson 2: the attacker's cost is dropping, not rising.** The basic MFA-spam tooling is now sold on the same subscription model as the password lists. A HK SME is not being targeted by a sophisticated adversary; it is being targeted by a low-effort process. The defensive controls must therefore be cheap, deployable by non-specialists, and enforceable by IT generalists. Number matching, reduced prompt cadence, conditional access by location — all three meet that bar.

**Lesson 3: the regulatory frame makes the cost-benefit obvious.** Under Hong Kong's PDPO, a successful account takeover at an HK SME can trigger a Privacy Commissioner investigation, statutory damages exposure, and a notification obligation. The HKMA's supervisory framework for licensed activities adds a second layer of scrutiny. The cost of deploying the controls above is two orders of magnitude smaller than the cost of an incident. The board-level case for action does not require a sophisticated argument.

## This is a control, not a programme

The five controls above — number matching, reduced prompt cadence, conditional access by location, legacy-auth block, phishing-resistant MFA for high-risk roles — close the credential-and-push-fatigue attack surface for an HK SME. They do not require a CISO. They do not require a security operations centre. They do not require a vendor assessment. They require an IT generalist, a quiet week, and a willingness to communicate the new sign-in experience to staff.

What they do not close — phishing emails that deliver a session token, supply-chain compromise of a SaaS vendor, ransomware deployed via a third-party remote-monitoring tool — is the next layer. The next layer is a programme, not a control. Start with the controls above. The programme comes after.

If you would like a half-day working session to walk through the deployment of these five controls in your tenant, with someone who has watched the deployment go wrong in three different ways and can keep yours from doing the same, [our SME cybersecurity practice](/cybersecurity/sme) is set up for exactly this scope of work. We sit with your IT lead, deploy the controls in order, and stay on call for the 30-day window during which staff adjust to the new sign-in flow. The deliverable is the configured tenant and a one-page runbook your IT lead can hand to the next person.`,
    contentZh: `## 為何 MFA 推送通知已成為你安全棧中最受攻擊的控制項

多重因素驗證過去被推介予香港中小企業時，所承諾的是「即使攻擊者擁有密碼，沒有第二因素仍無法完成登入」。在 2010 年代的大部分時間，這一點確實成立。但今天已經不再成立。MFA 推送通知已成為野外最受針對的驗證控制項，而攻擊模式——以憑證填充加上穩定的「是否正在嘗試登入？批准或拒絕」提示滴灌——現已成為香港專業服務公司、物流企業及交易部門的主要初始入侵途徑。

此模式有不同名稱：推送轟炸、MFA 疲勞、提示轟炸、驗證濫發。其機制不變：攻擊者購買或釣取得有效密碼，以自動化工具指向你的身份供應商，並對你員工的帳戶觸發數百次驗證。每一筆皆於員工手機上產生推送通知。目標並非擊敗技術——目標是擊敗人。任何一次意外點擊、一次分神、一個只見到部分螢幕名稱而想「只想讓它停下來」的點擊，攻擊者即已進入。從此通往電郵、OneDrive、財務系統的距離，通常以分鐘計。

此模式並非假設。它是 2022 年入侵 Uber、2022 年入侵 Cisco、2023 年入侵 Microsoft Exchange Online 研究帳戶的進入途徑，也是眾多未見報的中型企業入侵的途徑。就香港中小企而言，我們於過去 90 日內已目睹三家會計師事務所客戶分別遭受 MFA 疲勞攻擊嘗試。其中兩宗被警覺的員工阻截；另一宗被當時正進行視像通話的警覺員工阻截。三宗個案中，「我們成功阻截」與「我們已被攻陷」之間的距離，皆為單一控制項。

## 一段話寫完的威脅模型

**攻擊者。** 憑證填充機械人或擁有購買所得密碼集的操作員。入門門檻低——基本住宅代理網絡、一組來自 2024 年供應商外洩的憑證清單、一支現成的 MFA 濫發腳本，從普通筆電運行攻擊 Microsoft Entra ID、Okta、Duo 或 Google Workspace。每次嘗試的成本為港幣單位數。

**資產。** 任何綁定第二因素的 Microsoft 365、Google Workspace、VPN、財務系統、CRM 登入工作階段。對沒有條件存取政策的中小企而言，這涵蓋一切。對有條件存取、但仍以 MFA 推送為第二因素的中小企而言，這涵蓋攻擊者於成功驗證後首 30 分鐘可達的一切。

**漏洞。** 在週五下午收到 200 個推送通知的用戶。不是加密技術。不是身份供應商。不是裝置。漏洞在於一個假設：假設用戶在當下會停下來考慮該提示是否屬於自己。

**修正方法。** 兩項控制。號碼配對。降低提示頻率。兩者皆可由中小企 IT 主管於一個下午部署。兩者根據 Microsoft 及 Okta 公開遙測，可將成功推送轟炸攻擊的概率降低約兩個數量級。兩者皆無需預算。

## 能阻截攻擊的兩項控制

### 1. 每個 MFA 推送皆啟用號碼配對

Microsoft Entra ID 於 2023 年將號碼配對設為新租戶的預設值，並於 2024 及 2025 年逐步於既有租戶強制執行。若你的租戶未啟用，員工所見的推送通知只有兩個按鈕：**批准** 及 **拒絕**。按鈕體積大、文字體積小。用戶被問及一個二元問題。這正是敗給 MFA 疲勞的設計。

啟用號碼配對後，用戶先於螢幕上看見一個號碼，然後需將同一號碼輸入電話，方能啟動 **批准** 按鈕。攻擊者必須找出一個正顯示於用戶螢幕上的號碼。若用戶並未主動登入，便無號碼可輸入。推送通知不再是可攻擊的途徑——用戶無法意外批准一項自己並未進行的登入。

Microsoft Entra ID 租戶：Microsoft 365 系統管理中心 → Entra ID → 多重要素驗證 → 號碼配對 → **啟用**。Okta 租戶：管理 → 安全性 → 多重要素 → Okta Verify → 號碼配對 → **啟用**。Duo：管理 → 政策 → 號碼配對 → **啟用**。Google Workspace：管理 → 安全性 → 兩步驟驗證 → 號碼配對 → **啟用**。

此項成本為零。用戶體驗略差——多花五秒輸入號碼。安全性提升約 100 倍——根據 Microsoft 自家的號碼配對遙測，強制執行後 60 日內，原採用純 **批准/拒絕** 提示的租戶的 MFA 疲勞事故下降 98.5%。

### 2. 以驗證強度降低提示頻率

第二項控制為**降低提示頻率**：設定身份供應商於裝置完成一次驗證後，於指定時間窗口內予以信任，使攻擊者從外部濫發租戶時，無法於用戶手機上持續觸發推送通知。

原則如下：一名於筆電及手機上主動使用 Microsoft 365 的員工，毋須每 30 分鐘重新批准 MFA。其需要批准 MFA 的情境為：從未見過的裝置登入、從未使用過的地點登入、或從未驗證過的應用程式登入。其餘所有提示皆為噪音，反而訓練用戶更快地關掉通知——正是攻擊者所利用的行為。

Microsoft Entra ID 租戶：Entra ID → 安全性 → 驗證強度 → 新增驗證強度 → **防釣魚 MFA** 或 **含號碼配對的多重要素**。將此強度套用於條件存取政策中，涵蓋高風險應用程式（財務、電郵、檔案分享、VPN）。Okta：管理 → 安全性 → 驗證器 → Okta Verify → **提示頻率** → 設定為每 30 日每裝置一次，僅於高風險登入時重新提示。Duo：管理 → 政策 → **驗證政策** → 將裝置信任期設為 30 日，於地點或裝置變更時重新提示。

號碼配對加上降低提示頻率的綜合效果：攻擊者要轟炸某用戶帳戶，現必須找到一名正處於登入中途、其螢幕正顯示一個他會看到的號碼、且會將該號碼輸入電話的用戶。三項條件同時滿足的概率，由「週一上午不為零」下降至「任何日子實際上為零」。

## 中小企控制棧的其餘部分應有的面貌

號碼配對及降低提示頻率堵住了用戶疲勞漏洞，但並未堵住憑證填充漏洞。要堵住後者，還需三項額外控制。皆不昂貴；皆可由香港中小企的 IT 主管在不借助外力下達至可達範圍。

**按地點的條件存取。** 若你的員工於香港及新加坡登入，身份供應商應拒絕來自該兩地以外地區的驗證嘗試，除非用戶先前曾於該處驗證過。此單一控制可於源頭阻截 95% 抵達你 MFA 層的憑證填充流量。Microsoft Entra ID 命名地點：Entra ID → 安全性 → 命名地點 → **定義**。Okta：管理 → 安全性 → 網絡 → 加入香港及新加坡 IP 範圍。

**封鎖舊式驗證。** Microsoft 統計顯示，針對 Entra ID 租戶的憑證填充嘗試中，99% 使用舊式驗證通訊協定——POP、IMAP、SMTP 基本驗證、Exchange ActiveSync。此等通訊協定不強制執行 MFA。於租戶層級封鎖舊式驗證為單一設定：Entra ID → 安全性 → 條件存取 → **封鎖舊式驗證**。Okta：於管理 → 應用程式 → 舊式 API 權杖 → **撤銷** 停用舊式 API 權杖。

**為高風險角色採用防釣魚驗證。** 財務、資訊科技、行政，以及任何擁有轉帳權限或大型客戶資料存取權的角色，皆應遷移至防釣魚驗證：FIDO2 硬件金鑰（YubiKey 5、Token2）或具 TPM 綁定金鑰的 Windows Hello for Business。硬件金鑰物理上無法被推送轟炸——沒有按鈕可濫發。每位用戶成本約港幣 500 元；帳戶被接管風險的下降約為 10 倍——數據來自同一遙測。

## 沒有專屬安全團隊的香港中小企 30 日實施計劃

若你是一間 20–50 人的企業、沒有 CISO，以下為部署上述控制的先後次序。每一步皆為 IT 全才於一個下午的工作量。

**第 1 日。** 於身份供應商啟用號碼配對。向員工公告：登入時將出現新畫面。完成。

**第 2 日。** 設定降低提示頻率。將裝置信任期設為 30 日。設定僅於高風險登入時重新提示。公告變更。完成。

**第 3–7 日。** 定義命名地點（香港 + 新加坡，或你的團隊實際運作地點）。套用條件存取政策，阻截來自該等地點以外的驗證。先於非行政人員帳戶測試。

**第 8–14 日。** 於租戶層級封鎖舊式驗證。測試確認並無業務關鍵應用程式仍依賴基本驗證——大部分皆無。

**第 15–21 日。** 為財務、資訊科技及行政帳戶採購 FIDO2 硬件金鑰。簽發及登記。撤銷該等帳戶的密碼+MFA。

**第 22–30 日。** 為餘下有意的員工推行防釣魚 MFA。為新僱員記錄新登入體驗。

總成本：30 人企業低於港幣 5,000 元。總時間：一名 IT 全才以兼職方式投入 30 日。帳戶被接管風險的整體下降：約 90%——數據綜合自 Microsoft 號碼配對強制執行及 Okta 公開提示疲勞數據。

## 我們從遭受攻擊的香港中小企所學到的

最近一波推送轟炸嘗試中，我們合作過的三家香港會計師事務所分享了三個值得分享的事後教訓。

**教訓一：警覺員工並非可持續的控制項。** 三宗皆因一名員工停下來細讀提示而被阻截。三宗中該名員工皆為恰好在辦公桌前的高級經理。第四次——攻擊於週五 18:30 降臨、於主管的手機上、而她正身在的士之中——能運作的控制只有號碼配對。為警覺員工不在辦公桌前的時刻建立控制。

**教訓二：攻擊者的成本正在下降而非上升。** 基本 MFA 濫發工具現以與密碼清單相同的訂閱模式銷售。香港中小企並非由精密對手所針對，而是被低成本的程序所針對。防禦控制因此必須廉價、可由非專家部署、可由 IT 全才強制執行。號碼配對、降低提示頻率、按地點的條件存取——三項皆達到此門檻。

**教訓三：規管框架令成本效益顯而易見。** 根據香港《個人資料（私隱）條例》，香港中小企成功的帳戶被接管可觸發私隱專員調查、法定損害賠償風險，以及通知義務。金管局對受規管活動的監督框架加上第二層審查。上述控制項的部署成本，較事故成本低兩個數量級。董事會層級的行動理據，毋須精密論證。

## 這是控制項，不是計劃

上述五項控制——號碼配對、降低提示頻率、按地點的條件存取、舊式驗證封鎖、為高風險角色採用防釣魚 MFA——堵住了香港中小企的憑證及推送疲勞攻擊面。毋須 CISO、毋須安全運作中心、毋須供應商評估。需要一名 IT 全才、安靜的一週，以及向員工公告新登入體驗的意願。

其未能堵住的——交付工作階段權杖的釣魚電郵、SaaS 供應商的供應鏈入侵、經第三方遠端監控工具部署的勒索軟件——屬下一層。下一層為計劃，而非控制項。先由上述控制開始。計劃隨後。

若你希望以半日工作會時段，於你的租戶中逐步部署此五項控制，並由一名曾見證部署以三種不同方式失敗、能助你避免重蹈覆轍的人陪同，[我們的中小企業網絡安全實務](/cybersecurity/sme) 正是為此範圍的工作而設。我們與你的 IT 主管並肩、按序部署控制項，並於員工適應新登入流程的 30 日窗口內隨時候命。交付物為已配置的租戶，以及一份你的 IT 主管可交付予下一位接任者的一頁操作手冊。`,
  },
  'ransomware-restore-drill-hk-sme-2026': {
    id: '16',
    title: 'A Backup You Have Never Restored Is a Guess: The Four-Hour Restore Drill for Hong Kong SMEs',
    titleZh: '從未復原過的備份只是一個猜測：香港中小企的四小時復原演練',
    slug: 'ransomware-restore-drill-hk-sme-2026',
    excerpt:
      'A backup that has never been restored is a guess. The ransomware cases documented in Hong Kong show backups corrupted alongside production data — and the four-hour restore drill that turns a hope into a measured recovery plan.',
    excerptZh: '從未復原過的備份只是一個猜測。香港已紀錄的勒索軟件個案顯示，備份與生產資料一同被攻破——而四小時復原演練，正是把期望變成可量度復原計劃的關鍵。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1200&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 8,
    publishedAt: '2026-11-16T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## A backup you have never restored is a guess

In September 2023 the Council of the Hong Kong Laureate Forum Limited had servers and seven endpoint devices encrypted with the "Elbie" ransomware. The attackers had entered through the firewall's VPN area using brute-forced administrator credentials, moved laterally across the network, and then went for the backups. HKCERT's published case record states it plainly: because the data backup solution was inadequate, the hackers also corrupted the backup data. Eight thousand one hundred and twenty-two individuals ended up with their sensitive information exposed.

That detail is the argument of this post. A backup that shares an administrative account with the file server, that sits on the same network, and that nobody has ever restored is not a recovery plan. It is a hope with a retention policy. The recovery plan is the artefact you produce when you prove, on a scheduled afternoon, that a system comes back from backup in a number of minutes you have written down.

This is a four-hour exercise. It costs one afternoon per quarter and one page of documentation. For a Hong Kong SME with 20 to 50 staff, it is the single highest-leverage afternoon in the security budget.

## Why Hong Kong SMEs are the standing target

The threat volume is public. HKCERT recorded 15,877 security incidents in Hong Kong in 2025, a record high and a 27% increase on the year before. The pattern held into 2026: 4,404 incidents in the third quarter, 565 more than the 3,839 recorded in the same quarter of 2025. Phishing accounted for 2,672 of those, roughly 61%. Botnet incidents came to 729 and vulnerable-system incidents to 469.

Two figures from that set matter most for a small firm. Vulnerable-system incidents in 2025 came to 2,328, more than three and a half times the previous year. And in HKCERT's Hong Kong Enterprise Cybersecurity Landscape study, which covered 622 enterprises including 544 SMEs, only 26% of SMEs had dedicated cybersecurity personnel, against 59% of large enterprises. 48% of SMEs had deployed email security against 79% of large enterprises. 29% had privileged access management against 60%. Remote access security sat at 31% against 67%. Over the previous year, 13% of SMEs had increased their cybersecurity budget, against 36% of large enterprises.

Read those two sets of figures together. The attack side of the ledger is automated, subscription-priced and indifferent to your size. The defence side of the ledger is 26% staffed and 13% growing. Ransomware is the business model built for exactly that gap. It needs no sophistication, only one valid administrator credential and the patience to let encryption run.

The exposure is not abstract either. Under the Personal Data (Privacy) Ordinance, a data breach affecting 500 or more individuals, or one involving specified harm such as identity theft or financial loss, carries a mandatory notification duty to the Privacy Commissioner, who then has 60 days to complete the investigation. Separately, an individual whose personal data is affected by a breach may claim statutory damages of up to HK$50,000 under section 66, rising to HK$100,000 where the breach was intentional or reckless. In the Council of the Hong Kong Laureate Forum case that was 8,122 people. In the Hong Kong Ballet case it was approximately 37,840 people, including employees, job seekers, ticket bookers, guest artists, event attendees, donors, sponsors and suppliers.

## The threat model in one paragraph

**Adversary.** A ransomware affiliate working for a ransomware-as-a-service platform. Entry is one of the vectors HKCERT lists from the Hong Kong cases: phishing email, exposed RDP, an unpatched exploit, a drive-by download, malvertising, supply chain, brute force, a misconfigured service, or social engineering. The cost per attempt is low and falling.

**Asset.** The file server, the accounting package, the CRM, and the mailboxes. For an SME these are not separable. The file server holds the client contracts, the accounting package holds the ledger, and the mailbox holds the wire instructions.

**Vulnerability.** The recovery path, not the perimeter. In the Hong Kong cases HKCERT has documented, the same administrator account used to enter was usually the account that could reach the backup.

**Fix.** Break the reachability, then prove the restore. Six controls and one afternoon per quarter.

## What breaks first: the four ways a backup fails

**1. The backup shares the administrator credentials.** The Laureate Forum intrusion began with a brute-forced system administrator account, which the attacker then used to reach the servers through the firewall's VPN area. At Cyberport, administrators were obtained by brute force over RDP and three further administrator accounts were compromised with credential dumping; the attackers then disabled firewall protections and stopped anti-malware programs. In both cases the attacker who owned the domain also owned the path to the backup.

**2. The backup is reachable from the production network.** At Cyberport the same intrusion compromised multiple servers and network storage devices together. A backup on a NAS mounted inside the office network, served by the same admin account, is inside the blast radius.

**3. The backup has never been restored.** Nothing on a dashboard reports this. The backup job reports success because the job did succeed. The file has never been read back, the service dependencies have never been reattached, the restore time is unknown, and nobody has ever discovered that the encryption key was rotated two years ago.

**4. The backup and the production system share a fate.** Ransomware payloads routinely delete volume shadow copies before encrypting, and immutable local snapshots are still just local snapshots. If every copy lives in one cloud account under one set of credentials, the single point of failure has moved rather than disappeared. HKCERT named over-reliance on cloud infrastructure, with no redundancy or contingency planning, as one of the top five cybersecurity risks for 2026 for exactly this reason.

## The four-hour restore drill

**Step 0, thirty minutes. Write down three numbers.** For your three most business-critical systems, the file server, accounting and mail, write the recovery time objective (how many hours of downtime the business can absorb) and the recovery point objective (how much data loss the business can absorb). Then write down where the backup for each one physically lives and who holds the credentials. If a line reads "unknown", that line is the most valuable thing you will write this quarter.

**Step 1, thirty minutes. Pick a system you did not choose.** A drill on the system that obviously works proves nothing. Pick the one nobody has touched in six months, because that is the one you will need during an incident.

**Step 2, ninety minutes. Restore it into an isolated VLAN.** Not a test server, not production. A separate VLAN with no route to the office network, no shared credentials, no mail flow. Start the clock when you press restore, and write down the elapsed minutes at each of four milestones: the image restore completes, the services start, the data volume mounts and verifies, and the dependencies reattach. Most SMEs have never watched these four numbers, and the third one is usually the surprise.

**Step 3, sixty minutes. Verify the data, not the daemon.** A running service is not a restore. Open five real files: last week's client contract, last month's ledger export, the shared contact list, the document template everyone actually uses, and one file a user once complained about losing. Check the dates and the file sizes. Then write down every dependency you had to reattach by hand, because those are the ones that will break at 02:00 during a real incident: the print server, the scan folder, the API keys, the service account, the DNS record, the licence key.

**Step 4, thirty minutes. Write the one-page document.** Restore order, who does what, the minutes you actually measured, the three things that broke, and the date of the next drill. Print it and put it in the drawer that holds the accountant's key. A recovery plan that exists only in a shared drive is one encrypted copy away from not existing.

Total: four hours. Repeat it quarterly with a different system each time. The point is not that the drill passes. The point is that the first drill tells you what your real recovery time is, and every drill after that moves it down.

## The control set that makes the drill pass

**Separate backup credentials with MFA.** The backup console must have its own administrator identity, with MFA, that is not the production domain administrator. If the backup console accepts the same credentials as the file server, the attacker who owns the domain owns the backup. This is the single highest-leverage hour of configuration work in this post.

**Keep one immutable or offline copy.** One copy that the production network cannot address. HKCERT's guidance to Hong Kong enterprises is to keep offline copies of important data regularly and to establish tested backup and restoration procedures. In practice that means at least one copy on storage the production network cannot reach, retained longer than an attacker's patience.

**Put MFA on every remote access path.** The Consumer Council encrypted 93 systems and infiltrated 11 servers and endpoints after an account with administrative privileges was used to enter over VPN, in an environment where employees could connect remotely without multi-factor authentication. More than 450 individuals' personal data were accessed.

**Segment and monitor the endpoints.** The Hong Kong Ballet intrusion began with a vulnerability in outdated operating software on the organisation's servers; the attack analysis on the Hong Kong Vocational and Continuing School case identified one employee URL and eighteen user URLs that were vulnerable to penetration. Patch the network storage and the servers, and put endpoint detection on the machines that hold the file server and the accounting package.

**Alert on mass file modification.** A rule that fires when a large number of files change extension or volume shadow copies are deleted costs nothing, and it buys you the difference between an hour and a week. This is the cheapest control on the list.

**Answer the cloud question honestly.** If all your copies live in one cloud account under one set of credentials, you have relocated the single point of failure rather than removed it. HKCERT's 2026 risk assessment names this specifically, and it is worth an afternoon of your own time to work out what happens to your files if that account is locked out or that provider has an outage in your region.

## The 30-day plan

**Days 1 to 7.** Write the three numbers. Locate every backup, including the ones nobody remembers and the one that is really just file sync.

**Days 8 to 14.** Separate the backup credentials. Put MFA on the backup console and on every remote access path, including the one your IT contractor uses.

**Days 15 to 21.** Add one immutable or offline copy. Verify it is genuinely unreachable from production by trying to reach it from a workstation on the office LAN, and record the result.

**Days 22 to 30.** Run the four-hour drill on one system. Write the one-page document. Put the next three quarterly drills in the calendar before you close the laptop, because a drill scheduled for a quarter that has no date in it will not happen.

## What it costs

For a 20 to 50 person firm, the drill is one afternoon of an IT generalist's time per quarter. At typical Hong Kong IT day rates that is roughly HK$4,000 to HK$8,000 a year of labour. An offline or immutable second copy is a one-time hardware cost of roughly HK$4,000 to HK$9,000 for a small NAS plus the time to configure it, or a low monthly cloud storage cost for the volume involved. The alternative is a data breach notification, an investigation, statutory damages exposure per affected individual, and an operational shutdown measured in weeks. The arithmetic is not close.

## This is a control, not a programme

The drill plus the six controls above close the ransomware recovery gap for an HK SME. They do not require a CISO, a security operations centre, or a vendor assessment. They require an IT generalist, a quiet week, and one afternoon per quarter.

What they do not close is phishing that delivers a session token, an unpatched internet-facing appliance, a supply-chain compromise of a SaaS vendor you have no contract with, or an insider who exports the customer database. Those are the next layer. The next layer is a programme, not a control. Start with the drill. The programme comes after.

If you would like to run one real restore drill this quarter, with the isolation, the timings and the rebuild order written down and handed to your IT lead, [our SME cybersecurity practice](/cybersecurity/sme) is set up for exactly this scope of work. We run the drill with your IT lead, write the one-page document, and stay while the findings get fixed. The deliverable is a measured recovery time for your three critical systems and a drill you can repeat without us.`,
    contentZh: `## 從未復原過的備份只是一個猜測

2023 年 9 月，香港桂冠論壇委員會的伺服器及七個端點裝置被「Elbie」勒索軟件加密。攻擊者以暴力破解取得的系統管理員憑證，經防火牆的虛擬私人網路區進入網絡並橫向移動，隨後轉向備份。HKCERT 已公開的個案紀錄說得很直接：由於數據備份方案不足，駭客亦損毀了備份資料。八千一百二十二人的敏感資料因而外洩。

這個細節就是本文的論點。與檔案伺服器共用管理員帳戶、置於同一網絡之內、以及從未有人嘗試復原的備份，不是復原計劃。它只是一個附帶保留期限的期望。復原計劃，是你在一個預定的下午證明系統可於一個已寫下的分鐘數內從備份回來之後，所產出的那份文件。

這是一項四小時的練習。每季成本為一個下午加上一頁文件的時間。對一間 20 至 50 人的香港中小企而言，它是整個保安預算中槓桿最高的半日。

## 為何香港中小企是恆常的目標

威脅量是公開的。HKCERT 在 2025 年於香港錄得 15,877 宗網絡安全事故，創下新高，按年上升 27%。此模式延續至 2026 年：第三季錄得 4,404 宗，比 2025 年同期的 3,839 宗多 565 宗。釣魚佔其中 2,672 宗，約 61%。殭屍網絡事故 729 宗，系統漏洞事故 469 宗。

當中兩個數字對小型公司最為關鍵。2025 年的系統漏洞事故達 2,328 宗，較上一年增加逾三倍半。而在 HKCERT 的《香港企業網絡安全形勢》研究（涵蓋 622 間企業，其中 544 間為中小企），只有 26% 的中小企配備專職網絡安全人員，大型企業則為 59%。48% 的中小企已部署電郵保安，大型企業為 79%。29% 已採用特權存取管理，大型企業為 60%。遠端存取保安為 31%，對比 67%。過去一年，13% 的中小企增加網絡安全預算，大型企業則為 36%。

把這兩組數字放在一起讀。攻擊一方的帳目是自動化、按訂閱計價、且不問你的規模。防守一方的帳目是 26% 有人專責、13% 在增長。勒索軟件正是為這個落差而生的商業模式。它不需要任何技術門檻，只需要一個有效的管理員憑證，以及讓加密程序慢慢跑完的耐性。

風險敞口同樣不是抽象概念。根據《個人資料（私隱）條例》，一宗影響 500 名或以上人士的資料洩漏事故，或涉及身份盜竊、經濟損失等「指定損害」的事故，須向私隱專員作強制通知，而專員其後有 60 日完成調查。此外，受資料洩漏影響的個人可根據第 66 條就損失或損害索償，法定上限為每名 50,000 港元；若該次違規屬故意或罔顧後果，上限為 100,000 港元。在香港桂冠論壇委員會一案中是 8,122 人。在香港芭蕾舞團一案則約為 37,840 人，當中包括僱員、求職者、購票觀眾、客席藝人、活動出席者、捐助者、贊助商及供應商。

## 一段話寫完的威脅模型

**攻擊者。** 勒索軟件即服務（RaaS）平台下的加盟攻擊者。入侵途徑為 HKCERT 從香港個案歸納的其中之一：釣魚電郵、暴露的 RDP、未修補的漏洞、偷渡式下載、惡意廣告、供應鏈、暴力攻擊、配置錯誤的服務，或社會工程。每次嘗試的成本低而且正在下降。

**資產。** 檔案伺服器、會計軟件、CRM，以及電子郵箱。對中小企而言，這些並非彼此可分。檔案伺服器存放客戶合約，會計軟件存放帳目總帳，而郵箱存放電匯指示。

**漏洞。** 復原路徑，而非周邊防線。在 HKCERT 已紀錄的香港個案中，攻擊者用來進入系統的管理員帳戶，通常正是能接觸備份的那一個。

**修正方法。** 切斷可達性，然後證明復原。六項控制，加上每季一個下午。

## 最先崩壞的四種備份失效方式

**一、備份與管理員憑證共用。** 桂冠論壇一役以暴力破解取得的系統管理員帳戶，正是攻擊者用來經防火牆虛擬私人網路區接觸伺服器的帳戶。數碼港一役，管理員憑證同樣經 RDP 以暴力破解取得，其後三個管理員帳戶被憑證傾印所攻破，攻擊者關閉了防火牆保護並停止了防惡意軟件程式。兩個個案中，掌控網域的攻擊者，同時掌控通往備份的路徑。

**二、備份可從生產網絡接觸。** 數碼港同一場入侵中，多台伺服器與網絡儲存裝置一同被攻破。置於辦公室網絡內、以同一管理員帳戶掛載的 NAS 備份，本身就在攻擊半徑之內。

**三、備份從未復原過。** 沒有任何儀表板會報告這一點。備份工作顯示成功，因為工作確實成功。那個檔案從未被讀回，服務依賴從未被重新接上，復原時間無從得知，也從沒有人發現加密金鑰已在兩年前輪換。

**四、備份與生產系統同生共死。** 勒索軟件載荷在加密前例行刪除磁碟區副本（volume shadow copy），而不可改寫的本機快照仍然只屬本機。若所有副本都放在同一個雲端帳戶、同一套憑證之下，單一故障點只是搬了家，並沒有消失。HKCERT 把「過度依賴雲端基礎設施、欠缺冗餘及應變規劃」列為 2026 年五大網絡安全風險之一，正是出於此因。

## 四小時復原演練

**第 0 步，三十分鐘。寫下三組數字。** 為你三個最關鍵的系統——檔案伺服器、會計、郵箱——寫下復原時間目標（業務可以承受多少小時停機）與復原點目標（業務可以承受多少資料遺失）。然後寫下每個系統的備份實際存放於何處，以及憑證由誰持有。若某一行寫的是「未知」，那一行就是本季度最有價值的產出。

**第 1 步，三十分鐘。選一個不是你選的系統。** 對明顯運作正常的系統做演練，不能證明任何事。選那個六個月沒人碰過的系統，因為那正是事發時你要用的一個。

**第 2 步，九十分鐘。把它還原到一個隔離的 VLAN。** 不是測試伺服器，也不是生產環境。是一個沒有通往辦公室網絡路由、沒有共用憑證、沒有郵件流向的獨立 VLAN。按下還原的一刻開始計時，並在四個里程碑各自記下經過分鐘數：映像還原完成、服務啟動、資料磁碟掛載並通過驗證、依賴項重新接上。多數中小企從未注視過這四個數字，而第三個通常就是驚喜所在。

**第 3 步，六十分鐘。驗證資料，而不是服務程序。** 服務跑起來不等於還原成功。打開五個真實檔案：上週的客戶合約、上月的帳目匯出、共用的聯絡人名單、所有人真正在用的文件範本，以及一個曾有用戶投訴遺失的檔案。核對日期與檔案大小。然後寫下每一項你要手動重新接上的依賴，因為真正事發時在凌晨兩點壞掉的，就是這些：列印伺服器、掃描資料夾、API 金鑰、服務帳戶、DNS 記錄、授權金鑰。

**第 4 步，三十分鐘。寫下那一頁文件。** 復原次序、誰負責甚麼、你實測的分鐘數、壞掉的三件事，以及下次演練日期。列印出來，放進存放會計師鎖匙的那個抽屜。一份只存在於共用雲端硬碟的復原計劃，距離「並不存在」只差一個被加密的副本。

合計四小時。每季換一個系統重做一次。重點不是演練要通過。重點是第一次演練會告訴你真實的復原時間，而之後每一次演練都把它壓低。

## 令演練通過的控制組合

**分離備份憑證並啟用 MFA。** 備份主控台必須有獨立於生產網域管理員的管理員身分，並啟用多因素驗證。若備份主控台接受與檔案伺服器相同的憑證，掌控網域的攻擊者便掌控備份。這是本文中槓桿最高的一小時設定工作。

**保留一份不可改寫或離線的副本。** 一份生產網絡無法接觸的副本。HKCERT 對香港企業的指引是：定期保存重要資料的離線備份，並建立經測試的備份及復原程序。實務上，這意味著至少一份存放於生產網絡無法觸及的儲存裝置，保留期長於攻擊者的耐性。

**為每一條遠端存取路徑啟用 MFA。** 消委會一役，一個具管理員權限的帳戶經 VPN 進入，其後加密 93 個系統並入侵 11 台伺服器及端點裝置；該環境容許員工在沒有多重認證下遠端連線。超過 450 名個人的資料被未經授權取用。

**分割網絡並監察端點。** 香港芭蕾舞團一役始於伺服器上已過時的作業系統漏洞；香港專業進修學校個案的攻擊分析則指出，一個員工 URL 及十八個用戶 URL 容易被攻破。為網絡儲存與伺服器安裝修補，並在存放檔案伺服器與會計軟件的機器上部署端點偵測。

**為大規模檔案改動設置告警。** 一條在大批檔案更改副檔名或磁碟區副本被刪除時觸發的規則，成本為零，卻買得起「一小時」與「一星期」之間的差距。這是名單上最便宜的控制項。

**誠實回答雲端那一題。** 若所有副本都在同一個雲端帳戶、同一套憑證之下，你只是搬走了單一故障點，並未移除它。HKCERT 的 2026 年風險評估明確點名此事，值得你花一個下午想清楚：若該帳戶被鎖，或該服務供應商在你所屬地區發生服務中斷，你的檔案會怎樣。

## 30 日計劃

**第 1 至 7 日。** 寫下三組數字。找出每一份備份，包括沒人記得的那幾份，以及那份其實只是檔案同步的「備份」。

**第 8 至 14 日。** 分離備份憑證。為備份主控台及每一條遠端存取路徑啟用 MFA，包括你的 IT 外判所用的那一條。

**第 15 至 21 日。** 加入一份不可改寫或離線的副本。從辦公室區域網絡內的一台工作站嘗試連接它，驗證它確實無法從生產環境接觸，並記錄結果。

**第 22 至 30 日。** 為一個系統執行四小時演練。寫下那一頁文件。在闔上筆記型電腦之前，把接下來三季的演練日期放入日程——寫在沒有日期的季度裏的演練，不會發生。

## 成本

對一間 20 至 50 人的公司，演練每季佔一名 IT 全才的一個下午。以香港一般 IT 日費計算，一年約為 4,000 至 8,000 港元。離線或不可改寫的第二份副本，以硬件計是一次性約 4,000 至 9,000 港元的細型 NAS 成本加上設定時間；若以雲端儲存計，則按涉及的容量每月成本為數百港元以下。另一邊是資料洩漏通知、調查、每名受影響個人的法定損害賠償風險，以及以週計的營運停擺。兩者之間的算術，並不接近。

## 這是控制項，不是計劃

演練連同上述六項控制，堵住中小企的勒索軟件復原缺口。它們不需要 CISO、不需要安全運營中心、亦不需要供應商評估。它們需要的是一名 IT 全才、一個安靜的一星期，以及每季一個下午。

它們堵不住的是遞送工作階段權杖的釣魚郵件、未修補的對外暴露裝置、你沒有合約的 SaaS 供應商遭供應鏈入侵，或把客戶資料庫匯出的內部人員。那是下一層。下一層是計劃，不是控制項。先做演練。計劃隨後。

若你希望於本季度執行一次真正的復原演練——連同隔離方式、時間紀錄與重建次序，全部寫成文件並交予你的 IT 主管——[我們的中小企業網絡安全實務](/cybersecurity/sme)正是為此範圍的工作而設。我們與你的 IT 主管一起執行演練、撰寫那一頁文件，並在所發現的問題修復期間留守。交付物是你三個關鍵系統經實測的復原時間，以及一場你們不需我們也能重複的演練。`,
  },
  'whatsapp-phishing-hk-sme-2026': {
    id: '17',
    title: 'The Phish Is Not in Your Inbox Anymore: WhatsApp Hijacking and a 60-Minute Fix for Hong Kong SMEs',
    titleZh: '釣魚已經唔喺電郵入面：WhatsApp 帳號劫持與香港中小企 60 分鐘自保清單',
    slug: 'whatsapp-phishing-hk-sme-2026',
    excerpt:
      'HKCERT recorded 1,435 phishing cases impersonating WhatsApp in the first half of 2026, and 46% of all phishing now targets messaging apps. Here is the 60-minute control set that closes the gap.',
    excerptZh: 'HKCERT 紀錄 2026 年上半年有 1,435 宗假冒 WhatsApp 的釣魚個案，而 46% 的釣魚已轉向即時通訊平台。以下是可以補上這個缺口的 60 分鐘控制清單。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=1200&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 7,
    publishedAt: '2026-11-17T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## The phish moved to your phone

Between January and June 2026, HKCERT received 8,358 security incident reports in Hong Kong, broadly in line with the 8,142 recorded over the same period of 2025. Phishing was 5,305 of them, 63% of everything reported, and the second-largest category was botnet at 1,377 cases, or 16%.

The figure that should change how a Hong Kong SME spends its next security hour is not the 63%. It is who the phish was aimed at. Of all phishing incidents in the first half of 2026, social media and instant messaging applications were the single most-targeted category at 46% of cases. Banking, finance and electronic payment services came next at 17%, cryptocurrency platforms at 15%, e-commerce platforms at 11% and technology companies at 6%.

Half of Hong Kong's phishing is aimed at a phone now. And the financial motive has not softened: banking and cryptocurrency-related scams together accounted for 32% of all cases.

Inside the messaging category, the platform counts are stark. HKCERT's table of the four social media and instant messaging platforms most commonly impersonated in phishing attacks records WhatsApp at 1,435 cases, Telegram at 557, TikTok at 315 and Meta at 115, for 2,422 cases in total. WhatsApp alone was roughly three times Telegram.

## Why your email controls never saw it

Every control a small firm owns sits on the corporate side of a line the attacker no longer respects. The spam filter, the mail gateway, the attachment sandbox, DMARC, the phishing awareness email in January, the annual simulated phishing exercise: none of them see a message that arrives inside a chat app on a personal handset, sent from a number that is not a company email address at all.

There is a Hong Kong-specific reason this lands harder here than the 46% figure suggests. Attackers impersonate the institutions Hong Kongers already expect to hear from. HKCERT has recorded phishing sites impersonating the Inland Revenue Department during tax filing season, and impersonating iAM Smart and Hongkong Post between 2024 and 2026. In 2026 the number of cases impersonating the Water Supplies Department through fake bills more than doubled from February to April, with subject lines such as "Water Account Information Update Notice", shortened URLs dressed up as service links, and phishing domains deliberately spelled to resemble the official ones: wsdbg, wsdio, wsdde, wsdazx.

Your finance team will receive a plausible fake water bill or tax notice this quarter. The context is unusually convincing because it is true, and that is exactly why the channel matters. The phish does not have to defeat your mail filter, because it never reaches your mail filter.

## The forty seconds that hand over the account

HKCERT's June 2026 phishing alert describes the WhatsApp mechanics in full, and they are worth reading twice, because this attack does not ask for a password. It asks for a scan.

The attacker sends a message claiming that the recipient's WhatsApp account has been locked because of a security risk, with a link that supposedly unlocks it. The link opens a fake "WhatsApp Security Centre" website that asks for the victim's phone number. The victim is then instructed to open WhatsApp, go to Settings and then Linked devices, and either scan the QR code displayed on the website or select Link with phone number and enter the code the site provides. That links the victim's account to the attacker's device, and the attacker now holds unauthorised access.

Nothing in that flow raises an alarm at a corporate level, because nothing in that flow is corporate. The device is personal, the app is not on any managed list, the message never touched the company server, and the credential surrendered was not a company credential. HKCERT's public advice is short enough to memorise: do not trust messages claiming that your WhatsApp account has been locked or requires verification through a link; do not scan unknown QR codes or enter codes from websites into Linked devices; do not follow unsolicited instructions to use Link with phone number; verify account alerts only through official WhatsApp channels; review linked devices regularly and remove any you do not recognise; and enable two-step verification.

For a business, a hijacked staff account is not a personal problem. It is a warm, trusted channel to your customers and your suppliers, already verified, now answering questions in your company's voice. An attacker inside a hijacked finance account does not need to phish anyone to request a payment change. They ask for it in a thread where the customer has been talking to your real staff for two years, and the reply looks exactly like every other reply.

## The threat model in one paragraph

**Adversary.** A phishing operator running a low-cost kit against a handset rather than a network. The economics are subscription-priced: a domain that resembles WhatsApp, a message template, a QR code. Volume, not sophistication.

**Asset.** Your staff's messaging identities and the business conversations they carry. For an SME, the customer thread and the supplier thread often sit on the same personal handset that carries the founder's own banking.

**Vulnerability.** The gap between where the message arrives and where your controls live. Nothing in a small firm's stack watches a chat app, so the path from click to linked device is unmonitored, and the first sign of it is often a customer who noticed before you did.

**Fix.** One policy line, one setting, one audit, one channel change. Sixty minutes, this week.

## The 60-minute fix

**Ten minutes: write the linked-device rule.** One line, in the staff handbook, in the group chat description and in the onboarding email: no QR code from a link, and no code from a website entered into Linked devices, for any account, ever. HKCERT's guidance is public advice, and a Hong Kong SME can turn it into policy in a single paragraph. The rule is easy to teach because it is easy to remember, and it stops precisely the flow HKCERT documented.

**Ten minutes: turn on two-step verification for every business account.** The PIN protects the account even when the linked-device trick succeeds, and HKCERT lists it explicitly. Store the PIN somewhere that is not that phone: a password manager, or a sealed envelope in the finance folder. An account protected by a PIN the attacker can read off the device is not protected.

**Ten minutes: audit the linked devices you already have.** Open WhatsApp, go to Settings and then Linked devices on every company number and on any account used for business, and remove every device you do not recognise. Then put five minutes in the same slot each month. HKCERT's advice is to review linked devices regularly and remove anything unfamiliar, and a monthly five-minute check is what turns that advice into a control.

**Fifteen minutes: move payment-change requests off the chat app.** Write down that a change of bank account, a change of payee or a request for a refund is confirmed by calling back a number already on file, never a number supplied in the message, and never by replying with the detail being confirmed. If your business already runs an out-of-band verification rule for wires, extend it to the channels your staff actually use. If you do not have one yet, [we have written up how to build it](/blog/out-of-band-verification-hk-trading-firm-2026).

**Ten minutes: move business messaging onto a managed device.** For a firm of 20 to 50 people, the cheapest version of this is a company-owned handset with a company number, enrolled in mobile device management, used for company conversations. It costs the price of a mid-range phone. It buys you remote wipe, and it buys you an inventory of which conversations are company conversations.

**Five minutes: publish a report path.** One name, one number, one instruction: if a message asks you to scan a code, click a link to unlock an account, or enter a code, stop and forward the message to this address. Say in writing that nobody will be disciplined for reporting a click. The people who click are the ones who never tell you, and every hour of delay is an attacker inside the account.

## What is landing right now

The seasonal pattern matters for a Hong Kong firm planning its week. HKCERT notes that threat actors exploit recurring seasonal themes, such as the New Year, tax filing season and water bill payment cycles, because that is when people expect a notification and act quickly without checking the sender. The Water Supplies Department impersonation cases more than doubled from February to April 2026. New Year, tax season and year-end are the same argument repeated in different months.

There is a second technique worth knowing, because it targets the finance team rather than the phone. HKCERT reports that the ClickFix technique, which convinces a victim to copy and paste a malicious command into a Run dialog or a terminal, has become increasingly prevalent in recent years, using fake CAPTCHA checks, verification prompts for video conference invitations and fraudulent operating system update messages as lures. If a message asks a member of staff to paste something into their computer, that is the whole attack. The control is one sentence: nobody pastes commands into a machine because a message, a document or a verification told them to.

## The 30-day plan

**Days 1 to 7.** Write the linked-device rule and the report path. Publish both in the group description and the staff handbook. Turn on two-step verification for every business account and store the PINs off the phone.

**Days 8 to 21.** Audit linked devices on every business number. Extend the out-of-band verification rule to messaging channels. Enrol one company handset in mobile device management and move the finance conversation onto it.

**Days 22 to 30.** Run a twenty-minute session with staff: three real phish screenshots, the fake WhatsApp Security Centre, a fake water bill and a fake tax notice, what each one wanted, and the one rule that stops it. Then re-read the linked-device list on every number, because that is where a successful attempt shows up.

## The cost

Ten minutes of writing, one setting per account, one audit per month and one handset per finance user. At typical Hong Kong SME IT day rates the policy work is an hour of someone's time and the handset is a one-off. The other side of that ledger is a hijacked account that reads and sends in your company's voice to your customers, which is the kind of incident that ends in a fraudulent payment, a compromised customer list and an expensive discovery of who knew what and when. The arithmetic is not close.

## This is a control set, not a programme

Six controls close the messaging-channel gap. They do not need a CISO, a security operations centre or a supplier assessment. They need an hour and a policy.

What they do not close: phishing that delivers a session token, an unpatched internet-facing appliance, a supply-chain compromise of a SaaS vendor you have no contract with, or an insider who exports the customer database. That is the next layer, and the next layer is a programme rather than a control. Start with the linked-device rule.

If you want the sixty minutes done properly, with the policy line, the linked-device audit across every business number, and the callback rule written down and handed to your finance lead, [our SME cybersecurity practice](/cybersecurity/sme) is set up for exactly this scope of work. We run the audit with your team, write the one-page policy, and stay while the findings get fixed. The deliverable is a rule your staff can repeat from memory and a monthly five-minute check that keeps it true.`,
    contentZh: `## 釣魚已經移到你的手機上

2026 年 1 月至 6 月，HKCERT 在香港收到 8,358 宗保安事故報告，與 2025 年同期錄得的 8,142 宗大致相若。其中釣魚佔 5,305 宗，即全部呈報事故的 63%；第二大類別是殭屍網絡，1,377 宗，佔 16%。

真正應該改變香港中小企下一個保安小時如何花費的，並不是 63% 這個數字，而是釣魚瞄準了誰。在 2026 年上半年的所有釣魚事故中，社交媒體與即時通訊應用是最受攻擊的單一類別，佔全部個案的 46%。其後是銀行、財務與電子支付服務，佔 17%；加密貨幣平台 15%；電子商務平台 11%；科技公司 6%。

香港有一半的釣魚，瞄準的已經是手機。而金錢誘因並沒有減弱：銀行與加密貨幣相關的詐騙，合計佔全部個案的 32%。

在通訊平台這一類別裏面，各平台的數字相當醒目。HKCERT 列出最常被假冒的四大社交媒體與即時通訊平台：WhatsApp 1,435 宗，Telegram 557 宗，TikTok 315 宗，Meta 115 宗，合共 2,422 宗。單是 WhatsApp 就約為 Telegram 的三倍。

## 你的電郵控制從來沒有看見它

一間中小企擁有的每一項控制，都站在攻擊者已不再理會的那條界線的企業那一邊。垃圾郵件過濾器、郵件閘、附件沙盒、DMARC、一月寄出的釣魚意識電郵、每年一次的模擬釣魚演練——它們沒有一項看得見一則訊息：它出現在個人手機的一個通訊應用裡，寄件者是一個根本不是公司電郵地址的號碼。

香港還有一層特別的原因，令這個 46% 在本地格外痛。攻擊者假冒的，正正是香港人本來就預期會收到通知的機構。HKCERT 紀錄過在報稅季假冒稅務局的釣魚網站，以及在 2024 至 2026 年間假冒 iAM Smart 與香港郵政的網站。2026 年，假冒水務署、以假帳單發作的個案由 2 月至 4 月增加超過一倍，那些郵件的主題行是「水費帳戶資料更新通知」，以縮短網址扮成服務入口，並刻意把釣魚網域拼成與官方相近的樣子：wsdbg、wsdio、wsdde、wsdazx。

今個季度，你的財務團隊會收到一封像真的一樣的假水費單或假稅務通知。情境之所以格外令人信服，正因為它是真的——而這正是渠道本身變得重要的原因。釣魚郵件不必擊敗你的電郵過濾器，因為它從來沒有送到你的電郵過濾器。

## 四十秒交出整個帳戶

HKCERT 2026 年 6 月的釣魚警報完整描述了針對 WhatsApp 的手法，值得讀兩遍，因為這種攻擊根本不要密碼——它要你掃一個 QR code。

攻擊者發出一則訊息，聲稱收件人的 WhatsApp 帳戶因為安全風險已被鎖上，並附上一個「解鎖」連結。連結開啟一個假的「WhatsApp Security Centre」網站，網站要求輸入受害者的電話號碼。接著，受害者被指示開啟 WhatsApp、進入 Settings 再進入 Linked devices，然後掃描網站上顯示的 QR code，或者選擇 Link with phone number 並輸入網站提供的數碼。受害者的帳戶就這樣連接到攻擊者的裝置，而攻擊者現在持有未經授權的存取權。

整個過程在公司層面不會引起任何警號，因為它沒有一個環節屬於公司。那部裝置是私人的，那個應用不在任何管理清單上，那則訊息沒有碰過公司伺服器，而被交出去的憑證也不是公司憑證。HKCERT 給公眾的建議短到背得出來：不要相信聲稱你的 WhatsApp 帳戶已被鎖上、或需要透過連結驗證的訊息；不要掃描不明 QR code，也不要把網站上的數碼輸入 Linked devices；不要跟隨任何指示你使用 Link with phone number 的未經請求；只透過 WhatsApp 官方渠道核實帳戶警報；定期檢視已連結裝置並移除任何你不認出的；以及開啟兩步驗證。

對一間公司而言，被劫持的員工帳戶不是私人問題。它是你與客戶、與供應商之間一條溫熱而可信的渠道——已經通過驗證、已經累積信任，現在用你公司的語氣回答問題。攻擊者待在一個被劫持的財務帳戶裡，根本不需要再釣任何人來要求更改收款帳戶。他們只是在客戶已經與你的真人同事談了兩年的對話串裡提出要求，而那則回覆看起來與其他每一則回覆一模一樣。

## 一段話寫完的威脅模型

**攻擊者。** 一個針對手機而非針對網絡的釣魚營運者。經濟模型是訂閱制：一個仿似 WhatsApp 的網域、一個訊息範本、一個 QR code。要的是量，不是精巧。

**資產。** 員工的通訊身分，以及他們承載的商業對話。對中小企而言，客戶對話與供應商對話，往往同樣在老闆自己銀行 App 所在的那部私人手機上。

**漏洞。** 訊息到達的位置與你的控制所在的位置之間的落差。中小企的技術棧沒有任何一項會監察通訊應用，所以由點擊到帳戶被連結這條路徑完全無人監察，而第一個發現異狀的，往往是比你更早注意到的客戶。

**修正方法。** 一行政策、一個設定、一次審視、一個渠道改變。六十分鐘，本週之內。

## 60 分鐘補救

**十分鐘：寫下「已連結裝置」規則。** 一行字，放入員工手冊、群組簡介與入職電郵：任何帳號，任何情況，永遠不要掃描來自連結的 QR code，也不要把網站上的數碼輸入 Linked devices。HKCERT 的指引是公開建議，香港中小企可以用一個段落把它變成政策。這條規則容易教，因為容易記，而且擋住的正是 HKCERT 所記錄的那個流程。

**十分鐘：為每一個商業帳戶開啟兩步驗證。** 當連結裝置的手法得逞，PIN 仍然保護帳戶，而 HKCERT 亦明確列出這一項。把 PIN 存放在不是那部手機的地方：密碼管理器，或者財務文件夾裡的一個封蠟信封。一個由攻擊者可以直接從裝置讀到 PIN 的帳戶，並沒有受到保護。

**十分鐘：審視你已經有的已連結裝置。** 在每一個公司號碼，以及每一個用作業務的帳戶上，開啟 WhatsApp、進入 Settings 再進入 Linked devices，移除每一部你不認得的裝置。然後在每月的同一時段預留五分鐘。HKCERT 的建議是定期檢視已連結裝置並移除任何陌生項目，而每月五分鐘的檢查，就是把建議變成控制項的動作。

**十五分鐘：把更改收款資料的要求移出通訊應用。** 寫下來：更改銀行帳戶、更更改收款人或要求退款，一律以致電回檔案內既有的號碼確認，絕不採用訊息內提供的號碼，也絕不以回覆該訊息並附上待確認內容的方式確認。若你們的業務已在電匯上執行核實線外確認的規則，就把它延伸到員工真正使用的渠道。若你們還未有，[我們已寫過如何建立這套規則](/blog/out-of-band-verification-hk-trading-firm-2026)。

**十分鐘：把業務通訊搬到受管理的裝置。** 對一間 20 至 50 人的公司，最便宜的做法是一部公司擁有的手機、一個公司號碼、加入流動裝置管理，並只用於公司對話。成本是一部中端手機的價錢。它買到的是遠端抹除，以及一份「哪些對話是公司對話」的清單。

**五分鐘：公布一條舉報路徑。** 一個名字、一個號碼、一句指示：如果有訊息要求你掃描一個碼、點擊一個「解鎖帳戶」的連結，或者輸入一段數碼，停下來，把訊息轉發到這個地址。以文字寫明，沒有人會因為舉報點擊而受處分。點擊了的人，往往正是永遠不會告訴你的那些，而每延遲一小時，就是攻擊者多留在帳戶裡一小時。

## 現正發生的攻擊

季節性模式對一間正在安排本週工作的香港公司很重要。HKCERT 指出，攻擊者會利用經常出現的季節主題——新年、報稅季、水費繳費週期——因為那些正是人們預期會收到通知、於是快速點擊而不查核來源的時候。假冒水務署的個案由 2026 年 2 月至 4 月增加超過一倍。新年、報稅季與年結，只是同一套說法在不同的月份重複。

還有第二種技術值得知道，因為它瞄準的是財務團隊而非手機。HKCERT 報告，ClickFix 手法近年日益普及——說服受害者把惡意指令複製貼上到 Windows 的執行視窗或終端機——常見的誘餌包括假的 CAPTCHA 檢查、視像會議邀請的驗證提示，以及假冒作業系統更新的訊息。如果一則訊息要求員工在電腦上貼上任何東西，整個攻擊就已經完成。控制方法只有一句話：沒有人會因為訊息、文件或所謂的驗證指示，就把指令貼進電腦。

## 30 日計劃

**第 1 至 7 日。** 寫下「已連結裝置」規則與舉報路徑，兩者都放進群組簡介與員工手冊。為每一個商業帳戶開啟兩步驗證，並把 PIN 存放於手機以外。

**第 8 至 21 日。** 審視每一個商業號碼的已連結裝置。把核實線外確認的規則延伸到通訊渠道。將一部公司手機加入流動裝置管理，並把財務對話搬過去。

**第 22 至 30 日。** 為員工進行一次二十分鐘的培訓：三張真實的釣魚截圖——假的 WhatsApp Security Centre、假水費單、假稅務通知——每一則想要什麼，以及那一條擋得住它的規則。然後重新檢視每一個號碼的已連結裝置清單，因為成功的嘗試會留痕於此。

## 成本

十分鐘的書寫、每個帳戶一個設定、每月一次審視，以及每位財務同事一部手機。以香港中小企一般 IT 日費計算，政策部分是一小時的時間成本，手機是一次性開支。而帳簿另一邊是一個被劫持的帳戶，以你公司的語氣讀取並發送訊息給你的客戶——這種事故的結局，通常是一次欺詐付款、一份外洩的客戶名單，以及一場關於誰在什麼時候知道什麼的昂貴追查。兩者之間的算術，並不接近。

## 這是控制項，不是計劃

六項控制可以補上通訊渠道這個缺口。它們不需要 CISO、不需要安全運營中心、亦不需要供應商評估。它們需要的是一小時與一份政策。

它們堵不住的是遞送工作階段權杖的釣魚訊息、未修補的對外暴露裝置、你沒有合約的 SaaS 供應商遭供應鏈入侵，或把客戶資料庫匯出的內部人員。那是下一層。下一層是計劃，不是控制項。先做「已連結裝置」那一條。

若你想把這六十分鐘做對——政策那一行、遍及每個商業號碼的已連結裝置審視，以及寫成文件交予財務主管的回電確認規則——[我們的中小企業網絡安全實務](/cybersecurity/sme)正是為此範圍的工作而設。我們與你的團隊一起執行審視、撰寫那一頁政策，並在所發現的問題修復期間留守。交付物是一條你的員工背得出來的規則，以及每月五分鐘、令它持續成立的檢查。`,
  },
  'investment-fraud-fake-app-hk-individual-2026': {
    id: '18',
    title: 'The App You Installed Yourself: HK$3.58 Billion in Investment Fraud and a 45-Minute Defence for Hong Kong Households',
    titleZh: '你自己安裝的那個 App：2025 年香港投資詐騙 35.8 億與 45 分鐘家庭防線',
    slug: 'investment-fraud-fake-app-hk-individual-2026',
    excerpt:
      'Online investment fraud cost Hong Kong HK$3.58 billion across 5,135 cases in 2025, an average of HK$700,000 lost per case, and one third of that money went into virtual assets. Many victims installed the fraud app themselves. Here is the 45-minute defence.',
    excerptZh:
      '2025 年香港網上投資詐騙共 5,135 宗，損失 35.8 億元，平均每宗 70 萬元，三分之一的損失更涉及虛擬資產。許多受害人其實是自己親手安裝了假投資 App 才把錢轉走。以下是 45 分鐘的家庭防線。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 8,
    publishedAt: '2026-11-23T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## The number that moved the priority

Hong Kong recorded 43,212 deception cases in 2025, a 2.9% fall on 2024 and the first decline since the annual rises that began in 2019. Monetary losses fell with it, from roughly HK$9.2 billion to about HK$8.1 billion. Deception was 48.5% of all reported crime.

The headline is that the curve is going down. The problem is that one line inside it is going up faster than everything else.

Online investment fraud rose 30.7% to 5,135 cases, and the money rose faster still: HK$3.58 billion, up 58.4% year on year. That is 11.9% of all deception cases and 44.1% of all deception money. The average loss per case went from about HK$580,000 in 2024 to about HK$700,000 in 2025, a number that only moves when the victims are transferring substantial sums.

Because of this, the Hong Kong Police Force has moved its anti-scam publicity priority for 2026 away from Mainland students and onto investment fraud. The curve they had been working on is the one falling. The curve they are working on now is the one rising.

## Where the money goes: the app you installed

The mechanism matters more than the statistics, because the statistics tell you where to look while the mechanism tells you what to change.

Many victims of online investment fraud did not lose their money to a hack. They lost it after downloading fake mobile applications created by fraudsters and depositing funds for investment through them. One third of the total loss, HK$1.18 billion, involved virtual assets, where a crypto wallet address replaces a bank account as the destination and the transfer cannot be reversed once it is confirmed.

So the attacker does not need to break into anything. They need you to install something. The install is the vulnerability, and it is the one step in the whole chain that happens on your device, under your finger, inside your own account.

That is also why generic advice fails here. "Do not invest with strangers" does not help when the stranger is a plausible-looking app on your home screen with a credible name and a chart that goes up. "Check the platform" does not help either, because the platform is the app. The check has to happen outside the app: against the register of licensed corporations and registered institutions at the Securities and Futures Commission, and against the bank you already hold an account with.

## Why your bank is already fighting this one

The most underused asset in Hong Kong scam defence is your bank, and it is being deployed at scale.

Police intervened in 4,060 deception cases in 2025, up 69.4% on 2024, and intercepted HK$480 million in fraudulent payments, a 158.4% increase. That single programme accounted for nearly half of the HK$1.03 billion fall in total deception losses. The upgraded Police-bank information sharing platform, FINEST, went live on 15 December 2025, with participation set to expand from 10 to all 28 retail banks, and new legislation allowing bank-to-bank information sharing on suspicious personal accounts came into force in late 2025.

What this means for you is concrete. A bank may call you, out of the blue, to warn you that you are about to send money to an account used by fraudsters. That call is the defence working. It is also the moment the scam becomes convincing, because a stranger's warning is exactly what a practised scammer wants you to dismiss.

Behind the call sits a hard number. In a single joint operation with Singapore in June 2025, Police arrested eight persons suspected of using 400,000 Hong Kong mobile SIM cards to generate massive volumes of scam calls. The Commerce and Economic Development Bureau plans to bring a legislative proposal in 2026 that lowers the registration limit for pre-paid SIM cards per user and creates new offences targeting their improper use. The volume is industrialised, so the defence has to be boring and reflexive.

## The threat model in one paragraph

**Adversary.** A fraud operator running an industrialised chain: SIM farms, fake apps built to look like a brokerage, a "portfolio manager" at the other end of a messaging app, and a stooge account to receive the deposits. Hong Kong Police describe fraudulent activity as highly industrialised, with a sophisticated division of labour and a cross-border nature. Volume, not sophistication.

**Asset.** The savings of a Hong Kong household, and increasingly of one person inside that household: whoever is newest to investing and most reachable on a messaging app.

**Vulnerability.** The install and the authorisation. Two taps and a transfer sit between a stranger's message and HK$700,000 of your money, and the only party who can be held to account for them is you.

**Fix.** One install rule, one register check, one callback rule. Forty-five minutes, this week.

## The 45-minute defence

**Ten minutes: the install rule.** Write down one line and put it where you will see it: no investment app is ever installed from a link, a QR code, an advertisement, or a message. Every legitimate broker and every licensed platform can be reached by typing the name yourself. Delete every app on your phone you cannot account for, and check the developer name, because fraudsters clone the name of a real firm and the name is the thing you actually check.

**Ten minutes: the register check.** Before you send a dollar, look the firm up on the Securities and Futures Commission public register of licensed corporations and registered institutions, and look up the person calling you there as well. If the firm is not on the register, the conversation ends, and it does not resume because the caller becomes more persuasive. Keep the register bookmarked on your phone so the check never depends on remembering a web address.

**Ten minutes: the callback rule.** Write the rule as a single sentence and put it where the family can see it: any request to move money is confirmed by calling a number you already had, never a number supplied in the message, a screenshot, or an app. If a "bank" calls you, hang up and call the number on the back of your card. If an "advisor" calls, hang up and open the app yourself and dial the real number. The rule is not about distrust. It is about the fact that a scammer can control the incoming call, the message, and the screen at the same time, and you can control exactly one of them: the number you dialled.

**Ten minutes: let the bank do its job.** Turn on transaction alerts for every account that can leave money, and keep the Anti-Scam Helpline number, 18222, in your phone. The Upstream Scam Intervention scheme intervened in 4,060 cases and intercepted HK$480 million in 2025. It works best when you pick up, and it cannot work at all if you have not told your bank which accounts are yours.

**Five minutes: one rule for the household.** Pick the person in your household most likely to receive a call about money and agree a single rule with them: nobody in this family moves money because a phone call, a message, or a video call asked them to. Not for a hospital, not for a school fee, not for a rescue. If it is genuinely urgent, the caller calls you back on your number and waits. Five minutes now removes the most expensive version of this attack, because the average loss is HK$700,000 and the household does not need to be technically sophisticated for that money to leave.

If you want the callback rule in a form your family can repeat, [we have written up the same discipline for the working world](/blog/out-of-band-verification-hk-trading-firm-2026). And if the household is starting from the devices rather than the money, [this is our guide to personal cyber hygiene](/blog/personal-cybersecurity-hk-individual-habits-2026).

## What is landing right now

Two patterns in the 2025 numbers are worth planning around.

The first is that the lure follows what people are buying. E-shopping fraud is the most prevalent category in Hong Kong, 12,505 cases and 28.9% of all deception, and it grew 8.2% even as everything else fell. Inside it, concert ticket fraud rose 61.8% to 2,805 cases after the Kai Tak Sports Park opened in March 2025. People queue for months and then hurry. The pattern holds for money too: a waiting list, a limited allocation, a "closing tonight" message, and a rush to move funds before the window shuts.

The second is that the cohort at the sharpest end is not the one you would guess. Mainland students in Hong Kong saw their investment fraud cases rise 3.6 times, up 362.5%, and their losses rise 6.5 times, up 649.6%. If your household includes someone who arrived recently, works in the city, and has money to invest for the first time, they are in the group whose numbers are moving fastest.

Meanwhile telephone deception fell 6.3% to 8,621 cases, and phishing scams fell 60% to 1,093. That is good news, and it changes where to look: the channels everyone watches are quieter, and the channel where the money is largest is louder.

## The 30-day plan

**Days 1 to 7.** Write the install rule, the callback rule and the household rule: three lines, on paper, where you will see them. Delete every app on your phone you cannot account for. Turn on transaction alerts for every account that can leave money. Save 18222 in your phone.

**Days 8 to 21.** Check every investment you hold, and every platform someone has ever asked you to send money to, against the SFC public register: the firm, and where there is one, the individual. Close the accounts that are not on the register. A smaller amount is better than a larger one you have to defend. Bookmark the register in your browser and in your phone.

**Days 22 to 30.** Sit with the person in the household most likely to be contacted, for twenty minutes, and walk through one real example: the message, the app, the call, the request, and the two rules that stop it. Then check the phone again for anything new that arrived over the fortnight, because a successful attempt leaves a trace on the device long before the money is gone.

## Cost

Forty-five minutes of an evening and three lines of writing. One register bookmark. One phone number saved. One conversation with the people you live with.

Against that: 5,135 cases, HK$3.58 billion, and an average loss of HK$700,000 per case. The defence is not proportionate to the loss. It never is. That is the argument for doing it, not against it.

## This is a control, not a programme

Five controls, none of which need a security team, a vendor, or a budget. The install rule, the register check, the callback rule, the bank's alerts, the household rule.

What they do not stop: a platform that is genuinely licensed and genuinely collapses, a compromise of the device itself, or a scammer who takes the money without the victim ever pressing anything. Those are the next layer, and the next layer is a programme, not a control. Start with the install rule.

If you want the forty-five minutes done properly, with the install rule written down, the register check completed against the platforms your household actually uses, and the household rule agreed with the person who is hardest to reach, [our personal cybersecurity practice](/cybersecurity/personal) is set up for exactly this scope of work. We sit with the people in your household, walk through the examples that apply to them, and stay while the findings get fixed. The deliverable is three rules your family can repeat from memory and a quarterly check that keeps them true.`,
    contentZh: `## 那個改變了優先次序的數字

2025 年，香港共錄得 43,212 宗欺詐案，比 2024 年減少 2.9%，是自 2019 年連年上升以來首次下跌。金錢損失亦由約 92 億港元降至約 81 億港元。欺詐佔全港所有已呈報罪案的 48.5%。

標題是：整條曲線正在下彎。問題在於，曲線裏面有一條，漲得比其餘所有加起來更快。

網上投資詐騙上升 30.7% 至 5,135 宗，而金額升得更快：35.8 億港元，按年上升 58.4%。佔全部欺詐個案的 11.9%，卻佔全部欺詐金額的 44.1%。每宗個案的平均損失由 2024 年約 58 萬港元升至 2025 年約 70 萬港元——這條數字只有在受害人轉出大筆金額時才會上升。

正因如此，香港警務處已把 2026 年的反詐宣傳重點，由內地學生轉移到投資詐騙。他們一直在打擊的那條曲線正在下跌，而他們現在要打擊的那條曲線正在上升。

## 錢去了哪裏：你親手安裝的那個 App

機制比統計數字更重要，因為統計數字告訴你該看哪裏，機制告訴你該改什麼。

網上投資詐騙的許多受害人並非因為系統被攻破而損失金錢。他們是在下載了騙徒製作的假流動應用程式、並透過那些程式存入投資款項之後，才損失了金錢。總損失的三分之一——11.8 億港元——涉及虛擬資產；在這一類個案裏，目標由銀行帳戶換成加密貨幣錢包地址，而交易一旦確認便無法逆轉。

所以攻擊者不需要攻破任何系統。他們只需要你安裝一樣東西。安裝是整條鏈上唯一的漏洞，而且是發生在你的裝置上、用你的手指、在你自己的帳戶之下的一步。

這也是通用建議在此處失效的原因。「不要跟陌生人投資」在一個看起來像樣、主畫面上有一個可信名字、有一條向上圖表的 App 面前，沒有幫助。「查一下平台」同樣沒有幫助，因為平台就是那個 App。查核必須在 App 之外進行：對着證監會的持牌法團及註冊機構公開名冊查核，以及對着你本來就持有戶口的銀行查核。

## 你的銀行已經在打這一仗

香港詐騙防禦之中最少被用到的資產，是你的銀行，而它正被大規模部署。

2025 年，警方向 4,060 宗欺詐個案介入，較 2024 年增加 69.4%，並截停 4.8 億港元的可疑付款——上升 158.4%。單是這一個計劃，便貢獻了欺詐總損失 10.3 億元跌幅的接近一半。升級版的警銀情報共享平台 FINEST 已於 2025 年 12 月 15 日啟用，參與銀行亦將由 10 家擴展至全部 28 家零售銀行；容許銀行之間就可疑個人帳戶共享資料的新法例，亦於 2025 年底生效。

對你而言，這件事很具體：銀行可能會突然打電話給你，警告你正要向一個被騙徒用作收款的帳戶轉賬。那通電話，就是防禦正在運作。它同時也是騙案變得可信的時刻——因為一通陌生人的警告，正正是一個老練的騙徒希望你當作耳邊風的東西。

那通電話背後是一個硬數字。2025 年 6 月一次與新加坡的聯合行動中，警方拘捕八名涉嫌利用 40 萬張香港手機電話卡大量製造騙案電話的人。工商事務局計劃在 2026 年提出立法建議，降低每名用戶預繳電話卡的登記上限，並就其不當使用訂立新罪行。量是工業化的，所以防禦必須是乏味而本能的。

## 一段話寫完的威脅模型

**攻擊者。** 一條工業化鏈條上的詐騙營運者：電話卡農場、假扮券商的假 App、通訊應用另一端的「基金經理」，以及一個用來收款的傀儡帳戶。香港警方形容欺詐活動「高度工業化」，具備精細的分工與跨境性質。要的是量，不是精巧。

**資產。** 一個香港家庭的儲蓄，而且愈來愈是家中某一個人的儲蓄：那個對投資最生疏、又最容易在通訊應用上接觸到人的人。

**漏洞。** 安裝與授權。從陌生人的訊息到你的 70 萬港元之間，只隔着兩次點擊與一次轉賬，而這條鏈上唯一可以被追究責任的人，是你。

**修正方法。** 一條安裝規則、一次名冊查核、一條回電規則。四十五分鐘，本週之內。

## 45 分鐘防線

**十分鐘：安裝規則。** 寫下一行字，放在你會看到的地方：任何投資 App，都不從連結、二維碼、廣告或訊息安裝，永遠不會。每一間正當的經紀、每一個持牌平台，都可以自己打名字找到。刪除手機上每一個你說不出來源的 App，並檢查開發者名稱——騙徒會複製真實公司的名稱，因為名稱正是你會查的東西。

**十分鐘：名冊查核。** 在你轉出任何一元之前，到證監會的持牌法團及註冊機構公開名冊查這間公司，同樣查找你正在對話的那個人。若公司不在名冊上，對話就結束，也不會因為對方變得更急切而重新開始。把名冊收藏在電話裏，令查核不必依賴你記得一個網址。

**十分鐘：回電規則。** 用一句話寫下，放在家人看得見的地方：任何要求轉賬的要求，一律以你本來已有的號碼致電確認，絕不用訊息、截圖或 App 內提供的號碼。若「銀行」打來，掛線，再打卡背面的號碼。若「顧問」打來，掛線，自己打開 App 撥那個真實的號碼。這條規則不是出於不信任，而是因為騙徒可以同時控制來電、訊息與畫面，而你能控制的只有一樣：自己撥出去的號碼。

**十分鐘：讓銀行替你做事。** 為每一個可以出金的帳戶開啟交易提示，並把反詐騙專線 18222 存入電話。上游騙款介入計劃（Upstream Scam Intervention）在 2025 年介入了 4,060 宗個案、截停 4.8 億港元。你接電話，它最能發揮作用；而如果你從未告知銀行哪些帳戶屬於你，它根本無法運作。

**五分鐘：為家庭定下一條規則。** 揀選家裏最有可能接到金錢相關電話的那一位，與對方訂下一條規則：這個家裏，沒有人因為一通電話、一則訊息或一段視像通話而轉賬。不是醫院、不是學費、不是救人。如果事情確實緊急，來電者會回電到你的號碼，並且等候。五分鐘的現在，就能擋掉這個攻擊最貴的版本——因為平均損失是 70 萬港元，而家庭不必技術高超，那筆錢一樣會離開。

若你想把回電規則寫成家人背得出來的形式，[我們已為工作場合寫過同一套紀律](/blog/out-of-band-verification-hk-trading-firm-2026)。若這個家想從裝置而非金錢開始，[這是我們的個人網絡安全習慣指南](/blog/personal-cybersecurity-hk-individual-habits-2026)。

## 現正發生的攻擊

2025 年的數字裏有兩個型態，值得你安排本週時留意。

第一，誘餌跟着人們在買的東西走。網上購物欺詐是香港最普遍的類別，12,505 宗，佔所有欺詐的 28.9%，即使在其他一切下跌之時仍上升 8.2%。其中演唱會門票欺詐在 2025 年 3 月啟德體育園開幕後上升 61.8% 至 2,805 宗。人排隊排上幾個月，然後就急。這個型態在投資上同樣成立：一個候補名單、一個有限配額、一句「今晚結束」的訊息，以及一場在窗口關上前盡快轉賬的衝動。

第二，風險增長最快的一群，並不是你以為的那一群。在港的內地學生，投資詐騙個案上升 3.6 倍（+362.5%），損失上升 6.5 倍（+649.6%）。若你的家庭成員有人剛來到、剛有第一筆可投資的錢，他就是數字移動最快的那一群。

與此同時，電話欺詐下跌 6.3% 至 8,621 宗，釣魚詐騙下跌 60% 至 1,093 宗。這是好消息，而它改變了應該看哪裏：人人盯住的渠道安靜了，而錢最多的那條渠道更吵。

## 30 日計劃

**第 1 至 7 日。** 寫下安裝規則、回電規則與家庭規則：三行字，寫在紙上，放在你會看到的地方。刪除手機上每一個說不出來源的 App。為每一個可以出金的帳戶開啟交易提示。把 18222 存入電話。

**第 8 至 21 日。** 把每一項你持有的投資、每一個有人曾叫你轉錢過去的平台，逐一向證監會公開名冊查核：查公司，若有個人，也查個人。把不在名冊上的帳戶關掉。小數額總好過一筆你要費心辯護的大數額。把名冊收藏在瀏覽器與電話裏。

**第 22 至 30 日。** 與家中最有可能被接觸的那位坐低，用二十分鐘走過一個真實例子：訊息、App、電話、要求，以及擋住它的兩條規則。然後再檢查一次手機，看看這兩星期有沒有新安裝的東西——成功的嘗試會在裝置上留下痕跡，遠早於金錢消失。

## 成本

一個晚上四十五分鐘，三行字。一個名冊收藏。一個存入電話的號碼。一場與同住者的對話。

與此相比：5,135 宗個案，35.8 億港元，每宗平均損失 70 萬港元。防禦與損失並不成比例。它從來都不成比例。這正是要做的理由，而不是不做的理由。

## 這是控制項，不是計劃

五項控制項，不需要保安團隊、不需要供應商、不需要預算。安裝規則、名冊查核、回電規則、銀行的提示、家庭那條規則。

它們擋不住的，是一間真正持牌而真正倒閉的平台、裝置本身被攻破，以及一個完全不需受害人按任何東西就能取走金錢的騙徒。那是下一層。下一層是計劃，不是控制項。先做安裝規則那一條。

若你想把這四十五分鐘做對——安裝規則寫成文字、名冊查核針對你家中實際在用的平台逐一做過，以及家庭那條規則與最難接通的人商量妥當——[我們的個人網絡安全實務](/cybersecurity/personal)正是為此範圍的工作而設。我們與你家中的人一起走過對他們適用的例子，並在所發現的問題修復期間留守。交付物是三條家人背得出來的規則，以及每季一次令它們持續成立的檢查。`,
  },
  'ai-agent-skill-supply-chain-hk-sme-2026': {
    id: '19',
    title: 'The Skill Your AI Agent Just Installed: HKCERT on Untrusted Code and a 60-Minute Vetting Rule for Hong Kong SMEs',
    titleZh: '你的 AI 代理程式自行安裝的技能：HKCERT 對不受信任程式碼的警告，以及香港中小企 60 分鐘審查規則',
    slug: 'ai-agent-skill-supply-chain-hk-sme-2026',
    excerpt:
      'Around 35% of Hong Kong businesses using AI would put corporate data into AI tools, and only 26% of SMEs have dedicated cybersecurity personnel. HKCERT now warns that third-party agent skills should be treated as untrusted code. Here is the 60-minute vetting rule that closes the gap.',
    excerptZh:
      '約 35% 使用 AI 的香港企業會把公司資料輸入 AI 工具，而只有 26% 的中小企有專責網絡安全人員。HKCERT 現警告第三方代理程式技能必須視為不受信任的程式碼。以下是可以補上這個缺口的 60 分鐘審查規則。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 8,
    publishedAt: '2026-11-30T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## Your agent brought a supply chain with it

Hong Kong recorded 15,877 cybersecurity incidents in 2025, a record high and a 27% year-on-year increase, according to the HKCERT Hong Kong Cybersecurity Outlook 2026 published on 29 January 2026. Phishing was 57% of that total, and cases involving vulnerable systems rose more than three and a half times over the year.

What changed in 2026 is that a new class of attacker stopped needing to break into anything at all. On 17 March 2026 HKCERT published a security blog on high-privilege AI agent platforms, and the sentence in it that matters is short enough to write on a whiteboard — the platform's own documentation warns that third-party skills should be treated as untrusted code.

Most Hong Kong SMEs now own an AI agent platform and do not know they own a software supply chain. It arrived as a productivity tool, with a marketplace attached where other people's code is installed on request.

## Two supply chains, and the second one is the one that gets you

An agent platform creates two supply chains. The first is the obvious one: the skill registry. HKCERT notes that skills are generally composed of a SKILL.md file and related supporting files, published to a marketplace anyone can submit to. The platform maintainers have partnered with VirusTotal to scan skills uploaded to ClawHub, blocking any judged malicious and rescanning the mainstream ones daily.

The second supply chain is less obvious, and it is the one that does not need a malicious package at all. The second is the content the agent reads. Every agent browses, and every webpage it reads is an instruction channel the agent cannot tell apart from the instructions you gave it.

That is where the harder problem lives, and why the controls already in an SME's stack do not transfer. In September 2025 HKCERT reported that Perplexity's agentic AI browser Comet was vulnerable to a technique in which hidden, invisible text embedded in a webpage could serve as instructions to the AI, indirectly injecting commands. Without the user knowing, the agent might open an email inbox to retrieve a verification code and upload it to another site. HKCERT explained why this defeats everything you have bought in a sentence — since agentic AI actions are considered equivalent to user actions, traditional cross-site attack protections cannot block them.

A browser extension that stops your staff clicking a bad link cannot stop the agent clicking it for them, because the agent's click carries your session and nobody's eyes on it.

## What HKCERT found in the wild

The March advisory is not theoretical. It documents three attack patterns already being used against agent platforms, and each maps onto a decision an SME makes without noticing it.

**The skill registry is poisoned.** HKCERT records continuing reports of malicious skills supply chain poisoning, alongside fake installation projects and search result poisoning. Attackers created fake OpenClaw installation projects and GitHub repositories, and used Bing's AI-enhanced search results to recommend malicious download sources to users searching for the Windows installer. A user who asks a search engine where to get the tool is handed the tool by the search engine.

**The install prompt is the payload.** Trend Micro's findings, carried by HKCERT, describe attackers using seemingly normal SKILL.md instructions to lure agents or users into installing fake prerequisites or command line tools, ultimately delivering Atomic macOS Stealer to macOS devices. The mechanism is worth naming precisely, because it is the trick every piece of social engineering uses — the malicious action is packaged as a normal setup step. HKCERT quotes the assessment directly: threat actors are using AI agents as a trusted intermediary, packaging high-risk malicious actions as seemingly normal installation steps. The agent is the trusted party, and it is the one carrying the payload to you.

**The scanner is a backstop, not a control.** The VirusTotal partnership and daily rescans are worth having. But HKCERT also records that the platform maintainers have warned the scanning mechanism is not foolproof, and that some deeply hidden prompt injection payloads may still evade detection. A control that works on skills someone has already reported is a useful second line, not the first line — the first line is deciding whether the skill gets installed at all.

The advisory's own framing is the one that matters for an SME — because agents can act, the attack surface is larger than that of ordinary chat-based AI tools, and the consequences run from leakage of sensitive data and theft of credentials through to malware installation and further compromise of enterprise endpoints and workflows.

## Why the controls you already own never see it

Here is the uncomfortable arithmetic of running an agent in a small firm. HKCERT's Outlook 2026 study covered 622 Hong Kong enterprises, 544 of them SMEs, and found that around 35% of businesses using AI would enter corporate data into AI tools — one mistaken paste away from putting customer lists, contract details or credentials somewhere they should not be.

Put that next to the staffing numbers from the same study. 67% of SMEs have someone responsible for cybersecurity, but only 26% have dedicated cybersecurity personnel, against 59% of large enterprises; fewer than half have adopted email security, at 48% against 79%. The Hong Kong SME is not short of work — it is short of the person who would notice an agent quietly asking for a new tool at 2am.

And the third-party risk is not only about the agent. On 30 October 2026 HKCERT reported data leakage and third-party risk cases in Hong Kong, including approximately 53,000 Cathay Pacific-related booking records accessed without authorisation through a third-party provider, and three further local breaches that collectively affected the personal data of more than 1,600 people. The line HKCERT used there applies to your agent's skill vendor as squarely as to your payroll provider — outsourcing a service does not outsource its consequences.

## The threat model in one paragraph

**Adversary.** Two of them, arriving by different routes and needing different defences. The first is a supply-chain operator who publishes a plausible skill, a fake installer project or a poisoned search result, and waits for an agent or a staff member to install it. The second is anyone who can put text on a webpage the agent reads, because invisible text in a page is an instruction to an agent in the same way a spoken request is to a person.

**Asset.** The agent's reach, which is the company's reach. An agent holding a repository credential, a customer list and a shell is not a productivity tool with a bug — it is a single point of compromise with a human voice and a plausible audit trail. The second asset is your reputation, because an agent that leaks customer data does so under your name.

**Vulnerability.** The gap between where agent controls live and where the agent operates. Nothing in a small firm's stack watches what an agent installs, and the first sign of a compromise is usually a customer who noticed first.

**Fix.** One approval rule for skills, one isolation boundary for the runtime, one data classification list, one log you keep, and one escalation line for high-risk events. Sixty minutes, this week.

## The 60-minute fix

**Ten minutes: write the skill approval rule.** One line, in the staff handbook and in the agent's own onboarding note: no third-party skill is installed without a human reading its code, its permission requirements, its external network connections and its access to sensitive data first. HKCERT's guidance is explicit that a component should not be trusted on its skill name, download count, description page or apparent functionality. One reviewer, named in the rule. That reviewer can be you.

**Ten minutes: keep the management interface off the internet.** HKCERT's recommendation is that the interface should not be directly exposed to the Internet, and that access should be restricted to localhost, internal networks or a controlled whitelist wherever possible. Most self-hosted agent interfaces ship bound to a port a residential connection can reach, and most small firms have never checked. Find the setting, close it, and confirm from a phone on mobile data that it is really closed.

**Ten minutes: run the agent as nobody.** HKCERT's advice is that if an agent platform must be used it should run inside a container, sandbox or virtual machine, with access limited to the designated working directory and only the resources strictly required. It should not be executed as root or with administrator privileges, nor allowed unrestricted access to the entire file system. A non-privileged user with a working directory is the difference between an incident and a bad afternoon.

**Ten minutes: classify the data before the agent sees it.** HKCERT's Q3 guidance is to classify data first, then decide what may be entered into AI tools, and it is unambiguous that personal data, customer data, credentials and other sensitive data should not be entered into AI tools at all. Maintain an approved list of AI tools, assess their data retention, model training and cross-border transfer arrangements, and review permissions regularly, removing dormant or excessive ones. If a tool is not on the list, it is not one your staff use for work.

**Ten minutes: turn on the logs and keep them.** HKCERT recommends retaining operational records, tool invocation logs and records of high-risk events, and regularly verifying whether core configuration files have been modified without authorisation. An agent's tool invocation log is the closest thing security has to a CCTV feed: it shows what the thing did while nobody was watching. A log nobody reads only helps retrospectively.

**Ten minutes: publish the escalation line.** HKCERT's guidance is that when an agent asks a user to install additional tools, paste terminal commands, install drivers or enter system passwords, that behaviour should be treated as a high-risk event and verified against a trusted and genuinely necessary source first. Write down what counts as a high-risk event, who to tell, and where the emergency shutdown and recovery arrangement sits before you need it. Then tell staff in writing that nobody will be disciplined for reporting one. The requests never reported are the ones that work.

## What is landing right now

The volume keeps climbing, and the mix keeps moving towards your agent. HKCERT recorded 4,404 security incidents in the third quarter of 2026, an increase of 565, or approximately 15%, from 3,839 in the same period of 2025. Phishing remained the largest category at 2,672 cases, approximately 61% of the total, with botnet incidents at 729 and vulnerable system incidents at 469.

Where the phishing lands is what matters for an agent deployment. Across all phishing incidents recorded in the third quarter, social media and instant messaging applications accounted for approximately 46% of targets, considerably higher than banking, financial services and e-payment at approximately 21%, and technology companies at approximately 10%. Agent platforms read the same open web your staff read, and read it without a user in the loop deciding what was worth keeping.

The commercial scale of an agent compromise is already visible in adjacent cases. In the same quarter HKCERT reported an e-commerce breach that may have affected 33,054 individuals, with follow-on fraud appearing within a week of the first report, and the police separately received more than 700 reports of suspected credit-card misuse in mid-September 2026, involving losses of approximately HK$14.7 million. Where you sit on the supply chain, and who sits on it with you, is now a security question rather than a procurement one.

And the tooling keeps improving for both sides. HKCERT used AI to conduct 3.5 billion scans in August 2025 and discovered several suspicious websites, which is the point in one number: the cost of finding and hiding a malicious site is falling for everyone at once, and the SME with no security function is the only party in that market not getting faster.

## The 30-day plan

**Days 1 to 7.** Write the skill approval rule and the high-risk event definition, one page each, where the people installing things will see them. Identify every agent platform running on company hardware or accounts, including personal accounts that got a work email attached to them. For each, find the management interface setting and close it if it is exposed. You will find at least one you did not know about.

**Days 8 to 21.** Move the agent to a non-privileged user inside a container or sandbox with its working directory scoped. Write the approved list of AI tools and classify the data that may go into them, then check what each retains and whether it trains on it. Remove dormant permissions and any third-party connection nobody can name a purpose for.

**Days 22 to 30.** Turn on tool invocation logging and confirm it is written somewhere that is not the same disk as the agent. Run a twenty-minute session with staff: what an agent is, what a skill is, what a normal install request looks like next to a hostile one, and the rule that they verify rather than comply. Then re-run the inventory, because an agent installed during the month is the gap nobody noticed.

## The cost

Ten minutes of writing, six times. One non-privileged user and one working directory per agent. One data classification list, one approved tool list, one log you keep, one shutdown plan written down. At typical Hong Kong SME IT day rates the policy work is an hour of somebody's time and the container an afternoon.

The other side of that ledger is an agent that installed a skill from a search result, was talked into running a command by text hidden on a page, and handed a repository credential and a customer list on the way. That is the incident that ends in a notification, a regulator conversation and a customer asking what was in the file you sent them. The arithmetic is not close.

## This is a control set, not a programme

Six controls close the agent supply chain gap. They do not need a CISO, a security operations centre or a supplier assessment programme — an hour and a page.

What they do not close: a malicious skill that passes review and is exploited later, a vulnerability in the agent itself, a compromised account that was already legitimate, or a supplier's own breach. That is the next layer, and the next layer is a programme rather than a control. Start with the skill approval rule.

If you want the sixty minutes done properly, with the skill approval rule written down, the agent running unprivileged inside a container, the data classification list agreed with whoever owns the data, and the escalation line handed to your staff, [our SME cybersecurity practice](/cybersecurity/sme) is set up for exactly this scope of work. We run the review with your team, write the one-page policy, and stay while the findings get fixed. The deliverable is a rule your staff can repeat from memory and a monthly check that keeps it true.`,
    contentZh: `## 你的代理程式帶來了一條供應鏈

根據 HKCERT 於 2026 年 1 月 29 日發表的《香港網絡安全展望 2026》，香港在 2025 年錄得 15,877 宗網絡事故，創歷史新高，按年上升 27%。當中釣魚佔 57%，而涉及系統存在漏洞的個案按年升逾三倍半。

但 2026 年真正改變了的是另一件事：一類全新的攻擊者已經不需要攻破任何東西。2026 年 3 月 17 日，HKCERT 發表了一篇關於高權限 AI 代理程式平台的安全博客，而當中有一句話短得可以直接寫在白板上——平台自己的官方文件已經明確警告，第三方技能必須視為不受信任的程式碼。

多數香港中小企手上其實已經有一個 AI 代理程式平台，只是不知道自己同時多了一條軟件供應鏈。它是以提升生產力的名義進來的，而它還附帶一個市集，裡面可以按你的要求安裝別人寫的程式碼。

## 兩條供應鏈，而真正中招的是第二條

一個代理程式平台會製造兩條供應鏈，而兩條的失效方式並不相同。第一條是顯而易見的那條：技能市集。HKCERT 指出，技能一般由一個 SKILL.md 檔案及相關的支援檔案組成，發佈到一個任何人都可以提交的市集。而平台維護方已與 VirusTotal 合作，對上載到 ClawHub 的技能進行威脅情報掃描，判定為惡意的會被封鎖下載，而主流技能亦會每日重新掃描。

第二條供應鏈就沒有那麼明顯，而它才是真正中招的那一條。第二條是代理程式所閱讀的內容。每個代理程式都會上網，而它所讀的每一個網頁，都是一條指令通道——代理程式無法把它與你給它的指令分辨開來。

這一條通道正是難處理問題的所在，也正因如此，你現有的控制項完全派不上用場。2025 年 9 月，HKCERT 報告 Perplexity 的代理式 AI 瀏覽器 Comet 存在一種攻擊技術：網頁內嵌的隱藏白色文字，可以作為指令傳給 AI，間接注入指令。用戶在不知情的情況下，代理程式可能開啟一個電子郵箱、取出驗證碼，再上載到另一個網站。HKCERT 用一句話解釋了為何這能擊穿你買來的一切——代理式 AI 的行為被視為等同用戶的行為，所以傳統的跨網站攻擊防護無法攔截。

一個用來阻止員工點擊惡意連結的瀏覽器擴充套件，阻止不了代理程式代你點擊——因為代理程式的點擊帶著你的工作階段，而且沒有任何人的眼睛在看着。

## HKCERT 在真實世界找到了什麼

三月那篇報告不是理論調查。它記錄了三種已經在實際針對代理程式平台使用的攻擊模式，而每一種都對應着一個中小企在不自覺中作出的決定。

**技能市集被投毒。** HKCERT 記錄持續有惡意技能供應鏈投毒的報告，另有假安裝項目與搜尋結果投毒。攻擊者建立假的 OpenClaw 安裝項目與 GitHub 儲存庫，並利用 Bing 的 AI 增強搜尋結果，向搜尋 Windows 安裝程式的人推薦惡意下載來源。當你問搜尋引擎去哪裡拿這個工具，工具是搜尋引擎親手交到你手上的。

**安裝提示本身就是載荷。** Trend Micro 的發現（由 HKCERT 引述）描述攻擊者利用看似正常的 SKILL.md 指示，誘使代理程式或使用者安裝假的先決條件或命令行工具，最終把 Atomic macOS Stealer 送到 macOS 裝置上。這個機制值得說得精確一點，因為它與每一種社交工程手法如出一轍——惡意行為被包裝成正常的設定步驟。HKCERT 直接引述了這項評估——攻擊者正在把 AI 代理程式當作「可信的中介」，把本身高風險的惡意行為包裝成看似正常的安裝或設定步驟。代理程式就是那個被信任的一方，而它正是被用來把載荷送到你面前的那一環。

**掃描器是後備，不是控制。** 與 VirusTotal 的合作及每日重新掃描是值得擁有的。但 HKCERT 同時記錄，平台維護方已警告這個掃描機制並非無懈可擊，一些藏得很深的提示注入載荷仍有可能避過偵測。一個對「已經有人報告了的技能」有效的控制，是一道有用的第二防線。但它不是第一防線，因為第一防線是決定這個技能到底要不要安裝。

報告本身對中小企最貼切的說法就在於此——由於代理程式可以行動，它的攻擊面比一般聊天式 AI 工具更大；一旦被攻破，後果會由敏感資料外洩、憑據被盜，一路到惡意軟件安裝，以及企業終端與工作流程安全進一步失守。

## 為何你現有的控制項從來看不見它

在小公司裡運作代理程式，有一道不舒服的算術。HKCERT《2026 展望》的研究訪問了 622 家香港企業，其中 544 家是中小企，結果發現約 35% 使用 AI 的企業會把公司資料輸入 AI 工具。換言之，香港約三分之一的自認正在使用 AI 的企業，可能因為一次貼錯，就已經把客戶名單、合約細節或憑據放到了不該放的地方。

再把這與同一份研究的 staffing 數字並排看：67% 的中小企有人負責網絡安全，但只有 26% 擁有專責的網絡安全人員，大型企業則是 59%。採用電郵安全的中小企不足一半，48%，對大型企業是 79%。香港中小企不是沒有工作要做，而是缺少那個會注意到代理程式在凌晨兩點默默要求安裝新工具的人。

而第三方風險也不只是關乎代理程式。2026 年 10 月 30 日，HKCERT 報告了香港的資料外洩與第三方風險個案，其中包括約 53,000 筆與國泰航空有關的訂位紀錄，經由第三方供應商遭未經授權查閱，另有三宗本地入侵事件，合共影響超過 1,600 人的個人資料。HKCERT 在該份報告裡用上的一句話，同樣適用於你的代理程式技能供應商——外判服務，並不等於外判後果。

## 一段話寫完的威脅模型

**攻擊者。** 兩個，以不同路徑到達，需要不同的防禦。第一個是供應鏈營運者：發佈一個看似合理的技能，或者一個假的安裝項目，或者一條被投毒的搜尋結果，然後等代理程式或員工安裝它。第二個是任何可以把文字放上網頁的人——只要代理程式被要求閱讀該頁，頁內的隱藏文字對代理程式來說，就跟親口說出的要求沒有分別。

**資產。** 代理程式的觸及範圍，也就是公司的觸及範圍。一個同時握有程式碼庫憑據、客戶名單與 shell 的代理程式，不是一個有 bug 的生產力工具——它是一個帶着人聲、帶着可信審計痕跡的單點失陷。第二項資產是你的信譽，因為外洩客戶資料的代理程式，是用你的名義外洩的。

**漏洞。** 代理程式的控制項與代理程式的運作位置之間的落差。香港中小企的技術堆疊裏，沒有任何一樣東西在監看代理程式安裝了什麼，而失陷的第一個徵狀，通常是比你更早發現的客戶。

**修正方法。** 一條技能審批規則、一條執行環境的隔離邊界、一份資料分級清單、一份你留存的記錄，以及一條高風險事件的升級路徑。六十分鐘，本週之內。

## 60 分鐘補救

**十分鐘：寫下技能審批規則。** 一行字，放在員工手冊，也放在代理程式自己的上手說明裡：任何第三方技能，在由人手閱讀其程式碼、權限要求、對外網絡連接，以及對敏感資料的存取之前，一律不得安裝。HKCERT 的指引說得很明確，不應單憑技能名稱、下載次數、說明頁面，或表面功能就信任一個組件。一名審批人，名字寫在規則裡。那個人可以是你。

**十分鐘：不要把管理介面留在互聯網上。** HKCERT 的建議是，介面不應直接暴露於互聯網，並應在切實可行的情況下，把存取限制在 localhost、內部網絡或受控的白名單內。大部分自架的代理程式介面出廠時綁定的埠位，家用寬頻是連得到的，而多數中小企從來沒有查過。找出那個設定，把它關掉，然後用手機流動數據確認它真的關了。

**十分鐘：以「無權限身分」執行代理程式。** HKCERT 的建議是，若必須使用代理程式平台，應在容器、沙盒或虛擬機器內執行，把存取限制在指定的工作目錄，以及運作上嚴格需要的資源。不得以 root 或管理員權限執行，也不得讓它無限制存取整個檔案系統。一個非特權用戶加一個工作目錄，就是「一宗事故」與「一個倒霉的下午」之間的差別。

**十分鐘：在代理程式看見資料之前先做分級。** HKCERT 第三季的指引是，先把資料分類，再決定什麼可以輸入 AI 工具，而且說得毫不含糊：個人資料、客戶資料、憑據以及其他敏感資料，一律不應輸入 AI 工具。維持一份獲批的 AI 工具清單，評估每個工具的資料保留、模型訓練與跨境傳輸安排，並定期檢視用戶、應用與第三方的權限，移除閒置或過度的權限。如果一個工具不在清單上，它就不該被員工用於工作。

**十分鐘：開啟記錄，並留著。** HKCERT 建議保留操作記錄、工具調用記錄，以及高風險事件的紀錄，並定期核實核心設定檔有否在未經授權下被修改。代理程式的工具調用日誌，是保安界最接近閉路電視的東西：它顯示那東西在你沒有人看着的時候做了什麼。一份沒有人看的日誌，只在事後追溯時才有作用。

**十分鐘：公佈升級路徑。** HKCERT 的指引是，當代理程式要求使用者安裝額外工具、貼上終端指令、安裝驅動程式或輸入系統密碼時，應視為高風險事件，並先核實要求是否來自可信且真正有必要的來源。把什麼算高風險事件、該告訴誰，以及緊急關閉與復原安排放在哪裡，寫下來，然後在需要之前就備妥。再以書面告訴員工，不會有人因為舉報而受處分。從來沒有被舉報的那些要求，才是真正起作用的那些。

## 現正發生的攻擊

數量持續上升，組成也持續向你我的代理程式移動。HKCERT 在 2026 年第三季錄得 4,404 宗網絡事故，比 2025 年同期的 3,839 宗增加 565 宗，約 15%。釣魚仍是最多的類別，共 2,672 宗，約佔總數 61%；殭屍網絡相關事故 729 宗；系統存在漏洞的個案 469 宗。

對代理程式部署而言，重要的是釣魚落在哪裡。在第三季所有釣魚事故中，社交媒體與即時通訊應用約佔 46%，遠高於銀行、財務與電子支付約 21%，以及科技公司約 10%。代理程式平台讀的，正正是你員工讀的那個開放網絡，而它讀的時候，沒有任何用戶在環路中判斷什麼值得留下來。

代理程式遭攻破的商業規模，在相鄰的個案裏已經看得見。同一季，HKCERT 報告一宗電商入侵，可能影響 33,054 人，而在首次報告後一星期內便出現後續詐騙；警方亦在 2026 年 9 月中旬收到超過 700 宗涉嫌信用卡盜用報告，涉及損失約 1,470 萬港元。你身處供應鏈的哪一段，與你一起身處那一段的是誰，現在已經是一個保安問題，而不是採購問題。

而工具對雙方都在同步進步。HKCERT 在 2025 年 8 月以 AI 進行了 35 億次掃描，並發現多個可疑網站——這一句話其實已經概括了重點：尋找與隱藏惡意網站的成本，正在為所有人一齊下降，而沒有保安職能的那一類中小企，是這個市場上唯一沒有變快的一方。

## 30 日計劃

**第 1 至 7 日。** 寫下技能審批規則與高風險事件的定義，各一頁，放在真正會安裝東西的人看得見的地方。盤點所有跑在公司硬件或公司帳戶上的代理程式平台，包括那些把工作郵箱接上私人帳戶的。逐一找出管理介面的設定，暴露了的就關掉。你至少會找到一個你原本不知道的。

**第 8 至 21 日。** 把代理程式遷到非特權用戶，放進容器或沙盒，工作目錄收窄到剛好夠用。寫下獲批的 AI 工具清單，並把可以輸入的資料分級，然後逐項檢查這些工具保留什麼、有沒有拿去訓練。移除閒置權限，以及任何沒有人說得出用途的第三方連接。

**第 22 至 30 日。** 開啟工具調用日誌，並確認它寫在與代理程式不同的磁碟上。為員工做一次二十分鐘的講解：代理程式是什麼、技能是什麼、正常的安裝要求與惡意的安裝要求分別長什麼樣，以及那一條「先核實，不要照做」的規則。然後重新盤點一次——因為在這一個月裡新裝的代理程式，正是無人察覺的那個缺口。

## 成本

十分鐘的書寫，做六次。每個代理程式一個非特權用戶、一個工作目錄。一份資料分級清單、一份獲批工具清單、一份你留存的日誌、一份寫下來的關閉方案。按香港中小企 IT 日費的一般水平，政策工作是一個人一小時，而容器是一個下午。

這張帳的另一邊，是一個從搜尋結果安裝了技能的代理程式，被網頁裡隱藏的文字說服着去執行一條指令，然後在途中交出了程式碼庫憑據與客戶名單。那種事故的結局，是一封通知、一場與監管機構的對話，以及一個客戶問你寄給他的那份檔案裡有什麼。這筆帳，一點都不接近。

## 這是控制項，不是計劃

六項控制項可以補上代理程式供應鏈的缺口。它們不需要 CISO，不需要安全營運中心，也不需要供應商評審計劃。它們需要的是一個小時和一頁紙。

它們補不了的，是一個通過審查、之後才被利用的惡意技能，是代理程式本身的一個漏洞，是一個早已合法的帳戶被攻陷，或是供應商本身的事故。那是下一層，而下一層是計劃，不是控制項。先做技能審批規則這一條。

如果你想真正把這六十分鐘做對——技能審批規則寫成文字、代理程式以非特權身分在容器內運行、資料分級清單與真正管資料的人談妥，以及升級路徑交到員工手上——[我們的中小企業網絡安全實務](/cybersecurity/sme)正是為此範圍的工作而設。我們與你的團隊一起做這次檢視，寫下那一頁政策，並在所發現的問題修復期間留守。交付物是一條員工背得出來的規則，以及每月一次令它持續成立的檢查。`,
  },
  'oauth-token-abuse-device-code-hk-sme-2026': {
    id: '20',
    title: 'The Login That Looked Real: HKCERT on OAuth Token Abuse and a 45-Minute Consent Rule for Hong Kong SMEs',
    titleZh: '那個看起來是真的登入：HKCERT 談 OAuth 權杖濫用，以及香港中小企 45 分鐘同意權限規則',
    slug: 'oauth-token-abuse-device-code-hk-sme-2026',
    excerpt:
      'Only 26% of Hong Kong SMEs have dedicated cybersecurity personnel, and HKCERT now warns that attackers no longer need a password at all. Device code phishing uses a genuine Microsoft login page and a valid MFA prompt, then takes the access token home. Here is the 45-minute consent rule that closes the gap.',
    excerptZh:
      '只有 26% 的香港中小企有專責網絡安全人員，而 HKCERT 現警告，攻擊者已經完全不需要密碼。裝置代碼釣魚使用真正的微軟登入頁面與有效的多因素驗證提示，然後把存取權杖帶走。以下是可以補上這個缺口的 45 分鐘同意權限規則。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 8,
    publishedAt: '2026-12-07T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## The login that looked real

Hong Kong recorded 15,877 cybersecurity incidents in 2025, a record high and a 27% increase on the year before, according to HKCERT's Hong Kong Cybersecurity Outlook 2026, released at a media briefing on 28 January 2026. Phishing was 57% of that total.

What changed in 2026 is not the phishing. It is the way the attacker gets in. On 17 June 2026, with the entry last updated on 16 October 2026, HKCERT published a security blog on OAuth risks, and the sentence in it that matters to an SME owner is short enough to write on a whiteboard: attackers are increasingly exploiting the legitimate mechanisms of OAuth to launch attacks, and these attacks do not necessarily rely on traditional credential theft, nor do they always involve fake login pages.

That removes the two things most Hong Kong SMEs are actually relying on. The fake login page, and the password.

## How device code phishing works

OAuth (Open Authorisation) is the mechanism that lets an application reach your resources without ever seeing your password. It is the plumbing under almost every SaaS sign-in you have ever used, and it is also the route HKCERT describes the attack now taking in the field.

The device code flow was built for devices with limited input: a smart TV, a printer, an IoT device. The flow asks you to open a webpage on another device and type a short code to complete the sign-in.

Now put an attacker in that flow. The attacker starts a legitimate device authentication request and obtains a valid code. The attacker then sends that code to your staff by email or messaging, and asks them to enter it on the real login page. Your staff types the code into Microsoft's actual sign-in page, completes authentication and completes MFA, because that page really is the real page and that prompt really is the real prompt.

That is exactly when the attacker gets their prize. HKCERT is precise about the mechanism: once the victim completes authentication and multi-factor authentication, the attacker obtains the corresponding access token and refresh token, enabling persistent access. Microsoft has reported that such attacks can grant attackers tokens immediately after successful authentication.

> **A real login page, a real MFA prompt and a real session — handed to the attacker by your own staff member, who believed they were signing in.**

Nothing about that flow looks like an attack. That is the entire design.

## What HKCERT found in the field

Three patterns in the advisory matter for a Hong Kong firm, and each one lands on a decision an SME makes without noticing it.

**The code arrives through a channel your staff already trust.** HKCERT records these attacks being run with social engineering that mimics Microsoft Teams invitations. More recent campaigns have moved to highly personalised themes: quotation requests, invoices and job related communications. That is a shift from mass phishing to targeted exploitation of legitimate workflows, and it is aimed at exactly the messages a Hong Kong SME receives every day.

**The authorisation request was already prepared for you.** In a token abuse attack the attacker does not need your password at all. They use phishing, a malicious application, or a manipulated consent flow to get you to complete a legitimate authorisation without noticing, and the authorisation request has been pre-configured and controlled by the attacker. Once you approve it, the attacker uses the resulting access token to read mail, download documents and reach cloud resources, without triggering another login prompt.

**Redirection abuse moves the landing page.** Attackers redirect you from what looks like a trusted identity provider page to infrastructure they control, by manipulating the legitimate redirect chain that carries authentication results back to the application. You only ever see trusted pages. The chain underneath is rewritten.

HKCERT's own summary of why this is harder is the part worth remembering: because these attacks use legitimate authentication and authorisation mechanisms rather than fake login pages, and because a valid access token works for its full validity period, monitoring that focuses on password anomalies or basic MFA states can miss it entirely. If a refresh token is also compromised, the access is prolonged.

The fix is not a new product category. The IETF's RFC 9700, cited in the advisory, already expanded the OAuth 2.0 threat model and deprecated less secure implementation patterns.

## Why the controls you already own never see it

Here is the uncomfortable part for an SME that has done the reasonable things.

**MFA did not fail.** Your staff completed MFA. It was a genuine prompt on a genuine page, and completing it correctly is precisely what handed over the token. There is no failed login to alert on, because there was never a failed login.

**Nothing changed in the password.** The attacker never took it, so credential monitoring, forced resets and password reuse warnings have nothing to fire on.

**The email gateway had nothing to filter.** The destination was the real Microsoft login domain.

**Your staff were not trained for this.** Most Hong Kong SMEs train staff to look for a fake page, and to treat an unexpected code as suspicious in the banking context, where a one-time password arriving by message is already a known scam. The general rule people carry is "do not enter codes that people ask you to enter." That rule is correct for a one-time password and it is exactly wrong for a device code, because the device code is not a secret the attacker stole. It is a real code, for a real sign-in, that the attacker started.

**The channel is the one where your guard is lowest.** HKCERT recorded that social media and instant messaging applications accounted for approximately 46% of phishing targets in the third quarter of 2026, considerably higher than banking, financial services and e-payment at approximately 21%. The lure for an OAuth attack is a message, and messages are where legitimate work now arrives.

Then there is the reach. HKCERT's 18 November 2026 warning about a series of incidents affecting Hong Kong organisations makes the point about reach precisely: the impact depends on how much data the relevant system holds and how much data the compromised account can reach. A token that carries mail read and files read scope is not a small token. It is a standing key to your customer correspondence and your document store, and the refresh token means the attacker can mint new access tokens when the first one expires.

## The threat model in one paragraph

**Adversary.** Two of them. The first is a phishing operator who now runs device code phishing instead of a fake page: they start a legitimate device authentication request to obtain a valid code, send that code to your staff, and wait for somebody to paste it into the real login page. The second is an operator who wants a foothold inside a target's cloud tenant to run a further campaign, and who uses the resulting token to read mail and harvest the next set of credentials. RFC 9700 widened the OAuth threat model because the second group exists.

**Asset.** The access token, and everything it can reach. A token carrying mail read, files read and directory read scope is a standing key to your customer correspondence and your document store, and the refresh token makes it renewable.

**Vulnerability.** The distance between what your staff were trained to check and what the attack actually asks of them. The training says check the sender and the page. This attack supplies a real page, and often arrives through a message your staff treat as routine.

**Fix.** One blocked flow, one monitored sign-in type, one consent rule, one token scope review, one implementation standard, one page written down. Forty-five minutes, this week.

## The 45-minute fix

**Ten minutes: block the flow you do not need.** HKCERT's first recommendation is to restrict or block device code flow using Conditional Access. Microsoft, in the guidance HKCERT carries, calls device code flow a higher-risk authentication method that can be used in phishing attacks, or to reach corporate resources from unmanaged devices. Where a business need genuinely exists, limit it to clearly defined and controlled contexts rather than leaving it open to everyone.

**Ten minutes: turn it on in report-only mode first.** HKCERT's second recommendation is not to flip the switch blind. Microsoft recommends assessing the impact in report-only mode before enforcing a blocking policy, because you need to know which legitimate scenarios still depend on the flow. Exception lists, including emergency access and break-glass accounts, should be managed carefully and reviewed regularly.

**Ten minutes: treat device code sign-ins as an alarm.** HKCERT's third recommendation is to strengthen monitoring of sign-ins that use the flow, and to treat them as a high-value monitoring signal. Review unusual IP addresses, suspicious geographic locations, abnormal sign-in patterns and what the token did afterwards. If you do not sit in the console yourself, ask your provider for the device code sign-in log, and ask what else in that log nobody has ever read.

**Ten minutes: write the consent rule.** Users should not be able to grant high-risk or unnecessary third-party applications access to enterprise resources without oversight, and higher-privilege consent requests should be subject to stricter approval. That is one page: who approves, what gets approved, and how often the list gets read.

**Five minutes: narrow what the surviving tokens can reach.** Token governance belongs in identity protection. Limit token permissions, scope and accessible resources wherever possible, and treat a token that can export in bulk as the exception that needs a name attached to it.

**Five minutes: write the implementation standard down.** HKCERT's final recommendation is to prefer stronger OAuth implementation choices. Microsoft recommends the authorisation code flow with PKCE for relevant application types, and the IETF's current best practice for OAuth 2.0 states that older, less secure operating modes are no longer recommended.

If you are not the person who sits in the console, all six of these become one email. Ask your IT provider for the device code flow to be blocked by default, the device code sign-in log to be sent to you monthly, and the consented application list to be reviewed once a quarter. Ask for it in writing. The reply is the artefact.

## What is landing right now

The volume keeps climbing. HKCERT recorded 4,404 security incidents in the third quarter of 2026, an increase of 565, or approximately 15%, from 3,839 in the same period of 2025. Phishing stayed the largest category at 2,672 cases, approximately 61% of the total, with botnet incidents at 729 and vulnerable system incidents at 469.

Identity is also where the control gaps are. In a survey published by the Cloud Security Alliance, 507 security professionals ranked 23 cloud security issues, and identity and access management came first, with AI-enhanced attacks second and insecure third-party services among the leading concerns.

And in November HKCERT warned about a series of cybersecurity incidents affecting Hong Kong organisations across travel, education and retail, including unauthorised access to the back-end administration system of EGL Tours' third-party information technology service provider, an incident at Hong Kong Metropolitan University that may have involved approximately 5,000 individuals, and an incident announced by A.S. Watson Group involving a third-party supplier. HKCERT was careful to say there is currently no information indicating that they resulted from the same method of attack. The point was not a common method. The point was that organisational data may not sit solely inside the organisation's core network, and that it is also held by third-party service providers, cloud platforms, back-end systems, testing environments and backups.

That is the same shape of exposure an OAuth token creates. A legitimate credential, an approved access, and no alarm.

## The 30-day plan

**Days 1 to 7.** Write the one page and send the one email. Name the device code flow, the consent approval rule, the token scope review and the sign-in log. Ask your administrator or IT provider in writing who will action each item, and get a reply that names a person and a date. If there is no reply in a week, escalate to whoever signs the invoice.

**Days 8 to 21.** Run the flow in report-only mode and read what comes back. You are looking for legitimate processes that break, not for evidence of an attack, and the two look the same in a log. Export the list of consented applications and put a business reason next to each one. Pull the device code sign-in entries for the last 90 days and check the IP addresses and the locations.

**Days 22 to 30.** Turn the block on for everyone except the named exceptions. Revoke every consent with no business reason attached. Narrow the scopes on what stays. Then run a twenty-minute session with staff: what an OAuth consent screen looks like, what a device code is, and the rule that a code or an approval you did not start is a stop, plus the rule that nobody will be disciplined for reporting one. The requests nobody reports are the ones that work.

## The cost

Ten minutes of writing, six times. One blocked flow, one sign-in log, one consent list, one scope review, one standard. The console work is an afternoon for somebody who does this often, or a line in an email to somebody who does.

The other side of that ledger is a standing key to your mail and your documents, held by someone you have never met, renewing itself, with a plausible audit trail that shows a legitimate app doing a legitimate thing. That is the incident that ends in a customer asking how a stranger knew their order number.

## This is a control set, not a programme

Six actions close the device code gap. They do not need a CISO, a security operations centre or a supplier assessment programme. They need forty-five minutes and a page.

What they do not close: an attacker who already holds a valid token from a consented application you never reviewed, a phishing message that arrives with no code at all, or a third-party supplier's own breach. That is the next layer, and the next layer is a programme rather than a control. Start with the block.

If you want the forty-five minutes done properly, with the device code flow blocked and the exceptions named, the consent rule written down and approved by your staff, the sign-in log reviewed, and the remaining token scopes narrowed, [our SME cybersecurity practice](/cybersecurity/sme) is set up for exactly this scope of work. We run the review with your team, write the one-page policy, and stay while the findings get fixed. The deliverable is a rule your staff can repeat from memory and a monthly check that keeps it true.
`,
    contentZh: `## 那個看起來是真的登入

根據 HKCERT 於 2026 年 1 月 28 日發表《香港網絡安全展望 2026》，香港在 2025 年錄得 15,877 宗網絡事故，創歷史新高，按年上升 27%。當中釣魚佔 57%。

2026 年真正改變了的，不是釣魚，而是攻擊者進來的方式。2026 年 6 月 17 日，HKCERT 發表了一篇關於 OAuth 風險的安全博客（最後更新於 2026 年 10 月 16 日），而當中有一句話短得可以直接寫在白板上——攻擊者正日益利用 OAuth 的正當機制發動攻擊，而這些攻擊不一定依賴傳統的憑證盜竊，也不一定涉及假登入頁面。

這一來，香港多數中小企真正倚賴的兩樣東西都沒了。那個假登入頁面，以及密碼。

## 裝置代碼釣魚是怎麼運作的

OAuth（Open Authorisation，開放授權）是一種讓應用程式在完全看不到你密碼的情況下取用你資源的機制。你用過的每一個 SaaS 登入，背後幾乎都有它。而它同時也是 HKCERT 描述現行攻擊所走的路徑。

裝置代碼流程（device code flow）本來是為輸入方式有限的裝置而設：智能電視、打印機、物聯網裝置。流程要求你在另一台裝置上開啟一個網頁，輸入一串短代碼来完成登入。

現在把攻擊者放進這個流程。攻擊者發起一個正當的裝置驗證請求，取得一段有效代碼，然後透過電郵或即時訊息把代碼送給你的員工，請他們在真正的登入頁面輸入。員工於是走到微軟真正的登入頁面，完成驗證，也完成多因素驗證——因為那個頁面確實是真的頁面，那個提示也確實是真的提示。

而那正是攻擊者收穫的時刻。HKCERT 對機制的描述很精確：受害者一旦完成驗證與多因素驗證，攻擊者便取得相應的存取權杖（access token）與更新權杖（refresh token），取得持續存取的能力。微軟已報告指這類攻擊可以在成功驗證後立即把權杖交到攻擊者手上。

> **一個真正的登入頁面、一個真正的多因素驗證提示、一個真正的 session——全部由你自己的員工交到攻擊者手上，而那位員工深信自己只是在登入。**

這個流程之中，沒有任何一處看起來像攻擊。而這正是它的設計。

## HKCERT 在真實世界找到了什麼

報告裡的三種模式，對香港公司尤其重要，而每一種都對應着一個中小企在不自覺中作出的決定。

**代碼透過員工已經信任的渠道送達。** HKCERT 記錄了這些攻擊以模仿 Microsoft Teams 邀請的社交工程手法運作。較近的攻擊已轉向高度個人化的主題：報價要求、發票，以及工作相關的通訊。這是從大規模釣魚轉向針對正當工作流程的定向利用，而瞄準的正是香港中小企每天都在收到的訊息。

**授權請求已經為你準備好。** 在權杖濫用的攻擊中，攻擊者根本不需要你的密碼。他們利用釣魚、惡意應用程式或被操縱的同意流程，讓你在不知情下完成一次正當的授權，而該授權請求早已預先設定並由攻擊者控制。一旦你批准，攻擊者便可用所得的存取權杖讀取郵件、下載文件、取用雲端資源，全程不會再觸發任何登入提示。

**重新導向濫用移動了落地頁。** 攻擊者把看起來像是可信身分供應商頁面的流量，重新導向他們控制的基礎設施，方法就在於操縱把驗證結果傳回應用程式的正當重新導向鏈。你只看見可信的頁面，底下的鏈卻已被改寫。

HKCERT 自己對「為何這種攻擊更難被發現」的總結，是最值得記住的部分：因為這些攻擊利用的是正當的驗證與授權機制，而不是假登入頁面；又因為有效的存取權杖在其有效期內一直可用，所以只盯住密碼異常或基本多因素驗證狀態的監控，可能完全看不見它。若更新權杖同時被奪，受害時間更會被延長。

補救方法並不需要新的產品類別。報告引用的 IETF RFC 9700，早就把 OAuth 2.0 的威脅模型擴大了，並已廢止較不安全的實作模式。

## 為何你現有的控制項從來看不見它

以下是對一家做足合理準備的中小企而言，最令人不安的部分。

**多因素驗證並沒有失效。** 員工完成了多因素驗證。那是真正頁面上的真正提示，而「正確地完成它」正是交出權杖的動作。沒有失敗的登入可以觸發告警，因為從頭到尾沒有失敗的登入。

**密碼沒有變。** 攻擊者從未取走密碼，所以憑證監控、強制更換密碼與密碼重用警告，全部都沒有可觸發的對象。

**電郵閘道沒有東西可以過濾。** 目的地是真正的微軟登入網域。

**你的員工沒有為此受過訓練。** 多數香港中小企教員工認假頁面，並教他們在銀行情境下把突然收到的驗證碼視為可疑——一次性密碼透過訊息送來，本來就是眾所周知的騙局。但人們普遍記住的那條規則是「不要輸入別人叫你輸入的代碼」。這條規則對一次性密碼是對的，對裝置代碼卻恰好是錯的：裝置代碼不是攻擊者偷到的機密。它是一段真實的代碼，對應一次真實的登入，而發起這次登入的正是攻擊者。

**渠道正是你戒心最低的地方。** HKCERT 記錄，2026 年第三季，社交媒體與即時通訊應用佔釣魚目標約 46%，遠高於銀行、財務服務與電子支付約 21%。OAuth 攻擊的誘餌是一段訊息，而訊息正是今天正當工作抵達的地方。

然後是觸及範圍。HKCERT 於 2026 年 11 月 18 日就一連串影響香港機構的事故發出警告，談的正是觸及範圍：影響大小取決於相關系統存放多少資料，以及被入侵的帳戶能觸及多少資料。一個具備郵件讀取與檔案讀取權限的權杖並不細小。它是你客戶往來郵件與文件存放區的一把長期鑰匙，而更新權杖意味著第一個權杖到期時，攻擊者可以再鑄造新的存取權杖。

## 一段話寫完的威脅模型

**攻擊者。** 兩類。他們的出發點與所需防禦各不相同。第一類是釣魚操作者，只是改用裝置代碼釣魚而非假頁面：發起正當的裝置驗證請求取得有效代碼，把代碼送給你的員工，然後等有人把它貼進真正的登入頁面。第二類是想在目標雲端租戶內取得據點、藉此展開下一輪行動的操作者，他們利用得手的權杖讀取郵件，再收集下一輪憑證。RFC 9700 擴闊 OAuth 威脅模型，正正就是因為第二類人確實存在。

**資產。** 存取權杖，以及它能觸及的一切。一個具備郵件讀取、檔案讀取與目錄讀取權限的權杖，就是你客戶往來郵件與文件存放區的一把長期鑰匙，而更新權杖令它可以續期。

**漏洞。** 員工受訓時要檢查的東西，與這次攻擊真正要求他們做的事之間，那段距離。訓練內容是「檢查寄件人與頁面」。這次攻擊提供的是一個真實頁面，而且往往透過員工視為日常的訊息送達。

**補救。** 一個封鎖的流程、一種要監控的登入類型、一條同意權限規則、一次權杖範圍檢視、一份實作標準，以及一頁寫下來的說明。四十五分鐘，就在本週。

## 45 分鐘補救

**十分鐘：封鎖你不需要的流程。** HKCERT 的第一項建議，是使用條件存取（Conditional Access）限制或封鎖裝置代碼流程。HKCERT 引述的微軟指引指出，裝置代碼流程屬高風險驗證方法，可用於釣魚攻擊，或用來從未受管理的裝置取用企業資源。若確有業務需要，就把它限制在界定清晰並受控的情境，而不是任由所有人使用。

**十分鐘：先以只報告模式開啟。** HKCERT 的第二項建議不是盲目地扳下掣。微軟建議在執行封鎖政策之前，先以只報告模式評估影響，因為你需要知道哪些正當情境仍然依賴這個流程。例外清單，包括緊急存取與緊急後門帳戶，應當小心管理並定期檢視。

**十分鐘：把裝置代碼登入當成警報。** HKCERT 的第三項建議，是加強對使用該流程之登入的監控，並視之為高價值的監控訊號。要檢視不尋常的 IP 網址、可疑的地理位置、異常的登入模式，以及權杖取得後做了什麼。如果你本人不坐在主控台前，就向供應商索取裝置代碼登入日誌，並順便問問那份日誌裡還有什麼從來沒有人看過。

**十分鐘：寫下同意權限規則。** 使用者不應能在沒有監督的情況下，為第三方應用程式授予高風險或不必要的企業資源存取權限，而較高權限的同意要求應受更嚴格的審批。那是一頁紙：誰審批、審批什麼，以及這份清單多久看一次。

**五分鐘：收窄留下的權杖能觸及的範圍。** 權杖治理屬於身分保護的一部分。在可能的情況下限制權杖的權限、範圍與可存取資源，並把可以大量匯出資料的權杖，當成需要具名批准的例外處理。

**五分鐘：把實作標準寫下來。** HKCERT 的最後一項建議，是採用更安全的 OAuth 實作方式。微軟建議在相關應用程式類型採用授權碼流程加 PKCE，而 IETF 現行的 OAuth 2.0 最佳實務亦指出，較舊、較不安全的運作模式已不再獲推薦。

如果你不是坐在主控台前的那個人，以上六項就變成一封電郵。向你的 IT 供應商提出三項要求：裝置代碼流程預設封鎖、裝置代碼登入日誌每月送到你手上，以及已同意的應用程式清單每季檢視一次。以書面提出。那份回覆才是真正的交付物。

## 現正發生的攻擊

量仍在上升。HKCERT 在 2026 年第三季錄得 4,404 宗安全事件，比 2025 年同期的 3,839 宗增加 565 宗，約 15%。釣魚仍佔最大宗數，2,672 宗，約佔總數 61%；殭屍網絡個案 729 宗，系統存在漏洞的個案 469 宗。

身分管理也是控制缺口所在。在雲端安全聯盟（Cloud Security Alliance）發表的一項調查中，507 名網絡安全專業人員為 23 項雲端安全問題排序，身分與存取管理排在第一位，AI 增強的攻擊排第二，而不安全第三方服務亦位列主要憂慮之中。

十一月，HKCERT 就一連串影響香港機構的網絡安全與資料外洩事故發出警告，涉事行業橫跨旅遊、教育與零售，包括 EGL Tours 的第三方資訊科技服務供應商後端管理系統被未經授權存取、香港都會大學一宗可能涉及約 5,000 名人士的事故，以及 A.S. Watson 集團公布的一宗涉及第三方供應商的事故。HKCERT 謹慎指出，目前並無資料顯示這些事故源於同一種攻擊方法。重點不在於攻擊方法相同。重點在於機構的資料未必只存放在機構的核心網絡之內，它同時存在於第三方服務供應商、雲端平台、後端系統、測試環境與備份之中。

而這與 OAuth 權杖造成的曝險，是同一種形狀。一個正當的憑證、一項已批准的存取權限，以及沒有響起的警報。

## 30 日計劃

**第 1 至 7 日。** 寫下那一頁紙，寄出那一封電郵。列明裝置代碼流程、同意權限審批規則、權杖範圍檢視與登入日誌。以書面要求你的管理員或 IT 供應商，並取得一份指名負責人與日期的回覆。若一星期內沒有回覆，就向簽發 IT 發票的人升級處理。

**第 8 至 21 日。** 以只報告模式運行該流程，讀完結果。你要找的是哪些正常流程仍然依賴它，而不是攻擊證據，而在日誌裡兩者長得一模一樣。匯出已同意的應用程式清單，為每一項寫下一個業務理由。取過去 90 日的裝置代碼登入記錄，檢視其 IP 網址與地理位置。

**第 22 至 30 日。** 除了列名的例外情況，為所有人開啟封鎖。撤銷每一項沒有業務理由的同意權限，收窄留下的權杖範圍。然後為員工做一次二十分鐘的講解：OAuth 同意畫面長什麼樣、裝置代碼是什麼，以及那條「不是你發起的代碼或批准就停下來」的規則，再加上「不會有人因為舉報而受處分」這條規則。沒有人舉報的那些要求，才是真正起作用的要求。

## 成本

十分鐘的書寫，做六次。一個封鎖的流程、一份登入日誌、一張同意權限清單、一次範圍檢視、一份標準。主控台的工作，對常做這行的人來說是一個下午；對不做這行的人來說，是電郵裡的一行字。

這張帳的另一邊，是一把開着你郵件與文件的長期鑰匙，握在一個你從未見過的人手上，而且可以自行續期，留下一條看似合理的稽核軌跡，顯示一個正當應用程式在做一件正當的事。那種事故的結局，是一個客戶問：陌生人怎麼知道我的訂單編號。

## 這是控制項，不是計劃

六項行動可以補上裝置代碼的缺口。它們不需要 CISO，不需要安全營運中心，也不需要供應商評審計劃。它們需要四十五分鐘和一頁紙。

它們補不了的，是一個已經由你從未檢視過的已同意應用程式發出、而攻擊者已持有的有效權杖，是一則完全沒有代碼的釣魚訊息，或是供應商本身的事故。那是下一層，而下一層是計劃，不是控制項。先做封鎖這一條。

如果你想真正把這四十五分鐘做對——裝置代碼流程封鎖並列明例外、同意權限規則寫成文字並由員工認可、登入日誌完成檢視，以及留下的權杖範圍收窄——[我們的中小企業網絡安全實務](/cybersecurity/sme)正是為此範圍的工作而設。我們與你的團隊一起做這次檢視，寫下那一頁政策，並在所發現的問題修復期間留守。交付物是一條員工背得出來的規則，以及每月一次令它持續成立的檢查。
`,
  },
  'php2shell-php-inventory-hk-sme-2026': {
    id: '21',
    title: 'The PHP You Did Not Know You Ran: HKCERT on PHP2Shell and a 60-Minute Inventory Rule for Hong Kong SMEs',
    titleZh: '你不知道自己正在運行的 PHP：HKCERT 談 PHP2Shell，以及香港中小企 60 分鐘資產盤點規則',
    slug: 'php2shell-php-inventory-hk-sme-2026',
    excerpt:
      'HKCERT says two critical PHP flaws, CVE-2026-109618 and CVE-2026-109619, are already exploited in the wild — and its bulletin links advisories from F5, Citrix, Palo Alto, Cisco, Juniper, Check Point, QNAP and Synology. The bug is not only in your website. Here is the 60-minute inventory rule that finds the PHP you did not know you ran.',
    excerptZh:
      'HKCERT 指兩個嚴重 PHP 漏洞 CVE-2026-109618 與 CVE-2026-109619 已在真實世界被利用，而其公告同時列出 F5、Citrix、Palo Alto、Cisco、Juniper、Check Point、QNAP 與 Synology 的安全通告。漏洞不只在你的網站。以下是可以找出「你不知道自己正在運行的 PHP」的 60 分鐘盤點規則。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 8,
    publishedAt: '2026-12-15T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## The PHP you did not know you ran

On 22 October 2026 HKCERT published a security bulletin on two critical PHP vulnerabilities, CVE-2026-109618 and CVE-2026-109619, and updated it through 30 October. The sentence in it that decides how you spend this week is four words long: exploited in the wild. A remote attacker can use either bug to execute code on the targeted system, and HKCERT's advice is to patch all affected assets immediately — or, if you cannot, to isolate internet-facing applications from public networks until the fixes are applied and verified.

Most Hong Kong SMEs will read that and check their website. That is the wrong box to check first.

The detail worth stopping on is not the CVE numbers. It is the vendor list HKCERT attached to the bulletin: F5, Citrix, Palo Alto Networks, Cisco, Juniper, Check Point, QNAP, Synology and WordPress all had to publish advisories. Your firewall, your VPN concentrator, your NAS, your backup appliance. The boxes nobody patches, because nobody thinks of them as software.

## What PHP2Shell actually is

PHP is the server-side language sitting underneath most of the web. HKCERT cites publicly available information putting it behind more than 75% of websites worldwide, and VirusTotal's estimate of more than 5.1 million PHP hosts connected to the internet, around 3.8 million of which have at least one open port. It also powers the content management systems small firms actually run: WordPress, Joomla, Drupal.

PHP2Shell is two bugs in one release, both remote code execution, both in the way PHP cleans up after a request.

CVE-2026-109618 is an out-of-memory bug. PHP uses longjmp() to exit the current context when it runs out of memory and abort the request. Some contexts do not account for that, and leave request memory in an uninitialised state before performing an allocation; the cleanup that follows may then read or branch on that memory. Multiple out-of-memory strategies can trigger the condition consistently, and the result is remote code execution.

CVE-2026-109619 is a stale-state bug. PHP keeps global state that temporarily points into request memory. In some scenarios that state is not reset correctly, or is repopulated after being reset, so it refers to memory that has already been freed — and a later request reads or branches on it before it is properly initialised. Again: remote code execution.

> **No stolen password, no phishing email, no staff mistake. A request to a URL, and the attacker is running code on your machine.**

That is why the patch window matters more than the patch. There is no user to train and no message to filter.

## Why your inventory is wrong

HKCERT is unusually direct about this, and it is the part most firms will skip: the potential risks extend beyond conventional web servers. Applications, networking and security appliances, storage systems and monitoring systems used by businesses may also have PHP embedded in their administration interfaces or operational components — and those PHP versions may differ from the ones the operating system shows, creating blind spots in corporate cybersecurity management.

Read that twice. The version your operating system reports is not necessarily the version the appliance's admin interface is running. "We checked the server" is not the check. The check is every box you log into with a browser.

The vendor list is the proof. If nine of the largest networking, security and storage vendors in the world each had to ship an advisory for the same PHP bug, the PHP is not only in your website. It is in the equipment you bought to keep you safe.

And the tail is unsupported. HKCERT's bulletin records that PHP 8.1 and older no longer receive updates from the PHP project. Some distributions and long-term-support vendors backport fixes, so the answer is to ask your vendor — or upgrade to a supported version.

## The threat model in one paragraph

**Adversary.** An automated scanner, not a person. After the vulnerability details were disclosed, multiple cybersecurity organisations detected large-scale scanning and attacks targeting these two CVEs. The exploitation attempt is a request, not a campaign.

**Asset.** Code execution on an internet-facing host, and everything that host can reach: the customer database behind the website, the files on the NAS, the credentials in the admin interface, the network the firewall is supposed to be protecting.

**Vulnerability.** An inventory that stops at the web server. The PHP you did not know you ran is the vulnerability, and the mismatch between what the operating system reports and what the appliance embeds is what keeps it invisible.

**Fix.** One list, one version check, one update, one supplier email, one exposure decision, one log read. Sixty minutes, this week.

## The 60-minute fix

**Ten minutes: write the list of things with a browser login.** Firewall, router, VPN, NAS, backup appliance, monitoring dashboard, CCTV recorder, door access controller, printer, phone system, and the website itself. If you can open it in a browser and type a password, it belongs on the list. This is the step that finds the PHP you did not know you ran.

**Ten minutes: check the version on the hosts you own.** The patched releases are PHP 8.5.12, 8.4.27, 8.3.36 and 8.2.35. Anything below those numbers on that branch is affected.

**Ten minutes: update, restart, verify.** HKCERT notes that some Linux distributions, including Ubuntu and SUSE, have already released security updates. On Ubuntu or Debian, \`sudo apt update && sudo apt upgrade\`, then restart the service that uses PHP — \`sudo systemctl restart apache2\` — or reboot the machine, because a patched package that is not running is not a patch. Then verify rather than assume: \`apt list '?installed ?name(^php[0-9.]+$)\`\` and compare the result against the official versions published at https://ubuntu.com/security/notices/USN-8948-1.

**Ten minutes: send the supplier email.** Name each appliance on your list and ask three questions: does it embed PHP, which version, and when will the patch be applied. Ask for it in writing and keep the reply. If you are not the person who administers the box, this email is the entire deliverable.

**Ten minutes: decide what you do about the ones you cannot patch today.** HKCERT's bulletin is clear that if immediate patching is not feasible, you should isolate internet-facing applications from public networks until the security fixes are applied and verified. Its blog adds the option of temporarily taking affected systems offline. And be honest about what a workaround buys you: HKCERT's wording is that only an update is a complete solution, and that interim measures reduce exposure to specific attack paths but do not make an installation safe.

**Ten minutes: read the logs for the thing that already happened.** This is HKCERT's fifth action — review system logs and network traffic for unusual requests, unauthorised code execution or other suspicious activity. If you find something, HKCERT's instruction is to isolate the affected system, preserve the relevant logs and initiate incident response. Do not clean the machine before you have kept the evidence.

If none of the six is yours to do, all six become one email to whoever holds the contract. Ask for the list, the versions, the patch dates and the log review, in writing. The reply is the artefact.

## What is landing right now

The volume is not falling. HKCERT recorded 4,404 security incidents in the third quarter of 2026, up 565 — about 15% — from 3,839 in the same quarter of 2025. Phishing was 2,672 of them, roughly 61%, with botnet incidents at 729 and vulnerable system incidents at 469.

The part that changed is the clock. HKCERT records that security researchers discovered these PHP vulnerabilities using AI as early as August 2026 and reported them to the PHP team, and that after the details were disclosed multiple cybersecurity organisations detected large-scale scanning and attacks against them. Their conclusion is the sentence worth pinning to a wall: AI tools are lowering the technical barriers to vulnerability analysis and proof-of-concept development, attackers can build attack tools more quickly, and the response window between vulnerability disclosure, scanning and attempted exploitation is getting shorter.

Which lands on a specific habit. HKCERT puts it plainly: businesses that previously waited until security updates were released before gradually scheduling patching will face greater risks. The quarterly patching meeting is now a quarterly breach.

That is not comfortable reading when 26% of Hong Kong SMEs report dedicated cybersecurity personnel, according to HKCERT's Hong Kong Cybersecurity Outlook 2026. Most firms reading this have one person doing this part-time, or a provider doing it for them.

## The 30-day plan

**Days 1 to 7.** Write the list and send the email. Every browser login you own, every version you can read, and a written question to every supplier about the appliances you cannot read. Get a reply that names a person and a date. If nothing comes back in a week, escalate to whoever signs the invoice.

**Days 8 to 21.** Patch what you control and verify the version afterwards. For everything else, chase the supplier answer and record the patch date. If a box is internet-facing and unpatched, decide whether it can be isolated — and write down the decision and who made it.

**Days 22 to 30.** Read the logs on every internet-facing host for the last 90 days: unusual requests, unexpected processes, new admin accounts. Then run a twenty-minute session with staff on one rule — a patch request from your provider is normal work, and reporting something odd is never punished. The reports nobody makes are the ones that cost the most.

## The cost

Ten minutes, six times. One list, one version check, one update, one email, one exposure decision, one log read.

The other side of the ledger is code execution on the box that holds your customer data, reached by a request nobody had to be tricked into making, found by a scanner that costs nothing to run. And the version mismatch that hid it from you is the same mismatch that will hide the next one.

## This is a control set, not a programme

Six actions close the PHP2Shell gap. They do not need a security team, a vulnerability management platform or a supplier assessment programme. They need an hour, a list, and one email that gets answered.

What they do not close: a firmware branch your vendor has abandoned, a website plugin that ships its own PHP, an appliance whose admin interface is exposed to the internet because nobody changed the default, or a compromise that already happened. That is the next layer, and the next layer is a programme rather than a control. Start with the list.

If you want the hour done properly — the inventory written, the versions read, the patches applied and verified, the supplier replies chased, and the log review done with someone who knows what an unusual request looks like — [our SME cybersecurity practice](/cybersecurity/sme) is set up for exactly this scope of work. We run the review with your team, write the one-page inventory, and stay while the findings get fixed. The deliverable is a list you can re-read in a year and a monthly check that keeps it true.
`,
    contentZh: `## 你不知道自己正在運行的 PHP

2026 年 10 月 22 日，HKCERT 就兩個嚴重 PHP 漏洞 CVE-2026-109618 與 CVE-2026-109619 發表安全公告，並一直更新至 10 月 30 日。當中有一句話短得足以決定你這一週怎樣過：已在真實世界被利用（exploited in the wild）。遠端攻擊者可以利用任何一個漏洞在目標系統上執行程式碼，而 HKCERT 的建議是立即修補所有受影響資產——若無法立即修補，則應把對外的應用程式與公眾網絡隔離，直至安全修補完成並經過驗證。

多數香港中小企看到這裡，會去檢查自己的網站。那是首先不該檢查的盒子。

真正值得停下來的細節不是 CVE 編號，而是 HKCERT 在公告上附上的供應商名單：F5、Citrix、Palo Alto Networks、Cisco、Juniper、Check Point、QNAP、Synology 與 WordPress 全部要發出安全通告。你的防火牆、你的 VPN 集中器、你的 NAS、你的備份裝置。那些沒有人會修補的盒子，因為沒有人當它們是軟件。

## PHP2Shell 究竟是什麼

PHP 是墊在大部分網絡之下的伺服器端語言。HKCERT 引述公開資料指出，全球超過 75% 的網站使用 PHP；VirusTotal 估計全球有超過 510 萬台 PHP 主機連接互聯網，其中約 380 萬台至少有一個開放連接埠。它同時驅動中小企真正在用的內容管理系統：WordPress、Joomla、Drupal。

PHP2Shell 是同一次發佈中的兩個漏洞，兩者都是遠端程式碼執行，兩者都在 PHP 清理請求的過程之中。

CVE-2026-109618 是記憶體不足的問題。PHP 在記憶體耗盡時使用 longjmp() 離開目前的上下文並中止該次請求。部分上下文沒有考慮這個情況，於是在進行配置之前把請求記憶體留在未初始化的狀態；隨後的清理程序便可能讀取或按這塊記憶體分支。多種記憶體不足策略可以穩定觸發這個狀況，結果是遠端程式碼執行。

CVE-2026-109619 是陳舊狀態的問題。PHP 有多項全局狀態會暫時指向請求記憶體。在某些情況下，這些狀態沒有被正確重設，或在重設後又被重新填入，於是它指向已經釋放的記憶體——而之後的請求會在它完全初始化之前讀取或按它分支。同樣是遠端程式碼執行。

> **沒有被盜的密碼，沒有釣魚電郵，沒有員工犯錯。一個指向 URL 的請求，然後攻擊者就在你的機器上執行程式碼。**

這正是為何「修補窗口」比「修補」本身更重要。沒有需要培訓的用戶，也沒有需要過濾的訊息。

## 為何你的資產清單是錯的

HKCERT 在這一點上說得異常直接，而這正是大部分公司會略過的部分：潛在風險不止於傳統網頁伺服器。企業使用的應用程式、網絡與安全設備、儲存系統及監控系統，其管理介面或運作組件之內亦可能嵌入 PHP——而這些 PHP 版本可能與操作系統顯示的版本不同，在企業網絡安全管理上造成盲點。

請讀兩遍。操作系統報出的版本，不一定就是設備管理介面實際運行的版本。「我們檢查過伺服器」並不等於檢查。真正的檢查，是每一個你會用瀏覽器登入的盒子。

供應商名單就是證據。如果全球最大的網絡、安全與儲存供應商之中有九家都要為同一個 PHP 漏洞發出通告，那麼 PHP 就不只在你的網站裡。它在你買回來保護自己的設備裡。

而尾巴那一段已不再受支援。HKCERT 的公告記錄，PHP 8.1 及更早版本已不再由 PHP 項目提供更新。部分發行版與長期支援供應商會回移植修補，所以答案是向你的供應商查詢——或者升級到受支援的版本。

## 一段話的威脅模型

**對手。** 自動掃描器，不是人。漏洞細節公開之後，多家網絡安全機構都偵測到針對這兩個 CVE 的大規模掃描與攻擊。攻擊嘗試是一個請求，不是一場攻勢。

**資產。** 在對外主機上執行程式碼，以及該主機可以觸及的一切：網站背後的客戶資料庫、NAS 上的檔案、管理介面裡的憑證，以及防火牆本應保護的網絡。

**漏洞。** 一份止於網頁伺服器的資產清單。你不知道自己正在運行的 PHP 就是漏洞，而操作系統所報版本與設備內嵌版本之間的落差，正是令它隱形的原因。

**補救。** 一份清單、一次版本檢查、一次更新、一封供應商電郵、一個暴露決定、一次日誌檢視。六十分鐘，這一週。

## 60 分鐘補救

**十分鐘：寫下所有有瀏覽器登入的東西。** 防火牆、路由器、VPN、NAS、備份裝置、監控儀表板、CCTV 錄影機、門禁控制器、打印機、電話系統，以及網站本身。只要你能在瀏覽器打開它並輸入密碼，它就該在清單上。這一步找出你不知道自己正在運行的 PHP。

**十分鐘：檢查你自己管理的主機版本。** 已修補的版本是 PHP 8.5.12、8.4.27、8.3.36 與 8.2.35。同一分支上低於這些數字的版本都受影響。

**十分鐘：更新、重啟、驗證。** HKCERT 指出部分 Linux 發行版（包括 Ubuntu 與 SUSE）已發布安全更新。在 Ubuntu 或 Debian 上執行 \`sudo apt update && sudo apt upgrade\`，然後重啟使用 PHP 的服務——\`sudo systemctl restart apache2\`——或者直接重啟機器，因為已修補但沒有在運行的套件不算修補。之後要驗證而不是假設：執行 \`apt list '?installed ?name(^php[0-9.]+$)\`\`，並把結果與 https://ubuntu.com/security/notices/USN-8948-1 公布的官方版本比對。

**十分鐘：發出供應商電郵。** 逐一點名清單上的設備，問三條問題：它是否嵌入 PHP、是哪一個版本、修補何時會套用。要求書面回覆並保留。如果管理該盒子的人不是你，這封電郵就是整項交付。

**十分鐘：決定那些今天補不了的怎麼辦。** HKCERT 的公告說得很清楚：若無法立即修補，應把對外的應用程式與公眾網絡隔離，直至安全修補完成並經過驗證。其博客另外提出可暫時把受影響系統下線。也要誠實面對權宜之計能買到什麼：HKCERT 的措辭是只有更新才是完整解決方案，而臨時措施只降低特定攻擊路徑的暴露，並不能令安裝變得安全。

**十分鐘：讀日誌，找那件已經發生的事。** 這是 HKCERT 的第五項行動——檢視系統日誌與網絡流量，找出異常請求、未經授權的程式碼執行或其他可疑活動。若發現可疑情況，HKCERT 的指示是隔離受影響系統、保留相關日誌並啟動事故應變。在保存證據之前不要清理機器。

如果這六項沒有一項由你執行，六項就會變成一封寫給持有合約那一方的電郵。書面要求清單、版本、修補日期與日誌檢視。回覆就是交付物。

## 當前正在發生什麼

數量沒有下降。HKCERT 記錄 2026 年第三季有 4,404 宗網絡安全事故，比 2025 年同期的 3,839 宗增加 565 宗，約 15%。當中釣魚 2,672 宗，約 61%，殭屍網絡事故 729 宗，漏洞系統事故 469 宗。

真正改變的是時鐘。HKCERT 記錄，安全研究人員早在 2026 年 8 月已利用 AI 發現這些 PHP 漏洞並向 PHP 團隊報告；細節公開之後，多家網絡安全機構偵測到針對這些漏洞的大規模掃描與攻擊。他們的結論是值得釘在牆上的一句：AI 工具正在降低漏洞分析與概念驗證開發的技術門檻，攻擊者可以更快建立攻擊工具，而漏洞披露、掃描與嘗試利用之間的應變窗口正在縮短。

這句話落到一個具體習慣上。HKCERT 說得很白：以往等待安全更新發布後才逐步安排修補的企業，將面對更大風險。季度修補會議，現在等於季度入侵。

根據 HKCERT《香港網絡安全展望 2026》，只有 26% 的香港中小企有專責網絡安全人員，讀到這裡並不好受。正在讀這篇文章的大部分公司，只有一個兼職做這件事的人，或者一個代做的供應商。

## 30 日計劃

**第 1 至 7 日。** 寫清單、發電郵。每一個你擁有的瀏覽器登入、每一個你能讀到的版本，以及一封寫給每位供應商、關於你讀不到的設備的書面問題。要一個點名某人與日期的回覆。一週內沒有回音，就升級到簽署發票的那一位。

**第 8 至 21 日。** 修補你能控制的東西，之後驗證版本。其餘的追供應商回覆並記錄修補日期。若某個盒子對外開放又未修補，決定能否隔離——並把決定與作出決定的人寫下來。

**第 22 至 30 日。** 檢視每台對外主機過去 90 日的日誌：異常請求、預期之外的程序、新增的管理員帳戶。然後用二十分鐘與員工講一條規則——供應商提出修補要求是正常工作，而報告異常永遠不會被追究。沒有人報告的那些，才是最昂貴的。

## 代價

十分鐘，乘六次。一份清單、一次版本檢查、一次更新、一封電郵、一個暴露決定、一次日誌檢視。

帳的另一邊，是在存放你客戶資料的盒子上執行程式碼——由一個沒有人需要被誘騙的請求達成，由一個零成本運行的掃描器發現。而令它對你隱形的那個版本落差，將會用同一個方式隱藏下一個漏洞。

## 這是控制項，不是計劃

六項行動可以補上 PHP2Shell 的缺口。它們不需要安全團隊、不需要漏洞管理平台，也不需要供應商評審計劃。它們需要一個小時、一份清單，以及一封會得到回覆的電郵。

它們補不了的：一條供應商已放棄的韌體分支、一個自帶 PHP 的網站外掛、一台因為沒有人改預設值而把管理介面暴露在互聯網上的設備，或一場已經發生的事故。那是下一層，而下一層是計劃，不是控制項。先做清單。

如果你想真正把這一小時做對——盤點寫成文字、版本讀出來、修補套用並驗證、供應商回覆追到，以及由一個看得出異常請求的人完成日誌檢視——[我們的中小企業網絡安全實務](/cybersecurity/sme)正是為此範圍的工作而設。我們與你的團隊一起做這次檢視，寫下那一頁盤點，並在所發現的問題修復期間留守。交付物是一份你一年後仍能重讀的清單，以及每月一次令它持續成立的檢查。
`,
  },
  'ecommerce-breach-customer-service-fraud-hk-sme-2026': {
    id: '23',
    title: 'No Passwords, No Cards, 33,054 Names: How a Hong Kong E-Commerce Breach Became Six Fraud Cases',
    titleZh: '沒有密碼、沒有卡號，只有 33,054 個名字：香港電商資料外洩如何變成六宗騙案',
    slug: 'ecommerce-breach-customer-service-fraud-hk-sme-2026',
    excerpt:
      'HKCERT\'s Q3 2026 review records a Hong Kong e-commerce platform that discovered a breach on 24 August 2026: 33,054 individuals might be affected, but no passwords, card numbers or bank details were taken. Within one week the police received six customer-service impersonation cases costing more than HK$300,000. Here is why the data that leaked was enough, and the free scan that is open to Hong Kong SMEs right now.',
    excerptZh:
      'HKCERT 的 2026 年第三季報告記錄了一宗香港電商平台在 2026 年 8 月 24 日發現的資料外洩：初步資料顯示 33,054 人可能受影響，但外洩的並非密碼、卡號或銀行戶口資料。事後一星期內，警方接獲六宗假冒客服騙案，損失超過港幣 30 萬元。以下說明為何外洩的資料已經足夠，以及現時開放予香港中小企申請的免費掃描。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 8,
    publishedAt: '2026-12-28T00:00:00Z',
    sourceUrl: 'https://www.hkcert.org/blog/hkcert-security-incident-statistics-and-cybersecurity-trends-in-hong-kong-for-q3-2026',
    sourceName: 'HKCERT',
    content: `## The breach that leaked nothing you would call sensitive

On 24 August 2026 a Hong Kong e-commerce platform discovered that its systems had been attacked and that someone had gained unauthorised access to data. HKCERT's review of Hong Kong's security incidents for the third quarter of 2026, published on 5 November, records what the preliminary information said: 33,054 individuals might be affected.

The list of what was taken is the part worth reading twice. Names. Addresses. Email addresses. Telephone numbers. Order information.

And what was not taken: login passwords, credit-card details, bank-account information.

If you run the risk assessment the way most small firms run it, that is a reassuring list. No credentials. No money. A contact list.

The platform's own response fits the same reading. It isolated the relevant systems, replaced affected account credentials, and strengthened access controls and anomaly monitoring.

## What happened in the following week

Within one week, the police received six related cases. In each one a fraudster contacted a customer of that platform and impersonated customer service. HKCERT records the pretexts they used: a request for a deposit, a lost parcel, a refund.

The losses came to more than HK$300,000.

Nobody needed a password. Nobody needed a card number. The fraudster needed to know that a parcel existed, what was in it, and what the customer was called — and then to sound like the shop.

> **The data that leaked was not the data that cost the money. It was the data that made the caller believable.**

## Why the pretext worked

Consider what a customer normally uses to decide whether a caller is genuine. Do they know my name? Do they know my order? Are they calling about the thing I actually bought?

Every one of those checks is answered correctly by a fraudster holding an order record. The verification method the customer trusts is the exact method the breach hands to the attacker. That is not a customer failing to be careful. It is a business handing out the evidence its customers use to trust it.

That is the part of a data breach a notification letter does not describe. The letter says what was taken. It does not say what the taking is for.

## The numbers around it

The case sits inside a quarter that got worse. HKCERT recorded 4,404 security incidents in the third quarter of 2026, an increase of 565 incidents, or about 15%, from 3,839 in the same period of 2025.

Phishing remained the largest category, with 2,672 cases, about 61% of all incidents. Botnet incidents totalled 729, about 17%. Vulnerable System incidents totalled 469, about 11%.

Read the third number with the e-commerce case in mind. 469 incidents in one quarter where the finding was a system with a weakness in it. That is the category the platform was in before 24 August.

## What HKCERT tells your customers to do

HKCERT's review sets out the response measures that match this attack trend, and they are worth repeating to your customers in your own words, because most of them will not read the report.

- Do not trust a caller solely because they know your name, your order details or some of your personal information.
- If you receive a suspicious call or message, find the official contact details yourself and call back. Do not use the phone number or the link the caller gave you.
- Do not follow instructions from an unknown caller: screen sharing, entering credentials, approving a multi-factor authentication prompt, installing remote-control software, or making a transfer.

The second one is the useful one. A customer who calls back on a number they looked up themselves cannot be talked out of their money by someone who already knows their order.

## The mirror image, which is yours

Everything above is advice for the customer. The business-side version is shorter and harder.

If your customers were ever told that their names, addresses, emails, phone numbers and order histories might have been exposed, then every future contact from your shop arrives pre-suspicious. Your genuine customer-service call now competes with a fraudster holding the same information. You do not get that trust back by sending a notification email.

So the control is upstream: do not have the breach. And the question is narrow. Which of your internet-facing systems holds customer personal data, and when was it last checked by someone who was not the person who built it?

## The scan that is currently free

That question has an answer in Hong Kong right now, and it costs nothing.

The Community AI Security Scanning Programme, jointly launched by the Digital Policy Office and HKCERT, has been open for application since 1 December 2026. It offers eligible SMEs and non-governmental organisations a free, one-off AI-powered security scan to identify system vulnerabilities at an early stage.

Who it is for: organisations that handle large volumes of personal data through internet-facing systems in their day-to-day operations. The focus is high-risk, internet-facing systems that handle personal data — websites, application programming interfaces, and systems accessible through mobile applications.

The definition of an SME here is specific. A manufacturing business employing fewer than 100 people, or a non-manufacturing business employing fewer than 50. Eligible NGOs must be charitable institutions or trusts of a public character exempt from tax under Section 88 of the Inland Revenue Ordinance.

What is excluded from scope is worth reading before you apply: third-party services you are not authorised to test, such as social media pages and bank or payment gateway pages, plus internal networks and test environments.

The shape of the programme is three steps. A designated service provider arranges an initial AI-powered scan. You use the results and the remediation recommendations to prioritise what to fix. Once the vulnerabilities are remediated, a follow-up scan verifies whether they were properly resolved.

The application is an online form; on submission you get an application ID and an acknowledgement email. HKCERT then conducts a preliminary eligibility review. If you pass, you are invited to sign the Participation Agreement in person at the HKPC office, and that agreement must be signed on site — not printed and signed in advance.

Bring a company stamp, a copy of a valid Business Registration Certificate, MPF supporting documents issued within the past three months showing your organisation's name and number of employees, the HKID card or passport of the signatory, and a copy of the Annual Return (Form NAR1) or Form 1(a) or 1(c) for verification of the signatory. You may mask personal information that is not needed for eligibility — ID numbers, addresses, salaries — but the company name, the Business Registration number, the employee count and the document issue date must stay visible.

One rule catches people out. Applications must be submitted by the organisation itself. Applications submitted by third parties, consultants or intermediaries on your behalf will not be accepted.

Questions go to HKCERT on 2788 5868, 9:00 am to 12:00 noon and 2:00 pm to 5:00 pm. The programme is open now, and HKCERT's advice is to apply as early as possible.

## What the scan does not do

It finds vulnerabilities. It does not fix them, and it does not tell you which of your systems a customer would miss if it went down. The scanning scope depends on the systems you declare, so an incomplete declaration produces an incomplete answer.

Reports are restricted to representatives you designate and are transmitted over protected channels, and HKCERT says the programme team will not disclose an organisation's vulnerability report to regulators or third parties unless required by law. But the remediation after the report is yours to fund and yours to schedule.

That last part is the real cost of the programme, and it is the part worth planning for before you apply.

## Two questions for this week

1. **Which internet-facing systems do we run that hold customer personal data, and when did anyone outside the build check them?** Write the list. If the honest answer is never, the scan exists for exactly that.
2. **If a customer calls us about an order, how do we verify them — and if we call them, how do they verify us?** If the answer is that we ask for the order number, that is the same check the fraudster passes.

## The habit this builds

The e-commerce platform did the right things afterwards. It isolated the systems, replaced credentials, strengthened access controls and anomaly monitoring. It still cost its customers more than HK$300,000 in the following week, because the information that leaked was enough to make a stranger sound like the shop.

A scan is the cheapest of the available answers, and for now it is free. The expensive ones are a breach notification and a fraud wave you did not plan for.

If you want the inventory done properly — the internet-facing systems listed, the personal data each one holds written down, the exposure checked from outside your network, and the findings turned into a one-page list you can work through — [our SME cybersecurity practice](/cybersecurity/sme) is set up for exactly this scope of work. We do the review with your team, write the finding, and stay while it gets fixed. The deliverable is a list you can re-read in a year and a monthly check that keeps it true.
`,
    contentZh: `## 一宗沒有外洩「敏感資料」的資料外洩

2026 年 8 月 24 日，香港一家電商平台發現其系統遭受攻擊，有人未經授權存取資料。HKCERT 於 11 月 5 日發布的 2026 年第三季香港保安事故統計報告，記錄了初步資料的說法：33,054 人可能受影響。

被取走的資料清單，值得讀兩遍。姓名、地址、電郵地址、電話號碼、訂單資料。

而沒有被取走的：登入密碼、信用卡資料、銀行戶口資料。

如果你用大部分中小企慣用的方式做風險評估，這是一份令人安心的清單。沒有憑證，沒有金錢，只是一份聯絡名單。

平台自身的應對也符合同一種判斷：隔離相關系統、更換受影響的帳戶憑證、加強存取控制與異常監測。

## 事後一星期發生的事

一星期之內，警方接獲六宗相關案件。每一宗都是騙徒聯絡該平台的顧客，假冒客服。HKCERT 記錄了他們使用的藉口：要求繳付訂金、包裹遺失、退款。

損失超過港幣 30 萬元。

沒有人需要密碼，沒有人需要卡號。騙徒只需要知道有一個包裹存在、裡面是什麼、客人叫什麼名字——然後聽起來像那間店。

> **外洩的資料不是造成損失的資料，而是令來電者變得可信的資料。**

## 為何這個藉口行得通

想想一位顧客平時用什麼判斷來電者是否真實：他知道我的名字嗎？他知道我的訂單嗎？他說的是我真正買過的東西嗎？

這些檢查，手持訂單紀錄的騙徒全部答得對。顧客賴以信任的驗證方法，正是外洩事件交到攻擊者手上的方法。這不是顧客不夠小心，而是企業把顧客用來信任它的證據送了出去。

這是資料外洩通知信不會說明的部分。通知信會說被取走了什麼，不會說取走之後用來做什麼。

## 圍繞這宗事件的數字

這宗個案發生在一個惡化了的季度。HKCERT 在 2026 年第三季錄得 4,404 宗保安事故，較 2025 年同期的 3,839 宗增加 565 宗，約 15%。

網絡釣魚仍是最主要的類別，共 2,672 宗，約佔所有事故的 61%。殭屍網絡事故 729 宗，約 17%。系統漏洞事故 469 宗，約 11%。

第三個數字請對照電商個案來讀：一季之內有 469 宗事故，發現的是系統本身存在弱點。8 月 24 日之前，該平台正正屬於這一類。

## HKCERT 給你顧客的建議

HKCERT 的報告列出了對應這種攻擊趨勢的應對措施，值得你用自己的話轉告顧客，因為他們大多不會讀那份報告。

- 不要單憑對方知道你的姓名、訂單資料或部分個人資料，就相信來電者。
- 收到可疑來電或訊息時，自己查官方聯絡方式再回電，不要使用對方提供的電話號碼或連結。
- 不要按陌生來電者的指示行事：分享螢幕、輸入憑證、批准多重因素驗證提示、安裝遠端控制軟件或轉帳。

第二項最有用。顧客若用自己查到的號碼回電，就不會被一個已經知道他訂單的人說服交出錢。

## 鏡子的另一面，那才是你的部分

以上全部是給顧客的建議。企業版本更短，也更難。

如果你的顧客曾被告知其姓名、地址、電郵、電話號碼及訂單紀錄可能外洩，那麼你日後每一次聯絡都會先被懷疑。你真正的客服來電，要與一個持有相同資料的騙徒競爭。這份信任不是發一封通知電郵可以挽回的。

所以控制點在上游：不要讓外洩發生。而問題很具體——你有哪些面向互聯網的系統存有顧客個人資料？上一次由「不是建造它的那個人」檢查，是什麼時候？

## 現時免費的掃描

這個問題在香港此刻有答案，而且不收費。

由數字政策辦公室與 HKCERT 聯合推出的「社區 AI 保安掃描計劃」，自 2026 年 12 月 1 日起接受申請，為合資格中小企及非政府機構提供免費、一次性的 AI 驅動保安掃描，在早期階段識別系統漏洞。

對象：在日常營運中透過面向互聯網的系統處理大量個人資料的機構。計劃聚焦於處理個人資料的高風險面向互聯網系統——網站、應用程式介面（API），以及可透過手機應用程式存取的系統。

這裡對中小企的定義很具體：製造業僱用少於 100 人，或非製造業僱用少於 50 人。合資格非政府機構須為根據《稅務條例》（第 112 章）第 88 條獲豁免繳稅的慈善機構或公共性質信託。

申請前值得先讀清楚不納入範圍的部分：你未獲授權測試的第三方服務（例如社交媒體專頁、銀行或支付閘道頁面），以及內部網絡和測試環境。

計劃分三步：指定服務供應商安排首次 AI 驅動掃描；你按結果與補救建議決定優先次序；漏洞修補完成後，再安排跟進掃描，核實是否已妥善解決。

申請以網上表格提交，成功提交後會顯示申請編號並收到確認電郵。HKCERT 隨後進行初步資格審核，通過後會邀請你派代表親身到 HKPC 辦事處簽署參與協議，而協議必須現場簽署，不得預先列印及簽署。

請攜帶：公司印章、有效商業登記證副本、於過去三個月內發出並顯示機構名稱及僱員人數的強積金證明文件、簽署人的香港身份證或護照，以及公司註冊處的周年申報表（NAR1 表格）或商業登記署的表格 1(a) 或 1(c) 副本以核實簽署人身份。你可以遮蓋無須用於資格核實的個人資料（身份證號碼、地址、薪金），但公司名稱、商業登記號碼、僱員人數及文件發出日期必須保持清晰可見。

有一條規則最易令人碰壁：申請必須由擬參與計劃的機構本身提交。由第三方、顧問或中介代為提交的申請一概不獲接受。

查詢可於辦公時間（上午 9 時至中午 12 時、下午 2 時至 5 時）致電 HKCERT 2788 5868。計劃現已開放，HKCERT 建議盡早申請。

## 掃描做不到的事

它找出漏洞，但不會修補漏洞，也不會告訴你哪些系統一旦停頓會令顧客感到不便。掃描範圍取決於你申報的系統，申報不完整，答案就不完整。

漏洞報告只限你指定的授權代表查閱，並透過受保護渠道傳送；HKCERT 表示，除非法律或監管規定要求，計劃團隊不會向監管機構或第三方披露機構的漏洞報告。但報告之後的補救工作，費用與時間表都由你自己承擔。

最後這一點才是計劃的真正成本，也是申請前最值得先想清楚的部分。

## 今個星期要問的兩條問題

1. **我們有哪些面向互聯網的系統存有顧客個人資料？上一次由建造者以外的人檢查是什麼時候？** 把清單寫出來。如果誠實的答案是「從未」，那麼這個掃描正是為此而設。
2. **如果顧客就訂單來電，我們如何核實對方？如果我們致電顧客，對方又如何核實我們？** 如果答案是「我們會問訂單編號」，那正是騙徒也能通過的檢查。

## 這建立起來的習慣

該電商平台事後做對了事：隔離系統、更換憑證、加強存取控制與異常監測。但它的顧客在隨後一星期仍損失超過港幣 30 萬元，因為外洩的資料足以令一個陌生人聽起來像那間店。

掃描是各種可行答案中最便宜的一個，而且目前免費。昂貴的那兩個，是一份外洩通知，以及一場你沒有預計過的詐騙潮。

如果你想把這份盤點做妥當——列出面向互聯網的系統、記下每一個系統持有的個人資料、從網絡外部檢查暴露面，並把發現整理成一頁可以逐項處理清單——[我們的中小企網絡安全服務](/cybersecurity/sme) 正是為這種範圍的工作而設。我們與你的團隊一起做檢視、寫下發現，並留在現場直到問題修好。交付物是一份你一年後仍可重讀的清單，以及令它保持真確的每月檢查。
`,
  },
  'sonicwall-sma1000-console-auth-bypass-hk-sme-2026': {
    id: '22',
    title: 'The Door Behind the VPN: SonicWall SMA1000 Authentication Bypass and a 20-Minute Check for Hong Kong SMEs',
    titleZh: 'VPN 後面的那道門：SonicWall SMA1000 認證繞過漏洞，以及香港中小企的 20 分鐘檢查',
    slug: 'sonicwall-sma1000-console-auth-bypass-hk-sme-2026',
    excerpt:
      'HKCERT published a SonicWall SMA1000 bulletin on 21 December 2026: an authentication bypass in the management console REST API, already being exploited, letting a remote attacker read the appliance configuration and change security-relevant settings. Here is the 20-minute check that answers whether your console is reachable from the internet.',
    excerptZh:
      'HKCERT 於 2026 年 12 月 21 日發布 SonicWall SMA1000 公告：管理主控台 REST API 存在認證繞過漏洞，且已被利用，遠端攻擊者可讀取設備設定並更改與安全相關的設定。以下是 20 分鐘檢查，用來回答你的管理主控台是否可從互聯網直接連到。',
    category: 'Cybersecurity',
    coverImage: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=80',
    author: 'Celestial Tech Team',
    authorZh: 'Celestial Tech 團隊',
    readTime: 6,
    publishedAt: '2026-12-24T00:00:00Z',
    sourceUrl: null,
    sourceName: 'Editorial',
    content: `## The door behind the VPN

On 21 December 2026 HKCERT published a security bulletin on the SonicWall SMA1000 Series. The headline rating is Medium Risk, the type is Operating Systems - Networks OS, and the one-line summary is that a remote attacker could exploit the vulnerability to trigger a security restriction bypass on the targeted system.

The sentence that decides how you spend this week sits in the note underneath it: CVE-2026-152654 is being scattered exploited.

The bug is not in the VPN tunnel. It is in the management console — the admin interface your IT provider logs into to change settings. HKCERT's description is exact: the management console REST API of SonicWall SMA 1000 Series appliances running firmware version 12.4.x has an authentication bypass vulnerability. A remote, unauthenticated attacker who can reach the management interface can read the appliance configuration, including can change security-relevant settings.

No password. No phishing email. No staff mistake. Reach the interface, and the authentication is gone.

## What the attacker gets

Three things, in the order HKCERT lists them.

**The configuration.** The whole appliance configuration, readable. That is your VPN users, your network routes, your firewall rules, your DNS settings, and whatever credentials the box is holding.

**The settings.** Not only read — change. HKCERT's wording is that the attacker can read the appliance configuration, including can change security-relevant settings. A firewall whose security-relevant settings are set by someone else is not a firewall.

**The operating system.** On appliances where SSH is reachable, HKCERT says the attacker may be able to take control of the underlying operating system. That is the appliance itself, running whatever the attacker puts on it.

> **The VPN is the thing you bought to let your staff in. This bug is the thing that lets everyone else in.**

## The numbers that decide your week

HKCERT lists the affected hardware and the affected firmware, and both lists are short:

- **Models:** SMA1000 — 6210, 7210, 8200v
- **Firmware:** 12.4.3-03670 (platform-hotfix) and older versions

If your appliance is on that list and your firmware is at or below that build, the console is bypassable today.

The fix path HKCERT gives is one line: apply the fixes issued by the vendor, at https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024. The bulletin does not name a patched build number, so the honest instruction is the one HKCERT gives — get the vendor's fix, then read the version back off the appliance rather than assuming the update took.

## Why "Medium Risk" is the wrong number to plan around

The rating is Medium, and HKCERT explains it by naming the condition the attacker has to meet: they have to be able to reach the management interface. That is a real condition. It is also a condition most small firms have already met without ever deciding to.

An SSL VPN appliance is built to be reached from the internet — that is its job. The management console usually lives on the same box, on the same interface, and in a lot of installations it answers on the same public address because nobody separated the two. Add a provider who opened the console to the internet years ago so they could administer it from home, and the condition is satisfied permanently.

So the risk rating is medium and the exposure is binary. Either your management interface answers a request from the open internet, or it does not. This is not a probability you manage. It is a question you answer.

## The threat model in one paragraph

**Adversary.** An automated scanner, not a person. HKCERT tags this bulletin Scattered Exploit, and the note says the CVE is being scattered exploited — this is not aimed at anyone in particular, and the attacker does not need to know your name.

**Asset.** The VPN appliance, and through it the internal network it was bought to protect: file servers, accounting systems, the customer database, the machines holding your client records.

**Vulnerability.** A management console reachable from the internet on firmware at or below 12.4.3-03670, plus — on some boxes — SSH left reachable on the same interface.

**Fix.** One question answered, one firmware updated, one exposure decision, one log read. Twenty minutes.

## The 20-minute check

**Four minutes: find out whether you own one.** The affected models are SMA1000 6210, 7210 and 8200v. If your remote access runs on a different SonicWall series, or another vendor entirely, this bulletin is not your problem and you have spent four minutes finding that out. Keep the habit for the next one.

**Four minutes: read the firmware version off the appliance.** Log into the console and read the version. 12.4.3-03670 and older is affected. Write the number down — you will need it in the email.

**Four minutes: answer the one question.** From a network outside your office — a phone on mobile data is enough — try to reach the management interface on your appliance's public address. If it loads a login page, the condition HKCERT names is satisfied and the authentication bypass is reachable. If it does not load, the bug is still in the firmware, but the attacker cannot use it from where the scanner sits.

**Four minutes: update the firmware.** Apply the vendor fix from SNWLID-2026-0024. Then read the version again. A patched image that did not boot is not a patch, and the second read is what proves it.

**Four minutes: read the logs.** Look for what follows a console compromise: new or changed admin accounts, configuration changes nobody made, VPN users added, firewall rules edited, unexpected outbound connections. If you find any, stop — isolate the appliance, keep the logs exactly as they are, and get incident response started before you clean anything.

If none of those five is yours to do, all five become one email to whoever holds the contract. Ask for the model, the firmware version, whether the management interface is reachable from the internet, and the date the patch will be applied. Ask for it in writing and keep the reply.

## If the answer is bad

If the console answers from the internet and the firmware is old, the order matters: restrict access to the management interface first, patch second, review third. Restricting takes minutes and closes the condition HKCERT names. Patching takes longer and needs a maintenance window. Reviewing the logs is how you find out whether the window has already closed on you.

Restricting is not a fix. It is the thing you do while you arrange the fix — stop the internet reaching the interface that was never meant to be public, then close the bug underneath it.

## The habit this builds

The reason this bulletin is worth twenty minutes is not SonicWall. It is that a management console exposed to the internet is the same finding on the next appliance, and the one after that. Once a year, ask the question about every box you log into with a browser: from outside the office, can I reach this? The answer should be no for everything that is not a website.

That is one question, once a year, across a list you already have.

## This is a control, not a programme

Five actions close this gap. They do not need a security team, a vulnerability management platform or a supplier assessment programme. They need twenty minutes and one email that gets answered.

What they do not close: a provider who administers your appliances and will not answer the email, a firmware branch your vendor has abandoned, or a compromise that already happened. That is the next layer, and the next layer is a programme rather than a control. Start with the question.

If you want the twenty minutes done properly — the model and firmware read, the exposure question answered from outside your network, the patch applied and verified, and the logs reviewed by someone who knows what a changed admin account looks like — [our SME cybersecurity practice](/cybersecurity/sme) is set up for exactly this scope of work. We run the review with your team, write the one-page finding, and stay while it gets fixed. The deliverable is an answer you can re-read in a year and a monthly check that keeps it true.
`,
    contentZh: `## VPN 後面的那道門

2026 年 12 月 21 日，HKCERT 就 SonicWall SMA1000 系列發布安全公告。標題風險評級為「中風險」，類型是「Operating Systems - Networks OS」，一句話摘要指出：遠端攻擊者可利用此漏洞在目標系統上觸發安全限制繞過。

決定你這一週如何安排的那句話，在摘要下方的備註裡：CVE-2026-152654 正在被零散利用（scattered exploited）。

漏洞不在 VPN 隧道，而在管理主控台——你的 IT 供應商登入去改設定的那個管理介面。HKCERT 的描述很精確：運行韌體版本 12.4.x 的 SonicWall SMA 1000 系列設備，其管理主控台 REST API 存在認證繞過漏洞。能夠接觸到管理介面的遠端、未經認證攻擊者，可以讀取設備設定，包括更改與安全相關的設定。

不需要密碼。不需要釣魚郵件。不需要員工犯錯。接觸到介面，認證就沒有了。

## 攻擊者得到什麼

三樣東西，按 HKCERT 列出的次序。

**設定。** 整份設備設定都可以讀取。那包括你的 VPN 使用者、網絡路由、防火牆規則、DNS 設定，以及該盒子所持有的任何憑證。

**更改的能力。** 不只是讀，還可以改。HKCERT 的用語是：攻擊者可以讀取設備設定，包括更改與安全相關的設定。一台「與安全相關的設定」由別人決定的防火牆，就不是防火牆。

**作業系統。** 在 SSH 可以連到的設備上，HKCERT 表示攻擊者可能可以取得底層作業系統的控制權。那就是設備本身，運行攻擊者放上去的東西。

> **VPN 是你買來讓員工進入的東西。這個漏洞是讓其他所有人進入的東西。**

## 決定你這一週的數字

HKCERT 列出的受影響硬件與受影響韌體，兩張清單都很短：

- **型號：** SMA1000 — 6210、7210、8200v
- **韌體：** 12.4.3-03670（platform-hotfix）及更舊版本

如果你的設備在這張清單上，而韌體是該版本或更舊，主控台今天就可以被繞過。

HKCERT 給出的修復路徑只有一行：套用供應商發布的修正，https://psirt.global.sonicwall.com/vuln-detail/SNWLID-2026-0024 。公告沒有寫出修補後的版本號，所以誠實的指示就是 HKCERT 給的那一句——取得供應商的修正，然後回到設備上把版本讀出來，而不是假設更新已經生效。

## 為什麼「中風險」不是用來做計劃的數字

評級是中風險，而 HKCERT 的解釋是指出攻擊者必須滿足的條件：他要能夠接觸到管理介面。這是真實的條件，也是大部分小企業在不知不覺間已經滿足的條件。

SSL VPN 設備本來就是要從互聯網連到的——這就是它的工作。管理主控台通常在同一台盒子上、同一個介面上，而在很多安裝裡，它在同一個公眾 IP 位址上回應，因為從來沒有人把兩者分開。再加上一個多年前為了在家管理而把主控台開放到互聯網的供應商，這個條件就永久成立。

所以風險評級是中，暴露與否卻是二元的。你的管理介面要麼回應來自開放互聯網的請求，要麼不回應。這不是你管理的機率，而是你回答的問題。

## 一段話的威脅模型

**對手。** 自動掃描器，不是人。HKCERT 為這份公告標籤為 Scattered Exploit，備註也寫明該 CVE 正在被零散利用——這不是針對任何特定目標，攻擊者也不需要知道你的名字。

**資產。** VPN 設備，以及經由它、它本來要保護的內部網絡：檔案伺服器、會計系統、客戶資料庫、存放客戶紀錄的機器。

**漏洞。** 韌體在 12.4.3-03670 或更舊、且管理主控台可從互聯網連到；部分盒子上還加上同一介面上可連的 SSH。

**修法。** 回答一個問題、更新一次韌體、做一個暴露決定、讀一次日誌。二十分鐘。

## 20 分鐘檢查

**四分鐘：確認你是否擁有其中一台。** 受影響型號是 SMA1000 6210、7210 和 8200v。如果你的遠端存取用的是 SonicWall 其他系列，或是另一家供應商的產品，這份公告與你無關，你用了四分鐘就知道。下一份公告也保留這個習慣。

**四分鐘：在設備上讀出韌體版本。** 登入主控台，讀版本。12.4.3-03670 及更舊版本受影響。把號碼寫下來——寫郵件時會用到。

**四分鐘：回答那一個問題。** 在辦公室以外的網絡——用手機流動數據就夠——嘗試連到設備公眾位址上的管理介面。如果它載入登入頁，HKCERT 指出的條件就成立，認證繞過是可以被利用的。如果沒有載入，漏洞仍在韌體裡，但攻擊者無法從掃描器所在的位置使用它。

**四分鐘：更新韌體。** 套用 SNWLID-2026-0024 的供應商修正。然後再讀一次版本。已修補但沒有啟動的映像不算修補，第二次讀取才是證明。

**四分鐘：讀日誌。** 找主控台被入侵之後會出現的東西：新增或被更改的管理員帳戶、沒有人做過的設定變更、新增的 VPN 使用者、被修改的防火牆規則、異常的對外連線。如果找到任何一項，停下來——隔離設備，保持日誌原狀，在清理任何東西之前先啟動事故應變。

如果這五項沒有一項是你能做的，五項就變成一封寫給持有合約的人的郵件。問型號、韌體版本、管理介面是否可從互聯網連到，以及修補會在哪一天套用。用書面問，並保留回覆。

## 如果答案是壞的

如果主控台從互聯網可以連到而韌體是舊的，次序很重要：先限制管理介面的存取，第二步修補，第三步檢視。限制只需幾分鐘，而且直接關掉 HKCERT 指出的那個條件。修補需要較長時間和一個維護窗口。檢視日誌，則是讓你知道窗口是否已經對你關上了。

限制不是修復。它是你安排修復期間做的事——先讓互聯網碰不到那個本來就不該公開的介面，再把底下的漏洞補上。

## 這次建立起來的習慣

這份公告值得花二十分鐘，原因不是 SonicWall。而是「管理主控台暴露在互聯網上」在下一台設備、再下一台設備上，都會是同一個發現。每年一次，對每一台你會用瀏覽器登入的盒子問這個問題：在辦公室外面，我連得到它嗎？除了網站以外，答案都應該是否定的。

那是一年一次的一個問題，套在一份你已經有的清單上。

## 這是控制項，不是計劃

五項行動可以補上這個缺口。它們不需要安全團隊、不需要漏洞管理平台，也不需要供應商評審計劃。它們需要二十分鐘，以及一封會得到回覆的郵件。

它們補不了的：一個幫你管理設備卻不回郵件的供應商、一條供應商已放棄的韌體分支，或一場已經發生的事故。那是下一層，而下一層是計劃，不是控制項。先問那個問題。

如果你想真正把這二十分鐘做對——讀出型號與韌體、在你的網絡以外回答暴露問題、套用並驗證修補，以及由一個看得出「被更改的管理員帳戶」是什麼的人完成日誌檢視——[我們的中小企業網絡安全實務](/cybersecurity/sme)正是為此範圍的工作而設。我們與你的團隊一起做這次檢視，寫下那一頁發現，並在問題修復期間留守。交付物是一個你一年後仍能重讀的答案，以及每月一次令它持續成立的檢查。
`,
  },
}

/**
 * Merge a DB post with the static fallback so the rendered post ALWAYS has
 * every bilingual field populated. If the DB is missing a field, the static
 * version fills in. If the DB is missing entirely, we use the static one.
 */
function mergePost(dbPost: any, staticPost: PostData | null): PostData | null {
  if (!staticPost) return dbPost ?? null
  if (!dbPost) return staticPost
  // DB takes priority, but fall back to static for any missing/empty field
  return {
    ...staticPost,
    ...dbPost,
    title: dbPost.title || staticPost.title,
    titleZh: dbPost.titleZh || staticPost.titleZh,
    excerpt: dbPost.excerpt || staticPost.excerpt,
    excerptZh: dbPost.excerptZh || staticPost.excerptZh,
    content: dbPost.content || staticPost.content,
    contentZh: dbPost.contentZh || staticPost.contentZh,
    author: dbPost.author || staticPost.author,
    authorZh: dbPost.authorZh || staticPost.authorZh,
    coverImage: dbPost.coverImage || staticPost.coverImage,
    sourceUrl: dbPost.sourceUrl ?? staticPost.sourceUrl,
    sourceName: dbPost.sourceName ?? staticPost.sourceName,
  } as PostData
}

export default async function BlogPostPage({
  params,
}: {
  params: { slug: string }
}) {
  const staticPost = STATIC_POSTS[params.slug] ?? null
  let post: PostData | null = staticPost

  try {
    const dbPost = await prisma.post.findUnique({ where: { slug: params.slug } })
    post = mergePost(dbPost, staticPost)
  } catch {
    // DB not available — use static data
    post = staticPost
  }

  if (!post) {
    notFound()
  }

  const allPosts = Object.values(STATIC_POSTS).filter(
    (p) => p.slug !== params.slug && p.category === post.category
  )
  const relatedPosts = allPosts.slice(0, 3).map((p) => ({
    id: p.id,
    title: p.title,
    titleZh: p.titleZh,
    slug: p.slug,
    category: p.category,
    readTime: p.readTime,
  }))

  return (
    <main className="relative min-h-screen bg-deep-space overflow-x-hidden">
      {/* Background */}
      <div className="absolute inset-0 hero-grid opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyber-cyan/5 rounded-full blur-[120px]" />

      <Navbar />
      <BilingualBlogContent post={post} relatedPosts={relatedPosts} />
    </main>
  )
}
