import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { toast } from "sonner";
import { Pencil, Trash2, Plus, LogOut } from "lucide-react";
import { TABLES, type TableDef, type TableName } from "@/lib/admin-schemas";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin — Luxus Global" }, { name: "robots", content: "noindex" }] }),
  component: AdminPage,
});

type Row = Record<string, any> & { id: string };

function AdminPage() {
  const navigate = useNavigate();
  const [status, setStatus] = useState<"loading" | "unauthorized" | "ok">("loading");
  const [active, setActive] = useState<TableName>("packages");

  useEffect(() => {
    let mounted = true;
    (async () => {
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        if (mounted) navigate({ to: "/auth" });
        return;
      }
      const { data: roleRow } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", sess.session.user.id)
        .eq("role", "admin")
        .maybeSingle();
      if (!mounted) return;
      setStatus(roleRow ? "ok" : "unauthorized");
    })();
    return () => { mounted = false; };
  }, [navigate]);

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  }

  if (status === "loading") {
    return <div className="min-h-screen flex items-center justify-center text-muted-foreground">Loading…</div>;
  }

  if (status === "unauthorized") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background px-4">
        <Card className="max-w-md p-8 text-center">
          <h1 className="font-display text-xl font-semibold">Not authorized</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Your account is signed in but does not have the admin role. Ask an existing admin to grant you access.
          </p>
          <div className="mt-6 flex gap-2 justify-center">
            <Button variant="outline" onClick={signOut}>Sign out</Button>
            <Button asChild><Link to="/">Home</Link></Button>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-background">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <div className="text-xs uppercase tracking-[0.28em] text-gold">Luxus Global</div>
            <h1 className="font-display text-lg font-semibold">Admin panel</h1>
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" asChild><Link to="/">View site</Link></Button>
            <Button variant="outline" size="sm" onClick={signOut}><LogOut className="h-4 w-4 mr-1" />Sign out</Button>
          </div>
        </div>
      </header>
      <main className="max-w-7xl mx-auto px-4 py-6">
        <Tabs value={active} onValueChange={(v) => setActive(v as TableName)}>
          <TabsList>
            {TABLES.map((t) => (
              <TabsTrigger key={t.key} value={t.key}>{t.label}</TabsTrigger>
            ))}
          </TabsList>
          {TABLES.map((t) => (
            <TabsContent key={t.key} value={t.key} className="mt-4">
              <ResourceManager table={t} />
            </TabsContent>
          ))}
        </Tabs>
      </main>
    </div>
  );
}

function ResourceManager({ table }: { table: TableDef }) {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Row | null>(null);
  const [creating, setCreating] = useState(false);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  async function load() {
    setLoading(true);
    const { data, error } = await supabase
      .from(table.key)
      .select("*")
      .order(table.orderBy, { ascending: true });
    if (error) toast.error(error.message);
    setRows((data as Row[]) ?? []);
    setLoading(false);
  }

  useEffect(() => { load(); }, [table.key]);

  async function handleDelete() {
    if (!deletingId) return;
    const { error } = await supabase.from(table.key).delete().eq("id", deletingId);
    if (error) toast.error(error.message);
    else {
      toast.success(`${table.singular} deleted`);
      setRows((r) => r.filter((x) => x.id !== deletingId));
    }
    setDeletingId(null);
  }

  return (
    <Card className="p-4">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="font-display text-lg font-semibold">{table.label}</h2>
          <p className="text-xs text-muted-foreground">{rows.length} record{rows.length === 1 ? "" : "s"}</p>
        </div>
        <Button onClick={() => setCreating(true)}><Plus className="h-4 w-4 mr-1" />New {table.singular}</Button>
      </div>
      {loading ? (
        <div className="py-12 text-center text-sm text-muted-foreground">Loading…</div>
      ) : rows.length === 0 ? (
        <div className="py-12 text-center text-sm text-muted-foreground">No records yet.</div>
      ) : (
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                {table.listColumns.map((c) => (
                  <TableHead key={c.key}>{c.label}</TableHead>
                ))}
                <TableHead className="w-[100px] text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {rows.map((row) => (
                <TableRow key={row.id}>
                  {table.listColumns.map((c) => (
                    <TableCell key={c.key} className="max-w-xs truncate">{String(row[c.key] ?? "")}</TableCell>
                  ))}
                  <TableCell className="text-right">
                    <Button size="icon" variant="ghost" onClick={() => setEditing(row)}><Pencil className="h-4 w-4" /></Button>
                    <Button size="icon" variant="ghost" onClick={() => setDeletingId(row.id)}><Trash2 className="h-4 w-4" /></Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      )}

      {(editing || creating) && (
        <RecordDialog
          table={table}
          record={editing}
          onClose={() => { setEditing(null); setCreating(false); }}
          onSaved={(saved, wasEdit) => {
            setRows((r) => wasEdit ? r.map((x) => x.id === saved.id ? saved : x) : [...r, saved]);
            setEditing(null); setCreating(false);
          }}
        />
      )}

      <AlertDialog open={!!deletingId} onOpenChange={(o) => !o && setDeletingId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete {table.singular.toLowerCase()}?</AlertDialogTitle>
            <AlertDialogDescription>This cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}

function RecordDialog({
  table, record, onClose, onSaved,
}: {
  table: TableDef;
  record: Row | null;
  onClose: () => void;
  onSaved: (row: Row, wasEdit: boolean) => void;
}) {
  const isEdit = !!record;
  const initial = useMemo(() => {
    const base: Record<string, any> = {};
    for (const f of table.fields) {
      base[f.name] = record?.[f.name] ?? (f.type === "number" ? 0 : "");
    }
    return base;
  }, [record, table]);
  const [values, setValues] = useState<Record<string, any>>(initial);
  const [saving, setSaving] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    const payload: Record<string, any> = {};
    for (const f of table.fields) {
      let v = values[f.name];
      if (f.type === "number") v = v === "" || v === null ? null : Number(v);
      if (typeof v === "string" && v.trim() === "" && !f.required) v = null;
      payload[f.name] = v;
    }
    const client = supabase.from(table.key) as any;
    const q = isEdit
      ? client.update(payload).eq("id", record!.id).select().single()
      : client.insert(payload).select().single();
    const { data, error } = await q;
    setSaving(false);
    if (error) { toast.error(error.message); return; }
    toast.success(`${table.singular} ${isEdit ? "updated" : "created"}`);
    onSaved(data as Row, isEdit);
  }

  return (
    <Dialog open onOpenChange={(o) => !o && onClose()}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{isEdit ? `Edit ${table.singular}` : `New ${table.singular}`}</DialogTitle>
        </DialogHeader>
        <form onSubmit={submit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {table.fields.map((f) => (
              <div key={f.name} className={f.type === "textarea" ? "md:col-span-2 space-y-2" : "space-y-2"}>
                <Label htmlFor={f.name}>{f.label}{f.required && <span className="text-destructive"> *</span>}</Label>
                {f.type === "textarea" ? (
                  <Textarea
                    id={f.name}
                    value={values[f.name] ?? ""}
                    onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                    placeholder={f.placeholder}
                    required={f.required}
                    rows={4}
                  />
                ) : (
                  <Input
                    id={f.name}
                    type={f.type === "number" ? "number" : "text"}
                    value={values[f.name] ?? ""}
                    onChange={(e) => setValues((v) => ({ ...v, [f.name]: e.target.value }))}
                    placeholder={f.placeholder}
                    required={f.required}
                  />
                )}
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={saving}>{saving ? "Saving…" : "Save"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
