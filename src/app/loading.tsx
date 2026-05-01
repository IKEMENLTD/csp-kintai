export default function Loading() {
  return (
    <div className="space-y-6" aria-busy="true" aria-label="読み込み中">
      <div className="h-40 rounded-3xl skel" />
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {["a", "b", "c", "d"].map((k) => (
          <div key={`skel-${k}`} className="h-28 rounded-2xl skel" />
        ))}
      </div>
      <div className="grid lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 h-72 rounded-2xl skel" />
        <div className="h-72 rounded-2xl skel" />
      </div>
    </div>
  );
}
