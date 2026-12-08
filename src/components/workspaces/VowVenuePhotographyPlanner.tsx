import { useMemo, useState, type FormEvent } from "react";

type PlanningItem = {
  id: number;
  label: string;
  completed: boolean;
};

const initialItems: PlanningItem[] = ["Prepare photography checklist","Review requested photo groups","Organize important moments","Coordinate photography schedule"].map((label, index) => ({
  id: index + 1,
  label,
  completed: false,
}));

export default function VowVenuePhotographyPlanner() {
  const [items, setItems] = useState(initialItems);
  const [search, setSearch] = useState("");
  const [newItem, setNewItem] = useState("");
  const [showCompleted, setShowCompleted] = useState(true);
  const [notice, setNotice] = useState("");

  const completedCount = items.filter((item) => item.completed).length;
  const progress = items.length
    ? Math.round((completedCount / items.length) * 100)
    : 0;

  const visibleItems = useMemo(() => {
    const query = search.trim().toLowerCase();

    return items.filter((item) => {
      const matchesSearch = item.label.toLowerCase().includes(query);
      const matchesVisibility = showCompleted || !item.completed;
      return matchesSearch && matchesVisibility;
    });
  }, [items, search, showCompleted]);

  function toggleItem(id: number) {
    setItems((current) =>
      current.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
    setNotice("Planning item updated.");
  }

  function addItem(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const label = newItem.trim();

    if (!label) {
      setNotice("Enter a task description first.");
      return;
    }

    setItems((current) => [
      ...current,
      {
        id: Math.max(0, ...current.map((item) => item.id)) + 1,
        label,
        completed: false,
      },
    ]);
    setNewItem("");
    setNotice("New planning item added.");
  }

  return (
    <main style={styles.page}>
      <header style={styles.header}>
        <div>
          <p style={styles.eyebrow}>VOWVENUE PLANNING WORKSPACE</p>
          <h1 style={styles.heading}>Photography Planning Workspace</h1>
          <p style={styles.description}>Organize photography requirements and shot planning.</p>
        </div>
        <span style={styles.tag}>Planning module</span>
      </header>

      <section style={styles.summary} aria-label="Planning progress">
        <div>
          <span style={styles.metric}>{items.length}</span>
          <span style={styles.metricLabel}>Total items</span>
        </div>
        <div>
          <span style={styles.metric}>{completedCount}</span>
          <span style={styles.metricLabel}>Completed</span>
        </div>
        <div>
          <span style={styles.metric}>{items.length - completedCount}</span>
          <span style={styles.metricLabel}>Remaining</span>
        </div>
        <div>
          <span style={styles.metric}>{progress}%</span>
          <span style={styles.metricLabel}>Progress</span>
        </div>
      </section>

      <section style={styles.panel}>
        <div style={styles.progressTrack}>
          <div style={{ ...styles.progressFill, width: `${progress}%` }} />
        </div>

        <div style={styles.toolbar}>
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search planning items..."
            aria-label="Search planning items"
            style={styles.input}
          />
          <label style={styles.checkboxLabel}>
            <input
              type="checkbox"
              checked={showCompleted}
              onChange={(event) => setShowCompleted(event.target.checked)}
            />
            Show completed
          </label>
        </div>

        <ul style={styles.list}>
          {visibleItems.map((item) => (
            <li key={item.id} style={styles.listItem}>
              <label style={styles.itemLabel}>
                <input
                  type="checkbox"
                  checked={item.completed}
                  onChange={() => toggleItem(item.id)}
                />
                <span
                  style={{
                    ...styles.itemText,
                    ...(item.completed ? styles.completed : {}),
                  }}
                >
                  {item.label}
                </span>
              </label>
              <span style={item.completed ? styles.done : styles.pending}>
                {item.completed ? "Completed" : "Pending"}
              </span>
            </li>
          ))}
          {visibleItems.length === 0 && (
            <li style={styles.empty}>No matching planning items.</li>
          )}
        </ul>
      </section>

      <section style={styles.panel}>
        <h2 style={styles.subheading}>Add a planning item</h2>
        <form onSubmit={addItem} style={styles.addForm}>
          <input
            value={newItem}
            onChange={(event) => setNewItem(event.target.value)}
            placeholder="Describe a new planning item..."
            aria-label="New planning item"
            style={styles.input}
          />
          <button type="submit" style={styles.button}>
            Add item
          </button>
        </form>
        {notice && (
          <p role="status" aria-live="polite" style={styles.notice}>
            {notice}
          </p>
        )}
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    display: "grid",
    gap: 20,
    padding: 24,
    color: "#332b35",
    fontFamily: "Arial, sans-serif",
  },
  header: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 14,
  },
  eyebrow: {
    color: "#a45d79",
    fontSize: 11,
    fontWeight: 700,
    letterSpacing: 1.5,
  },
  heading: { fontSize: 27, margin: "7px 0" },
  description: { color: "#786d78", lineHeight: 1.6, margin: 0 },
  tag: {
    borderRadius: 20,
    padding: "8px 13px",
    background: "#f8eaf0",
    color: "#914766",
    fontSize: 12,
    fontWeight: 700,
  },
  summary: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
    gap: 12,
  },
  metric: { display: "block", fontSize: 25, fontWeight: 700, color: "#914766" },
  metricLabel: { display: "block", fontSize: 12, color: "#786d78", marginTop: 5 },
  panel: {
    background: "#fff",
    border: "1px solid #eadfe5",
    borderRadius: 13,
    padding: 19,
    minWidth: 0,
  },
  progressTrack: {
    height: 8,
    background: "#f3e9ee",
    borderRadius: 10,
    overflow: "hidden",
  },
  progressFill: {
    height: "100%",
    background: "#ad6b88",
    borderRadius: 10,
    transition: "width 180ms ease",
  },
  toolbar: {
    display: "flex",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    margin: "18px 0",
  },
  input: {
    minWidth: 0,
    flex: "1 1 220px",
    padding: "11px 12px",
    border: "1px solid #ded2da",
    borderRadius: 8,
    background: "#fff",
    color: "#332b35",
  },
  checkboxLabel: {
    display: "flex",
    alignItems: "center",
    gap: 7,
    color: "#786d78",
    fontSize: 13,
  },
  list: { listStyle: "none", padding: 0, margin: 0 },
  listItem: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 10,
    padding: "13px 3px",
    borderBottom: "1px solid #f0e8ed",
  },
  itemLabel: {
    display: "flex",
    alignItems: "center",
    gap: 10,
    flex: "1 1 200px",
  },
  itemText: { fontSize: 14 },
  completed: { textDecoration: "line-through", color: "#9b9099" },
  done: { color: "#287a5b", fontSize: 12, fontWeight: 700 },
  pending: { color: "#a45d79", fontSize: 12, fontWeight: 700 },
  empty: { padding: 22, textAlign: "center", color: "#786d78" },
  subheading: { margin: "0 0 14px", fontSize: 17 },
  addForm: { display: "flex", flexWrap: "wrap", gap: 10 },
  button: {
    border: 0,
    borderRadius: 8,
    padding: "11px 17px",
    background: "#914766",
    color: "#fff",
    fontWeight: 700,
    cursor: "pointer",
  },
  notice: { color: "#287a5b", fontSize: 13, marginBottom: 0 },
};
