import { useState, type ReactNode } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FORMATION_STEPS } from '../types'
import { useIntegrum } from '../store'
import { Button, Chip, Kicker, Panel } from '../components/ui'

export const FormationPage = () => {
  const { id } = useParams()
  const nav = useNavigate()
  const concept = useIntegrum((s) => s.concepts.find((c) => c.id === id))
  const update = useIntegrum((s) => s.updateConcept)
  const advance = useIntegrum((s) => s.advanceFormation)
  const confirm = useIntegrum((s) => s.confirmFormation)
  const [step, setStep] = useState(concept?.formationStep ?? 0)

  if (!concept) {
    return (
      <div className="px-8 py-16">
        No such concept. <Link to="/capture">Capture one.</Link>
      </div>
    )
  }

  const go = (n: number) => {
    setStep(n)
    advance(concept.id, n)
  }

  const accept = () => {
    confirm(concept.id)
    nav(`/library/${concept.id}`)
  }

  return (
    <div className="mx-auto max-w-4xl px-5 py-8 md:px-8 md:py-10">
      <div className="flex items-center justify-between gap-4">
        <Kicker>Formation workshop</Kicker>
        <Link
          to={`/library/${concept.id}`}
          className="font-mono text-[11px] uppercase tracking-wider text-ink-3 hover:text-bronze"
        >
          Back to dossier
        </Link>
      </div>
      <div className="mt-2 flex items-end justify-between gap-4">
        <h1 className="serif text-[40px] leading-none">{concept.name}</h1>
        <Chip tone="form">
          {concept.formationStatus} · {step + 1}/7
        </Chip>
      </div>
      <p className="mt-3 max-w-xl text-[14.5px] text-ink-2">
        Do not accept the model’s draft as knowledge. Check it against the units. Edit anything
        that does not reduce.
      </p>

      <ol className="mt-6 flex flex-wrap gap-1 border-b border-rule pb-3">
        {FORMATION_STEPS.map((label, i) => (
          <li key={label}>
            <button
              onClick={() => go(i)}
              className={`rounded-sm px-2 py-1 font-mono text-[10px] uppercase tracking-wider ${
                i === step ? 'bg-ink text-paper-raised' : 'text-ink-3 hover:bg-paper-sunken'
              }`}
            >
              {String(i + 1).padStart(2, '0')} {label}
            </button>
          </li>
        ))}
      </ol>

      <div className="mt-6 ink-in">
        {step === 0 && (
          <Step title="Isolate the units" prompt="Two or more concretes of the same kind. They must differ in measurement.">
            {concept.units.map((u) => (
              <Panel key={u.id} className="mb-3">
                <Field
                  label="Unit"
                  value={u.label}
                  onChange={(label) =>
                    update(concept.id, {
                      units: concept.units.map((x) => (x.id === u.id ? { ...x, label } : x)),
                    })
                  }
                />
                <Field
                  label="What you can point to"
                  value={u.description}
                  area
                  onChange={(description) =>
                    update(concept.id, {
                      units: concept.units.map((x) => (x.id === u.id ? { ...x, description } : x)),
                    })
                  }
                />
              </Panel>
            ))}
          </Step>
        )}

        {step === 1 && (
          <Step
            title="Conceptual common denominator"
            prompt="The characteristic reducible to a unit of measurement, by which these existents are commensurable."
          >
            <Field label="CCD" value={concept.ccd} area onChange={(ccd) => update(concept.id, { ccd })} />
          </Step>
        )}

        {step === 2 && (
          <Step
            title="Measurement omission"
            prompt="Retain the characteristic. Omit particular quantities — they exist as a range. Omission is not denial."
          >
            <Field
              label="Retained"
              value={concept.retained}
              area
              onChange={(retained) => update(concept.id, { retained })}
            />
            <div className="mt-4 space-y-3">
              {concept.omitted.map((o, i) => (
                <div key={i} className="grid grid-cols-2 gap-3">
                  <Field
                    label="Dimension omitted"
                    value={o.dimension}
                    onChange={(dimension) => {
                      const omitted = concept.omitted.map((x, j) => (j === i ? { ...x, dimension } : x))
                      update(concept.id, { omitted })
                    }}
                  />
                  <Field
                    label="Range among the units"
                    value={o.range}
                    onChange={(range) => {
                      const omitted = concept.omitted.map((x, j) => (j === i ? { ...x, range } : x))
                      update(concept.id, { omitted })
                    }}
                  />
                </div>
              ))}
            </div>
          </Step>
        )}

        {step === 3 && (
          <Step title="Genus and differentia" prompt="Wider class; then what sets these units apart from the rest of that class.">
            <Field label="Genus" value={concept.genus} onChange={(genus) => update(concept.id, { genus })} />
            <div className="mt-3">
              <Field
                label="Differentia"
                value={concept.differentia}
                area
                onChange={(differentia) => update(concept.id, { differentia })}
              />
            </div>
          </Step>
        )}

        {step === 4 && (
          <Step title="Definition" prompt="One sentence. Contextual. It must include all units and exclude the rest. It will expand; it must not invert.">
            <Field
              label="Definition"
              value={concept.definition}
              area
              onChange={(definition) => update(concept.id, { definition })}
            />
          </Step>
        )}

        {step === 5 && (
          <Step title="Reduction" prompt="Walk it back to the perceptual level. If you cannot, it is not yet a concept — it is a floating word.">
            {concept.reduction.map((r, i) => (
              <div key={i} className="mb-3">
                <Field
                  label={`Step ${i + 1}`}
                  value={r}
                  area
                  onChange={(v) => {
                    const reduction = concept.reduction.map((x, j) => (j === i ? v : x))
                    update(concept.id, { reduction })
                  }}
                />
              </div>
            ))}
          </Step>
        )}

        {step === 6 && (
          <Step title="Integration" prompt="Where does this sit among what you already know? Same genus? Complementary process? Means to an end?">
            <ul className="space-y-2">
              {concept.integrations.length === 0 && (
                <p className="text-ink-3">No links yet — they will appear as the landscape fills.</p>
              )}
              {concept.integrations.map((i) => (
                <Panel key={i.conceptId}>
                  <Field
                    label="Relation"
                    value={i.relation}
                    onChange={(relation) =>
                      update(concept.id, {
                        integrations: concept.integrations.map((x) =>
                          x.conceptId === i.conceptId ? { ...x, relation } : x,
                        ),
                      })
                    }
                  />
                  <p className="mt-2 font-mono text-[11px] text-ink-3">{i.conceptId}</p>
                </Panel>
              ))}
            </ul>
          </Step>
        )}
      </div>

      <div className="mt-8 flex items-center justify-between border-t border-rule pt-4">
        <Button tone="ghost" onClick={() => go(Math.max(0, step - 1))} disabled={step === 0}>
          Previous
        </Button>
        {step < 6 ? (
          <Button onClick={() => go(step + 1)}>Next apparatus</Button>
        ) : (
          <Button tone="bronze" onClick={accept}>
            Accept as formed
          </Button>
        )}
      </div>
    </div>
  )
}

const Step = ({
  title,
  prompt,
  children,
}: {
  title: string
  prompt: string
  children: ReactNode
}) => (
  <div>
    <h2 className="serif text-3xl">{title}</h2>
    <p className="mt-2 max-w-2xl text-[14.5px] leading-relaxed text-ink-2">{prompt}</p>
    <div className="mt-5">{children}</div>
  </div>
)

const Field = ({
  label,
  value,
  onChange,
  area,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  area?: boolean
}) => (
  <label className="block">
    <span className="font-mono text-[10px] uppercase tracking-wider text-ink-3">{label}</span>
    {area ? (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        rows={4}
        className="mt-1 w-full rounded-sm border border-rule bg-paper-raised px-3 py-2 text-[14.5px] leading-relaxed outline-none focus:border-bronze"
      />
    ) : (
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-sm border border-rule bg-paper-raised px-3 py-2 text-[14.5px] outline-none focus:border-bronze"
      />
    )}
  </label>
)
