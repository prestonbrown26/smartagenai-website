"use client"

import { useEffect, useState } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { apiFetch } from "@/lib/api"

type KBEntry = {
  id: number
  title: string
  content: string
  created_at: string
  updated_at: string
}

export default function KnowledgeBasePage() {
  const [entries, setEntries] = useState<KBEntry[]>([])
  const [query, setQuery] = useState("")
  const [selected, setSelected] = useState<KBEntry | null>(null)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")

  const loadEntries = async () => {
    if (query.trim()) {
      const data = await apiFetch(`/api/kb/search/?q=${encodeURIComponent(query.trim())}`)
      setEntries((data as { results: KBEntry[] }).results)
    } else {
      const data = await apiFetch("/api/kb/")
      setEntries(data as KBEntry[])
    }
  }

  useEffect(() => {
    loadEntries().catch(() => setEntries([]))
  }, [])

  const onSelect = (entry: KBEntry) => {
    setSelected(entry)
    setTitle(entry.title)
    setContent(entry.content)
  }

  const onSave = async () => {
    if (selected) {
      await apiFetch(`/api/kb/${selected.id}/`, {
        method: "PUT",
        body: JSON.stringify({ title, content })
      })
    } else {
      await apiFetch("/api/kb/", {
        method: "POST",
        body: JSON.stringify({ title, content })
      })
    }
    setSelected(null)
    setTitle("")
    setContent("")
    await loadEntries()
  }

  const onDelete = async () => {
    if (!selected) return
    await apiFetch(`/api/kb/${selected.id}/`, { method: "DELETE" })
    setSelected(null)
    setTitle("")
    setContent("")
    await loadEntries()
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Knowledge Base</h1>
        <p className="text-sm text-neutral-600">Search and curate internal knowledge.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-wrap gap-3">
            <Input
              placeholder="Search entries..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            <Button variant="outline" onClick={loadEntries}>
              Search
            </Button>
            <Button
              variant="outline"
              onClick={() => {
                setQuery("")
                setSelected(null)
                setTitle("")
                setContent("")
                loadEntries()
              }}
            >
              Clear
            </Button>
          </div>
        </CardHeader>
        <CardContent className="grid gap-6 md:grid-cols-[1fr_1.2fr]">
          <div className="space-y-2">
            {entries.map((entry) => (
              <button
                key={entry.id}
                onClick={() => onSelect(entry)}
                className={`w-full rounded-lg border px-4 py-3 text-left text-sm ${
                  selected?.id === entry.id
                    ? "border-orange-300 bg-orange-50"
                    : "border-neutral-200 bg-white"
                }`}
              >
                <p className="font-semibold text-neutral-900">{entry.title}</p>
                <p className="text-xs text-neutral-500">
                  Updated {new Date(entry.updated_at).toLocaleDateString()}
                </p>
              </button>
            ))}
          </div>
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" value={title} onChange={(e) => setTitle(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="content">Content</Label>
              <Textarea id="content" value={content} onChange={(e) => setContent(e.target.value)} />
            </div>
            <div className="flex gap-3">
              <Button onClick={onSave}>{selected ? "Update entry" : "Create entry"}</Button>
              {selected && (
                <Button variant="outline" onClick={onDelete}>
                  Delete
                </Button>
              )}
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

