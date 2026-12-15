// Pure rules for admin account management (unit-tested).

export const MIN_PASSWORD_LENGTH = 8;

/** Returns an error message if the change would lock everyone out, otherwise null. */
export function checkDeactivate(opts: { actingId: number; targetId: number; targetIsActive: boolean; activeCount: number }): string | null {
  if (opts.actingId === opts.targetId) return "Bạn không thể tự khóa tài khoản của chính mình";
  if (opts.targetIsActive && opts.activeCount <= 1) return "Phải còn ít nhất một tài khoản admin đang hoạt động";
  return null;
}
