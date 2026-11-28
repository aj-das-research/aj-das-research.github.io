import { useTr } from '../lib/i18n'

// One figure per project, drawn as inline SVG in the site's own colours so
// they stay sharp, follow the theme and need no image files. Motion is slight
// and stops for visitors who ask for reduced motion (see .fig in fonts.js).
const INK = '#131A1D'
const ACC = '#1D5C6E'
const BRIGHT = '#3B8595'
const TINT = '#E1EDF0'
const SAND = '#D4C27F'
const LINE = '#B4BEC2'
const SOFT = '#F4F6F6'
const BORDER = '#D2DADC'
const MUTED = '#5A6468'

const Frame = ({ label, viewBox, children }) => (
  <figure className="fig">
    <svg viewBox={viewBox} role="img" aria-label={label}>
      {children}
    </svg>
  </figure>
)

const Txt = ({
  x,
  y,
  children,
  size = 11,
  weight = 400,
  fill = INK,
  anchor
}) => (
  <text
    x={x}
    y={y}
    fontSize={size}
    fontWeight={weight}
    fill={fill}
    textAnchor={anchor}
    fontFamily="Inter, sans-serif"
  >
    {children}
  </text>
)

const Num = ({ x, y, n }) => (
  <g>
    <circle cx={x} cy={y} r="8" fill={ACC} />
    <Txt
      x={x}
      y={y + 3.5}
      size={9.5}
      weight={600}
      fill="#FAFAF8"
      anchor="middle"
    >
      {n}
    </Txt>
  </g>
)

// 1. Each finding in the report points to a region of the scan; a finding
// with no region is struck out.
export const GroundingFigure = () => {
  const tr = useTr()
  return (
    <Frame
      viewBox="0 0 720 210"
      label={tr({
        en: 'A scan with two marked regions and a report whose findings point to them; one finding with no region is struck out',
        zh: '一张带有两个标记区域的影像，以及一份其发现指向这些区域的报告；一项没有对应区域的发现被划掉'
      })}
    >
      <rect
        x="20"
        y="16"
        width="250"
        height="178"
        rx="10"
        fill={SOFT}
        stroke={BORDER}
      />
      <ellipse cx="105" cy="104" rx="42" ry="62" fill="#E2E7E8" />
      <ellipse cx="188" cy="104" rx="42" ry="62" fill="#E2E7E8" />
      <ellipse cx="152" cy="134" rx="27" ry="32" fill={BORDER} />
      <line
        x1="146"
        y1="36"
        x2="146"
        y2="176"
        stroke="#C8D0D3"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <rect
        className="pulse"
        x="72"
        y="56"
        width="58"
        height="46"
        rx="4"
        fill={TINT}
        fillOpacity=".55"
        stroke={ACC}
        strokeWidth="1.6"
      />
      <rect
        className="pulse"
        x="126"
        y="110"
        width="54"
        height="50"
        rx="4"
        fill={TINT}
        fillOpacity=".55"
        stroke={ACC}
        strokeWidth="1.6"
      />
      <Num x={72} y={56} n="1" />
      <Num x={126} y={110} n="2" />
      <Txt x={30} y={186} size={10} fill={MUTED}>
        {tr({ en: 'the scan', zh: '影像' })}
      </Txt>

      <path
        className="flow"
        d="M 428 62 C 330 62, 250 60, 132 76"
        fill="none"
        stroke={BRIGHT}
        strokeWidth="1.5"
      />
      <path
        className="flow"
        d="M 428 104 C 340 104, 280 130, 182 136"
        fill="none"
        stroke={BRIGHT}
        strokeWidth="1.5"
      />

      <rect
        x="410"
        y="16"
        width="290"
        height="178"
        rx="10"
        fill="#fff"
        stroke={BORDER}
      />
      <Txt x={426} y={38} size={10} weight={600} fill={MUTED}>
        {tr({ en: 'THE REPORT', zh: '报告' })}
      </Txt>
      <Num x={436} y={62} n="1" />
      <Txt x={452} y={66}>
        {tr({ en: 'Opacity in the right upper lobe', zh: '右上肺叶见阴影' })}
      </Txt>
      <Num x={436} y={104} n="2" />
      <Txt x={452} y={108}>
        {tr({
          en: 'Heart size within normal limits',
          zh: '心影大小在正常范围内'
        })}
      </Txt>
      <circle
        cx="436"
        cy="146"
        r="8"
        fill="#fff"
        stroke={LINE}
        strokeDasharray="2.5 2.5"
      />
      <Txt x={452} y={150} fill={MUTED}>
        {tr({ en: 'Small pleural effusion', zh: '少量胸腔积液' })}
      </Txt>
      <line
        x1="450"
        y1="146"
        x2="572"
        y2="146"
        stroke={MUTED}
        strokeWidth="1"
      />
      <rect
        x="582"
        y="136"
        width="104"
        height="19"
        rx="4"
        fill="#F6F0D8"
        stroke={SAND}
      />
      <Txt
        x={634}
        y={149.5}
        size={9.5}
        weight={600}
        fill="#6B5A17"
        anchor="middle"
      >
        {tr({ en: 'no region: removed', zh: '无对应区域：删除' })}
      </Txt>
      <Txt x={426} y={184} size={10} fill={MUTED}>
        {tr({
          en: 'every finding must point to a region',
          zh: '每一项发现都必须指向一个区域'
        })}
      </Txt>
    </Frame>
  )
}

