"use client";

import { $createCodeNode } from "@lexical/code";
import { $createLinkNode, $isLinkNode, $toggleLink } from "@lexical/link";
import { INSERT_CHECK_LIST_COMMAND, INSERT_ORDERED_LIST_COMMAND, INSERT_UNORDERED_LIST_COMMAND, ListNode } from "@lexical/list";
import { useLexicalComposerContext } from "@lexical/react/LexicalComposerContext";
import { $createHorizontalRuleNode } from "@lexical/react/LexicalHorizontalRuleNode";
import { $createHeadingNode, $createQuoteNode, $isHeadingNode, type HeadingTagType } from "@lexical/rich-text";
import { $getSelectionStyleValueForProperty, $patchStyleText, $setBlocksType } from "@lexical/selection";
import {
  $createTableNodeWithDimensions,
  $deleteTableColumn__EXPERIMENTAL,
  $deleteTableRow__EXPERIMENTAL,
  $insertTableColumn__EXPERIMENTAL,
  $insertTableRow__EXPERIMENTAL,
  $isTableSelection,
  TableNode,
} from "@lexical/table";
import { $findMatchingParent, $getNearestNodeOfType, $insertNodeToNearestRoot, mergeRegister } from "@lexical/utils";
import {
  $createParagraphNode,
  $createTextNode,
  $getNodeByKey,
  $getRoot,
  $getSelection,
  $isElementNode,
  $isNodeSelection,
  $isParagraphNode,
  $isRangeSelection,
  $isTextNode,
  CAN_REDO_COMMAND,
  CAN_UNDO_COMMAND,
  COMMAND_PRIORITY_LOW,
  FORMAT_ELEMENT_COMMAND,
  FORMAT_TEXT_COMMAND,
  REDO_COMMAND,
  UNDO_COMMAND,
  type ElementFormatType,
  type ElementNode,
  type Klass,
  type LexicalNode,
  type TextFormatType,
} from "lexical";
import {
  AlignCenter,
  AlignJustify,
  AlignLeft,
  AlignRight,
  Baseline,
  Bold,
  ChevronDown,
  Columns2,
  Ellipsis,
  Highlighter,
  ImagePlus,
  Italic,
  Link2,
  Minus,
  Redo2,
  Strikethrough,
  Table,
  Underline,
  Undo2,
  Unlink,
  Youtube,
  type LucideIcon,
} from "lucide-react";
import { forwardRef, useEffect, useId, useState, type ComponentProps, type FormEvent, type ReactNode, type SVGProps } from "react";
import { button, errorText, field, fieldError, fieldLabel, fileField, iconButton } from "@/components/admin/ui";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { linkAddress } from "@/lib/article-html";
import { cn } from "@/lib/utils";
import { $leaveBlock, $unwrap, ColumnNode, ColumnsNode, EmbedNode, embeds, highlights, ImageNode, textColours, type Picture } from "./nodes";
import { uploadPicture } from "./upload-picture";

const textStyles = {
  paragraph: "Paragraph",
  h1: "Heading 1",
  h2: "Heading 2",
  h3: "Heading 3",
  h4: "Heading 4",
  h5: "Heading 5",
  h6: "Heading 6",
  quote: "Quote",
  bullet: "Bulleted list",
  number: "Numbered list",
  check: "Checklist",
  code: "Code block",
};
type TextStyle = keyof typeof textStyles;

const lists = { bullet: INSERT_UNORDERED_LIST_COMMAND, number: INSERT_ORDERED_LIST_COMMAND, check: INSERT_CHECK_LIST_COMMAND };

const mainFormats = [
  { format: "bold", label: "Bold", icon: Bold },
  { format: "italic", label: "Italic", icon: Italic },
  { format: "underline", label: "Underline", icon: Underline },
  { format: "strikethrough", label: "Strikethrough", icon: Strikethrough },
] as const;
const moreFormats = [
  { format: "superscript", label: "Superscript" },
  { format: "subscript", label: "Subscript" },
  { format: "code", label: "Code" },
] as const;

