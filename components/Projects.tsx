<div className="grid md:grid-cols-2 gap-6">
  {projects.map((project, index) => (
    <div 
      key={index} 
      className="p-8 rounded-2xl border border-[#30363d] bg-[#161b22] hover:border-[#58a6ff] transition-all duration-300 group"
    >
      <div className="flex justify-between items-start mb-6">
        <div className="w-12 h-12 rounded-lg bg-[#0d1117] border border-[#30363d] flex items-center justify-center">
          <project.icon size={24} className="text-[#58a6ff]" />
        </div>
        <span className="text-xs font-mono text-[#8b949e]">{project.id}</span>
      </div>

      <h3 className="text-xl font-bold text-[#f0f6fc] mb-3">{project.title}</h3>
      <p className="text-[#8b949e] text-sm leading-relaxed mb-6">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span 
            key={tag} 
            className="px-3 py-1 rounded-full text-xs font-medium bg-[#0d1117] border border-[#30363d] text-[#8b949e]"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  ))}
</div>
