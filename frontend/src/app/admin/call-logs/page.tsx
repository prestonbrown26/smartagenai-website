"use client"

import { useEffect, useMemo, useState } from "react"

import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { apiFetch } from "@/lib/api"

type CallLog = {
  id: number
  external_id: string
  phone_number: string
  started_at: string | null
  ended_at: string | null
  duration_seconds: number | null
  transcript: string
  recording_url: string
  reviewed: boolean
  created_at: string
}

export default function CallLogsPage() {
  const [callLogs, setCallLogs] = useState<CallLog[]>([])
  const [selected, setSelected] = useState<CallLog | null>(null)
  const [search, setSearch] = useState("")
  const [startDate, setStartDate] = useState("")
  const [endDate, setEndDate] = useState("")
  const [reviewed, setReviewed] = useState("all")

  useEffect(() => {
    const load = async () => {
      const params = new URLSearchParams()
      if (startDate) params.set("start_date", `${startDate}T00:00:00Z`)
      if (endDate) params.set("end_date", `${endDate}T23:59:59Z`)
      if (reviewed !== "all") params.set("reviewed", reviewed)

      const data = await apiFetch(`/api/call-logs/?${params.toString()}`)
      setCallLogs(data as CallLog[])
      if (selected) {
        const updated = (data as CallLog[]).find((item) => item.id === selected.id) || null
        setSelected(updated)
      }
    }
    load().catch(() => setCallLogs([]))
  }, [startDate, endDate, reviewed])

  const filtered = useMemo(() => {
    if (!search) return callLogs
    return callLogs.filter((log) =>
      `${log.external_id} ${log.phone_number}`.toLowerCase().includes(search.toLowerCase())
    )
  }, [callLogs, search])

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">Call Logs</h1>
        <p className="text-sm text-neutral-600">Review Retell activity and transcripts.</p>
      </div>

      <Card>
        <CardHeader>
          <div className="grid gap-4 md:grid-cols-4">
            <div className="space-y-2">
              <Label htmlFor="search">Search</Label>
              <Input id="search" value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label htmlFor="startDate">Start date</Label>
              <Input
                id="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="endDate">End date</Label>
              <Input
                id="endDate"
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="reviewed">Reviewed</Label>
              <select
                id="reviewed"
                className="h-10 rounded-md border border-neutral-200 bg-white px-3 text-sm"
                value={reviewed}
                onChange={(e) => setReviewed(e.target.value)}
              >
                <option value="all">All</option>
                <option value="true">Reviewed</option>
                <option value="false">Not reviewed</option>
              </select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Started</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Reviewed</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((log) => (
                <TableRow key={log.id} onClick={() => setSelected(log)} className="cursor-pointer">
                  <TableCell>{log.external_id}</TableCell>
                  <TableCell>{log.phone_number || "-"}</TableCell>
                  <TableCell>{log.started_at ? new Date(log.started_at).toLocaleString() : "-"}</TableCell>
                  <TableCell>{log.duration_seconds ? `${log.duration_seconds}s` : "-"}</TableCell>
                  <TableCell>{log.reviewed ? "Yes" : "No"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {selected && (
        <Card>
          <CardHeader>
            <h3 className="text-lg font-semibold">Call detail</h3>
          </CardHeader>
          <CardContent className="space-y-3 text-sm text-neutral-600">
            <p>
              <span className="font-semibold text-neutral-900">External ID:</span> {selected.external_id}
            </p>
            <p>
              <span className="font-semibold text-neutral-900">Recording:</span>{" "}
              {selected.recording_url ? (
                <a className="text-orange-600" href={selected.recording_url} target="_blank">
                  Listen
                </a>
              ) : (
                "Unavailable"
              )}
            </p>
            <p className="whitespace-pre-line">
              <span className="font-semibold text-neutral-900">Transcript:</span>{" "}
              {selected.transcript || "No transcript"}
            </p>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