const cases = {
  UPPERCASE: (text: string) => text.toUpperCase(),
  lowercase: (text: string) => text.toLowerCase(),
  // A letter after an apostrophe is not a new word, so "Kenya's" keeps its small s.
  "Capitalise Each Word": (text: string) => text.replace(/(?<![\p{L}\p{N}'’])\p{L}/gu, (letter) => letter.toUpperCase()),
};

const alignments = {
  left: { label: "Left", icon: AlignLeft },
  center: { label: "Centre", icon: AlignCenter },
  right: { label: "Right", icon: AlignRight },
  justify: { label: "Justify", icon: AlignJustify },
};
type Alignment = keyof typeof alignments;

const XLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const embedForms = [
  {
    kind: "youtube",
    icon: Youtube,
    label: "YouTube video",
    hint: "Copy it from the address bar or the video's Share button.",
    error: "That is not the address of a YouTube video.",
  },
  { kind: "x", icon: XLogo, label: "X post", hint: "Open the post on its own page, then copy the address.", error: "That is not the address of an X post." },
] as const;

const tableTools = {
  "Row above": () => $insertTableRow__EXPERIMENTAL(false),
  "Row below": () => $insertTableRow__EXPERIMENTAL(true),
  "Column left": () => $insertTableColumn__EXPERIMENTAL(false),
  "Column right": () => $insertTableColumn__EXPERIMENTAL(true),
  "Delete row": $deleteTableRow__EXPERIMENTAL,
  "Delete column": $deleteTableColumn__EXPERIMENTAL,
  "Delete table": () => $around(TableNode)?.remove(),
};

/* --- Reading the selection -------------------------------------------------------------------- */

const nothing = {
  style: "paragraph" as TextStyle,
  formats: [] as TextFormatType[],
  align: "left" as Alignment,
  colour: "",
  highlight: "",
  link: "",
  hasText: false,
  inTable: false,
  inColumns: false,
  /** The selected picture, embed or divider, if one is. */
  block: null as { type: string; key: string; picture?: Picture } | null,
};

/** The closest block of a kind around both ends of the selection. */
function $around<T extends ElementNode>(kind: Klass<T>): T | null {
  const ends = $getSelection()?.getStartEndPoints();
  if (!ends) return null;
  const [from, to] = ends.map((end) => $getNearestNodeOfType(end.getNode(), kind));
  return from?.is(to) ? from : null;
}

function $describeSelection(): typeof nothing {
  const selection = $getSelection();
  if ($isNodeSelection(selection)) {
    const [node] = selection.getNodes();
    if (!node) return nothing;
    const align = node instanceof ImageNode ? ((node.getLatest().__format || "left") as Alignment) : "left";
    return { ...nothing, align, block: { type: node.getType(), key: node.getKey(), picture: node instanceof ImageNode ? node.getPicture() : undefined } };
  }
  const inTable = !!$around(TableNode);
  if (!$isRangeSelection(selection)) return { ...nothing, inTable, hasText: $isTableSelection(selection) };

  const anchor = selection.anchor.getNode();
  const block = $findMatchingParent(anchor, (node) => $isElementNode(node) && !node.isInline()) as ElementNode | null;
  const style = $getNearestNodeOfType(anchor, ListNode)?.getListType() ?? ($isHeadingNode(block) ? block.getTag() : block?.getType()) ?? "";
  const align = block?.getFormatType() ?? "";
  return {
    style: style in textStyles ? (style as TextStyle) : "paragraph",
    formats: [...mainFormats, ...moreFormats].map(({ format }) => format).filter((format) => selection.hasFormat(format)),
    align: align in alignments ? (align as Alignment) : "left",
    colour: $getSelectionStyleValueForProperty(selection, "color"),
    highlight: $getSelectionStyleValueForProperty(selection, "background-color"),
    link: ($findMatchingParent(anchor, $isLinkNode) as ReturnType<typeof $createLinkNode> | null)?.getURL() ?? "",
    hasText: !selection.isCollapsed(),
    inTable,
    inColumns: !!$around(ColumnsNode),
    block: null,
  };
}

/** Puts a block at the caret, taking the place of a blank line. */
function $insertBlock(block: LexicalNode) {
  if (!$leaveBlock() && !$getSelection()) $getRoot().selectEnd();
  $insertNodeToNearestRoot(block);
  const before = block.getPreviousSibling();
  if ($isParagraphNode(before) && before.isEmpty()) before.remove();
}

/* --- Controls --------------------------------------------------------------------------------- */

type Icon = LucideIcon | typeof XLogo;

const Tool = forwardRef<HTMLButtonElement, ComponentProps<"button"> & { icon: Icon; label: string; pressed?: boolean; menu?: boolean }>(
  ({ icon: Icon, label, pressed, menu, className, ...props }, ref) => (
    <button
      ref={ref}
      type="button"
      aria-label={label}
      aria-pressed={pressed}
      title={label}
      // Keeps the caret where it is in the text.
      onMouseDown={(e) => e.preventDefault()}
      className={cn(
        iconButton,
        "disabled:pointer-events-none disabled:opacity-40 [&_svg]:size-4 [@media(pointer:coarse)]:size-11",
        menu && "w-12 gap-0.5",
        pressed ? "bg-ink text-white hover:bg-ink hover:text-white" : "text-body-2 hover:bg-[#EFEDEA] data-[state=open]:bg-[#EFEDEA]",
        className,
      )}
      {...props}
    >
      <Icon aria-hidden />
      {menu && <ChevronDown aria-hidden className="!size-3" />}
    </button>
  ),
);
Tool.displayName = "Tool";

const Gap = () => <span aria-hidden className="mx-1 h-5 w-px shrink-0 bg-chip" />;

/** Back to the text once a menu or form closes, unless the person clicked into another field. */
function useBackToText() {
  const [editor] = useLexicalComposerContext();
  return (event: Event) => {
    event.preventDefault();
    const unfocused = () => document.activeElement === document.body;
    if (!unfocused()) return;
    editor.focus(() => {
      if (!unfocused()) return;
      // Lexical takes the focus back for selected text only. For a selected picture it is done here, without the caret the browser adds.
      editor.getRootElement()?.focus({ preventScroll: true });
      window.getSelection()?.removeAllRanges();
    });
  };
}

function Menu({ children, ...tool }: { icon: Icon; label: string; disabled?: boolean; children: ReactNode }) {
  return (
    <DropdownMenu modal={false}>
      <DropdownMenuTrigger asChild>
        <Tool menu {...tool} />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" onCloseAutoFocus={useBackToText()} className="min-w-44 rounded-none border-line">
        {children}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}

/** A button that opens a short form. `onSubmit` throws an Error to say what is wrong. */
function FormPopover({ trigger, submitLabel, onSubmit, children }: { trigger: ReactNode; submitLabel: string; onSubmit: (data: FormData) => Promise<void> | void; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    // React passes this up to the insight's own form, which would save the insight.
    e.preventDefault();
    e.stopPropagation();
    setBusy(true);
    setError("");
    try {
      await onSubmit(new FormData(e.currentTarget));
      setOpen(false);
    } catch (err) {
      setError(errorText(err));
    } finally {
      setBusy(false);
    }
  };

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        setError("");
      }}
    >
      <PopoverTrigger asChild>{trigger}</PopoverTrigger>
      <PopoverContent align="start" collisionPadding={12} onCloseAutoFocus={useBackToText()} className="w-[min(22rem,calc(100vw-1.5rem))] rounded-none border-line p-5">
        <form onSubmit={submit} className="space-y-4">
          {children}
          {error && (
            <p role="alert" className={fieldError}>
              {error}
            </p>
          )}
          <button type="submit" disabled={busy} className={button({ size: "sm" })}>
            {busy ? "Working…" : submitLabel}
          </button>
        </form>
      </PopoverContent>
    </Popover>
  );
}

function Field({ label, hint, className = field, ...input }: ComponentProps<"input"> & { label: string; hint?: string }) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className={fieldLabel}>
        {label}
      </label>
      <input id={id} aria-describedby={hint && `${id}-hint`} className={className} {...input} />
      {hint && (
        <p id={`${id}-hint`} className="mt-1.5 text-[12.5px] leading-snug text-body-3">
          {hint}
        </p>
      )}
    </div>
  );
}

