import { loadQuartzConfig, loadQuartzLayout } from "./quartz/plugins/loader/config-loader"
import { registerCondition } from "./quartz/plugins/loader/conditions"

const config = await loadQuartzConfig()
export default config
export const layout = await loadQuartzLayout()
registerCondition("comments-enabled", (props) => props.fileData.frontmatter?.comments === true)