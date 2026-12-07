import type {
  QuartzComponent,
  QuartzComponentConstructor,
  QuartzComponentProps,
} from "@quartz-community/types";
import { pathToRoot } from "@quartz-community/utils/path";

const Logo: QuartzComponent = ({ fileData, displayClass }: QuartzComponentProps) => {
  // Relative to the site root, so it works whether the site is served from "/" or a subpath.
  const baseDir = pathToRoot(fileData.slug!);
  return (
    <a href={baseDir} class={`site-logo-link ${displayClass ?? ""}`}>
      <img src={`${baseDir}/static/logo.jpg`} alt="Site Logo" class="site-logo" />
    </a>
  );
};

Logo.css = `
.site-logo-link {
  display: block;
  text-align: center;
}
.site-logo {
  display: block;
  width: clamp(120px, 25vw, 240px);
  height: auto;
  margin: 0 auto;
}
`;

export default (() => Logo) satisfies QuartzComponentConstructor;
