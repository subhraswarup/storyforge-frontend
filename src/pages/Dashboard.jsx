import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { BookOpen, Search, Plus, Loader2 } from 'lucide-react'
import StoryInput from '../components/story/StoryInput.jsx'
import NarrationTab from '../components/story/NarrationTab.jsx'
import SceneTab from '../components/story/SceneTab.jsx'
import TabBar from '../components/ui/TabBar.jsx'
import ProcessingState from '../components/story/ProcessingState.jsx'
import ProjectCard from '../components/story/ProjectCard.jsx'
import ErrorBanner from '../components/ui/ErrorBanner.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import { fetchProjects, fetchProject, deleteProject, renameProject } from '../services/projectService.js'
import { generateStory } from '../services/generationService.js'
import {
  setCurrentProject, clearCurrentProject, startGeneration,
  setGenerationPhase, addNarrationSegment, addScenePrompt,
  finishGeneration, setGenerationError,
} from '../store/projectSlice.js'
import { setProjects, setLoading, addProject, removeProject, updateProject } from '../store/projectsSlice.js'
import { setActiveTab } from '../store/uiSlice.js'

export default function Dashboard() {
  const dispatch = useDispatch()
  const { current, generating, generationPhase, error } = useSelector(s => s.project)
  const { list: projects, loading: projectsLoading } = useSelector(s => s.projects)
  const activeTab = useSelector(s => s.ui.activeTab)
  const [search, setSearch] = useState('')
  const [cancelFn, setCancelFn] = useState(null)

  // Load projects on mount
  useEffect(() => {
    loadProjects()
  }, [])

  async function loadProjects() {
    dispatch(setLoading(true))
    try {
      const data = await fetchProjects()
      dispatch(setProjects(data))
    } catch (err) {
      console.error('Failed to load projects:', err)
    }
  }

  async function handleGenerate({ story, title }) {
    // Cancel any in-progress generation
    if (cancelFn) cancelFn()

    dispatch(startGeneration({ title, raw_story: story }))
    dispatch(setActiveTab('narration'))

    const cancel = generateStory({
      story,
      title,
      onStatus: (evt) => {
        if (evt.phase === 'scenes') dispatch(setGenerationPhase('scenes'))
      },
      onNarration: (seg) => dispatch(addNarrationSegment(seg)),
      onScene: (scene) => dispatch(addScenePrompt(scene)),
      onDone: (evt) => {
        dispatch(finishGeneration({ projectId: evt.projectId }))
        dispatch(addProject({ id: evt.projectId, title, status: 'done', created_at: new Date().toISOString() }))
        setCancelFn(null)
      },
      onError: (msg) => {
        dispatch(setGenerationError(msg))
        setCancelFn(null)
      },
    })

    setCancelFn(() => cancel)
  }

  async function handleDeleteProject(id) {
    try {
      await deleteProject(id)
      dispatch(removeProject(id))
      if (current?.id === id) dispatch(clearCurrentProject())
    } catch (err) {
      console.error('Delete failed:', err)
    }
  }

  async function handleRenameProject(id, title) {
    try {
      await renameProject(id, title)
      dispatch(updateProject({ id, title }))
    } catch (err) {
      console.error('Rename failed:', err)
    }
  }

  async function handleSelectProject(project) {
    if (project.id === current?.id) return
    // Load full project from Supabase
    try {
      const full = await fetchProject(project.id)
      dispatch(setCurrentProject(full))
    } catch (err) {
      console.error('Load project failed:', err)
    }
  }

  const filteredProjects = projects.filter(p =>
    p.title?.toLowerCase().includes(search.toLowerCase())
  )

  const showTabs = current && !generating && current.status === 'done'
  const narrationCount = current?.narration_segments?.length || 0
  const sceneCount = current?.scene_prompts?.length || 0

  return (
    <div className="flex-1 flex overflow-hidden" style={{ height: 'calc(100svh - 56px)' }}>
      {/* ── Sidebar ── */}
      <aside className="w-72 flex-shrink-0 border-r flex flex-col"
        style={{ borderColor: 'rgb(var(--color-bd))', background: 'rgb(var(--color-s1))' }}>
        {/* Sidebar header */}
        <div className="p-4 border-b flex flex-col gap-3" style={{ borderColor: 'rgb(var(--color-bd))' }}>
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold" style={{ color: 'rgb(var(--color-tx2))' }}>My Projects</h2>
            <button onClick={() => dispatch(clearCurrentProject())} className="btn-icon w-7 h-7" title="New story">
              <Plus size={14} />
            </button>
          </div>
          <div className="relative">
            <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search projects…"
              className="input-base pl-8 text-sm py-2"
            />
          </div>
        </div>

        {/* Project list */}
        <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
          {projectsLoading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="card p-3 flex flex-col gap-2">
                <div className="skeleton h-4 w-3/4" />
                <div className="skeleton h-3 w-1/2" />
              </div>
            ))
          ) : filteredProjects.length === 0 ? (
            <EmptyState icon={BookOpen} title="No projects yet" description="Generate your first story above" />
          ) : (
            filteredProjects.map(p => (
              <ProjectCard
                key={p.id}
                project={p}
                active={current?.id === p.id}
                onClick={handleSelectProject}
                onDelete={handleDeleteProject}
                onRename={handleRenameProject}
              />
            ))
          )}
        </div>
      </aside>

      {/* ── Main content ── */}
      <main className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
        {/* Story input — always visible when no project or creating new */}
        {!current && (
          <div className="max-w-3xl mx-auto w-full">
            <div className="mb-4">
              <h1 className="text-2xl font-bold gradient-text mb-1">New Story</h1>
              <p className="text-sm text-muted">Paste your story and let AI prepare it for ElevenLabs & Google Flow.</p>
            </div>
            <StoryInput onGenerate={handleGenerate} generating={generating} />
          </div>
        )}

        {/* Generating or viewing project */}
        {current && (
          <div className="max-w-3xl mx-auto w-full flex flex-col gap-5">
            {/* Project header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h1 className="text-xl font-bold" style={{ color: 'rgb(var(--color-tx2))' }}>
                  {current.title || 'Untitled Story'}
                </h1>
                <p className="text-sm text-muted mt-0.5">
                  {current.status === 'processing' ? 'Generating…' :
                   current.status === 'done' ? `${narrationCount} narration segments · ${sceneCount} scenes` :
                   current.status === 'error' ? 'Generation failed' : ''}
                </p>
              </div>
              <button onClick={() => dispatch(clearCurrentProject())} className="btn-ghost flex-shrink-0">
                <Plus size={14} />
                New story
              </button>
            </div>

            {/* Error */}
            {error && <ErrorBanner message={error} onDismiss={() => dispatch(setGenerationError(null))} />}

            {/* Processing state */}
            {generating && (
              <ProcessingState
                phase={generationPhase}
                liveSegments={activeTab === 'narration' ? current.narration_segments : current.scene_prompts}
              />
            )}

            {/* Done: tabs + content */}
            {showTabs && (
              <>
                <TabBar narrationCount={narrationCount} sceneCount={sceneCount} />
                {activeTab === 'narration'
                  ? <NarrationTab segments={current.narration_segments} />
                  : <SceneTab scenes={current.scene_prompts} />
                }
              </>
            )}

            {/* Error state: show partial results if any */}
            {current.status === 'error' && narrationCount > 0 && (
              <>
                <TabBar narrationCount={narrationCount} sceneCount={sceneCount} />
                {activeTab === 'narration'
                  ? <NarrationTab segments={current.narration_segments} />
                  : <SceneTab scenes={current.scene_prompts} />
                }
              </>
            )}
          </div>
        )}
      </main>
    </div>
  )
}
