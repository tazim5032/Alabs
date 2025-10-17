export default function Profile() {
  return (
    <div className="max-w-3xl mx-auto bg-white shadow-soft rounded-xl p-6">
      <h2 className="text-2xl font-semibold text-primary mb-4">My Profile</h2>
      <div className="space-y-2 text-gray-700">
        <p><strong>Name:</strong> Mohammad</p>
        <p><strong>Level:</strong> Book Philosopher 🧠</p>
        <p><strong>Total Reviews:</strong> 12</p>
      </div>
    </div>
  );
}
