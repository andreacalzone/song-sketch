export default function KeySelector({
  availableKeys,
  selectedKey,
  setSelectedKey,
}) {
  return (
    <div className="key-selector">
      <label htmlFor="key-select">Choose key:</label>

      <select
        id="key-select"
        value={selectedKey}
        onChange={(e) => setSelectedKey(e.target.value)}
      >
        <option value="">Select key</option>

        {availableKeys.map((key) => (
          <option key={key} value={key}>
            {key}
          </option>
        ))}
      </select>
    </div>
  );
}