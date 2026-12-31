"use client";

import React, { useState } from "react";
import { Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Form, FormActions, FormField } from "@/components/ui/form";
import { toast } from "sonner";

function CodeBlock({ code }: { code: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    toast.success("Code copied to clipboard");
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative rounded-lg border bg-muted/50 p-4 font-mono text-sm">
      <div className="absolute right-4 top-4">
        <button
          type="button"
          onClick={onCopy}
          aria-label={copied ? "Code copied to clipboard" : "Copy code"}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer"
        >
          {copied ? <Check className="h-4 w-4 text-emerald-500" /> : <Copy className="h-4 w-4" />}
        </button>
      </div>
      <pre className="overflow-x-auto">
        <code className="text-foreground/80">{code}</code>
      </pre>
    </div>
  );
}

const usageCode = `import { Form, FormActions, FormField, FormMessage } from "@/components/ui/form";`;

const previewCode = `"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Form, FormActions, FormField } from "@/components/ui/form";

export function FormDemo() {
  const [error, setError] = useState<string>();

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(values) => {
        if (String(values.username).length < 3) {
          setError("Use at least 3 characters.");
          return;
        }
        setError(undefined);
        console.log(values);
      }}
    >
      <FormField
        name="username"
        label="Username"
        placeholder="johndoe"
        description="Shown on your public profile."
        error={error}
        required
      />
      <FormField name="email" label="Email" type="email" placeholder="john@example.com" required />
      <FormActions>
        <Button type="submit" size="sm">Create account</Button>
      </FormActions>
    </Form>
  );
}`;

function FormDemo() {
  const [error, setError] = useState<string>();

  return (
    <Form
      className="w-full max-w-sm"
      onSubmit={(values) => {
        if (String(values.username).length < 3) {
          setError("Use at least 3 characters.");
          return;
        }
        setError(undefined);
        toast.success(`Account created for ${values.username}`);
      }}
    >
      <FormField
        name="username"
        label="Username"
        placeholder="johndoe"
        description="Shown on your public profile."
        error={error}
        required
      />
      <FormField name="email" label="Email" type="email" placeholder="john@example.com" required />
      <FormActions>
        <Button type="submit" size="sm">Create account</Button>
      </FormActions>
    </Form>
  );
}

export default function FormDocPage() {
  const [tab, setTab] = useState<"preview" | "code">("preview");
  const [copiedMarkdown, setCopiedMarkdown] = useState(false);

  const copyMarkdown = () => {
    navigator.clipboard.writeText(`# Form\n\nAccessible form container with validation handling.\n\n\`\`\`tsx\n${usageCode}\n\`\`\``);
    setCopiedMarkdown(true);
    toast.success("Markdown copied to clipboard");
    setTimeout(() => setCopiedMarkdown(false), 2000);
  };

  return (
    <div className="mx-auto w-full min-w-0 max-w-3xl space-y-10 pb-16">
      <div className="space-y-4">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tight">Form</h1>
          <p className="text-lg text-muted-foreground">
            Accessible form container with validation handling.
          </p>
        </div>

        <div className="flex items-center gap-2 pt-2">
          <button
            onClick={copyMarkdown}
            className="inline-flex items-center gap-1.5 rounded-md border bg-background px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted transition-colors cursor-pointer"
          >
            {copiedMarkdown ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            Copy Markdown
          </button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b">
          <button
            onClick={() => setTab("preview")}
            className={`pb-2 text-sm font-semibold border-b-2 cursor-pointer transition-colors ${
              tab === "preview" ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Preview
          </button>
          <button
            onClick={() => setTab("code")}
            className={`pb-2 text-sm font-semibold border-b-2 cursor-pointer transition-colors ${
              tab === "code" ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"
            }`}
          >
            Code
          </button>
        </div>

        {tab === "preview" ? (
          <div className="flex min-h-[350px] w-full items-center justify-center p-10 border rounded-2xl bg-background/50 shadow-xs">
            <FormDemo />
          </div>
        ) : (
          <CodeBlock code={previewCode} />
        )}
      </div>

      <div className="space-y-4">
        <h2 id="installation" className="text-2xl font-bold tracking-tight">Installation</h2>
        <div className="relative rounded-lg border bg-muted/50 p-4 font-mono text-sm">
          <code>npx @alvinahmad/ui add form</code>
        </div>
      </div>

      <div className="space-y-4">
        <h2 id="usage" className="text-2xl font-bold tracking-tight">Usage</h2>
        <CodeBlock code={usageCode} />
      </div>

      <div className="space-y-6">
        <h2 id="api-reference" className="text-2xl font-bold tracking-tight">API Reference</h2>
        <div className="space-y-2">
          <h3 id="form" className="text-lg font-semibold">Form</h3>
          <p className="text-sm text-muted-foreground">Runs the browser&apos;s own validation on submit. When every field is valid, onSubmit receives the values as an object, then the event.</p>
        </div>

        <div className="space-y-2">
          <h3 id="formfield" className="text-lg font-semibold">FormField</h3>
          <p className="text-sm text-muted-foreground">Label, input, help text, and error in one. Takes name, label, description, error, and any input attribute. Setting error marks the input as invalid and announces the message.</p>
        </div>

        <div className="space-y-2">
          <h3 id="formmessage" className="text-lg font-semibold">FormMessage</h3>
          <p className="text-sm text-muted-foreground">Error text for the whole form, such as a failed request. Renders nothing when empty.</p>
        </div>

        <div className="space-y-2">
          <h3 id="formactions" className="text-lg font-semibold">FormActions</h3>
          <p className="text-sm text-muted-foreground">Right-aligned row for the submit and cancel buttons.</p>
        </div>
      </div>
    </div>
  );
}
