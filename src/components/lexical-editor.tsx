"use client";

import { AutoLinkNode, LinkNode } from "@lexical/link";
import { CodeNode } from "@lexical/code";
import { $generateHtmlFromNodes, $generateNodesFromDOM } from "@lexical/html";
import { ListItemNode, ListNode } from "@lexical/list";
import { CheckListPlugin } from "@lexical/react/LexicalCheckListPlugin";
import { LexicalComposer } from "@lexical/react/LexicalComposer";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { ContentEditable } from "@lexical/react/LexicalContentEditable";
import LexicalErrorBoundary from "@lexical/react/LexicalErrorBoundary";
import { HistoryPlugin } from "@lexical/react/LexicalHistoryPlugin";
import { HorizontalRuleNode } from "@lexical/react/LexicalHorizontalRuleNode";
import { LinkPlugin } from "@lexical/react/LexicalLinkPlugin";
import { ListPlugin } from "@lexical/react/LexicalListPlugin";
import { DEFAULT_TRANSFORMERS, MarkdownShortcutPlugin } from "@lexical/react/LexicalMarkdownShortcutPlugin";
import { OnChangePlugin } from "@lexical/react/LexicalOnChangePlugin";
import { RichTextPlugin } from "@lexical/react/LexicalRichTextPlugin";
import { TablePlugin } from "@lexical/react/LexicalTablePlugin";
import { HeadingNode, QuoteNode } from "@lexical/rich-text";
import { HIGHLIGHT } from "@lexical/markdown";
import { TableCellNode, TableNode, TableRowNode } from "@lexical/table";
import { $getNearestNodeOfType, mergeRegister } from "@lexical/utils";
import {
  $createNodeSelection,
  $createParagraphNode,
  $getNearestNodeFromDOMNode,
  $getRoot,
  $getSelection,
  $insertNodes,
  $isDecoratorNode,
  $isRangeSelection,
  $setSelection,
  CLICK_COMMAND,
  COMMAND_PRIORITY_HIGH,
  COMMAND_PRIORITY_LOW,
  INDENT_CONTENT_COMMAND,
  KEY_DOWN_COMMAND,
  KEY_TAB_COMMAND,
  OUTDENT_CONTENT_COMMAND,
  RootNode,
  type LexicalEditor as Editor,
} from "lexical";
import { useEffect } from "react";
import { $leaveBlock, ColumnNode, ColumnsNode, EmbedNode, html, ImageNode } from "./editor/nodes";
import { Toolbar } from "./editor/toolbar";

// These classes are saved inside each insight's HTML, so one that is dropped here also loses its style on the site.
const theme = {
  ltr: "text-left",
  rtl: "text-right",
  paragraph: "my-1",
  quote: "my-1 pl-4 border-l-4 border-gray-300",
  heading: {
    h1: "text-3xl font-bold my-2",
    h2: "text-2xl font-semibold my-2",
    h3: "text-xl font-semibold my-2",
    h4: "text-lg font-semibold my-2",
    h5: "text-base font-semibold my-2",
    h6: "text-sm font-semibold my-2",
  },
  list: {
    // The item that only wraps a nested list, so it shows no marker of its own.
    nested: {
      listitem: "list-none",
    },
    ol: "list-decimal list-inside",
    ul: "list-disc list-inside",
    listitem: "my-1",
  },
  link: "text-blue-500 hover:underline",
  text: {
    bold: "font-bold",
    italic: "italic",
    underline: "underline",
    strikethrough: "line-through",
    underlineStrikethrough: "underline line-through",
    code: "bg-[#EFEDEA] px-1 font-mono text-[0.9em]",
  },
  code: "block whitespace-pre-wrap bg-[#F2F1EF] p-4 font-mono text-sm text-ink",
  tableSelection: "[&_*::selection]:bg-transparent",
  blockCursor: "pointer-events-none absolute h-px w-5 animate-pulse bg-ink",
};

const nodes = [HeadingNode, QuoteNode, ListNode, ListItemNode, CodeNode, AutoLinkNode, LinkNode, HorizontalRuleNode, TableNode, TableRowNode, TableCellNode, ImageNode];
const siteOnlyNodes = [EmbedNode, ColumnsNode, ColumnNode];

// Highlighting is a choice of colours here, not Lexical's plain <mark>, which it would not read back.
const shortcuts = DEFAULT_TRANSFORMERS.filter((transformer) => transformer !== HIGHLIGHT);