const typed = (data: FormData, name: string) => String(data.get(name) ?? "").trim();

/* --- Toolbar ---------------------------------------------------------------------------------- */

export function Toolbar({ forEmail }: { forEmail: boolean }) {
  const [editor] = useLexicalComposerContext();
  const backToText = useBackToText();
  const [at, setAt] = useState(nothing);
  const [canUndo, setCanUndo] = useState(false);
  const [canRedo, setCanRedo] = useState(false);

  useEffect(
    () =>
      mergeRegister(
        editor.registerUpdateListener(({ editorState }) =>
          editorState.read(() => {
            const now = $describeSelection();
            // Most keystrokes change nothing here, so the toolbar can skip them.
            setAt((before) => (JSON.stringify(before) === JSON.stringify(now) ? before : now));
          }),
        ),
        editor.registerCommand(CAN_UNDO_COMMAND, (can) => (setCanUndo(can), false), COMMAND_PRIORITY_LOW),
        editor.registerCommand(CAN_REDO_COMMAND, (can) => (setCanRedo(can), false), COMMAND_PRIORITY_LOW),
      ),
    [editor],
  );

  const setTextStyle = (style: string) => {
    if (style in lists) return editor.dispatchCommand(lists[style as keyof typeof lists], undefined);
    editor.update(() =>
      $setBlocksType($getSelection(), () => {
        if (style === "paragraph") return $createParagraphNode();
        if (style === "quote") return $createQuoteNode();
        if (style === "code") return $createCodeNode();
        return $createHeadingNode(style as HeadingTagType);
      }),
    );
  };

  const setColour = (property: "color" | "background-color") => (value: string) =>
    editor.update(() => {
      const selection = $getSelection();
      if (selection) $patchStyleText(selection, { [property]: value || null });
    });

  /** Runs on each run of selected text. */
  const changeText = (change: (node: ReturnType<typeof $createTextNode>) => void) =>
    editor.update(() => {
      const selection = $getSelection();
      if ($isRangeSelection(selection)) selection.extract().filter($isTextNode).forEach(change);
    });

  const saveLink = (data: FormData) => {
    const address = linkAddress(typed(data, "address"));
    if (!address) throw new Error("Enter a full address, such as credence.africa/events or info@credence.africa.");
    editor.update(() => {
      const selection = $getSelection() ?? $getRoot().selectEnd();
      if (at.link || !$isRangeSelection(selection) || !selection.isCollapsed()) return $toggleLink(address);
      // With no text selected there is nothing to link, so the address becomes the text.
      selection.insertNodes([$createLinkNode(address, { rel: "noreferrer" }).append($createTextNode(typed(data, "address")))]);
    });
  };

  const savePicture = async (data: FormData) => {
    const editing = at.block;
    const file = data.get("file") as File;
    const stored = file.size ? await uploadPicture(file) : editing!.picture!;
    const picture = { ...stored, alt: typed(data, "alt"), caption: typed(data, "caption") };
    editor.update(() => {
      if (!editing?.picture) return $insertBlock(new ImageNode(picture));
      const node = $getNodeByKey(editing.key);
      if (node instanceof ImageNode) node.setPicture(picture);
    });
  };

  const insertTable = (data: FormData) =>
    editor.update(() => {
      const table = $createTableNodeWithDimensions(Number(data.get("rows")), Number(data.get("columns")), { rows: true, columns: false });
      $insertBlock(table);
      table.selectStart();
    });

  const insertColumns = (count: number) =>
    editor.update(() => {
      const columns = new ColumnsNode();
      for (let i = 0; i < count; i++) columns.append(new ColumnNode().append($createParagraphNode()));
      $insertBlock(columns);
      columns.selectStart();
    });

  const removeBlock = () =>
    editor.update(() => {
      const node = $getNodeByKey(at.block!.key);
      node?.selectNext();
      node?.remove();
    });

  const pictureForm = (trigger: ReactNode) => (
    <FormPopover trigger={trigger} submitLabel={at.block?.picture ? "Save picture" : "Add picture"} onSubmit={savePicture}>
      <Field
        label={at.block?.picture ? "Replace the file" : "File"}
        name="file"
        type="file"
        accept="image/jpeg,image/png,image/webp,image/gif"
        required={!at.block?.picture}
        className={fileField}
      />
      <Field label="Description" name="alt" required defaultValue={at.block?.picture?.alt} hint="What the picture shows, for readers who can't see it." />
      <Field label="Caption (optional)" name="caption" defaultValue={at.block?.picture?.caption} hint="Appears under the picture." />
    </FormPopover>
  );

  const small = cn(button({ variant: "quiet", size: "sm" }), "px-2.5");
  const styles = Object.entries(textStyles).filter(([style]) => !(forEmail && style === "check"));

  return (
    // Below 1024px the admin's own top bar is stuck above it.
    <div className="sticky top-14 z-20 border-b border-line bg-[#FAFAF9] lg:top-0">
      <div role="group" aria-label="Formatting" className="no-scrollbar flex items-center gap-0.5 overflow-x-auto p-1.5 sm:flex-wrap">
        <Tool icon={Undo2} label="Undo" disabled={!canUndo} onClick={() => editor.dispatchCommand(UNDO_COMMAND, undefined)} />
        <Tool icon={Redo2} label="Redo" disabled={!canRedo} onClick={() => editor.dispatchCommand(REDO_COMMAND, undefined)} />
        <Gap />
        <Select value={at.style} onValueChange={setTextStyle} disabled={!!at.block}>
          <SelectTrigger aria-label="Text style" className="h-9 w-[142px] shrink-0 rounded-full border-0 bg-transparent text-[13px] text-ink hover:bg-[#EFEDEA] focus:ring-primary focus:ring-offset-0">
            <SelectValue />
          </SelectTrigger>
          <SelectContent onCloseAutoFocus={backToText} className="max-h-[--radix-select-content-available-height] rounded-none border-line">
            {styles.map(([style, label]) => (
              <SelectItem key={style} value={style}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Gap />
        {mainFormats.map(({ format, label, icon }) => (
          <Tool key={format} icon={icon} label={label} pressed={at.formats.includes(format)} disabled={!!at.block} onClick={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, format)} />
        ))}
        <Menu icon={Ellipsis} label="More formatting" disabled={!!at.block}>
          {moreFormats.map(({ format, label }) => (
            <DropdownMenuCheckboxItem key={format} checked={at.formats.includes(format)} onCheckedChange={() => editor.dispatchCommand(FORMAT_TEXT_COMMAND, format)}>
              {label}
            </DropdownMenuCheckboxItem>
          ))}
          <DropdownMenuSeparator />
          {Object.entries(cases).map(([label, change]) => (
            <DropdownMenuItem key={label} inset disabled={!at.hasText} onSelect={() => changeText((node) => node.setTextContent(change(node.getTextContent())))}>
              {label}
            </DropdownMenuItem>
          ))}
          <DropdownMenuSeparator />
          <DropdownMenuItem inset disabled={!at.hasText} onSelect={() => changeText((node) => node.setFormat(0).setStyle(""))}>
            Clear formatting
          </DropdownMenuItem>
        </Menu>
        {(
          [
            ["Text colour", Baseline, { Default: "", ...textColours }, at.colour, setColour("color")],
            ["Highlight", Highlighter, { None: "", ...highlights }, at.highlight, setColour("background-color")],
          ] as const
        ).map(([label, icon, palette, value, onChange]) => (
          <Menu key={label} icon={icon} label={label} disabled={!!at.block}>
            <DropdownMenuRadioGroup value={value} onValueChange={onChange}>
              {Object.entries(palette).map(([name, colour]) => (
                <DropdownMenuRadioItem key={name} value={colour}>
                  <span aria-hidden className="mr-2.5 size-4 border border-chip" style={{ backgroundColor: colour }} />
                  {name}
                </DropdownMenuRadioItem>
              ))}
            </DropdownMenuRadioGroup>
          </Menu>
        ))}
        <Menu icon={alignments[at.align].icon} label={`Align: ${alignments[at.align].label}`} disabled={!!at.block && !at.block.picture}>
          <DropdownMenuRadioGroup value={at.align} onValueChange={(align) => editor.dispatchCommand(FORMAT_ELEMENT_COMMAND, align as ElementFormatType)}>
            {Object.entries(alignments).map(([align, { label, icon: Icon }]) => (
              <DropdownMenuRadioItem key={align} value={align} className="gap-2.5">
                <Icon aria-hidden className="size-4" />
                {label}
              </DropdownMenuRadioItem>
            ))}
          </DropdownMenuRadioGroup>
        </Menu>
        <Gap />
        <div className="flex shrink-0 items-center gap-0.5">
          <FormPopover trigger={<Tool icon={Link2} label="Link" pressed={!!at.link} disabled={!!at.block} />} submitLabel={at.link ? "Save link" : "Add link"} onSubmit={saveLink}>
            <Field label="Address" name="address" required autoComplete="off" defaultValue={at.link} placeholder="credence.africa/events" hint="A web page or an email address." />
          </FormPopover>
          <Tool icon={Unlink} label="Remove link" disabled={!at.link} onClick={() => editor.update(() => $toggleLink(null))} />
          {pictureForm(<Tool icon={ImagePlus} label="Picture" disabled={!!at.block?.picture} />)}
          <FormPopover trigger={<Tool icon={Table} label="Table" disabled={at.inTable} />} submitLabel="Add table" onSubmit={insertTable}>
            <div className="grid grid-cols-2 gap-4">
              <Field label="Rows" name="rows" type="number" required min={1} max={50} defaultValue={3} />
              <Field label="Columns" name="columns" type="number" required min={1} max={8} defaultValue={3} />
            </div>
            <p className="text-[12.5px] leading-snug text-body-3">The first row holds the headings.</p>
          </FormPopover>
          <Tool icon={Minus} label="Divider" onClick={() => editor.update(() => $insertBlock($createHorizontalRuleNode()))} />
          {!forEmail && (
            <>
              {embedForms.map(({ kind, icon, label, hint, error }) => (
                <FormPopover
                  key={kind}
                  trigger={<Tool icon={icon} label={label} />}
                  submitLabel={`Add ${label}`}
                  onSubmit={(data) => {
                    const id = embeds[kind].id(typed(data, "address"));
                    if (!id) throw new Error(error);
                    editor.update(() => $insertBlock(new EmbedNode(kind, id)));
                  }}
                >
                  <Field label="Address" name="address" required autoComplete="off" hint={hint} />
                </FormPopover>
              ))}
              <Menu icon={Columns2} label="Columns" disabled={at.inColumns || at.inTable}>
                <DropdownMenuItem onSelect={() => insertColumns(2)}>Two columns</DropdownMenuItem>
                <DropdownMenuItem onSelect={() => insertColumns(3)}>Three columns</DropdownMenuItem>
              </Menu>
            </>
          )}
        </div>
      </div>

      {(at.inTable || at.inColumns || at.block) && (
        <div role="group" aria-label="Selected block" className="no-scrollbar flex items-center overflow-x-auto border-t border-line-soft px-1.5 py-1 sm:flex-wrap">
          {at.inTable &&
            Object.entries(tableTools).map(([label, change]) => (
              <button key={label} type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => editor.update(() => void change())} className={small}>
                {label}
              </button>
            ))}
          {at.inColumns && (
            <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => editor.update(() => $around(ColumnsNode)?.getChildren<ColumnNode>().forEach($unwrap))} className={small}>
              Turn columns into plain text
            </button>
          )}
          {at.block?.picture &&
            pictureForm(
              <button type="button" className={small}>
                Edit picture
              </button>,
            )}
          {at.block && (
            <button type="button" onClick={removeBlock} className={small}>
              Remove
            </button>
          )}
        </div>
      )}
    </div>
  );
}
