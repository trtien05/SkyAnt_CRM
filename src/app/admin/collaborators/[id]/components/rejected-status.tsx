

export default function RejectedStatus({ rejectReason }: { _id: string, rejectReason?: string }) {

    return (
        <div
            style={{
                background: "#fff0f0",
                border: "1px solid #ffcccc",
                borderRadius: 8,
                padding: 24,
                color: "#d32f2f",
                maxWidth: 480,
                margin: "24px auto",
                boxShadow: "0 2px 8px rgba(0,0,0,0.04)",
                textAlign: "center",
            }}
        >
            <svg
                width="48"
                height="48"
                viewBox="0 0 24 24"
                fill="none"
                style={{ marginBottom: 16 }}
            >
                <circle cx="12" cy="12" r="12" fill="#ffebee" />
                <path
                    d="M15 9L9 15M9 9l6 6"
                    stroke="#d32f2f"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                />
            </svg>
            <div style={{ fontWeight: 600, fontSize: 18, marginBottom: 8 }}>
                Cộng tác viên đã bị từ chối
            </div>
            <div style={{ marginBottom: rejectReason ? 12 : 0 }}>
                Vui lòng liên hệ quản trị viên để biết thêm chi tiết.
            </div>
            {rejectReason && (
                <div
                    style={{
                        background: "#fff5f5",
                        border: "1px solid #ffcdd2",
                        borderRadius: 6,
                        padding: "12px 16px",
                        color: "#b71c1c",
                        marginTop: 8,
                        fontSize: 15,
                    }}
                >
                    <strong>Lý do:</strong> {rejectReason}
                </div>
            )}
        </div>
    );
}