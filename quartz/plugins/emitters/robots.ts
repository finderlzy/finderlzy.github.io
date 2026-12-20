import { FilePath, joinSegments } from "../../util/path"
import { QuartzEmitterPlugin } from "../types"
import fs from "fs"

// 在站点根目录生成 robots.txt：允许抓取全部页面，并指向 sitemap.xml（地址取自 baseUrl）
export const Robots: QuartzEmitterPlugin = () => ({
  name: "Robots",
  async *emit({ argv, cfg }) {
    const lines = ["User-agent: *", "Allow: /"]
    const baseUrl = cfg.configuration.baseUrl
    if (baseUrl) {
      lines.push("", `Sitemap: https://${joinSegments(baseUrl, "sitemap.xml")}`)
    }
    const dest = joinSegments(argv.output, "robots.txt") as FilePath
    await fs.promises.mkdir(argv.output, { recursive: true })
    await fs.promises.writeFile(dest, lines.join("\n") + "\n")
    yield dest
  },
  async *partialEmit() {},
})
