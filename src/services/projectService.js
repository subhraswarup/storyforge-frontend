import { supabase } from './supabase.js'

export async function fetchProjects() {
  const { data, error } = await supabase
    .from('projects')
    .select('id, title, status, word_count, created_at, updated_at')
    .order('created_at', { ascending: false })
  if (error) throw error
  return data
}

export async function fetchProject(id) {
  const { data: project, error: pe } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .single()
  if (pe) throw pe

  const [{ data: narrations, error: ne }, { data: scenes, error: se }] = await Promise.all([
    supabase.from('narration_segments').select('*').eq('project_id', id).order('position'),
    supabase.from('scene_prompts').select('*').eq('project_id', id).order('position'),
  ])
  if (ne) throw ne
  if (se) throw se

  return { ...project, narration_segments: narrations, scene_prompts: scenes }
}

export async function renameProject(id, title) {
  const { error } = await supabase
    .from('projects')
    .update({ title, updated_at: new Date().toISOString() })
    .eq('id', id)
  if (error) throw error
}

export async function deleteProject(id) {
  const { error } = await supabase.from('projects').delete().eq('id', id)
  if (error) throw error
}