const Station = ({ x, title, sub, children }) => (
  <g>
    <circle cx={x} cy="74" r="36" fill="#fff" stroke={ACC} strokeWidth="1.6" />
    {children}
    <Txt x={x} y={134} size={12.5} weight={600} anchor="middle">
      {title}
    </Txt>
    <Txt x={x} y={151} size={10} fill={MUTED} anchor="middle">
      {sub}
    </Txt>
  </g>
)

// 2. The 3D plan as four stations in order.
export const ThreeDFigure = () => {
  const tr = useTr()
  const xs = [96, 272, 448, 624]
  return (
    <Frame
      viewBox="0 0 720 170"
      label={tr({
        en: 'Four steps in order: measure 3D encoders, build a whole-body encoder, post-train for radiology tasks, combine models into an assistant',
        zh: '依次四步：评测三维编码器、构建全身编码器、针对放射科任务进行后训练、将多个模型组合为助手'
      })}
    >
      {xs.slice(0, 3).map((x, i) => (
        <g key={x}>
          <line
            x1={x + 40}
            y1="74"
            x2={xs[i + 1] - 44}
            y2="74"
            stroke={LINE}
            strokeWidth="1.6"
          />
          <path
            d={`M ${xs[i + 1] - 50} 69 L ${xs[i + 1] - 42} 74 L ${xs[i + 1] - 50} 79`}
            fill="none"
            stroke={LINE}
            strokeWidth="1.6"
          />
          <circle
            className="travel"
            r="3"
            cy="74"
            cx={x + 40}
            fill={BRIGHT}
            style={{
              '--dx': `${xs[i + 1] - x - 84}px`,
              animationDelay: `${i * 0.6}s`
            }}
          />
        </g>
      ))}

      <Station
        x={xs[0]}
        title={tr({ en: 'Measure', zh: '度量' })}
        sub={tr({ en: 'benchmark for 3D encoders', zh: '三维编码器基准' })}
      >
        <rect x={xs[0] - 17} y="78" width="8" height="12" fill={LINE} />
        <rect x={xs[0] - 4} y="66" width="8" height="24" fill={BRIGHT} />
        <rect x={xs[0] + 9} y="56" width="8" height="34" fill={ACC} />
        <line
          x1={xs[0] - 21}
          y1="91"
          x2={xs[0] + 21}
          y2="91"
          stroke={INK}
          strokeWidth="1.3"
        />
      </Station>

      <Station
        x={xs[1]}
        title={tr({ en: 'See', zh: '看见' })}
        sub={tr({
          en: 'whole-body CT and MR encoder',
          zh: '全身 CT 与 MR 编码器'
        })}
      >
        <rect
          x={xs[1] - 20}
          y="52"
          width="30"
          height="30"
          rx="3"
          fill={SOFT}
          stroke={LINE}
        />
        <rect
          x={xs[1] - 14}
          y="58"
          width="30"
          height="30"
          rx="3"
          fill={TINT}
          stroke={BRIGHT}
        />
        <rect
          className="pulse"
          x={xs[1] - 8}
          y="64"
          width="30"
          height="30"
          rx="3"
          fill="#fff"
          stroke={ACC}
          strokeWidth="1.5"
        />
      </Station>

      <Station
        x={xs[2]}
        title={tr({ en: 'Say', zh: '表达' })}
        sub={tr({
          en: 'post-training on radiology tasks',
          zh: '针对放射科任务的后训练'
        })}
      >
        <rect
          x={xs[2] - 16}
          y="52"
          width="32"
          height="42"
          rx="3"
          fill="#fff"
          stroke={ACC}
          strokeWidth="1.5"
        />
        <line
          x1={xs[2] - 10}
          y1="62"
          x2={xs[2] + 10}
          y2="62"
          stroke={INK}
          strokeWidth="1.5"
        />
        <line
          x1={xs[2] - 10}
          y1="70"
          x2={xs[2] + 6}
          y2="70"
          stroke={LINE}
          strokeWidth="1.5"
        />
        <line
          x1={xs[2] - 10}
          y1="78"
          x2={xs[2] + 10}
          y2="78"
          stroke={LINE}
          strokeWidth="1.5"
        />
        <line
          x1={xs[2] - 10}
          y1="86"
          x2={xs[2] + 2}
          y2="86"
          stroke={LINE}
          strokeWidth="1.5"
        />
      </Station>

      <Station
        x={xs[3]}
        title={tr({ en: 'Work together', zh: '协作' })}
        sub={tr({ en: 'a clinical assistant', zh: '临床助手' })}
      >
        <line
          x1={xs[3]}
          y1="58"
          x2={xs[3] - 15}
          y2="86"
          stroke={LINE}
          strokeWidth="1.5"
        />
        <line
          x1={xs[3]}
          y1="58"
          x2={xs[3] + 15}
          y2="86"
          stroke={LINE}
          strokeWidth="1.5"
        />
        <line
          x1={xs[3] - 15}
          y1="86"
          x2={xs[3] + 15}
          y2="86"
          stroke={LINE}
          strokeWidth="1.5"
        />
        <circle cx={xs[3]} cy="58" r="7" fill={ACC} />
        <circle cx={xs[3] - 15} cy="86" r="7" fill={BRIGHT} />
        <circle cx={xs[3] + 15} cy="86" r="7" fill={SAND} />
      </Station>
    </Frame>
  )
}

