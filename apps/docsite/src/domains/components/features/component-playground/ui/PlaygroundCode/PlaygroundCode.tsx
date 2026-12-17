import { Button } from '@alma-oss/spirit-web-react';
import classNames from 'classnames';
import { useId, useState } from 'react';

// Lines the collapsed snippet shows before it fades out.
const COLLAPSED_LINES = 3;

interface PlaygroundCodeProps {
  codeLines: string[];
}

const PlaygroundCode = ({ codeLines }: PlaygroundCodeProps) => {
  const [isCopied, setIsCopied] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const snippetId = useId();
  const isCollapsible = codeLines.length > COLLAPSED_LINES;
  const isCollapsed = isCollapsible && !isExpanded;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(codeLines.join('\n'));
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 2000);
    } catch {
      setIsCopied(false);
    }
  };

  return (
    <div className="ComponentPlayground__code">
      <pre
        id={snippetId}
        className={classNames('ComponentPlayground__snippet typography-code-small-regular', {
          'ComponentPlayground__snippet--collapsed': isCollapsed,
        })}
      >
        <code>{codeLines.join('\n')}</code>
      </pre>
      {isCollapsible && (
        <button
          type="button"
          className="ComponentPlayground__expand link-primary typography-body-small-regular"
          aria-expanded={isExpanded}
          aria-controls={snippetId}
          onClick={() => setIsExpanded((expanded) => !expanded)}
        >
          {isExpanded ? 'Show less' : 'Show full code'}
        </button>
      )}
      <div className="ComponentPlayground__copy">
        <Button color="secondary" size="small" onClick={copyCode}>
          {isCopied ? 'Copied' : 'Copy code'}
        </Button>
      </div>
    </div>
  );
};

export default PlaygroundCode;
