import classNames from 'classnames';
import React, { ReactNode } from 'react';
import './PreviewFrame.scss';

interface PreviewFrameProps {
  children?: ReactNode;
  isOutlined?: boolean;
}

const PreviewFrame = ({ children = undefined, isOutlined = false }: PreviewFrameProps) => (
  // The preview is a picture only – `inert` removes it from hover, focus and the accessibility tree.
  <div className={classNames('PreviewFrame', { 'PreviewFrame--outlined': isOutlined })} inert>
    {children ?? <div className="PreviewFrame__placeholder" />}
  </div>
);

export default PreviewFrame;
