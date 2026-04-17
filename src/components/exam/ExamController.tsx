import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useExamStore } from '../../store/examStore';

export function ExamController() {
    const navigate = useNavigate();
    const location = useLocation();
    const { currentSection, examMode } = useExamStore();

    useEffect(() => {
        // Sync Router with Store State
        if (currentSection === 'dashboard') {
            // Check mode to decide which dashboard to go to
            if (examMode === 'simulation') {
                // Allow navigation to home ('/') or simulation dashboard
                if (location.pathname !== '/simulation' && location.pathname !== '/') {
                    navigate('/simulation');
                }
            } else {
                // Exam mode

                // DATA RACE FIX: 
                // If we are at /simulation or /result but mode is 'exam', it means we just reset the state 
                // from simulation mode and are trying to go home.
                // In this case, force redirect to home instead of dashboard.
                if (location.pathname === '/simulation' || location.pathname === '/result') {
                    navigate('/');
                }
                // Don't redirect if at home page (initial load)
                else if (location.pathname !== '/dashboard' && location.pathname !== '/') {
                    navigate('/dashboard');
                }
            }
        } else if (currentSection === 'listening' && location.pathname !== '/section/listening') {
            navigate('/section/listening');
        } else if (currentSection === 'structure' && location.pathname !== '/section/structure') {
            navigate('/section/structure');
        } else if (currentSection === 'reading' && location.pathname !== '/section/reading') {
            navigate('/section/reading');
        } else if (currentSection === 'result' && location.pathname !== '/result') {
            navigate('/result');
        }
    }, [currentSection, examMode, navigate, location.pathname]);

    return null;
}
