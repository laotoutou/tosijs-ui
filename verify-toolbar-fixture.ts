import { liveExample } from './src/live-example/component.js'

function addExample(id: string, options: Record<string, unknown>) {
  const example = liveExample()
  example.id = id
  example.options = options
  example.html = '<p>Preview content</p>'
  document.body.append(example)
}

addExample('default-example', {})
addExample('embedded-example', { codeView: 'inline', popOut: false })
