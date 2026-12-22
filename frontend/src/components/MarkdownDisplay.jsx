import React from "react";

/**
 * Composant simple pour afficher du Markdown
 * (sans lib externe, utilise un parser basique)
 */
export default function MarkdownDisplay({ content }) {
  const parseMarkdown = (text) => {
    // Très basique : handle les titres, listes, gras, italique
    const lines = text.split("\n");
    const elements = [];

    let inList = false;
    let listItems = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];

      // Titre H1
      if (line.startsWith("# ")) {
        if (inList) {
          elements.push(
            <ul key={`ul-${i}`}>
              {listItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          );
          listItems = [];
          inList = false;
        }
        elements.push(
          <h1 key={i}>{line.replace(/^# /, "")}</h1>
        );
        continue;
      }

      // Titre H2
      if (line.startsWith("## ")) {
        if (inList) {
          elements.push(
            <ul key={`ul-${i}`}>
              {listItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          );
          listItems = [];
          inList = false;
        }
        elements.push(
          <h2 key={i}>{line.replace(/^## /, "")}</h2>
        );
        continue;
      }

      // Titre H3
      if (line.startsWith("### ")) {
        if (inList) {
          elements.push(
            <ul key={`ul-${i}`}>
              {listItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          );
          listItems = [];
          inList = false;
        }
        elements.push(
          <h3 key={i}>{line.replace(/^### /, "")}</h3>
        );
        continue;
      }

      // Liste à puces
      if (line.startsWith("- ")) {
        inList = true;
        const item = line.replace(/^- /, "");
        listItems.push(formatText(item));
        continue;
      }

      // Numérotée
      if (/^\d+\. /.test(line)) {
        inList = true;
        const item = line.replace(/^\d+\. /, "");
        listItems.push(formatText(item));
        continue;
      }

      // Paragraphes
      if (line.trim()) {
        if (inList) {
          elements.push(
            <ul key={`ul-${i}`}>
              {listItems.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          );
          listItems = [];
          inList = false;
        }
        elements.push(
          <p key={i}>{formatText(line)}</p>
        );
        continue;
      }

      // Lignes vides
      if (inList && !line.trim()) {
        // continuer, grouper
        continue;
      }
    }

    // Ajouter la dernière liste
    if (inList) {
      elements.push(
        <ul key={`ul-end`}>
          {listItems.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      );
    }

    return elements;
  };

  const formatText = (text) =>
    text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g).map((part, index) => {
      if (index % 2 === 0) return part;
      if (part.startsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
      if (part.startsWith("*")) return <em key={index}>{part.slice(1, -1)}</em>;
      return <code key={index}>{part.slice(1, -1)}</code>;
    });

  return (
    <div className="markdown-display">
      {parseMarkdown(content)}
    </div>
  );
}
