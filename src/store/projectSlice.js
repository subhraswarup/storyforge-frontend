import { createSlice } from '@reduxjs/toolkit'

const projectSlice = createSlice({
  name: 'project',
  initialState: {
    current: null,           // { id, title, raw_story, status, narration_segments, scene_prompts }
    generating: false,
    generationPhase: null,   // 'narration' | 'scenes' | null
    error: null,
  },
  reducers: {
    setCurrentProject(state, action) {
      state.current = action.payload
      state.generating = false
      state.generationPhase = null
      state.error = null
    },
    clearCurrentProject(state) {
      state.current = null
      state.generating = false
      state.generationPhase = null
      state.error = null
    },
    startGeneration(state, action) {
      // action.payload = { id, title, raw_story }
      state.current = {
        ...action.payload,
        status: 'processing',
        narration_segments: [],
        scene_prompts: [],
      }
      state.generating = true
      state.generationPhase = 'narration'
      state.error = null
    },
    setGenerationPhase(state, action) {
      state.generationPhase = action.payload
    },
    addNarrationSegment(state, action) {
      if (state.current) {
        state.current.narration_segments.push(action.payload)
      }
    },
    addScenePrompt(state, action) {
      if (state.current) {
        state.current.scene_prompts.push(action.payload)
      }
    },
    finishGeneration(state, action) {
      if (state.current) {
        state.current.id = action.payload.projectId
        state.current.status = 'done'
      }
      state.generating = false
      state.generationPhase = null
    },
    setGenerationError(state, action) {
      state.error = action.payload
      state.generating = false
      state.generationPhase = null
      if (state.current) state.current.status = 'error'
    },
  },
})

export const {
  setCurrentProject, clearCurrentProject, startGeneration,
  setGenerationPhase, addNarrationSegment, addScenePrompt,
  finishGeneration, setGenerationError,
} = projectSlice.actions
export default projectSlice.reducer