function BehaviourPlugin() {
  const [editor] = useLexicalComposerContext();
  useEffect(
    () =>
      mergeRegister(
        // A picture, table, embed or columns at the very end would leave no line to carry on from.
        editor.registerNodeTransform(RootNode, (root) => {
          const last = root.getLastChild();
          if (!last || $isDecoratorNode(last) || last instanceof TableNode || last instanceof ColumnsNode) root.append($createParagraphNode());
        }),
        // Lexical deselects a picture on a second click, so a double click would leave nothing selected.
        editor.registerCommand(
          CLICK_COMMAND,
          (event) => {
            const block = $getNearestNodeFromDOMNode(event.target as Node);
            if (!$isDecoratorNode(block)) return false;
            const selection = $createNodeSelection();
            selection.add(block.getKey());
            $setSelection(selection);
            return true;
          },
          COMMAND_PRIORITY_HIGH,
        ),
        // With a picture selected, browsers type at the very top of the text. This starts a line under the picture instead.
        editor.registerCommand(
          KEY_DOWN_COMMAND,
          (event) => {
            const enter = event.key === "Enter";
            const typing = enter || (event.key.length === 1 && !event.metaKey && !event.ctrlKey);
            if (!typing || !$leaveBlock()) return false;
            if (enter) event.preventDefault();
            return enter;
          },
          COMMAND_PRIORITY_LOW,
        ),
        editor.registerCommand(
          KEY_TAB_COMMAND,
          (event) => {
            const selection = $getSelection();
            const item = $isRangeSelection(selection) && $getNearestNodeOfType(selection.anchor.getNode(), ListItemNode);
            // Tab moves on as usual outside lists and at either end of the range, so the keyboard never gets stuck.
            if (!item || (event.shiftKey ? item.getIndent() === 0 : item.getIndent() >= 3)) return false;
            event.preventDefault();
            return editor.dispatchCommand(event.shiftKey ? OUTDENT_CONTENT_COMMAND : INDENT_CONTENT_COMMAND, undefined);
          },
          COMMAND_PRIORITY_LOW,
        ),
      ),
    [editor],
  );
  return null;
}

function $load(editor: Editor, content: string) {
  // Clear the empty starting paragraph first, or every edit saves a blank line above the content.
  $getRoot().clear().select();
  $insertNodes($generateNodesFromDOM(editor, new DOMParser().parseFromString(content, "text/html")));
  // No caret yet: the page would scroll to it.
  $setSelection(null);
}

export function LexicalEditor({
  onChange,
  initialValue,
  placeholder = "Write your insight content here...",
  forEmail = false,
  id,
  "aria-label": ariaLabel,
  "aria-describedby": ariaDescribedBy,
  "aria-invalid": ariaInvalid,
}: {
  onChange: (html: string) => void;
  initialValue?: string | null;
  placeholder?: string;
  /** Leaves out what email programs can't show: videos, X posts, columns and checklists. */
  forEmail?: boolean;
} & Pick<React.AriaAttributes, "aria-label" | "aria-describedby" | "aria-invalid"> & { id?: string }) {
  const initialConfig = {
    namespace: "InsightEditor",
    theme,
    html,
    onError: (error: Error) => {
      console.error(error);
    },
    nodes: forEmail ? nodes : [...nodes, ...siteOnlyNodes],
    // Loading here rather than in an effect keeps it out of the undo history.
    editorState: initialValue ? (editor: Editor) => $load(editor, initialValue) : undefined,
  };

  return (
    <LexicalComposer initialConfig={initialConfig}>
      <div className="border border-[#8C8C8C] bg-white transition-[border-color,box-shadow] duration-150 focus-within:border-ink focus-within:ring-[3px] focus-within:ring-[#FF4820]/25 hover:border-ink">
        <Toolbar forEmail={forEmail} />
        <div className="relative">
          <RichTextPlugin
            contentEditable={
              <ContentEditable
                id={id}
                ariaLabel={ariaLabel}
                ariaDescribedBy={ariaDescribedBy}
                aria-invalid={ariaInvalid}
                ariaMultiline
                className="rich-text min-h-[320px] overflow-x-auto px-5 py-4 prose prose-sm max-w-none text-[15px] text-ink focus:outline-none"
              />
            }
            placeholder={
              <div className="pointer-events-none absolute left-5 top-4 text-[15px] text-[#6B6B70]">
                {placeholder}
              </div>
            }
            ErrorBoundary={LexicalErrorBoundary}
          />
        </div>
        <HistoryPlugin />
        <ListPlugin />
        {!forEmail && <CheckListPlugin />}
        <LinkPlugin validateUrl={(url) => /^https?:\/\/\S+$/.test(url)} />
        <TablePlugin hasCellBackgroundColor={false} />
        <MarkdownShortcutPlugin transformers={shortcuts} />
        <BehaviourPlugin />
        <OnChangePlugin ignoreSelectionChange onChange={(state, editor) => state.read(() => onChange($generateHtmlFromNodes(editor, null)))} />
      </div>
    </LexicalComposer>
  );
}
