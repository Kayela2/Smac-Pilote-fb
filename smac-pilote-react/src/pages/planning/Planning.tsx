import { useEffect, useRef } from 'react'
import { gantt } from 'dhtmlx-gantt'
import 'dhtmlx-gantt/codebase/dhtmlxgantt.css'
import { taskService } from '@/services/task.service'
import { Task } from '@/types/models'
import { ProcessStatus } from '@/types/enums'

function statusCssClass(status: ProcessStatus): string {
  switch (status) {
    case ProcessStatus.COMPLETE:    return 'gantt-task-complete'
    case ProcessStatus.IN_PROGRESS: return 'gantt-task-in-progress'
    case ProcessStatus.PENDING:     return 'gantt-task-pending'
    default:                        return 'gantt-task-not-started'
  }
}

function taskToGantt(t: Task) {
  return {
    id: t.id,
    text: t.correctiveAction || t.anomalyRef || t.site,
    start_date: new Date(t.startDate).toLocaleDateString('fr-FR'),
    end_date: new Date(t.dueDate).toLocaleDateString('fr-FR'),
    progress: (t.progress ?? 0) / 100,
    css_class: statusCssClass(t.status),
  }
}

export default function Planning() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    gantt.config.date_format = '%d/%m/%Y'
    gantt.config.drag_links = false
    gantt.config.drag_progress = true
    gantt.config.drag_move = true
    gantt.config.drag_resize = true
    gantt.i18n.setLocale('fr')

    /* custom task css */
    gantt.templates.task_class = (_s, _e, task) => (task as { css_class?: string }).css_class ?? ''

    gantt.init(containerRef.current)

    taskService.getTasks({ page: 0, size: 100 }).then(res => {
      const tasks: Task[] = res.data.data.content
      gantt.clearAll()
      gantt.parse({ data: tasks.map(taskToGantt), links: [] })
    }).catch(console.error)

    return () => { gantt.clearAll() }
  }, [])

  return (
    <div style={{ padding: 0, margin: 0 }}>
      <div id="gantt-container" ref={containerRef} style={{ width: '100%', height: 600 }} />
      <style>{`
        .gantt-task-complete .gantt_task_progress { background-color: #16a34a !important; }
        .gantt-task-complete .gantt_task_line     { background-color: #22c55e !important; border-color: #16a34a !important; }
        .gantt-task-in-progress .gantt_task_progress { background-color: #f59e0b !important; }
        .gantt-task-in-progress .gantt_task_line     { background-color: #fbbf24 !important; border-color: #f59e0b !important; }
        .gantt-task-pending .gantt_task_progress { background-color: #3b82f6 !important; }
        .gantt-task-pending .gantt_task_line     { background-color: #60a5fa !important; border-color: #3b82f6 !important; }
        .gantt-task-not-started .gantt_task_progress { background-color: #6b7280 !important; }
        .gantt-task-not-started .gantt_task_line     { background-color: #9ca3af !important; border-color: #6b7280 !important; }
        .gantt_grid_scale .gantt_grid_head_cell { background-color: #f9fafb; color: #4b5563; font-weight: 600; }
        .gantt_task .gantt_task_scale .gantt_scale_cell { background-color: #f9fafb; border-right: 1px solid #e5e7eb; }
      `}</style>
    </div>
  )
}
