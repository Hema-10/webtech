export default function ResumeDetail({ resume }) {
  if (!resume) return null

  const { analysis, status, originalName } = resume

  if (status === 'pending') {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <div className="inline-block animate-spin h-8 w-8 text-indigo-600 mb-4"></div>
        <p className="text-gray-600">Analyzing resume...</p>
      </div>
    )
  }

  if (status === 'analyzing') {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <div className="inline-block animate-spin h-8 w-8 text-indigo-600 mb-4"></div>
        <p className="text-gray-600">Still analyzing your resume...</p>
      </div>
    )
  }

  if (status === 'failed') {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-red-900 mb-2">Analysis Failed</h3>
        <p className="text-red-700">{resume.error || 'An error occurred while analyzing the resume'}</p>
      </div>
    )
  }

  if (!analysis) {
    return (
      <div className="bg-white rounded-lg shadow p-8 text-center">
        <p className="text-gray-500">No analysis data available</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{originalName}</h2>
        <p className="text-gray-600 mb-4">Analysis complete</p>
        
        {analysis.score && (
          <div className="mb-4">
            <div className="flex items-center justify-between mb-2">
              <span className="font-semibold text-gray-700">Resume Score</span>
              <span className="text-2xl font-bold text-indigo-600">{analysis.score}/100</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className="bg-indigo-600 h-3 rounded-full"
                style={{ width: `${analysis.score}%` }}
              ></div>
            </div>
          </div>
        )}
      </div>

      {analysis.summary && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Summary</h3>
          <p className="text-gray-700">{analysis.summary}</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {analysis.skills && analysis.skills.length > 0 && (
          <Section title="Skills" items={analysis.skills} />
        )}
        
        {analysis.strengths && analysis.strengths.length > 0 && (
          <Section title="Strengths" items={analysis.strengths} icon="✓" color="green" />
        )}
      </div>

      {analysis.experience && analysis.experience.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Experience</h3>
          <ul className="space-y-2">
            {analysis.experience.map((exp, idx) => (
              <li key={idx} className="text-gray-700 flex items-start">
                <span className="text-indigo-600 mr-3 mt-1">•</span>
                <span>{exp}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {analysis.education && analysis.education.length > 0 && (
        <div className="bg-white rounded-lg shadow p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Education</h3>
          <ul className="space-y-2">
            {analysis.education.map((edu, idx) => (
              <li key={idx} className="text-gray-700 flex items-start">
                <span className="text-indigo-600 mr-3 mt-1">•</span>
                <span>{edu}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {analysis.improvements && analysis.improvements.length > 0 && (
        <div className="bg-yellow-50 rounded-lg shadow p-6 border border-yellow-200">
          <h3 className="text-lg font-semibold text-yellow-900 mb-3">Areas for Improvement</h3>
          <ul className="space-y-2">
            {analysis.improvements.map((imp, idx) => (
              <li key={idx} className="text-yellow-800 flex items-start">
                <span className="text-yellow-600 mr-3 mt-1">!</span>
                <span>{imp}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {analysis.recommendations && analysis.recommendations.length > 0 && (
        <div className="bg-blue-50 rounded-lg shadow p-6 border border-blue-200">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">Recommendations</h3>
          <ul className="space-y-2">
            {analysis.recommendations.map((rec, idx) => (
              <li key={idx} className="text-blue-800 flex items-start">
                <span className="text-blue-600 mr-3 mt-1">→</span>
                <span>{rec}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}

function Section({ title, items, icon = "•", color = "indigo" }) {
  const colorClasses = {
    green: "text-green-600",
    yellow: "text-yellow-600",
    indigo: "text-indigo-600"
  }

  return (
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-3">{title}</h3>
      <ul className="space-y-2">
        {items.map((item, idx) => (
          <li key={idx} className="text-gray-700 flex items-start">
            <span className={`${colorClasses[color]} mr-3 mt-1 font-bold`}>{icon}</span>
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
