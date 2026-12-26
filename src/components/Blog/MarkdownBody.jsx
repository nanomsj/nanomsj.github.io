import React from 'react';

const tags = {
  paragraph: 'p',
  emphasis: 'em',
  strong: 'strong',
  blockquote: 'blockquote',
  listItem: 'li',
  break: 'br',
  thematicBreak: 'hr',
};

function renderNode(node) {
  const children = node.children && React.Children.toArray(node.children.map(renderNode));
  switch (node.type) {
    case 'text':
      return node.value;
    case 'heading':
      return React.createElement(`h${node.depth}`, { id: node.id }, children);
    case 'list':
      return node.ordered ? <ol>{children}</ol> : <ul>{children}</ul>;
    case 'link':
      return <a href={node.url}>{children}</a>;
    case 'image':
      return <img src={node.url} alt={node.alt} />;
    case 'table':
      return (
        <table>
          <thead>
            <tr>
              {React.Children.toArray(
                node.children[0].children.map((cell) => (
                  <th scope="col">{React.Children.toArray(cell.children.map(renderNode))}</th>
                )),
              )}
            </tr>
          </thead>
          <tbody>{children.slice(1)}</tbody>
        </table>
      );
    case 'tableRow':
      return <tr>{children}</tr>;
    case 'tableCell':
      return <td>{children}</td>;
    default:
      if (!tags[node.type]) throw new Error(`Unsupported Markdown element: ${node.type}`);
      return React.createElement(tags[node.type], null, children);
  }
}

export default function MarkdownBody({ nodes }) {
  return (
    <div className="blog-body markdown-body">{React.Children.toArray(nodes.map(renderNode))}</div>
  );
}
