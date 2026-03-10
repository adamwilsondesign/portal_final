interface TimelineStep {
  label: string;
  description: string;
  status: 'completed' | 'active' | 'pending' | 'failed';
  timestamp?: string;
  detail?: string;
}

interface StepTimelineProps {
  steps: TimelineStep[];
  direction?: 'horizontal' | 'vertical';
  animated?: boolean;
}

const dotStyles: Record<TimelineStep['status'], string> = {
  completed: 'bg-green-500',
  active: 'bg-blue-500',
  pending: 'bg-gray-300',
  failed: 'bg-red-500',
};

const labelStyles: Record<TimelineStep['status'], string> = {
  completed: 'text-green-700',
  active: 'text-blue-700',
  pending: 'text-gray-400',
  failed: 'text-red-700',
};

const descriptionStyles: Record<TimelineStep['status'], string> = {
  completed: 'text-green-600',
  active: 'text-blue-600',
  pending: 'text-gray-400',
  failed: 'text-red-600',
};

const connectorStyles: Record<TimelineStep['status'], string> = {
  completed: 'bg-green-300',
  active: 'bg-blue-300',
  pending: 'bg-gray-200',
  failed: 'bg-red-300',
};

export default function StepTimeline({
  steps,
  direction = 'vertical',
  animated = false,
}: StepTimelineProps) {
  if (direction === 'horizontal') {
    return (
      <div className="flex items-start w-full">
        {steps.map((step, index) => (
          <div
            key={index}
            className="flex-1 flex flex-col items-center relative"
            style={
              animated
                ? { animation: `fadeIn 0.4s ease-out ${index * 200}ms both` }
                : undefined
            }
          >
            {/* Connector line (before dot) */}
            {index > 0 && (
              <div
                className={`absolute top-2.5 right-1/2 h-0.5 w-full -translate-x-0 ${connectorStyles[steps[index - 1].status]}`}
                style={{ left: '-50%', right: '50%', width: '100%' }}
              />
            )}

            {/* Dot */}
            <div className="relative z-10 flex items-center justify-center">
              <div
                className={`w-5 h-5 rounded-full ${dotStyles[step.status]} flex items-center justify-center`}
              >
                {step.status === 'completed' && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {step.status === 'failed' && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
              {step.status === 'active' && (
                <span className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-30" />
              )}
            </div>

            {/* Label and description */}
            <div className="mt-2 text-center px-1">
              <p className={`text-xs font-semibold ${labelStyles[step.status]}`}>
                {step.label}
              </p>
              <p className={`text-[10px] mt-0.5 ${descriptionStyles[step.status]}`}>
                {step.description}
              </p>
              {step.timestamp && (
                <p className="text-[10px] text-gray-400 mt-0.5">{step.timestamp}</p>
              )}
              {step.detail && (
                <p className="text-[10px] text-gray-500 mt-0.5 italic">{step.detail}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    );
  }

  // Vertical layout
  return (
    <div className="flex flex-col">
      {steps.map((step, index) => (
        <div
          key={index}
          className="flex items-start gap-3"
          style={
            animated
              ? { animation: `fadeIn 0.4s ease-out ${index * 200}ms both` }
              : undefined
          }
        >
          {/* Dot + connector column */}
          <div className="flex flex-col items-center">
            {/* Dot */}
            <div className="relative flex items-center justify-center">
              <div
                className={`w-5 h-5 rounded-full ${dotStyles[step.status]} flex items-center justify-center shrink-0`}
              >
                {step.status === 'completed' && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                )}
                {step.status === 'failed' && (
                  <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </div>
              {step.status === 'active' && (
                <span className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-30" />
              )}
            </div>

            {/* Connector line (below dot) */}
            {index < steps.length - 1 && (
              <div className={`w-0.5 flex-1 min-h-[24px] ${connectorStyles[step.status]}`} />
            )}
          </div>

          {/* Label and description */}
          <div className={`pb-6 ${index === steps.length - 1 ? 'pb-0' : ''}`}>
            <p className={`text-sm font-semibold leading-5 ${labelStyles[step.status]}`}>
              {step.label}
            </p>
            <p className={`text-xs mt-0.5 ${descriptionStyles[step.status]}`}>
              {step.description}
            </p>
            {step.timestamp && (
              <p className="text-[11px] text-gray-400 mt-0.5">{step.timestamp}</p>
            )}
            {step.detail && (
              <p className="text-[11px] text-gray-500 mt-0.5 italic">{step.detail}</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