const Panel = ({ x, title, children }) => (
  <g>
    <rect
      x={x}
      y="14"
      width="218"
      height="172"
      rx="10"
      fill="#fff"
      stroke={BORDER}
    />
    <Txt x={x + 14} y={36} size={10} weight={600} fill={MUTED}>
      {title}
    </Txt>
    {children}
  </g>
)

// 3. Check each other, stay diverse, know which change helped.
export const CheckFigure = () => {
  const tr = useTr()
  return (
    <Frame
      viewBox="0 0 720 200"
      label={tr({
        en: 'Three panels: two models check each other’s claims; a group of different models whose disagreement marks a hard question; a system that keeps the edit that helped and drops the one that did not',
        zh: '三个面板：两个模型相互核查论断；一组各不相同的模型，其分歧标示难题；一个保留有益修改、丢弃无益修改的系统'
      })}
    >
      <Panel x={12} title={tr({ en: 'CHECK ONE ANOTHER', zh: '相互核查' })}>
        <circle
          cx="62"
          cy="104"
          r="22"
          fill={TINT}
          stroke={ACC}
          strokeWidth="1.5"
        />
        <Txt x={62} y={108} weight={600} anchor="middle">
          M1
        </Txt>
        <circle
          cx="180"
          cy="104"
          r="22"
          fill="#F6F0D8"
          stroke={SAND}
          strokeWidth="1.5"
        />
        <Txt x={180} y={108} weight={600} anchor="middle">
          M2
        </Txt>
        <path
          className="flow"
          d="M 86 94 C 110 80, 132 80, 156 94"
          fill="none"
          stroke={BRIGHT}
          strokeWidth="1.5"
        />
        <path
          className="flow"
          d="M 156 116 C 132 130, 110 130, 86 116"
          fill="none"
          stroke={BRIGHT}
          strokeWidth="1.5"
        />
        <Txt x={121} y={76} size={9.5} fill={MUTED} anchor="middle">
          {tr({ en: 'claim + region', zh: '论断 + 区域' })}
        </Txt>
        <Txt x={121} y={144} size={9.5} fill={MUTED} anchor="middle">
          {tr({ en: 'accept or reject', zh: '接受或拒绝' })}
        </Txt>
        <Txt x={121} y={172} size={10} fill={MUTED} anchor="middle">
          {tr({ en: 'no extra labels needed', zh: '无需额外标注' })}
        </Txt>
      </Panel>

      <Panel x={251} title={tr({ en: 'STAY DIVERSE', zh: '保持多样' })}>
        <circle
          cx="300"
          cy="96"
          r="16"
          fill={TINT}
          stroke={ACC}
          strokeWidth="1.5"
        />
        <rect
          x="344"
          y="80"
          width="32"
          height="32"
          rx="5"
          fill="#F6F0D8"
          stroke={SAND}
          strokeWidth="1.5"
        />
        <path
          d="M 420 78 L 438 96 L 420 114 L 402 96 Z"
          fill={SOFT}
          stroke={INK}
          strokeWidth="1.5"
        />
        <Txt x={300} y={100} size={10} weight={600} anchor="middle">
          A
        </Txt>
        <Txt x={360} y={100} size={10} weight={600} anchor="middle">
          B
        </Txt>
        <Txt x={420} y={100} size={10} weight={600} anchor="middle">
          C
        </Txt>
        <rect
          className="pulse"
          x="318"
          y="126"
          width="84"
          height="19"
          rx="9.5"
          fill="#fff"
          stroke={BRIGHT}
        />
        <Txt
          x={360}
          y={139.5}
          size={9.5}
          weight={600}
          fill={ACC}
          anchor="middle"
        >
          {tr({ en: 'they disagree', zh: '出现分歧' })}
        </Txt>
        <Txt x={360} y={172} size={10} fill={MUTED} anchor="middle">
          {tr({
            en: 'a signal that the question is hard',
            zh: '表明这是一道难题'
          })}
        </Txt>
      </Panel>

      <Panel
        x={490}
        title={tr({ en: 'KNOW WHICH CHANGE HELPED', zh: '知道哪次改动有益' })}
      >
        <line
          x1="520"
          y1="100"
          x2="680"
          y2="100"
          stroke={LINE}
          strokeWidth="1.6"
        />
        {[520, 573, 626, 680].map((x, i) => (
          <g key={x}>
            <circle
              cx={x}
              cy="100"
              r="9"
              fill={i === 3 ? ACC : '#fff'}
              stroke={ACC}
              strokeWidth="1.5"
            />
            <Txt
              x={x}
              y={126}
              size={9.5}
              fill={MUTED}
              anchor="middle"
            >{`v${i + 1}`}</Txt>
          </g>
        ))}
        <Txt x={546} y={86} size={12} weight={600} fill={ACC} anchor="middle">
          ✓
        </Txt>
        <Txt
          x={600}
          y={86}
          size={12}
          weight={600}
          fill="#9A5B3C"
          anchor="middle"
        >
          ✗
        </Txt>
        <Txt x={653} y={86} size={12} weight={600} fill={ACC} anchor="middle">
          ✓
        </Txt>
        <path
          className="flow"
          d="M 600 108 C 600 150, 573 150, 573 112"
          fill="none"
          stroke="#9A5B3C"
          strokeWidth="1.3"
        />
        <Txt x={600} y={160} size={9.5} fill={MUTED} anchor="middle">
          {tr({ en: 'undone', zh: '撤销' })}
        </Txt>
        <Txt x={600} y={178} size={10} fill={MUTED} anchor="middle">
          {tr({
            en: 'credit goes to the edit, not the score',
            zh: '功劳归于改动，而非分数'
          })}
        </Txt>
      </Panel>
    </Frame>
  )
}

