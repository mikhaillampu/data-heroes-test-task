export type TDecision = 'deny' | 'allow';
export type TReason =
  | 'blocked_by_global_policy'
  | 'blocked_by_user_settings'
  | 'blocked_by_default_settings'
  | 'blocked_by_quiet_hours';

export interface IEvaluationReulst {
  decision: TDecision;
  reason?: TReason;
}