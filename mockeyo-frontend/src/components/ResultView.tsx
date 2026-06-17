import { Light as SyntaxHighlighter } from "react-syntax-highlighter";
import json from "react-syntax-highlighter/dist/esm/languages/hljs/json";
import { atomOneDark } from "react-syntax-highlighter/dist/esm/styles/hljs";

SyntaxHighlighter.registerLanguage("json", json);

interface Props {
    result: Record<string, unknown>[];
    totalCount: number;
}

function ResultView({ result, totalCount }: Props) {
    const isCapped = totalCount > result.length;
    const caption = isCapped
        ? `Showing ${result.length} of ${totalCount} records — download for full dataset`
        : `${result.length} records`;

    return (
        <div className="result-container">
            <h2>Preview <span className="result-count">({caption})</span></h2>
            <div className="result-box">
                <SyntaxHighlighter
                    language="json"
                    style={atomOneDark}
                    customStyle={{
                        margin: 0,
                        padding: 0,
                        background: "transparent",
                        fontSize: "13px",
                        lineHeight: "1.6",
                    }}
                >
                    {JSON.stringify(result, null, 2)}
                </SyntaxHighlighter>
            </div>
        </div>
    );
}

export default ResultView;
