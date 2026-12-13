import { Attachment, Callout, Compare, Facts, Figure } from "../PostBlocks";

const img = (name: string) => `/assets/img/wehab/${name}`;

const Wehab = () => {
  return (
    <article className="post-sections">
      <Facts
        items={[
          ["Role", "CURIS research fellow"],
          ["Lab", <a href="https://wehab.stanford.edu/">Stanford Wehab Lab</a>],
          ["When", "Summer 2021"],
          ["Built", "PPG retainer, mic rig"],
        ]}
      />

      <p>
        I spent the summer after my freshman year working at the Stanford
        Psychophysiology Lab (<a href="https://wehab.stanford.edu/">Wehab Lab</a>)
        as part of the <a href="https://curis.stanford.edu/">CURIS</a>{" "}
        (undergraduate research in computer science) fellowship.
      </p>

      <p>
        My work involved using Arduino to construct and evaluate a palatal PPG
        and microphone apparatus for nasal cycle detection. I developed a
        pipeline that was capable of calculating loudness measurements and FFT
        frequency analyses using the collected nasal exhalation data.
      </p>

      <p>
        The initial mold was made from Trader Joe's pizza dough. I also ran
        wires out of my mouth in my freshman dorm and had to breathe out of a
        single nostril for hours on end.
      </p>

      <Callout label="In short">
        <p>
          Sensing blood flow from the roof of the mouth was inconclusive, but a
          microphone on a chin strap tracked which nostril was dominant, and its
          readings lined up with the clinical gold standard.
        </p>
      </Callout>

      <h2>Background</h2>
      <p>
        The nasal cycle refers to spontaneous congestion and decongestion of
        opposite sides of the nose. It is common in mammals and present in
        ~80% of the human population. It is periodic: shifts in the cycle are
        individual dependent but range from 0.5–2.5 hours on average.
      </p>
      <p>
        Congestion is controlled by tissue-covered flaps in the nose known as
        turbinates, and turbinate enlargement results in restricted nostril
        airflow.
      </p>

      <Figure
        size="medium"
        images={[
          {
            src: img("v2/nasal-cycle-chart.png"),
            alt: "Chart of airflow through each nostril alternating over eight hours",
          },
        ]}
        caption="The classical nasal cycle: airflow through each nostril alternates over several hours. Flanagan and Eccles, 1997."
      />

      <p>
        Studies show potential links between the nasal cycle and autonomic
        nervous system functioning, respiratory infection response, and
        mental/emotional disorders, motivating further research into nasal cycle
        detection methods.
      </p>

      <h2>Proposed Solution</h2>
      <p>
        Current methods are invasive, expensive, or constrained by the necessity
        to operate in a lab/clinical setting.
      </p>

      <Figure
        images={[
          {
            src: img("wehab2.png"),
            alt: "Current nasal cycle detection methods: nasal endoscopy, rhinomanometry and rhinoflowmetry, and peak nasal expiratory flow",
          },
        ]}
        caption="How the nasal cycle is measured today: nasal endoscopy, rhinomanometry, and peak nasal expiratory flow."
      />

      <p>
        We aim to create a self-contained retainer that uses
        photoplethysmography (PPG) sensors to analyze blood flow in the greater
        palatine arteries, which supply blood to the inferior turbinates. We
        also want to verify the existence of the nasal cycle with audio-based
        methods and determine alignment between our two approaches.
      </p>
      <p>
        Our goal is prototypes that are portable enough for long-term data
        collection, cost effective, and comfortable and non-invasive.
      </p>

      <Figure
        size="small"
        images={[
          {
            src: img("v2/sensor-placement.png"),
            alt: "Diagram of the roof of the mouth with the two sensor positions circled over the palatine arteries",
          },
        ]}
        caption="Sensor placement on the palatine arteries."
      />

      <h2>Methodology and Results</h2>

      <h3>Phase 1: Turbinate enlargement detection with PPG sensors</h3>
      <p>
        I placed two PPG sensors on the prototype base and tested them with
        dental wax and retainer designs. The sensors sit slightly in front of
        the first molar on either side, so their lateral positioning matches
        the branching of the greater palatine artery. They are fastened with
        waterproof tape for safety and connected to an Arduino-compatible
        microcontroller.
      </p>

      <Figure
        kind="photo"
        images={[
          { src: img("v2/wax-prototype.png"), alt: "Red dental wax mold with two PPG sensors", label: "Wax prototype" },
          { src: img("v2/retainer-prototype.png"), alt: "Clear retainer with two PPG sensors", label: "Retainer prototype" },
        ]}
        caption="The two prototypes, each with a PPG sensor over either palatine artery."
      />

      <Figure
        images={[
          {
            src: img("wehab5.png"),
            alt: "PPG readings: a greater amplitude from the right sensor, then from the left sensor",
          },
        ]}
        caption="PPG readings from two trials. The sensor with the larger amplitude was our guess at the dominant nostril."
      />

      <h3>Phase 2: Nostril dominance detection with a microphone</h3>
      <p>
        I attached an omnidirectional lapel microphone to a sleep apnea chin
        strap, which kept a consistent angle towards and distance from each
        nostril. Covering one nostril with a finger, I performed five
        inhalation-exhalation sets timed at three seconds each, recorded them,
        and calculated the integrated loudness of each resulting audio file.
      </p>

      <Figure
        kind="photo"
        size="medium"
        images={[
          { src: img("v2/mic-side.png"), alt: "Side view of the chin strap with a lapel microphone under the nose" },
          { src: img("v2/mic-front.png"), alt: "Front view of the chin strap and microphone" },
        ]}
        caption="The microphone rig, worn on a sleep apnea chin strap."
      />

      <Figure
        size="medium"
        images={[
          {
            src: img("wehab8.png"),
            alt: "Audio pipeline: audio file, K-filtering, thresholding, summation, loudness in LUFS",
          },
        ]}
        caption="From audio file to loudness: K-filtering, thresholding, then summation into LUFS."
      />

      <Figure
        size="medium"
        images={[
          {
            src: img("wehab7.png"),
            alt: "Right and left nostril microphone readings, shown as original data, after high-pass filtering, and after inhalation removal",
          },
        ]}
        caption="Right and left nostril readings at each step: original, after high-pass filtering, and after removing inhalations."
      />

      <h2>Discussion</h2>
      <p>
        We conducted experimentation by blocking a nostril or lying sideways,
        forcing one nostril to dominate breathing over the other.
      </p>

      <Compare>
        <Callout label="Inconclusive" tone="neutral" title="PPG retainer">
          <p>
            No replicable or statistically significant relationship between
            PPG readings and nostril airflow, and lying on one side did not
            shift the amplitudes. Readings were heavily impacted by sensor
            placement and pressure against the artery, and the greater palatine
            artery is only connected to one of three nasal turbinates.
          </p>
        </Callout>
        <Callout label="Promising" tone="cool" title="Microphone">
          <p>
            The testing apparatus gave replicable measurements across trials,
            and the computed loudness aligned with peak nasal expiratory flow
            measurements, our gold standard.
          </p>
        </Callout>
      </Compare>

      <h2>Future Work</h2>
      <p>
        The retainer showed a higher amplitude from the right sensor in every
        trial, due to sensor placement (aligning a flat sensor to the curved
        palate) or sensor error. We developed a flexible PPG sensor for the
        retainer to test next.
      </p>
      <p>
        Loudness is difficult to interpret as a standalone metric, so the next
        steps were:
      </p>
      <ul>
        <li>Compare the energy in each audio signal</li>
        <li>
          Use a baseline frequency (e.g. a 1 kHz tone) so LUFS and dB values
          can be compared on a relative scale
        </li>
        <li>Record ambient noise in the room and filter it out</li>
        <li>
          Compare results with a rhinomanometer, the academic convention for
          nasal cycle detection
        </li>
        <li>
          Use temperature and pressure sensors to check for cyclic changes in
          the nose
        </li>
      </ul>

      <Attachment
        href={img("curis_poster.png")}
        thumb={img("curis_poster.png")}
        title="Research poster presented at the CURIS symposium"
        meta="Open full poster ↗"
      />
    </article>
  );
};

export default Wehab;
