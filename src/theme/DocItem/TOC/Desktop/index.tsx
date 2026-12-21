import Translate from "@docusaurus/Translate";
import DocItemTOCDesktop from "@theme-original/DocItem/TOC/Desktop";

export default function TableOfContents() {
  return (
    <div className="docs-outline" data-pagefind-ignore>
      <div className="docs-outline__title">
        <Translate id="theme.TOCCollapsible.toggleButtonLabel">On this page</Translate>
      </div>
      <DocItemTOCDesktop />
    </div>
  );
}
