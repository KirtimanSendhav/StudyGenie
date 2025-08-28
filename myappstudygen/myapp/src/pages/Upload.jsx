// Simple icons
const Icons = {
  Upload: () => (
    <svg className="h-16 w-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
    </svg>
  ),
  FileText: () => (
    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
    </svg>
  ),
  Camera: () => (
    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
    </svg>
  ),
  Mic: () => (
    <svg className="h-8 w-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
    </svg>
  )
};

let handleSubmit=(event)=>{
  event.preventDefault();
  alert("File Uploaded Successfully");
  event.target.reset();
}

export default function Upload() {
  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900">Upload Study Material</h1>
        <p className="text-gray-600 mt-2">
          Transform your books, PDFs, and notes into interactive learning experiences
        </p>
      </div>

      <div className="max-w-4xl mx-auto">
        <div className="border-dashed border-2 border-gray-300 bg-gray-50 rounded-lg">
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <div className="text-gray-400 mb-4">
              <Icons.Upload />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Drop your files here</h3>
            <p className="text-gray-600 mb-6">
              Supports PDFs, images, text files, and more
            </p>
            
            <form onSubmit={handleSubmit}>
            <input type="file" className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"/><br/><br/>
            <input type="submit" value={"Upload File"} className="btn btn-primary"/>
            </form>
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-3 mt-8">
          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="text-blue-600 mb-2">
              <Icons.FileText />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">PDF Documents</h3>
            <p className="text-gray-600 text-sm">
              Upload textbooks, research papers, and study guides
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="text-green-600 mb-2">
              <Icons.Camera />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Handwritten Notes</h3>
            <p className="text-gray-600 text-sm">
              Take photos of your handwritten notes for OCR processing
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <div className="text-purple-600 mb-2">
              <Icons.Mic />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Audio Lectures</h3>
            <p className="text-gray-600 text-sm">
              Upload recorded lectures for transcription and analysis
            </p>
          </div>
        </div>

        <div className="text-center mt-8 p-6 bg-blue-50 rounded-lg">
          <p className="text-sm text-gray-600">
            💡 This page is a placeholder. Continue prompting to fill in the upload functionality and processing workflow.
          </p>
        </div>
      </div>
    </div>
  );
}
