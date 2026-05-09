export default function ResumeList({ resumes, selectedId, onSelect, onDelete }) {
  return (
    <div className="bg-white rounded-lg shadow mt-6 max-h-96 overflow-y-auto">
      <h3 className="text-lg font-semibold text-gray-900 p-4 border-b">Your Resumes</h3>
      
      {resumes.length === 0 ? (
        <p className="text-gray-500 p-4 text-center">No resumes uploaded yet</p>
      ) : (
        <ul className="divide-y">
          {resumes.map((resume) => (
            <li key={resume._id} className="p-4 hover:bg-gray-50 transition">
              <button
                onClick={() => onSelect(resume._id)}
                className={`w-full text-left mb-2 font-medium truncate ${
                  selectedId === resume._id
                    ? 'text-indigo-600'
                    : 'text-gray-900 hover:text-indigo-600'
                }`}
              >
                {resume.originalName}
              </button>
              
              <div className="flex items-center justify-between text-sm">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                  resume.status === 'completed'
                    ? 'bg-green-100 text-green-800'
                    : resume.status === 'analyzing'
                    ? 'bg-yellow-100 text-yellow-800'
                    : resume.status === 'failed'
                    ? 'bg-red-100 text-red-800'
                    : 'bg-gray-100 text-gray-800'
                }`}>
                  {resume.status}
                </span>
                
                <button
                  onClick={() => onDelete(resume._id)}
                  className="text-red-600 hover:text-red-700 text-xs font-medium"
                >
                  Delete
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