// 4. Several agents write one document; an audit names the author.
export const ProvenanceFigure = () => {
  const tr = useTr()
  const agents = [
    { y: 52, id: 'A', fill: TINT, stroke: ACC },
    { y: 104, id: 'B', fill: '#F6F0D8', stroke: SAND },
    { y: 156, id: 'C', fill: SOFT, stroke: INK }
  ]
  const rows = ['A', 'B', 'A', 'C', 'B', 'B', 'C', 'A']
  const colour = { A: ACC, B: SAND, C: '#8A9499' }
  return (
    <Frame
      viewBox="0 0 720 210"
      label={tr({
        en: 'Three agents write into one shared document; an audit adds up evidence per agent and names agent B, under a bound on blaming an innocent agent',
        zh: '三个智能体共同写入一份文档；审计按智能体累积证据并指认智能体 B，同时限定冤枉无辜者的概率'
      })}
    >
      {agents.map(a => (
        <g key={a.id}>
          <circle
            cx="48"
            cy={a.y}
            r="20"
            fill={a.fill}
            stroke={a.stroke}
            strokeWidth="1.5"
          />
          <Txt x={48} y={a.y + 4} weight={600} anchor="middle">
            {a.id}
          </Txt>
          <circle
            cx="76"
            cy={a.y - 14}
            r="4"
            fill="none"
            stroke={a.stroke}
            strokeWidth="1.4"
          />
          <line
            x1="79"
            y1={a.y - 11}
            x2="88"
            y2={a.y - 2}
            stroke={a.stroke}
            strokeWidth="1.4"
          />
          <path
            className="flow"
            d={`M 72 ${a.y} C 130 ${a.y}, 150 104, 214 104`}
            fill="none"
            stroke={LINE}
            strokeWidth="1.4"
          />
        </g>
      ))}
      <Txt x={24} y={198} size={10} fill={MUTED}>
        {tr({
          en: 'each agent writes under its own key',
          zh: '每个智能体使用各自的密钥'
        })}
      </Txt>

      <rect
        x="218"
        y="20"
        width="190"
        height="168"
        rx="10"
        fill="#fff"
        stroke={BORDER}
      />
      <Txt x={232} y={40} size={10} weight={600} fill={MUTED}>
        {tr({ en: 'SHARED WORK', zh: '共同成果' })}
      </Txt>
      {rows.map((r, i) => (
        <g key={i}>
          <rect
            x="232"
            y={51 + i * 16}
            width="4"
            height="9"
            rx="2"
            fill={colour[r]}
          />
          <rect
            x="242"
            y={52 + i * 16}
            width={[130, 150, 96, 142, 118, 150, 84, 126][i]}
            height="7"
            rx="3.5"
            fill={r === 'B' && i === 4 ? '#E9D9A0' : '#E2E7E8'}
          />
        </g>
      ))}
      <rect
        className="pulse"
        x="228"
        y="111"
        width="170"
        height="17"
        rx="4"
        fill="none"
        stroke="#9A5B3C"
        strokeWidth="1.4"
      />

      <path d="M 412 119 L 452 119" stroke={LINE} strokeWidth="1.6" />
      <path
        d="M 446 114 L 454 119 L 446 124"
        fill="none"
        stroke={LINE}
        strokeWidth="1.6"
      />

      <rect
        x="462"
        y="20"
        width="238"
        height="168"
        rx="10"
        fill="#fff"
        stroke={BORDER}
      />
      <Txt x={476} y={40} size={10} weight={600} fill={MUTED}>
        {tr({ en: 'AUDIT: EVIDENCE PER AGENT', zh: '审计：各智能体的证据' })}
      </Txt>
      <line
        x1="486"
        y1="70"
        x2="686"
        y2="70"
        stroke="#9A5B3C"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <Txt x={686} y={64} size={9} fill="#9A5B3C" anchor="end">
        {tr({ en: 'threshold', zh: '阈值' })}
      </Txt>
      <rect x="506" y="124" width="34" height="24" fill={TINT} stroke={ACC} />
      <rect
        className="grow"
        x="566"
        y="56"
        width="34"
        height="92"
        fill="#F0E3B0"
        stroke={SAND}
      />
      <rect x="626" y="112" width="34" height="36" fill={SOFT} stroke={INK} />
      <line
        x1="486"
        y1="148"
        x2="686"
        y2="148"
        stroke={INK}
        strokeWidth="1.3"
      />
      {['A', 'B', 'C'].map((id, i) => (
        <Txt
          key={id}
          x={523 + i * 60}
          y={162}
          size={10.5}
          weight={600}
          anchor="middle"
        >
          {id}
        </Txt>
      ))}
      <Txt x={581} y={180} size={10} fill={MUTED} anchor="middle">
        {tr({
          en: 'names B, with a bound on blaming A or C',
          zh: '指认 B，并限定误判 A 或 C 的概率'
        })}
      </Txt>
    </Frame>
  )
}

const figures = {
  'grounding-reasoning': GroundingFigure,
  '3d-medical-imaging': ThreeDFigure,
  'models-that-check': CheckFigure,
  watermarking: ProvenanceFigure
}

export default figures
