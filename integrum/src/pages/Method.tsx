import { Link } from 'react-router-dom'
import { Kicker, Panel } from '../components/ui'

export const MethodPage = () => (
  <div className="mx-auto max-w-3xl px-5 py-8 md:px-8 md:py-10">
    <Kicker>Objectivist epistemology, as a product</Kicker>
    <h1 className="serif mt-2 text-[40px] leading-[1.05]">
      A concept is not a flashcard. It is an integration.
    </h1>
    <p className="mt-4 text-[16px] leading-relaxed text-ink-2">
      Integrum takes Ayn Rand’s account of concept-formation — units, measurement omission,
      conceptual common denominator, genus and differentia, contextual definition, reduction,
      and integration — and makes it the loop the learner actually runs. The large language
      model is a clerk and a sparring partner. It does not replace the forming.
    </p>

    <section className="mt-10 space-y-6">
      <Block n="01" title="From percept to text">
        Whatever you met — a URL, a PDF, a lecture, a remark on a walk — is first normalized
        into a single text of concretes. The article is not the knowledge. The existents it
        points to are. This is the perceptual (or already-conceptual) given the rest of the
        work will use.
      </Block>
      <Block n="02" title="Units">
        A concept requires two or more units: existents regarded as members of the same kind.
        They must be similar and they must differ. If they do not differ in measurement, you
        have a particular, not a kind.
      </Block>
      <Block n="03" title="CCD and measurement omission">
        The conceptual common denominator is the commensurable characteristic. Measurement
        omission retains that characteristic and omits particular quantities, which exist as a
        range. Omission is not skepticism: the centimeters are real; they are not the concept.
      </Block>
      <Block n="04" title="Genus, differentia, definition">
        A definition names the wider class and the distinguishing characteristic. It is
        contextual — it expands with knowledge — and it is tested by whether it includes all
        units and excludes the rest. Integrum will not let a synonym-stack pass as a
        definition.
      </Block>
      <Block n="05" title="Reduction">
        Every concept must be traceable to the perceptual level, in a finite number of steps.
        If it cannot, it is a floating abstraction: a word without a this. The tutor will ask
        you to point.
      </Block>
      <Block n="06" title="Socratic holding">
        After formation, you sit with questions. Discrimination is often multiple choice.
        Definition, omission, reduction, and integration are in your words, spoken or typed.
        A miss is met with a narrower question, not a lecture. Your answers update six
        dimensions of grasp, not a single “knew it / didn’t.”
      </Block>
      <Block n="07" title="Spacing, variation, integration">
        A concept that was held once is not held. It returns on a schedule pulled forward by
        the weakest dimension. The prompt is never identical. As neighboring concepts come due,
        reviews become horizontal — this against that. Vertical deepening is a firmer, more
        essential grasp of the same kind: same concept, higher elaboration.
      </Block>
      <Block n="08" title="Spatial partition">
        The landscape is the filing system made visible. Up is abstraction (and, over time,
        depth of grasp). Across is domain and kinship. Size is how firmly the concept is held.
        The map is not decoration. It is the index the spaced-repetition engine reads when it
        chooses what to pair.
      </Block>
    </section>

    <Panel className="mt-10">
      <p className="text-[14.5px] leading-relaxed">
        The prototype you are clicking through uses a local formation clerk and a local
        grasp scorer so you can judge the interface without an API key. The implementation
        plan replaces those clerks with a structured-output model, real ingestion, and a real
        scheduler — without changing this desk.
      </p>
      <Link to="/plan" className="mt-3 inline-block text-bronze">
        Open the implementation plan →
      </Link>
    </Panel>
  </div>
)

const Block = ({ n, title, children }: { n: string; title: string; children: string }) => (
  <div className="grid grid-cols-[48px_1fr] gap-4">
    <div className="font-mono text-[12px] text-bronze">{n}</div>
    <div>
      <h2 className="serif text-2xl">{title}</h2>
      <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{children}</p>
    </div>
  </div>
)
