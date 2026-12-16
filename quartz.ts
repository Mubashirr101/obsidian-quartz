import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import * as ExternalPlugin from "./.quartz/plugins"

ExternalPlugin.Explorer({
  filterFn: (node) => {
    const hidden = ["changelog-data", "assets", "tags"]
    const name = node.displayName?.toLowerCase() ?? ""
    const slug = node.slugSegment?.toLowerCase() ?? ""
    return !hidden.includes(name) && !hidden.includes(slug)
  },
})

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()