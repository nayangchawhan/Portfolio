import React from 'react';
import { ArrowUpRight, BookOpen, Check, QrCode, Route, Sparkles } from 'lucide-react';
import './project-details.css';

export default function ExtraPreview({ type }) {
  if (type === 'event') return <div className="event-art"><span className="concept-caption">EVENT PLATFORM · PROTOTYPE</span><div className="event-ticket"><span className="ticket-small">YOUR NEXT GREAT CONNECTION</span><h3>Ideas meet.<br/>Things happen.</h3><div className="ticket-bottom"><span>ORAVI<br/><small>Discover. Register. Be there.</small></span><QrCode size={48}/></div><i className="ticket-perforation"/></div><span className="extra-art-label">Made for the moments that bring us together. <ArrowUpRight size={14}/></span></div>;
  if (type === 'brainbell') return <div className="brainbell-art"><div className="brainbell-brand"><BookOpen size={20}/> brainbell<span>LEARN A LITTLE BETTER.</span></div><div className="lesson-preview"><span className="lesson-top"><Sparkles size={12}/> A LITTLE HELP WITH THE NEXT TEST</span><h3>More teaching.<br/>Less busywork.</h3><div className="lesson-row"><Check size={13}/><span>Assessment workflows</span></div><div className="lesson-row"><Check size={13}/><span>Role-based experiences</span></div><div className="lesson-row"><Sparkles size={13}/><span>AI survey exploration</span></div></div><span className="concept-caption bottom-caption">EDTECH · PROTOTYPE</span></div>;
  return <div className="route-art"><span className="concept-caption">MOBILITY · EXPLORATION</span><div className="route-dots"><i/><i/><i/><i/></div><Route size={92}/><h3>A different way<br/>to get there.</h3><span className="extra-art-label">EV route planning, explored.</span></div>;
}
