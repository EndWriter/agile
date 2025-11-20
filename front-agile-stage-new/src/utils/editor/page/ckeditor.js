"use client";

import { useEffect, useRef, useState } from "react";

function CustomEditor({
  name,
  value,
  maxLength,
  handleChange,
  required,
  placeholder,
  htmlTagCount,
  setBlockRequest,
  label,
}) {
  const [editorContent, setEditorContent] = useState(value);
  const [editorLoaded, setEditorLoaded] = useState(false);
  const editorRef = useRef({
    CKEditor: null,
    ClassicEditor: null,
  });
  
  const handleEditorChange = (event, editor) => {
    const data = editor.getData();
    handleChange({ target: { name, value: data } });
    if (data.length - htmlTagCount > maxLength) {
      setBlockRequest(true);
    } else {
      setBlockRequest(false);
    }
  };

  useEffect(() => {
    if (
      maxLength !== undefined &&
      maxLength !== null &&
      typeof maxLength !== "number" &&
      typeof editorContent == "string" &&
      editorContent !== undefined &&
      editorContent !== null &&
      editorContent.length - htmlTagCount > maxLength
    ) {
      setBlockRequest(true);
    }
    editorRef.current = {
      CKEditor: require("@ckeditor/ckeditor5-react").CKEditor,
      ClassicEditor: require("@ckeditor/ckeditor5-build-classic"),
    };
    setEditorLoaded(true);
  }, []);

  return (
    <>
      <style>
        {`
        .ck-content ul, .ck-content ol {
          padding-left: 30px;
          margin-left: 0;
        }
        .ck-content li {
          margin-left: 0;
        }
        .ck-content a {
          color: #0066cc;
          text-decoration: underline;
        }
        .ck-content a:hover {
          color: #0052a3;
        }
        .ck-editor__editable {
          border-radius: 4px !important;
          width: 100% !important;
        }
        .ck-editor__top:hover {
          background-color: none !important;
        }
        .div_container {
          max-width: 90vw;
          max-height: 90vh;
          overflow-y: auto;
          box-sizing: border-box;
        }
        .ck-editor__editable {
          border-radius: 4px !important;
          max-width: 100% !important;
          width: auto !important;
          overflow-wrap: break-word;
          word-wrap: break-word;
          word-break: break-word;
          white-space: pre-wrap;
        }
        .ck-toolbar__items {
          position: absolute !important;
          right: 0 !important;
          top: -35px !important;
          display: none !important;
        }
        .ck-editor:focus-within .ck-toolbar__items {
          display: block !important;
        }

        .ck-reset_all :not(.ck-reset_all-excluded *), .ck.ck-reset_all {
          border: none !important;
        }
      `}
      </style>

      {editorLoaded ? (
        <>
          <editorRef.current.CKEditor
            editor={editorRef.current.ClassicEditor}
            data={editorContent}
            config={{
              toolbar: {
                items: [
                  "undo",
                  "redo",
                  "|",
                  "bold",
                  "italic",
                  "|",
                  "link",
                  "unlink",
                  "|",
                  "bulletedList",
                  "numberedList",
                ],
                shouldNotGroupWhenFull: true,
              },
              link: {
                // Ajouter target="_blank"
                addTargetToExternalLinks: true,
                // Permettre les protocoles personnalisés
                defaultProtocol: 'https://',
                // Décorateurs pour personnaliser les liens
                decorators: {
                  openInNewTab: {
                    mode: 'manual',
                    label: 'Ouvrir dans un nouvel onglet',
                    attributes: {
                      target: '_blank',
                      rel: 'noopener noreferrer'
                    }
                  }
                }
              },
              placeholder: placeholder,
              keyboard: [
                { keystroke: "CTRL+B", command: "bold", context: "editing" },
                { keystroke: "CTRL+I", command: "italic", context: "editing" },
                { keystroke: "CTRL+K", command: "link", context: "editing" },
                {
                  keystroke: "CTRL+SHIFT+L",
                  command: "bulletedList",
                  context: "editing",
                },
                { keystroke: "CTRL+SHIFT+N", command: "numberedList" },
              ],
            }}
            onReady={(editor) => {
              editor.keystrokes.set("CTRL+B", "bold");
              editor.keystrokes.set("CTRL+I", "italic");
              editor.keystrokes.set("CTRL+K", "link");
              editor.keystrokes.set("CTRL+SHIFT+L", "bulletedList");
              editor.keystrokes.set("CTRL+SHIFT+N", "numberedList");
            }}
            onChange={handleEditorChange}
          />
        </>
      ) : (
        <p>Loading editor...</p>
      )}
    </>
  );
}

export default CustomEditor;