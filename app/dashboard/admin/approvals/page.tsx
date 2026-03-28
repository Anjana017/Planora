import { CheckCircle, XCircle } from "lucide-react";

export default function AdminApprovals() {
  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-lg font-semibold mb-4">Pending Approvals</h2>

      <div className="p-4 border rounded-lg flex justify-between items-center">
        <div>
          <p className="font-medium">Tech Meetup 2026</p>
          <p className="text-sm text-slate-500">Bangalore</p>
        </div>

        <div className="flex gap-2">
          <button className="p-2 bg-green-600 text-white rounded">
            <CheckCircle className="h-4 w-4" />
          </button>
          <button className="p-2 bg-red-600 text-white rounded">
            <XCircle className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
