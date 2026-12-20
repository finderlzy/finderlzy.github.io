import { i18n } from "../i18n"
import { FullSlug, getFileExtension, joinSegments, pathToRoot, simplifySlug } from "../util/path"
import { CSSResourceToStyleElement, JSResourceToScriptElement } from "../util/resources"
import { googleFontHref, googleFontSubsetHref } from "../util/theme"
import { QuartzComponent, QuartzComponentConstructor, QuartzComponentProps } from "./types"
import { unescapeHTML } from "../util/escape"
import { toLocalISOString } from "../util/date"

export default (() => {
  const Head: QuartzComponent = ({
    cfg,
    fileData,
    externalResources,
    ctx,
  }: QuartzComponentProps) => {
    const isHome = fileData.slug === "index"
    // 浏览器标题加上“ | 站名”；首页标题本身就是站名，不再重复。
    // 后缀不写进 pageTitleSuffix：og-image 插件也读它，会把站名画进每张分享图（首页会变成“站名 | 站名”）。
    const titleSuffix = cfg.pageTitleSuffix || (isHome ? "" : ` | ${cfg.pageTitle}`)
    const pageTitle = fileData.frontmatter?.title ?? i18n(cfg.locale).propertyDefaults.title
    const title = pageTitle + titleSuffix
    const description =
      fileData.frontmatter?.socialDescription ??
      fileData.frontmatter?.description ??
      unescapeHTML(fileData.description?.trim() ?? i18n(cfg.locale).propertyDefaults.description)

    const { css, js, additionalHead } = externalResources

    const url = new URL(`https://${cfg.baseUrl ?? "example.com"}`)
    const path = url.pathname as FullSlug
    const baseDir = fileData.slug === "404" ? path : pathToRoot(fileData.slug!)
    const iconPath = joinSegments(baseDir, "static/icon.png")

    // The page's public URL, as the sitemap lists it: `folder/` for `folder/index`,
    // no `index` for the home page, encoded.
    const isNotFound = fileData.slug === "404"
    const pageUrl = isNotFound
      ? url.toString()
      : joinSegments(url.toString(), encodeURI(simplifySlug(fileData.slug!)))
    // Notes (not the home page, folder or tag pages) are articles.
    const isArticle =
      !isNotFound &&
      fileData.relativePath !== undefined &&
      !fileData.slug!.endsWith("index") &&
      !fileData.slug!.startsWith("tags/")
    const isoDate = (d: unknown) =>
      d instanceof Date && !isNaN(d.getTime()) ? toLocalISOString(d) : undefined
    // 发布时间取创建时间（created），修改时间取 modified（没写时就是 created）
    const published = isArticle ? isoDate(fileData.dates?.created) : undefined
    const modified = isArticle ? isoDate(fileData.dates?.modified) : undefined
    // 博客文章（源文件在 blogs/ 下）是 BlogPosting，其余笔记是 Article
    const isPost = isArticle && (fileData.relativePath ?? "").startsWith("blogs/")
    // 标签页大多只有一两篇文章，和 404 一样不进索引，但链接照常跟踪
    const noindex = isNotFound || fileData.slug!.startsWith("tags/")

    const usesCustomOgImage = ctx.cfg.plugins.emitters.some((e) => e.name === "CustomOgImages")
    const ogImageDefaultPath = `https://${cfg.baseUrl}/static/og-image.png`
    // 与 og-image 插件的 og:image 取法一致：frontmatter 的 socialImage > 生成的图 > 默认图
    const socialImage = fileData.frontmatter?.socialImage as string | undefined
    const ogImagePath = !usesCustomOgImage
      ? ogImageDefaultPath
      : socialImage
        ? /^https?:\/\//.test(socialImage)
          ? socialImage
          : `https://${cfg.baseUrl}/static/${socialImage}`
        : fileData.filePath !== undefined
          ? `https://${cfg.baseUrl}/${fileData.slug}-og-image.webp`
          : ogImageDefaultPath

    // 结构化数据（JSON-LD）：文章页 BlogPosting / Article，首页 WebSite
    const author = { "@type": "Person", name: "finderlzy", url: url.toString() }
    const jsonLd = isArticle
      ? {
          "@context": "https://schema.org",
          "@type": isPost ? "BlogPosting" : "Article",
          headline: pageTitle,
          description,
          datePublished: published,
          dateModified: modified,
          author,
          image: ogImagePath,
          mainEntityOfPage: { "@type": "WebPage", "@id": pageUrl },
          inLanguage: cfg.locale,
          keywords: fileData.frontmatter?.tags?.length ? fileData.frontmatter.tags : undefined,
        }
      : isHome
        ? {
            "@context": "https://schema.org",
            "@type": "WebSite",
            name: cfg.pageTitle,
            url: url.toString(),
            description,
            inLanguage: cfg.locale,
          }
        : undefined

    const coreStylesheet = css[0]?.content
    const coreScript = js.find(
      (r) => r.loadTime === "beforeDOMReady" && r.contentType === "external",
    )

    return (
      <head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        {coreStylesheet && <link rel="preload" href={coreStylesheet} as="style" />}
        {coreScript && coreScript.contentType === "external" && (
          <link rel="preload" href={coreScript.src} as="script" />
        )}
        {cfg.theme.cdnCaching && cfg.theme.fontOrigin === "googleFonts" && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            {/* Font files are fetched with CORS, so only a CORS connection is reused. */}
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
            <link rel="stylesheet" href={googleFontHref(cfg.theme)} />
            {cfg.theme.typography.title && (
              <link rel="stylesheet" href={googleFontSubsetHref(cfg.theme, cfg.pageTitle)} />
            )}
          </>
        )}
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />

        <meta property="og:site_name" content={cfg.pageTitle} />
        <meta property="og:locale" content={(cfg.locale ?? "en-US").replace("-", "_")} />
        <meta property="og:title" content={pageTitle} />
        <meta property="og:type" content={isArticle ? "article" : "website"} />
        {published && <meta property="article:published_time" content={published} />}
        {modified && <meta property="article:modified_time" content={modified} />}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content={pageTitle} />
        <meta name="twitter:description" content={description} />
        <meta property="og:description" content={description} />
        <meta property="og:image:alt" content={description} />

        {!usesCustomOgImage && (
          <>
            <meta property="og:image" content={ogImageDefaultPath} />
            <meta property="og:image:url" content={ogImageDefaultPath} />
            <meta name="twitter:image" content={ogImageDefaultPath} />
            <meta
              property="og:image:type"
              content={`image/${getFileExtension(ogImageDefaultPath) ?? "png"}`}
            />
          </>
        )}

        {cfg.baseUrl && (
          <>
            <meta property="twitter:domain" content={cfg.baseUrl}></meta>
            <meta property="og:url" content={pageUrl}></meta>
            <meta property="twitter:url" content={pageUrl}></meta>
            {!isNotFound && <link rel="canonical" href={pageUrl} />}
          </>
        )}

        <link rel="icon" href={iconPath} />
        <meta name="description" content={description} />
        {noindex && <meta name="robots" content="noindex, follow" />}
        <meta name="generator" content="Quartz" />
        {/* Google Search Console 站点所有权验证 */}
        <meta name="google-site-verification" content="ZaspVWmHtUhuHTOw16yl43FhyLr_hkydKn5SF_kAVgk" />

        {css.map((resource) => CSSResourceToStyleElement(resource, true))}
        {js
          .filter((resource) => resource.loadTime === "beforeDOMReady")
          .map((res) => JSResourceToScriptElement(res, true))}
        {jsonLd && (
          <script
            type="application/ld+json"
            // 转义 <，避免内容里的 </script> 提前结束脚本
            dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
          />
        )}
        {additionalHead.map((resource) => {
          if (typeof resource === "function") {
            return resource(fileData)
          } else {
            return resource
          }
        })}
      </head>
    )
  }

  return Head
}) satisfies QuartzComponentConstructor
