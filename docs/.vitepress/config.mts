import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/CodingAgents/',
  title: "Harness Engineering of Coding Agents: Behind Claude Code",
  description: "By Sylvia Wang",
  cleanUrls: true,
  themeConfig: {
    sidebar: [
      {
        text: 'Part I: Foundations',
        items: [
          { text: 'Chapter 1: Introduction & Philosophy', link: '/PartI-Foundations-01-Introduction-Philosophy' },
          { text: 'Chapter 2: Architecture Deep Dive', link: '/PartI-Foundations-02-Architecture-Deep-Dive' },
          { text: 'Chapter 3: The Query Engine', link: '/PartI-Foundations-03-The-Query-Engine-Heart-of-Claude-Code' },
        ]
      },
      {
        text: 'Part II: The Tool System',
        items: [
          { text: 'Chapter 4: Tool Architecture', link: '/PartII-The-Tool-System-04-Tool-Architecture' },
          { text: 'Chapter 5: File System Tools', link: '/PartII-The-Tool-System-05-File-System-Tools-Deep-Dive' },
          { text: 'Chapter 6: Shell & Execution Tools', link: '/PartII-The-Tool-System-06-Shell-Execution-Tools-Deep-Dive' },
          { text: 'Chapter 7: Agent & Orchestration', link: '/PartII-The-Tool-System-07-Agent-Orchestration-Tools-Deep-Dive' },
          { text: 'Chapter 8: Web, MCP & Integration', link: '/PartII-The-Tool-System-08-Web-MCP-and-Integration-Tools-Deep-Dive' },
        ]
      },
      {
        text: 'Part III: The Command System',
        items: [
          { text: 'Chapter 9: Command Architecture', link: '/PartIII-The-Command-System-09-Command-Architecture-Complete-Command-Reference' },
        ]
      },
      {
        text: 'Part IV: The UI Layer',
        items: [
          { text: 'Chapter 10: Ink React for Terminal', link: '/PartIV-The-UI-Layer-10-Ink-React-for-the-Terminal' },
          { text: 'Chapter 11: Components & Screens', link: '/PartIV-The-UI-Layer-11-Components-Screens' },
        ]
      },
      {
        text: 'Part V: Subsystems',
        items: [
          { text: 'Chapter 12: Permission System', link: '/PartV-Subsystems-12-The-Permission-System' },
          { text: 'Chapter 13: MCP Integration', link: '/PartV-Subsystems-13-MCP-Model-Context-Protocol-Integration' },
          { text: 'Chapter 14: Bridge IDE Integration', link: '/PartV-Subsystems-14-The-Bridge-IDE-Integration' },
          { text: 'Chapter 15: Memory Skills Plugins', link: '/PartV-Subsystems-15-Memory-Skills-Plugins-Tasks' },
          { text: 'Chapter 16: The Coordinator', link: '/PartV-Subsystems-16-The-Coordinator-Multi-Agent-Orchestration' },
        ]
      },
      {
        text: 'Part VI: Services & Infrastructure',
        items: [
          { text: 'Chapter 17: The Service Layer', link: '/PartVI-Services-Infrastructure-17-The-Service-Layer' },
          { text: 'Chapter 18: State Management', link: '/PartVI-Services-Infrastructure-18-State-Management' },
          { text: 'Chapter 19: Configuration Schemas', link: '/PartVI-Services-Infrastructure-19-Configuration-Schemas' },
          { text: 'Chapter 20: Utilities Deep Dive', link: '/PartVI-Services-Infrastructure-20-Utilities-Deep-Dive' },
        ]
      },
    ]
  }
})
