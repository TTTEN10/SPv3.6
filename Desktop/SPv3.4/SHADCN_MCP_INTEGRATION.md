# Shadcn MCP Server Integration

This project now includes a Model Context Protocol (MCP) server for managing shadcn/ui components. The MCP server allows you to programmatically add, list, and manage shadcn/ui components in your React application.

## Features

- **Add Components**: Automatically add shadcn/ui components to your project
- **List Components**: View all available components in your project
- **Initialize shadcn/ui**: Set up shadcn/ui configuration in a new project
- **Get Component Code**: Retrieve the source code for any component

## Setup

### 1. Frontend Configuration

The frontend is already configured with:
- Tailwind CSS with shadcn/ui theme variables
- Component utilities (`cn` function)
- Basic Button component example
- Proper directory structure (`src/components/ui/`, `src/lib/utils.js`)

### 2. MCP Server

The MCP server is located in `/mcp-server/` and provides the following tools:

#### Available Tools

1. **add_component**
   - Adds a new shadcn/ui component to the project
   - Parameters: `component` (string), `projectPath` (string)
   - Example: Add a card component

2. **list_components**
   - Lists all available components in the project
   - Parameters: `projectPath` (string)

3. **init_shadcn**
   - Initializes shadcn/ui configuration
   - Parameters: `projectPath` (string)

4. **get_component_code**
   - Retrieves the source code for a specific component
   - Parameters: `component` (string), `projectPath` (string)

### 3. Configuration

The MCP server configuration is stored in `mcp-config.json`:

```json
{
  "mcpServers": {
    "shadcn": {
      "command": "node",
      "args": ["/Users/thibauttenenbaum/Desktop/SPv3.4/mcp-server/index.js"],
      "env": {}
    }
  }
}
```

## Usage

### Running the MCP Server

```bash
cd mcp-server
npm start
```

### Using with AI Assistants

The MCP server can be integrated with AI assistants that support the Model Context Protocol. The server provides tools for:

- Automatically adding components when requested
- Managing component libraries
- Retrieving component code for analysis
- Initializing shadcn/ui in new projects

### Manual Component Addition

You can also manually add components using the shadcn CLI:

```bash
cd frontend
npx shadcn-ui@latest add button
npx shadcn-ui@latest add card
npx shadcn-ui@latest add input
```

## Project Structure

```
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   └── ui/
│   │   │       ├── button.jsx
│   │   │       └── [other components]
│   │   ├── lib/
│   │   │   └── utils.js
│   │   ├── App.js
│   │   └── index.css
│   ├── components.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── mcp-server/
│   ├── index.js
│   └── package.json
└── mcp-config.json
```

## Example Usage

The App.js file demonstrates the integration with shadcn/ui components:

```jsx
import { Button } from './components/ui/button';

// Different button variants
<Button>Primary Button</Button>
<Button variant="secondary">Secondary Button</Button>
<Button variant="outline">Outline Button</Button>
<Button variant="destructive">Destructive Button</Button>
<Button size="lg">Large Button</Button>
```

## Development

To add new components or modify existing ones:

1. Use the MCP server tools to add components
2. Or manually create component files in `src/components/ui/`
3. Import and use components in your React components
4. Customize styling using Tailwind CSS classes

## Dependencies

### Frontend
- React 18.2.0
- Tailwind CSS 3.3.0
- class-variance-authority
- @radix-ui/react-slot
- clsx

### MCP Server
- @modelcontextprotocol/sdk
- fs-extra
- glob

## Next Steps

1. Test the MCP server integration
2. Add more shadcn/ui components as needed
3. Customize the theme and styling
4. Integrate with your AI assistant of choice
5. Build out your SafePsy application UI
