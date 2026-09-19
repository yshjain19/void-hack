import { memo } from 'react'
import { Handle, Position, type NodeProps } from 'reactflow'
import { User, Building2, Monitor, CreditCard, Mail, Phone, MapPin } from 'lucide-react'
import { getRiskLevel } from '../lib/utils'

export interface EntityNodeData {
  label: string
  type: string
  risk_score: number
  properties?: Record<string, unknown>
}

const TYPE_CONFIG: Record<string, {
  icon: React.ComponentType<{ className?: string }>
  color: string
  bg: string
}> = {
  person:       { icon: User,       color: 'text-zinc-900', bg: 'bg-zinc-100' },
  organization: { icon: Building2,  color: 'text-red-700',  bg: 'bg-red-50' },
  ip:           { icon: Monitor,    color: 'text-zinc-800', bg: 'bg-zinc-100' },
  account:      { icon: CreditCard, color: 'text-red-600',  bg: 'bg-red-50' },
  email:        { icon: Mail,       color: 'text-zinc-900', bg: 'bg-zinc-100' },
  phone:        { icon: Phone,      color: 'text-red-700',  bg: 'bg-red-50' },
  address:      { icon: MapPin,     color: 'text-zinc-900', bg: 'bg-zinc-100' },
}

const RISK_BORDER = {
  critical: 'border-red-600 ring-2 ring-red-500/20 shadow-red-500/10',
  high:     'border-red-400 shadow-sm',
  medium:   'border-zinc-400 shadow-sm',
  low:      'border-zinc-200 shadow-xs',
}

function EntityNode({ data, selected }: NodeProps<EntityNodeData>) {
  const config = TYPE_CONFIG[data.type] || TYPE_CONFIG.person
  const Icon = config.icon
  const level = getRiskLevel(data.risk_score)
  const riskBorder = RISK_BORDER[level]

  return (
    <div className={`
      relative w-56 rounded-2xl p-3.5 border bg-white text-zinc-900
      ${riskBorder}
      ${selected ? 'shadow-xl shadow-red-600/20 ring-2 ring-red-600' : 'shadow-sm'}
      transition-all duration-200 hover:shadow-md
    `}>
      {/* 4-way Target Handles (Inbound) */}
      <Handle type="target" position={Position.Left} id="target-left" className="!bg-zinc-400 hover:!bg-red-600 !w-2.5 !h-2.5 !border-2 !border-white transition-colors" />
      <Handle type="target" position={Position.Top} id="target-top" className="!bg-zinc-400 hover:!bg-red-600 !w-2.5 !h-2.5 !border-2 !border-white transition-colors" />
      <Handle type="target" position={Position.Right} id="target-right" className="!bg-zinc-400 hover:!bg-red-600 !w-2.5 !h-2.5 !border-2 !border-white transition-colors" />
      <Handle type="target" position={Position.Bottom} id="target-bottom" className="!bg-zinc-400 hover:!bg-red-600 !w-2.5 !h-2.5 !border-2 !border-white transition-colors" />

      {/* 4-way Source Handles (Outbound) */}
      <Handle type="source" position={Position.Right} id="source-right" className="!bg-red-600 !w-2.5 !h-2.5 !border-2 !border-white transition-colors" />
      <Handle type="source" position={Position.Bottom} id="source-bottom" className="!bg-red-600 !w-2.5 !h-2.5 !border-2 !border-white transition-colors" />
      <Handle type="source" position={Position.Left} id="source-left" className="!bg-red-600 !w-2.5 !h-2.5 !border-2 !border-white transition-colors" />
      <Handle type="source" position={Position.Top} id="source-top" className="!bg-red-600 !w-2.5 !h-2.5 !border-2 !border-white transition-colors" />

      <div className="flex items-start gap-2.5">
        <div className={`w-9 h-9 rounded-xl ${config.bg} flex items-center justify-center ${config.color} border border-zinc-200/80 shrink-0 shadow-2xs`}>
          <Icon className="w-4 h-4" />
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-1 mb-0.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-zinc-400 truncate">
              {data.type}
            </span>
            <span className={`text-[10px] font-mono font-black ${
              level === 'critical' ? 'text-red-600' :
              level === 'high' ? 'text-amber-600' : 'text-zinc-600'
            }`}>
              {((data.risk_score ?? 0) * 100).toFixed(0)}%
            </span>
          </div>
          <p className="text-xs font-bold text-zinc-950 leading-snug truncate" title={data.label}>
            {data.label}
          </p>
        </div>
      </div>

      {/* Risk bar */}
      <div className="w-full h-1 bg-zinc-100 rounded-full overflow-hidden border border-zinc-200 mt-2.5">
        <div
          className={`h-full rounded-full bg-gradient-to-r ${
            level === 'critical' ? 'from-red-600 to-red-500' :
            level === 'high' ? 'from-amber-500 to-orange-400' :
            level === 'medium' ? 'from-zinc-600 to-zinc-400' :
            'from-zinc-400 to-zinc-300'
          }`}
          style={{ width: `${Math.min((data.risk_score ?? 0) * 100, 100)}%` }}
        />
      </div>
    </div>
  )
}

export default memo(EntityNode)
