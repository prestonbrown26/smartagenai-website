# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - complementary [ref=e3]:
      - generic [ref=e4]: SmartAgentAI
      - navigation [ref=e5]:
        - link "Overview" [ref=e6] [cursor=pointer]:
          - /url: /admin
        - link "Call Logs" [ref=e7] [cursor=pointer]:
          - /url: /admin/call-logs
        - link "Knowledge Base" [ref=e8] [cursor=pointer]:
          - /url: /admin/kb
        - link "Blog" [ref=e9] [cursor=pointer]:
          - /url: /admin/blog
        - link "FAQ" [ref=e10] [cursor=pointer]:
          - /url: /admin/faq
        - link "Settings" [ref=e11] [cursor=pointer]:
          - /url: /admin/settings
      - button "Sign out" [ref=e12] [cursor=pointer]
    - generic [ref=e14]:
      - generic [ref=e15]:
        - heading "Knowledge Base" [level=1] [ref=e16]
        - paragraph [ref=e17]: Search and curate internal knowledge.
      - generic [ref=e18]:
        - generic [ref=e20]:
          - textbox "Search entries..." [ref=e21]
          - button "Search" [ref=e22] [cursor=pointer]
          - button "Clear" [ref=e23] [cursor=pointer]
        - generic [ref=e26]:
          - generic [ref=e27]:
            - text: Title
            - textbox "Title" [ref=e28]
          - generic [ref=e29]:
            - text: Content
            - textbox "Content" [ref=e30]
          - button "Create entry" [ref=e32] [cursor=pointer]
  - alert [ref=e33]
```