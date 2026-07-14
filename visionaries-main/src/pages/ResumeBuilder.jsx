import React, { useState, useEffect } from 'react'
import { data, Link, useParams } from 'react-router-dom'
import { dummyResumeData } from '../assets/assets'
import { ArrowLeft, Briefcase, ChevronLeft, ChevronRight, DownloadIcon, EyeIcon, EyeOffIcon, FileText, GraduationCap, Share2Icon, Sparkles, User } from 'lucide-react'
import PersonalInfoForm from '../components/PersonalInfoForm'
import ResumePreview from '../components/ResumePreview'
import TemplateSelector from '../components/TemplateSelector'
import ColorPicker from '../components/ColorPicker'
import ProfessionalSummaryForm from '../components/ProfessionalSummaryForm'
import ExperienceForm from '../components/ExperienceForm'
import EducationForm from '../components/EducationForm'
import SkillsForm from '../components/SkillsForm'

const ResumeBuilder = () => {

  const { resumeId } = useParams()

  const [resumeData, setResumeData] = useState({
    _id: '',
    title: '',
    personal_info: {},
    professional_summary: "",
    experience: [],
    skills: [],
    education: [],
    templates: "classic",
    accent_color: "#006aecff",
    public: false,
  })

  const loadExistingResume = async () => {
    const resume = dummyResumeData.find(resume => resume._id === resumeId)
    if (resume) {
      setResumeData(resume)
      document.title = resume.title
    }
  }

  const [activeSectionIndex, setActiveSectionIndex] = useState(0)
  const [removeBackground, setRemoveBackground] = useState(false)

  const section = [
    { id: 'personal', name: 'Personal Info', Icon: User },
    { id: 'summary', name: 'Summary', Icon: FileText },
    { id: 'experience', name: 'Experience', Icon: Briefcase },
    { id: 'skills', name: 'Skills', Icon: Sparkles },
    { id: 'education', name: 'Education', Icon: GraduationCap },

  ]

  const activeSection = section[activeSectionIndex]


  useEffect(() => {
    loadExistingResume()
  }, [])

  const changeResumeVisibility = async () => {
    setResumeData(prev => ({ ...resumeData, public: !resumeData.public }))
  }

  const handleshare = async () => {
    const frontendUrl = window.location.href.split('/app')[0]
    const resumeUrl = frontendUrl + '/view/' + resumeId; 

    if (navigator.share) {
      navigator.share({url: resumeUrl, text: "My Resume", })
    } else {
      alert('share not supported on this browser.')
    }
  }

  const downloadResume = ()=> {
    window.print();
  }

  return (
    <div>

      <div className="max-w-7xl mx-auto px-4 py-6 ">
        <Link to={`/app`} className='inline-flex gap-2 items-center text-slate-500 hover:text-slate-700 transition-all'>
          <ArrowLeft size={16} /> Back to Dashboard
        </Link>
      </div>

      <div className='max-w-7xl mx-auto px-4 pb-8'>
        <div className='grid lg:grid-cols-12 gap-8'>
          {/* left form */}
          <div className='relative lg:col-span-5 rounded-lg overflow-hidden'>
            <div className='bg-white rounded-lg shadow-sm border border-gray-200 p-6 pt-1'>
              {/* progress bar */}
              <hr className="absolute top-0 left-0 right-0 border-2 border-gray-200" />
              <hr className="absolute top-0 left-0 h-1 bg-gradient-to-r from-blue-500 to-blue-600 border-none transition-all duration-200" style={{ width: `${activeSectionIndex * 100 / (section.length - 1)}%` }} />

              {/*section navigation*/}
              <div className="flex justify-between items-center mb-6 border-b border-gray-300 py-1">

                <div className='flex items-center gap-2'>
                  <TemplateSelector selectedTemplate={resumeData.templates} onChange={(templateId) => setResumeData(prev => ({ ...prev, templates: templateId }))} />

                    <ColorPicker selectedColor={resumeData.accent_color} onChange={(color) => setResumeData(prev => ({ ...prev, accent_color: color }))} />
                </div>
                
                <div className='flex items-center'>
                  {activeSectionIndex !== 0 && (
                    <button onClick={() => setActiveSectionIndex(prevIndex => Math.max(prevIndex - 1, 0))} className='flex items-center gap-1 p-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all' disabled={activeSectionIndex === 0}>
                        <ChevronLeft size={16} /> Previous
                    </button>
                  )}
                  <button onClick={() => setActiveSectionIndex(prevIndex => Math.min(prevIndex + 1, section.length-1))} className={`flex items-center gap-1 p-3 rounded-lg text-sm font-medium text-gray-600 hover:bg-gray-50 transition-all ${activeSectionIndex === section.length - 1 && 'opacity-50'}`} disabled={activeSectionIndex === section.length - 1}>
                        Next <ChevronRight size={16} />
                    </button>
                </div>
              </div>

              {/* form content */}
              <div className='space-y-6'>
                    {activeSection.id === 'personal' && (
                      <PersonalInfoForm 
                        data={resumeData.personal_info} 
                        onChange={(data) => setResumeData(prev => ({...prev, personal_info: data}))}
                        removeBackground={removeBackground}
                        setRemoveBackground={setRemoveBackground}
                      />
                    )}
                    {activeSection.id === 'summary' && (
                      <ProfessionalSummaryForm data={resumeData.professional_summary} onChange={(data)=> setResumeData(prev=>({...prev, professional_summary: data}))} setResumeData={setResumeData}/>
                    )}

                    {activeSection.id === 'experience' && (
                      <ExperienceForm data={resumeData.experience} onChange={(data)=> setResumeData(prev=>({...prev, experience: data}))}/>
                    )}

                    {activeSection.id === 'education' && (
                      <EducationForm data={resumeData.education} onChange={(data)=> setResumeData(prev=>({...prev, education: data}))}/>
                    )}
                    {activeSection.id === 'skills' && (
                      <SkillsForm data={resumeData.skills} onChange={(data)=> setResumeData(prev=> ({...prev, skills: data}))}/>
                    )}

              </div>
              <button className='bg-gradient-to-br from-blue-100 to-blue-200 ring-blue-300 text-blue-600 ring hover:ring-blue-400 transition-all rounded-md px-6 py-2 mt-6 text-sm'>
                Save Changes
              </button>

            </div>
          </div>
          {/* right preview */}
          <div className='lg:col-span-7 max-lg:mt-6'>
            <div className='relative w-full'>
                    <div className='absolute bottom-3 left-0 right-0 flex items-center justify-end gap-2'>
                      {resumeData.public && (
                        <button onClick={handleshare} className='flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-blue-100 to-blue-200 text-blue-600 rounded-lg ring-blue-300 hover:ring transition-colors'>
                          <Share2Icon className='size-4'/> Share
                        </button>
                      )}
                      <button onClick={changeResumeVisibility} className='flex items-center p-2 px-4 gap-2 text-xs bg-gradient-to-br from-blue-100 to-blue-200 text-blue-600 ring-blue-300 rounded-lg hover:ring transition-colors'>
                        {resumeData.public ? <EyeIcon className="size-4"/> : <EyeOffIcon className="size-4"/>}
                        {resumeData.public ? 'public' : 'private'}
                      </button>
                      <button onClick={downloadResume} className='flex items-center gap-2 px-6 py-2 text-xs bg-gradient-to-br from-blue-100 to-blue-200 text-blue-600 rounded-lg ring-blue-300 hover:ring transition-colors'>
                        <DownloadIcon className='size-4'/> Download PDF
                      </button>
                    </div>
            </div>
                <ResumePreview data={resumeData} template={resumeData.templates} accentColor={resumeData.accent_color}/>
          </div>
        </div>

      </div>

    </div>
  )
}
export default ResumeBuilder