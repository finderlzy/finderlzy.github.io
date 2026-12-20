/**
 * 按构建机的本地时区输出带时差的 ISO 8601 时间，如 `2026-11-28T00:00:00+08:00`。
 * frontmatter 里只写日期的 `created`/`modified` 会被当成本地零点，用 toISOString()
 * 换成 UTC 后日期会往前错一天；带上时差就能保住原来的日期。
 */
export function toLocalISOString(d: Date): string {
  const pad = (n: number) => String(Math.abs(n)).padStart(2, "0")
  const offset = -d.getTimezoneOffset()
  const sign = offset >= 0 ? "+" : "-"
  return (
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` +
    `T${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}` +
    `${sign}${pad(Math.trunc(offset / 60))}:${pad(offset % 60)}`
  )
}
