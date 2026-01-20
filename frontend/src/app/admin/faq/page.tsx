"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

type FAQItem = {
  id: number
  question: string
  answer: string
}

export default function FAQAdminPage() {
  const [items, setItems] = useState<FAQItem[]>([])
  const [question, setQuestion] = useState("")
  const [answer, setAnswer] = useState("")

  const onCreate = () => {
    if (!question) return
    setItems((prev) => [...prev, { id: Date.now(), question, answer }])
    setQuestion("")
    setAnswer("")
  }

  const onDelete = (id: number) => {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">FAQ</h1>
        <p className="text-sm text-neutral-600">Keep customer answers up to date.</p>
      </div>

      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Create entry</h3>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="question">Question</Label>
            <Input id="question" value={question} onChange={(e) => setQuestion(e.target.value)} />
          </div>
          <div className="space-y-2">
            <Label htmlFor="answer">Answer</Label>
            <Textarea id="answer" value={answer} onChange={(e) => setAnswer(e.target.value)} />
          </div>
          <Button onClick={onCreate}>Add FAQ</Button>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <h3 className="text-lg font-semibold">Entries</h3>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Question</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {items.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.question}</TableCell>
                  <TableCell>
                    <Button variant="outline" onClick={() => onDelete(item.id)}>
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}

