/**
 * JSX typing for the <jscad-viewer> custom element from @receter/jscad-viewer.
 *
 * React 19 hands props to custom elements as properties, so `code` arrives as a
 * property rather than as an attribute holding the whole design source.
 */

import type {JscadViewerElement, JscadViewerThemeName} from '@receter/jscad-viewer';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'jscad-viewer': React.DetailedHTMLProps<
        React.HTMLAttributes<JscadViewerElement>,
        JscadViewerElement
      > & {
        code?: string;
        theme?: JscadViewerThemeName;
      };
    }
  }
}
