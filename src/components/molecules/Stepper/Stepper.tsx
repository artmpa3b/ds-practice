import { Icon } from '../../atoms/Icon';
import './Stepper.css';

export interface StepperStep {
  id: string;
  label: string;
  /** Forces a visual state for documentation. Do not use in product code. */
  'data-state'?: 'hover' | 'focus';
}

export interface StepperProps {
  /** Names the list for screen readers, for example "Checkout steps". */
  label: string;
  steps: StepperStep[];
  /** The id of the step the person is on. The steps before it are complete. */
  current: string;
  /** When set, the completed steps are buttons that go back to that step. */
  onStepClick?: (id: string) => void;
  className?: string;
}

/** The steps of a process, such as checkout, with the current step marked. */
export function Stepper({ label, steps, current, onStepClick, className }: StepperProps) {
  const currentIndex = steps.findIndex((s) => s.id === current);

  return (
    <ol className={['ds-stepper', className].filter(Boolean).join(' ')} aria-label={label}>
      {steps.map((step, index) => {
        const status = index < currentIndex ? 'complete' : index === currentIndex ? 'current' : 'upcoming';
        const content = (
          <>
            {status === 'complete' && <Icon name="check" size="small" className="ds-stepper__check" />}
            <span className="ds-stepper__label">{step.label}</span>
            {status === 'complete' && <span className="ds-visually-hidden">, completed</span>}
          </>
        );

        return (
          <li
            key={step.id}
            className={`ds-stepper__step ds-stepper__step--${status}`}
            aria-current={status === 'current' ? 'step' : undefined}
            data-state={step['data-state']}
          >
            {status === 'complete' && onStepClick ? (
              <button type="button" className="ds-stepper__content ds-stepper__button" onClick={() => onStepClick(step.id)}>
                {content}
              </button>
            ) : (
              <span className="ds-stepper__content">{content}</span>
            )}
          </li>
        );
      })}
    </ol>
  );
}
