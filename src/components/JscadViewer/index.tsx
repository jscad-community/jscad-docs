import type {ReactNode} from 'react';
import CodeBlock from '@theme/CodeBlock';
import {useColorMode} from '@docusaurus/theme-common';
import clsx from 'clsx';
// Registers <jscad-viewer>. Safe to import during server-side rendering: the element is
// only defined where `customElements` exists, and the renderer loads on first use.
import '@receter/jscad-viewer';

import styles from './styles.module.css';

export type JscadViewerProps = {
  /** JSCAD design source: imports from '@jscad/modeling' and exports `main`. */
  code: string;
  /** Height of the 3D view in pixels. */
  height?: number;
  /** Render the code and the model side by side rather than stacked. */
  side?: boolean;
};

/**
 * Shows a JSCAD design alongside the model it produces. The source is evaluated in the
 * reader's browser, so the code on the page is exactly the code being rendered.
 */
export default function JscadViewer({
  code,
  height = 320,
  side = true,
}: JscadViewerProps): ReactNode {
  const {colorMode} = useColorMode();
  const source = code.replace(/\n+$/, '');

  return (
    <div className={clsx(styles.example, side && styles.sideBySide)}>
      <div className={styles.code}>
        <CodeBlock language="js">{source}</CodeBlock>
      </div>
      <jscad-viewer
        className={styles.viewer}
        code={source}
        theme={colorMode}
        style={{height}}
      />
    </div>
  );
}
