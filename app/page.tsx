'use client'

import { useState } from 'react'
import styles from './page.module.css'

type Task = {
  id: string
  type: string
  status: 'pending' | 'processing' | 'completed' | 'error'
  input: string
  output?: string
  error?: string
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([])
  const [input, setInput] = useState('')
  const [taskType, setTaskType] = useState('title-generator')
  const [loading, setLoading] = useState(false)

  const executeTask = async () => {
    if (!input.trim()) return

    const newTask: Task = {
      id: Date.now().toString(),
      type: taskType,
      status: 'pending',
      input: input.trim()
    }

    setTasks(prev => [newTask, ...prev])
    setLoading(true)

    try {
      setTasks(prev => prev.map(t =>
        t.id === newTask.id ? { ...t, status: 'processing' } : t
      ))

      const response = await fetch('/api/automate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ taskType, input: input.trim() })
      })

      const data = await response.json()

      if (response.ok) {
        setTasks(prev => prev.map(t =>
          t.id === newTask.id ? { ...t, status: 'completed', output: data.output } : t
        ))
      } else {
        setTasks(prev => prev.map(t =>
          t.id === newTask.id ? { ...t, status: 'error', error: data.error } : t
        ))
      }
    } catch (error) {
      setTasks(prev => prev.map(t =>
        t.id === newTask.id ? { ...t, status: 'error', error: 'Failed to process request' } : t
      ))
    } finally {
      setLoading(false)
      setInput('')
    }
  }

  const getTaskTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      'title-generator': 'Video Title Generator',
      'description-generator': 'Description Generator',
      'tags-generator': 'Tags Generator',
      'script-writer': 'Video Script Writer',
      'thumbnail-ideas': 'Thumbnail Ideas',
      'seo-optimizer': 'SEO Optimizer'
    }
    return labels[type] || type
  }

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <h1 className={styles.title}>🎬 YouTube Automation AI Agent</h1>
        <p className={styles.subtitle}>Automate your YouTube content creation workflow</p>

        <div className={styles.inputSection}>
          <select
            className={styles.select}
            value={taskType}
            onChange={(e) => setTaskType(e.target.value)}
            disabled={loading}
          >
            <option value="title-generator">Video Title Generator</option>
            <option value="description-generator">Description Generator</option>
            <option value="tags-generator">Tags Generator</option>
            <option value="script-writer">Video Script Writer</option>
            <option value="thumbnail-ideas">Thumbnail Ideas</option>
            <option value="seo-optimizer">SEO Optimizer</option>
          </select>

          <textarea
            className={styles.textarea}
            placeholder="Enter your video topic, keywords, or content..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            disabled={loading}
            rows={4}
          />

          <button
            className={styles.button}
            onClick={executeTask}
            disabled={loading || !input.trim()}
          >
            {loading ? '⏳ Processing...' : '🚀 Generate'}
          </button>
        </div>

        <div className={styles.tasksSection}>
          <h2 className={styles.tasksTitle}>Recent Tasks</h2>
          {tasks.length === 0 ? (
            <p className={styles.emptyState}>No tasks yet. Start by generating content above!</p>
          ) : (
            <div className={styles.tasksList}>
              {tasks.map(task => (
                <div key={task.id} className={styles.taskCard}>
                  <div className={styles.taskHeader}>
                    <span className={styles.taskType}>{getTaskTypeLabel(task.type)}</span>
                    <span className={`${styles.taskStatus} ${styles[task.status]}`}>
                      {task.status === 'pending' && '⏸️ Pending'}
                      {task.status === 'processing' && '⚙️ Processing'}
                      {task.status === 'completed' && '✅ Completed'}
                      {task.status === 'error' && '❌ Error'}
                    </span>
                  </div>
                  <div className={styles.taskContent}>
                    <p className={styles.taskInput}><strong>Input:</strong> {task.input}</p>
                    {task.output && (
                      <div className={styles.taskOutput}>
                        <strong>Output:</strong>
                        <pre>{task.output}</pre>
                      </div>
                    )}
                    {task.error && (
                      <p className={styles.taskError}><strong>Error:</strong> {task.error}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </main>
  )
}
