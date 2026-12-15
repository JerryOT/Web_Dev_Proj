export default function ModelViewer({ modelId }) {
    return (
        <iframe
            title="3D Building Model"
            src={`https://sketchfab.com/models/${modelId}/embed`}
            width="100%"
            height="600"
            allowFullScreen
            style={{
                width: "100%",
                height: "600px",
                border: "none"
            }}
        />
    )
}