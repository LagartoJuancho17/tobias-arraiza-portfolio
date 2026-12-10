import "./Preview.css";

const Preview = ({ project }) => {
  if (!project) return null;

  return (
    <div className="archive-preview">
      {project.previewVideo ? (
        <video 
          src={project.previewVideo} 
          autoPlay 
          loop 
          muted 
          playsInline 
          preload="metadata"
          width={640}
          height={480}
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      ) : (
        <img 
          src={project.heroImage || ""} 
          alt={project.name || "Project preview"} 
          decoding="async"
          style={{ width: "100%", height: "100%", objectFit: "cover" }}
        />
      )}
      <div className="archive-preview-overlay">
        <span>Click</span>
      </div>
    </div>
  );
};

export default Preview;
