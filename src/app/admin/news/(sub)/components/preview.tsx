import "../preview.scss";

export default function Preview({ content }: { content: string | null }) {
    return (
        <div
            className="preview-content"
            style={{
                lineHeight: '1.8',
                fontSize: '16px',
                minHeight: '200px'
            }}
            dangerouslySetInnerHTML={{
                __html: content || '<p style="color: #ccc;">Content will appear here...</p>'
            }}
        />
    );
}
